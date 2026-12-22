# Phase12 — Quản lý thay đổi sau MVP

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-228 |
| Baseline trước thay đổi | a20585c241b2d4444631b8ff6ae521f86ea66319; QA source db40b70 |
| Nguồn yêu cầu | MASTER_PROMPT Phase12; người dùng yêu cầu làm phase tiếp theo |
| Authority | Quyền thực hiện công việc từ người dùng; các yêu cầu/duyệt nghiệp vụ dưới đây là **Simulated** |

[Register3 CR](CHANGE_REQUESTS.md) · [CR-001 chọn địa chỉ](CR-001.md) · [CR-002 tích điểm](CR-002.md) · [CR-003 miễn phí vận chuyển](CR-003.md) · [Impact/RTM](IMPACT_AND_TRACE.md) · [Trước/sau và rollback](BEFORE_AFTER.md).

CR-001 được chọn vì nối hai producer đã có (own profile/address book và quote/checkout) mà không thay quyền hoặc điều kiện tiền/kho. CR-002 và003 được hoãn có lý do, không bị ghi là đã triển khai. Pickup đã tồn tại từ MVP nên không dùng nó làm CR mới để đủ số lượng.

Nguồn tham khảo được áp dụng: ThamKhao1 schema/API giúp rà field/DTO/transaction có sẵn; ThamKhao2 SRS có hướng dẫn giúp tách preconditions/normal/alternative/verification; ThamKhao4 BA models/case study giúp hồ sơ impact, quyết định và trước/sau; ThamKhao3 AGENTS/skills được dùng làm tư liệu phản biện theo [quy trình dự án](../09-development/AI_REVIEW_PROTOCOL.md). Không chạy framework/agent chỉ vì có trong tài liệu tham khảo, không sao chép policy của dự án khác.

Hồi quy Phase12 dùng cases/uat-journeys tại thư mục này, report/evidence mới và13 tài liệu sinh tự động. **Giữ nguyên** bộ Phase11 tại docs/11-testing và runtime/ảnh phase11; kết quả cũ chỉ chứng minh baseline cũ. `pnpm verify:qa` chạy release đang hoạt động; `pnpm verify:qa-evidence` kiểm source/case/receipt/document consistency, không chạy lại test sản phẩm.

Trạng thái thực thi/CI hiện hành xem [PROGRESS](../../PROGRESS.md). Kết quả chưa có report là Not Run; không lấy thiết kế CR hoặc estimate làm bằng chứng đã hoạt động. Sau khi chốt Phase12, bước tiếp theo của prompt là **Phase13 — Deployment & Handover**.

Đã chốt thực thi: [CI `b6f4732`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637) Passed, 88 unit / 280 integration / 170 Playwright; [143case summary](TEST_SUMMARY_REPORT.md) có133Passed/10Blocked và13/14SimulatedUAT Passed. `verify:qa-evidence` Passed; lưu artifact/hash riêng Phase12 và giữ baseline trước đó. Commit source/closure xem Git/PROGRESS.
