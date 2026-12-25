# Prompt7 — kiểm thử tổng thể và bàn giao — 2026-12-25

Người dùng đã giao Prompt7. [Bàn giao và mapping kiểm thử](docs/09-development/STOREFRONT_HANDOVER.md)
rà auth/navigation/giỏ/chính sách/QR, giữ phạm vi web và9QA Blocked. Bổ sung kiểm
QR decode đúng kích thước trước screenshot ở320/390/768/1440 và clipboard thật qua
keyboard Enter. Không đổi runtime/API/model/grants, không seed/reset/restore Atlas,
không thu tiền thật. Xác nhận tiền thật của Prompt6 vẫn còn chờ quyết định tài chính.
Baseline0884514 đã Passed178unit/290integration/186browser và Render Live; đó là
kết quả cũ. Source Prompt7 phải kiểm local, CI, Render và online riêng sau push.
Docker local chưa có daemon; DB/browser runtime dùng owned CI namespace.

---

# Prompt6 — công bố phần QR/thông báo và rà hiển thị — 2026-12-23

Chủ website đồng ý công khai QR trong GitHub và deploy Render. eb5d08b đã Live
đúng source tại dep-dclu0qbncjis738m3gh0. Online đã xem QR gốc1142x1249, bài payment
với cảnh báo chờ kiểm tra và guard đăng nhập của /don-hang. CI51361471871 đạt178unit/289 trong290integration, dừng1testfixture dùng
If-Match cũ sau mock capture tăng order version. Đã giữ assert412 cho phiên bản
cũ, đọc version hiện hành rồi assert409/MOMO_REPORT_NOT_ALLOWED; không sửa guard.
Browser và deployment smoke chưa chạy tại run này. Không write/seed/reset Atlas.
Rà tiếp thấy QR còn trưng ở COD hoặc sau khi báo; đã ẩn panel không eligible và
ẩn QR/hướng dẫn sau report. Browser case mới kiểm COD và reload sau báo, giữ17ca.
Local lint/typecheck/178unit Passed cho bản rà; build/tài liệu Passed. Bản rà và sửa fixture sẽ được kiểm CI source mới. Phần xác nhận nhận tiền thật còn chờ chủ website
chỉ định email phụ trách tài chính và hợp đồng nguồn/domain tiền thật; không tự
cấp quyền cho Admin hoặc tái dùng COD. Không coi toàn bộ Prompt6 đã hoàn tất.

---

# Prompt6 — QR MoMo và thông báo chờ kiểm tra — 2026-12-23

Đã xác định ảnh gốc D:\web\anh1.jpg, kiểm SHA256 và chép nguyên byte vào source.
Đã thêm QR/mã đơn/server amount/memo copy, cảnh báo đơn thử nghiệm và thông báo
một lần/đơn với audit. Current own/staff scope, origin, strict input, replay/rollback
được giữ; không đổi paid/Completed/ledger và không thêm collection/migration.
[Contract DEC-163](docs/09-development/MOMO_TRANSFER_GUIDE.md) ghi rõ phần xác nhận
nhận tiền thật **chưa triển khai**: thiếu hợp đồng nguồn nhận tiền thật, quyền tài
chính MoMo và ledger tách mô phỏng. Không coi phần thông báo là hoàn tất toàn bộ
Prompt6. Không tự mở Prompt7, mở bán hoặc dùng Atlas làm test database.

Local178unit/lint/typecheck/production build Passed; tài liệu Passed452MD/339IDs/18025links;
5 integration+3 browser mới chờ CI có Docker. Gate mới17payment browser, tổng dự
kiến186browser/290integration. CI, Render và online phải kiểm đúng SHA sau push.
Giữ9 QA Blocked; receipts lịch sử không đổi. Đây là snapshot trước công bố.

---

# Prompt5 — chờ đúng nội dung khi kiểm responsive — 2026-12-23

fde9191 đã Live: kiểm online đủ7 bài public, điều kiện đổi size30ngày/phí/tồn/
gọi trước, contact/giờ, payment/privacy và TOC Enter390px; CTA mua về login
giữ next=/san-pham. CI51345865633 của mốc này còn đang chạy, chưa gọi Passed.
Quan sát Next streaming cho thấy main h1 có thể còn là heading loading khi
bài đang tải. Hai test thông tin mới nay chờ .information-heading h1 để kiểm
và chụp đúng bài thật; không sửa runtime, giảm assertion hoặc tăng timeout.
Kiểm local/tài liệu và CI của source sửa kiểm thử được theo dõi riêng.

---

# Prompt5 — Thông tin & chính sách — 2026-12-23

Snapshot trước công bố: đã thêm7 bài public và index/mục lục/điều hướng/liên
hệ; chính sách đổi size30 ngày đúng điều kiện/phí/gọi trước đã duyệt. Hướng
dẫn mua/tiền/privacy chỉ mô tả chức năng có thật; không bổ sung SLA giao/hoàn,
miễn phí, payment thật hoặc full exchange. Giữ publication hiện hành, chỉ dùng
bản được duyệt khi xác nhận chưa có publication; lỗi DB không dùng default.
Không write/seed/reset Atlas, không đổi model/API/grant hoặc ảnh/nhận diện.
[Contract](docs/09-development/STOREFRONT_INFORMATION_GUIDE.md),
[nguồn](docs/09-development/STOREFRONT_INFORMATION_SOURCES.md), DEC-162.

Local lint/typecheck/178unit/production build Passed; accounts discovery34
(thêm2ca thông tin), tổng browser dự kiến183. Foundation outage mở rộng để
kiểm không dùng điều kiện30 ngày khi DB không đọc được. Docker local vẫn
chưa có daemon; suite Mongo/DB browser/Docker smoke chờ CI source mới, không
dùng Atlas thay test DB. 4screenshot responsive mới được đăng ký freshness;
review giữ QA catalogue/body hash và receipts cũ. Kiểm tài liệu Passed450MD/
337IDs/18016links. UI local production với Mongo URI localhost59999 không kết
nối đã kiểm privacy4width/index7cards/4unavailable và không fallback30ngày;
đã xem screenshot390/1440, không phải test policy DB active. Chờ công bố đúng
source và kiểm CI/Render riêng; chưa mở prompt tiếp theo.

## Đóng mốc Prompt4 theo kiểm chứng sau công bố

