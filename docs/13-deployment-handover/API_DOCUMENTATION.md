# Tài liệu API vận hành và tích hợp

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-249 |
| Canonical contract | docs/06-system-design/api/openapi.yaml; base /api/v1 |

[OpenAPI](../06-system-design/api/openapi.yaml), [implementation contract](../09-development/IMPLEMENTATION_CONTRACT.md) và runtime guides định nghĩa method/path/DTO/mode/permission.99business+2health so với112operation/120AC còn partial; không đánh dấu mọi schema/route Implemented chỉ vì có dispatcher. Endpoint/mode chưa có producer không dùng payload ví dụ để tự mở.

| Nhóm | Producer / giới hạn |
|---|---|
| Tài khoản | Đăng ký public chỉ Customer; login/logout, own account/profile/addresses; staff/grants technical purpose |
| Catalogue/stock | Published reads và scoped management; chứng từ/count/adjustment có version/nguồn, không public inventory override |
| Cart/quote/checkout | Own Guest/Customer context, strict lines/fulfillment/address; quote5phút chưa giữ; checkout atomic Pending theo consent |
| Payment/order/fulfillment | Online mock intents/source receipts/postings; assignment/T01/T02/pack/physical handoff/delivery có guards riêng |
| Dispute/COD/completion | Claim/investigation/conclusion; collected gross/settled net; recognition/Completed riêng nguồn và quyền |
| Cancel/return/refund | Request không outcome, custody/return receipt/eligibility/maker-checker/budget/source/posting tách biệt |
| Reports | 10metric definitions, scope/kỳ/asOf/coverage/sources; incomplete/null không đổi0 |

Các mutation browser cần cùng Origin đã cấu hình, X-Modeva-Intent:web, JSON strict, đúng cookie và Idempotency-Key. Target version theo If-Match là resource được ghi (order/case/refund/dispute/promotion), không luôn version operation. Duplicate/unknown query hoặc JSON key bị từ chối. POST đăng nhập không dùng token/role của client để cấp authority.

Response có data/meta hoặc error.code/message/requestId, DTO theo allowlist purpose.200 là known DTO;202 là operation unknown cần same-intent recovery.400/422 sửa input;401/403/404 kiểm current identity/scope, không kết luận lệnh cũ no-effect.428 thiếu version;412 stale;409 đọc exact code/source/policy/budget trước thử mới;503/network giữ nội dung/key và tra. GET/health/own views không được cache public.

Nguồn mock callbacks API105 tách audience credential payment/shipment/stop/refund, chỉ server adapter giữ bearer. Browser/staff cookie không thay nguồn độc lập. Các lệnh packing/refund/cancel không tự đăng ký nguồn authority qua label. Đây không API ngân hàng/vận chuyển thật.

Health: GET /api/health/live chỉ tiến trình; /api/health/ready kiểm replica/schema/collections, không chứng minh đủ mọi policy/nghiệp vụ. Secrets, URI, authHandle, lookupVerifier và inputSnapshot nội bộ không xuất cho caller. CI kiểm API/DTO/role/source/replay/race; [bộ QA hiện hành](TEST_COVERAGE_MATRIX.md) là supporting evidence, không external security audit hoặc full interoperability acceptance.
