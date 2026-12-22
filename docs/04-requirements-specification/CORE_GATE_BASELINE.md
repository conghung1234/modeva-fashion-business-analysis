# MODEVA — Baseline core cho review gate

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-166 |
| Phần / phiên bản | bước 08.01 review lại / SIM-GATE-1 |
| Bằng chứng | MÔ PHỎNG, baseline thiết kế nội bộ; chưa khách hàng duyệt hoặc sản phẩm được nghiệm thu |

Chốt basis để viết test/implement core, không tạo thêm chức năng hoặc AC/TC giả. [Nguồn chi tiết](core-gate-baseline.json) có31FR,17quyết định theo path,9SHR,4TR,24OQ và12guard chuyển trạng thái. [Gate hiện hành](REQUIREMENTS_REVIEW.md) quyết định Ready/Blocked sau kiểm; tài liệu này không tự cho phép code.

## Tiêu chí theo từng FR

Mỗi FR giữ đủ ca positive/negative/boundary từ FRD và policy refs cụ thể trong JSON. AC dưới là phần nội dung liên quan đã chọn, không tích chéo mọi FR với mọi AC của story. Phần FRD chưa có AC cùng scope vẫn là tiêu chí cần TC riêng; không vì thiếu canonical AC ID mà bỏ tiêu chí. Tất cả product tests Not Run.

| FR | AC có liên quan cụ thể | Lý do chọn / giới hạn |
|---|---|---|
| FR-001 | AC-061, AC-062, AC-063 | Catalogue đúng tổ hợp/quyền/version, snapshot cũ giữ nguyên. |
| FR-002 | AC-013, AC-014, AC-015, AC-016, AC-017, AC-018 | Public/filter/empty/error; không draft hoặc silently-drop filter. |
| FR-003 | AC-019, AC-020, AC-021 | A=Q−R/public scope/query không giữ. |
| FR-004 | AC-067, AC-069, AC-070, AC-072 | Request thiếu dữ liệu/cùng ý định/link và bàn giao, không tự thành đơn. |
| FR-005 | AC-010, AC-011, AC-012, AC-068 | Own profile/current address/conflict và staff không merge contact; anonymous POS theo FRD boundary riêng. |
| FR-006 | AC-028, AC-030, AC-031, AC-032, AC-033, AC-073, AC-075, AC-112, AC-114 | Snapshot/consent/commit/current state/unknown theo đúng khía cạnh, không mọi AC nghiệm thu mọi field. |
| FR-007 | AC-070, AC-071, AC-072 | Creator/assignee/active receiver/scope/thiếu reviewer giữ chờ. |
| FR-008 | AC-022, AC-023, AC-024 | Cart-only quantity/ownership/empty; schema cho qty0 từ chối dù cart lines rỗng hợp lệ. |
| FR-009 | AC-028, AC-029, AC-030, AC-031, AC-032, AC-033, AC-034, AC-035 | Checkout information/consent/ownership/atomic result và COD chưa thu. |
| FR-010 | AC-033, AC-051, AC-085, AC-087, AC-114 | Shared reservation/cancel/unknown, không dành H/I hoặc nhả mù. |
| FR-011 | AC-112, AC-113, AC-114 | POS chung nguồn/cash/handoff/retry, chưa offline. |
| FR-012 | AC-034, AC-035, AC-036, AC-109, AC-110, AC-111, AC-112 | COD obligation/source/settlement và POS tender/change; giữ đúng event grain. |
| FR-013 | AC-037, AC-038, AC-039 | Nguồn online mock/source-posting/replay/late intent. |
| FR-014 | AC-046, AC-048, AC-073, AC-074, AC-075, AC-079, AC-081, AC-082, AC-084 | State/action/physical source, không gộp tiền/giao/việc chờ. |
| FR-015 | AC-049, AC-050, AC-051, AC-085, AC-086, AC-087 | Request khác quyết định; release R không tăng Q, handoff uncertainty. |
| FR-016 | AC-076, AC-077, AC-078 | Chỉ US026 nghiệm thu sửa field/mốc/version; US024 là dependency bàn giao, không chứng minh amendment. |
| FR-017 | AC-025, AC-026, AC-106, AC-108 | Price/coupon cap/compatibility/version, FRD boundary chọn mã thay vì stacking. |
| FR-018 | AC-027, AC-033, AC-051, AC-085, AC-108, AC-113, AC-114 | Quota commit/restore/identity không giả account, không dùng preview/retry làm usage. |
| FR-019 | AC-106, AC-107, AC-108 | Configure/activate/version/usage guard, Admintechnical không quyền business. |
| FR-020 | AC-052, AC-053, AC-054, AC-088, AC-089, AC-090 | Case/eligibility/physical nhận-kiểm riêng; chưa full exchange. |
| FR-022 | AC-055, AC-056, AC-057, AC-091, AC-092, AC-093, AC-094, AC-095, AC-096 | Request/approval khác execute; C−Rf−P/independence/source-posting/retry. |
| FR-023 | AC-088, AC-090, AC-097, AC-098, AC-099 | Nhận thực/đạt/lỗi/đợt mới/H→Q; không giả nhập từ callback. |
| FR-024 | AC-100, AC-101, AC-102, AC-103, AC-104, AC-105 | Đếm/request/approve/apply/current movement/independence. |
| FR-025 | AC-082, AC-083, AC-084, AC-097, AC-099, AC-103, AC-105 | Reserve/issue/receipt/adjustment ledger theo source/type; không direct-edit. |
| FR-026 | AC-109, AC-110, AC-111 | COD gross/fee/net/settlement/event identity/late outcome. |
| FR-027 | AC-115, AC-116, AC-117 | Metric/filter/grain/asOf/coverage/scope/drilldown; kiểm riêng FRD về gross/fee/net qua API111. |
| FR-028 | AC-048, AC-060, AC-066, AC-079, AC-082, AC-109, AC-115, AC-117 | Mốc thực/ghi/source/missing theo case; không suy timestamp từ count hoặc browser. |
| FR-029 | AC-001, AC-002, AC-004, AC-005, AC-006, AC-007, AC-008, AC-009, AC-011, AC-012, AC-043, AC-044, AC-045, AC-047 | Account/session/current scope/ownership/revocation/no merge; đăng ký generic202 không verified contact. |
| FR-030 | AC-118, AC-119, AC-120 | Grant/revoke/purpose/personKey/technical khác business. |
| FR-031 | AC-040, AC-041, AC-042, AC-061, AC-063 | Publication/source/version, không hứa policy chưa có nguồn. |
| FR-032 | AC-058, AC-059, AC-060, AC-064, AC-065, AC-066 | Claim/carrier độc lập, scope/investigate/conclude/late/missing giữ lịch sử. |

