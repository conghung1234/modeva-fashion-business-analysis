# Review bước 03.06 và hồ sơ Phase3 — Khuyến mãi, báo cáo, bán quầy

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-014 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phạm vi | PROC-013/014/015, hoàn thiện GAP/cải tiến và kiểm bộ15 quy trình |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ; schema/checker/Modeler trong Chrome và xem hình |
| Trạng thái | bước 03.06 và hồ sơ Phase3 đủ đầu ra/review nội bộ; không baseline/sign-off hoặc gate Phase8 |

## Đầu vào, phạm vi và mô phỏng

Đầu phiên main sạch, local/remote cùng `b5c60a4a32b050a2e095736c0c1a678d7ea38b46`. Đã đọc prompt14/bước 03.06, trạng thái/kế hoạch/giả định, Scope/catalogue/CFX/OBS/overview và handoff bước 03.05; không thiếu đầu vào bắt buộc. Không tìm thấy AGENTS.md qua kiểm workspace/tổ tiên. Yêu cầu hiện hành cho phép công bố đầy đủ, commit/push từng nhóm đã kiểm; giữ DEC-027/043/058. Chỉ đọc phạm vi bước 04.01 để bàn giao, chưa thực hiện BRD/ID/MVP phần sau.

**Tất cả nguồn nghiệp vụ, actor, số liệu/case và TO-BE đều mô phỏng phục vụ học tập/Proposed.** Không nghiên cứu độc lập/khách thật phê duyệt, không chiến dịch marketing/thu/hoàn/giao thật, không sản phẩm đang chạy. Shop vẫn chủ+5 nhân viên, một nguồn tồn; owner/Admin cùng người, BA/TECH/QA là vai trò dự án, không thêm nhân viên vận hành. PR-013…015 gợi ý prompt ánh xạ canonical PROC cùng số theo DEC-043.

## Đầu ra mới

| Quy trình | Mô tả / tình huống | AS-IS XML / preview | TO-BE XML / preview | Node / sequence / message |
|---|---|---|---|---|
| PROC-013 khuyến mãi | [DOC-PROC-019](../03-business-process-analysis/processes/PROC-013.md),14 scenario | [BPMN](../../diagrams/bpmn/PROC-013/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-013/as-is.svg), [PNG](../../diagrams/bpmn/PROC-013/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-013/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-013/to-be.svg), [PNG](../../diagrams/bpmn/PROC-013/to-be.png) | Cả hai39/38/2 |
| PROC-014 báo cáo | [DOC-PROC-020](../03-business-process-analysis/processes/PROC-014.md),14 scenario | [BPMN](../../diagrams/bpmn/PROC-014/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-014/as-is.svg), [PNG](../../diagrams/bpmn/PROC-014/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-014/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-014/to-be.svg), [PNG](../../diagrams/bpmn/PROC-014/to-be.png) | Cả hai30/29/2 |
| PROC-015 bán quầy | [DOC-PROC-021](../03-business-process-analysis/processes/PROC-015.md),14 scenario | [BPMN](../../diagrams/bpmn/PROC-015/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-015/as-is.svg), [PNG](../../diagrams/bpmn/PROC-015/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-015/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-015/to-be.svg), [PNG](../../diagrams/bpmn/PROC-015/to-be.png) | Cả hai27/26/2 |

Đủ6 XML/BPMNDI,12 preview (6 SVG+6 PNG),3 evidence và3 mô tả mới. Mỗi mô tả có14 nhóm Process ID/mục tiêu/actor/trigger/input/output/preconditions/main/alternative/exception/postconditions/business rules/pain points/improvements, thêm source/BO/requirement/OQ.42 scenario có ID duy nhất, **không là42 TC sản phẩm Passed**.

