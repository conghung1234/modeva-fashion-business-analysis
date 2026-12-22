# MODEVA — Project Charter

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-006 |
| Version / ngày | 0.3 / 2026-12-19 |
| Trạng thái | Charter mô phỏng, chưa có phê duyệt doanh nghiệp |
| Revision | 0.1: thiết lập mục đích, quyền hạn, ranh giới và gate; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Lý do khởi tạo

MODEVA mô phỏng cửa hàng bán thời trang qua quầy và mạng xã hội, quản lý đơn bằng Excel và tồn thủ công. Các vấn đề chính là thiếu hàng đúng SKU, nhập sai, phản hồi chậm và số liệu quản trị khó đối chiếu. [Problem Statement](PROBLEM_STATEMENT.md) trình bày chín vấn đề và giả thuyết nguyên nhân; [Overview](PROJECT_OVERVIEW.md) quy định quy mô giả định và nguồn tham khảo.

Mục tiêu trực tiếp của dự án cá nhân là tạo bằng chứng năng lực BA từ problem framing tới traceability, validation và change management. Mục tiêu kinh doanh BO-001 đến BO-009 là đề xuất để kiểm tra tính hợp lý giải pháp; không có doanh nghiệp cam kết thực hiện hoặc xác nhận đạt các mục tiêu đó.

## Mục tiêu và đầu ra cấp cao

- Phân tích bài toán và các phương án giải pháp thay vì mặc định xây website.
- Tạo bộ yêu cầu/quy trình/quy tắc có nguồn, ID và liên kết từ BO tới kiểm thử.
- Thiết kế hệ thống và UI trước phát triển; triển khai tăng dần để kiểm chứng nghiệp vụ cốt lõi.
- Hoàn thiện tài liệu, phần mềm chạy được, dữ liệu mô phỏng, kiểm thử, quản lý thay đổi và bàn giao theo prompt.
- Chuẩn bị portfolio/CV trung thực về AI và mức độ xác minh, giúp người làm giải thích được các quyết định khi phỏng vấn.

Định nghĩa SMART cụ thể nằm tại [Business Objectives](BUSINESS_OBJECTIVES.md); Charter không tạo một bộ target khác. Giảm lỗi từ 4% xuống 1% là mục tiêu giả định trong điều kiện pilot, không phải kết quả dự án đã mang lại.

## Phạm vi và phương thức bàn giao

[Project Scope](PROJECT_SCOPE.md) là định nghĩa phạm vi duy nhất: một nguồn tồn, website và quản trị/POS, thực hiện core trước và hoàn thiện chức năng sau. Tích hợp thanh toán/vận chuyển trong demo là mock/sandbox. Phần mở rộng vẫn nằm trong kế hoạch đầy đủ; không được gọi core xong là toàn dự án xong.

bước 01.01 bàn giao sáu tài liệu: Overview, Charter, Business Case, Problem Statement, Business Objectives và Project Scope (gồm In Scope & Out of Scope). Chủ portfolio cần đọc và tự giải thích trước khi sử dụng. Stakeholder Analysis/RACI và timeline chi tiết chưa nằm trong lượt này.

## Quyền hạn và giới hạn thực thi

| Vai trò trong bối cảnh | Quyền hạn trong mô phỏng / dự án cá nhân |
|---|---|
| Người dùng/chủ portfolio thật | Quyết định phần được thực hiện tiếp và thay đổi giới hạn làm việc; đã cho phép commit/push từng nhóm đầu ra được kiểm tra |
| Chủ cửa hàng giả định | Đại diện nhu cầu kinh doanh trong tình huống; không có chữ ký hoặc ủy quyền thật |
| AI hỗ trợ | Phân tích/soạn tài liệu và thực thi phần được giao; tự quyết định hợp lý trong phần đó, ghi giả định và giới hạn, không tự phê duyệt thay khách hàng |

Các chức danh BA, PO, PM, QA… trong prompt là góc nhìn chuyên môn, không phải các nhân sự thật đã tham gia dự án. Ma trận stakeholder và trách nhiệm chi tiết sẽ làm tại bước 01.02. Không cần hỏi lại cho mỗi commit/push thuộc quyền đã được người dùng cấp, nhưng không vì quyền Git mà mở rộng sang phần khác.

## Các gate cấp cao

| Mốc | Điều kiện |
|---|---|
| Khởi tạo | Hoàn thành bước 01.01/02/03; vấn đề, mục tiêu, giả định, stakeholder và tính khả thi được rà soát |
| Baseline phân tích/thiết kế | Elicitation, BPMN, BRD/SRS/FRD, BRL, UC/US/AC, RTM, database, API và UI thống nhất |
| Requirement Review Gate — Phase 8 | Đủ checklist và không còn mâu thuẫn bắt buộc chưa xử lý; AI chỉ ghi review nội bộ |
| MVP và chất lượng | Chức năng core chạy thật, test và bằng chứng tồn tại; lỗi được ghi đúng trạng thái |
| Thay đổi và bàn giao | Có CR sau MVP, cập nhật artifacts, hướng dẫn cài/vận hành và giới hạn demo |
| Audit và portfolio | Bộ xuất mở được, chỉ số/ảnh/link đúng thực tế, báo cáo cuối không che phần chưa hoàn thành |

Đây là cột mốc logic, chưa là lịch triển khai. Ngày pilot T0 chưa xác định; không dùng mốc 90 ngày của BO làm lời hứa hoàn thành code trong 90 ngày.

## Tài nguyên và ràng buộc

Giả định thực hiện trên Windows với Git, runtime và môi trường database/container được xác minh trước phần phát triển. Docker daemon từng chưa sẵn sàng ở lượt kiểm tra ban đầu; phải kiểm tra lại khi cần chạy ứng dụng. Chưa mua dịch vụ hoặc chốt phiên bản công nghệ.

[Business Case](BUSINESS_CASE.md) dùng 48.000.000 VNĐ công sức core quy đổi, chưa phải ngân sách chi thật hay tổng chi phí toàn dự án. Chi phí mở rộng, dịch vụ thật và tích hợp production chưa xác định, sẽ ước lượng lại sau thiết kế. Không dùng dự trù này để khẳng định dự án thương mại khả thi.

## Rủi ro và tiêu chí dừng

Rủi ro cấp cao gồm phạm vi lớn so với dự án cá nhân, dữ liệu giả định không phản ánh khách hàng thật, lợi ích vượt thực tế, dữ liệu đầu vào sai, concurrency/đối soát và thiếu điều kiện deploy. Business Case phân tích xử lý ban đầu; Risk Register đầy đủ thuộc bước 01.03.

Nếu phát hiện thiếu đầu vào bắt buộc hoặc môi trường không đáp ứng, ghi Blocked ở đúng phần, lưu tiến độ thay vì tuyên bố hoàn thành. Nếu core không chứng minh được nghiệp vụ hoặc dữ liệu mất nhất quán, sửa và kiểm tra lại trước phát hành. Nếu xét triển khai thật, phải so sánh giải pháp sẵn có, xác minh dữ liệu và quyền sử dụng trước quyết định đầu tư.

## Trạng thái chấp thuận

Người dùng đã yêu cầu thực hiện bước 01.01 và cho phép xuất bản các nhóm kết quả đã kiểm tra lên GitHub. Đây là ủy quyền làm việc trên portfolio, **không phải khách hàng thật phê duyệt Charter**, nghiệm thu hệ thống hay xác nhận hiệu quả kinh doanh. Không có chữ ký, người phê duyệt hoặc ngày sign-off giả lập dưới danh nghĩa thật.
