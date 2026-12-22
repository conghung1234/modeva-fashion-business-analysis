# PROC-003 — Quản lý giỏ và tổng dự kiến

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-009 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 03.02 |
| Process ID / alias | PROC-003 / PR-003 theo tên gợi ý prompt |
| Trạng thái | AS-IS nháp thủ công mô phỏng / TO-BE Proposed; chưa giỏ hàng hoặc checkout thật |

## Mục tiêu và actor

**Mô phỏng phục vụ học tập.** Giữ đúng tập lựa chọn/SKU/số lượng và tổng dự kiến khi khách thêm/sửa/xóa, phân biệt giỏ với đơn/cam kết tồn. AS-IS không có giỏ số MODEVA: nhân viên gom món qua trao đổi/phiếu, không bịa thao tác website. TO-BE là năng lực dự kiến, không phần mềm đã hoạt động.

**Actor:** khách SH-006, bán hàng SH-003 (owner nghiệp vụ đề xuất) hỗ trợ nháp/giải thích; TO-BE người yêu cầu tương tác pool ứng dụng. AS-IS shop một lane bán hàng; TO-BE một lane ứng dụng, participant gửi yêu cầu black-box. Message flow ở biên pool chỉ tổng hợp yêu cầu/kết quả, không thay sequence flow hoặc kết quả xử lý đã chắc.

## Trigger, input, output, điều kiện

- **Trigger:** mở giỏ/nháp hoặc có thêm, sửa, xóa, xem tiếp, dừng hay muốn chuyển mua.
- **Input:** lựa chọn từ PROC-002, SKU/số lượng hiện hành, giá/ưu đãi dự kiến từ PROC-013, dữ liệu tác vụ/tham chiếu để tra kết quả khi cần.
- **Output:** nháp/giỏ đã xác nhận cập nhật và tổng dự kiến, kết quả bị từ chối/chưa rõ hoặc yêu cầu chuyển sang PROC-004. Chưa đơn/giữ/thu/quota đã cam kết.
- **Preconditions:** có SKU xác định đủ, dữ liệu/giỏ thuộc đúng phạm vi được phép; tính giá/điều kiện chưa rõ giữ OQ, không giả TTL hay policy đã được duyệt.
- **Postconditions:** chỉ báo cập nhật/tổng khi nguồn đủ rõ; kết quả chưa rõ có thể đã hoặc chưa áp dụng, phải tra lại thay tự thêm mù. Giỏ rỗng không chuyển mua thành công; dừng giỏ không tự nhả lượng chưa từng giữ.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview | Quy mô đã kiểm |
|---|---|---|---|
| AS-IS ghi nháp | [as-is.bpmn](../../../diagrams/bpmn/PROC-003/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-003/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-003/as-is.png) | 12 flow node/12 sequence flow; 2 pool/1 lane/2 message flow |
| TO-BE giỏ | [to-be.bpmn](../../../diagrams/bpmn/PROC-003/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-003/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-003/to-be.png) | 26 flow node/27 sequence flow; 2 pool/1 lane/2 message flow |

![PROC-003 TO-BE BPMN mô phỏng](../../../diagrams/bpmn/PROC-003/to-be.png)

File chuẩn BPMN XML có BPMNDI, prefix `PROC003_ASIS_`/`PROC003_TOBE_`, `isExecutable=false`. ConditionExpression diễn đạt nhánh nghiệp vụ Proposed, chưa là validation/API contract hoặc workflow chạy được. End event khép lần xử lý được mô hình hóa, không tự đóng mọi nghĩa vụ ngoài phạm vi.

## Main Flow — AS-IS mô phỏng

1. `Start → Collect`: khách gom/thay món, nhân viên rà SKU/số lượng từ trao đổi.
2. `Update → Clear`: sửa nháp theo yêu cầu hiện tại và xem món/lượng đã rõ chưa.
3. Đã rõ thì `Total`: tính/báo lại tổng dự kiến, chưa phải snapshot mua.
4. `Decision`: muốn chốt thì `Handoff → End`, chuyển nháp để xác nhận mua PROC-004, chưa tự tạo đơn/thu/giữ trong quy trình này.

**Alternative Flow:** `Decision → Collect` khi sửa/thêm; dừng mua thì `Leave → Stop`, ghi dừng/bỏ nháp phù hợp. Khách quầy có thể đi trực tiếp tới POS, không bắt tạo giỏ web.

