# MODEVA — API foundation trace

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-162 |
| Phần / trạng thái | P06-05 / Contract-Draft-Simulated, chưa implementation |

[OpenAPI](api/openapi.yaml) · [Guide](API_DESIGN_GUIDE.md) · [Exact path links](api/api-trace.json) · [Decisions](FOUNDATION_DECISIONS.md)

55 operations /281 exact API–FR–UC–US–AC links. Một link là hỗ trợ contract trong criterion được nêu, không nghiệm thu toàn bộ AC hoặc mọi FR của story. Auxiliary list/create/update routes cùng story dùng schema/field/action khác nhau, không tính thành story mới. API ID ổn định, không lấy endpoint count làm completeness. P06-06 còn Planned.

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

Xem guide để biết per-kind/per-field guards: OR capabilities không hợp quyền mọi hành động; returnreceipt có AND return.inspect_goods, lookupoperation kiểm lạiactiongốc. Không supplier/POCRUD, không return eligibility/refund/payment/order mutation hoặc reporting API trong phần này. Chỉ nhận/kiểm kho trả vật lý core. Các API không bịa TC hoặc product result.
