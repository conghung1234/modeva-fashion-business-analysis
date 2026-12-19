# Giả định và điểm cần kiểm chứng

Đây là sổ giả định quản lý thực thi, chưa phải phân tích giả định kinh doanh của Phase 1.

| ID | Giả định / điều kiện | Trạng thái | Cách xử lý |
|---|---|---|---|
| ASM-001 | Toàn bộ tình huống MODEVA phục vụ học tập và portfolio; không có khách hàng thật. | Được quy định trong prompt | Ghi nhãn dữ liệu mô phỏng trên các tài liệu liên quan. |
| ASM-002 | Người dùng muốn tiếp tục từng phần qua các lượt riêng. | Được xác nhận trong yêu cầu | Kết thúc mỗi phần bằng báo cáo và prompt tiếp theo; không tự làm phần mới. |
| ASM-003 | Dùng tài khoản GitHub `conghung1234` hiện có để lưu dự án. | Đăng nhập đã xác minh | Kiểm tra đúng chủ sở hữu và remote; không ghi token vào file hoặc log. |
| ASM-004 | Có thể dùng môi trường local Windows để phát triển ứng dụng ở các lượt sau. | Mới kiểm tra công cụ, chưa xác minh đủ runtime | Kiểm tra lại package manager, Docker daemon, database và phiên bản ở phần nền tảng kỹ thuật. |
| ASM-005 | Các phần đã chia vừa một lượt làm việc. | Ước lượng, không phải cam kết thời gian | Nếu vượt dung lượng phiên, lưu tiến độ; tiếp tục chính phần đó. Có thể tách ID hậu tố và cập nhật phụ thuộc trước khi làm. |
| ASM-006 | Có thể triển khai demo công cộng bằng dịch vụ phù hợp. | Chưa xác minh tài khoản, quota hoặc chi phí | Đánh giá tại Phase 13; không tự đăng ký dịch vụ trả phí hoặc tạo URL giả. |
| ASM-007 | Các chỉ tiêu số lượng trong prompt là mức tối thiểu về độ bao phủ. | Được quy định trong prompt | Không tạo nội dung lặp để đạt chỉ tiêu; đo số lượng thật tại các gate. |
| ASM-008 | Công cụ xuất tài liệu và thiết kế có thể sử dụng được ở các lượt tương ứng. | Chưa kiểm chứng | Đọc hướng dẫn công cụ khi thực hiện; kiểm tra mở file và bố cục thật, ghi Blocked khi thiếu điều kiện. |
