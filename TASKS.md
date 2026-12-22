# Phase14 — mốc hoàn thành repository presentation

- [x] README Anh/Việt:26nhóm/12shortcut BA/live demo/logo.
- [x] Diagram previews và editable source; website/dashboard actual images+sourcehash.
- [x] Index, repository mapping, case study, evidence/limits, asset credits.
- [x] Checker local sections/links/visualreceipts/privacy; workflow docs riêng.
- [x] Review064 và cập nhật tiến độ/bàn giao.
- [ ] Sửa liveauth, cải tiếnUI/policies/QR:chờ lượt sau, không phảiPhase14.
- [ ] Phase15/16/17:chờ user yêu cầu.

CI thực tế theoGitHubcommit; CI auto-deploy e8ce730 fullFailed được ghi riêng, không sửa lịch sử.

---

> Hiện hành: Nam/Nữ và100 mẫu mới (45 nam/45 nữ/10 bộ liền thân unisex), tổng160 sản phẩm/638SKU/11danh mục; giữ nổi bật và hero. **75 unit / 273 Mongo / 164 browser Passed**, [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), [guide](docs/10-demo-data/COLLECTIONS_GUIDE.md). Lịch sử bên dưới không thay trạng thái tại PROGRESS; bước tiếp vẫn là dữ liệu giao dịch.

> Hero bên phải: người mẫu AI mặc đầm xanh nhạt, đội nón cói và kính đen; giữ nguyên hình bên trái. 74 unit / 272 Mongo / 162 browser Passed, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51007866018); [nguồn/prompt](docs/10-demo-data/hero-summer-dress.json). Lịch sử bên dưới giữ nguyên; bước tiếp vẫn là dữ liệu giao dịch demo.

> Hiện hành: dữ liệu demo phần catalogue/tài khoản đã xong: 60 sản phẩm / 8 danh mục / 238 SKU / 50 khách / 5 staff, DB riêng và seed an toàn. **74 unit / 272 Mongo / 162 browser Passed**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51004751733), [hướng dẫn](docs/10-demo-data/SHOWCASE_GUIDE.md). Tiếp theo là 300 đơn/6 tháng và 10 khuyến mãi/luồng kho–tiền; chưa hoàn tất toàn bộ Phase10. Các ghi chú bên dưới giữ lịch sử, không thay trạng thái mới tại [PROGRESS](PROGRESS.md).

## Checklist dữ liệu demo hiện hành

- [x] Đọc bước sau phát triển trong prompt chính và WP-10.
- [x] 60 sản phẩm / 8 danh mục / 238 SKU / 50 khách / 5 staff qua Mongo và auth thật.
- [x] 8 atlas có nguồn/prompt/hash; giữ màu và nhận diện; editor chọn đúng media.
- [x] DB riêng, ownership guard, seed lặp không reset/ghi đè dữ liệu người dùng.
- [x] Kiểm thử local, full CI đúng source, lưu ảnh/receipt và push từng nhóm.
- [x] Cập nhật README song ngữ, guide, review, tiến độ và bàn giao.
- [ ] 300 đơn/6 tháng, 10 khuyến mãi, kho–tiền–hủy–trả/reviews/hết-sắp-hết và đối soát.
- [ ] Full UAT/load/restore/deploy, không suy nghiệm thu từ fixture.

## Lịch sử các phần trước

> Báo cáo có nguồn hiện hành:10 công thức, API tổng/nguồn và giao diện; coverage còn thiếu được giữ null. 70 unit / 268 Mongo / 158 browser trong [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474); [guide](docs/09-development/REPORTING_GUIDE.md). Các đoạn báo cáo “chưa bắt đầu” bên dưới là lịch sử.

> Nhận diện mới đã hoàn thành và kiểm chứng: 59 unit / 265 Mongo / 154 browser; [kết quả đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093), [ảnh và review](docs/09-development/BRAND_REFRESH.md). Báo cáo/10chỉ số chưa bắt đầu.

> Hiện hành: MODEVA — Fashion & Everyday, nhận diện trắng/xanh theo mẫu mới. Xem [tiến độ](PROGRESS.md) và [nhận diện](docs/09-development/BRAND_REFRESH.md). Nội dung bên dưới giữ lịch sử từng bước; receipts cũ không kiểm chứng giao diện hiện tại.

# Checklist phần hiện hành

**Hiện hành: bước 09.16 hoàn thành trả hàng/hoàn tiền có nguồn trong phạm vi mô phỏng.** Checklist cũ giữ trạng thái tại thời điểm bàn giao.

## bước 01.01 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, trạng thái repository và chỉ dẫn hiện hành.
- [x] Xác định bối cảnh và quy mô, phân biệt giả định/nguồn tham khảo.
- [x] Soạn PROJECT_OVERVIEW.md.
- [x] Soạn PROBLEM_STATEMENT.md với nguyên nhân ứng viên và 5 Whys.
- [x] Soạn BUSINESS_OBJECTIVES.md với 9 BO có cách đo và thời hạn.
- [x] Cập nhật giả định và quyền Git mới nhất.
- [x] Soạn PROJECT_CHARTER.md.
- [x] Soạn BUSINESS_CASE.md, kiểm tra số học và độ nhạy.
- [x] Soạn PROJECT_SCOPE.md, gồm In Scope & Out of Scope.
- [x] Rà soát đủ đầu ra, tính nhất quán và link nội bộ.
- [x] Cập nhật trạng thái cuối và xác minh push nhóm A (52ce1a5) / B (9a656c7).

Bản ghi review và cập nhật trạng thái được lưu thành nhóm riêng sau A/B; xác minh commit/remote mới nhất bằng Git khi tiếp tục. Không đồng nhất review tài liệu với nghiệm thu khách hàng hoặc đạt KPI kinh doanh.

## bước 01.02 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, kiểm tra đầu vào bước 01.01 và Git local/remote.
- [x] Soạn STAKEHOLDER_REGISTER.md đủ chín nhóm, giữ đúng chủ shop + năm nhân viên.
- [x] Soạn STAKEHOLDER_ANALYSIS.md gồm nhu cầu, ảnh hưởng, thông tin, tương tác và giả thuyết xung đột.
- [x] Kiểm tra và push nhóm Register/Analysis (52bcca3).
- [x] Soạn POWER_INTEREST_MATRIX.md, thang điểm và lý do xếp nhóm.
- [x] Soạn RACI_MATRIX.md, kiểm tra trách nhiệm và giới hạn kiêm nhiệm.
- [x] Kiểm tra và push nhóm Power-Interest/RACI (5660d80).
- [x] Review cuối: coverage SH/BO, điểm/nhóm và 31 dòng RACI; đồng bộ README/tiến độ.

Bản ghi review/README/trạng thái là nhóm riêng sau hai nhóm nghiệp vụ; mã và trạng thái push cuối tra từ Git để tránh tự tham chiếu. Đã xác minh remote sau từng nhóm A/B.

## bước 01.03 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, đầu vào và kiểm tra local/remote sạch, đồng bộ.
- [x] Soạn WBS.md và PROJECT_TIMELINE.md, phân biệt full scope với core 400 giờ.
- [x] Kiểm số học/phụ thuộc và commit/push nhóm A (6ba9d73).
- [x] Soạn RISK_REGISTER.md và ASSUMPTIONS_CONSTRAINTS.md.
- [x] Kiểm tra và push nhóm B (d8be82c).
- [x] Soạn SUCCESS_METRICS.md, GLOSSARY.md, FEASIBILITY_ANALYSIS.md.
- [x] Kiểm tra và push nhóm C (233588e).
- [x] Rà đủ 18 loại đầu ra Phase 1 trong 17 file, giữ nguyên BO/baseline/nhân sự và gate.
- [x] Ghi review, đồng bộ Plan/README/trạng thái; xuất bản nhóm review riêng sau các nhóm A/B/C, mã và push cuối tra bằng Git.

## bước 02.01 — Hoàn thành, bản đầy đủ đã khôi phục

- [x] Soạn và review Elicitation Plan cùng 72 câu hỏi có mã/nguồn.
- [x] Cập nhật quyền công bố mới nhất DEC-027, khôi phục Plan/question bank vào repository.
- [x] Giữ nhãn mô phỏng và không gọi kế hoạch là kết quả doanh nghiệp thật.

