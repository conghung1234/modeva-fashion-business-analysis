# PROC-010 — Đổi trả và hoàn tiền

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-016 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.05 / PROC-010; alias PR-010 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed; chưa baseline policy đổi trả/hoàn |

## Mục tiêu, actor và ranh giới

**Mô phỏng học tập, không giao dịch/khách hàng thật.** Giữ mọi yêu cầu, quyết định dựa trên đơn/dòng gốc, kiểm hàng, ý khách và nguồn tiền. Chủ quy trình đề xuất SH-002 (E01 quản lý); SH-005 (E05 ORD) tiếp nhận/theo dõi; SH-004 (E04 kho) nhận/kiểm; SH-006 khách lựa chọn; SH-001 owner xét ngoại lệ theo quyền còn mở; SH-008 nguồn thanh toán chỉ mock. Owner/Admin cùng một người, không dùng hai tài khoản làm hai người duyệt.

Ba pool: khách/bên gửi, shop có một lane tổng hợp (actor ghi trên từng task), nguồn tiền black-box. Bốn message flow tóm tắt trao đổi dữ liệu, không chuyển tiền/hàng vật lý. AS-IS tác vụ thủ công theo phiếu; TO-BE tác vụ người dùng có kiểm soát ứng dụng Proposed, chưa engine thực thi. Chi tiết nhận kho dùng PROC-011 của cùng lượt; dành SKU [PROC-007](PROC-007.md), giao thay [PROC-008](PROC-008.md), nguồn thu [PROC-005](PROC-005.md), hủy [PROC-009](PROC-009.md). Không nhả R đã xuất rồi cộng trả lần nữa.

## Trigger, input, output và điều kiện

- **Trigger:** nhận hoặc tiếp tục cùng hồ sơ đổi/trả/hoàn, có chứng từ nhận/kiểm mới hoặc nguồn hoàn cần đối chiếu.
- **Input:** đơn/dòng/SKU/snapshot gốc, lý do và nguồn yêu cầu; quyền/bản hồ sơ; lượng đã trả/đổi; chứng cứ nhận/kiểm; lựa chọn khách; cam kết SKU thay; giao dịch thu gốc, khoản hoàn đã xác nhận và nghĩa vụ hoàn đang xử lý.
- **Output:** hồ sơ kể cả từ chối, phân loại hàng và việc còn chờ; liên kết hàng cũ/mới, consent/chênh lệch/cam kết hợp lệ; đề nghị/duyệt/thực hiện/kết quả hoàn mock riêng và phản hồi đúng mức chắc chắn.
- **Preconditions:** đúng đối tượng/quyền, đủ nguồn/điều kiện policy tại thời điểm áp; không tự chọn 7/30 ngày, hạn mức/fees/SLA. OQ-001/006/007/010/013/017/019 chưa đóng. Nhánh nhận/kiểm yêu cầu bằng chứng theo trường hợp: đơn đã xác minh hủy trước giao không có hàng phải nhận lại, ghi không áp dụng có nguồn, không tạo phiếu nhận giả. Với hàng đã giao mà muốn bỏ điều kiện nhận/kiểm, chưa có policy ngoại lệ thì giữ chờ, không tự miễn bước.
- **Postconditions:** mọi yêu cầu có kết quả hoặc việc tiếp/người phụ trách; kho/tiền không áp sớm/lặp. End chờ là hết lượt xử lý hiện tại, **không đóng toàn bộ case**. Trạng thái Returned không chứng minh hàng bán được hay tiền đã hoàn; giữ tám trạng thái đơn gốc.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-010/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-010/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-010/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-010/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-010/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-010/to-be.png) |

![PROC-010 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-010/to-be.png)

Prefix `PROC010_ASIS_`/`PROC010_TOBE_`, suffix node trong flow dưới tra trực tiếp trong Modeler. XML có BPMNDI, `isExecutable=false`. [Editor evidence](../../../diagrams/bpmn/PROC-010/editor-validation.json) ghi probe tài liệu, không chứng minh refund/locking thực sự chạy.

