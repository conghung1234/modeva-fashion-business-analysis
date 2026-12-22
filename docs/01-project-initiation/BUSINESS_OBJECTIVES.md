# MODEVA — Business Objectives

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-003 |
| Version / ngày | 0.3 / 2026-12-19 |
| Trạng thái | Mục tiêu đề xuất trong mô phỏng; chưa cam kết hoặc đạt kết quả |
| Revision | 0.1: BO và cách đo ở mức khởi tạo; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Cách đọc chỉ tiêu

Mọi baseline và target số dưới đây là **giả định thiết kế**, không phải benchmark ngành. Quy mô cơ sở là 400 yêu cầu mua hợp lệ/tháng (ASM-B04). “Hợp lệ” nghĩa là khách thể hiện ý định mua, đã xác định được sản phẩm/số lượng và thông tin liên hệ cần thiết; không đếm tin nhắn hỏi giá hoặc spam. Phải có sổ tiếp nhận cả yêu cầu bị từ chối trước tạo đơn, nếu không tỷ lệ thiếu hàng sẽ bị thấp giả.

Mốc T0 là ngày bắt đầu pilot có giám sát sau khi hệ thống đã qua kiểm thử và đối soát tồn mở đầu. T0 chưa có ngày lịch. Nếu là cửa hàng thật: đo baseline bốn tuần trước T0; đánh giá từ T0+60 đến T0+90 ngày. Hiện không có pilot thật; không được ghi target thành kết quả đạt được. Chi tiết KPI sẽ mở rộng ở bước 01.03.

## Danh mục mục tiêu SMART

| ID | Mục tiêu và thời hạn | Baseline → target đề xuất | Cách đo / nguồn dự kiến | Điều kiện và giới hạn |
|---|---|---|---|---|
| BO-001 | Đến T0+90, giảm nhận yêu cầu rồi từ chối/hủy vì thiếu SKU và bảo toàn tồn khi bán đồng thời | 4% → ≤1% (16 → ≤4/400 ở quy mô cơ sở) | Số yêu cầu đã nhận nhưng thất bại vì thiếu SKU / tổng yêu cầu hợp lệ cùng kỳ; lý do hủy và sổ tiếp nhận | Tách khách tự hủy/không nhận hàng; test invariant không âm kho độc lập với KPI kinh doanh |
| BO-002 | Đến T0+90, giảm lỗi nhập liệu cần sửa sau tiếp nhận | 8% → ≤2% (32 → ≤8/400) | Số yêu cầu có ít nhất một lỗi do nhập SKU/số lượng/địa chỉ/liên hệ / tổng yêu cầu hợp lệ; log sửa và lý do | Mỗi yêu cầu tính một lần; khách đổi ý không tính là nhập sai; cần người rà soát nguyên nhân |
| BO-003 | Đến T0+90, giảm thời gian thao tác tiếp nhận trung bình mà không tăng sai sót | 12 → ≤8 phút/yêu cầu | Tổng phút thao tác chủ động / số yêu cầu hợp lệ trong mẫu quan sát; không gồm chờ khách, đóng gói, vận chuyển hoặc xử lý hủy | So sánh cùng loại đơn và cách lấy mẫu; kiểm tra đồng thời BO-001/002, không “nhanh” nhờ bỏ kiểm tra |
| BO-004 | Đến T0+90, ≥95% mốc xử lý nội bộ được ghi nhận trong 15 phút sau sự kiện | Chưa đo → ≥95% | Mốc có thời gian ghi nhận trừ thời gian sự kiện ≤15 phút / tổng mốc nội bộ bắt buộc; sự kiện được ghi đối chứng khi pilot | Chỉ xác nhận/đóng gói/bàn giao/hủy do shop kiểm soát; không hứa theo dõi real-time từ carrier mock |
| BO-005 | Tại lần chốt tháng thứ ba sau T0, tổng hợp báo cáo quản trị trong ≤1 giờ và đối soát được | 6 → ≤1 giờ công/kỳ tháng | Nhật ký bắt đầu/kết thúc báo cáo và bảng đối chiếu đơn–thanh toán–hoàn tiền; tổng phải khớp fixture tính độc lập | Không coi tiền COD shop đã nhận là doanh thu mặc định; chưa bao gồm báo cáo thuế/kế toán pháp định |
| BO-006 | Đến T0+90, ≥95% đơn mới của khách có định danh được liên kết đúng hồ sơ khách | Chưa đo → ≥95% | Đơn gắn đúng hồ sơ / đơn mới có dữ liệu định danh đủ theo policy; rà mẫu đối chứng | Không tự gộp mọi người chung số điện thoại; khách tại quầy ẩn danh tách khỏi mẫu, vẫn có tổng đơn kiểm soát |
| BO-007 | Trước pilot, 100% bộ tình huống voucher ưu tiên đạt quyết định giá mong đợi | Chưa có hệ thống → 100% case đã thống nhất | Case đạt expected / case ưu tiên đã baseline; gồm thời hạn, minimum, trần giảm, quota, cộng dồn | Đây là tiêu chí xác minh phần mềm, không phải giảm thất thoát đã đo; quota phải kiểm tra đồng thời |
| BO-008 | Đến T0+90, 100% hồ sơ đổi/trả được tiếp nhận có liên kết đơn gốc và kết quả kiểm nhận trước xử lý kho/tiền | Chưa đo → 100% | Hồ sơ đủ liên kết/quyết định kiểm nhận / tổng yêu cầu đổi trả tiếp nhận; log tiếp nhận đối chiếu log xử lý | Theo dõi cả yêu cầu bị từ chối; thời hạn và thẩm quyền phải chốt sau elicitation, không tự hứa chính sách 7/30 ngày |
| BO-009 | Trước pilot, mọi nhóm thao tác nhạy cảm trong phạm vi đều có quyền kiểm soát server và audit | Chưa có hệ thống → 100% nhóm đã liệt kê | Ma trận quyền, negative tests và log: sửa đơn/giá, điều chỉnh kho, voucher, đổi/trả/hoàn tiền, phân quyền | Cần đánh giá cả hành động bị từ chối; log không chứa mật khẩu/token; không lấy việc ẩn nút làm bằng chứng bảo vệ |

