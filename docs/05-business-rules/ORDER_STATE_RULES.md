# MODEVA — Quy tắc trạng thái đơn cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-090 |
| Phần / phiên bản | bước 05.02 / 0.1 |
| Trạng thái | Draft/Proposed; toàn bộ mô hình và tình huống là mô phỏng |
| Trace | FR-006/011/014/015/020/022/025/028; UC-010/015…019/023/026; BRL-016/017/019/020/023…030 |

Nguồn sửa: [order-payment-model.json](order-payment-model.json), sinh/kiểm bằng [pipeline](../../scripts/order_payment_pipeline.py). Kế thừa đúng8 state và11 cạnh có guard của [mô hình bước 04.07](../../diagrams/uml/states.md), thêm T12 nhận trực tiếp/quầy dưới dạng đề xuất để thiết kế. Không đổi nguồn UC/FR/quyền hoặc đóng OQ; T05/T09/T10/T11/T12 còn điều kiện policy cần quyết định trước code.

<a id="order-state-contract"></a>
## Ý nghĩa8 trạng thái

| State | Ý nghĩa đề xuất cho core / giới hạn |
|---|---|
| Pending | Đơn đã được tiếp nhận ở mốc tạo hợp lệ, đang chờ xử lý; không đồng nghĩa đã thu. Đề xuất luồng demo order.create ghi đơn Pending cùng cam kết R khi đủ guard; PurchaseRequest thiếu dữ liệu vẫn là request, chưa ép thành Order |
| Confirmed | Nội dung/snapshot và điều kiện nhận xử lý đã được xác nhận theo quyền; không tự coi mọi phương thức đã paid |
| Processing | Đang chuẩn bị theo đơn/phần giữ đúng nguồn; soạn xong vẫn chưa là hàng ra shop |
| Shipping | Đã bàn giao thực theo luồng giao xa có nguồn, khác việc tạo nhãn/vận đơn |
| Delivered | Có nguồn giao/khách nhận hợp lệ; COD đã giao chưa chứng minh carrier đã thu hoặc shop đã nhận tiền |
| Completed | Hoàn tất theo điều kiện và authority cần chốt; không tự đạt chỉ vì Delivered/đã thu. Thiếu policy giữ việc chờ và state trước |
| Cancelled | Đủ kết quả hủy hợp lệ trước ra shop cho phần áp; tiền muộn/refund/quota có nghĩa vụ riêng, không xóa lịch sử |
| Returned | Projection trả ở cấp toàn đơn chỉ khi định nghĩa/policy và nguồn nhận/kiểm đủ; trả một phần theo dòng/case, chưa ép toàn đơn Returned. Không tự nói đã hoàn tiền/hàng đã đủ bán |

Mốc Pending/cam kết trên là refinement **đề xuất cho demo**, cần baseline cùng OQ-001/003 trước implementation. Tiền, giao, việc chờ/phê duyệt là các chiều riêng, không thêm state Order thứ9. Không coi state hiện tại là bằng chứng vật lý nếu nguồn bàn giao chưa rõ hoặc mâu thuẫn.

<a id="transition-matrix"></a>
## Ma trận chuyển đầy đủ8×8

Txx=chỉ được xét khi guard và action đủ; S=giữ state/tra kết quả, không tạo lại tác động; D=không có chuyển trực tiếp trong mô hình này. S không chặn một case/sự kiện khác hợp lệ có cùng state, chỉ không tạo lần chuyển đơn mới vì retry. Mọi API tương lai kiểm server, không cho client patch state tự do.

| Từ / sang | Pending | Confirmed | Processing | Shipping | Delivered | Completed | Cancelled | Returned |
|---|---|---|---|---|---|---|---|---|
| Pending | S | T01 | D | D | D | D | T06 | D |
| Confirmed | D | S | T02 | D | D | D | T07 | D |
| Processing | D | D | S | T03 | T12 | D | T08 | D |
| Shipping | D | D | D | S | T04 | D | D | T11 |
| Delivered | D | D | D | D | S | T05 | D | T09 |
| Completed | D | D | D | D | D | S | D | T10 |
| Cancelled | D | D | D | D | D | D | S | D |
| Returned | D | D | D | D | D | D | D | S |

