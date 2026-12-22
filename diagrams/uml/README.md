# MODEVA — Use Case Diagram

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-001 |
| Ngày / trạng thái | 2026-12-20 / Draft/Proposed, mô phỏng phục vụ học tập |
| Revision | Theo mẫu Use Case người dùng gửi: một boundary, actor hai bên, oval và association nét liền |

![Tổng quan Use Case MODEVA](use-cases.svg)

[Tổng quan PNG](use-cases.png) · [Nguồn PlantUML](use-cases.puml) · [Chi tiết13 UC SVG](use-cases-details.svg) · [Chi tiết PNG](use-cases-details.png) · [Nguồn chi tiết](use-cases-details.puml) · [27 đặc tả UC](../../docs/04-requirements-specification/use-cases/README.md).

## Phạm vi và ý nghĩa

Bản tổng quan dùng26 mục tiêu mức cao để tham chiếu41 FR; mỗi oval nay nối tới các UC có thật. **Đã có UC-001…027**, gồm13 UC khách và14 UC vận hành. Bao phủ31/31 FR core,36/41 FR tổng. Theo yêu cầu sớm tới thiết kế web, hoãn UC chi tiết FR-034/035/036/038/039 ngoài core, vẫn giữ SRS/FRD/catalogue và ghi rõ trên oval. Các nhãn G là khóa layout, không phải UC ID;27 UC không là27 feature hoặc scope được duyệt.

Một khung MODEVA,6 app role và1 Payment mock. Chỉ nối actor chính để đọc rõ vai trò; quyền public/đăng nhập dùng chung và tác nhân hỗ trợ xem bản chi tiết/matrix, việc thiếu đường trong bản tổng quan không tự là Deny. Bản chi tiết cũ được giữ ở use-cases-details.*:13 UC/43 association, hai view cùng hệ thống và không tính hình lặp thành UC mới.

Admin kỹ thuật chỉ nối quản trị tài khoản/tập quyền và tra audit; không tự quyền kinh doanh. Manager có quyền nghiệp vụ có điều kiện theo matrix. Warehouse kiểm/nhận/đề nghị không tự duyệt adjustment; Sales gửi đề nghị không duyệt/chạy hoàn. Guest/Customer own/public/proof đúng policy; Guest không kế thừa Customer. Payment mock không role thứ7; handler nằm trong hệ thống.

Mỗi oval tổng quan có thể gom các action con: ví dụ Warehouse đề xuất dữ liệu sản phẩm khác Manager ghi master; Warehouse đọc cảnh báo khác cấu hình; phạm vi riêng nằm trong matrix. Các action của một oval không được cấp trọn cho mọi actor nối oval. Ô C chưa đủ policy/authority/reviewer thì deny/chờ. Phần POS, hỗ trợ, hoàn/điều chỉnh giữ nhánh riêng theo quy trình/FRD, không tự baseline policy.

## Mapping mục tiêu tổng quan

