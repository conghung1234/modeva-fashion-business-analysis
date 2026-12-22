# MODEVA — Use Case Register và quy ước đặc tả

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-009 |
| Version / ngày | 0.2 / 2026-12-20 |
| Phần / trạng thái | bước 04.03/04 / Draft/Proposed, mô phỏng phục vụ học tập |
| Đã đặc tả | 27/27 UC theo phạm vi ưu tiên thiết kế core; không phải toàn Phase4 |

**Mô phỏng phục vụ học tập.** Đọc [ID conventions](../ID_CONVENTIONS.md), [SRS](../SRS.md), [FRD](../FRD.md), [quyền](../ROLE_PERMISSION_MATRIX.md), [data](../DATA_DICTIONARY.md) và process theo từng UC. Catalogue80 ID/priority/status/release/OQ không bị sửa để khớp UC. Nguồn chuẩn đặc tả là [use-cases.json](../use-cases.json); [pipeline](../../../scripts/use_case_pipeline.py) sinh/kiểm index và UC, không ứng dụng.

## Ranh giới và quy ước

- UC là mục tiêu actor, không một UC cho mỗi nút/API/bước kỹ thuật. Khám phá danh mục/chính sách (không cần truy vấn cụ thể) khác tìm kiếm/lọc có chủ đích; cả hai tái dùng FR-002, không cộng thành2 FR. Đăng xuất có mục tiêu chấm dứt quyền phiên, không thay thu hồi mọi phiên khi chưa có policy.
- Mỗi UC đủ16 trường Phase4, có main, alternative/exception gắn bước và điểm tiếp tục/kết thúc; postcondition tách success/minimal. Các nhánh giả định policy đã đủ không phải policy đã được duyệt.
- Business Rules và Gherkin được viết đầy đủ tại mỗi UC. BRL canonical đã cấp ở [bước 04.07](../BUSINESS_RULES_CATALOGUE.md); AC đã cấp ở [bước 04.05/06](../ACCEPTANCE_CRITERIA.md), không tự thành test Passed; nhãn R cục bộ/scenario UC không được tính vào30 BRL/40 US/100 TC. bước 04.07 nhóm81 mệnh đề nguồn thành38 BRL; review bước 08 bổ sung UC-015/R4 và BRL-039 cho request, giữ mã nguồn cũ.
- Priority lấy từ FR, không suy từ UC numbering; Parent_Requirements suy SHR/BR, BO theo CSV; giữ source gốc. US khách/vận hành có ở [register bước 04.05/06](../user-stories/README.md); Screen/API/TC Planned; [RTM/Excel bước 04.07](../RTM.md) đã có; Implementation Not Started; product Test Result Not Run.
- 6 app role đúng nguồn, Owner/Admin cùng người; ORD subset Sales Staff, không thêm role hoặc reviewer. System handler ở trong boundary, Payment mock là external actor chứ không role thứ7. Guest khác Customer, không tự kế thừa quyền tài khoản; proof/checkout/quota/persistence/merge còn OQ, C chưa đủ điều kiện thì deny/chờ.
- Giỏ/xem/quote chưa giữ SKU/tiền/quota. Chốt đơn chung SKU/quota/snapshot; query cũ không bảo đảm thắng. Đơn/tiền/tồn/giao/việc chờ tách nhau, không tạo trạng thái đơn thứ9. Không ghi thành công khi kết quả chưa rõ hoặc dùng return page thay nguồn thu.

## Register hiện vật đã có