## bước 02.02 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, kiểm đầu vào riêng và Git local/remote đồng bộ.
- [x] Tạo nhóm bản ghi nguồn đầu tiên và kiểm liên kết với nguồn chuẩn.
- [x] Khôi phục bộ nguồn/câu hỏi và cách công bố theo DEC-027, kiểm tra rồi push nhóm khôi phục (18f312c).
- [x] Đưa ba bản ghi mô phỏng vào repository, đủ câu hỏi/trả lời/ghi chú BA và liên kết mã nguồn.
- [x] Kiểm tra và push nhóm bản ghi mô phỏng (eb766de).
- [x] Soạn biên bản đầu, Candidate Source Map và Open Questions Log; bổ sung liên kết nguồn hai chiều.
- [x] Kiểm tra và push nhóm hồ sơ hỗ trợ (36eca6c).
- [x] Review nguồn/ID/trạng thái, phân biệt mô phỏng với dữ liệu thực và nhu cầu ứng viên với requirement đã baseline.
- [x] Cập nhật review/README/trạng thái cuối thành nhóm riêng; xác minh bằng Git sau push, không tự mở phần sau.

## bước 02.03 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, câu hỏi còn lại, nguồn cũ và kiểm Git local/remote.
- [x] Soạn ba transcript còn lại, giữ đúng 12 câu chính/vai trò và tách lời mô phỏng/ghi chú BA.
- [x] Bổ sung candidate/OQ có nguồn mới và giữ ID cũ.
- [x] Kiểm tra và push nhóm A nguồn/sơ đồ truy xuất (d504590).
- [x] Phân tích năm conflict đủ phương án, ưu/nhược, quyết định đề xuất và lý do; tạo MTG-002/003.
- [x] Cập nhật OQ/candidate theo quyết định đề xuất, không giả phê duyệt hoặc kiểm chứng dữ liệu thật.
- [x] Kiểm tra và push nhóm B (6eb69f0).
- [x] Review cuối: sáu transcript/ba biên bản/năm CFX, nguồn và trạng thái; đồng bộ Plan/README/trạng thái, xuất bản nhóm C riêng sau kiểm tra.

## bước 02.04 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, nguồn bước 02.03 và kiểm Git local/remote.
- [x] Soạn questionnaire/codebook, tạo CSV mô phỏng và báo cáo từ dữ liệu.
- [x] Kiểm tra và push nhóm A khảo sát (fcc63f2), local/remote trùng SHA.
- [x] Soạn observation/workshop/pain point có nguồn, giữ phản ví dụ và giới hạn.
- [x] Cập nhật sơ đồ nguồn/OQ, kiểm tra và push nhóm B (0aa600c), local/remote trùng SHA.
- [x] Review sáu đầu ra, đồng bộ trạng thái/README/điểm tiếp tục; nhóm C commit riêng sau kiểm tra, xác minh Git sau push.

## bước 02.05 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, nguồn bước 02.01…04, scope và kiểm Git local/remote.
- [x] Hợp nhất CSV/catalogue, đủ trường/loại, ID và source/BO/CND/OQ.
- [x] Kiểm tra và push nhóm A catalogue/câu hỏi mới (ebc8f3a); sửa lỗi xuất lặp Markdown và thêm guard đúng nhóm/anchor (442a7fc), cả hai local/remote khớp.
- [x] Soạn MoSCoW có lý do/hệ quả hoãn, kiểm dependencies và nêu rõ core/capacity chưa được chấp nhận.
- [x] Bổ sung mapping/source/action/OQ, kiểm và push nhóm B (e977fbd), local/remote khớp.
- [x] Review đủ 12 loại hồ sơ Phase 2 và 58 mục chức năng prompt; đồng bộ README/tiến độ/điểm tiếp tục, nhóm C commit riêng sau kiểm và xác minh Git sau push.

## bước 03.01 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt, nguồn Phase2/Scope và kiểm Git local/remote.
- [x] Lập15 Process ID, register và phân tích AS-IS/TO-BE tổng quan đủ trường/source/trace, RCA và quy ước BPMN.
- [x] Kiểm tra và push nhóm A register/analysis (4b5c593), local/remote khớp.
- [x] Soạn GAP/cải tiến, persona/journey mô phỏng và boundary/context diagram xem được.
- [x] Kiểm số học/trace/luồng dữ liệu/hiển thị và push nhóm B (fd08bdd), local/remote khớp.
- [x] Review toàn bước 03.01, giữ PR↔PROC alias rõ và đủ nội dung, đồng bộ README/tiến độ/điểm tiếp tục; nhóm C commit riêng sau kiểm, xác minh Git sau push.

## bước 03.02 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt/nguồn/quy ước PROC và kiểm Git local/remote.
- [x] Chuẩn bị công cụ tài liệu/nguồn XSD, ghi giới hạn mirror; không khởi tạo ứng dụng.
- [x] Tạo và kiểm PROC-001 AS-IS/TO-BE, mô tả và preview bằng Modeler.
- [x] Push nhóm A PROC-001/tooling (4355583), local/remote khớp.
- [x] Tạo/kiểm và push nhóm B PROC-002 (1100ea9), local/remote khớp.
- [x] Tạo/kiểm và push nhóm C PROC-003 (5b65a6e), local/remote khớp.
- [x] Review sáu BPMN/ba mô tả,14 nhóm trường/21 scenario và sáu negative guard; đồng bộ trạng thái/README/điểm tiếp tục. Xuất bản nhóm D riêng sau kiểm, mã và push cuối tra Git.

## bước 03.03 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt/nguồn/trạng thái Git, xác nhận phạm vi và mô phỏng.
- [x] Tạo/kiểm và push nhóm A PROC-004/tooling (cd39ffd), local/remote khớp.
- [x] Tạo/kiểm và push nhóm B PROC-005 thanh toán mock (2b57989), local/remote khớp.
- [x] Tạo/kiểm và push nhóm C PROC-006 xác nhận đơn hàng (349f5d7), local/remote khớp.
- [x] Review6 BPMN/3 mô tả/34 tình huống/14 trường và handoff; sáu negative guard, nguồn nền giữ nguyên; đồng bộ register/analysis, README và tiến độ. Xuất bản nhóm D riêng sau kiểm, mã/push cuối tra Git.

## bước 03.04 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt/nguồn/giả định/trạng thái Git, giữ đúng phạm vi/mô phỏng.
- [x] Tạo/kiểm và push nhóm A PROC-007/tooling (ee23a8b), local/remote khớp.
- [x] Tạo/kiểm và push nhóm B PROC-008 đóng gói/giao (9e0bad3), local/remote khớp.
- [x] Tạo/kiểm và push nhóm C PROC-009 hủy đơn (a7db4f3), local/remote khớp.
- [x] Review6 BPMN/3 mô tả/38 tình huống/14 trường, số học lượng/handoff, sáu negative guard và nguồn nền; đồng bộ trace/README/tiến độ. Xuất bản nhóm D riêng sau kiểm, mã/push cuối tra Git.

## bước 03.05 — Hoàn thành đầu ra và review nội bộ

- [x] Đọc prompt/nguồn/Git và giữ đúng phạm vi/mô phỏng/DEC-027/055.
- [x] Nhóm A PROC-010:2 BPMN/4 preview/1 mô tả/15 tình huống, XSD/Modeler/checker/xem hình, push8fec7dc và local/remote khớp.
- [x] Nhóm B PROC-011:2 BPMN/4 preview/1 mô tả/12 tình huống, kiểm tương ứng, push26e06f5 và local/remote khớp.
- [x] Nhóm C PROC-012:2 BPMN/4 preview/1 mô tả/12 tình huống; sửa PostHold011 thành userTask và tái kiểm, pushf50f4e3 và local/remote khớp.
- [x] Nhóm D review14 trường/39 scenario/fixture/handoff,6 negative guard trong bộ nhớ, Modeler/checker toàn24 XML; JSON0.5/trace/README/tiến độ. Commit/push nhóm D riêng sau kiểm, mã cuối tra Git log/remote.

## bước 03.06 — Hoàn thành đầu ra/review nội bộ Phase3

