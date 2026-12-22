# MODEVA — Sơ đồ đơn, nguồn tiền mock và posting

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-004 |
| Phần / trạng thái | bước 05.02; Draft/Proposed, mô phỏng |

![Đơn và tiền mock](order-payment-states.svg)

[PNG](order-payment-states.png) · [PlantUML chỉnh sửa](order-payment-states.puml) · [Nguồn JSON](../../docs/05-business-rules/order-payment-model.json). Hình sinh trực tiếp từ JSON qua [pipeline](../../scripts/order_payment_pipeline.py), PlantUML engine Not Run.

Ba vùng là các chiều độc lập:8 state Order/12 cạnh,6 nhãn attempt/nguồn tiền/8 cạnh và3 nhãn posting/3 cạnh. Nét đứt trong vùng đơn nhấn các nhánh Returned/T12 còn policy; T05 cũng conditional theo tài liệu. Nét đứt từ nguồn tới posting là liên hệ evidence, không chuyển trạng thái qua hai đối tượng. Không vẽ final để giả mọi nghĩa vụ đã kết thúc.

T01…T11 giữ mô hình bước 04.07, T12 nhận trực tiếp/quầy là refinement đề xuất. bước 01…bước 08 là cạnh nguồn mock: khởi tạo, chờ/chưa rõ và kết quả có evidence; guard đọc tại [nguồn JSON](../../docs/05-business-rules/order-payment-model.json) và [Payment Rules](../../docs/05-business-rules/PAYMENT_RULES.md). Failed/Cancelled gặp nguồn muộn/trái mở việc đối soát giữ lịch sử, không tự xóa capture hoặc hồi đơn.

[Ma trận8×8/actor/guard/tồn](../../docs/05-business-rules/ORDER_STATE_RULES.md), [bảng quyết định/fixture](../../docs/05-business-rules/ORDER_PAYMENT_DECISION_TABLES.md). State/payment labels đều Proposed, chưa enum DB/permission enforcement hoặc mô hình được doanh nghiệp thật duyệt. Các mẫu Use Case/Activity/Sequence cũ không thay đổi; Activity final vẫn ở System và Sequence vẫn1 actor+4 object.
