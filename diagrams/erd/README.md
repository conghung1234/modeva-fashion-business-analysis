# ERD MongoDB và Class Diagram — hướng dẫn nguồn

**MÔ PHỎNG / Proposed; chưa schema hoặc ứng dụng chạy thật.** [Database Design](../../docs/06-system-design/DATABASE_DESIGN.md), [field dictionary](../../docs/06-system-design/DATA_DICTIONARY.md).

## Xem sơ đồ

- [database-overview SVG](database-overview.svg) · [PNG](database-overview.png) · [Mermaid](database-overview.mmd)
- [identity-catalogue SVG](identity-catalogue.svg) · [PNG](identity-catalogue.png) · [Mermaid](identity-catalogue.mmd)
- [orders SVG](orders.svg) · [PNG](orders.png) · [Mermaid](orders.mmd)
- [inventory SVG](inventory.svg) · [PNG](inventory.png) · [Mermaid](inventory.mmd)
- [money-returns SVG](money-returns.svg) · [PNG](money-returns.png) · [Mermaid](money-returns.mmd)
- [Class Diagram SVG](../uml/classes.svg) · [PNG](../uml/classes.png) · [PlantUML](../uml/classes.puml)

[Layout/quan hệ/class contract chỉnh sửa](data-views.json) +[schema design nguồn](../../docs/06-system-design/mongo-data-model.json). Chạy `python -X utf8 scripts/render_data_design.py --write` / `--check`. Preview vẽ trực tiếp từ JSON qua Canvas của repo; không tuyên bố chạy Mermaid/PlantUML engine. Class methods là trách nhiệm dự kiến, chưa có code. Class Diagram chọn aggregate/value object/service tiêu biểu; field đầy đủ ở dictionary, không coi12 class là toàn bộ class của sản phẩm.

## Cách đọc quan hệ

ERD gồm1 tổng quan12 collection/10 quan hệ và4 view chi tiết phủ24 collection, cùng một database thiết kế; cùng collection xuất hiện lại theo ID để đọc rõ. Multiplicity nằm sát endpoint: `1`, `0..1`, `0..*`, `1..*`; quan hệ ghi đường ref/ý nghĩa. Một số đường nhấn quan hệ logic qua skuId hoặc quan hệ ngược, không phải mọi đường là field ObjectId trực tiếp tới `_id` của hộp bên cạnh. Hình chỉ chọn liên kết chính; register dưới đây resolve tất cả Ref path theo dictionary. Bản thân Ref/unique index không cấp quyền, tạo join hoặc bảo vệ snapshot.

## Register mọi Ref path (không gồm actorId chung)

79 path khai báo, tự resolve qua Shape/List/Nullable; common actorId của mọi collection trỏ0..1 users, phía ngược0..*. Mỗi Ref item trỏ tối đa một document; cột số đích là tổng theo path của một parent, `0..*` có thể do array và vẫn bị giới hạn kỹ thuật. Min của array/điều kiện delivery/commit còn theo rule field. Unique quan hệ ngược ở đây chỉ suy từ các khóa đơn rõ; mọi quan hệ tham chiếu cần server kiểm cùng parent/scope/transaction.

