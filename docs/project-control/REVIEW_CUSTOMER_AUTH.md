# Review đăng nhập online và thống kê tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-065 |
| Nguồn | Prompt 1 và yêu cầu bổ sung của người dùng 2026-12-23 |

| Phản ví dụ | Consumer và assertion | Xử lý |
|---|---|---|
| Placeholder hợp lệ cú pháp làm chặn origin thật | Unit deployment/accounts thử modeva.invalid và URL Render thật, path/query/userinfo | Cấu hình Blueprint đúng site; parser chung từ chối placeholder trước phục vụ |
| Sửa login bằng bỏ origin guard | Browser account tests thiếu origin, origin khác, cross-site vẫn 403 | Giữ guard chính xác, intent và JSON; không wildcard |
| Thống kê lộ hồ sơ hoặc password | accountActivity chỉ DTO 6 field tổng hợp/thời gian; integration kiểm exact keys | Không trả contact/hash/token hoặc danh sách người dùng |
| Customer/Manager xem số toàn hệ thống bằng URL | integration dùng phiên các role, undefined/revoked/locked; browser mở URL trực tiếp | Kiểm current session + capability technical, SSR dynamic |
| Đăng nhập nhiều lần bị tính nhiều người | integration đăng nhập Admin lần hai: lượt tăng 1, số tài khoản giữ nguyên | Group audit theo actorId; chỉ success trong 24 giờ |
| Data mẫu bị gọi khách thật hoặc đang online | Nhãn UI/guide nêu dữ liệu mẫu, locked, cả staff và khoảng thời gian | Không tự tuyên bố số người thật hoặc live presence |
| Test local thiếu Mongo bị gọi Passed | Integration beforeAll ECONNREFUSED, 17 tests chưa chạy | Báo blocker riêng; CI là kết quả độc lập theo SHA |
| Sửa runtime làm mất DB/secret | Render update chỉ APP_ORIGIN với replace=false; startup không seed/restore | Giữ Atlas và secret; live test chỉ tài khoản kiểm thử mới |
| Nhiều khách dùng chung ingress bị chặn | Limit HTTPS dùng chung 30 login/15m và 10 register/h | Công khai giới hạn; chưa nhận đã kiểm tải hoặc có trusted-ingress adapter |
| Có thêm bài browser nhưng gate vẫn đòi số cũ | CI 51211113743 attempt 2: 94 unit / 285 integration / 171 browser Passed; gate đòi accounts 22 trong khi report có 23 Passed | Cập nhật expected count 23/15 theo suite và account subset 11; giữ kiểm unexpected/skipped/flaky, không coi gate đỏ là release Passed |

Không thay email/password policy, login-gated shopping, trang chủ, chính sách,
MoMo, CV hoặc các phase khác. Self-review không phải independent security
audit/UAT. [Hướng dẫn và trạng thái](../09-development/CUSTOMER_AUTH_GUIDE.md).
