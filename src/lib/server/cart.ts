import "server-only";
import { cookies } from "next/headers";
import { sealData, unsealData } from "iron-session";
import { randomBytes } from "node:crypto";
import { getDatabase, getDatabaseClient } from "../../../database/client";
import { authConfiguration, opaqueBucket } from "../../../database/account-auth";
import { AccountError, requireCondition, versionHeader } from "../../../database/account-input";
import { currentCart, readCart, readCartOperation, writeCart, type BuyerContext } from "../../../database/cart";
import { sessionEnvelope, jsonBody } from "./accounts";
export function handlesCart(path: string) { return /^(carts(?:\/|$)|commerce\/operations(?:\/|$))/.test(path); }
export async function cartContext(create = false): Promise<{ ctx: BuyerContext; save: () => Promise<void> }> {
  const config = authConfiguration(), session = await sessionEnvelope(); if (session.sessionRef) return { ctx: { sessionRef: session.sessionRef }, save: async () => {} };
  const jar = await cookies(); const name = config.secure ? "__Host-modeva_cart" : "modeva_cart_dev";
  const value = jar.get(name)?.value; let proof = value ? await unsealData<{ ref?: string; until?: string }>(value, { password: config.secret }) : {};
  const valid = proof.ref && /^[a-f0-9]{64}$/.test(proof.ref) && proof.until && new Date(proof.until).getTime() > Date.now();
  if (!valid && create) proof = { ref: randomBytes(32).toString("hex"), until: new Date(Date.now() + 86400000).toISOString() };
  return { ctx: proof.ref ? { guestKey: opaqueBucket("guest-cart", proof.ref, config.secret), guestExpiresAt: proof.until } : {}, save: async () => { if (proof.ref && proof.until) jar.set(name, await sealData(proof, { password: config.secret, ttl: 86400 }), { httpOnly: true, secure: config.secure, sameSite: "lax", path: "/", expires: new Date(proof.until), maxAge: Math.max(0, Math.floor((new Date(proof.until).getTime() - Date.now()) / 1000)) }); } };
}
export async function pageCart() {
  let account = false;
  try { const { ctx } = await cartContext(); account = !!ctx.sessionRef; return { cart: await currentCart(await getDatabase(), ctx), accountCart: account, error: null }; }
  catch (e) { if (e instanceof AccountError && e.status === 401) return { cart: null, accountCart: false, error: account ? "Phiên tài khoản đã hết hạn. Vui lòng đăng nhập lại để xem giỏ riêng." : null }; return { cart: null, accountCart: false, error: e instanceof AccountError && e.status === 403 ? "Giỏ hàng dành cho tài khoản khách hàng. Tài khoản nhân viên dùng phần việc riêng." : "Chưa đọc được giỏ. Vui lòng thử tải lại." }; }
}
export async function cartRoute(request: Request, segments: string[]) {
  const requestId = crypto.randomUUID(); const respond = (data: unknown, status = 200, version?: string) => Response.json({ data, meta: { requestId, evidenceType: "simulated" } }, { status, headers: { "Cache-Control": "no-store", "X-Request-Id": requestId, ...(version ? { ETag: `"v${version}"` } : {}) } });
  try {
    const path = segments.join("/"), method = request.method, config = authConfiguration(); requireCondition(!new URL(request.url).search, 400, "BAD_REQUEST");
    const target = /^carts\/([a-f0-9]{24})(?:\/(lines|coupon|quotes))?$/.exec(path); const lookup = /^commerce\/operations\/([a-f0-9]{24})$/.exec(path);
    const creating = path === "carts" && method === "POST";
    requireCondition(creating || target && (method === "GET" && !target[2] || method === "PUT" && ["lines", "coupon"].includes(target[2]) || method === "POST" && target[2] === "quotes") || lookup && method === "GET", 404, "NOT_FOUND");
    if (method !== "GET") requireCondition(request.headers.get("origin") === config.origin && request.headers.get("x-modeva-intent") === "web" && request.headers.get("sec-fetch-site") !== "cross-site", 403, "ORIGIN_REJECTED");
    // The public website now requires an account for shopping. Retain the
    // historical Guest data/proof implementation for existing internal records.
    const envelope = await sessionEnvelope(); requireCondition(envelope.sessionRef,401,"UNAUTHENTICATED");
    const context = await cartContext(false), db = await getDatabase();
    if (lookup) return respond(await readCartOperation(db, context.ctx, lookup[1]));
    if (method === "GET") { const result = await readCart(db, context.ctx, target![1]); return respond(result, 200, result.version); }
    const key = request.headers.get("idempotency-key"); requireCondition(key && /^[A-Za-z0-9_-]{8,100}$/.test(key), 400, "BAD_REQUEST");
    const result = await writeCart(await getDatabaseClient(), db, context.ctx, { action: creating ? "create" : target![2] === "quotes" ? "quote" : target![2] as "lines" | "coupon", target: creating ? "new" : target![1], key, expected: creating ? null : versionHeader(request.headers.get("if-match")), input: await jsonBody(request, false), secret: config.secret });
    await context.save(); const view = result.view as { version?: string; contextVersion?: string } | null;
    return respond(result.unknown ? result.operation : result.view, result.unknown ? 202 : 200, view?.version ?? view?.contextVersion);
  } catch (e) {
    const duplicate = e && typeof e === "object" && "code" in e && e.code === 11000;
    const error = e instanceof AccountError ? e : new AccountError(duplicate ? 409 : 503, duplicate ? "STATE_CONFLICT" : "UNAVAILABLE");
    const messages: Record<string,string> = { UNAUTHENTICATED: "Vui lòng đăng nhập lại để tiếp tục với giỏ của bạn.", FORBIDDEN: "Tài khoản hiện tại chưa có quyền sử dụng giỏ này.", NOT_FOUND: "Không tìm thấy nội dung trong giỏ của bạn.", BAD_REQUEST: "Yêu cầu hoặc tham số chưa hợp lệ.", VALIDATION_FAILED: "Kiểm tra SKU, số lượng1–99, mã và thông tin nhận hàng.", COVERAGE_REQUIRED: "Chưa đủ nguồn tồn hoặc chính sách đã version để báo giá. Vui lòng kiểm tra lại sau.", INSUFFICIENT_STOCK: "Số lượng yêu cầu vượt phần hàng hiện có. Sửa giỏ và báo giá lại.", CATALOGUE_CHANGED: "Một SKU đã đổi trạng thái hoặc không còn công bố. Xóa dòng đó hoặc chọn sản phẩm khác.", PRECONDITION_REQUIRED: "Cần phiên bản giỏ trước khi lưu.", PRECONDITION_FAILED: "Giỏ đã thay đổi ở nơi khác. Tải lại trước khi lưu.", IDEMPOTENCY_CONFLICT: "Mã gửi lại đã dùng cho nội dung khác.", ORIGIN_REJECTED: "Vui lòng thao tác từ trang MODEVA hiện tại.", PAYLOAD_TOO_LARGE: "Nội dung vượt giới hạn.", UNSUPPORTED_MEDIA_TYPE: "Chỉ nhận JSON.", STATE_CONFLICT: "Trạng thái giỏ hoặc chính sách chưa cho phép thao tác." };
    return Response.json({ error: { code: error.code, message: messages[error.code] ?? "Chưa xử lý được giỏ. Giữ nguyên ý định và thử lại.", requestId, ...(error.fields ? { fields: error.fields } : {}) } }, { status: error.status, headers: { "Cache-Control": "no-store" } });
  }
}
