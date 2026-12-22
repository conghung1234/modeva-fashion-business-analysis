# MODEVA — Quy ước định danh và truy xuất yêu cầu

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-001 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 04.01 |
| Trạng thái | Quy ước tài liệu đề xuất, mô phỏng phục vụ học tập; chưa baseline yêu cầu/thiết kế |

## Nguyên tắc quản lý ID

**Mô phỏng phục vụ học tập.** ID nhận diện đối tượng nghiệp vụ/tài liệu, không chứng minh khách hàng thật đã yêu cầu/phê duyệt, chức năng đã code hoặc test Passed. Giữ các ID đã công bố và source mô phỏng đầy đủ theo DEC-027; không renumber để lấp khoảng trống hoặc tạo nội dung lặp cho đủ số lượng. Một thực thể có một ID canonical trong toàn dự án, thay đổi nội dung dùng revision/lịch sử, không cấp ID mới chỉ vì chuyển phase/file/người soạn.

Định dạng yêu cầu gốc: prefix chữ hoa + dấu `-` + số thập phân ít nhất3 chữ số, tăng trong từng namespace; hiện dùng3 chữ số. Không đưa ngày, tên actor hoặc priority vào ID. Khi sắp vượt999 phải cập nhật schema/checker theo thay đổi được review, không đổi các ID cũ. NNN dưới đây là ký hiệu định dạng, **không là ID đã cấp**.

| Namespace | Ý nghĩa / ranh giới | Phân bổ hiện có | Nguồn chuẩn |
|---|---|---|---|
| BO-NNN | Business Objective, mục tiêu/phép đo; không là BR hoặc feature | BO-001…009 | [Business Objectives](../01-project-initiation/BUSINESS_OBJECTIVES.md), [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md) |
| BR-NNN | Business Requirement: kết quả/nhu cầu cấp kinh doanh | BR-001…010 | [CSV catalogue](../02-requirement-elicitation/requirements-catalogue.csv), chi tiết BRD của bước 04.01 |
| SHR-NNN | Stakeholder Requirement: nhu cầu vai trò; khác Stakeholder SH | SHR-001…009 | Cùng CSV và [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) |
| FR-NNN | Functional Requirement: hành vi/năng lực hệ thống | FR-001…041 | Cùng CSV, đặc tả chi tiết các phần sau |
| NFR-NNN | Non-functional Requirement: chất lượng/kiểm soát/ràng buộc kiểm | NFR-001…015 | Cùng CSV; số tham số chưa chốt giữ câu hỏi |
| TR-NNN | Transition Requirement: chuẩn bị/chuyển tiếp/đào tạo/đo, không tính năng vĩnh viễn | TR-001…005 | Cùng CSV |
| BRL-NNN | Business Rule: điều kiện/quyết định nghiệp vụ được đặc tả riêng | BRL-001…038 Draft/Proposed tại bước 04.07 | [Catalogue](BUSINESS_RULES_CATALOGUE.md); 81 UC/Rn nguồn giữ nguyên, không là81 BRL |
| UC-NNN | Use Case Specification: mục tiêu actor và các luồng | UC-001…027 Draft/Proposed tại bước 04.03/04 | [Register/27 đặc tả](use-cases/README.md); UC ngoài phạm vi ưu tiên còn Planned, không suy từ15 process rằng đủ UC |
| US-NNN | User Story: nhu cầu vai trò/giá trị | US-001…040 Draft/Proposed ở bước 04.05/06, phần tiếp còn Planned | [Register stories](user-stories/README.md), một ID cho cả bản English/Vietnamese |
| AC-NNN | Acceptance Criteria, một tiêu chí có trace; viết Gherkin theo prompt khi đặc tả | AC-001…120 Draft/Proposed ở bước 04.05/06 | [AC nguồn chung](ACCEPTANCE_CRITERIA.md), ID toàn dự án không tái dùng mỗi story; BRL liên kết qua story tại bước 04.07 |
| SCR-NNN | Screen ID: page/dialog/drawer/state page có mục đích tương tác, khác UC/component/URL | SCR-001…044 Registered-Draft-Proposed tại bước 07.01 | [Screen Register](../07-ui-ux-design/SCREEN_REGISTER.md), nguồn ux-model.json; wireframe/mockup/implementation chưa hoàn thành |
| TC-NNN | Test Case: thiết kế kiểm với input/expected và liên kết tiêu chí | Planned | Danh mục TC khi được giao; kết quả từng lần chạy là bản ghi riêng |
| BUG-NNN | Defect có actual/expected, cách tái hiện và evidence | Planned | Bug log khi có bằng chứng; GAP/PP không tự là defect đã tái hiện |
| CR-NNN | Change Request có lý do/impact/quyết định theo baseline liên quan | Planned | Change log khi được giao; sửa nháp có revision không tự mạo nhận CR Approved |

