# Email và mật khẩu đăng ký

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-282 |
| Quyết định | DEC-159; Prompt 2 được người dùng giao ngày 2026-12-23 |
| Phạm vi | Đăng ký, đăng nhập và kiểm thử liên quan; không triển khai prompt tiếp theo |

## Hành vi hiện hành

Người dùng chốt thay quy tắc đăng ký trước đây bằng ràng buộc dưới đây.
Đây là yêu cầu của chủ website, không phải tuyên bố tuân thủ một tiêu chuẩn
mật khẩu. Đăng nhập giữ khả năng dùng thông tin tài khoản cũ.

| Trường / tình huống | Xử lý |
|---|---|
| Email đăng ký | Bắt buộc; trim đầu/cuối, chuyển chữ thường; tối đa 254 ký tự. Chỉ chữ ASCII, số, `@` và dấu chấm; đúng một `@`, local 1–64 ký tự, không dấu chấm đầu/cuối/liên tiếp; domain có ít nhất hai nhãn 1–63 ký tự và đuôi chữ 2–63 ký tự. Không khoảng trắng bên trong, dấu tiếng Việt, `đ/Đ`, dấu cộng, gạch dưới hoặc gạch nối. Mọi nhà cung cấp phù hợp đều được dùng. |
| Email trùng | 409 `EMAIL_ALREADY_REGISTERED`, lỗi `loginEmail`/`DUPLICATE` tiếng Việt tại trường nhập. Không tạo user/profile/session mới hoặc thay mật khẩu, tên và quyền cũ. |
| Mật khẩu đăng ký | 15–128 ký tự ASCII chữ và số, ít nhất một `A–Z`; không dấu, khoảng trắng hoặc ký tự đặc biệt. Không bắt buộc chữ thường hoặc chữ số. Giữ blocklist phổ biến/context hiện có; không nhận đã kiểm toàn bộ mật khẩu rò rỉ. |
| Xác nhận mật khẩu | Bắt buộc, bằng chính xác từng ký tự ở cả client/server. Server bỏ trường xác nhận trước khi gọi dịch vụ lưu tài khoản. |
| Hiển thị / nhập | Mỗi ô mật khẩu có hiện/ẩn riêng, nhãn và lỗi được nối bằng ARIA; cho phép dán, autocomplete đúng mục đích. Không đặt maxlength làm cắt mật khẩu dài khi dán; báo lỗi vượt 128. |
| Đăng nhập | Email trim/lowercase như trước; giữ tập ASCII legacy có `+ _ % -`. Mật khẩu không rỗng, tối đa 128 Unicode codepoints; không ép minimum/composition mới, không trim/normalize. Sai thông tin trả chung “Email hoặc mật khẩu không đúng”. |
| Sau đăng ký | 202 accepted, không tự đăng nhập/link hồ sơ/giỏ/đơn cũ; thông báo email chưa được xác minh. Không có quy trình xác minh email mới trong prompt này. |

`src/lib/auth-validation.ts` dùng chung cho form và Zod server. API công khai
`registrationRequestInput` kiểm đầy đủ trước throttle và ghi dữ liệu.
`registerCustomer` tiếp tục là dịch vụ nội bộ nhận credential đã kiểm; fixture
local có thể dùng nó để mô hình hóa tài khoản legacy. Fixture/setup không phải
API công khai và bị chặn với production/Atlas. Login dùng validator riêng.
Email liên hệ, địa chỉ và tạo staff giữ contract riêng, không bị áp quy tắc
đăng ký khách mới. Không đổi schema/index/grant/conditional-authority binding.

Mật khẩu gửi qua HTTPS tới máy chủ để thư viện argon2 băm/đối chiếu; không
lưu hoặc gửi rõ cho chủ cửa hàng, không ghi body credential trong log/trace.
Form giữ mật khẩu trong ô nhập, không ghi vào local/session storage hoặc state
React. Mật khẩu không được tự cắt, thay dấu, đổi hoa/thường hoặc loại khoảng
trắng. Với đăng ký, giá trị không hợp lệ bị từ chối nguyên vẹn.

## Contract và thay đổi tương thích

[OpenAPI](../06-system-design/api/openapi.yaml) có RegistrationEmail,
RegistrationPassword, LoginPassword và confirmPassword bắt buộc. JSON Schema
không tự diễn đạt equality giữa hai field hoặc blocklist; Zod và runtime tests
thực thi hai điều kiện đó. Bổ sung DEC-159 trong
[nguồn SIM-FND](../06-system-design/api/foundation-decisions.json) ghi rõ phần
thay thế của SIM-FND-01/02/03; giữ lịch sử quyết định cũ và conditional authorities.