## Main Flow — AS-IS mô phỏng

1. `Start → Intake → IntakeOK`: ORD ghi yêu cầu/tra đơn và phiếu cũ, hỏi điều kiện/quyền. Đây là walkthrough giấy, không mô tả MODEVA đã có case management.
2. `Receipt → ReceiptOK → Inspect → InspectOK`: kho nhận/đếm/kiểm, ghi phần đạt/lỗi/thiếu, trao đổi với quản lý. Các phiếu rời có thể lệch; đường đi thể hiện việc người cần làm khi đủ nguồn, không bảo đảm kiểm soát đồng thời tự động.
3. `Choose → Choice`: trao đổi phương án đủ điều kiện. Đổi qua `Exchange → ExchangeOK → Difference → DifferenceOK → Handoff → ExchangeEnd`: hỏi size, ghi dành, kiểm chênh lệch và phiếu giao. Hoàn qua `Refund → RefundOK → Execute → ExecuteOK → RefundDone → RefundEnd`: dò tiền/duyệt, ghi hoàn giả lập, đối chiếu nguồn.

**Alternative Flow:** khách chưa chọn hoặc size hết, hỏi lại/chờ phương án có consent. **Exception Flow:** chứng từ/nhận/kiểm/tiền chưa rõ, thiếu reviewer hợp lệ hoặc từ chối thì ghi lý do và việc tiếp ở nhánh Hold/Wait. Rủi ro AS-IS là truyền miệng hứa size, phiếu kiểm với phiếu hoàn rời nhau và ghi lặp, không kết luận mọi case thực tế đều lỗi.

## Main Flow — TO-BE Proposed

1. `Intake`: tạo/liên kết hồ sơ, kiểm quyền/bản/đơn/dòng và cùng ý định. Gửi lại hồ sơ không bỏ nghĩa vụ còn chờ; cùng tham chiếu khác nội dung cần tra. `IntakeOK` chỉ qua khi được tiếp tục, không biến tiếp nhận thành phê duyệt.
2. `Receipt` tra chứng từ nhận vật lý nếu có hàng phải nhận; không lấy callback quay về hoặc ảnh gửi hàng làm bằng chứng đã nhận đủ. Đơn hủy trước giao có nguồn xác minh chưa xuất: `Receipt/Inspect` ghi không áp dụng có căn cứ, không nhận/cộng H/Q giả và không chặn xét tiền chỉ vì không có hàng để trả. `Inspect` ghi đạt/lỗi/thiếu theo SKU khi có hàng và liên kết **cùng chứng từ** PROC-011, không tự cộng kho thêm trong case. Phần H chưa vào Q/A; hàng lỗi có thể đủ điều kiện hoàn theo policy nhưng không đủ điều kiện bán lại: `InspectOK` hỏi đủ căn cứ quyết định, không đòi mọi món phải đạt.
3. `Choose`: người đủ quyền xét phương án/giá/phí/phân bổ còn mở và consent; `Choice` chọn đổi, hoàn hoặc giữ việc tiếp. Consent không thay quyền/policy.
4. Đổi: `Exchange` kiểm và dành đúng SKU thay tại điểm cam kết chung PROC-004/007, theo bản và nguồn chung; số đã xem trước không bảo đảm còn hàng. `ExchangeOK` chỉ xác nhận đã dành có kết quả rõ. `Difference` rà chênh lệch/nguồn thu-hoàn, trạng thái cam kết và điều kiện giao; `Handoff` liên kết dòng cũ/mới rồi chuyển PROC-008, không ép giao ngay khi mới tạo việc.
5. Hoàn: `Refund` đối chiếu tiền gốc đã thu có căn cứ, các khoản đã hoàn và hoàn đã nhận xử lý nhưng chưa rõ kết quả. Dành nghĩa vụ hoàn/kiểm trần nhất quán tại lúc nhận thực hiện, không check-then-send rời để hai người cùng hoàn quá mức. `RefundOK` yêu cầu quyền/duyệt hợp lệ theo policy sẽ chốt.
6. `Execute` tra cùng ý định trước gửi/ghi hoàn mock. Một lần gửi không là một lần thành công. Chỉ `ExecuteOK` có cả nguồn hoàn xác nhận và ghi nội bộ rõ mới `RefundDone`, thông báo số đã hoàn cùng việc còn lại. Nguồn xác nhận thành công nhưng ghi nội bộ chưa rõ phải tra/reconcile nguồn cũ, không hoàn lại. Thất bại đã xác minh chắc không thực hiện mới có căn cứ giải phóng phần nghĩa vụ đang giữ theo policy; lần thử tiếp liên kết lần cũ và xét quyền/trần lại, không coi timeout là thất bại chắc chắn.

