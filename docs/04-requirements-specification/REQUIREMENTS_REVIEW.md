# MODEVA — Requirement Review Gate core

| Thuộc tính | Kết quả |
|---|---|
| Document ID | DOC-SPEC-159 |
| Phần / ngày / phiên bản | P08-01 / 2026-12-21 / 0.1 |
| Bằng chứng | MÔ PHỎNG phục vụ học tập; review nội bộ, không phê duyệt khách hàng thật |
| Gate | **Blocked — chưa Ready for Development, chưa cho phép P09-01/code ứng dụng** |
| Product / UI–API–DB / UAT / deploy | Not Run |

Đã thực hiện review P08-01; kết quả gate còn Blocked. Có thiết kế core để đối chiếu, nhưng thiếu contract và quyết định thực thi. [Nguồn review](gate-review.json) · [Rà từng Must Have](gate-must-have-review.json) · [Evidence các kiểm đã chạy](gate-check-evidence.json).

## Checklist Phase 8 theo core

Passed dưới đây chỉ nghĩa đủ hiện vật/nhất quán thiết kế trong tiêu chí được rà, không là tính năng hoặc test sản phẩm Passed. Các điều kiện chưa đủ vẫn Blocked.

| Mục | Kết quả | Bằng chứng / giới hạn |
|---|---|---|
| BRD | Passed | 10 BR có owner, BO, nguồn, ranh giới,30 tình huống và cách đo; nhu cầu/giá trị giữ nhãn mô phỏng. |
| SRS | Blocked | 41 FR/15 NFR có tiêu chí kiểm; tham số policy và NFR-010/011 chưa đủ để baseline triển khai. |
| AS-IS / TO-BE | Passed | 15 quy trình,30 BPMN và60 preview; AS-IS thủ công khác TO-BE. Kiểm structural không thực thi workflow. |
| Business Rules | Blocked | 38 BRL phủ81 UC/Rn; còn10 đường core thiếu rule trực tiếp trong6 FR, gồm FR-004. Không suy từ cùng UC. |
| Use Case / trạng thái | Blocked | 27 UC/Activity–Sequence đúng mẫu;12 cạnh order còn guard/policy conditional, chưa đủ mapping executable cho POS/hủy/hoàn tất. |
| User Stories / AC | Blocked | 40 stories/120 AC có ca thuận/âm/biên, nhưng Given policy/authority chưa baseline; không đổi120 AC thành120 TC. |
| Database Design | Passed | MongoDB24 collections/21 shapes/368 field definitions, snapshot/key/index/transaction/fence có thiết kế. Migration/seed/runtime tests thực hiện sau code, không đòi chạy DB trước gate. |
| UI/UX Design | Passed | 44 Screen IDs low/high và3 staff refinements,173 partial Screen–AC links/120 AC có điểm UI. Chỉ review design; UI projection không là server RBAC. |
| RTM và API handoff | Blocked | RTM103 paths/39 nonFR,80 paths có Screen support;13 core paths chưa exact Screen mapping. Chưa OpenAPI/API IDs, chưa contract errors/validation/pagination/auth/idempotency. |
| Mâu thuẫn và quyết định mở | Blocked | Snapshot SQL→MongoDB và11→12 cạnh đã có hướng nguồn hiện hành.24 OQ vẫn8partial/16Open/0Closed; không coi ví dụ UI là quyết định policy. |
| MVP / phạm vi phát triển | Passed | 31 FR core (30 Must/1 Should),10 FR ngoài core/conditional giữ backlog; không mở dashboard/export/full exchange để lấp checklist. Chưa cam kết effort/capacity. |
| Tiêu chí nghiệm thu từng Must Have | Blocked | Rà riêng68 Must:30 FR,15 NFR,10 BR,9 SHR,4 TR. Có nguồn kiểm/criteria theo tầng, không chỉ đếm story; NFR010/011 thiếu giá trị định lượng, SHR/TR còn roll-up/verification plan, chưa toàn bộ testable baseline. |

