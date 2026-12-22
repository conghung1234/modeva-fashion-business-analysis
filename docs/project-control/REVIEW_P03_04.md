# Rà soát bước 03.04 — Giữ tồn, giao hàng và hủy đơn

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-012 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phạm vi | PROC-007/008/009, AS-IS/TO-BE, mô tả/preview/evidence và handoff |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ; XSD/checker/Modeler trong Chrome và review hình |
| Trạng thái | Đủ đầu ra/review nội bộ bước 03.04; chưa toàn Phase3 hoặc gate code |

## Đầu vào, phạm vi và tính mô phỏng

Đầu phiên main sạch, local/remote cùng `00c84b43a7d2313d69f22d54dc2ffde44bc98d30`. Đã đọc prompt12/bước 03.04, trạng thái/kế hoạch/giả định, Scope, catalogue/OQ và nguồn INT/OBS/CFX/overview/interface bước 03.03 liên quan. bước 03.03 đủ đầu ra. Không thấy AGENTS.md qua kiểm tổ tiên/workspace; giữ quy ước repository. Người dùng cho phép công bố đầy đủ theo prompt và commit/push từng nhóm đã kiểm; DEC-027 vẫn hiện hành.

**Tất cả actor, dữ liệu, nguồn nghiệp vụ và tình huống là mô phỏng phục vụ học tập.** TO-BE Proposed, không khách hàng/nhân viên thật phê duyệt, carrier/tiền/giao hàng thật hoặc sản phẩm đang chạy. PR-007…009 gợi ý trong prompt ánh xạ PROC canonical cùng số theo DEC-043, không tách hai bộ ID. Shop vẫn chủ +5 nhân viên, chủ kiêm Admin cùng người.

## Đầu ra và số lượng đã rà

| Quy trình | Mô tả chi tiết | AS-IS XML / xem | TO-BE XML / xem | Node / sequence / message |
|---|---|---|---|---|
| PROC-007 kiểm/giữ/nhả | [DOC-PROC-013](../03-business-process-analysis/processes/PROC-007.md) | [BPMN](../../diagrams/bpmn/PROC-007/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-007/as-is.svg), [PNG](../../diagrams/bpmn/PROC-007/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-007/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-007/to-be.svg), [PNG](../../diagrams/bpmn/PROC-007/to-be.png) | 26/25/2 và36/35/2 |
| PROC-008 đóng gói/giao | [DOC-PROC-014](../03-business-process-analysis/processes/PROC-008.md) | [BPMN](../../diagrams/bpmn/PROC-008/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-008/as-is.svg), [PNG](../../diagrams/bpmn/PROC-008/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-008/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-008/to-be.svg), [PNG](../../diagrams/bpmn/PROC-008/to-be.png) | 20/19/4 và41/41/4 |
| PROC-009 hủy | [DOC-PROC-015](../03-business-process-analysis/processes/PROC-009.md) | [BPMN](../../diagrams/bpmn/PROC-009/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-009/as-is.svg), [PNG](../../diagrams/bpmn/PROC-009/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-009/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-009/to-be.svg), [PNG](../../diagrams/bpmn/PROC-009/to-be.png) | 20/21/4 và43/44/4 |

Tổng lượt6 XML/BPMNDI,6 SVG/6 PNG,3 mô tả đủ14 nhóm trường,38 tình huống (12/12/14);186 flow node/185 sequence/20 message,16 pool/13 lane. Cặp007 có2 pool;008/009 có3 pool gồm carrier mock black-box. Đúng một process nội bộ/file, start/end/task/XOR/default/điều kiện/ngoại lệ và DI có thật; không flowchart đổi đuôi. Message là dữ liệu giữa participant, không hàng/tiền vật lý; lane nội bộ không nối nhau bằng message.

Editor evidence theo cặp: [007](../../diagrams/bpmn/PROC-007/editor-validation.json), [008](../../diagrams/bpmn/PROC-008/editor-validation.json), [009](../../diagrams/bpmn/PROC-009/editor-validation.json). Công cụ [bootstrap bước 03.04](../../scripts/build_bpmn_p03_04.py) tái sử dụng Model tài liệu, bảo vệ file sẵn có, không UI/API/database hoặc workflow engine.

## Đối chiếu nghiệp vụ và các điểm đồng bộ