- [x] Đọc prompt14/nguồn/handoff/Git; giữ mô phỏng/phạm vi/DEC-027/058.
- [x] A013:2 BPMN/4 preview/mô tả/14 scenario, kiểm và pushfed4791, local/remote khớp.
- [x] B014:2 BPMN/4 preview/mô tả/14 scenario, kiểm và push89e2750, local/remote khớp.
- [x] C015:2 BPMN/4 preview/mô tả/14 scenario, kiểm và pushe056e26, local/remote khớp.
- [x] D GAP đủ15 mapping/12 BPI action plans và checker, push a68c5a1/local-remote khớp;3 negative guard tài liệu.
- [x] E review Phase3/14 trường toàn15 mô tả/42 scenario mới/fixture/6 negative BPMN guard, Modeler/checker toàn30 XML, JSON0.6/trace/README/tiến độ/handoff. Commit/push E riêng sau kiểm, mã cuối tra Git log/remote.

## bước 04.01 — Hoàn thành đầu ra/review nội bộ

- [x] Đọc prompt15/nguồn/trạng thái/Git, kiểm đầu vào Phase3 và giữ phạm vi/mô phỏng/DEC-027/062.
- [x] A ID13 namespace/catalogue0.2 (chỉ10 Validation_Approach), kiểm/push2de11f9, local-remote khớp.
- [x] B BRD10 BR/9 BO/30 case/trace/nguồn refinement/pipeline, kiểm/push5128d47, local-remote khớp.
- [x] C MVP31 FR/10 nhóm và11 hồ sơ ngoài core/conditional, workaround/dependency/điều kiện/owner và links/pipeline, kiểm/pushaccce61, local-remote khớp.
- [x] D review nội dung/nguồn/6 source guards/CSV-preservation/regression Phase3/links, đồng bộ README/Plan/PROGRESS/NEXT_STEPS, làm rõ giả sử đầu kỳ fixture BR-010. Commit/push D riêng sau kiểm, mã cuối tra Git log/remote.

## bước 04.02 — Hoàn thành đầu ra/review nội bộ

- [x] Đọc prompt16/nguồn/handoff/Git, giữ mô phỏng/full scope/DEC-027/065.
- [x] A SRS41 FR/15 NFR, giao diện ngoài/constraints/lỗi/cách đo, kiểm/push c17491c và local-remote khớp.
- [x] B FRD41 hồ sơ/123 hướng kiểm kỳ vọng/data effects/trace, kiểm/push f91b9d1 và local-remote khớp.
- [x] C data46 khái niệm/214 field+6 định nghĩa chung và CRUD41 FR, kiểm/push1ce3c4b và local-remote khớp.
- [x] D86 action/6 role/516 ô, scope/field/mốc/condition/guards, auth Warehouse/Guest context refinement; kiểm/push5a66f07 và local-remote khớp.
- [x] E review/README/tiến độ/handoff;5 source-view checks/12 negative source guards/source preservation/regression/links. Commit/push E riêng sau kiểm, mã cuối tra Git log/remote. NFR-010/011 quantitative acceptance còn Blocked OQ-021/022, không claim product tests.

## bước 04.03 — Hoàn thành đầu ra/review nội bộ

- [x] Đọc prompt17/16 trường nguồn, đầu vào/Git; giữ mô phỏng/full scope và DEC-027/068.
- [x] A UC-001…004 và JSON/register/pipeline: kiểm/push129bb90, local-remote khớp.
- [x] B UC-005…008: kiểm/push933ac13, local-remote khớp.
- [x] C UC-009…013: kiểm/push8fc0e6c, local-remote khớp; lũy kế13 UC/39 Gherkin dự thảo.
- [x] D UML SVG/PNG/PlantUML text và2 view/43 association/6 role/1 mock, mở hình/kiểm, phân bổ UC trong ID conventions; pushc273fea/local-remote khớp.
- [x] E review/README Anh-Việt/phân quyền tách Admin/tiến độ/handoff,4 negative guards/regression/source preservation/links. Commit/push E riêng sau kiểm, mã cuối tra Git log/remote; chưa app/deploy hoặc product tests.

## Phần sau bước 04.03

- [x] bước 04.04 hoàn thành theo phạm vi ưu tiên user điều chỉnh:14 UC mới/27 tổng,31 core FR có trace,5 UC ngoài core hoãn rõ; xem mục mới nhất phía dưới.
- [ ] Các phần sau chỉ mở khi chủ dự án yêu cầu; full scope/mô phỏng và chưa code trước gate8.

## Bổ sung UML theo mẫu người dùng sau bước 04.03

- [x] Use Case một boundary/actor hai bên,26 mục tiêu tham chiếu41 FR/48 primary association và giữ13 UC chi tiết; push4ce6258.
- [x] Activity checkout hai swimlane,22 node/22 edge; push338b9ac. Chỉnh4 final sang System và guard regression theo user; push5201b1a.
- [x] Sequence lịch sử nhập đúng1 Quản lý+4 cột BCE/25 message/guards; push49fb850. Các nhóm đã kiểm/mở PNG và đối chiếu local/remote.
- [x] Review/README/navigation/tiến độ,3 negative guard, source preservation và source-output checks; nhóm cuối commit/push sau kiểm, mã tra Git log/remote.
- [x] bước 04.04 đã được giao và hoàn thành ở mục bên dưới; bộ Phase6 đầy đủ vẫn Planned.

## bước 04.04 — Hoàn thành theo phạm vi ưu tiên thiết kế core

- [x] A UC-014…017, hỗ trợ Carrier mock/27 allocation/deferred list/validators: kiểm/push66a1689, local-remote khớp.
- [x] B UC-018…021 đổi trả/hoàn/nhận/kiểm kê: kiểm/push61def60, local-remote khớp.
- [x] C UC-022…027 promotion/đối soát/report/quyền/POS/tranh lệch: kiểm/pushb5107ac, local-remote khớp.
- [x] D diagram27 mapping/README/review/ID allocation/tracking; kiểm source/view/core coverage/preservation/local links, mở PNG. Commit/push riêng sau kiểm, mã tra Git log/remote.
- [ ] UC chi tiết cho034/035/036/038/039 hoãn theo yêu cầu tốc độ; giữ FRD/SRS/catalogue/full scope, không gọi đã đặc tả.
- [x] bước 04.05 đủ20 stories khách core/60 AC canonical, xem mục dưới; chưa code.

## bước 04.05 — Hoàn thành stories/AC khách web core

- [x] A US-001…007/AC-001…021 tài khoản/tìm hàng/source/pipeline/register/trace UC: push3cf8bb7 và main khớp.
- [x] B US-008…014/AC-022…042 giỏ/giá/checkout/COD/mock/chính sách: pushfdbdcaf và main khớp.
- [x] C US-015…020/AC-043…060 theo dõi/hủy/trả/đề nghị hoàn/tranh lệch: pushb4ba947 và main khớp.
- [x] D review/README/ID allocation/tracking/proofread renderer, source-view/AC uniqueness/trace/preservation/link/diff; commit/push riêng sau kiểm, mã tra Git log/remote.
- [x] bước 04.06 đủ20 stories vận hành mới, Product/Sprint Backlog/phụ thuộc core; xem mục dưới.

## bước 04.06 — Hoàn thành stories vận hành và backlog core

- [x] A US-021…027/AC-061…081 catalogue/phản ánh/request/owner/xử lý/sửa/soạn: push933f240, main khớp.
- [x] B US-028…034/AC-082…102 giao/hủy/trả/hoàn/nhận/kiểm kê: pushea0a500, main khớp.
- [x] C US-035…040/AC-103…120 điều chỉnh/promotion/tiền/POS/report/quyền: push8af8545, main khớp.
- [x] D Product/Sprint Backlog40 items/DAG64 edges/7-story candidate/DoR/DoD, source/pipeline/trace: push90ae377, main khớp.
- [x] E review/README/tracking/ID allocation, source-view/độc lập unique goals-AC/preservation/local links/staged diff; commit/push sau kiểm, mã tra Git log/remote.
- [x] bước 04.07 theo prompt21, core/gọn; xem bàn giao dưới.

## bước 04.07 — Hoàn thành rules và trace cho thiết kế core

