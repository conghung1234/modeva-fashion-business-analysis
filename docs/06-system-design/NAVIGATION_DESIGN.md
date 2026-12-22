# MODEVA — Sitemap và điều hướng web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-103 |
| Phần / trạng thái | bước 06.04 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |

Thiết kế mức hệ thống cho [MODEVA — Fashion Commerce & Store Operations](../../PROJECT_IDENTITY.md), phục vụ portfolio Developer Intern +BA Intern. Chưa là bố cục UI, prototype, URL/route hoặc ứng dụng chạy. Dùng local node/zone ID, chưa cấp Screen/API ID.

| Góc nhìn | Mở hình / nguồn |
|---|---|
| Sitemap:27 UC,6 role,4 vùng | [SVG](../../diagrams/navigation/sitemap.svg) · [PNG](../../diagrams/navigation/sitemap.png) · [Mermaid](../../diagrams/navigation/sitemap.mmd) |
| Screen Flow: mua và vận hành | [SVG](../../diagrams/navigation/screen-flow.svg) · [PNG](../../diagrams/navigation/screen-flow.png) · [Mermaid](../../diagrams/navigation/screen-flow.mmd) |
| Navigation Flow: public/proof/quyền/kết quả | [SVG](../../diagrams/navigation/navigation-flow.svg) · [PNG](../../diagrams/navigation/navigation-flow.png) · [Mermaid](../../diagrams/navigation/navigation-flow.mmd) |

## Vùng chức năng và actor

Menu chỉ hiển thị action có thể dùng trong scope đã xác minh. Mỗi action vẫn kiểm server theo role/capability/object/field/mốc/version/policy; truy URL trực tiếp hoặc đổi ID không bỏ guard. Ô P/O/W/C/T kế thừa [permission matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); C vẫn conditional, không quyền tự cấp. Admin kỹ thuật không mặc nhiên duyệt hoàn, tồn hoặc ngoại lệ nghiệp vụ.

