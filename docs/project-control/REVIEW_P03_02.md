# Rà soát bước 03.02 — BPMN ba quy trình đầu

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-010 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phạm vi | PROC-001…003, AS-IS/TO-BE, mô tả/preview/evidence và tracking |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ; XSD/checker, bpmn-js Modeler trong Chrome, review PNG |
| Trạng thái | Đủ đầu ra/review nội bộ bước 03.02; Phase3/BPMN còn phần sau, chưa gate code |

## Đầu vào, ID và phạm vi

Git đầu phiên sạch, main local/remote cùng `9504bdd903a9a47720f2b12e5af880c5f64d442d`. Đã đọc prompt bước 03.02, bộ bước 03.01/nguồn Phase2/Scope và các file quản lý. Không tìm thấy AGENTS.md áp dụng ở repository/cha/đầu ra đã kiểm. Người dùng yêu cầu công bố đủ mô phỏng và commit/push từng nhóm đã kiểm, không đợi hết lượt.

PR-001…003 trong tên gợi ý prompt ánh xạ1:1 PROC-001…003 canonical theo DEC-043; giữ cùng ba nghiệp vụ, không tạo hai bộ ID. AS-IS của account/giỏ là cách xử lý nhận diện/ghi món thủ công vì website số chưa có. **Tất cả nghiệp vụ/tình huống là mô phỏng học tập**, TO-BE Proposed, không khách hàng thật/đã xác nhận policy hoặc ứng dụng đang chạy.

## Hiện vật và quy mô đã kiểm

| Quy trình | Mô tả chi tiết | AS-IS XML / preview | TO-BE XML / preview | Flow node / sequence / message |
|---|---|---|---|---|
| PROC-001 Đăng ký/đăng nhập | [PROC-001.md](../03-business-process-analysis/processes/PROC-001.md) | [BPMN](../../diagrams/bpmn/PROC-001/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-001/as-is.svg), [PNG](../../diagrams/bpmn/PROC-001/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-001/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-001/to-be.svg), [PNG](../../diagrams/bpmn/PROC-001/to-be.png) | AS-IS11/11/2; TO-BE25/27/2 |
| PROC-002 Tìm/chọn sản phẩm | [PROC-002.md](../03-business-process-analysis/processes/PROC-002.md) | [BPMN](../../diagrams/bpmn/PROC-002/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-002/as-is.svg), [PNG](../../diagrams/bpmn/PROC-002/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-002/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-002/to-be.svg), [PNG](../../diagrams/bpmn/PROC-002/to-be.png) | AS-IS11/11/2; TO-BE22/22/2 |
| PROC-003 Quản lý giỏ | [PROC-003.md](../03-business-process-analysis/processes/PROC-003.md) | [BPMN](../../diagrams/bpmn/PROC-003/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-003/as-is.svg), [PNG](../../diagrams/bpmn/PROC-003/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-003/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-003/to-be.svg), [PNG](../../diagrams/bpmn/PROC-003/to-be.png) | AS-IS12/12/2; TO-BE26/27/2 |

Tổng6 `.bpmn`,6 SVG,6 PNG,3 mô tả và3 editor evidence;107 flow node/110 sequence flow/12 message flow. Mỗi file có collaboration2 pool, process nội bộ/lane, start/end, task, XOR/điều kiện/nhánh mặc định, ngoại lệ/alternative và BPMNDI. Pool người yêu cầu black-box; message flow ở biên participant tổng hợp trao đổi, không sequence qua pool. Không là flowchart/context/Mermaid đổi đuôi.

Evidence từng cặp: [PROC-001](../../diagrams/bpmn/PROC-001/editor-validation.json), [PROC-002](../../diagrams/bpmn/PROC-002/editor-validation.json), [PROC-003](../../diagrams/bpmn/PROC-003/editor-validation.json). Ghi tool/browser, hash XML và probe thực tế; không chữ ký/giả lịch sử vận hành.

## Công cụ và nguồn XSD

[BPMN Tooling](BPMN_TOOLING.md), [manifest](../../scripts/bpmn-toolchain.json) và [provenance tải thực tế](BPMN_TOOLCHAIN_PROVENANCE.json) ghi nguồn/cách chạy. Bpmn-js Modeler18.33.1, Playwright1.62.1 và Chrome159.0.8154.110 có sẵn đã được dùng local; không chọn runtime/framework cho ứng dụng MODEVA. JS/CSS/license/XSD ở cache ngoài repo; không gửi XML nghiệp vụ lên dịch vụ editor ngoài.