f26bd61f4168ccd64ce984d8cfcdad6d5ad1224e đã đạt
[CI51340566717](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51340566717):
170unit/285integration/181browser, QA141Passed/9Blocked,6nhóm smoke HTTPS và
kiểm tài liệu. Render dep-dclsgvijnfac73eqlarg đã Live đúng source; online đã
kiểm4featured/4Nam/4Nữ/4onesies, desktop/mobile/keyboard và category gate.
Đây là bằng chứng Prompt4; không gán cho Prompt5. Các đoạn pending bên dưới
là snapshot trước công bố, không phải yêu cầu chạy lại mốc đã đóng.

---

# Prompt 4 — trang chủ và lời văn khách hàng — 2026-12-23

Snapshot trước công bố: featured và Nam/Nữ tối đa4 thẻ, link đầy đủ giữ nguyên;
featured4/2/1cột, logo/hai ảnh hero/màu gốc không đổi. Rà khung giới thiệu,
auth, tài khoản, mua sắm và payment bằng lời văn khách hàng; giữ contact/giờ,
ảnh AI, chưa mở bán/không thu tiền thật và unknown không thanh toán lại bằng lần mới.
Nguồn MongoDB/policy content/API/data model và lịch sử giữ nguyên; không seed
Atlas. [Contract](docs/09-development/STOREFRONT_PRESENTATION_GUIDE.md),
[review](docs/project-control/REVIEW_STOREFRONT_PRESENTATION.md), DEC-161.

Local lint/typecheck/170unit và production build Passed. Unit ban đầu phát
hiện4 QA body hash đổi; đọc lại QA063/090/092/110 rồi cập nhật đúng binding,
không đổi receipt lịch sử hoặc blocker. Browser discovery tăng showcase6→7,
thêm context anonymous kiểm4 thẻ thật và exact login next ở hai nút xem đủ.
Docker local chưa có daemon; không chạy integration/browser/Docker smoke local.
CI và Render của source Prompt4 còn phải xác nhận sau push, không dùng kết quả
Prompt3 làm bằng chứng cho Prompt4. Chưa mở prompt tiếp theo.

## Đóng mốc Prompt 3 theo kiểm chứng sau công bố

Source167d8b0859d07243dc68d39e09390938d1ed2d40 đã đạt
[CI51334709141](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51334709141):
170unit/285integration/180browser, QA141Passed/9Blocked và6nhóm smoke HTTPS.
Render dep-dcls2oqjnfac73eptm9g đã Live đúng source này; đây là kết quả Prompt3,
không phải nghiệm thu kinh doanh. Các đoạn “chờ CI” phía dưới là snapshot cũ.

---

# Prompt 3 — recovery giới hạn cho ERR_NETWORK_CHANGED — 2026-12-23

CI51329923648/source d258711 đã đạt runtime QA141Passed/9Blocked, nhưng
smoke trả mã xác định DEPLOY_HOME_NAVIGATION_ERR_NETWORK_CHANGED.
Chỉ bước đọc trang chủ của smoke được thử lại đúng một lần khi Chromium báo
mã này; lần lỗi thứ hai hoặc lỗi khác vẫn fail, giữ cause và mọi assertion.
Không retry POST/checkout/thanh toán, không thay TLS/auth/origin hoặc website.
Mỗi recovery được ghi trong log và navigationRetries của receipt deployment.
Có unit kiểm success không retry, recovery một lần, lỗi lặp dừng ở2calls và
certificate/connection error không retry. Local lint/typecheck/170unit Passed;
kiểm tài liệu Passed. Chờ CI source mới.

---

# Prompt 3 — bảo toàn cause trong chẩn đoán navigation — 2026-12-23

CI51329022136/source618250c dừng tại lint preserve-caught-error, chưa chạy
runtime/smoke. Đã giữ cause khi ném mã lỗi navigation; logger chỉ in enum và
vị trí đã lọc, không in cause/message gốc. Chạy đầy đủ lint/typecheck/unit local
trước công bố và kiểm CI source mới. Chưa nhận Prompt3/full release Passed.

---

# Prompt 3 — kiểm tra điều hướng trang chủ HTTPS — 2026-12-23

ff428c8 đã Live, CI51269694823 vẫn Failed tại deploy/smoke.mjs:36:93,
chính là page.goto(origin), trước restart. Runtime165unit/285integration/
180browser và QA141Passed/9Blocked vẫn Passed. Phép thử streaming redirect
local là finding riêng, chưa chứng minh nguyên nhân failure trang chủ HTTPS.

Smoke nay chờ DOMContentLoaded rồi assert URL trang chủ và đúng hero heading,
font/ảnh/footer/reflow vẫn kiểm đầy đủ. Nếu goto thất bại, xuất mã net::ERR_*
hoặc enum INTERRUPTED/TIMEOUT/UNKNOWN, không in message tùy ý/URL/secret.
Không retry hoặc bỏ qua lỗi; không nới TLS/auth/origin. Chờ CI đúng source mới
để xác định hoặc xác nhận hết lỗi. Chỉ Prompt3; giữ Atlas và dữ liệu lịch sử.

---

# Prompt 3 — đã tái hiện nguyên nhân smoke redirect — 2026-12-23

Local production build, origin HTTPS chuẩn và anonymous GET/gio-hang trả200,
không có Location, nhưng có meta __next-page-redirect tới login next=/gio-hang
reason=required; không có nội dung giỏ. Không cần DB cho phép thử anonymous,
URI local và DB probe riêng; không dùng Atlas. Hướng dẫn redirect của Next.js
đang cài xác nhận redirect trong streaming context được gửi bằng meta tag.

Smoke cũ dùng APIRequestContext và đòi response.url=/dang-nhap; HTTP client
không thực thi meta redirect. Đã đổi riêng assertion trang sau restart sang
trình duyệt thật: chờ login, đúng origin/path/next/reason, heading login hiện
và heading nội dung giỏ không hiện. Giữ readiness Mongo và mọi nhóm smoke khác.
Không sửa guard/runtime để phục vụ kiểm thử. Diagnostic allowlist vẫn giữ.
Chờ CI đúng source sửa; runtime9c701f9 trước đó165unit/285integration/180browser
Passed không tự xác nhận deployment gate của bản mới.

---

# Prompt 3 — còn smoke Docker HTTPS — 2026-12-23

Source9c701f9 đã Live đúng SHA (Render dep-dclm9tbl550s73cm46e0).
CI51262509647:165unit/285integration/180browser Passed; QA150ca có
141Passed/9Blocked/0Failed/0NotRun, hardGate Passed trong phạm vi mô phỏng.
Build ảnh Docker cũng Passed, nhưng smoke HTTPS cuối Failed; toàn bộ release
chưa Passed. Không dùng QA runtime Passed thay kết quả deployment gate.