- [x] A38 BRL có nguồn81 UC/Rn, trace UC/stories và ID allocation: push6a186ed, main khớp.
- [x] B4 decision tables/28 dòng/108 tổ hợp,8 state/11 cạnh guarded candidate và hình/source: push60b41e7, main khớp.
- [x] C CR log/validation/18-type mapping/UI direction, RTM41 FR/103 paths và2 XLSX filter/freeze: push7eb1d33, main khớp.
- [x] D review/README/tracking/prose đồng bộ, regression/preservation/links/diff và kiểm workbook bằng Artifact Tool/XML/Microsoft Excel read-only; commit/push sau kiểm, hash cuối tra Git log/remote.
- [x] bước 05.01 rules SKU/tồn core và decision tables; xem bàn giao dưới.

## bước 05.01 — Hoàn thành SKU và tồn kho core

- [x] A Product Variant Rules/SKU/size guide/UI handoff, refinement BRL-011/038: push222b67e, main khớp.
- [x] B Inventory Rules/Q/R/A/H/I/9 sự kiện/cạnh tranh/nhận/kiểm kê/quyền,9 refinement link tiếp: push130e1df, main khớp.
- [x] C2 decision tables/14 dòng/54 tổ hợp,20 fixture/6 lịch sử mô phỏng và pipeline source-view: pushd44f0a0, main khớp.
- [x] D review/README/ID allocation/tracking, regression/preservation/links/diff; commit/push sau kiểm, mã cuối tra Git log/remote.
- [x] bước 05.02 đơn/tiền mock core, xem bàn giao dưới.

## bước 05.02 — Hoàn thành trạng thái đơn và tiền mock core

- [x] A ma trận8×8/12 cạnh guarded/T12 quầy Proposed, source/pipeline/refinement: pushe494b4d, main khớp.
- [x] B Payment Rules/cash-COD/source-posting/trần/full-partial refund/quyền/refinement: pushb060d72, main khớp.
- [x] C2 decision tables/14 dòng/54 tổ hợp,18 fixture/2 lịch sử kỳ vọng và sơ đồPNG/SVG/PlantUML/source: push07676f4, main khớp.
- [x] D review/README/ID allocation/tracking, regression/preservation/ma trận/SVG/link/diff; commit/push sau kiểm, mã cuối tra Git log/remote.
- [x] bước 05.03 promotion/return rules core, xem bàn giao dưới.

## bước 05.03 — Hoàn thành khuyến mãi và trả hàng core

- [x] A Promotion Rules/basis/minimum/cap/hiệu lực/quota/restoration/refinement: push3abe386, main khớp.
- [x] B Return/Refund Rules/eligibility/window/inspection/lỗi/từ chối/exchange boundary: push29b5458, main khớp.
- [x] C3 decision tables/21 dòng/81 tổ hợp,19 fixture/3 lịch sử quota/6 trace và pipeline source-view: push8802eb1, main khớp.
- [x] D review/README/ID allocation/tracking/làm rõ câu rounding, regression/preservation/link/diff; commit/push sau kiểm, mã cuối tra Git log/remote.
- [x] bước 05.04 reporting/review rules core, xem bàn giao dưới.

## bước 05.04 — Hoàn thành chỉ số báo cáo và review rules core

- [x] A10 metric/công thức/grain/nguồn/filter/mốc/coverage và arithmetic minh họa: pushb253be9, main khớp.
- [x] B2 snapshot/fixture/probe replay/join/as-of/filter/cohort/missing và pipeline: push1686ebb, main khớp.
- [x] C review9 nhóm đủ38 rules, gap/actions, catalogue refinement và note BRD/MVP/SRS/FRD/PROC-014: push696b82c, main khớp.
- [x] D README/review/ID allocation/tracking, regression/preservation/link/diff; commit/push sau kiểm, mã cuối tra Git log/remote.
- [x] bước 06.01 architecture/DFD core, xem bàn giao dưới.

## bước 06.01 — Hoàn thành kiến trúc và DFD core

- [x] A kiến trúc MongoDB đơn giản/Node.js/Next.js,4 view nguồn+SVG/PNG, nguồn chính thức/NFR/invariant: push4853aa5, main khớp.
- [x] B DFD0 ba lớp nhìn/51 luồng và DFD1 đơn hàng/18 luồng/15 cổng cha cân bằng payload; source-view/6 guard/hình đã kiểm: push5539a65, main khớp.
- [x] C README/SRS nguồn-view/review/ID allocation/tracking, preservation/link/diff; commit/push sau kiểm, mã cuối tra Git log/remote.
- [x] bước 06.02 dữ liệu MongoDB/Class/field dictionary/CRUD core, xem bàn giao dưới.

## bước 06.02 — Hoàn thành thiết kế dữ liệu MongoDB core

- [x] A model/field dictionary/keys/index/transaction/snapshot và bridge toàn nguồn core-fullscope: push3dfa978, main khớp.
- [x] B4 ERD/Class/register79 refs và CRUD13 nhóm, refinement shipment revision/receipt source key/privacy; source-view/8 negative guard/5 PNG đã kiểm: push72877b8, main khớp.
- [x] C review/README/ID allocation/tracking và preservation/link/regression/diff, commit/push sau kiểm; mã cuối tra Git log/remote.
- [x] bước 06.03 tương tác core hoàn thành, xem bàn giao bên dưới.

## bước 06.03 — Hoàn thành tương tác cho5 luồng web core

- [x] A: DOC-SPEC-101, nguồn và5 Sequence đúng1 actor+2 Boundary+1 Control+1 Entity, luồng chính/lỗi/tra lại; commit/push0772c41 và xác minh remote.
- [x] B: Activity22 node/22 cạnh/4 final ở System; State4 node/5 cạnh canonical; Use Case focused6 UC/7 liên kết. Cải thiện quote-error và ranh giới payment; commit/push4687f0c và xác minh remote.
- [x] Kiểm127 message, source-view/trace/quyền/collection/fragment,8 negative guards,8 PNG, regression các mô hình cũ và bảo toàn nguồn; xem [review](docs/project-control/REVIEW_P06_03.md).
- [x] C: README/review/ID/Plan/tiến độ/bàn giao đồng bộ; mã push cuối tra Git log/remote, không tự ghi hash vào chính commit.
- [x] bước 06.04 hoàn thành theo phạm vi mở rộng, xem bàn giao bên dưới.

## bước 06.04 — Hoàn thành tương tác/điều hướng và mở rộng theo yêu cầu

- [x] A5 Sequence còn lại/120 message, đủ10 Sequence chi tiết: commit/push68d6319, main khớp.
- [x] B đổi tên GitHub/origin và định hướng Dev +BA, database overview mới gắn README; commit/push81c1c26, main khớp. Thư mục local đổi sau D, đã kiểm Git tại đường dẫn mới.
- [x] C27 UC/31 core FR đều có1 Activity +1 Sequence chức năng; đúng1 final System và1 actor+4 BCE; commit/push7a101a1, main khớp.
- [x] D State8/12 cạnh +Sitemap/Screen Flow/Navigation Flow cho27 UC/6 role; sửa input trước validation, nhãn Draw.io và căn lề; commit/push0fba053, main khớp.
- [x] Kiểm toàn29 Activity models chỉ1 final System, source-view/trace/quyền/core coverage/negative guards/PNG/regression/preservation và links; [review](docs/project-control/REVIEW_P06_04.md).
- [x] E review/README/ID/tiến độ/bàn giao đồng bộ và commit/push sau kiểm; hash cuối tra Git log/remote.
- [x] bước 07.01 nền tảng UI/UX hoàn thành ở mức Draft-Proposed, xem bàn giao dưới; API bước 06.05/06 vẫn Planned trước gate/code.

## bước 07.01 — Hoàn thành nền tảng UI/UX và Design System

- [x] A logo SVG gốc, token14 cặp contrast,18 nhóm component,4 font file/OFL/glyph Việt/VNĐ, gallery HTML/CSS/JS và Chrome evidence/desktop-mobile PNG; pushbb9e5f6, main khớp.
- [x] B DOC-SPEC-104/105,44 Screen ID Proposed,6 persona/3 journey refinement/IA và3 flow views gắn ID; namespace SCR và CSV candidate trace; push30436ef, main khớp.
- [x] Kiểm source-view/grant/coverage/negative guards, gallery browser keyboard/modal/responsive/links, bảo toàn nguồn và regression phù hợp; xem review, không product Passed.
- [x] C README/review/tiến độ/handoff đồng bộ và commit/push sau kiểm, hash cuối tra Git log/remote.
- [x] bước 07.02 đã hoàn thành thiết kế core và partial AC trace theo mục riêng bên dưới; không product AC Passed.
- [ ] API contracts bước 06.05/06 vẫn Planned; chưa gate8/code/app/DB hoặc deploy.