Tham chiếu chuẩn [OMG BPMN2.0.2](https://www.omg.org/spec/BPMN/2.0.2/About-BPMN/). Download XSD trực tiếp OMG trả HTTP403; dùng bộ BPMN XSD kèm bpmn-moddle10.4.0 từ npm ghim URL. **Chưa đối chiếu byte-identical với bản normative tải trực tiếp**, không gọi kết quả là đã kiểm một nguồn khác. Modeler import/edit/save/reimport hỗ trợ kiểm tương thích bổ sung, không thay review ngữ nghĩa. Cách dùng Modeler theo [hướng dẫn chính thức](https://bpmn.io/toolkit/bpmn-js/walkthrough/).

## Kiểm tra đã chạy

| Kiểm tra | Kết quả / evidence |
|---|---|
| XSD sáu XML | Passed: `./scripts/check_bpmn_schema.ps1` dùng System.Xml.Schema trên bộ XSD đã nêu; đã sửa thứ tự child theo schema trong draft trước công bố |
| Reference/control/message | Passed: `python -X utf8 scripts/check_bpmn_documents.py`; ID không trùng, source/target/incoming/outgoing khớp, sequence trong process, message khác pool; mọi node reachable từ start và có đường tới end |
| Lane/XOR/DI | Passed: mỗi flow node đúng một lane và nằm trong bounds; gateway phân nhánh có default/condition/name; đủ shape/edge/label/waypoint, route orthogonal, không cạnh đi xuyên flow node không liên quan |
| Mở bằng editor | Passed: `node scripts/bpmn_editor_qa.cjs --check` và các lần `--process ... --write`; cả6 file nhập bằng Modeler0 warning, có phần tử đồ họa hiển thị |
| Chỉnh sửa/save/roundtrip | Passed: đổi nhãn task, save XML, import bản đã đổi vào Modeler khác và đọc lại nhãn; undo trả nhãn cũ; move10px/undo trả vị trí; save/reimport giữ ID và0 warning. Đây là API Modeler chạy thật trong Chrome headless, không giả thao tác tay của khách |
| Source/preview/evidence | Passed: probes không sửa file chuẩn; XML hash khớp evidence, SVG do Modeler xuất/PNG do Chrome render. Checker mặc định yêu cầu evidence và đủ preview; structural-only không được dùng để kết luận đã kiểm editor |
| Review6 hình | Đã mở PNG của6 biến thể. Sửa trong draft: bỏ nhãn message/envelope lặp, dời data association khỏi control flow, dời label gần loop/lane, tách nhánh default khỏi đường chọn và giữ route tránh task. Bản cuối không thấy chữ bị cắt/chồng task hoặc đường xuyên task; SVG phóng to để đọc sơ đồ rộng |
| Mô tả nghiệp vụ | Passed qua rà/kiểm: ba tài liệu đủ14 nhóm trường của Phase3, main/alternative/exception/postcondition/rule notes/PP/improvement/source/BO/req/OQ;21 scenario mô hình không được đếm TC/AC/BRL đã baseline |
| Kiểm độc lập/negative guard | Passed: kiểm đếm XML/preview/tài liệu và dữ liệu ví dụ riêng; thử trong bộ nhớ reference hỏng, message cùng pool, thiếu DI, thiếu default, lane trùng và evidence cũ, cả6 bị checker từ chối |
| Giữ nguồn nền | Passed: ASM/BO/catalogue/MoSCoW/OQ không đổi;80 requirement (21 Proposed/59 Needs clarification),24 OQ (8 partial/16 Open/0 Closed) vẫn giữ. Overview PROC-001 chỉ làm rõ actor bán hàng/nguồn/NFR-009 theo chi tiết, không thêm người hoặc thay scope |
| Link/ID/encoding/public | Passed: checker tài liệu trên67 Markdown/38 business Document ID duy nhất, link/anchor tồn tại, không anchor trùng/replacement character; mẫu secret phổ biến quét cả XML/SVG/JS/PS và staged diff check không phát hiện lỗi trong phạm vi kiểm |
| App/workflow execution/UAT/gate | **Not Run**: không có ứng dụng hoặc process engine thực thi, không kiểm chức năng login/search/cart, không bảo mật/pilot thật hoặc phê duyệt của khách |

Các kiểm negative/đếm độc lập thực hiện trực tiếp bằng Python trong phiên, không sửa file nguồn. Modeler probes đánh giá khả năng chỉnh sửa tài liệu, không chứng minh thuật toán quyền/retry/concurrency đã được triển khai. Checker không hiểu hết nghĩa business; review cùng người soạn không là independent QA hoặc bảo đảm mọi editor/viewer tương thích.

## Rà tình huống và quyết định cần giữ

- **PROC-001:** AS-IS nhận diện qua trao đổi/phiếu, không login MODEVA. TO-BE tách đăng ký/login/logout; chỉ báo xong khi lưu/phiên/kết quả được xác nhận. Tên/số dùng chung không tự gộp hồ sơ; đăng ký không tự quyền nhân viên. OQ-006/018 và cơ chế kỹ thuật chưa chốt.
- **PROC-002:** ca tư vấn đủ thông tin không bị ép đi qua kho. TO-BE kiểm tiêu chí, nguồn query chưa rõ khác kết quả rỗng, vòng xem tiếp/dừng, kiểm SKU lại trước trả lựa chọn. Xem/chọn chưa giữ, không hứa hàng đang về/chờ kiểm; guide/asset còn OQ-017.
- **PROC-003:** AS-IS nháp món, chưa giỏ số. TO-BE không giữ/nhả/thu/chiếm quota từ giỏ; kết quả sau mutation chưa rõ có thể đã áp dụng, phải tra thay cộng mù. Xóa hết cho tổng tiền hàng0 nhưng không giao dịch0đ; kiểm đủ trước handoff PROC-004 và checkout phải kiểm lại giá/tồn/thông tin.
- **Số minh họa:**250.000đ×1=250.000đ,×2=500.000đ, xóa hết0 tiền hàng; chỉ fixture, chưa thu. Không đặt ngưỡng số món/TTL/quyền/phí/làm tròn/số lần thử để giả policy đủ.
- **Phạm vi đầy đủ:** FR-033/034/038 vẫn trưng bày/wishlist/review bổ trợ sau core, không cắt khỏi prompt. Chưa triển khai đặt hàng/giữ tồn/thanh toán chi tiết của phần sau chỉ vì có handoff.

Rule note `PROC-xxx-Rnn` là nội dung đề xuất cục bộ, không BRL toàn cục hoặc cộng vào số lượng Phase4. ConditionExpression human-readable, `isExecutable=false`; không có BPMN token execution test. Cảm xúc/persona/nguồn survey vẫn giả thuyết/mô phỏng, không actual.

## Coverage và điểm dừng

bước 03.02 đủ ba quy trình đầu, mỗi quy trình có AS-IS/TO-BE chuẩn XML/BPMNDI/preview và mô tả. Lũy kế6/30 file BPMN,3/15 mô tả chi tiết của Phase3; số hiện vật không là % effort hoặc hiệu quả. Còn PROC-004…015 ở các phần sau; bước 03.03 chỉ PROC-004/005/006 khi được giao.

[Register](../03-business-process-analysis/PROCESS_REGISTER.md) cập nhật tracking sau bước 03.02; nguồn overview phiên bản0.2 làm rõ actor/trace PROC-001. Không sửa review lịch sử bước 03.01 thành đã có BPMN lúc đó. Catalogue/24 OQ không đóng hoặc Approved chỉ nhờ bộ hình; gate Phase8 chưa thực hiện và chưa code.

## Git và kết luận

Đã push từng nhóm và đối chiếu local/remote: A [4355583](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/4355583ee8e4f4e95fe8018c52cdfda000841686), B [1100ea9](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/1100ea9364e03f88a74e1e885ba7bf40dd7556a4), C [5b65a6e](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/5b65a6e693fd707d9096d5bf2175bcc8ea4e29a2). Nhóm D review/tracking/README/tiến độ commit sau kiểm; mã cuối tra Git log/remote sau push để tránh tự tham chiếu.

Đủ đầu ra/review nội bộ bước 03.02; không có blocker tài liệu để đề xuất bước 03.03 khi được giao. Giữ nguyên giới hạn nguồn XSD/renderer, policy/OQ và sản phẩm Not Run. Dừng ở đây, chưa bước 03.03 hoặc lập trình ứng dụng.