Runner cũ chỉ in lỗi tổng quát và artifact chưa lấy được do kết nối tải file
bị chặn/treo. Đã thêm diagnostic chỉ gồm mã lỗi, vị trí file/dòng và giá trị
assertion dạng số/boolean hoặc chuỗi allowlist; không in message/body/cookie/
header/secret/stack nguyên bản. Giữ nguyên fail gate và mọi assertion smoke.
Chờ CI source diagnostic để xác định lỗi cụ thể, không đoán nguyên nhân hoặc
nới kiểm tra. Không đổi website, dữ liệu Atlas hoặc mở prompt tiếp theo.

---

# Prompt 3 — hoàn tất phân biệt Customer và Guest trong hồi quy — 2026-12-23

e18c3be đã Live đúng SHA; online guard giỏ và readiness ready đã kiểm lại.
CI51260386291 đạt165unit/285integration và toàn bộ foundation/accounts/stock/
inventory/cart17/checkout15/payments14/orders12/fulfillment8/delivery8.
Disputes7Passed/1Failed: request tạo đơn nay là Customer nên ops trả403,
không còn là Guest401. Runtime giữ đúng phân quyền; assertion cũ sai actor.

Đã rà các suite còn lại, sửa cùng mẫu trong disputes/COD/completion: giữ
Customer403, thêm context mới xác minh cookies rỗng và Guest401, dispose sau
kiểm. Giữ mọi kiểm origin/version/evidence/input/role cũ; không nới guard.
Chỉ cập nhật binding QA hiện hành nếu test đã có binding, không tạo test case
hoặc pass mới từ prose. Chờ local checks và CI source mới; các suite sau
disputes ở run trên chưa chạy. Không sửa runtime/Atlas hoặc mở prompt khác.

---

# Prompt 3 — sửa binding kiểm thử expiry giỏ tài khoản — 2026-12-23

Bản b8a58fa đã Live trên Render dep-dclls28u01pc73e4n45g; đã kiểm online
login về giỏ, giỏ vẫn trống, thông báo giỏ/đơn theo tài khoản và logout.
CI51257887866 attempt1 dừng lúc khởi tạo recovery container, trước runtime;
attempt2 đạt165unit/285integration/foundation4/accounts32/stock8/inventory8.
Cart16Passed/1Failed: TC-QA-053 còn query sourceRef Guest create-context,
trong khi operation của Customer dùng SIM-P09-06:operation và account scope.
Đây là lỗi setup assertion; chưa tới bước expiry, không phải guard đã fail.

Đã sửa query theo cartId + exact intentKey + kind + account scope + source
thật; assert operation tồn tại/action=create và GET200 trước expiry. Sau đó
expire sessions trong owned generated DB và giữ đủ cart/replay/lookup401.
Đã review lại body binding TC-QA-053; giữ lịch sử Phase11/12/13 receipts.
Chỉ đổi test/binding/tài liệu; chờ kiểm local và CI mới đúng source sửa.
Không nhận các suite sau cart Passed; Atlas không được dùng cho test expiry.

---

# Prompt 3 — chốt nội dung mua sắm và kiểm online — 2026-12-23

Bản sửa fixture đã công bố tại `17ae492`, Render `dep-dcllnioae00c73aa190g`
Live đúng SHA; CI application51256390277 được mở lại. Local lint/typecheck,
165unit, discovery4foundation và tài liệu445Markdown/334IDs/17984links Passed.
Docker local chưa sẵn; không nhận DB/browser local Passed.

Đã kiểm online bằng một Customer có nhãn thử nghiệm: shopping redirect,
đăng ký giữ target, login về đúng query sort/q, lựa chọn M/CRM/qty3 và reload,
logout/login giữ lựa chọn, giỏ vẫn trống, chính sách vẫn public. Width390
không tràn ngang. Không tạo giỏ/đơn/thanh toán, không seed/restore/reset Atlas;
chỉ đăng ký một account mô phỏng và audit/session qua luồng website bình thường.
Expiry DB/cross-account drafts chờ hồi quy CI, không can thiệp Atlas để thử.

Sau smoke, sửa riêng các thông báo giỏ/đơn còn hướng dẫn mua bằng Guest cho
khớp website bắt buộc đăng nhập. Không đổi quyền/luồng dữ liệu lịch sử.
Local lint/typecheck/165unit đã kiểm lại; CI/Render cần xác minh đúng commit
chốt có nội dung này. Không dùng kết quả source17ae492 thay cho bản mới.

Kết quả CI51256390277:165unit/285integration, foundation4Passed;
accounts31Passed/1Failed tại login sau detour register. Các ca Guest guard,
navigation390/1440, expirySKU/qty và expirycart Passed. Suite sau chưa chạy.
Helper mới chờ URL/heading login trước điền (hai form cùng label), kiểm
login response200 và giữ nguyên assertions query/fragment/invalid target.
Chạy lại CI cho bản chốt; không nhận release Passed từ phần suite đã qua.

---

# Prompt 3 — tiếp tục kiểm chứng CI — 2026-12-23

Source `9cc3461` đã push và Render `dep-dclj76jncjis73b2711g` Live đúng SHA.
CI docs `51229640223` Passed; application `51229640389` Failed tại foundation
browser: 165 unit/285 integration Passed, browser 1 Passed/3 Failed; các suite
sau chưa chạy. Không nhận full release Passed hoặc dùng kết quả Prompt 2 thay thế.

Đã sửa fixture foundation dùng namespace localhost generated, receipt sở hữu,
session secret riêng và origin3100; teardown chỉ xóa đúng namespace sở hữu.
Ca trạng thái kiểm redirect rồi đăng nhập thật trước kiểm API/reload; ca Guest
và outage vẫn kiểm guard. Tắt auth traces, không bỏ assertion hay nới guard.
Đang kiểm bản sửa trước commit mới; CI/Render và online phải xác minh lại.

---

# Prompt 3 - đăng nhập trước mua sắm - 2026-12-23

Đã thêm guard33 trang, HTTP giỏ/checkout chỉ account, next nội bộ qua hai form,
khôi phục SKU/qty và cart draft khi hết phiên. Giữ preview homepage/policy public,
phân quyền/origin/session/throttle và dữ liệu Atlas; không merge Guest/account.
[Guide](docs/09-development/GATED_SHOPPING_GUIDE.md), [review](docs/project-control/REVIEW_GATED_SHOPPING.md), DEC-160.