## Việc cần đóng để mở gate

Owner là vai trò dự án trong mô phỏng, không người thật đã nhận việc/hạn chót. Không tự bù toàn bộ P06-05/06 hoặc bắt đầu Phase9 trong lượt review. Có thể chốt quyết định thiết kế cho portfolio bằng mô phỏng có lý do/version, không cần giả khách hàng thật ký duyệt.

| Finding / ưu tiên | Thiếu gì | Điều kiện đóng / owner |
|---|---|---|
| GATE-001 / P0 | Thiếu OpenAPI và contract core | P06-05/06: OpenAPI3.x có schema/DTO tối thiểu, field bounds, errors, phân trang, action/object/field auth, version/idempotency; API ID nối đúng Screen/US/AC/FR; lint/schema và semantic review có evidence. Cần core, không NCC/PO/wishlist/review/export ngoài scope. Owner: TECH + BA (vai trò dự án mô phỏng). |
| GATE-002 / P0 | Policy triển khai chưa có quyết định nhất quán | Lập decision pack mô phỏng có version: commit/expiry/recovery, field×mốc×actor, C-authority/reviewer, giá/quota/rounding/phí, return window/inspection, recognition/timezone/cut-off. Chọn ranh giới hợp lý có lý do, cập nhật nguồn/AC/contract và rerun; không cần giả khách thật duyệt, không tự đóng bằng ca Given. Owner: BA + TECH; SH-001/002 là bên quyết định giả định. |
| GATE-003 / P0 | Identity / Guest proof và field scope chưa đủ contract | Chốt thiết kế thư viện auth/phiên tương thích khi tới phần API, proof Guest, liên kết khách/giỏ và quota identity, deny/revocation/DTO masks/retention; không tự gộp theo contact hoặc tự viết cơ chế mật mã. Có negative acceptance và contract, chưa đòi auth runtime test trước code. Owner: TECH + BA. |
| GATE-004 / P1 | Các nhánh trace core chưa được giải trình đến tiêu chí cụ thể | Rà10 core BRL-gap paths/6 FR và13 core Screen-gap paths. Với mỗi nhánh: bổ sung clause/mapping đúng nội dung hoặc ghi vai trò hỗ trợ/non-user-facing có căn cứ; không tạo story/screen/rule trùng để hết ô trống. FR-004 phải có rule trực tiếp cho request/link/assignment trước code. Chỉ refresh RTM/Excel nếu dataset thật đổi. Owner: BA + TECH. |
| GATE-005 / P1 | Thiếu mục tiêu đo hiệu năng và khôi phục | Chọn target cho demo với lý do/cấu hình/dataset, pagination cap/percentile/warm-up/error-budget; xác định data/config/asset backup scope, RPO/RTO/retention/restore checks. Tất cả ghi target mô phỏng, không SLA/benchmark actual. Kết quả load/restore sẽ Not Run cho tới phần triển khai/test. Owner: BA + TECH + QA. |
| GATE-006 / P1 | Acceptance theo tầng chưa đủ baseline kiểm độc lập | Duyệt exact FR↔criterion phù hợp (không tích chéo mọiAC/FR trong story); roll-up BR/SHR theo FR/NFR/TR con core và tiêu chí riêng củaTR. Đưa input/observable outcome và unresolved policy vào kế hoạch test. Không bắt TC/UAT phải chạy trước code; phải có basis để viết test. Owner: BA + QA. |
| GATE-007 / P1 | Cần review lại thiết kế tích hợp sau khi có contract | P06-06 đối chiếu15 loại sơ đồ theo scope; kiểm API↔Mongo field/money DTO↔UI và mock intent/source/posting, Q/R/H/I, quota/refund/cancel fence. Chạy lại gate, không dùng37 source checks để suy API/DB integration đã Passed. Owner: TECH + BA + QA. |

