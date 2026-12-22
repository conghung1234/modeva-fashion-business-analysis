# Thiết lập môi trường

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-243 |
| Chủ trách nhiệm | Người vận hành kỹ thuật; secrets không phải input của khách hoặc nhân viên bán hàng |

Ba môi trường tách biệt: local foundation modeva_demo; demo người dùng modeva_showcase_* có receipt private; namespace test/restore sinh mới. Hosting dùng DB đã khôi phục/kiểm trong tài khoản chủ dự án, không trỏ về localhost của laptop và không đưa MongoDB local ra internet.

| Biến | Quy tắc / cách cung cấp |
|---|---|
| MONGODB_URI | Secret manager/provider env; Mongo replica set tương thích, TLS/auth và quyền đúng database; không NEXT_PUBLIC, không URI trong lệnh/log |
| MONGODB_DB | Tên DB đã migrate/restore đúng version; tách khỏi tên auth DB trong URI; không tự tạo do health request |
| APP_ORIGIN | Chính xác HTTPS origin của website, không path/trailing slash/userinfo; dùng URL thật provider cấp, không URL minh họa |
| SESSION_PASSWORD | Giá trị ngẫu nhiên riêng, ít nhất32ký tự; sinh bằng thư viện crypto chuẩn hoặc secret manager; cùng giá trị cho mọi replica của một release |
| MODEVA_ALLOW_DEMO_SETUP | false khi hosting; db:seed/bootstrap local không chạy từ request hoặc startup |
| MODEVA_MOCK_PAYMENT_BEARER | Server-only credential riêng cho nguồn online mock; thiếu thì nguồn thanh toán tương ứng chưa hoạt động |
| MODEVA_MOCK_SHIPMENT_BEARER | Server-only, khác payment/refund; callback giao hàng không dùng staff cookie |
| MODEVA_MOCK_CANCELLATION_BEARER | Credential riêng cho nguồn chặn/hủy mock; không cho nhân viên tự khai kết quả nguồn |
| MODEVA_MOCK_REFUND_BEARER | Credential độc lập cho nguồn hoàn mock; không gửi vào UI |
| PORT / HOSTNAME | Container lắng nghe0.0.0.0 và PORT của provider; image mặc định3000 |
| MODEVA_RELEASE_SHA | Metadata release/image, không phải quyền hoặc secret |

Copy deploy/.env.deploy.example thành .credentials/deploy.env và điền **tại máy/secret UI**. Không gửi secrets vào chat hoặc commit env. Các adapter dùng48–200ký tự URL-safe và phải khác session/nhau. File example cố ý trống; startup không chấp nhận config thiếu/placeholder, HTTP origin, public server secrets, reused adapter secret hoặc demo setup bật. Thiếu adapter không bị diễn giải là payment/carrier/refund thật đã sẵn sàng.

```powershell
$env:MODEVA_DEPLOY_ENV_FILE='.credentials/deploy.env'
pnpm deploy:preflight
pnpm deploy:preflight --database
```

Lệnh đầu kiểm cấu hình, lệnh sau còn đọc schema/indexes trên DB hiện hành; cả hai không chứng minh web đã online, không seed và không ghi DB. Mật khẩu URI không xuất trong diagnostics. Runtime credentials chỉ đủ quyền data/app; migration/restore cần operator riêng có DDL trên namespace mới, không public admin credential.

HTTPS tạo __Host cookies Secure/HttpOnly/SameSite=Lax/path=/; browser lưu session wrapper, DB kiểm phiên/quyền hiện hành. Đổi session secret làm các cookie cũ không đọc được; ghi kế hoạch đăng nhập lại và Guest recovery trước khi rotate. Không tin X-Forwarded-For chưa có trusted ingress: auth limiter đang dùng shared-ingress trên HTTPS. [Known Issues](KNOWN_ISSUES.md) ghi giới hạn này.