Snapshot trước công bố: lint/typecheck,165unit và build đã Passed ở các lần
kiểm trong quá trình sửa; discovery32 accounts khớp gate32/auth20. Đã kiểm
anonymous browser local: URL có query→login, qua register giữ next, giỏ đúng
target, external next bị loại. Mongo/Docker local chưa sẵn; DB/browser đầy đủ
chỉ nhận sau CI đúng commit. Gom một commit mới, kiểm Actions/Render/online
riêng. Không dùng dữ liệu Atlas làm test phá hủy hoặc mở prompt khác.

Đóng Prompt 2 tại83ecd4731a4ea51d5e227d37a77640ba10c5f05c: CI51222808957
và docs51222808978 success;140unit/285integration/175browser/6Docker checks,
Render dep-dclijg5bedkc73a59vqg Live đúng SHA. Đã kiểm online auth/duplicate/
reload/logout/390–1440. Các Pending/Failed phía dưới là lịch sử trước bản cuối.

---

# Prompt 2 — email và mật khẩu — 2026-12-23

Người dùng đã cho phép thay riêng commit đầu `fa7e109` để Prompt 2 vẫn chỉ
có một commit công bố. Bản đầu Render `dep-dcliep7f3r2c73c5mk5g` Live đúng
SHA; kiểm online đăng ký, email trùng, login sai/đúng với email uppercase,
reload/logout và chặn trang riêng sau logout đạt. Không dùng kết quả bản đầu
để nhận CI/Render của bản thay thế. Đã sửa focus form trống về Họ và tên theo
thứ tự hiển thị; kiểm local UI390/1440, unit và build lại Passed. CI bản đầu
51221204988 đạt140 unit/285 integration/26 trong27 accounts browser; một bài
dừng đúng ở focus Họ tên, 3 bài chính sách mới còn lại Passed. Release gate
Failed và không có receipt Passed giả. CI/Render và online phải kiểm lại đúng
SHA thay thế cuối; không coi các bài chưa chạy sau lỗi là Passed.
Giữ parent57cf9e7, nhánh archive local fa7e109 và lịch sử trước đó.

Đã triển khai chính sách đăng ký mới, confirmation client/server, duplicate409
và lỗi trường tiếng Việt; login giữ credential legacy, không normalize password.
Không đổi Atlas, schema/index/quyền/origin/session/throttle. [Guide](docs/09-development/AUTH_CREDENTIAL_POLICY.md),
[review](docs/project-control/REVIEW_AUTH_CREDENTIAL_POLICY.md), DEC-159.

Snapshot trước công bố: local lint/typecheck/140 unit Passed; discovery27 bài
accounts (15 auth +8 catalogue +4 report) khớp release gate. Production build,
foundation OpenAPI và kiểm tài liệu/README song ngữ Passed. DB/browser local chưa chạy
do Mongo replica set/Docker daemon không sẵn; không dùng Atlas thay thế.
Gom mã/test/docs trong một commit mới; CI và Render phải kiểm đúng SHA sau
công bố, báo riêng kết quả. Không lấy CI/receipt lịch sử làm pass cho mã mới.
Prompt tiếp theo, portfolio/CV/phỏng vấn vẫn tạm hoãn.

Đóng mốc Prompt 1: source `57cf9e7b36ee04b42a83a614ac972583172ad6aa`, CI
`51215033513` và docs `51215033834` success; Render `dep-dclht7ou01pc73dviv50`
Live đúng SHA. Có94 unit/285 integration/171 browser/6 nhóm HTTPS Docker checks.
Các đoạn Pending/Failed bên dưới là lịch sử trước bản thay thế đã đạt, không
phải yêu cầu sửa lại origin hoặc chạy lại dữ liệu.

---

# Prompt 1 — đăng nhập online và thống kê tài khoản — 2026-12-23

Người dùng đã cho phép **thay commit vừa tạo** để giữ một commit mới trên
main, gồm quy tắc chung và toàn bộ Prompt 1. Chỉ thay source `512ab24` bằng
bản đã sửa bộ đếm CI; kiểm expected SHA trước khi thay, giữ parent `b574f17`
và bản lưu local của commit cũ. Không thay lịch sử trước đợt cải tiến.
Syntax Node, diff/text/link checks và Playwright discovery 23 accounts cases
đạt cho bản sửa gate. CI/Render của commit thay thế phải kiểm lại riêng.

CI `51211113743` attempt 2 của source `512ab24` đã đạt 94 unit / 285
integration / 171 browser, gồm bài thống kê tài khoản mới. Release gate vẫn
Failed do bộ đếm accounts cố định 22 thay vì 23. Đã chuẩn bị sửa expected
count và metadata subset; chờ công bố/CI mới, chưa nhận full release Passed.
Render source `512ab24` đã tự deploy Live với trigger new_commit; kiểm lại
online mật khẩu sai, hai hồ sơ khách, reload/logout, Customer bị chặn thống
kê Admin và reflow 390/1440 đạt. Bản local quy tắc cũ giữ tại nhánh archive.

Theo yêu cầu mới, tiếp tục Prompt 1 và bổ sung số liệu quản trị tài khoản.
[Hướng dẫn/giới hạn](docs/09-development/CUSTOMER_AUTH_GUIDE.md),
[tự review](docs/project-control/REVIEW_CUSTOMER_AUTH.md), DEC-158.

Đã tái hiện lỗi origin bằng trình duyệt thật. Đã merge riêng APP_ORIGIN đúng
https://modeva-demo.onrender.com trên Render, redeploy cấu hình
`dep-dclhf0c0916s7395oh2g` Live trên source b574f17. Đã tạo một tài khoản
kiểm thử mới bằng UI online, đăng nhập, reload giữ phiên, logout và kiểm
trang riêng sau logout chuyển về đăng nhập. Không seed/restore/reset Atlas.
Source cấu hình chưa có bản sửa mã mới tại mốc kiểm trên; không gọi đây là
bằng chứng deployment của commit sắp push.

Mã mới: Blueprint lưu origin chuẩn; parser dùng chung chặn .invalid và origin
khác service Render; giữ guard/cookie/phiên. Có trang SSR quản trị thống kê
users và auth success 24 giờ, technical capability riêng, không lộ mật khẩu.
Tài khoản tập trung ở Atlas, mật khẩu argon2, không gửi mật khẩu rõ cho owner.