**Alternative Flow:** size L available0, khách chọn chờ có nguồn đủ tin (không hứa ngày chưa biết), món khác có giá/chênh lệch rõ hoặc đề nghị hoàn đủ điều kiện. `ExchangeHold` ghi lựa chọn và quay lại cùng hồ sơ ở lượt tiếp; không tự đổi size gần nhất/auto-refund. Ca chỉ nhận lại hàng để kiểm có thể kết thúc lượt tại Hold/Wait, không ép phát sinh tiền.

**Exception Flow:** `IntakeHold` giữ cả từ chối; `ReceiptHold`/`InspectHold` ghi thiếu/kiểm lại/cách ly; `Pending` giữ chưa chọn; `ExchangeHold` giữ hết hàng hoặc cam kết bất định; `DifferenceHold` giữ chênh lệch/tiền/cam kết cần tra; `RefundHold` giữ thiếu quyền/nguồn; `ExecuteHold` phân biệt thất bại đã xác minh với bất định và ghi việc tra nguồn. Lần sau đọc lại tác động đã có, không chạy lại từ đầu mọi tác động. Không tự coi COD chưa đối soát là chưa thu, cũng không hoàn một khoản COD **đã xác minh chưa thu**.

## Business Rules — note Proposed

| Note | Nội dung / trace | Còn mở |
|---|---|---|
| PROC-010-R01 | Giữ mọi yêu cầu, lý do/kết quả/consent theo FR-020, CFX-005 | OQ-010: eligibility, cửa sổ, phí |
| PROC-010-R02 | Nhận/kiểm/kho khác quyết định tiền; hàng lỗi không tự bán lại. FR-023/025 | OQ-010/017: phân loại và nguồn |
| PROC-010-R03 | Có consent và dành SKU trước hứa đổi, chênh lệch rõ; FR-021/010 | OQ-001/007: TTL, giá/phân bổ |
| PROC-010-R04 | Trần hoàn dựa trên khoản gốc và nghĩa vụ trước, không hoàn quá/lặp. FR-022, NFR-003/004/009 | OQ-007/019: khoản muộn, retry |
| PROC-010-R05 | Quyền/duyệt/audit hợp lệ, owner=Admin không reviewer thứ hai. NFR-001/002 | OQ-006: matrix/hạn mức |
| PROC-010-R06 | Case có thể còn mở sau một tác động; không tự đổi state hoặc đóng nghĩa vụ. FR-014/020 | OQ-013: mapping trạng thái |
| PROC-010-R07 | Trang chính sách chỉ công bố điều kiện đã chốt, thông tin mô phỏng rõ; không hứa thời hạn/phí chưa biết. FR-031 | OQ-007/010: policy công bố |