64 ô gồm12 cạnh có guard,8 ô giữ state và44 ô không chuyển trực tiếp. Cạnh không được xét không bị thay bằng nhảy vòng qua state trung gian để lách guard.

## Actor, điều kiện và tác động

Người khởi phát khác System handler ghi state. Vai trò trong cột actor chỉ được dùng action/phần việc đã cấp ở [Role & Permission Matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); không vì xuất hiện ở cùng cạnh mà được mọi action. Admin kỹ thuật không tự authority; Customer/Guest chỉ gửi yêu cầu own/proven, không tự chuyển state. Ô C thiếu điều kiện phải chờ/từ chối.

| Cạnh | Từ → sang | Actor / action | Guard / tác động tồn |
|---|---|---|---|
| T01 | Pending → Confirmed | Sales/ORD đúng đơn; Manager theo authority; order.confirm_process, order.apply_state | Nội dung khách đồng ý, cam kết/nguồn/quyền hợp lệ; không đồng nghĩa đã thu. Không phát sinh biến động tồn chỉ vì đổi nhãn. |
| T02 | Confirmed → Processing | Sales/ORD đúng mốc; Manager theo authority; order.confirm_process, order.apply_state | Người xử lý đúng scope nhận xử lý; queue/owner riêng với trạng thái đơn. Không phát sinh biến động tồn chỉ vì đổi nhãn. |
| T03 | Processing → Shipping | Người phụ trách kiện; Manager theo authority; fulfillment.handoff, order.apply_state | Bàn giao thực có nguồn, kiểm bản/hủy/tồn; ghi xuất đúng phần một lần. Xuất đúng phần một lần: Q−q/R−q, A không tăng; không xuất lại nếu nguồn đã áp. |
| T04 | Shipping → Delivered | Nguồn carrier mock đã kiểm; handler áp; event.ingest_source, order.apply_state | Có bằng chứng giao hợp lệ; claim trái nguồn giữ việc xác minh, COD theo dõi riêng. Không phát sinh biến động tồn chỉ vì đổi nhãn. |
| T05 | Delivered → Completed | Người được ủy quyền hoàn tất; chưa có policy thì chờ; order.confirm_process, order.apply_state | Điều kiện hoàn tất và authority được quyết định; thiếu policy giữ Delivered/việc chờ. Không phát sinh biến động tồn chỉ vì đổi nhãn. |
| T06 | Pending → Cancelled | Sales/ORD hoặc Manager đủ authority xét hủy; cancel.assess_decide, cancel.apply_effect | Đủ điều kiện hủy trước ra shop, tái kiểm cạnh tranh handoff và bản; nhả R đúng phần. Nhả đúng R còn chưa xuất một lần: R−q, Q giữ nguyên; quota theo policy riêng. |
| T07 | Confirmed → Cancelled | Sales/ORD hoặc Manager đủ authority xét hủy; cancel.assess_decide, cancel.apply_effect | Như T06, giữ snapshot/lịch sử và nghĩa vụ tiền nếu có. Nhả đúng R còn chưa xuất một lần: R−q, Q giữ nguyên; quota theo policy riêng. |
| T08 | Processing → Cancelled | Sales/ORD hoặc Manager đủ authority xét hủy; cancel.assess_decide, cancel.apply_effect | Như T06; soạn xong chưa đồng nghĩa đã ra shop, bất định phải tra. Nhả đúng R còn chưa xuất một lần: R−q, Q giữ nguyên; quota theo policy riêng. |
| T09 | Delivered → Returned | Kho ghi kiểm; người đủ authority xét; handler áp; return.inspect_goods, return.assess_eligibility, order.apply_state | Chỉ khi định nghĩa trả ở cấp toàn đơn, policy và bằng chứng nhận/kiểm đủ; chưa chốt thì chưa chuyển. Nhận/kiểm theo cùng nguồn receipt riêng, không tự cộng Q/H thêm lần nữa từ chuyển state; đủ bán mới H→Q. |
| T10 | Completed → Returned | Kho ghi kiểm; người đủ authority xét; handler áp; return.inspect_goods, return.assess_eligibility, order.apply_state | Chỉ nếu policy cho phép hậu mãi sau hoàn tất và đủ điều kiện cấp toàn đơn; chưa chốt thì chưa chuyển. Nhận/kiểm theo cùng nguồn receipt riêng, không tự cộng Q/H thêm lần nữa từ chuyển state; đủ bán mới H→Q. |
| T11 | Shipping → Returned | Nguồn giao/nhận; Kho kiểm; người đủ authority xét; event.ingest_source, return.inspect_goods, return.assess_eligibility, order.apply_state | Candidate cho hàng giao thất bại thực quay về: cần chốt định nghĩa Returned và nguồn nhận/kiểm; callback đơn lẻ không đủ. Nhận/kiểm theo cùng nguồn receipt riêng, không tự cộng Q/H thêm lần nữa từ chuyển state; đủ bán mới H→Q. |
| T12 | Processing → Delivered | Sales/Manager đúng scope quầy hoặc nhận tại shop; fulfillment.handoff, order.apply_state | Nhận trực tiếp/quầy: có bằng chứng khách thực nhận đúng phần hàng, quyền/bản/tiền theo phương thức đủ; loại trừ hủy cạnh tranh. Không tạo carrier/Shipping giả. Xuất đúng phần một lần: Q−q/R−q, A không tăng; không xuất lại nếu nguồn đã áp. |