Thứ tự ngắn để sớm dựng web: **decision pack core + refine trace → P06-05 API nền tảng → P06-06 API giao dịch và review tích hợp → chạy lại P08-01**. Chỉ sau gate Ready mới chuyển P09-01. Không mở NCC/PO/dashboard/export/review/wishlist/notification chỉ để đủ full prompt.

## Must Have, trace và điều kiện chưa rõ

68 Must Have =30 FR +15 NFR +10 BR +9 SHR +4 TR. [Bản rà từng dòng](gate-must-have-review.json) giữ tiêu chí FRD thuận/âm/biên, chất lượng SRS, scenario/measurement BRD, SHR→FR/NFR/TR con core (SHR-009 là NFR/TR) và deliverable/validation TR. Mọi dòng có nguồn và trạng thái kiểm riêng; 120 AC là cấp story, danh sách candidate không khẳng định mỗi AC nghiệm thu mọi FR trong story. NFR010/011 thiếu target;9 SHR có walkthrough chung cần acceptance roll-up,4 TR cần verification plan rõ. Không cấp AC/TC giả hoặc đòi TR/UAT chạy trước app.

RTM hiện có103 đường FR×UC×US;31/31 core FR có story và Screen support ở ít nhất một đường.23 đường Screen Planned gồm13core/10non-core.15 đường thiếu BRL trực tiếp gồm10core trong6FR và5non-core. Dưới đây giữ đúng path, không cộng số gap thành số chức năng thiếu:

| Core BRL gap — FR / UC / US | Screen gap cùng path |
|---|---|
| FR-003 / UC-026 / Planned | Planned |
| FR-004 / UC-015 / US-023 | Có Screen support |
| FR-004 / UC-015 / US-024 | Có Screen support |
| FR-005 / UC-015 / US-023 | Có Screen support |
| FR-016 / UC-015 / US-024 | Planned |
| FR-017 / UC-010 / Planned | Planned |
| FR-028 / UC-011 / Planned | Planned |
| FR-028 / UC-015 / Planned | Planned |
| FR-028 / UC-026 / US-037 | Planned |
| FR-028 / UC-026 / US-038 | Có Screen support |

13 core Screen-gap paths (nguyên nhân chi tiết ở [UI Review](../07-ui-ux-design/UI_REVIEW.md)): FR-003/UC-026/Planned; FR-006/UC-013/Planned; FR-011/UC-016/Planned; FR-012/UC-026/US-037; FR-013/UC-010/Planned; FR-013/UC-023/Planned; FR-016/UC-015/US-024; FR-017/UC-010/Planned; FR-022/UC-023/Planned; FR-028/UC-011/Planned; FR-028/UC-015/Planned; FR-028/UC-021/Planned; FR-028/UC-026/US-037. Mười path chưa US/AC cụ thể và ba path đã có story chưa exact UI match; phải adjudicate nhánh hỗ trợ/non-user-facing hoặc bổ sung mapping đúng nội dung, không tạo trùng chỉ để xóa Planned.

24 OQ giữ8 Partially clarified—Proposed/16 Open/0 Closed. Review triage không sửa trạng thái OQ hoặc coi prototype authorized là authority thật:

| Thời điểm xử lý | OQ | Cách xử lý |
|---|---|---|
| Before affected implementation | OQ-001, OQ-002, OQ-003, OQ-004, OQ-005, OQ-006, OQ-007, OQ-010, OQ-011, OQ-013, OQ-014, OQ-017, OQ-018, OQ-019, OQ-020 | Chốt phần core thành decision mô phỏng có nguồn/version; KPI/ảnh/tổ hợp full scope thuộc cùng OQ không vì thế phải được xác minh thật. |
| Before gate can mark Ready | OQ-021, OQ-022 | Thiếu acceptance target; khác kết quả load/restore vốn chạy sau triển khai. |
| Planning / later validation; preserve stated assumptions | OQ-008, OQ-009, OQ-012, OQ-015, OQ-016 | Không ép số liệu shop thật/báo giá/adoption thành điều kiện lập trình portfolio; không cam kết lợi ích/capacity hoặc UATPassed. OQ015/016 còn cần verification plan/scope decision ởGATE006. |
| Outside prioritized core | OQ-023, OQ-024 | Notification conditional/review after-core giữ hoãn, không cần triển khai để gate core hợp lệ. |

