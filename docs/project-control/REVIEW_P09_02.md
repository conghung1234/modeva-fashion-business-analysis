# Review bước 09.02 — Tài khoản và phân quyền sáu vai trò

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-041 |
| Kết quả | Hoàn thành core local / dữ liệu MÔ PHỎNG |
| Basis | SIM-FND-1, API-001…007/026…031/047(profile,grant)/052…055; Design System hiện có |

## Đầu ra

- Đăng ký Customer unverified/generic202, đăng nhập generic401, phiên cookie8h đối chiếu DB mỗi request, logout/revocation. Password library argon2 và envelope iron-session; secret/credentials chỉ local ignored.
- Own contact/địa chỉ, staff identity/state/grants, ma trận6role, contact khách theo assignment và tạo hồ sơ từ request được giao. Server kiểm object/field/scope/authority hiện hành; Admin kỹ thuật không businessC, Manager không staff delegation mặc định, Guest không account.
- UI đăng nhập/đăng ký/tài khoản/workspace/nhân viên/phân quyền/khách được giao, giữ tokens/font/ảnhAI MODEVA. Có desktop/mobile, validation/pending/error/empty/access-denied và safe retry. 18route-method pairs trong scope; API-047 mới profile/grant, không nhận đã hiện thực toàn112API.
- Bootstrap authority data trong collections hiện có, không đổi schema0001 hoặc24collections/368fields. Năm account với mật khẩu riêng; hai contact và ba enquiry mô phỏng, không order/stock/money. Script local provision nhân vật mô phỏng giữ locked, không reset credential; maintenance auth audit7ngày không xóa business history.

[ADR169](../09-development/ADR-002-ACCOUNTS.md) · [Guide170](../09-development/ACCOUNT_GUIDE.md) · [Windows setup](../11-deployment/LOCAL_SETUP.md).

## Kiểm thực thi

`pnpm verify:accounts` đã chạy Passed: lint/typecheck,30unit,22Mongo integration, production build,4foundation+10account browser, peer check, audit production dependencies. [Receipts/100source hashes/11ảnh runtime](../09-development/evidence/p09-02/validation.json); `pnpm verify:accounts-evidence` Passed. Text LF/binary raw; so nguồn trước/sau run để từ chối evidence nếu code thay trong khi test. Không environment secrets/build outputs vào evidence.

Đã kiểm registration trùng song song/no auto-login, six-role routes, Customer own data, assigned-only/contact creation/reassignment/replay denial, current authority/scope, version428/412/replay409, stafflocked/no proof activation422, self/same-person denial, đổi quyền/khóa thu phiên, old logout cookie401, expiry/authVersion, CSRF/duplicateJSON/mass-assignment/body bounds, durable throttle concurrent+Retry-After, auth retention. Ca outage thật ready503/live200/no fake catalogue/recovery vẫn qua.

Vòng browser đầu có hai lỗi locator implicit-label (select option/textarea value) và ảnh chụp loading; đã dùng role/name và chờ nội dung thật rồi chạy lại. Harness từng bị suite auth xóa JSON report foundation do chung outputDir; đã tách thư mục và chạy lại đầy đủ, không xuất Passed cho lần harness lỗi. Snapshot bước 09.01 và toàn bộ316ảnh thiết kế cũ không đổi.

GitHub Actions của code commit B đã Passed trên Ubuntu/Chromium từ checkout sạch: [run50741672799](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50741672799), [receipt API GitHub thật](../09-development/evidence/p09-02/ci.json). Lệnh verify:accounts và document check đều success, artifacts đã upload. Source/document check và gate freshness là bằng chứng riêng, không cộng vào runtime test counts. Commit C chỉ bàn giao tài liệu/receipt, không phải code commit đã chạy trong run này.

## Giới hạn / bước kế tiếp

bước 09.02 core local hoàn thành. Chưa cart/catalogue management/order/POS/payment/refund/report runtime, OTP/reset/MFA/email thật, UAT120AC/load/restore hoặc deploy. Retention là CLI thủ công, chưa scheduler. Local loopback throttle không tin forwarding headers; HTTPS có shared ingress bucket bảo thủ, cần trusted IP adapter trước nhiều người dùng. Common store fence chưa benchmark. Identity evidence là nhân vật giả lập, không proof người thật.

Contract/SRS/design sources vẫn giữ snapshot Proposed/NotStarted ở thời điểm thiết kế; runtime scope được ghi riêng, không đổi nguồn để báo toàn bộ acceptance đã Passed. Tiếp bước 09.03 theo bản chia khi được giao; chưa tự thực hiện phần sau.

## Git

- A [d172bcd](https://github.com/conghung1234/modeva-fashion-commerce/commit/d172bcd4e2d9077bb5b83da457fbacd64775f77a): auth/domain/API/six-role guards và unit/Mongo tests, đã push riêng sau kiểm.
- B [a6cace7](https://github.com/conghung1234/modeva-fashion-commerce/commit/a6cace77ce722c4e030c9eca23f5790d32adc8f7): UI/workspace/local tools/browser suite/CI/evidence/guide, đã push riêng sau kiểm.
- C: README/tiến độ/review/decisions/assumptions và CI receipt; commit,push sau kiểm. Hash cuối theo Git log; C không đổi app source đã kiểm.