Local lint/typecheck/94 unit/build Passed; integration không chạy do MongoDB
127.0.0.1:27018 ECONNREFUSED, 17 ca chưa chạy. CI và deployment bản mã mới
chờ xuất bản/kiểm chứng đúng SHA, không dùng receipt lịch sử thay thế.
HTTPS rate limit vẫn có bucket chung (30 login/15m, 10 register/h): chưa
kiểm tải nhiều người hoặc xác minh adapter ingress riêng từng IP.
Chưa triển khai Prompt 2 hoặc các phần trang chủ/chính sách/QR/phase khác.

---

# Quy tắc chung cải tiến website — 2026-12-23

Đã đọc hướng dẫn, tiến độ và hợp đồng triển khai/review; working tree sạch trên
`main`, HEAD ban đầu `b574f175340108aeacf971f2bf1d8cb32aacfc07`.
Đã ghi tám quy tắc chung vào [AGENTS.md](AGENTS.md): bảo toàn nhận diện và dữ
liệu Atlas, giữ bảo mật và bằng chứng, kiểm thử đúng phạm vi, gom commit theo
prompt, xác minh riêng local/CI/Render và ưu tiên trải nghiệm khách hàng.

Phạm vi đợt này chỉ là quy tắc làm việc và cập nhật điểm tiếp tục; chưa sửa
ứng dụng, cấu hình Render hoặc dữ liệu. Prompt 1 trước đó đã được người dùng
dừng, chưa sửa origin/đăng nhập; chỉ tiếp tục khi được giao lại. Portfolio
tuyển dụng, CV và phỏng vấn tạm hoãn; không tự mở phase khác.

Local: `scripts/check_documents.py` Passed — 439 Markdown, 331 Document IDs,
17.950 local links/anchors; `git diff --check` Passed. Đây là kiểm tra tài liệu,
không phải kiểm thử ứng dụng. Không chạy build hoặc test cần database cho
thay đổi chỉ gồm quy tắc và tiến độ.

Kết nối Git tới GitHub thất bại tại cổng 443 khi kiểm remote; chưa xác minh
được remote main, CI mới hoặc phiên bản Render. Kết quả commit/push sẽ báo
theo thực tế khi bàn giao; các kết quả lịch sử bên dưới không chứng minh
trạng thái phiên bản mới.

---

CI Phase14 documentation f5cb9e3: SUCCESS — https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51086388236 . Full application CI riêng, không nhận kết quả doc checks thành product gate. Bản chốt thêm logo hash:8visuals, local439Markdown/331IDs/17948links Passed.

# Phase14 — GitHub Portfolio

Đã viết lại README Anh/Việt theo26nhóm nội dung của prompt, logo/live demo,12shortcut BA +website, diagram/editable sources, actual website/report previews và claims/limits rõ. Có docs/14-github-portfolio: index277/map278/case279/evidence280/manifest, root ASSET_CREDITS, checker và workflow tài liệu riêng. [Index](docs/14-github-portfolio/README.md), [review064](docs/project-control/REVIEW_PHASE14.md). Giữ paths/remote/DB/code/UI/source receipts, không bulk move hoặc tạo repo mới. Bản README trước còn trong Git e8ce730.

Local portfolio checker và link/ID checker Passed; ảnh đã xem thực và so SHA256 đúng receipts. CI actual theo commit GitHub, không product regression mới từ doc checks. CI auto-deploy e8ce730 trước đó full Failed tại HTTPS container smoke dù applicationQA141Passed/9Blocked; last full green có receipt30e225d. Không che failure hoặc claim current-sourcegreen. Website online đã có; liveauth origin issue và provider auto-deploy confirmation còn mở.

Theo yêu cầu mới chỉ hoànPhase14 rồi dừng. Chưa triển khai cải tiến4gợi ý/auth/policies/QR MoMo, chưaPhase15WordExcelPDF/Phase16CVinterview/Phase17audit. Đổi size30ngày/conditions userđãduyệt, MoMoQRcánhân chờảnh và manualconfirm; không paymentAPI thật. Next DOC281/DEC158/CTRL065.

---

# Cập nhật online và tự triển khai — 2026-12-22

