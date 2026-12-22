# MODEVA — Mười Sequence web core

**MÔ PHỎNG / Draft-Proposed; chưa ứng dụng hoặc giao dịch chạy thật.** Mỗi hình đúng1 actor+2 Boundary+1 Control+1 Entity. Entity là facade aggregate/UoW; adapter mock trusted server chú thích trong Control, không thêm lifeline. Hình lược gọn không phải protocol tích hợp đầy đủ.

| Phần | Luồng | Actor | Nguồn / bản xem |
|---|---|---|---|
| bước 06.03 | Đăng nhập đúng phạm vi | Guest | [SVG](login.svg) · [PNG](login.png) · [PlantUML](login.puml) |
| bước 06.03 | Thêm / sửa giỏ theo SKU | Customer | [SVG](cart.svg) · [PNG](cart.png) · [PlantUML](cart.puml) |
| bước 06.03 | Đặt hàng và cam kết web core | Customer | [SVG](checkout.svg) · [PNG](checkout.png) · [PlantUML](checkout.puml) |
| bước 06.03 | Thanh toán online MOCK và tra kết quả | Customer | [SVG](payment.svg) · [PNG](payment.png) · [PlantUML](payment.puml) |
| bước 06.03 | Nhân viên xác nhận đơn được phân công | Sales Staff | [SVG](order-confirmation.svg) · [PNG](order-confirmation.png) · [PlantUML](order-confirmation.puml) |
| bước 06.04 | Giữ SKU trong cam kết đặt hàng | Customer | [SVG](reservation.svg) · [PNG](reservation.png) · [PlantUML](reservation.puml) |
| bước 06.04 | Xét hủy và phân xử bàn giao | Sales Staff | [SVG](cancellation.svg) · [PNG](cancellation.png) · [PlantUML](cancellation.puml) |
| bước 06.04 | Nhận và kiểm hàng trả core | Warehouse Staff | [SVG](returns.svg) · [PNG](returns.png) · [PlantUML](returns.puml) |
| bước 06.04 | Duyệt và thực hiện hoàn tiền MOCK | Store Manager | [SVG](refunds.svg) · [PNG](refunds.png) · [PlantUML](refunds.puml) |
| bước 06.04 | Nhập kho theo lần nhận thực | Warehouse Staff | [SVG](receiving.svg) · [PNG](receiving.png) · [PlantUML](receiving.puml) |

## Trace và giới hạn năm luồng vận hành

| Luồng | UC / US / AC có sẵn | Quyền khởi phát / kind / collection | Phạm vi và guard |
|---|---|---|---|
| reservation | [UC-010](../../../docs/04-requirements-specification/use-cases/UC-010.md); US-011; AC-031, AC-032, AC-033 | checkout.submit, order.create; checkout; users, sessions, orders, inventory, stockReservations, stockMovements, promotions, couponUsages, operations, auditLogs, storeConfig, policies, carts, skus, products, purchaseRequests | Lát cắt commit UC-010, không endpoint/nút giữ tồn độc lập sau checkout. Mọi dòng + đơn/snapshot/quota/intent/audit cùng transaction/fence; query/giỏ không giữ. |
| cancellation | [UC-017](../../../docs/04-requirements-specification/use-cases/UC-017.md); US-029; AC-085, AC-086, AC-087 | cancel.assess_decide; cancel_order; orders, stockReservations, inventory, stockMovements, shipments, payments, operations, couponUsages, policies, auditLogs, storeConfig | Request đã có không là Cancelled. Ô C cần authority/policy, Admin không tự có quyền. Nguồn handoff chưa rõ thì giữ chờ, dù state chưa Shipping; chặn giao mock/ACK không thay chứng cứ hàng chưa ra shop. |
| returns | [UC-018](../../../docs/04-requirements-specification/use-cases/UC-018.md), [UC-020](../../../docs/04-requirements-specification/use-cases/UC-020.md); US-030; AC-088, AC-089, AC-090 | return.inspect_goods, receipt.record_count, receipt.accept_qualified; stock_apply; returnCases, stockDocuments, orders, inventory, stockMovements, operations, policies, auditLogs, storeConfig | Request của khách ở upstream; kho kiểm hàng thực, không tự xét eligibility hoặc duyệt/chạy hoàn. Đổi đầy đủ FR-021 hoãn; chỉ giữ nhu cầu/lựa chọn đã có, không tự thay SKU hay thu chênh. Nhận H và chuyển H→Q sau kiểm là hai effect riêng liên kết cùng nguồn, không nhập vật lý hai lần. |
| refunds | [UC-019](../../../docs/04-requirements-specification/use-cases/UC-019.md); US-031, US-032; AC-091, AC-092, AC-093, AC-094, AC-095, AC-096 | refund.approve, refund.execute_mock; refund; refunds, payments, moneyEvents, orders, returnCases, operations, policies, auditLogs, storeConfig, users, sessions | Hai capability approve/execute khác nhau; reviewer độc lập đã có bằng chứng khi policy yêu cầu, không thêm account giả. Intent/nghĩa vụ P trước dispatch; source confirmed nhưng posting chưa rõ vẫn nằm P. Refund không sửa kho, state đơn hoặc quota; khoản/amount phân bổ có nguồn, không suy từ số món. |
| receiving | [UC-020](../../../docs/04-requirements-specification/use-cases/UC-020.md); US-033; AC-097, AC-098, AC-099 | purchase.read_receipts, receipt.record_count, receipt.accept_qualified; stock_apply; stockDocuments, inventory, stockMovements, operations, policies, auditLogs, storeConfig, skus | supplierEvidenceRef là nguồn nhận core, không module NCC/PO đã triển khai. sourceReceiptKey nhận diện lần giao thực, không gộp hai đợt vì cùng hóa đơn/SKU/lượng. I chỉ giảm đúng phần đối ứng cùng nguồn, đạt/lỗi/chờ không chồng nhau. |

## Đọc và tái sinh

[Interaction Design bước 06.03](../../../docs/06-system-design/INTERACTION_DESIGN.md) vẫn áp dụng. Nguồn mới [operations-interactions.json](../../../docs/06-system-design/operations-interactions.json), công cụ [operations_interactions.py](../../../scripts/operations_interactions.py) với `--write` rồi `--check`; nguồn5 hình đầu không đổi. Có thể đọc chi tiết message/guard trong PlantUML và JSON. Preview SVG/PNG vẽ trực tiếp từ nguồn, chưa PlantUML engine hoặc test ứng dụng.

Conditional cần policy/authority/reviewer theo người thật; Admin kỹ thuật không mặc nhiên có quyền nghiệp vụ. Thiếu nguồn thì deny/chờ. Giữ24 OQ/gap/NFR Blocked đã nêu, không gọi10 hình là full27 UC hoặc gate8. Đổi đầy đủ/PO đầy đủ vẫn hoãn theo core; các sơ đồ không tăng quyền hay scope.
