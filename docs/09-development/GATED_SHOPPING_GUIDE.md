# Đăng nhập để tiếp tục mua sắm

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-283 |
| Nguồn | Prompt 3 được người dùng giao ngày 2026-12-23; DEC-160 |

## Phạm vi hiện hành

Khách chưa đăng nhập xem trang chủ, nội dung xem trước và chuyển Nam/Nữ tại
chỗ. Đăng nhập, đăng ký, `/thong-tin` và các trang con liên hệ/chính sách vẫn
công khai. Không thêm trang khôi phục tài khoản chưa được triển khai.

33 trang thuộc `/san-pham`, `/gio-hang`, `/tai-khoan`, `/don-hang`, `/tra-hang`,
`/van-hanh`, `/trang-thai` kiểm phiên máy chủ trước khi đọc/trả nội dung.
Các link header, footer, thẻ sản phẩm, nút xem tất cả và tìm kiếm đều đi qua
cùng guard khi điều hướng trên desktop/mobile; nhập URL trực tiếp và tải lại
cũng được kiểm. Link neo xem nội dung ngay trên trang chủ vẫn hoạt động.
Đăng nhập không tự cấp quyền nhân viên: guard vai trò/phạm vi hiện có giữ nguyên.

`src/proxy.ts` chỉ chuyển pathname/query thật vào header request nội bộ, ghi đè
giá trị client gửi và bỏ `_rsc` vận chuyển của Next.js. Proxy không quyết định
quyền từ sự hiện diện cookie. `requirePageAccount` đọc cookie được thư viện bảo
vệ, đối chiếu DB sessions/users/state/authVersion; React cache chỉ trong request.
Mọi page được bảo vệ gọi guard trực tiếp, kể cả điều hướng RSC khi layout cũ
được tái sử dụng. Guest không có ref bị chuyển ngay trước khi cần kết nối DB.

HTTP tạo/đọc/sửa/báo giá giỏ và tạo checkout cũng yêu cầu phiên tài khoản hợp
lệ, tiếp tục kiểm Customer own-scope trong dịch vụ. Chỉ giấu nút không đủ.
Khởi tạo ý định thanh toán hiện có cũng yêu cầu account; đọc chứng từ lịch sử
và callback nguồn có cơ chế scope/bearer riêng được giữ. Không thêm phương thức
thanh toán hoặc biến kết quả mô phỏng thành tiền thật.
Thiếu origin/intent/cross-site vẫn bị chặn; cookie, throttle và phân quyền giữ
nguyên. Không tạo Guest cart cookie mới trên các HTTP route mua sắm này.

## Trở lại trang và giữ lựa chọn

Login URL mang `next` và `reason=required|expired`. Đường quay lại chỉ chấp nhận
route nội bộ thuộc nhóm được bảo vệ, có giới hạn độ dài; loại protocol-relative,
external origin, backslash, control characters, encoded separators và auth/API
routes để tránh vòng lặp. Không tin `next` hoặc header client làm quyền dữ liệu.
Login thành công dùng target hợp lệ; không có target mới dùng tài khoản/vận hành
theo vai trò như trước. Đăng ký rồi quay lại login vẫn giữ target, không auto-login.
Query bộ lọc và fragment được giữ, kể cả fragment kế thừa từ redirect trình duyệt.

SKU được kiểm thuộc đúng sản phẩm; SKU xác định size/màu, quantity1–99 được giữ
trong URL sản phẩm khi chọn. Sau login chỉ khôi phục lựa chọn: khách bấm thêm giỏ
lại; không tự thêm, quote, đặt đơn, xác nhận consent hoặc ghi nhận thanh toán.
Lần thêm chưa rõ kết quả giữ SKU/quantity/key cũ để tra cùng ý định.

Khi API trên trang riêng trả401, client giữ lựa chọn rồi chuyển tới login với
thông báo phiên hết hạn. Login sai không chạy cơ chế này nên không tạo vòng lặp.
Giỏ đã lưu vẫn thuộc tài khoản trên server. Dòng SKU/số lượng và mã chưa lưu có
thể giữ trong sessionStorage30phút, gắn đúng cartId được server xác minh thuộc
tài khoản sau login; không áp sang giỏ của người khác. Dữ liệu khôi phục là bản
nháp cần xem và lưu lại; không tự ghi server. Không lưu mật khẩu, cookie, địa chỉ,
điện thoại, dữ liệu thanh toán hoặc consent vào cơ chế mới. Storage bị khóa thì
giữ giỏ đã lưu trên server; địa chỉ nhập dở có thể cần nhập lại. Không ghi đè cơ
chế key khôi phục checkout đang có; checkout chưa rõ kết quả không được tạo ý định mới.

