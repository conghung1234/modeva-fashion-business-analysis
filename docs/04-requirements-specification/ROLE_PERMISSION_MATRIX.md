## DEC-163 — QR MoMo và báo chuyển khoản

[Overlay MOMO-REPORT-1](../09-development/MOMO_TRANSFER_GUIDE.md): Customer chỉ báo
trên đơn own qua order.read_scope hiện hành; staff chỉ đọc theo readWorkOrder và
phân công hiện hành. Admin kỹ thuật không có quyền tài chính. Không mở action xác
nhận nhận tiền thật, không tái dùng delegation COD làm quyền MoMo. Thông báo không
paid/Completed, không phải receipt, không cấp mới quyền từ browser.

# MODEVA — Role & Permission Matrix theo hành động/đối tượng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-008 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 04.02 |
| Trạng thái | Draft/Proposed, mô phỏng phục vụ học tập; chưa baseline/phê duyệt/triển khai |

## Ý nghĩa và nguồn

**Mô phỏng phục vụ học tập, Proposed.** Sáu role giữ đúng master prompt: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Đây là đề xuất phân quyền mức phân tích, chưa cấp quyền production/khách hàng phê duyệt; OQ-006 về ủy quyền/hạn mức/maker-checker còn mở. Một người có thể nhiều vai trò nhưng không thành hai reviewer độc lập. E05 ORD dùng subset nhiệm vụ của Sales Staff, không thêm role hoặc mặc định mọi Sales được duyệt tiền/kho.

[SRS](SRS.md)/[FRD](FRD.md), [Data Dictionary](DATA_DICTIONARY.md), [CRUD](CRUD_MATRIX.md), catalogue và process là nguồn phân tích. access-policy.json chứa hành động logic, không endpoint/API/route đã có. Actor tham gia FR không có nghĩa được tất cả thao tác FR; CRUD C/U của handler không quyền user sửa trực tiếp field/ledger. Matrix không tự đổi grant của hệ thống chưa triển khai hoặc giải quyết policy còn thiếu.

## Ký hiệu (các ô khác D vẫn cần điều kiện)

| Mã | Phạm vi ý nghĩa |
|---|---|
| D | Deny/default: không có quyền trực tiếp; không được suy grant từ role khác hay UI |
| P | Entry công khai theo action: chỉ bản/field public hoặc bắt đầu flow xác thực; không mở raw entity/đơn/PII/secret |
| O | Own context đã xác minh (account/session/đơn được chứng minh đúng thiết kế), cùng action và field được phép; biết ID/số điện thoại chưa ownership |
| W | Tác vụ nhân viên trong phạm vi được giao/đơn vị/field/mốc đã được cấp, không cả kho/tiền/khách hàng theo tên role |
| C | Candidate conditional: chỉ thực hiện khi policy/capability/ủy quyền/eligibility/mốc/phạm vi và reviewer hợp lệ đã được thống nhất; chưa đủ thì **deny/chờ**, không grant tạm |
| T | Quản trị kỹ thuật theo capability/phạm vi security/identity được cấp, không tự quyền kinh doanh hoặc tự nâng quyền mình |

Cho phép chỉ khi đồng thời: danh tính/phiên hợp lệ (nếu cần) ∩ role/capability ∩ object/field scope ∩ version/mốc ∩ policy/eligibility/consent ∩ separation-of-duties nếu yêu cầu. Tái kiểm ở server lúc đọc/ghi/tạo-tải file, không chỉ frontend. Không tự chốt cơ chế RBAC/ABAC/package/session hoặc HTTP code ở matrix này.

**Admin kỹ thuật không mặc nhiên duyệt refund/adjustment/giá/export.** Ô C của Admin là ứng viên khi người đó có ủy quyền nghiệp vụ riêng đủ nguồn, không vì mang role Admin. Owner/Admin cùng người không thỏa điều kiện hai người; khi không có reviewer hợp lệ giữ việc/ghi giới hạn, không mượn account. Store Manager cũng không tự mọi hạn mức. Các ô O/W không bỏ kiểm bản/policy hoặc mở quyền toàn thể staff.

System handler/Payment mock/Carrier mock là tác nhân nguồn/thực hiện, không role app thứ bảy. D toàn hàng system nghĩa user không trực tiếp ghi effect; vẫn có thể yêu cầu action khác đủ quyền để handler xử lý. Nguồn mock phải được kiểm tin cậy/đơn/khoản/event theo thiết kế trước ghi, không endpoint public cho client tự gửi thành công.

## Ma trận hành động

Mỗi dòng có trace FR; fullscope/conditional chỉ áp khi chức năng được thực hiện và policy/thiết kế cho phép, không tự bật vì đã có dòng matrix. Chi tiết field/scope/điều kiện nằm sau bảng.

