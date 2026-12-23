import { readAfterOperation } from "../../../database/aftersales-read";
import "server-only";
import { stockOperation } from "../../../database/stock";
import { catalogueOperation } from "../../../database/catalogue";
import { cookies } from "next/headers";
import { getIronSession, sealData, unsealData } from "iron-session";
import { getDatabase, getDatabaseClient } from "../../../database/client";
import { AccountError, requireCondition, parseInput, parseAuthInput, strictJson, registrationRequestInput, loginInput, ownProfileInput, addressesInput, profileInput, customerInput, staffCreateInput, staffStateInput, grantsInput, versionHeader } from "../../../database/account-input";
import { LOGIN_FAILURE_MESSAGE } from "../auth-validation";
import { authConfiguration, sessionSeconds, resolveActor, accountView, throttle, registerCustomer, startSession, endSession } from "../../../database/account-auth";
import { actions, type Actor } from "../../../database/account-policy";
import { ownProfile, profileView, staffView, getStaff, listStaff, listCustomers, customerView, assignedCustomer, requirePermission, updateOwn, changeStaff, changeCustomer, readOperation } from "../../../database/account-service";

export async function sessionEnvelope() {
  const config = authConfiguration();
  return getIronSession<{ sessionRef: string }>(await cookies(), { password: config.secret, cookieName: config.cookieName, ttl: sessionSeconds, cookieOptions: { httpOnly: true, secure: config.secure, sameSite: "lax", path: "/", maxAge: sessionSeconds } });
}
export async function pageAccount() {
  const session = await sessionEnvelope();
  requireCondition(session.sessionRef, 401, "UNAUTHENTICATED");
  const actor = await resolveActor(await getDatabase(), session.sessionRef);
  return { actor, account: accountView(actor) };
}
export async function listCursor(actor: Actor, resource: string, after: string) {
  return sealData({ scope: `${actor.user._id.toHexString()}:${actor.user.authVersion.toString()}:${resource}`, after }, { password: authConfiguration().secret, ttl: 900 });
}
const messages: Record<string, string> = {
  BAD_REQUEST: "Yêu cầu không hợp lệ.", UNAUTHENTICATED: LOGIN_FAILURE_MESSAGE, EMAIL_ALREADY_REGISTERED: "Email này đã được đăng ký. Vui lòng đăng nhập.", FORBIDDEN: "Bạn chưa được cấp quyền cho thao tác này.", ORIGIN_REJECTED: "Vui lòng tải lại trang MODEVA rồi thử lại.", NOT_FOUND: "Không tìm thấy nội dung trong phạm vi được phép.",
  VALIDATION_FAILED: "Vui lòng kiểm tra các trường thông tin.", COVERAGE_REQUIRED: "Nhân viên chưa có thông tin định danh và thông tin đăng nhập qua bootstrap.", STATE_CONFLICT: "Trạng thái hiện tại không cho phép thao tác này.", PRECONDITION_FAILED: "Dữ liệu đã thay đổi. Hãy tải lại trước khi lưu.", PRECONDITION_REQUIRED: "Cần phiên bản dữ liệu trước khi lưu.", IDEMPOTENCY_CONFLICT: "Mã gửi lại đã được dùng cho nội dung khác.", RATE_LIMITED: "Bạn đã thử quá nhiều lần. Vui lòng chờ rồi thử lại.", PAYLOAD_TOO_LARGE: "Nội dung vượt quá giới hạn.", UNSUPPORTED_MEDIA_TYPE: "Chỉ nhận JSON.", UNAVAILABLE: "Dịch vụ tài khoản chưa sẵn sàng. Vui lòng thử lại.",
};
function response(data: unknown, requestId: string, status = 200, headers?: Record<string, string>) {
  return Response.json({ data, meta: { requestId, evidenceType: "simulated" } }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
export async function jsonBody(request: Request, auth: boolean) {
  requireCondition(request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() === "application/json", 415, "UNSUPPORTED_MEDIA_TYPE");
  const max = auth ? 16384 : 65536;
  requireCondition(Number(request.headers.get("content-length") ?? 0) <= max, 413, "PAYLOAD_TOO_LARGE");
  const reader = request.body?.getReader(); requireCondition(reader, 400, "BAD_REQUEST");
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) { const next = await reader.read(); if (next.done) break; size += next.value.byteLength; requireCondition(size <= max, 413, "PAYLOAD_TOO_LARGE"); chunks.push(next.value); }
  } finally { await reader.cancel(); }
  let source: string;
  try { source = new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)); } catch { throw new AccountError(400, "BAD_REQUEST"); }
  return strictJson(source);
}
async function pagination(request: Request, actor: Actor, resource: string) {
  const query = new URL(request.url).searchParams;
  requireCondition([...query.keys()].every(k => ["limit", "cursor"].includes(k) && query.getAll(k).length === 1), 400, "BAD_REQUEST");
  const rawLimit = query.get("limit") ?? "20";
  requireCondition(/^[1-9][0-9]?$/.test(rawLimit) && Number(rawLimit) <= 50, 400, "BAD_REQUEST");
  const scope = `${actor.user._id.toHexString()}:${actor.user.authVersion.toString()}:${resource}`;
  let after: string | undefined;
  const cursor = query.get("cursor");
  if (cursor) {
    requireCondition(cursor.length <= 2048, 400, "BAD_REQUEST");
    const content = await unsealData<{ scope: string; after: string }>(cursor, { password: authConfiguration().secret });
    requireCondition(content.scope === scope && /^[a-f0-9]{24}$/.test(content.after ?? ""), 400, "BAD_REQUEST"); after = content.after;
  }
  return { limit: Number(rawLimit), after, scope };
}
export async function accountRoute(request: Request, segments: string[]) {
  const requestId = crypto.randomUUID();
  try {
    const path = segments.join("/"); const method = request.method;
    const isAuth = path.startsWith("auth/");
    const list = method === "GET" && ["ops/staff", "ops/customers", "ops/role-matrix"].includes(path);
    if (!list) requireCondition(!new URL(request.url).search, 400, "BAD_REQUEST");
    if (!["GET", "HEAD"].includes(method)) {
      const config = authConfiguration();
      requireCondition(request.headers.get("origin") === config.origin && request.headers.get("x-modeva-intent") === "web" && request.headers.get("sec-fetch-site") !== "cross-site", 403, "ORIGIN_REJECTED");
    }
    const db = await getDatabase(); const client = await getDatabaseClient();
    const envelope = await sessionEnvelope();
    if (path === "auth/registrations" && method === "POST") {
      const input = parseAuthInput(registrationRequestInput, await jsonBody(request, true));
      // This local app binds loopback only. Do not trust a caller-supplied forwarding header.
      // HTTPS deployment uses a conservative shared ingress bucket until a trusted IP adapter is configured.
      await throttle(client, db, "register", input.loginEmail, authConfiguration().secure ? "shared-ingress" : "loopback", authConfiguration().secret);
      await registerCustomer(client, db, input); return response({ status: "accepted", next: "login" }, requestId, 202);
    }
    if (path === "auth/session" && method === "POST") {
      const input = parseAuthInput(loginInput, await jsonBody(request, true));
      await throttle(client, db, "login", input.loginEmail, authConfiguration().secure ? "shared-ingress" : "loopback", authConfiguration().secret);
      const login = await startSession(client, db, input);
      // Revoke the previous browser session and rotate to a new opaque ref on every successful login.
      await endSession(client, db, envelope.sessionRef);
      envelope.sessionRef = login.ref; await envelope.save();
      return response(accountView(login.actor), requestId);
    }
    if (path === "auth/session/logout" && method === "POST") {
      const body = await jsonBody(request, true); requireCondition(body && typeof body === "object" && !Array.isArray(body) && Object.keys(body).length === 0, 422, "VALIDATION_FAILED");
      await endSession(client, db, envelope.sessionRef); envelope.destroy();
      return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    }
    requireCondition(!isAuth, 404, "NOT_FOUND");
    const actor = await resolveActor(db, envelope.sessionRef);
    if (path === "me/account" && method === "GET") return response(accountView(actor), requestId);
    if (path === "me/profile" && method === "GET") { const c = await ownProfile(db, actor); return response(profileView(c), requestId, 200, { ETag: `"v${c.version.toString()}"` }); }
    if (path === "ops/staff" && method === "GET" || path === "ops/customers" && method === "GET") {
      const page = await pagination(request, actor, path);
      const rows = path === "ops/staff" ? await listStaff(db, actor, page.limit, page.after) : await listCustomers(db, actor, page.limit, page.after);
      const items = rows.slice(0, page.limit);
      const nextCursor = rows.length > page.limit ? await sealData({ scope: page.scope, after: items.at(-1)!._id.toHexString() }, { password: authConfiguration().secret, ttl: 900 }) : null;
      return response({ items: items.map(x => path === "ops/staff" ? staffView(x as Parameters<typeof staffView>[0]) : customerView(x)), nextCursor }, requestId);
    }
    const staff = /^ops\/staff\/([a-f0-9]{24})$/.exec(path);
    const customer = /^ops\/customers\/([a-f0-9]{24})$/.exec(path);
    const grants = /^ops\/staff\/([a-f0-9]{24})\/grants$/.exec(path);
    const operation = /^ops\/operations\/([a-f0-9]{24})$/.exec(path);
    if (staff && method === "GET") { const u = await getStaff(db, actor, staff[1]); return response(staffView(u), requestId, 200, { ETag: `"v${u.version.toString()}"` }); }
    if (customer && method === "GET") { const c = await assignedCustomer(db, actor, customer[1]); return response(customerView(c), requestId, 200, { ETag: `"v${c.version.toString()}"` }); }
    if (operation && method === "GET") { const op = await db.collection("operations").findOne({ _id: new (await import("mongodb")).ObjectId(operation[1]), $or: [{ actorId: actor.user._id }, { assignedTo: actor.user._id }] }); if(op?.sourceRef==="SIM-P09-16:command"){requireCondition(["stock_document","stock_apply"].includes(op.kind),404,"NOT_FOUND");return response(await readAfterOperation(db,{sessionRef:(await sessionEnvelope()).sessionRef},operation[1]),requestId);} return response(["stock_document", "stock_apply"].includes(op?.kind) ? await stockOperation(db, actor, operation[1]) : op?.kind === "catalogue" ? await catalogueOperation(db, actor, operation[1]) : await readOperation(db, actor, operation[1]), requestId); }
    if (path === "ops/role-matrix" && method === "GET") {
      await requirePermission(db, actor, "role.manage_grant", "technical");
      const page = await pagination(request, actor, path); const start = page.after ? parseInt(page.after, 16) : 0;
      const items = actions.slice(start, start + page.limit).map(a => ({ action: a.code, grants: a.grants, condition: a.condition }));
      const nextCursor = start + items.length < actions.length ? await sealData({ scope: page.scope, after: (start + items.length).toString(16).padStart(24, "0") }, { password: authConfiguration().secret, ttl: 900 }) : null;
      return response({ items, nextCursor }, requestId);
    }
    const mutation = (path === "me/profile" && method === "PATCH") || (path === "me/addresses" && method === "PUT") || (path === "ops/staff" && method === "POST") || (staff && method === "PATCH") || (grants && method === "PUT") || (path === "ops/customers" && method === "POST") || (customer && method === "PATCH");
    requireCondition(mutation, 404, "NOT_FOUND");
    const key = request.headers.get("idempotency-key"); requireCondition(key && /^[A-Za-z0-9_-]{8,100}$/.test(key), 400, "BAD_REQUEST");
    const expected = method === "POST" ? null : versionHeader(request.headers.get("if-match"));
    const body = await jsonBody(request, false);
    const target = staff?.[1] ?? grants?.[1] ?? customer?.[1] ?? actor.user._id.toHexString();
    const secret = authConfiguration().secret;
    let result;
    if (path === "me/profile" || path === "me/addresses") {
      const input = path === "me/profile" ? parseInput(ownProfileInput, body) : parseInput(addressesInput, body);
      result = await updateOwn(client, db, envelope.sessionRef!, { action: path === "me/profile" ? "own_profile_update" : "own_addresses_update", target, key, expected, input, secret, kind: "profile" }, input);
    } else if (path.startsWith("ops/staff")) {
      const input = method === "POST" ? parseInput(staffCreateInput, body) : grants ? parseInput(grantsInput, body) : parseInput(staffStateInput, body);
      result = await changeStaff(client, db, envelope.sessionRef!, { action: grants ? "staff.grants" : method === "POST" ? "staff.create" : "staff.state", target, key, expected, input, secret, kind: "grant" }, input);
    } else {
      const input = method === "POST" ? parseInput(customerInput, body) : parseInput(profileInput, body);
      result = await changeCustomer(client, db, envelope.sessionRef!, { action: method === "POST" ? "customer.create" : "customer.update", target, key, expected, input, secret, kind: "profile" }, input);
    }
    const unknown = "unknown" in result && result.unknown;
    const view = unknown ? result.operation : result.view ?? result.operation;
    return response(view, requestId, unknown ? 202 : 200, result.view ? { ETag: `"v${(result.view as { version: string }).version}"` } : undefined);
  } catch (error) {
    const known = error instanceof AccountError ? error : new AccountError(503, "UNAVAILABLE");
    const message = known.code === "UNAUTHENTICATED" && !(request.method === "POST" && segments.join("/") === "auth/session") ? "Phiên đăng nhập đã hết hạn hoặc chưa đăng nhập. Vui lòng đăng nhập lại." : messages[known.code] ?? "Không thể xử lý yêu cầu.";
    return Response.json({ error: { code: known.code, message, requestId, ...(known.fields ? { fields: known.fields } : {}) } }, { status: known.status, headers: { "Cache-Control": "no-store", ...(known.retryAfter ? { "Retry-After": String(known.retryAfter) } : {}) } });
  }
}
