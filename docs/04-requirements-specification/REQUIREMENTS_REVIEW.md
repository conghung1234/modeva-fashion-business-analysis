# MODEVA — Requirement Review Gate core

| Thuộc tính | Kết quả |
|---|---|
| Document ID | DOC-SPEC-159 |
| Phần / ngày / phiên bản | bước 08.01 review lại / 2026-12-21 / 0.2-SIM-GATE-1 |
| Bằng chứng | MÔ PHỎNG, review thiết kế nội bộ; không phê duyệt khách hàng thật |
| Gate | **Ready for Development — chỉ core portfolio mô phỏng** |
| Công việc ứng dụng trong lượt review | Chưa được giao; dừng trước bước 09.01/code |
| Product / UI–API–DB / UAT / deploy | Not Run |

Review lại sau bước 06.05/bước 06.06, thay kết luận snapshot Blocked trước API. Ready chỉ nghĩa đủ cơ sở phân tích/thiết kế để bắt đầu core ở lượt được giao, không sản phẩm chạy/production approval hoặc120AC Passed. [Review source](gate-review.json) · [Baseline/dispositions](CORE_GATE_BASELINE.md) · [68Must](gate-must-have-review.json) · [Check receipts](gate-check-evidence.json).

## Checklist12mục theo core

Passed là đủ hiện vật và basis thiết kế trong phạm vi đã review. Tests thực thi sau code vẫn Not Run; phiên bản library/secret/DB bootstrap phải kiểm khi triển khai, không là đã làm.

| Mục | Design review | Bằng chứng / giới hạn |
|---|---|---|
| BRD | Passed | BRD10BR/30scenario và measurement plan có nguồn; baseline kinh doanh vẫn mô phỏng, không claim BO đạt. |
| SRS | Passed | SRS15NFR đã đồng bộ SIM-FND-1/SIM-COM-1; NFR010/011 có targets demo cụ thể, chưa đo tải/restore. |
| AS-IS / TO-BE | Passed | 15process/30BPMN có source/previews; structural/reachability không execution hoặc editor sign-off. |
| Business Rules | Passed | 39BRL/82local clauses; BRL039/UC015-R4 quy định request;9/10core BRL gap sửa,1handoff dependency có disposition. |
| Use Case / trạng thái | Passed | 27UC/Activity/37Sequence giữ mẫu;8states/12edges có guard SIM-COM-04/08, source/posting/physical không gộp. |
| User Stories / AC | Passed | 40US/120AC nguồn giữ nguyên;31FR có FRD positive/negative/boundary và exact AC selection/policy refs, không tích chéo mọiAC/FR. |
| Database Design | Passed | MongoDB24collections/21shapes/368fields, keys/snapshots/immutability/transaction fence có thiết kế; chưa DB execution. |
| UI/UX Design | Passed | 44Screen IDs/316ảnh có evidence, Design System và role-field projections; current API handoff quy định updatefield/masks khi code, chưa UI-server authz. |
| RTM và API handoff | Passed | 112API/199schemas/896exactlinks, RTM/Excel83/103API paths.17pre-review gap paths đã review; rawPlanned giữ ởsupporting/noncore branches, không join giả. |
| Mâu thuẫn và quyết định mở | Passed | SIM-FND-1/SIM-COM-1/12state guards và24OQ dispositions theo từng phạm vi; không đóngOQ giả hoặc dùng P05legacy recognition cho definition mới. |
| MVP / phạm vi phát triển | Passed | Giữ31FR core/30Must+1Should,10FR aftercore/conditional và core dependencies; không full exchange/PO/dashboard/review/export/stacking. |
| Tiêu chí nghiệm thu từng Must Have | Passed | 68Must theo5tầng có criterion/input/outcome/verification plan và core child roll-up; product NotRun, không120AC Passed hoặc real acceptance. |

## Bảy finding trước đây

Đã đánh giá exit criteria theo inputs hiện hành; Resolved-for-core-design không là bug fixed trên ứng dụng hoặc business sign-off. Vai trò owner là mô phỏng.

| Finding ban đầu | Disposition | Bằng chứng đóng ở mức thiết kế |
|---|---|---|
| GATE-001 / Thiếu OpenAPI và contract core | Resolved-for-core-design | bước 06.05/bước 06.06 và hai read DTO gate bổ sung đã có OpenAPI lint/schema/projection/trace; version/CSRF/error/key/scope rõ. |
| GATE-002 / Policy triển khai chưa có quyết định nhất quán | Resolved-for-core-design | 22SIM-FND/COM decisions và SIM-GATE state guard/criterion clarification chốt demo policy; full-scope và runtime evidence tách. |
| GATE-003 / Identity / Guest proof và field scope chưa đủ contract | Resolved-for-core-design | Auth library/session8h/Guest24h riêng, no merge/accountlink, per-field DTO và current grants/deny rõ; compatibility test sau cài app. |
| GATE-004 / Các nhánh trace core chưa được giải trình đến tiêu chí cụ thể | Resolved-for-core-design | 17path thiếu trực tiếp trước review có decision riêng;9coreBRL gaps sửa bằng clause đúng;1BRL coredependency và13Screen/10API rawPlanned không giảlink. FR004 cóBRL039. |
| GATE-005 / Thiếu mục tiêu đo hiệu năng và khôi phục | Resolved-for-core-design | SRS NFR010/011 +SIM-COM12 nêu workload/percentile/window/error/restore scope/RPO/RTO/retention; mục tiêu mô phỏng chưa đo. |
| GATE-006 / Acceptance theo tầng chưa đủ baseline kiểm độc lập | Resolved-for-core-design | 31FR exactAC relevance +FRD3criteria,9SHR input/expected/negative,BR corechild+businessmeasurement và4TR deliverable/verification;68Must roll-up có nguồn. |
| GATE-007 / Cần review lại thiết kế tích hợp sau khi có contract | Resolved-for-core-design | bước 06.06 review15types/44Screen bridges; gate sửa hai read DTO còn thiếu, chạy current source/contract/diagram checks; không nhận là integration runtime tests. |