## Giải trình17path từng thiếu rule hoặc UI/API

Raw Screen/API Planned hoặc BRL trống vẫn giữ khi không có exact link. Resolved ở đây là đã xác định rõ nhánh phụ thuộc và tiêu chí chính, không tuyên bố Planned thành implemented hoặc dùng màn cùng UC để lấp gap.

| Path FR / UC / US | Quyết định và căn cứ | Acceptance chính |
|---|---|---|
| FR-003 / UC-026 / Planned | Shared-source dependency: POS dùng public availability/chốt nguồn chung, acceptance FR003 ở US007/UC007, POS race ở US038; không story tra kho POS riêng. | US-007 / UC-007 |
| FR-004 / UC-015 / US-023 | Rule added: BRL-039/UC015-R4 bổ sung đúng intake/request/link. | US-023 / UC-015 |
| FR-004 / UC-015 / US-024 | Rule added: BRL-039/UC015-R4 bổ sung assignment/bàn giao của request. | US-024 / UC-015 |
| FR-005 / UC-015 / US-023 | Rule added: BRL-039 quy định request/contact không tự merge hoặc cấp ownership. | US-023 / UC-015 |
| FR-006 / UC-013 / Planned | Read-snapshot dependency: Chi tiết đơn đọc snapshot, không checkout mới; xem AC046 và commit AC031. | US-011 / UC-010 |
| FR-011 / UC-016 / Planned | Physical-handoff dependency: POS dùng bước nhận trực tiếp T12 chung; không tạo Shipping/carrier giả, UI POS AC112 có handoff. | US-038 / UC-026 |
| FR-012 / UC-026 / US-037 | Reconciliation dependency: US037 chủ yếu COD/settlement; tiền quầy trực tiếp nằm US038/AC112. Không coi Screen34 là bằng chứng cho mọi nhánh POS. | US-038 / UC-026 |
| FR-013 / UC-010 / Planned | Payment-start dependency: Checkout chọn phương thức, charge effect nằm US013/UC011, không checkout tự xác nhận tiền. | US-013 / UC-011 |
| FR-013 / UC-023 / Planned | Source-reconcile dependency: Đối soát online source dùng money workflow US037; nguồn online và paid ở US013. | US-013 / UC-011 |
| FR-016 / UC-015 / US-024 | Assignment dependency only: Bàn giao owner không sửa nội dung thương mại. FR016 trong US024 là phụ thuộc lịch sử; không gán AC070 cho amendment. Sửa đơn được nghiệm thu riêng US026/AC076…078. Giữ raw gap, không giả BRL/UI. | US-026 / UC-015 |
| FR-017 / UC-010 / Planned | Reprice dependency: Bản quote/mã cần kiểm lại trước commit; UC010-R1 thêm FR017, preview US009 và commit US011. | US-009 / UC-009 |
| FR-022 / UC-023 / Planned | Refund-reconcile dependency: Đối soát không tạo hoàn mới; request/approval/execute lookup ở US031/032, giữ P khi chưa rõ. | US-032 / UC-019 |
| FR-028 / UC-011 / Planned | Source-timeline dependency: UC011-R1 bổ sung FR028; timeline AC048/FRD028 riêng, online source AC037/039. | US-016 / UC-013 |
| FR-028 / UC-015 / Planned | Assignment-timeline dependency: UC015-R4/BRL039 thêm nguồn/mốc bàn giao; acceptance timestamp riêng FRD028, không thêm story clock. | US-016 / UC-013 |
| FR-028 / UC-021 / Planned | Count-timestamp dependency: Mốc kiểm và movement là input so adjustment, AC102/105; FRD028 vẫn giữ required occurred/recorded/missing. | US-016 / UC-013 |
| FR-028 / UC-026 / US-037 | Reconciliation timestamp dependency: US037/UC026 là liên kết phụ với POS receipt; các mốc COD ở UC023/AC109 và POS nguồn riêng US038, không nối giả Screen23/AC109. | US-037 / UC-023 |
| FR-028 / UC-026 / US-038 | Rule mapping fixed: UC026-R2 thêm FR028 cho source/mốc thu quầy; BRL034 giữ chính xác nguồn, acceptance FRD028 và POS AC112. | US-038 / UC-026 |

