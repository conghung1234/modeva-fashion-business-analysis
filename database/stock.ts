import { Long, ObjectId, type ClientSession, type Db, type Document, type MongoClient } from "mongodb";
import { requireCondition, parseInput } from "./account-input";
import { permits, record, fence, audit, type Actor } from "./account-policy";
import { mutate, checkVersion, objectId, operationView } from "./account-service";
import { receiptCreate, receiptCount, receiptAccept, qualifyHeld } from "./stock-input";
import { availability } from "./catalogue";

export async function stockPermission(db: Db, a: Actor, code: string, s?: ClientSession) {
  requireCondition(await permits(db, a.user, code, "stock", s), 403, "FORBIDDEN");
}
export async function operationalStock(db: Db, a: Actor) { return permits(db, a.user, "stock.read_operational", "stock"); }
export async function assignedSkuIds(db: Db, a: Actor) {
  requireCondition(await permits(db, a.user, "stock.read_operational", "assigned"), 403, "FORBIDDEN");
  const requests = await db.collection("purchaseRequests").find({ assignedTo: a.user._id, outcome: "pending" }, { projection: { lines: 1 } }).toArray();
  const orders = await db.collection("orders").find({ assignedTo: a.user._id, state: { $in: ["Pending", "Confirmed", "Processing", "Shipping", "Delivered"] } }, { projection: { revisions: 1, currentRevision: 1 } }).toArray();
  const rows = [...requests.flatMap(r => r.lines), ...orders.flatMap(o => o.revisions.find((r: Document) => r.revision.equals(o.currentRevision))?.lines ?? [])];
  return [...new Map(rows.filter(r => r.skuId instanceof ObjectId).map(r => [r.skuId.toHexString(), r.skuId as ObjectId])).values()];
}
// Expected quantity belongs to the supplier evidence + SKU, not to every delivery.
// Inconsistent/unknown source quantities remain unknown, never guessed as zero.
export async function incomingFromSources(db: Db, skuId: ObjectId, s?: ClientSession) {
  const docs = await db.collection("stockDocuments").find({ kind: "receipt", "lines.skuId": skuId, state: { $ne: "rejected" } }, { session: s }).toArray();
  if (!docs.length) return null;
  const groups = new Map<string, { expected: number; applied: number }>();
  for (const d of docs) {
    const line = d.lines.find((l: Document) => l.skuId.equals(skuId));
    if (line.expectedQty === null || !d.supplierEvidenceRef) return null;
    const group = groups.get(d.supplierEvidenceRef) ?? { expected: line.expectedQty, applied: 0 };
    if (group.expected !== line.expectedQty) return null;
    if (d.appliedOperationId) group.applied += line.receivedQty;
    groups.set(d.supplierEvidenceRef, group);
  }
  let total = 0;
  for (const group of groups.values()) { if (group.applied > group.expected) return null; total += group.expected - group.applied; }
  return total <= 1000000 ? total : null;
}
export async function stockView(db: Db, a: Actor, skuId: string) {
  const id = objectId(skuId); const full = await operationalStock(db, a);
  if (!full) requireCondition((await assignedSkuIds(db, a)).some(x => x.equals(id)), 404, "NOT_FOUND");
  const sku = await db.collection("skus").findOne({ _id: id }); requireCondition(sku, 404, "NOT_FOUND");
  const asOf = new Date().toISOString();
  if (!full) {
    return { view: "assigned_availability" as const, skuId, availability: await availability(db, id), asOf };
  }
  const b = await db.collection("inventory").findOne({ skuId: id }); const known = b?.coverage === "known";
  return { view: "balance" as const, skuId, version: b?.version.toString() ?? sku.version.toString(), q: known ? b!.q as number : null, r: known ? b!.r as number : null, a: known ? b!.q - b!.r : null, h: known ? b!.h as number : null, incoming: await incomingFromSources(db, id), coverage: (b?.coverage ?? "unknown") as string, asOf };
}
export async function stockList(db: Db, a: Actor, limit: number, after?: string, skuId?: string) {
  const full = await operationalStock(db, a); const assigned = full ? null : await assignedSkuIds(db, a);
  const rows = await db.collection("skus").find({ ...(assigned ? { _id: { $in: assigned } } : {}), ...(skuId ? { _id: { $eq: objectId(skuId), ...(assigned ? { $in: assigned } : {}) } } : {}), ...(after ? { _id: { ...(assigned ? { $in: assigned } : {}), ...(skuId ? { $eq: objectId(skuId) } : {}), $gt: objectId(after) } } : {}) }).sort({ _id: 1 }).limit(limit + 1).toArray();
  return { items: await Promise.all(rows.slice(0, limit).map(r => stockView(db, a, r._id.toHexString()))), after: rows.length > limit ? rows[limit - 1]._id.toHexString() : null };
}
export async function documentFor(db: Db, a: Actor, id: string, s?: ClientSession) {
  await stockPermission(db, a, "purchase.read_receipts", s);
  const d = await db.collection("stockDocuments").findOne({ _id: objectId(id), kind: "receipt" }, { session: s }); requireCondition(d, 404, "NOT_FOUND"); return d;
}
export async function qualifiedOnLine(db: Db, documentId: ObjectId, lineId: string, s?: ClientSession) {
  const rows = await db.collection("stockMovements").find({ documentId, documentLineId: lineId, effectKey: "qualify_held" }, { session: s }).toArray();
  return rows.reduce((n, r) => n + r.deltaQ, 0);
}
export async function documentView(db: Db, d: Document, s?: ClientSession) {
  const lines = await Promise.all(d.lines.map(async (l: Document) => {
    const qualified = await qualifiedOnLine(db, d._id, l.lineId, s);
    return { lineId: l.lineId as string, skuId: l.skuId.toHexString() as string, expectedQty: l.expectedQty as number | null, receivedQty: l.receivedQty as number | null, goodQty: l.goodQty === null ? null : l.goodQty + qualified as number, quarantineQty: l.quarantineQty === null ? null : l.quarantineQty - qualified as number, countedQty: null, qAtCount: null, comparisonVersion: null, deltaQ: null };
  }));
  return { id: d._id.toHexString() as string, version: d.version.toString() as string, kind: "receipt" as const, reference: d.reference as string, state: d.state as string, lines, appliedOperationId: (d.appliedOperationId?.toHexString() ?? null) as string | null, physicalReceiptRef: d.physicalReceiptRef as string | null, approvalDecision: d.approval?.decision ?? "not_applicable" };
}
export function movementView(m: Document) {
  return { id: m._id.toHexString() as string, skuId: m.skuId.toHexString() as string, operationId: m.operationId.toHexString() as string, effectType: m.effectKey as string, deltaQ: m.deltaQ as number, deltaR: m.deltaR as number, deltaH: m.deltaH as number, qBefore: m.qBefore as number, qAfter: m.qAfter as number, rBefore: m.rBefore as number, rAfter: m.rAfter as number, hBefore: m.hBefore as number, hAfter: m.hAfter as number, occurredAt: m.occurredAt?.toISOString() ?? null, recordedAt: m.recordedAt.toISOString() as string, sourceRef: m.sourceRef as string };
}
async function appendEffect(db: Db, s: ClientSession, a: Actor | null, operationId: ObjectId, d: Document, l: Document, b: Document, dq: number, dh: number, effectKey: string) {
  const qAfter = b.q + dq, hAfter = b.h + dh;
  requireCondition(qAfter >= b.r && hAfter >= 0 && qAfter <= 1000000 && hAfter <= 1000000, 409, "STATE_CONFLICT");
  await db.collection("stockMovements").insertOne({ ...record(`SIM-P09-04:${d.reference}`, a?.user._id ?? null), occurredAt: effectKey === "receive" ? d.occurredAt : null, skuId: l.skuId, operationId, effectKey, kind: "receipt", deltaQ: dq, deltaR: 0, deltaH: dh, balanceVersionBefore: b.version, balanceVersionAfter: b.version.add(Long.ONE), reservationId: null, qBefore: b.q, rBefore: b.r, hBefore: b.h, qAfter, rAfter: b.r, hAfter, documentId: d._id, documentLineId: l.lineId, correctsId: null }, { session: s });
  await db.collection("inventory").updateOne({ _id: b._id, version: b.version }, { $set: { q: qAfter, h: hAfter, incoming: await incomingFromSources(db, l.skuId, s), lastOperationId: operationId }, $inc: { version: Long.ONE } }, { session: s });
}
export async function writeStock(client: MongoClient, db: Db, ref: string, intent: Omit<Parameters<typeof mutate>[3], "kind">) {
  const action = intent.action; const schema = { create: receiptCreate, count: receiptCount, accept: receiptAccept, qualify: qualifyHeld }[action]; requireCondition(schema, 404, "NOT_FOUND");
  const input = parseInput(schema as import("zod").ZodType<Record<string, unknown>>, intent.input) as Document;
  const capability = ["accept", "qualify"].includes(action) ? "receipt.accept_qualified" : "receipt.record_count";
  return mutate(client, db, ref, { ...intent, input, kind: ["accept", "qualify"].includes(action) ? "stock_apply" : "stock_document" }, async (a, s) => {
    await stockPermission(db, a, capability, s);
    if (action !== "create") await documentFor(db, a, intent.target, s);
  }, async (a, s, operationId) => {
    if (action === "create") {
      const ids = input.lines.map((l: Document) => objectId(l.skuId));
      requireCondition(await db.collection("skus").countDocuments({ _id: { $in: ids }, state: { $ne: "retired" } }, { session: s }) === ids.length, 422, "VALIDATION_FAILED");
      const doc = { ...record("SIM-P09-04:receipt", a.user._id), kind: "receipt", reference: input.reference, sourceReceiptKey: input.sourceReceiptKey, supplierEvidenceRef: input.supplierEvidenceRef, physicalReceiptRef: null, returnCaseId: null, countDocumentId: null, approval: null, state: "draft", appliedOperationId: null, lines: input.lines.map((l: Document) => ({ lineId: l.lineId, skuId: objectId(l.skuId), expectedQty: l.expectedQty, receivedQty: null, goodQty: null, quarantineQty: null, countedQty: null, qAtCount: null, comparisonVersion: null, deltaQ: null, inspectionRef: null, returnLineId: null })) };
      await db.collection("stockDocuments").insertOne(doc, { session: s }); return { type: "stockDocument", id: doc._id, view: await documentView(db, doc, s) };
    }
    const d = await documentFor(db, a, intent.target, s); checkVersion(d, intent.expected);
    requireCondition(input.lines.every((l: Document) => d.lines.some((x: Document) => x.lineId === l.lineId)), 422, "VALIDATION_FAILED");
    if (action !== "qualify") requireCondition(input.lines.length === d.lines.length, 422, "VALIDATION_FAILED");
    if (action === "count") {
      requireCondition(["draft", "received", "pending_review"].includes(d.state) && !d.appliedOperationId, 409, "STATE_CONFLICT");
      requireCondition(!await db.collection("stockDocuments").findOne({ _id: { $ne: d._id }, kind: "receipt", physicalReceiptRef: input.physicalReceiptRef }, { session: s }), 409, "STATE_CONFLICT");
      d.lines = d.lines.map((l: Document) => ({ ...l, receivedQty: input.lines.find((x: Document) => x.lineId === l.lineId).receivedQty }));
      d.physicalReceiptRef = input.physicalReceiptRef; d.occurredAt = input.occurredAt ? new Date(input.occurredAt) : null; d.state = "received";
    } else {
      requireCondition(action === "accept" ? d.state === "received" && !d.appliedOperationId : d.state === "applied" && !!d.appliedOperationId, 409, "STATE_CONFLICT");
      let review = "";
      for (const l of d.lines) {
        const line = input.lines.find((x: Document) => x.lineId === l.lineId); if (!line) continue;
        const b = await db.collection("inventory").findOne({ skuId: l.skuId }, { session: s });
        if (!b || b.coverage !== "known") review = "Cần số dư đầu kỳ có nguồn rõ trước khi áp kho.";
        if (action === "accept") {
          requireCondition(line.goodQty + line.quarantineQty === l.receivedQty, 422, "VALIDATION_FAILED");
          if (l.expectedQty === null) review = "Chưa có lượng dự kiến có nguồn; cần đối soát.";
          const other = await db.collection("stockDocuments").find({ kind: "receipt", supplierEvidenceRef: d.supplierEvidenceRef, _id: { $ne: d._id }, "lines.skuId": l.skuId, state: { $ne: "rejected" } }, { session: s }).toArray();
          const receivedBefore = other.filter(x => x.appliedOperationId).reduce((n, x) => n + x.lines.find((v: Document) => v.skuId.equals(l.skuId)).receivedQty, 0);
          if (other.some(x => x.lines.find((v: Document) => v.skuId.equals(l.skuId)).expectedQty !== l.expectedQty) || l.expectedQty !== null && receivedBefore + l.receivedQty > l.expectedQty) review = "Nguồn dự kiến mâu thuẫn hoặc thực nhận cộng dồn vượt nguồn; cần đối soát.";
        } else {
          requireCondition(line.qualifiedQty <= l.quarantineQty - await qualifiedOnLine(db, d._id, l.lineId, s), 409, "STATE_CONFLICT");
        }
      }
      if (review) {
        if (action === "accept") await db.collection("stockDocuments").updateOne({ _id: d._id, version: d.version }, { $set: { state: "pending_review" }, $inc: { version: Long.ONE } }, { session: s });
        return { type: "stockDocument", id: d._id, registryState: "needs_review", nextAction: review, view: { ...await documentView(db, { ...d, state: action === "accept" ? "pending_review" : d.state, version: action === "accept" ? d.version.add(Long.ONE) : d.version }, s), nextAction: review } };
      }
      requireCondition(action !== "accept" || d.lines.some((l: Document) => l.receivedQty > 0), 422, "VALIDATION_FAILED");
      if (action === "accept") { d.lines = d.lines.map((l: Document) => { const line = input.lines.find((x: Document) => x.lineId === l.lineId); return { ...l, goodQty: line.goodQty, quarantineQty: line.quarantineQty, inspectionRef: line.inspectionRef }; }); d.appliedOperationId = operationId; d.state = "applied"; }
      await db.collection("stockDocuments").updateOne({ _id: d._id }, { $set: { lines: d.lines, appliedOperationId: d.appliedOperationId, state: d.state } }, { session: s });
      for (const line of input.lines) {
        const l = d.lines.find((l: Document) => l.lineId === line.lineId); const b = await db.collection("inventory").findOne({ skuId: l.skuId }, { session: s });
        const dq = action === "accept" ? line.goodQty : line.qualifiedQty; const dh = action === "accept" ? line.quarantineQty : -line.qualifiedQty;
        await appendEffect(db, s, a, operationId, d, l, b!, dq, dh, action === "accept" ? "receive" : "qualify_held");
      }
    }
    await db.collection("stockDocuments").updateOne({ _id: d._id, version: d.version }, { $set: { lines: d.lines, state: d.state, physicalReceiptRef: d.physicalReceiptRef, occurredAt: d.occurredAt, appliedOperationId: d.appliedOperationId }, $inc: { version: Long.ONE } }, { session: s });
    d.version = d.version.add(Long.ONE);
    return { type: "stockDocument", id: d._id, view: await documentView(db, d, s), changes: [{ fieldPath: "receipt_action", beforeText: intent.expected, afterText: JSON.stringify({ action, reason: input.reason, lines: input.lines, physicalReceiptRef: input.physicalReceiptRef ?? d.physicalReceiptRef, occurredAt: input.occurredAt ?? null }) }] };
  });
}
export async function stockOperation(db: Db, a: Actor, id: string) {
  const op = await db.collection("operations").findOne({ _id: objectId(id), $or: [{ actorId: a.user._id }, { assignedTo: a.user._id }], kind: { $in: ["stock_document", "stock_apply"] } }); requireCondition(op, 404, "NOT_FOUND");
  const saved = JSON.parse(op.inputSnapshot);
  if (typeof saved.action === "string" && saved.action.startsWith("inventory_")) return (await import("./inventory")).inventoryOperation(db, a, id);
  requireCondition(op.actorId?.equals(a.user._id), 404, "NOT_FOUND"); await stockPermission(db, a, ["accept", "qualify"].includes(saved.action) ? "receipt.accept_qualified" : "receipt.record_count");
  if (saved.target !== "new") await documentFor(db, a, saved.target);
  return operationView(op);
}
// Explicit local opening evidence only. Never called by an HTTP receipt or seed.
export async function initializeZeroStock(client: MongoClient, db: Db, skuId: string, evidence: string) {
  requireCondition(/^SIM-[A-Za-z0-9:_-]{5,110}$/.test(evidence), 422, "VALIDATION_FAILED"); const id = objectId(skuId);
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db, s); requireCondition(await db.collection("skus").findOne({ _id: id }, { session: s }), 404, "NOT_FOUND");
    const existing = await db.collection("inventory").findOne({ skuId: id }, { session: s });
    if (existing) { const old = await db.collection("stockMovements").findOne({ skuId: id, effectKey: "opening_zero", sourceRef: evidence }, { session: s }); requireCondition(old, 409, "STATE_CONFLICT"); return { inserted: false }; }
    requireCondition(!await db.collection("stockMovements").findOne({ skuId: id }, { session: s }) && !await db.collection("stockReservations").findOne({ skuId: id }, { session: s }) && !await db.collection("orders").findOne({ "revisions.lines.skuId": id }, { session: s }) && !await db.collection("stockDocuments").findOne({ "lines.skuId": id, $or: [{ appliedOperationId: { $ne: null } }, { lines: { $elemMatch: { skuId: id, receivedQty: { $ne: null } } } }, { lines: { $elemMatch: { skuId: id, countedQty: { $ne: null } } } }] }, { session: s }), 409, "STATE_CONFLICT");
    const operationId = new ObjectId(); const balance = { ...record("SIM-P09-04:opening-zero"), skuId: id, q: 0, r: 0, h: 0, incoming: await incomingFromSources(db, id, s), coverage: "known", lastOperationId: operationId };
    await db.collection("inventory").insertOne(balance, { session: s });
    await db.collection("stockMovements").insertOne({ ...record(evidence), skuId: id, operationId, effectKey: "opening_zero", kind: "receipt", deltaQ: 0, deltaR: 0, deltaH: 0, balanceVersionBefore: Long.ZERO, balanceVersionAfter: Long.ONE, reservationId: null, qBefore: 0, rBefore: 0, hBefore: 0, qAfter: 0, rAfter: 0, hAfter: 0, documentId: null, documentLineId: null, correctsId: null }, { session: s });
    await db.collection("operations").insertOne({ ...record("SIM-P09-04:opening-zero", null, operationId), scopeKey: `local-opening:${skuId}`, kind: "stock_apply", intentKey: "opening_zero", inputSnapshot: JSON.stringify({ evidence, baseline: "verified_empty_simulation" }), orderId: null, returnCaseId: null, state: "succeeded", assignedTo: null, nextAction: "", approval: null, evidenceRefs: [evidence], handoffAssessment: "not_applicable", stopResult: "not_applicable", reconcileLines: [], resultRef: `sku:${skuId}` }, { session: s });
    await audit(db, "stock.local_opening_zero", "sku", skuId, null, s, operationId, "applied", { reason: evidence, changes: [{ fieldPath: "baseline", beforeText: "unknown", afterText: "Q0/R0/H0 verified simulated opening" }] });
    return { inserted: true };
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
}
