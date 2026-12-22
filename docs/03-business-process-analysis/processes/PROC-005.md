# PROC-005 — Thanh toán và nghĩa vụ thu mô phỏng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-011 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần / Process ID | bước 03.03 / PROC-005; alias PR-005 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, không tiền thật hoặc gateway production |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Ghi nghĩa vụ thu và kết quả có căn cứ, phân biệt thu thất bại/chưa rõ, không ghi thêm khoản thu vì thông tin lặp. Chủ quy trình SH-005 (E05) phối hợp SH-003 thu quầy, SH-002 đối chiếu và SH-006 khách. SH-008 là nguồn payment mock, SH-007 nguồn COD/đối soát mô phỏng; không kết nối ngân hàng/carrier thật, không tạo tài khoản hoặc giao dịch tiền thật. Owner SH-001 chỉ tham gia quyết định ngoại lệ trong phạm vi sẽ chốt, không giả đã phê duyệt.

Đầu vào đơn từ [PROC-004](PROC-004.md); kết quả tiền là một điều kiện của PROC-006, không tự chuyển đơn Confirmed/Completed. Tham chiếu PROC-007 để biết cam kết SKU còn hợp lệ khi cấp hàng; hoàn tiền thuộc PROC-010, đối soát/báo cáo thuộc PROC-014. Không gọi cấp lại hàng/hoàn ở ca muộn là tự động; policy vẫn OQ-019.

Ba pool: khách/người yêu cầu black-box, shop thủ công hoặc process MODEVA, nguồn payment/COD black-box. Hai message flow với khách và hai với nguồn thu tổng hợp trao đổi, không token sequence xuyên pool. AS-IS chỉ đối chiếu chứng từ giả lập bằng người; TO-BE dùng adapter mock và lane nhân viên cho thu quầy/kiểm lệch. SH-007/008 gom trong một participant nguồn bên ngoài vì cùng interface kiểm kết quả, không khẳng định carrier là ngân hàng hoặc hai nguồn có cùng semantics; từng sự kiện phải giữ loại nguồn/tham chiếu.

## Trigger, input, output và điều kiện

- **Trigger:** cần ghi nghĩa vụ thu/khởi tạo online mock; có thông tin thu quầy/COD/online, gửi lại yêu cầu hoặc nhận lại kết quả.
- **Input:** đơn/snapshot/bản hiện hành, phương thức, khoản phải thu, tham chiếu gốc/lần thu/sự kiện, nguồn kết quả và mốc xảy ra/ghi nhận nếu có. Không có số tài khoản, thẻ, token hoặc chứng từ khách thật.
- **Output:** nghĩa vụ còn chờ, thu có căn cứ đã ghi, thất bại được xác nhận, kết quả cũ hoặc việc tra soát; liên kết đơn/nguồn/khoản thu để đối soát. Có thể xác nhận nguồn tiền nhưng chưa rõ việc ghi nội bộ: hai kết quả này phải tách.
- **Preconditions:** đối tượng/actor có quyền, nguồn/số tiền/loại kết quả được kiểm và tham chiếu tồn tại. Màn hình quay về/ảnh khách gửi không đủ chứng minh đã thu. OQ-005/014/019 chưa đóng; cơ chế adapter/transaction/idempotency chưa thiết kế ở BPMN này.
- **Postconditions:** không thêm thu/hoàn/giữ/nhả từ cùng sự kiện; không xóa thu đã xác nhận vì đơn hủy/hết giữ, không coi số dư0 khi nguồn bị mất. Kết quả muộn/lệch có người kiểm và dấu vết; không yêu cầu trả thêm mù, không tự hoàn tiền hoặc hứa lại hàng.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS giấy/nguồn thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-005/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-005/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-005/as-is.png) |
| TO-BE Proposed / mock | [to-be.bpmn](../../../diagrams/bpmn/PROC-005/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-005/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-005/to-be.png) |

![PROC-005 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-005/to-be.png)

Prefix `PROC005_ASIS_`/`PROC005_TOBE_`, suffix dưới tra được trong Modeler. XML có BPMNDI/`isExecutable=false`; gateways dùng điều kiện nghiệp vụ Proposed, không chương trình hay test token execution. [Editor evidence](../../../diagrams/bpmn/PROC-005/editor-validation.json) chỉ là kiểm khả năng chỉnh sửa tài liệu.

## Main Flow — AS-IS mô phỏng

