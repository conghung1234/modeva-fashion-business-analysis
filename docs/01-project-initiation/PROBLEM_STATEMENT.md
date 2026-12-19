# MODEVA — Problem Statement

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-002 |
| Version / ngày | 0.3 / 2026-12-19 |
| Trạng thái | Phân tích giả thuyết; chưa xác minh bằng dữ liệu hoặc phỏng vấn thật |
| Revision | 0.1: nhóm vấn đề, chuỗi 5 Whys và kế hoạch xác minh; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Phát biểu vấn đề

Trong kịch bản một cửa hàng và một kho dùng chung, MODEVA ghi đơn qua nhiều kênh nhưng chưa có nguồn dữ liệu thống nhất về SKU, lượng hàng đã hứa bán và trạng thái xử lý. Nhân viên phải hỏi nhau hoặc đối chiếu Excel trước khi xác nhận. Điều này có thể dẫn đến nhận đơn thiếu hàng, nhập sai thông tin, chậm phản hồi và báo cáo không nhất quán. Đây là giả thuyết cần kiểm chứng, không phải kết luận audit doanh nghiệp thật.

## Danh mục vấn đề và tác động

ID PB là mã vấn đề, chưa phải Business Requirement. BO tham chiếu [danh mục mục tiêu](BUSINESS_OBJECTIVES.md).

| ID | Biểu hiện từ prompt / ví dụ mô phỏng | Tác động | Baseline giả định hoặc dữ liệu cần có | BO |
|---|---|---|---|---|
| PB-001 | Không biết còn đúng size/màu, nhận đơn SKU đã hết | Hủy do thiếu hàng; mất công tư vấn; giảm tin cậy | 16/400 yêu cầu mua hợp lệ bị từ chối/hủy do thiếu hàng sau khi đã nhận (ASM-B06) | BO-001 |
| PB-002 | Gõ nhầm số lượng, SKU, số điện thoại hoặc địa chỉ | Gọi lại khách, sửa đơn và rủi ro giao sai | 32/400 yêu cầu có ít nhất một lỗi nhập liệu (ASM-B07) | BO-002 |
| PB-003 | Tra tin nhắn, Excel và hỏi kho khi tiếp nhận | Tăng thời gian thao tác; nhân viên không biết bước tiếp | 12 phút thao tác/yêu cầu hợp lệ, chưa gồm đóng gói và vận chuyển (ASM-B08) | BO-003 |
| PB-004 | Không phân biệt đã giao, khách đã trả COD và shop đã nhận tiền | Báo trạng thái sai; khó đối soát và xử lý hỏi đáp | Chưa có baseline số; cần lịch sử trạng thái và xác nhận thu tiền | BO-004, BO-005 |
| PB-005 | Tổng hợp doanh thu thủ công; không biết sản phẩm bán chạy | Ra quyết định nhập hàng/khuyến mãi dựa cảm tính | 6 giờ công cho báo cáo tháng gồm đối chiếu số tổng; chưa tính kế toán pháp định (ASM-B09) | BO-005 |
| PB-006 | Cùng khách nhưng tên/số điện thoại không chuẩn giữa các kênh | Khó tra lịch sử và xử lý hậu mãi | Chưa đo tỷ lệ trùng; cần mẫu dữ liệu khách đã ẩn danh | BO-006 |
| PB-007 | Quy tắc voucher và cộng dồn chưa thống nhất | Có thể giảm quá mức hoặc xử lý mỗi nhân viên một cách | Chưa có số liệu thiệt hại; cần ví dụ đơn và policy | BO-007 |
| PB-008 | Đổi size khi hết hàng, hàng trả chưa kiểm tra đã cộng lại kho | Hứa đổi không thực hiện được; bán nhầm hàng không đạt | Chưa có baseline; cần hồ sơ đổi/trả và kiểm nhận | BO-008 |
| PB-009 | Không rõ ai sửa giá, điều chỉnh kho hay trạng thái đơn | Khó truy nguyên lỗi và phân trách nhiệm | Chưa đo sự cố; cần quyền, log và quy trình phê duyệt | BO-009 |

Một yêu cầu mua có thể vừa thiếu hàng vừa có lỗi nhập liệu. Không cộng PB-001 và PB-002 thành một tỷ lệ lỗi tổng, và không nhân các tỷ lệ này với doanh thu để gọi là thiệt hại đã xảy ra.

## Root Cause Analysis — 5 Whys

Các chuỗi sau là **giả thuyết phân tích mô phỏng**. Trong dự án thật phải hỏi và kiểm chứng từng mắt xích; không mặc định năm lần hỏi luôn tìm ra nguyên nhân duy nhất.

### Nhận đơn thiếu SKU (PB-001)

