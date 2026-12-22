# Điểm tiếp tục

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

**P09-09 hoàn thành core tiếp nhận/phân công và xác nhận–xử lý đơn web local (2026-12-21).** Hàng đợi Manager domain/Sales assigned, bàn giao request–order cùng transaction, giữ creator/history/next work; T01 Pending→Confirmed và T02 Confirmed→Processing chỉ sau current authority/assignee/consent/revision/R/ledger/coupon/money guards. Không reserve/capture/issue/recognition lại. [Guide184](docs/09-development/ORDER_WORK_GUIDE.md), [ADR183](docs/09-development/ADR-009-ORDER-WORKFLOW.md), [review048](docs/project-control/REVIEW_P09_09.md).

`pnpm verify:orders` cuối Passed **50unit/146Mongo/90browser**:4foundation+10account+8catalogue+8stock+8inventory+12cart+14checkout+14payment+12order browser; lint/typecheck/build/peers/auditprod. [Receipt thực](docs/09-development/evidence/p09-09/validation.json) có197source hashes/46ảnh runtime. `pnpm verify:orders-evidence` kiểm freshness. Giữ snapshots P09-01…08 và316ảnh thiết kế, không cộng snapshot thành test mới. Thêm6route-method pairs API074/076/078/080/081/106, work064/lookup062 còn partial; tổng72non-health+2health theo scope, không112API/120AC hoàn tất.

