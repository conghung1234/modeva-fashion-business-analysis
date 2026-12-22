> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# ADR — Checkout nguyên tử và đơn Pending

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-179 |
| Phần | bước 09.07 / MÔ PHỎNG |
| Basis | SIM-COM-01/02/03/04, UC-010, API-061/062/063/064; SCR-005/007 và own read SCR-011/012 |

Người dùng giao checkout nguyên tử/tạo Pending, kiểm thử/CI/push từng phần/bàn giao. Giữ Next.js/TypeScript/Node.js/MongoDB/Design System,6roles/24collections/368fields/migration0001; đã đọc Next route/cookies docs cài trong repo. Không thêm state/order grant, schema field, collection, payment adapter hoặc xóa/reset demo.

## Quote, consent và ranh giới cam kết

POST checkout chỉ nhận quoteId + consent=true, không total/paid/owner/role/holds. Guest đúng cart context còn24h, Customer đủ current cart/price/checkout.submit/order.create; staff không lấy price.preview W làm quyền dùng cart. Reauthorization trước replay; cùng key/input trả op cũ trước xét quote expired/cart closed, input khác409. Unknown commit giữ op/key gốc, không bù bằng ý định mới.

Quote phải server-created/version1/cart/context owner, còn5phút, chưa orderId, cart active/version bằng snapshot. Recompute giá/discount/eligibility từ public SKU/product/policy trong transaction; SKU/product và policy IDs/revisions phải đúng bản, nội dung thương mại khớp toàn bộ quote. Quota/stock phải còn ở lúc commit. StockVersion hoặc promotion.version tăng riêng do giữ hàng/counter không tự là đổi giá: recheck A/quota, đối chiếu chính sách và kết quả; quotaRevision/version dùng CAS khi claim. Mã rejected/identity_required/incompatible không checkout. Cash chỉ POS theo transaction guide; sửa giới hạn preview web trước đó đã cho cash/pickup, web pickup nay online_mock, delivery online_mock/COD. Quote cash cũ không được cam kết.

Common store fence + Mongo snapshot/majority transaction tạo đúng một purchaseRequest web converted→order, immutable revision/consent/address/pricing snapshot, order Pending, mọi stockReservations/R/journal, couponUsages/counter/quotaRevision, cart closed, quote.orderId, checkout operation và audit. Cạnh tranh quote/key khác không tạo hai đơn vì quote consume và cart close cùng fence; một SKU/audit lỗi rollback cả lô. Request không merge theo contact hoặc nhận request/order/assignee từ browser. Assignee null giữ việc chờ, không staff giả.

Trước reserve, kiểm balance known/A đủ, latest source movement/version/Q/R/H/lastOperation khớp succeeded operation và sum reservation held=R. Không tự mở kho/unknown=0. Reserve chỉ tăng R/giảm A, giữ Q/H, append immutable journal có mốc server của allocation. Coupon claim cập nhật promotion counter/quotaRevision/version và usage holdsQuota trong cùng transaction; count cả pending-review holds, per-customer dựa owned profile, không GuestID/contact giả.

Bootstrap checkout local additive/no-reset chọn policy order_stage SIM-COM-1 chỉ web→Pending, hiệu lực UTC2026–2029. Đơn có stagePolicyId; reservation expiryPolicyId, method/holdExpiresAt ở versioned checkout inputSnapshot. Online15phút, COD Pending2giờ là hạn cần người đủ quyền rà, không TTL/GET tự hủy/nhả R/quota. Chưa thu/confirm/ship/recognition hoặc phát payment intent; nghĩa vụ dự kiến COD/online và due giữ trong snapshot/registry.

## Proof đơn và DTO đọc

Guest order cookie riêng HttpOnly/SameSite=Lax/Path=/, Secure/__Host trên HTTPS, dev name riêng loopback; chỉ phát sau checkout known succeeded. HMAC thư viện domain-separated tạo context proof ổn định từ scope Guest để same-key recovery phát lại cùng proof mà không lưu raw token trong DB. DB orders chỉ verifier, op giữ expiry24h cố định từ commit; cookie giỏ không đọc được order PII. Các đơn cùng Guest context còn proof có thể tra theo cookie đơn, từng đơn kiểm expiry DB riêng, không gia hạn khi replay/GET hoặc đặt đơn khác. Raw proof không JSON/URL/log/inputSnapshot. Account luôn ưu tiên current session; không fallback Guest khi staff/stale.

POST/lookup trả đúng CommerceOperationView, dùng resultId đọc own OrderOwnView. API-063 list có opaque cursor gắn owner/authVersion và limit20/max50, API-064 chỉ own orders bước 09.07, không work/packing fields hoặc tiền/proof private. API-062 mở kind checkout, đúng action/purpose trước trả metadata; Guest cart có thể tra checkout gốc và retry POST để phục hồi cookie, Guest order proof chỉ own order. Guest order reads/list/lookup kiểm expiry DB; GET không đổi R/quota/state, timeline Pending là server fact chứ không nguồn giao/thu giả. Payment summary not_confirmed khi chưa nguồn tiền, unknown nếu đã có event/payment chưa thuộc scope đọc phần này; master/profile đổi không rewrite snapshot đơn.

## Kiểm và giới hạn

Backend đã chạy46unit/101Mongo integration, lint/typecheck Passed; build/UI/CI chốt theo receipts sau tích hợp. Có last-SKU/last-coupon race, concurrent same quote/different key, same-key expired replay, no double order, multi-SKU và audit fault rollback, current source/grants/quote/policy, no Guest-cart order read, proof DB expiry, owned pagination và no GET release. Faults chỉ DBtest có ownership, không reset demo hoặc fake product TC/UAT.

Mở3route-method pairs mới, tổng63business+2health; API062/064 còn partial theo scope. Chưa payment mock start/capture/COD settlement, staff request conversion/POS/assignment/confirm/fulfillment/cancel/return/refund/report/fullUAT/load/restore/deploy. Không nhận toàn112API/120AC; dừng sau bước 09.07. Handoff tiếp theo theo backlog/contract, chưa tìm thấy bộ prompt con gốc.

Sau tích hợp, verify:checkout cuối Passed46unit/101Mongo/64browser cùng lint/typecheck/build/peers/auditprod;169source hashes/34ảnh runtime. Có mixed-cookie scope/purpose và durable UI recovery qua reload; visual QA chốt Pending screenshot sau nội dung thật thay loading. [Guide180](CHECKOUT_GUIDE.md), [receipt thực](evidence/p09-07/validation.json), [review/CI](../project-control/REVIEW_P09_07.md). API062 chấp nhận từng proof hoàn chỉnh đúng purpose: cart chỉ metadata checkout gốc, order proof chỉ own order; không hợp quyền cart để đọc PII.
