# Chiến lược kiểm thử

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-263 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Phạm vi: hệ thống web MODEVA mô phỏng đã triển khai. Test liên quan một requirement/AC là ví dụ hỗ trợ được review, không tự chứng minh toàn bộ Given/When/Then hoặc nghiệm thu kinh doanh. Giữ 99 business +2 health so với112 API/120 AC là partial. Các ca thiếu producer/load còn Blocked có nguồn; recovery drill chỉ chứng minh phạm vi đã đo, không production disaster-recovery acceptance.

Chiến lược dựa trên rủi ro mất hàng/tiền, lộ dữ liệu và kết quả không thể phục hồi: ưu tiên authorization hiện hành, transaction/fence, nguồn độc lập, version và replay. Unit kiểm contract/công thức; Mongo replica-set kiểm effects/race/rollback; HTTP kiểm strict DTO/role/scope; Playwright kiểm workflow, reload/response loss và320/390/768/1440. Chỉ test hành vi/effects; không lấy kiểm source text làm product test.

Dữ liệu test dùng namespace sinh mới đã xác nhận rỗng và cleanup đúng ownership. Không reset DB demo, thay password/grants của người dùng, đổi giờ web hoặc dùng PII thật. Source, case catalogue, report và ảnh được gắn hash trong cùng đợt; report cũ/skip/retry/expected-failure không đủ Passed.

| Kỹ thuật | Ứng dụng |
|---|---|
| Equivalence Partitioning | Role/owner hợp lệ và ngoài scope; known/unknown nguồn; mã hợp lệ/vô hiệu |
| Boundary Value Analysis | Qty0/1/99/100, hạn quote/coupon, quota cuối, return7ngày/8ngày, kỳ [start,end) |
| Decision Table Testing | Eligibility × quota × identity; custody × money × stop; C−Rf−P × maker/checker |
| State Transition Testing | Pending→…→Completed/Cancelled/Returned; ACK/unknown không tự nâng state |
| Positive / Negative Testing | Happy path và forbidden input/source/version/role, snapshot no-effect |
| End-to-End / RBAC | UI thật tới Mongo và role/object purpose, không dựa nút ẩn |


Đầu vào tham khảo: srs-template phần4 Verification của bộ tài liệu người dùng, áp dụng requirement→method→artifact→status; AI_REVIEW_PROTOCOL áp phản ví dụ và đọc assertion thực. Không tự kích hoạt framework/agent trong thư mục tài liệu tham khảo.

Entry: master prompt/SRS/model/OpenAPI và SIM policies có version; data Phase10 đã đối soát; Node/pnpm/Docker sẵn sàng. Exit cho web mô phỏng: mọi TC có binding đã chạy Passed, toàn bộ regression gate xanh, không lỗi P1 sản phẩm chưa xử lý; blocker ngoài scope công khai. Production/full UAT vẫn No-Go khi load/native gaps và production DR chưa nghiệm thu.
