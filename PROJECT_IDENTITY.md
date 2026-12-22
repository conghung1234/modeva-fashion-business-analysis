# MODEVA — Fashion Commerce & Store Operations

**Hiện hành: bước 09.16 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Có yêu cầu trả theo dòng, chứng từ thực nhận/kiểm hàng, Manager xét điều kiện riêng và T09/T10/T11 theo nguồn. Hàng đạt kiểm vào Q, cách ly vào H; hàng ở H vẫn có thể đủ quyền hoàn do lỗi. Commercial reduce theo line snapshot tách cash refund. Đề nghị khách, staff maker, reviewer khác personKey, nhận thực hiện giữ P, nguồn xác nhận và ghi sổ hoàn là các bước riêng. Unknown/source-confirmed-posting-unknown giữ P; chỉ proof no-effect mới release, posting đủ mới P→Rf một lần.

[Hướng dẫn bước 09.16](docs/09-development/AFTERSALES_GUIDE.md) · [ADR201](docs/09-development/ADR-016-SOURCED-RETURNS-REFUNDS.md) · [Review055](docs/project-control/REVIEW_P09_16.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Full `pnpm verify:aftersales` trên CI Ubuntu/Chromium Passed **59 unit / 264 Mongo / 154 browser**, lint/typecheck/build/peers/audit production dependencies; [receipt](docs/09-development/evidence/p09-16/validation.json) có 292 source hashes / 89 runtime screenshots. [CI đúng application commit 57d77ae success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005), [CI receipt](docs/09-development/evidence/p09-16/ci.json). `pnpm verify:aftersales-evidence` kiểm freshness riêng. Backend5a9a1ca/UI-runner 57d77ae kiểm/push từng phần; commit chốt chỉ docs/evidence.

Đã áp dụng tham khảo phù hợp vào schema/reference/transaction, SRS preconditions/alternative flows, phản biện và consumer field scope; giữ phần đã đủ. Budget kiểm live C−Rf−P cùng entitlement dòng/case/source-request để chặn split bypass. Sales chỉ metadata/maker trong assignment, không C/Rf/P; Warehouse chỉ physical; owner chỉ hồ sơ mình. COD gross/phí/net giữ nguồn riêng khi refund. Original consent/recognition/history không bị viết lại. Recovery hint chỉ mã/enum/qty/amount/refs, persist trước POST; mất phản hồi sau state đổi vẫn tra original intent, storage lỗi chưa dispatch.

Local đã cài policy/adapter server additive, không grants/order/source/tiền/tồn/quota reset; cần restart app để nhận env và explicit Manager delegation + đăng nhập lại.12 API methods mới trong scope:038/068…071/087…092/112, cùng các mode stock/062/066/105 mở rộng; tổng97 business route-method pairs +2 health,112 design APIs/120 AC vẫn partial. Giữ6roles/24collections/368fields/migration0001/stack/Design System/prompt/reference/design/evidence cũ.

Chưa full exchange, general commercial amendments/reversal, report10metrics, production bank/carrier/POS/social/full UAT/load/restore/deploy hoặc merchant sign-off. bước 09.17 mới đề xuất báo cáo theo nguồn/10metrics sau rà contract/phụ thuộc khi được giao; chưa thực hiện/chưa tìm thấy prompt con nguyên văn. Next IDs DOC-SPEC-203 / DEC-147 / CTRL-REVIEW-056.

## Lịch sử đến bước 09.15 / earlier snapshot

**Hiện hành: bước 09.15 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Đã có yêu cầu hủy riêng với quyết định C theo nguồn. T06/T07/T08 chỉ nhả R còn giữ khi nguồn lưu ký hiện hành xác nhận chưa bàn giao và tiền đã rõ; Q, consent/revision và khoản đã thu giữ nguyên. ACK, nguồn unknown hoặc actual physical handoff không đủ để ép Cancelled. Hàng có thể đã rời shop giữ ý định chặn giao/đối soát theo hồ sơ gốc. Hoàn lượt mã là hành động Manager C riêng khi đủ nguồn chưa thu.

[Hướng dẫn bước 09.15](docs/09-development/CANCELLATION_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-015-SOURCED-CANCELLATION.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_15.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:cancellations` trên CI Ubuntu/Chromium Passed **59 unit / 238 Mongo / 142 browser**, cùng lint/typecheck/build/peers/audit production dependencies. [Receipt](docs/09-development/evidence/p09-15/validation.json) có 270 source hashes / 79 runtime screenshots; [CI đúng commit bbd3dfb thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765), [receipt CI](docs/09-development/evidence/p09-15/ci.json). `pnpm verify:cancellations-evidence` kiểm độ khớp nguồn/ảnh. Backend ced5857, UI/runner d21b85e và bản sửa nguồn muộn bbd3dfb đã kiểm và push riêng; commit chốt chỉ tài liệu/bằng chứng.

Local đã cài policy và cấu hình adapter server, không cấp C, không tạo order/source hoặc reset tiền/tồn/quota. Manager/Sales cần delegation bước 15 riêng và đăng nhập lại; Sales chỉ assess assigned, Manager có restore C riêng. API067/086/096 mới trong scope, API105 mở mode stop với audience/bearer độc lập; API062 giữ lookup đúng owner/purpose/current scope. Tổng85 route-method nghiệp vụ +2 health,112 API thiết kế/120 AC vẫn partial. Giữ6 vai trò/24 collection/368 field/migration0001/stack/Design System và nguồn cũ.

Áp dụng tham khảo vào contract/resource version, SRS preconditions/alternative flows, counterexamples và portfolio trace-to-evidence; giữ phần đã đủ. Chưa multi-revision amendments, return/refund execution, carrier/bank/POS/social thật,10metrics/report APIs, full UAT/load/restore/deploy. bước 09.16 mới đề xuất lát cắt trả hàng/hoàn tiền có nguồn sau rà hợp đồng/phụ thuộc khi được giao; chưa thực hiện, chưa tìm thấy prompt con nguyên văn. Next IDs DOC-SPEC-201 / DEC-145 / CTRL-REVIEW-055.

## Lịch sử đến bước 09.14 / earlier snapshot

**Hiện hành: bước 09.14 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Đã có ghi nhận bán tại first Delivered có nguồn T04/T12, độc lập tiền, giữ thời điểm giao và phiên bản gốc. T05 hoàn tất là hành động riêng: Sales đúng assignment hoặc Manager có ủy quyền bước 14, tiền/đối soát đủ và không còn việc chưa rõ. Completed giữ hồ sơ ghi nhận; nguồn muộn hoặc phản ánh sau hoàn tất tiếp tục được lưu và xử lý riêng.

[Hướng dẫn bước 09.14](docs/09-development/COMPLETION_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-014-SOURCED-COMPLETION.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_14.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:completion` trên CI Ubuntu/Chromium Passed **59 unit / 218 Mongo / 132 browser**, cùng lint/typecheck/build/peers/audit production dependencies. [Receipt](docs/09-development/evidence/p09-14/validation.json) có 256 source hashes / 72 runtime screenshots; [CI đúng commit b36b284 thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50953893757), [receipt CI](docs/09-development/evidence/p09-14/ci.json). `pnpm verify:completion-evidence` kiểm độ khớp nguồn/ảnh. Backend 8324a46 và UI/runner b36b284 đã kiểm và push riêng; commit chốt chỉ tài liệu/bằng chứng.

Local đã chạy `pnpm completion:bootstrap`: chỉ policy/binding/audit, không grants/backfill/order/tiền/tồn/reset. Manager cần C hoàn tất riêng và đăng nhập lại; đơn Delivered cũ cần CLI rà nguồn/backfill từng đơn, GET không ghi. API082 mới trong scope;062/063/064/066/072/073 mở hành vi Completed trong shape cũ. Tổng 82 route-method nghiệp vụ + 2 health, 112 API thiết kế/120 AC vẫn chưa nghiệm thu toàn bộ. Giữ 6 vai trò, 24 collection, 368 field, migration0001, stack và Design System.

Đã áp dụng tham khảo vào preconditions, nguồn/phiên bản/mốc, transaction và counterexamples tại consumer. Ghi nhận/T05 không phát sinh charge/refund/reserve/issue/quota lần nữa hoặc đóng phản ánh thay khách. Chưa commercial multi-revision amendment, hủy/trả/hoàn execution,10metrics/report APIs, production carrier/bank/POS/social/full UAT/load/restore/deploy. bước 09.15 chỉ đề xuất hủy đơn có nguồn sau rà hợp đồng/quyền khi được giao; chưa thực hiện.

## Lịch sử đến bước 09.13 / earlier snapshot

**Hiện hành: bước 09.13 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Đã có nghĩa vụ COD theo consent, hàng đợi theo phân công, ghi chứng từ độc lập và đối soát. Giữ riêng giao hàng, carrier thu gross và cửa hàng nhận net; phí là thành phần gross−phí=net. Nguồn chưa rõ giữ null; alias không thu hai lần, khoản thật khác identity không bị gộp theo amount. Sales chỉ xử lý đơn được giao; Manager/Sales cần ủy quyền COD/đối soát riêng.

[Hướng dẫn bước 09.13](docs/09-development/COD_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-013-SOURCED-COD.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_13.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:cod` trên CI Ubuntu/Chromium Passed **59 unit / 200 Mongo / 123 browser**, cùng lint/typecheck/build/peers/audit production dependencies. [Receipt](docs/09-development/evidence/p09-13/validation.json) chứa 245 source hashes / 65 runtime screenshots; [CI đúng commit 4c3b397 thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50949624552), [receipt CI](docs/09-development/evidence/p09-13/ci.json). `pnpm verify:cod-evidence` kiểm độ khớp nguồn/ảnh. Backend 29fb961 và UI/runner 4c3b397 đã kiểm thử và push riêng; commit chốt chỉ tài liệu/bằng chứng.

Local đã chạy `pnpm cod:bootstrap`: chỉ policy/binding, không grants/order/statement/tiền/reset. Checkout delivery/COD mới tạo pending obligation theo policy; đơn cũ chuẩn bị từng khoản bằng CLI, không GET backfill. Manager/Sales cần delegation riêng và đăng nhập lại theo hướng dẫn. API097/098/111 mới trong scope COD; 062/066 bổ sung lookup/own payment. Tổng 81 route-method nghiệp vụ + 2 health; 112 API thiết kế/120 AC vẫn chưa nghiệm thu toàn bộ. Giữ 6 vai trò, 24 collection, 368 field, migration 0001, stack và Design System.

Đã áp dụng tham khảo vào contract, phân tách nguồn/ghi sổ, SRS preconditions và counterexample/portfolio evidence. Thu/đối soát COD không tự thay giao hàng, phản ánh, kho/quota, refund, Completed hoặc recognition. Chưa production bank/carrier, cash/POS, online/refund reconciliation và report modes, cancellation/refund execution, full UAT/load/restore/deploy. bước 09.14 chỉ đề xuất điều kiện hoàn tất/ghi nhận theo hợp đồng sau khi được giao; chưa triển khai.

## Lịch sử đến bước 09.12 / earlier snapshot

**Hiện hành: bước 09.12 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Có hàng đợi phản ánh, hồ sơ điều tra và kết luận theo bằng chứng hiện hành. Sales điều tra đơn được phân công; Manager điều tra và Manager/Sales kết luận cần ủy quyền riêng gắn với vai trò và danh tính. Phản ánh gốc, nguồn giao hàng, ghi nhận điều tra và kết luận được lưu riêng. Nguồn mới làm mất hiệu lực ghi nhận cũ hoặc mở lại hồ sơ mới nhất, giữ lịch sử kết luận.

[Hướng dẫn bước 09.12](docs/09-development/DISPUTE_WORK_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-012-DISPUTE-INVESTIGATION.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_12.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:disputes` trên CI Ubuntu/Chromium Passed **56 unit / 182 Mongo / 114 browser**, cùng lint, typecheck, build, kiểm tra peer dependencies và audit production dependencies. [Receipt hồi quy](docs/09-development/evidence/p09-12/validation.json) chứa 230 source hashes / 59 runtime screenshots; [CI đúng commit 5858ba1 thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50943744611), [receipt CI](docs/09-development/evidence/p09-12/ci.json). `pnpm verify:disputes-evidence` kiểm độ khớp của nguồn và ảnh. Đã kiểm thử và push riêng backend f294c23, UI/runner c3a9e98 và bản sửa đồng bộ kiểm thử 5858ba1; commit chốt chỉ cập nhật tài liệu và bằng chứng.

Local đã chạy `pnpm disputes:bootstrap` để cài policy, không thêm quyền hoặc tạo/reset dữ liệu nghiệp vụ. Manager/Sales cần ủy quyền riêng theo hướng dẫn và đăng nhập lại. API103/104 kiểm input, bằng chứng và If-Match của hồ sơ; API073/074/062 bổ sung chế độ đọc, hàng đợi và tra thao tác theo đúng quyền. Lịch sử riêng tư chỉ xuất hiện trên trang nhân viên đã được kiểm quyền. Đã triển khai theo phạm vi 78 route-method nghiệp vụ và 2 health; 112 API thiết kế/120 AC vẫn chưa được nghiệm thu toàn bộ. Giữ 6 vai trò, 24 collection, 368 field, migration 0001, stack và Design System.

Đã bổ sung hợp đồng, case study và quy trình tự phản biện bằng các tình huống phản chứng và bằng chứng chạy thật. Kết luận phản ánh không phát sinh nghiệp vụ kho, thu/hoàn tiền, COD hoặc chuyển trạng thái đơn. Chưa làm phân công lại hồ sơ riêng, carrier production, thu/đối soát COD, ghi nhận doanh thu/báo cáo, hoàn tất/hủy/trả/hoàn tiền, POS/social, full UAT, tải, phục hồi hoặc deploy. Dừng ở bước 09.12; bước 09.13 chỉ đề xuất thu/đối soát COD có nguồn sau khi rà hợp đồng và quyền, chưa thực hiện.

## Lịch sử đến bước 09.11 / earlier snapshot

**Hiện hành: bước 09.11 hoàn thành core local, chưa deploy.** Nguồn carrier riêng trên API105 áp Shipping→Delivered/T04 sau chuỗi physical handoff/issue có nguồn. Duplicate transport/effect chỉ một T04; ACK/unknown/thiếu giờ/failure giữ đúng review, callback muộn không hồi sinh/lùi đơn. API072/073 lưu và đọc phản ánh own/Sales assigned, giữ lời khách và nguồn carrier riêng, chưa tự kết luận/hoàn tiền.

[Guide bước 09.11](docs/09-development/DELIVERY_SOURCE_GUIDE.md) · [ADR191](docs/09-development/ADR-011-CARRIER-DELIVERY.md) · [Review050](docs/project-control/REVIEW_P09_11.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:delivery` Passed **54 unit / 169 Mongo / 106 browser**, lint/typecheck/build/peers/auditprod. [Receipt](docs/09-development/evidence/p09-11/validation.json) có 218 source hashes / 54 runtime screenshots; [CI exact code 4914b4b success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50936627714), [receipt CI](docs/09-development/evidence/p09-11/ci.json). `pnpm verify:delivery-evidence` kiểm freshness. A80151ff backend và B4914b4b UI/HTTP/recovery/runner đã kiểm/push riêng; C chỉ tài liệu và receipts, không thay app source đã kiểm.

Local đã cài policy bằng `pnpm delivery:bootstrap`, credential carrier riêng server-only trong .env.local ignored; không đơn/tồn/grants/reset hoặc source demo mới. Xem guide để tra handoff intent và nhập MockEvent qua CLI hoặc API105 đúng bearer/audience. Q/R/H/quota/money và recognition* không đổi ở T04. COD Delivered khác thu/settled; chưa Completed.76non-health+2health route-method pairs scoped,112API/120AC chưa nghiệm thu toàn bộ.6roles/24collections/368fields/migration0001/stack/Design System giữ nguyên.

Chưa carrier production, case queue/investigation103/conclusion104/Manager C delegation, COD settlement, recognition/reporting, completion, cancel/return/refund/POS/social/fullUAT/load/restore/deploy. Các cải tiến tham khảo bước 09.10 giữ nguyên; bước 09.11 tiếp tục trace yêu cầu→guard→named tests→receipt và phản biện source/claim. Dừng sau bước 09.11; bước 09.12 chỉ đề xuất phần điều tra/kết luận phản ánh theo hợp đồng, chưa thực hiện.

## Lịch sử đến bước 09.10 / earlier snapshot

**Hiện hành: bước 09.10 hoàn thành core local, chưa deploy.** Đã rà từ bước 01 đến runtime theo4mục tiêu tham khảo; giữ phần đã đủ, bổ sung SRS/implementation contract/portfolio/review protocol. Đã có đóng gói và bàn giao vật lý có nguồn: prepared vẫn Processing; T03 delivery→Shipping, T12 pickup→Delivered; Q/R giảm đúng phần một lần, A giữ nguyên, COD chưa thu và chưa recognition. Warehouse chỉ fulfillment projection đúng assignment; Manager actions cần delegation riêng.

[Case study portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [SRS](docs/04-requirements-specification/SRS.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md) · [Rà soát tham khảo](docs/09-development/REFERENCE_IMPROVEMENT_REVIEW.md) · [Guide bước 09.10](docs/09-development/FULFILLMENT_GUIDE.md) · [Review049](docs/project-control/REVIEW_P09_10.md).

`pnpm verify:fulfillment` Passed **52 unit / 157 Mongo / 98 browser**, lint/typecheck/build/peers/auditprod; [receipt](docs/09-development/evidence/p09-10/validation.json) có 208 source hashes / 50 runtime screenshots. [CI code cuối success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50827896819), [receipt exact SHA](docs/09-development/evidence/p09-10/ci.json), code 4a7fc4e. A7471255 tài liệu/B8fd4bf8 backend/C022e08b UI/recovery/runner/evidence; D4a7fc4e sửa replay nguồn đã kiểm/push từng nhóm. `pnpm verify:fulfillment-evidence` kiểm freshness.42checks thiết kế/tài liệu Passed; gate lịch sử vẫn Ready for Development, product Not Run trong review thiết kế.

Local đã cài policy bằng `pnpm fulfillment:bootstrap`: không đơn/tồn/grants/reset. Manager muốn tự pack/handoff cần delegation riêng theo guide; Sales/Warehouse W chỉ được giao.74non-health+2health route-method pairs, đa mode vẫn partial; không112API/120AC/fullUAT đã xong. Chưa carrier delivery/COD settlement/Completed/cancel/returns/refunds/POS/social/report/load/restore/deploy. Mọi nguồn/người/tiền mô phỏng. Dừng ở bước 09.10; bước 09.11 chỉ đề xuất nguồn giao đến khách/T04 sau rà hợp đồng, chưa thực hiện.

## Snapshot trước bước 09.10

**Trạng thái runtime hiện hành: bước 09.09 core local, chưa deploy.** Có hàng đợi, phân công và T01/T02 theo quyền/nguồn sau checkout/online mock. Chưa physical fulfillment/recognition. Xem [tiến độ](PROGRESS.md), [guide184](docs/09-development/ORDER_WORK_GUIDE.md). Các mô tả thiết kế bên dưới là lịch sử.

Tên hiện hành được người dùng chọn ở bước 06.04: **MODEVA — Fashion Commerce & Store Operations**. Repository: [modeva-fashion-commerce](https://github.com/conghung1234/modeva-fashion-commerce). Định hướng: portfolio **Developer Intern và Business Analyst Intern**.

MODEVA mô phỏng một shop thời trang bán web/quầy với nguồn tồn SKU chung; mọi stakeholder, khảo sát, cuộc phỏng vấn và tình huống kinh doanh đều phục vụ học tập. Không có khách hàng, giao dịch tiền hoặc số liệu kinh doanh thật.

| Góc nhìn | Bằng chứng hiện có | Mốc tiếp theo |
|---|---|---|
| Business Analyst | Bối cảnh, elicitation mô phỏng, BPMN, UC/stories/AC/rules/quyền/trace; UX Foundation và44 Screen ID Proposed | Wireframe/mockup, exact AC→Screen validation và quản lý thay đổi theo tiến trình |
| Developer | Kiến trúc/schema/transaction contracts; Sequence/State; Design System/token/logo và component gallery HTML có browser QA | API contracts, UI nghiệp vụ, ứng dụng UI–API–MongoDB sau gate, kiểm thử và deploy |

[Database diagram và4 view chi tiết](diagrams/erd/README.md), [10 Sequence](diagrams/uml/sequences/README.md) và [tiến độ thực tế](PROGRESS.md) giúp người xem phân biệt thiết kế với phần đã thực thi. Ở snapshot đổi tên bước 06.04 chưa có ứng dụng chạy; hiện đã có runtime local theo trạng thái đầu file, chưa website deploy hoặc kinh nghiệm vận hành doanh nghiệp thật.

Đổi tên trên cùng repository GitHub, giữ lịch sử commit, nhánh và quyền công bố. `origin` được cập nhật URL mới. Tên repository, đường dẫn và mục tiêu BA trong tài liệu/prompt/biên bản lịch sử mô tả thời điểm cũ; các quyết định hiện hành ở đây và DEC-094 ưu tiên áp dụng. Không sửa lời stakeholder hoặc viết lại lịch sử để đổi nhận diện.

Thư mục làm việc hiện hành: `D:\web\modeva-fashion-commerce`; các công cụ tài liệu dùng đường dẫn tương đối theo repository. Nhận diện này không đổi80 yêu cầu, phạm vi core/hoãn, quyền hoặc trạng thái test.
