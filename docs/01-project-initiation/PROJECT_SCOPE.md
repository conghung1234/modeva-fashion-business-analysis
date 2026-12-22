# MODEVA — Project Scope, In Scope & Out of Scope

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-005 |
| Version / ngày | 0.3 / 2026-12-19 |
| Trạng thái | Phạm vi đề xuất, sẽ refine sau elicitation và gate Phase 8 |
| Revision | 0.1: phân biệt core pilot, phạm vi đầy đủ và loại trừ; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Ranh giới

Hệ thống phục vụ một cửa hàng/khu chứa hàng, một nguồn tồn chung, website tiếng Việt responsive và màn hình quản trị/POS; tiền tệ VNĐ. Khách, nhân viên và quản lý làm việc theo vai trò; ma trận phân quyền cụ thể thuộc các phần sau. Facebook/Instagram/tin nhắn là nguồn tư vấn hiện tại: nhân viên ghi yêu cầu vào MODEVA, không giả định tích hợp tự động social commerce.

Phạm vi sản phẩm là toàn bộ yêu cầu gốc Phase 9 và các nghiệp vụ hỗ trợ. Core pilot chỉ là trình tự phát hành, **không tự loại bỏ** phần còn lại. Những mục ngoài core vẫn phải được thực hiện theo bộ prompt trước khi tuyên bố toàn dự án hoàn thành, trừ khi có thay đổi phạm vi được ghi nhận rõ.

## In Scope — sản phẩm

| Nhóm | Core pilot (lát cắt MVP đề xuất) | Hoàn thiện trong phạm vi đầy đủ | BO |
|---|---|---|---|
| Khách hàng và quyền | Đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, phân quyền server, tra đơn của mình | Quản lý khách/nhân viên/quyền đầy đủ và các góc quản trị theo tài liệu | BO-002, BO-006, BO-009 |
| Hàng hóa và tra cứu | Danh mục, sản phẩm/SKU, màu/size, hình ảnh, size guide; trang chủ, tìm/lọc/sắp xếp, chi tiết, lượng sẵn bán | Bộ sưu tập, quản trị media và trải nghiệm hoàn chỉnh theo UI/UX | BO-001, BO-003 |
| Kho và mua hàng | On-hand/reserved/available, nhập kho, điều chỉnh có lý do, lịch sử; giữ/nhả hàng; chống âm và tranh chấp SKU cuối | Nhà cung cấp/purchase order đầy đủ, kiểm kê và cảnh báo thấp, màn hình báo cáo kho | BO-001, BO-009 |
| Bán hàng và đơn | Giỏ, checkout, snapshot giá/địa chỉ; COD và online mock; xác nhận/xử lý/giao/hủy; lịch sử/theo dõi | Hoàn thiện toàn bộ tám trạng thái Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned, gắn với quy trình đổi/trả | BO-001 đến BO-005 |
| Khuyến mãi | Một voucher/đơn trong core theo policy đề xuất; kiểm thời hạn, minimum, cap, quota và khôi phục đúng điều kiện | Quản trị đủ loại promotion/coupon, giới hạn theo khách và policy cộng dồn đã đặc tả | BO-007 |
| Đổi/trả và tiền | Ghi nhận yêu cầu và quyết định thủ công có kiểm soát; thao tác hoàn mock thiết yếu để không bỏ qua nghĩa vụ xử lý ngoại lệ core | Workflow đổi màu/size, chênh lệch, kiểm nhận, thay thế hết hàng; refund toàn phần/một phần theo phạm vi đã chốt | BO-008, BO-009 |
| Báo cáo, xuất và log | Báo cáo quản trị cơ bản về bán hàng, hủy và hoàn mock; audit thao tác nhạy cảm, đối soát số | Dashboard ngày/tháng/năm, đủ mười chỉ số Phase 5, export Excel/CSV, nhật ký và cảnh báo | BO-004, BO-005, BO-009 |
| Tại cửa hàng | POS đơn giản dùng chung giá, voucher, nguồn tồn; ghi đơn/thu tiền mô phỏng | Hoàn thiện giao diện và các ngoại lệ theo yêu cầu MVP POS của prompt | BO-001, BO-003 |
| Trải nghiệm và hậu mãi | Trang chính sách, liên hệ, giới thiệu ở mức đủ để khách biết cách xử lý | Wishlist, review mua hàng và quản trị review, notification nếu được yêu cầu trong thiết kế | BO-003, BO-006, BO-008 |

Đây chưa phải FR hoặc backlog đã baseline; từng chức năng sẽ được đặc tả, ưu tiên và trace ở Phase 2–4. Chính sách một voucher/core là đề xuất cần xử lý xung đột ở elicitation, không được áp đặt như yêu cầu đã phê duyệt. Không cho phép giao diện thể hiện đổi/trả, hoàn tiền hoặc thanh toán thành công nếu backend chưa thực hiện thật.

