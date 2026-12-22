# PROC-004 — Đặt hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-010 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần / Process ID | bước 03.03 / PROC-004; alias PR-004 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng; TO-BE Proposed, non-executable, chưa policy baseline hoặc ứng dụng |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Tiếp nhận đúng ý định mua, tạo bản đơn có căn cứ và tra được kết quả khi gửi lại. Chủ quy trình đề xuất là xử lý đơn SH-005 (E05); bán hàng SH-003 (E02/E03), khách SH-006 và kho SH-004 (E04) tham gia. Quản lý SH-002 xử lý trường hợp cần đối chiếu theo quyền chưa chốt, không thêm nhân viên hoặc ép khách quầy tạo tài khoản.

AS-IS là gom tin/phiếu/Excel, kiểm kho thủ công; chưa website checkout MODEVA. TO-BE nhận bàn giao giỏ từ [PROC-003](PROC-003.md), đồng thời nhận yêu cầu do nhân viên nhập cho quầy/social. Pool người yêu cầu black-box gồm khách hoặc nhân viên tương tác; pool còn lại là shop thủ công hoặc ứng dụng. Lane AS-IS tách bán hàng, xử lý đơn, kho; lane TO-BE là trách nhiệm ứng dụng, không coi các vai trò nhân viên ở ngoài tổ chức.

Đặt hàng chưa là xác nhận xử lý/đã thu. PROC-007 cung cấp bước kiểm/cam kết SKU chung; PROC-005 xử lý nghĩa vụ/kết quả tiền; PROC-006 xét xác nhận đơn. Ba bước có phụ thuộc điều kiện, không mặc định mọi phương thức phải thu trước. Chỉ phân tích interface của PROC-007 ở đây, chưa vẽ chi tiết phần bước 03.04.

## Trigger, input, output và điều kiện

- **Trigger:** khách xác nhận ý định mua tại checkout/quầy/social, hoặc gửi lại yêu cầu trước đó chưa rõ kết quả.
- **Input:** SKU/size/màu/số lượng, dữ liệu khách đủ mục đích, địa chỉ lần mua này, giá/giảm/phí/phương thức được trình, tham chiếu ý định mua và bản dữ liệu. Giỏ chỉ là đầu vào dự kiến; giá/tồn hiển thị cũ chưa là cam kết.
- **Output:** mã đơn và snapshot có nguồn request khi tạo/cam kết được xác nhận; hoặc kết quả đã có, thiếu thông tin, không đồng ý, không cấp được hàng, đang xác minh và người xử lý. Giữ cả yêu cầu không thành, không xóa để làm tỷ lệ lỗi đẹp.
- **Preconditions:** quyền server/định danh phù hợp, nguồn SKU/giá/phí được kiểm; OQ-001/002/003/004/014/018 chưa đóng. Nếu chưa biết thông tin thì trả việc chờ, không giả đủ. Chưa có payment/carrier thật.
- **Postconditions:** cùng ý định/tham chiếu không thêm đơn/giữ/quota; thành công chỉ khi bản đơn và các tác động liên quan được xác nhận nhất quán. Kết quả chưa rõ có đường tra. Không dùng snapshot cũ làm đồng ý cho giá/địa chỉ/SKU vừa đổi.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công mô phỏng | [as-is.bpmn](../../../diagrams/bpmn/PROC-004/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-004/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-004/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-004/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-004/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-004/to-be.png) |

![PROC-004 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-004/to-be.png)

XML BPMN2.0 có BPMNDI, `isExecutable=false`; prefix `PROC004_ASIS_`/`PROC004_TOBE_`. Suffix trong mô tả dưới tra được trong Modeler. Hai message flow tổng hợp request/dữ liệu bổ sung và thông tin/kết quả qua biên hai pool, không phải sequence flow hoặc xác nhận email/SMS tự động. [Editor evidence](../../../diagrams/bpmn/PROC-004/editor-validation.json) ghi kiểm tài liệu, không test đặt hàng trên ứng dụng.