| Mục tiêu | FR tham chiếu | Actor chính | UC đã đặc tả | Mức |
|---|---|---|---|---|
| Xác thực và quản lý phiên | FR-029, FR-030 | Guest, Customer | [UC-001](../../docs/04-requirements-specification/use-cases/UC-001.md), [UC-002](../../docs/04-requirements-specification/use-cases/UC-002.md), [UC-003](../../docs/04-requirements-specification/use-cases/UC-003.md) | Refined |
| Quản lý hồ sơ khách | FR-005, FR-029 | Customer | [UC-004](../../docs/04-requirements-specification/use-cases/UC-004.md), [UC-015](../../docs/04-requirements-specification/use-cases/UC-015.md) | Refined |
| Tra cứu và chọn sản phẩm | FR-002, FR-003, FR-031, FR-033, FR-038 | Guest, Customer | [UC-005](../../docs/04-requirements-specification/use-cases/UC-005.md), [UC-006](../../docs/04-requirements-specification/use-cases/UC-006.md), [UC-007](../../docs/04-requirements-specification/use-cases/UC-007.md), [UC-014](../../docs/04-requirements-specification/use-cases/UC-014.md) | Mixed |
| Quản lý giỏ theo SKU | FR-008 | Guest, Customer | [UC-008](../../docs/04-requirements-specification/use-cases/UC-008.md) | Refined |
| Xem giá và xét ưu đãi | FR-017, FR-041 | Guest, Customer, Sales Staff | [UC-009](../../docs/04-requirements-specification/use-cases/UC-009.md), [UC-022](../../docs/04-requirements-specification/use-cases/UC-022.md) | Mixed |
| Checkout và tạo đơn | FR-006, FR-009, FR-010, FR-018 | Guest, Customer, Sales Staff | [UC-010](../../docs/04-requirements-specification/use-cases/UC-010.md), [UC-015](../../docs/04-requirements-specification/use-cases/UC-015.md), [UC-026](../../docs/04-requirements-specification/use-cases/UC-026.md) | Refined |
| Thanh toán online mock | FR-013 | Guest, Customer, Payment mock | [UC-011](../../docs/04-requirements-specification/use-cases/UC-011.md) | Refined |
| Xem và theo dõi đơn | FR-014, FR-028, FR-029 | Guest, Customer, Sales Staff | [UC-012](../../docs/04-requirements-specification/use-cases/UC-012.md), [UC-013](../../docs/04-requirements-specification/use-cases/UC-013.md), [UC-015](../../docs/04-requirements-specification/use-cases/UC-015.md), [UC-016](../../docs/04-requirements-specification/use-cases/UC-016.md) | Refined |
| Yêu cầu hỗ trợ đơn hàng | FR-015, FR-020, FR-021, FR-022, FR-032 | Guest, Customer, Sales Staff | [UC-017](../../docs/04-requirements-specification/use-cases/UC-017.md), [UC-018](../../docs/04-requirements-specification/use-cases/UC-018.md), [UC-019](../../docs/04-requirements-specification/use-cases/UC-019.md), [UC-027](../../docs/04-requirements-specification/use-cases/UC-027.md) | Refined |
| Quản lý yêu thích | FR-034 | Guest, Customer | Hoãn UC chi tiết | Planned |
| Đánh giá sản phẩm đã mua | FR-038 | Customer | Hoãn UC chi tiết | Planned |
| Bán hàng tại quầy (POS) | FR-011, FR-012 | Sales Staff | [UC-026](../../docs/04-requirements-specification/use-cases/UC-026.md) | Refined |
| Tiếp nhận và xử lý đơn | FR-004, FR-007, FR-016 | Sales Staff | [UC-015](../../docs/04-requirements-specification/use-cases/UC-015.md) | Refined |
| Quản lý sản phẩm, media | FR-001, FR-033 | Store Manager, Warehouse Staff | [UC-014](../../docs/04-requirements-specification/use-cases/UC-014.md) | Refined |
| Nhận và kiểm hàng | FR-020, FR-023, FR-025 | Warehouse Staff, Store Manager | [UC-018](../../docs/04-requirements-specification/use-cases/UC-018.md), [UC-020](../../docs/04-requirements-specification/use-cases/UC-020.md) | Refined |
| Kiểm kê, đề nghị điều chỉnh | FR-024, FR-025 | Warehouse Staff, Store Manager | [UC-021](../../docs/04-requirements-specification/use-cases/UC-021.md) | Refined |
| Chuẩn bị và bàn giao hàng | FR-011, FR-014, FR-025, FR-028 | Warehouse Staff, Store Manager | [UC-016](../../docs/04-requirements-specification/use-cases/UC-016.md), [UC-026](../../docs/04-requirements-specification/use-cases/UC-026.md) | Refined |
| Quản lý chương trình ưu đãi | FR-017, FR-018, FR-019, FR-041 | Store Manager | [UC-022](../../docs/04-requirements-specification/use-cases/UC-022.md) | Refined |
| Duyệt hoàn / điều chỉnh tồn | FR-022, FR-024 | Store Manager | [UC-019](../../docs/04-requirements-specification/use-cases/UC-019.md), [UC-021](../../docs/04-requirements-specification/use-cases/UC-021.md) | Refined |
| Đối soát tiền, COD và hoàn | FR-012, FR-022, FR-026 | Store Manager | [UC-019](../../docs/04-requirements-specification/use-cases/UC-019.md), [UC-023](../../docs/04-requirements-specification/use-cases/UC-023.md) | Refined |
| Quản lý NCC và đơn mua | FR-035 | Warehouse Staff, Store Manager | Hoãn UC chi tiết | Planned |
| Báo cáo, dashboard, xuất file | FR-027, FR-037, FR-040 | Store Manager | [UC-024](../../docs/04-requirements-specification/use-cases/UC-024.md) | Refined |
| Quản trị tài khoản, tập quyền | FR-030 | Admin, Store Manager | [UC-025](../../docs/04-requirements-specification/use-cases/UC-025.md) | Refined |
| Tra audit và lịch sử nguồn | FR-025, FR-028, FR-030 | Admin, Store Manager | [UC-020](../../docs/04-requirements-specification/use-cases/UC-020.md), [UC-021](../../docs/04-requirements-specification/use-cases/UC-021.md), [UC-023](../../docs/04-requirements-specification/use-cases/UC-023.md), [UC-025](../../docs/04-requirements-specification/use-cases/UC-025.md) | Refined |
| Theo dõi cảnh báo tồn thấp | FR-036 | Warehouse Staff, Store Manager | Hoãn UC chi tiết | Planned |
| Công bố, kiểm duyệt nội dung / và cấu hình thông báo | FR-031, FR-033, FR-038, FR-039 | Store Manager | [UC-014](../../docs/04-requirements-specification/use-cases/UC-014.md) | Mixed |

