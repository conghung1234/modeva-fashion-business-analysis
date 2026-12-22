# MODEVA — System Boundary và Context Diagram (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-006 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 03.01 |
| Context ID | CTX-001 |
| Trạng thái | Ranh giới TO-BE Proposed; chưa kiến trúc triển khai, ERD/OpenAPI hoặc tích hợp thật |

## Hệ thống quan tâm

**Mô phỏng phục vụ học tập.** System of interest là một MODEVA phần mềm logic gồm website khách và quản trị/POS, dùng cùng nguồn nghiệp vụ hàng/đơn/giá/quyền/báo cáo. Chưa chốt service, framework, database schema hoặc deployment tại bước 03.01. Không có website/POS MODEVA hiện tại: AS-IS xử lý nhu cầu bằng quầy/tin nhắn/Excel như [phân tích quy trình](PROCESS_ANALYSIS.md).

Ranh giới **phần mềm** khác ranh giới **tổ chức**: owner/nhân viên đứng ngoài hộp phần mềm để nhập/nhận thông tin, nhưng vẫn nội bộ shop. Context không phải pool/lane BPMN; mũi tên chỉ hướng dữ liệu, không sequence flow/thứ tự gọi, không luồng hàng hoặc tiền thật. Khách/nhân viên không cần hiểu các tham chiếu triển khai trong trải nghiệm sản phẩm.

## CTX-001 — Xem sơ đồ

![CTX-001: context mô phỏng, một MODEVA logic và sáu nhóm trao đổi dữ liệu; carrier/payment chỉ mock](../../diagrams/architecture/context.png)

[SVG xem/phóng to](../../diagrams/architecture/context.svg) · [Mermaid chỉnh sửa](../../diagrams/architecture/context.mmd) · [JSON nguồn chuẩn](../../diagrams/architecture/context-model.json) · [Script render/kiểm](../../scripts/render_context.py).

Sáu nhóm trên sơ đồ bao phủ chín SH: khách SH-006; bán hàng/ORD SH-003/005; kho SH-004; owner/quản lý/Admin SH-001/002/009; carrier mock SH-007; payment mock SH-008. Nhóm vai trò không đếm như sáu người: vẫn chủ shop+năm nhân viên, owner kiêm Admin là cùng một người, E01 là quản lý khác owner. Không giả maker-checker bằng hai account của owner.