## Main Flow — AS-IS mô phỏng

1. `Start → Collect → Lookup → Repeat`: nhân viên gom mẫu/size/lượng/thông tin từ trao đổi, đọc phiếu và tin trước để nhận biết cùng việc.
2. Nhánh mới/cần xác minh: `Clarify → Enough`, ORD hỏi đúng SKU và địa chỉ hiện tại. Không tự dùng địa chỉ cũ của người cùng số.
3. Khi đủ: `Stock → StockOK`, kho tra nguồn thủ công đúng biến thể. Nguồn báo đủ mới `Quote`, trình giá/phí/tổng và nội dung.
4. Khách đồng ý: `Consent → Sheet → Reply → End`, ghi bản chốt/nguồn và bàn giao người xử lý. Chưa giả phần mềm khóa tồn hoặc đã thu tiền.

**Alternative Flow:** đã đối chiếu cùng việc ở `Repeat` thì `Existing → OldReply → OldEnd`, trả bản đã ghi, không ghi thêm phiếu. Khách không đồng ý giá/nội dung thì `Stop → StopEnd`, ghi kết quả không thành. Nhận biết thủ công này chưa bảo đảm dedup xuyên kênh.

**Exception Flow:** thông tin thiếu/chưa rõ đi `Ask → Wait`; kho thiếu/chưa rõ đi `NoStock → NoEnd`, hỏi lựa chọn thay vì tự đổi size/hứa hàng đang về. Khe thời gian giữa `Stock` và `Sheet` có thể tạo hai lời hứa cho chiếc cuối như OBS-003; sơ đồ phản ánh rủi ro AS-IS, không tuyên bố kiểm đồng thời an toàn.

## Main Flow — TO-BE Proposed

1. `Start → Receive → Lookup → Outcome`: ghi/liên kết request và tra kết quả theo cùng ý định/tham chiếu. Quy tắc định nghĩa ý định, hợp nhất xuyên kênh và thời hạn còn phải đặc tả; không lấy số điện thoại làm khóa duy nhất.
2. Chỉ khi **chắc chắn chưa xử lý** mới `Prepare → Ready`: kiểm server đúng SKU, số lượng, khách/địa chỉ, giá/ưu đãi/phí và tính hợp lệ thông tin. Không giữ từ bước giỏ.
3. `Quote → Decision → Accept`: trình rõ bản mua/tổng/phương thức và nhận đồng ý gắn với bản còn hiệu lực. Nếu đầu vào/giá thay đổi phải trình lại, không tự dùng chấp thuận cũ.
4. `Commit`: kiểm/cam kết đúng SKU chung qua interface PROC-007 và quota nếu có, tạo đơn/snapshot/liên kết trong cùng ranh giới nhất quán. Kiểm lại lúc cam kết, không coi query tồn trước đó là đủ cho hai yêu cầu đồng thời.
5. `Result` xác nhận hoàn tất thì `Reply → End`: trả mã đơn, bản đã chốt, điều kiện tiền/xử lý tiếp theo. Đơn khởi tạo **Pending là mapping Proposed**, chưa Confirmed chỉ vì checkout báo đã tiếp nhận; ma trận chuyển trạng thái để Phase4–5.

**Alternative Flow:** `Outcome → Existing → OldEnd` trả kết quả cùng việc mà không thực hiện lại `Commit`; tham chiếu cũ với nội dung khác phải đi xác minh/yêu cầu thay đổi, không trả thành công cho payload mới. `Accept → Stop → StopEnd` ghi chưa đồng ý/bản đã đổi, chưa cam kết. Khách quầy ẩn danh vẫn được nhân viên xử lý đúng phạm vi.

**Exception Flow:**

