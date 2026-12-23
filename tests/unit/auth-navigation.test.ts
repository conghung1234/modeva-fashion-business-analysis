import { describe, expect, it } from "vitest";
import { safeReturnTo, loginDestination, requiresLogin } from "../../src/lib/auth-navigation";
describe("login destinations",()=>{
  it.each(["/san-pham?categoryId=123&sort=price_asc","/san-pham/abc?sku=123&qty=3","/gio-hang","/tai-khoan#dia-chi","/van-hanh/don-hang","/don-hang/abc","/tra-hang/abc","/trang-thai"])("keeps the internal destination %s",path=>{expect(safeReturnTo(path)).toBe(path);expect(new URL(loginDestination(path),"https://example.test").searchParams.get("next")).toBe(path);});
  it.each(["https://evil.test","//evil.test","/\\evil.test","javascript:alert(1)","/api/v1/auth/session","/dang-nhap?next=/gio-hang","/dang-ky","/","/thong-tin","/san-pham/../../dang-nhap","/san-pham%2fevil","/san-pham/%5cevil","/san-pham/%252fevil","/san-pham\r\nLocation:evil",["/gio-hang"],null])( "rejects unsafe or looping destinations %s",path=>expect(safeReturnTo(path)).toBeUndefined());
  it("leaves public pages public and gives expired sessions a clear reason",()=>{for(const path of ["/","/dang-nhap","/dang-ky","/thong-tin","/thong-tin/lien-he"])expect(requiresLogin(path)).toBe(false);expect(loginDestination("/gio-hang",true)).toContain("reason=expired");});
});
