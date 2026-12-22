# Rà soát bước 03.03 — Đặt hàng, thanh toán và xác nhận

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-011 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phạm vi | PROC-004/005/006, AS-IS/TO-BE và trace/handoff/tracking |
| Loại review | Review nội bộ cùng người soạn có AI hỗ trợ, checker/XSD và bpmn-js Modeler thật trong Chrome |
| Trạng thái | Đủ đầu ra/review nội bộ bước 03.03; chưa hoàn tất toàn Phase3 hoặc qua gate code |

## Phạm vi, đầu vào và mô phỏng

Đầu phiên main sạch, local/remote cùng `4565a0bd63ab290613c4d8b3409ecbb7d9cc27f0`. Đã đọc prompt11/bước 03.03, trạng thái/giả định/kế hoạch và các nguồn Scope/catalogue/OQ/CFX/OBS/WSD/phân tích liên quan. bước 03.02 đủ đầu ra. Không tìm thấy AGENTS.md áp dụng trong các thư mục đã kiểm; giữ quy ước repository và quyền công bố đầy đủ DEC-027. Người dùng cho phép commit/push từng nhóm đã kiểm, không đợi hết lượt.

**Mọi doanh nghiệp/actor/dữ liệu/tình huống là mô phỏng phục vụ học tập; TO-BE Proposed.** Không giao dịch thật, không phê duyệt/nghiệm thu khách thật hoặc sản phẩm đang chạy. PR-004…006 tên gợi ý prompt ánh xạ PROC-004…006 canonical, cùng nghiệp vụ theo DEC-043; không tạo hai bộ tài liệu. Không thêm headcount, vẫn chủ +5 nhân viên và chủ kiêm Admin cùng người.

## Đầu ra đã rà

| Quy trình | Mô tả | AS-IS XML / xem | TO-BE XML / xem | Node / sequence / message |
|---|---|---|---|---|
| PROC-004 đặt hàng | [DOC-PROC-010](../03-business-process-analysis/processes/PROC-004.md) | [BPMN](../../diagrams/bpmn/PROC-004/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-004/as-is.svg), [PNG](../../diagrams/bpmn/PROC-004/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-004/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-004/to-be.svg), [PNG](../../diagrams/bpmn/PROC-004/to-be.png) | 22/21/2 và25/24/2 |
| PROC-005 thanh toán | [DOC-PROC-011](../03-business-process-analysis/processes/PROC-005.md) | [BPMN](../../diagrams/bpmn/PROC-005/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-005/as-is.svg), [PNG](../../diagrams/bpmn/PROC-005/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-005/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-005/to-be.svg), [PNG](../../diagrams/bpmn/PROC-005/to-be.png) | 20/21/4 và33/35/4 |
| PROC-006 xác nhận | [DOC-PROC-012](../03-business-process-analysis/processes/PROC-006.md) | [BPMN](../../diagrams/bpmn/PROC-006/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-006/as-is.svg), [PNG](../../diagrams/bpmn/PROC-006/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-006/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-006/to-be.svg), [PNG](../../diagrams/bpmn/PROC-006/to-be.png) | 17/16/2 và34/34/2 |

Tổng lượt:6 XML có BPMNDI,6 SVG/6 PNG,3 mô tả đủ14 nhóm trường,34 tình huống (10/12/12),151 flow node/151 sequence/16 message. Cặp thanh toán có3 pool, các cặp còn lại2 pool; tổng14 pool và12 lane. Nguồn thu/COD mock là black-box, kho/ORD cùng shop dùng lane/sequence. Message flow ở biên participant tổng hợp trao đổi, không giả token xuyên pool hoặc cam kết tích hợp thật. Start/end/task/XOR/điều kiện/default/alternative/exception có trong từng sơ đồ, không flowchart đổi đuôi.

Editor evidence theo cặp: [004](../../diagrams/bpmn/PROC-004/editor-validation.json), [005](../../diagrams/bpmn/PROC-005/editor-validation.json), [006](../../diagrams/bpmn/PROC-006/editor-validation.json). Ghi hash nguồn, tool version/probes/preview, không có local path hoặc secret. Công cụ mới [bootstrap bước 03.03](../../scripts/build_bpmn_p03_03.py) chỉ tạo tài liệu và bảo vệ file có sẵn; không source ứng dụng.

## Các điểm nghiệp vụ đã đối chiếu