Shop dùng một lane tổng hợp, trách nhiệm trên task; pool nguồn bên ngoài black-box và message chỉ dữ liệu qua pool. AS-IS chưa phần mềm MODEVA, manualTask theo phiếu/Excel/trao đổi; TO-BE userTask/serviceTask theo trách nhiệm Proposed. Các đường AS-IS là cách đáp ứng thủ công khi có nguồn, không khẳng định đã có unique lock/transaction/quota engine hoặc kiểm soát mọi trường hợp thật. Tất cả `isExecutable=false`, conditionExpression diễn giải nghiệp vụ chưa là code chạy. Dời nhãn Type013 khỏi đường đi và tái xuất/kiểm trước commit A.

## GAP/cải tiến và coverage toàn Phase3

[GAP Analysis0.2](../03-business-process-analysis/GAP_ANALYSIS.md) giữ12 GAP/12 BPI canonical và nguồn/RCA, thêm ma trận đủ15 quy trình chi tiết cùng khoảng cách/rủi ro còn mở sau refinement. [PROCESS_IMPROVEMENTS](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md) DOC-PROC-022 bổ sung12 action plan cùng ID BPI: owner đề xuất, điều kiện/OQ, công việc, dependency theo phase, trade-off/kiểm soát bù và evidence/phép đo tương lai. Không nhân thành12 requirement/CR mới hoặc đổi priority. BPI vẫn Proposed/Implementation Not Started/Verification Not Run, chưa đóng GAP/OQ.

| Yêu cầu Phase3 | Hiện vật có thật / trạng thái |
|---|---|
| AS-IS/TO-BE đủ15 quy trình | [Register](../03-business-process-analysis/PROCESS_REGISTER.md) và15 mô tả có14 nhóm trường,30 BPMN và60 preview; đã kiểm tài liệu |
| RCA/GAP/BPI | [Analysis](../03-business-process-analysis/PROCESS_ANALYSIS.md)9 RCA giả thuyết; GAP12/12 BPI có trace/ma trận15 và kế hoạch hành động, chưa thực địa/hiệu quả |
| Persona/Journey | [6 proto-persona](../03-business-process-analysis/PERSONAS.md), [3 journey](../03-business-process-analysis/CUSTOMER_JOURNEY.md) giả thuyết; chưa nghiên cứu người dùng thật |
| Context/System Boundary | [Boundary](../03-business-process-analysis/SYSTEM_BOUNDARY.md), CTX-001 xem được và12 data flow; giữ nguồn/direction/process trace, không API production |
| Source/trace/handoff | JSON0.6 sinh overview/register; BO/FR/NFR/SH/PP/OQ theo nguồn cũ, [kế hoạch cải tiến](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md) nối refinement tiếp; chưa BRL/UC/AC/TC/API/Implementation/Test Result chi tiết của phase sau |

Đủ hồ sơ Phase3 nội bộ cho bước BRD/refinement tiếp theo, không là khách sign-off, khắc phục mọi khoảng cách hay qua gate code. Các review trước giữ snapshot lịch sử, không viết lại chúng thành số hiện tại.

## Kiểm chéo và fixture quan trọng

