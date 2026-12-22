# State xác nhận đơn — lát cắt bước 06.03

**MÔ PHỎNG / Proposed.** [SVG](confirmation-state.svg) · [PNG](confirmation-state.png) · [PlantUML](confirmation-state.puml). Nguồn chính vẫn [order-payment-model.json](../../docs/05-business-rules/order-payment-model.json), [8 state/12 cạnh](../../docs/05-business-rules/ORDER_STATE_RULES.md); chọn5 cạnh qua [interaction-model.json](../../docs/06-system-design/interaction-model.json), không đổi nguồn gốc.

Bốn state trong hình là lát cắt trước bàn giao, không toàn bộ vòng đời. Không initial mặc định vì mốc tạo Pending/Confirmed còn policy; không final Order vì có thể còn nghĩa vụ tiền/hậu mãi. T01 không giữ SKU/quota/thu lại; T02 là action tiếp theo riêng, không chạy kèm T01. T06…08 cần guard handoff trước khi nhả R; source chưa rõ giữ mốc/việc chờ.

| ID | Từ → đến | Guard nguyên từ nguồn | Stock effect |
|---|---|---|---|
| T01 | Pending → Confirmed | Nội dung khách đồng ý, cam kết/nguồn/quyền hợp lệ; không đồng nghĩa đã thu. | none |
| T02 | Confirmed → Processing | Người xử lý đúng scope nhận xử lý; queue/owner riêng với trạng thái đơn. | none |
| T06 | Pending → Cancelled | Đủ điều kiện hủy trước ra shop, tái kiểm cạnh tranh handoff và bản; nhả R đúng phần. | release_remaining_once |
| T07 | Confirmed → Cancelled | Như T06, giữ snapshot/lịch sử và nghĩa vụ tiền nếu có. | release_remaining_once |
| T08 | Processing → Cancelled | Như T06; soạn xong chưa đồng nghĩa đã ra shop, bất định phải tra. | release_remaining_once |

Payment/source/posting là chiều riêng; thu muộn không có cạnh Cancelled→Confirmed. [Sequence xác nhận](sequences/order-confirmation.svg), [Interaction Design](../../docs/06-system-design/INTERACTION_DESIGN.md). Preview vẽ trực tiếp từ nguồn, chưa PlantUML engine/code/DB/UAT.