Phản hồi duplicate trước đây là generic202. Theo yêu cầu mới, website chủ động
cho biết email đã đăng ký qua lỗi trường nhập; không nhận còn che giấu sự tồn
tại email tại bước đăng ký. Login sai vẫn generic401. Unique index và transaction
có fence bảo đảm hai đăng ký đồng thời chỉ tạo một tài khoản chuẩn hóa.
Không sửa/migrate tài khoản Atlas, không seed/restore/reset để đổi chính sách.

## Kiểm chứng và giới hạn

Bản đầu fa7e109 đã tự deploy Render dep-dcliep7f3r2c73c5mk5g Live; kiểm UI
online đăng ký/duplicate/login sai–đúng/email uppercase/reload/logout/chặn
trang riêng sau logout đạt. Kiểm thêm phát hiện focus form trống chọn Email
trước Họ tên. Bản sửa xếp lỗi theo thứ tự hiển thị đã kiểm local unit/build
và UI390/1440; người dùng cho phép thay riêng commit fa7e109 để giữ một commit
Prompt 2. Kết quả bản đầu không thay CI/deploy/online của SHA cuối.

CI bản đầu51221204988 đạt140 unit/285 integration và26/27 accounts browser;
bài focus phát hiện lỗi, release Failed. Ba bài mới còn lại kiểm API matrix,
boundary/duplicate/isolation và legacy/paste/visibility Passed. Bản sửa giữ
assertion focus và kiểm thêm thứ tự error keys; không hạ gate hoặc nhận phần
hồi quy chưa chạy tiếp sau lỗi là Passed. CI docs51221204895 của bản đầu success.

Trước công bố: lint/typecheck, production build và 140 unit Passed, gồm 46 ca
chính sách mới; Playwright discovery có 27 ca accounts, gồm 4 ca mới. Kiểm
foundation OpenAPI/schema Passed (55 foundation operations trong bản112);
kiểm tài liệu/link/UTF-8 và README song ngữ Passed. Bộ test DB/browser chỉ dùng
namespace localhost do setup sở hữu.
Local hiện thiếu MongoDB replica set/Docker daemon, vì vậy không nhận các bài
DB/browser local đã Passed và không chuyển chúng sang Atlas.

CI chạy toàn bộ hồi quy theo SHA commit công bố; Render phải báo Live đúng
SHA và website phải kiểm lại riêng. Mốc tài liệu này là snapshot trước công bố,
không phải kết quả CI/online trong tương lai. Kết quả cuối cùng xem Actions của
commit và báo cáo bàn giao; receipt local bỏ qua Git chỉ chứa metadata kiểm
chứng, không credential. Receipt Phase 13/14 đã lưu là lịch sử, không bằng chứng
cho thay đổi hiện tại. Hai binding QA hiện hành 001/002 được review theo hành vi
mới; không ghi đè báo cáo kết quả lịch sử hoặc gắn ca mới thành acceptance giả.

Kiểm commerce-design cũ dừng ở so khớp COMMERCE_DECISIONS.md raw generator
với bản trình bày đã bỏ nhãn phase: checker không dùng present_outputs như
generator hiện hành. File commerce không đổi nội dung trong Prompt 2. Đây là
vướng công cụ thiết kế lịch sử, không gọi checker đó Passed hoặc sửa cả phase
thiết kế trong đợt ràng buộc tài khoản; foundation checker kiểm đúng auth contract.

Giữ origin/intent/JSON, cookie bảo vệ, phiên tuyệt đối 8 giờ, kiểm user state/
authVersion, phân quyền và throttle. HTTPS hiện vẫn dùng chung ingress bucket:
30 lần thử login/15 phút, 10 registration/giờ; thêm 10 login/email/15 phút.
Chưa có trusted-ingress adapter hoặc kiểm tải nhiều người đồng thời trong
prompt này. Không suy deploy thành công thành sẵn sàng kinh doanh đầy đủ.

Kiểm thử mới quan sát: email sai/trùng khác hoa-thường, boundary 14/15/128/129,
forbidden characters, confirmation thiếu/khác, API bypass form, không ghi DB
khi validation fail, hai khách có hồ sơ riêng, login đúng/sai, logout/reload,
legacy email/password, dán/manager/hiện-ẩn và reflow 390/1440. Kiểm session hết
hạn, phân quyền và origin tiếp tục thuộc hồi quy hiện có.

[Tự review](../project-control/REVIEW_AUTH_CREDENTIAL_POLICY.md). Nguồn kỹ thuật
đã đọc: hướng dẫn route-handlers/server-and-client-components của Next.js đang
cài trong node_modules; hợp đồng tài khoản hiện có. Kiểm triển khai đối chiếu
[Render deploys](https://render.com/docs/deploys.md) và
[health checks](https://render.com/docs/health-checks.md), đọc ngày 2026-12-23.