| Collection / path | Đích `_id` | Số đích theo path | Parent theo một đích |
|---|---|---|---|
| sessions.userId | users | 1 | 0..* |
| customers.userId | users | 0..1 | 0..1 |
| categories.parentId | categories | 0..1 | 0..* |
| products.categoryIds[] | categories | 0..* | 0..* |
| skus.productId | products | 1 | 0..* |
| carts.userId | users | 0..1 | 0..* |
| carts.lines[].skuId | skus | 0..* | 0..* |
| purchaseRequests.customerId | customers | 0..1 | 0..* |
| purchaseRequests.lines[].skuId | skus | 0..* | 0..* |
| purchaseRequests.orderId | orders | 0..1 | 0..* |
| purchaseRequests.assignedTo | users | 0..1 | 0..* |
| orders.requestId | purchaseRequests | 1 | 0..1 |
| orders.customerId | customers | 0..1 | 0..* |
| orders.ownerUserId | users | 0..1 | 0..* |
| orders.revisions[].lines[].skuId | skus | 0..* | 0..* |
| orders.revisions[].pricing.policyIds[] | policies | 0..* | 0..* |
| orders.revisions[].pricing.promotionIds[] | promotions | 0..* | 0..* |
| orders.revisions[].operationId | operations | 0..* | 0..* |
| orders.stageEvents[].operationId | operations | 0..* | 0..* |
| orders.stageEvents[].policyId | policies | 0..* | 0..* |
| orders.commercialAdjustments[].operationId | operations | 0..* | 0..* |
| orders.commercialAdjustments[].policyId | policies | 0..* | 0..* |
| orders.assignedTo | users | 0..1 | 0..* |
| orders.stagePolicyId | policies | 1 | 0..* |
| orders.recognitionPolicyId | policies | 0..1 | 0..* |
| inventory.skuId | skus | 1 | 0..1 |
| inventory.lastOperationId | operations | 1 | 0..* |
| stockReservations.orderId | orders | 1 | 0..* |
| stockReservations.skuId | skus | 1 | 0..* |
| stockReservations.operationId | operations | 1 | 0..* |
| stockReservations.expiryPolicyId | policies | 0..1 | 0..* |
| stockMovements.skuId | skus | 1 | 0..* |
| stockMovements.operationId | operations | 1 | 0..* |
| stockMovements.reservationId | stockReservations | 0..1 | 0..* |
| stockMovements.documentId | stockDocuments | 0..1 | 0..* |
| stockMovements.correctsId | stockMovements | 0..1 | 0..* |
| policies.rules.eligibleSkuIds[] | skus | 0..* | 0..* |
| promotions.policyId | policies | 1 | 0..* |
| couponUsages.promotionId | promotions | 1 | 0..* |
| couponUsages.policyId | policies | 1 | 0..* |
| couponUsages.orderId | orders | 1 | 0..* |
| couponUsages.customerId | customers | 0..1 | 0..* |
| couponUsages.claimOperationId | operations | 1 | 0..* |
| couponUsages.restoreOperationId | operations | 0..1 | 0..* |
| payments.orderId | orders | 1 | 0..* |
| payments.operationId | operations | 1 | 0..1 |
| refunds.paymentId | payments | 1 | 0..* |
| refunds.returnCaseId | returnCases | 0..1 | 0..* |
| refunds.approval.requestedBy | users | 0..1 | 0..* |
| refunds.approval.approvedBy | users | 0..1 | 0..* |
| refunds.operationId | operations | 1 | 0..1 |
| refunds.confirmedSourceEventId | moneyEvents | 0..1 | 0..* |
| moneyEvents.paymentId | payments | 1 | 0..* |
| moneyEvents.refundId | refunds | 0..1 | 0..* |
| moneyEvents.operationId | operations | 1 | 0..* |
| moneyEvents.basedOnEventId | moneyEvents | 0..1 | 0..* |
| shipments.orderId | orders | 1 | 0..1 |
| shipments.codPaymentId | payments | 0..1 | 0..* |
| returnCases.orderId | orders | 1 | 0..* |
| returnCases.policyId | policies | 1 | 0..* |
| returnCases.approval.requestedBy | users | 0..1 | 0..* |
| returnCases.approval.approvedBy | users | 0..1 | 0..* |
| returnCases.lines[].skuId | skus | 0..* | 0..* |
| returnCases.lines[].receiptId | stockDocuments | 0..* | 0..* |
| stockDocuments.returnCaseId | returnCases | 0..1 | 0..* |
| stockDocuments.countDocumentId | stockDocuments | 0..1 | 0..* |
| stockDocuments.lines[].skuId | skus | 0..* | 0..* |
| stockDocuments.approval.requestedBy | users | 0..1 | 0..* |
| stockDocuments.approval.approvedBy | users | 0..1 | 0..* |
| stockDocuments.appliedOperationId | operations | 0..1 | 0..* |
| operations.orderId | orders | 0..1 | 0..* |
| operations.returnCaseId | returnCases | 0..1 | 0..* |
| operations.assignedTo | users | 0..1 | 0..* |
| operations.approval.requestedBy | users | 0..1 | 0..* |
| operations.approval.approvedBy | users | 0..1 | 0..* |
| operations.reconcileLines[].sourceEventId | moneyEvents | 0..* | 0..* |
| operations.reconcileLines[].relatedPaymentId | payments | 0..* | 0..* |
| auditLogs.operationId | operations | 0..1 | 0..* |
| storeConfig.policyBindings[].policyId | policies | 0..* | 0..* |

Các lineId/receiptLineId/orderRevision/reversesId trong document là khóa cục bộ, kiểm parent + revision + key; không phải Ref<ObjectId> nên không nằm trong register này. Ledger self-reference dùng correction/basedOn, không cascade. Fullscope đã hoãn được ghi ở bridge Database Design, không vẽ như collection đã có.