Nguồn bổ sung tổng quan là [use-case-overview.json](use-case-overview.json), các action được đối chiếu [permission matrix](../../docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md). Bản chi tiết vẫn từ use-cases.json. Renderer sinh6 file (hai bộ SVG/PNG/PlantUML), chạy --write/--check như dưới. Nét giao nhau trong vùng trống không là junction; không dùng «uses»/include/extend để sao chép hình thức hoặc nối các bước UI.

Nguồn ký pháp: [OMG UML2.5.1](https://www.omg.org/spec/UML/2.5.1/About-UML), tra trong phiên bước 04.03; actor/use case/system boundary/association được dùng ở mức tài liệu phân tích. Đây không phải XMI, chứng nhận UML conformance hoặc mô hình thực thi.

Nguồn chỉnh sửa là [use-cases.json](../../docs/04-requirements-specification/use-cases.json); [render_use_cases.py](../../scripts/render_use_cases.py) sinh hai bộ PlantUML text, SVG và PNG từ cùng nguồn từng mức sơ đồ. Chạy `python -X utf8 scripts/render_use_cases.py --write` rồi `--check`. Render cần Pillow và font Segoe UI của Windows như tooling sơ đồ đã có; không chọn runtime/package version cho ứng dụng.

Đã chạy kiểm source/coverage41 FR, role/action nguồn và guard Admin chỉ technical; XML/ID/label widths,6 output khớp byte. Đã mở PNG để rà bố cục actor hai bên/oval/boundary/nhãn; đường nối không xuyên oval/nhãn khác. Bản chi tiết khách giữ43 association đúng13 UC; phần vận hành có trace trong bảng và register. **PlantUML engine và product tests: Not Run**; SVG/PNG được dựng trực tiếp từ nguồn, chưa UML engine conformance hoặc ứng dụng chạy.

Ảnh/PDF mẫu người dùng chỉ dùng để tham khảo phong cách; không sao chép nghiệp vụ, logo/watermark hoặc đưa file mẫu vào GitHub. Toàn bộ nội dung sơ đồ là MODEVA mô phỏng, không giả phê duyệt khách hàng hoặc bổ sung nhân sự.

## Mẫu Activity và Sequence mới

- [Activity checkout](activity/README.md): hai swimlane, tất cả stop/final ở System theo yêu cầu mới nhất.
- [Sequence lịch sử nhập](sequence/README.md): một Quản lý + hai Boundary + một Control + một Entity.
- [Review thay đổi theo mẫu](../../docs/project-control/REVIEW_UML_STYLES.md). Đây là ví dụ được yêu cầu riêng, chưa toàn Phase6; nội dung nghiệp vụ vẫn mô phỏng/Proposed.

<a id="p06-03--tương-tác-web-core"></a>
## bước 06.03 — Tương tác web core

[Interaction Design và trace](../../docs/06-system-design/INTERACTION_DESIGN.md) có5 Sequence bước 06.03, mỗi hình đúng1 actor+2 Boundary+1 Control+1 Entity. [Activity checkout core](activities/checkout-core.svg) đã cập nhật bước 06.04 về đúng1 final ở System theo yêu cầu mới; [State xác nhận](confirmation-state.md) vẫn lát cắt5 cạnh nguồn8 state/12 cạnh. [Use Case focused](interaction-use-cases.svg) dùng6 UC có sẵn; bản tổng quan27 UC vẫn giữ.

## bước 06.04 — Toàn bộ chức năng web core

[27 cặp Activity–Sequence](functions/README.md) có bảng truy cập từng chức năng; gồm thanh toán UC-011/023/026, thống kê/báo cáo UC-024 và nhập hàng UC-020. Mỗi Activity đúng1 final trong System; mỗi Sequence đúng1 actor+4 đối tượng BCE. [10 Sequence chi tiết](sequences/README.md) giữ riêng cho login/cart/checkout/payment/confirmation/reservation/cancellation/returns/refunds/receiving. Tổng27 Sequence mức chức năng +10 chi tiết, không tính ví dụ lịch sử nhập cũ. Không đổi27 UC hoặc cấp quyền mới. Mọi dữ liệu/tình huống mô phỏng, chưa ứng dụng chạy.

Nguồn JSON tại docs/06-system-design/interaction-model.json, interaction-support.json và activities/checkout-core.json; chạy scripts/interaction_pipeline.py và scripts/interaction_support.py với --write/--check. PNG/SVG vẽ trực tiếp từ nguồn, PlantUML/Draw.io là file chỉnh sửa/trao đổi, chưa tuyên bố engine hoặc ứng dụng thực thi. Payment mock không thêm lifeline thứ6; trust boundary/adapter được nêu trong Control và tài liệu. **Mô phỏng / Proposed, product tests Not Run**;5 Sequence vận hành còn lại và navigation thuộc bước 06.04 khi được giao.
