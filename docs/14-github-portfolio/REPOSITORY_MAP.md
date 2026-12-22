# Bản đồ tài liệu và cấu trúc repository

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-278 |
| Quyết định | Giữ canonical paths; bổ sung navigation thay vì bulk move |

## Đường dẫn trực tiếp

| Nhu cầu | Nguồn chuẩn |
|---|---|
| Khởi tạo/phạm vi | [Charter](../01-project-initiation/PROJECT_CHARTER.md), [Project plan](../../PROJECT_PLAN.md), [Tasks](../../TASKS.md) |
| Thu thập yêu cầu | [Elicitation plan](../02-requirement-elicitation/ELICITATION_PLAN.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) |
| BRD/SRS | [BRD](../04-requirements-specification/BRD.md), [SRS](../04-requirements-specification/SRS.md) |
| AS-IS/TO-BE/BPMN | [Process register](../03-business-process-analysis/PROCESS_REGISTER.md), [editable files](../../diagrams/bpmn) |
| Use Cases/User Stories | [Use cases](../04-requirements-specification/use-cases.json), [stories](../04-requirements-specification/web-core-stories.json) |
| Business Rules | [Catalogue](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [deep rules](../05-business-rules) |
| Quyền và truy vết | [Permission matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [RTM](../04-requirements-specification/RTM.md), [executed coverage](../13-deployment-handover/TEST_COVERAGE_MATRIX.md) |
| UI/UX | [Screen register](../07-ui-ux-design/SCREEN_REGISTER.md), [wireframes](../../designs/wireframes), [mockups](../../designs/mockups), [prototypes](../../designs/prototypes/README.md) |
| ERD/API/data | [ERD](../../diagrams/erd/README.md), [Mongo model](../06-system-design/mongo-data-model.json), [OpenAPI](../06-system-design/api/openapi.yaml) |
| Backlog | [Product backlog](../08-product-backlog/PRODUCT_BACKLOG.md), [sprints](../08-product-backlog/SPRINT_BACKLOG.md) |
| Code/tests | [Implementation contract](../09-development/IMPLEMENTATION_CONTRACT.md), [src](../../src), [database](../../database), [tests](../../tests) |
| Demo data | [Transaction dataset](../10-demo-data/TRANSACTION_DATA_SPEC.md) |
| Test Cases/UAT | [Cases](../13-deployment-handover/TEST_CASES.md), [UAT](../13-deployment-handover/UAT_PLAN.md), [sign-off template](../13-deployment-handover/UAT_SIGNOFF_TEMPLATE.md) |
| Change Requests | [Register](../12-change-management/CHANGE_REQUESTS.md), [CR-001](../12-change-management/CR-001.md) |
| Deployment/handover | [20 deliverables](../13-deployment-handover/README.md), [auto deploy](../13-deployment-handover/AUTODEPLOY.md) |
| Screenshots | [Evidence with provenance](EVIDENCE_GUIDE.md); PNGs retained under docs/09-development/evidence |
| Exports | [Existing exports](../../exports); Phase15 is not marked complete |

## Khác cấu trúc gợi ý trong prompt

Prompt cho phép điều chỉnh theo framework. Repository hiện có docs/09-development, docs/10-demo-data, docs/11-testing, docs/12-change-management, docs/13-deployment-handover; portfolio nằm docs/14-github-portfolio. Dockerfile/Compose nằm root và runtime helpers ở deploy, phù hợp Render Docker context. Không tạo docker hoặc screenshots trống cho giống cây gợi ý, không đổi API/model hoặc source paths. Thư mục docs/11-deployment cũ giữ lịch sử, trạng thái mới theo PROGRESS.

README mở được trên GitHub; HTML prototype cần xem theo hướng dẫn local, không quảng cáo link GitHub blob như một website tương tác đang chạy. Mọi đường dẫn tương đối được checker đối chiếu tồn tại. Tên/ID trong nguồn gốc vẫn giữ để truy nguyên; README không dùng mã công việc nội bộ làm tiêu đề sản phẩm.