## In Scope — hồ sơ và chất lượng

- Phân tích đủ Phase 1–5, BPMN AS-IS/TO-BE cho 15 quy trình, bộ BRD/SRS/FRD, business rules, UC/US/AC và RTM có ID xuyên suốt.
- Thiết kế đủ hệ thống/database/OpenAPI và UI/UX trước code; hoàn tất Requirement Review Gate Phase 8.
- Full-stack, database thật, migration/seed, validation client/server, transaction, concurrency và idempotency; tài khoản demo theo vai trò, không dùng tiền thật.
- Dữ liệu demo tối thiểu 60 sản phẩm, 8 danh mục, 200 SKU, 50 khách, 5 nhân viên, 300 đơn trong sáu tháng, 10 promotion và các trường hợp biên. 240 SKU là kịch bản cụ thể, đáp ứng mức tối thiểu 200; 300 đơn là tập tình huống, không dùng thay mẫu vận hành 400 yêu cầu/tháng (ASM-B14).
- Ít nhất 100 TC có ý nghĩa, automated tests phù hợp, kiểm tra desktop/mobile, evidence thật; UAT do AI ghi Simulated UAT.
- Ba Change Requests mô phỏng sau MVP, triển khai ít nhất một CR; cập nhật đồng bộ tài liệu–thiết kế–source–test.
- Docker/CI, hướng dẫn Windows, bàn giao, README hai ngôn ngữ, disclosure AI; demo public chỉ khi đủ điều kiện và quyền.
- Đủ bộ Word/Excel/PDF, case study, CV, câu hỏi phỏng vấn, PPTX và kịch bản theo Phase 15–16; final audit và report theo Phase 17.

Các con số trên là yêu cầu hoàn thành toàn dự án, không phải kết quả của bước 01.01. Chưa có FR, TC hay ứng dụng được xác minh ở phần này.

## Out of Scope — loại trừ hiện tại

| Nội dung loại trừ | Lý do / phương án thay thế |
|---|---|
| Vận hành bán hàng thật hoặc xử lý tiền thật | Sandbox/mock cho payment/refund; demo COD không thu tiền khách |
| Kết nối carrier, ngân hàng và social API production | Dùng adapter/mock hoặc nhập trạng thái có audit; không hứa tracking real-time hoặc đối soát ngân hàng thật |
| Đồng bộ sàn thương mại điện tử, nhiều chi nhánh/chuyển kho | Ngoài kịch bản một điểm tồn; xem xét CR nếu có nhu cầu mới |
| ERP, chấm công/lương, kế toán/thuế và hóa đơn điện tử pháp định | Báo cáo chỉ phục vụ quản trị mô phỏng; không coi đó là hệ thống tuân thủ pháp lý được chứng nhận |
| App mobile native, đa tiền tệ/đa ngôn ngữ | Website responsive tiếng Việt/VNĐ đáp ứng bài toán hiện tại |
| Dự báo bằng AI, định giá động, recommendation cá nhân hóa nâng cao | Chưa có dữ liệu và business case chứng minh ưu tiên |
| Đăng ký dịch vụ trả phí, SLA production hoặc chứng nhận bảo mật | Chưa có ngân sách/quyền; chỉ ghi kiểm thử và giới hạn thực tế |
| Tuyên bố tích điểm, nhận tại cửa hàng, miễn phí ship đã có sẵn | Là các ứng viên CR của Phase 12; ít nhất một CR được chọn mới triển khai sau MVP |

Phí giao cơ bản phục vụ checkout có thể được đặc tả trong baseline; quy tắc miễn phí theo ngưỡng được giữ làm ứng viên CR, tránh triển khai trước rồi tạo thay đổi giả.

## Điều kiện nghiệm thu phạm vi

bước 01.01 hoàn thành khi có sáu tài liệu nền tảng, mục tiêu có ID/cách đo, giả định có nguồn gốc rõ và mô hình chi phí/lợi ích đối chiếu được. Toàn Phase 1 chỉ hoàn thành sau bước 01.02 và bước 01.03. Toàn sản phẩm chỉ hoàn thành khi yêu cầu baseline được trace tới triển khai và kết quả kiểm thử, có audit và công bố phần tồn đọng.

Mọi phát hiện mới ghi rõ tác động tới BO, phạm vi core/đầy đủ, chi phí, thời gian và các tài liệu liên quan. Không thay đổi âm thầm để làm đẹp tỷ lệ hoàn thành. Chỉ bắt đầu phần kế tiếp khi người dùng yêu cầu.
