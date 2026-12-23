# DEC-162 — Bảy bài thông tin và chính sách MODEVA

Nguồn: người dùng giao Prompt5 ngày2026-12-23, tiếp tục bộ cải tiến đã chốt.
Hoàn thiện giới thiệu/liên hệ/mua hàng/giao nhận/đổi size/thanh toán/bảo mật.
Đổi size30 ngày từ khi nhận, chưa mặc/giặt, còn tem nhãn và mã đơn, tùy tồn;
MODEVA chịu phí giao sai/lỗi, khách chịu phí tự đổi size; gọi0989413460 trước
khi gửi. Không tự thêm hạn hoàn tiền, miễn phí vận chuyển hoặc giao nhanh.
Nội dung khớp chức năng thực có, tham khảo nguồn chính thức có URL/phạm vi.

Website dùng bản được duyệt khi4 key publication cũ xác nhận chưa có bản công
bố; giữ nguyên publication hiện hành nếu có. Lỗi đọc không thay bằng default.
Ba hướng dẫn mới chỉ là website copy, không mở key API/schema. Không write,
seed hoặc reset Atlas. Không tự triển khai full exchange/refund, payment thật,
email/SMS/chat/tự xóa/export chưa có. [Contract](docs/09-development/STOREFRONT_INFORMATION_GUIDE.md),
[nguồn](docs/09-development/STOREFRONT_INFORMATION_SOURCES.md),
[review](docs/project-control/REVIEW_STOREFRONT_INFORMATION.md). FR-031 được bổ
sung theo quyết định chủ website; tài liệu phân tích cũ tiếp tục là lịch sử.

---

# DEC-161 — Trang chủ bốn gợi ý và lời văn dành cho khách

Nguồn: người dùng giao Prompt 4 ngày 2026-12-23. Giới hạn featured và preview
Nam/Nữ mỗi phần tối đa4 sản phẩm thật; giữ link đầy đủ và Bộ liền thân độc lạ.
Giữ logo, trắng–xanh, hai ảnh hero và màu gốc; lưới thích ứng màn hình hẹp.
Thay lời văn kỹ thuật trong khung UI bằng tiếng Việt tự nhiên, giữ liên hệ/giờ
mở cửa và công bố chưa mở bán/không thu tiền thật. Thanh toán chưa xác minh
không được hiểu là đã thu hoặc tự tạo lần thu mới. Không đổi API, nguồn công
bố MongoDB, nghiệp vụ/quyền/auth, provenance hoặc tài liệu lịch sử; không seed
hoặc ghi đè Atlas. [Guide](docs/09-development/STOREFRONT_PRESENTATION_GUIDE.md),
[review](docs/project-control/REVIEW_STOREFRONT_PRESENTATION.md).

---

# DEC-160 — Đăng nhập trước mua sắm và quay lại điểm đến nội bộ

Nguồn: người dùng giao Prompt 3 ngày 2026-12-23. Public chỉ homepage/preview,
login/register và thông tin/liên hệ/chính sách hiện có. Các trang mua sắm,
tài khoản/vận hành và trạng thái cần phiên hiện hành; HTTP cart/checkout cũng
kiểm account, giữ own-scope và bảo vệ origin/session/rate limit. Target chỉ
nội bộ, không auth/API/external loops. Giữ SKU/size/màu/qty và cart draft khi
có thể; không auto-add/order/consent/payment sau login. Không xóa Guest model,
nguồn, nhật ký hoặc dữ liệu cũ; không merge Guest cart/order vào account.
Hợp đồng Guest mua qua HTTP cũ được thay có chủ ý; dịch vụ compatibility và
proof đọc lịch sử giữ scope hiện có. Không thêm dữ liệu/migration/seed Atlas.
[Guide](docs/09-development/GATED_SHOPPING_GUIDE.md),
[review](docs/project-control/REVIEW_GATED_SHOPPING.md).

---

# DEC-159 — Email/password đăng ký mới và tương thích tài khoản cũ

Nguồn: người dùng giao Prompt 2 ngày 2026-12-23 theo ràng buộc đã chốt.
Email đăng ký chỉ ASCII chữ/số/@/dot, trim/lower, đúng định dạng và duy nhất;
password15–128 ASCII chữ/số, ít nhất một uppercase, không space/special/dấu.
Không yêu cầu số/chữ thường; giữ blocklist. Confirmation bắt buộc client/server,
request-only; lỗi tiếng Việt theo field. Duplicate409 thay generic202 được chủ
website yêu cầu, không thay credential/profile cũ. Login generic lỗi và giữ
email/password legacy nguyên vẹn; không claim email verified. Giữ Atlas,
origin, throttle, session, grants/index/model và snapshots nội bộ. Một commit
cho prompt; kiểm CI/Render theo đúng SHA, không mở prompt khác.
[Guide](docs/09-development/AUTH_CREDENTIAL_POLICY.md),
[review](docs/project-control/REVIEW_AUTH_CREDENTIAL_POLICY.md).

---

# DEC-158 — Origin online và thống kê tài khoản theo quyền kỹ thuật

Nguồn: người dùng giao Prompt 1 và yêu cầu tài khoản tập trung, xem số đăng
ký/đăng nhập ngày 2026-12-23. Dùng Atlas runtime hiện có; mật khẩu chỉ argon2,
không cho owner xem mật khẩu rõ/hash. Sửa APP_ORIGIN thật cả Render service
(merge một key) và Blueprint; parser startup/auth chung chặn .invalid và
mismatch metadata service, giữ exact origin/intent/cookie guards.

Thêm trang SSR /van-hanh/tai-khoan đọc tổng hợp users và auth.login 24 giờ;
kiểm account.inspect_scope technical qua current session/policy. Không thêm
API/schema/quyền, không mở hồ sơ khách cho Admin. Số liệu gồm data mẫu và
nhân viên theo nhãn; không phải số người online hay khách hàng đã xác minh.
Giữ retention/throttle cũ; chưa tuyên bố tải lớn/trusted ingress/production
readiness. [Guide](docs/09-development/CUSTOMER_AUTH_GUIDE.md).

---

# DEC-157 — Trình bày Phase14 trên canonical repository

User ưu tiênPhase14 trước và yêu cầu dừng sau khi hoàn thành. Giữ repo modeva-fashion-commerce đã nối Render, không tạo/đổi remote theo tên gợi ý; giữ canonicaldoc/API/model/evidence paths và thêm docs/14-github-portfolio. HaiREADME26nhóm/12shortcutBA+web, actualpreview/hash/editablesources, nofabricatedROI/employment/UAT. DOC277–280/reviewCTRL064. CI tài liệu riêng không thay fullapplicationgate; công khai failure e8ce730. Không triển khai webrequests/policy/QR hoặcCV trong mốc này. [Review](docs/project-control/REVIEW_PHASE14.md).

---

## DEC-156 — Deployment/handover đúng stack và recovery có nguồn

Nguồn: MASTER_PROMPT Phase13 và người dùng yêu cầu làm đầy đủ, deploy nếu đủ điều kiện; người dùng xác nhận chưa có online account/config. Giữ Next/Node native/Mongo replica-set, Docker pinned Node/glibc standalone/runtime-only secrets, non-root/read-only; Render Blueprint/manual deploy, không Sites HTTP Worker thay D1/static và không tạo URL giả/tài khoản phí. Quiesced mongodump/mongorestore theo SIM-COM-12, private tools config/archive, exact fresh restore namespace/occupied/concurrent guards, separate rs_recovery và compare typed BSON/reports; measured drill không production RPO/RTO SLA/offsite/PITR.20deliverables DOC242–261 +index262; activeQA DOC263–275,150cases/141bindings/9blockers/15SimulatedUAT, giữ Phase12 history. Sửa TC143 đọc đúng orders.revisions thay query collection không tồn tại, không sửa hành vi snapshot. [Index](docs/13-deployment-handover/README.md), [review063](docs/project-control/REVIEW_PHASE13.md). CI/closure actual theo PROGRESS; sau chốt tiếp DOC276/DEC157/CTRL064, Phase14 GitHub Portfolio; online blocker còn theo dõi tới khi có tài khoản.

## DEC-155 — Chọn CR sau MVP và giữ baseline/evidence lịch sử

Nguồn: MASTER_PROMPT Phase12 và người dùng yêu cầu làm phase tiếp theo. Ba đề xuất nghiệp vụ là **Simulated**: chọn CR-001 sử dụng sổ địa chỉ own trong giao hàng; CR-002 loyalty và CR-003 freeship hoãn vì cần policy/ledger/activation có nguồn. Chọn địa chỉ explicit, không auto-default/consent, chỉ copy field cần cho lần mua; current auth/quote/snapshot guards giữ nguyên, không migration/API mới hoặc sửa DB demo.120AC và103designpaths lịch sử không blanket nâng Passed. Active QA/cases/runtime chuyển Phase12, giữ137cases/receipt/ảnh Phase11. [Register222](docs/12-change-management/CHANGE_REQUESTS.md), [spec223](docs/12-change-management/CR-001.md), [review062](docs/project-control/REVIEW_PHASE12.md). Sau closure tiếp DOC242/DEC156/CTRL063; deployment thuộc Phase13, chưa business/production sign-off.

## DEC-154 — QA execution overlay và giới hạn nghiệm thu

Phase11 dùng137 TC có expected/steps/data,127 binding thực thi duy nhất và10 scope blockers, cùng13 Simulated UAT journeys. Status chỉ từ per-test report mới trong envelope command/source/hash; skip/todo/thiếu report là Not Run, retry/expected-failure không sạch thành Passed. Related FR/AC là supporting example, không blanket join103path hoặc full120AC. Giữ baseline/Excel lịch sử và thêm runtime overlay. Fix generator nhãn RTM từ counterexample --check Failed; không đổi quan hệ nguồn. CI gate có thể Passed cho web mô phỏng trong khi production/full-scope No-Go vì blocker công khai. [Strategy209](docs/11-testing/TEST_STRATEGY.md) · [review061](docs/project-control/REVIEW_PHASE11.md). Tiếp DOC222/DEC155/CTRL062 sau khi chốt batch hiện hành.

## DEC-153 — Dữ liệu Phase10 có nguồn và clock biệt lập

