import { NextResponse, type NextRequest } from "next/server";

// Forward the actual request target, overwriting caller-supplied values. The
// page/DAL performs the authoritative sessions/users check before returning data.
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  const target=request.nextUrl.clone();target.searchParams.delete("_rsc");
  headers.set("x-modeva-page-target", target.pathname + target.search);
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ["/san-pham/:path*", "/gio-hang/:path*", "/tai-khoan/:path*", "/don-hang/:path*", "/tra-hang/:path*", "/van-hanh/:path*", "/trang-thai/:path*"] };