- `Outcome` chưa rõ/xung đột: `Pending → PendingEnd`; đã có thể có hiệu ứng trước khi mất phản hồi, không tạo mới mù.
- `Ready` thiếu/không chắc: `Fix → FixEnd`, chỉ rõ cần bổ sung/xác nhận giá; không hứa phí/miễn ship khi nguồn chưa có.
- `Result` từ chối đã xác nhận: `Reject → NoEnd`, ví dụ SKU cuối không cấp được hoặc quota không đạt; không báo đặt thành công. Từ chối nghĩa là biết không có cam kết thành công/đã xử lý bù đủ; trường hợp cập nhật dở chưa được xác minh phải phân loại chưa rõ.
- `Result` chưa rõ: `Trace → TraceEnd`, giữ tham chiếu, tra đơn/tồn/quota và giao người kiểm trước retry. Lần gửi sau quay lại `Lookup`, không tự gọi `Commit` thêm lần nữa. Cơ chế lưu/dedup/bù chưa thiết kế ở BPMN này.

## Business Rules — rule note Proposed

Các mã cục bộ dưới đây không phải BRL toàn cục đã baseline hoặc TC đã Passed.

| Note | Nội dung và căn cứ | Phần còn mở |
|---|---|---|
| PROC-004-R01 | Giữ request trước/sau không thành và liên kết một ý định, không đếm mỗi tin là một request. FR-004, OBS-002 | OQ-002/018: valid request, hợp nhất/định danh |
| PROC-004-R02 | Snapshot SKU/lượng/giá/giảm/phí/địa chỉ không bị catalogue mới ghi đè. FR-006/009/017, WSD-003 | OQ-003/004: trường/mốc, công thức phí/rounding |
| PROC-004-R03 | Tại mốc hợp lệ tạo đơn, kiểm và cam kết nguồn chung, không âm/không hứa hàng chờ kiểm. CFX-001, FR-010, NFR-003/005 | OQ-001: TTL/nhả; PROC-007 chi tiết phần sau |
| PROC-004-R04 | Nhận lại cùng việc không thêm đơn/cam kết/quota; chưa rõ phải tra. NFR-004/009 | OQ-014/019: cơ chế, lỗi từng bước/kết quả muộn |
| PROC-004-R05 | Core một mã cấp đơn có tương thích giá giảm rõ; FR-018 kiểm quota cùng cam kết, không chiếm ở giỏ. Full scope stacking FR-041 vẫn giữ. CFX-004 | OQ-004: bảng tương thích, quota/khôi phục |
| PROC-004-R06 | Tiếp nhận đơn, Confirmed, thu tiền, giữ tồn và chờ việc là các chiều khác nhau. FR-014/012/013 | State machine/quyền Phase4–5; không thêm trạng thái đơn thứ chín |

## Tình huống kiểm mô hình — chưa chạy ứng dụng

Tất cả mã, địa chỉ dạng token và tiền sau là fixture mô phỏng, không PII hoặc báo giá thật. Mục tiêu là giải thích kỳ vọng nghiệp vụ, không báo concurrency test/TC Passed.

