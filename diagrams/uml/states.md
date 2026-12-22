# MODEVA — Trạng thái đơn core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-083 |
| Phần / trạng thái | bước 04.07; Draft/Proposed, mô phỏng |

![Trạng thái đơn đề xuất](states.svg)

[PNG](states.png) · [PlantUML chỉnh sửa](states.puml) · [Nguồn JSON](states.json). Hình trực tiếp từ JSON qua [pipeline](../../scripts/decision_state_pipeline.py); PlantUML engine chưa chạy. T01…T11 là nhãn cạnh cục bộ, không TC hoặc requirement ID.

Giữ8 trạng thái nguồn; mũi tên là candidate có guard dưới đây, không chuyển chỉ vì click UI/callback. Không thêm state “Chờ duyệt/Chờ tiền” vào Order: đó là các chiều việc/tiền/giao riêng. Không vẽ final UML vì Cancelled/Returned/Completed vẫn có thể còn nghĩa vụ tiền hoặc hậu mãi.

| Cạnh | Từ | Sang | Guard / ý nghĩa |
|---|---|---|---|
| T01 | Pending | Confirmed | Nội dung khách đồng ý, cam kết/nguồn/quyền hợp lệ; không đồng nghĩa đã thu. |
| T02 | Confirmed | Processing | Người xử lý đúng scope nhận xử lý; queue/owner riêng với trạng thái đơn. |
| T03 | Processing | Shipping | Bàn giao thực có nguồn, kiểm bản/hủy/tồn; ghi xuất đúng phần một lần. |
| T04 | Shipping | Delivered | Có bằng chứng giao hợp lệ; claim trái nguồn giữ việc xác minh, COD theo dõi riêng. |
| T05 | Delivered | Completed | Điều kiện hoàn tất và authority được quyết định; thiếu policy giữ Delivered/việc chờ. |
| T06 | Pending | Cancelled | Đủ điều kiện hủy trước ra shop, tái kiểm cạnh tranh handoff và bản; nhả R đúng phần. |
| T07 | Confirmed | Cancelled | Như T06, giữ snapshot/lịch sử và nghĩa vụ tiền nếu có. |
| T08 | Processing | Cancelled | Như T06; soạn xong chưa đồng nghĩa đã ra shop, bất định phải tra. |
| T09 | Delivered | Returned | Chỉ khi định nghĩa trả ở cấp toàn đơn, policy và bằng chứng nhận/kiểm đủ; chưa chốt thì chưa chuyển. |
| T10 | Completed | Returned | Chỉ nếu policy cho phép hậu mãi sau hoàn tất và đủ điều kiện cấp toàn đơn; chưa chốt thì chưa chuyển. |
| T11 | Shipping | Returned | Candidate cho hàng giao thất bại thực quay về: cần chốt định nghĩa Returned và nguồn nhận/kiểm; callback đơn lẻ không đủ. |

Mọi cạnh kiểm action/object/field/mốc/bản/authority và lưu nguồn/audit. Chưa đủ điều kiện thì giữ trạng thái trước và tạo/giữ việc chờ đúng scope. Sự kiện đã xử lý chỉ trả kết quả cũ. Cạnh không liệt kê bị chặn trong mô hình nháp này, cần review thay đổi trước triển khai.

**Cần quyết định trước code:** mốc tạo Pending/Confirmed, điều kiện Completed, Returned cho trả toàn/phần/giao thất bại và hậu mãi sau Completed. T05/T09/T10/T11 đặc biệt conditional, chưa đủ policy để triển khai. Trả một phần giữ cấp dòng/case, chưa ép cả đơn Returned. POS có thể không có carrier: projection trạng thái giao tại quầy phải chốt theo bằng chứng bàn giao trực tiếp, không tạo chuyến Shipping giả hoặc ép qua carrier; mô hình này ưu tiên luồng giao xa, chưa là state machine đầy đủ mọi kênh.

**Luồng bị chặn:** Processing→Shipping khi handoff chưa rõ; Shipping→Cancelled chỉ vì ACK; Delivered→Completed chỉ vì COD được báo giao; Cancelled→Confirmed vì thu muộn; Returned→tăng A chỉ từ refund. Không bỏ qua bằng chứng nhận/kiểm hoặc hồi đơn tự động.

**Nguồn:** [UC xử lý](../../docs/04-requirements-specification/use-cases/UC-015.md), [bàn giao](../../docs/04-requirements-specification/use-cases/UC-016.md), [hủy](../../docs/04-requirements-specification/use-cases/UC-017.md), [trả](../../docs/04-requirements-specification/use-cases/UC-018.md), [BRL-020/023…030](../../docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [Decision Tables](../../docs/04-requirements-specification/DECISION_TABLES.md). Không đổi mẫu Use Case/Activity/Sequence đã chốt; quy định Activity final ở System vẫn giữ.
