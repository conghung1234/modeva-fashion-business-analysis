# Review bộ dữ liệu giao dịch sáu tháng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-060 |
| Nguồn | MASTER_PROMPT Phase10, DOC-SPEC-208, AI_REVIEW_PROTOCOL |

Đây là tự review, không phải QA độc lập hoặc business sign-off. Consumer chính là CLI seed/verify/export, Mongo producer và Manager report/UI; catalogue/ảnh/hero/footer hiện hành giữ nguyên.

| Challenge / counterexample | Assertion hoặc xử lý |
|---|---|
| Checkout commit nhưng chưa lưu response: chạy lại có tạo đơn/R/quota thứ hai? | Test ngắt sau effect, kiểm một order/allocation/usage; resume ra đúng một Returned/refund posting |
| Hai worker dùng cùng receipt? | Lease dùng wall time, CAS version/token; worker thứ hai reject và snapshot DB giữ nguyên |
| Giả Completed/paid bằng insert? | Seed dùng cart/quote/checkout và từng producer có source riêng; verification đọc immutable movement/receipt/posting/recognition |
| Backdate app đang mở hoặc tạo coverage cũ? | Clock chỉ trong child CLI đã kiểm local/namespace/owner; DB nền mới tại start−1day; web/runner giữ giờ thật; test Date không đổi |
| Refund callback có giờ khác source gốc? | Chạy thử đã gặp SOURCE_CONFLICT; sửa caller lấy đúng occurredAt của registered source, không nới guard nghiệp vụ |
| Handoff trả view nhưng không trả operation ID khi thành công? | Caller tra exact fulfilled operation bằng order/source/intentKey để nhập carrier source; giữ API hiện hành |
| Chạy xong rồi seed lại reset grants/counters? | Complete branch chỉ verify/export giống hệt; test snapshot tất cả collection trừ session TTL không đổi |
| Người dùng sửa catalogue, balance hoặc file export? | Reject drift/no-overwrite và kiểm edit còn nguyên; không force/repair dữ liệu |
| Đổi owner trong checkpoint? | Seed/verify từ chối trước effect; test dùng owner khác rồi đối chiếu |
| Reviews hoặc exchange được ghi như chức năng core mới? | Review fixture có purchase-proof validator; replacement mapping chỉ return/refund + independent purchase. Không thêm schema/API, không claim native exchange/review implementation |
| Dashboard biến thiếu nguồn thành0? | Actual report RPT01/02/03/04 đối chiếu số độc lập; RPT05/09 giữ incomplete/null; giao diện có sources và không overflow390/1440 |
| Credential lọt artifact? | Dataset projection allowlist; test loại password/authHandle/lookupVerifier/workerKey; receipt/export private ignored; log chỉ mã/progress/tổng giả lập |

CI đầu de3f05d chạy đạt78unit/278integration/164browser nhưng job Failed vì consumer ảnh hậu mãi còn hard-code thư mục footer, thiếu ảnh trong release phase10. Sửa test nhận MODEVA_AFTERSALES_EVIDENCE do runner truyền và fallback hiện hành; không sao chép ảnh cũ để lấp chỗ trống. Targeted hậu mãi12case Passed, CI full `c7b85e5` Success:78unit/278integration/164Playwright,354hashes/103ảnh; archiveSHA256 và freshness Passed. Failed run được giữ là Failed.

Kết quả runtime/CI đúng source và giới hạn công bố tại [PROGRESS](../../PROGRESS.md); [đặc tả và hướng dẫn](../10-demo-data/TRANSACTION_DATA_SPEC.md). Không lấy 300 đơn mô phỏng làm KPI/ROI thực, không đổi112API/120AC thành nghiệm thu đầy đủ.
