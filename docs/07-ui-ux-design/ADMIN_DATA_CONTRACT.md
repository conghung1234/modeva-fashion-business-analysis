# MODEVA — Contract thiết kế dữ liệu và quyền

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-142 |
| Phần / trạng thái | bước 07.04 / Design contract Draft-Proposed / MÔ PHỎNG |
| API / Implementation / Product Test | Planned / Not Started / Not Run |

Đối chiếu ở mức thiết kế với [Mongo data model](../06-system-design/mongo-data-model.json), [Permission Matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [UX register](SCREEN_REGISTER.md). API bước 06.05/06 chưa hoàn thành; cột API dưới đây cố ý Planned, chưa kiểm endpoint/DTO/authz thật. Không lấy collection hoặc capability code làm API ID.

## Field / collection / action / scope

| Screen | Collection/shape gốc | Capabilities gốc | API |
|---|---|---|---|
| SCR-025 | skus, inventory, stockMovements, operations | stock.read_operational | Planned |
| SCR-026 | stockDocuments, operations, skus | purchase.read_receipts | Planned |
| SCR-027 | stockDocuments, inventory, stockMovements, operations, auditLogs | receipt.record_count, receipt.accept_qualified, event.record_fact | Planned |
| SCR-028 | returnCases, stockDocuments, inventory, stockMovements, operations | return.inspect_goods, receipt.record_count, receipt.accept_qualified | Planned |
| SCR-029 | stockDocuments, inventory, stockMovements, operations | inventory.record_count, inventory.adjust_request | Planned |
| SCR-030 | stockDocuments, inventory, stockMovements, operations, users, auditLogs | inventory.adjust_request, inventory.adjust_approve, inventory.adjust_apply | Planned |
| SCR-038 | categories, products, skus, policies, auditLogs | catalogue.propose_identity, catalogue.write_master, catalogue.archive, policy.edit_publication | Planned |
| SCR-039 | users, auditLogs, operations | staff.manage_identity, account.inspect_scope | Planned |
| SCR-040 | users, sessions, operations, auditLogs, storeConfig | role.manage_grant, account.inspect_scope | Planned |
| SCR-041 | auditLogs, operations, users | audit.read_scope | Planned |

Các field trong spec khớp đường dẫn thiết kế: inventory.q/r/h/incoming/coverage; stockDocuments.sourceReceiptKey/physicalReceiptRef/lines.* với StockDocLine.expectedQty/receivedQty/goodQty/quarantineQty/countedQty/qAtCount/comparisonVersion/deltaQ; products.media/sizeGuide; skus.code/currentPriceVnd/state; users.state/personKey/identityEvidenceRef/grants/authVersion; auditLogs.action/result/changes/correlationRef. A được suyQ−R, không collection/fieldA riêng.

Label hiển thị account/giờT0-T1/nguồn ảnh/UIdraft là metadata prototype, không tự thêm schema field hoặc collection. Chuẩn identity/unique/qty/permissions cần contract và gate trước code. Guest là context, không RoleGrant trong users;5 role authenticated, editor staff chỉ4 staff roles. Không authHandle/token/verifier trong generated frontend.

Unknown-SKU chỉ giữ bản nháp/căn cứ cách ly vật lý, chưa ánh xạ thành StockDocLine.skuId bắt buộc hoặc ghi inventory. Cần resolve identity và contract trước chuyển dữ liệu thành dòng SKU; không đặt fake ID/gán gần giống để qua schema.

## Role/action reference và phần chờ

| Action | Admin | Store Manager | Sales Staff | Warehouse Staff | Customer | Guest |
|---|---|---|---|---|---|---|
| account.inspect_scope | T | C | O | O | O | D |
| audit.read_scope | T | C | D | D | D | D |
| catalogue.archive | C | C | D | D | D | D |
| catalogue.propose_identity | C | W | D | W | D | D |
| catalogue.write_master | C | C | D | D | D | D |
| event.record_fact | C | C | W | W | D | D |
| history.direct_edit | D | D | D | D | D | D |
| inventory.adjust_apply | D | C | D | C | D | D |
| inventory.adjust_approve | C | C | D | D | D | D |
| inventory.adjust_request | D | W | D | W | D | D |
| inventory.record_count | D | C | D | W | D | D |
| policy.edit_publication | C | C | D | D | D | D |
| purchase.read_receipts | C | W | D | W | D | D |
| receipt.accept_qualified | D | C | D | C | D | D |
| receipt.record_count | D | C | D | W | D | D |
| return.inspect_goods | D | C | D | W | D | D |
| role.manage_grant | T | C | D | D | D | D |
| staff.manage_identity | T | C | D | D | D | D |
| stock.read_operational | C | W | W | W | D | D |

T technical scope, W work scope, O own scope, C condition, D deny. Actor list của screen còn giới hạn thêm; không cứ matrix cóC là Admin được vào workflow nghiệp vụ. C đủ trong scenario chỉ là Given mô phỏng; production còn OQ-006/010/011/017 và server check. Frontend uses allowlist/projection giả lập không security guarantee; dữ liệu JS public vì toànSIM, không triển khai guard này cho dữ liệu thật.

## Giữ phạm vi core và phần chuyển tiếp

| Nội dung prompt gốc | Xử lý trong core |
|---|---|
| Danh mục/mẫu/SKU/ảnh/size guide | SCR-038 có draft/preview theo quyền; full media/collection management FR-033 vẫn hoãn. |
| Kho/nhập/kiểm kê/điều chỉnh/lịch sử | SCR-025…030 đã thiết kế, request/approve/apply có điều kiện. Automatic low-stock alert FR-036 vẫn hoãn, không đặt ngưỡng bịa. |
| Nhà cung cấp/PO | FR-035 full module hoãn. Core chỉ chứng từ giấy/ref/lần nhận; không supplier master, giá/contact hoặc mua hàng đầy đủ. |
| Khách hàng | Own profile SCR-010 đã có bước 07.02; profile.confirm_link/assigned intake SCR-019 thuộc workflow bước 07.05 còn Planned. Không tạo CRUD toàn khách hoặc auto-merge bằng contact. |
| Nhân viên/tập quyền/audit | SCR-039…041 đúng canonical roles.4 accounts mẫu/3 người không thêm headcount; ORD không role thứ7. |
| Xét trả/tiền/báo cáo | SCR-031…037 và vận hành đơn/POS còn Planned ở phần phù hợp; không nhân quyền Kho thành refund approver hoặc biến Admin thành Manager. |

24 OQ và RTM direct-rule gaps/NFR quantitative Blocked giữ nguyên. Không sign-off/gate8 hoặc production conformance. [Tổng quan](ADMIN_DATA.md) · [nguồn](admin-data.json).