Không tự tạo30 BRL/25 UC/40 US/100 TC ở bước 04.01 để lấp chỉ tiêu toàn phase. Những chỉ tiêu đó giữ Planned đúng phần;174 scenario Phase3 là tình huống rà mô hình, không174 TC hoặc174 test Passed.

## Namespace nguồn và hiện vật đã có

| Nhóm | Quy ước hiện hành | Cách xử lý |
|---|---|---|
| Stakeholder | SH-001…009, khác SHR | Vai trò/nhóm liên quan, không9 nhân viên. Shop chủ+5 nhân viên; owner/Admin cùng người |
| Quy trình | PROC-001…015 canonical; PR cùng số là alias1:1 DEC-043 | File dùng PROC, không tạo thêm bản PR hoặc đổi số do tách AS-IS/TO-BE |
| BPMN element | Prefix PROC + số + ASIS/TOBE + suffix node/flow | Namespace riêng từng diagram, không coi node ID là FR/UC hoặc database ID |
| Nguồn elicitation | INT, ELQ, ANS, MTG, CND, OBS, WKS/WSD, CFX, SVF theo file nguồn | Câu hỏi/đáp án/nhận xét mô phỏng giữ ID gốc; Source trỏ file/anchor, không gán lời BA thành lời stakeholder |
| Phân tích | PB, PP, RCA, GAP/BPI, PER, CJ, DF và CTX theo Phase1–3 | Là vấn đề/giả thuyết/hiện vật, không requirement hoặc kết quả triển khai |
| Điểm mở/giả định/quyết định | OQ, ASM/ASM-B/ASM-P, DEC theo log có sẵn | Giữ lịch sử; DEC của người dùng về cách làm không là phê duyệt policy shop thật |
| Tình huống/fixture | P03x-process-Sxx; dữ liệu có prefix SIM | Chỉ tình huống minh họa, không seed/đơn/khách thật hoặc test run |
| Document/control | DOC-INIT/ELIC/PROC/SPEC-NNN; CTRL-REVIEW/TOOL... | ID tài liệu khác ID đối tượng; DOC-PROC-022 không là Process ID thứ22 |

Business Document ID duy nhất toàn repository, Process ID duy nhất trong namespace; ID requirement độc lập tên file. Một tài liệu chứa nhiều BR/FR vẫn có một Document ID. Alias PR không tăng số process, CND và BR cha/con không cộng như số feature hoặc effort.

## Nguồn chuẩn và các quan hệ

[requirements-catalogue.csv](../02-requirement-elicitation/requirements-catalogue.csv) là nguồn chỉnh sửa80 dòng/19 trường. [requirements_pipeline.py](../../scripts/requirements_pipeline.py) kiểm và sinh catalogue/MoSCoW; không sửa riêng bản Markdown sinh. Dấu `;` phân tách danh sách ID/Source trong các trường được định nghĩa, `None` là không có liên kết trực tiếp, không ô trống và không là đã được miễn mọi kiểm soát toàn cục.

