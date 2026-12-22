import { afterScope } from "../../../database/aftersales-policy";
import { returnDocument,returnDocumentView,writeReturnStock } from "../../../database/return-stock";
import "server-only";
import { sealData, unsealData } from "iron-session";
import { getDatabase, getDatabaseClient } from "../../../database/client";
import { AccountError, requireCondition, versionHeader } from "../../../database/account-input";
import { resolveActor, authConfiguration } from "../../../database/account-auth";
import { objectId } from "../../../database/account-service";
import { stockQuery } from "../../../database/stock-input";
import { stockList, stockView, stockPermission, documentFor, documentView, movementView, writeStock } from "../../../database/stock";
import { inventoryCodes, inventoryReadPermission, inventoryDocument, inventoryDocumentView, writeInventory } from "../../../database/inventory";
import { permits } from "../../../database/account-policy";
import { jsonBody, sessionEnvelope } from "./accounts";

export function handlesStock(path: string) { return /^ops\/(stock|stock-documents)(\/|$)/.test(path); }
export async function stockRoute(request: Request, segments: string[]) {
  const requestId = crypto.randomUUID();
  const respond = (data: unknown, status = 200, version?: string) => Response.json({ data, meta: { requestId, evidenceType: "simulated" } }, { status, headers: { "Cache-Control": "no-store", ...(version ? { ETag: `"v${version}"` } : {}) } });
  try {
    const db = await getDatabase(); const envelope = await sessionEnvelope(); const actor = await resolveActor(db, envelope.sessionRef); const path = segments.join("/"); const method = request.method; const params = new URL(request.url).searchParams;
    const doc = /^ops\/stock-documents\/([a-f0-9]{24})(?:\/(record-count|accept-receipt|qualify-held|submit-count|approve-adjustment|apply-adjustment))?$/.exec(path);
    const sku = /^ops\/stock\/([a-f0-9]{24})(?:\/(movements))?$/.exec(path);
    if (method === "GET" && (path === "ops/stock" || path === "ops/stock-documents" || sku?.[2])) {
      const query = stockQuery(params, path === "ops/stock" ? ["limit", "cursor"] : path === "ops/stock-documents" ? ["limit", "cursor", "kind"] : ["limit", "cursor"]);
      const binding = JSON.stringify({ actor: actor.user._id.toHexString(), version: actor.user.authVersion.toString(), path, query: { ...query, cursor: undefined } });
      let after: string | undefined;
      if (query.cursor) { const saved = await unsealData<{ binding: string; after: string }>(query.cursor, { password: authConfiguration().secret }); requireCondition(saved.binding === binding && /^[a-f0-9]{24}$/.test(saved.after ?? ""), 400, "BAD_REQUEST"); after = saved.after; }
      let result;
      if (path === "ops/stock") result = await stockList(db, actor, query.limit, after, query.skuId);
      else {
        if (sku) { await stockPermission(db, actor, "stock.read_operational"); await stockView(db, actor, sku[1]); }
        else { requireCondition(query.kind, 400, "BAD_REQUEST"); if(query.kind === "return_receipt") requireCondition(await afterScope(db,actor.user,["return.inspect_goods"]),403,"FORBIDDEN"); else if (query.kind === "receipt") await stockPermission(db, actor, "purchase.read_receipts"); else await inventoryReadPermission(db, actor, query.kind); }
        const rows = await db.collection(sku ? "stockMovements" : "stockDocuments").find({ ...(sku ? { skuId: objectId(sku[1]) } : { kind: query.kind, ...(query.state ? { state: query.state } : {}) }), ...(after ? { _id: { $gt: objectId(after) } } : {}) }).sort({ _id: 1 }).limit(query.limit + 1).toArray();
        result = { items: sku ? rows.slice(0, query.limit).map(movementView) : await Promise.all(rows.slice(0, query.limit).map(d => d.kind === "return_receipt" ? Promise.resolve(returnDocumentView(d)) : d.kind === "receipt" ? documentView(db, d) : Promise.resolve(inventoryDocumentView(d)))), after: rows.length > query.limit ? rows[query.limit - 1]._id.toHexString() : null };
      }
      const nextCursor = result.after ? await sealData({ binding, after: result.after }, { password: authConfiguration().secret, ttl: 900 }) : null;
      return respond({ items: result.items, nextCursor });
    }
    requireCondition(!params.size, 400, "BAD_REQUEST");
    if (method === "GET" && doc && !doc[2]) {
      let access = await permits(db, actor.user, "purchase.read_receipts", "stock"); for (const c of inventoryCodes) if (await permits(db, actor.user, c, "stock")) access = true; requireCondition(access, 403, "FORBIDDEN");
      const kind = (await db.collection("stockDocuments").findOne({ _id: objectId(doc[1]) }, { projection: { kind: 1 } }))?.kind;
      if(kind==="return_receipt"){const v=returnDocumentView((await returnDocument(db,{sessionRef:envelope.sessionRef},doc[1])).d);return respond(v,200,v.version);}
      const view = kind === "count" || kind === "adjustment" ? inventoryDocumentView(await inventoryDocument(db, actor, doc[1])) : await documentView(db, await documentFor(db, actor, doc[1])); return respond(view, 200, view.version);
    }
    if (method === "GET" && sku && !sku[2]) { const view = await stockView(db, actor, sku[1]); return respond(view, 200, "version" in view ? view.version : undefined); }
    const create = ["ops/stock-documents/receipts", "ops/stock-documents/counts", "ops/stock-documents/adjustments"].includes(path);
    requireCondition(method === "POST" && (create || doc?.[2]), 404, "NOT_FOUND");
    requireCondition(request.headers.get("origin") === authConfiguration().origin && request.headers.get("x-modeva-intent") === "web" && request.headers.get("sec-fetch-site") !== "cross-site", 403, "ORIGIN_REJECTED");
    const key = request.headers.get("idempotency-key"); requireCondition(key && /^[A-Za-z0-9_-]{8,100}$/.test(key), 400, "BAD_REQUEST");
    const expected = create ? null : versionHeader(request.headers.get("if-match"));
    const resourceKind = create ? path.endsWith("/counts") ? "count" : path.endsWith("/adjustments") ? "adjustment" : "receipt" : (await db.collection("stockDocuments").findOne({ _id: objectId(doc![1]) }, { projection: { kind: 1 } }))?.kind;
    if(resourceKind==="return_receipt"){const result=await writeReturnStock(await getDatabaseClient(),db,{sessionRef:envelope.sessionRef},{action:doc![2]==="record-count"?"count":doc![2]==="accept-receipt"?"accept":"qualify",target:doc![1],key,expected,input:await jsonBody(request,false),secret:authConfiguration().secret});return respond(result.operation,result.operation.state==="unknown"?202:200);}
    const command = create ? resourceKind === "count" ? "inventory_count.create" : resourceKind === "adjustment" ? "inventory_adjustment.create" : null : doc![2] === "record-count" && resourceKind === "count" ? "inventory_count.record" : doc![2] === "submit-count" ? "inventory_count.submit" : doc![2] === "approve-adjustment" ? "inventory_adjustment.approve" : doc![2] === "apply-adjustment" ? "inventory_adjustment.apply" : null;
    const action = create ? "create" : doc![2] === "record-count" ? "count" : doc![2] === "accept-receipt" ? "accept" : "qualify";
    const result = command ? await writeInventory(await getDatabaseClient(), db, envelope.sessionRef!, { action: command, target: create ? "new" : doc![1], key, expected, input: await jsonBody(request, false), secret: authConfiguration().secret }) : await writeStock(await getDatabaseClient(), db, envelope.sessionRef!, { action, target: create ? "new" : doc![1], key, expected, input: await jsonBody(request, false), secret: authConfiguration().secret });
    return respond(result.operation, result.unknown ? 202 : 200);
  } catch (error) {
    const duplicate = error && typeof error === "object" && "code" in error && error.code === 11000;
    const known = error instanceof AccountError ? error : new AccountError(duplicate ? 409 : 503, duplicate ? "STATE_CONFLICT" : "UNAVAILABLE");
    const messages: Record<string, string> = { FORBIDDEN: "Bạn chưa được cấp quyền cho phần kho này.", UNAUTHENTICATED: "Phiên đã hết hạn. Vui lòng đăng nhập lại.", NOT_FOUND: "Không tìm thấy nội dung trong phạm vi được giao.", COVERAGE_REQUIRED: "Thiếu số dư có nguồn hoặc chuỗi biến động cùng mốc. Cần đối soát và lập kiểm kê mới khi đủ nguồn.", VALIDATION_FAILED: "Kiểm tra số lượng, dòng SKU, chứng từ và mốc thời gian.", BAD_REQUEST: "Tham số hoặc yêu cầu chưa hợp lệ.", PRECONDITION_REQUIRED: "Cần phiên bản chứng từ trước khi lưu.", PRECONDITION_FAILED: "Chứng từ hoặc tồn đã thay đổi. Tải lại; điều chỉnh có biến động sau duyệt cần được duyệt lại.", IDEMPOTENCY_CONFLICT: "Mã gửi lại đã dùng cho nội dung khác.", STATE_CONFLICT: "Trạng thái, chứng từ thực nhận hoặc phần hàng còn lại không cho phép thao tác.", ORIGIN_REJECTED: "Vui lòng thao tác từ trang MODEVA hiện tại." };
    return Response.json({ error: { code: known.code, message: messages[known.code] ?? "Chưa xử lý được kho. Vui lòng thử lại.", requestId, ...(known.fields ? { fields: known.fields } : {}) } }, { status: known.status, headers: { "Cache-Control": "no-store" } });
  }
}
