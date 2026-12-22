> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# ADR — Giỏ own và quote giá có phiên bản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-177 |
| Phần | bước 09.06 / MÔ PHỎNG |
| Basis | SIM-COM-01/02/03, API-056…060/062; SCR-004 và phần preview SCR-005 |

Người dùng giao giỏ hàng/quote, kiểm thử/CI và commit/push từng phần. Giữ Next.js/TypeScript/Node.js/MongoDB/Design System,6roles/24collections/368fields/migration0001; đã đọc Next docs route handlers/cookies cài cùng repo. Chưa checkout, đặt đơn, giữ R/quota hoặc thu tiền.

Guest có context ngẫu nhiên trong cookie riêng HttpOnly/SameSite=Lax/Path=/, Secure với HTTPS và tên __Host riêng; local loopback dùng tên dev. Dùng iron-session seal/unseal và HMAC API thư viện sẵn có. Cart chỉ giữ context key dẫn xuất, không raw proof; operation mở context giữ expiry DB24h. Mọi read/write/replay/lookup kiểm DB expiry, không tin envelope đơn lẻ; không tạo Guest user/grant/profile. Account luôn ưu tiên phiên hiện hành, stale/locked/thiếu quyền không fallback Guest. Customer chỉ own/cart/price hiện hành; staff không mượn price.preview W để đọc cart. Login/logout không merge. POST create chọn giỏ active của đúng owner, không gộp nhiều giỏ hoặc nhận ownerId từ browser.

Giỏ tối đa20SKU phân biệt, qty1…99 nguyên. LineId nội bộ ổn định theo SKU; CartView chỉ field contract. Replace toàn bộ lines và set/remove một coupon dùng If-Match/ý định; toàn lô thất bại nếu một SKU không công bố/active. Có thể xóa dòng đã ngừng hoặc giữ giỏ nháp khi stock chưa rõ. Không cascade orders hoặc sửa kho.

Quote lấy SKU/product/giá/phần A từ DB và pricing policy được binding dưới common transaction fence. Thiếu stock known/policy/version đủ nguồn hoặc thiếu A thì từ chối quote, giữ giỏ. Quote5phút là immutable operations.kind=cart snapshot: đúng cart/version/owner, source SKU/product/stock/promotion/policy versions và fulfillment/address/method. Account scope/capabilities kiểm lại khi replay/lookup. Delivery25.000đ, pickup0, delivery cần recipient/phone/address và không cash; pickup không address/COD. Quote cũ không được gia hạn bởi replay, thay giỏ/giá/policy hoặc hết hạn cần quote mới và consent tại phần checkout sau.

Integer BigInt cho tiền, rateBps half-up1đ, cap rồi clamp basis; largest remainder/tie-break lineId, tổng allocation khớp. Chỉ eligible lines trước shipping vào threshold/basis. Một order_coupon; product_discount không stacking cùng coupon. Outcome none/eligible/rejected/identity_required/incompatible đúng contract, không tự bỏ mã invalid rồi coi đủ checkout. Per-customer dựa Customer account/profile owned, không Guest/contact giả. Kiểm quota/counter evidence chỉ đọc, không chiếm lượt. Policy thiếu rule/cap/quota mode/compatibility/hiệu lực thì chờ thay vì suy unlimited/0. Product discounts chồng cùng SKU hoặc quota chưa có semantics core thì chặn.

Bootstrap commerce local riêng, additive/no reset: policy version SIM-COM-1 và coupon SIM-MODEVA10 mô phỏng10%,cap40k/min100k/tổng100lượt, hiệu lực UTC2026–2029. Không sửa seed cũ, cấp tồn/quyền hoặc reset committedUses/quotaRevision/reactivate stopped. Policy có sẵn sai nội dung thì conflict; không rewrite immutable policy. Phạm vi promotion.configure UI/endpoint chưa triển khai.

Transaction cart/quote/operation/audit dùng common store fence và reauthorization trước replay; snapshot read không ghi R/stock movement/couponUsages/order/payment. Cart mutations thành công trả CartView, quote trả QuoteView,202 chưa rõ trả CommerceOperationView; API-062 chỉ resolve kind cart/action allowlist và đúng owner, không raw inputSnapshot/nguồn private. Retry cùng key/input trả snapshot gốc, input khác409; stale412/missing428. Mất response mở Guest đầu tiên trước khi cookie tới browser không đủ proof khôi phục context cũ; tạo context mới chỉ có giỏ rỗng, không effect kinh tế. Không dùng key như credential.

Backend đã thực thi44unit/79Mongo integration, lint/typecheck/build Passed trước tích hợp UI. Có ownership/6roles/replay/revocation/Guest DB expiry/concurrent edits/all-line rollback, giá/policy/stock unknown, coupon outcome/identity/counter, allocation và no stock/quota/payment effects. UI/CI chốt theo receipt bước 09.06 sau tích hợp; không nhận fullUAT/load/restore/deploy hoặc toàn112API.

Sau tích hợp, `pnpm verify:cart` đã Passed44unit/81Mongo/50browser và lint/typecheck/build/peers/auditprod;154source hashes/29ảnh runtime riêng bước 09.06. Refinement phân biệt promotion ngoài cửa sổ hiệu lực (rejected/bỏ qua) với thiếu mốc (chờ nguồn), thêm ca quota exhausted/both và eligible-only minimum. [Guide178](CART_QUOTE_GUIDE.md), [receipt thực](evidence/p09-06/validation.json), [review/CI](../project-control/REVIEW_P09_06.md).