## Tương thích và dữ liệu

DEC-160 là thay đổi có chủ ý của website, thay quyền mua sắm Guest trong HTTP
contract cũ. Bổ sung runtime overlay trong OpenAPI; không đổi permission matrix
hoặc giả rằng Guest đã có account grant. Dịch vụ nội bộ, model24collections,
index, lịch sử Guest, proof và integration compatibility tests vẫn giữ để
không xóa hoặc chuyển quyền dữ liệu cũ. Các API đọc đơn lịch sử bằng proof hiện
có vẫn kiểm scope như cũ; mọi trang mua sắm yêu cầu login. Không tự gộp Guest
cart/order vào tài khoản sau login, không migration/seed/restore/reset Atlas.

Hồi quy browser chuẩn bị Customer riêng trong database generated localhost có
receipt sở hữu. Helper không chạy với Atlas/production, không có cờ tắt gate
trên website để cho test qua. Các ca Guest cookie/checkout của HTTP trước đây
được đổi thành session Customer, expiry và cách ly hai tài khoản; các ca Guest
thuần dịch vụ DB vẫn kiểm tương thích cũ. Không gọi phép thử Customer là bằng
chứng cho Guest mua hàng qua website. Binding QA hiện hành bị ảnh hưởng được
review cùng DEC-160; snapshots và receipts lịch sử giữ nguyên.

## Kiểm chứng và phần chờ ở mốc trước công bố

Đã tái hiện bằng production build local: anonymous GET/gio-hang có HTTP200,
không Location, HTML chứa meta redirect tới /dang-nhap?next=/gio-hang và
reason=required; không chứa nội dung giỏ. Đây là streaming redirect đúng
hướng dẫn Next.js đang cài. Smoke APIRequestContext không thực thi meta tag,
nên không được dùng response.url làm kết luận browser guard thất bại.
Smoke sau restart nay dùng browser và giữ kiểm đúng origin/path/next/reason,
heading login hiện/no cart heading; readiness Mongo và mọi kiểm khác giữ.
Phép thử anonymous local không kết nối hay thay đổi Atlas. Cần CI source sửa.

Source9c701f9/CI51262509647 đã Passed165unit/285integration/180browser;
QA141Passed/9Blocked/0Failed/0NotRun trong phạm vi mô phỏng. Docker image
build Passed nhưng smoke HTTPS Failed; release tổng thể chưa đạt. Runner
được bổ sung diagnostic allowlist để xác định assertion/file-line, không
in thông điệp lỗi tùy ý, request/cookie/secret hoặc đổi bất kỳ smoke assertion.
Source này đã Live trên Render; deployment online và local-container gate
là hai bằng chứng riêng. Cần kiểm/sửa phần smoke còn lỗi trước khi đóng Prompt3.

CI51260386291/e18c3be đã qua toàn bộ cart17/checkout15/payments14/orders12/
fulfillment8/delivery8 và các suite trước đó. Disputes7Passed/1Failed vì
request tạo đơn đã là Customer, cần403 ở ops thay401. Đã rà/sửa cùng mẫu
trong disputes/COD/completion: Customer403 và context riêng cookies rỗng
Guest401, giữ mọi assertion origin/version/input/evidence/role. Không đổi
runtime/quyền/Atlas; bindings hiện hành được review nếu có, không đổi receipt
lịch sử. Các suite sau disputes chưa chạy ở source này; chờ CI source sửa.

b8a58fa/CI51257887866 attempt2 đã Passed165unit/285integration,
foundation4/accounts32/stock8/inventory8. Cart16Passed/1Failed tại setup
TC-QA-053 vì còn tìm source Guest create-context thay operation của account.
Đã sửa selector theo cart/intent/kind/source/account thật và assert GET200
trước expiry, giữ ba401 sau expiry (read/replay/lookup). Binding TC-QA-053
được review lại; không đổi runtime hoặc receipts lịch sử. Các suite sau cart
chưa chạy, cần CI source mới. Attempt1 dừng trước runtime ở recovery startup.