1. `Start → Receive → Method`: đọc đơn/phương thức/tham chiếu. Chưa có gateway MODEVA tự gửi webhook.
2. Quầy đi `Cash`, nhân viên kiểm chứng từ/tiền trong tình huống giấy. Online đi `Online`, thu thập phản ánh và nguồn đối chứng. COD đi `COD → CODSource`, ghi nghĩa vụ và tra bảng đối soát.
3. Khi có nguồn để kiểm, `Verify → Result`: ORD/quản lý đối chiếu nguồn, đơn, số tiền và khoản đã ghi. Thông tin chưa khớp không được tự coi là đã thu.
4. Khoản mới có căn cứ: `Record → Reply → End`, ghi khoản/tham chiếu/mốc thủ công, thông tin người xử lý. Chưa chứng minh shop vận hành kiểm soát này đều đặn ngoài đời.

**Alternative Flow:** COD chưa có nguồn xác nhận tiền về đi `Pending → PendingEnd`, dù carrier mô phỏng báo giao. Cùng khoản đã ghi đi `Old → OldEnd`, đọc lại thay ghi thêm. Loại nguồn chưa xác định cần tra, không tự đổi phương thức thành COD hoặc thu quầy.

**Exception Flow:** thất bại đã xác nhận đi `Fail → FailEnd`; chưa rõ/sai số/trái nguồn đi `Hold → HoldEnd`, ghi người/căn cứ cần kiểm. Ảnh báo chuyển tiền không đủ cho nhánh thu mới. Ca đã thu nhưng không còn hàng cần kiểm cấp hàng/hoàn riêng, chưa phần mềm tự xử lý ở AS-IS.

## Main Flow — TO-BE Proposed

1. `Start → Load → Method`: đọc đúng đơn, phương thức và tham chiếu gốc; sự kiện nhận muộn cũng đi cùng đường kiểm. Không tin số tiền/order ID chỉ do client gửi.
2. **COD:** `COD → CODSource`; có nguồn tiền về mới tới `Ingest`. Chưa có/chưa rõ nguồn thì `Obligation → ObReply → ObEnd`: ghi/đọc nghĩa vụ một lần, nêu khoản đang kiểm, **không ghi đè khoản đã thu trước đó về chưa thu**. Nếu mâu thuẫn ledger cũ, giữ ledger/nguồn và chuyển việc kiểm; không tuyên bố khoản đã xác nhận biến mất.
3. **Quầy:** `Cash` là user task kiểm chứng từ thu giả lập, đưa nguồn vào `Ingest`; hành động bấm của nhân viên chưa thay điều kiện quyền/nguồn khi ghi thu.
4. **Online mock:** `Lookup → Attempt` tra lần thu gốc. Đã có kết quả thì đưa sang `Ingest`. Chỉ chắc chắn chưa có lần thu **và đủ điều kiện** mới `Send → Receive → Ingest`; điều kiện gồm ý định được phép, giá trị/bản đơn/cam kết phù hợp, nguồn chưa có hiệu ứng khác. Khi adapter trả chưa rõ hoặc không có phản hồi, `Receive` phải trả kết quả bất định cho xử lý, không timeout giả thành thất bại chắc chắn.
5. `Ingest → Classify`: kiểm loại nguồn đủ tin của mock, đơn/tham chiếu/số tiền/loại tiền và ý nghĩa kết quả, khoản/lần ghi có sẵn, quan hệ/thứ tự sự kiện. Chỉ kết quả xác nhận đã thu thực sự trong mô hình mới là thu; “đã tiếp nhận/được phép thanh toán” chưa phải tiền đã về. Không lấy bản đến sau luôn ghi đè bản trước.
6. Thu mới đủ căn cứ: `Persist → Saved`; ghi một lần với nguồn/đơn/tham chiếu và thời điểm thích hợp, giữ lịch sử. Kết quả nội bộ đã rõ mới `Eligibility → Ready`, tra bản đơn và cam kết SKU hiện hành trước hứa tiếp.
7. Đủ điều kiện cấp hàng: `Notify → End`, trả kết quả tiền và handoff PROC-006 để xét xác nhận/xử lý; không tự giao hoặc ghi doanh thu kế toán. Hết giữ/đơn không phù hợp đi việc kiểm riêng, không xóa lịch sử tiền.

**Alternative Flow:** `Classify → Existing → OldEnd` trả khoản đã ghi, kèm việc chờ đã có nếu còn; không làm mất nghĩa vụ cấp hàng/hoàn do bỏ qua xử lý lặp. Đây là cùng khoản/sự kiện đã đối chiếu; hai khoản thực sự khác nhau không được bỏ chỉ vì cùng đơn hoặc cùng số tiền. Khoản dư/khác phải giữ nguồn và chuyển tra soát. COD có thể tiếp tục xử lý đơn theo điều kiện mà tiền shop còn chưa về, không buộc online trả trước cho mọi đơn.

**Exception Flow:**

