import "server-only";
import { authConfiguration } from "../../../database/account-auth";
import { AccountError, requireCondition } from "../../../database/account-input";
import { getDatabase, getDatabaseClient } from "../../../database/client";
import { ownMomoPanel, reportMomoTransfer, workMomoReport } from "../../../database/momo-transfer";
import { orderContext } from "./checkout";
import { jsonBody } from "./accounts";
export function handlesMomo(path: string) { return /^(?:ops\/)?orders\/[^/]+\/momo-transfer(?:\/|$)/.test(path); }
export async function momoRoute(request: Request, segments: string[]) {
  const headers = { "Cache-Control": "no-store", "X-Request-Id": crypto.randomUUID() };
  try {
    const match = /^(ops\/)?orders\/([a-f0-9]{24})\/momo-transfer$/.exec(segments.join("/"));
    requireCondition(match && !new URL(request.url).searchParams.size && (request.method === "GET" || !match[1] && request.method === "POST"), 404, "NOT_FOUND");
    const ctx = await orderContext(); requireCondition(ctx.sessionRef, 401, "UNAUTHENTICATED");
    if (request.method === "GET") return Response.json({ data: match[1] ? await workMomoReport(await getDatabase(), ctx.sessionRef, match[2]) : await ownMomoPanel(await getDatabase(), ctx, match[2]), meta: { evidenceType: "simulated" } }, { headers });
    const config = authConfiguration();
    requireCondition(request.headers.get("origin") === config.origin && request.headers.get("x-modeva-intent") === "web" && request.headers.get("sec-fetch-site") !== "cross-site", 403, "ORIGIN_REJECTED");
    requireCondition(/^[A-Za-z0-9_-]{8,100}$/.test(request.headers.get("idempotency-key") ?? ""), 400, "BAD_REQUEST");
    const etag = request.headers.get("if-match"); requireCondition(etag === null || /^"v[1-9][0-9]{0,17}"$/.test(etag), 400, "BAD_REQUEST");
    const data = await reportMomoTransfer(await getDatabaseClient(), await getDatabase(), ctx, { orderId: match[2], expected: etag?.slice(2, -1) ?? null, body: await jsonBody(request, false) });
    return Response.json({ data, meta: { evidenceType: "simulated" } }, { headers });
  } catch (e) {
    const error = e instanceof AccountError ? e : new AccountError(503, "UNAVAILABLE");
    return Response.json({ error: { code: error.code, message: error.status >= 500 ? "Chưa rõ thông báo đã được lưu chưa. Tải lại đơn hoặc kiểm tra cùng thông báo; không chuyển khoản lại." : "Chưa gửi được thông báo. Kiểm tra phiên, quyền xem đơn và trạng thái mới nhất. Thông báo không xác nhận nhận tiền." } }, { status: error.status, headers });
  }
}