## Liên kết với vấn đề và phạm vi

| Vấn đề | BO liên quan | Khả năng dự kiến hỗ trợ |
|---|---|---|
| PB-001 | BO-001 | SKU, tồn dùng chung, giữ hàng, kiểm kê |
| PB-002 | BO-002 | Trường bắt buộc, validation, tra SKU và lịch sử sửa |
| PB-003 | BO-003 | Tiếp nhận tập trung, dữ liệu dùng lại, tìm kiếm |
| PB-004 | BO-004, BO-005 | Trạng thái đơn/giao/thanh toán phân biệt và có lịch sử |
| PB-005 | BO-005 | Công thức chỉ số thống nhất, báo cáo và đối soát |
| PB-006 | BO-006 | Hồ sơ khách/địa chỉ, quy tắc nhận diện có kiểm tra |
| PB-007 | BO-007 | Policy giá/voucher, kiểm tra điều kiện tập trung |
| PB-008 | BO-008 | Tiếp nhận, quyết định đổi/trả, cách ly hàng chờ kiểm |
| PB-009 | BO-009 | Phân quyền server và audit theo thao tác |

## Xác minh và điều chỉnh

BO là định nghĩa duy nhất tại tài liệu này; tài liệu khác tham chiếu ID thay vì tự đổi target. Baseline chưa biết được giữ “Chưa đo”, không tự điền 0%. FR/BRL/UC/TC chưa đặc tả nên chưa được gán liên kết hoàn thành. Khi Phase 2 hoặc test cho thấy mục tiêu không phù hợp, ghi lý do và revision, không sửa ngầm để làm đẹp kết quả.

Khi phỏng vấn, có thể giải thích: “Tôi đặt mục tiêu có mẫu số, thời hạn tương đối và cách lấy bằng chứng. Chỉ tiêu vận hành cần pilot thật; kiểm thử chức năng không chứng minh cửa hàng đã giảm lỗi hoặc tăng doanh thu.”
