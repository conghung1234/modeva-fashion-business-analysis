> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — Tài khoản và phân quyền core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-170 |
| Phần / dữ liệu | bước 09.02 / MÔ PHỎNG |

[ADR](ADR-002-ACCOUNTS.md) · [Chạy local](../11-deployment/LOCAL_SETUP.md) · [Evidence runtime](evidence/p09-02/validation.json). Đây là trạng thái implementation theo phần; các contract bước 06 giữ nhãn snapshot thiết kế, không được xem là toàn bộ112API đã chạy.

## Chạy và xem demo

Sau install/db:up/db:migrate/db:seed, chạy `pnpm auth:bootstrap` rồi `pnpm dev`. Script giữ nguyên dữ liệu đã sửa, sinh secret khi thiếu và năm mật khẩu riêng ngẫu nhiên. Mở file local `.credentials/p09-02.local.json` bằng trình soạn thảo để lấy mật khẩu; file và .env.local bị Git ignore. Không đưa file này vào tài liệu, ảnh, log hoặc gửi công khai. Nếu dev server đã chạy trước bootstrap lần đầu, khởi động lại để nhận cấu hình.

Mở [đăng nhập](http://127.0.0.1:3000/dang-nhap), [đăng ký](http://127.0.0.1:3000/dang-ky), [tài khoản](http://127.0.0.1:3000/tai-khoan), [workspace](http://127.0.0.1:3000/van-hanh).

| Vai trò | Email local mô phỏng | Có thể trình diễn trong bước 09.02 |
|---|---|---|
| Admin | admin@modeva.test | Workspace kỹ thuật, tạo stafflocked, đổi trạng thái, thay quyền, ma trận6role; không xem hồ sơ khách nghiệp vụ |
| Store Manager | manager@modeva.test | Workspace và liên hệ khách trong việc được giao; không tự có staff delegation |
| Sales Staff | sales@modeva.test | Sửa liên hệ đang phụ trách, tạo hồ sơ unverified từ yêu cầu đang được giao |
| Warehouse Staff | warehouse@modeva.test | Đăng nhập/đăng xuất và workspace đúng vai trò; màn hình kho thuộc phần triển khai sau |
| Customer | customer@modeva.test | Hồ sơ của mình, thêm/xóa địa chỉ, chọn tối đa1default, đăng xuất |
| Guest | Không tạo tài khoản | Catalogue, đăng ký/đăng nhập; private routes chuyển tới đăng nhập |

Nguồn demo gồm hai contact unverified riêng cho Manager/Sales và ba enquiry social_manual đang chờ, một enquiry Sales chưa có profile để minh họa tạo hồ sơ. Tất cả email .test, không số điện thoại/người/đơn/tiền thật. Enquiry chưa có dòng SKU hoặc cam kết mua; không phải đơn hàng hoặc toàn bộ module request đã triển khai. Bootstrap không khôi phục assignment/contact/state đã được sửa. Không tạo tài khoản Guest hoặc coi hai tài khoản cùng người là reviewer độc lập.

## Tài khoản nhân viên mới

Admin tạo ở màn hình Nhân viên: luôn locked/no credential/no grant. Để thử local, người vận hành khai rõ mã nhân vật giả lập rồi chạy:

```powershell
pnpm auth:provision-staff --email=nhanvien@modeva.test --person=SIM-PERSON:nhanvat01
```

Chỉ chạy sau khi tạo đúng email đó. CLI từ chối DB remote/production, account đã có credential hoặc account chưa locked; không reset mật khẩu. Mật khẩu ở file .credentials/staff-ID.local.json, đường dẫn được in nhưng mật khẩu không in. CLI giữ locked; Admin tải lại, cấp role/capability phù hợp rồi đổi active. Chọn cùng mã person cho cùng nhân vật giả lập; không dùng mã này làm proof người thật. UI/API không nhận password hoặc person proof của staff.

## Phạm vi API đã hiện thực

Base `/api/v1`. Handler app có server-only; domain code ở database/account-*.ts. Mỗi private API đều kiểm session DB, current grants, authority binding và object scope. UI ẩn menu chỉ giúp điều hướng, không thay guard.

| API thiết kế | Luồng runtime bước 09.02 |
|---|---|
| API-001…003 | Đăng ký generic202, đăng nhập generic401/cookie8h, logout own204 |
| API-004…007 | AccountSelf, own profile ETag, contact/address mutation với version và registry |
| API-026…031 | Danh sách/chi tiết/tạo stafflocked, đổi trạng thái, ma trận có pagination, thay grants |
| API-047 | Chỉ lookup operation profile/grant thuộc actor gốc, reauthorize action/assignment; các kind catalogue/stock chưa hiện thực |
| API-052…055 | List/detail/update contact theo việc đang giao, tạo unverified từ request đang giao; không link account |

18 route-method pairs theo phạm vi trên, trong đó API-047 chỉ một phần kind. Chưa tuyên bố18API đầy đủ mọi nhánh UAT. Read DTO che verifier/personKey/authority evidence; tiền/đơn/kho/báo cáo không có handler trong phần này. Các trang server lấy trực tiếp nguồn enquiry tối thiểu để chọn việc của mình, không mở API quản lý request mới.

Register không auto-login hoặc tiết lộ email đã có. Mật khẩu15–128 codepoints; blocklist offline nhỏ, không dịch vụ email/OTP/reset/MFA. UI có pending/validation/no-access/empty/error và retry giữ intent khi chưa biết kết quả. Role editor thay toàn bộ grant, hiển thị phạm vi và yêu cầu kiểm tra trước khi lưu; audit giữ lý do và before/after. Khóa/đổi quyền làm session cũ401 ngay.

## Kiểm thử và vận hành

`pnpm verify:accounts` chạy lint/typecheck/unit, Mongo integration, build,4browser nền tảng,10browser tài khoản, peer check và audit prod. `pnpm verify:accounts-evidence` chỉ kiểm freshness. Receipts/hashes/11ảnh thật ở evidence/p09-02, giữ snapshot bước 09.01; screenshot đợi màn hình thật, không chụp loading. Hai Playwright suite dùng outputDir riêng để không xóa report của nhau.

Browser auth dùng database test ngẫu nhiên modeva_test_, chỉ dọn namespace do run xác nhận sở hữu, không sửa tài khoản demo của bạn. Traces chứa auth request được tắt. Ca foundation tắt/bật Mongo container thật: chạy khi không có tác vụ khác ghi demo. Port test3100/3200 phải trống; app local3000.

`pnpm auth:prune-audit` dọn riêng auth audit quá7ngày trong local demo; không xóa audit profile/grant, sổ tiền hoặc kho. Đây là lệnh bảo trì thủ công, chưa scheduler. Có integration test kiểm giữ lịch sử nghiệp vụ và auth mới.

Chưa deploy hoặc nghiệm thu production. Local server bind loopback; không tin X-Forwarded-For từ client. Nếu triển khai HTTPS, shared ingress bucket bảo thủ vẫn chặn quá nhiều thử; cần adapter lấy IP từ ingress tin cậy trước nhiều người dùng. Chưa benchmark common fence, full UAT/120AC/load/backup-restore. Design System và các sơ đồ/mô hình canonical được giữ nguyên.

[Màn hình đăng nhập MODEVA desktop, mô phỏng](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-02/login-1440.png)

[Workspace Admin kỹ thuật, mô phỏng](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-02/workspace-1440.png)
