# MODEVA — Requirements Traceability Matrix

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-086 |
| Phần / trạng thái | bước 04.07, Screen refinement bước 07.05/API core bước 06.05/bước 06.06; Draft/Proposed, mô phỏng |
| Phạm vi | 41 FR, 103 đường FR×UC×US; 39 BR/SHR/NFR/TR riêng; 80 yêu cầu nguồn |
| Core | 31 FR có story; 40 US/120 AC nguồn không đổi |

## Runtime overlay — Phase11 QA

Quan hệ103 đường bên dưới là baseline thiết kế lịch sử. Trạng thái TC/implementation/Not Run trong baseline và Excel không phải trạng thái runtime hiện hành. Xem [137 testcase có binding/scope](../11-testing/TEST_CASES.md), [coverage80 requirement/120 AC](../11-testing/TEST_COVERAGE_MATRIX.md) và [execution](../11-testing/TEST_EXECUTION_REPORT.md) để biết kết quả thực tế cùng source/evidence. Không blanket join test Passed theo FR vào mọi UC/US/AC hoặc coi số route là full acceptance. Runtime overlay giữ mapping chưa đủ là Not Run/Blocked; workbook cũ là snapshot, không tự refresh.

## File Excel

- [Requirements Traceability Matrix](../../exports/excel/Requirements_Traceability_Matrix.xlsx): FR_trace, Other_requirements và Read_me.
- [Requirements Catalogue](../../exports/excel/Requirements_Catalogue.xlsx): 80 dòng/19 trường nguồn và Read_me.

Mỗi bảng dữ liệu có filter và freeze tiêu đề/cột nhận diện. Workbook là snapshot sinh từ nguồn, không tự refresh khi sửa Git. Không tạo TC/Screen/API giả để lấp cột. Targets NFR-010/011 có overlay mô phỏng SIM-COM-12, chưa đo/restore; gate và OQ nguồn cần review mới, product Test Result là Not Run.

## UI refinement bước 07.05

44/44 Screen IDs có low/high design, gồm staff views dùng chung; hợp4 UI models có120/120 AC được ghi điểm thiết kế Partial-UI/Deferred-server có lý do. Cột Screen chỉ nối khi FR+UC của đường trace khớp Screen và có exact AC thuộc đúng story ở4 model, không nối toàn bộ Screen cùng UC. Đây là hỗ trợ thiết kế trên đường FR×UC×US, không khẳng định từng AC trong ô đã chứng minh mọi FR. Xem [UI Review](../07-ui-ux-design/UI_REVIEW.md) và4 CSV trace; API core bước 06.05/bước 06.06 có exact contract IDs ởcột API, các nhánh còn lại Planned; TC Planned, implementation Not Started/product Not Run. FR ngoài core còn Planned theo scope.BRL và các raw path còn thiếu exact link xem thống kê/gate disposition bên dưới, không che bởi UI.

## Ý nghĩa trace

BO lấy đúng Related_Business_Objective của FR, BR truy ngược Parent_Requirements qua SHR. Mỗi dòng là một đường FR×UC×US có quan hệ trực tiếp từ nguồn, các ô danh sách không biểu thị mọi tổ hợp chéo. BRL chỉ nối khi UC/Rn nói đúng FR, đồng thời thuộc local_rules của story nếu có. AC liệt kê theo story cha, chưa là đánh giá độc lập từng AC đáp ứng mỗi FR trong story. Khi thiết kế TC cần rà nội dung criterion và bổ sung mapping chi tiết, không suy coverage/test Passed từ phép join.

FR ngoài core vẫn có dòng và UC đã viết nếu có; US/AC chưa cấp giữ Planned. 39 yêu cầu BR/SHR/NFR/TR được giữ ở sheet riêng để không ép thành FR hay chức năng. Một NFR có direct UC khác với đã đo/đạt NFR đó. Links nguồn ở Read_me dùng GitHub, ID và file/anchor thật ở bảng Markdown dưới đây.

