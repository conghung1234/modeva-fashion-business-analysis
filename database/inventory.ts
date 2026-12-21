import { Long, ObjectId, type ClientSession, type Db, type Document, type MongoClient } from "mongodb";
import { AccountError, parseInput, requireCondition } from "./account-input";
import { permits, record, type Actor, type User } from "./account-policy";
import { mutate, checkVersion, objectId, operationView } from "./account-service";
import { incomingFromSources, stockPermission } from "./stock";
import { countCreate, countRecord, adjustmentCreate, inventoryReason } from "./inventory-input";

export const inventoryCodes = ["inventory.record_count", "inventory.adjust_request", "inventory.adjust_approve", "inventory.adjust_apply"] as const;
const commandCapability: Record<string, string> = { "inventory_count.create": inventoryCodes[0], "inventory_count.record": inventoryCodes[0], "inventory_count.submit": inventoryCodes[0], "inventory_adjustment.create": inventoryCodes[1], "inventory_adjustment.approve": inventoryCodes[2], "inventory_adjustment.apply": inventoryCodes[3] };
type Anchor = { skuId: string; version: string; q: number; r: number; h: number; at: string; lastOperationId: string };
type PersonProof = { id: string; personKey: string; identityEvidenceRef: string; authVersion: string };
function person(u: User): PersonProof {
  requireCondition(u.personKey && u.identityEvidenceRef && u.state === "active", 403, "FORBIDDEN");
  return { id: u._id.toHexString(), personKey: u.personKey, identityEvidenceRef: u.identityEvidenceRef, authVersion: u.authVersion.toString() };
}
async function currentPerson(db: Db, proof: PersonProof, code: string, s?: ClientSession) {
  const u = await db.collection<User>("users").findOne({ _id: objectId(proof.id) }, { session: s });
  requireCondition(u && u.state === "active" && u.personKey === proof.personKey && u.identityEvidenceRef === proof.identityEvidenceRef && u.authVersion.toString() === proof.authVersion && await permits(db, u, code, "stock", s), 403, "FORBIDDEN"); return u;
}
export async function inventoryReadPermission(db: Db, a: Actor, kind: string, s?: ClientSession) {
  requireCondition(["count", "adjustment"].includes(kind), 422, "VALIDATION_FAILED");
  const codes = kind === "count" ? [inventoryCodes[0]] : inventoryCodes.slice(1);
  let allowed = false; for (const code of codes) if (await permits(db, a.user, code, "stock", s)) allowed = true;
  requireCondition(allowed, 403, "FORBIDDEN");
}
export async function inventoryDocument(db: Db, a: Actor, id: string, s?: ClientSession) {
  let access = false; for (const code of inventoryCodes) if (await permits(db, a.user, code, "stock", s)) access = true;
  requireCondition(access, 403, "FORBIDDEN");
  const d = await db.collection("stockDocuments").findOne({ _id: objectId(id), kind: { $in: ["count", "adjustment"] } }, { session: s }); requireCondition(d, 404, "NOT_FOUND");
  await inventoryReadPermission(db, a, d.kind, s); return d;
}
export function inventoryDocumentView(d: Document) {
  return { id: d._id.toHexString() as string, version: d.version.toString() as string, kind: d.kind as string, reference: d.reference as string, state: d.state as string, lines: d.lines.map((l: Document) => ({ lineId: l.lineId as string, skuId: l.skuId.toHexString() as string, expectedQty: null, receivedQty: null, goodQty: null, quarantineQty: null, countedQty: l.countedQty as number | null, qAtCount: l.qAtCount as number | null, comparisonVersion: l.comparisonVersion?.toString() ?? null, deltaQ: l.deltaQ as number | null })), appliedOperationId: d.appliedOperationId?.toHexString() ?? null, physicalReceiptRef: null, approvalDecision: d.kind === "adjustment" ? d.approval?.decision ?? "pending" : "not_applicable" };
}
function anchor(b: Document, at: Date): Anchor { return { skuId: b.skuId.toHexString(), version: b.version.toString(), q: b.q, r: b.r, h: b.h, at: at.toISOString(), lastOperationId: b.lastOperationId.toHexString() }; }
function bridgeError() { return new AccountError(409, "COVERAGE_REQUIRED", [{ field: "movements", code: "BRIDGE_REQUIRED", message: "Thiếu chuỗi sổ hoặc mốc xảy ra. Cần đối soát và lập kiểm kê mới theo nguồn đã rõ." }]); }
// Require the complete version chain, matching before/after quantities, committed
// operations and known event times. No clamping, inferred timestamps or force-set.
export async function inventoryBridge(db: Db, from: Anchor, s?: ClientSession) {
  const b = await db.collection("inventory").findOne({ skuId: objectId(from.skuId), coverage: "known" }, { session: s }); requireCondition(b, 409, "COVERAGE_REQUIRED");
  let version = Long.fromString(from.version); let q = from.q, r = from.r, h = from.h; let lastAt = new Date(from.at).getTime();
  if (b.version.lessThan(version)) throw bridgeError();
  const rows = await db.collection("stockMovements").find({ skuId: b.skuId, balanceVersionAfter: { $gt: version, $lte: b.version } }, { session: s }).sort({ balanceVersionAfter: 1 }).toArray();
  for (const m of rows) {
    const eventAt = m.occurredAt?.getTime();
    if (["adjustment", "correction"].includes(m.kind) || !m.balanceVersionBefore.equals(version) || !m.balanceVersionAfter.equals(version.add(Long.ONE)) || m.qBefore !== q || m.rBefore !== r || m.hBefore !== h || m.qAfter !== q + m.deltaQ || m.rAfter !== r + m.deltaR || m.hAfter !== h + m.deltaH || m.rAfter < 0 || m.qAfter < m.rAfter || m.hAfter < 0 || eventAt === undefined || eventAt <= new Date(from.at).getTime() || eventAt < lastAt || eventAt > m.recordedAt.getTime() || !await db.collection("operations").findOne({ _id: m.operationId, state: "succeeded" }, { session: s })) throw bridgeError();
    version = m.balanceVersionAfter; q = m.qAfter; r = m.rAfter; h = m.hAfter; lastAt = eventAt;
  }
  if (!version.equals(b.version) || q !== b.q || r !== b.r || h !== b.h || b.lastOperationId.toHexString() !== (rows.length ? rows[rows.length - 1].operationId.toHexString() : from.lastOperationId)) throw bridgeError();
  return { balance: b, rows };
}
async function countProof(db: Db, d: Document, s?: ClientSession) {
  const ref = d.lines[0]?.inspectionRef; requireCondition(typeof ref === "string" && /^operation:[a-f0-9]{24}$/.test(ref) && d.lines.every((l: Document) => l.inspectionRef === ref), 409, "COVERAGE_REQUIRED");
  const op = await db.collection("operations").findOne({ _id: objectId(ref.slice(10)), kind: "stock_document", resultRef: `stockDocument:${d._id.toHexString()}`, state: "succeeded", actorId: d.actorId }, { session: s }); requireCondition(op, 409, "COVERAGE_REQUIRED");
  const saved = JSON.parse(op.inputSnapshot); requireCondition(["inventory_count.create", "inventory_count.record"].includes(saved.action) && saved.view?.anchors && saved.view?.actorEvidence, 409, "COVERAGE_REQUIRED");
  return saved.view as { anchors: Anchor[]; actorEvidence: PersonProof };
}
async function sourceCount(db: Db, id: ObjectId, s: ClientSession) { const d = await db.collection("stockDocuments").findOne({ _id: id, kind: "count", state: "inspected" }, { session: s }); requireCondition(d, 409, "STATE_CONFLICT"); return d; }
function context(d: Document) { requireCondition(d.approval?.requesterContextRef, 409, "COVERAGE_REQUIRED"); return JSON.parse(d.approval.requesterContextRef) as { requester: PersonProof; counter: PersonProof; countVersion: string; approver?: PersonProof; executorId?: string; approvedDocumentVersion?: string }; }
async function validateParticipants(db: Db, d: Document, s?: ClientSession) {
  const c = context(d); await currentPerson(db, c.requester, inventoryCodes[1], s); await currentPerson(db, c.counter, inventoryCodes[0], s); return c;
}
async function validateExecutor(db: Db, a: Actor, d: Document, s?: ClientSession) {
  const c = await validateParticipants(db, d, s);
  requireCondition(d.approval.decision === "approved" && c.approver && c.executorId === a.user._id.toHexString(), 403, "FORBIDDEN");
  const approver = await currentPerson(db, c.approver, inventoryCodes[2], s);
  requireCondition(approver.personKey !== c.requester.personKey && approver.personKey !== c.counter.personKey && c.approver.id === d.approval.approvedBy.toHexString() && d.approval.authorityRef === "SIM-FND-1" && c.approvedDocumentVersion === (d.state === "applied" ? d.version.subtract(Long.ONE) : d.version).toString(), 403, "FORBIDDEN"); return c;
}
function blankLine(id: ObjectId, lineId: string) { return { lineId, skuId: id, expectedQty: null, receivedQty: null, goodQty: null, quarantineQty: null, countedQty: null, qAtCount: null as number | null, comparisonVersion: null as Long | null, deltaQ: null as number | null, inspectionRef: null as string | null, returnLineId: null }; }
export async function writeInventory(client: MongoClient, db: Db, ref: string, intent: Omit<Parameters<typeof mutate>[3], "kind">) {
  const action = intent.action; const schemas = { "inventory_count.create": countCreate, "inventory_count.record": countRecord, "inventory_count.submit": inventoryReason, "inventory_adjustment.create": adjustmentCreate, "inventory_adjustment.approve": inventoryReason, "inventory_adjustment.apply": inventoryReason };
  requireCondition(action in schemas, 404, "NOT_FOUND"); const input = parseInput(schemas[action as keyof typeof schemas] as import("zod").ZodType<Record<string, unknown>>, intent.input) as Document;
  const kind = action === "inventory_adjustment.apply" ? "stock_apply" : "stock_document";
  return mutate(client, db, ref, { ...intent, input, kind }, async (a, s) => {
    await stockPermission(db, a, commandCapability[action], s);
    if (action.endsWith(".create")) return;
    const d = await db.collection("stockDocuments").findOne({ _id: objectId(intent.target), kind: action.startsWith("inventory_count.") ? "count" : "adjustment" }, { session: s }); requireCondition(d, 404, "NOT_FOUND");
    if (action === "inventory_adjustment.apply") await validateExecutor(db, a, d, s);
    if (action === "inventory_adjustment.approve") { const c = await validateParticipants(db, d, s); requireCondition(a.user.personKey !== c.requester.personKey && a.user.personKey !== c.counter.personKey, 403, "FORBIDDEN"); }
  }, async (a, s, operationId) => {
    if (action === "inventory_count.create") {
      const d = { ...record("SIM-P09-05:count", a.user._id), kind: "count", reference: input.reference, sourceReceiptKey: null, supplierEvidenceRef: null, physicalReceiptRef: null, returnCaseId: null, countDocumentId: null, lines: [] as Document[], approval: null, state: "draft", appliedOperationId: null };
      const anchors: Anchor[] = [];
      for (const [i, id] of input.skuIds.entries()) {
        requireCondition(await db.collection("skus").findOne({ _id: objectId(id) }, { session: s }), 422, "VALIDATION_FAILED");
        const b = await db.collection("inventory").findOne({ skuId: objectId(id), coverage: "known" }, { session: s }); requireCondition(b, 409, "COVERAGE_REQUIRED");
        requireCondition(await db.collection("stockMovements").countDocuments({ skuId: b.skuId, balanceVersionAfter: b.version }, { session: s }) === 1 && await db.collection("stockMovements").findOne({ skuId: b.skuId, operationId: b.lastOperationId, balanceVersionAfter: b.version, qAfter: b.q, rAfter: b.r, hAfter: b.h }, { session: s }) && await db.collection("operations").findOne({ _id: b.lastOperationId, state: "succeeded" }, { session: s }), 409, "COVERAGE_REQUIRED");
        d.lines.push({ ...blankLine(b.skuId, `line${String(i + 1).padStart(4, "0")}`), qAtCount: b.q, comparisonVersion: b.version, inspectionRef: `operation:${operationId.toHexString()}` }); anchors.push(anchor(b, d.recordedAt));
      }
      await db.collection("stockDocuments").insertOne(d, { session: s });
      return { type: "stockDocument", id: d._id, view: { ...inventoryDocumentView(d), anchors, actorEvidence: person(a.user) } };
    }
    if (action === "inventory_adjustment.create") {
      const count = await sourceCount(db, objectId(input.countDocumentId), s); const proof = await countProof(db, count, s); await currentPerson(db, proof.actorEvidence, inventoryCodes[0], s);
      const d = { ...record("SIM-P09-05:adjustment", a.user._id), kind: "adjustment", reference: input.reference, sourceReceiptKey: null, supplierEvidenceRef: null, physicalReceiptRef: null, returnCaseId: null, countDocumentId: count._id, lines: [] as Document[], approval: { requestedBy: a.user._id, requesterContextRef: JSON.stringify({ requester: person(a.user), counter: proof.actorEvidence, countVersion: count.version.toString() }), approvedBy: null, authorityRef: null, decision: "pending", reason: input.reason, decidedAt: null }, state: "pending_review", appliedOperationId: null };
      for (const line of input.lines) {
        const original = count.lines.find((l: Document) => l.lineId === line.lineId && l.skuId.equals(objectId(line.skuId))); requireCondition(original && original.deltaQ !== 0 && original.deltaQ === line.deltaQ, 422, "VALIDATION_FAILED");
        requireCondition(!await db.collection("stockDocuments").findOne({ kind: "adjustment", countDocumentId: count._id, "lines.lineId": line.lineId }, { session: s }), 409, "STATE_CONFLICT");
        const from = proof.anchors.find(x => x.skuId === line.skuId)!; const { balance: b } = await inventoryBridge(db, from, s); requireCondition(b.version.toString() === line.comparisonVersion, 412, "PRECONDITION_FAILED");
        d.lines.push({ ...blankLine(b.skuId, line.lineId), countedQty: b.q + line.deltaQ, qAtCount: b.q, comparisonVersion: b.version, deltaQ: line.deltaQ, inspectionRef: `count:${count._id.toHexString()}:${line.lineId}` });
        requireCondition(b.q + line.deltaQ >= 0 && b.q + line.deltaQ <= 1000000, 409, "STATE_CONFLICT");
      }
      await db.collection("stockDocuments").insertOne(d, { session: s }); return { type: "stockDocument", id: d._id, registryState: "requested", view: inventoryDocumentView(d), nextAction: "Chờ Manager độc lập xét nguồn và duyệt. Chưa thay đổi tồn kho." };
    }
    const d = await db.collection("stockDocuments").findOne({ _id: objectId(intent.target), kind: action.startsWith("inventory_count.") ? "count" : "adjustment" }, { session: s }); requireCondition(d, 404, "NOT_FOUND"); checkVersion(d, intent.expected); const before = JSON.stringify(d.lines); const beforeApproval = JSON.stringify(d.approval); let extra: Document = {}; let assignedTo: ObjectId | undefined;
    if (action === "inventory_count.record") {
      requireCondition(d.state === "draft" && input.lines.length === d.lines.length, 409, "STATE_CONFLICT"); const countAt = new Date(input.countAt); requireCondition(countAt >= d.recordedAt, 422, "VALIDATION_FAILED"); const proof = await countProof(db, d, s); const anchors: Anchor[] = [];
      d.lines = await Promise.all(d.lines.map(async (l: Document) => {
        const line = input.lines.find((v: Document) => v.lineId === l.lineId); requireCondition(line && line.comparisonVersion === l.comparisonVersion.toString(), 412, "PRECONDITION_FAILED");
        const from = proof.anchors.find(x => x.skuId === l.skuId.toHexString())!; const { rows } = await inventoryBridge(db, from, s);
        let at = { ...from, at: countAt.toISOString() }; for (const m of rows) if (m.occurredAt <= countAt) at = { ...at, version: m.balanceVersionAfter.toString(), q: m.qAfter, r: m.rAfter, h: m.hAfter, lastOperationId: m.operationId.toHexString() };
        anchors.push(at); return { ...l, countedQty: line.countedQty, qAtCount: at.q, comparisonVersion: Long.fromString(at.version), deltaQ: line.countedQty - at.q, inspectionRef: `operation:${operationId.toHexString()}` };
      }));
      d.occurredAt = countAt; d.actorId = a.user._id; d.state = "received"; extra = { anchors, actorEvidence: person(a.user) };
    } else if (action === "inventory_count.submit") {
      requireCondition(d.state === "received" && d.lines.every((l: Document) => l.countedQty !== null), 409, "STATE_CONFLICT");
      const proof = await countProof(db, d, s); await currentPerson(db, proof.actorEvidence, inventoryCodes[0], s); for (const from of proof.anchors) await inventoryBridge(db, from, s); d.state = "inspected";
    } else {
      requireCondition(action === "inventory_adjustment.approve" ? ["pending_review", "approved"].includes(d.state) : d.state === "approved" && !d.appliedOperationId, 409, "STATE_CONFLICT");
      const c = await validateParticipants(db, d, s); const count = await sourceCount(db, d.countDocumentId, s); requireCondition(count.version.toString() === c.countVersion, 409, "STATE_CONFLICT"); const proof = await countProof(db, count, s);
      for (const l of d.lines) {
        const original = count.lines.find((v: Document) => v.lineId === l.lineId && v.skuId.equals(l.skuId)); requireCondition(original && original.deltaQ === l.deltaQ, 409, "STATE_CONFLICT");
        const { balance: b } = await inventoryBridge(db, proof.anchors.find(x => x.skuId === l.skuId.toHexString())!, s);
        requireCondition(b.q + l.deltaQ >= b.r && b.q + l.deltaQ >= 0 && b.q + l.deltaQ <= 1000000, 409, "STATE_CONFLICT");
        if (action === "inventory_adjustment.approve") { l.comparisonVersion = b.version; l.qAtCount = b.q; l.countedQty = b.q + l.deltaQ; }
        else {
          requireCondition(b.version.equals(l.comparisonVersion) && b.q === l.qAtCount, 412, "PRECONDITION_FAILED");
          const after = b.q + l.deltaQ;
          await db.collection("stockMovements").insertOne({ ...record(`SIM-P09-05:${d.reference}`, a.user._id), skuId: l.skuId, operationId, effectKey: "apply_adjustment", kind: "adjustment", deltaQ: l.deltaQ, deltaR: 0, deltaH: 0, balanceVersionBefore: b.version, balanceVersionAfter: b.version.add(Long.ONE), reservationId: null, qBefore: b.q, rBefore: b.r, hBefore: b.h, qAfter: after, rAfter: b.r, hAfter: b.h, documentId: d._id, documentLineId: l.lineId, correctsId: null }, { session: s });
          await db.collection("inventory").updateOne({ _id: b._id, version: b.version }, { $set: { q: after, incoming: await incomingFromSources(db, b.skuId, s), lastOperationId: operationId }, $inc: { version: Long.ONE } }, { session: s });
        }
      }
      if (action === "inventory_adjustment.approve") {
        const requester = await db.collection<User>("users").findOne({ _id: d.approval.requestedBy }, { session: s });
        assignedTo = requester && await permits(db, requester, inventoryCodes[3], "stock", s) ? requester._id : a.user._id;
        requireCondition(await permits(db, assignedTo.equals(a.user._id) ? a.user : requester!, inventoryCodes[3], "stock", s), 403, "FORBIDDEN");
        d.approval = { ...d.approval, approvedBy: a.user._id, authorityRef: "SIM-FND-1", decision: "approved", reason: input.reason, decidedAt: new Date(), requesterContextRef: JSON.stringify({ ...c, approver: person(a.user), executorId: assignedTo.toHexString(), approvedDocumentVersion: d.version.add(Long.ONE).toString() }) }; d.state = "approved";
      } else { d.state = "applied"; d.appliedOperationId = operationId; /* approval version is retained as evidence */ }
    }
    await db.collection("stockDocuments").updateOne({ _id: d._id, version: d.version }, { $set: { lines: d.lines, state: d.state, occurredAt: d.occurredAt ?? null, actorId: d.actorId, approval: d.approval, appliedOperationId: d.appliedOperationId }, $inc: { version: Long.ONE } }, { session: s }); d.version = d.version.add(Long.ONE);
    return { type: "stockDocument", id: d._id, assignedTo, view: { ...inventoryDocumentView(d), ...extra }, changes: [{ fieldPath: "lines", beforeText: before, afterText: JSON.stringify(d.lines) }, { fieldPath: "approval", beforeText: beforeApproval, afterText: JSON.stringify(d.approval) }, { fieldPath: "inventory_action", beforeText: intent.expected, afterText: JSON.stringify({ action, reason: input.reason, state: d.state }) }], nextAction: action === "inventory_adjustment.approve" ? "Đã duyệt. Chỉ người được giao và còn quyền mới áp kho." : "" };
  });
}
export async function inventoryOperation(db: Db, a: Actor, id: string) {
  const op = await db.collection("operations").findOne({ _id: objectId(id), kind: { $in: ["stock_document", "stock_apply"] }, $or: [{ actorId: a.user._id }, { assignedTo: a.user._id }] }); requireCondition(op, 404, "NOT_FOUND"); const saved = JSON.parse(op.inputSnapshot);
  requireCondition(saved.action in commandCapability, 404, "NOT_FOUND");
  if (op.actorId?.equals(a.user._id)) await stockPermission(db, a, commandCapability[saved.action]);
  else { await stockPermission(db, a, inventoryCodes[3]); const d = await inventoryDocument(db, a, saved.target); await validateExecutor(db, a, d); }
  return operationView(op);
}