## Roll-up và quyết định còn mở

9SHR có input/observable/negative riêng, BR theo business scenarios +measurement plan +core child criteria,4TR có deliverable/expected/cách kiểm sau implementation. SHR-009 đi qua NFR/TR, không ép thành màn hoặc FR.68Must được sinh ở [acceptance review](gate-must-have-review.json), không lấy120AC thay mọi tầng.

24OQ gốc giữ lịch sử16Open/8partial/0Closed: JSON ghi disposition cho từng OQ. Core dùng SIM-FND-1/SIM-COM-1 có version; OQ008/009/012 tiếp tục giả định có nhãn, OQ023/024 ngoài core; OQ015/016 là task/scope plan, không đòi adoption/báo giá thật trước code. Không biến quyết định mô phỏng thành business approval.

12guard chốt theo SIM-COM-04/08; trạng thái và quyền canonical không đổi. Clarifications cho AC001/003/031/085/094/112 giữ đăng ký generic/unverified, total đã gồm phí theo quote, refund pending và POS sale khác physical handoff. Không sửa nội dung AC để tạo kết quả Passed.

## Điều kiện triển khai được giữ rõ

- Trước cài app: khóa Node/Next.js/driver/auth-library versions và kiểm tương thích bằng tài liệu chính thức lúc triển khai; không tự dựng crypto.
- Trước demo command nhạy cảm: bootstrap identities/grants có scope và personKey evidence trong môi trường mô phỏng; không tự cấp Admin businessC hoặc reviewer cùng người.
- Trước DB execution: replica set/config/secrets ngoài Git, migration/seed chỉ demo có backup và rollback; không coi connection fail là success.
- Trước claim Passed sản phẩm: viết TC theo từng FR/NFR/TR, chạy server authz/invariant/concurrency/source-posting/replay/UI–API–DB/load/restore/Simulated UAT và lưu evidence thật.

Dừng sau review gate. Chưa code app/seed/query DB/load/restore/UAT/deploy. Gate Ready cho core nghĩa đủ cơ sở thiết kế; chỉ bắt đầu bước 09.01 khi người dùng giao lượt đó.