## bước 07.02 — Hoàn thành wireframe/mockup khám phá và tài khoản

- [x] A6 màn SCR-001/002/003/008/009/010 low/high fidelity; desktop/tablet/mobile,8 chế độ review gồm normal; dùng Design System/ảnh AI có prompt/nguồn/nhãn. Push ac87a5d, `main` đã khớp remote.
- [x] DOC-SPEC-108…114,6 Screen Specifications đủ field/action/navigation/rule/validation/message/state/permission/FR;21 partial links tới18 AC, không server/product acceptance.
- [x] Chrome thực kiểm60 layout/96 render states/40 screenshot; hành vi tìm/lọc/sort/trang/SKU/size dialog/quantity/form; source/screenshot hash; không storage/request ngoài hoặc false success.
- [x] Register/CSV/source/footer sitemap phân biệt6 Designed-Draft và38 Planned; regression/source preservation, tài liệu và [review](docs/project-control/REVIEW_P07_02.md) được kiểm.
- [x] B README/tiến độ/decision/assumption/handoff đồng bộ, commit/push sau kiểm; hash cuối tra Git log/remote.
- [x] bước 07.03 hoàn thành phạm vi thiết kế core theo mục bên dưới; không app/transaction hoặc AC sản phẩm Passed.
- [ ] API bước 06.05/06/gate8, app/auth/API/DB/UAT/deploy còn Planned/Not Run.

## bước 07.03 — Hoàn thành thiết kế mua hàng, MOCK và đơn khách

- [x] A14 Screen IDs có low/high responsive,3 native dialog/shared recovery, common states và32 domain scenarios; cart/voucher/checkout/payment/order/cancel/return/refund/dispute/policy/logout concept. Push8979b60, main khớp.
- [x] DOC-SPEC-115…130:14 spec/overview/customer function coverage;59 partial links/44 AC, cộng bước 07.02 đủ điểm thiết kế cho20 customer stories/60 AC, không product acceptance.
- [x] Chrome QA140 layout/224 common-state/64 scenario/94 screenshot/26 nhóm hành vi; source/asset/ảnh hashes, no storage/external request, error/consent/SKU/intent/source/snapshot/request-only guards cục bộ.
- [x] Register20 low/high customer/shared Designed-Draft/24 vận hành Planned; staff fields của SCR-015/016/017 còn Planned. Nối discovery→cart và profile→orders, chạy lại discovery QA60 layout/96 state/40 ảnh.
- [x] B source/spec/QA/regression/preservation/README/review/decision/assumption/handoff đồng bộ, commit/push sau kiểm; hash cuối tra Git log/remote.
- [x] bước 07.04 thiết kế core đã hoàn thành theo mục riêng phía dưới, chưa implementation/auth/DB.
- [ ] bước 06.05/06 API contracts/gate8 và code app/auth/DB/UAT/deploy chưa làm.

## bước 07.04 — Hoàn thành thiết kế catalogue, kho và quản trị theo scope

- [x] A10 screens SCR-025…030/038…041 low/high, default actor/6 role contexts/states/scenarios; native source/table/dialog responsive, Design System và AI assets cũ giữ nguyên. Push f0f09a1, main khớp.
- [x] DOC-SPEC-131…142:10 spec/overview/field-action-schema contract/30 partial links/18 AC.30 IDs Designed-Draft/14 Planned, không78 AC sản phẩm Passed.
- [x] Chrome100 layout/160 state/120 role/66 domain renders/72 screenshot/27 nhóm hành vi; C condition/request-approve-apply/quantity bridge/rights/identity/ORD/scope/source handling theo fixture, không real authorization.
- [x] Source và screenshot hashes LF/repo index có công cụ tái lập `check_design_evidence.py`;3 manifests/34 source refs/206 ảnh, giữ binary/font/OFL và nghiệp vụ/UML cũ.
- [x] B README/các overview snapshot/review/decision/assumption/tiến độ/handoff đồng bộ sau source/trace/regression/links checks, commit/push; hash cuối tra Git log/remote.
- [ ] bước 07.05 chỉ khi được giao:14 screens còn lại và staff views theo scope, POS/promo/trả-hoàn/report/UI review/prototype/RTM; chưa thực hiện.
- [ ] Supplier/PO/alerts/full media/review/full exchange/export ngoài core giữ Deferred/Planned, không kích hoạt bằng UI.
- [ ] API bước 06.05/06/gate8/app/auth/DB/seed/races/UAT/deploy chưa làm.

## bước 07.05 — Hoàn thành thiết kế core / review nội bộ

- [x]14new Screen IDs +3staff views cho queue/intake/orders/editdrawer/fulfillment/POS/cancel/promo/return/refund/reconcile/report-drilldown; reuse Design System và asset gốc.
- [x]63partial UI links, hợp173links/120AC có lý do, không AC Passed; screen/register và44routes hub thật, API/TC Planned.
- [x]Chrome22functional/170layout/272state/204role/114scenario/51hub checks;110ảnh mới, rawindex hash đủ4manifest/316ảnh.
- [x]UI_REVIEW DOC-SPEC-158,14spec144…157,overview143; giữspecshared124…126, không trùng Document IDs.
- [x]RTM Markdown/Excel:80paths có Screen support,23Planned gồm13corepaths thiếu exact mapping; saved/reopen mọicell/formula/filter, giữ nonFR nghĩa/format/panes.
- [x]Nhóm thiết kế/trace7f15144 đã push/main khớp; cập nhật README/tiến độ/review rồi push nhóm bàn giao sau kiểm.
- [ ]bước 08.01 chưa thực hiện; API bước 06.05/06 còn Planned, cần trước gate8/code. App/auth/MongoDB/transaction/UAT/deploy Not Run.

## bước 08.01 — Đã thực hiện review / Gate Blocked

- [x] Rà đủ12mục Phase8 theo core; ghi5mục Passed ở mức design evidence và7mục Blocked, không gọi Ready.
- [x] Rà68MustHave theoBR/SHR/FR/NFR/TR; giữ nguyên120AC/40stories/31coreFR, đánh giá SHR-009 theoNFR/TR con thay vì ép thànhscreen/FR.
- [x] Ghi7nhóm rework, điều kiện đóng/owner mô phỏng và triage24OQ; phân biệt prerequisite targets/contracts với test thực thi saucode.
- [x] Làm rõ FRD020 H→Q qua kiểm đạt có nguồn và validation snapshot bước 04.07; chưa đổi nghiệp vụ/policy/quyền/schema/UML/RTM.
- [x] Chạy37source/design checks Passed;101hash nguồn kiểm normalized Gitindex,4UI manifests/316ảnh giữ nguyên. DOC-SPEC-159 report/source/acceptance/evidence đã push5a55f8d.
- [x] README/PROGRESS/NEXT_STEPS/PROJECT_PLAN/decision/review bàn giao đồng bộ và commit,push sau kiểm.
- [ ] ĐóngGATE001…007 qua decision/trace refinement +bước 06.05/06 rồi chạy lạigate; không tự lấp API IDs hoặc giả sign-off.
- [ ] GateReady/bước 09.01/app/API–MongoDB/runtime/SimulatedUAT/deploy chưa thực hiện hoặc chưa được phép.

## bước 06.05 — Hoàn thành contract foundation core