| Quan hệ | Ngữ nghĩa | Kiểm cần giữ |
|---|---|---|
| BR→BO | Đóng góp mục tiêu kinh doanh; có thể nhiều BO | BO phải tồn tại, BR-010 đóng góp BO-001/005/009; không tạo BO thứ10 cho đủ10 BR |
| SHR→BR | Phân rã nhu cầu vai trò | Parent_Requirements trỏ BR, không lấy thứ tự số làm phân rã |
| FR→SHR | Năng lực đáp ứng nhu cầu | Giữ parent nhiều-nhiều; suy FR→BR qua SHR, không ép FR và BR cùng số |
| NFR/TR→BR hoặc SHR | Kiểm soát/chuyển tiếp hỗ trợ | Không ép NFR/TR thành FR con, không bỏ vì không có màn hình riêng |
| Dependencies | Điều kiện năng lực/chuẩn bị trực tiếp | Khác Parent_Requirements/luồng gọi; không tự thêm vòng dependency vì hai luồng trao đổi nghiệp vụ |
| Source/Candidate_IDs | Nguồn gốc nhu cầu/giả thuyết | Nguồn trực tiếp giữ ở Phase2/Scope, đặc tả và sơ đồ là phân tích dẫn xuất, không nguồn độc lập xác nhận chính nó |
| Open_Questions | Điểm chưa rõ trực tiếp của dòng catalogue | Có OQ trực tiếp thì Needs clarification theo pipeline; OQ bối cảnh ở BRD có thể thuộc yêu cầu con, không tự đổi BR Proposed thành Approved |
| Release_Scope/Priority | Ranh giới phát hành và ưu tiên core đề xuất | Core khác Must; FR-007 Should vẫn Core. Won't core khác Out of Scope; giữ full scope/conditional |

Chuỗi trace đích vẫn **BO → BR → FR → BRL → UC → US → AC → Screen → API → TC → Implementation Status → Test Result**. Lớp SHR và NFR/TR là quan hệ bổ sung cần giữ, không xóa để ép thành một đường tuyến tính. Quan hệ có thể nhiều-nhiều; trace không chứng minh thứ tự chạy giao dịch.

Ở bước 04.01 chỉ xác nhận BO/BR/SHR/FR/NFR/TR/Source/PROC và phạm vi đề xuất đã có; BRL/UC/US/AC/Screen/API/TC chi tiết còn Planned/chưa xác định. RTM Excel thuộc phần tương ứng, chưa tạo workbook hoặc dòng Implementation giả. File/stub chưa có không tạo hyperlink như hiện vật đã hoàn thành.

## Trạng thái, phiên bản và kết quả kiểm

- **Requirement:** catalogue hiện21 Proposed/59 Needs clarification. Approved/Baselined chỉ được dùng khi có quyết định/phạm vi/version/điều kiện đủ thực tế; review tài liệu nội bộ không tự chuyển trạng thái này.
- **Implementation:** Not Started/Planned ở mức kế hoạch, chưa ứng dụng; tài liệu/BPMN non-executable không là Implemented.
- **Test Result:** Passed/Failed/Blocked/Not Run cho một lần chạy có phạm vi/evidence. TC được viết không tự Passed, probe editor chỉ kiểm tài liệu; hiện product test/UAT/gate Phase8 Not Run.
- **Revision:** version/ngày/lý do/ảnh hưởng giữ theo tài liệu và Git. Sửa nội dung không đổi ID canonical; lần chạy TC có run/build/environment/evidence riêng để không đè lịch sử kết quả.

Khi tách/gộp yêu cầu: giữ ID cũ và liên kết superseded/replaced-by cùng lý do/impact khi thật sự xảy ra; cấp ID mới tăng tiếp trong đúng namespace, cập nhật parent/dependency/source/trace/mốc phát hành. Không xóa ID đã tham chiếu hoặc tái dùng cho nghĩa khác. Chưa phát sinh split/merge/retirement ở bước 04.01;80 ID catalogue giữ nguyên.

## Kiểm khi sửa tài liệu

