# Sổ yêu cầu thay đổi sau MVP

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-222 |
| Baseline | a20585c / Phase11 closure; source regression db40b70 |
| Loại | 3 Change Requests mô phỏng; không mạo nhận yêu cầu hoặc chữ ký khách thật |

Ngày thực hiện theo Git/CI receipt. Người đề xuất và phân tích: BA/Dev có hỗ trợ AI trong bài tập MODEVA. Business owner/Manager là **vai trò mô phỏng**; người dùng thật đã cho phép làm Phase12, không đồng nghĩa ký duyệt chính sách thương mại ngoài đời.

| CR | Yêu cầu | Ưu tiên / effort ước lượng | Recommendation | Decision mô phỏng | Implementation |
|---|---|---|---|---|---|
| [CR-001](CR-001.md) | Chọn địa chỉ own đã lưu khi lấy quote giao hàng | Should / 2–3 ngày công | Chọn, tái dùng producer đã có; giữ xác nhận từng lần | Accepted for simulated implementation, DEC-155 | Implemented & verified trong scope mô phỏng;6case mới Passed/fullCI đúng source; chi tiết tại PROGRESS và QA hiện hành |
| [CR-002](CR-002.md) | Điểm khách hàng thân thiết | Could / 15–25 ngày công sau chốt policy | Hoãn, cần nghĩa vụ điểm và reversal có nguồn | Deferred; không policy hoặc API ngầm | Chưa triển khai; không ghi số điểm giả trên UI |
| [CR-003](CR-003.md) | Miễn phí giao hàng theo giá trị đơn | Should / 5–8 ngày công sau chốt policy | Hoãn đến khi chốt basis/threshold/version | Deferred; SIM-COM-1 giữ nguyên | Chưa triển khai; delivery25.000đ/pickup0đ theo nguồn hiện hành |

Estimate gồm BA/spec, implementation, tests và docs, không phải actual time/commitment. Cả3 hồ sơ có đủ16 trường theo prompt; không tạo thêm FR/BR/Screen/API giả. CR-001 là refinement FR-005/006/009, không làm native exchange/POS/review/load/restore thành Done.

Luồng áp dụng: baseline → mô tả/impact/alternatives → simulated decision → triển khai CR được chọn → kiểm chứng và CI đúng source → đóng release khi có receipt. CR hoãn muốn mở lại phải có quyết định mới và policy/contract/test đủ rõ. [Khác biệt baseline](BEFORE_AFTER.md) và [trace chính xác](IMPACT_AND_TRACE.md) giữ lý do và scope có thể review.