- [x] SIM-FND-1:10 quyết định mô phỏng cho identity/session/CSRF/C-authority/normalization/source kho/DTO/version/retry; ghi phần còn bước 06.06.
- [x] Giữ24collections/368fields/6roles; thêm2kind registry profile/stock_document và đồng bộ Data Dictionary; không collection/field/grant mới.
- [x]55operations API001…055/106schemas/281exacttrace links, đủ security/request/response/status/error; public routes không ép login, field masks/per-kind guards có hợp đồng.
- [x] OpenAPI/schema validation Passed,13valid/23invalid examples,106schema definitions,known IDs/roles/collections/refs; ghi rõ design-only/NotRun sản phẩm.
- [x] RTM Markdown/Excel23/103paths trên12FR có API support, các nhánh còn Planned; saved/reopened103paths/39nonFR/16Read_merows,mọi cell/formula/filter được so.
- [x]27regression groups Passed; nguồn UI/permission/UML không đổi,316ảnh khớp4manifest. A3489b96 vàBcaf58a6 đãpush/mainkhớp, Cbàn giao push sau kiểm.
- [ ] bước 06.06/gateP08 mới/bước 09/app/auth/API–MongoDB/concurrency/UAT/deploy chưa thực hiện trong lượt này.

## bước 06.06 — Hoàn thành API giao dịch core và System Design Review

- [x]12 quyết định SIM-COM-1, chốt quote/rounding/quota/expiry/state/returnwindow/refund/recognition/C-authority và targets demo có giới hạn.
- [x]55 API giao dịch mới, giữAPI001…055; tổng110operations/194schemas/863exactlinks, không app hoặc DB execution.
- [x]Review15loại sơ đồ,27Activity một System final/37Sequence đúngBCE; bridge44Screen IDs và field/version/mask handoff, không sửa prototype/316ảnh.
- [x]RTM Markdown/Excel83/103paths có API support trên31FR;20Planned gồm10corepaths thiếu story. Giữ15BRL/13coreScreen trace gaps/24OQ.
- [x]Commerce17valid/31invalid +10illustrative scenarios, foundation13/23, source/design regression và worktree/index integrity Passed; Excel saved/reopened kiểm mọi value/formula/filter.
- [x]NhómA0fae842 vàB5d71ba3 đã push/main khớp; README/review/tracking nhómC sau kiểm.
- [ ]Review lại bước 08.01 theo contract mới; chưa GateReady/bước 09/app/authz/DB/races/load/restore/SimulatedUAT/deploy.

## bước 08.01 review lại — Ready for Development cho core mô phỏng

- [x]Chốt BRL-039/UC015-R4 và mappings nguồn;39BRL/82local clauses, không đổi40US/120AC/6roles.
- [x]Baseline31FR exact AC relevance/FRD3directions,9SHR/4TR,12state guards và24OQ dispositions;17pre-review paths được giải trình, không join giả.
- [x]Bổ sung read DTO API111/112 và đồng bộ SRS/RTM/Excel/handoff;112operations/199schemas/896links,24collections/368fields giữ.
- [x]Thay checker stale/hardcodedBlocked bằng current prerequisites/check receipts/hash/acceptance;7findings Resolved-for-core-design,12checklist Passed.
- [x]Lần đầu3UI doc groups stale đã giữ Blocked, sửa generated docs/rerun42Passed;997hashes khớpGitindex,4manifests/316ảnh giữ nguyên.
- [x]A e8fb83b vàB a399476 đãpush/mainkhớp;C README/review/tracking saukiểm.
- [ ]bước 09.01 chỉ bắt đầu khi được giao; app/API runtime/authz/DB/seed/races/load/restore/SimulatedUAT/deploy chưa làm.

## bước 09.01 — Nền tảng ứng dụng/database local

- [x]Gate đầu vào Ready đã kiểm; ADR167 khóa Node/Next/React/TypeScript/driver/Tailwind/tooling có nguồn và peer checks, MongoDB thay templateSQL.
- [x]src app/components/server, homepage đẹp đọc catalogue Mongo, trạng thái UI–API–DB/404/loading/error và no-store health; không nút mua/đăng nhập giả.
- [x]Docker Compose replica set rs0, migration0001/24collections/validators/indexes/receipt checksum, guard local-only/occupiedDB/drift; không reset phá dữ liệu.
- [x]Seed transaction2categories/2products/6SKUs; replay inserted0, verify references/BSONmoney; chưa user/stock/orders hoặc demo data full.
- [x]Lint/typecheck/production build;17unit/6DBintegration/4browser Passed, responsive320/390/768/1440, DBoutage503/no-fallback/recovery.
- [x]CI checkout mới +unit/DB/build/browser/artifacts; receipts61source hashes/4runtime screenshots, .env.example/LOCAL_SETUP168 và asset licenses.
- [x]A8c37cc1/Baaf6da1 push riêng/mainkhớp; README/review/tracking C sau kiểm. Gate42checks đã refresh sau checker bỏ qua dependencies/build artifacts.
- [ ]bước 09.02 auth/session/account/staff/RBAC, các business APIs/cart/order/POS/payment/refund/reporting và deploy chưa làm.

## bước 09.02 — Tài khoản và phân quyền sáu vai trò

- [x]Thư viện iron-session/argon2 khóa phiên bản, native Node24/build/peer/audit kiểm thực.
- [x]Register Customer generic202/no merge/no auto-login; login/logout, cookie8h, DB session/expiry/revocation/authVersion.
- [x]Origin/header/JSON/body limits/strict validation/duplicate keys và durable throttle có transaction fence.
- [x]Own contact/addresses/ETag; stafflocked/state/grants/self-same-person denial;6roles/server scopes/current authority và audit before-after.
- [x]Assigned-only customer contacts/update/create từ request đang giao; reassignment chặn cả replay.
- [x]UI theo MODEVA Design System: auth/profile/address/workspace/staff/role matrix/customer-work, responsive và các trạng thái lỗi/chờ/rỗng/denied.
- [x]Bootstrap local không reset, mỗi account password riêng giữ ignored; staff provisioning giữ locked; auth audit prune không xóa business history.
- [x]30unit/22Mongo/14browser +lint/typecheck/build/peer/audit Passed;100source hashes/11ảnh; old foundation/design snapshots giữ.
- [x]A d172bcd/B a6cace7 đã push riêng; README/tiến độ/review/CI receipt C sau kiểm.
- [ ]bước 09.03 và các phần sau chưa thực hiện; chưa full business UAT/120AC/load/restore/deploy.


## bước 09.03 — Catalogue/SKU và khám phá sản phẩm

- [x] Catalogue/category/product/SKU, nguồn ảnh/guide, publish/retire đúng authority/server scopes.
- [x] Public search/filter/sort/keyset và detail/real SKU/public availability; không giữ hàng hoặc fake stock.
- [x] Publication policy append/bindingVersion, public pages; Warehouse identity-only/proposal registry.
- [x] Unit/Mongo/HTTP/browser tests và validation runner riêng; regression account/foundation, ảnh desktop/mobile.
- [x] Chốt receipt Passed (33unit/35Mongo/22browser), freshness/document/gate; code A2f3ae04 đã push main. Bản sửa pagination0b81482 kiểm lại toàn bộ và push riêng; CI A/B đều success trên Ubuntu/Chromium; nhóm C README/tracking/CI receipt bàn giao sau kiểm.
- [ ] bước 09.04 kho core theo đề xuất backlog; chưa thực hiện. Full commerce/UAT/load/restore/deploy còn lại.


## bước 09.04 — Đọc tồn và nhập/kiểm nhận có nguồn

- [x] Current role/scope/field/authority; stock balance/ledger và Sales assigned availability, kind receipt guards.
- [x] Receipt draft/physical count/accept/qualify-held; nguồn/cumulative expected, Q/R/A/H/I và immutable movements.
- [x] Atomic transaction/fence/version/registry/audit, replay/unknown recovery/rollback/race; không direct-set.
- [x] Explicit opening-zero CLI no-history/no-reset, chặn cả physical observations chưa apply; không tự bootstrap seed.
- [x] UI /van-hanh/kho responsive, multi-SKU, trạng thái chờ/lỗi/rỗng/denied/stale; bảo toàn snapshots cũ.
- [x]37unit/48Mongo/30browser +lint/typecheck/build/peer/auditprod,128hashes/22ảnh; document/gate/freshness Passed. A a41932a/B f27fcd4 push riêng.
- [x] CI code B success; bản sửa C8a2c913 phản hồi operation chuẩn đã kiểm lại toàn bộ và push riêng.
- [x] CI code C8a2c913 success trên Ubuntu/Chromium (run50752217601), lưu receipt thực; nhóm D chỉ README/tracking/review/CI receipt, commit/push sau kiểm.
- [ ] bước 09.05 kiểm kê/điều chỉnh là đề xuất chưa thực hiện; các phần thương mại/UAT/deploy còn lại giữ đúng trạng thái.

