# MODEVA — Hệ thống thương mại điện tử và quản lý cửa hàng thời trang

Dự án mô phỏng phục vụ học tập và portfolio ứng tuyển **Business Analyst Intern**. Trọng tâm là phân tích nghiệp vụ, tính nhất quán tài liệu và khả năng truy xuất yêu cầu.

**Trạng thái hiện tại:** Phase1, Phase2, Phase3 (P03-01…06), P04-01 và P04-02 đã đủ đầu ra/review nội bộ. P04-01 có quy ước ID, BRD phát triển10 BR hiện có và MVP đề xuất giữ đầy đủ phạm vi catalogue; P04-02 bổ sung SRS/FRD, từ điển dữ liệu mức phân tích, CRUD và quyền6 role. P04-03 và phần còn lại Phase4 chưa bắt đầu. Có15 quy trình tổng quan mô phỏng,12 GAP/12 BPI, sáu proto-persona, ba journey và context diagram xem được. Đủ15 quy trình chi tiết với30 BPMN AS-IS/TO-BE chỉnh sửa được,60 SVG/PNG và15 mô tả.12 GAP/BPI có ma trận coverage toàn bộ quy trình và kế hoạch hành động Proposed. Catalogue80 yêu cầu vẫn Proposed/Needs clarification (59 cần làm rõ),24 OQ chưa đóng (8 rõ một phần/16 Open). Chưa code ứng dụng, kiểm thử sản phẩm, gate Phase8 hoặc website demo.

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
- [Bảng hỏi và codebook khảo sát](docs/02-requirement-elicitation/SURVEY_QUESTIONNAIRE.md)
- [CSV mô phỏng](docs/02-requirement-elicitation/survey-data.csv), [kết quả tính từ CSV](docs/02-requirement-elicitation/SURVEY_RESULTS.md) và [JSON tổng hợp](docs/02-requirement-elicitation/survey-summary.json)
- [Ghi chú quan sát mô phỏng](docs/02-requirement-elicitation/OBSERVATION_NOTES.md)
- [Ghi chú workshop mô phỏng](docs/02-requirement-elicitation/WORKSHOP_NOTES.md)
- [Phân tích pain point](docs/02-requirement-elicitation/PAIN_POINT_ANALYSIS.md)
- [Review P02-04 và coverage Phase 2](docs/project-control/REVIEW_P02_04.md)

Đây là nguồn mô phỏng do người soạn tạo, không phải tương tác với khách hàng thật. 21 CND được giữ để truy nguồn; các yêu cầu catalogue có priority/trạng thái riêng. Trong 24 OQ có 8 Partially clarified — Proposed, 16 Open, 0 Closed. Yêu cầu và target chưa được doanh nghiệp thật phê duyệt hoặc xác thực.

Kiểm lại dữ liệu/báo cáo bằng `python -X utf8 scripts/survey_pipeline.py --check`; kiểm link/ID/encoding bằng `python -X utf8 scripts/check_documents.py`. Chạy từ thư mục repository với Python 3.14 như môi trường đã dùng; chỉ dùng thư viện chuẩn. `--write` của pipeline sinh lại CSV/JSON/báo cáo từ seed/trọng số, không phải thu khảo sát mới. Chi tiết và giới hạn tại questionnaire/review; các kiểm này không thay test sản phẩm.

- [Requirements Catalogue](docs/02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) và [CSV nguồn chỉnh sửa](docs/02-requirement-elicitation/requirements-catalogue.csv)
- [MoSCoW, lý do và hệ quả hoãn](docs/02-requirement-elicitation/MOSCOW_PRIORITIZATION.md)
- [Review P02-05 và đủ hồ sơ Phase 2](docs/project-control/REVIEW_P02_05.md)

Chạy `python -X utf8 scripts/requirements_pipeline.py --check` để kiểm CSV, nguồn, parent/dependencies và hai bản sinh. Sửa CSV rồi chạy `--write` để sinh lại catalogue/MoSCoW cùng nhau. Đây là kiểm tài liệu, không phải bằng chứng đã triển khai hoặc kiểm thử sản phẩm. Chỉ tiếp tục P04-03 khi người dùng yêu cầu.

## Phân tích quy trình mô phỏng