Kiểm online trên17ae492/Render dep-dcllnioae00c73aa190g: một Customer có nhãn
thử nghiệm được đăng ký qua UI; login/register giữ sort/q và đích sản phẩm,
SKU M/CRM cùngqty3 giữ qua reload và logout/login; giỏ vẫn trống, không tự thêm
hoặc tạo đơn. Width390 không tràn ngang; trang thông tin vẫn công khai.
External next không được truyền vào link đăng ký. Không sửa expiry trong Atlas;
expiry và cách ly giỏ thuộc CI localhost. Không seed/restore/reset dữ liệu.

Rà UI sau smoke: các dòng giỏ/đơn cũ hướng dẫn Guest đã đổi sang tài khoản
khách hàng và quyền xem đơn của chính mình; không thay service/proof lịch sử.
Local lint/typecheck/165unit Passed; commit chốt chứa phần chữ này phải được
CI và Render xác minh lại. Bằng chứng online17ae492 không tự xác nhận commit sau.

CI51256390277 đạt165unit/285integration/foundation4 và31/32accounts; một ca
login sau register detour còn lỗi. Helper chờ URL và heading đúng form login
trước điền vì hai form có cùng label, đồng thời kiểm HTTP login200 rồi mới
kiểm target. Giữ nguyên query/fragment/invalid-target assertions và timeout;
không nhận các suite chưa chạy Passed. Cần CI mới cho helper và UI messages.

Tiếp tục ngày2026-12-23: source9cc3461 đã push, docsCI51229640223 Passed,
Render dep-dclj76jncjis73b2711g Live đúng SHA. ApplicationCI51229640389 Failed:
165unit/285integration Passed, foundation browser1Passed/3Failed; các suite
phía sau chưa chạy. Fixture foundation cũ thiếu SESSION_PASSWORD và origin3100,
ca status còn đòi trang public. Bản sửa dùng account setup/teardown với namespace
localhost generated và receipt riêng; status kiểm redirect rồi login thật,
kiểm API refresh như cũ. Auth traces tắt; không đổi guard/runtime/Atlas.
CI mới phải chạy lại toàn bộ gate trước khi nhận hoàn thành kiểm chứng.

Local lint/typecheck,165 unit và production build đã chạy đạt trong quá trình
triển khai; lần sửa sau phải kiểm lại phần chịu ảnh hưởng. Discovery32 accounts
cases gồm5 ca navigation mới; gate dự kiến32 và auth subset20. Đã dùng trình
duyệt local kiểm URL trực tiếp có query về login, đi qua đăng ký giữ target,
header giỏ về đúng target và loại external next. MongoDB/Docker local chưa
sẵn, không nhận integration/browser có dữ liệu local Passed hoặc chạy trên Atlas.

Sau commit: kiểm CI đúng SHA, Render tự deploy đúng SHA và kiểm online riêng.
Tài liệu này là snapshot trước công bố; kết quả cuối xem Actions của commit
và báo cáo bàn giao, không lấy kết quả Prompt 2 hoặc Phase13 làm bằng chứng mới.
HTTPS vẫn dùng shared ingress limits30 login/15phút,10 registration/giờ và
10 login/email/15phút; chưa triển khai trusted-ingress adapter/kiểm tải.
Các9 QA blocker ngoài phạm vi cũ không tự được đóng. Deploy không phải xác nhận
sẵn sàng kinh doanh đầy đủ; không triển khai prompt khác, CV hoặc phỏng vấn.

Nguồn đã đọc: hợp đồng tài khoản/giỏ/checkout hiện có và hướng dẫn Next.js đang
cài trong node_modules về proxy, redirect, server/client components. Quy tắc
nghiệp vụ mới lấy trực tiếp từ yêu cầu chủ website, không tự thêm chính sách bán hàng.
[Tự review](../project-control/REVIEW_GATED_SHOPPING.md).

CI51329923648 xác định lỗi navigation ERR_NETWORK_CHANGED. Smoke đọc trang chủ được recovery đúng một lần cho mã này; lần thứ hai/lỗi khác vẫn fail. Không retry business requests hoặc nới TLS/auth. Log và receipt deployment giữ navigationRetries; có unit kiểm giới hạn và certificate/connection failures. Chờ CI source mới, chưa full release Passed.