| FR | UC | Stories | BRL có trace trực tiếp | Ghi chú |
|---|---|---|---|---|
| [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | [UC-014](use-cases/UC-014.md) | [US-021](user-stories/US-021.md) | [BRL-009](BUSINESS_RULES_CATALOGUE.md#brl-009), [BRL-011](BUSINESS_RULES_CATALOGUE.md#brl-011), [BRL-038](BUSINESS_RULES_CATALOGUE.md#brl-038) | Core; có rule trực tiếp |
| [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002) | [UC-005](use-cases/UC-005.md), [UC-006](use-cases/UC-006.md), [UC-007](use-cases/UC-007.md) | [US-005](user-stories/US-005.md), [US-006](user-stories/US-006.md), [US-007](user-stories/US-007.md) | [BRL-008](BUSINESS_RULES_CATALOGUE.md#brl-008), [BRL-010](BUSINESS_RULES_CATALOGUE.md#brl-010), [BRL-011](BUSINESS_RULES_CATALOGUE.md#brl-011), [BRL-038](BUSINESS_RULES_CATALOGUE.md#brl-038) | Core; có rule trực tiếp |
| [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003) | [UC-007](use-cases/UC-007.md), [UC-026](use-cases/UC-026.md) | [US-007](user-stories/US-007.md) | [BRL-008](BUSINESS_RULES_CATALOGUE.md#brl-008), [BRL-012](BUSINESS_RULES_CATALOGUE.md#brl-012), [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016) | Core; có rule trực tiếp |
| [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004) | [UC-015](use-cases/UC-015.md) | [US-023](user-stories/US-023.md), [US-024](user-stories/US-024.md) | [BRL-039](BUSINESS_RULES_CATALOGUE.md#brl-039) | Core; có rule trực tiếp |
| [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005) | [UC-004](use-cases/UC-004.md), [UC-015](use-cases/UC-015.md) | [US-004](user-stories/US-004.md), [US-023](user-stories/US-023.md) | [BRL-002](BUSINESS_RULES_CATALOGUE.md#brl-002), [BRL-007](BUSINESS_RULES_CATALOGUE.md#brl-007), [BRL-039](BUSINESS_RULES_CATALOGUE.md#brl-039) | Core; có rule trực tiếp |
| [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006) | [UC-010](use-cases/UC-010.md), [UC-013](use-cases/UC-013.md), [UC-015](use-cases/UC-015.md), [UC-026](use-cases/UC-026.md) | [US-010](user-stories/US-010.md), [US-011](user-stories/US-011.md), [US-025](user-stories/US-025.md), [US-038](user-stories/US-038.md) | [BRL-007](BUSINESS_RULES_CATALOGUE.md#brl-007), [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016), [BRL-021](BUSINESS_RULES_CATALOGUE.md#brl-021) | Core; có rule trực tiếp |
| [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007) | [UC-015](use-cases/UC-015.md) | [US-024](user-stories/US-024.md) | [BRL-020](BUSINESS_RULES_CATALOGUE.md#brl-020), [BRL-022](BUSINESS_RULES_CATALOGUE.md#brl-022), [BRL-039](BUSINESS_RULES_CATALOGUE.md#brl-039) | Core; có rule trực tiếp |
| [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008) | [UC-008](use-cases/UC-008.md) | [US-008](user-stories/US-008.md) | [BRL-010](BUSINESS_RULES_CATALOGUE.md#brl-010), [BRL-013](BUSINESS_RULES_CATALOGUE.md#brl-013) | Core; có rule trực tiếp |
| [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009) | [UC-010](use-cases/UC-010.md) | [US-010](user-stories/US-010.md), [US-011](user-stories/US-011.md), [US-012](user-stories/US-012.md) | [BRL-007](BUSINESS_RULES_CATALOGUE.md#brl-007), [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017) | Core; có rule trực tiếp |
| [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010) | [UC-010](use-cases/UC-010.md), [UC-017](use-cases/UC-017.md), [UC-026](use-cases/UC-026.md) | [US-011](user-stories/US-011.md), [US-017](user-stories/US-017.md), [US-029](user-stories/US-029.md), [US-038](user-stories/US-038.md) | [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016), [BRL-024](BUSINESS_RULES_CATALOGUE.md#brl-024) | Core; có rule trực tiếp |
| [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011) | [UC-016](use-cases/UC-016.md), [UC-026](use-cases/UC-026.md) | [US-038](user-stories/US-038.md) | [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016), [BRL-021](BUSINESS_RULES_CATALOGUE.md#brl-021) | Core; có rule trực tiếp |
| [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012) | [UC-010](use-cases/UC-010.md), [UC-023](use-cases/UC-023.md), [UC-026](use-cases/UC-026.md) | [US-012](user-stories/US-012.md), [US-037](user-stories/US-037.md), [US-038](user-stories/US-038.md) | [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-034](BUSINESS_RULES_CATALOGUE.md#brl-034) | Core; có rule trực tiếp |
| [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013) | [UC-010](use-cases/UC-010.md), [UC-011](use-cases/UC-011.md), [UC-023](use-cases/UC-023.md) | [US-013](user-stories/US-013.md) | [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-018](BUSINESS_RULES_CATALOGUE.md#brl-018), [BRL-019](BUSINESS_RULES_CATALOGUE.md#brl-019), [BRL-030](BUSINESS_RULES_CATALOGUE.md#brl-030) | Core; có rule trực tiếp |
| [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014) | [UC-012](use-cases/UC-012.md), [UC-013](use-cases/UC-013.md), [UC-015](use-cases/UC-015.md), [UC-016](use-cases/UC-016.md) | [US-015](user-stories/US-015.md), [US-016](user-stories/US-016.md), [US-025](user-stories/US-025.md), [US-027](user-stories/US-027.md), [US-028](user-stories/US-028.md) | [BRL-004](BUSINESS_RULES_CATALOGUE.md#brl-004), [BRL-020](BUSINESS_RULES_CATALOGUE.md#brl-020), [BRL-023](BUSINESS_RULES_CATALOGUE.md#brl-023) | Core; có rule trực tiếp |
| [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015) | [UC-017](use-cases/UC-017.md) | [US-017](user-stories/US-017.md), [US-029](user-stories/US-029.md) | [BRL-025](BUSINESS_RULES_CATALOGUE.md#brl-025) | Core; có rule trực tiếp |
| [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016) | [UC-015](use-cases/UC-015.md) | [US-024](user-stories/US-024.md), [US-026](user-stories/US-026.md) | [BRL-007](BUSINESS_RULES_CATALOGUE.md#brl-007) | Core; có nhánh thiếu rule trực tiếp |
| [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017) | [UC-009](use-cases/UC-009.md), [UC-010](use-cases/UC-010.md), [UC-022](use-cases/UC-022.md), [UC-026](use-cases/UC-026.md) | [US-009](user-stories/US-009.md), [US-036](user-stories/US-036.md), [US-038](user-stories/US-038.md) | [BRL-007](BUSINESS_RULES_CATALOGUE.md#brl-007), [BRL-014](BUSINESS_RULES_CATALOGUE.md#brl-014), [BRL-015](BUSINESS_RULES_CATALOGUE.md#brl-015), [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016) | Core; có rule trực tiếp |
| [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | [UC-009](use-cases/UC-009.md), [UC-010](use-cases/UC-010.md), [UC-017](use-cases/UC-017.md), [UC-022](use-cases/UC-022.md), [UC-026](use-cases/UC-026.md) | [US-009](user-stories/US-009.md), [US-011](user-stories/US-011.md), [US-017](user-stories/US-017.md), [US-029](user-stories/US-029.md), [US-036](user-stories/US-036.md), [US-038](user-stories/US-038.md) | [BRL-015](BUSINESS_RULES_CATALOGUE.md#brl-015), [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016) | Core; có rule trực tiếp |
| [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019) | [UC-022](use-cases/UC-022.md) | [US-036](user-stories/US-036.md) | [BRL-014](BUSINESS_RULES_CATALOGUE.md#brl-014) | Core; có rule trực tiếp |
| [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020) | [UC-018](use-cases/UC-018.md) | [US-018](user-stories/US-018.md), [US-030](user-stories/US-030.md) | [BRL-026](BUSINESS_RULES_CATALOGUE.md#brl-026) | Core; có rule trực tiếp |
| [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021) | [UC-018](use-cases/UC-018.md) | Planned | [BRL-026](BUSINESS_RULES_CATALOGUE.md#brl-026), [BRL-027](BUSINESS_RULES_CATALOGUE.md#brl-027) | Full scope after core; có rule trực tiếp |
| [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | [UC-019](use-cases/UC-019.md), [UC-023](use-cases/UC-023.md) | [US-019](user-stories/US-019.md), [US-031](user-stories/US-031.md), [US-032](user-stories/US-032.md) | [BRL-028](BUSINESS_RULES_CATALOGUE.md#brl-028), [BRL-029](BUSINESS_RULES_CATALOGUE.md#brl-029), [BRL-030](BUSINESS_RULES_CATALOGUE.md#brl-030) | Core; có rule trực tiếp |
| [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023) | [UC-020](use-cases/UC-020.md) | [US-030](user-stories/US-030.md), [US-033](user-stories/US-033.md) | [BRL-012](BUSINESS_RULES_CATALOGUE.md#brl-012), [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-021](BUSINESS_RULES_CATALOGUE.md#brl-021) | Core; có rule trực tiếp |
| [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | [UC-021](use-cases/UC-021.md) | [US-034](user-stories/US-034.md), [US-035](user-stories/US-035.md) | [BRL-029](BUSINESS_RULES_CATALOGUE.md#brl-029), [BRL-032](BUSINESS_RULES_CATALOGUE.md#brl-032) | Core; có rule trực tiếp |
| [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | [UC-016](use-cases/UC-016.md), [UC-020](use-cases/UC-020.md), [UC-021](use-cases/UC-021.md) | [US-028](user-stories/US-028.md), [US-033](user-stories/US-033.md), [US-034](user-stories/US-034.md), [US-035](user-stories/US-035.md) | [BRL-024](BUSINESS_RULES_CATALOGUE.md#brl-024), [BRL-031](BUSINESS_RULES_CATALOGUE.md#brl-031) | Core; có rule trực tiếp |
| [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | [UC-023](use-cases/UC-023.md) | [US-037](user-stories/US-037.md) | [BRL-021](BUSINESS_RULES_CATALOGUE.md#brl-021), [BRL-031](BUSINESS_RULES_CATALOGUE.md#brl-031), [BRL-034](BUSINESS_RULES_CATALOGUE.md#brl-034) | Core; có rule trực tiếp |
| [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027) | [UC-024](use-cases/UC-024.md) | [US-039](user-stories/US-039.md) | [BRL-035](BUSINESS_RULES_CATALOGUE.md#brl-035) | Core; có rule trực tiếp |
| [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | [UC-011](use-cases/UC-011.md), [UC-013](use-cases/UC-013.md), [UC-015](use-cases/UC-015.md), [UC-016](use-cases/UC-016.md), [UC-020](use-cases/UC-020.md), [UC-021](use-cases/UC-021.md), [UC-023](use-cases/UC-023.md), [UC-026](use-cases/UC-026.md), [UC-027](use-cases/UC-027.md) | [US-016](user-stories/US-016.md), [US-020](user-stories/US-020.md), [US-022](user-stories/US-022.md), [US-027](user-stories/US-027.md), [US-028](user-stories/US-028.md), [US-033](user-stories/US-033.md), [US-037](user-stories/US-037.md), [US-038](user-stories/US-038.md), [US-039](user-stories/US-039.md) | [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-018](BUSINESS_RULES_CATALOGUE.md#brl-018), [BRL-021](BUSINESS_RULES_CATALOGUE.md#brl-021), [BRL-031](BUSINESS_RULES_CATALOGUE.md#brl-031), [BRL-032](BUSINESS_RULES_CATALOGUE.md#brl-032), [BRL-034](BUSINESS_RULES_CATALOGUE.md#brl-034), [BRL-039](BUSINESS_RULES_CATALOGUE.md#brl-039) | Core; có rule trực tiếp |
| [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | [UC-001](use-cases/UC-001.md), [UC-002](use-cases/UC-002.md), [UC-003](use-cases/UC-003.md), [UC-004](use-cases/UC-004.md), [UC-012](use-cases/UC-012.md), [UC-013](use-cases/UC-013.md) | [US-001](user-stories/US-001.md), [US-002](user-stories/US-002.md), [US-003](user-stories/US-003.md), [US-004](user-stories/US-004.md), [US-015](user-stories/US-015.md), [US-016](user-stories/US-016.md) | [BRL-001](BUSINESS_RULES_CATALOGUE.md#brl-001), [BRL-002](BUSINESS_RULES_CATALOGUE.md#brl-002), [BRL-003](BUSINESS_RULES_CATALOGUE.md#brl-003), [BRL-004](BUSINESS_RULES_CATALOGUE.md#brl-004), [BRL-005](BUSINESS_RULES_CATALOGUE.md#brl-005), [BRL-006](BUSINESS_RULES_CATALOGUE.md#brl-006), [BRL-007](BUSINESS_RULES_CATALOGUE.md#brl-007) | Core; có rule trực tiếp |
| [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | [UC-025](use-cases/UC-025.md) | [US-040](user-stories/US-040.md) | [BRL-004](BUSINESS_RULES_CATALOGUE.md#brl-004), [BRL-022](BUSINESS_RULES_CATALOGUE.md#brl-022), [BRL-029](BUSINESS_RULES_CATALOGUE.md#brl-029) | Core; có rule trực tiếp |
| [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031) | [UC-005](use-cases/UC-005.md), [UC-014](use-cases/UC-014.md) | [US-014](user-stories/US-014.md), [US-021](user-stories/US-021.md) | [BRL-008](BUSINESS_RULES_CATALOGUE.md#brl-008), [BRL-009](BUSINESS_RULES_CATALOGUE.md#brl-009) | Core; có rule trực tiếp |
| [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032) | [UC-027](use-cases/UC-027.md) | [US-020](user-stories/US-020.md), [US-022](user-stories/US-022.md) | [BRL-037](BUSINESS_RULES_CATALOGUE.md#brl-037) | Core; có rule trực tiếp |
| [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033) | [UC-014](use-cases/UC-014.md) | Planned | [BRL-038](BUSINESS_RULES_CATALOGUE.md#brl-038) | Full scope after core; có rule trực tiếp |
| [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034) | Planned | Planned | Chưa rule trực tiếp | Full scope after core; có nhánh thiếu rule trực tiếp |
| [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035) | Planned | Planned | Chưa rule trực tiếp | Full scope after core; có nhánh thiếu rule trực tiếp |
| [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036) | Planned | Planned | Chưa rule trực tiếp | Full scope after core; có nhánh thiếu rule trực tiếp |
| [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037) | [UC-024](use-cases/UC-024.md) | Planned | [BRL-035](BUSINESS_RULES_CATALOGUE.md#brl-035) | Full scope after core; có rule trực tiếp |
| [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038) | Planned | Planned | Chưa rule trực tiếp | Full scope after core; có nhánh thiếu rule trực tiếp |
| [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039) | Planned | Planned | Chưa rule trực tiếp | Conditional design; có nhánh thiếu rule trực tiếp |
| [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040) | [UC-024](use-cases/UC-024.md) | Planned | [BRL-036](BUSINESS_RULES_CATALOGUE.md#brl-036) | Full scope after core; có rule trực tiếp |
| [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041) | [UC-022](use-cases/UC-022.md) | Planned | [BRL-033](BUSINESS_RULES_CATALOGUE.md#brl-033) | Full scope after core; có rule trực tiếp |

## Tái tạo và kiểm

Nguồn: [CSV](../02-requirement-elicitation/requirements-catalogue.csv), [UC JSON](use-cases.json), [BRL JSON](business-rules.json), [US/AC JSON](web-core-stories.json). [Pipeline trace](../../scripts/traceability_pipeline.py) kiểm ID, join và view; [builder Excel](../../scripts/build_requirements_workbooks.mjs) dùng Artifact Tool trong Node runtime hỗ trợ thư viện đó. Không cài application dependencies.

1. `python -X utf8 scripts/traceability_pipeline.py --write` tạo RTM và JSON trung gian trong tmp/p04-07.
2. Chạy Node với `scripts/build_requirements_workbooks.mjs` để tạo hai workbook ở exports/excel và reopen/kiểm dữ liệu, render xem trước trong tmp/p04-07. Cần package `@oai/artifact-tool` trong đường phân giải Node.
3. Chạy pipeline `--check`, `scripts/check_documents.py` và kiểm file XLSX đã lưu. Đối chiếu dữ liệu/filters/panes với source; không coi kiểm tài liệu là product tests hoặc sign-off.

Review bước 08.01 đã ghi [disposition từng core path](CORE_GATE_BASELINE.md); các ô raw Planned/trống không là bằng chứng chức năng thiếu khi được giải trình dependency. TC và product execution tiếp tục Planned/Not Run; không tạo ID giả. State/policy/proof/quota/authority dùng SIM-FND-1/SIM-COM-1 hiện hành. [Checklist](REQUIREMENT_VALIDATION.md) là đầu vào thiết kế có điều kiện; chưa code trước gate8.

## API core bước 06.05/bước 06.06

83/103 paths có API contract support qua đúng FR+UC+US+AC; chỉ contract support, không nghiệm thu toàn bộ AC. API ID là thiết kế, chưa endpoint chạy. [Guide](../06-system-design/API_DESIGN_GUIDE.md), [registry](../06-system-design/API_TRACEABILITY.md), [exact trace](../06-system-design/api/api-trace.json). Giao dịch core đã có contract; nhánh thiếu exact story vẫn Planned, không lấp ô bằng API cùng UC. Raw gaps không tự được lấp; từng nhánh core đã có disposition tại SIM-GATE-1.

Raw BRL gaps: 6 paths, trong đó1core dependency (FR016/US024 bàn giao không phải amendment); các path còn lại ngoài core. Core Screen gaps13/API gaps10 là nhánh hỗ trợ đã review, giữ exact IDs thay vì blanket join. [Disposition](CORE_GATE_BASELINE.md).

| FR có contract core | API IDs (Draft-Simulated) |
|---|---|
| FR-001 | API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023, API-024, API-025, API-047, API-048, API-049, API-050, API-051 |
| FR-002 | API-008, API-009, API-010 |
| FR-003 | API-010, API-011, API-032, API-033, API-034 |
| FR-004 | API-074, API-075, API-076, API-077, API-078, API-079, API-108 |
| FR-005 | API-005, API-006, API-007, API-047, API-052, API-053, API-054, API-055, API-075, API-076, API-077, API-079, API-108 |
| FR-006 | API-060, API-061, API-062, API-064, API-079, API-080, API-081, API-082, API-085, API-099, API-106, API-108, API-110 |
| FR-007 | API-074, API-076, API-077, API-078 |
| FR-008 | API-056, API-057, API-058 |
| FR-009 | API-060, API-061, API-062, API-066, API-079 |
| FR-010 | API-061, API-062, API-067, API-079, API-085, API-086, API-099, API-110 |
| FR-011 | API-062, API-085, API-099, API-110 |
| FR-012 | API-061, API-062, API-066, API-085, API-097, API-098, API-099, API-110, API-111 |
| FR-013 | API-062, API-065, API-066, API-105 |
| FR-014 | API-063, API-064, API-066, API-079, API-080, API-081, API-082, API-084, API-085, API-105, API-106, API-107, API-108 |
| FR-015 | API-067, API-086 |
| FR-016 | API-074, API-076, API-077, API-078, API-083, API-109 |
| FR-017 | API-059, API-060, API-062, API-085, API-093, API-094, API-095, API-096, API-099, API-110 |
| FR-018 | API-059, API-060, API-061, API-062, API-067, API-079, API-085, API-086, API-093, API-094, API-095, API-096, API-099, API-110 |
| FR-019 | API-093, API-094, API-095, API-096 |
| FR-020 | API-035, API-036, API-038, API-042, API-043, API-068, API-069, API-071, API-087 |
| FR-022 | API-062, API-070, API-088, API-089, API-090, API-091, API-092, API-105, API-112 |
| FR-023 | API-035, API-036, API-037, API-038, API-041, API-042, API-043, API-047, API-069, API-087 |
| FR-024 | API-032, API-033, API-034, API-035, API-036, API-039, API-040, API-041, API-044, API-045, API-046, API-047 |
| FR-025 | API-032, API-033, API-034, API-035, API-036, API-037, API-039, API-040, API-041, API-042, API-043, API-044, API-045, API-046, API-047, API-085, API-105, API-107 |
| FR-026 | API-097, API-098, API-111 |
| FR-027 | API-100, API-101, API-111 |
| FR-028 | API-035, API-036, API-037, API-041, API-042, API-062, API-064, API-066, API-072, API-073, API-084, API-085, API-097, API-098, API-099, API-100, API-101, API-103, API-104, API-105, API-106, API-107, API-110, API-111 |
| FR-029 | API-001, API-002, API-003, API-004, API-005, API-006, API-007, API-047, API-063, API-064, API-066 |
| FR-030 | API-004, API-026, API-027, API-028, API-029, API-030, API-031, API-047, API-102 |
| FR-031 | API-012, API-048, API-049 |
| FR-032 | API-072, API-073, API-103, API-104 |

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

Runtime overlay hiện hành chuyển sang Phase12:143cases/133bindings/10scopeblockers,14SimulatedUAT journeys; Actual/Status ở docs/12-change-management. CR001-AC1…6 nối TC-QA-138…143, FR-005/006/009 và supporting AC-010/028/029/030 có mapping cụ thể. Giữ nguyên137case/receipts Phase11 và103designpaths lịch sử.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