## bước 09.05 — Kiểm kê và đề nghị–duyệt–áp điều chỉnh tồn

- [x] Đọc contract/quy tắc/Next docs; giữ stack/Design System/6roles/24collections/368fields/migration0001.
- [x] Server book/version/time snapshots, physical observation immutable, submit không đổi kho; unknown không tự lấy0.
- [x] Exact delta/source count; bridge đủ chuỗi/nguồn/mốc, physical drift giữ delta, correction khác vô hiệu count cũ.
- [x] Manager độc lập requester/counter theo personKey/evidence; current grants/authority/proofs, assigned-only apply và reapproval khi stock đổi.
- [x] Atomic journal/projection/Approval/registry/audit, một count-line một adjustment, Q+delta≥R, rollback/race/replay/OperationView chuẩn.
- [x] UI kiểm kê/đề nghị/duyệt/áp đúng role, confirmations/stale/recovery, cursor/selection, responsive320–1440.
- [x]40unit/64Mongo/38browser +lint/typecheck/build/peers/auditprod Passed,138hashes/26ảnh bước 09.05; snapshots cũ giữ.
- [x]A0ad3539 backend và Ba669297 UI/browser/runner/evidence đã kiểm và push riêng.
- [x] CI code Ba669297 success trên Ubuntu/Chromium (run50791755890), receipt đúng SHA; README/tracking/review và bàn giao C chốt sau document/gate/freshness checks.
- [ ] bước 09.06 giỏ/quote đề xuất chưa thực hiện; unknown opening/reject-cancel/return_receipt/ngoại lệ/fullUAT/load/restore/deploy còn lại.

## bước 09.06 — Giỏ hàng và quote

- [x] Đọc contract/decisions/Next docs; giữ stack/Design System/6roles/24collections/368fields/migration0001.
- [x] Guest context24h/DB expiry và Customer own/current grants, không fallback staff hoặc login merge; private DTO/cookie.
- [x] Giỏ20SKU/qty1…99, replace/xóa/coupon theo version/ý định, reject client price/role/owner/holds.
- [x] Quote5phút immutable, current catalogue/known A/pricing/promotion version, effectivity/eligible basis/quota/identity/compatibility; integer half-up/cap/clamp/allocation.
- [x] Common fence/transaction/reauthorization/replay/race/recovery/audit; không stock/quota/order/payment effects, bootstrap additive/no-reset.
- [x] UI thêm variant/giỏ/quote theo MODEVA; states dirty/stale/denied/empty/expired/lost-response retry, actual flow và responsive320–1440.
- [x]44unit/81Mongo/50browser +lint/typecheck/build/peers/auditprod Passed;154hashes/29ảnh mới, snapshots trước giữ.
- [x] A bfde6ab backend và B fdef53f UI/tests/runner/evidence đã kiểm và push riêng.
- [x] CI code Bfdef53f success trên Ubuntu/Chromium (run50795901327), receipt đúng SHA; README/tracking/review và bàn giao C chốt sau document/gate/freshness checks.
- [ ] bước 09.07 checkout/đơn Pending đề xuất chưa thực hiện; các phần ngoài scope và UAT/load/restore/deploy còn lại.

## bước 09.07 — Checkout nguyên tử và tạo đơn Pending

- [x] Đọc contract/Next docs, giữ stack/Design System/schema/6roles/24collections/368fields/migration0001.
- [x] Quote owner/time/cart/product/SKU/policy/current A/quota và explicit consent; all-capabilities/current auth trước replay, không client price/paid/holds/owner.
- [x] Atomic request→order Pending/revision/snapshots/reservations/R/journal/coupon usage-counter/cart close/quote consume/operation/audit; same-key/quote/cart dedup và rollback/race.
- [x] Guest order cookie purpose riêng/DB expiry, current own account/history/cursor/DTO, không cart→order PII hoặc staff/stale fallback.
- [x] Hold online15phút/COD2giờ có policy/source; GET/time không tự cancel/release; bootstrap checkout additive/no reset, không tạo kho/đơn/quyền.
- [x] UI consent/receipt/history và recovery hint không PII/token trước dispatch, khóa pending/unknown, retry cùng key qua reload/reconsent khi no-effect.
- [x] A4504046 backend đã kiểm/push riêng; cash web preview sửa POS-only.
- [x] B0ba0760 UI/browser/evidence đã kiểm46unit/101Mongo/64browser,169hashes/34ảnh và push riêng; source/screenshot freshness Passed. CI code B0ba0760 success trên Ubuntu/Chromium (run50802990498), receipt xác minh đúng SHA.
- [x] README/tracking/review/CI receipt bàn giao C chốt sau CI mã cuối success và document/gate/freshness checks; nhóm C chỉ tài liệu, không đổi source đã verify.
- [x] bước 09.08 online mock payment đã hoàn thành core local; xem mục bước 09.08 bên dưới.

## bước 09.08 — Thanh toán online mock

- [x] Đối chiếu contract/Next docs, triển khai durable intent trước dispatch, owner/current grants/If-Match/idempotency và server due/revision.
- [x] Source receipt riêng posting, server-only adapter authority/fixture, semantic dedup, unknown/late/liability và no GET effect.
- [x] A a39971f backend/B679a8af UI/C29cb050 ACK recovery đã kiểm/push riêng: 48unit/122Mongo/78browser, 183hashes/40ảnh; full regression/peers/auditprod Passed.
- [x] CI code C success run50810705124, đúng SHA; document/gate/freshness checks Passed, README/tracking/review/handoff D chốt.
- [ ] bước 09.09 đề xuất chưa thực hiện; fullUAT/load/restore/deploy và các scope còn lại chưa xong.

- [x] Nhóm A backend đã kiểm lint/typecheck/build,48unit/118Mongo Passed; commit/push riêng trước UI (hash theo Git log).

- [x] Nhóm B UI/HTTP/recovery/authorization/fault/runner và bằng chứng đã kiểm48unit/119Mongo/78browser,182hashes/40ảnh. CI code C 29cb050 đã success run50810705124; README/bàn giao D đã chốt.

- [x] Rà sau B: sửa payment/checkout unknown commit replay giữ operation ID/version gốc, thêm3ca ACK-loss sau Mongo commit thật. C29cb050 đã chốt full verify/CI source mới; D bàn giao.

## bước 09.09 — Tiếp nhận/phân công và xác nhận–xử lý đơn

- [x] Rà contract: dùng API074/076/078/080/081/106, work view064/lookup062, không thêm API/state/schema.
- [x] Backend queue/current scope, atomic request–order handoff, explicit Manager delegation, T01/T02 source guards/transaction/audit/recovery.
- [x] A b1814ea/B 2bcd05f đã kiểm/push riêng; 50unit/146Mongo/90browser, 197hashes/46ảnh, full regression/peers/auditprod Passed.
- [x] CI code B success run50820530064, exact SHA; document/gate/freshness và README/tracking/review/handoff C chốt.
- [ ] bước 09.10 đề xuất và scope còn lại/fullUAT/load/restore/deploy chưa thực hiện.

- [x] Backend A đã kiểm50unit/146Mongo, lint/typecheck/build Passed; commit/push riêng trước UI, hash theo Git log.

- [x] B UI/HTTP/recovery/runner/evidence đã kiểm50unit/146Mongo/90browser,197hashes/46ảnh; CI code B2bcd05f success run50820530064; tài liệu C đã chốt.

## bước 09.10 — Hoàn thành và cải tiến theo tham khảo

- [x] Rà bước 01…bước 09 theo4mục tiêu; giữ canonical IDs/stack/schema, bổ sung SRS map/contract/case study/review protocol/AGENTS.
- [x]42design/document checks Passed, source-generated SRS và historical gate được kiểm lại.
- [x] Pack/physical source/assigned Warehouse projection/explicit Manager C, T03/T12 Q/R once, no COD/recognition.
- [x] Same-intent pack/physical recovery qua reload, source may-left order version, storage failure no dispatch, strict HTTP và responsive UI.
- [x] 52 unit / 157 Mongo / 98 browser; 208 source hashes / 50 runtime screenshots, full regression/lint/typecheck/build/peers/audit Passed.
- [x] A7471255/B8fd4bf8/C022e08b/D4a7fc4e đã commit/push; CI exact D success; README/tracking/review/guide/handoff chốt.
- [ ] bước 09.11 và các phạm vi còn lại chỉ đề xuất/chưa thực hiện.