- **Đặt hàng:** đối chiếu gửi lại theo cùng ý định/tham chiếu, không tự gộp theo số dùng chung. Trình bản mua/tổng/phương thức và nhận đồng ý còn hiệu lực; thay giá/địa chỉ cần bản mới. Mốc tạo đơn/snapshot + cam kết SKU/quota nếu có là ranh giới nhất quán, kiểm lại tại lúc ghi, không lấy query giỏ làm bảo đảm đồng thời. Interface PROC-007 được nêu rõ, chưa vẽ chi tiết phần sau. Từ chối biết chắc khác cập nhật còn chưa rõ; cả request không thành vẫn giữ nguồn.
- **Thanh toán:** quầy/COD/online mock tách nghĩa vụ/khoản thu/ghi nhận nội bộ. Ảnh/return page không tự chứng minh đã thu. Nhận lặp cùng khoản không tăng tác động, hai khoản thật khác nhau không bị bỏ vì cùng số/đơn. Nguồn đã thu nhưng ghi nội bộ chưa rõ phải tra; không yêu cầu trả thêm mù. COD giữ lịch sử thu đã có khi nguồn mới chưa rõ. Thu muộn/hết giữ/đơn không phù hợp vẫn giữ dấu vết tiền, tra khả năng cấp và chuyển nghĩa vụ xử lý/hoàn mock theo policy chưa chốt.
- **Xác nhận:** check bản/quyền/khách/điều kiện tiền/cam kết tại lúc ghi; gửi lại không giữ thêm. Sửa phải đúng field × mốc × tác động, trước/sau/lý do/căn cứ đồng ý/xét còn hiệu lực theo bản; không áp v3 cho v4. Thiếu người xét hợp lệ thì chờ, không đổi account cùng người giả độc lập. Sau sửa quay rà toàn bộ. Confirmed đã biết nhưng bàn giao chưa rõ phải giữ việc chờ, không xác nhận lại/lập phiếu soạn trùng.
- **Trạng thái:** giữ8 trạng thái đơn gốc, không thêm Payment pending/Chờ duyệt thành trạng thái thứ9. Pending lúc tạo/Confirmed lúc đủ điều kiện chỉ là mapping Proposed để thảo luận; chưa state machine baseline. Đơn, thu, tồn, giao và tác vụ chờ khác nhau. COD có thể nhận xử lý khi tiền về còn chờ theo điều kiện; không bắt trả trước cho mọi nhánh. Không tự Cancelled/Completed, nhả tồn, thu/hoàn vì dừng màn hình hoặc thất bại tiền.
- **Ví dụ số:**400.000đ−min(15%×400.000đ,50.000đ)+phí fixture30.000đ=380.000đ; không phí ship policy thật. COD350.000đ−phí25.000đ=325.000đ, ngày logic giao D1/đối soát D3 giữ riêng; không suy doanh thu kế toán hoặc tiền thiếu. Tất cả chỉ dữ liệu dựng, không benchmark/actual.