- **SKU cuối và loại lượng:** tra/giỏ chưa giữ. Khi cam kết tại PROC-004, phải kiểm/dành SKU/snapshot/quota nhất quán tại lúc ghi, không dựa query trước đó hoặc ưu tiên quầy tùy ý. Q/R/A chỉ mô hình lượng trước xuất; hàng chờ kiểm/đang về không tự sẵn bán. Nguồn lệch cần kiểm/điều chỉnh có căn cứ, không sửa tổng cho khớp lời hứa.
- **Nhả khác xuất/nhận lại:** nhả R còn giữ/chưa xuất không tăng Q. Bàn giao đủ căn cứ xuất Q và kết thúc R tương ứng một lần, A không tăng. Hàng đã xuất về phải nhận/kiểm/phân loại; không release phần đã xuất rồi nhập lại hai lần. Ví dụ1/0/1→1/1/0; nhánh hủy trước giao→1/0/1, nhánh xuất thay thế→0/0/0; về chờ kiểm không A1. Ca nhận về2/đạt1/chờ kiểm1 chỉ cho phần đạt1 chuyển sẵn bán khi đủ điều kiện.
- **Phiếu/bàn giao:** soạn theo bản hiệu lực, sau đóng gói rà lại bản/quyền/cam kết/tiền/hủy. Quyền bàn giao và quyền hủy không được tạo hai tác động trái nhau; khi đang thực hiện/chưa rõ, có thể kiện đã ra shop dù Shipping chưa ghi. Giữ tham chiếu/việc kiểm để không nhả/giao lại mù. Đây là invariant nghiệp vụ, chưa chọn cơ chế khóa hoặc chứng minh transaction chạy.
- **Giao lỗi/tranh lệch:** ghi lý do và phương án có căn cứ/ý khách, không tự đặt số lần giao/SLA. Callback hàng về chưa chứng minh đã nhận/đạt. Nguồn báo giao trái khách hoặc đến muộn phải giữ nguồn/người kiểm, không lấy bản mới nhất luôn đúng hoặc xóa một phía. Giao/COD khác kỳ giữ riêng mốc/nguồn và tiền.
- **Hủy theo mốc:** sai quyền/điều kiện phải từ chối hoặc bổ sung có record. Trước giao chỉ hủy/nhả đúng phần khi đủ căn cứ tại lúc ghi; sau giao nhận đề nghị/tra chặn một lần, ACK không bằng chặn/hoàn/hủy xong. Không chặn được đi hậu mãi theo điều kiện. Rút đề nghị không xóa dấu vết hoặc tự đảo kết quả đã áp. Trạng thái hủy đã ghi vẫn có thể còn nghĩa vụ nhận/kiểm/tiền riêng.
- **Bộ trạng thái/policy:** vẫn8 trạng thái đơn gốc; mapping Shipping/Delivered/Cancelled trong mô hình là Proposed theo điều kiện. Đang bàn giao/chờ chặn/chờ nhận kiểm/tranh lệch là việc/nguồn, không tự trạng thái đơn thứ9. COD chưa thu đã được xác minh không có khoản thu để hoàn; tiền chưa rõ không tự gán0; thu đến muộn không tự phục hồi đơn/giữ/hoàn. Notification FR-039 vẫn Conditional design, giao quầy PROC-015 không ép chuyến carrier.