| Vùng / UC | Chức năng core | Actor ứng viên và action có grant (không gộp quyền) |
|---|---|---|
| Cửa hàng công khai / UC-001 | Đăng ký tài khoản khách hàng | Guest — auth.start:P |
| Cửa hàng công khai / UC-002 | Đăng nhập vào phạm vi được cấp | Guest — auth.start:P; Customer — auth.start:P; Admin — auth.start:P; Store Manager — auth.start:P; Sales Staff — auth.start:P; Warehouse Staff — auth.start:P |
| Cửa hàng công khai / UC-005 | Khám phá danh mục và thông tin công bố | Guest — catalogue.read_public:P; Customer — catalogue.read_public:P; Admin — catalogue.read_public:P; Store Manager — catalogue.read_public:P; Sales Staff — catalogue.read_public:P; Warehouse Staff — catalogue.read_public:P |
| Cửa hàng công khai / UC-006 | Tìm kiếm và thu hẹp sản phẩm | Guest — catalogue.read_public:P; Customer — catalogue.read_public:P; Admin — catalogue.read_public:P; Store Manager — catalogue.read_public:P; Sales Staff — catalogue.read_public:P; Warehouse Staff — catalogue.read_public:P |
| Cửa hàng công khai / UC-007 | Xem chi tiết và chọn biến thể | Guest — catalogue.read_public:P, stock.query_public:P; Customer — catalogue.read_public:P, stock.query_public:P; Admin — catalogue.read_public:P, stock.query_public:P; Store Manager — catalogue.read_public:P, stock.query_public:P; Sales Staff — catalogue.read_public:P, stock.query_public:P; Warehouse Staff — catalogue.read_public:P, stock.query_public:P |
| Không gian khách hàng / UC-003 | Đăng xuất phiên hiện tại | Customer — auth.end_own_session:O |
| Không gian khách hàng / UC-004 | Quản lý hồ sơ và địa chỉ hiện hành | Customer — profile.read_scope:O, profile.update_current:O |
| Không gian khách hàng / UC-008 | Quản lý giỏ theo SKU | Guest — cart.edit_own:O; Customer — cart.edit_own:O |
| Không gian khách hàng / UC-009 | Xem báo giá và xét mã ưu đãi core | Guest — price.preview:C; Customer — price.preview:O |
| Không gian khách hàng / UC-010 | Checkout và xác nhận tạo đơn | Guest — checkout.submit:C, order.create:C; Customer — checkout.submit:O, order.create:O |
| Không gian khách hàng / UC-011 | Thanh toán online mô phỏng | Guest — payment.start_online_mock:C; Customer — payment.start_online_mock:O |
| Không gian khách hàng / UC-012 | Xem lịch sử đơn của tài khoản | Customer — order.read_scope:O |
| Không gian khách hàng / UC-013 | Theo dõi chi tiết và tiến độ đơn | Guest — order.read_scope:C; Customer — order.read_scope:O |
| Không gian khách hàng / UC-017 | Yêu cầu hủy và xác minh kết quả | Guest — cancel.request:C; Customer — cancel.request:O |
| Không gian khách hàng / UC-018 | Xét trả hàng và ghi lựa chọn đổi core | Guest — return.request:C, return.read_scope:C, exchange.record_choice:C; Customer — return.request:O, return.read_scope:O, exchange.record_choice:O |
| Không gian khách hàng / UC-027 | Xử lý phản ánh tranh lệch giao nhận | Guest — dispute.request:C; Customer — dispute.request:O |
| Vận hành theo nhiệm vụ / UC-014 | Quản lý sản phẩm và nội dung công bố | Store Manager — catalogue.propose_identity:W, catalogue.write_master:C, catalogue.archive:C; Warehouse Staff — catalogue.propose_identity:W |
| Vận hành theo nhiệm vụ / UC-015 | Tiếp nhận, bàn giao việc và xử lý đơn | Store Manager — request.intake:W, request.update_assigned:C, work.read_handoff:W, order.confirm_process:C, order.change_fields:C; Sales Staff — request.intake:W, request.update_assigned:W, work.read_handoff:W, order.confirm_process:W, order.change_fields:W |
| Vận hành theo nhiệm vụ / UC-016 | Chuẩn bị và bàn giao hàng | Store Manager — fulfillment.pack:C, fulfillment.handoff:C, order.read_scope:W; Sales Staff — fulfillment.pack:W, fulfillment.handoff:W, order.read_scope:W; Warehouse Staff — fulfillment.pack:W, fulfillment.handoff:W, order.read_scope:W |
| Vận hành theo nhiệm vụ / UC-017 | Yêu cầu hủy và xác minh kết quả | Store Manager — cancel.request:W, cancel.assess_decide:C; Sales Staff — cancel.request:W, cancel.assess_decide:C |
| Vận hành theo nhiệm vụ / UC-018 | Xét trả hàng và ghi lựa chọn đổi core | Store Manager — return.request:W, return.read_scope:W, return.assess_eligibility:C, exchange.record_choice:C; Sales Staff — return.request:W, return.read_scope:W, exchange.record_choice:W; Warehouse Staff — return.read_scope:W |
| Vận hành theo nhiệm vụ / UC-019 | Xét duyệt và hoàn tiền mô phỏng | Store Manager — refund.request:W, refund.approve:C, refund.execute_mock:C |
| Vận hành theo nhiệm vụ / UC-020 | Nhận kho và kiểm nhận hàng | Store Manager — receipt.record_count:C, receipt.accept_qualified:C; Warehouse Staff — receipt.record_count:W, receipt.accept_qualified:C |
| Vận hành theo nhiệm vụ / UC-021 | Kiểm kê và điều chỉnh tồn có kiểm soát | Store Manager — inventory.record_count:C, inventory.adjust_request:W, inventory.adjust_apply:C, stock.read_operational:W; Warehouse Staff — inventory.record_count:W, inventory.adjust_request:W, inventory.adjust_apply:C, stock.read_operational:W |
| Vận hành theo nhiệm vụ / UC-022 | Khuyến mãi và mã ưu đãi core | Store Manager — promotion.configure:C, promotion.restore_assess:C, price.preview:W |
| Vận hành theo nhiệm vụ / UC-023 | Đối soát giao dịch tiền và COD | Store Manager — cod.record_evidence:C, money.reconcile:C; Sales Staff — cod.record_evidence:C, money.reconcile:C |
| Vận hành theo nhiệm vụ / UC-024 | Thống kê và báo cáo core | Store Manager — report.view_drilldown:W; Sales Staff — report.view_drilldown:C |
| Vận hành theo nhiệm vụ / UC-026 | Bán hàng tại quầy dùng chung nguồn | Store Manager — order.create:C, cash.record_mock:C, fulfillment.handoff:C, stock.read_operational:W, price.preview:W; Sales Staff — order.create:W, cash.record_mock:W, fulfillment.handoff:W, stock.read_operational:W, price.preview:W |
| Vận hành theo nhiệm vụ / UC-027 | Xử lý phản ánh tranh lệch giao nhận | Store Manager — dispute.request:W, dispute.investigate:C, dispute.conclude:C, event.record_fact:C; Sales Staff — dispute.request:W, dispute.investigate:W, dispute.conclude:C, event.record_fact:W |
| Quản trị kỹ thuật / UC-025 | Quản trị nhân viên và tập quyền | Admin — staff.manage_identity:T, role.manage_grant:T, account.inspect_scope:T, audit.read_scope:T; Store Manager — staff.manage_identity:C, role.manage_grant:C, account.inspect_scope:C, audit.read_scope:C |
| Quản trị kỹ thuật / UC-003 | Đăng xuất phiên hiện tại | Admin — auth.end_own_session:O; Store Manager — auth.end_own_session:O |

