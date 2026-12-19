# MODEVA — Hệ thống thương mại điện tử và quản lý cửa hàng thời trang

Dự án mô phỏng phục vụ học tập và portfolio ứng tuyển **Business Analyst Intern**. Trọng tâm là phân tích nghiệp vụ, tính nhất quán tài liệu và khả năng truy xuất yêu cầu.

**Trạng thái hiện tại:** Phase 1 đủ 18 loại nội dung khởi tạo trong 17 tài liệu, đã review nội bộ. P02-01…03 hoàn thành đầu ra/review nội bộ: sáu bản ghi nguồn mô phỏng, ba biên bản và năm phân tích xung đột. P02-04 đang thực hiện. Số liệu kinh doanh, điểm stakeholder, phân công, effort và công suất vẫn là đề xuất/mô phỏng chưa được doanh nghiệp thật xác nhận. Chưa lập trình ứng dụng, chưa có kết quả kiểm thử sản phẩm hoặc website demo.

MODEVA là cửa hàng thời trang giả định tại Việt Nam. Bài toán dự kiến bao gồm các kênh bán hàng phân tán, tồn kho theo size/màu, đơn hàng, khuyến mãi, đổi trả và báo cáo. Mọi stakeholder, khảo sát và số liệu giả lập sẽ được ghi nhãn mô phỏng.

[Prompt gốc đầy đủ](docs/project-control/MASTER_PROMPT.txt) được lưu để đối chiếu; [Project Scope](docs/01-project-initiation/PROJECT_SCOPE.md) ghi phạm vi công khai; chỉ dẫn mới nhất của người dùng và prompt phần cụ thể được ưu tiên. Mỗi lượt chỉ làm một phần; người dùng yêu cầu tiếp tục để chuyển sang phần kế tiếp. Theo quyền Git người dùng vừa cấp lại, mỗi nhóm kết quả có ý nghĩa đã kiểm tra được commit và push ngay. Chỉ lập trình ứng dụng sau khi hoàn tất phân tích, thiết kế và Requirement Review Gate ở Phase 8.

## Hồ sơ dự án

- [Bản giới thiệu tiếng Anh](README.md)
- [Kiểm tra môi trường và GitHub](docs/project-control/ENVIRONMENT_CHECK.md)
- [Nhật ký quyết định](DECISION_LOG.md)
- [Giả định](ASSUMPTIONS.md)
- [Tiến độ](PROGRESS.md) và [phần tiếp theo](NEXT_STEPS.md)
- [Tổng quan dự án](docs/01-project-initiation/PROJECT_OVERVIEW.md)
- [Project Charter](docs/01-project-initiation/PROJECT_CHARTER.md)
- [Business Case](docs/01-project-initiation/BUSINESS_CASE.md)
- [Phân tích vấn đề](docs/01-project-initiation/PROBLEM_STATEMENT.md)
- [Mục tiêu nghiệp vụ](docs/01-project-initiation/BUSINESS_OBJECTIVES.md)
- [Phạm vi dự án](docs/01-project-initiation/PROJECT_SCOPE.md)
- [Review P01-01 và giới hạn](docs/project-control/REVIEW_P01_01.md)
- [Stakeholder Register](docs/01-project-initiation/STAKEHOLDER_REGISTER.md)
- [Phân tích stakeholder](docs/01-project-initiation/STAKEHOLDER_ANALYSIS.md)
- [Power-Interest Matrix](docs/01-project-initiation/POWER_INTEREST_MATRIX.md)
- [RACI Matrix](docs/01-project-initiation/RACI_MATRIX.md)
- [Review P01-02 và giới hạn](docs/project-control/REVIEW_P01_02.md)
- [WBS](docs/01-project-initiation/WBS.md) và [Project Timeline](docs/01-project-initiation/PROJECT_TIMELINE.md)
- [Risk Register](docs/01-project-initiation/RISK_REGISTER.md)
- [Assumptions & Constraints](docs/01-project-initiation/ASSUMPTIONS_CONSTRAINTS.md)
- [KPI và kế hoạch đo](docs/01-project-initiation/SUCCESS_METRICS.md)
- [Glossary](docs/01-project-initiation/GLOSSARY.md)
- [Feasibility Analysis](docs/01-project-initiation/FEASIBILITY_ANALYSIS.md)
- [Review đủ hồ sơ Phase 1 và giới hạn](docs/project-control/REVIEW_P01_03.md)
- [Kế hoạch thu thập yêu cầu](docs/02-requirement-elicitation/ELICITATION_PLAN.md)
- [Bộ câu hỏi stakeholder](docs/02-requirement-elicitation/INTERVIEW_QUESTIONS.md)
- [Review P02-01](docs/project-control/REVIEW_P02_01.md)

## Công bố hỗ trợ AI

Dự án được xây dựng với sự hỗ trợ của AI, không đại diện cho kinh nghiệm làm việc tại doanh nghiệp hoặc sản phẩm bàn giao cho khách hàng thật. Chủ portfolio cần tự rà soát, thực hành và hiểu các tài liệu trước khi sử dụng trong portfolio. Chỉ ghi Passed cho kiểm tra thực sự đã chạy.

## Nguồn elicitation mô phỏng

- Bản ghi [chủ shop](docs/02-requirement-elicitation/interviews/INT-001.md), [quản lý](docs/02-requirement-elicitation/interviews/INT-002.md), [bán hàng](docs/02-requirement-elicitation/interviews/INT-003.md)
- Bản ghi [kho](docs/02-requirement-elicitation/interviews/INT-004.md), [xử lý đơn](docs/02-requirement-elicitation/interviews/INT-005.md), [khách](docs/02-requirement-elicitation/interviews/INT-006.md)
- Biên bản [1](docs/02-requirement-elicitation/meetings/MTG-001.md), [2](docs/02-requirement-elicitation/meetings/MTG-002.md), [3](docs/02-requirement-elicitation/meetings/MTG-003.md)
- [Năm xung đột và khuyến nghị](docs/02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md)
- [Nhu cầu ứng viên và nguồn](docs/02-requirement-elicitation/CANDIDATE_SOURCE_MAP.md)
- [Vấn đề còn mở](docs/02-requirement-elicitation/OPEN_QUESTIONS_LOG.md)
- [Review P02-02 và giới hạn](docs/project-control/REVIEW_P02_02.md)
- [Review P02-03 và giới hạn](docs/project-control/REVIEW_P02_03.md)

Đây là mô phỏng do người soạn tạo, không phải phỏng vấn khách hàng thật. 21 nhu cầu vẫn Draft/Unprioritized; 13 vấn đề Open, 7 Partially clarified — Proposed, 0 Closed. Khuyến nghị và target chưa được kiểm chứng ở doanh nghiệp thật.
