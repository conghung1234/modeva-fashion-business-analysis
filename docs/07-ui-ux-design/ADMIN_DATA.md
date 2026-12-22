# MODEVA — Danh mục, kho, nhân viên và phân quyền

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-131 |
| Phần / trạng thái | bước 07.04 / Designed-Draft-Proposed / MÔ PHỎNG học tập |
| Implementation / Product Test | Not Started / Not Run |

[Mở mockup](../../designs/mockups/admin-data/index.html) · [Wireframe](../../designs/wireframes/admin-data/index.html) · [Gallery/cách dùng](../../designs/mockups/admin-data/README.md) · [Contract field/action/quyền](ADMIN_DATA_CONTRACT.md)

10 core screen có low/high fidelity trong workspace vận hành/kỹ thuật, kế thừa Design System. Cộng bước 07.02/03:30/44 Screen ID có design,14 màn còn Planned; staff-specific views bước 07.03 chưa làm vẫn Planned. Không gọi role picker của công cụ là RBAC đã chạy; không app/API/MongoDB/seed/transaction hoặc deploy.

## Màn hình

| Screen / spec | Default review actor | Phạm vi |
|---|---|---|
| [SCR-025 — Tồn kho & sổ nguồn](screens/SCR-025.md) | Warehouse Staff | Tra lượng theo SKU/mốc và lịch sử nguồn đúng field scope, không trực tiếp sửa số tồn. |
| [SCR-026 — Phiếu nhận hàng](screens/SCR-026.md) | Warehouse Staff | Tìm phiếu/lần nhận theo nguồn và trạng thái, không mở full module nhà cung cấp/PO. |
| [SCR-027 — Kiểm nhận & nhập hàng](screens/SCR-027.md) | Warehouse Staff | Ghi thực nhận/phân loại từ nguồn, preview Q/H/I đủ điều kiện và tra cùng lần nhận; không nhập khống. |
| [SCR-028 — Nhận & kiểm hàng trả](screens/SCR-028.md) | Warehouse Staff | Tách nhận vật lý vàoH và phân loại sau nhận H→Q; kho không duyệt hoặc thực hiện hoàn tiền. |
| [SCR-029 — Kiểm kê theo mốc](screens/SCR-029.md) | Warehouse Staff | Ghi số kiểmQ tạiT0 và đối chiếu movement tớiT1 trước đề nghị, không ép số hiện hành bằng số đếm cũ. |
| [SCR-030 — Đề nghị điều chỉnh](screens/SCR-030.md) | Warehouse Staff | Tách đề nghị, xét và áp điều chỉnh theo người/quyền/bản/nguồn, giữ Q+delta≥R. |
| [SCR-038 — Danh mục & SKU](screens/SCR-038.md) | Store Manager | Quản lý bản nháp danh mục/mẫu/SKU/giá/ảnh/bảng đo đúng field; Kho chỉ đề xuất nhận diện, không ghi giá/công bố/tồn. |
| [SCR-039 — Nhân viên & tài khoản](screens/SCR-039.md) | Admin | Xem/sửa đề xuất identity/trạng thái staff trong phạm vi được cấp, không tạo business authority từ role Admin. |
| [SCR-040 — Tập quyền & phiên](screens/SCR-040.md) | Admin | Xem role/capability/scope và đề xuất cấp/thu theo authority, không chỉnh ma trận chuẩn hoặc quyền nghiệp vụ tùy ý. |
| [SCR-041 — Audit theo phạm vi](screens/SCR-041.md) | Admin | Đọc audit tối thiểu theo domain/purpose, giữ lịch sử bất biến và không lộ secret/PII hoặc nghiệp vụ ngoài scope. |

## Tình huống để trình bày

- Kho: Q12/R5/A7/H2/I8; Sales chỉ2 SKU assigned/availability, không rawQ/R/H/I. Unknown SKU lượng giữ null, không0. Lịch sử có nguồn/mốc thực chưa rõ khác mốc ghi.
- Nhận core: expected10 nhưng căn cứ thực9,8đạt/1lỗi; preview Q8/R0/H1/I1 từ before0/0/0/I10. Tra cùng lần không nhập thêm; đợt mới1 có key riêng →viewQ9/H1/I0. Source đã áp là ca đọc giả lập, không nút ghi inventory.
- Trả: ca độc lập2 món; Q12/R5/H2 →nhậnH4, rồi1đạt chuyểnH→Q13/H3; R5 không nhả lần nữa, không tự hoàn tiền. Carrier-only chưa đủ physical receipt.
- Kiểm kê: T0 bookQ10, kiểm9; known movement+2 tớiT1Q12 →projection11/delta−1, không9−12=−3 hoặc épQ về9. Đề nghị/xét/áp vàQ+delta≥R/reviewer/version đều có giới hạn.
- Catalogue:5 tổ hợp thực trong fixture/2 mẫu; Kho proposal-only, Manager master/giá/publishC cần căn cứ, code có lịch sử readonly; duplicate/missingrights/conflict/retire giữ nguồn và nghĩa vụ cũ.
- Identity/grant/audit: Admin technical khác Manager;4 accounts là tập con3 người, owner2 accounts chung personKey không reviewer độc lập. ORD subset Sales; ma trận readonly, grant pending/empty scope không all. Audit Admin chỉsecurity, ManagerC chỉdomain đúng scope, không rawsecret/edit/delete/export.

## Trace, dữ liệu và kiểm

[Trace CSV](admin-data-trace.csv):30 Screen–AC links/18 AC duy nhất cho6 operations stories (US-021/030/033/034/035/040),28 Partial-UI +2 Deferred-server. Cộng phần khách có78/120 AC có điểm thiết kế có lý do; không78 AC Passed và không đủ toàn bộ40 stories. [Contract](ADMIN_DATA_CONTRACT.md) ghi scope còn lại thay vì giả hoàn tất.

Source: [admin-data.json](admin-data.json), frontend admin-data.js sinh từ fixtures +actors/actions của ux-model/access-policy.10 spec DOC-SPEC-132…141, contract DOC-SPEC-142. Field/collection đối chiếu Mongo bước 06.02; API contracts chưa có giữ Planned, không bịa API ID hoặc kết quả interoperability.

[Browser evidence](../../designs/mockups/admin-data/qa-evidence.json):100 layout,160 common-state,120 role renders và toàn bộ declared domain scenarios cho2 fidelity.60 normal screenshots/3 viewport +các ảnh trạng thái trong evidence; controls/table/dialog/keyboard/validation/role-field/preview thực được kiểm trên Chrome. Không server authorization, dedup, concurrency/transaction, full WCAG hoặc UAT.

Ảnh/font/logo reused [credits bước 07.02](../../designs/mockups/customer-discovery/README.md) và [Design System](../../designs/design-system/ASSET_CREDITS.md), không asset bên ngoài mới. Native source chỉnh sửa/offline; dữ liệu giả, nhập sai cũng không có network/storage/business writes. Dừng bước 07.04; không tự bước 07.05 hoặc API.