| ID / mục tiêu | Primary actor | FR trực tiếp | Trạng thái |
|---|---|---|---|
| [UC-001 — Đăng ký tài khoản khách hàng](UC-001.md) | Guest | FR-029 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-002 — Đăng nhập vào phạm vi được cấp](UC-002.md) | Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff | FR-029 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-003 — Đăng xuất phiên hiện tại](UC-003.md) | Customer, Admin, Store Manager, Sales Staff, Warehouse Staff | FR-029 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-004 — Quản lý hồ sơ và địa chỉ hiện hành](UC-004.md) | Customer | FR-005, FR-029 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-005 — Khám phá danh mục và thông tin công bố](UC-005.md) | Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff | FR-002, FR-031 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-006 — Tìm kiếm và thu hẹp sản phẩm](UC-006.md) | Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff | FR-002 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-007 — Xem chi tiết và chọn biến thể](UC-007.md) | Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff | FR-002, FR-003 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-008 — Quản lý giỏ theo SKU](UC-008.md) | Customer, Guest | FR-008 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-009 — Xem báo giá và xét mã ưu đãi core](UC-009.md) | Customer, Guest | FR-017, FR-018 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-010 — Checkout và xác nhận tạo đơn](UC-010.md) | Customer, Guest | FR-006, FR-009, FR-010, FR-012, FR-013, FR-017, FR-018 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-011 — Thanh toán online mô phỏng](UC-011.md) | Customer, Guest | FR-013, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-012 — Xem lịch sử đơn của tài khoản](UC-012.md) | Customer | FR-029, FR-014 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-013 — Theo dõi chi tiết và tiến độ đơn](UC-013.md) | Customer, Guest | FR-014, FR-029, FR-006, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-014 — Quản lý sản phẩm và nội dung công bố](UC-014.md) | Store Manager, Warehouse Staff | FR-001, FR-033, FR-031 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-015 — Tiếp nhận, bàn giao việc và xử lý đơn](UC-015.md) | Sales Staff, Store Manager | FR-004, FR-005, FR-006, FR-007, FR-014, FR-016, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-016 — Chuẩn bị và bàn giao hàng](UC-016.md) | Warehouse Staff, Sales Staff, Store Manager | FR-014, FR-025, FR-028, FR-011 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-017 — Yêu cầu hủy và xác minh kết quả](UC-017.md) | Customer, Guest, Sales Staff, Store Manager | FR-015, FR-010, FR-018 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-018 — Tiếp nhận và xử lý đổi trả](UC-018.md) | Customer, Guest, Sales Staff, Warehouse Staff, Store Manager | FR-020, FR-021 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-019 — Xét duyệt và hoàn tiền mô phỏng](UC-019.md) | Store Manager | FR-022 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-020 — Nhận kho và kiểm nhận hàng](UC-020.md) | Warehouse Staff, Store Manager | FR-023, FR-025, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-021 — Kiểm kê và điều chỉnh tồn có kiểm soát](UC-021.md) | Warehouse Staff, Store Manager | FR-024, FR-025, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-022 — Quản lý khuyến mãi và quy tắc áp dụng](UC-022.md) | Store Manager | FR-019, FR-017, FR-018, FR-041 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-023 — Đối soát giao dịch tiền và COD](UC-023.md) | Store Manager, Sales Staff | FR-026, FR-012, FR-013, FR-022, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-024 — Xem báo cáo, dashboard và xuất dữ liệu](UC-024.md) | Store Manager, Sales Staff | FR-027, FR-037, FR-040 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-025 — Quản trị nhân viên và tập quyền](UC-025.md) | Admin, Store Manager | FR-030 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-026 — Bán hàng tại quầy dùng chung nguồn](UC-026.md) | Sales Staff, Store Manager | FR-011, FR-012, FR-003, FR-006, FR-010, FR-017, FR-018, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |
| [UC-027 — Xử lý phản ánh tranh lệch giao nhận](UC-027.md) | Customer, Guest, Sales Staff, Store Manager | FR-032, FR-028 | Draft/Proposed; implementation Not Started; tests Not Run |

## Phần để sau theo yêu cầu đẩy nhanh tới thiết kế web

Người dùng cho phép bỏ qua phần chưa cần ngay. Chỉ hoãn **UC chi tiết** của5 FR ngoài core dưới đây; catalogue/SRS/FRD/full scope vẫn giữ, không đổi release hoặc tuyên bố đã triển khai. Khi chọn phát hành những chức năng này phải bổ sung UC/AC/design tương ứng trước code.

| FR | Lý do hoãn UC chi tiết |
|---|---|
| [FR-034](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034) | Wishlist ngoài core; không cần để khép luồng bán/đơn/kho/tiền cho thiết kế đầu. |
| [FR-035](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035) | Quản lý NCC/PO đầy đủ ngoài core; core vẫn nhận kho từ chứng từ có nguồn, chưa hứa phần mềm mua hàng. |
| [FR-036](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036) | Cảnh báo tồn thấp ngoài core; core tra/kiểm/đối chiếu lượng vẫn được đặc tả, không tự đặt ngưỡng mua. |
| [FR-038](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038) | Review/kiểm duyệt ngoài core; chưa cần cho giao dịch đầu, không tự hứa đã xác minh người mua. |
| [FR-039](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039) | Thông báo tự động conditional; chưa chọn kênh/consent/provider, không cản trả kết quả trực tiếp trên UI. |

UC-014…027 là nhóm vận hành bước 04.04. Các file chưa được ghi trong register vẫn chưa hoàn thành; chỉ chốt bước 04.04 khi đủ27. BRL-001…039 và AC-001…120 đã cấp, xem liên kết từng UC; các phần thiết kế/TC còn Planned. Không code trước gate Phase8.

[Sơ đồ tổng quan MODEVA](../../../diagrams/uml/use-cases.svg), [bản chi tiết13 UC](../../../diagrams/uml/use-cases-details.svg), [nguồn UML chỉnh sửa](../../../diagrams/uml/use-cases.puml) và [hướng dẫn/phạm vi kiểm](../../../diagrams/uml/README.md). Bản tổng quan có mục tiêu Planned, không tăng số UC đã đặc tả. Bản chi tiết có hai view cùng hệ thống; lặp hình một UC không tạo thêm định nghĩa.
