# MODEVA — Use Case Diagram

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-001 |
| Ngày / trạng thái | 2026-12-20 / Draft/Proposed, mô phỏng phục vụ học tập |
| Revision | Theo mẫu Use Case người dùng gửi: một boundary, actor hai bên, oval và association nét liền |

![Tổng quan Use Case MODEVA](use-cases.svg)

[Tổng quan PNG](use-cases.png) · [Nguồn PlantUML](use-cases.puml) · [Chi tiết13 UC SVG](use-cases-details.svg) · [Chi tiết PNG](use-cases-details.png) · [Nguồn chi tiết](use-cases-details.puml) · [13 đặc tả UC](../../docs/04-requirements-specification/use-cases/README.md).

## Phạm vi và ý nghĩa

Bản tổng quan dùng26 mục tiêu mức cao để tham chiếu đủ41 FR hiện có, không tự cấp26 UC canonical. Các nhãn G trong JSON chỉ là khóa layout/trace. **Hiện chỉ UC-001…013 có đặc tả**; các mục tiêu vận hành/fullscope chưa đặc tả vẫn Planned/Conditional. Mục tiêu có một phần được đặc tả không đồng nghĩa mọi tác nhân/nhánh đã hoàn thành.

Một khung MODEVA,6 app role và1 Payment mock. Chỉ nối actor chính để đọc rõ vai trò; quyền public/đăng nhập dùng chung và tác nhân hỗ trợ xem bản chi tiết/matrix, việc thiếu đường trong bản tổng quan không tự là Deny. Bản chi tiết cũ được giữ ở use-cases-details.*:13 UC/43 association, hai view cùng hệ thống và không tính hình lặp thành UC mới.

Admin kỹ thuật chỉ nối quản trị tài khoản/tập quyền và tra audit; không tự quyền kinh doanh. Manager có quyền nghiệp vụ có điều kiện theo matrix. Warehouse kiểm/nhận/đề nghị không tự duyệt adjustment; Sales gửi đề nghị không duyệt/chạy hoàn. Guest/Customer own/public/proof đúng policy; Guest không kế thừa Customer. Payment mock không role thứ7; handler nằm trong hệ thống.

Mỗi oval tổng quan có thể gom các action con: ví dụ Warehouse đề xuất dữ liệu sản phẩm khác Manager ghi master; Warehouse đọc cảnh báo khác cấu hình; phạm vi riêng nằm trong matrix. Các action của một oval không được cấp trọn cho mọi actor nối oval. Ô C chưa đủ policy/authority/reviewer thì deny/chờ. Phần POS, hỗ trợ, hoàn/điều chỉnh giữ nhánh riêng theo quy trình/FRD, không tự baseline policy.

## Mapping mục tiêu tổng quan