Đây không là BRL baseline, lời khuyên pháp lý hoặc chính sách đã được shop thật duyệt. Core giữ tiếp nhận/hoàn có kiểm soát FR-020/022; workflow đổi đầy đủ FR-021 sau core vẫn thuộc full scope, không giả core đã có nút đổi tự động.

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả mong đợi |
|---|---|---|
| P035-010-S01 | `SIM-RET-10A`, trả M đổi L, L A0 | `ExchangeHold`, có lựa chọn thực, không âm/hứa L |
| P035-010-S02 | Hai case chọn chiếc L cuối A1 | Chỉ cam kết hợp lệ được hứa; case kia hỏi lại |
| P035-010-S03 | Khách đồng ý mẫu khác, chênh50.000đ chưa rõ thu | `DifferenceHold`, chưa giao thay/ghi tiền xong |
| P035-010-S04 | Khách không đồng ý phương án thay | `Pending`, giữ việc chờ, không tự refund/đổi size |
| P035-010-S05 | Nhận về2, kiểm đạt1/lỗi1 | Chỉ đạt1 có thể Q/A+1 theo phiếu011, H1; hoàn xét riêng |
| P035-010-S06 | Hàng lỗi đủ căn cứ policy hoàn, không được bán lại | Có thể qua `InspectOK` để xét hoàn; H không tự vào A |
| P035-010-S07 | Carrier báo quay về, kho chưa nhận | `ReceiptHold`, chưa tăng kho/hoàn tất case |
| P035-010-S08 | Thu gốc450.000, đã hoàn100.000, đang xử lý150.000 | Phần còn có thể nhận hoàn mới tối đa200.000 nếu đủ policy; chưa bỏ khoản150.000 bất định |
| P035-010-S09 | Hai đề nghị mới mỗi150.000 tranh phần200.000 | Không cùng được chấp nhận vượt200.000; kiểm trần tại lúc nhận thực hiện |
| P035-010-S10 | COD xác minh chưa thu; ca khác tiền chưa rõ | Ca đầu không có khoản thu để hoàn; ca sau tra, không gán0 |
| P035-010-S11 | Nguồn hoàn mock thành công, mất ACK/ghi nội bộ | `ExecuteHold`, tra ý định cũ; không gửi khoản mới |
| P035-010-S12 | Callback lặp/muộn hoặc cùng mã khác nội dung | Đối chiếu nguồn/giữ xung đột, không hoàn/cộng kho thêm |
| P035-010-S13 | Thiếu quyền/điều kiện, owner tự duyệt bằng account Admin | Giữ hồ sơ/lý do/chờ người hợp lệ; không giả hai người |
| P035-010-S14 | Thu350.000 đến muộn, nguồn xác minh đơn đã hủy trước giao | `Receipt/Inspect` ghi không áp dụng có nguồn, không tạo hàng trả giả; giữ nguồn tiền, xét quyền/điều kiện, không tự phục hồi/hoàn |
| P035-010-S15 | Gửi lại chứng từ đã nhận/đã chuyển H→Q | Đọc kết quả gốc, một lần tăng; case và phiếu011 dùng cùng nguồn |

Ca riêng không cộng thành một lịch sử. Số tiền minh họa chưa chốt công thức phí/phân bổ/rounding. Rà đường đi và số học không là chạy refund, race/idempotency/permission/UAT: **Not Run**.

## Pain Points, Improvements và trace nguồn

PP-001 tồn sai, PP-008 đổi trả và PP-009 truy vết được nối BO-001/008/009: tách hàng/tiền, không hứa size hết, giữ hồ sơ cả từ chối, truy nguồn mỗi tác động. Không khẳng định giảm KPI đã đo.

- Nguồn trực tiếp mô phỏng: [INT-004 câu9](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-09), [CFX-005](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [khảo sát SVF-010](../../02-requirement-elicitation/SURVEY_RESULTS.md#svf-010).
- Trace [catalogue](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md): FR-020/021/022/010/014/023/025/031, NFR-001/002/003/004/009; [OQ](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) còn mở như trên. Chỉ làm rõ interface có sẵn, không thêm yêu cầu/nhân sự hoặc đóng OQ.