| Interface | Điều đã rà / giới hạn |
|---|---|
| Catalogue→giỏ→đơn/quầy→quota | Xem/giỏ/báo giá chưa R/quota.004/007/013/015 cùng điểm chốt đúng SKU/bản/snapshot/quota; đọc trước không bảo đảm thắng đồng thời. Core một mã với tương thích cả giảm sản phẩm; FR-041 stacking full scope cần rule, không bị bỏ |
| Giá và snapshot |400k×15%=60k, cap50k cho350k; mã khác30k cho370k, không tự320k core. Điều kiện khác giả sử đủ; minimum/fees/rounding/khôi phục còn mở. Giá catalogue mới không đè đơn cũ |
| Hủy/giao/nhận/hoàn | Request/ACK khác kết quả. Nhả R trước xuất không tăng Q; đã xuất nhận/kiểm riêng H→Q đúng phần. Quầy cũng loại trừ quyền giao/hủy, giao bất định có thể hàng đã ra shop, không nhả/giao/thu lại mù. Hoàn có trần/nguồn/quyền, không suy từ kiện trả |
| Giá/quota sau hủy/hoàn | Đề nghị hủy, hoàn phần hoặc kết quả pending không tự khôi phục đủ lượt; nguồn/gốc/bản/policy và chống lặp phải rõ. Lượt dùng không được nhân khi retry |
| COD/báo cáo | D1 giao/D3 settlement: gross350k−phí25k=net325k; không cộng gross+net thành thu675k. Refund60k D4, ca đơn hủy thu450k D2/hoàn450k D5 và nguồn online450k bất định giữ riêng; phép tính dòng tiền mock đã xác nhận325+450−60−450=265k không là doanh thu pháp định |
| Grain/kỳ/coverage | Aggregate đúng đơn/dòng hàng/giao dịch trước nối;2 dòng×2 khoản thu không nhân tổng đơn. Dòng lặp khác hai khoản thật cùng tiền. Bản as-of D3 không dùng kết quả tương lai D4/D5; missing/query lỗi khác0/tập rỗng đầy đủ. Chart/drill-down/export cùng công thức/filters/quyền |
| Ca quầy thuận lợi | Áo đen M250k không mã/không phí, cash mock300k−trả50k=áp250k. Q1/R0/A1→Q1/R1/A0→Q0/R0/A0 khi giao/xuất rõ; retry giữ kết quả. Lịch sử thay thế hủy trước giao từ1/1/0→1/0/1, không ghép cùng chiếc vừa nhả vừa xuất |
| Khách/quyền/UX | Khách quầy ẩn danh hợp lệ vẫn có tổng kiểm soát; không bịa ID để né quota theo khách/đẹp BO-006. Không reviewer mọi ca hoặc account thứ hai giả độc lập; offline chưa hứa. Giữ loading/empty/error và bước xác nhận tác động, chưa UX test |

Full scope collection/media/wishlist/review/NCC/cảnh báo/dashboard/export/stacking còn theo catalogue; notification conditional. Giữ8 trạng thái đơn gốc, mapping quầy/Completed/refund chưa baseline. Không chốt thêm TTL/hạn mức/quyền/phí/SLA/timezone/cut-off/policy, không dùng số diagram/scenario thay KPI/ROI thật.

## Kiểm tra đã chạy và kết quả

| Kiểm | Kết quả thật / phạm vi |
|---|---|
|6 XML mới qua schema | **Passed** từng cặp `check_bpmn_schema.ps1 -Process PROC-013/014/015`, System.Xml.Schema với bộ XSD cache có provenance;013 tái kiểm sau dời nhãn |
| Modeler/edit/roundtrip | **Passed** import0 warning, sửa nhãn/save/reimport được, undo nhãn/move/undo, roundtrip giữ IDs; evidence source hash khớp. Đã chạy `bpmn_editor_qa.cjs --check` toàn30 XML sau đủ bộ, không ghi lại source |
| Cấu trúc/BPMNDI | **Passed** checker toàn30: ID/ref/incoming/outgoing, đúng lane/bounds, reachability/XOR/default/conditions, message khác pool, DI đủ và orthogonal không xuyên node khác; đủ evidence/preview |
| Xem preview | Mở đủ6 PNG mới, xem lại013 sau sửa nhãn; PNG readable, SVG do Modeler xuất/Chrome render. Không là ảnh screenshot phần mềm MODEVA hoặc chứng minh mọi editor sẽ giống nhau |
|6 negative guard BPMN | **Passed** trong bộ nhớ trên013/014/015: checker từ chối target không có, message cùng pool, thiếu shape, thiếu default, lane membership lặp, evidence hash cũ. Không sửa file chuẩn |
| Coverage/số học | **Passed**15 mô tả substantive có14 trường/known req IDs,6 XML mới prefix đúng/non-executable,42 scenario riêng; tính fixture cap/COD/dòng tiền/cash-change/Q-R. Lũy kế174 scenario qua5 lượt chi tiết, chưa TC Passed |
| GAP/action checker | **Passed**7 tài liệu/15 PROC/9 RCA/12 GAP/12 BPI/12 action blocks/6 PER/3 CJ/12 DF, ma trận15 và đủ cặp/preview/mô tả;12 BPI có trace/owner/trade-off/future evidence.3 negative guard bộ nhớ từ chối thiếu mapping015, thiếu action012, PROC-016 giả; sửa regex để không nhầm DOC-PROC-022 với Process ID |
| Nguồn/trace | **Passed** nguồn ASM/Phase1/Phase2/master prompt và mô tả/BPMN001…012 không đổi so với b5c60a4;12 row overview đầu giữ nguyên. JSON0.6 chỉ bổ sung trace013…015/owner ngoại lệ đã có và tracking.80 yêu cầu/24 OQ giữ nguyên |
| Markdown/staged diff | **Passed**84 Markdown/51 business Document ID duy nhất/3815 local links và explicit anchors, UTF-8/limited secret patterns; staged diff trước commit E. Không kiểm URL ngoài hoặc bảo đảm không có mọi loại secret |
| App/engine/triển khai | **Not Run**: UI–API–DB, race/transaction/idempotency/recovery/permission/UX/performance/exporter/restore product tests, tiền/giao thật, Simulated UAT/pilot hoặc gate Phase8 |