| Mục tiêu | FR tham chiếu | Actor chính | Mức đặc tả |
|---|---|---|---|
| Xác thực và quản lý phiên | FR-029, FR-030 | Guest, Customer | Refined |
| Quản lý hồ sơ khách | FR-005, FR-029 | Customer | Mixed |
| Tra cứu và chọn sản phẩm | FR-002, FR-003, FR-031, FR-033, FR-038 | Guest, Customer | Mixed |
| Quản lý giỏ theo SKU | FR-008 | Guest, Customer | Refined |
| Xem giá và xét ưu đãi | FR-017, FR-041 | Guest, Customer, Sales Staff | Mixed |
| Checkout và tạo đơn | FR-006, FR-009, FR-010, FR-018 | Guest, Customer, Sales Staff | Mixed |
| Thanh toán online mock | FR-013 | Guest, Customer, Payment mock | Mixed |
| Xem và theo dõi đơn | FR-014, FR-028, FR-029 | Guest, Customer, Sales Staff | Mixed |
| Yêu cầu hỗ trợ đơn hàng | FR-015, FR-020, FR-021, FR-022, FR-032 | Guest, Customer, Sales Staff | Planned |
| Quản lý yêu thích | FR-034 | Guest, Customer | Planned |
| Đánh giá sản phẩm đã mua | FR-038 | Customer | Planned |
| Bán hàng tại quầy (POS) | FR-011, FR-012 | Sales Staff | Planned |
| Tiếp nhận và xử lý đơn | FR-004, FR-007, FR-016 | Sales Staff | Planned |
| Quản lý sản phẩm, media | FR-001, FR-033 | Store Manager, Warehouse Staff | Planned |
| Nhận và kiểm hàng | FR-020, FR-023, FR-025 | Warehouse Staff, Store Manager | Planned |
| Kiểm kê, đề nghị điều chỉnh | FR-024, FR-025 | Warehouse Staff, Store Manager | Planned |
| Chuẩn bị và bàn giao hàng | FR-011, FR-014, FR-025, FR-028 | Warehouse Staff, Store Manager | Planned |
| Quản lý chương trình ưu đãi | FR-017, FR-018, FR-019, FR-041 | Store Manager | Planned |
| Duyệt hoàn / điều chỉnh tồn | FR-022, FR-024 | Store Manager | Planned |
| Đối soát tiền, COD và hoàn | FR-012, FR-022, FR-026 | Store Manager | Planned |
| Quản lý NCC và đơn mua | FR-035 | Warehouse Staff, Store Manager | Planned |
| Báo cáo, dashboard, xuất file | FR-027, FR-037, FR-040 | Store Manager | Planned |
| Quản trị tài khoản, tập quyền | FR-030 | Admin, Store Manager | Planned |
| Tra audit và lịch sử nguồn | FR-025, FR-028, FR-030 | Admin, Store Manager | Planned |
| Theo dõi cảnh báo tồn thấp | FR-036 | Warehouse Staff, Store Manager | Planned |
| Công bố, kiểm duyệt nội dung / và cấu hình thông báo | FR-031, FR-033, FR-038, FR-039 | Store Manager | Conditional |

Nguồn bổ sung tổng quan là [use-case-overview.json](use-case-overview.json), các action được đối chiếu [permission matrix](../../docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md). Bản chi tiết vẫn từ use-cases.json. Renderer sinh6 file (hai bộ SVG/PNG/PlantUML), chạy --write/--check như dưới. Nét giao nhau trong vùng trống không là junction; không dùng «uses»/include/extend để sao chép hình thức hoặc nối các bước UI.

Nguồn ký pháp: [OMG UML2.5.1](https://www.omg.org/spec/UML/2.5.1/About-UML), tra trong phiên P04-03; actor/use case/system boundary/association được dùng ở mức tài liệu phân tích. Đây không phải XMI, chứng nhận UML conformance hoặc mô hình thực thi.

Nguồn chỉnh sửa là [use-cases.json](../../docs/04-requirements-specification/use-cases.json); [render_use_cases.py](../../scripts/render_use_cases.py) sinh hai bộ PlantUML text, SVG và PNG từ cùng nguồn từng mức sơ đồ. Chạy `python -X utf8 scripts/render_use_cases.py --write` rồi `--check`. Render cần Pillow và font Segoe UI của Windows như tooling sơ đồ đã có; không chọn runtime/package version cho ứng dụng.

Đã chạy kiểm source/coverage41 FR, role/action nguồn và guard Admin chỉ technical; XML/ID/label widths,6 output khớp byte. Đã mở PNG để rà bố cục actor hai bên/oval/boundary/nhãn; đường nối không xuyên oval/nhãn khác. Bản chi tiết giữ43 association đúng13 UC. **PlantUML engine và product tests: Not Run**; SVG/PNG được dựng trực tiếp từ nguồn, chưa UML engine conformance hoặc ứng dụng chạy.

Ảnh/PDF mẫu người dùng chỉ dùng để tham khảo phong cách; không sao chép nghiệp vụ, logo/watermark hoặc đưa file mẫu vào GitHub. Toàn bộ nội dung sơ đồ là MODEVA mô phỏng, không giả phê duyệt khách hàng hoặc bổ sung nhân sự.

## Mẫu Activity và Sequence mới

- [Activity checkout](activity/README.md): hai swimlane, tất cả stop/final ở System theo yêu cầu mới nhất.
- [Sequence lịch sử nhập](sequence/README.md): một Quản lý + hai Boundary + một Control + một Entity.
- [Review thay đổi theo mẫu](../../docs/project-control/REVIEW_UML_STYLES.md). Đây là ví dụ được yêu cầu riêng, chưa toàn Phase6; nội dung nghiệp vụ vẫn mô phỏng/Proposed.