- [Danh mục và quy ước BPMN](docs/03-business-process-analysis/PROCESS_REGISTER.md), [AS-IS/TO-BE tổng quan và RCA](docs/03-business-process-analysis/PROCESS_ANALYSIS.md)
- [GAP và hướng cải tiến](docs/03-business-process-analysis/GAP_ANALYSIS.md)
- [Proto-persona](docs/03-business-process-analysis/PERSONAS.md), [hành trình khách hàng](docs/03-business-process-analysis/CUSTOMER_JOURNEY.md)
- [Ranh giới hệ thống](docs/03-business-process-analysis/SYSTEM_BOUNDARY.md), [context PNG](diagrams/architecture/context.png), [SVG](diagrams/architecture/context.svg), [Mermaid](diagrams/architecture/context.mmd)
- [Review P03-01 và giới hạn](docs/project-control/REVIEW_P03_01.md)

Chạy `python -X utf8 scripts/process_pipeline.py --check`, `python -X utf8 scripts/check_process_artifacts.py` và `python -X utf8 scripts/render_context.py --check` để kiểm bản sinh, trace giữa tài liệu và context. Renderer dùng Pillow/font Segoe UI Windows, đã chạy với Pillow12.3.0; sửa JSON nguồn rồi dùng `--write` tương ứng để sinh lại. Đây là script tài liệu, không phải ứng dụng hoặc kết quả thực thi BPMN. Context không là BPMN. PROC-001…009 đã đủ AS-IS/TO-BE chi tiết cho review nội bộ; PROC-010…015 còn Planned (lũy kế18/30 BPMN,9/15 mô tả chi tiết).

- Quy trình chi tiết mô phỏng: [tài khoản](docs/03-business-process-analysis/processes/PROC-001.md), [tìm/chọn sản phẩm](docs/03-business-process-analysis/processes/PROC-002.md), [giỏ hàng](docs/03-business-process-analysis/processes/PROC-003.md)
- [Review P03-02 và bằng chứng](docs/project-control/REVIEW_P03_02.md), [công cụ BPMN và lệnh tái kiểm](docs/project-control/BPMN_TOOLING.md)

Từng cặp XML/BPMNDI đã qua kiểm XSD cache và bpmn-js Modeler local: import, sửa nhãn/save/reimport, move/undo và roundtrip0 warning. SVG/PNG đã được mở rà bố cục. Chạy `./scripts/check_bpmn_schema.ps1`, `python -X utf8 scripts/check_bpmn_documents.py` và `node scripts/bpmn_editor_qa.cjs --check` sau khi chuẩn bị cache/các phụ thuộc trình duyệt theo tài liệu. OMG XSD tải trực tiếp trảHTTP403; nguồn mirror bpmn-moddle ghim phiên bản và giới hạn đối chiếu được ghi trong tooling/review. Đây là tài liệu quy trình non-executable; kiểm thực thi workflow và chức năng ứng dụng vẫn Not Run.

- Chi tiết mô phỏng P03-03: [đặt hàng](docs/03-business-process-analysis/processes/PROC-004.md), [tiền/COD](docs/03-business-process-analysis/processes/PROC-005.md), [xác nhận đơn](docs/03-business-process-analysis/processes/PROC-006.md)
- [Review P03-03, truy nguồn và giới hạn](docs/project-control/REVIEW_P03_03.md)

P03-03 có34 tình huống kỳ vọng nghiệp vụ về gửi lại, cam kết tồn chung, tiền mock muộn/chưa rõ, thay phiên bản và bàn giao còn chờ. Trạng thái đơn/tiền/tồn/giao/việc chờ được tách biệt; không giao dịch tiền thật. Đây là mô tả kỳ vọng, không phải34 test sản phẩm Passed. Phần tiếp theo khi được giao là P04-03 (Use Case Diagram và13 Use Case Specifications đầu).

- Chi tiết mô phỏng P03-04: [kiểm/giữ/nhả tồn](docs/03-business-process-analysis/processes/PROC-007.md), [đóng gói/giao](docs/03-business-process-analysis/processes/PROC-008.md), [hủy đơn](docs/03-business-process-analysis/processes/PROC-009.md)
- [Review P03-04, kiểm liên quy trình và giới hạn](docs/project-control/REVIEW_P03_04.md)

P03-04 có38 tình huống kỳ vọng về SKU cuối, nhả/nhận lại theo điều kiện, bàn giao chưa rõ, giao lỗi/tranh lệch, hủy không hợp lệ và nguồn lặp/muộn. Yêu cầu hủy chưa là hủy xong, hàng về chưa tự sẵn bán, giao xong chưa là COD đã về. Đây vẫn là tài liệu quy trình mô phỏng; kiểm ứng dụng/workflow execution Not Run.

- Chi tiết mô phỏng P03-05: [đổi trả/hoàn](docs/03-business-process-analysis/processes/PROC-010.md), [nhập kho/kiểm nhận](docs/03-business-process-analysis/processes/PROC-011.md), [quản lý sản phẩm](docs/03-business-process-analysis/processes/PROC-012.md)
- [Review P03-05, kiểm tra và giới hạn](docs/project-control/REVIEW_P03_05.md)

