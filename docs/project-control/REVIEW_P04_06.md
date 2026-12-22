# Review bước 04.06 — Stories vận hành và backlog web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-021 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra và review nội bộ; mô phỏng/Draft-Proposed |
| Phạm vi |20 stories vận hành mới, Product/Sprint Backlog core; chưa bước 04.07/code hoặc sprint cam kết |

## Đầu ra

[US-021…040](../04-requirements-specification/user-stories/README.md), DOC-SPEC-059…078 bổ sung catalogue, phản ánh, request/owner, xử lý/sửa/soạn/giao, xét hủy/trả/hoàn, nhận/kiểm kê/điều chỉnh, promotion, tiền/POS/report và staff/quyền. Mỗi story có English As a/I want/so that, diễn giải Việt, điều kiện/điểm chạm, FR/UC/rule/action/OQ và3 AC. Không thêm role/headcount; Admin technical khác authority nghiệp vụ.

[ACCEPTANCE_CRITERIA](../04-requirements-specification/ACCEPTANCE_CRITERIA.md) nối AC-061…120, giữ nguyên60 AC đầu. Tổng40 stories/120 AC (40 positive/40 negative/40 boundary), trực tiếp trace31/31 FR core và27 UC. Không tính81 scenario UC thành AC mới, không gọi120 AC là120 test Passed.20 stories/file khách đầu và dữ liệu định nghĩa/criteria của chúng giữ nguyên so0aa3032; UC source JSON không đổi, Markdown chỉ thêm trace/status prose.

[Product Backlog](../08-product-backlog/PRODUCT_BACKLOG.md), DOC-SPEC-079 có40 stories/64 hard dependency edges, rank topo,39 Must/1 Should theo FR chính, nguồn/rationale, parking lot ngoài core, enabler, DoR cho thiết kế/implementation và DoD. US-024 lấy FR-007 Should/Core, các FR phụ004/016 vẫn giữ kiểm soát Must. US-025 chỉ liên quan tùy chọn với UI queue024, có bàn giao kiểm soát; không Must nào hard-depend vào Should.

[Sprint Backlog candidate1](../08-product-backlog/SPRINT_BACKLOG.md), DOC-SPEC-080 chọn7 stories/7 task: US-002/040/021/005/006/007/008 cho quyền → catalogue → tìm/chọn SKU → giỏ. Đủ hard prerequisites trong tập; nếu thiếu capacity có thể chuyển006 mà phần còn lại vẫn đóng dependencies. Capacity/estimate/dates chưa xác định, chưa sprint commitment. Tất cả task Planned, implementation Not Started, test Not Run; không velocity/burndown/actual effort hoặc Done giả.

Nguồn chỉnh sửa: [web-core-stories.json](../04-requirements-specification/web-core-stories.json), [core-backlog.json](../08-product-backlog/core-backlog.json), [story pipeline](../../scripts/story_pipeline.py), [backlog pipeline](../../scripts/backlog_pipeline.py), [UC pipeline](../../scripts/use_case_pipeline.py). Sửa nguồn rồi --write/--check. BRL canonical còn Planned với UC/Rn thật, chưa Screen/API/TC/RTM chi tiết. Lần cấp mới tiếp US-041/AC-121; SB1-xx chỉ task cục bộ, không US/AC/TC.

## Các ranh giới đã rà

- Đọc bàn giao work.read_handoff khác ghi WorkItem: US-024 chỉ ghi qua request.update_assigned trong request được giao/field/mốc/bản được phép. Không nâng quyền từ queue hoặc tự giao.
- Warehouse đếm/nhận/đề nghị không tự approve; Manager C phải có authority/policy/reviewer. Owner hai account không là hai người. Admin technical không tự refund/adjustment/business grant.
- Soạn khác bàn giao; ACK khác kết quả, giao khác COD về. Hủy/giao phải loại trừ hiệu ứng trái nhau; unknown tra ý định gốc, không nhả/giao/thu/hoàn lần hai.
- Nhận9=8 đạt1 lỗi với I10 cho Q/A8,H1,I1; retry không cộng lại, đợt mới1 đạt cho9/1/0. Hoàn capture450k−100k−pending150k còn200k để xét; nhận nghĩa vụ vẫn kiểm nhất quán. Report đúng grain/kỳ/as-of/coverage, gross350k−phí25k=net325k khác cộng675k.
- Backlog chỉ core, giữ toàn bộ10 FR ngoài core trong parking lot/catalogue/FRD. Không tự chốt TTL/proof/window/phí/rounding/SLA/RPO/RTO; Given thuận lợi không đóng OQ. Policy chưa đủ giữ deny/chờ/Blocked phù hợp.

## Kiểm đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| Story/UC source-view | **Passed**40 ordered US/120 AC, đúng roles/core FR/UC/rule/action/OQ,3 loại AC/story và view khớp nguồn |
| Backlog | **Passed**40 items/DAG64 edges/Must prerequisites; candidate7 story đóng dependencies, cut006 vẫn đóng;7 task Planned, source/2 views khớp |
| Đối chiếu độc lập | **Passed**40 mục tiêu English và120 bộ Given/When/Then khác nhau,120 anchors đúng thứ tự;31 core FR/27 UC/6 role;39 Must/1 Should |
| Bảo toàn nguồn | **Passed** so0aa3032:20 stories/file khách/60 AC data đầu, ASM/Phase1/2/3/diagrams/BRD/MVP/SRS/FRD/data/CRUD/permission/27 UC definitions/catalogue không đổi. UC views chỉ thêm trace/status |
| Text/link/diff | **Passed**174 Markdown/131 business Document ID duy nhất/10038 local links và explicit anchors, UTF-8/limited secret patterns và staged diff. Không external URL hoặc bảo đảm mọi secret |
| Product/sprint/gate | **Not Run** UI/API/DB/auth/permission/transaction/race/retry/payment/restore/UAT/gate8; chưa sprint actual,120 AC không là120 test đã chạy |

Không tạo thêm UML/BPMN, test suite tài liệu hoặc chạy lại editor/XSD vì nguồn không đổi. Giữ mẫu Activity final ở System/Sequence1 actor+4 BCE.24 OQ8 partial/16 Open/0 Closed, NFR010/011 acceptance định lượng Blocked giữ như nguồn. Review cùng người soạn, không independent QA/sign-off hoặc scope Approved.

## Git và điểm dừng

Đã kiểm/push từng nhóm và đối chiếu main: A [933f240](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/933f240d78070cedd4b52b5a27552ebcb90bdec2), B [ea0a500](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/ea0a500a8ce9a371689c6f975449598860cab5c8), C [8af8545](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/8af85458a051a53469928798148d1725edb165b9), D [90ae377](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/90ae377387999be738af72fcc338b5330f810320). E review/README/tracking sau kiểm, mã tra Git log/remote tránh self-reference; không force/rewrite.

DEC-076 mở đúng phần,077 chốt kết quả. Dừng sau bước 04.06. bước 04.07 khi được giao chốt rules/decision/state/validation/RTM theo core để chuẩn bị thiết kế, chưa thực hiện hoặc code ở lượt này.