Rà namespace/ID duy nhất, loại quan hệ hợp lệ và file/anchor có thật; đối chiếu CSV với views bằng pipeline. Rà riêng ý nghĩa source/BO/giá trị, không chỉ regex/đếm dòng; kiểm lại dependency Must không đòi phần deferred và full scope không mất. Checker cần phân biệt Document ID, placeholder định dạng và ID thực, không công nhận link Planned là có thật. Chỉ ghi Passed cho kiểm đã chạy; không gọi kiểm link là xác minh nghiệp vụ/permission/race/UAT.

Chỉ dẫn user hiện hành và [master prompt](../project-control/MASTER_PROMPT.txt) là nguồn hợp đồng thực hiện; file này chuẩn hóa cách dùng ID đã có, không tự phê duyệt policy hoặc mở phần sau/gate code.

Cập nhật phân bổ bước 04.03: UC-001…013 đã có nội dung/nguồn/luồng/rules/Gherkin dự thảo. BRL/AC canonical vẫn Planned; nhãn R/scenario cục bộ không là ID toàn cục hoặc test Passed. Các đoạn nói “ở bước 04.01” phía trên là snapshot phạm vi khi quy ước được lập, không phủ nhận phân bổ UC mới. Các namespace/ID yêu cầu khác giữ nguyên.

bước 04.04 bổ sung UC-014…027, không đổi định nghĩa001…013. Theo yêu cầu ưu tiên thiết kế web, hoãn UC chi tiết cho FR-034/035/036/038/039 ngoài core, giữ nguyên catalogue/SRS/FRD/release. Các namespace BRL/AC/US… tiếp tục cấp khi được giao; chưa code hoặc product tests.

bước 04.05 đã cấp US-001…020 và AC-001…060, một ID cho mỗi story/criterion; tiếp US-021/AC-061. AC lưu nguồn chung, UC thêm trace;81 scenario UC giữ cục bộ, không tự tính thành AC/TC. BRL canonical còn Planned, story dẫn UC/Rn để nối sau khi catalogue được giao. Các đoạn Planned của phần trước là snapshot lịch sử, không phủ nhận AC/US mới.

bước 04.06 đã nối US-021…040/AC-061…120, giữ20 stories/60 AC đầu; lần cấp mới tiếp US-041/AC-121. DOC-SPEC-059…078 là20 story vận hành,079/080 là Product/Sprint Backlog. SB1-xx chỉ task cục bộ sprint candidate, không US/AC/TC mới.

bước 04.07 cấp BRL-001…038 và DOC-SPEC-081…086 (rules, decision tables, state model, CR log, validation, RTM). [RTM](RTM.md) và hai workbook đã có; Screen/API/TC còn Planned. T01…T11, DT-01…04 và revision D1/D2 là nhãn mô hình cục bộ, không TC/CR canonical. Chưa CR chính thức vì chưa baseline; tiếp BRL-039/US-041/AC-121/DOC-SPEC-087 khi có nội dung thật. Các phân bổ Planned trong snapshot cũ giữ nguyên lịch sử.

bước 05.01 cấp DOC-SPEC-087…089 cho quy tắc biến thể/tồn kho và decision tables tại docs/05-business-rules. Giữ38 BRL canonical, thêm11 refinement link; INV-F01…20/INV-H01…06/INV-DT01…02 chỉ fixture/lịch sử/bảng cục bộ, không TC/AC/BRL mới. Lần cấp kế tiếp DOC-SPEC-090/BRL-039/US-041/AC-121; CR chính thức vẫn chưa cấp.

bước 05.02 cấp DOC-SPEC-090…092 cho trạng thái đơn/payment/bảng quyết định; CTRL-UML-004 là sơ đồ đơn/nguồn tiền/posting. T12/bước 01…08/OP-F01…18/OP-H01…02/OP-DT01…02 đều là nhãn cục bộ; T01…11 kế thừa nguồn bước 04.07, không TC/AC mới. BRL vẫn001…038, version0.3 có27 refinement link; tiếp DOC-SPEC-093/BRL-039/US-041/AC-121 khi có nội dung thật.

