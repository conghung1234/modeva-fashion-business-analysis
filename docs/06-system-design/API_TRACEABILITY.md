# MODEVA — API core trace

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-162 |
| Phần / trạng thái | bước 06.05/bước 06.06 / Contract-Draft-Simulated, chưa implementation |

[OpenAPI](api/openapi.yaml) · [Foundation guide](API_DESIGN_GUIDE.md) · [Commerce guide](TRANSACTION_API_GUIDE.md) · [Exact path links](api/api-trace.json) · [Decisions](COMMERCE_DECISIONS.md)

112 operations /896 exact API–FR–UC–US–AC links. Một link là hỗ trợ contract trong criterion được nêu, không nghiệm thu toàn bộ AC hoặc mọi FR của story. Auxiliary list/create/update routes cùng story dùng schema/field/action khác nhau, không tính thành story mới. API ID ổn định; API001…055 foundation giữ nguyên, API056 trở đi giao dịch core. Không lấy endpoint count làm completeness.

| API / operation | HTTP / path | Capability | FR / UC / screen |
|---|---|---|---|
| API-001 / registerCustomer | POST /auth/registrations | auth.start | FR-029; UC-001; SCR-008 |
| API-002 / startSession | POST /auth/session | auth.start | FR-029; UC-002; SCR-009 |
| API-003 / endOwnSession | POST /auth/session/logout | auth.end_own_session | FR-029; UC-003; SCR-044 |
| API-004 / getOwnAccount | GET /me/account | account.inspect_scope | FR-029, FR-030; UC-002, UC-025; SCR-009, SCR-039, SCR-040 |
| API-005 / getOwnProfile | GET /me/profile | profile.read_scope | FR-005, FR-029; UC-004; SCR-010 |
| API-006 / updateOwnProfile | PATCH /me/profile | profile.update_current | FR-005, FR-029; UC-004; SCR-010 |
| API-007 / replaceOwnAddresses | PUT /me/addresses | profile.update_current | FR-005, FR-029; UC-004; SCR-010 |
| API-008 / listPublicCategories | GET /catalogue/categories | catalogue.read_public | FR-002; UC-005; SCR-001, SCR-002 |
| API-009 / searchPublicProducts | GET /catalogue/products | catalogue.read_public | FR-002; UC-005, UC-006; SCR-001, SCR-002 |
| API-010 / getPublicProduct | GET /catalogue/products/{productId} | catalogue.read_public, stock.query_public | FR-002, FR-003; UC-007; SCR-003 |
| API-011 / getPublicAvailability | GET /catalogue/skus/{skuId}/availability | stock.query_public | FR-003; UC-007; SCR-003 |
| API-012 / getPublicPolicy | GET /catalogue/policies/{policyKey} | catalogue.read_public | FR-031; UC-005; SCR-043 |
| API-013 / listWorkProducts | GET /ops/catalogue/products | catalogue.propose_identity, catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-014 / getWorkProduct | GET /ops/catalogue/products/{productId} | catalogue.propose_identity, catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-015 / createCategory | POST /ops/categories | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-016 / updateCategory | PATCH /ops/categories/{categoryId} | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-017 / createProduct | POST /ops/products | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-018 / updateProduct | PATCH /ops/products/{productId} | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-019 / publishProduct | POST /ops/products/{productId}/publish | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-020 / retireProduct | POST /ops/products/{productId}/retire | catalogue.archive | FR-001; UC-014; SCR-038 |
| API-021 / createSku | POST /ops/products/{productId}/skus | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-022 / updateSku | PATCH /ops/skus/{skuId} | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-023 / replaceProductMedia | PUT /ops/products/{productId}/media | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-024 / replaceSizeGuide | PUT /ops/products/{productId}/size-guide | catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-025 / proposeCatalogueIdentity | POST /ops/catalogue/proposals | catalogue.propose_identity | FR-001; UC-014; SCR-038 |
| API-026 / listStaff | GET /ops/staff | staff.manage_identity | FR-030; UC-025; SCR-039 |
| API-027 / getStaff | GET /ops/staff/{userId} | staff.manage_identity | FR-030; UC-025; SCR-039 |
| API-028 / createLockedStaff | POST /ops/staff | staff.manage_identity | FR-030; UC-025; SCR-039 |
| API-029 / updateStaffState | PATCH /ops/staff/{userId} | staff.manage_identity | FR-030; UC-025; SCR-039 |
| API-030 / readRoleMatrix | GET /ops/role-matrix | role.manage_grant | FR-030; UC-025; SCR-040 |
| API-031 / replaceStaffGrants | PUT /ops/staff/{userId}/grants | role.manage_grant | FR-030; UC-025; SCR-040 |
| API-032 / listScopedStock | GET /ops/stock | stock.read_operational | FR-003, FR-024, FR-025; UC-007, UC-021; SCR-025 |
| API-033 / getScopedStock | GET /ops/stock/{skuId} | stock.read_operational | FR-003, FR-024, FR-025; UC-007, UC-021; SCR-025 |
| API-034 / listStockMovements | GET /ops/stock/{skuId}/movements | stock.read_operational | FR-003, FR-024, FR-025; UC-007, UC-021; SCR-025 |
| API-035 / listStockDocuments | GET /ops/stock-documents | purchase.read_receipts, return.read_scope, inventory.record_count, inventory.adjust_request, inventory.adjust_approve, inventory.adjust_apply | FR-020, FR-023, FR-024, FR-025, FR-028; UC-018, UC-020, UC-021; SCR-026, SCR-028, SCR-029, SCR-030 |
| API-036 / getStockDocument | GET /ops/stock-documents/{documentId} | purchase.read_receipts, return.read_scope, inventory.record_count, inventory.adjust_request, inventory.adjust_approve, inventory.adjust_apply | FR-020, FR-023, FR-024, FR-025, FR-028; UC-018, UC-020, UC-021; SCR-026, SCR-028, SCR-029, SCR-030 |
| API-037 / createReceiptDraft | POST /ops/stock-documents/receipts | receipt.record_count | FR-023, FR-025, FR-028; UC-020; SCR-026, SCR-027 |
| API-038 / createReturnReceiptDraft | POST /ops/stock-documents/return-receipts | return.inspect_goods, receipt.record_count | FR-020, FR-023, FR-025, FR-028; UC-018, UC-020; SCR-028 |
| API-039 / createCountDraft | POST /ops/stock-documents/counts | inventory.record_count | FR-024, FR-025; UC-021; SCR-029 |
| API-040 / requestStockAdjustment | POST /ops/stock-documents/adjustments | inventory.adjust_request | FR-024, FR-025; UC-021; SCR-030 |
| API-041 / recordPhysicalOrInventoryCount | POST /ops/stock-documents/{documentId}/record-count | receipt.record_count, inventory.record_count | FR-023, FR-024, FR-025, FR-028; UC-020, UC-021; SCR-027, SCR-029 |
| API-042 / acceptReceipt | POST /ops/stock-documents/{documentId}/accept-receipt | receipt.accept_qualified | FR-020, FR-023, FR-025, FR-028; UC-018, UC-020; SCR-027, SCR-028 |
| API-043 / qualifyHeldGoods | POST /ops/stock-documents/{documentId}/qualify-held | receipt.accept_qualified | FR-020, FR-023, FR-025; UC-018, UC-020; SCR-027, SCR-028 |
| API-044 / submitInventoryCount | POST /ops/stock-documents/{documentId}/submit-count | inventory.record_count | FR-024, FR-025; UC-021; SCR-029 |
| API-045 / approveStockAdjustment | POST /ops/stock-documents/{documentId}/approve-adjustment | inventory.adjust_approve | FR-024, FR-025; UC-021; SCR-030 |
| API-046 / applyStockAdjustment | POST /ops/stock-documents/{documentId}/apply-adjustment | inventory.adjust_apply | FR-024, FR-025; UC-021; SCR-030 |
| API-047 / readFoundationOperation | GET /ops/operations/{operationId} | profile.read_scope, catalogue.propose_identity, catalogue.write_master, staff.manage_identity, role.manage_grant, receipt.record_count, receipt.accept_qualified, inventory.record_count, inventory.adjust_request, inventory.adjust_approve, inventory.adjust_apply | FR-001, FR-005, FR-023, FR-024, FR-025, FR-029, FR-030; UC-004, UC-014, UC-020, UC-021, UC-025; SCR-010, SCR-027, SCR-029, SCR-030, SCR-038, SCR-039, SCR-040 |
| API-048 / listPolicyPublications | GET /ops/policies/publications | policy.edit_publication | FR-001, FR-031; UC-014; SCR-038 |
| API-049 / publishPolicyText | POST /ops/policies/publications | policy.edit_publication | FR-001, FR-031; UC-014; SCR-038 |
| API-050 / listWorkCategories | GET /ops/categories | catalogue.propose_identity, catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-051 / getWorkCategory | GET /ops/categories/{categoryId} | catalogue.propose_identity, catalogue.write_master | FR-001; UC-014; SCR-038 |
| API-052 / listAssignedCustomers | GET /ops/customers | profile.read_scope | FR-005; UC-015;  |
| API-053 / getAssignedCustomer | GET /ops/customers/{customerId} | profile.read_scope | FR-005; UC-015;  |
| API-054 / createUnverifiedCustomer | POST /ops/customers | profile.update_current, request.update_assigned | FR-005; UC-015;  |
| API-055 / updateAssignedCustomer | PATCH /ops/customers/{customerId} | profile.update_current | FR-005; UC-015;  |
| API-056 / createCart | POST /carts | cart.edit_own | FR-008; UC-008; SCR-004 |
| API-057 / getOwnedCart | GET /carts/{cartId} | cart.edit_own | FR-008; UC-008; SCR-004 |
| API-058 / replaceCartLines | PUT /carts/{cartId}/lines | cart.edit_own | FR-008; UC-008; SCR-004 |
| API-059 / setCartCoupon | PUT /carts/{cartId}/coupon | cart.edit_own | FR-017, FR-018; UC-009; SCR-004 |
| API-060 / quoteCart | POST /carts/{cartId}/quotes | price.preview | FR-006, FR-009, FR-017, FR-018; UC-009, UC-010; SCR-004, SCR-005 |
| API-061 / submitCheckout | POST /checkouts | checkout.submit, order.create | FR-006, FR-009, FR-010, FR-012, FR-018; UC-010; SCR-005, SCR-007 |
| API-062 / readCommerceOperation | GET /commerce/operations/{operationId} | order.read_scope, cart.edit_own, refund.request | FR-006, FR-009, FR-010, FR-011, FR-012, FR-013, FR-017, FR-018, FR-022, FR-028; UC-010, UC-011, UC-018, UC-019, UC-026; SCR-007, SCR-016, SCR-023, SCR-033 |
| API-063 / listOwnOrders | GET /me/orders | order.read_scope | FR-014, FR-029; UC-012; SCR-011 |
| API-064 / getScopedOrder | GET /orders/{orderId} | order.read_scope | FR-006, FR-014, FR-028, FR-029; UC-013, UC-015, UC-016; SCR-012, SCR-020, SCR-022 |
| API-065 / startOnlineMockPayment | POST /orders/{orderId}/online-payments | payment.start_online_mock | FR-013; UC-011; SCR-006 |
| API-066 / getOwnedPaymentSummary | GET /payments/{paymentId} | order.read_scope | FR-009, FR-012, FR-013, FR-014, FR-028, FR-029; UC-010, UC-011, UC-013; SCR-006, SCR-012 |
| API-067 / requestOrderCancellation | POST /orders/{orderId}/cancellations | cancel.request | FR-010, FR-015, FR-018; UC-017; SCR-013 |
| API-068 / requestOrderReturn | POST /orders/{orderId}/returns | return.request | FR-020; UC-018; SCR-014 |
| API-069 / getScopedReturnCase | GET /return-cases/{caseId} | return.read_scope | FR-020, FR-023; UC-018, UC-020; SCR-015, SCR-028, SCR-031 |
| API-070 / requestReturnRefund | POST /return-cases/{caseId}/refund-requests | refund.request | FR-022; UC-018, UC-019; SCR-016 |
| API-071 / recordReturnChoice | POST /return-cases/{caseId}/choices | exchange.record_choice | FR-020; UC-018; SCR-014, SCR-031 |
| API-072 / requestDeliveryDispute | POST /orders/{orderId}/disputes | dispute.request | FR-028, FR-032; UC-027; SCR-017 |
| API-073 / getScopedDispute | GET /disputes/{disputeId} | order.read_scope, dispute.investigate | FR-028, FR-032; UC-027; SCR-017 |
| API-074 / listAssignedWork | GET /ops/work | work.read_handoff | FR-004, FR-007, FR-016; UC-015; SCR-018 |
| API-075 / createPurchaseRequest | POST /ops/purchase-requests | request.intake | FR-004, FR-005; UC-015; SCR-019 |
| API-076 / getAssignedRequest | GET /ops/purchase-requests/{requestId} | work.read_handoff, request.intake | FR-004, FR-005, FR-007, FR-016; UC-015; SCR-019 |
| API-077 / updateAssignedRequest | PATCH /ops/purchase-requests/{requestId} | request.update_assigned | FR-004, FR-005, FR-007, FR-016; UC-015; SCR-019 |
| API-078 / handoverAssignedRequest | POST /ops/purchase-requests/{requestId}/handoffs | request.update_assigned | FR-004, FR-007, FR-016; UC-015; SCR-018, SCR-019 |
| API-079 / convertRequestToOrder | POST /ops/purchase-requests/{requestId}/orders | order.create, checkout.submit | FR-004, FR-005, FR-006, FR-009, FR-010, FR-014, FR-018; UC-010, UC-015; SCR-019, SCR-020 |
| API-080 / confirmAssignedOrder | POST /ops/orders/{orderId}/confirm | order.confirm_process | FR-006, FR-014; UC-015; SCR-020 |
| API-081 / startOrderProcessing | POST /ops/orders/{orderId}/start-processing | order.confirm_process | FR-006, FR-014; UC-015; SCR-020 |
| API-082 / completeAssignedOrder | POST /ops/orders/{orderId}/complete | order.confirm_process | FR-006, FR-014; UC-015; SCR-020 |
| API-083 / amendAssignedOrder | POST /ops/orders/{orderId}/amendments | order.change_fields | FR-016; UC-015; SCR-021 |
| API-084 / recordPacking | POST /ops/orders/{orderId}/pack | fulfillment.pack | FR-014, FR-028; UC-016; SCR-022 |
| API-085 / recordPhysicalHandoff | POST /ops/orders/{orderId}/handoff | fulfillment.handoff | FR-006, FR-010, FR-011, FR-012, FR-014, FR-017, FR-018, FR-025, FR-028; UC-016, UC-026; SCR-022, SCR-023 |
| API-086 / assessCancellation | POST /ops/cancellations/{operationId}/assess | cancel.assess_decide | FR-010, FR-015, FR-018; UC-017; SCR-024 |
| API-087 / assessReturnEligibility | POST /ops/returns/{caseId}/assess | return.assess_eligibility | FR-020, FR-023; UC-018, UC-020; SCR-031 |
| API-088 / prepareStaffRefundProposal | POST /ops/refund-proposals | refund.request | FR-022; UC-019; SCR-016, SCR-032 |
| API-089 / approveRefundProposal | POST /ops/refunds/{refundId}/approve | refund.approve | FR-022; UC-019; SCR-032 |
| API-090 / executeApprovedMockRefund | POST /ops/refunds/{refundId}/execute | refund.execute_mock | FR-022; UC-019; SCR-033 |
| API-091 / lookupOriginalMockRefund | POST /ops/refunds/{refundId}/lookup | refund.execute_mock | FR-022; UC-019; SCR-033 |
| API-092 / getScopedRefundWork | GET /ops/refunds/{refundId} | refund.request, refund.approve, refund.execute_mock | FR-022; UC-019; SCR-032, SCR-033 |
| API-093 / listPromotionPrograms | GET /ops/promotions | promotion.configure | FR-017, FR-018, FR-019; UC-022; SCR-037 |
| API-094 / createPromotionProgram | POST /ops/promotions | promotion.configure | FR-017, FR-018, FR-019; UC-022; SCR-037 |
| API-095 / updatePromotionProgram | PATCH /ops/promotions/{promotionId} | promotion.configure | FR-017, FR-018, FR-019; UC-022; SCR-037 |
| API-096 / assessCouponRestoration | POST /ops/promotions/{promotionId}/restore-assess | promotion.restore_assess | FR-017, FR-018, FR-019; UC-022; SCR-037 |
| API-097 / recordCodSourceEvidence | POST /ops/cod-evidence | cod.record_evidence | FR-012, FR-026, FR-028; UC-023, UC-026; SCR-034 |
| API-098 / reconcileMoneySource | POST /ops/money-reconciliations | money.reconcile | FR-012, FR-026, FR-028; UC-023, UC-026; SCR-034 |
| API-099 / createMockPosSale | POST /ops/pos/sales | order.create, cash.record_mock, checkout.submit | FR-006, FR-010, FR-011, FR-012, FR-017, FR-018, FR-028; UC-026; SCR-023 |
| API-100 / getScopedCoreReport | GET /ops/reports/{metric} | report.view_drilldown | FR-027, FR-028; UC-023, UC-024; SCR-035 |
| API-101 / drillDownReportSources | GET /ops/reports/{metric}/sources | report.view_drilldown | FR-027, FR-028; UC-023, UC-024; SCR-036 |
| API-102 / listScopedAudit | GET /ops/audit | audit.read_scope | FR-030; UC-025; SCR-041 |
| API-103 / recordDisputeInvestigation | POST /ops/disputes/{disputeId}/investigations | dispute.investigate | FR-028, FR-032; UC-027; SCR-017 |
| API-104 / concludeDeliveryDispute | POST /ops/disputes/{disputeId}/conclusions | dispute.conclude | FR-028, FR-032; UC-027; SCR-017 |
| API-105 / ingestTrustedMockSource | POST /internal/mock-events | payment.ingest_mock, refund.ingest_mock, event.ingest_source | FR-013, FR-014, FR-022, FR-025, FR-028; UC-011, UC-016, UC-019; SCR-006, SCR-022, SCR-033 |
| API-106 / listAssignedOrders | GET /ops/orders | order.read_scope | FR-006, FR-014, FR-028; UC-015, UC-016; SCR-018, SCR-020 |
| API-107 / appendOrderFact | POST /ops/orders/{orderId}/facts | event.record_fact | FR-014, FR-025, FR-028; UC-016; SCR-020, SCR-022 |
| API-108 / quoteAssignedRequest | POST /ops/purchase-requests/{requestId}/quotes | price.preview, request.update_assigned | FR-004, FR-005, FR-006, FR-014; UC-015; SCR-019 |
| API-109 / quoteOrderAmendment | POST /ops/orders/{orderId}/amendment-quotes | price.preview, order.change_fields | FR-016; UC-015; SCR-021 |
| API-110 / quotePosSale | POST /ops/pos/quotes | price.preview, order.create | FR-006, FR-010, FR-011, FR-012, FR-017, FR-018, FR-028; UC-026; SCR-023 |
| API-111 / readMoneyReconciliation | GET /ops/money-reconciliations/{operationId} | money.reconcile, cod.record_evidence, report.view_drilldown | FR-012, FR-026, FR-027, FR-028; UC-023, UC-024, UC-026; SCR-034, SCR-036 |
| API-112 / readStaffRefundRequest | GET /ops/refund-requests/{operationId} | refund.request | FR-022; UC-019; SCR-016, SCR-032 |

Xem hai guide để biết per-kind/per-field guards: không hợp quyền mọi hành động; returnreceipt có AND return.inspect_goods, lookupoperation kiểm lại action gốc; adapter không là human role. Có contract core cho đơn/tiền/return eligibility/report; không supplier/POCRUD, full exchange, wishlist/review/export/stacking ngoài core. Không bịa TC hoặc product result.
