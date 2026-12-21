import "server-only";
import { sealData, unsealData } from "iron-session";
import { getDatabase, getDatabaseClient } from "../../../database/client";
import { AccountError, requireCondition, versionHeader } from "../../../database/account-input";
import { authConfiguration, resolveActor } from "../../../database/account-auth";
import { storeId } from "../../../database/common";
import { permits } from "../../../database/account-policy";
import { publicationView, publicPolicy } from "../../../database/catalogue";
import { objectId } from "../../../database/account-service";
import { jsonBody, sessionEnvelope } from "./accounts";
import { parseSearch } from "../../../database/catalogue-input";
import { searchProducts, publicProduct, categoryView, availability, workProducts, catalogueAccess, productView, writeCatalogue, catalogueOperation, type After } from "../../../database/catalogue";

async function cursorRead<T>(token: string | undefined, scope: string): Promise<T | undefined> {
  if (!token) return;
  const value = await unsealData<{ scope: string; after: T }>(token, { password: authConfiguration().secret });
  requireCondition(value.scope === scope && value.after, 400, "BAD_REQUEST"); return value.after;
}
async function cursorWrite(after: unknown, scope: string) { return after ? sealData({ scope, after }, { password: authConfiguration().secret, ttl: 900 }) : null; }
export async function publicSearch(params: URLSearchParams) {
  const query = parseSearch(params); const scope = JSON.stringify({ ...query, cursor: undefined });
  const after = await cursorRead<After>(query.cursor, scope);
  const result = await searchProducts(await getDatabase(), query, after);
  return { items: result.items, nextCursor: await cursorWrite(result.after, scope) };
}
export async function categoryPage(params: URLSearchParams, privateScope?: string) {
  const q = parseSearch(params); requireCondition([...params.keys()].every(k => ["limit", "cursor"].includes(k)), 400, "BAD_REQUEST");
  const scope = `categories:${privateScope ?? "public"}:${q.limit}`; const after = await cursorRead<string>(q.cursor, scope);
  const rows = await (await getDatabase()).collection("categories").find({ ...(privateScope ? {} : { state: "published" }), ...(after ? { _id: { $gt: objectId(after) } } : {}) }).sort({ _id: 1 }).limit(q.limit + 1).toArray();
  return { items: rows.slice(0, q.limit).map(categoryView), nextCursor: await cursorWrite(rows.length > q.limit ? rows[q.limit - 1]._id.toHexString() : null, scope) };
}
export function handlesCatalogue(path: string) { return path.startsWith("catalogue/") || path.startsWith("ops/catalogue/") || path === "ops/policies/publications" || /^ops\/(categories|products|skus)(\/|$)/.test(path); }
export async function catalogueRoute(request: Request, segments: string[]) {
  const requestId = crypto.randomUUID(); const path = segments.join("/"); const method = request.method;
  const respond = (data: unknown, status = 200, version?: string) => Response.json({ data, meta: { requestId, evidenceType: "simulated" } }, { status, headers: { "Cache-Control": "no-store", ...(version ? { ETag: `"v${version}"` } : {}) } });
  try {
    const params = new URL(request.url).searchParams; const db = await getDatabase();
    const policy = /^catalogue\/policies\/([a-z]+)$/.exec(path);
    if (policy && method === "GET") { requireCondition(!params.size, 400, "BAD_REQUEST"); return respond(await publicPolicy(db, policy[1])); }
    if (method === "GET" && path === "catalogue/products") return respond(await publicSearch(params));
    if (method === "GET" && path === "catalogue/categories") return respond(await categoryPage(params));
    const detail = /^catalogue\/products\/([a-f0-9]{24})$/.exec(path);
    const stock = /^catalogue\/skus\/([a-f0-9]{24})\/availability$/.exec(path);
    if (detail || stock) {
      requireCondition(!params.size && method === "GET", 400, "BAD_REQUEST");
      if (detail) { const p = await publicProduct(db, detail[1]); return respond(p, 200, p.version); }
      const sku = await db.collection("skus").findOne({ _id: objectId(stock![1]), state: "active" }); requireCondition(sku, 404, "NOT_FOUND");
      await publicProduct(db, sku.productId.toHexString());
      return respond({ skuId: stock![1], availability: await availability(db, sku._id), asOf: new Date().toISOString(), reservationCreated: "none" });
    }
    const envelope = await sessionEnvelope(); const actor = await resolveActor(db, envelope.sessionRef);
    requireCondition(await catalogueAccess(db, actor) || path === "ops/policies/publications" && await permits(db, actor.user, "policy.edit_publication", "catalogue"), 403, "FORBIDDEN");
    const scope = `${actor.user._id}:${actor.user.authVersion}`;
    if (method === "GET" && path === "ops/categories") return respond(await categoryPage(params, scope));
    const category = /^ops\/categories\/([a-f0-9]{24})$/.exec(path);
    if (category && method === "GET") { requireCondition(!params.size, 400, "BAD_REQUEST"); const c = await db.collection("categories").findOne({ _id: objectId(category[1]) }); requireCondition(c, 404, "NOT_FOUND"); return respond(categoryView(c), 200, c.version.toString()); }
    if (path === "ops/policies/publications" && method === "GET") {
      requireCondition(await permits(db, actor.user, "policy.edit_publication", "catalogue"), 403, "FORBIDDEN");
      const q = parseSearch(params); requireCondition([...params.keys()].every(k => ["limit", "cursor"].includes(k)), 400, "BAD_REQUEST");
      const binding = `publication:${scope}:${q.limit}`; const after = await cursorRead<string>(q.cursor, binding);
      const store = await db.collection("storeConfig").findOne({ _id: storeId });
      const rows = await db.collection("policies").find({ kind: "storefront", ...(after ? { _id: { $gt: objectId(after) } } : {}) }).sort({ _id: 1 }).limit(q.limit + 1).toArray();
      return respond({ items: rows.slice(0, q.limit).map(publicationView), bindingVersion: store!.version.toString(), nextCursor: await cursorWrite(rows.length > q.limit ? rows[q.limit - 1]._id.toHexString() : null, binding) }, 200, store!.version.toString());
    }

    if (method === "GET" && path === "ops/catalogue/products") {
      const q = parseSearch(params); requireCondition([...params.keys()].every(k => ["limit", "cursor"].includes(k)), 400, "BAD_REQUEST");
      const binding = `work:${scope}:${q.limit}`; const after = await cursorRead<string>(q.cursor, binding);
      const result = await workProducts(db, actor, q.limit, after); return respond({ items: result.items, nextCursor: await cursorWrite(result.after, binding) });
    }
    requireCondition(!params.size, 400, "BAD_REQUEST");
    const work = /^ops\/catalogue\/products\/([a-f0-9]{24})$/.exec(path);
    if (method === "GET" && work) { const p = await db.collection("products").findOne({ _id: objectId(work[1]) }); requireCondition(p, 404, "NOT_FOUND"); return respond(await productView(db, p, await catalogueAccess(db, actor, true) ? "master" : "identity"), 200, p.version.toString()); }
    const routes: [string, RegExp, string, boolean][] = [
      ["POST", /^ops\/policies\/publications$/, "publication", false],
      ["POST", /^ops\/categories$/, "categoryCreate", true], ["PATCH", /^ops\/categories\/([a-f0-9]{24})$/, "categoryPatch", false],
      ["POST", /^ops\/products$/, "productCreate", true], ["PATCH", /^ops\/products\/([a-f0-9]{24})$/, "productPatch", false],
      ["POST", /^ops\/products\/([a-f0-9]{24})\/publish$/, "publish", false], ["POST", /^ops\/products\/([a-f0-9]{24})\/retire$/, "retire", false],
      ["POST", /^ops\/products\/([a-f0-9]{24})\/skus$/, "skuCreate", false], ["PATCH", /^ops\/skus\/([a-f0-9]{24})$/, "skuPatch", false],
      ["PUT", /^ops\/products\/([a-f0-9]{24})\/media$/, "media", false], ["PUT", /^ops\/products\/([a-f0-9]{24})\/size-guide$/, "guide", false],
      ["POST", /^ops\/catalogue\/proposals$/, "proposal", true],
    ];
    const route = routes.find(([m, re]) => method === m && re.test(path)); requireCondition(route, 404, "NOT_FOUND");
    requireCondition(request.headers.get("origin") === authConfiguration().origin && request.headers.get("x-modeva-intent") === "web" && request.headers.get("sec-fetch-site") !== "cross-site", 403, "ORIGIN_REJECTED");
    const key = request.headers.get("idempotency-key"); requireCondition(key && /^[A-Za-z0-9_-]{8,100}$/.test(key), 400, "BAD_REQUEST");
    const expected = route[3] ? null : versionHeader(request.headers.get("if-match"));
    const result = await writeCatalogue(await getDatabaseClient(), db, envelope.sessionRef!, { action: route[2], target: route[1].exec(path)?.[1] ?? "new", key, expected, input: await jsonBody(request, false), secret: authConfiguration().secret });
    return respond(result.unknown ? result.operation : { ...result.operation, result: result.view }, result.unknown ? 202 : 200);
  } catch (error) {
    const known = error instanceof AccountError ? error : new AccountError(error && typeof error === "object" && "code" in error && error.code === 11000 ? 409 : 503, error && typeof error === "object" && "code" in error && error.code === 11000 ? "STATE_CONFLICT" : "UNAVAILABLE");
    const messages: Record<string, string> = { VALIDATION_FAILED: "Thông tin hoặc tham số chưa hợp lệ. Hãy kiểm tra các trường.", FORBIDDEN: "Bạn chưa được cấp quyền catalogue này.", COVERAGE_REQUIRED: "Cần danh mục đã công bố, SKU đang bán, ảnh có quyền và bảng size có nguồn trước khi công bố.", PRECONDITION_FAILED: "Dữ liệu đã đổi. Hãy tải lại trước khi lưu.", PRECONDITION_REQUIRED: "Cần phiên bản hiện tại trước khi lưu.", NOT_FOUND: "Không tìm thấy sản phẩm hoặc nội dung được công bố.", IDEMPOTENCY_CONFLICT: "Mã gửi lại đã được dùng cho nội dung khác.", ORIGIN_REJECTED: "Vui lòng thao tác từ trang MODEVA hiện tại." };
    return Response.json({ error: { code: known.code, message: messages[known.code] ?? "Chưa xử lý được yêu cầu. Kiểm tra dữ liệu hoặc thử lại.", requestId } }, { status: known.status, headers: { "Cache-Control": "no-store" } });
  }
}
export { catalogueOperation };
