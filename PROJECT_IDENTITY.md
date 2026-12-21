# MODEVA — Fashion Commerce & Store Operations

**Trạng thái runtime hiện hành: P09-08 đã triển khai local; chưa deploy.** Có thanh toán online mock own với durable intent/nguồn/ghi sổ/unknown và recovery qua reload sau checkout/Pending. Thu mock không tự Confirmed/giao/recognition. Xem [tiến độ](PROGRESS.md) và [payment guide](docs/09-development/PAYMENT_GUIDE.md). Các mô tả giai đoạn thiết kế bên dưới giữ bối cảnh lúc đổi tên P06-04.

Tên hiện hành được người dùng chọn ở P06-04: **MODEVA — Fashion Commerce & Store Operations**. Repository: [modeva-fashion-commerce](https://github.com/conghung1234/modeva-fashion-commerce). Định hướng: portfolio **Developer Intern và Business Analyst Intern**.

MODEVA mô phỏng một shop thời trang bán web/quầy với nguồn tồn SKU chung; mọi stakeholder, khảo sát, cuộc phỏng vấn và tình huống kinh doanh đều phục vụ học tập. Không có khách hàng, giao dịch tiền hoặc số liệu kinh doanh thật.

| Góc nhìn | Bằng chứng hiện có | Mốc tiếp theo |
|---|---|---|
| Business Analyst | Bối cảnh, elicitation mô phỏng, BPMN, UC/stories/AC/rules/quyền/trace; UX Foundation và44 Screen ID Proposed | Wireframe/mockup, exact AC→Screen validation và quản lý thay đổi theo tiến trình |
| Developer | Kiến trúc/schema/transaction contracts; Sequence/State; Design System/token/logo và component gallery HTML có browser QA | API contracts, UI nghiệp vụ, ứng dụng UI–API–MongoDB sau gate, kiểm thử và deploy |

[Database diagram và4 view chi tiết](diagrams/erd/README.md), [10 Sequence](diagrams/uml/sequences/README.md) và [tiến độ thực tế](PROGRESS.md) giúp người xem phân biệt thiết kế với phần đã thực thi. Ở snapshot đổi tên P06-04 chưa có ứng dụng chạy; hiện đã có runtime local theo trạng thái đầu file, chưa website deploy hoặc kinh nghiệm vận hành doanh nghiệp thật.

Đổi tên trên cùng repository GitHub, giữ lịch sử commit, nhánh và quyền công bố. `origin` được cập nhật URL mới. Tên repository, đường dẫn và mục tiêu BA trong tài liệu/prompt/biên bản lịch sử mô tả thời điểm cũ; các quyết định hiện hành ở đây và DEC-094 ưu tiên áp dụng. Không sửa lời stakeholder hoặc viết lại lịch sử để đổi nhận diện.

Thư mục làm việc hiện hành: `D:\web\modeva-fashion-commerce`; các công cụ tài liệu dùng đường dẫn tương đối theo repository. Nhận diện này không đổi80 yêu cầu, phạm vi core/hoãn, quyền hoặc trạng thái test.