## Acceptance và trace

68Must=30FR+15NFR+10BR+9SHR+4TR. Mỗi dòng có criterion nguồn/verification plan; FR có3hướng FRD và selected AC đúng nội dung, SHR có input/observable/negative riêng và child roll-up, BR giữ business scenarios/measurement plan, TR có deliverable/cách kiểm sau implementation. FR-031 Should trong31core cũng có criterion baseline riêng. Không dùng mọiAC của story nghiệm thu mọiFR.

Giữ103FR×UC×US paths: 83có exact API support trên31FR và80có Screen support. Raw BRL gaps6 gồm1core dependency/5noncore; Screen Planned23 gồm13core/10noncore; API Planned20 gồm10core/10noncore. [17path dispositions](CORE_GATE_BASELINE.md) giải trình từng nhánh core, không tạo trùng US/Screen/API để lấp Planned.

FR004 nay có BRL039/UC015-R4;9/10core BRL gaps được sửa đúng clause,1còn lại là FR016/US024 bàn giao khác sửa đơn. Nghiệm thu amendment ở US026/AC076…078; rawgap được giữ có giải trình.13Screen/10API core Planned là dependency paths đã có criterion chính tương ứng, không13chức năng thiếu.

NFR010/011 nay có target SIM-COM-12: dataset240SKU/300orders/50profiles/5staff,10clients/min1000requests, warmup60s/measure300s, p95 read800/checkout1500/report2000ms,5xx≤1%/group; RPO24h/RTO60phút/7dailycopies và scope restore. Chưa load/backup/restore; không SLA đã đạt.

24OQ nguồn giữ8partial/16Open/0Closed. Disposition từng OQ ở baseline: core đã quyết định mô phỏng có version,8/9/12 tiếp tục giả định có nhãn,23/24 ngoài core;15/16 là hướng dẫn/scope/verification plan, không giả adoption/budget thật. Chỉ nội dung core được baseline, fullscope/provider/real shop vẫn chưa được xác nhận.

## Sửa trong lượt này

- Thêm BRL039/request-link-assignment; bổ sung rule FR mappings cho giá trước commit, POSavailability và occurred/recorded. Giữ27UC/40US/120AC/6roles/8states/12edges, quyền canonical không đổi.
- Đồng bộ SRS15NFR với quyết định foundation/commerce; thêm exact FR↔criterion selection/SHR-TR basis/state guards và disposition cho17path.
- API111/112 bổ sung hai read DTO thiếu cho chi tiết đối soát và đề nghị hoàn; tổng112operations/199schemas/896exactlinks, giữ foundation API001…055. Không chức năng/màn mới, không field/collection mới;24Mongo collections/368fields giữ.
- RTM/Excel giữ103paths/39nonFR và raw Planned; thêm disposition có căn cứ. UI Review/handoff đánh dấu snapshot và contract mới; không đổi nativeUI/316ảnh hoặc tạo bằng chứng browser mới.
- Thay checker gate cũ buộc API vắng/Blocked bằng kiểm current inputs/acceptance/finding closure/receipts/hashes; kết luận không dựa một cờ Ready.

## Kiểm đã chạy và việc sau code

42 source/document/design commands đã chạy; 42Passed/0Failed, exit codes/output/timestamps lưu trong evidence. Freshness bao gồm OpenAPI/decision packs/acceptance/RTM-XLSX/diagram sources/views và UI assets/screenshots; text chuẩn LF, binary raw. Check outputs không là product tests.

BPMN kiểm structural, không editor/XSD lần mới; UI không đổi nên kiểm4manifests/54sources/316ảnh thay vì chụp lại. Excel đã recalculated/saved/reopened và so cell/formula/filter. Trước code: khóa version tương thích, cấu hình môi trường/secrets/replica set và bootstrap grants theo bước triển khai. Khi có app mới chạy server authz/CSRF/cookie, UI–API–DB, races/rollback/replay, load/restore, clean setup, accessibility/usability/SimulatedUAT/deploy.

Tái kiểm: `python -X utf8 scripts/requirements_gate_pipeline.py --run-checks` chạy các kiểm read-only rồi cập nhật receipt/hash/report; `--check` kiểm freshness và source-view. Nếu input đổi hoặc checkfail, phải review/rerun và giữ Blocked đến khi đủ bằng chứng. Tracking/README lịch sử không nằm trong hash critical inputs để không tạo vòng tự tham chiếu.

## Điểm dừng / tiếp tục

Tiếp tục bước 09.01 theo core và bộ prompt đã chia: khởi tạo nền tảng ứng dụng MODEVA theo kiến trúc Next.js/Node.js/MongoDB và Design System đã chốt; chỉ đúng phạm vi bước 09.01, ghi rõ mô phỏng và commit, push từng nhóm đã kiểm. Chỉ thực hiện khi người dùng giao lượt đó.
