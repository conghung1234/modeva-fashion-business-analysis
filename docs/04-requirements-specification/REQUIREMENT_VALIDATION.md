# MODEVA — Requirement Validation và đầu vào thiết kế web

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-085 |
| Phần / trạng thái | Snapshot bước 04.07; Draft/Proposed, mô phỏng; gate hiện hành tại REQUIREMENTS_REVIEW |
| Kết luận | Có bộ đặc tả core để tiếp tục thiết kế có điều kiện; chưa baseline/sign-off/gate8 hoặc đủ điều kiện code |

## Checklist review

| Kiểm | Kết quả / bằng chứng | Còn cần |
|---|---|---|
| Nguồn, ID, phạm vi | 80 yêu cầu/41 FR/15 NFR từ [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md); không renumber | Xác nhận nghiệp vụ thật nếu dùng ngoài portfolio |
| Rules và trace | 38 BRL từ81 UC/Rn, liên kết UC/story có thật qua [catalogue](BUSINESS_RULES_CATALOGUE.md) | Rule theo FR/UC còn trống được hiện riêng trong RTM; không tự suy rule từ cùng một UC |
| Core và full scope | 31 FR core/40 stories/120 AC; 10 FR ngoài core giữ backlog | Không coi trace story là đã kiểm mọi AC với từng FR |
| Quyết định | [4 bảng](DECISION_TABLES.md),28 dòng/108 tổ hợp khớp duy nhất qua pipeline | Policy/authority/proof còn mở giữ chờ/từ chối |
| Trạng thái | [8 state/11 cạnh candidate](../../diagrams/uml/states.md), phân biệt đơn/tiền/giao/việc | Chốt mốc Pending/Confirmed, Completed, Returned toàn/phần và mapping POS trước code |
| Quyền | [6 roles/86 actions](ROLE_PERMISSION_MATRIX.md); Admin kỹ thuật riêng, C có điều kiện | Server enforcement/permission tests Not Run |
| Testability | 120 Gherkin có Given/When/Then và ba loại ca mỗi story | TC canonical chưa cấp, product/API/E2E/UAT Not Run |
| Ngưỡng phi chức năng | NFR-010/011 định lượng Blocked bởi OQ-021/022 | Chốt tải/ngưỡng/phục hồi và chạy đo/restore đúng phase |
| Điểm mở | [24 OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md):8 partial Proposed/16 Open/0 Closed | Không đóng OQ bằng Given thuận lợi hoặc review tài liệu |
| Thay đổi | [Log](CHANGE_REQUEST_LOG.md) phân biệt revision nháp với CR chính thức | Chưa baseline, chưa CR Approved/Implemented |
| Liên kết/xuất | Chạy pipelines và check_documents; kết quả thật ghi ở review bước 04.07 | Mở workbook trong Excel thực tế là kiểm riêng với kiểm XLSX/Artifact Tool |

<a id="web-design-handoff"></a>
## Hướng giao diện web core

Định hướng đề xuất cho phần thiết kế: cửa hàng thời trang sáng, thoáng, ảnh sản phẩm là trọng tâm. Nền kem nhạt `#FBF9F6`, chữ đậm `#202423`, nút chính xanh `#245E4A`, nhấn phụ nâu `#B97946`. Chưa kiểm contrast trên giao diện thực; màu trạng thái luôn có nhãn chữ. Dùng một font dễ đọc tiếng Việt, hệ khoảng cách thống nhất và một hành động chính rõ trong mỗi vùng.

| Khu vực | Bố cục / tương tác cần thiết | Trace nguồn |
|---|---|---|
| Cửa hàng | Thanh tìm kiếm dễ thấy, danh mục gọn; bộ lọc cạnh trái desktop và panel trên mobile. Lưới đề xuất4 cột desktop/2 cột mobile, cần thử trên nội dung thực | US-005…007, FR-002/003 |
| Chi tiết / giỏ | Ảnh và bảng đo đúng mẫu; chọn màu/size theo SKU, size hết có nhãn. Nút thêm giỏ nổi bật; tổng tiền, ưu đãi và thay đổi giá giải thích gần thao tác | US-007…009, BRL-010…016 |
| Checkout | Form chia nhóm liên hệ–nhận hàng–tiền; giữ dữ liệu khi lỗi. Hiện snapshot/tổng trước xác nhận, cảnh báo thay đổi SKU/giá; retry tra kết quả gốc | US-010…013, DT-01 |
| Đơn của khách | Timeline ngắn, tách trạng thái đơn/tiền/giao và việc chờ. Hiện “Đã gửi yêu cầu hủy” khác “Đã hủy”; chưa đủ proof thì hướng dẫn bước hợp lệ | US-015…020, BRL-020/025 |
| Vận hành | Sidebar theo capability, danh sách có lọc/tìm; mở chi tiết rõ SKU, người phụ trách, phiên bản và việc còn. Tách request–approve–execute, xác nhận tác động trước thao tác nhạy cảm | US-021…039, Role & Permission Matrix |
| Admin | Khu quản trị tài khoản/tập quyền riêng, không tự có nút duyệt hoàn hoặc điều chỉnh kho vì role Admin | US-040, BRL-029 |

