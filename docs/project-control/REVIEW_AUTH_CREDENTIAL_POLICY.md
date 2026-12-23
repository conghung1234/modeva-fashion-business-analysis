# Review ràng buộc email và mật khẩu

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-066 |
| Nguồn | Prompt 2 được giao ngày 2026-12-23; DEC-159 |

| Phản ví dụ | Consumer và assertion đã đọc | Disposition |
|---|---|---|
| Chỉ form chặn, gọi API vẫn tạo tài khoản | auth-policy API matrix kiểm 422, field errors, không set-cookie và đếm users/customers/sessions/audit trước–sau | Shared validator + strict HTTP request, không bỏ server validation |
| Email khác hoa/thường tạo hai user | account integration chạy hai register đồng thời, một fulfilled/một 409; browser normalize và unique count | trim/lower tại API và service, giữ unique index và transaction fence |
| Duplicate thay mật khẩu người cũ | browser đăng ký lại với password khác, login password mới 401, password gốc 200 | Duplicate error trong transaction trước insert/update; hash không lộ |
| Password mới làm tài khoản cũ không vào được | unit login cho Unicode/space/short và plus email; browser fixture legacy đăng nhập UI/reload/logout và trim password thì 401 | Validator login riêng, không reset/migrate legacy |
| Dán 129 ký tự bị cắt thành mật khẩu hợp lệ | browser fill129 và toHaveValue toàn bộ, lỗi15–128, không POST | Không maxlength trên password; client/server báo lỗi, không truncate |
| Có uppercase nhưng vẫn chứa dấu/space/special | 46 unit và API matrix, confirmation so sánh exact | Chỉ ASCII alphanumeric cho đăng ký mới, không normalize password |
| Ô xác nhận không gửi hoặc sai | unit thiếu/empty/khác/trailing space, API422 và parsed output không có confirmPassword | Bắt buộc ở server, discard trước persistence |
| Password manager/paste hoặc nút hiện/ẩn bị cản | browser clipboard paste, autocomplete new-password, hai nút đổi type độc lập | Không paste handler cấm; current-password cho login |
| UI cho biết email verified hoặc cấp phiên đăng ký | browser success text chưa verified, registration không cookie/GET self401 | Giữ unverified/không auto-login |
| Customer lấy profile khách khác | hai request context tự nhận email/id khác nhau, ops/customer khác403; logout không thu phiên khách kia | Giữ current authorization và DTO allowlist |
| Test phá dữ liệu Atlas | owned-database kiểm receipt, generated name, localhost/no credential URI, explicit setup flag | Không fallback DB; chỉ xóa auth buckets namespace test do suite sở hữu |
| Hành vi trùng mới nhưng acceptance vẫn generic202 | QA001/002 body hash và scenario/expected đã review; unit readCatalogue kiểm lại | Chỉ cập nhật active bindings bị ảnh hưởng; giữ snapshots lịch sử |
| Thêm test nhưng gate đếm số cũ | Playwright discovery27 so với gate27, account subset15 | Giữ mọi kiểm unexpected/skipped/flaky, không xóa gate |
| Form trống focus Email dù Họ tên đứng đầu | Kiểm UI online phát hiện thứ tự error object khác thứ tự hiển thị; unit kiểm key đầu displayName, browser kiểm focus | Xếp errors theo thứ tự trường trên form; không bỏ assertion bàn phím |

Mật khẩu dùng thư viện argon2 hiện có; không đổi thuật toán hoặc điều tra yếu
điểm mật mã. Không mở prompt login-gated shopping, redirect/intent, trang chủ,
chính sách, MoMo, CV/phỏng vấn hoặc phase khác. Kiểm local, CI và online tách
riêng theo [guide](../09-development/AUTH_CREDENTIAL_POLICY.md); tự review không
phải kiểm toán bảo mật độc lập hoặc nghiệm thu kinh doanh.
