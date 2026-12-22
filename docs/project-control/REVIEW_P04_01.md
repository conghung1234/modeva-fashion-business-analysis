# Review bước 04.01 — BRD, quy ước ID, phạm vi MVP và catalogue

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-015 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phạm vi | Ba tài liệu bước 04.01 và chuẩn hóa catalogue/trace, chưa SRS/FRD hoặc code |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ, kiểm nội dung/nguồn/pipeline/link |
| Trạng thái | Đủ đầu ra/review nội bộ bước 04.01, chưa baseline/scope approval/Phase4 đầy đủ hoặc gate Phase8 |

## Đầu vào và cách thực hiện

Đầu phiên main sạch, local/remote cùng `6c563f44f3267d2a6c32ed288a42c4c4c18d0a1f`. Đã đọc prompt15/bước 04.01, PROGRESS/NEXT_STEPS/TASKS/DECISION_LOG/ASSUMPTIONS/PROJECT_PLAN, Scope/BO/catalogue/MoSCoW và handoff/review Phase3. Kiểm không có AGENTS.md trong workspace/tổ tiên. Phase1…3 đủ đầu ra nội bộ; không thiếu đầu vào bắt buộc. Chỉ đọc phạm vi prompt16 để bàn giao, chưa thực hiện bước 04.02.

**Nguồn nghiệp vụ, stakeholder, case và quyết định scope đều mô phỏng phục vụ học tập/Proposed.** Không xác minh doanh nghiệp/người dùng thật hoặc phê duyệt khách hàng; không phát sinh tiền/giao hàng thật. Giữ đầy đủ nguồn/câu hỏi/transcript theo DEC-027 và quyền commit/push từng nhóm đã kiểm. Owner/Admin cùng người; vẫn chủ+5 nhân viên, một cửa hàng/khu chứa và nguồn SKU chung. Không thêm reviewer/Marketing/thu ngân từ cách chia vai trò dự án.

## Đầu ra và nguồn chỉnh sửa

| Đầu ra | Nội dung đã kiểm | Nguồn chuẩn / giới hạn |
|---|---|---|
| [ID_CONVENTIONS](../04-requirements-specification/ID_CONVENTIONS.md), DOC-SPEC-001 |13 namespace gốc BO/BR/SHR/FR/NFR/TR/BRL/UC/US/AC/TC/BUG/CR; alias PR/PROC, nguồn/Document ID, parent/dependency, trạng thái/revision/tách-gộp | BO/requirement/source ID cũ giữ; NNN chỉ định dạng, BRL/UC/US/AC/TC/BUG/CR chưa tự cấp bản ghi canonical |
| [BRD](../04-requirements-specification/BRD.md), DOC-SPEC-002 |10 BR hiện có,9 BO; mỗi BR có mục tiêu/nguồn/giá trị/priority/owner đề xuất/ranh giới/3 case/cách đo/trace/OQ bối cảnh | CSV giữ tên/nội dung/giá trị/priority/status/parent/source; [business-requirements.json](../04-requirements-specification/business-requirements.json) bổ sung refinement; [pipeline](../../scripts/brd_pipeline.py) sinh/kiểm, không nguồn độc lập xác nhận chính nó |
| [MVP_SCOPE](../04-requirements-specification/MVP_SCOPE.md), DOC-SPEC-003 |31 FR Core trong10 nhóm; đủ11 hồ sơ ngoài core/conditional có lý do/workaround/giới hạn/điều kiện quay lại/owner; điều kiện phát hành/effort/full data | [mvp-scope.json](../04-requirements-specification/mvp-scope.json) bổ sung quyết định Proposed theo CSV; [pipeline](../../scripts/mvp_pipeline.py) kiểm coverage/phạm vi/dependency, chưa effort fit/scope Approved |
| Catalogue/MoSCoW0.2 | Giữ80 ID/19 trường,10 BR bổ sung Validation_Approach theo15 process; views/link đến3 tài liệu mới đồng bộ | [CSV](../02-requirement-elicitation/requirements-catalogue.csv), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [MoSCoW](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md), [pipeline](../../scripts/requirements_pipeline.py). Không đổi Source/parent/dependency/priority/status/release |

Các tên file khớp prompt, không tạo BR thứ11/BO thứ10 hoặc bản catalogue thứ hai cạnh tranh. Source trực tiếp Phase2/Scope giữ nguyên; Phase3/BRD là phân tích dẫn xuất từ cùng nguồn mô phỏng, không triangulation độc lập.30 tình huống BRD giúp rà ý nghĩa nhu cầu, không30 TC/nguồn phỏng vấn mới hoặc cộng vào174 scenario Phase3 để khoe coverage sản phẩm.

## Đối chiếu tiêu chí bước 04.01

