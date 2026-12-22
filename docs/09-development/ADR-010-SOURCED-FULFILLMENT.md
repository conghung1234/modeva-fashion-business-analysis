# ADR — Đóng gói và bàn giao vật lý có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-185 |
| Trạng thái | Mô phỏng; cập nhật theo yêu cầu người dùng 2026-12-21 |

Người dùng giao bước 09.10 và cải tiến toàn bộ project theo4mục tiêu tham khảo. Rà theo [review188](REFERENCE_IMPROVEMENT_REVIEW.md); giữ nguồn nghiệp vụ đã rõ, áp dụng các cải tiến có bằng chứng cụ thể.

## Quyết định

Dùng API084 PackRequest và085 PhysicalHandoff hiện có, mở Warehouse fulfillment mode064/106, handoff lookup062. Không thêm collection/field/API/state hoặc đổi stack. Nối web orders bước 09.07 và T01/T02 bước 09.09; chưa social/POS conversion/carrier delivery/COD settlement/completion/cancel/return/refund.

Policy commerce.fulfillment immutable order_stage SIM-COM-1 riêng, ID90000000000000000000000b; bootstrap additive/no-reset. Sales/Warehouse W chỉ assigned:self; Manager domain read nhưng C pack/handoff cần explicit identity-bound offline delegation +code trong cùng active grant. Không union quyền giữa các grant; Admin kỹ thuật không bypass. Delegation tăng authVersion và giữ lịch sử/replay không regrant.

Request/order linked assignment vẫn nguyên tử. Chỉ Processing chưa có shipment mới bàn giao phần soạn sang Warehouse, không đưa Warehouse vào xác nhận thương mại Pending/Confirmed. Warehouse dùng OrderPackingView allowlist theo OpenAPI, không giá/tiền/contact/address/proof. Manager/Sales WorkOrder còn theo original purpose; page soạn dùng projection tối thiểu.

Pack kiểm chính xác toàn bộ lineId/SKU/qty theo revision gốc, T01/T02 operation proofs, consent/quote, R/journal/known inventory/coupon/money/assignee hiện hành. Shipment prepared và order version/registry/audit cùng transaction; stock/money/quota không đổi. Đã pack không ghi đè/reassign mù.

## Nguồn vật lý và transaction

Browser chỉ gửi tham chiếu/mốc/reason, không verified flag. Local offline simulated adapter nhập nguồn được operator xác minh, bind order/current version/mốc sau pack; label/ACK/may_have_left không đủ. Mỗi nguồn giữ operation/audit, không sửa payload cũ. May_have_left cho shipment handoff_unknown, giữ Processing/Q/R; source physical cùng ref/time đủ mới được xét. Unknown khác nguồn giữ review.

T03 delivery→Shipping, T12 paid pickup→Delivered trực tiếp, không tạo Shipping/carrier giả. Common store fence + snapshot/majority tái kiểm source/pack/orderversion/cancel/R/current ledger/money/T01/T02. Cùng transaction: issued allocation, Q−qty/R−qty, movement, shipment source, stage event/policy, order version, registry và audit. A/H/money/quota/recognition giữ đúng nghĩa, không thu COD, không reserve/capture lại. Source receipt tự nó không áp stock.

Cùng key/input trả snapshot gốc sau current auth và object scope; stale ETag không được phát. Key khác stale412/state conflict không effect. Mất ACK commit trả operationID gốc, UI ghi durable context trước POST, khóa ý định mới và phục hồi cùng key qua reload. Storage không sẵn sàng thì không dispatch. GET/hạn giữ không tự issue/release hoặc đổi state.

## Tradeoffs và giới hạn

Một fulfillment record/toàn bộ order, chưa split/partial. Offline source adapter phục vụ mô phỏng có audit, không là carrier integration/production trust boundary. Full delivery source/cancel resolution/return/refund sau phần này. Store fence đơn giản hóa correctness nhưng throughput chưa benchmark. Không mặc định source conflict đã được đối soát. Trace/tests/CI theo guide và review; self-review không là independent UAT.