**Exception Flow:** món/số lượng chưa rõ ở `Clear` thì `Ask → Wait`: hỏi dữ liệu còn thiếu, nháp chờ bổ sung. Cách giữ/nhả MODEVA chưa tồn tại hoặc được xác nhận ở AS-IS, không trình bày kiểm soát TO-BE như đã có sẵn.

## Main Flow — TO-BE Proposed

1. `Start → Load → Known`: tra giỏ/tham chiếu hiện hành. Nếu nguồn/kết quả chưa rõ thì chưa áp dụng thêm thao tác.
2. `Action → Type`: nhận thêm/sửa/xóa, tiếp tục mua hoặc dừng; không yêu cầu mua hoặc giữ chỉ vì mở giỏ.
3. Nhánh cập nhật: `Validate → Valid`; kiểm SKU, số lượng và ngữ cảnh thao tác. Chỉ hợp lệ mới `Apply` cập nhật đúng ý định.
4. `Price → ResultKnown`: tra kết quả và tính tổng khi đủ nguồn; chỉ khi cập nhật/tổng đã rõ mới `Reply`, trình bày giỏ/tổng/thay đổi được xác nhận.
5. `Next`: sửa tiếp quay `Action`, muốn mua đi `Checkout`, hoặc dừng tại `LeaveAfterUpdate`.
6. `Checkout → CheckoutReady`: kiểm giỏ không rỗng và dữ liệu đủ cho việc chuyển. Đủ thì `Handoff → End`, đưa lựa chọn sang PROC-004 **để checkout kiểm lại**, chưa giữ tồn/chốt giá/thu.

**Alternative Flow:** từ `Type` có thể chọn tiếp tục mua giỏ hiện hành, vẫn qua `CheckoutReady`; dừng trước cập nhật thì `Leave`. Xóa hết món có thể là cập nhật hợp lệ tạo giỏ rỗng/tổng tiền hàng0, nhưng không tự thành đơn0đ. Giá/giảm/phí cần kiểm lại trước xác nhận ở PROC-004/013, không hứa giữ giá từ giỏ vô thời hạn.

**Exception Flow:**

- `Known` chưa rõ → `Unclear → UnclearEnd`: tra tham chiếu/nguồn, không tự thêm lại. Đây không khẳng định thao tác cũ chưa từng áp dụng.
- `Valid` không hợp lệ → `Bad → BadEnd`: nêu dữ liệu cần sửa/SKU đổi; chưa áp dụng thao tác bị từ chối. Không sửa/xóa dòng khác ngoài ý định.
- `ResultKnown` chưa rõ sau gửi cập nhật/tra tổng → `MutationUnclear → MutationWait`: giữ tham chiếu để xác minh, không báo xong hoặc tự retry tăng số lượng.
- `CheckoutReady` chưa đủ/rỗng → `CheckoutBad → CheckoutWait`: chưa chuyển mua/giữ, giải thích điều kiện cần kiểm. Mốc/điều kiện checkout chi tiết thuộc phần sau.

## Business Rules — note Proposed, chưa BRL baseline

| Note | Ràng buộc / căn cứ | Điểm chưa chốt |
|---|---|---|
| PROC-003-R01 | Xem/thêm/sửa/xóa giỏ không giữ/nhả tồn, không tạo đơn/thu hoặc chiếm quota; FR-008/CFX-001 | OQ-001 và cơ chế giữ ở PROC-007 sau này |
| PROC-003-R02 | Tổng giỏ là dự kiến, phải kiểm lại trước chốt; giá snapshot của đơn không lấy ngược từ giỏ mới | OQ-004 về giá/giảm/phí/tương thích |
| PROC-003-R03 | Chưa rõ kết quả thì tra theo tham chiếu, không cộng thêm do gửi lại; không hứa bán offline | OQ-014, NFR-009; cơ chế kỹ thuật/ref chưa thiết kế |
| PROC-003-R04 | Xóa hết tạo giỏ rỗng hợp lệ nhưng chưa chuyển thành giao dịch0đ; cần điều kiện chuyển mua | FR-008/009, NFR-007, refinement checkout |
| PROC-003-R05 | Số lượng/SKU/thao tác cần kiểm ở server, giỏ đúng phạm vi; UI không là nguồn kiểm duy nhất | NFR-001/007, permission theo nguồn |

Không đặt tối đa số món, TTL giỏ, phí/thuế/làm tròn hoặc số lần retry tùy ý. Các nhãn note không được cộng thành BRL của Phase4.