| Tiêu chí | Kết quả review |
|---|---|
| Ít nhất10 BR có mục tiêu/nguồn/giá trị/ưu tiên | Đủ BR-001…010, không trùng, kế thừa tên/nội dung/giá trị/Must Have/Proposed từ CSV và bổ sung lý do/điều kiện/case; liên kết đủ9 BO, BR-010 góp BO-001/005/009 |
| Trace BO→BR→FR và nguồn | Giữ SHR trung gian, suy FR→SHR→BR từ Parent_Requirements; NFR/TR trỏ BR/SHR, nhiều-nhiều không tính feature trùng. Source file/anchor có thật, không lấy số thứ tự làm parent |
| Chuẩn hóa ID |13 namespace, SH khác SHR, PROC canonical/PR alias1:1, DOC-PROC-022 không là process22. Quy trình retirement/split/merge và test run không làm mất ID/lịch sử; chưa phát sinh việc đó |
| Scope MVP có lý do | Ranh giới Core catalogue:69 dòng (10 BR/9 SHR/31 FR/15 NFR/4 TR), gồm68 Must+FR-007 Should.10 nhóm năng lực có lý do/kết quả tối thiểu, không69 tính năng/giờ công |
| Giữ toàn bộ nội dung ngoài MVP |10 dòng full scope after core gồm9 FR+TR-001; FR-039 conditional.11 hồ sơ giữ đủ source/dependencies/hệ quả hoãn, workaround có giới hạn và điều kiện quay lại, không xóa wishlist/review/stacking/đổi/NCC/media/cảnh báo/dashboard/export |
| Không giả đầy đủ/được duyệt | Status vẫn21 Proposed/59 Needs clarification,24 OQ8 partial/16 Open/0 Closed. OQ bối cảnh BRD có thể thuộc yêu cầu con, không tự chuyển10 BR thành Approved; chưa phase4 đầy đủ hoặc gate8/code |

## Rà tình huống và trade-off

1. **SKU/đơn/quầy:** xem/giỏ chưa giữ; chốt đúng SKU/quota/snapshot cùng điểm chung, không ưu tiên quầy. Unknown/gửi lại tra ý định gốc, không thêm đơn/R/lượt. Q/R/A/H/I và nhả/xuất/nhận giữ nghĩa như Phase3.
2. **Bản/nội dung/khách:** giá450k→470k không đổi snapshot đơn450k. Địa chỉ/giá/sửa theo mốc/quyền/consent, lỗi nhập khác khách đổi ý; số dùng chung không auto-merge, khách quầy ẩn danh vẫn có tổng kiểm soát và không bịa ID né quota.
3. **Giá/hậu mãi:**400k áp15% cap50k cho350k hoặc mã30k cho370k, không tự320k core. Full stacking cần rule/phân bổ. Trả M/L hết có consent/cam kết mới; hàng lỗi khác eligibility hoàn; thu450k−đã hoàn100k−đang xử lý150k=200k tối đa có thể xét mới nếu đủ policy, không hai người cùng hoàn vượt trần.
4. **Nhập kho:** fixture nhận kho rõ đầu kỳ Q/R/H0,I10; nhận9=8 đạt1 lỗi/thiếu1 cho Q/A8,H1,I1 khi đủ quyền. Retry giữ nguyên, đợt mới1 đạt cho Q/A9,H1,I0. Ca riêng Q0/H2 kiểm1 đạt1 chờ cho Q1/H1, không nhận vật lý/tăngQ hai lần.
5. **Tiền/giao/báo cáo:** hủy request/ACK chưa là kết quả, giao chưa là COD về. D1/D3 gross350k−phí25k=net325k không thu675k; đúng grain/kỳ/as-of/coverage, query lỗi/missing/pending khác0. Không coi số quản trị là chuẩn kế toán/thuế hoặc actual KPI.
6. **Quyền/effort:** owner/Admin không hai reviewer; không quyền rộng để tránh chờ. Core400h×100k+20%=48 triệu là giả định khác WBS976–1580h trước dự phòng, chưa fit/actual/remaining. NFR/quyền/toàn vẹn không bị hoãn để ép lịch; khi vượt phải replan/thay đổi có nguồn, không bỏ full scope.
7. **Data/điều kiện:** TR-001 bộ demo đầy đủ vẫn ít nhất60 sản phẩm/8 danh mục/200 SKU (kịch bản~240)/50 khách/5 nhân viên/300 đơn6 tháng/10 promotion/case biên/asset có quyền. Core vẫn cần bootstrap/data đủ chạy/kiểm theo NFR-013 sau gate, chưa tạo seed trong bước 04.01. MVP khi triển khai phải UI–API–DB thật, tiền/carrier mock ghi đúng, không nút thành công giả.

