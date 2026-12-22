# Review bước 09.07 — Checkout nguyên tử và đơn Pending

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-046 |
| Trạng thái | Hoàn thành core local / MÔ PHỎNG |
| Scope | API-061/062/063/064 theo web-cart checkout và own Pending orders |

## Đầu ra

Checkout chỉ quoteId/consent=true từ đúng cart owner/current capability, không giá/paid/owner/hold client. Tái kiểm quote/time/cart/SKU/product/policy/current A/quota, cash chỉ POS. Transaction chung store fence/snapshot/majority tạo purchaseRequest web converted→một Pending order/revision/consent/address/pricing, mọi reserve journal/R/stockReservations, couponUsages/counter/quotaRevision/version, cart close, quote consume, operation/audit. Same quote/key khác hoặc quote khác cùng cart không tạo thêm đơn; cùng key exact replay sau quyền, kể cả cart closed/quote expired.

Guest order proof riêng chỉ phát sau known success; DB chỉ verifier và expiry24h, raw proof không JSON/URL/log/inputSnapshot. Cart proof không order PII; order proof không cart; current account ưu tiên, không staff/stale fallback. Own detail/history có source projection snapshot, no-store/opaque cursor/bound owner; API064 không tự union staff work/packing. GET/expiry không nhả kho/quota, thanh toán not_confirmed khi chưa nguồn và unknown nếu chưa thể đối chiếu.

UI consent xem đúng quote/address/method/total rồi tick, Pending receipt/own history theo MODEVA. Non-secret cartId/quoteId/key hint được lưu sessionStorage trước dispatch; lỗi mạng/unknown khóa chỉnh giỏ/ý định mới, retry cùng key sau reload, không đổi key để né unknown. Known no-effect mở sửa/báo giá/consent lại; thiếu quyền/phiên giữ pending hint cho đúng context. Thêm /don-hang và /don-hang/{id}; header theo đúng sở hữu server.

[ADR179](../09-development/ADR-007-ATOMIC-CHECKOUT.md) · [Guide180/demo/trace](../09-development/CHECKOUT_GUIDE.md) · [Receipts](../09-development/evidence/p09-07/validation.json).

## Kiểm và Git

Backend A[4504046](https://github.com/conghung1234/modeva-fashion-commerce/commit/450404676dea3fc481cdd9ab3afddfbe648e3be6) đã kiểm46unit/101Mongo/build và push riêng. Refinement cash chỉ POS sửa web preview cũ, giữ snapshot bước 09.06 như lịch sử. Nhóm B UI/browser/runner/evidence chốt theo verify tổng hợp sau tích hợp; CI B theo đúng run/SHA thực, không dùng CI A thay B.

`pnpm verify:checkout` cuối đã Passed46unit/101Mongo integration/64browser (4foundation+10account+8catalogue+8stock+8inventory+12cart+14checkout), lint/typecheck/production build/peers/auditprod. Receipt169source hashes/34ảnh runtime riêng bước 09.07, không skipped/flaky/source đổi trong run. Đã nhìn lại ảnh Pending mobile sau khi nội dung thật hiển thị; Nhóm B[0ba0760](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ba07607371e32e8297ae2113d546ac1a0484af2) đã push riêng. [CI code B success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50802990498), [receipt API thực](../09-development/evidence/p09-07/ci.json) xác minh head_sha0ba0760. Document/UTF-8/limited secret/gate và169source/34ảnh freshness checks Passed. Nhóm C chỉ README/tracking/review/CI receipt, không đổi app source đã kiểm; hash cuối theo Git log.

Coverage: quote expiry/cart/actor/all-capabilities/policy/version/stock ledger/held aggregate, no fake unknown stock, per-customer real committed usage, last-SKU/last-coupon race, two keys/one quote và two quotes/one cart, immutable snapshots, no payment/recognition/physical issue. Second-reservation và audit fault rollback cả order/request/stock/counter/usage/cart/quote/registry. Guest proof DB expiry, cookie split purpose/6roles, cursor binding/duplicate query, UI consent/receipt/history, browser-clock quote expiry regression, lost checkout response đã commit và same-key recovery qua reload, no-effect transport failure→expired quote→reconsent, responsive320/390/768/1440 với ảnh runtime.

Lần chạy browser đầu có13/14 qua, một assertion chọn nhầm exact text thay vì nội dung address; sửa selector theo DOM thật, không tăng timeout/bỏ ca. Bằng chứng Passed chỉ publish sau toàn bộ cases và source/screenshot freshness khớp; giữ evidence trước và316ảnh thiết kế. Không cộng snapshot thành số test mới hoặc dùng gate thay app tests.

Rà cuối bổ sung mixed-cookie scopes cho lookup: mỗi proof kiểm đúng purpose đầy đủ, không lấy order cookie cũ che mất quyền tra metadata checkout của cart khác hoặc dùng cart để đọc PII. Visual QA phát hiện ảnh Pending mobile chụp ở loading; chốt ảnh sau khi nội dung Pending thực đã hiển thị rồi kiểm viewport, không dùng loading screenshot thay kết quả.

## Giới hạn / tiếp tục

3route-method pairs mới, tổng63business+2health;062/064 partial theo scope, SCR005/007/011/012 core local chưa full UAT. Chưa payment mock start/capture/COD settlement, staff request/POS/assignment/confirm/fulfillment/cancel/return/refund/report/UAT/load/restore/deploy. Hold online15phút/COD2giờ là hạn cần rà, không TTL/GET tự nhả. Bootstrap checkout additive/no reset chỉ stage policy web→Pending, không cấp business grant hoặc tạo dữ liệu tồn/đơn giả.

Đề xuất bước 09.08 thanh toán online mock theo intent/source/posting/unknown và đọc trạng thái đúng scope, sau rà phụ thuộc; chưa tự triển khai hoặc tìm thấy prompt con gốc. ID tiếp DOC-SPEC-181/DEC-129/CTRL-REVIEW-047 khi có nội dung thật cần cấp.