## Mâu thuẫn / thiếu sót đã sửa trong lượt

| Sửa nhỏ | Trước | Sau |
|---|---|---|
| FIX-GATE-01 | FRD FR-020 verification viết H→Q qua011, có thể bị hiểu là FR-011 POS. | Ghi rõ tác động kiểm đạt có nguồn, tách nhận vật lý và hoàn tiền; chỉ làm rõ chữ, không thêm policy/FR/AC. |
| FIX-GATE-02 | REQUIREMENT_VALIDATION snapshot P04-07 nói Screen chưa có và11 cạnh, màu UX sơ bộ. | Đánh dấu rõ snapshot; dẫn gate hiện hành,44ScreenIDs/12cạnh/DesignSystem mới làm nguồn hiện hành, giữ nguyên lịch sử. |

Nguồn hiện hành: [MongoDB design](../06-system-design/DATABASE_DESIGN.md), [8states/12edges](../06-system-design/STATE_DESIGN.md), [Design System](../../designs/design-system/DESIGN_SYSTEM.md), [44ScreenIDs](../07-ui-ux-design/UI_REVIEW.md). SQL/PostgreSQL,11cạnh và màu UX sơ bộ ở snapshot cũ không là lựa chọn cạnh tranh. Chưa sửa CSV yêu cầu,38 BRL/27 UC/40 US/120 AC, ma trận quyền, Mongo schema, UML hoặc dataset RTM chỉ để đổi kết luận gate.

## Kiểm đã chạy / kiểm để sau code

37 nhóm source/document/design checks Passed, exit0 thực và có output/hash trong evidence. Bao gồm catalogue/BRD/MVP/SRS/FRD/data/CRUD/quyền, process/BPMN, UC/BRL/story/backlog/rules/fixtures, architecture/DFD/Mongo, Activity–Sequence/state/navigation, DesignSystem/UI/register/RTM và links. XSD/editor BPMN không chạy lại: chỉ structural check; UI không thay nên kiểm source/evidence hash thay vì tạo lại316ảnh.

4 design manifests/54source refs/316screenshots P07 trước vẫn có evidence; đây không UI–API–MongoDB hoặc real-user usability. Run checks phản ánh khả năng tái tạo/nhất quán, không quyết định policy hoặc khách hàng sign-off. API files 0/3 expected artifacts có trên repo trong snapshot review; API/TC Planned, implementation Not Started/product Not Run. Không đòi product tests Passed trước code.

Những kiểm đúng thời điểm sau implementation: UI–API–MongoDB / server authz / version conflicts; Transaction rollback / concurrent last SKU and quota; Replay / commit-unknown / mock source-confirmed vs posting-unknown; Load and restore measurements using chosen targets; Clean setup / migration / seed / runbook; Usability / accessibility review / Simulated UAT / deploy. Chỉ target/plan/contract cần trước gate; kết quả thực thi sẽ cập nhật khi chạy ở phần được giao.

Tái kiểm: `python -X utf8 scripts/requirements_gate_pipeline.py --run-checks` ghi37 actual receipts và input hashes (text chuẩnLF/binaryraw), rồi sinh report; `--check` kiểm freshness/known IDs/68Must/12checklist/24OQ/gaps và source-view. Checker cố ý giữ Blocked ở revision này; khi prerequisite thay đổi cần review lại nguồn, không flip cờ Ready.

## Điểm tiếp tục

Tiếp tục P06-05 theo core: API xác thực/tài khoản/quyền, catalogue/SKU/tìm kiếm và kho; chốt các quyết định thiết kế mô phỏng cần cho contract. Sau P06-06 chạy lại P08-01; chưa làm P09-01 hoặc code ứng dụng.