| Hành động logic | FR | Admin | Store Manager | Sales Staff | Warehouse Staff | Customer | Guest | Actor thực hiện |
|---|---|---|---|---|---|---|---|---|
| [auth.start](#action-auth-start) | [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | P | P | P | P | P | P | human |
| [auth.end_own_session](#action-auth-end_own_session) | [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | O | O | O | O | O | D | human |
| [account.inspect_scope](#action-account-inspect_scope) | [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | T | C | O | O | O | D | human |
| [staff.manage_identity](#action-staff-manage_identity) | [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | T | C | D | D | D | D | human |
| [role.manage_grant](#action-role-manage_grant) | [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | T | C | D | D | D | D | human |
| [profile.read_scope](#action-profile-read_scope) | [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | C | W | W | D | O | D | human |
| [profile.update_current](#action-profile-update_current) | [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | C | C | W | D | O | D | human |
| [profile.confirm_link](#action-profile-confirm_link) | [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005) | C | C | W | D | O | D | human |
| [catalogue.read_public](#action-catalogue-read_public) | [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031) | P | P | P | P | P | P | human |
| [catalogue.propose_identity](#action-catalogue-propose_identity) | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | C | W | D | W | D | D | human |
| [catalogue.write_master](#action-catalogue-write_master) | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | C | C | D | D | D | D | human |
| [catalogue.archive](#action-catalogue-archive) | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | C | C | D | D | D | D | human |
| [stock.query_public](#action-stock-query_public) | [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003) | P | P | P | P | P | P | human |
| [stock.read_operational](#action-stock-read_operational) | [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | C | W | W | W | D | D | human |
| [request.intake](#action-request-intake) | [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004) | D | W | W | D | D | D | human |
| [request.update_assigned](#action-request-update_assigned) | [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016) | D | C | W | D | D | D | human |
| [work.read_handoff](#action-work-read_handoff) | [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007) | D | W | W | W | D | D | human |
| [cart.edit_own](#action-cart-edit_own) | [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008) | D | D | D | D | O | O | human |
| [checkout.submit](#action-checkout-submit) | [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009) | D | C | W | D | O | C | human |
| [order.create](#action-order-create) | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006) | D | C | W | D | O | C | human |
| [order.read_scope](#action-order-read_scope) | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | C | W | W | W | O | C | human |
| [order.change_fields](#action-order-change_fields) | [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016) | C | C | W | D | D | D | human |
| [order.confirm_process](#action-order-confirm_process) | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014) | D | C | W | D | D | D | human |
| [fulfillment.pack](#action-fulfillment-pack) | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | D | C | W | W | D | D | human |
| [fulfillment.handoff](#action-fulfillment-handoff) | [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | D | C | W | W | D | D | human |
| [order.apply_state](#action-order-apply_state) | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | D | D | D | D | D | D | system |
| [cancel.request](#action-cancel-request) | [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015) | D | W | W | D | O | C | human |
| [cancel.assess_decide](#action-cancel-assess_decide) | [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015) | D | C | C | D | D | D | human |
| [cancel.stop_mock](#action-cancel-stop_mock) | [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015) | D | D | D | D | D | D | external_mock |
| [cancel.apply_effect](#action-cancel-apply_effect) | [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | D | D | D | D | D | D | system |
| [cash.record_mock](#action-cash-record_mock) | [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012) | D | C | W | D | D | D | human |
| [cod.record_evidence](#action-cod-record_evidence) | [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | D | C | C | D | D | D | human |
| [payment.start_online_mock](#action-payment-start_online_mock) | [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013) | D | C | W | D | O | C | human |
| [payment.ingest_mock](#action-payment-ingest_mock) | [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013) | D | D | D | D | D | D | external_mock |
| [money.reconcile](#action-money-reconcile) | [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | D | C | C | D | D | D | human |
| [money.apply_event](#action-money-apply_event) | [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | D | D | D | D | D | D | system |
| [price.preview](#action-price-preview) | [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017) | C | W | W | D | O | C | human |
| [promotion.configure](#action-promotion-configure) | [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019) | C | C | D | D | D | D | human |
| [promotion.restore_assess](#action-promotion-restore_assess) | [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | C | C | D | D | D | D | human |
| [promotion.commit_usage](#action-promotion-commit_usage) | [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | D | D | D | D | D | D | system |
| [return.request](#action-return-request) | [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020) | D | W | W | D | O | C | human |
| [return.read_scope](#action-return-read_scope) | [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021) | C | W | W | W | O | C | human |
| [return.inspect_goods](#action-return-inspect_goods) | [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023) | D | C | D | W | D | D | human |
| [return.assess_eligibility](#action-return-assess_eligibility) | [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | C | C | D | D | D | D | human |
| [exchange.record_choice](#action-exchange-record_choice) | [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021) | D | C | W | D | O | C | human |
| [exchange.apply_effect](#action-exchange-apply_effect) | [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021) | D | D | D | D | D | D | system |
| [refund.request](#action-refund-request) | [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | D | W | W | D | O | C | human |
| [refund.approve](#action-refund-approve) | [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | C | C | D | D | D | D | human |
| [refund.execute_mock](#action-refund-execute_mock) | [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | C | C | D | D | D | D | human |
| [refund.ingest_mock](#action-refund-ingest_mock) | [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | D | D | D | D | D | D | external_mock |
| [receipt.record_count](#action-receipt-record_count) | [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023) | D | C | D | W | D | D | human |
| [receipt.accept_qualified](#action-receipt-accept_qualified) | [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023) | D | C | D | C | D | D | human |
| [inventory.record_count](#action-inventory-record_count) | [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | D | C | D | W | D | D | human |
| [inventory.adjust_request](#action-inventory-adjust_request) | [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | D | W | D | W | D | D | human |
| [inventory.adjust_approve](#action-inventory-adjust_approve) | [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | C | C | D | D | D | D | human |
| [inventory.adjust_apply](#action-inventory-adjust_apply) | [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | D | C | D | C | D | D | human |
| [stock.append_movement](#action-stock-append_movement) | [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | D | D | D | D | D | D | system |
| [stock.direct_set](#action-stock-direct_set) | [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | D | D | D | D | D | D | human |
| [history.direct_edit](#action-history-direct_edit) | [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | D | D | D | D | D | D | human |
| [event.record_fact](#action-event-record_fact) | [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | C | C | W | W | D | D | human |
| [event.ingest_source](#action-event-ingest_source) | [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | D | D | D | D | D | D | external_mock |
| [policy.edit_publication](#action-policy-edit_publication) | [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031) | C | C | D | D | D | D | human |
| [dispute.request](#action-dispute-request) | [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032) | D | W | W | D | O | C | human |
| [dispute.investigate](#action-dispute-investigate) | [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032) | D | C | W | D | D | D | human |
| [dispute.conclude](#action-dispute-conclude) | [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032) | D | C | C | D | D | D | human |
| [collection.read_public](#action-collection-read_public) | [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033) | P | P | P | P | P | P | human |
| [collection.manage](#action-collection-manage) | [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033) | C | C | D | D | D | D | human |
| [wishlist.manage_own](#action-wishlist-manage_own) | [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034) | D | D | D | D | O | C | human |
| [purchase.propose](#action-purchase-propose) | [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035) | D | W | D | W | D | D | human |
| [purchase.manage](#action-purchase-manage) | [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035) | C | C | D | D | D | D | human |
| [purchase.read_receipts](#action-purchase-read_receipts) | [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035) | C | W | D | W | D | D | human |
| [stock.alert_configure](#action-stock-alert_configure) | [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036) | C | C | D | D | D | D | human |
| [stock.alert_read](#action-stock-alert_read) | [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036) | C | W | D | W | D | D | human |
| [report.view_drilldown](#action-report-view_drilldown) | [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027) | C | W | C | D | D | D | human |
| [report.calculate_snapshot](#action-report-calculate_snapshot) | [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037) | D | D | D | D | D | D | system |
| [dashboard.view](#action-dashboard-view) | [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037) | C | W | D | D | D | D | human |
| [review.read_public](#action-review-read_public) | [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038) | P | P | P | P | P | P | human |
| [review.write_purchased_own](#action-review-write_purchased_own) | [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038) | D | D | D | D | C | D | human |
| [review.moderate](#action-review-moderate) | [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038) | C | C | D | D | D | D | human |
| [notification.configure](#action-notification-configure) | [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039) | C | C | D | D | D | D | human |
| [notification.send_service](#action-notification-send_service) | [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039) | D | D | D | D | D | D | system |
| [notification.read_result](#action-notification-read_result) | [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039) | C | W | W | D | O | D | human |
| [export.request_download](#action-export-request_download) | [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040) | C | C | C | D | D | D | human |
| [audit.read_scope](#action-audit-read_scope) | [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | T | C | D | D | D | D | human |
| [price.stack_preview](#action-price-stack_preview) | [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041) | C | W | W | D | O | C | human |
| [price.stack_commit](#action-price-stack_commit) | [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041) | D | D | D | D | D | D | system |

## Phạm vi đối tượng/field và điều kiện từng hành động

<a id="action-auth-start"></a>
### auth.start

**Dữ liệu logic liên quan:** [UserAccount](DATA_DICTIONARY.md#data-useraccount), [RoleGrant](DATA_DICTIONARY.md#data-rolegrant).

**Object/field scope:** Entry đăng ký/đăng nhập, không trả verifier/role grant nhạy cảm hoặc cho chọn staff role từ client.

**Điều kiện/phân tách trách nhiệm:** Public entry chỉ xác minh danh tính theo thiết kế; tài khoản/phiên/quyền trả về theo nguồn, không grant nhờ request role.

<a id="action-auth-end_own_session"></a>
### auth.end_own_session

**Dữ liệu logic liên quan:** [UserAccount](DATA_DICTIONARY.md#data-useraccount).

**Object/field scope:** Phiên/tài khoản bản thân đã xác thực, không logout hoặc đọc session người khác.

**Điều kiện/phân tách trách nhiệm:** Kết thúc phiên theo cơ chế thiết kế, không log token; tác động server/thu hồi đúng phạm vi, không đổi quyền nghiệp vụ.

<a id="action-account-inspect_scope"></a>
### account.inspect_scope

**Dữ liệu logic liên quan:** [UserAccount](DATA_DICTIONARY.md#data-useraccount), [RoleGrant](DATA_DICTIONARY.md#data-rolegrant).

**Object/field scope:** Admin technical/security scope; Manager staff thuộc quyền; staff/customer chỉ trường account mình được xem.

**Điều kiện/phân tách trách nhiệm:** Không expose verifier/token, không raw grant toàn hệ thống; quyền security không suy được duyệt tiền/kho.

<a id="action-staff-manage_identity"></a>
### staff.manage_identity

**Dữ liệu logic liên quan:** [UserAccount](DATA_DICTIONARY.md#data-useraccount), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Danh tính/trạng thái staff trong phạm vi ủy quyền, không tự thêm người vận hành.

**Điều kiện/phân tách trách nhiệm:** Tạo/khóa/sửa có nguồn/version/audit và authority; không tự cấp business capability hoặc giả hai account là hai reviewer.

<a id="action-role-manage_grant"></a>
### role.manage_grant

**Dữ liệu logic liên quan:** [RoleGrant](DATA_DICTIONARY.md#data-rolegrant), [UserAccount](DATA_DICTIONARY.md#data-useraccount), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Chỉ6 role gốc và capability/scope đã được quyết định, ORD là subset Sales.

**Điều kiện/phân tách trách nhiệm:** Không self-elevate/mặc định Admin được quyền kinh doanh; việc cấp/thu nhạy cảm cần authority/reviewer theo policy OQ-006.

<a id="action-profile-read_scope"></a>
### profile.read_scope

**Dữ liệu logic liên quan:** [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile), [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot).

**Object/field scope:** Khách own; staff hồ sơ liên quan request/đơn được giao; Admin chỉ hỗ trợ có authority/mục đích.

**Điều kiện/phân tách trách nhiệm:** Che field ngoài mục đích; ID/số liên hệ chung không ownership, không raw export hoặc auto-merge.

<a id="action-profile-update_current"></a>
### profile.update_current

**Dữ liệu logic liên quan:** [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile), [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Dữ liệu hiện hành của mình hoặc khách đã xác nhận trong phần việc; snapshot cũ chỉ đọc.

**Điều kiện/phân tách trách nhiệm:** Phải có consent/căn cứ và version; sửa địa chỉ lần này không ghi đè đơn cũ, retention/xóa chưa policy không hard-delete.

<a id="action-profile-confirm_link"></a>
### profile.confirm_link

**Dữ liệu logic liên quan:** [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile), [Order](DATA_DICTIONARY.md#data-order), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Liên kết có bằng chứng giữa chủ thể và đơn; Customer chỉ xác nhận dữ liệu own, không merge hồ sơ staff.

**Điều kiện/phân tách trách nhiệm:** Tên/số chung chưa đủ; kết quả link cuối qua handler có quyền, uncertain giữ riêng/ẩn danh thay bịaID.

<a id="action-catalogue-read_public"></a>
### catalogue.read_public

**Dữ liệu logic liên quan:** [Category](DATA_DICTIONARY.md#data-category), [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku), [MediaAsset](DATA_DICTIONARY.md#data-mediaasset), [SizeGuide](DATA_DICTIONARY.md#data-sizeguide), [Policy](DATA_DICTIONARY.md#data-policy).

**Object/field scope:** Chỉ bản/field công bố như mô tả, giá hiện hành, ảnh/bảng đo có quyền và policy mô phỏng.

**Điều kiện/phân tách trách nhiệm:** Không bản nháp/giá nội bộ/nguồn riêng/PII; xem không giữ hàng/quota hoặc tạo cam kết giá.

<a id="action-catalogue-propose_identity"></a>
### catalogue.propose_identity

**Dữ liệu logic liên quan:** [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku), [SizeGuide](DATA_DICTIONARY.md#data-sizeguide).

**Object/field scope:** Kho góp dữ liệu nhận diện/size có nguồn, không giá/công bố hoặc số tồn; Manager theo phần việc.

**Điều kiện/phân tách trách nhiệm:** Đề nghị/rà đúng SKU khác grant ghi master; thiếu chuẩn OQ-017 giữ kiểm, không gộp mã đã có lịch sử.

<a id="action-catalogue-write_master"></a>
### catalogue.write_master

**Dữ liệu logic liên quan:** [Category](DATA_DICTIONARY.md#data-category), [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku), [MediaAsset](DATA_DICTIONARY.md#data-mediaasset), [SizeGuide](DATA_DICTIONARY.md#data-sizeguide), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Danh mục/mẫu/SKU/giá/bảng đo/asset trong field được ủy quyền, không StockBalance.

**Điều kiện/phân tách trách nhiệm:** Tái kiểm bản/trùng/nguồn quyền; Admin chỉ khi có authority nghiệp vụ riêng, không mặc địnhT đủ.

<a id="action-catalogue-archive"></a>
### catalogue.archive

**Dữ liệu logic liên quan:** [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku), [OrderLine](DATA_DICTIONARY.md#data-orderline), [StockReservation](DATA_DICTIONARY.md#data-stockreservation), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Ngừng bán/hiển thị mới, vẫn nội bộ truy được SKU/đơn/ledger/hậu mãi.

**Điều kiện/phân tách trách nhiệm:** Không xóa/cascade lịch sử hoặc bỏ cam kết; rà nghĩa vụ hiện có và version, ẩn ảnh vi phạm không cần ảnh thay trước.

<a id="action-stock-query_public"></a>
### stock.query_public

**Dữ liệu logic liên quan:** [SKU](DATA_DICTIONARY.md#data-sku), [StockBalance](DATA_DICTIONARY.md#data-stockbalance).

**Object/field scope:** Chỉ output availability/đúng SKU được công khai, không raw Q/R/H/I/source reservations của người khác.

**Điều kiện/phân tách trách nhiệm:** Handler chiếu nguồn đúng mức; P không grant toàn entity StockBalance; query không cam kết, thiếu nguồn không0 giả.

<a id="action-stock-read_operational"></a>
### stock.read_operational

**Dữ liệu logic liên quan:** [SKU](DATA_DICTIONARY.md#data-sku), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [StockReservation](DATA_DICTIONARY.md#data-stockreservation), [StockMovement](DATA_DICTIONARY.md#data-stockmovement).

**Object/field scope:** Kho/Manager đúng nhiệm vụ; Sales chỉ phần cần hứa/soạn đơn được giao, Admin có authority riêng.

**Điều kiện/phân tách trách nhiệm:** Không tự giữ/nhả/set balance hoặc đọc tiền/PII vì quyền xem lượng; lịch sử theo scope nguồn.

<a id="action-request-intake"></a>
### request.intake

**Dữ liệu logic liên quan:** [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nhận request quầy/social trong phạm vi công việc, ghi đủ/thiếu/người nhận và nguồn.

**Điều kiện/phân tách trách nhiệm:** Không mỗi tin nhắn là request, không gộp theo liên hệ; quyền nhận việc không quyền giảm/hoàn/duyệt.

<a id="action-request-update_assigned"></a>
### request.update_assigned

**Dữ liệu logic liên quan:** [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nhân viên request được giao và field/mốc được phép, Manager authority tương ứng.

**Điều kiện/phân tách trách nhiệm:** Version/consent/điều kiện impact giữ, không sửa snapshot/giá nhạy cảm hoặc đóng việc chờ để làm đẹp KPI.

<a id="action-work-read_handoff"></a>
### work.read_handoff

**Dữ liệu logic liên quan:** [WorkItem](DATA_DICTIONARY.md#data-workitem), [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest), [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment).

**Object/field scope:** Chỉ công việc/đối tượng và field cần thiết cho người được giao/được quyền giao nhận.

**Điều kiện/phân tách trách nhiệm:** Người tạo khác người đang xử lý; không tự giao để nâng quyền, queue không biến thành quyền approve tiền/kho.

<a id="action-cart-edit_own"></a>
### cart.edit_own

**Dữ liệu logic liên quan:** [Cart](DATA_DICTIONARY.md#data-cart), [SKU](DATA_DICTIONARY.md#data-sku).

**Object/field scope:** Customer/Guest chỉ giỏ account/session đã xác minh; xóa chỉ dòng nháp own.

**Điều kiện/phân tách trách nhiệm:** Không R/quota, không cascade đơn; merge giỏ/persistence chưa policy không tự gộp, dữ liệu lỗi không mất nội dung an toàn.

<a id="action-checkout-submit"></a>
### checkout.submit

**Dữ liệu logic liên quan:** [Cart](DATA_DICTIONARY.md#data-cart), [Order](DATA_DICTIONARY.md#data-order), [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot), [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [Payment](DATA_DICTIONARY.md#data-payment).

**Object/field scope:** Khách own/cart context, nhân viên hỗ trợ request/đơn được giao; Guest cần ranh giới proof/checkout đã chốt.

**Điều kiện/phân tách trách nhiệm:** Tổng/consent/version/SKU/quota và nguồn tái kiểm, không nhận giá/owner từclient; chưa policy Guest thìC vẫn deny/chờ.

<a id="action-order-create"></a>
### order.create

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot), [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest).

**Object/field scope:** Đúng ý định/request và phạm vi người tạo, Guest conditional theo thiết kế; khách quầy ẩn danh do staff đủ quyền ghi.

**Điều kiện/phân tách trách nhiệm:** Chốt chung SKU/quota/snapshot bằng handler; số đơn không cấp quyền tra; retry/mất ACK tra gốc.

<a id="action-order-read_scope"></a>
### order.read_scope

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot), [Shipment](DATA_DICTIONARY.md#data-shipment).

**Object/field scope:** Customer own; Warehouse chỉ field soạn/giao cần thiết, Sales assigned, Manager domain; Guest proof riêng chưa chốt.

**Điều kiện/phân tách trách nhiệm:** Không raw profile/tiền/refund/đơn khác; địa chỉ giao chỉ theo mục đích, đổi objectID phải deny khi không quyền.

<a id="action-order-change_fields"></a>
### order.change_fields

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot), [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [StockReservation](DATA_DICTIONARY.md#data-stockreservation), [VoucherUsage](DATA_DICTIONARY.md#data-voucherusage), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Field×mốc×impact/bản có quyền; Sales chỉ sửa thường lệ được giao, không tự duyệt giá/tiền.

**Điều kiện/phân tách trách nhiệm:** Bản/handoff/cancel/consent kiểm tại ghi, nhạy cảm cầnC/authority/reviewer; thiếu người hợp lệ giữ chờ.

<a id="action-order-confirm_process"></a>
### order.confirm_process

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Sales/ORD chỉ action/mốc được giao; Manager theo authority, không tất cả chuyểnstate.

**Điều kiện/phân tách trách nhiệm:** Tám state gốc/điều kiện tiền-kho/bản đủ; không tự Completed hoặc thông báo đã thu từ Delivered.

<a id="action-fulfillment-pack"></a>
### fulfillment.pack

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Kho/ORD đúng đơn/kiện/bản/SKU/lượng, chỉ soạn/đóng gói, không quyết định tiền.

**Điều kiện/phân tách trách nhiệm:** Soạn chưa giao/xuất, version/nguồn phải đúng; Sales chỉ subset nhiệm vụ, không mở hết quyền warehouse cho role.

<a id="action-fulfillment-handoff"></a>
### fulfillment.handoff

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Người phụ trách quầy/kiện theo bản/cam kết/tiền, source xác nhận giao thực.

**Điều kiện/phân tách trách nhiệm:** Quyền giao và hủy loại trừ tác động trái nhau tại mốc ghi; unknown có thể đã ra shop, không giao/nhả mù; journal do handler.

<a id="action-order-apply_state"></a>
### order.apply_state

**Dữ liệu logic liên quan:** [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler chỉ áp theo action/nguồn đủ quyền, tách điều kiện đơn/stock/money.

**Điều kiện/phân tách trách nhiệm:** Không client/staff tự set trạng thái qua patch tùy ý; replay/version/cancellation conflict phải kiểm.

<a id="action-cancel-request"></a>
### cancel.request

**Dữ liệu logic liên quan:** [Cancellation](DATA_DICTIONARY.md#data-cancellation), [Order](DATA_DICTIONARY.md#data-order), [WorkItem](DATA_DICTIONARY.md#data-workitem).

**Object/field scope:** Khách own/Guest cóproof conditional, staff đúng đơn được giao, giữ cả từ chối/rút/lý do.

**Điều kiện/phân tách trách nhiệm:** Chỉ request không tự Cancelled/nhả/refund; Guest chưa ownership thì deny, rút không xóa tác động.

<a id="action-cancel-assess_decide"></a>
### cancel.assess_decide

**Dữ liệu logic liên quan:** [Cancellation](DATA_DICTIONARY.md#data-cancellation), [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [WorkItem](DATA_DICTIONARY.md#data-workitem).

**Object/field scope:** Manager/ORD subset có authority mốc/đối tượng và nguồn bàn giao/chặn.

**Điều kiện/phân tách trách nhiệm:** Không phải mọi Sales được approve; trước/sau/bất định tách, thiếu rule/quyền giữC deny/chờ, không suy từ ACK.

<a id="action-cancel-stop_mock"></a>
### cancel.stop_mock

**Dữ liệu logic liên quan:** [Cancellation](DATA_DICTIONARY.md#data-cancellation), [Shipment](DATA_DICTIONARY.md#data-shipment).

**Object/field scope:** Nguồn carrier mock/handler đúng ý định/đơn/kiện, không app role xác nhận thay kết quả carrier.

**Điều kiện/phân tách trách nhiệm:** Tra tác vụ gốc, ACK chưa stop success, nguồn muộn/trái giữ evidence, không gửi chặn lặp mù.

<a id="action-cancel-apply_effect"></a>
### cancel.apply_effect

**Dữ liệu logic liên quan:** [Cancellation](DATA_DICTIONARY.md#data-cancellation), [Order](DATA_DICTIONARY.md#data-order), [StockReservation](DATA_DICTIONARY.md#data-stockreservation), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [VoucherUsage](DATA_DICTIONARY.md#data-voucherusage), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler quyết định đủ nguồn/policy; nhả chỉR chưa xuất, quota restoration theo rule riêng.

**Điều kiện/phân tách trách nhiệm:** Không Q tăng vì nhả hoặc release đã xuất; unknown phải tra chứ không nhân effect.

<a id="action-cash-record_mock"></a>
### cash.record_mock

**Dữ liệu logic liên quan:** [Payment](DATA_DICTIONARY.md#data-payment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nhân viên đủ quyền nhận tiền mặt mock theo đơn/phương thức, số nhận-trả-áp có căn cứ.

**Điều kiện/phân tách trách nhiệm:** 300k nhận-50k trả=250k áp, không tự ghi source thành công bằng input client; journal handler ghi sau kiểm.

<a id="action-cod-record_evidence"></a>
### cod.record_evidence

**Dữ liệu logic liên quan:** [Payment](DATA_DICTIONARY.md#data-payment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Reconciliation](DATA_DICTIONARY.md#data-reconciliation), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** ORD subset/Manager được giao đối chiếu nguồn gross/phí/net/settlement; không mọi Sales.

**Điều kiện/phân tách trách nhiệm:** Không giao=shop nhận COD; chỉ có chứng từ đủ tin mới xác nhận; replay không tạo khoản mới, nguồn chưa rõ giữ pending.

<a id="action-payment-start_online_mock"></a>
### payment.start_online_mock

**Dữ liệu logic liên quan:** [Payment](DATA_DICTIONARY.md#data-payment), [Order](DATA_DICTIONARY.md#data-order).

**Object/field scope:** Người có quyền đơn/intent, Guest proof/phạmvi checkout conditional.

**Điều kiện/phân tách trách nhiệm:** Chỉ khởi tạo/tra nghĩa vụ mock, không tựsuccess; unknown/late phải tra intent gốc trước gửi mới.

<a id="action-payment-ingest_mock"></a>
### payment.ingest_mock

**Dữ liệu logic liên quan:** [Payment](DATA_DICTIONARY.md#data-payment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Order](DATA_DICTIONARY.md#data-order), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nguồn mock/handler được kiểm tin cậy và đối chiếu khoản/amount/event, không returnpage.

**Điều kiện/phân tách trách nhiệm:** Nguồn/ghi nội bộ riêng; cùngkey khácpayload giữ xung đột, không charge/refund mới vì ACK mất.

<a id="action-money-reconcile"></a>
### money.reconcile

**Dữ liệu logic liên quan:** [Reconciliation](DATA_DICTIONARY.md#data-reconciliation), [Payment](DATA_DICTIONARY.md#data-payment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Refund](DATA_DICTIONARY.md#data-refund), [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Manager/ORD subset đúng khoản/đơn/nguồn và field được giao, không quyền toàn bộ tiền theo tên role.

**Điều kiện/phân tách trách nhiệm:** Không sửa source/fee/giao/paid để số khớp, không0 hóa pending; action xác nhận lệch nhạy cảm cần authorityC.

<a id="action-money-apply_event"></a>
### money.apply_event

**Dữ liệu logic liên quan:** [Payment](DATA_DICTIONARY.md#data-payment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Refund](DATA_DICTIONARY.md#data-refund), [Reconciliation](DATA_DICTIONARY.md#data-reconciliation), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler append MoneyEvent từ nguồn/decision hợp lệ và cập nhật projection.

**Điều kiện/phân tách trách nhiệm:** Chống duplicate theo nguồn/loại/ý định, hai khoản thật khác ID cùng amount vẫn giữ; không user mark-paid/refunded.

<a id="action-price-preview"></a>
### price.preview

**Dữ liệu logic liên quan:** [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [Cart](DATA_DICTIONARY.md#data-cart), [SKU](DATA_DICTIONARY.md#data-sku), [Promotion](DATA_DICTIONARY.md#data-promotion), [Coupon](DATA_DICTIONARY.md#data-coupon).

**Object/field scope:** Báo giá/giỏ/request own hoặc phần việc được giao, không quyền sửa rule/cam kết.

**Điều kiện/phân tách trách nhiệm:** Rule đủ/eligibility/nguồn rõ, Guest per-customer quota phải có căn cứ; quote không dùng lượt hoặc giữ SKU, chưa policy không tự cộng.

<a id="action-promotion-configure"></a>
### promotion.configure

**Dữ liệu logic liên quan:** [Promotion](DATA_DICTIONARY.md#data-promotion), [Coupon](DATA_DICTIONARY.md#data-coupon), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Bộ rule/hiệu lực/version được ủy quyền, không price snapshot đơn cũ.

**Điều kiện/phân tách trách nhiệm:** Admin technical không tự kinh doanh; thiếu tương thích/quyền/bản giữ C deny/chờ, không bù tiền tay.

<a id="action-promotion-restore_assess"></a>
### promotion.restore_assess

**Dữ liệu logic liên quan:** [VoucherUsage](DATA_DICTIONARY.md#data-voucherusage), [Promotion](DATA_DICTIONARY.md#data-promotion), [Coupon](DATA_DICTIONARY.md#data-coupon), [Order](DATA_DICTIONARY.md#data-order), [Cancellation](DATA_DICTIONARY.md#data-cancellation), [Refund](DATA_DICTIONARY.md#data-refund), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Xét căn cứ hủy/hoàn và policy khôi phục, không chỉnh counter trực tiếp.

**Điều kiện/phân tách trách nhiệm:** ACK/request/hoàn phần chưa tự đủ lượt; authority/policy/bản và nguồn tác động gốc phải rõ.

<a id="action-promotion-commit_usage"></a>
### promotion.commit_usage

**Dữ liệu logic liên quan:** [VoucherUsage](DATA_DICTIONARY.md#data-voucherusage), [Order](DATA_DICTIONARY.md#data-order), [Promotion](DATA_DICTIONARY.md#data-promotion), [Coupon](DATA_DICTIONARY.md#data-coupon), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler chốt cùng đơn/SKU/quota/snapshot hoặc restoration đủ căn cứ.

**Điều kiện/phân tách trách nhiệm:** Không vượt/quota âm/duplicate, source unknown giữ tra; không app role tự chỉnh usage.

<a id="action-return-request"></a>
### return.request

**Dữ liệu logic liên quan:** [ReturnCase](DATA_DICTIONARY.md#data-returncase), [ReturnLine](DATA_DICTIONARY.md#data-returnline), [Order](DATA_DICTIONARY.md#data-order), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Case đúng đơn/dòng, Customer own/Guest proof conditional, staff được giao tiếp nhận.

**Điều kiện/phân tách trách nhiệm:** Giữ cả từ chối, request không đủ quyền quyết định kho/hoàn; thiếu policy vẫn ghi yêu cầu/việc tiếp không tựapprove.

<a id="action-return-read_scope"></a>
### return.read_scope

**Dữ liệu logic liên quan:** [ReturnCase](DATA_DICTIONARY.md#data-returncase), [ReturnLine](DATA_DICTIONARY.md#data-returnline), [ReceiptLine](DATA_DICTIONARY.md#data-receiptline), [Order](DATA_DICTIONARY.md#data-order), [Exchange](DATA_DICTIONARY.md#data-exchange).

**Object/field scope:** Kho chỉ field kiểm vật lý, khách chỉ case own; Sales assigned, Admin authority hỗ trợ riêng.

**Điều kiện/phân tách trách nhiệm:** Không lộ amount/phê duyệt/PII của case khác, Guest chưa có proof thìC deny; không đọc refund ledger toànstore.

<a id="action-return-inspect_goods"></a>
### return.inspect_goods

**Dữ liệu logic liên quan:** [ReturnLine](DATA_DICTIONARY.md#data-returnline), [Receipt](DATA_DICTIONARY.md#data-receipt), [ReceiptLine](DATA_DICTIONARY.md#data-receiptline), [SKU](DATA_DICTIONARY.md#data-sku), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Kho ghi đếm/kiểm/đạt-lỗi-chờ theo source đã nhận, không eligibility hoàn hay giá.

**Điều kiện/phân tách trách nhiệm:** Cùng source011, nhận vật lý/kiểm tiếp khác retry; ảnh/callback quay về chưa nhận đủ, không tăng Q trực tiếp.

<a id="action-return-assess_eligibility"></a>
### return.assess_eligibility

**Dữ liệu logic liên quan:** [ReturnCase](DATA_DICTIONARY.md#data-returncase), [ReturnLine](DATA_DICTIONARY.md#data-returnline), [Exchange](DATA_DICTIONARY.md#data-exchange), [Refund](DATA_DICTIONARY.md#data-refund), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Chỉ người đủ authority xét policy/lựa chọn/thẩm quyền, không account giả độc lập.

**Điều kiện/phân tách trách nhiệm:** Lỗi không đồng nghĩa mất quyền hoàn hoặc bán lại; consent không thay eligibility/quyền, thiếu rule giữchờ.

<a id="action-exchange-record_choice"></a>
### exchange.record_choice

**Dữ liệu logic liên quan:** [Exchange](DATA_DICTIONARY.md#data-exchange), [ReturnCase](DATA_DICTIONARY.md#data-returncase), [ReturnLine](DATA_DICTIONARY.md#data-returnline), [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [Order](DATA_DICTIONARY.md#data-order).

**Object/field scope:** Khách xác nhận lựa chọn own, Sales ghi consent/phương án theo scope, Manager authority; chưa tự áp kho/tiền.

**Điều kiện/phân tách trách nhiệm:** Fullscope021, không core button giả. Hết size không tự đổi; giá/chênh/nguồn/phiên bản rõ, cam kết thay phải qua handler.

<a id="action-exchange-apply_effect"></a>
### exchange.apply_effect

**Dữ liệu logic liên quan:** [Exchange](DATA_DICTIONARY.md#data-exchange), [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [StockReservation](DATA_DICTIONARY.md#data-stockreservation), [VoucherUsage](DATA_DICTIONARY.md#data-voucherusage), [Payment](DATA_DICTIONARY.md#data-payment), [Refund](DATA_DICTIONARY.md#data-refund), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler theo quyết định/consent đủ nguồn, SKU thay được kiểm/giữ tại điểm chung.

**Điều kiện/phân tách trách nhiệm:** Từng effect cũ-mới và tiền trace riêng, unknown không áp lại hoặc nhập hàng trả hai lần.

<a id="action-refund-request"></a>
### refund.request

**Dữ liệu logic liên quan:** [Refund](DATA_DICTIONARY.md#data-refund), [Payment](DATA_DICTIONARY.md#data-payment), [ReturnCase](DATA_DICTIONARY.md#data-returncase), [Cancellation](DATA_DICTIONARY.md#data-cancellation), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Chỉ đề nghị/ghi lý do và nguồn khoản own/được giao, không kết luận đã hoàn.

**Điều kiện/phân tách trách nhiệm:** Request/approve/execute riêng; Guest chưa có proof thìdeny, Sales/ORD không duyệt/thực hiện refund từ quyền ghi case.

<a id="action-refund-approve"></a>
### refund.approve

**Dữ liệu logic liên quan:** [Refund](DATA_DICTIONARY.md#data-refund), [Payment](DATA_DICTIONARY.md#data-payment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Người có authority/hạn mức/policy đúng đối tượng, independent reviewer nếu được yêu cầu.

**Điều kiện/phân tách trách nhiệm:** Trần thu confirmed−refund confirmed−nghĩa vụ pending, kiểm tại nhận thực hiện; thiếu reviewer/ủy quyền giữC deny/chờ.

<a id="action-refund-execute_mock"></a>
### refund.execute_mock

**Dữ liệu logic liên quan:** [Refund](DATA_DICTIONARY.md#data-refund), [Payment](DATA_DICTIONARY.md#data-payment), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Khởi tạo/tra thực hiện mock theo quyết định hợp lệ, không tự ghi event hoàn thành công.

**Điều kiện/phân tách trách nhiệm:** Tái kiểm quyền/bản/trần/intent, pending giữ nghĩa vụ, nguồn success/ghi nội bộunknown reconcile gốc; không app role sửa ledger.

<a id="action-refund-ingest_mock"></a>
### refund.ingest_mock

**Dữ liệu logic liên quan:** [Refund](DATA_DICTIONARY.md#data-refund), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Payment](DATA_DICTIONARY.md#data-payment), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nguồn mock/handler đúng khoản/intent/event, không Customer/Staff gửi success.

**Điều kiện/phân tách trách nhiệm:** Tách sourceconfirmed và internalposting, hai khoản thật khác ID giữ riêng; replay không hoàn lại.

<a id="action-receipt-record_count"></a>
### receipt.record_count

**Dữ liệu logic liên quan:** [Receipt](DATA_DICTIONARY.md#data-receipt), [ReceiptLine](DATA_DICTIONARY.md#data-receiptline), [SKU](DATA_DICTIONARY.md#data-sku), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Kho ghi lần nhận thực/đếm/phân loại/chứng từ, không approve thừa/điều chỉnh ngoài quyền.

**Điều kiện/phân tách trách nhiệm:** Chưađịnhdanh giữ cách ly, không gán gần giống/copy phiếu; trả hàng dùng sourcecase chung, không tựset balance.

<a id="action-receipt-accept_qualified"></a>
### receipt.accept_qualified

**Dữ liệu logic liên quan:** [Receipt](DATA_DICTIONARY.md#data-receipt), [ReceiptLine](DATA_DICTIONARY.md#data-receiptline), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Chỉ phần nhận/kiểm đủ quyền/policy, Warehouse C theo ủy quyền phần thông thường đã chốt, ngoại lệ không tựaccept.

**Điều kiện/phân tách trách nhiệm:** Phần đạt/cáchly/thiếu-thừa tách, handler ghi nguồn/movement; nhận đợt mới khác retry, H→Q kiểm sau không nhập lại.

<a id="action-inventory-record_count"></a>
### inventory.record_count

**Dữ liệu logic liên quan:** [StockCount](DATA_DICTIONARY.md#data-stockcount), [SKU](DATA_DICTIONARY.md#data-sku), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Ghi số kiểm thực/loại lượng/mốc/phạm vi được giao; chỉ đọc sổ để so.

**Điều kiện/phân tách trách nhiệm:** Không ghi tổng mới để khớp, chênh tạo đề nghị riêng; nguồn thiếu không giả0.

<a id="action-inventory-adjust_request"></a>
### inventory.adjust_request

**Dữ liệu logic liên quan:** [StockCount](DATA_DICTIONARY.md#data-stockcount), [Adjustment](DATA_DICTIONARY.md#data-adjustment), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Manager/Kho đề nghị có chứng cứ/lý do theo SKU/loại tác động.

**Điều kiện/phân tách trách nhiệm:** Đề nghị không approve/apply, version/scope cần rõ; không lách bằng tạo phiếu nhận giả.

<a id="action-inventory-adjust_approve"></a>
### inventory.adjust_approve

**Dữ liệu logic liên quan:** [Adjustment](DATA_DICTIONARY.md#data-adjustment), [StockCount](DATA_DICTIONARY.md#data-stockcount), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Authority/hạn mức/reviewer phù hợp, owner hai account không độc lập.

**Điều kiện/phân tách trách nhiệm:** OQ-006/010 chưa baseline thì C deny/chờ, không Warehouse tự duyệt chỉ vì là người đếm.

<a id="action-inventory-adjust_apply"></a>
### inventory.adjust_apply

**Dữ liệu logic liên quan:** [Adjustment](DATA_DICTIONARY.md#data-adjustment), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Người được giao áp quyết định đã duyệt/bản còn hợp lệ, handler tạo journal/projection.

**Điều kiện/phân tách trách nhiệm:** Không tự chọn lượng/lý do khác hoặc self-approve; đã ghi chưa rõ tra operation gốc, không bù thêm mù.

<a id="action-stock-append_movement"></a>
### stock.append_movement

**Dữ liệu logic liên quan:** [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [StockReservation](DATA_DICTIONARY.md#data-stockreservation), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler của action đủ quyền/source; append duy nhất theo loại/ý định.

**Điều kiện/phân tách trách nhiệm:** Không xóa/sửa history, correction bằng effect đối ứng đủ căn cứ; nhả chưa xuất không tăngQ.

<a id="action-stock-direct_set"></a>
### stock.direct_set

**Dữ liệu logic liên quan:** [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [StockMovement](DATA_DICTIONARY.md#data-stockmovement).

**Object/field scope:** Không role có quyền set Q/R/H/I hoặc ghi đè journal qua UI/API tự do.

**Điều kiện/phân tách trách nhiệm:** Chỉ nghiệp vụ nhận/kiểm/dành/nhả/xuất/điều chỉnh đủ quyền gọi handler, không endpoint set total.

<a id="action-history-direct_edit"></a>
### history.direct_edit

**Dữ liệu logic liên quan:** [Audit](DATA_DICTIONARY.md#data-audit), [StockMovement](DATA_DICTIONARY.md#data-stockmovement), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent).

**Object/field scope:** Không sửa/xóa lịch sử audit/stock/money, kể cả Admin/Manager.

**Điều kiện/phân tách trách nhiệm:** Sai sót xử lý case/nguồn/đối ứng có quyền và trace, không overwrite để retry/cân tổng hoặc giả đã chốt.

<a id="action-event-record_fact"></a>
### event.record_fact

**Dữ liệu logic liên quan:** [Audit](DATA_DICTIONARY.md#data-audit), [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest), [WorkItem](DATA_DICTIONARY.md#data-workitem).

**Object/field scope:** Chỉ mốc/nguồn sự kiện của phần việc đúng quyền, không cập nhật giá/tiền hoặc timeline người khác.

**Điều kiện/phân tách trách nhiệm:** Occurred khác recorded; thiếu occurred giữ missing, bổ sung có lý do/version/audit không đè nguồn quá khứ.

<a id="action-event-ingest_source"></a>
### event.ingest_source

**Dữ liệu logic liên quan:** [Audit](DATA_DICTIONARY.md#data-audit), [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent).

**Object/field scope:** Handler nhận mock/systemsource đã kiểm phạmvi/event/bản, không role trực tiếp chọn confirmed outcome.

**Điều kiện/phân tách trách nhiệm:** Nguồn muộn/lặp/trái thứ tự giữ evidence, không đổi occurred cho khớp kỳ/tiền.

<a id="action-policy-edit_publication"></a>
### policy.edit_publication

**Dữ liệu logic liên quan:** [Policy](DATA_DICTIONARY.md#data-policy), [MediaAsset](DATA_DICTIONARY.md#data-mediaasset), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nội dung policy/liên hệ/giới thiệu đã đủ authority/nguồn, không PII thật.

**Điều kiện/phân tách trách nhiệm:** Không tự7/30ngày/fees/SLA, bản mới không sửa snapshot nghĩa vụ cũ; Guest/staff chỉ đọc không publish.

<a id="action-dispute-request"></a>
### dispute.request

**Dữ liệu logic liên quan:** [DeliveryDispute](DATA_DICTIONARY.md#data-deliverydispute), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Shipment](DATA_DICTIONARY.md#data-shipment), [Order](DATA_DICTIONARY.md#data-order), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Khách own/Guest proof conditional hoặc staff được giao nhận phản ánh.

**Điều kiện/phân tách trách nhiệm:** Giữ cả carrier báo giao và khách chưa nhận, không tự refund/hủy/kho hoặc tiết lộ địa chỉ người khác.

<a id="action-dispute-investigate"></a>
### dispute.investigate

**Dữ liệu logic liên quan:** [DeliveryDispute](DATA_DICTIONARY.md#data-deliverydispute), [Shipment](DATA_DICTIONARY.md#data-shipment), [Order](DATA_DICTIONARY.md#data-order), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** ORD/Manager theo case được giao/field cần thiết; không tự kết luận bởi quyền đọc.

**Điều kiện/phân tách trách nhiệm:** Chứng cứ/mốc/nguồn giữ hai phía, có người/bước tiếp; kết luận nhạy cảm cần authority riêng.

<a id="action-dispute-conclude"></a>
### dispute.conclude

**Dữ liệu logic liên quan:** [DeliveryDispute](DATA_DICTIONARY.md#data-deliverydispute), [WorkItem](DATA_DICTIONARY.md#data-workitem), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Manager/ORD subset khi có authority policyđã chốt, không mọi Sales.

**Điều kiện/phân tách trách nhiệm:** Kết luận đủ quyền/nguồn không tự thực hiện refund/stock/change history, action khác xét riêng.

<a id="action-collection-read_public"></a>
### collection.read_public

**Dữ liệu logic liên quan:** [Collection](DATA_DICTIONARY.md#data-collection), [MediaAsset](DATA_DICTIONARY.md#data-mediaasset), [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku).

**Object/field scope:** Chỉ collection/media/thứ tự được công bố và quyền asset đủ.

**Điều kiện/phân tách trách nhiệm:** Không lộ bản nháp/credit riêng, membership không hứa tồn/quota/giá chốt.

<a id="action-collection-manage"></a>
### collection.manage

**Dữ liệu logic liên quan:** [Collection](DATA_DICTIONARY.md#data-collection), [MediaAsset](DATA_DICTIONARY.md#data-mediaasset), [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Biên tập/thứ tự/membership/publication với authority nghiệp vụ.

**Điều kiện/phân tách trách nhiệm:** Fullscope033, bỏ membership/ẩn asset không xóa Product/SKU/đơn/history, version/quyền nguồn phải rõ.

<a id="action-wishlist-manage_own"></a>
### wishlist.manage_own

**Dữ liệu logic liên quan:** [Wishlist](DATA_DICTIONARY.md#data-wishlist), [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku), [UserAccount](DATA_DICTIONARY.md#data-useraccount).

**Object/field scope:** Customer own list; Guest persistent/merge chỉC khi thiết kế/proof cho phép, chưa chốt deny.

**Điều kiện/phân tách trách nhiệm:** Không tạoR/quota/giá hứa; D chỉ mục own chưa giao dịch, không cascade đơn/history.

<a id="action-purchase-propose"></a>
### purchase.propose

**Dữ liệu logic liên quan:** [Supplier](DATA_DICTIONARY.md#data-supplier), [PurchaseOrder](DATA_DICTIONARY.md#data-purchaseorder), [SKU](DATA_DICTIONARY.md#data-sku), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Nguồn NCC/PO/dòng cần bổ sung theo scope, Kho/Manager đề nghị chứ không duyệt mọi mua.

**Điều kiện/phân tách trách nhiệm:** Fullscope035, nguồn/quantities có căn cứ; tạo đề nghị PO không tăng A hoặc tự mua.

<a id="action-purchase-manage"></a>
### purchase.manage

**Dữ liệu logic liên quan:** [Supplier](DATA_DICTIONARY.md#data-supplier), [PurchaseOrder](DATA_DICTIONARY.md#data-purchaseorder), [Receipt](DATA_DICTIONARY.md#data-receipt), [ReceiptLine](DATA_DICTIONARY.md#data-receiptline), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Authority NCC/PO/điều kiện mua/bản; giá/contact NCC theo field mục đích.

**Điều kiện/phân tách trách nhiệm:** Không kỹ thuật Admin tự mua, PO chưa nhận khôngA; nhận đủ vật lý chưa đóng claim lỗi.

<a id="action-purchase-read_receipts"></a>
### purchase.read_receipts

**Dữ liệu logic liên quan:** [PurchaseOrder](DATA_DICTIONARY.md#data-purchaseorder), [Receipt](DATA_DICTIONARY.md#data-receipt), [ReceiptLine](DATA_DICTIONARY.md#data-receiptline), [SKU](DATA_DICTIONARY.md#data-sku).

**Object/field scope:** Kho cần lượng/đợt/chứng từ nhận, không mặc định giá/contact NCC ngoài scope.

**Điều kiện/phân tách trách nhiệm:** Đợt mới khác replay, nguồn thiếu-thừa/lỗi giữ riêng; đọcPO không quyền approve/accept thừa.

<a id="action-stock-alert_configure"></a>
### stock.alert_configure

**Dữ liệu logic liên quan:** [StockAlert](DATA_DICTIONARY.md#data-stockalert), [SKU](DATA_DICTIONARY.md#data-sku), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Ngưỡng/theo SKU/loại lượng/người nhận theo authority và policy.

**Điều kiện/phân tách trách nhiệm:** OQ-008/017 chưa chốt không tự ngưỡng; không autoPO/AI, nguồn chưa rõ không giả0.

<a id="action-stock-alert_read"></a>
### stock.alert_read

**Dữ liệu logic liên quan:** [StockAlert](DATA_DICTIONARY.md#data-stockalert), [SKU](DATA_DICTIONARY.md#data-sku), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [PurchaseOrder](DATA_DICTIONARY.md#data-purchaseorder), [WorkItem](DATA_DICTIONARY.md#data-workitem).

**Object/field scope:** Manager/Kho phạmvi cần rà lượng/coverage, không khách đọc lượng kho nội bộ.

**Điều kiện/phân tách trách nhiệm:** Fullscope036, phân biệt R/H/I, repeated condition không spam/tạo PO.

<a id="action-report-view_drilldown"></a>
### report.view_drilldown

**Dữ liệu logic liên quan:** [Report](DATA_DICTIONARY.md#data-report), [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Refund](DATA_DICTIONARY.md#data-refund), [Reconciliation](DATA_DICTIONARY.md#data-reconciliation).

**Object/field scope:** Manager domain, ORD subset khi được cấp report scope từng nguồn; Admin cần business authority, không raw PII export.

**Điều kiện/phân tách trách nhiệm:** Công thức/filter/grain/as-of/coverage rõ, thiếu vẫn nhãn nháp/giới hạn nếu được phép; view không grant export.

<a id="action-report-calculate_snapshot"></a>
### report.calculate_snapshot

**Dữ liệu logic liên quan:** [Report](DATA_DICTIONARY.md#data-report), [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent), [Refund](DATA_DICTIONARY.md#data-refund), [StockBalance](DATA_DICTIONARY.md#data-stockbalance), [Reconciliation](DATA_DICTIONARY.md#data-reconciliation).

**Object/field scope:** Handler tổng hợp theo source/definition/filter và quyền người yêu cầu.

**Điều kiện/phân tách trách nhiệm:** Không nhân join/duplicate hoặc dùng kiến thức tương lai, missing/pending khác0, không sửa nguồn để khớp.

<a id="action-dashboard-view"></a>
### dashboard.view

**Dữ liệu logic liên quan:** [Report](DATA_DICTIONARY.md#data-report), [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [StockBalance](DATA_DICTIONARY.md#data-stockbalance).

**Object/field scope:** Manager/authority có đúngmetric/phạmvi fullscope, chỉ data/field cần thiết.

**Điều kiện/phân tách trách nhiệm:** Tái dùng định nghĩa027, chưa metric thì không tạo giả chart/top SKU, không coi fixture là actual/KPI.

<a id="action-review-read_public"></a>
### review.read_public

**Dữ liệu logic liên quan:** [Review](DATA_DICTIONARY.md#data-review), [Product](DATA_DICTIONARY.md#data-product), [SKU](DATA_DICTIONARY.md#data-sku).

**Object/field scope:** Chỉ nội dung đánh giá đã được phép công bố/identity hiển thị theo policy.

**Điều kiện/phân tách trách nhiệm:** Không reviewer PII/nguồn mua riêng, không nhận verified purchase giả; public read không write.

<a id="action-review-write_purchased_own"></a>
### review.write_purchased_own

**Dữ liệu logic liên quan:** [Review](DATA_DICTIONARY.md#data-review), [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [UserAccount](DATA_DICTIONARY.md#data-useraccount), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Customer own đủ eligibility mua theo OQ-024; khôngrole staff tự viết thay/Guest đoán đơn.

**Điều kiện/phân tách trách nhiệm:** Fullscope038, rule chưa chốt C deny/chờ; sửa/ẩn/phạmvi review cóversion/lý do, không hủy lịch sử.

<a id="action-review-moderate"></a>
### review.moderate

**Dữ liệu logic liên quan:** [Review](DATA_DICTIONARY.md#data-review), [OrderLine](DATA_DICTIONARY.md#data-orderline), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Authority kiểm duyệt với lý do/field/mốc theo policy.

**Điều kiện/phân tách trách nhiệm:** Không xóa review xấu làm đẹp điểm, không đổi chứng cứ đã mua hoặc hard-delete lịch sử; OQ-024 còn mở.

<a id="action-notification-configure"></a>
### notification.configure

**Dữ liệu logic liên quan:** [Notification](DATA_DICTIONARY.md#data-notification), [Policy](DATA_DICTIONARY.md#data-policy), [UserAccount](DATA_DICTIONARY.md#data-useraccount), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Chỉ sự kiện/kênh/nội dung/người nhận được chọn trong thiết kế.

**Điều kiện/phân tách trách nhiệm:** FR-039 conditional chưa chọn thì không gửi/dịch vụ trả phí; authority business/consent và technical setup riêng.

<a id="action-notification-send_service"></a>
### notification.send_service

**Dữ liệu logic liên quan:** [Notification](DATA_DICTIONARY.md#data-notification), [Order](DATA_DICTIONARY.md#data-order), [Shipment](DATA_DICTIONARY.md#data-shipment), [ReturnCase](DATA_DICTIONARY.md#data-returncase), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler đúng event/recipient/purpose/consent và kênh được chọn; nguồn mock nếu dùng mock.

**Điều kiện/phân tách trách nhiệm:** Idempotent theo ý định, timeout tra trước; gửi thành công không đổi đơn thànhDelivered/Paid.

<a id="action-notification-read_result"></a>
### notification.read_result

**Dữ liệu logic liên quan:** [Notification](DATA_DICTIONARY.md#data-notification), [Order](DATA_DICTIONARY.md#data-order), [UserAccount](DATA_DICTIONARY.md#data-useraccount).

**Object/field scope:** Khách own thông báo nội dung tối thiểu; staff phần việc được giao, không toàn bộ recipient PII.

**Điều kiện/phân tách trách nhiệm:** Delivery result khác khách đọc/giao/thu; chưa được chọn không xuất hiện chức năng/thông báo giả.

<a id="action-export-request_download"></a>
### export.request_download

**Dữ liệu logic liên quan:** [Export](DATA_DICTIONARY.md#data-export), [Report](DATA_DICTIONARY.md#data-report), [UserAccount](DATA_DICTIONARY.md#data-useraccount), [RoleGrant](DATA_DICTIONARY.md#data-rolegrant), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Export grant riêng/phạmvi/field/kỳ/purpose, ORD subset C không mặc định mọi Sales.

**Điều kiện/phân tách trách nhiệm:** Tái kiểm lúc tạo và tải, revoke chặn; file tổng/filter/definition/coverage khớp và text safe, không link public PII hoặc file rỗng success.

<a id="action-audit-read_scope"></a>
### audit.read_scope

**Dữ liệu logic liên quan:** [Audit](DATA_DICTIONARY.md#data-audit), [StockMovement](DATA_DICTIONARY.md#data-stockmovement).

**Object/field scope:** Admin chỉ security/identity field scope, Manager đúng domain thao tác nghiệp vụ có authority.

**Điều kiện/phân tách trách nhiệm:** Không secret/raw PII/toàn audit by role, đọc không U/D, staff xem lịch sử own qua action đơn/case chứ không log thô.

<a id="action-price-stack_preview"></a>
### price.stack_preview

**Dữ liệu logic liên quan:** [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [Promotion](DATA_DICTIONARY.md#data-promotion), [Coupon](DATA_DICTIONARY.md#data-coupon), [OrderLine](DATA_DICTIONARY.md#data-orderline), [Refund](DATA_DICTIONARY.md#data-refund).

**Object/field scope:** Fullscope041, own/assignedcart/đơn theo quyền, Guest đủ eligibility khi policy cho phép.

**Điều kiện/phân tách trách nhiệm:** Bảng tổ hợp/thứ tự/basis/cap/phân bổ đã đủ; thiếu không tự cộng mọi mã, core một mã giữ nguyên.

<a id="action-price-stack_commit"></a>
### price.stack_commit

**Dữ liệu logic liên quan:** [PriceDecision](DATA_DICTIONARY.md#data-pricedecision), [VoucherUsage](DATA_DICTIONARY.md#data-voucherusage), [Order](DATA_DICTIONARY.md#data-order), [OrderLine](DATA_DICTIONARY.md#data-orderline), [Refund](DATA_DICTIONARY.md#data-refund), [Audit](DATA_DICTIONARY.md#data-audit).

**Object/field scope:** Handler từ consent/quyết định đủ quyền/rule/version, cùng điểm chốt đơn/SKU/quota.

**Điều kiện/phân tách trách nhiệm:** Không âm/vượt giảm, refund/restoration theo snapshot/phân bổ/source, retry/unknown không tạo effect mới.

## Kiểm quyền cần thiết khi có sản phẩm (chưa chạy)

- Mỗi action được chọn phải có positive/negative theo role, object của mình/người khác, field nhạy cảm, bản cũ/mốc khác/quyền vừa bị thu; giữ coverage kể cả D. Deny không lộ dữ liệu qua thông báo lỗi hoặc object ID đoán được.
- Customer/Guest đổi ID order/cart/case/profile/export không được nâng quyền; Guest proof/checkout/persistence chưa rule thì C vẫn deny/chờ thiết kế. Quầy ẩn danh không bịa account/ID để né quota hoặc đẹp KPI.
- Sales/ORD gửi case/đề nghị refund không approve/execute; Warehouse đếm/nhận/kiểm không tự approve adjustment/hoàn hoặc set tồn. Manager/Admin ô C phải có nguồn quyền và reviewer theo policy, không test bằng cùng người hai account rồi gọi independent.
- Hủy và giao cùng bản phải loại trừ tác động trái nhau; quyền được cấp lúc đọc không bảo đảm lúc ghi vẫn hợp lệ. Source/ACK/intent không được sửa thành kết quả chỉ để qua permission check.
- Report và export riêng action/field/mục đích: quyền xem không tự quyền tải; kiểm lại lúc tải, không link public PII. Credential verifier/token không ở response/log/export, audit chỉ dữ liệu cần thiết.
- Không action direct-edit Audit/MoneyEvent/StockMovement hoặc set balance. Reconcile/correction có operation mới/nguồn/lý do/ủy quyền, không xóa lịch sử để retry.

Đây là yêu cầu kiểm dự kiến/ma trận Draft, không Passed bảo mật/permission/transaction/UAT. Policy/quota/refund/hạn mức/retention/purpose/maker-checker còn OQ như nguồn. Gate8/code và các phần API/DB/UC/AC/TC chi tiết chưa thực hiện; không tự mở bước 04.03.