Negative guards/coverage/số học chạy Python trực tiếp trong phiên, không test suite sản phẩm được commit. Checker chỉ hiểu cấu trúc/ràng buộc đã nêu, không tự chứng minh mọi invariant nghiệp vụ. Review cùng người soạn không independent QA/khách duyệt. [Tooling](BPMN_TOOLING.md) giữ Modeler18.33.1/Playwright1.62.1/Chrome159.0.8154.110, không chọn runtime ứng dụng. OMG XSD trực tiếp403 ở lần chuẩn bị trước, dùng bộ kèm bpmn-moddle10.4.0 có [provenance/hash](BPMN_TOOLCHAIN_PROVENANCE.json); **chưa so byte với normative tải trực tiếp**, không giả mọi editor/engine đều được kiểm.

## Git, quyết định và điểm dừng

Đã kiểm/push và đối chiếu local/remote ngay từng nhóm: A [fed4791](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/fed4791a5fba16121051526b25a7c167e02db103)013/tooling; B [89e2750](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/89e2750961611d45577d80036891c72030aeb3f8)014; C [e056e26](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/e056e2635a977030901bf7cce339f2659e5b3cc1)015; D [a68c5a1](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/a68c5a19ff82509acdb8f4fdcbf8c29332aaba9d)GAP/action plan/checker. E là review/overview/README/tiến độ/handoff sau kiểm, commit/push riêng; mã cuối tra Git log/remote để tránh tự tham chiếu. Không force/rewrite.

DEC-058 mở đúng phần,059 giữ GAP/BPI thành kế hoạch cùng ID,060 làm rõ trace overview0.6 và061 chốt hồ sơ nội bộ. Không đổi ASM/ưu tiên/requirement/headcount/policy hoặc đóng OQ.21 Proposed/59 Needs clarification,24 OQ (8 partial/16 Open/0 Closed), core400 giờ chưa xác nhận fit; WBS976–1580h trước dự phòng không là actual hoặc remaining mới.

**bước 03.06 và Phase3 đủ đầu ra/review nội bộ:**30 BPMN/60 preview/15 mô tả, overview/RCA/GAP/BPI/persona/journey/context/boundary. Đề xuất bước 04.01 khi được giao: BRD/ID conventions/MVP scope, đặc tả ít nhất10 BR và refinement catalogue theo prompt15, giữ full scope. Dừng trước bước 04.01 và trước code ứng dụng; chưa phê duyệt khách/baseline/gate Phase8 hoặc hiệu quả triển khai.