1. Vì sao khách được nhận đơn dù thiếu đúng size? Nhân viên thấy số lượng cấp mẫu còn hàng.
2. Vì sao số cấp mẫu không đủ? Các tổ hợp màu/size không được đối chiếu riêng tại thời điểm xác nhận.
3. Vì sao kiểm riêng vẫn có thể nhận trùng? Hai kênh có thể cùng thấy chiếc cuối trước khi Excel cập nhật.
4. Vì sao chưa thấy lượng đã hứa cho khách khác? Chưa ghi nhận giữ hàng chung ngay lúc cam kết.
5. Vì sao thiếu điểm giữ hàng chung? Quy trình bán đa kênh phát triển từ cách ghi chép thủ công, chưa có chủ sở hữu dữ liệu và quy tắc cập nhật thống nhất.

Nguyên nhân ứng viên: thiếu kiểm soát tồn ở cấp SKU và thiếu thao tác cam kết tồn dùng chung. Đối chứng: nếu dữ liệu đúng nhưng hàng thất lạc, cần bổ sung kiểm kê thay vì chỉ thêm tính năng reservation.

### Lỗi và chậm tiếp nhận (PB-002, PB-003, PB-006)

1. Vì sao đơn phải sửa? Nội dung từ tin nhắn được gõ lại hoặc sao chép thiếu trường.
2. Vì sao lỗi không bị chặn? Chưa có trường bắt buộc, danh sách SKU và kiểm tra định dạng thống nhất.
3. Vì sao cùng khách có nhiều bản ghi? Các kênh lưu tên tự do và số điện thoại theo nhiều cách.
4. Vì sao nhân viên tự xử lý? Chưa thống nhất quy tắc nhập, nhận diện khách và sửa đơn.
5. Vì sao chưa có chuẩn? Vai trò chịu trách nhiệm chất lượng dữ liệu và phản hồi lỗi chưa được xác định rõ.

Nguyên nhân ứng viên: chuẩn dữ liệu và trách nhiệm chưa rõ; giải pháp phải gồm hướng dẫn nhập và phản hồi, không chỉ biểu mẫu. Cần kiểm tra xem lỗi bắt nguồn từ khách cung cấp sai hay nhân viên nhập sai để không gán nhầm nguyên nhân.

### Báo cáo và trạng thái không khớp (PB-004, PB-005)

1. Vì sao tổng doanh thu thay đổi giữa hai file? Mỗi người chọn trạng thái tính vào tổng khác nhau.
2. Vì sao trạng thái khác nhau? Giao xong, hoàn tất thu hộ và nhận tiền về shop chưa được tách rõ.
3. Vì sao hoàn tiền không phản ánh đủ? Đổi/trả theo dõi riêng, thiếu liên kết giao dịch gốc.
4. Vì sao khó đối chiếu? Đơn và thanh toán chưa có ID dùng chung giữa các sổ.
5. Vì sao thiếu chuẩn? Chưa định nghĩa chủ sở hữu chỉ số, công thức và mốc thời gian ghi nhận thống nhất.

Nguyên nhân ứng viên: ngữ nghĩa dữ liệu và liên kết giao dịch; không phải mặc định thiếu công cụ vẽ biểu đồ. Cần đối chiếu một kỳ bán, giao, thu hộ và hoàn tiền trước khi chốt công thức báo cáo.

### Khuyến mãi, đổi trả và quyền không đồng nhất (PB-007 đến PB-009)

1. Vì sao khách nhận cách xử lý khác nhau? Nhân viên áp dụng theo trao đổi riêng.
2. Vì sao phải tự diễn giải? Điều kiện, ngoại lệ và thẩm quyền chưa thành văn bản chung.
3. Vì sao quản lý không phát hiện ngay? Chưa có điểm kiểm soát và lịch sử thao tác.
4. Vì sao không đối chiếu được? Thay đổi không gắn actor, thời điểm, lý do và đơn/SKU liên quan.
5. Vì sao chưa thiết lập? Công việc được ưu tiên xử lý nhanh theo từng đơn hơn là thiết kế kiểm soát xuyên suốt.

Nguyên nhân ứng viên: thiếu policy và audit. Cần làm rõ mức kiểm soát hợp lý để tránh tăng thời gian tiếp nhận, mâu thuẫn BO-003.

## Dữ liệu cần kiểm chứng tiếp

Ở Phase 2, lập câu hỏi cho từng PB: kiểm nhận hàng thực tế so với sổ, lần bán SKU cuối, mẫu đơn phải sửa, thời gian thao tác theo bước, báo cáo tháng và hồ sơ đổi/trả. Nếu có dữ liệu thật, cần loại thông tin cá nhân trước phân tích. Trong phạm vi portfolio chỉ tạo dữ liệu mô phỏng có nhãn và giữ các baseline hiện tại ở trạng thái chưa kiểm chứng.

Giải pháp ứng viên và chi phí được phân tích ở Business Case; không dùng việc đã chọn làm portfolio để khẳng định xây phần mềm riêng là lựa chọn kinh doanh tốt nhất.