| Scenario | Dữ liệu/diễn biến dựng | Đường / kết quả mong đợi |
|---|---|---|
| P033-004-S01 | `SIM-REQ-02`, “M màu kem” chưa rõ mẫu, `ADDR-OLD` khác `ADDR-NEW` | AS-IS `Clarify/Ask`; TO-BE `Fix`, hỏi SKU/địa chỉ lần này, chưa tạo đơn |
| P033-004-S02 | Cùng tham chiếu gửi lần hai sau mất màn hình kết quả | `Lookup → Existing` nếu biết kết quả; chưa rõ thì `Pending`, không tạo đơn/giữ thêm |
| P033-004-S03 | Một SKU đủ bán1, hai kênh A/B cùng muốn1 | Chỉ một cam kết hợp lệ; bên còn lại `Reject` hoặc chờ xác minh, không âm/ưu tiên quầy tùy ý |
| P033-004-S04 | Tiền hàng400.000đ, mã A15% trần50.000đ, phí fixture30.000đ được trình riêng | Giảm50.000đ, còn350.000đ + phí30.000đ = tổng380.000đ; chỉ tạo snapshot sau đồng ý, không là policy vận chuyển thật |
| P033-004-S05 | Khách đã đồng ý tổng380.000đ nhưng giá/địa chỉ vừa đổi | `Accept → Stop`, cần bản mới và đồng ý lại; không dùng consent cũ |
| P033-004-S06 | Lưu đơn xong nhưng trả kết quả cam kết chưa rõ | `Trace/TraceEnd`, không báo toàn bộ thành công hoặc tự nhả/ghi lại khi chưa biết hiệu ứng |
| P033-004-S07 | Cùng tham chiếu cũ nhưng payload đổi SKU/lượng | Tra/xác minh xung đột, không coi là tạo đơn mới hoặc trả thành công bản cũ cho yêu cầu mới |
| P033-004-S08 | Khách quầy không có account, nhân viên nhập đủ | Đi cùng kiểm nguồn/cam kết; không ép đăng ký, không tạo sổ tồn riêng |
| P033-004-S09 | Chỉ có hàng đang về hoặc hàng trả chờ kiểm | `Reject`, không hứa như sẵn bán; hỏi lựa chọn cần khách đồng ý |
| P033-004-S10 | Quota không đủ hoặc nguồn quota không rõ tại cam kết | Từ chối có căn cứ hoặc `Trace`, không tạo nửa đơn/nửaquota rồi báo xong |

Đã rà đường đi/đối chiếu mô tả; các kỳ vọng trên còn phải chuyển thành BRL/UC/AC/TC và kiểm thật sau thiết kế/code. App/workflow execution/UAT **Not Run**.

## Pain Points, Improvement Opportunities và truy nguồn

PP-002/003/006: dữ liệu rời/đổi người/khách phân tán; bổ sung PP-001 ở mốc kiểm tồn. Cải tiến đề xuất: một bản hiện hành, ghi cả request không thành, người phụ trách và đường tra kết quả; chưa khẳng định giảm lỗi/thời gian thực tế. BO-001/002/003/006/007/009 liên quan kiểm lời hứa, dữ liệu, trải nghiệm và giải thích giá/audit; không dùng ca minh họa làm số đo KPI.

- Nguồn chính: [INT-005/03](../../02-requirement-elicitation/interviews/INT-005.md#ans-005-03), [OBS-002](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002), [OBS-003](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [WSD-003](../../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-003), [CFX-001](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [CFX-004](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).
- Requirement: [FR-004](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), FR-005/006/009/010/016/017/018; NFR-003/004/005/007/009. Catalogue không đổi trạng thái chỉ nhờ vẽ thêm sơ đồ.
- OQ-001/002/003/004/014/018/019 theo [OQ Log](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md). Kỳ vọng từ quy trình không đóng OQ hoặc xác minh baseline Phase1.
- Tổng quan/BO/source có trong [Process Analysis](../PROCESS_ANALYSIS.md#proc-004), [Register](../PROCESS_REGISTER.md#proc-004); BPMN tooling/evidence theo [hướng dẫn](../../project-control/BPMN_TOOLING.md). UC/US/AC/Screen/API/TC/Implementation/Test Result còn Planned/Not Run đúng phase, không tạo trace giả.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

Refinement sau MVP CR-001 bổ sung trước Quote: Customer tùy chọn tải/chọn địa chỉ own → review/edit bản sao, hoặc manual Guest/Customer; lỗi/rỗng về manual, thiếu phone chờ bổ sung. Quote/Consent/Atomic Pending giữ thứ tự. BPMN mới tại diagrams/bpmn/changes/CR-001.bpmn, giữ nguyên file/preview/editor evidence lịch sử.

Đặc tả/acceptance riêng: [CR-001](../../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