Workaround core cho FR-007/021/035… không tương đương triển khai feature deferred; phải nói rõ phần thủ công và nghĩa vụ giữ lại. Conditional FR-039 chưa có quyết định gửi thật/dịch vụ trả phí. Không tự chốt TTL/quyền/hạn mức/phí/rounding/state matrix/cut-off/normalization/tải/RPO/RTO bằng ví dụ.

## Kiểm đã thực hiện

| Kiểm | Kết quả / giới hạn |
|---|---|
| Catalogue pipeline | **Passed**80 dòng/5 loại,19 trường, nguồn/anchor/21 CND/BO/parent layers/dependency DAG/Must prerequisites; views0.2 khớp CSV |
| BRD pipeline | **Passed**10 BR/30 case, owner nằm trong stakeholder nguồn, process/OQ có thật, trace parent suy đúng và BRD khớp CSV+JSON. Đã rà riêng10 block đủ mục tiêu/source/value/priority/owner/ranh giới/cách đo, không chỉ đếm |
| MVP pipeline | **Passed**31 FR Core phân đúng một nhóm, đủ11 non-core/conditional, lý do/workaround/return condition/owner và core prerequisites;69/10/1 dòng khớp CSV |
| Negative source guards | **Passed**6 ca trong bộ nhớ: BR trùng/owner sai/OQ sai; FR Core lặp/mất FR-041 deferred/decision owner sai đều bị từ chối. Không sửa nguồn chuẩn, không là test suite/product tests |
| Bảo toàn dữ liệu | **Passed** so với6c563f4:80 ID/thứ tự/19 trường và toàn bộ giá trị giữ, trừ Validation_Approach của10 BR. Source/priority/status/release/parent/dependency không đổi. Raw Phase2 gồm câu hỏi/transcript/OQ/CFX/CND…, ASM/Phase1/Phase3/BPMN/master prompt không đổi |
| Regression trace Phase3 | **Passed** process_pipeline --check và check_process_artifacts:15 PROC/9 RCA/12 GAP/12 BPI-action/6 persona/3 journey/context/30 BPMN/60 preview/15 mô tả vẫn đủ,24 OQ không đổi. Không chạy lại Modeler/XSD vì không sửa XML, evidence Phase3 giữ nguyên |
| Link/text/staged diff | **Passed**88 Markdown/54 business Document ID duy nhất/4383 local links và explicit anchors, UTF-8/limited secret patterns; staged diff trước commit D. Không kiểm URL ngoài hoặc bảo đảm phát hiện mọi secret |
| Product/gate | **Not Run** UI/API/DB, payment/carrier thật, transaction/race/retry/permission/UX/performance/exporter/restore tests, Simulated UAT/pilot/gate Phase8; chưa implementation |

Script là công cụ tài liệu, không ứng dụng trước gate. Negative guards và so baseline chạy trực tiếp trong phiên, không test Passed cho nghiệp vụ sản phẩm. Review cùng người soạn không independent QA hoặc sign-off khách hàng. Kiểm cấu trúc/link không tự chứng minh policy/effort/giá trị kinh doanh đã đúng trong thực tế.

## Git, quyết định và điểm dừng

Đã kiểm/push từng nhóm và đối chiếu local/remote: A [2de11f9](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/2de11f930c26bdf3d771fd507c0f94fbdd91f402) ID/catalogue; B [5128d47](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/5128d47e472e0100ad168ef3a2d7cc90fc884d57) BRD/refinement/pipeline; C [accce61](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/accce617bb4e39cb76d840a82c3cb6ecc3ccb29d) MVP/full scope/links. D review/README/tiến độ/handoff kèm làm rõ giả sử đầu kỳ fixture BR-010, không đổi nghĩa yêu cầu; commit/push riêng sau kiểm, mã cuối tra Git log/remote để tránh tự tham chiếu. Không force/rewrite.

DEC-062 mở đúng phần/chỉ chuẩn hóa10 cách rà;063 ghi ranh giới MVP Proposed;064 chốt đầu ra nội bộ. Không sửa ASM/OQ/ưu tiên/yêu cầu gốc/nhân sự hoặc phê duyệt policy. bước 04.01 đủ đầu ra/review nội bộ, chưa Phase4 đầy đủ.

**Phần tiếp theo bước 04.02 chưa bắt đầu.** Khi được giao: SRS/FRD cho41 FR và15 NFR không trùng/kiểm được, Data Dictionary mức phân tích, CRUD Matrix, Role & Permission Matrix với sáu vai trò gốc Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; vai trò không làm tăng chủ+5 nhân viên hoặc thêm Owner/ORD application role mặc định. Chưa tự viết các file đó, chưa rules/UC/stories/AC/RTM Excel hoặc code ở lượt này.
