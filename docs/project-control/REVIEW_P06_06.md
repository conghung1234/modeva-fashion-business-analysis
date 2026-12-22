# Review bước 06.06 — API giao dịch core và System Design Review

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-038 |
| Ngày / trạng thái | 2026-12-21 / hoàn thành đầu ra thiết kế core / Draft-Simulated |
| Phạm vi | Prompt31/bước 06.06 theo core; chưa code ứng dụng hoặc thực hiện lại gate |
| Bằng chứng | MÔ PHỎNG; không phê duyệt từ cửa hàng hoặc kết quả vận hành thật |
| Implementation / product test | Not Started / Not Run |

## Đầu ra đã hoàn thành

[12 quyết định giao dịch](../06-system-design/COMMERCE_DECISIONS.md) (DOC-SPEC-163), [guide giao dịch](../06-system-design/TRANSACTION_API_GUIDE.md) (164), [System Design Review](../06-system-design/SYSTEM_DESIGN_REVIEW.md) (165), [OpenAPI](../06-system-design/api/openapi.yaml), [registry/trace](../06-system-design/API_TRACEABILITY.md), [validation evidence](../06-system-design/api/commerce-validation-evidence.json), [RTM](../04-requirements-specification/RTM.md) và [Excel](../../exports/excel/Requirements_Traceability_Matrix.xlsx).

Thêm **55 thao tác API-056…110**, giữ nguyên 55 API nền tảng và schema nền tảng về ngữ nghĩa. Tổng **110 operations / 194 schemas / 863 liên kết API–FR–UC–US–AC**. Luồng core gồm cart/quote/checkout, request và bàn giao, POS, đơn/sửa/soạn/giao/hủy, trả/eligibility, hoàn đề nghị–duyệt/từ chối–thực hiện mock–tra lại, khuyến mãi, COD/đối soát, báo cáo/drilldown và audit. Internal mock adapter không cho browser gọi và không là role ứng dụng.

SIM-COM-1 chọn phí/làm tròn/phân bổ, quota và thời hạn giữ có xét nguồn, guard cho các cạnh trạng thái còn conditional, quyền sửa đơn, cửa sổ trả, maker/checker, recognition có nguồn và targets hiệu năng/khôi phục demo. Chưa đo targets hoặc gọi đó là SLA; chưa đóng 24 OQ. Fixture báo cáo cũ giữ định nghĩa lịch sử, không trộn mốc với SIM-COM-1.

Giữ **24 collections / 21 shapes / 368 field definitions / 6 roles**. Chỉ thêm operations.kind=purchase_request/promotion và đồng bộ dictionary; quote và metadata giao dịch dùng fields có sẵn, không tạo collection tùy DTO. Scope ngoài core như full exchange, wishlist, review, PO/NCC, export, dashboard, stacking và upload media đầy đủ vẫn backlog.

## Kiểm tra đã thực hiện

| Kiểm | Kết quả và giới hạn |
|---|---|
| OpenAPI / schema | Passed bằng openapi-spec-validator0.9.0 / PyYAML6.0.5 / jsonschema4.26.0; schema references, operation IDs, security, metadata/quyền/collections và generated views khớp |
| Ví dụ contract | Commerce17 hợp lệ /31 không hợp lệ Passed; foundation13/23 vẫn Passed. Chặn input role/amount/confirmed/approver do client tự thêm, sai qty/consent/money, quá20dòng; kiểm DTO không lộ proof/secret và kho không thấy trường tiền |
| Mô hình minh họa | 10 nhóm số học/trình tự: coupon cap/phân bổ/làm tròn, giữ toàn bộ hoặc không giữ, hủy–handoff, C−Rf−P, unknown giữ P, tiền thối, COD, period/asOf, economic identity. Đây không là test thực thi server/DB/race |
| Sơ đồ | Review đủ15loại với source/SVG/PNG trong [inventory](../06-system-design/system-design-review.json). Pipeline riêng Passed: DFD balance, ERD/class field refs,27Activity đúng một System final,37Sequence đúng một actor+2Boundary+1Control+1Entity,8states/12edges/navigation. Không chứng nhận bởi UML engine |
| UI / API handoff | 44 Screen IDs có bridge:43 có endpoint support, SCR-042 là error state dùng chung. Nêu cập nhật field/version/masks khi code; giữ nguyên Design System, native prototype và316ảnh, không tạo UI evidence mới |
| RTM |83/103paths có API support trên31coreFR;20Planned gồm10corepaths chưa có story và10noncore. Screen vẫn80/103;15BRL-gap/13coreScreen-gap paths giữ thật. Có liên kết hỗ trợ không là mọi AC/FR đã được nghiệm thu |
| Excel | Artifact Tool recalculated/exported/saved/reopened;103FR paths/39nonFR/16Read_me rows, so mọi cell/formula/filter. Đã xem render cột API và Read_me; chỉ RTM workbook đổi, Catalogue workbook không đổi |
| Regression | Các pipeline yêu cầu/SRS/FRD/logical data/CRUD/quyền/BRL/UC/stories, Mongo/ERD/DFD/UML,4nhóm rules, Design System/UX/4nhóm UI/UI review, RTM và link/BPMN structural Passed. Không gọi checker gate cũ như bằng chứng hiện hành |
| Integrity | Hai manifest contract khớp staged source sau chuẩn CRLF→LF cho text.4UI manifests/54source refs/316ảnh khớp worktree và raw Git index; không đổi API001…055 hoặc quyền canonical để qua kiểm |

Các thư viện validator là công cụ tài liệu ở tmp theo validation-requirements.txt, không app dependencies. Chưa HTTP API, DB connection/seed/query báo cáo, authz/cookie/CSRF enforcement, concurrent transaction, load, backup/restore, SimulatedUAT hoặc deploy. Source checks không thay product tests.

## Bàn giao và phần còn mở

Đã review kiến trúc ↔ Mongo ↔ quyền/DTO ↔ API ↔ UI. Các điểm cần áp dụng khi code có trong System Design Review: password/own profile, Guest cart/proof riêng, version/consent, scoped DTO, source/posting, POS handoff, report metric/coverage và lookup cùng intent. Không thay prototype có bằng chứng lịch sử chỉ để đồng bộ text backend trong lượt này.

**Tiếp review lại bước 08.01 theo các inputs mới.** Gate trước API vẫn là snapshot Blocked; checker có assertion cũ về API chưa tồn tại cần cập nhật và rà lại, không chỉ đổi Ready. Cần disposition từng trace gap, promote/adjudicate valid-request rule, review 68 Must/acceptance roll-up và 24 OQ theo quyết định mô phỏng mới. Đây là bước tiếp theo, chưa tự thực hiện trong bước 06.06.

## Git

- A [0fae842](https://github.com/conghung1234/modeva-fashion-commerce/commit/0fae842): quyết định mô phỏng/targets và registry Mongo, đã push riêng.
- B [5d71ba3](https://github.com/conghung1234/modeva-fashion-commerce/commit/5d71ba3faff84c95e8a73e91e5c1516b6ce681bf): OpenAPI/guide/System Design Review/RTM/Excel và công cụ kiểm, đã push riêng.
- C: README Việt/Anh, tiến độ, giả định/quyết định, checklist và review này; commit/push sau kiểm link/index. Hash cuối theo Git log, không force/rewrite.

Local HEAD/remote main đã đối chiếu khớp sau các nhóm đã push; kiểm lại sau nhóm C. Dừng tại bước 06.06, chưa bước 09/app. ID tiếp DOC-SPEC-166 / DEC-113 / CTRL-REVIEW-039 / API-111 khi có nội dung cần cấp thật.