- `Attempt` chưa rõ/không đủ điều kiện: `Unclear → Wait`, giữ tham chiếu, không tự gửi thêm lần thu hoặc đòi khách trả lại. Một lần thu thất bại đã biết không tự thành “chưa có lần thu”; thử mới cần quyết định/đồng ý thích hợp và tham chiếu liên hệ, policy vẫn mở.
- `Classify` thất bại đã rõ: `Decline → FailEnd`; không thu mới, không tự Cancelled/nhả kho. Nguồn thành công cũ mà bản sau nói thất bại là ca mâu thuẫn để kiểm, không nhánh ghi đè thất bại.
- Nguồn thiếu tin/sai đơn/sai tiền/cùng mã nhưng payload khác/trái thứ tự: `Investigate → InvestigateEnd`. Giữ sự kiện vào và việc kiểm; không biến tiền lệch thành đúng số hoặc bỏ dấu vết khoản đã có.
- Nguồn xác nhận thu nhưng chưa biết ghi nội bộ thành công chưa: `SavedUnclear → SavedEnd`, tra tác động gốc trước ghi lại. Thông báo phải nêu rõ đang đối chiếu ghi nhận, không khẳng định khách chưa trả.
- Đã ghi thu nhưng hết giữ/đơn hủy/chưa biết khả năng cấp: `Review → ReviewEnd`. Kiểm lại PROC-007, hỏi khách/nhờ người có quyền quyết định; nếu không cấp được thì nghĩa vụ hoàn mock đi PROC-010 theo căn cứ. Không tự lấy hàng của đơn khác hoặc hoàn thật/nhập lại tồn.

## Trạng thái đơn, tiền, tồn và việc chờ

Các cụm tiền dưới là **ngữ nghĩa đề xuất**, chưa bộ enum payment/state machine đã baseline. Trạng thái đơn vẫn chỉ tám tên gốc; không thêm “Payment pending” thành trạng thái đơn thứ chín.

| Tình huống mô phỏng | Đơn / giao | Tiền / nghĩa vụ | Tồn / việc chờ |
|---|---|---|---|
| Checkout tạo đơn mới | Pending đề xuất | Chưa xác nhận thu | Cam kết theo kết quả PROC-007, không suy từ giỏ |
| COD báo giao D1, chưa đối soát | Delivered từ nguồn giao phù hợp; không suy tiền | Khoản COD phải thu/chờ tiền về, không bằng0 nghĩa vụ | Xuất hàng theo luồng giao, không nhả lại vì chưa đối soát |
| Online chưa rõ màn hình quay về | Giữ trạng thái đơn có căn cứ trước đó | Chưa xác minh khoản thu, có thể nguồn đã thu | Không tự gia hạn/nhả/giữ thêm; việc kiểm có người phụ trách |
| Nguồn thu xác nhận đến sau hết giữ | Đơn không tự phục hồi Confirmed | Giữ khoản thu/căn cứ đã biết | Tái kiểm cấp hàng; không đủ thì giải quyết nghĩa vụ theo OQ-019 |
| Thông tin lặp của khoản đã ghi | Không chuyển đơn lần nữa | Không cộng thêm | Giữ việc chờ/cam kết hiện hành, không nhân tác động |

## Business Rules — rule note Proposed

| Note | Nội dung / căn cứ | Điểm chưa chốt |
|---|---|---|
| PROC-005-R01 | Phân biệt nghĩa vụ COD/thu quầy/online, kết quả thu và tiền ròng đối soát. FR-012/013/026, OBS-007 | OQ-005: công thức/kỳ, không tự chốt doanh thu |
| PROC-005-R02 | Ảnh khách/return page không là nguồn đủ tin; xác nhận phải khớp tham chiếu/đơn/số/semantics. INT-005/05, FR-013 | OQ-019: lựa chọn mock, nguồn đối soát/trái thứ tự |
| PROC-005-R03 | Cùng khoản nhận lại không ghi thêm thu/hoàn; không bỏ khoản khác thật chỉ vì cùng số. NFR-004, INT-005/10 | OQ-014/019: tham chiếu, retention, retry/mâu thuẫn |
| PROC-005-R04 | Chưa rõ nội bộ không có nghĩa nguồn chưa thu; tra trước tác động lại. NFR-003/009 | Transaction/bù và xác minh ở Phase6 |
| PROC-005-R05 | Thu muộn không chứng minh còn SKU; giữ dấu vết tiền, kiểm lại cấp hàng trước hứa. CFX-001, FR-010 | OQ-001/019: hết giữ/cấp lại/hoàn |
| PROC-005-R06 | Không sửa ngày giao cho khớp tiền về, không dùng tiền ròng làm giá trị hàng. FR-026, OBS-007 | OQ-005/011: nguồn mốc/cut-off |

Rule note cục bộ không là BRL hoặc thuật toán payment đã triển khai. Chưa chọn retry count/timeout/TTL, không thực hiện thuật toán bảo mật hoặc gọi API tiền thật.

## Tình huống kiểm mô hình — chưa test sản phẩm