P03-05 có39 tình huống kỳ vọng: hết size thay, hàng lỗi/nhận thiếu, hoàn một phần/bất định, SKU trùng, nguồn nội dung và giá lịch sử. Hàng nhận phải kiểm trước bán, tiền hoàn có nguồn/quyền riêng. Lũy kế132 scenario qua bốn lượt chi tiết, không là test sản phẩm Passed. Chi tiết013…015 đã hoàn thành ở P03-06 bên dưới; chưa code ứng dụng hoặc qua gate Phase8.

- Chi tiết mô phỏng P03-06: [khuyến mãi/giá/quota](docs/03-business-process-analysis/processes/PROC-013.md), [báo cáo quản trị](docs/03-business-process-analysis/processes/PROC-014.md), [bán tại quầy](docs/03-business-process-analysis/processes/PROC-015.md)
- [GAP đủ coverage](docs/03-business-process-analysis/GAP_ANALYSIS.md) và [12 kế hoạch cải tiến Proposed](docs/03-business-process-analysis/PROCESS_IMPROVEMENTS.md)
- [Review P03-06 và hồ sơ Phase3](docs/project-control/REVIEW_P03_06.md)

P03-06 thêm42 tình huống kỳ vọng, lũy kế174 qua5 lượt chi tiết. Giữ cam kết SKU/quota chung, nguồn tiền/giao bất định, grain/kỳ/coverage báo cáo và đầy đủ full scope.30 BPMN đã kiểm compatible Modeler0 warning; kiểm tài liệu không là test sản phẩm. Cải tiến vẫn Proposed/chưa triển khai/chưa đo; policy/OQ chưa tự đóng. Đầu ra P04-01/P04-02 được ghi bên dưới; P04-03 chưa bắt đầu.

- P04-01: [quy ước ID](docs/04-requirements-specification/ID_CONVENTIONS.md), [BRD](docs/04-requirements-specification/BRD.md), [MVP đề xuất/kế hoạch đầy đủ](docs/04-requirements-specification/MVP_SCOPE.md)
- [Review P04-01 và giới hạn kiểm tra](docs/project-control/REVIEW_P04_01.md)

80 ID/nguồn gốc/parent/dependency/priority/status/release giữ nguyên; chỉ10 BR bổ sung cách rà theo Phase3. MVP đề xuất có31 FR core trong10 nhóm và11 hồ sơ sau core/conditional với lý do/workaround/điều kiện quay lại.30 tình huống BRD là minh họa, không test sản phẩm Passed hoặc nghiên cứu stakeholder mới. Chưa scope Approved hoặc chứng minh fit400 giờ.

Sửa CSV cho trường yêu cầu canonical, `business-requirements.json` cho refinement BRD, `mvp-scope.json` cho lý do phạm vi; chạy `python -X utf8 scripts/brd_pipeline.py --write` và `python -X utf8 scripts/mvp_pipeline.py --write` để sinh view, hoặc `--check` để kiểm. Script chỉ là công cụ tài liệu, không phê duyệt/triển khai ứng dụng.

- P04-02: [SRS](docs/04-requirements-specification/SRS.md), [FRD](docs/04-requirements-specification/FRD.md), [từ điển dữ liệu mức phân tích](docs/04-requirements-specification/DATA_DICTIONARY.md), [CRUD Matrix](docs/04-requirements-specification/CRUD_MATRIX.md), [Role & Permission Matrix](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md)
- [Review P04-02, bằng chứng kiểm và policy còn mở](docs/project-control/REVIEW_P04_02.md)

P04-02 giữ41 FR/15 NFR, có123 hướng kiểm kỳ vọng,46 khái niệm dữ liệu (214 field nghiệp vụ và6 định nghĩa field chung),86 action trên6 role. Tất cả là đặc tả mô phỏng Draft/Proposed, không test sản phẩm hoặc cấp quyền đã duyệt. Acceptance định lượng hiệu năng/khôi phục vẫn Blocked bởi OQ-021/022; không tự đặt SLA/RPO/RTO. Catalogue/nguồn Phase1–3 và P04-01 không đổi trong lượt này.

Sửa đúng `system-requirements.json`, `functional-details.json`, `analysis-data-model.json` hoặc `access-policy.json` tại `docs/04-requirements-specification/`; chạy `python -X utf8 scripts/specification_pipeline.py --document srs --write`, thay `srs` bằng `frd`, `data`, `crud`, `permissions` theo view, rồi `--check` để kiểm. Chưa code ứng dụng.
