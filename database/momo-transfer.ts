import { ObjectId, type ClientSession, type Db, type Document, type MongoClient } from "mongodb";
import { z } from "zod";
import { requireCondition } from "./account-input";
import { resolveActor } from "./account-auth";
import { objectId } from "./account-service";
import { audit, fence, record } from "./account-policy";
import { orderReader, orderOrigin, type OrderContext } from "./checkout";
import { readWorkOrder } from "./order-work";
import { momoTransfer, momoMemo, type MomoPanel, type MomoReport } from "../src/lib/momo-transfer";

const sourceRef = "SIM-P06:momo-customer-report";
const emptyInput = z.object({}).strict();
const reportFilter = (id: ObjectId) => ({ sourceRef, kind: "reconcile", orderId: id });
function reportView(d: Document | null): MomoReport | null {
  if (!d) return null;
  const saved = JSON.parse(d.inputSnapshot);
  requireCondition(d.evidenceType === "simulated" && d.state === "needs_review" && saved.version === 1 && saved.action === "momo-customer-report" && saved.receiptConfirmed === false, 409, "COVERAGE_REQUIRED");
  return { id: d._id.toHexString(), state: "needs_review", reportedAt: d.recordedAt.toISOString(), amountVnd: saved.amountVnd, memo: saved.memo, evidenceType: "simulated", receiptConfirmed: false };
}
async function ownOrder(db: Db, ctx: OrderContext, id: string, s?: ClientSession) {
  requireCondition(ctx.sessionRef, 401, "UNAUTHENTICATED");
  const reader = await orderReader(db, ctx, s);
  const d = await db.collection("orders").findOne({ _id: objectId(id), sourceRef: "SIM-P09-07:order", ...reader.filter }, { session: s });
  requireCondition(d && d.evidenceType === "simulated", 404, "NOT_FOUND");
  const origin = await orderOrigin(db, ctx, d, s);
  const revision = d.revisions.find((r: Document) => r.revision.equals(d.currentRevision));
  requireCondition(revision, 409, "COVERAGE_REQUIRED");
  return { d, origin, revision };
}
async function allowed(db: Db, d: Document, method: string, s?: ClientSession) {
  if (method !== "online_mock" || d.state !== "Pending") return false;
  // An existing mock attempt or cancellation must not invite a second payment route.
  return !await db.collection("operations").findOne({ orderId: d._id, $or: [{ kind: "capture" }, { kind: "cancel_order" }] }, { session: s });
}
export async function ownMomoPanel(db: Db, ctx: OrderContext, id: string): Promise<MomoPanel> {
  const { d, origin, revision } = await ownOrder(db, ctx, id);
  const report = reportView(await db.collection("operations").findOne(reportFilter(d._id)));
  return { orderId: id, version: d.version.toString(), orderCode: d.orderCode, amountVnd: revision.pricing.payableVnd.toString(), memo: momoMemo(d.orderCode), canReport: !report && await allowed(db, d, origin.method), report, evidenceType: "simulated" };
}
export async function workMomoReport(db: Db, ref: string | undefined, id: string) {
  // Uses current assignment, current identity and the existing purpose-limited order reader. No Admin financial bypass.
  await readWorkOrder(db, ref, id);
  return reportView(await db.collection("operations").findOne(reportFilter(objectId(id))));
}
export async function reportMomoTransfer(client: MongoClient, db: Db, ctx: OrderContext, input: { orderId: string; expected: string | null; body: unknown }) {
  requireCondition(emptyInput.safeParse(input.body).success, 422, "VALIDATION_FAILED");
  return client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const { d, origin, revision } = await ownOrder(db, ctx, input.orderId, s);
    const actor = await resolveActor(db, ctx.sessionRef!, s);
    // Current authorization precedes recovery; one report per order, including different client keys.
    const old = await db.collection("operations").findOne(reportFilter(d._id), { session: s });
    if (old) return reportView(old)!;
    requireCondition(input.expected, 428, "PRECONDITION_REQUIRED");
    requireCondition(input.expected === d.version.toString(), 412, "PRECONDITION_FAILED");
    requireCondition(await allowed(db, d, origin.method, s), 409, "MOMO_REPORT_NOT_ALLOWED");
    const id = new ObjectId(), snapshot = { version: 1, action: "momo-customer-report", imageSha256: momoTransfer.sha256, orderRevision: d.currentRevision.toString(), orderVersion: d.version.toString(), orderCode: d.orderCode, amountVnd: revision.pricing.payableVnd.toString(), memo: momoMemo(d.orderCode), receiptConfirmed: false };
    const row = { ...record(sourceRef, actor.user._id, id), scopeKey: `momo-report:${d._id.toHexString()}`, kind: "reconcile", intentKey: "customer-report-v1", inputSnapshot: JSON.stringify(snapshot), orderId: d._id, returnCaseId: null, state: "needs_review", assignedTo: null, nextAction: "Customer report only. No receipt evidence; no financial posting or order transition. Simulated order: do not transfer real money.", approval: null, evidenceRefs: [], handoffAssessment: "not_applicable", stopResult: "not_applicable", reconcileLines: [], resultRef: null };
    await db.collection("operations").insertOne(row, { session: s });
    await audit(db, "momo.customer_reported", "order", d._id.toHexString(), actor.user._id, s, id);
    return reportView(row)!;
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } }));
}
