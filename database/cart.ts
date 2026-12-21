import { createHmac } from "node:crypto";
import { Long, ObjectId, type Db, type MongoClient, type ClientSession, type Document } from "mongodb";
import { resolveActor } from "./account-auth";
import { audit, fence, permits, record, authorityAvailable } from "./account-policy";
import { requireCondition, parseInput } from "./account-input";
import { objectId, checkVersion } from "./account-service";
import { emptyCart, replaceCart, couponCart, quoteCart } from "./cart-input";
import { publicProduct } from "./catalogue";
import { allocate, discountAmount, money, pricingPolicy, promotionRule, priceRules } from "./pricing";

export type BuyerContext = { sessionRef?: string; guestKey?: string; guestExpiresAt?: string };
export type Buyer = { scope: string; userId: ObjectId | null; guestKey: string | null; expiresAt: string | null };
type PriceLine = { lineId: string; skuId: string; skuCode: string; productName: string; sizeCode: string; colorCode: string; qty: number; unitPriceVnd: string; productDiscountVnd: string; couponDiscountVnd: string; lineNetVnd: string };
export async function buyer(db: Db, ctx: BuyerContext, quote = false, s?: ClientSession, creating = false): Promise<Buyer> {
  if (ctx.sessionRef) {
    const a = await resolveActor(db, ctx.sessionRef, s);
    requireCondition(await permits(db, a.user, "cart.edit_own", "own", s) && (!quote || await permits(db, a.user, "price.preview", "own", s)), 403, "FORBIDDEN");
    return { scope: `account:${a.user._id.toHexString()}`, userId: a.user._id, guestKey: null, expiresAt: null };
  }
  requireCondition(ctx.guestKey && /^[a-f0-9]{64}$/.test(ctx.guestKey), 401, "UNAUTHENTICATED");
  requireCondition(await authorityAvailable(db, s), 403, "FORBIDDEN");
  const scope = `guest-cart:${ctx.guestKey}`;
  const origin = await db.collection("operations").findOne({ scopeKey: scope, kind: "cart", sourceRef: "SIM-P09-06:create-context", state: "succeeded" }, { session: s });
  const until = origin ? JSON.parse(origin.inputSnapshot).guestExpiresAt : ctx.guestExpiresAt;
  requireCondition((origin || creating) && until && new Date(until).getTime() > Date.now() && new Date(until).getTime() <= Date.now() + 86400000, 401, "UNAUTHENTICATED");
  return { scope, userId: null, guestKey: ctx.guestKey, expiresAt: until };
}
function owner(b: Buyer) { return b.userId ? { ownerKind: "account", userId: b.userId } : { ownerKind: "guest", guestContextKey: b.guestKey }; }
export async function currentCart(db: Db, ctx: BuyerContext) { const b = await buyer(db, ctx); const d = await db.collection("carts").findOne({ ...owner(b), state: "active" }, { sort: { _id: -1 } }); return d ? cartView(d) : null; }
async function owned(db: Db, b: Buyer, id: string, s?: ClientSession) { const d = await db.collection("carts").findOne({ _id: objectId(id), ...owner(b) }, { session: s }); requireCondition(d, 404, "NOT_FOUND"); return d; }
export function cartView(d: Document) { return { id: d._id.toHexString() as string, version: d.version.toString() as string, state: d.state as "active" | "closed", lines: (d.lines as Document[]).map(l => ({ skuId: l.skuId.toHexString() as string, qty: l.qty as number })), requestedCouponCode: d.requestedCouponCode as string | null, reservationCreated: "none" as const }; }
export async function readCart(db: Db, ctx: BuyerContext, id: string) { return cartView(await owned(db, await buyer(db, ctx), id)); }
export function commerceView(o: Document) { const ref = /^(cart|quote):([a-f0-9]{24})$/.exec(o.resultRef ?? ""); return { id: o._id.toHexString(), version: o.version.toString(), kind: "cart", state: o.state, resultType: ref?.[1] ?? null, resultId: ref?.[2] ?? null, nextAction: o.nextAction }; }
export async function readCartOperation(db: Db, ctx: BuyerContext, id: string) {
  const b = await buyer(db, ctx); const op = await db.collection("operations").findOne({ _id: objectId(id), scopeKey: b.scope, kind: "cart" }); requireCondition(op, 404, "NOT_FOUND");
  const saved = JSON.parse(op.inputSnapshot); if (saved.action === "quote") await buyer(db, ctx, true); requireCondition(["create", "lines", "coupon", "quote"].includes(saved.action), 404, "NOT_FOUND");
  await owned(db, b, saved.cartId); return commerceView(op);
}
function canonical(x: unknown): string { if (Array.isArray(x)) return `[${x.map(canonical).join(",")}]`; if (x && typeof x === "object") return `{${Object.entries(x).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k,v]) => `${JSON.stringify(k)}:${canonical(v)}`).join(",")}}`; return JSON.stringify(x); }
async function publicSku(db: Db, id: ObjectId, s: ClientSession) {
  const sku = await db.collection("skus").findOne({ _id: id, state: "active" }, { session: s }); requireCondition(sku, 409, "CATALOGUE_CHANGED");
  const p = await db.collection("products").findOne({ _id: sku.productId, state: "published" }, { session: s });
  // Public media rights/visibility use the same check as the catalogue. Fence keeps master writes serialized.
  requireCondition(p, 409, "CATALOGUE_CHANGED"); await publicProduct(db, p._id.toHexString(), s); return { sku, product: p };
}
export async function preview(db: Db, b: Buyer, cart: Document, input: ReturnType<typeof quoteCart.parse>, id: ObjectId, s: ClientSession) {
  const policy = await pricingPolicy(db, s); requireCondition(cart.lines.length, 422, "VALIDATION_FAILED");
  const lines: PriceLine[] = []; const skuVersions = [];
  for (const l of cart.lines) {
    const { sku, product } = await publicSku(db, l.skuId, s); const stock = await db.collection("inventory").findOne({ skuId: l.skuId, coverage: "known" }, { session: s });
    requireCondition(stock, 409, "COVERAGE_REQUIRED"); requireCondition(stock.q - stock.r >= l.qty, 409, "INSUFFICIENT_STOCK");
    lines.push({ lineId: l.lineId as string, skuId: sku._id.toHexString(), skuCode: String(sku.code), productName: String(product.name), sizeCode: String(sku.sizeCode), colorCode: String(sku.colorCode), qty: l.qty as number, unitPriceVnd: sku.currentPriceVnd.toString() as string, productDiscountVnd: "0", couponDiscountVnd: "0", lineNetVnd: money(BigInt(sku.currentPriceVnd.toString()) * BigInt(l.qty)) });
    skuVersions.push({ skuId: sku._id.toHexString(), skuVersion: sku.version.toString(), productId: product._id.toHexString(), productVersion: product.version.toString(), stockVersion: stock.version.toString() });
  }
  const snapshots: { promotionId: string; version: string; policyId: string; policyVersion: string }[] = [];
  const discounts = await db.collection("promotions").find({ kind: "product_discount", state: "active" }, { session: s }).limit(101).toArray(); requireCondition(discounts.length <= 100, 409, "COVERAGE_REQUIRED");
  const affected = new Set<string>();
  for (const d of discounts) {
    const p = await promotionRule(db, d, s); if (!p) continue; const r = p.rules; requireCondition(r.quotaMode === "none", 409, "COVERAGE_REQUIRED");
    const chosen = lines.filter(l => r.eligibilityMode === "all_skus" || r.eligibleSkuIds.some((x: ObjectId) => x.toHexString() === l.skuId)); if (!chosen.length) continue;
    requireCondition(chosen.every(l => !affected.has(l.skuId)), 409, "COVERAGE_REQUIRED"); const basis = chosen.reduce((n,l) => n + BigInt(l.lineNetVnd), 0n);
    if (basis < BigInt(r.minimumVnd.toString())) continue;
    const parts = allocate(discountAmount(basis, r), chosen.map(l => ({ lineId: l.lineId, basis: BigInt(l.lineNetVnd) })));
    for (const l of chosen) { affected.add(l.skuId); l.productDiscountVnd = money(parts.get(l.lineId)!); l.lineNetVnd = money(BigInt(l.lineNetVnd) - parts.get(l.lineId)!); }
    snapshots.push({ promotionId: d._id.toHexString(), version: d.version.toString(), policyId: p._id.toHexString(), policyVersion: p.revision.toString() });
  }
  let couponOutcome = cart.requestedCouponCode ? "rejected" : "none";
  if (cart.requestedCouponCode) {
    const promo = await db.collection("promotions").findOne({ kind: "order_coupon", state: "active", couponCode: cart.requestedCouponCode }, { session: s });
    const p = promo && await promotionRule(db, promo, s);
    if (promo && p) {
      const r = p.rules;
      const chosen = lines.filter(l => r.eligibilityMode === "all_skus" || r.eligibleSkuIds.some((x: ObjectId) => x.toHexString() === l.skuId)); const basis = chosen.reduce((n,l) => n + BigInt(l.lineNetVnd), 0n);
      const uses = await db.collection("couponUsages").countDocuments({ promotionId: promo._id, holdsQuota: true }, { session: s }); requireCondition(promo.committedUses.toString() === String(uses), 409, "COVERAGE_REQUIRED");
      const profile = b.userId && await db.collection("customers").findOne({ userId: b.userId }, { session: s });
      const perCustomer = ["per_customer", "both"].includes(r.quotaMode);
      if (affected.size) couponOutcome = "incompatible";
      else if (perCustomer && !profile) couponOutcome = "identity_required";
      else if (!chosen.length || basis < BigInt(r.minimumVnd.toString()) || ["total", "both"].includes(r.quotaMode) && BigInt(uses) >= BigInt(r.totalUsageLimit.toString()) || perCustomer && BigInt(await db.collection("couponUsages").countDocuments({ promotionId: promo._id, customerId: profile!._id, holdsQuota: true }, { session: s })) >= BigInt(r.perCustomerLimit.toString())) couponOutcome = "rejected";
      else { couponOutcome = "eligible"; const parts = allocate(discountAmount(basis, r), chosen.map(l => ({ lineId: l.lineId, basis: BigInt(l.lineNetVnd) }))); for (const l of chosen) { l.couponDiscountVnd = money(parts.get(l.lineId)!); l.lineNetVnd = money(BigInt(l.lineNetVnd) - parts.get(l.lineId)!); } }
      snapshots.push({ promotionId: promo._id.toHexString(), version: promo.version.toString(), policyId: p._id.toHexString(), policyVersion: p.revision.toString() });
    }
  }
  const sum = (key: "productDiscountVnd" | "couponDiscountVnd" | "lineNetVnd") => lines.reduce((n,l) => n + BigInt(l[key]), 0n);
  const shippingVnd = input.fulfillmentMode === "delivery" ? priceRules.deliveryVnd : priceRules.pickupVnd;
  const view = { id: id.toHexString(), contextType: "cart" as const, contextId: cart._id.toHexString() as string, contextVersion: cart.version.toString() as string, validUntil: new Date(Date.now() + priceRules.quoteSeconds * 1000).toISOString(), lines, pricing: { itemGrossVnd: money(lines.reduce((n,l) => n + BigInt(l.unitPriceVnd) * BigInt(l.qty), 0n)), productDiscountVnd: money(sum("productDiscountVnd")), couponDiscountVnd: money(sum("couponDiscountVnd")), shippingVnd, totalVnd: money(sum("lineNetVnd") + BigInt(shippingVnd)), pricingPolicyVersion: `SIM-COM-1:${policy._id.toHexString()}:${policy.revision}` }, ...input, couponOutcome, stockHeld: "none" as const, quotaHeld: "none" as const };
  return { view, sources: { policyId: policy._id.toHexString(), policyVersion: policy.revision.toString(), skuVersions, promotions: snapshots } };
}
export async function writeCart(client: MongoClient, db: Db, ctx: BuyerContext, intent: { action: "create" | "lines" | "coupon" | "quote"; target: string; expected: string | null; key: string; input: unknown; secret: string }) {
  const input = intent.action === "create" ? parseInput(emptyCart, intent.input) : intent.action === "lines" ? parseInput(replaceCart, intent.input) : intent.action === "coupon" ? parseInput(couponCart, intent.input) : parseInput(quoteCart, intent.input);
  const digest = createHmac("sha256", intent.secret).update(canonical({ ...intent, secret: undefined, input })).digest("hex"); const id = new ObjectId();
  try { return await client.withSession(s => s.withTransaction(async () => {
    await fence(db, s); const b = await buyer(db, ctx, intent.action === "quote", s, intent.action === "create");
    if (intent.action !== "create") await owned(db, b, intent.target, s);
    const previous = await db.collection("operations").findOne({ scopeKey: b.scope, kind: "cart", intentKey: intent.key }, { session: s });
    if (previous) { const saved = JSON.parse(previous.inputSnapshot); requireCondition(saved.digest === digest, 409, "IDEMPOTENCY_CONFLICT"); await owned(db, b, saved.cartId, s); return { view: saved.view, operation: commerceView(previous), unknown: false, replay: true }; }
    let d = intent.action === "create" ? await db.collection("carts").findOne({ ...owner(b), state: "active" }, { session: s, sort: { _id: -1 } }) : await owned(db, b, intent.target, s);
    const before = d && JSON.stringify(cartView(d));
    if (!d) { d = { ...record("SIM-P09-06:cart", b.userId), ...owner(b), userId: b.userId, guestContextKey: b.guestKey, lines: [], requestedCouponCode: null, state: "active" }; await db.collection("carts").insertOne(d, { session: s }); }
    requireCondition(d.state === "active", 409, "STATE_CONFLICT"); if (intent.action !== "create") checkVersion(d, intent.expected);
    let view: unknown, sources: unknown = null;
    if (intent.action === "lines" && "lines" in input) { for (const l of input.lines) await publicSku(db, objectId(l.skuId), s); d.lines = input.lines.map(l => ({ lineId: l.skuId, skuId: objectId(l.skuId), qty: l.qty })); }
    if (intent.action === "coupon" && "couponCode" in input) d.requestedCouponCode = input.couponCode;
    if (["lines", "coupon"].includes(intent.action)) { await db.collection("carts").updateOne({ _id: d._id, version: d.version }, { $set: { lines: d.lines, requestedCouponCode: d.requestedCouponCode }, $inc: { version: Long.ONE } }, { session: s }); d.version = d.version.add(Long.ONE); }
    if (intent.action === "quote") { const result = await preview(db, b, d, input as ReturnType<typeof quoteCart.parse>, id, s); view = result.view; sources = result.sources; } else view = cartView(d);
    const op = { ...record(b.guestKey && intent.action === "create" ? "SIM-P09-06:create-context" : "SIM-P09-06:operation", b.userId, id), scopeKey: b.scope, kind: "cart", intentKey: intent.key, inputSnapshot: JSON.stringify({ version: 1, action: intent.action, digest, cartId: d._id.toHexString(), guestExpiresAt: b.expiresAt, view, sources }), orderId: null, returnCaseId: null, state: "succeeded", assignedTo: null, nextAction: intent.action === "quote" ? "Bản xem5phút, không giữ hàng/lượt mã; chưa checkout." : "Giỏ nháp chưa giữ hàng/lượt mã.", approval: null, evidenceRefs: ["SIM-COM-1"], handoffAssessment: "not_applicable", stopResult: "not_applicable", reconcileLines: [], resultRef: `${intent.action === "quote" ? "quote" : "cart"}:${intent.action === "quote" ? id.toHexString() : d._id.toHexString()}` };
    await db.collection("operations").insertOne(op, { session: s }); await audit(db, `cart.${intent.action}`, "cart", d._id.toHexString(), b.userId, s, id, "applied", { reason: `SIM-COM-1:${intent.action}`, changes: [{ fieldPath: intent.action === "quote" ? "quote" : "cart", beforeText: intent.action === "quote" ? null : before, afterText: intent.action === "quote" ? id.toHexString() : JSON.stringify(cartView(d)) }] });
    return { view, operation: commerceView(op), unknown: false, replay: false };
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } })); }
  catch (e) { if (e instanceof Error && "hasErrorLabel" in e && typeof e.hasErrorLabel === "function" && e.hasErrorLabel("UnknownTransactionCommitResult")) return { view: null, operation: { id: id.toHexString(), version: "1", kind: "cart", state: "unknown", resultType: null, resultId: null, nextAction: "Tra cùng operation hoặc gửi lại cùng key/nội dung; không tạo ý định mới." }, unknown: true, replay: false }; throw e; }
}
export type CartView = ReturnType<typeof cartView>;
export type QuoteView = Awaited<ReturnType<typeof preview>>["view"];