Đăng xuất là utility của mọi phiên có hiệu lực, xuất hiện ở các workspace cần thiết dù chỉ vẽ lại một vài nhánh sitemap. Public catalogue cho cả6 role; Guest không bị ép login để xem hàng/giỏ own session. Guest checkout/payment/tra case cần policy/proof đủ; không dùng mã đơn/số điện thoại đơn thuần. Người có nhiều capability chọn workspace đang được phép, không chọn role client để đổi quyền. Payment/carrier mock là nguồn ngoài qua adapter server, không role thứ7 hoặc menu cho khách giả callback.

## Điểm chuyển màn hình và trạng thái rỗng/lỗi

| Luồng | Điều hướng và phản hồi |
|---|---|
| Mua hàng | Trang chủ/danh mục/tìm → chi tiết SKU → giỏ → báo giá → checkout consent. Giỏ/query không giữ SKU/quota. Giá/bản đổi thì về tổng mới có giải thích, giữ input an toàn và xin consent lại |
| Checkout/tiền | COD có đơn chưa là đã thu; online tới thanh toán mock của own order. Chỉ chuyển trang kết quả có nguồn; unknown tới trang chi tiết/việc chờ với cùng tham chiếu, không tạo đơn/charge mới |
| Sau mua | Lịch sử own → timeline riêng đơn/giao/tiền/việc → form hủy/trả/hoàn đề nghị hoặc phản ánh đúng case. Gửi yêu cầu không tự thành Cancelled/Returned/Refunded |
| Kho/vận hành | Hàng đợi theo phân công → đơn/soạn/bàn giao, nhập hàng, nhận hàng trả, kiểm kê; nút theo action/field/mốc. Kho không có approve/execute refund mặc định |
| Quản lý | Xét trả/hoàn/điều chỉnh theo authority/reviewer, khuyến mãi core, đối soát nguồn/fee/net, thống kê/báo cáo theo định nghĩa/grain/kỳ/as-of/coverage. Thiếu nguồn khác0; dashboard/export vẫn deferred |
| Quản trị kỹ thuật | Nhân viên/tập quyền/audit theo scope. Tác động quyền/thu phiên tham gia authVersion/fence; quay lịch sử/deep link vẫn tái kiểm server. Không tự cấp authority nghiệp vụ |
| Trống/lỗi/chờ | Empty chỉ khi đọc nguồn thành công xác minh tập rỗng. Query lỗi/thiếu policy/unknown có lời giải thích, việc tiếp/người phụ trách và đường tra phù hợp. Quyền thu thì chặn dữ liệu nhạy cảm và xác thực lại an toàn |

## Bàn giao UI/UX

Ưu tiên storefront sáng/thoáng, tìm/lọc dễ dùng, chọn size-màu rõ, giỏ có nhắc chưa giữ, checkout gọn có breakdown/consent; vận hành có queue/bộ lọc/tìm/mốc/việc chờ và nhãn hành động rõ. Tách trạng thái đơn/tiền/giao/nhận, tránh chỉ dựa màu. Loading/empty/error/denied/conflict/pending là trạng thái thiết kế bắt buộc; form giữ dữ liệu an toàn, báo lỗi sát trường, xác nhận tác động nhạy cảm. Responsive/keyboard/focus/contrast/đọc lỗi cần thiết kế/kiểm ở UI/UX, chưa đo usability.

Ba hành trình đầu vào để dựng wireframe sau này: (1) khách chọn SKU→checkout→mock→timeline; (2) kho nhận9 gồm8 đạt/1 lỗi từ nguồn I10, theo dõi claim; (3) quản lý tra báo cáo rồi mở dòng nguồn/hoàn có authority. Các số là mô phỏng, không kết quả kinh doanh. [Bộ sơ đồ đủ27 chức năng](../../diagrams/uml/functions/README.md) và [database diagram](../../diagrams/erd/database-overview.svg) là đầu vào thiết kế, chưa demo tương tác.

Nguồn [system-navigation.json](system-navigation.json) và [web-functions.json](web-functions.json), công cụ [system_flow_design.py](../../scripts/system_flow_design.py) với `--write` rồi `--check`. Preview vẽ trực tiếp từ JSON, chưa Mermaid/PlantUML engine. Bước này chưa dựng UI hoặc chạy database; phần API theo trình tự gốc chưa thực hiện, không coi toàn Phase6 hoặc gate8 đã xong.