| Scenario | Dữ liệu/tình huống hoàn toàn mô phỏng | Kết quả nghiệp vụ mong đợi |
|---|---|---|
| P033-005-S01 | `SIM-ORD-07A`, COD350.000đ, nguồn báo giao D1, chưa có tiền về | Nhánh nghĩa vụ còn chờ; không tự ghi đã thu/Completed chỉ vì giao |
| P033-005-S02 | D3 có `SIM-SET-07`: thu hộ350.000đ, trừ phí25.000đ, ròng325.000đ | Đối chiếu350.000−25.000=325.000; giữ D1/D3 và loại nguồn riêng, không coi thiếu25.000 tiền hàng |
| P033-005-S03 | Nhận lại cùng `SIM-SET-07` cùng nội dung | `Existing`, không cộng thêm350.000 hoặc325.000; việc chờ cũ không mất |
| P033-005-S04 | Online450.000đ chỉ có trang quay về và ảnh báo trả | Chưa đủ căn cứ, `Wait` hoặc `Investigate`, không báo thu thành công/đòi trả lại |
| P033-005-S05 | Mock xác nhận thu450.000đ đúng đơn/tham chiếu, ghi nội bộ rõ, cam kết hợp lệ | `Persist → Eligibility → Notify`; tiền có căn cứ, đơn vẫn qua PROC-006 |
| P033-005-S06 | Nguồn xác nhận thất bại, không có khoản thành công trước đó | `Decline`, không ghi thu mới; đơn/kho theo policy riêng, không hủy tự động |
| P033-005-S07 | Nguồn thu450.000đ đến muộn khi phần giữ đã được nhả theo policy giả định | `Persist → Review`, giữ khoản thu; tái kiểm hàng/ý khách, không hứa lại hoặc auto-refund |
| P033-005-S08 | Đã biết nguồn thu, mất phản hồi khi ghi nội bộ | `SavedUnclear`, tra trước ghi lại; không coi khách chưa trả |
| P033-005-S09 | Cùng mã nhưng báo430.000đ thay450.000đ, hoặc sự kiện thất bại đến sau thành công | `Investigate`, giữ cả nguồn; không ghi đè/ép số cho khớp |
| P033-005-S10 | Thu quầy fixture380.000đ có chứng từ/quyền phù hợp | `Cash → Ingest`, kiểm và ghi một lần; không tiền thật hoặc bypass quyền |
| P033-005-S11 | Hai khoản thật khác tham chiếu, cùng đơn/cùng số450.000đ | Không gộp tự động như duplicate; giữ cả nguồn và kiểm khoản dư/nghĩa vụ xử lý |
| P033-005-S12 | Callback đã xử lý nhưng gửi lại sau khi phát sinh việc chờ cấp hàng | Trả khoản/việc đã có, không bỏ việc chờ hoặc ghi lại tiền vì retry |

Đây là kiểm diễn giải đường đi; chưa gọi adapter thật hoặc chạy user scenario trên ứng dụng. XSD/Modeler chỉ kiểm tài liệu, không chứng minh exactly-once/concurrency/payment security/UAT. App/workflow execution **Not Run**.

## Pain Points, Improvement Opportunities và nguồn

PP-004/005/009: trộn trạng thái/tiền khác kỳ và kiểm soát tác động; BO-001/004/005/009. Cải tiến đề xuất là đường tra tham chiếu, một lần ghi tác động, giữ nguồn/mốc và người kiểm, không dùng “nút thành công” thay chứng cứ. Chưa có actual hiệu quả, lịch đối soát thật hoặc policy nguồn đáng tin đã được duyệt.

- Nguồn: [INT-005/05](../../02-requirement-elicitation/interviews/INT-005.md#ans-005-05), [INT-005/08](../../02-requirement-elicitation/interviews/INT-005.md#ans-005-08), [INT-005/10](../../02-requirement-elicitation/interviews/INT-005.md#ans-005-10), [OBS-007](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [SVF-011](../../02-requirement-elicitation/SURVEY_RESULTS.md#svf-011) là trải nghiệm tổng hợp chứ không tỷ lệ lỗi cổng, [CFX-001](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- Requirement: [FR-012](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), FR-013/026/010/014; NFR-001/002/003/004/007/009. Không nâng catalogue thành Approved từ việc có sơ đồ.
- OQ-001/005/011/014/019, khi liên quan hoàn thì OQ-007 theo [OQ Log](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md); không đổi trạng thái OQ trong lượt này.
- [Tổng quan PROC-005](../PROCESS_ANALYSIS.md#proc-005), [register](../PROCESS_REGISTER.md#proc-005), [BPMN tooling](../../project-control/BPMN_TOOLING.md). Chi tiết BRL/UC/AC/Screen/API/TC và kiểm triển khai còn Planned/Not Run đúng phase; tên nghiệp vụ tiền ở đây chưa là schema dữ liệu baseline.
