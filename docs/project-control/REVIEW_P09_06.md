# Review bước 09.06 — Giỏ own và quote giá

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-045 |
| Trạng thái | Hoàn thành core local / MÔ PHỎNG |
| Scope | API-056…060/062 theo cart; SCR-004 và preview SCR-005 |

## Đầu ra

Guest/Customer có giỏ MongoDB đúng chủ, current capabilities; Guest cookie riêng24h kiểm expiry DB trước read/write/replay/lookup, không Guest user/grant giả hoặc fallback từ phiên staff/stale. Tạo/chọn active owned cart, replace tối đa20SKU/qty1…99, xóa dòng/coupon; login/logout không merge. Server reject role/owner/price/hold/quota fields client, CSRF/query/JSON/body boundaries và stale/missing versions.

Quote immutable5phút lấy public catalogue/active SKU, current known A và chính sách đủ nguồn trong common transaction fence; tiền integer/half-up/cap/clamp/allocation, một coupon và product discounts không stacking. Eligibility/threshold/effectivity/total+per-customer quota có nguồn; outcome rejected/identity_required/incompatible rõ, unknown khác0/unlimited. Không stock/reservation/usage/order/payment effect; không pretend checkout.

UI /gio-hang và thêm đúng variant tại detail theo MODEVA: loading/empty/denied/error/stale/dirty/expired/retry, qty/remove/code/fulfillment/address và bảng giá/giảm/phí/tổng. Không nhận qty0 thành xóa ngầm hoặc unitPrice client. Bootstrap commerce additive/no-reset, immutable policy/coupon mô phỏng riêng, không sửa seed/schema/quyền/tồn.

[ADR177](../09-development/ADR-006-CART-QUOTES.md) · [Guide178/demo/trace](../09-development/CART_QUOTE_GUIDE.md) · [Receipts](../09-development/evidence/p09-06/validation.json).

## Kiểm và giới hạn bằng chứng

Backend A[bfde6ab](https://github.com/conghung1234/modeva-fashion-commerce/commit/bfde6ab) đã kiểm44unit/79Mongo/build trước push riêng. Nhóm B thêm UI/browser/runner/evidence và refinement phân biệt promotion ngoài hiệu lực với thiếu mốc, annotation kiểu CartView, thông báo phiên stale. Bộ verify tổng hợp chốt sau tích hợp, kết quả CI code B theo run thực, không dùng CI A thay thế.

`pnpm verify:cart` đã Passed44unit/81Mongo integration/50browser (4foundation+10account+8catalogue+8stock+8inventory+12cart), lint/typecheck/production build/peers/auditprod. Receipt154source hashes/29ảnh runtime riêng bước 09.06; không skipped/flaky hoặc source đổi trong run. Nhóm B[fdef53f](https://github.com/conghung1234/modeva-fashion-commerce/commit/fdef53f1b3817302a57848d8b0e6de32fd175bd7) đã push riêng. [CI code B success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50795901327), [receipt API thực](../09-development/evidence/p09-06/ci.json) xác minh đúng head_sha fdef53f. Document/UTF-8/limited secret/gate và154source/29ảnh freshness checks Passed.

Các ca có ownership/6roles/no-login-merge, ETag/strict fields/CSRF/replay/concurrent edits/all-line rollback, expired Guest proof ở DB, server prices và no effects, cap/allocation/eligible threshold, quota holds từ fixture/identity và missing evidence. Actual UI thêm/sửa/mã/giao quote, bỏ mã/xóa giỏ và reload, Customer login, hết5phút bằng browser clock, lost-response retry cùng key một quote, viewports320/390/768/1440 và screenshot thật. Fault/quota fixtures chỉ DBtest có ownership; không là runtime checkout/reservation/đơn. Test ban đầu có lỗi selector/select label và chờ response trước reload; sửa label truy cập và đồng bộ test, không tăng timeout hoặc bỏ ca.

Không cộng snapshot cũ thành test mới; source/screenshot hashes chỉ publish Passed khi toàn bộ commands/case qua và nguồn không đổi trong lúc chạy. Giữ ảnh bước 09.01…05 và316ảnh thiết kế. Root README/tracking/CI receipt là nhóm bàn giao C riêng sau kiểm, không đổi nguồn app đã verify.

## Phạm vi còn lại / tiếp tục

6route-method pairs mới, tổng60business+2health; API-062 chỉ kind cart, SCR-005 chỉ preview. Chưa checkout/reserve/quota claim/order/thu tiền/POS/promotion.configure/request quotes/fullUAT/load/restore/deploy. Baseline unknown/opening dương, return_receipt/reject-cancel/nhập ngoại lệ vẫn chưa làm. Snapshot quote hết hạn hoặc phiên bản/nguồn đổi cần xét lại ở checkout tương lai và consent lại; không coi quote eligible là guarantee SKU/quota.

Đề xuất bước 09.07 checkout nguyên tử và đơn Pending từ cart quote, sau rà current contract/ownership/consent/source policy; chỉ làm khi được giao, chưa tìm thấy prompt con gốc. ID tiếp DOC-SPEC-179/DEC-127/CTRL-REVIEW-046 khi có nội dung cần cấp thật.
