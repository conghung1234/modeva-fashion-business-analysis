# MODEVA — Use Case Register và quy ước đặc tả

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-009 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / trạng thái | P04-03 / Draft/Proposed, mô phỏng phục vụ học tập |
| Đã đặc tả trong nhóm hiện tại | 13/13 UC; không phải toàn Phase4 |

**Mô phỏng phục vụ học tập.** Đọc [ID conventions](../ID_CONVENTIONS.md), [SRS](../SRS.md), [FRD](../FRD.md), [quyền](../ROLE_PERMISSION_MATRIX.md), [data](../DATA_DICTIONARY.md) và process theo từng UC. Catalogue80 ID/priority/status/release/OQ không bị sửa để khớp UC. Nguồn chuẩn đặc tả là [use-cases.json](../use-cases.json); [pipeline](../../../scripts/use_case_pipeline.py) sinh/kiểm index và UC, không ứng dụng.

## Ranh giới và quy ước

- UC là mục tiêu actor, không một UC cho mỗi nút/API/bước kỹ thuật. Khám phá danh mục/chính sách (không cần truy vấn cụ thể) khác tìm kiếm/lọc có chủ đích; cả hai tái dùng FR-002, không cộng thành2 FR. Đăng xuất có mục tiêu chấm dứt quyền phiên, không thay thu hồi mọi phiên khi chưa có policy.
- Mỗi UC đủ16 trường Phase4, có main, alternative/exception gắn bước và điểm tiếp tục/kết thúc; postcondition tách success/minimal. Các nhánh giả định policy đã đủ không phải policy đã được duyệt.
- Business Rules và Gherkin được viết đầy đủ tại mỗi UC. BRL/AC toàn cục còn **Planned** ở phần sau; nhãn R cục bộ/scenario UC không được tính vào30 BRL/40 US/100 TC. Khi lập catalogue chính thức phải deduplicate/cấp ID và nối lại UC, không mất mệnh đề đang có.
- Priority lấy từ FR, không suy từ UC numbering; Parent_Requirements suy SHR/BR, BO theo CSV; giữ source gốc. US/Screen/API/TC/RTM Excel/Implementation chi tiết Planned; product Test Result Not Run.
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

Các UC kho/sản phẩm/vận hành đơn/hủy/đổi trả/khuyến mãi quản trị/báo cáo/phân quyền/POS và fullscope còn Planned cho P04-04 khi được giao; chưa cấp định nghĩa UC-014 trở đi. Diagram chỉ phản ánh nhóm đã đặc tả, chưa toàn hệ thống/25 UC. Không code trước gate Phase8.

[Sơ đồ tổng quan MODEVA](../../../diagrams/uml/use-cases.svg), [bản chi tiết13 UC](../../../diagrams/uml/use-cases-details.svg), [nguồn UML chỉnh sửa](../../../diagrams/uml/use-cases.puml) và [hướng dẫn/phạm vi kiểm](../../../diagrams/uml/README.md). Bản tổng quan có mục tiêu Planned, không tăng số UC đã đặc tả. Bản chi tiết có hai view cùng hệ thống; lặp hình một UC không tạo thêm định nghĩa.