<a id="pos-and-evidence"></a>
## Quầy/nhận trực tiếp, retry và tranh lệch

T12 đề xuất Processing→Delivered cho hàng thực giao ngay tại quầy/khách đến nhận, theo FR-011/UC-026 và fulfillment.handoff. Không tạo carrier/Shipping giả. UI không buộc nhân viên bấm qua nhiều nút state: một action có thể ghi các mốc thực đủ guard trong cùng luồng, nhưng không bịa mốc chuẩn bị/giao hoặc bỏ guard. Nếu chưa đủ định nghĩa/authority/bằng chứng, giữ việc chờ, chưa coi nhánh POS đã baseline. Giao bất định không giao lại/nhả mù dù chưa ghi Delivered.

Nguồn carrier báo giao trái phản ánh khách: giữ cả hai, mở tranh lệch theo FR-032 và không tự sửa source để đóng case. Hủy request/ACK chặn giao chưa đủ chuyển Cancelled. Thu muộn sau Cancelled không có cạnh tự hồi Confirmed/SKU, thất bại payment không tự Cancelled/nhả. Rút yêu cầu hủy không phục hồi state hoặc xóa tác động đã có.

Tái kiểm quyền/bản/mốc và hủy–handoff tại ghi. Cùng source/ý định đã áp trả/tra kết quả cũ, key cũ khác nội dung giữ xung đột để xử lý; không ghi state/stock/money lặp. Snapshot/lịch sử giữ trước-sau, actor, nguồn, mốc xảy ra nếu biết và mốc ghi. Guard giao dịch cần kiểm bằng database thật sau gate8; tài liệu không chứng minh chống race.

## Đầu vào giao diện

Timeline ngắn dùng8 nhãn đơn, bên cạnh có trạng thái tiền/giao và việc còn. “Đã gửi yêu cầu hủy”, “Chờ xác minh giao” là thông tin case, không state đơn mới. Hiện rõ lý do thao tác chưa đủ điều kiện, giữ nội dung form khi lỗi và đường tra tham chiếu cũ khi kết quả chưa rõ. Nút nghiệp vụ theo capability/object/field/mốc; ẩn nút chưa thay kiểm server. Tái dùng [UI direction core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).

**Cần chốt trước code:** mốc Pending/Confirmed, điều kiện Completed, Returned toàn/phần/giao thất bại/sau Completed, mapping POS và authority từng mốc theo OQ-001/003/006/010. Không tự thêm thời hạn tự hoàn tất hoặc timeout giữ hàng. Xem [inventory core](INVENTORY_RULES.md) cho Q/R/A/H/I; chưa Screen/API/TC hoặc app chạy.

[Sơ đồ đơn/nguồn tiền/posting](../../diagrams/uml/order-payment-states.md) · [Payment Rules](PAYMENT_RULES.md) · [Decision Tables/fixture](ORDER_PAYMENT_DECISION_TABLES.md).