Mọi màn hình tương lai cần thiết kế đủ loading, empty, validation error, lỗi truy vấn, không đủ quyền, kết quả chưa rõ và thành công. Không dùng empty thay lỗi hoặc hiện paid từ return page. Form có label luôn thấy, lỗi sát field kèm tóm tắt, focus/keyboard rõ; bảng rộng có cách đọc trên mobile. Không dùng màu đơn lẻ để truyền trạng thái, không quảng cáo đạt chuẩn accessibility khi chưa đo.

Đường trình bày mô phỏng sau khi có prototype: (1) Guest tìm/chọn SKU → giỏ → checkout mock → theo dõi; (2) Sales tiếp nhận → Warehouse bàn giao, chỉ rõ quyền mỗi bên; (3) gửi yêu cầu hủy/trả → Manager xét theo nguồn, có ca chờ/không đủ điều kiện. Hiện tại các đường này là kịch bản thiết kế, chưa demo tương tác chạy thật. Người trình bày giải thích vấn đề, quyết định core, trade-off và evidence; không nhận đây là dự án khách hàng thật.

## Đủ18 loại đầu ra theo cấu trúc Phase4

| Loại | Hiện vật nháp hiện có |
|---|---|
| 1 BRD | [BRD](BRD.md) |
| 2 SRS | [SRS](SRS.md) |
| 3 FRD | [FRD](FRD.md) |
| 4 Business Rules | [38 BRL](BUSINESS_RULES_CATALOGUE.md) |
| 5 Use Case Diagram | [UML overview](../../diagrams/uml/README.md) |
| 6 Use Case Specification | [27 UC/core ưu tiên](use-cases/README.md) |
| 7 User Stories | [40 stories](user-stories/README.md) |
| 8 Acceptance Criteria | [120 AC](ACCEPTANCE_CRITERIA.md) |
| 9 Product Backlog | [Core backlog](../08-product-backlog/PRODUCT_BACKLOG.md) |
| 10 Sprint Backlog | [Candidate](../08-product-backlog/SPRINT_BACKLOG.md) |
| 11 RTM | [Trace và Excel](RTM.md) |
| 12 Data Dictionary | [Dữ liệu logic](DATA_DICTIONARY.md) |
| 13 CRUD Matrix | [CRUD](CRUD_MATRIX.md) |
| 14 Role & Permission | [Quyền](ROLE_PERMISSION_MATRIX.md) |
| 15 Decision Tables | [Quyết định core](DECISION_TABLES.md) |
| 16 State Transition | [Trạng thái đơn](../../diagrams/uml/states.md) |
| 17 Change Request Log | [CR log,0 CR chính thức](CHANGE_REQUEST_LOG.md) |
| 18 Validation Checklist | Tài liệu này |

Đủ loại tài liệu khác với hoàn tất toàn phạm vi: UC chi tiết5 FR ngoài core hoãn; stories chỉ core; Screen/API/TC/implementation/test chưa có. Mục tiêu100 TC thuộc phần kiểm thử sau, không gọi120 AC là120 TC hoặc Passed. Các nút kết thúc Activity vẫn ở System; Sequence giữ1 actor+2 boundary+1 control+1 entity, Use Case giữ boundary/actor theo mẫu đã chốt.

## Gate hiện hành sau bước 07.05

Các mục Screen/API/11cạnh/màu UX phía trên là snapshot bước 04.07. [bước 08.01 Requirement Review](REQUIREMENTS_REVIEW.md) là kết luận gate hiện hành: **Blocked**, chưa cho phép code. Đã có [44ScreenIDs/low-high](../07-ui-ux-design/UI_REVIEW.md), [Design System](../../designs/design-system/DESIGN_SYSTEM.md), [MongoDB model](../06-system-design/DATABASE_DESIGN.md) và [8states/12cạnh](../06-system-design/STATE_DESIGN.md). UI chưa là app/API/DB/UAT; API bước 06.05/06 và quyết định core còn thiếu.

Gate rà68 Must Have theo tầng BR/SHR/FR/NFR/TR, phân biệt criterion/verification basis với AC story-level và test thực thi. NFR010/011 vẫn thiếu target; không đòi load/restore/UAT chạy trước khi có code. Giữ24OQ/15BRL-gap paths/13coreScreen-gap paths và các mục full scope hoãn; xem report hiện hành để biết điều kiện mở lại gate.