bước 05.03 cấp DOC-SPEC-093…095 cho promotion/return/decision tables; PR-F01…19/PR-H01…03/PR-DT01…03 là nhãn cục bộ, không TC/AC/BRL mới. Giữ38 BRL, version0.4 có34 refinement link; FR-021/041 không đổi release ngoài core. Lần cấp kế tiếp DOC-SPEC-096/BRL-039/US-041/AC-121 khi có nội dung thật.

bước 05.04 cấp DOC-SPEC-096/097 cho Reporting Metrics/Business Rules Review; RPT-01…10/REP-S1/S2/SIM-REP chỉ nhãn metric/snapshot/fixture cục bộ, khác10 KPI Phase1 và không TC/FR/BRL mới. Giữ38 BRL version0.5 có38 refinement link; không đồng nhất số link với số rule. Tiếp DOC-SPEC-098/BRL-039/US-041/AC-121 khi có nội dung thật; chưa CR chính thức.

bước 06.01 cấp DOC-SPEC-098 cho System Architecture. CTX-001 core projection kế thừa12 cổng DF-001…012 lịch sử; hậu tố .a…d là phần payload, không cổng nghiệp vụ mới. P1…P5/1.0…5.0, D1…D5, I01…07/S01…21/C_*/L01…02 là ID cục bộ mô hình DFD; bước 21…23 biểu diễn2.1…2.3, không Process ID PROC hoặc collection vật lý. Không cấp Screen/API/TC hoặc CR chính thức. Tiếp DOC-SPEC-099/BRL-039/US-041/AC-121 khi có nội dung thật.

bước 06.02 cấp DOC-SPEC-099/100 cho Database Design/Data Dictionary MongoDB; CRUD giữ DOC-SPEC-007 và thân41 FR, chỉ thêm refinement. Tên collection/shape/class/path/_id/business key là định danh thiết kế/lưu trữ, không FR/BRL/TC mới;24 collection không24 feature hoặc service. ERD source/layout/register và Class Diagram là view cùng schema source, không tăng27 UC hoặc12 lớp thành12 UC. Tiếp DOC-SPEC-101/BRL-039/US-041/AC-121 khi có nội dung thật; Screen/API/TC/CR chính thức chưa cấp trong lượt này.

bước 06.03 cấp DOC-SPEC-101 cho Interaction Design. Tên5 Sequence/login-cart-checkout-payment-order-confirmation, A/H/F/C/E, số message và fragment là nhãn cục bộ; không Screen/API/TC hoặc5 UC mới. Focused6 UC dùng ID cũ, State giữ cạnh T01/T02/T06/T07/T08 từ mô hình nguồn, không thay8 state/12 cạnh canonical. Tiếp DOC-SPEC-102/BRL-039/US-041/AC-121 khi có nội dung thật; CR chính thức chưa cấp.

bước 06.04 cấp DOC-SPEC-102/103 cho State/Navigation Design.27 cặp Activity–Sequence tái dùng UC-001…027, không27 UC/FR mới;10 Sequence chi tiết là góc nhìn bổ sung, tổng37 Sequence core không tính mẫu lịch sử nhập. Zone/node ID cục bộ không Screen ID hoặc URL đã triển khai. Đổi nhận diện/repository theo DEC-094 không đổi requirement/business IDs. Tiếp DOC-SPEC-104/BRL-039/US-041/AC-121; Screen/API/TC/CR chính thức chưa cấp.

bước 07.01 cấp DOC-SPEC-104/105 cho UX Foundation/Screen Register và106/107 cho Design System/Asset Credits. SCR-001…044 phân bổ Proposed cho27 UC/31 core FR; không44 UC/route hoặc44 màn đã dựng. Một ID giữ ổn định khi refine; nếu cần tách màn mới tiếp SCR-045, không renumber để đẹp danh mục. Candidate US/AC trong register không là từng-AC→Screen đã validation; RTM/Excel Screen detailed-validation vẫn Planned. Token/component/logo là ID cục bộ thiết kế, không requirement/TC mới. Tiếp DOC-SPEC-108/SCR-045/BRL-039/US-041/AC-121 khi có nội dung thật; API/TC/CR chính thức chưa cấp.