## bước 09.11 — Nguồn giao đến khách/T04

- [x] Rà API105 shipment mode/T04 và API072/073; giữ schema/stack/IDs, áp dụng contract/review protocol hiện có.
- [x] Bearer/audience carrier riêng, source-time/original T03/issue proof, effect/transport dedup, late/unknown/failure guards và transaction/audit/replay.
- [x] Own request/read và Sales assigned dispute read, hai claim giữ riêng; durable UI hint/reload/no-storage dispatch.
- [x] 54 unit / 169 Mongo / 106 browser; 218 source hashes / 54 runtime screenshots; full regression/lint/typecheck/build/peers/audit Passed.
- [x] A80151ff/B4914b4b commit/push riêng; exact-code CI success, tài liệu C chốt.
- [ ] bước 09.12 investigation/conclusion và các phạm vi còn lại chỉ đề xuất/chưa thực hiện.

## bước 09.12 — Điều tra và kết luận phản ánh

- [x] Rà API103/104/073/074/062, SIM-COM-10/11, privacy và authority; giữ schema/stack/IDs.
- [x] Role/identity-bound delegation, current assignment/policy/proofs, latest finding/current context/evidence, append-only actions và public conclusion.
- [x] Material source invalidates/reopens latest case; preserves prior conclusion/claim/source; case refresh audit linked to source.
- [x] Scoped queue/private history/public projection, durable hint/reload/no-storage dispatch, responsive UI.
- [x] 56 unit / 182 Mongo / 114 browser; 230 source hashes / 59 runtime screenshots; lint/typecheck/build/peers/audit and CI exact code success.
- [x] A f294c23/B c3a9e98/C 5858ba1 commit/push riêng, D README/tracking/guide/review/receipts chốt.
- [ ] bước 09.13 COD nguồn và các phần còn lại chỉ đề xuất/chưa thực hiện.

## bước 09.13 — Thu và đối soát COD có nguồn

- [x] Trace FR012/026/028, UC023/026, AC109…111, API097/098/111; giữ schema/stack và tài liệu đã ổn.
- [x] Pending obligation cùng consent/checkout; guard trước bàn giao chỉ chấp nhận nghĩa vụ unpaid đúng nguồn, không khoản thu/unknown.
- [x] Explicit delegation/current assignment, independent statement/annotation, append-only receipt/posting và gross/phí/net đúng grain.
- [x] Alias/economic dedup, partial/genuine equal effects, unknown/null bổ sung không sửa cũ, late liability/revocation/audit rollback/lost ACK.
- [x] Scoped queue/owner DTO/asOf/cursor, durable hint/reload/no-storage dispatch và UI responsive.
- [x] 59 unit / 200 Mongo / 123 browser, 245 source hashes / 65 runtime screenshots; exact CI4c3b397 success; tài liệu và freshness kiểm riêng.
- [x] Backend 29fb961/UI4c3b397 push riêng; README/tracking/guide/review/handoff/receipts cập nhật.
- [ ] bước 09.14 chỉ đề xuất hoàn tất/ghi nhận theo hợp đồng; chưa thực hiện.

## bước 09.14 — Hoàn tất đơn và ghi nhận theo nguồn

- [x] Trace API082/FR006/014/UC015/AC073…075, SIM-COM-04/10; giữ schema/stack/IDs và tài liệu đã đủ.
- [x] First Delivered T04/T12 recognition cùng transaction, immutable revision/source timestamp, observed recordedAt và allowlist snapshot; GET không backfill.
- [x] T05 separate Sales assigned/Manager explicit role-identity-purpose C; exact source/consent/money/work/current version guards, atomic stage/registry/audit.
- [x] COD continuity on Completed, source drift/claim sau hoàn tất giữ lịch sử; không lặp charge/stock/quota/refund/recognition.
- [x] Scoped readiness/source card/owner timeline, durable hint/reload/no-storage and responsive screenshots.
- [x] 59 unit / 218 Mongo / 132 browser; 256 source hashes / 72 runtime screenshots; CI exact code b36b284 success; document/freshness/gate checks riêng.
- [x] Backend8324a46/UIb36b284 push riêng; README/tracking/guide/review/handoff và receipts cập nhật.
- [ ] bước 09.15 chỉ đề xuất hủy đơn có nguồn sau rà hợp đồng/quyền; chưa thực hiện.

## bước 09.15 — Hủy đơn có nguồn

- [x] Rà API067/086/096/105/062, SIM-COM-03/08/11, permission matrix và schema; request/decision/source tách riêng, đúng version từng resource.
- [x] Customer/verified Guest hoặc staff W request; assess C riêng gắn role/person/purpose/policy và current assignment; không Admin mặc định/role union.
- [x] Positive current custody/latest source + money known → T06/T07/T08, R-only release, Q/consent/captured money giữ nguyên; audit failure rollback.
- [x] Durable stop intent trước callback; độc lập audience/bearer, ACK/registration không nhả; physical/issued giữ needs_review, không tăng Q.
- [x] Separate Manager C unpaid quota restoration một lần với counter/version/usage fence; Sales không restore, cancel không auto refund/quota.
- [x] Request/assessment original replay, source dedup, unknown commit IDs, stale/contrary sources, refund pending và physical-source race; current identity/assignment rechecked.
- [x] Scoped queue/workspace/owner request, codes-only hint trước dispatch, lost-response reload, disabled storage zero dispatch; responsive320/390/768/1440.
- [x] 59 unit / 238 Mongo / 142 browser; 270 source hashes / 79 runtime screenshots; exact CI bbd3dfb success, receipts/freshness/document checks riêng.20 bước 15 Mongo +10 bước 15 browser nằm trong tổng CI, không cộng rerun.
- [x] Backend ced5857/UI d21b85e/late-source bbd3dfb push riêng, README/tracking/guide/review/portfolio/handoff cập nhật, sources/prompts/evidence cũ giữ nguyên.
- [ ] bước 09.16 trả hàng/hoàn tiền có nguồn mới là đề xuất sau rà contract/phụ thuộc khi được giao; chưa triển khai.

## bước 09.16 — Trả hàng và hoàn tiền có nguồn

- [x] Trace API038/068…071/087…092/105/112/062, SIM-COM-04/08/09/10/11 và field/purpose permission matrix.
- [x] Case claim giữ unknown/từ chối, cumulative qty/window/physical source/condition riêng; choice không full exchange.
- [x] Return receipts/count/inspection/tái kiểm cùng source identity; good→Q/quarantine→H/H→Q có proof, không nhập lại hoặc R effect.
- [x] Manager C eligibility; partial state giữ nguyên, all-return T09/T10/T11 theo proof, commercial reduce snapshot/budget/semantic dedup giữ recognition gốc.
- [x] Customer request/official staff maker/independent person-bound approval/execution riêng; C−Rf−P/entitlement/source-request budget rechecked tại nhận thực hiện.
- [x] Original refund intent/P trước adapter lookup, independent audience/bearer/fixture, receipt trước posting, P→Rf một lần/no-effect release/unknown recovery/economic dedup.
- [x] Role-specific API/SSR data: Sales metadata/null unavailable fields, Warehouse physical, owner own proof; privacy assertions trên data, không chỉ DOM.
- [x] Scoped queue and durable machine hints/reload/no-storage; giữ controls mounted khi state đổi để phục hồi lost request/stock/approval/execute.
- [x] 59 unit / 264 Mongo / 154 browser; 292 source hashes / 89 runtime screenshots; exact CI57d77ae success.26 bước 16 Mongo/12 bước 16 browser nằm trong tổng full CI, không cộng reruns/ảnh/docs checks.
- [x] Backend5a9a1ca/UI57d77ae push riêng; README/tracking/guide/review/portfolio/handoff/receipts cập nhật, historical evidence giữ nguyên.
- [ ] bước 09.17 báo cáo theo nguồn/10metrics chỉ đề xuất sau rà contract/phụ thuộc khi được giao; chưa triển khai.
