import { Long, ObjectId, type Db, type Document, type ClientSession, type MongoClient } from "mongodb";
import { requireCondition, parseInput } from "./account-input";
import { permits, record, type Actor } from "./account-policy";
import { mutate, objectId, checkVersion, operationView } from "./account-service";
import * as inputs from "./catalogue-input";
import { storeId } from "./common";
import { publicAssets, fashionCredit, fashionRights } from "../src/lib/assets";

export const assetRights = fashionRights;
export const assetCredit = fashionCredit;
// Existing records keep their original metadata; only these reviewed credits are accepted.
const legacyAssetCredit = "MODEVA / OpenAI image_gen, P07-02";
export async function catalogueAccess(db: Db, a: Actor, write = false, s?: ClientSession) {
  return await permits(db, a.user, "catalogue.write_master", "catalogue", s) || (!write && await permits(db, a.user, "catalogue.propose_identity", "catalogue", s));
}
function base(d: Document) { return { id: d._id.toHexString() as string, version: d.version.toString() as string, name: String(d.name), slug: String(d.slug) }; }
export function categoryView(d: Document) { return { ...base(d), parentId: d.parentId?.toHexString() ?? null, state: String(d.state) }; }
function validMedia(m: Document) { return !!publicAssets[m.assetKey] && m.rightsRef === assetRights && [assetCredit, legacyAssetCredit].includes(m.credit) && !!m.alt; }
export async function availability(db: Db, skuId: ObjectId, s?: ClientSession) {
  const balance = await db.collection("inventory").findOne({ skuId }, { session: s });
  return !balance || balance.coverage !== "known" ? "unknown" : balance.q > balance.r ? "in_stock" : "out_of_stock";
}
export async function productView(db: Db, p: Document, mode: "public" | "master" | "identity", s?: ClientSession) {
  const rows = await db.collection("skus").find({ productId: p._id, ...(mode === "public" ? { state: "active" } : {}) }, { session: s }).sort({ _id: 1 }).limit(101).toArray();
  requireCondition(rows.length <= 100, 422, "VALIDATION_FAILED");
  const skus = await Promise.all(rows.map(async sku => {
    const identity = { id: sku._id.toHexString(), version: sku.version.toString(), code: sku.code as string, sizeCode: sku.sizeCode as string, colorCode: sku.colorCode as string, state: sku.state as string };
    if (mode === "identity") return identity;
    if (mode === "master") return { identity, currentPriceVnd: sku.currentPriceVnd.toString() as string };
    return { id: identity.id, code: identity.code, sizeCode: identity.sizeCode, colorCode: identity.colorCode, priceVnd: sku.currentPriceVnd.toString() as string, availability: await availability(db, sku._id, s) };
  }));
  const shared = { ...base(p), categoryIds: p.categoryIds.map((x: ObjectId) => x.toHexString()) as string[], sizeGuide: p.sizeGuide ?? null, skus };
  if (mode === "identity") return { ...shared, view: "identity", state: p.state };
  const media = p.media.filter((m: Document) => mode !== "public" || m.state === "published" && validMedia(m)).map((m: Document) => mode === "public" ? { assetKey: m.assetKey, path: publicAssets[m.assetKey].src, alt: m.alt, credit: assetCredit } : { assetKey: m.assetKey, alt: m.alt, credit: m.credit, rightsRef: m.rightsRef, state: m.state });
  return mode === "public" ? { ...shared, description: p.description as string, media } : { ...shared, view: "master", state: p.state, description: p.description, media };
}
export type PublicProduct = Awaited<ReturnType<typeof publicProduct>>;
export async function publicProduct(db: Db, id: string, s?: ClientSession) {
  const p = await db.collection("products").findOne({ _id: objectId(id), state: "published" }, { session: s });
  requireCondition(p && p.media.some((m: Document) => m.state === "published" && validMedia(m)), 404, "NOT_FOUND");
  const v = await productView(db, p, "public", s); requireCondition(v.skus.length, 404, "NOT_FOUND"); return v;
}
export type After = { id: string; value: string };
export async function searchProducts(db: Db, query: inputs.Search, after?: After) {
  const match: Document = { state: "published", ...(query.categoryId ? { categoryIds: objectId(query.categoryId) } : {}) };
  if (query.q) match.$or = ["name", "description"].map(k => ({ [k]: { $regex: query.q!.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }));
  const skuMatch: Document = { state: "active", ...(query.sizeCode ? { sizeCode: query.sizeCode } : {}), ...(query.colorCode ? { colorCode: query.colorCode } : {}) };
  if (query.minPriceVnd || query.maxPriceVnd) skuMatch.currentPriceVnd = { ...(query.minPriceVnd ? { $gte: Long.fromString(query.minPriceVnd) } : {}), ...(query.maxPriceVnd ? { $lte: Long.fromString(query.maxPriceVnd) } : {}) };
  const field = query.sort.startsWith("price") ? "sortPrice" : query.sort === "name_asc" ? "name" : "_id";
  const direction = ["price_desc", "newest"].includes(query.sort) ? -1 : 1;
  const pipeline: Document[] = [{ $match: match }, { $lookup: { from: "skus", localField: "_id", foreignField: "productId", pipeline: [{ $match: skuMatch }], as: "matching" } }, { $match: { "matching.0": { $exists: true } } }, { $set: { sortPrice: { $min: "$matching.currentPriceVnd" } } }];
  if (after) {
    const op = direction === 1 ? "$gt" : "$lt";
    const val = field === "sortPrice" ? Long.fromString(after.value) : field === "_id" ? objectId(after.id) : after.value;
    pipeline.push({ $match: { $or: [{ [field]: { [op]: val } }, { [field]: val, _id: { [op]: objectId(after.id) } }] } });
  }
  pipeline.push({ $sort: { [field]: direction, ...(field !== "_id" ? { _id: direction } : {}) } });
  // Consume until one extra eligible product, including across unpublished media rows.
  const items: PublicProduct[] = []; let last: After | undefined;
  const cursor = db.collection("products").aggregate(pipeline);
  try { for await (const p of cursor) {
    if (!p.media.some((m: Document) => m.state === "published" && validMedia(m))) continue;
    if (items.length === query.limit) return { items, after: last! };
    items.push(await publicProduct(db, p._id.toHexString())); last = { id: p._id.toHexString(), value: String(p[field]) };
  } } finally { await cursor.close(); }
  return { items, after: null };
}
export async function workProducts(db: Db, a: Actor, limit = 20, after?: string) {
  requireCondition(await catalogueAccess(db, a), 403, "FORBIDDEN");
  const master = await catalogueAccess(db, a, true);
  const rows = await db.collection("products").find(after ? { _id: { $gt: objectId(after) } } : {}).sort({ _id: 1 }).limit(limit + 1).toArray();
  return { items: await Promise.all(rows.slice(0, limit).map(p => productView(db, p, master ? "master" : "identity"))), after: rows.length > limit ? rows[limit - 1]._id.toHexString() : null };
}
export async function writeCatalogue(client: MongoClient, db: Db, ref: string, intent: Omit<Parameters<typeof mutate>[3], "kind">) {
  const action = intent.action; const target = intent.target;
  const schemas = { publication: inputs.publicationInput, categoryCreate: inputs.categoryCreate, categoryPatch: inputs.categoryPatch, productCreate: inputs.productCreate, productPatch: inputs.productPatch, publish: inputs.reasonInput, retire: inputs.reasonInput, skuCreate: inputs.skuCreate, skuPatch: inputs.skuPatch, media: inputs.mediaReplace, guide: inputs.guideReplace, proposal: inputs.proposalInput };
  requireCondition(action in schemas, 404, "NOT_FOUND");
  // Each command validates a strict field allowlist before entering the transaction.
  const input = parseInput(schemas[action as keyof typeof schemas] as import("zod").ZodType<Record<string, unknown>>, intent.input) as Document;
  return mutate(client, db, ref, { ...intent, input, kind: "catalogue" }, async (a, s) => {
    if (action === "publication") { requireCondition(await permits(db, a.user, "policy.edit_publication", "catalogue", s), 403, "FORBIDDEN"); return; }
    requireCondition(action === "proposal" ? await permits(db, a.user, "catalogue.propose_identity", "catalogue", s) : await catalogueAccess(db, a, true, s), 403, "FORBIDDEN");
    if (action === "retire") requireCondition(await permits(db, a.user, "catalogue.archive", "catalogue", s), 403, "FORBIDDEN");
  }, async (a, s) => {
    if (action === "publication") {
      const store = await db.collection("storeConfig").findOne({ _id: storeId }, { session: s });
      requireCondition(store && store.version.subtract(Long.ONE).toString() === intent.expected, 412, "PRECONDITION_FAILED");
      const old = await db.collection("policies").find({ policyKey: input.policyKey, kind: "storefront" }, { session: s }).sort({ revision: -1 }).limit(1).next();
      const policy = { ...record("SIM-P09-03:publication", a.user._id), policyKey: input.policyKey, revision: old ? old.revision.add(Long.ONE) : Long.ONE, kind: "storefront", coverage: "complete", state: "published", contentText: JSON.stringify({ title: input.title, contentText: input.contentText, sourceRef: input.sourceRef }), rules: null, effectiveFrom: new Date(), effectiveTo: null, authorityRef: "SIM-FND-1", assetKey: null };
      await db.collection("policies").insertOne(policy, { session: s });
      await db.collection("storeConfig").updateOne({ _id: storeId }, { $set: { policyBindings: [...store.policyBindings.filter((b: Document) => b.policyKey !== input.policyKey), { policyKey: input.policyKey, policyId: policy._id }] } }, { session: s });
      return { type: "policy", id: policy._id, view: publicationView(policy), changes: [{ fieldPath: "contentText", beforeText: old?.contentText ?? null, afterText: policy.contentText }] };
    }
    const collection = action.startsWith("category") ? "categories" : action === "skuPatch" ? "skus" : "products";
    const fresh = ["categoryCreate", "productCreate", "proposal"].includes(action);
    const original = fresh ? null : await db.collection(collection).findOne({ _id: objectId(target) }, { session: s });
    if (!fresh) { requireCondition(original, 404, "NOT_FOUND"); checkVersion(original, intent.expected); requireCondition(original.state !== "retired", 409, "STATE_CONFLICT"); }
    const id = original?._id ?? new ObjectId(); let change: Document = {};
    if (action.startsWith("category")) {
      if (input.parentId) {
        const visited = new Set([id.toHexString()]); let parent: string | null = input.parentId;
        while (parent) { requireCondition(!visited.has(parent), 422, "VALIDATION_FAILED"); visited.add(parent); const row: Document | null = await db.collection("categories").findOne({ _id: objectId(parent), state: { $ne: "retired" } }, { session: s }); requireCondition(row, 422, "VALIDATION_FAILED"); parent = row.parentId?.toHexString() ?? null; }
      }
      change = { name: input.name, parentId: input.parentId ? objectId(input.parentId) : null, ...(fresh ? { slug: input.slug, state: "draft" } : { state: input.state }) };
    } else if (action.startsWith("product")) {
      requireCondition(await db.collection("categories").countDocuments({ _id: { $in: input.categoryIds.map(objectId) }, state: original?.state === "published" ? "published" : { $ne: "retired" } }, { session: s }) === input.categoryIds.length, 422, "VALIDATION_FAILED");
      change = { name: input.name, categoryIds: input.categoryIds.map(objectId), description: input.description, ...(fresh ? { slug: input.slug, state: "draft", media: [], sizeGuide: null } : {}) };
    } else if (action === "skuCreate") {
      requireCondition(await db.collection("skus").countDocuments({ productId: id }, { session: s }) < 100, 422, "VALIDATION_FAILED");
      const sku = { ...record("SIM-P09-03:sku", a.user._id), productId: id, code: input.code, sizeCode: input.sizeCode, colorCode: input.colorCode, currentPriceVnd: Long.fromString(input.currentPriceVnd), state: "not_for_sale" };
      await db.collection("skus").insertOne(sku, { session: s });
    } else if (action === "skuPatch") { requireCondition(await db.collection("products").findOne({ _id: original!.productId, state: { $ne: "retired" } }, { session: s }), 409, "STATE_CONFLICT"); change = { currentPriceVnd: Long.fromString(input.currentPriceVnd), state: input.state }; }
    else if (action === "media") {
      requireCondition(input.media.every(validMedia), 422, "VALIDATION_FAILED"); change = { media: input.media.map((m: Document) => ({ ...m, path: publicAssets[m.assetKey].src })) };
      if (original?.state === "published") requireCondition(change.media.some((m: Document) => m.state === "published"), 422, "VALIDATION_FAILED");
    } else if (action === "guide") {
      const sizes = await db.collection("skus").distinct("sizeCode", { productId: id }, { session: s });
      requireCondition(input.sizeGuide.rows.every((r: Document) => sizes.includes(r.sizeCode)), 422, "VALIDATION_FAILED"); change = { sizeGuide: input.sizeGuide };
    } else if (action === "publish") {
      requireCondition(original?.media.some((m: Document) => m.state === "published" && validMedia(m)) && original.sizeGuide?.creditRef && await db.collection("skus").countDocuments({ productId: id, state: "active" }, { session: s }) > 0, 422, "COVERAGE_REQUIRED");
      requireCondition(await db.collection("categories").countDocuments({ _id: { $in: original!.categoryIds }, state: "published" }, { session: s }) === original!.categoryIds.length, 422, "COVERAGE_REQUIRED"); change = { state: "published" };
    } else if (action === "retire") change = { state: "retired" };
    else if (action === "proposal") {
      if (input.productId) requireCondition(await db.collection("products").findOne({ _id: objectId(input.productId) }, { session: s }), 404, "NOT_FOUND");
      // Proposal is a durable request in the existing registry, with no master or inventory effect.
      return { type: "proposal", id, registryState: "requested", view: { id: id.toHexString(), proposedName: input.proposedName, proposedSkuCode: input.proposedSkuCode, productId: input.productId, reason: input.reason, state: "requested" } };
    }
    if (fresh) await db.collection(collection).insertOne({ ...record("SIM-P09-03:catalogue", a.user._id, id), ...change }, { session: s });
    else await db.collection(collection).updateOne({ _id: id, version: original!.version }, { $set: change, $inc: { version: Long.ONE } }, { session: s });
    return { type: collection === "categories" ? "category" : collection === "skus" ? "sku" : "product", id, view: { id: id.toHexString(), version: fresh ? "1" : original!.version.add(Long.ONE).toString() }, changes: Object.keys(change).map(fieldPath => ({ fieldPath, beforeText: original ? JSON.stringify(original[fieldPath] ?? null) : null, afterText: JSON.stringify(change[fieldPath]) })) };
  });
}
export async function catalogueOperation(db: Db, a: Actor, id: string) {
  const op = await db.collection("operations").findOne({ _id: objectId(id), actorId: a.user._id, kind: "catalogue" }); requireCondition(op, 404, "NOT_FOUND");
  const saved = JSON.parse(op.inputSnapshot);
  requireCondition(saved.action === "publication" ? await permits(db, a.user, "policy.edit_publication", "catalogue") : saved.action === "proposal" ? await permits(db, a.user, "catalogue.propose_identity", "catalogue") : await catalogueAccess(db, a, true), 403, "FORBIDDEN");
  if (saved.action === "publication") requireCondition(await permits(db, a.user, "policy.edit_publication", "catalogue"), 403, "FORBIDDEN");
  if (saved.action === "retire") requireCondition(await permits(db, a.user, "catalogue.archive", "catalogue"), 403, "FORBIDDEN");
  return { ...operationView(op), result: saved.view };
}

export function publicationView(p: Document) {
  const body = JSON.parse(p.contentText);
  return { policyKey: p.policyKey, version: p.revision.toString(), title: body.title, contentText: body.contentText, effectiveFrom: p.effectiveFrom?.toISOString() ?? null, evidenceType: "simulated" };
}
export async function publicPolicy(db: Db, key: string) {
  requireCondition(["shipping", "returns", "contact", "about"].includes(key), 404, "NOT_FOUND");
  const store = await db.collection("storeConfig").findOne({ _id: storeId }); const binding = store?.policyBindings.find((b: Document) => b.policyKey === key);
  const p = binding && await db.collection("policies").findOne({ _id: binding.policyId, policyKey: key, kind: "storefront", state: "published", effectiveFrom: { $lte: new Date() }, effectiveTo: null });
  requireCondition(p, 404, "NOT_FOUND"); return publicationView(p);
}