Người dùng đã triển khai [MODEVA](https://modeva-demo.onrender.com) trên Render Docker Free + Atlas; ảnh Dashboard xác nhận commit `3ac01a0` Deploy succeeded / Live lúc21:16 GMT+7. Guarded restore vào DB mới đã Passed:24collections/18141documents,160products/638SKU/300orders, fingerprint khớp archive. Đây là bằng chứng owner cung cấp và receipt restore riêng, chưa là full live role/browser acceptance.

Theo yêu cầu mới, `render.yaml` đổi `autoDeployTrigger: off` thành `commit`: push/merge nhánh `main` tự build/deploy, không chờ CI. Blueprint cần đồng bộ cấu hình để áp dụng; kiểm Dashboard Auto-Deploy=On Commit. Không seed/restore trong startup. [Cách vận hành và kiểm chứng](docs/13-deployment-handover/AUTODEPLOY.md). Các kết quả CI/bằng chứng Blocked bên dưới là lịch sử đúng thời điểm đóng Phase13, không mô tả trạng thái online hiện nay.

# Phase13 — đóng gói và bàn giao đã kiểm chứng; online còn Blocked

Đã có đủ **[20đầu ra bàn giao](docs/13-deployment-handover/README.md)**, Docker pinned Node/glibc standalone/non-root/read-only, runtime-only secrets/startup guards, Compose HTTPS edge và Render Blueprint. **Chưa deploy public**: người dùng xác nhận chưa có online hosting/Atlas account/config; Sites hiện kết nối chỉ HTTP Worker/no raw TCP cho backend Mongo/Node. Online URL=null, không dựng trang static thay backend hoặc tự đăng ký dịch vụ phí. [Các bước/tài khoản cần cung cấp](docs/13-deployment-handover/DEPLOYMENT_GUIDE.md).

**CI source `30e225d` Passed: 92 unit / 284 integration / 170 Playwright**, lint/typecheck/build/peers/audit; thêm **6nhóm HTTPS Docker smoke Passed**. [Run](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331) · [runtime](docs/09-development/evidence/phase13/validation.json) · [deployment](docs/09-development/evidence/phase13/deployment.json) · [recovery](docs/09-development/evidence/phase13/recovery-drill.json) · [CI receipt](docs/09-development/evidence/phase13/ci.json). **402 source hashes, 105 ảnh QA + 2 ảnh Docker**; archive digest đã đối chiếu GitHub và `pnpm verify:release-evidence` Passed sau import. Docker image revision bằng exact source SHA; commit closure chỉ docs/evidence, không đổi nguồn đã kiểm.

Restore thật bằng quiesced mongodump/mongorestore sang **replica set riêng rs_recovery**:24collections/300orders/638balances/12refunds, toàn bộ typed BSON/validators/indexes fingerprint khớp và source không đổi; live restored RPT01/02/03 đúng. CI exercise **5810ms**, tuổi backup khi verify **3354ms**; target mô phỏng24h/60phút chỉ được đối chiếu trong drill, không production RPO/RTO SLA/offsite/PITR/full infrastructureDR. [Guide251](docs/13-deployment-handover/BACKUP_RECOVERY_GUIDE.md).

Docker HTTPS kiểm native argon2 login năm account roles và Guest, Secure/HttpOnly/__Host cookie, Manager report300/Admin+Customer403, actual logo/hero/product/footer và390/1440 reflow, same-image restart, DB outage live200/ready503 và recovery. Private env/credential/backup inputs không có trong image; local internal CA không là public certificate hoặc online deployment.

**150TC:141Passed/9Blocked/0Failed/0NotRun;15SimulatedUAT:14Passed/1Blocked**. [Summary](docs/13-deployment-handover/TEST_SUMMARY_REPORT.md) · [Coverage](docs/13-deployment-handover/TEST_COVERAGE_MATRIX.md). TC134 mở từ Blocked thành supporting measured DB recovery drill; full NFR-011/productionDR vẫn partial. Đã sửa TC143 đọc orders.revisions thật có1revision thay vì collection query rỗng; logic snapshot ứng dụng giữ nguyên. UAT template chưa ký/training chưa lớp thật, không full120AC/112API/business acceptance.

Local92unit/lint/typecheck/build,3backup integration, focused snapshot browser, full300restore21619ms và6Docker groups Passed; full regression lấy từ CI, không claim full local batch. User demo/credentials/private archives, business fingerprint `209e2788d784c6470f3ded2856590f665175a10c8a12c28171ece4534c90f9a6`, public brand/images/schema/OpenAPI/original prompt và Phase10/11/12 receipts giữ nguyên. Hai local web4700/4800 đã mở lại; cleanup chỉ exact owned Docker fixtures, không source Mongo.

Phần còn lại: online accounts/network/secrets/real URL; offsite scheduler/retention/full DR, load/trusted ingress,9native scope blockers và business UAT. [Known Issues](docs/13-deployment-handover/KNOWN_ISSUES.md), [review063](docs/project-control/REVIEW_PHASE13.md). Prompt tiếp theo **Phase14 — GitHub Portfolio**; online blocker tiếp tục theo dõi, không biến mất khi chuyển phase. Next DOC276/DEC157/CTRL064.

---

# Phase12 — Change Management đã chốt trong phạm vi mô phỏng

Đã lập **3 CR đủ16trường phân tích và quyết định mô phỏng**, triển khai **CR-001: chọn địa chỉ own đã lưu khi giao hàng**. [Register](docs/12-change-management/CHANGE_REQUESTS.md) · [spec](docs/12-change-management/CR-001.md) · [impact/RTM](docs/12-change-management/IMPACT_AND_TRACE.md) · [trước/sau](docs/12-change-management/BEFORE_AFTER.md) · [self-review062](docs/project-control/REVIEW_PHASE12.md). CR-002 loyalty và CR-003 freeship Deferred vì cần policy/ledger/activation; không UI/giá/điểm giả.

Customer tự tải/chọn địa chỉ, sửa bản sao cho lần mua; không auto-default, email=null, không ghi sổ từ giỏ. Thay input/mode bỏ quote/consent, thiếu phone cần bổ sung, lỗi/rỗng vẫn nhập tay. Current session API vẫn chặn sau logout. Profile B/C đổi trước/sau checkout không hồi tính địa chỉ A của quote/đơn. Model24collections/368fields, OpenAPI, role matrix, SIM-COM-1 và dữ liệu/ảnh MODEVA giữ nguyên.

**CI source `b6f4732` Passed: 88 unit / 280 integration / 170 Playwright**, lint/typecheck/build/peers/audit. [Run](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637) · [runtime](docs/09-development/evidence/phase12/validation.json) · [CI receipt](docs/09-development/evidence/phase12/ci.json). **383 source hashes / 105 ảnh**, archiveSHA256 đã đối chiếu GitHub; `pnpm verify:qa-evidence` Passed sau import artifact trên Windows. Commit closure chỉ docs/evidence, không đổi các nguồn đã kiểm.

**143TC:133Passed/10Blocked/0Failed/0NotRun;14SimulatedUAT:13Passed/1Blocked**. [Summary](docs/12-change-management/TEST_SUMMARY_REPORT.md) · [execution](docs/12-change-management/TEST_EXECUTION_REPORT.md) · [coverage](docs/12-change-management/TEST_COVERAGE_MATRIX.md). Supporting examples không full120AC/112API hoặc business/production sign-off.10scope blockers trước vẫn công khai; archival UX preview check thiếu ảnh lịch sử không được nhận Passed hoặc dùng thay runtime UI.

Local88unit/lint/typecheck/build và17cart+15checkout browser Passed,7source/view checks/3CR16fields/BPMNstructure/links Passed là document checks riêng. Full regression lấy từ CI, không claim full local batch. Đã verify demo300đơn, fingerprint `209e2788d784c6470f3ded2856590f665175a10c8a12c28171ece4534c90f9a6` nguyên; web4700/4800 mở lại bằng mã mới, HTTP/cart200. Phase11 cases/receipts/ảnh, canonical schema/API và prompt gốc nguyên byte/LF-equivalent.

Bước tiếp theo prompt: **Phase13 — Deployment & Handover** với20đầu ra, cấu hình triển khai/backup/restore/rollback và demo online khi đủ quyền/cấu hình. Không phải production đã deploy. Next DOC242/DEC156/CTRL063.

---

# Phase11 — QA trong phạm vi web đã triển khai

Đã chốt **13 đầu ra QA, 137 TC: 127 Passed / 10 Blocked / 0 Failed / 0 Not Run**. [Test cases và CSV](docs/11-testing/TEST_CASES.md) · [Execution](docs/11-testing/TEST_EXECUTION_REPORT.md) · [Summary](docs/11-testing/TEST_SUMMARY_REPORT.md) · [Coverage80 requirement/120AC](docs/11-testing/TEST_COVERAGE_MATRIX.md). Mỗi ca có steps/data/expected/actual/status/priority/severity/evidence và một binding được review; không nhân count theo role/viewport/300order hoặc blanket full-AC acceptance.

**CI đúng source `db40b70` Passed: 88 unit / 280 integration / 164 Playwright**, lint/typecheck/build/peers/audit. [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51047314349) · [Runtime](docs/09-development/evidence/phase11/validation.json) · [CI receipt](docs/09-development/evidence/phase11/ci.json) · [QA normalized evidence](docs/11-testing/evidence/execution.json). **367 source hashes / 103 ảnh**; archive SHA256 và `pnpm verify:qa-evidence` Passed sau import artifact CI. Commit chốt sau chỉ docs/evidence, không đổi nguồn đã kiểm.

**Simulated UAT:12 Passed /1 Blocked**, tổng hợp từ testcase thật cùng batch, không independent business UAT/sign-off.10blocker: native exchange/hết size, POS-vs-web, amendments nhiều revision, review API, purchase/incoming, load, backup/restore, wishlist, promotion management đầy đủ, report history coverage. Web mô phỏng có conditional QA gate Passed; full scope/production vẫn No-Go.99business+2health/112API120AC còn partial.

Đã sửa lỗi generator RTM lệch nhãn hiển thị khiến --check fail; giữ41FR/103designpaths/39other/40US/120AC và thêm runtime overlay. Hai integration case mới đạt: coupon hết hạn sau preview dù quote còn hạn; tăng catalogue price sau checkout không đổi snapshot/tổng đơn cũ.10 QA adapter unit chặn report cũ/tương lai, file/title/report mơ hồ, skipped/todo, failed hook, retry/expected-failure bị coi Passed. [Self-review061](docs/project-control/REVIEW_PHASE11.md); không gọi kiểm tài liệu là product tests.

Local:88unit/lint/typecheck,23checkoutfocused và format adapters Passed. Lượt full local dừng sau khi CI đã đạt toàn bộ để tránh chờ chạy trùng; không nhận local full Passed. Đã lấy artifact đúng SHA, kiểm source/screenshot và generated documents trên Windows. DB/credentials demo, ảnh/hero/nổi bật/NamNữ/footer giữ nguyên. Lệnh hiện hành `verify:qa`/`verify:qa-evidence`; alias `verify:aftersales` đi tới active QA release, không ghi đè evidence Phase10.

Bước prompt tiếp theo: **Phase12 — Change Management**, tối thiểu3 CR mô phỏng, phân tích tác động đầy đủ, chọn ít nhất1 CR triển khai/kiểm thử và lưu trước/sau. Deployment ở Phase13 sau đó theo gate và cấu hình thực tế. [NEXT_STEPS](NEXT_STEPS.md).

---

# Phase10 — bộ dữ liệu giao dịch sáu tháng

Đã dựng thực tế trong DB local sở hữu riêng: **160 sản phẩm /11 danh mục /638SKU /50 khách /5staff /300đơn /10khuyếnmãi**. Sáu tháng UTC đã đóng2026-06→2026-11,50đơn/tháng. Có638balance/1807movement,288payment,12refundposted,192recognition;56reviewfixture và6 mapping trả/hoàn→mua thay thế. [Manifest mô phỏng](docs/10-demo-data/evidence/manifest.json) · [đặc tả208](docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · [self-review060](docs/project-control/REVIEW_PHASE10.md).

Dữ liệu qua producer cart/quote/checkout và từng nguồn kho/giao/COD/hủy/trả/refund, không cấy trạng thái kinh tế. Checkpoint trước effect, lease/CAS, replay đúng intent; seed complete chỉ đọc và báo drift/no-overwrite. Giờ giả lập chỉ child CLI; nền mới tại start−1day. DB/showcase cũ, `.env.local`, ảnh/hero/footer/NamNữ được giữ. Demo đầy đủ port4800, credential private `.credentials/phase10.json`, exports private `.demo-data/<database>/`.

**Chốt Phase10: CI đúng source `c7b85e5` Passed — 78 unit / 278 integration / 164 Playwright**, lint/typecheck/build/peers/audit. [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51038209225) · [runtime receipt](docs/09-development/evidence/phase10/validation.json) · [CI receipt](docs/09-development/evidence/phase10/ci.json). **354 source hashes / 103 ảnh runtime**; `pnpm verify:aftersales-evidence` Passed sau lấy artifact Ubuntu/Chromium và kiểm SHA256 archive. Integration có test dataset/report UI390/1440; không cộng lại thành Playwright case thứ165. Commit chốt chỉ docs/evidence, không đổi nguồn đã kiểm.

Local:78 unit/lint/typecheck/build,4 Mongo dataset tests đầu (661s), full278 integration trước sửa đường dẫn ảnh và12 browser hậu mãi sau sửa (51.4s) Passed. Seed300/rerun/verify/export và UI thực tế390/1440/HTTP count300 Passed; [ảnh DB demo local](docs/10-demo-data/evidence/runtime/report-390.png). Showcase cũ verify vẫn160/11/638,0order/stock. Local full chain được dừng trước hậu mãi khi cần sửa path, không nhận local full/fresh receipt; CI ở trên là bằng chứng hồi quy đầy đủ.

CI đầu [de3f05d](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51034684998) chạy đạt các test nhưng job Failed ở gom ảnh vì consumer hậu mãi còn hard-code footer. Đã sửa runner truyền output path qua env, test local12case và CI full `c7b85e5` xanh; không sao chép ảnh cũ lấp chỗ trống hoặc gọi failed job là Passed.

RPT01 kỳ vọng135.914.000đ, RPT02=124.990.540đ, RPT03=300, RPT04=24/300; đây là số mô phỏng, không doanh thu thực.

Review chỉ fixture có purchase proof; native exchange/review API vẫn deferred. Exchange/history/incoming report coverage vẫn incomplete/null. Không claim full112API/120AC, independent UAT, production hoặc deploy. Bước tiếp sau chốt validation: Phase11 QA theo [NEXT_STEPS](NEXT_STEPS.md).

---

# Tiến độ MODEVA

## Footer liên hệ và giờ mở cửa — hiện hành

Đã thêm địa chỉ 33B Tân Trụ, phường Tân Sơn, Thành phố Hồ Chí Minh; điện thoại 0989413460; email anhhung202008@gmail.com. Icon ghim/điện thoại/phong bì/đồng hồ theo mẫu, giữ giao diện MODEVA trắng/xanh. Giờ: Thứ 2–Thứ 6 7:00–22:00; Thứ 7–CN 6:30–23:00. Footer dùng chung mọi trang, có tel/mailto và responsive; không đổi DB hoặc dữ liệu catalogue.

Kiểm UI trên 3 route ×5 chiều rộng Passed. Full **local** regression: 75 unit / 273 Mongo / 164 browser Passed, 342 source hashes/101 ảnh; [receipt](docs/09-development/evidence/footer/validation.json), [UI receipt](docs/09-development/evidence/footer/ui-check.json), [guide](docs/09-development/FOOTER_CONTACT_GUIDE.md). Receipt local chạy trước commit gom, baseCommit là nền 503ff3f, mã thực kiểm theo sourceSha256; không gọi đó là CI của commit nền. CI bản push được gắn với commit tại [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml). Không tạo commit vụn chỉ để lưu trạng thái CI.

Quy ước Git mới đã lưu trong AGENTS.md: gom theo tính năng/bản sửa/đầu ra quan trọng; push ngay mốc hoàn thành, không tự squash/reset/force-push lịch sử. Bước tiếp prompt chính vẫn là dữ liệu giao dịch demo trong NEXT_STEPS.

## Bộ sưu tập và phạm vi nghiệp vụ hiện có

**Đã thêm lựa chọn Nam/Nữ và 100 mẫu mới:** 45 mẫu nam, 45 mẫu nữ, 10 bộ unisex áo nối liền quần. Tổng catalogue demo hiện có **160 sản phẩm / 638 SKU / 11 danh mục**, vẫn 50 khách giả lập và 5 staff. Mục Gợi ý nổi bật và hai hình hero giữ nguyên; khu gợi ý mới cùng lối vào collection ở trang catalogue là phần bổ sung.

## Hành vi và nguồn

Nam/Nữ là lựa chọn bộ sưu tập, không là giới tính bắt buộc của hồ sơ. Các nhóm curated dùng categories/categoryIds có sẵn, public catalogue lọc categoryId và cursor hiện hành; không suy từ tên/màu, không thêm field/endpoint/quyền. Khu gợi ý hiển thị 8 mẫu riêng của từng nhóm; bộ unisex nằm ở khu độc lạ riêng và xuất hiện trong cả hai trang xem toàn bộ. Thiếu dữ liệu và lỗi tải có trạng thái riêng, không quay về danh sách tất cả khi chưa có category.

10 bộ liền thân: Siêu nhân Sao Băng, Khủng long Rừng Xanh, Gián Phi Hành, Phi hành gia Mặt Trăng, Rồng Lửa, Cá mập Đại Dương, Ong Mật, Gấu Trúc, Cánh Cụt và Robot Tương Lai. 12 atlas AI mới/100 ô sử dụng, prompt/hash/kích thước và review lưu rõ; 8 ô dự phòng không cộng thành sản phẩm. Màu ảnh có SKU tương ứng, màu thứ hai chưa có ảnh riêng được ghi rõ. Hai ảnh hero và atlas cũ giữ nguyên.

Seed thực đã thêm 503 document vào DB showcase đang dùng: 3 category +100 product +400 SKU. ID ổn định, ownership guard/preflight BSON giữ dữ liệu cũ; không reset users/password/lock/grants. 60 mẫu cũ không bị ép phân loại lại. Không sửa `.env.local`, không ghi stock/đơn/tiền/khuyến mãi. Availability thiếu nguồn vẫn unknown. Credential private/ignored, không lên GitHub. `pnpm showcase:dev` mở tại cổng 4700.

## Kiểm chứng bộ sưu tập trước thay đổi footer

Full `pnpm verify:aftersales` trên Ubuntu/Chromium: **75 unit / 273 Mongo / 164 browser Passed**, lint/typecheck/build/peers/audit; [CI đúng source `cbcd096`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), [runtime receipt](docs/09-development/evidence/collections/validation.json), [CI receipt](docs/09-development/evidence/collections/ci.json). 342 source hashes / 101 ảnh runtime. `pnpm verify:aftersales-evidence` kiểm freshness riêng; commit tài liệu/bằng chứng không đổi nguồn đã kiểm.

Local: check (75 unit), build, 5 Mongo showcase và 6 browser showcase Passed. Mongo quan sát nâng từ 60, giữ toàn bộ bản ghi cũ/accounts rồi thêm 503; lặp không sinh trùng, chỉnh catalogue báo no-overwrite. Browser đi 50+50+50+10, lọc đúng Nam/Nữ, giữ hrefs nổi bật và src hero, 10 bộ đủ 4 SKU, tương tác Space và reflow 320/390/768/1440. Link bỏ qua nội dung giữ Tab/Enter và chỉ hiện khi focus, tránh vẽ lạc trong capture dài. Kết quả local không cộng lặp vào CI. Seed thực và verify đạt 160/11/638/50/5. Kiểm link/tài liệu và hai contract generator tách khỏi runtime, không phải UAT.

Code/ảnh/seed/UI/tests đã push trong `cbcd096`; commit cuối chỉ docs/evidence xem Git log. Model vẫn 6 vai trò/24 collection/368 field, 99 business +2 health so với 112 API/120 AC còn partial. Đặc tả mở rộng mới không phải xác nhận đủ 120 AC cũ.

**Bước tiếp trong prompt chính vẫn là dữ liệu giao dịch:** 300 đơn/6 tháng, 10 khuyến mãi, kho–tiền–hủy–trả/reviews/hết-sắp-hết có nguồn và đối soát. Phần này chưa seed các luồng đó. Reporting 10 công thức đã có, thiếu exchange/history/incoming vẫn null/incomplete. Full exchange/amendments/POS/social/production adapters/UAT/load/restore/deploy còn backlog; dữ liệu và ảnh là mô phỏng, không KPI/ROI hoặc business sign-off.

[Hướng dẫn lựa chọn](docs/10-demo-data/COLLECTIONS_GUIDE.md) · [Nguồn ảnh và prompt](docs/10-demo-data/ASSET_CREDITS.md) · [Review](docs/project-control/REVIEW_COLLECTIONS.md) · [Bước tiếp](NEXT_STEPS.md).