A[b1814ea](https://github.com/conghung1234/modeva-fashion-commerce/commit/b1814ea9771a94e93f77a2606d7af126030031f2) backend đã kiểm/push riêng; B[2bcd05f](https://github.com/conghung1234/modeva-fashion-commerce/commit/2bcd05f8d46cbcf4e908f62808e5f2d54b3224c8) UI/HTTP/recovery/runner/evidence đã kiểm/push riêng. [CI code cuối success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50820530064), [receipt đúng SHA](docs/09-development/evidence/p09-09/ci.json). C chỉ tài liệu/bằng chứng bàn giao, không đổi app source đã kiểm; hash theo Git log. Document/UTF-8/limited secret/gate và source/screenshot freshness checks Passed.

Manager C cần explicit offline simulated delegation đúng policy/user/identity binding cho2codes request.update_assigned/order.confirm_process; bootstrap policy không tự cấp quyền/reset. Sales W chỉ assigned:self, không self-claim hoặc union role để thành Manager domain; Admin kỹ thuật không business bypass. Receiver hiện hành phải đủ quyền/định danh, người giao mất scope sau bàn giao. Own Customer/Guest vẫn proof riêng/current session, không staff/own field union.

UI /van-hanh/don-hang và /van-hanh/tiep-nhan/[requestId] có receiver/reason/next step, explicit review và same-intent recovery qua reload. Browser storage chỉ refs/binding/mã lựa chọn, không contact/address/secret/free text; không lưu được hint thì không dispatch. Confirmed/Processing vẫn chưa physical giao/xuất kho; COD chưa thu, online cần source+posting đúng due. GET/deadline không nhả R/quota. Stack/Design System/6roles/24collections/368fields/migration0001 giữ nguyên.

Chưa social/POS request conversion, physical pack/handoff/ship/delivery/complete, cancel/returns/refunds/COD settlement/report/fullUAT/load/restore/deploy hoặc các ngoại lệ/opening kho còn thiếu. Đề xuất **P09-10: soạn/đóng gói và bàn giao hàng có nguồn**, rà phụ thuộc trước code; chỉ làm khi được giao, chưa tìm thấy prompt con gốc. ID tiếp DOC-SPEC-185/DEC-133/CTRL-REVIEW-049 nếu có nội dung thật.

**Prompt tiếp tục đề xuất:**

> Làm P09-10 — soạn/đóng gói và bàn giao hàng có nguồn theo contract hiện hành. Rà purpose/phân công Warehouse/Sales/Manager, current grants/policy/revision/R/money và nguồn physical trước code. Pack/label/ACK không tự Shipping; physical handoff đủ nguồn mới issue Q/R một lần cùng cancellation fence. Unknown giữ việc chờ, không nhả/issue/giao lại theo timeout. Giữ Design System/Mongo schema/nguồn mô phỏng, test DB/HTTP/UI/race/rollback/revocation, push từng nhóm và kiểm CI mã cuối; cập nhật bàn giao và dừng sau phần này. Scope đề xuất theo phụ thuộc, chưa tìm thấy prompt con gốc.

## Lịch sử đến P09-08

**P09-08 hoàn thành core thanh toán online mock local (2026-12-21).** Chủ đơn Guest/Customer khởi tạo từ Pending/online_mock, server giữ due/revision/consent/quyền hiện hành; intent/payment/operation/audit commit trước dispatch. Receipt nguồn tách posting, semantic economic dedup, timeout/unknown giữ cùng ý định, nguồn muộn/thu dư cần đối soát; không tự Confirmed/giao/refund/nhả tồn. [Guide182/demo/trace](docs/09-development/PAYMENT_GUIDE.md), [ADR181](docs/09-development/ADR-008-ONLINE-MOCK-PAYMENTS.md), [review047](docs/project-control/REVIEW_P09_08.md).

`pnpm verify:payments` cuối Passed **48unit/122Mongo/78browser** (4foundation+10account+8catalogue+8stock+8inventory+12cart+14checkout+14payment), lint/typecheck/build/peers/auditprod. [Receipt thực](docs/09-development/evidence/p09-08/validation.json) có183source hashes/40ảnh runtime; `pnpm verify:payments-evidence` kiểm freshness. Giữ snapshots P09-01…07 và316ảnh thiết kế; không cộng snapshot thành test mới. Thêm3route-method pairs API065/066/105 payment mode, mở capture cho062, tổng66non-health+2health;062/066/105 còn partial đa mode, không112API/120AC hoàn tất.

A[a39971f](https://github.com/conghung1234/modeva-fashion-commerce/commit/a39971f0d2074f44dd708fe1ea032d787f4a6ade) backend, B[679a8af](https://github.com/conghung1234/modeva-fashion-commerce/commit/679a8afd9d0e6a8b5ee8c822dfc6c7b475ce8919) UI/HTTP/recovery/runner/evidence và C[29cb050](https://github.com/conghung1234/modeva-fashion-commerce/commit/29cb05005bc9f10844eaf9c3c32569b7c4f15318) sửa tham chiếu gốc khi mất ACK commit đã kiểm/push riêng. [CI code C success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50810705124), [receipt API thực](docs/09-development/evidence/p09-08/ci.json) xác minh head_sha29cb050. Document/UTF-8/limited secret/gate và source/screenshot freshness checks Passed. Nhóm D chỉ tài liệu/bằng chứng bàn giao, hash cuối theo Git log; không đổi source ứng dụng đã kiểm.

UI có4kịch bản SUCCESS/FAIL/UNKNOWN/LATE và recovery cùng key qua reload sau mất request/response. SessionStorage chỉ orderId/version/scenarioKey/key, không PII/token/bearer. Nguồn no-effect phải có receipt hợp lệ mới cho ý định mới; mất receipt/posting proof giữ unknown/null và chặn thu mới. Guest order proof riêng/DB expiry và Customer current own capability, staff/stale account không fallback. Bootstrap payments additive/no-reset, credential riêng server-only trong .env.local ignored.

Thu mock thành công vẫn Pending/chưa giao/chưa sales recognition. Deadline chỉ review; GET/timeout không nhả R/quota hoặc tạo nghiệp vụ. Chưa tiền thật, assigned staff payment/COD settlement/cash POS, staff nhận/phân công/confirm/process/fulfillment/cancel/return/refund/report/fullUAT/load/restore/deploy; thiếu opening/ngoại lệ kho vẫn giữ giới hạn cũ. Stack/Design System/schema/6roles/24collections/368fields/migration0001 giữ nguyên, mọi dữ liệu/người/giá/nguồn đều mô phỏng.

Tiếp **P09-09 đề xuất: tiếp nhận/phân công và xác nhận–xử lý đơn theo quyền/nguồn**, rà API/workflow/phụ thuộc trước code; chỉ thực hiện khi được giao, chưa tìm thấy prompt con nguyên văn. ID tiếp DOC-SPEC-183/DEC-131/CTRL-REVIEW-048 khi có nội dung thật cần cấp.

**Prompt tiếp tục đề xuất (chưa thực hiện):**

> Làm P09-09 — tiếp nhận/phân công và xác nhận–xử lý đơn theo backlog/contract hiện hành. Rà nguồn/phân công và SIM-COM conditional authorities trước code; không tự bịa API/assignee hoặc Admin bypass. Tái kiểm current scope/grants/policy/order revision/consent/R; online chỉ confirm khi source và posting đủ due, unknown/liability giữ chờ. Giữ Design System/Mongo schema/nguồn mô phỏng, idempotency/fence/audit; kiểm DB/HTTP/UI/race/rollback/revocation. Commit/push từng nhóm, kiểm CI đúng mã cuối rồi cập nhật toàn bộ bàn giao. Dừng sau phần này; scope đề xuất theo phụ thuộc, chưa tìm thấy prompt con gốc.

## Lịch sử đến P09-07

**P09-07 hoàn thành core checkout nguyên tử và đơn Pending local (2026-12-21).** Giỏ có consent đúng quote còn hạn; server recheck owner/current grants/SKU/product/policy/A/quota rồi chốt request web converted→một Pending order/revision/address/pricing/consent, mọi R/reservation/journal/coupon usage/counter, cart close/quote consume/operation/audit cùng Mongo transaction/fence. Cùng key retry không tác động lặp, key/quote khác cùng cart không tạo hai đơn. [Guide180/demo/trace](docs/09-development/CHECKOUT_GUIDE.md), [ADR179](docs/09-development/ADR-007-ATOMIC-CHECKOUT.md), [review046](docs/project-control/REVIEW_P09_07.md).

Bộ kiểm chốt theo [receipt P09-07](docs/09-development/evidence/p09-07/validation.json):46unit/101Mongo/64browser (4foundation+10account+8catalogue+8stock+8inventory+12cart+14checkout), lint/typecheck/build/peers/auditprod;169source hashes/34ảnh runtime. `pnpm verify:checkout` và `pnpm verify:checkout-evidence` là lệnh hiện hành. Giữ snapshots P09-01…06 và316ảnh thiết kế, không cộng snapshot thành test mới. Thêm3business route-method pairs API061/063/064, mở checkout cho062, tổng63business+2health;062/064 còn partial theo scope, không112API/120AC hoàn tất.

A[4504046](https://github.com/conghung1234/modeva-fashion-commerce/commit/450404676dea3fc481cdd9ab3afddfbe648e3be6) backend đã kiểm/push riêng. B[0ba0760](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ba07607371e32e8297ae2113d546ac1a0484af2) UI/browser/runner/evidence và refinement lookup đúng purpose đã kiểm/push riêng. [CI code B success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50802990498), [receipt API thực](docs/09-development/evidence/p09-07/ci.json) xác minh head_sha0ba0760. Document/UTF-8/limited secret/gate và source/screenshot freshness checks Passed. Nhóm C chỉ README/tracking/review/CI receipt; hash cuối theo Git log.

UI consent, /don-hang/{id} và /don-hang theo MODEVA. Guest order cookie riêng24h kiểm expiry DB; cart proof không order PII, order proof không cart. SessionStorage chỉ cartId/quoteId/key, không PII/token/password; pending/unknown khóa chỉnh giỏ và recovery cùng key qua reload. Current account luôn ưu tiên, không staff/stale fallback. Web cash bị từ chối theo contract cash chỉ POS, sửa preview cũ P09-06; web pickup online_mock, delivery online_mock/COD. Stage policy checkout local đã bootstrap additive/no reset, không tạo kho/đơn/quyền.

Pending chưa Confirmed/paid/shipped/recognition. Online15phút/COD2giờ là hạn cần người đủ quyền rà, không TTL/GET/đồng hồ tự nhả R/quota. Chưa payment start/capture/COD settlement, staff request/POS/assignment/confirm/fulfillment/cancel/return/refund/report/fullUAT/load/restore/deploy. Unknown opening/reject-cancel/return_receipt/ngoại lệ kho vẫn chưa làm; không reset hoặc direct-set để chạy demo. Giữ stack/Design System/schema/6roles/24collections/368fields; mọi người/hàng/giá/địa chỉ mô phỏng, chưa mở bán.

Tiếp **P09-08 đề xuất: thanh toán online mock theo intent/source/posting/unknown và đọc trạng thái đúng scope**, sau rà contract/phụ thuộc, chỉ làm khi được giao. Chưa tìm thấy prompt con nguyên văn. ID tiếp DOC-SPEC-181/DEC-129/CTRL-REVIEW-047 khi có nội dung thật cần cấp.

**Prompt tiếp tục đề xuất (chưa thực hiện):**

> Tiếp tục P09-08 — thanh toán online mock trên Pending orders theo contract/SIM-COM-1. Rà current owner/order/revision/due và intent bền vững trước dispatch; adapter/source event server-only, idempotent economic effect, source confirmed khác posting known, timeout/late source giữ đúng unknown/việc đối soát. Không client paid/confirmed/amount hoặc bearer nguồn; không thu thật, auto giao/hoàn/nhả hàng theo timeout. Giữ MODEVA Design System/MongoDB/schema/quyền/Guest order proof, kiểm thử DB/HTTP/UI/race/duplicate events/unknown recovery, commit/push từng nhóm đã kiểm, kiểm CI code cuối và cập nhật bàn giao. Dừng theo phần này; mã/phạm vi là đề xuất backlog, chưa tìm thấy prompt con gốc.

## Lịch sử đến P09-06

**P09-06 hoàn thành core giỏ hàng và quote local (2026-12-21).** /gio-hang và nút thêm đúng variant tại chi tiết nối MongoDB; Guest/Customer own cart, không login merge. Giỏ20SKU/qty1…99, replace/xóa/một mã; quote5phút theo catalogue/known A/policy hiện hành, giá/phí/giảm/allocation tại server. Cookie Guest riêng24h kiểm expiry DB; staff/Admin kỹ thuật không dùng cart route. [Guide178/demo/trace](docs/09-development/CART_QUOTE_GUIDE.md), [ADR177](docs/09-development/ADR-006-CART-QUOTES.md), [review045](docs/project-control/REVIEW_P09_06.md).

`pnpm verify:cart` Passed **44unit/81Mongo/50browser** (4foundation+10account+8catalogue+8stock+8inventory+12cart), lint/typecheck/build/peers/auditprod. [Receipt154source hashes/29ảnh runtime](docs/09-development/evidence/p09-06/validation.json), `pnpm verify:cart-evidence` kiểm freshness. Giữ P09-01…05 và316ảnh thiết kế, không cộng snapshot thành test mới. Thêm6business route-method pairs API056…060/062, tổng60business+2health trong phạm vi;062 chỉ kind cart và SCR005 chỉ preview, không112API/120AC hoàn tất.

A[bfde6ab](https://github.com/conghung1234/modeva-fashion-commerce/commit/bfde6ab) backend và B[fdef53f](https://github.com/conghung1234/modeva-fashion-commerce/commit/fdef53f1b3817302a57848d8b0e6de32fd175bd7) UI/browser/runner/receipts cùng refinement effectivity/CartView đã kiểm/push riêng. [CI code B success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50795901327), [receipt API thực](docs/09-development/evidence/p09-06/ci.json) xác minh head_sha fdef53f. Document/UTF-8/limited secret/gate và source/screenshot freshness checks Passed. Nhóm C chỉ README/tracking/review/CI receipt bàn giao; hash cuối theo Git log.

Đã chạy `pnpm commerce:bootstrap` local, additive/no reset: pricing SIM-COM-1, coupon SIM-MODEVA10 mô phỏng10%/cap40k/min100k/tổng100lượt, hiệu lực UTC2026–2029; không sinh tồn, sửa grants/seed hoặc reset counter/reactivate stopped. Quote không R/quota usage/order/payment; unknown tồn/policy/mốc/counter giữ chờ, mã ngoài hiệu lực rejected, per-customer cần account/profile owned, không GuestID/contact giả. Lost-response retry cùng key một snapshot, không kéo hạn quote; giá/tồn/policy/consent phải kiểm lại ở checkout sau.

Chưa checkout/reservation/quota claim/order/payment/POS/promotion management/request quotes/report/fullUAT/load/restore/deploy. Unknown opening/reject-cancel/return_receipt/duyệt ngoại lệ kho vẫn chưa làm; không reset/direct-set để chạy demo. Giữ stack/schema/Design System,6roles/24collections/368fields. Dữ liệu/định danh/giá/địa chỉ mô phỏng, chưa mở bán.

Tiếp **P09-07 đề xuất: checkout nguyên tử từ cart quote và tạo đơn Pending**, sau rà contract/current ownership/consent/source policy/R/quota/idempotency và race. Chỉ làm khi được giao; chưa tìm thấy prompt con gốc. ID tiếp DOC-SPEC-179/DEC-127/CTRL-REVIEW-046 khi có nội dung cần cấp thật.

**Prompt tiếp tục đề xuất (chưa thực hiện):**

> Tiếp tục P09-07 — triển khai checkout từ cart quote và tạo đơn Pending nguyên tử theo SIM-COM-1/contract hiện hành. Rà quote expiry/cart-version/current catalogue-policy-owner và consent; chốt mọi R/quota/request–order link cùng operation/audit/fence, thiếu một SKU rollback toàn lô, chống đổi key/quote reuse tạo hai đơn. Giữ Guest order proof riêng, không dùng cart cookie đọc đơn, không client total/paid/hold/quota. Giữ MODEVA Design System/MongoDB/schema/quyền và dữ liệu mô phỏng; kiểm thử DB/HTTP/UI/race, commit/push từng nhóm đã kiểm, kiểm CI code cuối và cập nhật bàn giao. Dừng trong phạm vi phần này; mã/phạm vi là đề xuất theo backlog, chưa tìm thấy prompt con nguyên văn.

## Lịch sử đến P09-05

**P09-05 hoàn thành core kiểm kê và đề nghị–duyệt–áp điều chỉnh local (2026-12-21).** Trang /van-hanh/kiem-ke chụp book/version/mốc tại server, giữ quan sát gốc, submit, đề nghị đúng delta, Manager duyệt độc lập với người đếm và đề nghị, chỉ người được giao áp kho. Tái kiểm current grants/authority/person proof cả retry; Admin kỹ thuật không có business authority mặc định. [Guide176/demo/trace](docs/09-development/INVENTORY_GUIDE.md), [ADR175](docs/09-development/ADR-005-INVENTORY-COUNTS.md), [review044](docs/project-control/REVIEW_P09_05.md).

`pnpm verify:inventory` Passed: **40unit/64Mongo/38browser** (4foundation+10account+8catalogue+8stock+8inventory), lint/typecheck/build/peers/auditprod. [138source hashes/26ảnh runtime](docs/09-development/evidence/p09-05/validation.json) riêng P09-05; giữ P09-01…04 và316ảnh thiết kế. Freshness kiểm bằng `pnpm verify:inventory-evidence`. Thêm5business route-method pairs API039/040/044/045/046; mở kind ở035/036/041/047, tổng54business+2health trong phạm vi. API đa kind vẫn partial, không112API/120AC hoàn tất.

A[0ad3539](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ad353994d4b4ddab7fe3b9153edeed190ff2108) backend và B[a669297](https://github.com/conghung1234/modeva-fashion-commerce/commit/a669297f890b7ec84c1893fd47629ef2bb4ac442) UI/browser/runner/evidence cùng audit Approval trước/sau đã push main riêng sau kiểm. [CI code B success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50791755890), [receipt API thực](docs/09-development/evidence/p09-05/ci.json) xác minh head_sha a669297. Document/UTF-8/limited secret/gate và source/screenshot freshness checks Passed. Nhóm C chỉ README/tracking/CI receipt; hash cuối theo Git log.

Known physical bridge đủ version/nguồn/mốc giữ delta gốc: book10/count9, nhận+2→book12/projected11, delta−1. Tồn đổi sau duyệt cần duyệt lại. Unknown/backdated/missing ledger hoặc adjustment khác chặn count cũ; không ép số đếm thành tồn. Một count-line chỉ một adjustment; Q+delta≥R, journal/projection/registry/audit cùng transaction. Chưa có reviewer độc lập thì giữ chờ, không thêm account cùng người để duyệt. Seed Chưa rõ vẫn Chưa rõ; chưa opening dương/unknown reconciliation, reject/cancel ngoài contract, return_receipt/duyệt ngoại lệ nhập, giỏ/quote/checkout/đơn/POS/tiền/report/fullUAT/load/restore/deploy. Dữ liệu/định danh hoàn toàn mô phỏng.

Tiếp **P09-06 đề xuất: giỏ hàng và quote theo catalogue/availability hiện hành**, trước checkout/đơn theo phụ thuộc; chỉ thực hiện khi được giao. Phạm vi nối tiếp từ backlog, chưa tìm thấy prompt con gốc. ID tiếp DOC-SPEC-177/DEC-125/CTRL-REVIEW-045 khi có nội dung cần cấp thật.

**Prompt tiếp tục đề xuất (chưa thực hiện):**

> Tiếp tục P09-06 — triển khai giỏ và quote theo contract/backlog hiện hành, catalogue/SKU thật và availability có nguồn; xác định rõ Guest/Customer cart ownership, giá/policy/version và quote expiry trước code. Giữ MODEVA Design System, MongoDB, quyền server, version/idempotency/fence và dữ liệu mô phỏng. Không coi thêm giỏ/quote là giữ hàng hoặc đã checkout/thu tiền. Kiểm thử DB/HTTP/UI/race theo phạm vi, commit/push từng nhóm đã kiểm và chốt CI code cuối; dừng sau phần này. Mã/phạm vi là đề xuất nối tiếp, chưa tìm thấy prompt con nguyên văn.

## Lịch sử đến P09-04

**P09-04 hoàn thành core đọc tồn và nhập/kiểm nhận local (2026-12-21).** Trang /van-hanh/kho có Q/R/A/H/I, sổ nguồn, phiếu nhiều SKU, thực nhận, kiểm đạt/cách ly và H→Q. Manager/Kho đúng capability, Sales assigned availability, Admin kỹ thuật deny. [Guide174](docs/09-development/STOCK_GUIDE.md), [ADR173](docs/09-development/ADR-004-STOCK-RECEIVING.md), [review](docs/project-control/REVIEW_P09_04.md).

pnpm verify:stock Passed:37unit/48Mongo/30browser (4foundation+10account+8catalogue+8stock), lint/typecheck/build/peer/auditprod;128source hashes/22ảnh runtime riêng P09-04. Freshness/document/gate checks Passed. Giữ snapshot P09-01…03 và toàn bộ thiết kế cũ.9route-method pairs mới, tổng49business routes theo scope; các API đa kind vẫn partial receipt, không112API/120AC đầy đủ.

A[a41932a](https://github.com/conghung1234/modeva-fashion-commerce/commit/a41932a) backend và B[f27fcd4](https://github.com/conghung1234/modeva-fashion-commerce/commit/f27fcd455d3916ae6230aa6fffcdc50dcc77da07) UI/guards/browser/receipts đã push main riêng sau kiểm. CI code B đã success. Bản sửa C[8a2c913](https://github.com/conghung1234/modeva-fashion-commerce/commit/8a2c9132515223987e93e4c5addb0d3961d0a020) chuẩn hóa OperationView đã kiểm lại toàn bộ37/48/30 và push riêng; [CI code C success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50752217601), [receipt API thực](docs/09-development/evidence/p09-04/ci.json). Nhóm D chỉ README/tracking/CI receipt, hash cuối theo Git log.

Không tự tạo số dư cho seed. Opening-zero CLI chỉ explicit verified-empty simulation, từ chối history/physical observations/no reset. Thiếu nguồn hoặc quá dự kiến giữ pending_review/needs_review, không apply stock. Chưa count/adjustment/return_receipt/duyệt ngoại lệ/giỏ/checkout/đơn/POS/tiền/report/fullUAT/load/restore/deploy. ID tiếp DOC-SPEC-175/DEC-123/CTRL-REVIEW-044 nếu cần thật.

Tiếp **P09-05 đề xuất: kiểm kê và đề nghị–duyệt–áp điều chỉnh có căn cứ/maker-checker**, rồi giỏ/quote/checkout theo phụ thuộc. Đây là phạm vi nối tiếp từ backlog, không nguyên văn bộ prompt con cũ; chưa thực hiện.

**Prompt tiếp tục đề xuất (chưa thực hiện):**

> Tiếp tục P09-05 — kiểm kê và đề nghị/duyệt/áp điều chỉnh tồn theo contract. Chụp book/version/mốc, xử lý drift theo sổ nguồn, requester/approver khác personKey có evidence, quyền hiện hành và Q+delta≥R. Giữ workflow chờ khi thiếu nguồn/authority, không reset hoặc direct-set balance để làm test xanh. Giữ MODEVA Design System/MongoDB, kiểm thử DB/race/server quyền và UI, commit/push từng nhóm đã kiểm; dừng sau phần này. Phạm vi P09-05 là đề xuất theo backlog hiện tại, chưa tìm thấy prompt con gốc.

## Lịch sử đến P09-03

**P09-03 hoàn thành core catalogue/SKU và khám phá sản phẩm local (2026-12-21).** Danh mục, product draft/publish/retire, SKU, ảnh core/size guide; public search/filter/sort/keyset/detail/availability; Warehouse proposal; immutable publication policies. Giữ sáu vai trò/Next.js/TypeScript/Node.js/MongoDB và Design System. [Hướng dẫn](docs/09-development/CATALOGUE_GUIDE.md), [review](docs/project-control/REVIEW_P09_03.md).

Runtime mới: /san-pham, /san-pham/[productId], /van-hanh/san-pham, /thong-tin và /thong-tin/[policyKey].22route-method pairs mới, tổng40business routes theo scope; không112API đã hoàn thành. Dữ liệu/ảnh/giá và nguồn giả lập đều mô phỏng. Seed vẫn2mẫu/6SKU, tồn chưa có chứng từ nên unknown; không set tồn qua catalogue. Chưa commerce checkout/order/POS/payment/refund/report hoặc deploy.

pnpm verify:catalogue Passed:33unit/35Mongo/22browser, lint/typecheck/build/peer/auditprod;116source hashes/18ảnh runtime riêng P09-03. Freshness/document/gate checks Passed; snapshot cũ giữ nguyên. Code [2f3ae04](https://github.com/conghung1234/modeva-fashion-commerce/commit/2f3ae0490388ac1e64a80311818418fd861194e2) đã push main. CI code A đã success trên Ubuntu/Chromium. Bản sửa giữ mẫu khi phân trang [0b81482](https://github.com/conghung1234/modeva-fashion-commerce/commit/0b81482) đã kiểm lại toàn bộ33/35/22 và push riêng; CI bản sửa cũng [success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50747176186), [receipt thật](docs/09-development/evidence/p09-03/ci.json). Nhóm C chỉ tài liệu/receipt, hash cuối theo Git log. Tiếp P09-04 **đề xuất** kho core đọc tồn/nhập–kiểm nhận/chứng từ nguồn; chưa thực hiện. Chi tiết các ca kiểm và giới hạn workflow theo guide/review. ID tiếp DOC-SPEC-173/DEC-121/CTRL-REVIEW-043 nếu cần thật.

**Prompt tiếp tục đề xuất (chưa thực hiện):**

> Tiếp tục P09-04 — triển khai kho core: xem tồn theo quyền, nhập hàng và kiểm nhận có chứng từ/nguồn, tính Q/R/A/H/I và ghi stock movements thật trong MongoDB. Đọc contract/quy tắc kho và đối chiếu phạm vi trước code; giữ current grants, version/idempotency/fence và Design System. Không reset dữ liệu, không set tồn qua catalogue; kiểm thử và commit/push từng nhóm hoàn thành. Dừng sau phạm vi phần này. Mã/phạm vi P09-04 là đề xuất nối tiếp từ backlog, chưa tìm thấy bản chia prompt gốc.

## Lịch sử đến P09-02

**P09-02 hoàn thành core tài khoản/phân quyền local (2026-12-21).** Đăng ký/đăng nhập/đăng xuất, phiên8h kiểm DB, hồ sơ/sổ địa chỉ, stafflocked/state/grants, contact khách theo assignment và tạo unverified từ request được giao. Giữ giao diện MODEVA và MongoDB. [Guide/demo accounts](docs/09-development/ACCOUNT_GUIDE.md), [ADR169](docs/09-development/ADR-002-ACCOUNTS.md), [review](docs/project-control/REVIEW_P09_02.md).

Mở [đăng nhập](http://127.0.0.1:3000/dang-nhap). `pnpm auth:bootstrap` đã chạy local; năm mật khẩu riêng ở .credentials/p09-02.local.json, secret trong .env.local, cả hai Git ignored. Guest không account. Admin chỉ kỹ thuật; Manager/Sales chỉ contact trong việc được giao; Customer chỉ own. Dữ liệu/ảnh/identity/enquiry đều mô phỏng.

Lint/typecheck/build/peer/audit prod Passed;30unit/22Mongo integration/14browser Passed. [Receipts100source hashes/11ảnh](docs/09-development/evidence/p09-02/validation.json), `pnpm verify:accounts-evidence` kiểm freshness. Test namespace riêng; outage nền tảng vẫn ready503/live200/no fallback/recovery. Snapshot P09-01 và toàn bộ UML/316ảnh thiết kế cũ được giữ. API runtime18route-method pairs trong scope, API047 mới kind profile/grant; không toàn112API/120AC.

Đã push riêng A[d172bcd](https://github.com/conghung1234/modeva-fashion-commerce/commit/d172bcd4e2d9077bb5b83da457fbacd64775f77a) và B[a6cace7](https://github.com/conghung1234/modeva-fashion-commerce/commit/a6cace77ce722c4e030c9eca23f5790d32adc8f7). C README/tiến độ/review/CI receipt sau kiểm; hash cuối theo Git log. [CI code B](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50741672799), trạng thái theo run thực/receipt bàn giao.

**Tiếp P09-03 theo trình tự prompt đã chia khi được giao; chưa tự bắt đầu.** Giữ auth/session/current-grant guards, version/idempotency/fence, role Admin kỹ thuật tách business authority và Design System. Chưa cart/checkout/order/POS/payment/refund/report runtime/UAT/load/restore/deploy. Trusted-IP adapter trước triển khai nhiều người dùng; auth retention CLI thủ công, chưa scheduler. ID tiếp DOC-SPEC-171/DEC-119/CTRL-REVIEW-042/API-113 nếu thực sự cần cấp mới.

## Lịch sử bàn giao P09-01

**P09-01 hoàn thành nền tảng chạy local (2026-12-21).** Next.js/TypeScript/Node.js, MongoDB replica set, migration/validator/index cho24collections, seed tối thiểu2categories/2products/6SKUs. Trang chủ đọc DB thật, giữ Design System/Lora/Be Vietnam Pro/ảnhAI; trang trạng thái gọi hai health endpoints. Mở [web local](http://127.0.0.1:3000), [trạng thái](http://127.0.0.1:3000/trang-thai), [hướng dẫn Windows](docs/11-deployment/LOCAL_SETUP.md), [ADR](docs/09-development/ADR-001-FOUNDATION.md), [review](docs/project-control/REVIEW_P09_01.md).

Lint/typecheck/production build Passed;17unit/6Mongo integration/4browser cases Passed, có [receipts/61source hashes/4ảnh runtime](docs/09-development/evidence/p09-01/validation.json). Đã thử tắt DB thật: ready503/không fallback catalogue, bật lại phục hồi200. Seed/migration chạy lại không nhân dữ liệu; kiểm BSON/unique SKU/Q≥R/rollback transaction/no-overwrite trên DB test.42source/design gate checks vẫn Passed; không dùng chúng thay app tests.

Đã push riêng A [8c37cc1](https://github.com/conghung1234/modeva-fashion-commerce/commit/8c37cc150e3b7b0112156820a2ade7ee773ff698) app/database/guide và B [aaf6da1](https://github.com/conghung1234/modeva-fashion-commerce/commit/aaf6da11e314f3e8044049f2729ec78fa8c37c04) CI/evidence/check tooling. [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml) đã có [run Passed cho code commit B](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50736745005), từ checkout sạch trên Ubuntu/Chromium; [receipt](docs/09-development/evidence/p09-01/ci.json). Nhóm C README/review/tracking commit,push sau kiểm, hash cuối theo Git log.

**Phạm vi:** dữ liệu/ảnh/giá đều mô phỏng, chưa mở bán. Chưa auth/RBAC/cart/checkout/POS/payment/refund/reporting nghiệp vụ hoặc deploy Vercel/Atlas.112API vẫn contract; hai health endpoints là kỹ thuật, không nhận đã implement112API/120AC. Giữ nguyên31coreFR/6roles/24collections/368fields và toàn bộ thiết kế. Seed chưa có stock/accounts/orders, không đủ TR-001 hoặc Phase10.

**Tiếp khi được giao: P09-02 — đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ/khách hàng/nhân viên và phân quyền sáu vai trò theo contract.** Giữ MongoDB và kiểm current grants/object/field/server, Admin kỹ thuật tách business authority, không account giả hoặc cùng người2account làm reviewer. Chưa tự thực hiệnP09-02. ID tiếp DOC-SPEC-169/DEC-117/CTRL-REVIEW-041/API-113 nếu có nội dung cần cấp thật.

Nguồn code: src/app +src/components +src/lib/server, database/environment/client/schema/migrations/fixtures/seeding/verification. Chạy pnpm verify:foundation để ghi evidence thật; pnpm verify:evidence kiểm freshness. Git bỏ qua .env.local/node_modules/.next/next-env.d.ts/test-results; không commit secrets/build output. Node24/pnpm11/Mongo8.0.40; app host3000/DB loopback27018. Giữ Docker Desktop chạy để truy cập web; dừng/mở lại theo LOCAL_SETUP.

> Tiếp tục P09-02 — triển khai tài khoản, phiên đăng nhập và phân quyền sáu vai trò theo SIM-FND-1/SIM-COM-1, giữ giao diện MODEVA và MongoDB. Kiểm quyền server, ghi rõ mô phỏng, commit và push từng nhóm đã kiểm.

## Lịch sử trước P09-01

**Review lại P08-01 hoàn thành: Ready for Development cho core mô phỏng (2026-12-21). Chưa code ứng dụng.** [Báo cáo gate](docs/04-requirements-specification/REQUIREMENTS_REVIEW.md), [baseline nghiệm thu/17path dispositions](docs/04-requirements-specification/CORE_GATE_BASELINE.md), [68Must](docs/04-requirements-specification/gate-must-have-review.json), [42check receipts](docs/04-requirements-specification/gate-check-evidence.json), [review bàn giao](docs/project-control/REVIEW_P08_01.md).

Đã xử lý bảy finding ở mức thiết kế: BRL-039/request-link-assignment và UC mappings; SRS/targets mô phỏng; 31FR có tiêu chí FRD positive/negative/boundary và AC selection đúng nội dung; 9SHR/4TR có basis riêng; 24OQ có disposition theo scope. Thêm hai read DTO API-111/112, tổng112API/199schemas/896exactlinks. Không giả business approval hoặc product tests Passed.

42 source/document/contract/design commands đã chạy Passed; 997 input hashes khớp Git index (text LF/binary raw). Lần đầu có ba nhóm UI document views stale, đã giữ GateBlocked, tái tạo docs và chạy lại đủ42. 4UI manifests/316ảnh không đổi; chưa API/authz/DB/races/load/restore/UAT/deploy. RTM/Excel vẫn103paths,83API support/80Screen support; raw Planned cho nhánh phụ thuộc đã giải trình hoặc ngoài core, không tạo ID giả. Giữ31FR core/27UC/40US/120AC/6roles/8states/12edges/24collections/368fields.

Nhóm A [e8fb83b](https://github.com/conghung1234/modeva-fashion-commerce/commit/e8fb83b0765deeafaab29d744167e93d69716fb3) sửa gap/baseline/contract/RTM-Excel và B [a399476](https://github.com/conghung1234/modeva-fashion-commerce/commit/a399476192282068a63c77807a7f0644837af5eb) gate/receipts/acceptance/UI docs đã push riêng, local/remote main khớp. Nhóm C README/review/tracking push sau kiểm, hash cuối theo Git log.

**Tiếp theo khi được giao: P09-01 — nền tảng ứng dụng, giữ Next.js/TypeScript +Node.js/MongoDB driver và Design System hiện có.** Template P09 cũ nhắc PostgreSQL/Prisma đã được lựa chọn MongoDB của người dùng thay thế; không quay lại stack cũ. Khóa versions/tương thích bằng nguồn chính thức lúc triển khai, cấu hình Mongo replica set/secret/bootstrap/migration và seed tối thiểu theo P09-01; chưa thực hiện trong lượt review này. Tiếp DOC-SPEC-167/DEC-115/CTRL-REVIEW-040/API-113 nếu có nội dung cần cấp thật.

Nguồn hiện hành: core-gate-baseline.json/SIM-GATE-1 và hai decision packs; OpenAPI/API guides; Mongo dictionary/architecture; Design System/44Screen IDs. `requirements_gate_pipeline.py --check` kiểm freshness; khi đổi inputs chạy `--run-checks`, không dùng receipt cũ. API tooling không là application dependencies.

> Tiếp tục P09-01 — khởi tạo nền tảng MODEVA theo Next.js/TypeScript, Node.js và MongoDB đã chốt, giữ Design System; xác minh phiên bản/tương thích, thiết lập môi trường và seed tối thiểu đúng phạm vi P09-01. Ghi rõ mô phỏng, commit và push từng nhóm đã kiểm.

## Lịch sử tại P06-06 trước review gate lại

**P06-06 hoàn thành thiết kế API giao dịch core và System Design Review (2026-12-21). Chưa code ứng dụng.** [12 quyết định mô phỏng](docs/06-system-design/COMMERCE_DECISIONS.md), [OpenAPI](docs/06-system-design/api/openapi.yaml), [guide giao dịch](docs/06-system-design/TRANSACTION_API_GUIDE.md), [review 15 loại sơ đồ/44 Screen IDs](docs/06-system-design/SYSTEM_DESIGN_REVIEW.md), [review phần này](docs/project-control/REVIEW_P06_06.md).

Thêm 55 API giao dịch API-056…110, giữ 55 API nền tảng; tổng 110 operations / 194 schemas / 863 exact links. Có cart/quote/checkout/request/POS/order/giao/hủy/trả/hoàn/promo/COD/report/audit và adapter mock server-only. SIM-COM-1 chốt giá/rounding/quota/expiry/state guards/returnwindow/recognition/authority/targets NFR; toàn bộ là lựa chọn mô phỏng chưa đo, không real shop approval.

Giữ 24 collections / 368 fields / 6 roles, chỉ thêm 2 kind registry purchase_request/promotion; không ứng dụng/API handlers, DB connection/seed, framework dependencies hoặc deploy. UI 44 IDs / 316 ảnh giữ nguyên; review handoff đã nêu field/version/masks cần theo contract mới khi code. Activity một final ở System, Sequence một actor +2 Boundary +1 Control +1 Entity không đổi.

OpenAPI/schema/trace/DTO checks Passed, commerce 17 valid /31 invalid examples và 10 tình huống số học/mô hình, foundation 13 valid /23 invalid vẫn Passed. RTM Markdown/Excel 83/103 paths có API support trên 31 FR; 20 Planned gồm 10 core paths thiếu story +10 non-core.15 BRL-gap /13 core Screen-gap paths và 24 OQ giữ thật. Các kiểm này không là API/authz/concurrency/DB/UAT/load/restore tests.

Đã push riêng nhóm A [0fae842](https://github.com/conghung1234/modeva-fashion-commerce/commit/0fae842) quyết định/model và nhóm B [5d71ba3](https://github.com/conghung1234/modeva-fashion-commerce/commit/5d71ba3faff84c95e8a73e91e5c1516b6ce681bf) contract/guide/review/RTM+Excel; local/remote main khớp sau push. Nhóm C README/review/tracking push sau kiểm, hash cuối theo Git log.

**Tiếp: review lại P08-01 theo inputs mới → chỉ chuyển P09 khi gate đủ điều kiện và được giao.** Gate cũ là snapshot Blocked trước API; phải cập nhật checker/inputs, rà acceptance 68 Must/trace gaps/policy overlay, không chỉ chạy checker cũ hoặc đổi Ready. Không tự thực hiện gate/P09 trong lượt này. Tiếp DOC-SPEC-166/DEC-113/CTRL-REVIEW-039/API-111 nếu có nhu cầu cấp ID thật, không tạo TC/BUG/CR giả.

Nguồn tái tạo: commerce_api_pipeline.py --write; system_design_review.py --write; traceability_pipeline.py --write rồi Artifact Tool builder --rtm-only. Kiểm contract bằng check_commerce_api.py --check-evidence và check_foundation_api.py; validator dependencies chỉ trong tmp theo validation-requirements.txt. Không rerun browser hoặc sửa 316 ảnh khi UI source không đổi.

> Tiếp tục P08-01 — review gate lại theo contract P06-05/P06-06, chốt disposition các gap còn lại theo core để sớm dựng web. Ghi rõ mô phỏng; chưa code ứng dụng và commit, push từng phần đã kiểm.

## Lịch sử tại P06-05

**P06-05 hoàn thành thiết kế API nền tảng core (2026-12-21). Chưa code ứng dụng. Gate gần nhất vẫn Blocked, cần review mới sau P06-06.** [OpenAPI](docs/06-system-design/api/openapi.yaml), [guide](docs/06-system-design/API_DESIGN_GUIDE.md), [10 quyết định mô phỏng](docs/06-system-design/FOUNDATION_DECISIONS.md), [registry/trace](docs/06-system-design/API_TRACEABILITY.md), [review](docs/project-control/REVIEW_P06_05.md).

55 operations API-001…055,106 schemas,281 exact API–FR–UC–US–AC links. Auth/account/profile/address, quyền/staff, catalogue/SKU/ảnh core, search, availability/kho, chứng từ nhận/kiểm/điều chỉnh/nhận trả vật lý có contract. Không supplier/PO/media upload/full exchange hoặc API đơn/tiền/report của P06-06. Toàn bộ data/decision là mô phỏng; không endpoint chạy hoặc auth/DB thật.

SIM-FND-1 chốt email/login và không merge contact, iron-session +argon2 theo thư viện có sẵn, phiên8h/Guestproof riêng24h choP06-06, quyềnC có authority/scope, input/qty/money/version/error/pagination20-max50/retry, source kiểm nhận/maker-checker.24collections/368fields/6roles giữ nguyên; operations.kind thêm profile/stock_document, không thêm field/collection hoặc sửa quyền canonical.

OpenAPI/schema validator Passed,13 valid +23 invalid examples;27nhóm regression tài liệu/thiết kế Passed và các kiểm affected đã chạy lại. Có evidence/tool versions/hash, không product/API/authz/concurrency/UAT tests.4UI manifests/316ảnh không đổi. RTM/Excel:23/103paths có API foundation trên12FR,80paths API Planned; TC Planned/Implementation Not Started/Product Not Run.15BRL-gap paths/13coreScreen-gap paths và24OQ không bị che.

NhómA [3489b96](https://github.com/conghung1234/modeva-fashion-commerce/commit/3489b96c2353e579e4d8eb948897d0e17e93924c) decisions/model; nhómB [caf58a6](https://github.com/conghung1234/modeva-fashion-commerce/commit/caf58a619220c3b6c43b7c3547911c9c401d4194) OpenAPI/guide/trace/RTMworkbook đã push riêng `main`, HEAD/remote khớp. NhómC README/review/tracking push sau kiểm, hash cuối theoGitlog. Bước tiếp: **P06-06 API giao dịch core và System Design Review → chạy lại P08-01**. Không tự thực hiệnP06-06 hoặcP09 trong lượt này.

Nguồn/công cụ: foundation-decisions.json và foundation_api_pipeline.py là source quyết định/declarative contract; openapi.yaml/api-register.json/api-trace.json là views. Chạy checker cần dependencies công cụ tài liệu theo api/validation-requirements.txt vào tmp/p06-05/python-deps; không app dependencies. `foundation_api_pipeline.py --check`, `check_foundation_api.py --write-evidence`; RTM qua traceability_pipeline.py, Excel qua Artifact Tool builder `--rtm-only`.

P06-06 giữ API-001…055, cấp tiếp API-056; hợp nhất generator/source để không ghi đè phần đã có. Tiếp giỏ/giá/mã/checkout/đơn/POS/payment/giao/hủy/trả eligibility/hoàn/COD/report/audit theo core, dùng lại MoneyVnd/errors/guards/registry. Không dựng endpoint wishlist/review/export/PO ngoài core. Rà các quyết định còn thiếu về mốc/TTL/quota/rounding/returnwindow/refund/recognition và targetNFR, rồi review15loại sơ đồ theo scope.

Gate P08-01 ở phần lịch sử là snapshot trước API; input hashes/API-presence assertions cũ không còn bằng chứng freshness. Không sửa snapshot/đóng OQ/flipReady để bỏ gate. Cần thực hiện review mới sau P06-06; product tests vẫnNotRun. Các helper assigned-customer chưa tự nhận Screen/action allocation mới; đồng bộ field UI (password15, own profile/address, bindingVersion, masks) khi review tích hợp, chưa sửa prototype có evidence chỉ để đổi nhãn.

> Tiếp tục P06-06 — API giao dịch core và System Design Review, chốt các quyết định mô phỏng còn cần cho contract, làm gọn để sớm dựng web. Chưa code ứng dụng; commit, push từng nhóm đã kiểm. Sau đó chạy lại P08-01.

## Lịch sử tại P08-01 trước API foundation

**Đã rà soát P08-01 (2026-12-21); Requirement Review Gate: Blocked. Chưa Ready for Development hoặc cho phép P09-01/code ứng dụng.** [Báo cáo gate99dòng](docs/04-requirements-specification/REQUIREMENTS_REVIEW.md), [68Must Have theo từng tầng](docs/04-requirements-specification/gate-must-have-review.json), [evidence37kiểm đã chạy](docs/04-requirements-specification/gate-check-evidence.json), [review phần này](docs/project-control/REVIEW_P08_01.md).

Đã kiểm12mục Phase8 theo core;5mục đủ hiện vật/nhất quán thiết kế trong scope,7mục Blocked.37source/document/design checks Passed,101input hashes khớp Git index sau chuẩnLF cho text; không phải37test sản phẩm. Mọi dữ liệu/nghiệp vụ và vai trò quyết định đều mô phỏng. UI44ScreenIDs/316ảnh giữ nguyên, chưa app/API/MongoDB/runtime/UAT/deploy.

7nhóm còn thiếu có điều kiện đóng cụ thể: OpenAPI/contract; quyết định policycore; identity/Guestproof/quyền; exacttrace; targethiệunăng/restore; acceptance roll-up; reviewtíchhợp sauAPI. RTM còn15BRLgap paths (10core/6FR,5noncore) và13coreScreen-gap paths; không tạo trùng để hếtPlanned.68Must =30FR/15NFR/10BR/9SHR/4TR,120AC story-level không nghiệm thu mọiFR.24OQ giữ8partial/16Open/0Closed; NFR010/011 thiếu target khác với load/restore tests chưa chạy.

Sửa nhỏ: FRD020 bỏ tham chiếu “qua011” dễ hiểu nhầmPOS, ghi rõ H→Q qua kiểm đạt có nguồn; validation P04-07 có nhãn snapshot và link gate/44ScreenIDs/12edges/DesignSystem hiện hành. Không thayCSV yêu cầu,38BRL/27UC/40US/120AC/quyền/Mongo schema/UML/RTMworkbook hoặc tự chốt policy.

Nhóm review/evidence/sửa nhỏ [5a55f8d](https://github.com/conghung1234/modeva-fashion-commerce/commit/5a55f8dcae36c761ce8477ce220f6840f1a22341) đã push riêng `main`, HEAD/remote khớp. Nhóm README/tiếnđộ/bàn giao push sau kiểm, hash cuối tra Gitlog. Bước gần nhất: **P06-05 API nền tảng core → P06-06 API giao dịch/review thiết kế → chạy lại P08-01**. Gate chỉ được Ready khi có căn cứ đóng thiếu sót; dừng trướcP09-01.

Công cụ tái review: `python -X utf8 scripts/requirements_gate_pipeline.py --run-checks` chạy37checks rồi sinh report/68MustHave và evidence/hash; `--check` kiểm freshness. Sau sửa nguồn liên quan phải chạy lại; không đổi cờ Ready hoặc xóa OQ/gap để qua gate. Kết quả thực thi API/DB/quyền/races/load/restore/SimulatedUAT thực hiện ở phần sau khi có app, không là prerequisite kết quả Passed trướccode.

> Tiếp tục P06-05 theo core: thiết kế API xác thực/tài khoản/quyền, catalogue/SKU/tìm kiếm và kho; chốt các quyết định mô phỏng cần cho contract, làm gọn để sớm dựng web. Chưa code ứng dụng. Commit, push từng nhóm đã kiểm; sau P06-06 chạy lại P08-01.

## Lịch sử bàn giao tại P07-05

**P07-05 đủ đầu ra core/review nội bộ Designed-Draft-Proposed (2026-12-21).** [Mở prototype chung](designs/prototypes/index.html), [cách mở/gallery](designs/prototypes/README.md), [17staff views vận hành](docs/07-ui-ux-design/ADMIN_OPERATIONS.md), [UI Review](docs/07-ui-ux-design/UI_REVIEW.md), [review phần này](docs/project-control/REVIEW_P07_05.md).

14 Screen IDs mới SCR-018…024/031…037 +3staff views15/16/17, tổng44/44 IDs low/high/spec. Giữ Design System,27UC/31coreFR/6roles; chưa app/routes/API/MongoDB/deploy. Queue/request/order/editdrawer/pack/handoff/cancel/POS/promo/returns/refunds/COD/report-drilldown có bản mẫu offline.

P07-05:63 Screen–AC links/45AC duy nhất (bổ sung42 AC chưa có điểm thiết kế); hợp4models173links/120AC có lý do Partial-UI/Deferred-server. Không120 AC Passed. RTM có80/103paths có Screen support,23Planned gồm13corepaths thiếu exact story/AC+Screen match và10non-core; mọi31coreFR có ít nhất1 Screen.15direct-BRL gaps/11FR/24OQ/FR-004 refinement/NFR010-011 Blocked giữ nguyên.

Chrome thực22functional groups/170layout/272state/204role/114scenario/51hub cases,110ảnh mới; tổng4manifests/54source refs/316ảnh khớp rawGitindex.0HTTP/JS errors trong run. Form/keyboard/native drawer-dialog/focusreturn/role-field/metricfilters/unknown giữ được giới hạn. Không authzserver/race/fullWCAG/usability/UAT. Excel RTM saved/reopened kiểm103paths/39nonFR/Read_me, mọicell/formula/filter; nguồn nonFR/format/panes giữ nguyên về nghĩa.

Nhóm thiết kế+RTM [7f15144](https://github.com/conghung1234/modeva-fashion-commerce/commit/7f15144b8c1b02211706e20a7cce06025ede0226) đã push riêng `main` và HEAD/remote khớp. Nhóm bàn giao README/review/tracking push sau kiểm; hash cuối xem Git log. API P06-05/06 còn Planned, cần trước gate8/code. Phần tiếp khi được giao: **P08-01 Requirement Review Gate**, không tự code/app/DB.

Nguồn tiếp tục: admin-operations.json → `admin_operations_pipeline.py --write-data` → Chrome `admin_operations_qa.cjs --write` → pipeline `--write`/`--check`; shared15/16/17 sections do customer_purchase_pipeline gọi staff_section để giữ một spec. `prototype_hub_pipeline.py` sinh44routes. `ui_review_pipeline.py` hợp4exact traces, `traceability_pipeline.py` giữ FR×UC×US grain và gap. Builder Excel có `--rtm-only` để không sửa catalogue. Evidence kiểm cả worktree và rawindex trước commit.

> Tiếp tục P08-01 — Requirement Review Gate theo core; đánh giá đúng các đầu vào còn thiếu, ghi rõ mô phỏng, không code trước khi gate đủ điều kiện. Commit, push từng nhóm đã kiểm.

## Lịch sử bàn giao tại P07-04

**Bàn giao hiện hành P07-04 (2026-12-21): đủ đầu ra core/review nội bộ Designed-Draft-Proposed.** [Workspace catalogue/kho/quyền](designs/mockups/admin-data/index.html), [gallery72 ảnh/cách dùng](designs/mockups/admin-data/README.md), [wireframe](designs/wireframes/admin-data/index.html), [10 Screen Specifications](docs/07-ui-ux-design/ADMIN_DATA.md), [field-action-schema contract](docs/07-ui-ux-design/ADMIN_DATA_CONTRACT.md), [review](docs/project-control/REVIEW_P07_04.md). Mở HTML local, không cài app/account. Role picker chỉ review, chưa quyền server hoặc DB thật.

Đã thiết kế SCR-025…030/038…041; cộng20 màn khách/shared có30/44 IDs low/high Designed-Draft.14 màn còn Planned: SCR-018…024/031…037; staff-specific DTO/action/fields SCR-015/016/017 chưa làm. DOC-SPEC-131…142;30 links/18 AC mới, cộng78/120 AC có điểm thiết kế có lý do, không AC Passed hoặc đủ40 stories. API/TC Planned, Implementation Not Started, Product Test Not Run.

Nguồn/công cụ:

- `docs/07-ui-ux-design/admin-data.json` chứa fixtures/specs/scenarios/trace. `python -X utf8 scripts/admin_data_pipeline.py --write-data` →`admin-data.js` từ JSON+canonical actor/capability; `node scripts/admin_data_qa.cjs --write` rồi pipeline `--write`/`--check`. Không sửa riêng generated data/specs/ảnh.
- `index.html`, `admin.css`, `admin.js`, low-fidelity entry là native source, kế thừa CSS/token/font/logo/AI ảnh từ P07-01/02. Không framework/app bootstrap/API/storage/cookie. Data/role/schema label là mô phỏng, sourceJS công khai, không dùng client guard cho dữ liệu thật.
- QA thực100 layout/160 common-state/120 role/66 domain renders,72 screenshots/27 interaction groups; controls/table-regions/confirmation/keyboard/validation/C scope/role-field/quantities/ref-source xử lý trên fixture, không server/UAT.
- `python -X utf8 scripts/check_design_evidence.py --worktree` hoặc `--index`: kiểm3 manifest/34 source refs/206 ảnh theo byte thật, cầnLF cho fingerprinttext và giữ binary nguyên bản. Script `--index` dùng raw Git blob để tránh hashworktreeCRLF khác bảncloneLF. `ux_foundation_pipeline.py --check` có30 designed/14 Planned và spec/previews thật.
- P07-02/03 pipelines/overview có ghi snapshot lịch sử và link tới P07-04, không rewrite nghĩa counts cũ thành app đã chạy. Customer/supplier/full features giữ scope như contract.

Ca cần giải thích: Q gồmR/A=Q−R, H/I ngoàiQ. Receipt expected10/actual9/8đạt1lỗi →caQ8/H1/I1; đợt mới1 cósourcekey khác, không replay. Return nhận2 vàoH rồi1đạtH→Q là2 effect; không nhảR/hoàn tiền. CountT0Q10 đếm9 +movement2 tớiT1Q12 →projection11/delta−1, không9−12=−3. Các ca độc lập snapshotstockQ12/R5/H2/I8, không seed/live totals. FloorQafter≥R, C/reviewer/version chưa đủ thì chờ;2 account owner không2 người. Admin technical chỉsecurity/identity mặc định, Kho không approve/money, Sales assigned minimumfields.

**Phần tiếp P07-05 chỉ khi được giao (prompt36):**14 screens Planned còn lại/staff views thuộc nhiệm vụ, vận hành yêu cầu–đơn–soạn/bàn giao–xét hủy, POS, promo/voucher, xét trả/duyệt–thực hiện hoàn/đối soát, báo cáo/drilldown và review UI/prototype/RTM theo core. `designs/wireframes/admin-operations/*`, `designs/mockups/admin-operations/*`, `designs/prototypes/*`, `docs/07-ui-ux-design/UI_REVIEW.md`. Reuse44 Screen IDs, không cấp45 hoặc renumber nếu chưa genuine screen mới. Dashboard/review/export/full stacking/full exchange/NCC-PO/alerts/media/notification đã hoãn phải giữ minh bạch, không nút giả hoặc claim giao dịch thành công.

Khách own profile SCR-010 đã có; assigned customer context/profile.confirm_link đi với SCR-019. Không CRUD toànkhách hoặc auto-merge theo tên/số. API P06-05/06 còn Planned trước gate8/code; nếu UIReview/RTM cần API/TC/implementation, đánh Planned/Blocked đúng lớp thiếu, không giả gate đạt.24 OQ8partial/16Open,15 direct-BRL paths/11FR, FR-004 refinement và quantitative NFR010/011 Blocked giữ nguyên; authority/identity/reviewer/normalization/provider/TTL/fees/window/rounding/timezone/cut-off còn điều kiện.

Giữ request≠approve≠execute; Admin technical không businessapproval; source/posting/ACK/actual physical receipt tách, CODDelivered≠thu≠settled; pending giữC−Rf−P, không tự thu/hoàn/nhập lại. Snapshot cũ không bị catalogue/profile đổi. Mỗi Activity1 final System; Sequence1 actor+2 Boundary+1 Control+1 Entity. Không đổi canonical nghiệp vụ/schema/UML chỉ để hợpUI.

A f0f09a1 đã push riêng/HEAD-remote main khớp; B README/overview/review/tracking sau kiểm, hash cuối tra Git log/remote. Tiếp DOC-SPEC-143/SCR-045/DEC-105/CTRL-REVIEW-035/BRL-039/US-041/AC-121 khi có nội dung thật, chưa API/TC/CR chính thức. Quyền commit/push từng nhóm đã kiểm tiếp tục, không hỏi lại. Chưa app/API/auth/MongoDB/seed/report query/transactions/races/permission server/user usability/UAT/gate8/deploy.

> Tiếp tục P07-05, thiết kế các luồng vận hành/POS, khuyến mãi, trả–hoàn và báo cáo core còn lại; hoàn thiện prototype và review UI theo scope, ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử tại P07-03

**Bàn giao hiện hành P07-03 (2026-12-21): đủ thiết kế core/review nội bộ Designed-Draft-Proposed.** [Prototype mua hàng/đơn](designs/mockups/customer-purchase/index.html), [gallery94 screenshot/cách dùng](designs/mockups/customer-purchase/README.md), [wireframe](designs/wireframes/customer-purchase/index.html), [14 Screen Specifications](docs/07-ui-ux-design/CUSTOMER_PURCHASE.md), [customer function coverage](docs/07-ui-ux-design/CUSTOMER_FUNCTION_COVERAGE.md), [review](docs/project-control/REVIEW_P07_03.md). Mở HTML local, không cài package/account. Chưa website live, ứng dụng hoặc giao dịch thật.

Đã thêm SCR-004…007,011…017,042…044; cộng6 discovery/account =20/44 low/high customer/shared Designed-Draft,24 vận hành Planned. SCR-015/016/017 chỉ customer view, staff-specific fields/actions vẫn Planned. DOC-SPEC-115…130;59 link/44 AC mới, cộng80 link/60 customer AC cho20 stories với lý do Partial-UI/Deferred-server; API/TC Planned, Implementation Not Started, Product Test Not Run. Không đánh đồng customer function coverage với toàn120 AC hoặc code Phase9.

Nguồn/công cụ:

- `docs/07-ui-ux-design/customer-purchase.json`: fixture/spec/scenario/trace. `python -X utf8 scripts/customer_purchase_pipeline.py --write-data` →frontend `purchase-data.js`; sau đó `node scripts/customer_purchase_qa.cjs --write`, rồi `customer_purchase_pipeline.py --write`/`--check`. QA140 layout/224 common-state/64 scenario/94 ảnh/26 interaction groups có source/asset/QA-script/screenshot hashes. Không sửa riêng file sinh/ảnh evidence.
- `index.html`, `purchase.css`, `purchase.js` và wireframe entry cùng renderer/data; không framework/app bootstrap. Draft giữ trong bộ nhớ cùng trang, reload/đổi entry đặt lại. Không API/storage/cookie/upload file/DB hoặc tiền thật.
- `customer_discovery_qa.cjs --write`/`--check` chạy lại sau nối header→giỏ, SKU handoff→giỏ, profile→history, footer→policy và purchase→home. Chỉ mở fixture, không fake thêm giỏ hoặc session.6 screens/40 screenshots và source hashes P07-02 được cập nhật; nguyên tắc/rules cũ không đổi.
- `ux-model.json`/`ux_foundation_pipeline.py --check`:44 IDs/27 UC/31 core FR/6 roles,20 Designed/24 Planned, spec/previews thật và scope staff chưa làm. Candidate allocation vẫn candidate; exact trace tại từng spec/model, không đổi RTM/workbook thành Passed.

Fixture cần giữ rõ khi trình bày: cart459k+249k=708k, phí25k→733k, mã15% cap50k/min300k→683k. Order A450k/unit425k, B274k/Pending COD, COD350k/Delivered/thu chưa rõ là3 snapshot khác cart hiện hành. A source thu450k/Rf0/P100k →350k còn xét, không auto-release pending hoặc hứa sẽ hoàn. Carrier báo quay về chưa warehouse receipt/kiểm. Mốc thực null không thay bằng giờ ghi minh họa. Phí/giới hạn input là concept, không đóng OQ.

**Phần tiếp P07-04 chỉ khi được giao (prompt35):** thiết kế danh mục/sản phẩm-SKU/hình ảnh core, kho/nhập/kiểm kê/điều chỉnh/lịch sử, nhân viên/phân quyền/audit và dữ liệu khách theo scope/grant đã có. `designs/wireframes/admin-data/*`, `designs/mockups/admin-data/*`, `docs/07-ui-ux-design/screens/*`. Tái dùng các ID Planned SCR-025…030/038…041 và luồng vai trò tương ứng, không renumber20 màn phía khách đã có. NCC-PO/cảnh báo/media/full features đã hoãn không tự mở hoặc giả đủ. Dữ liệu khách theo assigned/field scope, không biến Admin technical thành Manager nghiệp vụ.

API P06-05/06 vẫn Planned, cần quay lại trước gate8/code. UI Draft theo steering ưu tiên giao diện, không giả prerequisites/gate đã đạt.24 OQ8 partial/16 Open/0 Closed,15 direct-BRL gaps/11 FR, FR-004 refinement và NFR010/011 quantitative Blocked giữ nguyên. Provider/proof/identity/password/address/OTP/TTL/fees/window/rounding/authority/reviewer/timezone/cut-off còn điều kiện; thiếu thì deny/chờ.

Giữ request≠approve≠execute, đơn/thu/giao/settlement riêng, snapshot bất biến, giỏ/query không reserve/quota, Q gồm R/A=Q−R/H-I ngoàiQ, actual handoff/cancel cùng fence, tiền C−Rf−P và nguồn/posting khác nhau. Mọi Activity đúng1 final System; Sequence1 actor+2 Boundary+1 Control+1 Entity. Không đổi business source/UML chỉ để hợp UI.

A8979b60 đã push riêng và HEAD/remote main khớp; B integration/README/review/tracking sau kiểm, hash cuối tra Git log/remote. Tiếp DOC-SPEC-131/SCR-045/DEC-103/CTRL-REVIEW-034/BRL-039/US-041/AC-121 khi có nội dung thật, chưa API/TC/CR chính thức. Quyền commit/push từng nhóm đã kiểm còn hiệu lực, không hỏi lại. Chưa app/auth/API/MongoDB/seed/report query/transactions/races/ownership/UAT/deploy.

> Tiếp tục P07-04, thiết kế danh mục, kho, nhân viên và phân quyền theo core/role; giữ Design System/Screen ID hiện có, ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử tại P07-02

**Bàn giao hiện hành P07-02: đủ thiết kế core/review nội bộ Designed-Draft-Proposed.** [Mockup HTML](designs/mockups/customer-discovery/index.html), [wireframe](designs/wireframes/customer-discovery/index.html), [cách xem/screenshot/nguồn ảnh](designs/mockups/customer-discovery/README.md), [6 Screen Specifications](docs/07-ui-ux-design/CUSTOMER_DISCOVERY.md), [review](docs/project-control/REVIEW_P07_02.md). Tải repo và mở HTML local, không cần cài đặt/tài khoản. Chưa website live, app hoặc auth thật.

SCR-001/002/003/008/009/010 có low/high responsive; trang chủ, tìm/lọc/sort/trang, chi tiết SKU/bảng size, đăng ký/đăng nhập và own profile/address.6 trong44 màn Designed-Draft,38 Planned; không route app.2 mẫu/5 SKU tổ hợp và ảnh AI có prompt/nguồn/nhãn, không thay giả định catalogue/seed database. Không fake cart/account/save success; form giữ DOM trong trang, không storage/HTTP/API/MongoDB.

Nguồn/công cụ hiện hành:

- `designs/mockups/customer-discovery/index.html`, `prototype.css`, `prototype.js`, asset AI gốc; entry low fidelity `designs/wireframes/customer-discovery/index.html` dùng chung renderer. Không sửa ảnh hoặc font/OFL nguồn để qua diff check.
- `node scripts/customer_discovery_qa.cjs --write` rồi `--check` (Playwright/Chrome như README):60 layout/96 render states/40 screenshot và hành vi fixture thực, source/screenshot hashes. Chỉ design artifact QA, không product/permission/API/DB/usability Passed.
- `docs/07-ui-ux-design/customer-discovery.json` → `python -X utf8 scripts/customer_discovery_pipeline.py --write` rồi `--check`:6 spec/21 links tới18 AC và overview/CSV, DOC-SPEC-108…114. Mỗi AC có coverage Partial-UI/Deferred-server và server dependency; Product Test Not Run. Không chuyển RTM toàn cục thành acceptance Passed.
- `ux-model.json` → `ux_foundation_pipeline.py --check`:44 ID/27 UC/31 core FR/6 role,6 Designed-Draft có spec/preview thật và38 Planned. Giữ grant theo action/role/object/field; không hợp tất cả quyền của actor trên screen. Design System P07-01 tiếp tục dùng, không đổi nhận diện.

**Phần tiếp P07-03 chỉ khi được giao (prompt34):** wireframe/mockup nhóm mua hàng và đơn khách theo core. Tái dùng SCR-004…007 và các Screen ID mua/đơn/policy còn Planned trong register; không renumber SCR-008…010 đã xong. Gồm giỏ/voucher/quote/checkout/thanh toán mock/kết quả/lịch sử-chi tiết-theo dõi đơn/hủy/đề nghị trả-hoàn/policy/liên hệ/giới thiệu theo phân bổ; full review/wishlist/exchange hoặc feature đã hoãn không tự bật. `designs/wireframes/customer-purchase/*`, `designs/mockups/customer-purchase/*`, `docs/07-ui-ux-design/screens/*`.

Giữ thông tin đơn/tiền/giao và pending/unknown riêng; xem/giỏ chưa giữ hàng. Lỗi nguồn khác empty/0, COD Delivered khác đã thu và shop settled, hoàn pending vẫn giữ P trong C−Rf−P; không hứa miễn phí hoặc window/TTL tự đặt. Public chỉ availability; Q gồm R/A=Q−R, H/I ngoàiQ. Actual handoff/cancel cùng fence. Snapshot đơn cũ không bị profile đổi, Admin technical không tự business approval. Mỗi Activity1 final System và Sequence1 actor+2 Boundary+1 Control+1 Entity; không sửa UML chỉ để hợp UI.

P06-05/06 API contracts vẫn Planned và cần trước gate8/code ứng dụng; thiết kế UI hiện Draft theo steering ưu tiên sớm giao diện, không giả prerequisites gốc/gate đã đạt.24 OQ8 partial/16 Open/0 Closed,15 nhánh RTM thiếu BRL trực tiếp/11 FR, FR-004 refinement, NFR010/011 Blocked giữ nguyên. Provider/Guest proof/identity/password/address/OTP/TTL/fees/window/rounding/authority/reviewer/timezone/cut-off vẫn có điều kiện.

A ac87a5d đã push riêng và HEAD/remote main khớp; B README/review/tracking sau kiểm, hash cuối tra Git log/remote. Tiếp DOC-SPEC-115/SCR-045/DEC-101/CTRL-REVIEW-033/BRL-039/US-041/AC-121 khi có nội dung thật; chưa API/TC/CR chính thức. Quyền commit/push từng nhóm đã kiểm còn hiệu lực, không hỏi lại. Chưa app/auth/API/DB/seed/report query/transactions/races/ownership/UAT/deploy.

> Tiếp tục P07-03, thiết kế wireframe/mockup nhóm mua hàng và quản lý đơn theo core; giữ Design System/Screen ID hiện có, ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử tại P07-01

**Bàn giao hiện hành P07-01: đủ nền tảng UI/UX/Design System Draft-Proposed và review nội bộ.** [Gallery HTML](designs/design-system/index.html), [guide](designs/design-system/DESIGN_SYSTEM.md), [UX Foundation](docs/07-ui-ux-design/UX_FOUNDATION.md), [Screen Register](docs/07-ui-ux-design/SCREEN_REGISTER.md), [review](docs/project-control/REVIEW_P07_01.md). Clone/open HTML để xem offline, font lưu kèm; đây chỉ bộ mẫu tương tác, chưa website MODEVA được deploy.

Nhận diện MODEVA — Fashion Commerce & Store Operations / Developer Intern +BA Intern; repository/origin/local hiện hành vẫn modeva-fashion-commerce. LogoSVG từ tọa độ M gấp nếp và wordmark Lora outline; trắng/đen/kem, Be Vietnam Pro cho UI/tiền vì Lora thiếu ₫.4 font file/2 OFL nguyên bản, manifest nguồn/blob/SHA-256 và Asset Credits.18 component contracts,14 cặp contrast Passed. Gallery không HTTP/API/storage/đơn/tiền/kho, chỉ sample form/SKU/quantity/tabs/dialog/drawer/status; Chrome evidence có scope riêng.

Nguồn/công cụ:

- `designs/design-system/tokens.json`, `components.json`, `logo-source.json`, `font-assets.json` → `python -X utf8 scripts/design_system_pipeline.py --write` rồi `--check`:8 view/logo/token/guide/contrast. Không sửa riêng tokenCSS/SVG/guide sinh.
- `index.html`, `gallery.css`, `gallery.js` viết trực tiếp; mở local không cần Node. QA `node scripts/design_gallery_qa.cjs --write` /`--check`, cần Playwright/Chrome qua `MODEVA_PLAYWRIGHT_MODULE` /`MODEVA_CHROME` nếu không ở mặc định. Source hashes trong qa-evidence, ảnh preview thật từ Chrome. Không gọi QA gallery là app/permission/UAT Passed.
- `docs/07-ui-ux-design/ux-model.json` → `python -X utf8 scripts/ux_foundation_pipeline.py --write` /`--check`:14 source/views, gồm DOC-SPEC-104/105,44 ID SCR-001…044, CSV,3 SVG/PNG/Mermaid và appendix2 tài liệu Phase3. Giữ6 PER/3 CJ cũ, không viết lại nguồn phỏng vấn. Token/component là ID cục bộ, không Screen/FR mới.

**Phần tiếp P07-02, chỉ khi được giao (prompt33):** low/high fidelity xem được cho trang chủ, danh sách/tìm/lọc/sort, chi tiết/size/SKU, đăng ký/đăng nhập, hồ sơ/địa chỉ theo core. Tái dùng SCR-001/002/003/008/009/010 và Design System; wireframe/mockup responsive desktop/tablet/mobile và loading/verified empty/error/validation/permission/pending. `designs/wireframes/customer-discovery/*`, `designs/mockups/customer-discovery/*`, `docs/07-ui-ux-design/screens/*`; Screen Specification đủ fields/action/navigation/rules/messages/states/permission/FR và exact AC→Screen khi có căn cứ. Không gọi gallery là các màn này đã xong.

Prompt gốc nhắc collection/wishlist; full collection/media manager/wishlist đang hoãn theo steering core và source release, chưa ID/UI giả. Khi làm P07-02 cần nêu áp dụng public categories hiện có, phần ngoài core giữ Planned nếu chưa có quyết định chọn; không xóa yêu cầu gốc. Asset ảnh thời trang phần đó chưa chọn, phải có nguồn/license thật và credits; không ảnh thương hiệu lấy tùy ý hoặc placeholder gọi sản phẩm thật. Logo source/preview hiện có dùng tiếp, không tự đổi nhận diện.

44 Screen ID hiện chỉ Registered-Draft-Proposed;39 page/3 dialog/1 drawer/1 state page, không44 route. Actor có ít nhất1 action trên screen không có nghĩa mọi action đều được cấp; đối chiếu grant từng role/field/object/mốc. Candidate US/AC trong CSV chưa là từng AC đã map/kiểm trên mỗi screen; BRL chỉ join đúng UC/Rn∩FR,15 nhánh RTM missing-direct-rule/11 FR vẫn mở. RTM/Excel Screen detailed-validation vẫn Planned, không tự suy đầy đủ chỉ từ44 IDs. API P06-05/06 còn Planned, phải quay lại hoàn thành trước gate8/code; không giả prerequisite gốc đã đạt.

Giữ6 role, Admin technical khác business approval, ORD subsetSales, maker-checker theo người thật; Guest proof/identity/OTP/TTL/windows/fees/rounding/authority/reviewer/timezone/cut-off/mốc còn điều kiện.24 OQ8 partial/16 Open/0 Closed, NFR010/011 quantitative Blocked OQ-021/022, FR-004 cần refinement đúng nguồn trước code. Mọi Activity vẫn đúng1 final ở System; Sequence1 actor+4 BCE. Q gồm R/A=Q−R, H/I ngoàiQ; handoff/cancel cùng version/fence; pending tiền C−Rf−P và nguồn/posting riêng. Không kết thúc nghĩa vụ unknown chỉ vì kết thúc UI.

A bb9e5f6/B30436ef đã push riêng/main khớp; C review/tracking sau kiểm, hash cuối tra Git log/remote. Tiếp DOC-SPEC-108/SCR-045/BRL-039/US-041/AC-121 khi có nội dung thật; chưa API/TC/CR chính thức. Tiếp tục commit/push từng nhóm đã kiểm, không hỏi lại. Chưa app/API/MongoDB/transaction/race/permission/user UX/UAT/gate8/deploy.

> Tiếp tục P07-02, làm wireframe và mockup nhóm khám phá sản phẩm/tài khoản theo core, dùng Design System MODEVA và Screen ID đã cấp; đủ viewport/trạng thái, ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử tại P06-04

**Bàn giao tại P06-04: hoàn thành tương tác/điều hướng và các bổ sung người dùng.** [27 cặp theo chức năng](diagrams/uml/functions/README.md), [10 Sequence chi tiết](diagrams/uml/sequences/README.md), [STATE_DESIGN](docs/06-system-design/STATE_DESIGN.md), [NAVIGATION_DESIGN](docs/06-system-design/NAVIGATION_DESIGN.md), [review](docs/project-control/REVIEW_P06_04.md). Thanh toán/thống kê/nhập đều có hai loại hình. Đúng1 final System cho toàn29 Activity models (27 chức năng+2 bản checkout);37 Sequence core (27 chức năng+10 chi tiết), không tính ví dụ lịch sử nhập cũ. Không gọi số hình là số feature mới hoặc test.

Nhận diện: [MODEVA — Fashion Commerce & Store Operations](PROJECT_IDENTITY.md), portfolio Developer Intern +BA Intern. Repository https://github.com/conghung1234/modeva-fashion-commerce; local `D:\web\modeva-fashion-commerce`, origin mới đã kiểm. Cùng repository/lịch sử/main, không force/rewrite. Database overview12 collection/10 Ref relation gắn README;4 ERD chi tiết/24 collection/79 Ref path giữ nguyên. Nguồn schema P06-02 chưa thay; chưa database thật.

Nguồn và công cụ (mỗi lệnh dùng `--write` rồi `--check`, không truyền hai cờ cùng lúc):

- `operations-interactions.json` → `python -X utf8 scripts/operations_interactions.py --check`:5 luồng vận hành/120 message, register đủ10 chi tiết.
- `web-functions.json` +UC/quyền canonical → `python -X utf8 scripts/web_function_diagrams.py --check`:27 Activity/27 Sequence và register,190 source/views. Activity13 node/15 cạnh/1 final; `activity_canvas.py` là renderer chung.
- `system-navigation.json` → `python -X utf8 scripts/system_flow_design.py --check`:14 output gồm2 DOC-SPEC-102/103 +State/Sitemap/Screen Flow/Navigation Flow. Không Screen/API ID mới.
- `diagrams/erd/data-views.json` → `python -X utf8 scripts/render_data_design.py --check`:19 output, thêm1 overview;4 view/Class cũ không đổi. Checkout mẫu/core dùng `render_activity.py` /`interaction_support.py` để kiểm đồng bộ1 final.

**Ưu tiên tiếp theo khi được giao: P07-01 nền tảng UI/UX** theo hướng người dùng yêu cầu sớm tới giao diện: refine Persona/Journey Phase3, Information Architecture, reuse Sitemap/Flow, nhận diện/logo MODEVA, Design System trắng/đen/kem/trung tính, typography/component/breakpoint/VNĐ/tiếng Việt/accessibility; `designs/design-system/*`, `docs/07-ui-ux-design/UX_FOUNDATION.md`, `SCREEN_REGISTER.md`, `ASSET_CREDITS.md`. Đọc prompt32 và chỉ dẫn mới nhất trước làm. Đây chỉ là điểm bàn giao, chưa tạo thiết kế UI ở P06-04.

P06-05/06 OpenAPI/API contracts trong trình tự gốc **vẫn Planned**, chưa thực hiện hoặc xóa; cần quay lại hoàn thành trước gate8/code ứng dụng. Nếu phần UI/UX yêu cầu đầu vào API còn thiếu, giữ thiết kế concept/Draft và ghi dependency, không giả gate đã đạt. Không tự bắt đầu phần API hoặc UI/UX trong lượt P06-04.

Giữ1 actor+2 Boundary+1 Control+1 Entity; Entity là facade aggregate/UoW, không collection ôm mọi dữ liệu. Mỗi Activity chỉ1 final ở System, các nhánh merge; final không đóng nghĩa vụ unknown. Tái dùng8 state/12 cạnh P05-02,27 UC/40 US/120 AC/38 BRL/6 role. Admin technical không tự business approval; maker-checker theo personKey/proof, không hai account cùng người. Q gồm R/A=Q−R, nhả không tăngQ; actual handoff/cancel cùng version/fence; H→Q là phân loại khác nhận thực. Tiền/source/posting/unknown riêng, C−Rf−P giữ pending unknown; mock sau commit intent, không dispatch trong transaction retry. Missing/query fail khác0; report giữ grain/kỳ/as-of/coverage.

24 OQ8 partial/16 Open/0 Closed, NFR010/011 quantitative Blocked OQ-021/022,15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 cần refinement trước code vẫn mở. Identity/Guest proof/TTL/window/fees/rounding/authority/reviewer/timezone/cut-off/mốc còn Proposed/conditional. App/UI/API/MongoDB/transaction/permission/race/recovery/query report/UX/UAT/gate8/deploy Not Run.

A68d6319/B81c1c26/C7a101a1/D0fba053 đã push riêng và xác minh main; E review/tracking commit sau kiểm, mã cuối tra Git log/remote. Tiếp DOC-SPEC-104/BRL-039/US-041/AC-121; Screen/API/TC/CR chính thức chưa cấp. Quyền commit/push từng nhóm còn hiệu lực, không hỏi lại.

> Tiếp tục P07-01, làm gọn nền tảng UI/UX và design system MODEVA để sớm tới giao diện đẹp, dễ dùng; giữ các API contracts còn Planned, ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P06-03

**Bàn giao tại P06-03 đủ tương tác cho5 luồng web core và review nội bộ.** [Interaction Design](docs/06-system-design/INTERACTION_DESIGN.md), [register sơ đồ](diagrams/uml/README.md#p06-03--tương-tác-web-core), [review](docs/project-control/REVIEW_P06_03.md). A0772c41/B4687f0c đã push riêng, HEAD/remote main khớp sau mỗi nhóm; C README/review/tracking sau kiểm, mã cuối tra Git log/remote. Các phần dưới là snapshot lịch sử.

Nguồn chính `docs/06-system-design/interaction-model.json`, chạy `python -X utf8 scripts/interaction_pipeline.py --write/--check` (chọn một cờ);5 Sequence/127 message và bảng trace/bước trong DOC-SPEC-101. Nguồn bổ trợ `interaction-support.json` cùng `diagrams/uml/activities/checkout-core.json`, chạy `python -X utf8 scripts/interaction_support.py --write/--check`; Activity22 node/22 cạnh/4 final System, State4 node/5 cạnh T01/T02/T06/T07/T08, focused6 UC/7 liên kết. SVG/PNG vẽ trực tiếp từ nguồn; chưa chạy PlantUML/Draw.io engine. Không sửa riêng view sinh.

**Phần tiếp P06-04, chỉ khi được giao (prompt29):**5 Sequence `reservation`, `cancellation`, `returns`, `refunds`, `receiving`; hoàn thiện Activity/State liên quan, `docs/06-system-design/STATE_DESIGN.md`, `NAVIGATION_DESIGN.md` và sitemap/screen flow/navigation hệ thống để chuyển UI/UX. Khi đủ sẽ có10 Sequence core, không gọi5 hình hiện tại là đủ mọi nghiệp vụ. Chưa dựng UI/API hoặc chạy database; viết gọn theo core, không tự mở phần kế tiếp.

Giữ1 actor+2 Boundary+1 Control+1 Entity mỗi Sequence, Activity kết thúc ở System, Use Case một boundary/actors hai bên. Dùng8 state/12 cạnh nguồn P05-02,38 BRL/27 UC/40 US/120 AC/quyền6 role có thật. Admin kỹ thuật không tự quyền nghiệp vụ. Entity là facade aggregate/UoW, không tăng collection hoặc lifeline DB; nguồn mock trusted server tách quyền khách. Stock Q gồm R/A=Q−R, nhả trước xuất không tăngQ; nhận hàng trả kiểm H→Q là hiệu ứng riêng, không double restock. Cancel/issue dùng cùng version/fence và bằng chứng handoff. Money nguồn/posting/unknown khác nhau; C−Rf−P giữ pending unknown, thu muộn không revive đơn/tự refund. Tái dùng guard/snapshot/intents MongoDB P06-02, không gọi mock trong transaction retry.

Một ứng dụng Next.js/TypeScript+Node.js+MongoDB driver, Vercel/Atlas chỉ dự kiến.24 OQ8 partial/16 Open/0 Closed; NFR010/011 quantitative Blocked,15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 cần refinement đúng nguồn trước code. Identity/Guest proof/TTL/window/fees/rounding/authority/reviewer/timezone/cut-off/mốc còn điều kiện; thiếu thì deny/chờ, không tự chọn để chạy demo. App/UI/API/MongoDB/transaction/race/permission/recovery/report query/UX/UAT/gate8/deploy Not Run.

Lần cấp tiếp DOC-SPEC-102/BRL-039/US-041/AC-121; chưa cấp Screen/API/TC/CR chính thức. Commit/push từng nhóm đã kiểm theo quyền người dùng, không hỏi lại. Lệnh tiếp tục đề xuất:

> Tiếp tục P06-04, làm gọn5 Sequence còn lại và navigation/screen flow core để sớm tới UI/UX; giữ mẫu sơ đồ, ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P06-02

**Bàn giao tại P06-02 đủ dữ liệu MongoDB/Class/CRUD core và review nội bộ.** [Database Design](docs/06-system-design/DATABASE_DESIGN.md), [field dictionary](docs/06-system-design/DATA_DICTIONARY.md), [ERD/Class/register](diagrams/erd/README.md), [review lượt](docs/project-control/REVIEW_P06_02.md). A3dfa978/B72877b8 đã push riêng, local/remote main khớp sau mỗi nhóm; C README/review/ID/tracking sau kiểm, mã cuối tra Git log/remote. Các mục lịch sử bên dưới không phải trạng thái hiện hành.

Hướng hiện hành vẫn một ứng dụng Next.js/TypeScript + Node.js + MongoDB driver, Vercel/Atlas dự kiến, không thêm NestJS/microservices/queue. Dữ liệu thiết kế24 collection/21 shape/368 field definitions (common8 đếm một lần)/44 index bổ sung dự kiến/79 Ref path, bridge46 logical concept/32 entity gợi ý/38 BRL. Không coi số collection/field/shape là số feature/test. Fullscope/deferred/conditional ghi rõ; chưa cài/chọn phiên bản hoặc tạo MongoDB/service.

Nguồn `docs/06-system-design/mongo-data-model.json`; sửa rồi chạy `python -X utf8 scripts/data_design_pipeline.py --write` / `--check`. Database Design chỉ marker data-design:start/end sinh từ JSON, phần diễn giải viết trực tiếp. CRUD giữ thân41 FR, appendix13 nhóm MongoDB dùng cùng nguồn qua `scripts/specification_pipeline.py --document crud --write/--check`; không sửa riêng bảng sinh. Hình source `diagrams/erd/data-views.json`, chạy `scripts/render_data_design.py --write/--check`:4 ERD +Class12 lớp tiêu biểu,10 SVG/PNG/4 Mermaid/1 PlantUML/register; preview vẽ trực tiếp từ nguồn, chưa engine UML. Bộ context/DFD/BPMN/UML cũ giữ nguyên.

Điểm thiết kế cần giữ khi đi tiếp: snapshot/revision dòng/giá/địa chỉ và shipment revision bất biến theo ca; recognitionRevision/commercialAdjustments khác tiền/refund. MoneyVND BSON long/server BigInt/DTO string, rounding theo policy; source receipt khác posting/economic effect. Q gồm R, A=Q−R, H/I ngoàiQ; nhả trước xuất không tăngQ. Order/SKU/quota/intent/audit commit chung; quota guards/pending refund source-confirmed-posting-unknown không nhả ngân sách/lượt mù. StoreConfig một doc làm fence critical mutation (gồm đổi giá/policy/quyền/thu phiên), trade-off contention chưa đo; không giả snapshot isolation tự serializable. SourceReceiptKey theo nguồn/lần nhận, không gộp hai đợt vì cùng hóa đơn/SKU/tiền. Không xóa sổ/history/usage/reservation bằng TTL để tạo kết quả.

**Phần tiếp P06-03, chỉ khi được giao:** docs/06-system-design/INTERACTION_DESIGN.md; diagrams/uml/sequences/login.*, cart.*, checkout.*, payment.*, order-confirmation.*; bổ sung Activity/State liên quan và đồng bộ UseCase theo prompt28. Tái dùng27 UC/40 US/120 AC/38 BRL và source state8/12 cạnh/tiền/posting đúng phiên bản; không tạo state/authority mới. Năm sequence có thành công/ngoại lệ, quyền/transaction/unknown rõ. Giữ đúng1 actor+2 Boundary+1 Control+1 Entity, không thêm DB lifeline thứ5; mọi Activity final/stop nằm System, UseCase một boundary/actors hai bên. Chưa API/OpenAPI/DB execution/UI/app hoặc tự chuyển phần sau; viết gọn để sớm tới giao diện đẹp/dễ dùng.

24 OQ8 partial/16 Open/0 Closed, NFR010/011 quantitative Blocked OQ-021/022 và15 nhánh RTM thiếu BRL trực tiếp/11 FR vẫn có hướng xử lý ở review rules; FR-004 cần refinement đúng nguồn trước code. Guest proof/identity/normalization/TTL/windows/fees/rounding/authority/reviewer/timezone/cut-off và mốc trạng thái còn điều kiện, không tự baseline. Kiểm source-view/coverage/8 negative guards/PNG/XML khác product tests. App/UI/API/MongoDB/query report/migration/seed/transaction/recovery/UX/UAT/gate8/deploy Not Run.

Lần cấp tiếp DOC-SPEC-101/BRL-039/US-041/AC-121; Screen/API/TC/CR chính thức chưa cấp lượt này. Commit/push từng nhóm đã kiểm theo quyền người dùng còn hiệu lực, không hỏi lại. Lệnh tiếp tục đề xuất:

> Tiếp tục P06-03, làm gọn sơ đồ tương tác cho5 luồng web core, giữ đúng mẫu Sequence/Activity đã chốt; ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P06-01

**Bàn giao tại P06-01 đủ kiến trúc/DFD core và review nội bộ.** [System Architecture](docs/06-system-design/SYSTEM_ARCHITECTURE.md), [DFD/từ điển](diagrams/dfd/README.md), [review lượt](docs/project-control/REVIEW_P06_01.md). A4853aa5/B5539a65 đã push riêng, HEAD/remote main khớp sau mỗi nhóm. C README/SRS/review/tracking sau kiểm, mã cuối tra Git log/remote. Các phần lịch sử bên dưới không phải trạng thái hiện hành.

Theo gợi ý MongoDB của người dùng và ưu tiên đơn giản/đẩy nhanh/đủ nghiệp vụ để sớm tới UI đẹp/dễ dùng, thiết kế hiện hành là một ứng dụng Next.js/TypeScript + Node.js + MongoDB Node.js driver, đề xuất Vercel/Atlas. Thay định hướng PostgreSQL/Prisma ở snapshot cũ; chưa cần NestJS riêng, microservices, Redis hoặc queue. Chưa chọn/cài phiên bản, tạo tài khoản dịch vụ hoặc deploy. SRS giữ nguồn master-stack P04 và thêm note DEC-088 từ renderer; không sửa master prompt.

Nguồn4 hình kiến trúc: diagrams/architecture/core-design.json. Nguồn DFD: diagrams/dfd/core-flows.json. Sinh/kiểm bằng `python -X utf8 scripts/design_diagrams.py --write` / `--check`;8 view có8 Mermaid/8 SVG/8 PNG, từ điển README sinh cùng nguồn. SVG/PNG vẽ trực tiếp từ JSON, không claim Mermaid engine. DFD0 có3 trang bổ sung cùng mức/51 luồng; DFD1 chỉ mở2.0,18 luồng/15 cổng cha cân bằng cả endpoint/chiều/payload. D1…D5 là kho logic, không số collection bị chốt. CTX-001 gốc/UML/BPMN/Excel giữ nguyên; core projection không kéo FR ngoài core vào.

**Phần tiếp P06-02, chỉ khi được giao:** docs/06-system-design/DATABASE_DESIGN.md và DATA_DICTIONARY.md, diagrams/erd/*, diagrams/uml/classes.*, cập nhật CRUD_MATRIX.md theo prompt27. Áp dụng MongoDB: mô hình document/collection và quan hệ logic, embed/reference có lý do, `_id`/business key/reference integrity/cardinality, unique/index/validation/transaction/snapshot/kiểu tiền chính xác. Các mục PK/FK/normalization của prompt phải giải thích tương đương MongoDB, không vẽ foreign key SQL đang được DB tự cưỡng chế. Xem xét toàn bộ thực thể gợi ý, nêu phần core/ngoài core/thêm-bớt; chưa chạy migration, query report, seed ứng dụng hoặc dựng UI. Chưa OpenAPI/API implementation hoặc tự chuyển P06-03.

Giữ invariant Q/R/A/H/I, commit tất cả SKU/quota/snapshot/intent có điều kiện trong transaction nhiều document được deployment hỗ trợ; không standalone rồi bỏ transaction. Gọi mock sau commit, source-confirmed/local-posting/unknown khác nhau, không tự thu/hoàn/khôi phục quota/hàng từ nút bấm. Guard server theo6 role/object/field/mốc; Admin kỹ thuật không tự business approval. Guest proof/TTL/timezone/cut-off/rounding/fees/authority/reviewer/mốc Pending/Completed/Returned/POS vẫn mở. Report giữ grain/period/as-of/coverage; chưa báo cáo DB thật.

Nguồn80 yêu cầu/31 core FR/27 UC/40 US/120 AC/38 BRL/RTM/24 OQ không đổi. NFR010/011 quantitative Blocked OQ-021/022 và15 nhánh thiếu BRL trực tiếp/11 FR có hướng xử lý theo review rules; FR-004 cần refinement đúng nguồn trước code. Giữ mẫu Use Case một boundary, Activity mọi final/stop ở System, Sequence1 actor+2 Boundary+1 Control+1 Entity. Không áp BCE/swimlane cho DFD. Chưa baseline/gate8/app/UI/DB/UX/UAT/deploy.

Lần cấp tiếp DOC-SPEC-099/BRL-039/US-041/AC-121; Screen/API/TC/CR chính thức chưa cấp trong lượt này. Commit/push từng nhóm đã kiểm theo quyền người dùng đang có hiệu lực, không hỏi lại. Lệnh tiếp tục đề xuất:

> Tiếp tục P06-02, thiết kế dữ liệu MongoDB và Class Diagram cho web core, viết gọn để sớm tới giao diện đẹp/dễ dùng; ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P05-04

**Bàn giao tại P05-04 đã đủ đầu ra core/review nội bộ, kết thúc hồ sơ phân tích Phase5 theo ưu tiên hiện tại.** [10 chỉ số/2 snapshot](docs/05-business-rules/REPORTING_METRICS.md), [Business Rules Review](docs/05-business-rules/BUSINESS_RULES_REVIEW.md), [review lượt](docs/project-control/REVIEW_P05_04.md). Ab253be9/B1686ebb/C696b82c đã push/local-remote khớp; D README/review/tracking sau kiểm, mã cuối tra Git log/remote. Các mục dưới phần lịch sử không phải trạng thái hiện hành.

Reporting Metrics viết trực tiếp10 định nghĩa, riêng block reporting-fixtures:start/end sinh từ docs/05-business-rules/reporting-fixtures.json qua scripts/reporting_pipeline.py --write/--check.2 snapshot cùng kỳ khác as-of, probes grain/duplicate/conflict/equal amounts/adjustment trùng phần/late/filter/cohort/empty/query/stock đã chạy; không reporting API/database tests. Mốc bán Proposed có source riêng, không lấy Delivered/cash làm revenue; G850k−D70k=780k,điều chỉnh175k đủ nguồn cho N605k, cash kỳ tương ứng755k là dòng riêng.

Business Rules Review rà9 nhóm đủ38 BRL, catalogue0.5 có38 refinement link trên25 rule (khác số rule). BRD/MVP/SRS/FRD giữ nguyên thân cũ và thêm appendix từ scripts/phase5_handoff.py; sau sửa renderer chạy brd_pipeline/mvp_pipeline và specification_pipeline --document srs/frd. PROC-014 chỉ thêm link, không đổi BPMN.13 nguồn/view canonical/80 yêu cầu/31 core FR/27 UC/40 US/120 AC/6 role/RTM giữ nguyên, không đổi exports/diagrams. Chỉ tái xuất workbook khi dữ liệu trace thực sự thay đổi, dùng workflow/skill Excel đúng phần.

Các khoảng trống có hướng xử lý tại BUSINESS_RULES_REVIEW.md#issues-and-actions:15 đường RTM thiếu BRL trực tiếp/11 FR, riêngFR-004 cần refinement nguồn FRD/UC-015 bước1/2 trước code; không nối rule không phù hợp cho đủ bảng.24 OQ8 partial/16 Open/0 Closed, NFR010/011 quantitative Blocked. Mốc ghi nhận/timezone/cut-off, Pending/Completed/Returned/POS, identity/normalization/TTL/window/fees/rounding/authority/reviewer vẫn Proposed/chưa baseline. Không gate8/app/DB/UX/UAT/deploy hoặc khách duyệt thật.

**Phần tiếp P06-01, chỉ khi người dùng giao:** docs/06-system-design/SYSTEM_ARCHITECTURE.md, diagrams/architecture/* và diagrams/dfd/* theo prompt26. System Context/Architecture/Component/Deployment và DFD Level0/1, có nguồn sửa và SVG/PNG; DFD cân bằng các mức và phân biệt context với Level0. Tái dùng CTX-001/12 data flow Phase3,6 role/2 mock integration và logical data/CRUD/quyền/UC/US/rules mới; không thiết kế lại nghiệp vụ hoặc đổi release. Nêu trách nhiệm/ranh giới/thành phần và ràng buộc NFR/transaction/recovery rõ, chưa khởi tạo ứng dụng.

Stack mới chỉ dự kiến Next.js +Node.js/PostgreSQL/Prisma và demo Vercel, chưa chọn phiên bản/cài/deploy hoặc cần NestJS riêng. Khi đưa ra lựa chọn kỹ thuật cụ thể phải xác minh khả năng/phiên bản/ràng buộc nền tảng hiện hành. Giữ hướng UI đẹp/dễ dùng/dễ trình bày, scope core gọn; các mẫu Use Case/Activity/Sequence vẫn đúng mẫu đã chốt (Activity final System, Sequence1 actor+4 BCE), không ép ký pháp đó lên DFD/architecture. Chưa tự P06-01 hoặc code trước gate8.

Lần cấp mới DOC-SPEC-098/BRL-039/US-041/AC-121; CR chính thức chưa cấp. RPT/REP là nhãn mô hình cục bộ, khác10 KPI Phase1. Lệnh tiếp tục đề xuất:

> Tiếp tục P06-01, thiết kế kiến trúc và DFD cần cho web core, viết gọn để tiến tới giao diện đẹp/dễ dùng; ghi rõ mô phỏng, giữ các mẫu sơ đồ đã chốt và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P05-03

**Bàn giao hiện hành: P05-03 đã đủ đầu ra core/review nội bộ.** [Promotion Rules](docs/05-business-rules/PROMOTION_RULES.md), [Return/Refund Rules](docs/05-business-rules/RETURN_REFUND_RULES.md), [Decision Tables/fixture](docs/05-business-rules/PROMOTION_RETURN_DECISION_TABLES.md), [review](docs/project-control/REVIEW_P05_03.md). A3abe386/B29b5458/C8802eb1 đã push/local-remote khớp; D review/README/tracking sau kiểm, hash cuối tra Git log/remote. Các mục dưới phần lịch sử không phải trạng thái hiện hành.

Nguồn mới docs/05-business-rules/promotion-return-model.json +scripts/promotion_return_pipeline.py --write/--check sinh Decision Tables; Promotion Rules/Return Refund Rules viết trực tiếp. Có3 bảng/21 dòng/81 tổ hợp,19 fixture mô phỏng/3 lịch sử quota kỳ vọng,6 trace story-FR-UC-AC đối chiếu source. Model gồm ca cap/minimum/phí/rounding/tương thích Forbidden khác Unknown, biên hiệu lực minh họa, quá hạn/ngoại lệ/hàng lỗi/hết SKU và restore/replay; không commerce service hoặc TC/product tests.

Catalogue business-rules.json0.4 giữ38 ID/title/text/UC-Rn; P05-03 thêm7 refinement link, lũy kế34 link trên23 BRL. Dùng rules_pipeline.py kiểm file/anchor sau sửa. Nguồn80 yêu cầu/31 core FR/27 UC/40 US/120 AC/6 role/backlog/quyền/RTM/Excel/diagrams/inventory/payment giữ nguyên. FR-021 đổi đầy đủ/FR-041 full stacking vẫn outside core, core một mã với tương thích giảm sản phẩm rõ; không UI đổi hàng giả. Không tự hoàn/nhập kho/trả quota từ một request hoặc callback.

24 OQ8 partial/16 Open/0 Closed giữ nguyên, NFR010/011 quantitative Blocked. Chưa tự chọn W/ngoại lệ/phí/rounding/identity/authority/reviewer/timezone/cut-off. Mốc Pending/Completed/Returned/POS và gap rule trực tiếp FR-004 vẫn cần review đúng phần; các ca Valid/Allow chỉ giả định đủ guard tương lai, không baseline/sign-off. Giữ3 mẫu UML người dùng đã chốt; không rerun editor/XSD khi source không đổi.

**Phần tiếp P05-04, chỉ khi người dùng giao:** REPORTING_METRICS.md và BUSINESS_RULES_REVIEW.md tại docs/05-business-rules theo prompt25. Định nghĩa10 chỉ số báo cáo bằng công thức/grain/nguồn/filter/mốc/coverage, hủy/hoàn/đổi và ví dụ mô phỏng; phân biệt với10 KPI đo mục tiêu Phase1. Tái dùng gross/phí/net/COD, snapshot, nguồn tiền/posting, không cộng trùng hoặc missing→0; chưa tự chọn timezone/cut-off/chuẩn doanh thu. Rà BRL/decision/BRD-SRS-FRD/BPMN/RTM và ghi cách xử lý từng mâu thuẫn/gap; chỉ sửa/export lại hiện vật thực sự bị tác động. Viết gọn cho core để tới thiết kế, chưa tự P05-04/Screen/API/app hoặc code trước gate8.

Lần cấp mới DOC-SPEC-096/BRL-039/US-041/AC-121; CR chính thức chưa cấp. PR-F/PR-H/PR-DT là nhãn cục bộ, không TC/AC mới. Lệnh tiếp tục đề xuất:

> Tiếp tục P05-04, tập trung10 chỉ số báo cáo và review rules cần cho web core, viết gọn, tái dùng nguồn hiện có để nhanh đến thiết kế giao diện; ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P05-02

**Bàn giao hiện hành: P05-02 đã đủ đầu ra core/review nội bộ.** [Order State Rules](docs/05-business-rules/ORDER_STATE_RULES.md), [Payment Rules](docs/05-business-rules/PAYMENT_RULES.md), [Decision Tables/fixture](docs/05-business-rules/ORDER_PAYMENT_DECISION_TABLES.md), [sơ đồ](diagrams/uml/order-payment-states.md), [review](docs/project-control/REVIEW_P05_02.md). Ae494b4d/Bb060d72/C07676f4 đã push/local-remote khớp; D review/README/tracking sau kiểm, hash cuối tra Git log/remote. Các mục dưới phần lịch sử không phải trạng thái hiện hành.

Nguồn mới docs/05-business-rules/order-payment-model.json +scripts/order_payment_pipeline.py --write/--check sinh Order State Rules/Decision Tables/4 view diagram. Payment Rules viết trực tiếp. Có8 state Order/64 ô (12 T/8 S/44 D),6 nhãn nguồn tiền/8 cạnh,3 nhãn posting/3 cạnh;2 bảng/14 dòng/54 tổ hợp,18 fixture/2 lịch sử hoàn cạnh tranh kỳ vọng. Kiểm là mô hình tài liệu, chưa stock/payment service/database tests. PlantUML engine Not Run; SVG/PNG đã kiểm parse/labels/source-view và mở xem PNG.

Catalogue business-rules.json0.3 vẫn38 ID/title/text/UC-Rn, P05-02 thêm16 refinement link; lũy kế27 link trên19 BRL, dùng rules_pipeline.py để kiểm file/anchor. Source80 yêu cầu/27 UC/40 US/120 AC/6 role/backlog/quyền/RTM/Excel/inventory và mẫu Use Case/Activity/Sequence cũ giữ nguyên. P04-07 states.* là snapshot11 cạnh; mô hình mới giữ11 guard đó và thêm T12 Processing→Delivered cho nhận trực tiếp/quầy Proposed, không carrier giả.

Mốc Pending/Confirmed, Completed/Returned toàn-phần/sau hoàn tất, mapping POS, authority/TTL/fee/rounding/refund policy còn cần quyết định trước code.24 OQ8 partial/16 Open/0 Closed giữ nguyên, NFR010/011 quantitative Blocked. Source tiền khác posting, thành công nguồn nhưng posting chưa rõ vẫn chiếm trần; thu muộn không hồi đơn/tồn/auto-refund, Rf/P không trừ trùng. Giữ gap RTM cũ như FR-004, không giả đã baseline từ mô hình thuận lợi.

**Phần tiếp P05-03, chỉ khi người dùng giao:** PROMOTION_RULES.md, RETURN_REFUND_RULES.md, PROMOTION_RETURN_DECISION_TABLES.md tại docs/05-business-rules theo prompt24. Core một mã cấp đơn với tương thích giảm sản phẩm, quota tổng/theo khách/cam kết/khôi phục; eligibility trả, hết size, nhận kiểm, hàng lỗi/từ chối và liên kết hoàn theo nguồn. Dùng lại inventory/payment/refund, ghi boundary cho full stacking/đổi đầy đủ ngoài core thay tự mở scope hoặc chọn thời hạn/fees. Liên kết FR/UC/AC có thật, không thêm TC/Approved giả. Chưa tự P05-03/Screen/API/app hoặc code trước gate8.

Lần cấp mới DOC-SPEC-093/BRL-039/US-041/AC-121; CR chính thức chưa cấp. Txx/Pxx/OP-F/OP-H/OP-DT là nhãn cục bộ. Lệnh tiếp tục đề xuất:

> Tiếp tục P05-03, tập trung khuyến mãi và đổi trả cần cho web core, viết gọn, tái dùng quy tắc tồn kho/thanh toán để nhanh đến thiết kế giao diện; ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P05-01

**Bàn giao hiện hành: P05-01 đã đủ đầu ra core/review nội bộ.** [SKU/size guide](docs/05-business-rules/PRODUCT_VARIANT_RULES.md), [inventory rules](docs/05-business-rules/INVENTORY_RULES.md), [decision tables/fixture](docs/05-business-rules/INVENTORY_DECISION_TABLES.md), [review](docs/project-control/REVIEW_P05_01.md). A222b67e/B130e1df/Cd44f0a0 đã push/local-remote khớp; D review/README/tracking sau kiểm, hash cuối tra Git log/remote. Các mục bên dưới phần lịch sử không phải trạng thái hiện hành.

Nguồn mới docs/05-business-rules/inventory-fixtures.json +scripts/inventory_rules_pipeline.py --write/--check. Có20 fixture số học/guard,2 bảng/14 dòng/54 tổ hợp và6 lịch sử kỳ vọng; không stock service/TC/database tests. Hai tài liệu PRODUCT_VARIANT_RULES.md và INVENTORY_RULES.md viết trực tiếp; catalogue business-rules.json0.2 giữ38 ID/text/UC-Rn,11 refinement link kiểm file/anchor qua rules_pipeline.py. Nếu sửa refinement, kiểm lại catalogue, source-view và trace liên quan.

Giữ80 yêu cầu/31 core FR/27 UC/40 US/120 AC/6 role,24 OQ8 partial/16 Open/0 Closed; NFR010/011 quantitative Blocked. RTM/Excel/UML/BPMN không đổi, các mẫu sơ đồ người dùng giữ nguyên. FR-036 cảnh báo đầy đủ ngoài core; không chọn normalization/TTL/authority/reviewer/ngưỡng nếu chưa có quyết định. Giữ source/profile snapshot và các gap RTM/state cũ rõ ràng, không giả đã giải quyết FR-004 hoặc Completed/Returned/POS trong P05-01.

**Phần tiếp P05-02, chỉ khi người dùng giao:** ORDER_STATE_RULES.md, PAYMENT_RULES.md, ORDER_PAYMENT_DECISION_TABLES.md tại docs/05-business-rules và diagrams/uml/order-payment-states.* theo prompt23. Tái dùng8 trạng thái đơn/guard từ states.* và rules38 có thật; tách trạng thái tiền, COD/Payment mock/thất bại/lặp/hủy/hoàn toàn-phần, gắn quyền và tác động kho P05-01. Giữ source money khác posting, refund cap/capture/pending và C thiếu điều kiện deny/chờ. Không thanh toán thật; viết gọn cho core và đầu vào UI đẹp/dễ dùng, chưa tự code trước gate8.

Lần cấp mới DOC-SPEC-090/BRL-039/US-041/AC-121, CR chính thức chưa cấp. INV-F/INV-H/INV-DT là nhãn cục bộ, không tăng số TC. Lệnh tiếp tục đề xuất:

> Tiếp tục P05-02, tập trung trạng thái đơn và thanh toán mock cần cho web core, viết gọn, tái dùng quy tắc đã có để nhanh đến thiết kế giao diện đẹp/dễ dùng; ghi rõ mô phỏng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao P04-07

**Bàn giao hiện hành: P04-07 đã đủ đầu ra core/review nội bộ.** [Review](docs/project-control/REVIEW_P04_07.md), [38 BRL](docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [Decision Tables](docs/04-requirements-specification/DECISION_TABLES.md), [State model](diagrams/uml/states.md), [Validation/UI direction](docs/04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff), [RTM/2 Excel](docs/04-requirements-specification/RTM.md). A6a186ed/B60b41e7/C7eb1d33 đã push/local-remote khớp; D handoff sau kiểm, hash cuối tra Git log/remote. Các mục bên dưới phần lịch sử không phải trạng thái hiện hành.

Nguồn mới business-rules.json +rules_pipeline.py; decision-tables.json và diagrams/uml/states.json +decision_state_pipeline.py. Story/UC renderers đã nối BRL thật; sau đổi rules chạy lại view/check liên quan. traceability_pipeline.py --write tạo RTM và tmp/p04-07/workbooks.json; build_requirements_workbooks.mjs dùng Artifact Tool để tạo/reopen hai XLSX. Node packages chỉ cho authoring, junction tạm đã gỡ, không cài app. Microsoft Excel đã mở read-only cả2 workbook/5 sheet và kiểm filters/freeze; bằng chứng kết quả ở review.

Giữ41 FR/15 NFR/80 yêu cầu,31 core FR/27 UC/40 US/120 AC/6 role,24 OQ8 partial/16 Open/0 Closed. Source nghiệp vụ và dữ liệu story/AC không đổi. Catalogue BRL38 nhóm đủ81 UC/Rn, nhưng RTM join chặt vẫn có15 đường thiếu BRL trực tiếp trong11 FR (6 core/5 ngoài core), không suy mọi rule UC áp mọi FR. FR-004 cần refinement từ luồng tiếp nhận; các nhánh core khác có trace ở chỗ khác. AC chỉ kế thừa story, chưa AC→TC coverage. Screen/API/TC Planned, implementation Not Started, product Test Not Run. Completed/Returned/mapping POS và các policy/proof/quota/authority còn phải chốt trước code.

**Phần tiếp P05-01, chỉ khi người dùng yêu cầu:** đặc tả biến thể/SKU/size guide và Q/R/A/H/I, giữ/xuất/nhả/nhận, hai khách mua SKU cuối, lịch sử/kiểm kê/điều chỉnh và decision tables/ví dụ biên. Tận dụng38 BRL đã có, không lặp toàn bộ docs; cảnh báo đầy đủ ngoài core giữ release. Đầu ra prompt22 tại docs/05-business-rules/PRODUCT_VARIANT_RULES.md, INVENTORY_RULES.md, INVENTORY_DECISION_TABLES.md và cập nhật catalogue BRL khi cần. Giữ hướng UI đẹp/dễ dùng đã ghi, chưa tự tạo app hoặc code trước gate8. ID mới BRL-039/US-041/AC-121/DOC-SPEC-087, CR chính thức chưa cấp.

Lệnh tiếp tục đề xuất:

> Tiếp tục P05-01, tập trung quy tắc SKU và tồn kho cần cho web core, viết gọn, dùng lại BRL đã có, giữ hướng giao diện đẹp/dễ dùng và commit, push từng phần hoàn thành.

## Lịch sử bàn giao

**Bàn giao mới nhất: P04-06 đủ40 stories/120 AC và backlog core.** [Stories](docs/04-requirements-specification/user-stories/README.md), [AC](docs/04-requirements-specification/ACCEPTANCE_CRITERIA.md), [Product Backlog](docs/08-product-backlog/PRODUCT_BACKLOG.md), [Sprint candidate](docs/08-product-backlog/SPRINT_BACKLOG.md), [review](docs/project-control/REVIEW_P04_06.md).31 FR core/27 UC/6 role có trace.20 stories/60 AC đầu giữ nguyên; source nghiệp vụ/27 UC definitions/UML không đổi. A933f240/Bea0a500/C8af8545/D90ae377 đã push/main khớp, nhóm cuối tra Git log/remote. Các mục dưới là snapshot cũ, ưu tiên mục này.

Nguồn web-core-stories.json0.2 +story_pipeline.py --write/--check; sau đổi trace chạy use_case_pipeline.py. Backlog nguồn docs/08-product-backlog/core-backlog.json, sinh/kiểm bằng backlog_pipeline.py. Dependency hard là DAG64 edges; ưu tiên theo FR chính (39 Must/1 Should), không hạ kiểm soát FR phụ. US-024 FR007 Should chỉ optional cho US-025, bàn giao kiểm soát vẫn giữ. Sprint7 stories/7 task mới Proposed/Candidate, chưa estimate/capacity/dates/commitment; đủ hard prerequisites trong tập và phương án cut006 không phá dependency. DoR/DoD chưa được đánh dấu đã đạt.

**P04-07 chưa bắt đầu:** cần rules/decision/state/validation/change log/RTM và xuất workbook theo prompt21. BRL canonical còn Planned với UC/Rn thật; khi tạo catalogue phải nối lại US/UC/AC đã có thay mã giả. Story/AC mới nếu có tiếp US-041/AC-121, DOC-SPEC hiện đến080.81 scenario UC không canonical AC,120 AC chưa product tests Passed. Giữ các phần ngoài core đã hoãn và source/release, không tự mở rộng để đạt số. Tiếp tục viết gọn theo core để chuẩn bị thiết kế web; chưa code trước gate8.

**Bàn giao hiện tại: P04-05 đủ20 User Stories khách web core và60 AC canonical dự thảo.** [Stories](docs/04-requirements-specification/user-stories/README.md), [AC](docs/04-requirements-specification/ACCEPTANCE_CRITERIA.md), [review](docs/project-control/REVIEW_P04_05.md).19 FR core/17 UC có trace;27 UC definitions và source nghiệp vụ/UML không đổi. A3cf8bb7/Bfdbdcaf/Cb4ba947 đã push/main khớp, nhóm bàn giao cuối tra Git log/remote. Các mục bên dưới là snapshot cũ, ưu tiên mục này.

Nguồn web-core-stories.json và story_pipeline.py --write/--check; sau đổi trace chạy use_case_pipeline.py --write/--check. **P04-06 tiếp US-021 và AC-061**, không reset ID. Cần mở rộng source/validator cho stories vận hành; không ép20 story khách thành role mới.81 scenario UC không phải canonical AC. BRL còn Planned, story dẫn UC/Rn thật để nối sau khi có catalogue. US-019 chỉ request của khách qua case; UC-019 là Manager nội bộ, không suy quyền approve/execute hoặc raw finance từ liên kết.

Chưa Screen/API/TC/RTM/Implementation hoặc UI đã xây dựng. Giữ Activity final ở System, Sequence1 actor+4 BCE và Admin riêng quyền nghiệp vụ khi có thay sơ đồ; không dựng thêm sơ đồ/kiểm lặp chưa phục vụ web core.24 OQ và các ngưỡng chưa chốt giữ nguyên.

**Điểm bàn giao hiện tại: P04-04 đủ đầu ra theo ưu tiên user điều chỉnh.** [27 UC/register](docs/04-requirements-specification/use-cases/README.md), [review](docs/project-control/REVIEW_P04_04.md), diagram27 mappings/26 mục tiêu.14 UC mới,36 FR được trace gồm31/31 core. Hoãn riêng UC chi tiết034/035/036/038/039 ngoài core theo yêu cầu đẩy nhanh tới thiết kế web; giữ nguyên catalogue/SRS/FRD/release. Không gọi5 mục đó đã đặc tả. A66a1689/B61def60/Cb5107ac đã push/local-remote khớp; nhóm cuối tra Git log/remote. P04-05 chưa bắt đầu. Các đoạn dưới là snapshot cũ, đọc mục này trước để không lặp việc.

Nguồn use-cases.json0.2 +use_case_pipeline.py --write/--check. Có27 UC/81 Gherkin dự thảo,14 UC vận hành mới/42 scenario mới. BRL/AC canonical vẫn Planned, không tính rule/scenario cục bộ thành catalogue hoặc test Passed. Diagram overview JSON có use_cases cho từng mục tiêu và5 FR hoãn, kiểm đủ27 ID có thật; main renderer chỉ giữ13 UC khách ở details.*. Không sửa Activity/Sequence/BPMN khi không cần; style bắt buộc vẫn Activity final ở System, Sequence1 actor+2 Boundary+1 Control+1 Entity, Admin khác authority nghiệp vụ. Bảo toàn nguồn/13 UC đầu đã kiểm. Lược tài liệu/kiểm/sơ đồ lặp, giữ core data-flow/quyền/ngoại lệ cần cho UI và backend.

**Cập nhật mới nhất theo mẫu người dùng:** [Use Case tổng quan](diagrams/uml/README.md) đã đổi thành một boundary/actor hai bên;26 mục tiêu tham chiếu41 FR có Planned/Mixed, không thêm UC canonical. Bản13 UC cũ giữ nguyên tại details.*. Có [Activity checkout](diagrams/uml/activity/README.md), tất cả4 stop/final ở System (bắt buộc theo user), và [Sequence lịch sử nhập](diagrams/uml/sequence/README.md), đúng1 Quản lý+2 Boundary+1 Control+1 Entity. Các sơ đồ mới/chỉnh sửa phải theo các quy ước này và guard hiện có. [Review](docs/project-control/REVIEW_UML_STYLES.md) ghi kiểm thật/giới hạn; ảnh/PDF gốc không đưa vào GitHub. A4ce6258/B338b9ac/sửa5201b1a/C49fb850 đã push/đối chiếu main. Nhóm bàn giao cuối tra Git log/remote. Đây là ví dụ được yêu cầu riêng, chưa tự hoàn tất P04-04/toàn Phase6 hoặc code. Các snapshot bàn giao P04-03 dưới đây giữ để đối chiếu.

Phase1…3, **P04-01…03 đủ đầu ra/review nội bộ**. [README tiếng Việt](README.vi.md) giải thích dự án và6 role tách Admin; [review P04-03](docs/project-control/REVIEW_P04_03.md) là điểm bàn giao mới. A129bb90/B933ac13/C8fc0e6c/Dc273fea đã push/local-remote khớp; E review/README/tracking commit riêng sau kiểm, mã cuối tra Git log/remote. **P04-04 chưa bắt đầu.** User muốn đẩy nhanh nhưng giữ đủ prompt/mô phỏng; quyền push từng nhóm đã kiểm tiếp tục có hiệu lực, không force/rewrite hoặc code trước gate8.

Đọc PROGRESS/TASKS/DECISION_LOG/ASSUMPTIONS/PROJECT_PLAN, Scope/BO/catalogue/MoSCoW/OQ và [review P04-01](docs/project-control/REVIEW_P04_01.md). Đọc [ID_CONVENTIONS](docs/04-requirements-specification/ID_CONVENTIONS.md), [BRD](docs/04-requirements-specification/BRD.md), [MVP_SCOPE](docs/04-requirements-specification/MVP_SCOPE.md), [Phase3 review](docs/project-control/REVIEW_P03_06.md)/15 mô tả/GAP/BPI theo nghiệp vụ liên quan. Kiểm Git hiện tại để không làm lại. P04-01 chỉ đổi catalogue CSV+2 view và nguồn/pipeline refinement/3 tài liệu mới; CSV chỉ10 BR Validation_Approach đổi,80 ID/nguồn/parent/dependency/priority/status/release giữ nguyên. ASM/Phase1/raw Phase2/OQ/Phase3/BPMN/master prompt không đổi.

P04-01 có3 tài liệu chính: DOC-SPEC-001 quy ước13 namespace, DOC-SPEC-002 BRD10 BR hiện có/9 BO/30 case minh họa, DOC-SPEC-003 MVP Proposed. CSV0.2 vẫn80 dòng/19 trường/21 Proposed/59 Needs clarification. BRD nhận field canonical từCSV và refinement từ business-requirements.json; MVP từCSV+mvp-scope.json, sinh bằng brd_pipeline.py/mvp_pipeline.py. Chạy --write sau sửa nguồn rồi --check, không sửa riêng view.69 Core gồm10 BR/9 SHR/31 FR/15 NFR/4 TR, không69 feature;10 full scope after core (9 FR+TR-001),1 conditional FR-039;31 FR core/10 nhóm và11 hồ sơ hoãn có lý do/workaround/điều kiện/owner. FR-007 Should vẫn Core, workaround queue không bỏ nguồn việc. TR-001 bộ demo đầy đủ không miễn bootstrap/data core NFR-013. BRL/UC/US/AC/TC/BUG/CR chi tiết chưa cấp bản ghi; không lấy30 case BRD làmTC hay nghiên cứu mới.

Có15 Process ID canonical PROC-001…015, PR gợi ý prompt là alias1:1 cùng số DEC-043. Đủ15 mô tả tại docs/03-business-process-analysis/processes/ và30 BPMN/60 SVG-PNG/15 editor-validation.json tại diagrams/bpmn/PROC-xxx/. Mỗi mô tả đủ14 nhóm trường/source/BO/requirement/OQ, lũy kế174 scenario kỳ vọng qua5 lượt chi tiết (P03-06 thêm42), không TC Passed/% effort. Phase3 có15 overview/9 RCA/12 GAP/12 BPI và12 action plan/sáu proto-persona/ba journey/CTX-001/boundary12 data flow; đủ hồ sơ nội bộ, không khách duyệt/triển khai/đo lợi ích.

P04-01 đã push/đối chiếu local-remote từng nhóm: A2de11f9 ID/catalogue, B5128d47 BRD, Caccce61 MVP/full scope/links. D review/README/tiến độ/handoff kèm làm rõ đầu kỳ fixture BR-010 commit sau kiểm, mã cuối tra Git log/remote. Catalogue/BRD/MVP pipelines,6 negative source guard trong bộ nhớ, CSV/source preservation và regression Phase3 đã Passed. Không rerun Modeler/XSD vì không sửa diagram; evidence Phase3 giữ nguyên. Kiểm tài liệu không là scope Approved/fit400h/business verification; app/transaction/race/permission/recovery/UX/restore/UAT/pilot/gate8 Not Run.

P04-02 có5 tài liệu [SRS](docs/04-requirements-specification/SRS.md), [FRD](docs/04-requirements-specification/FRD.md), [Data Dictionary](docs/04-requirements-specification/DATA_DICTIONARY.md), [CRUD](docs/04-requirements-specification/CRUD_MATRIX.md), [Role & Permission](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md), DOC-SPEC-004…008.41 FR/15 NFR giữ nguyên,123 hướng kiểm kỳ vọng;46 khái niệm/214 field+6 định nghĩa chung,86 action×6 role=516 ô, không TC/product Passed. Nguồn system-requirements/functional-details/analysis-data-model/access-policy.json; dùng specification_pipeline.py --document srs, frd, data, crud hoặc permissions (một lựa chọn), --write/--check.5 view checks/12 negative guards/regression/preservation Passed; không đổi bất kỳ CSV field/ASM/Phase1/2/3/BPMN/P04-01 nào. Acceptance định lượng NFR-010/011 vẫn Blocked OQ-021/022. Actor tham gia khác quyền hành động, CRUD khác SQL grant; C thiếu policy/authority/reviewer thì deny/chờ. Sáu role giữ nguyên, Guest context không ép account; không dùng Admin hoặc hai account cùng owner để vượt kiểm.

P04-03 có [13 UC/register](docs/04-requirements-specification/use-cases/README.md), DOC-SPEC-009…022 và [diagram](diagrams/uml/README.md). Nguồn use-cases.json, use_case_pipeline.py --write/--check; diagram từ render_use_cases.py --write/--check.13 UC/64 main steps/26 alternative/26 exception/39 rule cục bộ/39 Gherkin dự thảo, không TC hoặc AC/BRL canonical.15 FR trực tiếp được trace; các UC vận hành/fullscope còn phần sau, chưa25 UC/41 FR coverage. Source-view/4 negative guards/diagram XML-label-source-match/xem PNG/regression/preservation đã kiểm. UML2.5.1 là nguồn ký pháp, PlantUML engine Not Run. ID_CONVENTIONS chỉ cập nhật phân bổ UC; các nguồn cũ khác không đổi. Admin kỹ thuật không mọi quyền nghiệp vụ; Guest proof/checkout và C thiếu policy giữ deny/chờ. Dự kiến Next.js+Node.js/PostgreSQL+Prisma/Vercel, chưa cài stack/deploy hoặc chọn phiên bản, chưa dự kiến NestJS riêng.

Giữ interface khi làm phần tiếp:

- Giỏ/xem/chọn/wishlist chưa giữ/thu/chiếm quota. Cam kết004/007 phải kiểm đúng SKU/nguồn chung/snapshot/quota tại lúc ghi; query trước không bảo đảm thắng đồng thời. Cùng ý định/tham chiếu tra tác động cũ, không tạo lặp hoặc gộp đơn chỉ theo liên hệ; TTL chưa chốt.
- Quy ước lượng minh họa007: Q hàng đủ điều kiện còn shop gồm R phần dành, A=Q−R; H chờ kiểm/cách ly và I đang về ngoài Q. Nhả trước xuất chỉ giảm R, Q không tăng; xuất có nguồn giảm Q/R đúng phần một lần, A không tăng. Hàng đã xuất quay về phải nhận/kiểm, không nhả R đã kết thúc rồi nhập lại hai lần. Hai lịch sử nhả/xuất là các nhánh thay thế.
- PROC-008 soạn chưa bàn giao. Rà bản/tồn/tiền/hủy tại mốc giao; hủy-bàn giao không áp tác động trái nhau. Bàn giao đang bất định có thể hàng đã ra shop dù Shipping chưa ghi, không nhả/giao lại mù. Giao lỗi/hoàn callback chưa là nhận kiểm/tiền về; nguồn giao trái ý khách giữ cả hai và người kiểm. Quầy015 không bị ép tạo chuyến carrier; FR-039 notification vẫn Conditional design.
- PROC-009 request/chặn/ACK không là hủy xong. Hủy trước giao đủ điều kiện nhả đúng R chưa xuất/quota theo policy, Q không tăng. Sau giao xét theo bằng chứng, nhận kiểm/tiền là nghĩa vụ riêng. Không chặn được/đã giao đi hậu mãi hợp lệ, không ép Cancelled; rút đề nghị không xóa tác động/hồi phục đơn tự động.
- PROC-005/010 tách thu quầy/COD/online mock, nguồn thu và ghi nội bộ. Ảnh/return page không chứng minh thu. COD xác minh chưa thu không có khoản thu để hoàn; tiền chưa rõ không tự gán0. Thu muộn sau hủy/hết giữ vẫn có lịch sử/nghĩa vụ, không auto-refund/phục hồi đơn/giành SKU. Hoàn cần khoản gốc−đã hoàn−nghĩa vụ đang xử lý, quyền/duyệt hợp lệ và nguồn kết quả; trần nhất quán tại lúc nhận thực hiện. Không gửi lại chỉ vì nguồn thành công nhưng ghi nội bộ bất định.
- PROC-010 giữ cả yêu cầu bị từ chối/lý do/consent. Hết size thay: phương án chờ có nguồn/món khác-chênh lệch/đề nghị hoàn theo điều kiện, không ép size gần nhất hoặc tự refund. Đổi cần dành đúng SKU trước hứa. Nhận/kiểm đủ căn cứ khác hàng được bán lại: hàng lỗi có thể đủ điều kiện hoàn nhưng vẫn cách ly. End chờ hết lượt, không case xong.
- PROC-011 dùng cùng nguồn nhận của010/009, từng loại tác động/lần giao khác retry. Fixture dự kiến10/nhận9=8 đạt1 lỗi/thiếu1: Q/A8,H1,I1; đợt mới nhận1 đạt cho Q/A9,H1,I0, việc lỗi1 còn riêng. H2 kiểm1 đạt/1 chờ là H→Q1 cho Q1/H1, không nhập vật lý mới. Hàng không rõ SKU cách ly chưa định danh, không tự gán gần giống; thừa/điều chỉnh cần quyền/căn cứ, không sửa tổng. PO chưa nhận không tăng A, cảnh báo không tự mua.
- PROC-012 chỉ tổ hợp thực bán, SKU không trùng; normalization/alias còn OQ-017. Giá/size hiện hành không đè snapshot đơn, form mẫu không sửa tồn. Ngừng bán giữ SKU/ledger/đơn/R/hậu mãi; không xóa để né nghĩa vụ. Ảnh/bảng đo có nguồn/quyền đúng mẫu. FR-033 media/collection,034 wishlist,038 review full scope giữ; moderation có quyền/lý do/audit, không xóa review xấu làm đẹp điểm.
- PROC-013 có cấu hình/báo giá/chốt/xét khôi phục, core một mã cấp đơn với tương thích giảm sản phẩm; FR-041 full stacking cần bảng thứ tự/basis/cap/phân bổ, không bỏ hoặc tự áp.400k→350k cap50k hoặc370k mã30k, không tự320k core. Báo giá chưa lượt, chốt cùng đơn/SKU/quota; hủy request/hoàn phần chưa tự khôi phục lượt, source/retry cần tra.
- PROC-014 cần định nghĩa/grain/filter/kỳ/timezone/cut-off/as-of/coverage. D1 giao/D3 COD gross350k−phí25k=net325k, không cộng gross và net thành675k thu; hoàn/thu muộn/đơn hủy có nguồn riêng, chưa chuẩn doanh thu pháp định. Aggregate đúng grain, không nhân do join nhiều dòng hàng/khoản thu; cùng event khác hai khoản thật giống tiền. Missing/query lỗi khác0; as-of không dùng kiến thức tương lai, dashboard/export full scope cùng số/quyền/văn bản an toàn.
- PROC-015 giữ ca quầy thuận lợi gọn/ẩn danh hợp lệ, không ép account/carrier/reviewer; ẩn danh không bịa ID né quota theo khách. Cùng nguồn đơn/tồn/giá/quota với online, không mặc định quầy thắng hoặc có offline. Tiền mock300k nhận−50k trả=250k áp đơn; giao bất định có thể hàng đã ra shop, tra gốc không thu/giao/xuất/nhả mù. Handoff/bản/hủy/quyền và nghĩa vụ sau giao như008…010.
-12 BPI giữ Proposed/Not Started/Not Run. Action plan có owner/điều kiện/trade-off/evidence tương lai, không tự đổi priority/effort hoặc đóng GAP/OQ. Các phần BRL/UC/US/AC/TC/Screen/API/Implementation/Test Result chi tiết còn Planned đúng phase, không tạo ID/kết quả giả.

Giữ8 trạng thái đơn Pending/Confirmed/Processing/Shipping/Delivered/Completed/Cancelled/Returned; mapping Proposed chưa baseline, đơn/tiền/tồn/giao/việc chờ tách biệt.80 yêu cầu:10 BR/9 SHR/41 FR/15 NFR/5 TR,21 Proposed/59 Needs clarification. MoSCoW68 Must/9 Should/1 Could/2 Won't core, không chứng minh fit400 giờ. Fullscope wishlist/review/stacking giữ nguyên.24 OQ:8 partial Proposed (001/003/004/006/007/010/013/016),16 Open/0 Closed. Không tự chốt TTL/quyền/hạn mức/SLA/cut-off/công thức/fees/phân bổ/rounding. Chủ+5 nhân viên, owner/Admin cùng người, một cửa hàng/khu chứa/tồn chung; không thêm reviewer/kho/ưu tiên kênh giả. Core400h+20%=48 triệu theo giả định100k/h không là toàn dự án; WBS976–1580h trước dự phòng chưa actual.

[BPMN_TOOLING](docs/project-control/BPMN_TOOLING.md) nhận đủ001…015. Sau sửa XML chạy schema/editor --write/checker/mở hình và evidence đúng hash; --structural-only chưa đủ kết luận compatible editor. Sau sửa overview JSON chạy process_pipeline.py --write rồi --check; checker phân tích kiểm7 tài liệu/15 GAP mappings/12 action plans và hiện vật đủ bộ, presence không thay schema/editor. FR-031 là trang chính sách công bố, quyền NFR-001/audit NFR-002/nhất quán NFR-003. Chỉ ghi Passed cho kiểm đã chạy, commit/push nhóm đã kiểm/đối chiếu remote, không force.

Lệnh phần tiếp khi người dùng yêu cầu:

> Tiếp tục P04-07 theo bộ prompt MODEVA, tập trung rules, decision/state models, validation và RTM cần cho web core, viết gọn để chuẩn bị thiết kế. Tái dùng40 stories/120 AC/27 UC, cấp BRL có nguồn và nối trace đúng; không reset ID/giả hiện vật Screen/API/TC hoặc test Passed. Giữ mẫu UML đã chốt, phân quyền riêng và các phần ngoài core đã hoãn; dữ liệu mô phỏng, kiểm rồi commit/push từng nhóm hoàn thành. Chỉ làm P04-07, chưa tự mở phần tiếp hoặc code trước gate8.