Nguồn Scope/policy: [Project Scope](../01-project-initiation/PROJECT_SCOPE.md), [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md), [Catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [MoSCoW](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md) và [CFX](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md). Sơ đồ là tổng hợp đề xuất BA, không chứng cứ stakeholder hoặc đối tác thật phê duyệt.

## Bên trong và điều kiện phạm vi

| Năng lực logic | Ranh giới/điều kiện | Trace chính |
|---|---|---|
| Catalogue, chọn hàng, dữ liệu SKU/size/ảnh | Một nguồn mẫu/biến thể, có nguồn/credit; ảnh/guide chưa có quyền không được coi sẵn sàng công bố | PROC-002/012, FR-001/002, NFR-014 |
| Nhận request, đơn/snapshot, sửa và ownership | Giữ cả kết quả thất bại/chưa đủ; cùng ý định không đếm riêng mỗi tin; ma trận sửa/quyền còn OQ | PROC-004/006, FR-004/006/007/016 |
| Tài khoản, hồ sơ/địa chỉ và quyền | Quyền server/theo đối tượng; khách quầy có thể ẩn danh; định danh/gộp cần căn cứ | PROC-001, FR-005/029/030, NFR-001/006 |
| Giỏ/checkout/POS | Giỏ không giữ tồn; quầy và website dùng cùng giá/cam kết; không tự hứa bán offline | PROC-003/004/015, FR-008/009/011 |
| Lượng, cam kết, nhận/điều chỉnh/lịch sử | Một điểm tồn dùng chung; kho vật lý shop/khu chứa không thành nhiều chi nhánh; phần lỗi/đã dành/đang về tách nghĩa | PROC-007/011, FR-003/010/023/024/025 |
| Giá/promotion/voucher | Core một mã cấp đơn với tương thích rõ, quota và lịch sử; stacking đầy đủ vẫn sau core | PROC-013, FR-017/018/019/041 |
| Giao/hủy/tranh lệch | Phần mềm giữ dữ liệu/mốc/tác vụ/kết quả; hoạt động đóng gói/vận chuyển vật lý ở ngoài; nguồn carrier chỉ mock/nhập có audit | PROC-008/009, FR-014/015/028/032 |
| Đổi/trả/hoàn | Hồ sơ liên kết/kiểm/consent/quyết định, lượng và hoàn mock không tự tác động sớm/lặp; full workflow đổi sau core | PROC-010, FR-020/021/022 |
| Thu/đối soát/báo cáo | Phải thu, kết quả mock/COD và giá trị hàng không bị gộp; công thức/kỳ còn OQ | PROC-005/014, FR-012/013/026/027 |
| Sau core vẫn trong full scope | Bộ sưu tập/media, wishlist, review/moderation, NCC/PO, tồn thấp, dashboard đầy đủ, Excel/CSV và stacking; không bỏ vì vẽ hộp tổng quan | FR-033…038/040/041 |
| Conditional design | Notification chủ động FR-039 còn chờ quyết định kênh/consent/mock; tra trạng thái core không đồng nghĩa đã có email/SMS | PROC-008, OQ-023 |
| Kiểm soát/chuyển tiếp | NFR-001…015 xuyên luồng, TR-001…005 về chuẩn bị/đo/chuyển đổi/bàn giao; Planned, không phải module bán hàng đã chạy | Catalogue, gate Phase8 |

Tám trạng thái đơn gốc Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned được giữ. Context không quyết định transition matrix hoặc biến việc chờ hủy/chờ duyệt thành trạng thái thứ chín. Source giờ xảy ra/giờ ghi riêng, missing không thay0; policy/TTL/quota/hoàn/công thức còn refine theo OQ.

## Danh mục luồng dữ liệu

Payload chi tiết, endpoint và trace chuẩn nằm trong JSON nguồn; bảng sau tóm tắt để đọc sơ đồ. Mã DF không phải API ID hoặc tích hợp đang hoạt động. Một nhóm luồng có thể được hiện thực bằng UI/nhập tay/adapter mock ở thiết kế sau. Các mục sau core chỉ biểu diễn ranh giới đầy đủ, không tuyên bố có trong core.

| Flow ID | Nguồn → Đích trong model | Thông tin trao đổi / điều kiện | Quy trình liên quan |
|---|---|---|---|
| <a id="df-001"></a>DF-001 | CUSTOMER → MODEVA | Chọn/SKU/giỏ/xác nhận thông tin nhận, yêu cầu hủy/đổi/trả; xác thực qua luồng được bảo vệ, không log giá trị nhạy cảm | PROC-001/002/003/004/009/010 |
| <a id="df-002"></a>DF-002 | MODEVA → CUSTOMER | Mẫu/size/giá/tổng/tham chiếu/trạng thái/kết quả/chờ của chính khách, chính sách/đầu mối; không lịch sử người khác | PROC-001/002/004/008/010 |
| <a id="df-003"></a>DF-003 | SALES_OPS → MODEVA | Request quầy/social nhập tay, bản xác nhận/sửa hợp lệ, bàn giao và nguồn thu/giao/đối soát có audit | PROC-004/005/006/008/014/015 |
| <a id="df-004"></a>DF-004 | MODEVA → SALES_OPS | Bản đơn hiện hành, lượng có thể hứa, kết quả/việc chờ và phạm vi quyền; không tự cấp quyền hoàn | PROC-004/006/007/009/010/015 |
| <a id="df-005"></a>DF-005 | WAREHOUSE → MODEVA | Thực nhận/đếm/kiểm hàng trả, phần đạt/cách ly/thiếu, chứng từ và đề nghị điều chỉnh; không phải hàng vật lý | PROC-007/008/010/011/012 |
| <a id="df-006"></a>DF-006 | MODEVA → WAREHOUSE | Phiếu soạn đúng bản, lượng/giữ/nhả/chờ kiểm, lịch sử nguồn và việc lệch cần kiểm | PROC-007/008/010/011 |
| <a id="df-007"></a>DF-007 | MANAGEMENT → MODEVA | Dữ liệu sản phẩm/policy được phép, quyết định trong quyền, cấu hình ưu đãi, cấp/thu quyền; chưa có phê duyệt thật | PROC-001/006/010/012/013 |
| <a id="df-008"></a>DF-008 | MODEVA → MANAGEMENT | Báo cáo/kỳ/dòng đối chứng, audit, đề nghị/việc chờ, lượng thấp/chênh lệch; không là KPI đã đạt | PROC-006/007/010/011/014 |
| <a id="df-009"></a>DF-009 | MODEVA → CARRIER_MOCK | Dữ liệu giao/bàn giao giả lập, tham chiếu, đề nghị chặn/xác minh; không tạo chuyến thật | PROC-008/009 |
| <a id="df-010"></a>DF-010 | CARRIER_MOCK → MODEVA | Kết quả giao/chặn/hoàn/bảng COD thử có nguồn/mốc, có thể muộn/lặp/chưa rõ; không tự coi shop đã thu | PROC-005/008/009/014 |
| <a id="df-011"></a>DF-011 | MODEVA → PAYMENT_MOCK | Yêu cầu thu/hoàn mock, giá trị/tham chiếu cần thiết; không thẻ/tài khoản/secret hoặc tiền thật | PROC-005/010 |
| <a id="df-012"></a>DF-012 | PAYMENT_MOCK → MODEVA | Kết quả thu/hoàn mock với nguồn/tham chiếu, gồm thất bại/chưa rõ/muộn/lặp, cần xác minh trước tác động | PROC-005/010/014 |

## Bên ngoài và đường xử lý nhu cầu

| Ngoài ranh giới hiện tại | Cách thể hiện đúng |
|---|---|
| Facebook/Instagram/tin nhắn | Kênh nhận tư vấn ngoài MODEVA, nhân viên ghi request qua DF-003; không vẽ social API trực tiếp |
| Excel/phiếu cũ | Hiện vật AS-IS/nguồn nạp được cho phép sau làm sạch/dry run TR-003; chưa tự đọc file thật hoặc xây đồng bộ hai chiều |
| Nhà cung cấp/chứng từ mua | Nguồn thủ công qua kho/quản lý DF-005/007; module NCC/PO full scope giữ trong FR-035, không suy có API NCC |
| Hàng vật lý/tiền thật | Được người/đối tác xử lý ở thế giới ngoài phần mềm; mô hình chỉ lưu dữ liệu và kết quả mock, không giao dịch thật |
| Carrier/ngân hàng/payment production | Không tích hợp/thỏa thuận/SLA đã xác nhận; dùng nguồn thử/nhập có audit, còn hợp đồng dữ liệu ở thiết kế |
| Nhiều chi nhánh/chuyển kho/đồng bộ sàn | Ngoài scope một điểm tồn, không thêm mũi tên hoặc module ngầm |
| Kế toán/thuế/hóa đơn pháp định, lương/chấm công/ERP | Ngoài scope; báo cáo chỉ quản trị mô phỏng, không chứng nhận tuân thủ |
| Loyalty/click-and-collect/miễn phí ship theo ngưỡng | Giữ ứng viên CR Phase12, không triển khai sẵn rồi tạo thay đổi giả |
| Công cụ developer/CI/backup | Điều kiện nền/handoff của NFR/TR; không actor mua hàng hoặc bằng chứng production ready |

## Điểm tin cậy và dữ liệu cần giữ đúng nghĩa

Input từ khách/nhân viên/nguồn mock đều phải kiểm dữ liệu/quyền/ngữ cảnh, không lấy nhãn vai trò client hoặc kết quả “đã giao” làm toàn bộ sự thật. Tranh lệch cần giữ hai nguồn và người quyết định; payment đến muộn sau nhả hàng cần OQ-019, không tự cấp lại hàng/hoàn tiền. Định danh dùng chung không đủ để gộp hồ sơ; chỉ trả dữ liệu phù hợp người/đối tượng/quyền.

Những khái niệm dữ liệu dự kiến gồm mẫu/SKU, request, snapshot đơn, cam kết/biến động, nguồn giao, nghĩa vụ/kết quả tiền, hồ sơ hậu mãi và sự kiện/audit. Đây là thuật ngữ logic, **chưa ERD/data dictionary/schema hay API contract**. Không đưa credential, thông tin thẻ/tài khoản hoặc PII thật vào public repo/log. Mọi mã/tình huống ở tài liệu liên quan đều giả lập.

## Cách tái tạo và kiểm sơ đồ

Từ repository root: `python -X utf8 scripts/render_context.py --write` sinh SVG/PNG/Mermaid cùng model; `--check` so cả ba bản, kiểm12 flow/endpoint/9 SH, XML SVG và độ rộng nhãn. Render cần Pillow và font Segoe UI Windows đã có trong môi trường; không kèm binary font hoặc tải asset ngoài. SVG dùng text/font tham chiếu, PNG là bản xem cố định từ cùng tọa độ; không tuyên bố đã mở bằng công cụ BPMN. Mermaid là source context, không BPMN XML.

PNG đã được mở để review: đủ nút/nhãn, hướng mũi tên và chú thích, không thấy chữ cắt/chồng ở bản1650×1080. SVG được kiểm XML/nội dung; chưa kiểm bằng mọi viewer. Đây là review sơ đồ tài liệu, không test hệ thống. 24 OQ vẫn8 partial/16 Open/0 Closed; catalogue80 dòng và priority không đổi. bước 03.01 dừng trước bộ BPMN chi tiết/Phase8/code.