Nguồn: MASTER_PROMPT Phase10 và yêu cầu hoàn thành phase10. Dựng300đơn/6tháng qua producer thật trong namespace local sở hữu mới; không backdate DB cũ hoặc cấy balances/money/recognition. Prelude start−1day chỉ cho DB mới, child clock không tác động web; lease/checkpoint giữ intent trước effect; complete replay chỉ verify/no-overwrite. Ten coupons dùng schema/policy sẵn có;56reviewfixture có purchase proof,6 ví dụ đổi chỉ trả/hoàn và mua độc lập vì core review/native exchange chưa có. Không ngầm mở schema/API hoặc đổi incomplete report thành0. [DOC208](docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · [Review060](docs/project-control/REVIEW_PHASE10.md). Next DOC209/DEC154/CTRL061; tiếp Phase11 QA sau kiểm chứng.

## DEC-152 — Footer liên hệ do người dùng cung cấp

Địa chỉ/điện thoại/email lấy từ yêu cầu trực tiếp, lịch giờ và loại icon từ screenshot. Dùng shared SiteFooter, giữ nhận diện MODEVA; link tel/mailto, không tự thực hiện cuộc gọi/thư, không sao chép thương hiệu café. Không ghi DB/policy hoặc giả lịch “đang mở”. Theo quy ước Git mới: một mốc đủ nghĩa gồm code, docs và bằng chứng; push mốc hoàn thành, không tự sửa lịch sử. [Guide207](docs/09-development/FOOTER_CONTACT_GUIDE.md).


## DEC-151 — Bộ sưu tập Nam/Nữ, gợi ý riêng và100 mẫu bổ sung

Nguồn: yêu cầu trực tiếp. Dùng categories/categoryIds hiện có để curated Nam/Nữ; không thêm hoặc suy giới tính người dùng. 45nam/45nữ/10onesie unisex; gợi ý không để10unisex chiếm hết, đọc tiếp cursor tới đủ8mẫu riêng, unisex có khu riêng và vẫn thuộc cả hai trang toàn bộ. Featured/hero và60mẫu cũ không sửa. Seed IDs mới/503docs/ownership/preflight bảo toàn dữ liệu và tài khoản, không backfillstock/tiền. 12atlas3×3 có nguồn; mỗi bộ đặc biệt phải là áo nối liền hai ống quần, không bộ rời. [Guide206](docs/10-demo-data/COLLECTIONS_GUIDE.md) · [Review059](docs/project-control/REVIEW_COLLECTIONS.md).


## DEC-150 — Thay riêng ảnh hero phải, bảo toàn nguồn ảnh trái

Yêu cầu trực tiếp từ screenshot: thay áo đen bằng một nhân vật mặc đầm, đội nón, đeo kính đen; hình trái giữ nguyên. Tạo ảnh AI riêng thay vì sửa atlas chung vì atlas đang phục vụ hình trái và ảnh sản phẩm. Dùng Next Image chỉ tại ô phải, alt tiếng Việt đúng nội dung, fit/crop trong khung có sẵn; không đổi shared renderer, CSS, product media hoặc DB. [Prompt/hash và hash ảnh trái](docs/10-demo-data/hero-summer-dress.json). Giữ lịch sử evidence showcase, release ảnh mới có thư mục hero-dress riêng.


## DEC-149 — Demo catalogue/tài khoản có ownership, tách phần giao dịch

Theo MASTER_PROMPT Phase10 và hai phần WP-10, hoàn thành trước 60 sản phẩm/8 danh mục/238 SKU/50 khách/5 staff. Namespace local sinh mới và sourceRef cùng transaction migration; không mở guard DB gốc hoặc thêm schema field/endpoint. Receipt và credential ngẫu nhiên chỉ local; rerun giữ state/hash/grants, catalogue khác fixture báo xung đột. 8 atlas AI có prompt/hash, chỉ assetKey allowlist, primary colour có SKU và secondary chưa ảnh ghi rõ; không giả availability hoặc report totals. 300 đơn/6 tháng và 10 khuyến mãi cần producer/authority/chronology/đối soát riêng ở phần sau, không cấy trạng thái cuối. [Guide](docs/10-demo-data/SHOWCASE_GUIDE.md) · [Counterexamples](docs/project-control/REVIEW_SHOWCASE.md).

## DEC-148 — Báo cáo nguồn và coverage theo thời gian

Chốt10 định nghĩa DOC-SPEC-096 cho core mô phỏng tại DOC-SPEC-204. Read-only API100/101, Manager W/current authority/shop scope; Admin/Sales C chưa provisioned không được nâng quyền. UTC/offset explicit, [start,end), observed và occurred tách biệt; nguồn phải được thiết lập từ đầu kỳ, không lùi effectiveFrom để bịa coverage. BigInt/decimal strings, grain trước join, không double-subtract refund/COD. Source type cancellation được thêm rõ vào schema/generator; metadata/PII riêng không đi trong report sources. Null/incomplete cho missing feed, historical coverage và incoming; không full exchange/POS/export hoặc business sign-off. [Review](docs/project-control/REVIEW_REPORTING.md).

> Hiện hành: MODEVA — Fashion & Everyday, nhận diện trắng/xanh theo mẫu mới. Xem [tiến độ](PROGRESS.md) và [nhận diện](docs/09-development/BRAND_REFRESH.md). Nội dung bên dưới giữ lịch sử từng bước; receipts cũ không kiểm chứng giao diện hiện tại.

## DEC-147 — Áp dụng logo và giao diện người dùng chọn

Nguồn: yêu cầu trực tiếp kèm MODEVA_Logo_L1.png và MODEVA_UI_T4.png. Thay nhận diện be/serif bằng trắng/xanh, Be Vietnam Pro và khối bo góc trên app; giữ màu quần áo, giá/size/quyền/transaction theo nguồn hiện hữu. Gỡ ảnh UI cũ khỏi current tree và dẫn bằng chứng lịch sử theo commit gốc; ảnh runtime mới có receipt riêng. README, About GitHub và gallery dùng nhận diện mới. Bỏ mã giai đoạn khỏi nhãn trình bày; giữ các khóa provenance/policy/operation đã lưu và original prompt để dữ liệu cũ còn đọc được. Không rewrite lịch sử Git hoặc reset database. Credit media mới dùng chung, allowlist chính xác nguồn legacy, projection công khai phản ánh ảnh đang phục vụ. Chi tiết/counterexamples ở [review](docs/project-control/REVIEW_BRAND_REFRESH.md).

# Nhật ký quyết định

Sổ gồm quyết định quản lý thực thi và đề xuất nghiệp vụ mô phỏng. Không có phê duyệt khách hàng thật. Quyết định cũ được giữ để lưu lịch sử; chỉ dẫn mới nhất của người dùng được ưu tiên.

| ID | Ngày | Quyết định | Cơ sở và hệ quả |
|---|---|---|---|
| DEC-001 | 2026-12-19 | Lượt 0 chỉ khởi tạo, chia prompt và lập kế hoạch. | Theo prompt đã chỉnh và yêu cầu hiện tại; chưa thực hiện Phase 1. |
| DEC-002 | 2026-12-19 | Tạo repository trong thư mục `modeva-fashion-business-analysis` thuộc workspace. | Workspace ban đầu trống, chưa có Git repository; không ghi đè dự án hiện có. |
| DEC-003 | 2026-12-19 | Dùng Git và Git Credential Manager hiện có để kết nối GitHub. | API xác minh tài khoản `conghung1234`; credential có quyền `repo` và `workflow`. Không cần cài thêm plugin hay CLI để push. |
| DEC-004 | 2026-12-19 | Tạo repository public sau kiểm tra nội dung, commit/push từng nhóm đầu ra hoàn thành. | Prompt ưu tiên portfolio public và người dùng đã yêu cầu push; không chờ Phase 14. Không force-push. |
| DEC-005 | 2026-12-19 | Dùng địa chỉ GitHub noreply cho email commit ở phạm vi repository. | Tránh đưa email cá nhân vào lịch sử public; không sửa cấu hình Git toàn máy. |
| DEC-006 | 2026-12-19 | Giữ nguyên toàn bộ prompt nguồn; chia lượt bằng các ID ổn định. | Không mất yêu cầu khi tóm tắt; mọi phần phải có phụ thuộc, đầu ra, kiểm tra và điểm dừng. |
| DEC-007 | 2026-12-19 | Chưa chốt phiên bản framework hoặc khởi tạo ứng dụng. | Lựa chọn kỹ thuật cần kết quả phân tích và thiết kế; chỉ bắt đầu triển khai sau Phase 8. |
| DEC-008 | 2026-12-19 | Sau bước khởi tạo, người dùng giới hạn chỉ chia prompt và chưa push; đã tạo bộ 76 phần riêng ngoài repository. | Ghi lại điều chỉnh phạm vi; bộ prompt không phải sản phẩm nghiệp vụ hoàn thành. |
| DEC-009 | 2026-12-19 | Người dùng cho phép thực thi bước 01.01 bằng dữ liệu mô phỏng sát tình huống cửa hàng nhỏ. | Phải giải thích căn cứ giả định và tránh trình bày dữ liệu mô phỏng như dữ liệu thu thập thật. |
| DEC-010 | 2026-12-19 | Người dùng cho phép lại commit và push từng nhóm đầu ra đã kiểm tra, không chờ hết lượt. | Thay thế giới hạn Git ở DEC-008 cho các công việc được giao tiếp theo; không mở rộng phạm vi sang bước 01.02. |
| DEC-011 | 2026-12-19 | Dùng một điểm tồn, khoảng 240 SKU và 400 yêu cầu mua/tháng làm kịch bản cơ sở. | Đơn giản hóa để phân tích sâu; đây là giả định, cần kiểm chứng trước áp dụng thật. |
| DEC-012 | 2026-12-19 | Chọn phát triển tăng dần cho portfolio; nếu là cửa hàng thật ưu tiên khảo sát giải pháp sẵn có trước. | Business Case chưa chứng minh xây riêng vượt trội về kinh tế; mục đích học tập không thay thế business value. |
| DEC-013 | 2026-12-19 | Ước lượng chi phí ban đầu chỉ cho core pilot, phần mở rộng chưa có tổng dự toán. | Tránh gán 400 giờ/48 triệu quy đổi cho toàn bộ hệ thống và hồ sơ có phạm vi lớn hơn. |
| DEC-014 | 2026-12-19 | Người dùng yêu cầu bước 01.02 và tiếp tục commit/push từng nhóm tài liệu hoàn thành. | Chỉ làm stakeholder, power-interest và RACI; chưa làm bước 01.03 hoặc elicitation Phase 2. |
| DEC-015 | 2026-12-19 | Giữ chín nhóm stakeholder nhưng mô hình hóa chủ shop + năm nhân viên bằng đại diện không có tên/PII thật. | Thể hiện kiêm nhiệm và tránh nhầm stakeholder với số người; phân quyền thực tế sẽ đặc tả sau. |
| DEC-016 | 2026-12-19 | Power/interest dùng thang 1–5, cao từ 4; điểm chỉ phản ánh phạm vi hiện tại và cần rà khi tích hợp thật. | Không coi ma trận là dữ liệu khảo sát; nhóm ít power vẫn được tham vấn sâu theo nghiệp vụ. |
| DEC-017 | 2026-12-19 | Tách RACI vận hành mô phỏng và trách nhiệm portfolio; nêu rõ trường hợp owner kiêm Admin không độc lập. | Mỗi dòng một A và ít nhất một R; không giả independent QA hoặc khách hàng sign-off. Permission và ủy quyền chi tiết cần refine ở Phase 2/4/5. |
| DEC-018 | 2026-12-19 | Thực hiện bước 01.03 theo yêu cầu, push từng nhóm đã kiểm tra; dừng trước bước 02.01. | Hoàn thiện bảy tài liệu khởi tạo, rà đủ 18 loại nội dung Phase 1, không elicitation hoặc code. |
| DEC-019 | 2026-12-19 | WBS toàn scope dùng khoảng 976–1.580 giờ, dự phòng 20% và lịch theo công suất giả định. | Phạm vi BA/portfolio đầy đủ lớn hơn core pilot 400 giờ; không cộng hai ước lượng, không hứa ngày lịch hoặc trừ actual chưa đo. |
| DEC-020 | 2026-12-19 | Risk dùng P/I định tính 1–3, không xác suất %; tách issue Docker cũ khỏi risk tương lai. | Tất cả risk Open, biện pháp Planned cho đến khi có bằng chứng; không ghi residual score thấp hơn chỉ vì đã viết kế hoạch. |
| DEC-021 | 2026-12-19 | KPI dùng mẫu số nguồn đầy đủ, missing khác zero/N/A; BO-009 có hai chỉ số quyền và audit đều phải đạt. | Không loại Not Run hoặc hồ sơ pending để đạt 100%; dữ liệu demo không là actual kinh doanh. |
| DEC-022 | 2026-12-19 | Feasibility chỉ đề xuất tiếp tục phân tích portfolio có điều kiện, chưa duyệt code/đầu tư/production. | WBS full scope quy đổi 117,12–189,6 triệu gồm dự phòng chỉ minh họa cơ hội công sức, không cộng core 48 triệu hoặc coi là giá thuê ngoài. |
| DEC-023 | 2026-12-19 | Thực hiện bước 02.01 theo yêu cầu, commit/push đầu ra được phép công bố. | Kế hoạch thu thập yêu cầu; không tự chuyển bước 02.02. |
| DEC-024 | 2026-12-19 | Chi tiết một số hoạt động nguồn được quản lý riêng ngoài repository. | Bản công khai chỉ phản ánh phạm vi và trạng thái được phép công bố. |

| DEC-025 | 2026-12-19 | Chủ dự án yêu cầu giữ riêng cả tài liệu khai thác trực tiếp và tài liệu chuẩn bị cá nhân. | Bản đầy đủ lưu ngoài repository; gỡ nội dung nguồn và hướng dẫn cá nhân khỏi HEAD công khai bằng commit thông thường, không sửa lịch sử remote. |
| DEC-026 | 2026-12-19 | Thực hiện bước 02.02; tiếp tục áp dụng chỉ dẫn công bố mới nhất về giữ riêng toàn bộ nhóm tài liệu nguồn trực tiếp. | Chỉ push bản ghi tiến độ/review được phép, không đưa nội dung riêng qua ví dụ, dẫn nguồn chi tiết hoặc bản xuất; chưa làm phần sau. |

| DEC-027 | 2026-12-19 | Chủ dự án yêu cầu trở lại prompt ban đầu: khôi phục và công bố đầy đủ câu hỏi, bản ghi mô phỏng và tài liệu nghiệp vụ liên quan. | Thay thế giới hạn giữ riêng ở DEC-025/026; khôi phục bằng commit mới, không sửa lịch sử. Chỉ thực hiện đến bước 02.02 trong lượt này. |
| DEC-028 | 2026-12-19 | Thực hiện bước 02.03 theo yêu cầu mới: ba nguồn còn lại, hai biên bản và đủ năm conflict, công bố/commit/push từng nhóm đã kiểm tra. | Chưa làm bước 02.04; nguồn vẫn mô phỏng, không thay ASM thành actual hoặc ghi sign-off của khách hàng thật. |
| DEC-029 | 2026-12-19 | Đề xuất CFX-001…005: cam kết SKU chung; tác vụ hủy sau bàn giao; sửa theo tác động/mốc/quyền; core một mã cấp đơn có điều kiện; đổi size qua kiểm nhận và lựa chọn có consent. | Phương án mô phỏng có trade-off và điểm còn phải đặc tả, không phải BRL/FR baseline, chính sách pháp lý hay chức năng đã chạy. |
| DEC-030 | 2026-12-19 | Bảy OQ chuyển Partially clarified — Proposed, còn 13 Open; 21 CND giữ Draft/Unprioritized. | Không đóng hàng loạt khi TTL/hạn mức/permission/đổi-trả/công thức và nguồn đo còn thiếu; không sửa lời nguồn để giả phê duyệt quyết định sau. |
| DEC-031 | 2026-12-19 | Thực hiện bước 02.04, giữ đầy đủ nguồn mô phỏng và commit/push từng nhóm đã kiểm tra theo yêu cầu. | Chỉ questionnaire/dữ liệu/kết quả/observation/workshop/pain point và hồ sơ kiểm soát liên quan; dừng trước bước 02.05. |
| DEC-032 | 2026-12-19 | SURVEY-001 dùng 80 dòng tổng hợp, 72 đủ điều kiện với quota 24 STORE/24 SOCIAL/24 EXTERNAL_SITE, seed 20261219, generator v1. | Trọng số thiết kế bài tập công khai trong script, không lấy từ thị trường; website/sàn là bối cảnh mua bên ngoài, không phải AS-IS MODEVA. Tách missing/skip/N/A và mẫu số điều kiện; không xác nhận baseline hoặc hiệu quả. |
| DEC-033 | 2026-12-19 | Bảy OBS là walkthrough giấy, ba WKS/sáu WSD là role-play/kết luận Proposed; chín PP nối PB/BO và nguồn. | Không có quan sát/workshop người thật hoặc triangulation độc lập; giữ phản ví dụ. Thêm nguồn cho 21 CND/20 OQ, không đổi trạng thái, không tự chốt TTL/hạn mức/policy hoặc làm catalogue bước 02.05. |
| DEC-034 | 2026-12-19 | Đóng đầu ra/review nội bộ bước 02.04, đề xuất bước 02.05 khi được giao. | Sáu đầu ra đủ và kiểm được, lũy kế 11/12 loại hồ sơ Phase 2; catalogue/phân loại/MoSCoW còn thiếu. Không đồng nghĩa đóng Phase 2, khách hàng phê duyệt, đạt KPI hoặc qua gate code. |
| DEC-035 | 2026-12-19 | Thực hiện bước 02.05 theo yêu cầu, công bố đầy đủ mô phỏng và commit/push từng nhóm đã kiểm. | Hợp nhất catalogue, phân loại/MoSCoW, OQ và review; không mở bước 03.01 hoặc code. |
| DEC-036 | 2026-12-19 | Dùng CSV 19 trường làm nguồn chỉnh sửa catalogue; phân biệt parent trace với dependencies và sinh Markdown bằng script tài liệu. | 80 dòng cấp catalogue gồm 10 BR/9 SHR/41 FR/15 NFR/5 TR, 21 Proposed/59 Needs clarification; không phê duyệt/triển khai. CND nguồn giữ ID, không đếm trùng cha/con như tính năng. |
| DEC-037 | 2026-12-19 | Thêm OQ-021…024 về tải/hiệu năng, backup/restore, notification có điều kiện và review đã mua/kiểm duyệt. | Suy luận BA từ prompt/scope, không mạo nhận lời stakeholder; chưa đặt ngưỡng hoặc policy tùy ý để giả đủ tiêu chí. |
| DEC-038 | 2026-12-19 | MoSCoW là đề xuất cho core: 68 Must/9 Should/1 Could/2 Won't core; riêng FR 30/8/1/2. OQ-016 chuyển Partially clarified — Proposed. | Số dòng nhiều cấp không là effort; chưa chứng minh fit 400 giờ. Won't core không bỏ wishlist/review full scope; stacking FR-041 Should/full scope, notification FR-039 conditional. Hiện 24 OQ: 8 partial/16 Open/0 Closed. |
| DEC-039 | 2026-12-19 | Đủ đầu ra/review nội bộ bước 02.05 và 12 loại hồ sơ Phase 2; đề xuất bước 03.01 khi được giao. | Còn 59 yêu cầu Needs clarification và 24 OQ chưa Closed; hồ sơ không thay sign-off, đặc tả/thiết kế/RTM hoặc gate Phase 8. Không code hoặc thực hiện bước 03.01 trong lượt này. |
| DEC-040 | 2026-12-19 | Thực hiện bước 03.01 theo yêu cầu, giữ đầy đủ mô phỏng và commit/push từng nhóm đã kiểm. | Chỉ register/phân tích tổng quan/GAP/persona/journey/boundary/context và review; chưa bước 03.02/BPMN chi tiết hoặc code. |
| DEC-041 | 2026-12-19 | Dùng PROC-001…015 đúng15 quy trình gốc; JSON làm nguồn cho register/analysis và có quy ước BPMN cho lượt sau. | AS-IS là mô phỏng thủ công hoặc ghi rõ luồng số chưa có; TO-BE Proposed. Không biến vòng trao đổi nghiệp vụ thành dependency code, không thêm trạng thái đơn/nhân viên/policy hoặc xác nhận KPI. |
| DEC-042 | 2026-12-19 | Bổ sung12 GAP/12 BPI, sáu proto-persona và ba journey giả thuyết; CTX-001 dùng một ranh giới phần mềm, sáu nhóm/12 luồng dữ liệu. | Nhân viên ngoài hộp phần mềm vẫn thuộc shop; carrier/payment chỉ mock, social/Excel/NCC qua người, không hàng/tiền thật. Persona/cảm xúc không là nghiên cứu thật, scope core/full và24 OQ không thay chỉ từ mô hình. |
| DEC-043 | 2026-12-19 | PR-001…015 trong tên file gợi ý prompt BPMN là alias1:1 của PROC-001…015 cùng phần số đã lập. | Giữ Process ID canonical PROC và tên file tương đương theo register, không renumber/nhân bản; bước 03.02 vẫn chỉ ba quy trình đầu. Phù hợp quy tắc tên đầu ra gợi ý và ánh xạ trong prompt. |
| DEC-044 | 2026-12-19 | Đủ đầu ra/review nội bộ bước 03.01, đề xuất bước 03.02 khi được giao. | Sáu tài liệu/context và nguồn/checker đã kiểm; chưa30 BPMN chi tiết, chưa đóng Phase3/24 OQ hoặc qua gate Phase8, không lập trình ứng dụng. |
| DEC-045 | 2026-12-19 | Thực hiện bước 03.02 đúng PROC-001…003, giữ đủ mô phỏng và push từng nhóm đã kiểm. | XML/BPMNDI/mô tả/preview và kiểm compatible editor, chưa bước 03.03 hoặc code ứng dụng. |
| DEC-046 | 2026-12-19 | Dùng bpmn-js Modeler18.33.1 local với Chrome/Playwright để import/edit/undo/save/reimport và export preview; cache JS/CSS/XSD ngoài repo. | Công cụ tài liệu trước gate; ghi evidence, không workflow execution hoặc khách phê duyệt. XSD OMG trực tiếp403 nên dùng bộ kèm bpmn-moddle10.4.0 có provenance, chưa byte-identical verification với OMG. |
| DEC-047 | 2026-12-19 | Làm rõ overview PROC-001 theo mô tả chi tiết: thêm actor SH-003, nguồn [INT-003 câu8](docs/02-requirement-elicitation/interviews/INT-003.md#ans-003-08) và trace NFR-009; nâng process-model/register/analysis lên0.2. | Bán hàng thực hiện nhận diện AS-IS, không thêm nhân sự hoặc requirement mới; giữ nguyên80 yêu cầu/24 OQ, BO và giả định nền. |
| DEC-048 | 2026-12-19 | Đủ đầu ra/review nội bộ bước 03.02: ba quy trình đầu,6 XML/BPMNDI và12 preview,3 mô tả có21 tình huống mô phỏng. | Các nhóm đã kiểm được push riêng; lũy kế6/30 BPMN,3/15 mô tả chi tiết. Đề xuất bước 03.03 khi được giao, không tự mở phần tiếp hoặc code; chưa product test/workflow execution/gate Phase8. |
| DEC-049 | 2026-12-19 | Thực hiện bước 03.03 đúng PROC-004/005/006; giữ đầy đủ mô phỏng và push từng nhóm đã kiểm. | Tiếp tục canonical PROC theo DEC-043, dùng công cụ Modeler/cache hiện hành; kiểm tồn ở interface PROC-007, không kéo chi tiết bước 03.04 hoặc code vào lượt này. |
| DEC-050 | 2026-12-19 | Đồng bộ overview/JSON0.3 với chi tiết PROC-004…006: actor kho/quản lý, nguồn COD/owner ngoại lệ và trace kiểm tồn/giá/quota/tiền/version/gửi lại theo nguồn có sẵn. | Không thêm headcount/requirement/ưu tiên hoặc đóng OQ; chỉ làm rõ quan hệ đã có ở CFX/OBS/catalogue. XML PROC-001…003 và nguồn Phase1/2 không đổi. |
| DEC-051 | 2026-12-19 | Đủ đầu ra/review nội bộ bước 03.03:6 XML/BPMNDI,12 preview,3 mô tả và34 tình huống mô phỏng; push từng nhóm đã kiểm. | Lũy kế12/30 BPMN,6/15 mô tả; đề xuất bước 03.04 khi được giao, không tự chuyển phần hoặc code. Trạng thái đơn/tiền/tồn/việc chờ tách biệt, mapping Proposed chưa baseline, không tiền thật/actual/sign-off. |
| DEC-052 | 2026-12-20 | Thực hiện đúng bước 03.04/PROC-007…009, mô phỏng đầy đủ, kiểm và push từng nhóm. | Kế thừa canonical PROC và interface bước 03.03; không chốt TTL/quyền/SLA hoặc trạng thái thứ chín, không code/tiền/giao hàng thật hay mở bước 03.05. |
| DEC-053 | 2026-12-20 | Cập nhật overview/JSON0.4 theo chi tiết007…009: trace quyền/đồng thời/giá-quota, nhả/xuất/nhận, hủy-bàn giao và nguồn tiền; owner ngoại lệ vẫn chủ shop đã có. | Chỉ làm rõ nguồn/ID có sẵn, không thêm headcount/yêu cầu/ưu tiên hoặc chốt policy/OQ. Nguồn Phase1/2/master prompt và BPMN001…006 không đổi. |
| DEC-054 | 2026-12-20 | Đủ đầu ra/review nội bộ bước 03.04:6 XML/BPMNDI,12 preview,3 mô tả và38 tình huống mô phỏng; các nhóm kiểm rồi push riêng. | Lũy kế18/30 BPMN,9/15 mô tả; đề xuất bước 03.05 khi được giao, chưa toàn Phase3/code. Nhả giữ khác xuất/nhận kiểm, hủy/giao không tự thu/hoàn/tăng tồn; mapping Proposed và kiểm sản phẩm Not Run. |
| DEC-055 | 2026-12-20 | Thực hiện đúng bước 03.05/PROC-010…012 theo yêu cầu; mô phỏng đầy đủ, kiểm/commit/push từng nhóm hoàn thành. | Giữ DEC-027, policy/OQ còn mở; chỉ tài liệu BPMN/mô tả/preview/review, không bước 03.06 hoặc code ứng dụng. |
| DEC-056 | 2026-12-20 | Đồng bộ overview/JSON0.5 với chi tiết010…012: trace nhận/kiểm/tác động kho-tiền, quyền/nhất quán/retry, giá/snapshot và wishlist/media/review full scope theo ID nguồn đã có. | FR-031 là trang chính sách công bố, permission NFR-001/audit NFR-002/nhất quán NFR-003; sửa trace trong tài liệu mới trước chốt. Không thêm yêu cầu/headcount/ASM hoặc đóng OQ. Nguồn Phase1/2/master prompt và chi tiết/BPMN001…009 giữ nguyên. |
| DEC-057 | 2026-12-20 | Đủ đầu ra/review nội bộ bước 03.05:6 XML/BPMNDI,12 preview,3 mô tả/39 tình huống mô phỏng; từng nhóm kiểm rồi push riêng. | Lũy kế24/30 BPMN,48 preview,12/15 mô tả/132 scenario; đề xuất bước 03.06 khi được giao, chưa toàn Phase3/code. Hàng/tiền/lifecycle có nguồn riêng, end chờ không case hoàn tất; app/workflow/UAT/gate Phase8 Not Run. |

| DEC-058 | 2026-12-20 | Thực hiện đúng bước 03.06/PROC-013…015 và hoàn thiện GAP/cải tiến trên15 quy trình theo yêu cầu; ghi rõ mô phỏng, giữ đầy đủ nội dung và push từng nhóm đã kiểm. | Giữ DEC-027/043 và gate Phase8; không bước 04.01/code hoặc tự chốt policy/OQ. |

| DEC-059 | 2026-12-20 | Rà đủ15 quy trình với12 GAP/BPI canonical và bổ sung PROCESS_IMPROVEMENTS thành kế hoạch owner/phụ thuộc/trade-off/evidence theo cùng ID. | Coverage thiết kế không là đóng GAP/triển khai/đo lợi ích; không đổi ưu tiên/effort/80 yêu cầu/24 OQ hoặc tự thêm nhân viên. |

| DEC-060 | 2026-12-20 | Đồng bộ overview/JSON0.6 theo chi tiết013…015, tracking đủ15/30/60 và kế hoạch cải tiến cùng nguồn/ID đã có. | Làm rõ quota/snapshot, grain/kỳ/as-of/coverage/export và quyền giao quầy/owner ngoại lệ, không đổi12 row đầu/ASM/Phase1/2/master prompt hoặc chi tiết001…012; không thêm requirement/đóng OQ. |
| DEC-061 | 2026-12-20 | Đủ đầu ra/review nội bộ bước 03.06 và Phase3:30 BPMN/60 preview/15 mô tả,42 tình huống mới/174 lũy kế,12 GAP/BPI có coverage/action plan và các đầu ra tổng quan khác. | Đề xuất bước 04.01 khi được giao, chưa thực hiện BRD/MVP/ID phần sau hoặc code/gate Phase8. BPI vẫn Proposed/Not Started/Not Run,80 yêu cầu/24 OQ/ưu tiên/effort không tự baseline. |

| DEC-062 | 2026-12-20 | Thực hiện đúng bước 04.01: quy ước ID/catalogue, BRD trên10 BR hiện có, MVP có lý do/giữ full scope và review; mô phỏng đầy đủ, kiểm/commit/push từng nhóm. | Không thêm BR chỉ để đạt10, không tự baseline policy/80 yêu cầu/24 OQ hoặc mở bước 04.02/code. CSV19 trường giữ ID/nguồn/quan hệ/priority/status/release,10 BR bổ sung cách rà theo Phase3. |

| DEC-063 | 2026-12-20 | MVP Proposed giữ ranh giới catalogue:69 dòng Core (31 FR),10 full scope after core (9 FR+TR-001),1 conditional FR-039;10 nhóm core/11 hồ sơ hoãn có lý do/workaround/điều kiện quay lại/owner đề xuất. | Không đổi MoSCoW/status/release hoặc bỏ wishlist/review/stacking; chưa fit400h/budget/baseline. TR-001 bộ demo đầy đủ không miễn bootstrap/data core theo NFR-013; chưa seed/code. |

| DEC-064 | 2026-12-20 | Đủ đầu ra/review nội bộ bước 04.01: ID_CONVENTIONS, BRD10 BR/9 BO/30 case minh họa, MVP31 FR/11 hồ sơ ngoài core-conditional và catalogue0.2 đồng bộ. | Không Phase4 đầy đủ/baseline/scope Approved/fit400h;80 ID/priority/status/release/24 OQ giữ nguyên, chỉ10 BR Validation_Approach được bổ sung. Đề xuất bước 04.02 khi được giao, chưa SRS/FRD/data/CRUD/permission matrix/rules/UC/AC/RTM Excel hoặc code. |

| DEC-065 | 2026-12-20 | Thực hiện đúng bước 04.02: SRS/FRD trên41 FR/15 NFR hiện có, Data Dictionary mức phân tích, CRUD/permission6 role và review; mô phỏng đầy đủ, push từng nhóm đã kiểm. | Không code/API/ERD hoặc bước 04.03. NFR có cách đo/invariant; ngưỡng hiệu năng/restore OQ-021/022 vẫn Blocked trước baseline, không tự đặt số hoặc đóng OQ. |

| DEC-066 | 2026-12-20 | Matrix bước 04.02 tách86 action/6 role: public/own/assigned/conditional/technical/deny và object-field-stage scope; request khác approve/execute. | Admin kỹ thuật không tự business approval, C chưa đủ policy/authority/reviewer thì deny/chờ; System/mock không role thứ7. Bổ sung Warehouse Staff trong actor auth029 và làm rõ Guest context không ép account/grant, không đổi catalogue/headcount hoặc đóng OQ-006. |

| DEC-067 | 2026-12-20 | Đủ5 đầu ra/review nội bộ bước 04.02:41 FR/15 NFR,46 khái niệm/214 field+6 định nghĩa chung, CRUD41 FR,86 action/6 role/516 ô; giữ đủ core/fullscope/conditional và nguồn mô phỏng. | Source-view/12 negative guards/regression/preservation Passed không là product tests/approval; NFR-010/011 acceptance định lượng vẫn Blocked OQ-021/022,24 OQ không đóng. bước 04.03 chỉ đề xuất khi được giao, chưa UC/diagram phần đó hoặc code/gate8. |

| DEC-068 | 2026-12-20 | Thực hiện đúng bước 04.03: Use Case Diagram và13 UC-001…013, đủ16 trường nguồn, flow theo bước, rules và Gherkin dự thảo; giữ mô phỏng, kiểm/push từng nhóm. | Không code/bước 04.04; BRL/AC canonical thuộc phần sau vẫn Planned, viết đủ nội dung cục bộ không tự cấp ID toàn cục hoặc gọi test Passed. Guest checkout/proof/merge/TTL còn OQ; không tự chốt policy. |

| DEC-069 | 2026-12-20 | Đủ đầu ra/review nội bộ bước 04.03:13 UC/39 Gherkin dự thảo, diagram13 UC/6 role/1 mock/43 association. Theo yêu cầu mới viết lại README Anh-Việt về bài toán/trạng thái/đường đọc/công nghệ dự kiến và quyền riêng từng role so với Admin. | Admin kỹ thuật không tự business approval; BRL/AC canonical Planned,24 OQ không đóng, chưa25 UC/Phase4 hoàn tất/code/deploy. Next.js+Node.js/PostgreSQL+Prisma/Vercel là định hướng chưa cài/chọn phiên bản, chưa dự kiến NestJS riêng. Đề xuất bước 04.04 khi được giao. |

| DEC-070 | 2026-12-20 | Theo yêu cầu mới, chỉnh Use Case theo mẫu một boundary/actor hai bên; bổ sung mẫu Activity checkout swimlane và Sequence quản lý xem lịch sử nhập theo đúng1 actor+2 boundary+1 control+1 entity. | Chỉ sơ đồ minh họa theo nguồn MODEVA, không thực hiện toàn Phase6/bước 04.04, không thêm UC canonical. Tổng quan26 mục tiêu/41 FR giữ Planned đúng mức;13 UC chi tiết giữ nguyên. Admin technical khác authority kinh doanh; mẫu người dùng không được công bố nguyên bản. |

| DEC-071 | 2026-12-20 | Hoàn thành chỉnh3 loại UML theo mẫu. Ghi bền quy ước Activity: tất cả stop/final nằm System (đã sửa cả4 và thêm guard metadata/tọa độ); Sequence giữ đúng1 actor+2 Boundary+1 Control+1 Entity. | Overview26 mục tiêu Planned/Mixed không tăng13 UC canonical; bản cũ giữ details.*. Chỉ ví dụ sơ đồ theo yêu cầu mới, chưa bước 04.04/toàn Phase6/code. PlantUML/Draw.io engines và product tests Not Run, không giả phê duyệt hoặc đổi24 OQ. |

| DEC-072 | 2026-12-20 | Mở bước 04.04 theo yêu cầu đẩy nhanh tới thiết kế: ưu tiên27 UC gồm14 UC vận hành mới; hoãn UC chi tiết của5 FR ngoài core034/035/036/038/039, giữ toàn bộ catalogue/SRS/FRD và backlog/full scope. Lược diễn giải/kiểm dư, không bỏ luồng core/quyền/ngoại lệ. | Đây là điều chỉnh thứ tự chi tiết tài liệu được user cho phép, không xóa yêu cầu/đổi release hoặc gọi phần hoãn là đã đặc tả. Giữ UML theo3 mẫu,4 Activity final ở System và Sequence1 actor+4 BCE. Chưa code hoặc tự mở bước 04.05. |

| DEC-073 | 2026-12-20 | Đủ bước 04.04 theo phạm vi ưu tiên điều chỉnh:14 UC mới/27 tổng,31 core FR và36 FR tổng có trace;5 FR ngoài core hoãn UC chi tiết, giữ source/release. UML cập nhật đủ27 mapping theo mẫu, không thêm Activity/Sequence chưa cần. |27 UC Draft/Proposed,81 Gherkin dự thảo không là test Passed/Approved. Không đổi80 yêu cầu/24 OQ/policy/headcount hoặc code. Đề xuất bước 04.05 core user stories/AC để tiến tới thiết kế web; chưa tự thực hiện. |

| DEC-074 | 2026-12-20 | Mở bước 04.05 ngắn gọn cho20 User Stories Customer/Guest web core và AC canonical, dùng FR core/27 UC có thật. AC đặt nguồn chung, story liên kết để tránh lặp; UC được bổ sung trace tới US/AC đã công bố. | BRL chưa có catalogue vẫn Planned, dẫn rule cục bộ UC thay mã giả. Guest policy conditional giữ deny/chờ; không mở fullscope đã hoãn, story staff/backlog/bước 04.06/code hoặc gọi Gherkin là test đã chạy. |

| DEC-075 | 2026-12-20 | Đủ bước 04.05:20 stories khách core Anh-Việt/60 AC canonical (20 positive/20 negative/20 boundary), trace19 FR/17 UC. AC nguồn chung, UC chỉ thêm liên kết; tiếp US-021/AC-061. | BRL Planned theo UC/Rn thật;27 UC definitions/80 yêu cầu/24 OQ/UML không đổi. Khách chỉ request, Manager xử lý nội bộ không chuyển authority cho khách. Chưa40 stories/bước 04.06/code/UI hoặc product tests Passed. |

| DEC-076 | 2026-12-20 | Mở bước 04.06 gọn cho20 stories vận hành từUS-021/AC-061 và Product/Sprint Backlog core, giữ20 stories/60 AC đầu. Backlog ưu tiên theo FR chính và phụ thuộc, sprint chỉ candidate chưa cam kết capacity/ước lượng. | Giữ6 role, Admin technical khác business authority; read handoff khác ghi WorkItem qua action request đúng scope. Chưa BRL canonical/bước 04.07/code hoặc claim Ready/Done sản phẩm. |

| DEC-077 | 2026-12-20 | Đủ bước 04.06:40 stories/120 AC,31 core FR/27 UC; Product Backlog39 Must/1 Should theo FR chính/DAG64 edges, DoR/DoD; Sprint candidate7 stories/7 task đóng hard dependencies. |20 stories/60 AC đầu và source nghiệp vụ/UML/27 UC definitions giữ nguyên. Chưa estimate/capacity/lịch/sprint commitment hoặc product Done/Passed. BRL còn Planned; tiếp bước 04.07 khi được giao, ID mới US-041/AC-121. |

| DEC-078 | 2026-12-20 | Mở bước 04.07 core/gọn: cấp38 BRL có nguồn81 UC/Rn, decision/state models, validation/change log và RTM/Excel. Ưu tiên đầu vào giao diện đẹp, dễ dùng, có hành trình mô phỏng dễ trình bày theo yêu cầu mới. | Giữ40 stories/120 AC và nguồn nghiệp vụ; không tự cấp Screen/API/TC hoặc kết quả. UI direction là đề xuất cho phần thiết kế, chưa dựng web/code trước gate8; kiểm rồi commit/push từng nhóm. |

| DEC-079 | 2026-12-20 | Đủ bước 04.07 core:38 BRL/4 bảng quyết định/8 state/11 cạnh candidate, CR log/validation, RTM103 paths và2 workbook đã reopen/kiểm bằng Microsoft Excel readonly. Đã ghi hướng UI đẹp/dễ dùng và đường trình bày mô phỏng. | Đủ18 loại tài liệu nháp không là fullscope baseline; giữ15 nhánh thiếu BRL trực tiếp, state/policy conditional,24 OQ và downstream Planned/Not Run. Chưa bước 05.01/app/deploy/gate8 hoặc100 TC; nguồn40 stories/120 AC/80 yêu cầu không đổi. |

| DEC-080 | 2026-12-20 | Mở bước 05.01 theo yêu cầu: đặc tả gọn SKU/size guide và Q/R/A/H/I, giữ/xuất/nhả/nhận, cạnh tranh, kiểm kê/điều chỉnh; decision tables và ví dụ biên cho web core. Tái dùng BRL hiện có, thêm refinement có nguồn thay cấp ID trùng. | Không chốt normalization/TTL/authority/ngưỡng cảnh báo khi OQ còn mở; FR-036 cảnh báo đầy đủ vẫn ngoài core. Chưa bước 05.02, Screen/API/TC/app hoặc code trước gate8; kiểm rồi push từng nhóm. |

| DEC-081 | 2026-12-20 | Đủ bước 05.01 core:3 tài liệu DOC-SPEC-087…089, catalogue38 BRL có11 refinement link,2 decision tables/54 tổ hợp,20 fixture số học/guard và6 lịch sử kỳ vọng. Ghi rõ dữ liệu/bảng đo/mọi tình huống mô phỏng, đầu vào UI chọn SKU và lượng dễ hiểu. | Không đổi nguồn80 yêu cầu/27 UC/40 stories/120 AC/RTM/Excel/UML; chưa kiểm database concurrency/rollback/permission/UX hoặc mở FR-036.24 OQ và các policy còn mở giữ nguyên; tiếp bước 05.02 khi được giao, không tự code trước gate8. |

| DEC-082 | 2026-12-20 | Mở bước 05.02 gọn cho trạng thái đơn và tiền mock core; ma trận đủ8×8, giữ11 cạnh bước 04.07 và đề xuất T12 giao trực tiếp/quầy không carrier giả. Tách payment/refund/source/posting, kiểm rule/table/fixture và push từng nhóm. | T12/mốc Pending/Completed/Returned là mô hình đề xuất có guard, chưa baseline/đóng OQ. Không đổi8 state nguồn hoặc phân quyền, không thanh toán thật/bước 05.03/app/code trước gate8. |

| DEC-083 | 2026-12-20 | Đủ bước 05.02 core:3 tài liệu DOC-SPEC-090…092, ma trận64 ô/12 cạnh,6 nhãn nguồn tiền/3 nhãn posting,2 bảng/54 tổ hợp,18 fixture/2 lịch sử trần hoàn kỳ vọng và sơ đồ. Thêm16 refinement link vào38 BRL hiện có, không đổi definitions/UC-Rn. | T12/Pending/Completed/Returned và payment labels là Proposed, chưa policy/enum DB đã duyệt. Giữ24 OQ/nguồn/RTM/Excel/mẫu UML cũ; không phát sinh tiền thật, product Passed, bước 05.03 hoặc code trước gate8. |

| DEC-084 | 2026-12-20 | Mở bước 05.03 gọn cho khuyến mãi và trả hàng core:minimum/cap/basis/hiệu lực/quota/khôi phục, eligibility/nhận kiểm/hàng lỗi/từ chối, decision tables và ví dụ có trace AC. Dùng lại rules tồn/tiền, push từng nhóm sau kiểm. | Core vẫn một mã cấp đơn với tương thích giảm sản phẩm; FR-021 đổi đầy đủ/FR-041 full stacking giữ ngoài core. Không tự chọn thời hạn/phí/rounding/authority hoặc đóng OQ, không bước 05.04/app/code trước gate8. |

| DEC-085 | 2026-12-20 | Đủ bước 05.03 core:3 tài liệu DOC-SPEC-093…095,3 bảng/81 tổ hợp,19 fixture/3 lịch sử quota kỳ vọng/6 trace FR-UC-AC. Thêm7 refinement link vào38 BRL; giữ34 link trên23 rule, không cấp ID trùng. | Full exchange/stacking vẫn ngoài core, policy/thời hạn/ngoại lệ/rounding/phí chưa tự baseline. Giữ24 OQ/80 yêu cầu/40 stories/120 AC/RTM/Excel/UML; chưa product Passed/bước 05.04/code trước gate8. |

| DEC-086 | 2026-12-20 | Mở bước 05.04 gọn cho10 chỉ số báo cáo có công thức/grain/nguồn/filter/mốc/coverage, ví dụ đối chiếu và review rules/trace trước thiết kế. Tách giá trị bán, điều chỉnh và tiền; mốc ghi nhận là proposal có nguồn riêng, không tự lấy Delivered. | Không tự đóng OQ-005 hoặc chọn timezone/cut-off/chuẩn kế toán, không mở dashboard/export/fullscope. Rà tài liệu bị tác động, push từng nhóm sau kiểm; chưa bước 06.01/app/code trước gate8. |

| DEC-087 | 2026-12-20 | Đủ bước 05.04 core:10 metric/2 snapshot mô phỏng,review9 nhóm đủ38 rules/cách xử lý gap,appendix đồng bộ BRD/MVP/SRS/FRD và note PROC-014. Giữ38 BRL version0.5,38 refinement link trên25 rule; không thêm rule trùng hoặc đổi source requirements. | Đủ hồ sơ phân tích Phase5 core để tiếp tục thiết kế có điều kiện, không baseline/gate8. Giữ24 OQ/15 nhánh thiếu BRL trực tiếp,threshold Blocked,fullscope/RTM/Excel/diagrams; chưa bước 06.01/code/DB/report thật/UX/UAT/deploy. |

| DEC-088 | 2026-12-20 | Mở bước 06.01 và tiếp nhận gợi ý MongoDB của người dùng: chọn một ứng dụng Next.js/TypeScript, Node.js + MongoDB Node.js driver, đề xuất Vercel/Atlas; ưu tiên đơn giản, UI đẹp/dễ dùng/đủ core ở bước sau. PostgreSQL/Prisma trong snapshot cũ được thay bằng hướng này, không sửa lịch sử. | Chỉ kiến trúc/context/component/deployment và DFD0/1, chưa schema/API chi tiết/bước 06.02 hoặc app/UI/report query. MongoDB không bỏ invariant: transaction nhiều document cần deployment hỗ trợ, kiểm SKU/quota/intent/replay và quyền server; chưa cài dịch vụ/đóng OQ/gate8. |

| DEC-089 | 2026-12-20 | Đủ bước 06.01 core/review nội bộ: DOC-SPEC-098,4 view kiến trúc +3 trang cùng Level0 +1 Level1 đơn hàng, nguồn JSON/Mermaid và16 SVG/PNG. DFD giữ12 cổng CTX-001,51 luồng Level0/15 cổng cha/18 luồng con cân bằng payload; SRS/README/tracking ghi MongoDB là hướng hiện hành. | Proposed/mô phỏng;6 negative source guards và kiểm source/view không là test app. Giữ nguồn CTX/UML/BPMN/80 yêu cầu/38 BRL/24 OQ/RTM và gap/threshold Blocked. Bước tiếp bước 06.02 thiết kế dữ liệu MongoDB/Class/field dictionary/CRUD, chưa tự thực hiện hoặc code/gate8/deploy. |

| DEC-090 | 2026-12-20 | Mở bước 06.02 dữ liệu MongoDB/Class/field dictionary/CRUD core theo prompt27. Nhúng snapshot/dòng bounded, tách sổ/intent/phiên, khóa business/ref/cardinality/index/validation rõ; BSON long VNĐ/BigInt và policy rounding, không floating point tiền. Map toàn bộ32 thực thể gợi ý/46 khái niệm, giữ fullscope ngoài core. | Chỉ thiết kế, không MongoDB/DDL/migration/seed/report query/API/UI/app hoặc tự bước 06.03. StoreConfig một doc làm guard critical transaction bảo thủ cho một shop, có trade-off contention chưa đo; policy version/nguồn/unknown/approval vẫn cần guard, không tự đóng OQ hoặc hứa hiệu năng. |

| DEC-091 | 2026-12-20 | Đủ bước 06.02 core/review nội bộ: DOC-SPEC-099/100; nguồn24 collection/21 shape/368 định nghĩa field, bridge46 khái niệm/32 thực thể/38 BRL;4 ERD/1 Class Diagram có nguồn và10 SVG/PNG, register79 Ref path và CRUD13 nhóm action. | A3dfa978/B72877b8 đã push riêng/main khớp; kiểm nguồn/view/8 negative guard không là transaction/permission/recovery trên DB Passed. Giữ80 yêu cầu/24 OQ/RTM/BRL/UML-BPMN-CTX-DFD cũ/fullscope/gap/threshold Blocked; bước tiếp bước 06.03 tương tác core theo đúng mẫu, chưa tự thực hiện/code/gate8/deploy. |

| DEC-092 | 2026-12-20 | Mở bước 06.03 gọn cho5 Sequence login/cart/checkout/payment/order-confirmation, Activity/State liên quan và UseCase focused đồng bộ. Giữ1 actor+2 Boundary+1 Control+1 Entity; mọi Activity final/stop ở System. | Entity là aggregate/UoW facade, không một collection ôm mọi dữ liệu; mock adapter/source nằm trong self-call Control với trust boundary được nêu, không thêm lifeline hay quyền callback cho khách. Tái dùng8 state/12 cạnh/38 BRL/6 role; chưa API/UI/app/MongoDB/code/gate8 hoặc tự bước 06.04. |

| DEC-093 | 2026-12-20 | Đủ bước 06.03 core/review nội bộ: DOC-SPEC-101,5 Sequence/127 message, Activity22 node/4 final System, State4 node/5 cạnh canonical và focused6 UC/7 liên kết, nguồn chỉnh sửa/16 SVG-PNG. A0772c41/B4687f0c đã push riêng/main khớp; C review/tracking sau kiểm. | Kiểm source-view/8 negative guard/regression không là product hoặc UML engine Passed. Giữ nguồn nghiệp vụ/MongoDB/kiến trúc/diagrams cũ/24 OQ/RTM/gap/threshold Blocked; tiếp bước 06.04 còn5 Sequence và navigation khi được giao, chưa tự UI/API/DB/code/gate8/deploy. |

| DEC-094 | 2026-12-20 | Mở bước 06.04:5 Sequence vận hành giữ tồn/hủy/trả/hoàn/nhập, hoàn thiện Activity/State/navigation hệ thống để bàn giao UI/UX; giữ đúng mẫu và core. Người dùng bổ sung gắn database diagram, đồng ý tên MODEVA — Fashion Commerce & Store Operations / repository modeva-fashion-commerce, định hướng portfolio Developer Intern và BA Intern. | Giữ đầy đủ scope/nguồn lịch sử, đổi tên không biến tài liệu thành app đã triển khai. Chưa UI/API/database execution hoặc tự bước 06.05; authority/reviewer/unknown/các OQ không tự chốt. Được rename GitHub và đồng bộ nhận diện/link hiện hành, không rewrite history. |

| DEC-095 | 2026-12-20 | Người dùng mở rộng bước 06.04: mỗi chức năng web core phải có Activity/Sequence, đặc biệt thanh toán/thống kê/nhập hàng; mọi Activity chỉ1 kết thúc trong System. Ánh xạ27 UC/31 core FR thành27 cặp mức chức năng, giữ10 Sequence chi tiết; migrate cả hai bản Activity checkout cũ về1 final. | Mỗi Sequence vẫn1 actor+4 BCE; actor minh họa không gộp mọi quyền trong UC. Hình mức chức năng là contract coordinator, không thay Sequence nhiều bước hoặc bật dashboard/export/full exchange/PO/stacking đã hoãn. Kết thúc Activity không đóng nghĩa vụ pending; chưa UI/app/DB. |

| DEC-096 | 2026-12-20 | Đủ bước 06.04 theo steering mở rộng:27 cặp Activity–Sequence/31 core FR +10 Sequence chi tiết, đúng1 System final cho mọi Activity; State8/12 cạnh, navigation27 UC/6 role, database overview gắn README và nhận diện Dev +BA/repository/local mới. A68d6319/B81c1c26/C7a101a1/D0fba053 đã push/main khớp. | Ưu tiên bàn giao bước 07.01 UI/UX theo yêu cầu sớm tới giao diện; bước 06.05/06 API vẫn Planned/cần làm trước gate-code, không tự xóa hoặc gọi toàn Phase6 xong. Giữ nguồn/quyền/OQ/RTM/gap, mock/Proposed và product tests Not Run; chưa tự UI/API/app/DB/deploy. |

| DEC-097 | 2026-12-20 | Mở bước 07.01 theo yêu cầu: UX foundation/Persona-Journey refinement/IA/screen register và Design System trắng-đen-kem/nhận diện SVG gốc. Chọn Be Vietnam Pro cho UI/tiền, Lora cho display;4 font file self-host/OFL và component gallery HTML cục bộ. | API bước 06.05/06 vẫn Planned, phần này là concept/Draft theo steering trước, không giả prerequisite/gate đã đạt. Gallery không app hoặc mockup toàn màn; không gọi API/DB/ghi tiền-kho. Ngưỡng accessibility là mục tiêu/kiểm artifact có phạm vi, không conformance toàn sản phẩm. |

| DEC-098 | 2026-12-20 | Đủ bước 07.01 foundation/review nội bộ: DOC-SPEC-104…107, logoSVG/token/18 component/4 font+OFL và gallery browser QA;44 Screen ID Proposed phân bổ27 UC/31 core FR,6 persona/3 journey refine, IA/3 flow views nguồn chỉnh sửa. A bb9e5f6/B30436ef đã push/main khớp; C tracking sau kiểm. | Không44 màn đã dựng hoặc per-AC validation/RTM baseline; wireframe/mockup bước 07.02 Planned. API bước 06.05/06 vẫn Planned cần trước gate/code. Giữ nghiệp vụ/quyền/schema/diagram/24 OQ/gap/NFR Blocked; gallery/token checks không full WCAG/user UX/product/UAT Passed, chưa app/API/DB/deploy. |

| DEC-099 | 2026-12-20 | Mở bước 07.02 cho6 màn core SCR-001/002/003/008/009/010. Dùng2 entry HTML low/high chung renderer, Design System hiện hành, ảnh AI tạo riêng có prompt/nguồn/nhãn; full wishlist/collection/media manager giữ Planned theo core đã hoãn. | Prototype chỉ tác vụ trên fixture/DOM, chưa API/DB/auth hoặc code ứng dụng. Email/password và input bounds là concept, không chốt OQ/provider/proof/TTL. Không fake đăng ký/đăng nhập/lưu địa chỉ/thêm giỏ thành công. |

| DEC-100 | 2026-12-20 | Đủ đầu ra core/review bước 07.02:6 low/high responsive, DOC-SPEC-108…114,21 Screen–AC links/18 AC có mức Partial-UI/Deferred-server,40 screenshot Chrome/60 layout/96 render states. A ac87a5d đã push riêng/main khớp; B README/review/tracking sau kiểm. |38 màn khác Planned; mọi implementation Not Started/product Test Not Run. API bước 06.05/06/gate8, ownership/revocation/transactions/race/usability/UAT/deploy chưa chạy. Giữ nguồn nghiệp vụ/quyền/MongoDB/UML cũ và24 OQ/gap/NFR Blocked. Dừng sau bước 07.02, không tự bước 07.03. |

| DEC-101 | 2026-12-21 | Mở bước 07.03 cho14 customer/shared Screen IDs, kế thừa Design System/ảnh AI gốc, cùng2 entry fidelity và native dialog. Fixture riêng cho cart733k/683k,3 đơn A450k/B274k/COD350k và case chờ kiểm; mọi giá/nguồn/thời gian đều mô phỏng. | Chỉ draft/preview, không app/auth/transaction. Phiên/nguồn tiền/actual receipt/approval không được suy từ UI. Staff fields của SCR-015/016/017, wishlist/full exchange/review/collection/media vẫn Planned. |

| DEC-102 | 2026-12-21 | Đủ thiết kế core/review bước 07.03: DOC-SPEC-115…130,14 spec/94 ảnh,59 partial links; cộng bước 07.02 có20/44 customer/shared screen và coverage20 customer stories/60 AC. A8979b60 đã push/main khớp; B nối các prototype/README/review/tracking sau kiểm. | Không AC sản phẩm Passed, backend/gate8/sign-off.24 vận hành và staff-specific views còn Planned;24 OQ/RTM rule gaps/NFR Blocked không đổi. API bước 06.05/06 cần trước code; dừng bước 07.03, không tự bước 07.04. |

| DEC-103 | 2026-12-21 | Mở bước 07.04 theo core cho SCR-025…030/038…041, giữ Design System/ảnhAI gốc; workspace kỹ thuật tách thao tác nghiệp vụ bằng actor/action/field scope. Actual/expected, Q/R/H/I, receive/qualify, count-movement và request/approve/apply tách trong bản mẫu. | Tất cả dữ liệu/quyền/source là mô phỏng; C đủ chỉ scenario Given, không đóng OQ hoặc server grant. Không NCC/PO/alerts/full media hoặc CRUD toànkhách; own profile đã có, assigned intake ở SCR-019 chờ bước 07.05. |

| DEC-104 | 2026-12-21 | Đủ đầu ra core/review bước 07.04: DOC-SPEC-131…142,10 low/high screens/72 ảnh,30 partial links/18 AC,100 layout/160 state/120 role/66 scenario renders. A f0f09a1 push riêng/main khớp; B README/review/tracking sau kiểm. |30/44 IDs Designed-Draft,14 màn và staff-specific views còn lại Planned; mọi implementation/auth/DB/UAT Not Run. Giữ canonical nguồn/quyền/MongoDB/UML/24 OQ/gaps/NFR Blocked. API bước 06.05/06/gate8 trước code; dừng bước 07.04, không tự bước 07.05. |

| DEC-105 |2026-12-21|bước 07.05 hoàn thiện14IDs còn lại và3staff views15/16/17, một spec cho mỗi ID; SCR-017 bổ sung allocation dispute.investigate/conclude từ quyền canonical hiện có. Hub44IDs, không đổi6roles/8orderstates/UML/schema/grants.|Projection UI và ca Given authority, không cấp quyền hoặc state/policy mới. Full-scope đã hoãn giữ rõ.|

| DEC-106 |2026-12-21|Đủ artifact core bước 07.05: DOC-SPEC-143…158,110ảnh/22functional checks; hợp173links/120AC có lý do thiết kế. RTM/Excel Screen support80/103paths,23Planned gồm13corepaths; không blanket join/Passed. A [7f15144](https://github.com/conghung1234/modeva-fashion-commerce/commit/7f15144b8c1b02211706e20a7cce06025ede0226) đã push/main khớp; B bàn giao sau kiểm.|Chưa API bước 06.05/06/gate8/app/DB/UAT/deploy;24OQ/15BRLgap/11FR/NFRBlocked giữ nguyên. Tiếp bước 08.01 khi được giao, phải đánh giá missing prerequisites.|

| DEC-107 |2026-12-21|bước 08.01 đã review12checklist/68MustHave; GateBlocked, chưaReadyforDevelopment.7nhóm rework và24OQtriage có exitcriteria.37source/document/designchecksPassed không là37producttests hoặc khách hàng duyệt.|Không tự làm bù toànP06-05/06, khôngP09-01/code. Tiếp APIcore/decisionpack/trace rồi chạy lạigate; không đòi testDB/UAT chạy trướcimplementation.|

| DEC-108 |2026-12-21|Sửa chữ FRD020 để H→Q là kiểm đạt có nguồn thay“qua011”; validation bước 04.07 ghi snapshot và nguồn hiện hành. NhómA [5a55f8d](https://github.com/conghung1234/modeva-fashion-commerce/commit/5a55f8dcae36c761ce8477ce220f6840f1a22341) đãpush/mainkhớp; nhómB README/tracking/review saukiểm.|Không đổiCSV/38BRL/27UC/40US/120AC/accesspolicy/Mongo/UML/RTMworkbook/24OQ; không giả định nghiệp vụ mới hoặcpolicyapproval. Hồ sơgateDOC-SPEC-159/CTRL-REVIEW-036, phần tiếpAPIcore.|

| DEC-109 |2026-12-21|bước 06.05 chốt10SIM-FND-1 decisions cho contract: identity/library-managed session/password, CSRF/throttle, conditional authority, DTO/bounds/money, field projection/source kho/version/idempotency.|Mô phỏng có version, khôngproduction approval hoặc đóngtoànOQ.24collections/368fields giữ; operations.kind thêmprofile/stock_document. NhómA [3489b96](https://github.com/conghung1234/modeva-fashion-commerce/commit/3489b96c2353e579e4d8eb948897d0e17e93924c) đãpush/mainkhớp.|

| DEC-110 |2026-12-21|55API/106schemas/281exactlinks,13valid+23invalid schemasamples,27source/design regression groups; RTM23/103paths có API foundation/12FR, remainingPlanned. NhómB [caf58a6](https://github.com/conghung1234/modeva-fashion-commerce/commit/caf58a619220c3b6c43b7c3547911c9c401d4194) đãpush/mainkhớp; nhómCREADME/review/tracking saukiểm.|Chưa APIruntime/authz/DB/UAT/deploy; gateP08 cũ làsnapshotBlocked/inputđãđổi. DừngP06-05, tiếpP06-06 corecontracts/review rồiP08 mới, khôngP09/code.|

| DEC-111 |2026-12-21|bước 06.06 chốt12SIM-COM-1 decisions cho giao dịch core và targets NFR mô phỏng; thêm2kind registry purchase_request/promotion, giữ24collections/368fields. A[0fae842](https://github.com/conghung1234/modeva-fashion-commerce/commit/0fae842) đã push riêng.|Không merchant approval, không đóng24OQ, không chạy DB/load/restore hoặc cấp quyền doanh nghiệp thật.|

| DEC-112 |2026-12-21|Đủ contract/review bước 06.06: thêm55API, tổng110/194schemas/863exactlinks,review15loại/44Screen bridges, RTM83/103paths có API trên31FR; Excel saved/reopened. B[5d71ba3](https://github.com/conghung1234/modeva-fashion-commerce/commit/5d71ba3faff84c95e8a73e91e5c1516b6ce681bf) đãpush/mainkhớp; Cbàn giao saukiểm.|20API paths Planned/15BRLgap/13coreScreen-gap giữ thật; đây là design-only, không120AC Passed. Tiếp review lạiP08-01, chưa Ready/bước 09/app/APIruntime/authz/DB/UAT/deploy.|

| DEC-113 |2026-12-21|Review lạiP08: BRL039/UC015-R4, rule mappings/SRS và SIM-GATE-1 acceptance basis/17path dispositions; bổ sungAPI111/112 cho hai read DTO thiếu. A[e8fb83b](https://github.com/conghung1234/modeva-fashion-commerce/commit/e8fb83b0765deeafaab29d744167e93d69716fb3) đãpush riêng.|Giữ31coreFR/27UC/40US/120AC/6role/8state12edges/24collections368fields; không nhận Planned dependency là implemented hoặc xóa yêu cầu ngoài core.|

| DEC-114 |2026-12-21|GateReadyforDevelopment cho core mô phỏng:12checklist/7finding closure/68Must criteria theo tầng;42commands Passed/997input hashes staged. Lần đầu3UI docs stale giữBlocked, sửa views và rerun. B[a399476](https://github.com/conghung1234/modeva-fashion-commerce/commit/a399476192282068a63c77807a7f0644837af5eb) đãpush/mainkhớp;C bàn giao saukiểm.|Không business approval/product runtime/UATPassed,24OQ nguồn giữ trạng thái với disposition theo scope. Chưa bước 09/app, bước tiếp bước 09.01 chỉ khi được giao; MongoDB thay templateSQL cũ.|

| DEC-115 |2026-12-21|bước 09.01 hiện thực Next.js/TypeScript/Node24/MongoDB driver, giữ Design System, local Docker replica set; schema/index24collections và seed tối thiểu chạy thật. ADR167/LOCAL_SETUP168; A[8c37cc1](https://github.com/conghung1234/modeva-fashion-commerce/commit/8c37cc150e3b7b0112156820a2ade7ee773ff698) đãpush.|Đúng scope foundation: không auth/business APIs/cart/POS/money/report/deploy; dữ liệu/ảnh/giá mô phỏng, không seed credential hoặc tổng datasetfull.|

| DEC-116 |2026-12-21|17unit/6MongoIntegration/4browser actual Passed; lint/typecheck/build/peer/auditprod qua;61source hashes/4ảnh runtime có receipts, CI workflow. B[aaf6da1](https://github.com/conghung1234/modeva-fashion-commerce/commit/aaf6da11e314f3e8044049f2729ec78fa8c37c04) đãpush/mainkhớp; Cbàn giao saukiểm.|Health503/no-fallback/recovery được kiểm khi tắt DB thật; migration/seed bảo toàn/không reset. Gate42checks là design evidence riêng, không UAT/commerce tests. DừngP09-01, tiếp bước 09.02 khi được giao.|

| DEC-117 |2026-12-21|bước 09.02 hiện thực auth/session/profile/address/staff/grants và assigned contacts theo SIM-FND-1; authority binding trong schema hiện có, iron-session9.1.1/argon2 0.45.3. A[d172bcd](https://github.com/conghung1234/modeva-fashion-commerce/commit/d172bcd4e2d9077bb5b83da457fbacd64775f77a) đã push.|Admin chỉ technical, Guest không account; staff mới locked, proof/credentials mô phỏng qua CLI local, không shared password/secret trên Git. Chưa OTP/reset/MFA/email service hoặc production trusted-IP adapter.|

| DEC-118 |2026-12-21|UI MODEVA/6roles,30unit/22Mongo/14browser Passed,100source hashes/11ảnh runtime và CI mới. B[a6cace7](https://github.com/conghung1234/modeva-fashion-commerce/commit/a6cace77ce722c4e030c9eca23f5790d32adc8f7) đã push; C README/tracking/review/CI receipt sau kiểm.|18route-method pairs theo scope, API047 chỉ profile/grant; không112API/120AC hoàn tất. Giữ316ảnh thiết kế/bước 09.01 snapshots, authority data toàn mô phỏng. Chưa bước 09.03/corecommerce/UAT/load/restore/deploy.|


| DEC-119 |2026-12-21|Người dùng giao bước 09.03 (gõ bước 90.03); tiếp catalogue/SKU/discovery từ master/backlog/contracts hiện hành, không tìm thấy prompt con nguyên văn. Giữ stack/quyền/Design System và schema0001.|Không tự tạo tồn/giữ hàng từ catalogue; Warehouse proposal khác Manager master; policy text immutable và không thay business rule engine.|

| DEC-120 |2026-12-21|Kiểm runtime và evidence mới nằm bước 09.03; snapshots bước 09.01/bước 09.02 và316ảnh thiết kế giữ nguyên. bước 09.04 kho nhập/kiểm nhận là đề xuất kế tiếp theo dependency.|Chỉ chốt Passed theo pnpm verify:catalogue hoàn tất; không gọi catalogue là hoàn thành toànMVP/UAT/deploy hoặc Phase10.|

bước 09.03 evidence chốt:33unit/35Mongo/22browser,116hashes/18ảnh; CI codeA2f3ae04 và codeB0b81482 đều success. Bản sửa pagination có test hơn20mẫu trong DBtest riêng, không tăng seed demo thật.


| DEC-121 |2026-12-21|Người dùng giao bước 09.04 đọc tồn/nhập/kiểm nhận core theo contract; giữ schema0001/24collections, stack, six-role policy và Design System. A a41932a backend đã kiểm/push.|Nhập thường có source, dự kiến/physical/đạt/cáchly tách; I nguồn NCC+SKU tổng qua các đợt; ngoại lệ giữ chờ, không tự mở quyền approve.|

| DEC-122 |2026-12-21|B f27fcd4 UI, tests/CI/receipts và siết opening no-observation, DTO null thật, stock read action trước object;37unit/48Mongo/30browser Passed.|Opening0 là explicit verified-empty simulation, không baseline giả cho seed, không reset history. Test stock namespace/receipt ownership riêng;128hashes/22ảnh bước 09.04, giữ snapshots cũ. CI cuối theo API/receipt thực; chưa toàn UAT/deploy.|

bước 09.04 runtime contract: bản sửa8a2c913 trả đúng OperationView cho stock mutation/recovery; không trộn snapshot phiếu vào operation DTO. Browser kiểm keys/nullability và toàn verify37/48/30 chạy lại Passed. CI code B đã success; CI code C8a2c913 cũng success (run50752217601), receipt API thực ở docs/09-development/evidence/p09-04/ci.json.

| DEC-123 |2026-12-21|Người dùng giao bước 09.05 kiểm kê và đề nghị–duyệt–áp điều chỉnh; giữ server snapshots, observation gốc, bridge nguồn đầy đủ và stack/schema/Design System hiện hành. A0ad3539 đã kiểm/push.|Không giải quyết unknown opening bằng0; delta không tính lại như direct-set sau drift. Manager khác requester và counter theo personKey/evidence; không đủ reviewer thì giữ chờ, không tăng headcount/account giả.|

| DEC-124 |2026-12-21|Apply chỉ assigned executor, current proofs/authority/grants và approved stock version; đổi tồn cần reapproval, audit giữ Approval trước/sau. Ba669297 UI/browser/runner/evidence đã kiểm/push riêng.|40unit/64Mongo/38browser Passed,138hashes/26ảnh;5route-method pairs mới/tổng54business+2health. Chốt CI đúng code cuối, giữ snapshots cũ; chưa fullUAT/deploy, không tự mở pha thương mại.|

bước 09.05 CI code Ba669297 đã success trên Ubuntu/Chromium (run50791755890); receipt xác minh đúng head_sha tại docs/09-development/evidence/p09-05/ci.json. Nhóm C chỉ README/tracking/review/receipt bàn giao, không đổi nguồn ứng dụng đã kiểm.

| DEC-125 |2026-12-21|Người dùng giao bước 09.06 giỏ/quote, test/CI và push từng nhóm; A bfde6ab backend đã kiểm/push. Giữ owner/cart context riêng, không auto-merge hoặc Guest user giả, current grants và DB expiry.|Quote5phút không giữ SKU/quota/thu tiền; chưa checkout. Cookie/proof/PII không công khai; bootstrap commerce local additive/no-reset, không cấp tồn/quyền hoặc reset usage.|

| DEC-126 |2026-12-21|B fdef53f UI/runner/receipts và refinement effectivity/CartView đã kiểm/push riêng:44unit/81Mongo/50browser Passed,154hashes/29ảnh. Giá/phí/discount tại server, integer half-up/cap/allocation và explicit coupon outcomes.|Thêm6business route-method pairs/tổng60+2health;062 chỉ cart, SCR005 preview. CI chốt theo SHA cuối, không A thay B; giữ snapshots cũ, không nhận fullUAT/deploy hoặc toàn112API.|

bước 09.06 CI code Bfdef53f đã success trên Ubuntu/Chromium (run50795901327); receipt xác minh đúng head_sha tại docs/09-development/evidence/p09-06/ci.json. Nhóm C chỉ README/tracking/review/receipt bàn giao, không đổi nguồn app đã kiểm.

| DEC-127 |2026-12-21|Người dùng giao bước 09.07 checkout nguyên tử/Pending, tests/CI/push từng phần. A4504046 đã kiểm/push; giữ schema/stack/Design System và all-capabilities trước replay.|Một transaction cho request/order/revision/R/quota/registry/audit; cart close + quote consume chống đổi key/quote tạo hai đơn. Cash chỉ POS, sửa web preview cũ; không tự payment/Confirmed/giao hoặc reset kho.|

| DEC-128 |2026-12-21|Guest order proof riêng/check DB expiry, own history/detail và lookup đúng purpose; UI giữ non-secret intent qua reload và khóa pending/unknown. Chốt B/CI theo source cuối, C chỉ tài liệu bàn giao.|Không union cart/order proof để đọc PII, không staff/stale fallback; hold online15phút/COD2giờ cần review có quyền, không TTL/GET nhả R/quota.63business+2health trong scope, không full112API/UAT/deploy.|

bước 09.07 B0ba0760 đã kiểm/push riêng:46unit/101Mongo/64browser Passed,169source hashes/34ảnh thực; UI source và mixed-proof lookup cùng receipt cuối. CI code B đã success trên Ubuntu/Chromium (run50802990498), receipt xác minh head_sha0ba0760; không dùng CI A thay kết quả. Nhóm C chỉ README/tracking/review/CI receipt bàn giao, hash theo Git log.

| DEC-129 |2026-12-21|Người dùng giao bước 09.08 online mock, tests/CI/push từng nhóm. Durable intent trước adapter; own Pending/online only, due/revision từ server, nguồn bearer riêng không client authority.|Receipt và posting tách transaction; unknown giữ cùng intent, semantic economic dedup, late/extra capture đối soát, không tự Confirmed/giao/refund/nhả tồn. API staff/COD/POS/refund modes chưa triển khai.|

| DEC-130 |2026-12-21|UI lưu non-secret payment hint trước POST và recover cùng ý định qua reload; API065/066/105 payment mode, lookup062 theo quyền gốc. Mất receipt no-effect/posting proof trả unknown/null và chặn ý định mới; hai capture cùng amount giữ hai effects.|B chốt UI/HTTP/DB/race/fault/authorization/evidence trên source cuối; chỉ công nhận CI đúng SHA cuối. Ba route-method pairs mới/tổng66non-health+2health, đa mode vẫn partial. C chốt README/tracking/bàn giao, không tự sang bước 09.09.|

Rà sau B679a8af bổ sung C: giữ đúng operation ID/version gốc khi mất ACK commit của new/replay payment hoặc checkout, không tham chiếu ID sinh cho lần replay. Test commit Mongo thật rồi giả lập error label ở caller, kiểm không thêm payment/posting/order/hold. Chốt CI code C và receipt mới; D chỉ tài liệu bàn giao, không dùng CI B thay C hoặc coi test này là failover thực tế.

bước 09.08 A a39971f/B679a8af/C29cb050 đã push riêng sau kiểm; 48unit/122Mongo/78browser Passed, 183source hashes/40ảnh. CI code C success run50810705124, receipt xác minh head_sha29cb05005bc9f10844eaf9c3c32569b7c4f15318; D chỉ tài liệu bàn giao, không đổi app source đã kiểm.

| DEC-131 |2026-12-21|Người dùng giao bước 09.09 tiếp nhận/phân công và xác nhận–xử lý đơn, tests/CI/push từng nhóm. Dùng handoff request API078 sẵn có để cập nhật request/đơn cùng transaction, queue074/106 và T01/T02.|Không thêm API/state/schema, assignee giả hoặc Admin business bypass. Manager C phải explicit local simulated delegation đúng policy/user/identity; một scope hoàn chỉnh, không union Sales action với Manager read. Không tự physical fulfillment/capture/recognition.|

| DEC-132 |2026-12-21|UI queue/receiver/review và durable hint refs/binding/codes, không PII/secret/free text. Original purpose/current scope kiểm cả lookup/replay; người giao mất scope sau handoff.|B đã kiểm50unit/146Mongo/90browser,197hashes/46ảnh với full regression/peers/audit. Chốt CI đúng SHA B trước C tài liệu; không nhận physical fulfillment/fullUAT/deploy. Local policy và delegation Manager explicit đã áp, cần đăng nhập lại. |

bước 09.09 A b1814ea/B 2bcd05f đã kiểm/push riêng: 50unit/146Mongo/90browser, 197hashes/46ảnh. CI mã cuối success run50820530064, head_sha2bcd05f8d46cbcf4e908f62808e5f2d54b3224c8. C chỉ tài liệu/bằng chứng bàn giao; không đổi source đã kiểm.

## Quyết định bước 09.10 và tham khảo

| ID | Ngày | Quyết định | Cơ sở và hệ quả |
|---|---|---|---|
| DEC-133 | 2026-12-21 | Áp dụng4mục tiêu tham khảo cho toàn project, giữ phần hoàn chỉnh và nguồn canonical. | Thêm SRS generated reading map, implementation contract, case study và review protocol;42checks thiết kế Passed. Không thấy bản02-schema/03-api/SaaS trong nguồn local nên không giả đã đọc. |
| DEC-134 | 2026-12-21 | bước 09.10 pack và physical handoff có nguồn độc lập, conditional authority riêng, Q/R once. | ADR185/guide186; Warehouse assigned fulfillment DTO; nguồn may-left tăng order version, không issue; T03/T12 cùng cancel fence; 52 unit / 157 Mongo / 98 browser, exact CI 4a7fc4e success. |

## Quyết định bước 09.11

| ID | Ngày | Quyết định | Cơ sở và hệ quả |
|---|---|---|---|
| DEC-135 | 2026-12-22 | Mở shipment source mode105 và T04 có nguồn, policy/bearer/audience carrier riêng. | ADR191/guide192; current physical/issue proof, source timestamp, transport/effect dedup, unknown/late/failure giữ lịch sử. Không tác động kho/tiền/COD/recognition/reporting. |
| DEC-136 | 2026-12-22 | Giữ customer claim và carrier claim riêng qua API072/073, current own/Sales-assigned purpose. | Một case mở/order, version/replay/audit; UI hint chỉ refs/codes/binding, no PII/secret; investigation/conclusion/C authority để bước sau. 54 unit / 169 Mongo / 106 browser, CI 4914b4b success. |

## Quyết định bước 09.12

| ID | Ngày | Quyết định | Cơ sở và hệ quả |
|---|---|---|---|
| DEC-137 | 2026-12-22 | Điều tra và kết luận là hai purpose; C riêng role/identity-bound, không default Admin/Manager business bypass. | ADR193/guide194; Sales assigned W, Manager investigate C, both conclude C, one complete active grant/proof, old session invalidated after explicit offline delegation. |
| DEC-138 | 2026-12-22 | Kết luận chỉ dựa latest finding/current source và proof; nguồn material mới invalidates/reopens latest case, giữ lịch sử. | Root original claim immutable, child actions append-only, source refresh audit, no economic/order stage effects. 56 unit / 182 Mongo / 114 browser, CI 5858ba1 success; current source/evidence version checked before write and current scope before replay. |

## Quyết định bước 09.13

| ID | Ngày | Quyết định | Căn cứ và hệ quả |
|---|---|---|---|
| DEC-139 | 2026-12-22 | COD obligation, independent source receipt và posting là ba vai trò dữ liệu;097 không tự tạo trusted money. | ADR195/guide196; current identity/role-bound C, consent/assignment/physical proof, null vẫn unknown. Pending obligation đúng nguồn được xử lý/bàn giao; actual/unknown money không bypass. |
| DEC-140 | 2026-12-22 | C là collected gross memo, shop cash-in là settled net, fee đã là thành phần; canonical economic identity và asOf đọc riêng. | Không gross+net hoặc net−fee lần hai; true equal effects giữ riêng, alias một effect. 59 unit / 200 Mongo / 123 browser, CI4c3b397 success; chưa production/full UAT/recognition/refund acceptance. |

## Quyết định bước 09.14

| ID | Ngày | Quyết định | Căn cứ và hệ quả |
|---|---|---|---|
| DEC-141 | 2026-12-22 | Recognition tại first sourced Delivered, độc lập money/T05, giữ revision/occurredAt và observed operation recordedAt. | SIM-COM-10/ADR197; T04/T12 cùng transaction, source replay/GET không backfill; CLI lịch sử từng đơn không hồi thời điểm nhập hoặc đổi snapshot. Không phải triển khai report10metrics. |
| DEC-142 | 2026-12-22 | T05 là action riêng có current role/identity/purpose/assignment/version và nguồn tiền/work đủ, không tự theo ngày hoặc Delivered. | SIM-COM-04/API082/guide198; COD known gross/fee/net, no open disputes/returns/refunds/source work. Completed giữ hậu mãi/nguồn muộn; 59 unit / 218 Mongo / 132 browser, exact CIb36b284 success. |

## Quyết định bước 09.15

| ID | Ngày | Quyết định | Căn cứ và hệ quả |
|---|---|---|---|
| DEC-143 | 2026-12-22 | Tách request W/own, source độc lập và assessment C, chỉ hủy trước bàn giao có positive current custody/money known; nhả R không tăng Q. | API067/086/SIM-COM-08/ADR199; actual physical/issue/unknown/ACK giữ needs_review, durable stop intent và API105 audience riêng. Known paid giữ liability, không tự refund; common transaction fence/audit rollback/lost ACK/current scope. |
| DEC-144 | 2026-12-22 | Hoàn lượt mã là Manager C riêng, chỉ cancellation before-handoff xác định chưa thu và usage/counter còn đúng. | API096/SIM-COM-03/guide200; giữ quota khi request/cancel, Sales không restore, counter/version/quotaRevision và restoreOperationId chống trả hai lần. 59 unit / 238 Mongo / 142 browser, exact CI bbd3dfb success; chưa return/refund/production acceptance. |

## Quyết định bước 09.16

| ID | Ngày | Quyết định | Căn cứ và hệ quả |
|---|---|---|---|
| DEC-145 | 2026-12-22 | Request trả, physical receiving/inspection, eligibility, commercial return và cash refund giữ trigger/authority/source riêng. | SIM-COM-04/08/10, ADR201; Warehouse không eligibility/tiền, H không mất quyền hoàn; partial/all-source T09/T10/T11, original line budget/recognition/history giữ nguyên. |
| DEC-146 | 2026-12-22 | Refund có internal maker và reviewer khác personKey, live C−Rf−P cùng entitlement/source-request cap tại execute; persist P/original intent trước adapter. | SIM-COM-09/11, guide202; source receipt và posting riêng, unknown giữ P/no-effect mới release, economic aliases không trả hai lần, Sales budget fields unavailable. 59 unit / 264 Mongo / 154 browser, exact CI57d77ae success; chưa production/full UAT/report acceptance. |