## Dữ liệu và tình huống kiểm mô hình

Giá dưới đây được đặt cho fixture, không là giá thị trường/đơn thật. SKU giả định `SIM-TS01-BLK-M`, đơn giá tiền hàng250.000đ, chưa tính giảm/phí theo policy. Số tiền chỉ minh họa tổng tiền hàng:1×250.000=250.000đ;2×250.000=500.000đ; xóa hết=0. Không suy thành khoản đã thu hoặc doanh thu.

| Scenario | Diễn biến mô phỏng | Expected nghiệp vụ/đường |
|---|---|---|
| P032-003-S01 | AS-IS khách hỏi nhiều món rồi thay số lượng | Sửa nháp, nếu rõ báo lại tổng; chưa có giỏ số/giữ |
| P032-003-S02 | Dữ liệu món còn thiếu hoặc khách bỏ mua | `Ask/Wait` hoặc `Leave/Stop`; không tạo đơn/thu |
| P032-003-S03 | TO-BE đổi số lượng1→2 và kết quả rõ | `Apply/Price/ResultKnown/Reply`, tiền hàng dự kiến500k, không giữ |
| P032-003-S04 | Xóa món cuối rồi chọn tiếp tục mua | Giỏ rỗng/tổng tiền hàng0; `CheckoutReady → CheckoutWait`, không đơn0đ |
| P032-003-S05 | SKU ngừng bán, số lượng sai hoặc thao tác không phù hợp | `Bad/BadEnd`, không ghi thay đổi bị từ chối hoặc tự chọn SKU khác |
| P032-003-S06 | Mất phản hồi sau thao tác cập nhật | `MutationWait`, có thể đã áp dụng; tra kết quả, không tự cộng thành3 hoặc4 |
| P032-003-S07 | Nguồn giỏ/tổng chưa rõ lúc mở hoặc checkout chưa đủ | `UnclearEnd` hoặc `CheckoutWait`; thông báo đúng, không hứa đã xác nhận mua |
| P032-003-S08 | Khách tiếp tục giỏ đủ điều kiện | Handoff PROC-004 kiểm lại giá/tồn/thông tin; chưa bước đặt/thu/giữ chi tiết trong bước 03.02 |

Các đường đã rà trong mô hình; phép tính đã kiểm độc lập. Chưa chạy chức năng cart/checkout trên UI/API/database; số scenario không phải test case phần mềm, conversion hoặc UAT Passed.

## Pain Points, cải tiến, trace và nguồn

PP-001 về hứa/giữ sớm, PP-002 về sửa nhầm và PP-007 về tổng/ưu đãi. Cải tiến kỳ vọng giữ tập lựa chọn rõ, giải thích giá đổi, xác minh kết quả thay gửi lại mù; chưa chứng minh giảm công/lỗi. BO-001/002/007, PER-001/003, GAP-002/006/010, [tổng quan PROC-003](../PROCESS_ANALYSIS.md#proc-003), [journey CJ-001](../CUSTOMER_JOURNEY.md#cj-001).

- [FR-008](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-017](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [NFR-007](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-009](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009); handoff FR-009 tại phần đặt hàng sau.
- [Scope](../../01-project-initiation/PROJECT_SCOPE.md), [INT-006/04](../../02-requirement-elicitation/interviews/INT-006.md#ans-006-04), [CFX-001](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [OBS-005](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-005) là nguồn thiết kế/giải thích, không dữ liệu khách thật.
- [OQ-001](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014) giữ trạng thái, không đóng bằng sơ đồ.

## Kiểm tài liệu và giới hạn

Hai XML qua bộ XSD kèm bpmn-moddle10.4.0, checker reference/lane/control/message/DI và Modeler18.33.1 import0 warning. Edit nhãn/save/reimport, move/undo và roundtrip giữ ID đã chạy; [editor evidence](../../../diagrams/bpmn/PROC-003/editor-validation.json). PNG được mở để rà nhãn/đường, gồm loop sửa tiếp và nhánh giỏ rỗng/nguồn chưa rõ. Nguồn/giới hạn/cách chạy tại [BPMN Tooling](../../project-control/BPMN_TOOLING.md).

Không product/workflow execution test, không đăng ký dịch vụ/tiền thật, không sign-off hay baseline. Chỉ hoàn thành bước 03.02, không tự mở PROC-004… hoặc bước 03.03/code.