Nguồn chính: [OBS-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [OBS-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004), [INT-004/03](../02-requirement-elicitation/interviews/INT-004.md#ans-004-03), [INT-004/04](../02-requirement-elicitation/interviews/INT-004.md#ans-004-04), [INT-004/11](../02-requirement-elicitation/interviews/INT-004.md#ans-004-11), [INT-004/12](../02-requirement-elicitation/interviews/INT-004.md#ans-004-12), [INT-005/11](../02-requirement-elicitation/interviews/INT-005.md#ans-005-11), [CFX-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [CFX-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002). Đây là nguồn mô phỏng đã có, không phát hiện vận hành hay source doanh nghiệp mới.

## Kiểm tra thực hiện và giới hạn

| Kiểm | Kết quả / phạm vi |
|---|---|
| Schema sáu XML mới | Passed từng cặp bằng `check_bpmn_schema.ps1 -Process PROC-00x`, System.Xml.Schema/bộ XSD cache có provenance |
| Cấu trúc / DI / tuyến | Passed checker: ID/reference/incoming/outgoing khớp, mỗi flow node đúng một lane/trong bounds, reachable từ start/tới end, XOR/default/condition, message khác pool, đủ shape/edge và đường không xuyên node khác |
| Modeler | Passed bpmn-js18.33.1 local qua Playwright1.62.1/Chrome159.0.8154.110: import0 warning, sửa nhãn/save/import Modeler khác đọc lại đúng, undo; move10px/undo; roundtrip giữ ID/0 warning, không sửa nguồn chuẩn; --check tái kiểm toàn18 XML đã có |
| Preview / review hình | SVG Modeler xuất, Chrome render PNG; đã mở6 hình. Trong draft sửa route qua end event007/008, nhánh trùng/counterflow và label cắt đường/lane008/009; sau sửa kiểm lại đúng cặp. Sơ đồ rộng dùng SVG/zoom để đọc, không bảo đảm mọi viewer giống nhau |
| Kiểm độc lập | Passed Python trực tiếp trên3 mô tả/6 XML/12 preview:14 trường,38 scenario, known requirement IDs, số node/flow/pool/lane và số học lượng theo lịch sử thay thế tách biệt. Không gọi số học này là stock engine test |
| Negative guard | Passed6 lỗi chèn trong bộ nhớ trên009 TO-BE: target hỏng, message cùng participant, thiếu DI, thiếu default, lane member trùng, hash evidence cũ đều bị từ chối; không sửa hiện vật chuẩn |
| Nguồn nền | Passed so với00c84b4: ASM/Phase1/Phase2/master prompt và hiện vật BPMN001…006 không đổi.80 yêu cầu vẫn21 Proposed/59 Needs clarification;24 OQ vẫn8 partial/16 Open/0 Closed |
| Register / trace / liên kết | JSON0.4 sinh/kiểm register/analysis, trace các ID/nguồn có sẵn; checker overview15 PROC/41 FR và các tài liệu liên quan. Passed checker trên75 Markdown/44 business Document ID duy nhất, local links/explicit anchors/UTF-8/limited secret patterns; staged diff check khi chốt |
| App / engine / UAT / gate | **Not Run**: không UI/API/database, race/idempotency/permission product tests, carrier/tiền/giao thật, token execution, Simulated UAT/pilot hoặc gate Phase8 |

Các kiểm đếm/negative guard thực hiện trực tiếp trong phiên bằng Python, không là test suite sản phẩm đã tồn tại. Bộ kiểm chỉ hiểu cấu trúc/ràng buộc cụ thể, không tự chứng minh mọi invariant nghiệp vụ hay không có lỗi. Review cùng người soạn không là independent QA/khách sign-off;38 scenario của lượt và93 lũy kế không tự là TC Passed.

[Tooling](BPMN_TOOLING.md)/[provenance](BPMN_TOOLCHAIN_PROVENANCE.json) giữ pin/cache bước 03.02. OMG XSD trực tiếp trả403 ở bước chuẩn bị trước, dùng bộ kèm bpmn-moddle10.4.0 có nguồn/hash; **chưa đối chiếu byte-identical với bản normative tải trực tiếp**. Lượt này không tải bản OMG mới hoặc đổi runtime ứng dụng. Passed dựa bộ XSD đã nêu cộng Modeler, không mọi editor tương thích hoặc quy trình đã thực thi.

## Tracking, Git và điểm dừng

[Register](../03-business-process-analysis/PROCESS_REGISTER.md)/[Analysis](../03-business-process-analysis/PROCESS_ANALYSIS.md) version0.4 cập nhật tracking001…009 và trace007…009 theo CFX/INT/OBS có sẵn: quyền/mốc/giá-quota tại cam kết, xuất/nhả/nhận, hủy/bàn giao/nguồn tiền và owner ngoại lệ. Chỉ làm rõ truy xuất, không thêm requirement/headcount hoặc chốt TTL/quyền/điều kiện hủy/refund/SLA/OQ. Review cũ được giữ như snapshot lịch sử.

Đã push từng nhóm và đối chiếu local/remote: A [ee23a8b](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/ee23a8b6838071100778d2a14061d7e9d5e652f6), B [9e0bad3](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/9e0bad3f62bf8fb9e0f62ea7eaea103c197d6362), C [a7db4f3](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/a7db4f3d662b9914b77bbe363f5ce3bc84cdc755). Nhóm D review/tracking/README/tiến độ được commit riêng sau kiểm; mã cuối tra Git log/remote sau push để tránh tự tham chiếu, không force/rewrite.

bước 03.04 đủ đầu ra/review nội bộ; lũy kế18/30 BPMN,36 preview,9/15 mô tả chi tiết và93 scenario của ba lượt. Không là % effort/hiệu quả. Còn PROC-010…015 Planned, chưa hoàn thành toàn Phase3. bước 03.05 khi được giao chỉ đổi trả/hoàn, nhập kho và quản lý sản phẩm; đặc biệt nhận/kiểm, hết size thay và SKU trùng phải nối đúng interface hiện tại. Dừng trước bước 03.05 và code ứng dụng.
