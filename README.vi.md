# MODEVA — Fashion Commerce & Store Operations

**Hiện hành: P09-16 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Có yêu cầu trả theo dòng, chứng từ thực nhận/kiểm hàng, Manager xét điều kiện riêng và T09/T10/T11 theo nguồn. Hàng đạt kiểm vào Q, cách ly vào H; hàng ở H vẫn có thể đủ quyền hoàn do lỗi. Commercial reduce theo line snapshot tách cash refund. Đề nghị khách, staff maker, reviewer khác personKey, nhận thực hiện giữ P, nguồn xác nhận và ghi sổ hoàn là các bước riêng. Unknown/source-confirmed-posting-unknown giữ P; chỉ proof no-effect mới release, posting đủ mới P→Rf một lần.

[Hướng dẫn P09-16](docs/09-development/AFTERSALES_GUIDE.md) · [ADR201](docs/09-development/ADR-016-SOURCED-RETURNS-REFUNDS.md) · [Review055](docs/project-control/REVIEW_P09_16.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Full `pnpm verify:aftersales` trên CI Ubuntu/Chromium Passed **59 unit / 264 Mongo / 154 browser**, lint/typecheck/build/peers/audit production dependencies; [receipt](docs/09-development/evidence/p09-16/validation.json) có 292 source hashes / 89 runtime screenshots. [CI đúng application commit 57d77ae success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005), [CI receipt](docs/09-development/evidence/p09-16/ci.json). `pnpm verify:aftersales-evidence` kiểm freshness riêng. Backend5a9a1ca/UI-runner 57d77ae kiểm/push từng phần; commit chốt chỉ docs/evidence.

Đã áp dụng tham khảo phù hợp vào schema/reference/transaction, SRS preconditions/alternative flows, phản biện và consumer field scope; giữ phần đã đủ. Budget kiểm live C−Rf−P cùng entitlement dòng/case/source-request để chặn split bypass. Sales chỉ metadata/maker trong assignment, không C/Rf/P; Warehouse chỉ physical; owner chỉ hồ sơ mình. COD gross/phí/net giữ nguồn riêng khi refund. Original consent/recognition/history không bị viết lại. Recovery hint chỉ mã/enum/qty/amount/refs, persist trước POST; mất phản hồi sau state đổi vẫn tra original intent, storage lỗi chưa dispatch.

Local đã cài policy/adapter server additive, không grants/order/source/tiền/tồn/quota reset; cần restart app để nhận env và explicit Manager delegation + đăng nhập lại.12 API methods mới trong scope:038/068…071/087…092/112, cùng các mode stock/062/066/105 mở rộng; tổng97 business route-method pairs +2 health,112 design APIs/120 AC vẫn partial. Giữ6roles/24collections/368fields/migration0001/stack/Design System/prompt/reference/design/evidence cũ.

Chưa full exchange, general commercial amendments/reversal, report10metrics, production bank/carrier/POS/social/full UAT/load/restore/deploy hoặc merchant sign-off. P09-17 mới đề xuất báo cáo theo nguồn/10metrics sau rà contract/phụ thuộc khi được giao; chưa thực hiện/chưa tìm thấy prompt con nguyên văn. Next IDs DOC-SPEC-203 / DEC-147 / CTRL-REVIEW-056.

## Lịch sử đến P09-15 / earlier snapshot

**Hiện hành: P09-15 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Đã có yêu cầu hủy riêng với quyết định C theo nguồn. T06/T07/T08 chỉ nhả R còn giữ khi nguồn lưu ký hiện hành xác nhận chưa bàn giao và tiền đã rõ; Q, consent/revision và khoản đã thu giữ nguyên. ACK, nguồn unknown hoặc actual physical handoff không đủ để ép Cancelled. Hàng có thể đã rời shop giữ ý định chặn giao/đối soát theo hồ sơ gốc. Hoàn lượt mã là hành động Manager C riêng khi đủ nguồn chưa thu.

[Hướng dẫn P09-15](docs/09-development/CANCELLATION_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-015-SOURCED-CANCELLATION.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_15.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:cancellations` trên CI Ubuntu/Chromium Passed **59 unit / 238 Mongo / 142 browser**, cùng lint/typecheck/build/peers/audit production dependencies. [Receipt](docs/09-development/evidence/p09-15/validation.json) có 270 source hashes / 79 runtime screenshots; [CI đúng commit bbd3dfb thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765), [receipt CI](docs/09-development/evidence/p09-15/ci.json). `pnpm verify:cancellations-evidence` kiểm độ khớp nguồn/ảnh. Backend ced5857, UI/runner d21b85e và bản sửa nguồn muộn bbd3dfb đã kiểm và push riêng; commit chốt chỉ tài liệu/bằng chứng.

Local đã cài policy và cấu hình adapter server, không cấp C, không tạo order/source hoặc reset tiền/tồn/quota. Manager/Sales cần delegation P15 riêng và đăng nhập lại; Sales chỉ assess assigned, Manager có restore C riêng. API067/086/096 mới trong scope, API105 mở mode stop với audience/bearer độc lập; API062 giữ lookup đúng owner/purpose/current scope. Tổng85 route-method nghiệp vụ +2 health,112 API thiết kế/120 AC vẫn partial. Giữ6 vai trò/24 collection/368 field/migration0001/stack/Design System và nguồn cũ.

Áp dụng tham khảo vào contract/resource version, SRS preconditions/alternative flows, counterexamples và portfolio trace-to-evidence; giữ phần đã đủ. Chưa multi-revision amendments, return/refund execution, carrier/bank/POS/social thật,10metrics/report APIs, full UAT/load/restore/deploy. P09-16 mới đề xuất lát cắt trả hàng/hoàn tiền có nguồn sau rà hợp đồng/phụ thuộc khi được giao; chưa thực hiện, chưa tìm thấy prompt con nguyên văn. Next IDs DOC-SPEC-201 / DEC-145 / CTRL-REVIEW-055.

## Lịch sử đến P09-14 / earlier snapshot

**Hiện hành: P09-14 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Đã có ghi nhận bán tại first Delivered có nguồn T04/T12, độc lập tiền, giữ thời điểm giao và phiên bản gốc. T05 hoàn tất là hành động riêng: Sales đúng assignment hoặc Manager có ủy quyền P14, tiền/đối soát đủ và không còn việc chưa rõ. Completed giữ hồ sơ ghi nhận; nguồn muộn hoặc phản ánh sau hoàn tất tiếp tục được lưu và xử lý riêng.

[Hướng dẫn P09-14](docs/09-development/COMPLETION_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-014-SOURCED-COMPLETION.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_14.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:completion` trên CI Ubuntu/Chromium Passed **59 unit / 218 Mongo / 132 browser**, cùng lint/typecheck/build/peers/audit production dependencies. [Receipt](docs/09-development/evidence/p09-14/validation.json) có 256 source hashes / 72 runtime screenshots; [CI đúng commit b36b284 thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50953893757), [receipt CI](docs/09-development/evidence/p09-14/ci.json). `pnpm verify:completion-evidence` kiểm độ khớp nguồn/ảnh. Backend 8324a46 và UI/runner b36b284 đã kiểm và push riêng; commit chốt chỉ tài liệu/bằng chứng.

Local đã chạy `pnpm completion:bootstrap`: chỉ policy/binding/audit, không grants/backfill/order/tiền/tồn/reset. Manager cần C hoàn tất riêng và đăng nhập lại; đơn Delivered cũ cần CLI rà nguồn/backfill từng đơn, GET không ghi. API082 mới trong scope;062/063/064/066/072/073 mở hành vi Completed trong shape cũ. Tổng 82 route-method nghiệp vụ + 2 health, 112 API thiết kế/120 AC vẫn chưa nghiệm thu toàn bộ. Giữ 6 vai trò, 24 collection, 368 field, migration0001, stack và Design System.

Đã áp dụng tham khảo vào preconditions, nguồn/phiên bản/mốc, transaction và counterexamples tại consumer. Ghi nhận/T05 không phát sinh charge/refund/reserve/issue/quota lần nữa hoặc đóng phản ánh thay khách. Chưa commercial multi-revision amendment, hủy/trả/hoàn execution,10metrics/report APIs, production carrier/bank/POS/social/full UAT/load/restore/deploy. P09-15 chỉ đề xuất hủy đơn có nguồn sau rà hợp đồng/quyền khi được giao; chưa thực hiện.

## Lịch sử đến P09-13 / earlier snapshot

**Hiện hành: P09-13 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Đã có nghĩa vụ COD theo consent, hàng đợi theo phân công, ghi chứng từ độc lập và đối soát. Giữ riêng giao hàng, carrier thu gross và cửa hàng nhận net; phí là thành phần gross−phí=net. Nguồn chưa rõ giữ null; alias không thu hai lần, khoản thật khác identity không bị gộp theo amount. Sales chỉ xử lý đơn được giao; Manager/Sales cần ủy quyền COD/đối soát riêng.

[Hướng dẫn P09-13](docs/09-development/COD_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-013-SOURCED-COD.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_13.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:cod` trên CI Ubuntu/Chromium Passed **59 unit / 200 Mongo / 123 browser**, cùng lint/typecheck/build/peers/audit production dependencies. [Receipt](docs/09-development/evidence/p09-13/validation.json) chứa 245 source hashes / 65 runtime screenshots; [CI đúng commit 4c3b397 thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50949624552), [receipt CI](docs/09-development/evidence/p09-13/ci.json). `pnpm verify:cod-evidence` kiểm độ khớp nguồn/ảnh. Backend 29fb961 và UI/runner 4c3b397 đã kiểm thử và push riêng; commit chốt chỉ tài liệu/bằng chứng.

Local đã chạy `pnpm cod:bootstrap`: chỉ policy/binding, không grants/order/statement/tiền/reset. Checkout delivery/COD mới tạo pending obligation theo policy; đơn cũ chuẩn bị từng khoản bằng CLI, không GET backfill. Manager/Sales cần delegation riêng và đăng nhập lại theo hướng dẫn. API097/098/111 mới trong scope COD; 062/066 bổ sung lookup/own payment. Tổng 81 route-method nghiệp vụ + 2 health; 112 API thiết kế/120 AC vẫn chưa nghiệm thu toàn bộ. Giữ 6 vai trò, 24 collection, 368 field, migration 0001, stack và Design System.

Đã áp dụng tham khảo vào contract, phân tách nguồn/ghi sổ, SRS preconditions và counterexample/portfolio evidence. Thu/đối soát COD không tự thay giao hàng, phản ánh, kho/quota, refund, Completed hoặc recognition. Chưa production bank/carrier, cash/POS, online/refund reconciliation và report modes, cancellation/refund execution, full UAT/load/restore/deploy. P09-14 chỉ đề xuất điều kiện hoàn tất/ghi nhận theo hợp đồng sau khi được giao; chưa triển khai.

## Lịch sử đến P09-12 / earlier snapshot

**Hiện hành: P09-12 hoàn thành phần lõi mô phỏng, chưa triển khai production.** Có hàng đợi phản ánh, hồ sơ điều tra và kết luận theo bằng chứng hiện hành. Sales điều tra đơn được phân công; Manager điều tra và Manager/Sales kết luận cần ủy quyền riêng gắn với vai trò và danh tính. Phản ánh gốc, nguồn giao hàng, ghi nhận điều tra và kết luận được lưu riêng. Nguồn mới làm mất hiệu lực ghi nhận cũ hoặc mở lại hồ sơ mới nhất, giữ lịch sử kết luận.

[Hướng dẫn P09-12](docs/09-development/DISPUTE_WORK_GUIDE.md) · [Quyết định thiết kế](docs/09-development/ADR-012-DISPUTE-INVESTIGATION.md) · [Review và bằng chứng](docs/project-control/REVIEW_P09_12.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:disputes` trên CI Ubuntu/Chromium Passed **56 unit / 182 Mongo / 114 browser**, cùng lint, typecheck, build, kiểm tra peer dependencies và audit production dependencies. [Receipt hồi quy](docs/09-development/evidence/p09-12/validation.json) chứa 230 source hashes / 59 runtime screenshots; [CI đúng commit 5858ba1 thành công](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50943744611), [receipt CI](docs/09-development/evidence/p09-12/ci.json). `pnpm verify:disputes-evidence` kiểm độ khớp của nguồn và ảnh. Đã kiểm thử và push riêng backend f294c23, UI/runner c3a9e98 và bản sửa đồng bộ kiểm thử 5858ba1; commit chốt chỉ cập nhật tài liệu và bằng chứng.

Local đã chạy `pnpm disputes:bootstrap` để cài policy, không thêm quyền hoặc tạo/reset dữ liệu nghiệp vụ. Manager/Sales cần ủy quyền riêng theo hướng dẫn và đăng nhập lại. API103/104 kiểm input, bằng chứng và If-Match của hồ sơ; API073/074/062 bổ sung chế độ đọc, hàng đợi và tra thao tác theo đúng quyền. Lịch sử riêng tư chỉ xuất hiện trên trang nhân viên đã được kiểm quyền. Đã triển khai theo phạm vi 78 route-method nghiệp vụ và 2 health; 112 API thiết kế/120 AC vẫn chưa được nghiệm thu toàn bộ. Giữ 6 vai trò, 24 collection, 368 field, migration 0001, stack và Design System.

Đã bổ sung hợp đồng, case study và quy trình tự phản biện bằng các tình huống phản chứng và bằng chứng chạy thật. Kết luận phản ánh không phát sinh nghiệp vụ kho, thu/hoàn tiền, COD hoặc chuyển trạng thái đơn. Chưa làm phân công lại hồ sơ riêng, carrier production, thu/đối soát COD, ghi nhận doanh thu/báo cáo, hoàn tất/hủy/trả/hoàn tiền, POS/social, full UAT, tải, phục hồi hoặc deploy. Dừng ở P09-12; P09-13 chỉ đề xuất thu/đối soát COD có nguồn sau khi rà hợp đồng và quyền, chưa thực hiện.

## Lịch sử đến P09-11 / earlier snapshot

**Hiện hành: P09-11 hoàn thành core local, chưa deploy.** Nguồn carrier riêng trên API105 áp Shipping→Delivered/T04 sau chuỗi physical handoff/issue có nguồn. Duplicate transport/effect chỉ một T04; ACK/unknown/thiếu giờ/failure giữ đúng review, callback muộn không hồi sinh/lùi đơn. API072/073 lưu và đọc phản ánh own/Sales assigned, giữ lời khách và nguồn carrier riêng, chưa tự kết luận/hoàn tiền.

[Guide P09-11](docs/09-development/DELIVERY_SOURCE_GUIDE.md) · [ADR191](docs/09-development/ADR-011-CARRIER-DELIVERY.md) · [Review050](docs/project-control/REVIEW_P09_11.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:delivery` Passed **54 unit / 169 Mongo / 106 browser**, lint/typecheck/build/peers/auditprod. [Receipt](docs/09-development/evidence/p09-11/validation.json) có 218 source hashes / 54 runtime screenshots; [CI exact code 4914b4b success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50936627714), [receipt CI](docs/09-development/evidence/p09-11/ci.json). `pnpm verify:delivery-evidence` kiểm freshness. A80151ff backend và B4914b4b UI/HTTP/recovery/runner đã kiểm/push riêng; C chỉ tài liệu và receipts, không thay app source đã kiểm.

Local đã cài policy bằng `pnpm delivery:bootstrap`, credential carrier riêng server-only trong .env.local ignored; không đơn/tồn/grants/reset hoặc source demo mới. Xem guide để tra handoff intent và nhập MockEvent qua CLI hoặc API105 đúng bearer/audience. Q/R/H/quota/money và recognition* không đổi ở T04. COD Delivered khác thu/settled; chưa Completed.76non-health+2health route-method pairs scoped,112API/120AC chưa nghiệm thu toàn bộ.6roles/24collections/368fields/migration0001/stack/Design System giữ nguyên.

Chưa carrier production, case queue/investigation103/conclusion104/Manager C delegation, COD settlement, recognition/reporting, completion, cancel/return/refund/POS/social/fullUAT/load/restore/deploy. Các cải tiến tham khảo P09-10 giữ nguyên; P09-11 tiếp tục trace yêu cầu→guard→named tests→receipt và phản biện source/claim. Dừng sau P09-11; P09-12 chỉ đề xuất phần điều tra/kết luận phản ánh theo hợp đồng, chưa thực hiện.

## Lịch sử đến P09-10 / earlier snapshot

**Hiện hành: P09-10 hoàn thành core local, chưa deploy.** Đã rà từ P01 đến runtime theo4mục tiêu tham khảo; giữ phần đã đủ, bổ sung SRS/implementation contract/portfolio/review protocol. Đã có đóng gói và bàn giao vật lý có nguồn: prepared vẫn Processing; T03 delivery→Shipping, T12 pickup→Delivered; Q/R giảm đúng phần một lần, A giữ nguyên, COD chưa thu và chưa recognition. Warehouse chỉ fulfillment projection đúng assignment; Manager actions cần delegation riêng.

[Case study portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [SRS](docs/04-requirements-specification/SRS.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md) · [Rà soát tham khảo](docs/09-development/REFERENCE_IMPROVEMENT_REVIEW.md) · [Guide P09-10](docs/09-development/FULFILLMENT_GUIDE.md) · [Review049](docs/project-control/REVIEW_P09_10.md).

`pnpm verify:fulfillment` Passed **52 unit / 157 Mongo / 98 browser**, lint/typecheck/build/peers/auditprod; [receipt](docs/09-development/evidence/p09-10/validation.json) có 208 source hashes / 50 runtime screenshots. [CI code cuối success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50827896819), [receipt exact SHA](docs/09-development/evidence/p09-10/ci.json), code 4a7fc4e. A7471255 tài liệu/B8fd4bf8 backend/C022e08b UI/recovery/runner/evidence; D4a7fc4e sửa replay nguồn đã kiểm/push từng nhóm. `pnpm verify:fulfillment-evidence` kiểm freshness.42checks thiết kế/tài liệu Passed; gate lịch sử vẫn Ready for Development, product Not Run trong review thiết kế.

Local đã cài policy bằng `pnpm fulfillment:bootstrap`: không đơn/tồn/grants/reset. Manager muốn tự pack/handoff cần delegation riêng theo guide; Sales/Warehouse W chỉ được giao.74non-health+2health route-method pairs, đa mode vẫn partial; không112API/120AC/fullUAT đã xong. Chưa carrier delivery/COD settlement/Completed/cancel/returns/refunds/POS/social/report/load/restore/deploy. Mọi nguồn/người/tiền mô phỏng. Dừng ở P09-10; P09-11 chỉ đề xuất nguồn giao đến khách/T04 sau rà hợp đồng, chưa thực hiện.

## Lịch sử đến P09-09 / earlier snapshot

**Cập nhật P09-09:** Đã có hàng đợi đơn web, bàn giao đúng người và Pending→Confirmed→Processing theo nguồn hiện hành. Manager C có delegation riêng, Sales chỉ phần việc được giao; server kiểm consent/revision/giữ SKU/nguồn thu trước chuyển bước. Có UI review và phục hồi cùng ý định qua reload. [Hướng dẫn demo](docs/09-development/ORDER_WORK_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_09.md). **50unit/146Mongo/90browser**, lint/typecheck/build/peers/auditprod Passed; [197source hashes/46ảnh](docs/09-development/evidence/p09-09/validation.json). A[b1814ea](https://github.com/conghung1234/modeva-fashion-commerce/commit/b1814ea9771a94e93f77a2606d7af126030031f2)/B[2bcd05f](https://github.com/conghung1234/modeva-fashion-commerce/commit/2bcd05f8d46cbcf4e908f62808e5f2d54b3224c8) đã kiểm/push riêng; [CI code B success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50820530064), [receipt SHA](docs/09-development/evidence/p09-09/ci.json).

Chạy `pnpm orders:bootstrap` trên setup P09-08; policy không cấp grants/reset, Manager delegation explicit theo guide và đăng nhập lại. Lệnh hiện hành `pnpm verify:orders`, `pnpm verify:orders-evidence`. **72non-health+2health**, APIs đa mode vẫn partial. Confirmed/Processing chưa xuất kho/giao/recognition; COD chưa thu, online cần source+posting đúng due. Chưa physical fulfillment/cancel/refund/POS/report/fullUAT/deploy. Dữ liệu, người và nguồn đều mô phỏng.

![MODEVA hàng đợi đơn web — P09-09](docs/09-development/evidence/p09-09/work-queue-1440.png)

## Lịch sử đến P09-08

**Cập nhật P09-08:** Thanh toán online mock đã nối vào chi tiết [Đơn của bạn](http://127.0.0.1:3000/don-hang). Có4kịch bản demo và tra lại cùng lần thu qua reload; server lấy số tiền từ đơn, lưu intent trước dispatch, tách nguồn/ghi sổ và không thu lặp theo event/timeout. Thu thành công vẫn Pending, chưa giao hoặc ghi nhận doanh thu. [Hướng dẫn demo](docs/09-development/PAYMENT_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_08.md). Bộ kiểm cuối **48unit/122Mongo/78browser**, lint/typecheck/build/peers/audit; [183source hashes/40ảnh runtime](docs/09-development/evidence/p09-08/validation.json). Backend [a39971f](https://github.com/conghung1234/modeva-fashion-commerce/commit/a39971f0d2074f44dd708fe1ea032d787f4a6ade), UI/bằng chứng [679a8af](https://github.com/conghung1234/modeva-fashion-commerce/commit/679a8afd9d0e6a8b5ee8c822dfc6c7b475ce8919) và bản sửa ACK [29cb050](https://github.com/conghung1234/modeva-fashion-commerce/commit/29cb05005bc9f10844eaf9c3c32569b7c4f15318) đã kiểm/push riêng. [CI mã ứng dụng cuối success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50810705124); [receipt CI đúng SHA](docs/09-development/evidence/p09-08/ci.json).

Chạy `pnpm payments:bootstrap` rồi khởi động lại `pnpm dev` trên setup P09-07; bootstrap không reset tiền/kho/quyền và credential mock chỉ ở server. Lệnh hiện hành: `pnpm verify:payments`, `pnpm verify:payments-evidence`. Unknown/nguồn muộn/mất proof không suy0 hoặc tạo lần thu mới. Guest order proof riêng kiểm expiry DB; Customer current own grants; staff chưa có assigned payment mode. **66non-health route-method pairs +2health** trong scope, đa mode vẫn partial. Mọi nguồn/tiền/người là mô phỏng; chưa tiền thật, tự Confirmed/fulfillment/refund/POS/COD settlement/fullUAT/deploy.

![MODEVA thanh toán mock đã ghi sổ — runtime P09-08](docs/09-development/evidence/p09-08/paid-1440.png)

## Lịch sử đến P09-07

**Cập nhật P09-07:** Checkout đã chốt nguyên tử từ đúng quote/owner/consent: request web→một đơn Pending/revision bất biến, mọi giữ SKU/R/journal, claim/counter mã, đóng giỏ/consume quote, operation và audit cùng transaction. Đổi key/quote trên cùng giỏ không tạo thêm đơn. Có consent, xác nhận Pending và [Đơn của bạn](http://127.0.0.1:3000/don-hang). [Hướng dẫn demo](docs/09-development/CHECKOUT_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_07.md). Kết quả chốt theo [receipt P09-07](docs/09-development/evidence/p09-07/validation.json): **46unit/101Mongo/64browser**, lint/typecheck/build/peers/audit,169source hashes/34ảnh runtime. Backend [4504046](https://github.com/conghung1234/modeva-fashion-commerce/commit/450404676dea3fc481cdd9ab3afddfbe648e3be6) và UI/bằng chứng [0ba0760](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ba07607371e32e8297ae2113d546ac1a0484af2) đã kiểm/push riêng. [CI mã ứng dụng cuối success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50802990498); [receipt CI thực](docs/09-development/evidence/p09-07/ci.json).

Chạy `pnpm commerce:bootstrap`, `pnpm checkout:bootstrap`, `pnpm dev`; bootstrap không reset hoặc tạo kho/đơn. Lệnh hiện hành là `pnpm verify:checkout` và `pnpm verify:checkout-evidence`. Guest proof đơn riêng với giỏ, kiểm expiry DB; recovery cùng key qua reload, không lưu địa chỉ/token trong browser storage. Cash chỉ POS; web pickup dùng online_mock, delivery online_mock/COD. Pending chưa xác nhận thu tiền/giao hàng; hạn giữ cần người có quyền rà, không GET/đồng hồ tự nhả kho/lượt mã. Tổng **63business route-method pairs +2health** theo scope; xử lý tiền, staff workflows/fullUAT/deploy còn lại. Dữ liệu hoàn toàn mô phỏng.

![MODEVA đơn Pending — runtime P09-07](docs/09-development/evidence/p09-07/pending-1440.png)

## Các snapshot runtime trước


**Cập nhật P09-06:** [Giỏ hàng](http://127.0.0.1:3000/gio-hang) và quote5phút đã chạy local: thêm SKU đúng size/màu, sửa/xóa dòng nháp, một mã đề nghị, chọn cách nhận và giá/giảm/phí/tổng tính tại server. Guest context24h kiểm expiry DB; đăng nhập không gộp giỏ. Quote chưa giữ hàng hoặc lượt mã. [Hướng dẫn demo](docs/09-development/CART_QUOTE_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_06.md). `pnpm verify:cart` Passed **44unit/81Mongo/50browser**, cùng lint/typecheck/build/peers/audit; [154source hashes/29ảnh runtime](docs/09-development/evidence/p09-06/validation.json). Đã kiểm/push riêng backend [bfde6ab](https://github.com/conghung1234/modeva-fashion-commerce/commit/bfde6ab) và UI/bằng chứng [fdef53f](https://github.com/conghung1234/modeva-fashion-commerce/commit/fdef53f1b3817302a57848d8b0e6de32fd175bd7). [CI mã ứng dụng cuối success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50795901327); [receipt CI thực](docs/09-development/evidence/p09-06/ci.json).

Chạy `pnpm commerce:bootstrap` để thêm pricing/coupon mô phỏng, không reset/tạo tồn; `pnpm verify:cart-evidence` kiểm freshness. Quote cần nguồn tồn known và policy đầy đủ; Chưa rõ vẫn giữ Chưa rõ. Tổng **60business route-method pairs +2health** theo scope, API đa kind còn partial; dữ liệu/định danh/giá hoàn toàn mô phỏng. Chưa checkout/giữ hàng/đơn/thu tiền/deploy. Các mục dưới giữ snapshot cũ; lệnh kiểm snapshot P09-06 là `pnpm verify:cart`.

![MODEVA giỏ và quote — runtime P09-06](docs/09-development/evidence/p09-06/cart-1440.png)


**Cập nhật P09-05:** Đã có [Kiểm kê & điều chỉnh](http://127.0.0.1:3000/van-hanh/kiem-ke): chụp sổ/version/mốc ở server, giữ quan sát gốc, đề nghị → duyệt độc lập → người được giao áp kho. Biến động có đủ nguồn giữ delta gốc; tồn đổi sau duyệt cần duyệt lại. [Hướng dẫn demo](docs/09-development/INVENTORY_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_05.md). `pnpm verify:inventory` Passed **40 unit, 64 MongoDB integration và 38 ca trình duyệt**, cùng lint/typecheck/build/peers/audit; [138source hashes/26ảnh runtime](docs/09-development/evidence/p09-05/validation.json). Đã push riêng backend [0ad3539](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ad3539) và UI/bằng chứng [a669297](https://github.com/conghung1234/modeva-fashion-commerce/commit/a669297f890b7ec84c1893fd47629ef2bb4ac442) sau kiểm. [CI code cuối success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50791755890); [receipt CI thực](docs/09-development/evidence/p09-05/ci.json).

Tồn Chưa rõ vẫn giữ Chưa rõ; phần này cần balance đã xác minh và chuỗi sổ nguồn đầy đủ. Tổng **54 business route-method pairs +2health** trong phạm vi; API đa kind vẫn partial. Toàn bộ dữ liệu/định danh mô phỏng, chưa deploy/fullUAT/đối soát opening chưa rõ/commerce checkout. Các phần dưới giữ snapshot cũ; lệnh của snapshot P09-05 là `pnpm verify:inventory` và `pnpm verify:inventory-evidence`.

![MODEVA điều chỉnh đã áp — runtime P09-05](docs/09-development/evidence/p09-05/applied-1440.png)


**Cập nhật P09-04:** Đã có [màn kho](http://127.0.0.1:3000/van-hanh/kho): tồn theo SKU/quyền, chứng từ nhập nhiều dòng, thực nhận, đạt/cách ly, kiểm lại H→Q và sổ nguồn. [Hướng dẫn demo](docs/09-development/STOCK_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_04.md). `pnpm verify:stock` Passed: 37 unit, 48 MongoDB integration, 30 ca trình duyệt và lint/typecheck/build/peer/audit. [CI code cuối success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50752217601), [receipt CI](docs/09-development/evidence/p09-04/ci.json); dữ liệu mô phỏng, chưa deploy. Seed chưa có số dư được xác minh nên vẫn Chưa rõ; không tự lấy0 làm tồn. Các mục bên dưới giữ lịch sử các phần trước.

![MODEVA kho — runtime P09-04](docs/09-development/evidence/p09-04/stockroom-1440.png)


**Cập nhật P09-03:** Đã có catalogue/SKU, tìm kiếm–lọc–sắp xếp–chi tiết chọn size/màu, quản trị công bố và nội dung chính sách từ MongoDB. [Hướng dẫn demo](docs/09-development/CATALOGUE_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_03.md). Lệnh kiểm của snapshot P09-03 là `pnpm verify:catalogue`; build hiện hành dùng `pnpm verify:cart`. Các mục P09-01/P09-02 phía dưới giữ lịch sử nền tảng/tài khoản; trạng thái mới nhất ở đầu file. Chưa có chứng từ kho ở snapshot này nên availability có thể chưa xác định; toàn bộ là mô phỏng, chưa deploy.

![Catalogue MODEVA — runtime P09-03](docs/09-development/evidence/p09-03/catalogue-1440.png)


Dự án **mô phỏng phục vụ học tập và portfolio Developer Intern + Business Analyst Intern**, dành cho một cửa hàng thời trang Việt Nam bán online và tại cửa hàng. MODEVA kết nối hành trình mua hàng với vận hành đơn và nguồn tồn chung theo size/màu.

[English](README.md) · [Tiến độ](PROGRESS.md) · [Điểm tiếp tục](NEXT_STEPS.md)

## Dự án đang giải quyết việc gì?

- Dùng chung nguồn tồn SKU giữa online và quầy, tránh hứa bán cùng một món cho nhiều đơn.
- Theo dõi người phụ trách và việc còn chờ khi sửa, giao, hủy hoặc xử lý hậu mãi.
- Giải thích được giá/voucher; giữ nguồn thu, hoàn tiền mock và kiểm nhận hàng trả.
- Báo cáo quản trị phân biệt tiền hàng, tiền thực được xác nhận, phí, hoàn và dữ liệu chưa rõ.

Đây là mục tiêu đề xuất, **chưa phải hiệu quả kinh doanh đã đo**. Cửa hàng, stakeholder, phỏng vấn, khảo sát và tình huống đều giả lập; không sử dụng dữ liệu khách hàng, tiền hoặc giao hàng thật.

## Chạy web local

**Ứng dụng đến P09-07 chạy local:** Next.js/TypeScript, Node.js, MongoDB; tài khoản/quyền server, catalogue, kho có nguồn/kiểm kê/điều chỉnh, giỏ/quote và checkout nguyên tử tạo Pending. Giữ Design System kem–đen MODEVA. Mở Docker Desktop, chuẩn bị Node24/pnpm11.25 rồi theo [hướng dẫn Windows](docs/11-deployment/LOCAL_SETUP.md).

```powershell
pnpm install --frozen-lockfile
if (-not (Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm auth:bootstrap
pnpm commerce:bootstrap
pnpm checkout:bootstrap
pnpm dev
```

Mở [trang chủ](http://127.0.0.1:3000), [đăng nhập](http://127.0.0.1:3000/dang-nhap) hoặc [workspace](http://127.0.0.1:3000/van-hanh). Bootstrap sinh năm mật khẩu riêng trong `.credentials/p09-02.local.json` và secret trong `.env.local`, đều bị Git ignore. Guest không account. Admin chỉ kỹ thuật/quản trị quyền; Manager/Sales chỉ hồ sơ trong việc được giao; Customer chỉ thông tin của mình. [Hướng dẫn trình diễn](docs/09-development/ACCOUNT_GUIDE.md). Đã có checkout tạo Pending P09-07; POS/thanh toán runtime và deploy còn lại. Toàn bộ dữ liệu mô phỏng.

[Receipts hiện hành:46unit/101Mongo/64browser](docs/09-development/evidence/p09-07/validation.json) · [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml) · [Review P09-02](docs/project-control/REVIEW_P09_02.md). Chạy `pnpm verify:checkout` kiểm cả build, peer và audit dependency prod. [P09-01](docs/project-control/REVIEW_P09_01.md) giữ làm snapshot, không dùng thay nghiệm thu nghiệp vụ/UAT/deploy.

![MODEVA đăng nhập — dữ liệu mô phỏng](docs/09-development/evidence/p09-02/login-1440.png)

![MODEVA Admin kỹ thuật — dữ liệu mô phỏng](docs/09-development/evidence/p09-02/workspace-1440.png)

## Mở prototype core

Clone repo, mở **`designs/prototypes/index.html`** trong Chrome. Không cài package, account hoặc server. Chọn44màn,6vai trò xem mẫu và low/high fidelity; có thể mở màn riêng. GitHub chỉ xem source/ảnh, chưa website live.

![MODEVA POS / dữ liệu mô phỏng](designs/mockups/admin-operations/previews/SCR-023-1440.png)

[P07-05/gallery](designs/mockups/admin-operations/README.md) bổ sung14 màn và3 staff views: queue/yêu cầu/đơn/sửa/soạn/giao/hủy, POS tiền thối, mã core, trả–hoàn tách bước, COD và báo cáo có kỳ/as-of/coverage/drilldown. [Review UI](docs/07-ui-ux-design/UI_REVIEW.md) giữ rõ partial trace và gap. Role picker không cấp quyền server; không API/MongoDB/query báo cáo/thu-hoàn thật. Toàn bộ dữ liệu mô phỏng.

## Thiết kế API và gate trước lập trình

**P08-01 đạt Ready for Development cho core mô phỏng; P09-01…07 đã chạy local.** [Báo cáo gate](docs/04-requirements-specification/REQUIREMENTS_REVIEW.md) ghi12tiêu chí thiết kế/7finding/42source checks, [baseline nghiệm thu](docs/04-requirements-specification/CORE_GATE_BASELINE.md) giữ trace. Runtime hiện có46unit/101Mongo/64browser checks đến checkout Pending; chưa toàn bộ acceptance nghiệp vụ.

[OpenAPI](docs/06-system-design/api/openapi.yaml) có112thao tác thiết kế. [Quyết định mô phỏng](docs/06-system-design/COMMERCE_DECISIONS.md), [review thiết kế](docs/06-system-design/SYSTEM_DESIGN_REVIEW.md) và [RTM/Excel](docs/04-requirements-specification/RTM.md) là nguồn contract. Runtime có18route-method pairs account/staff/contact theo [phạm vi implementation](docs/09-development/ACCOUNT_GUIDE.md), API047 chỉ profile/grant; chưa giao dịch thương mại/deploy.

## Đã làm đến đâu?

**Đã có hồ sơ nghiệp vụ/thiết kế core Phase1–8 và web local P09-01/P09-02.**44Screen IDs low/high là thiết kế Draft-Proposed; runtime hiện có nền tảng và tài khoản/phân quyền trên Next.js/TypeScript/Node.js/MongoDB, chưa toàn bộ màn thương mại hoặc website deploy.

Các hàng tài liệu dưới đây giữ phạm vi của từng phần tại thời điểm viết; trạng thái runtime hiện hành ở đầu README.

| Nhóm | Đầu ra hiện có |
|---|---|
| Nghiệp vụ/yêu cầu | Mục tiêu, stakeholder, elicitation, 80 yêu cầu canonical, BRD và MVP đề xuất |
| Quy trình | 15 quy trình, 30 BPMN AS-IS/TO-BE chỉnh sửa được, hình xem, GAP và đề xuất cải tiến |
| Đặc tả | SRS/FRD cho 41 FR, 15 NFR; từ điển dữ liệu logic, CRUD và quyền 6 vai trò |
| Use Case | 27 UC:13 khách +14 vận hành, bao phủ31/31 FR core;36 FR có trace,5 UC ngoài core hoãn chi tiết |
| User Stories core | [40 stories Anh-Việt](docs/04-requirements-specification/user-stories/README.md):20 khách +20 vận hành, [120 AC Gherkin dự thảo](docs/04-requirements-specification/ACCEPTANCE_CRITERIA.md), trace tới31 FR core/27 UC |
| Backlog | [Product Backlog/phụ thuộc/DoR/DoD](docs/08-product-backlog/PRODUCT_BACKLOG.md), [sprint candidate7 stories](docs/08-product-backlog/SPRINT_BACKLOG.md); chưa cam kết estimate/capacity/lịch |
| Rules và trace | [39 BRL](docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [4 bảng quyết định](docs/04-requirements-specification/DECISION_TABLES.md), [8 trạng thái/12 cạnh đơn đề xuất](docs/05-business-rules/ORDER_STATE_RULES.md), [RTM và Excel](docs/04-requirements-specification/RTM.md) |
| SKU và tồn kho core | [Biến thể/bảng size](docs/05-business-rules/PRODUCT_VARIANT_RULES.md), [Q/R/A/H/I và tác động kho](docs/05-business-rules/INVENTORY_RULES.md), [2 bảng quyết định/20 fixture mô phỏng](docs/05-business-rules/INVENTORY_DECISION_TABLES.md); chưa test giao dịch database |
| Đơn và tiền mock | [Ma trận8×8/12 cạnh có guard](docs/05-business-rules/ORDER_STATE_RULES.md), [payment/refund/COD](docs/05-business-rules/PAYMENT_RULES.md), [2 bảng/18 fixture tiền](docs/05-business-rules/ORDER_PAYMENT_DECISION_TABLES.md), [sơ đồ tách đơn/nguồn tiền/posting](diagrams/uml/order-payment-states.md) |
| Khuyến mãi/trả hàng core | [Giá/mã/quota](docs/05-business-rules/PROMOTION_RULES.md), [điều kiện/nhận kiểm/liên kết hoàn](docs/05-business-rules/RETURN_REFUND_RULES.md), [3 bảng/19 fixture mô phỏng](docs/05-business-rules/PROMOTION_RETURN_DECISION_TABLES.md); đổi đầy đủ/full stacking vẫn ngoài core |
| Báo cáo và review rules | [10 chỉ số/grain/kỳ/as-of/coverage và2 snapshot mô phỏng](docs/05-business-rules/REPORTING_METRICS.md), [review38 rules/điểm bàn giao thiết kế](docs/05-business-rules/BUSINESS_RULES_REVIEW.md); chưa báo cáo chạy từ database |
| Thiết kế hệ thống core | [Kiến trúc/component/deployment](docs/06-system-design/SYSTEM_ARCHITECTURE.md), [context](diagrams/architecture/core-context.svg), [DFD Level0/1 cân bằng](diagrams/dfd/README.md); nguồn JSON/Mermaid và SVG/PNG, chưa ứng dụng chạy |
| Thiết kế dữ liệu MongoDB | [Nhúng/tham chiếu/khóa/index/transaction guard](docs/06-system-design/DATABASE_DESIGN.md), [từ điển field](docs/06-system-design/DATA_DICTIONARY.md), [4 góc ERD](diagrams/erd/README.md), [Class Diagram](diagrams/uml/classes.svg), [CRUD refinement](docs/04-requirements-specification/CRUD_MATRIX.md); chỉ thiết kế, chưa chạy database |
| UX và thiết kế màn | [Prototype chung/cách mở](designs/prototypes/README.md):44 Screen IDs low/high,3 staff views dùng chung,316ảnh Chrome; [UI review/120 AC có điểm thiết kế](docs/07-ui-ux-design/UI_REVIEW.md). Chưa chức năng ứng dụng hoặc AC Passed |
| Bằng chứng review | Kiểm nguồn, coverage, liên kết và biên bản nội bộ; test sản phẩm/UAT vẫn Not Run |
| Tương tác core | [27 cặp Activity–Sequence](diagrams/uml/functions/README.md), [10 Sequence chi tiết](diagrams/uml/sequences/README.md), [State Design](docs/06-system-design/STATE_DESIGN.md), [Sitemap/Screen Flow/Navigation Flow](docs/06-system-design/NAVIGATION_DESIGN.md); đủ thanh toán/thống kê/nhập hàng; mỗi Activity đúng1 final ở System; [review P06-04](docs/project-control/REVIEW_P06_04.md) |

Yêu cầu còn Proposed/Needs clarification, 24 OQ chưa đóng. Ngưỡng hiệu năng/khôi phục và một số policy chưa baseline; tài liệu hoàn thành không đồng nghĩa chức năng đã hoạt động.

## Nên đọc từ đâu?

1. [Business Objectives](docs/01-project-initiation/BUSINESS_OBJECTIVES.md), [BRD](docs/04-requirements-specification/BRD.md): lý do và mục tiêu đề xuất hệ thống.
2. [Process Register](docs/03-business-process-analysis/PROCESS_REGISTER.md): 15 quy trình và mô hình chi tiết.
3. [MVP và phạm vi đầy đủ được giữ lại](docs/04-requirements-specification/MVP_SCOPE.md): ranh giới phát hành, lý do và trade-off.
4. [SRS](docs/04-requirements-specification/SRS.md), [FRD](docs/04-requirements-specification/FRD.md), [Data Dictionary](docs/04-requirements-specification/DATA_DICTIONARY.md): hành vi mong đợi và dữ liệu logic.
5. [27 Use Case Specifications](docs/04-requirements-specification/use-cases/README.md), [nguồn UML chỉnh sửa](diagrams/uml/use-cases.puml), [hướng dẫn sơ đồ](diagrams/uml/README.md): actor, luồng chính/thay thế/ngoại lệ và Gherkin dự thảo.
6. [Role & Permission Matrix](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [kiến trúc hệ thống](docs/06-system-design/SYSTEM_ARCHITECTURE.md), [dữ liệu MongoDB](docs/06-system-design/DATABASE_DESIGN.md), [Review P06-02](docs/project-control/REVIEW_P06_02.md): phạm vi quyền, kiểm đã chạy và giới hạn.

Đầu vào thiết kế tiếp theo: [hướng giao diện web core](docs/04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff) đề xuất cửa hàng sáng/thoáng, chọn size/màu rõ, checkout dễ hiểu, timeline đơn tách tiền/giao và khu vận hành/Admin riêng. Có ba hành trình mô phỏng để trình bày khi có prototype; đã có prototype tương tác offline, chưa ứng dụng web chạy thật. Các điều kiện state/policy và khoảng trống trace vẫn được nêu rõ.

[Xem Use Case Diagram SVG](diagrams/uml/use-cases.svg) · [PNG](diagrams/uml/use-cases.png)


Bổ sung UML theo mẫu người dùng sau P04-03: [Activity checkout](diagrams/uml/activity/README.md) gồm hai swimlane và toàn bộ nút dừng/kết thúc ở System; [Sequence lịch sử nhập](diagrams/uml/sequence/README.md) gồm một Quản lý + hai Boundary + một Control + một Entity. Use Case chính chuyển thành tổng quan toàn phạm vi có nhãn Planned, vẫn giữ [bản chi tiết13 UC](diagrams/uml/use-cases-details.svg). [Review và giới hạn](docs/project-control/REVIEW_UML_STYLES.md). UC vận hành đã bổ sung ở P04-04; 15loại sơ đồ đã được review ởP06-06, chưa thực thi ứng dụng.

## Xem trước giao diện cửa hàng và tài khoản

![MODEVA P07-02 trang chủ mô phỏng — ảnh thời trang AI](designs/mockups/customer-discovery/previews/SCR-001-1440.png)

[Mockup và bộ ảnh các màn](designs/mockups/customer-discovery/README.md) · [Wireframe](designs/wireframes/customer-discovery/README.md) · [6 Screen Specifications](docs/07-ui-ux-design/CUSTOMER_DISCOVERY.md) · [Review P07-02](docs/project-control/REVIEW_P07_02.md). Clone repository rồi mở `designs/mockups/customer-discovery/index.html`, chọn màn/trạng thái ở thanh review đầu trang. Không cần cài đặt hoặc tài khoản. Có trang chủ, tìm/lọc/sort, chi tiết SKU/bảng size, đăng ký, đăng nhập và hồ sơ/địa chỉ. Ảnh AI, giá và hồ sơ đều mô phỏng. Form chỉ xem trước dữ liệu nhập, chưa tạo tài khoản, phiên, giỏ hoặc ghi database. Chưa website live.

[P07-03 mua hàng/đơn và94 screenshot](designs/mockups/customer-purchase/README.md) bổ sung14 màn: giỏ/voucher, checkout/consent, thanh toán MOCK, tra cùng ý định, lịch sử/chi tiết/timeline đơn, đề nghị hủy–trả–hoàn, phản ánh giao nhận, chính sách và khôi phục/thoát phiên. Mở `designs/mockups/customer-purchase/index.html` hoặc đi qua link giỏ mẫu từ trang khám phá. [Đối chiếu20 chức năng khách/60 AC](docs/07-ui-ux-design/CUSTOMER_FUNCTION_COVERAGE.md) ghi coverage trình bày có giới hạn và dependency backend, không AC sản phẩm Passed. [Review P07-03](docs/project-control/REVIEW_P07_03.md).

![MODEVA thiết kế giỏ — giá và mã mô phỏng, chưa checkout thật](designs/mockups/customer-purchase/previews/SCR-004-1440.png)

[P07-04 workspace vận hành/kỹ thuật](designs/mockups/admin-data/README.md) thêm10 màn và72 screenshot. Mở `designs/mockups/admin-data/index.html` để xem tồn, kiểm nhận, hàng trả, kiểm kê/điều chỉnh, catalogue/SKU, nhân viên, grant và audit theo scope. Role picker của công cụ review minh họa6 context: Kho không tự duyệt điều chỉnh/hoàn, Sales chỉ phần tồn được giao, Admin kỹ thuật có vùng identity/grant/security riêng. [Contract field/action/schema](docs/07-ui-ux-design/ADMIN_DATA_CONTRACT.md) · [Review P07-04](docs/project-control/REVIEW_P07_04.md). Đây là projection UI mô phỏng, chưa server authorization hoặc ghi database.

![MODEVA thiết kế tồn kho vận hành — lượng SKU giả lập](designs/mockups/admin-data/previews/SCR-025-1440.png)

## Xem trước Design System

![MODEVA Design System](designs/design-system/previews/overview-desktop.png)

P07-01 đủ đầu ra nền tảng thiết kế Proposed: logo SVG riêng, token trắng/đen/kem, typography tiếng Việt và18 nhóm thành phần. [Hướng dẫn thiết kế](designs/design-system/DESIGN_SYSTEM.md) · [Nguồn gallery HTML](designs/design-system/index.html) · [Bản xem mobile](designs/design-system/previews/style-guide-mobile.png) · [Nguồn asset](designs/design-system/ASSET_CREDITS.md). Clone rồi mở `designs/design-system/index.html` để xem, không cần cài đặt, font đã lưu kèm. Gallery chỉ minh họa thành phần, chưa ứng dụng MODEVA hoặc cửa hàng đã deploy.

## Database diagram

![MODEVA MongoDB database diagram](diagrams/erd/database-overview.png)

Tổng quan mới chọn12 collection/10 quan hệ tham chiếu. [SVG](diagrams/erd/database-overview.svg) · [Mermaid chỉnh sửa](diagrams/erd/database-overview.mmd) · [4 view chi tiết phủ24 collection/79 Ref path](diagrams/erd/README.md). Server phải kiểm tham chiếu; MongoDB không có foreign key SQL tự động. Chỉ thiết kế, chưa tạo database.

Hướng **BA Intern** trình bày yêu cầu, quy trình, rules, quyền và trace. Hướng **Developer Intern** trình bày kiến trúc, MongoDB/data contracts, transaction/retry và kế hoạch Next.js. Hiện có phân tích/thiết kế và công cụ tài liệu; ứng dụng chạy, test sản phẩm và deploy thuộc các mốc sau. [Nhận diện dự án](PROJECT_IDENTITY.md).

## Phân quyền tách biệt với Admin

Sáu vai trò có **phạm vi hành động, đối tượng và field khác nhau**. Đây là đặc tả đề xuất; kiểm thực thi quyền chờ ứng dụng được xây dựng.

| Vai trò | Phạm vi dự kiến | Giới hạn cần giữ |
|---|---|---|
| Admin | Quản trị kỹ thuật về danh tính, tập quyền và bảo mật trong capability được cấp | Không mặc nhiên duyệt hoàn tiền, điều chỉnh tồn hoặc ngoại lệ nghiệp vụ |
| Store Manager | Vận hành cửa hàng và duyệt có điều kiện theo thẩm quyền đã thống nhất | Vẫn kiểm hạn mức, ủy quyền và yêu cầu người duyệt độc lập |
| Sales Staff | Yêu cầu mua/đơn được giao và tác vụ thường lệ được phép | Gửi đề nghị hoàn khác duyệt/chạy hoàn; Order Ops dùng tập quyền giới hạn |
| Warehouse Staff | Nhập/kiểm nhận, kiểm đếm, tra kho, field soạn/bàn giao cần thiết | Không sửa trực tiếp số tồn, duyệt hoàn hoặc xem toàn bộ dữ liệu khách |
| Customer | Tài khoản, hồ sơ, giỏ và đơn thuộc mình đã xác minh | Không đổi ID để xem/sửa đối tượng người khác |
| Guest | Nội dung công bố và giỏ trong phiên của mình | Checkout/payment/tra đơn cần proof/policy đã chốt; số đơn/số điện thoại đơn thuần chưa đủ |

Server phải kiểm role/capability, ownership/phân công, field, mốc, bản và policy. **Quyền conditional chưa đủ điều kiện thì deny/chờ.** Chủ shop/Admin có thể cùng người; hai account không thành hai reviewer độc lập. Payment/carrier mock là tác nhân ngoài, không thêm vai trò ứng dụng.

## Công nghệ và triển khai dự kiến

| Thành phần | Định hướng |
|---|---|
| Web và API ứng dụng | Next.js + TypeScript, Node.js chạy logic server |
| Giao diện | Tailwind CSS + React components theo MODEVA; shadcn/ui là lựa chọn cho các phần sau |
| Database/truy cập dữ liệu | MongoDB + Node.js driver chính thức; thay định hướng PostgreSQL/Prisma trước đó |
| Hosting demo | Dự kiến Vercel cho Next.js và MongoDB Atlas; còn kiểm cấu hình/quyền/giới hạn trước deploy |
| Cấu trúc backend | Ban đầu tổ chức module/API trong Next.js, hiện chưa dự kiến tách NestJS riêng |

P09-01/P09-02 đã kiểm nền tảng và tài khoản local, iron-session/argon2 trên Node24/Windows và CI Linux. Quyền hosting/giới hạn/chi phí còn kiểm lúc deploy. Các luồng payment/carrier sẽ được mock có nhãn khi thực hiện; chưa kích hoạt dịch vụ trả phí.

## Cấu trúc và bước tiếp theo

`docs/` chứa hồ sơ nghiệp vụ/đặc tả/review; `diagrams/` chứa nguồn sơ đồ và hình xem; `scripts/` là công cụ tài liệu/setup; `src/` và `database/` chứa nền tảng ứng dụng. Chỉnh CSV/JSON nguồn rồi sinh lại view theo hướng dẫn trong register/review. Toàn bộ nguồn/phỏng vấn cũ được giữ trong Git.

Bước tiếp theo khi được giao: **P09-03 theo prompt đã chia**, giữ current server authorization và Design System. Full-scope hoãn tiếp tục được theo dõi.

Trong phạm vi core ưu tiên, hoãn UC chi tiết cho wishlist, NCC/đơn mua, cảnh báo tồn, review và thông báo tự động.5 FR nguồn vẫn trong catalogue/SRS/FRD, không xóa chức năng hoặc đổi release. P04-04 thêm42 scenario Gherkin dự thảo (lũy kế81), chưa phải test sản phẩm đã chạy.