Nguồn tiêu biểu: [OBS-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002), [OBS-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [OBS-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [INT-005/05](../02-requirement-elicitation/interviews/INT-005.md#ans-005-05), [INT-005/10](../02-requirement-elicitation/interviews/INT-005.md#ans-005-10), [CFX-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [CFX-003](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [WSD-003](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-003). Survey chỉ tổng hợp trải nghiệm giả lập, không chứng minh lỗi gateway hoặc hiệu quả kiểm soát.

## Kiểm tra đã thực hiện và giới hạn

| Kiểm | Kết quả / phạm vi |
|---|---|
| XSD sáu XML mới | Passed từng cặp qua `check_bpmn_schema.ps1 -Process PROC-00x`, System.Xml.Schema, bộ XSD cache có provenance |
| Reference / lanes / gateway / DI | Passed `check_bpmn_documents.py`: ID/reference/incoming/outgoing khớp, mỗi flow node một lane/nằm trong bounds, từ start tới được mọi node/có đường tới end, default/condition đầy đủ, message khác pool, đủ shape/edge/waypoint và route không xuyên task không liên quan |
| Mở/chỉnh sửa BPMN | Passed bpmn-js Modeler18.33.1 trong Chrome159.0.8154.110 qua Playwright1.62.1; cả6 import0 warning, sửa nhãn/save/reimport thật sang Modeler khác rồi đọc lại, undo trả nhãn; move10px/undo, roundtrip giữ ID/0 warning |
| Source / preview / hình | XML chuẩn không bị editor probe sửa; hash khớp evidence. SVG do Modeler xuất, Chrome render PNG; đã mở cả6 hình. Sửa route/nhãn trước công bố: nhánh gateway trùng incoming/outgoing004, nhãn sát lane/đường005, loop xuyên Pending và nhãn cắt đường006 |
| Đếm /14 trường / trace | Passed kiểm Python riêng trên3 mô tả/6 XML/12 preview,34 scenario, requirement ID có trong CSV, số node/flow/pool và ví dụ tiền. Các tình huống chưa được đếm TC/AC hoặc run sản phẩm |
| Negative guard | Passed6 lỗi chèn trong bộ nhớ trên mô hình3 pool005: target hỏng, message cùng participant, thiếu DI shape, thiếu default, lane member trùng, evidence hash cũ đều bị từ chối. Không sửa file chuẩn |
| Nguồn nền / trước lượt | ASM/Phase1/Phase2 và hiện vật PROC-001…003 không đổi so với4565a0b. Catalogue80 dòng vẫn21 Proposed/59 Needs clarification,24 OQ vẫn8 partial/16 Open/0 Closed; không dùng mô hình để đóng vấn đề |
| Tái kiểm công cụ dùng chung | Modeler `--check` trên các cặp đã có; Python checker chấp nhận2/3 pool với một process nội bộ, kiểm toàn bộ tập001…006; bản register/analysis khớp JSON và trace overview vẫn đủ15 PROC/41 FR |
| Link / encoding / ID / public | Passed checker trên71 Markdown/41 business Document ID duy nhất, local links/explicit anchors/UTF-8/replacement character và limited secret patterns; staged diff check trước commit. Số link cuối theo console khi chốt, không là kiểm mọi secret hoặc external URL |
| App / workflow engine / UAT / gate | **Not Run**: không UI/API/database, giao dịch thật, token execution, concurrency/idempotency/permission product tests, Simulated UAT/pilot hoặc gate Phase8 |

Nguồn công cụ/giới hạn tại [BPMN Tooling](BPMN_TOOLING.md), [provenance](BPMN_TOOLCHAIN_PROVENANCE.json), giữ nguyên cache/pin đã dùng bước 03.02. OMG XSD trực tiếp trảHTTP403 ở bước chuẩn bị trước; dùng bộ kèm bpmn-moddle10.4.0 ghim nguồn, **chưa đối chiếu byte-identical với bản normative tải trực tiếp**. Không tải/kiểm một bản OMG mới trong lượt này. Passed là theo bộ XSD đã nêu cộng kiểm tương thích Modeler, không mọi editor tương thích hoặc nghiệp vụ tự đúng.

Review cùng người soạn có AI hỗ trợ không là independent QA/khách sign-off. Checker chỉ kiểm cấu trúc/trace cụ thể, không hiểu hết business. BPMN `isExecutable=false`, điều kiện diễn giải và scenario chỉ expected nghiệp vụ; không nói exactly-once/atomicity/quyền đã triển khai vì mô hình có tên task đó.

## Tracking, quyết định và Git

[Register](../03-business-process-analysis/PROCESS_REGISTER.md) và [Analysis](../03-business-process-analysis/PROCESS_ANALYSIS.md) cập nhật version0.3 từ JSON: PROC-004 làm rõ actor kho/quản lý và trace giá/quota/kiểm đồng thời; PROC-005 làm rõ nguồn COD/owner ngoại lệ, các ràng buộc/nguồn khi muộn; PROC-006 làm rõ owner ngoại lệ/kiểm tồn/tiền/version/nhận lại. Chỉ bổ sung truy xuất tới ID/nguồn có sẵn, không thêm người/yêu cầu hoặc sửa baseline/OQ. Không sửa review lịch sử bước 03.02 thành đã có các sơ đồ lúc đó.

Đã commit/push riêng và đối chiếu local/remote sau mỗi nhóm: A [cd39ffd](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/cd39ffd65b25199a1d697a3ae98545505c81b6f9), B [2b57989](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/2b5798906b5ad6ee065d0990eeb8c051dc17a214), C [349f5d7](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/349f5d763830295599c2094bad674741310b8b42). Nhóm D review/tracking/README/tiến độ commit riêng sau kiểm, mã cuối tra Git log/remote sau push để tránh tự tham chiếu; không force hoặc rewrite.

Đủ đầu ra/review nội bộ **bước 03.03**; lũy kế12/30 BPMN,24 preview và6/15 mô tả chi tiết (55 scenario của hai lượt), không là % effort/hiệu quả. PROC-007…015 còn Planned. bước 03.04 khi được giao chỉ kiểm/giữ tồn, đóng gói/giao và hủy; không tự chuyển phần hoặc code trong lượt này. TTL/quyền/state matrix/nguồn đo/công thức/refund và24 OQ chưa được chốt bởi các hình.
