# MODEVA — Customer Journey Map (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-005 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 03.01 |
| Trạng thái | 3 journey giả thuyết, AS-IS/TO-BE tổng quan; chưa nghiên cứu/đo khách thật |

## Phạm vi và cách đọc

**Mô phỏng phục vụ học tập.** [Persona](PERSONAS.md), [quy trình](PROCESS_REGISTER.md) và [GAP/BPI](GAP_ANALYSIS.md) giúp dựng hành trình; không có session recording, cuộc mua thật, khảo sát cảm xúc hoặc funnel analytics. Cảm xúc/nguy cơ dưới đây là giả thuyết BA, không điểm hài lòng đo được. Nhân viên phía sau là trách nhiệm đề xuất, không người thật đã nhận SLA.

AS-IS là cách đáp ứng bằng quầy/tin nhắn/phiếu/Excel trong kịch bản. TO-BE là trải nghiệm mong muốn chưa có ứng dụng. Không gộp hai cột để tạo lịch sử như khách đã dùng website MODEVA. Các journey là **ba ca riêng**, không ghép receipt/hủy/đổi trái logic vào cùng đơn. Không suy tần suất, conversion, doanh thu hoặc thời gian phục vụ từ ba ca.

<a id="cj-001"></a>
## CJ-001 — Mua lần đầu từ xa, có nhánh kết quả thanh toán chưa rõ

**Persona:** PER-001. **Ca dựng:** `SIM-CJ-01`, chọn đúng một biến thể qua ảnh/màu/size; chưa gán giao dịch hoặc người thật. Online là mock trong TO-BE, AS-IS không có gateway MODEVA. **Mục tiêu khách:** biết mua được gì, tổng cần trả và kết quả đã chắc/chờ gì.

| Chặng | Nhu cầu khách / cảm xúc giả thuyết | AS-IS mô phỏng | TO-BE Proposed / frontstage | Backstage và trace | Điểm gãy / ứng xử dự kiến |
|---|---|---|---|---|---|
| 1. Khám phá | Tìm đúng mẫu, có thể tò mò nhưng chưa chắc ảnh nào | Xem bài đăng, gửi ảnh hỏi nhân viên | Tìm/lọc/chi tiết, chọn mẫu có nguồn ảnh/size | SH-003/004; PROC-002/012, FR-001/002, BPI-001 | Không tìm thấy/ảnh giống: hỏi bổ sung hoặc báo không có, không tự chọn thay |
| 2. Chọn size và tổng dự kiến | Muốn rõ biến thể/tổng, có thể phân vân size/mã | Hỏi size/giá/ưu đãi và nhờ tra kho | Size guide đúng mẫu, lượng có thể mua, giỏ/tổng dự kiến, lý do mã không áp dụng | PROC-002/003/007/013, FR-003/008/017, BPI-004/006 | Xem/giỏ không giữ; hết size phải giải thích lựa chọn khác, không hứa ngày có hàng |
| 3. Xác nhận thông tin mua | Biết địa chỉ/SKU/tổng trước đồng ý | Nhân viên chép thông tin vào phiếu/Excel, hỏi lại phần thiếu | Checkout hoặc nhân viên ghi request; xác nhận dữ liệu hiện tại/snapshot và tham chiếu | SH-003/005; PROC-004/006, FR-004/006/009, BPI-002/003 | Thiếu dữ liệu/giá đổi: giữ chờ và nêu cần gì; chưa báo đặt thành công |
| 4. Biết kết quả tiền/đơn | Có thể lo khi màn hình không trả kết quả, chưa đo cảm xúc | Nhắn hỏi/đưa nguồn tham chiếu; ảnh chuyển không tự chứng minh thu | Mock trả kết quả rõ hoặc đang xác minh; khách tra cùng tham chiếu thay trả lần nữa | SH-005; PROC-005/007, FR-013, NFR-004/009, BPI-005 | Mất phản hồi/tiền muộn: không hứa thu/đơn xong; chưa tự tạo thêm đơn hoặc giữ lần nữa |
| 5. Theo dõi và nhận | Biết đã nhận yêu cầu hay đã gửi, có thể cần đầu mối hỗ trợ | Hỏi ORD, kiểm nguồn giao thủ công | Tra đơn của mình, nguồn/mốc, nội dung cần hỗ trợ; notification nếu được chọn sau | SH-004/005, carrier mock; PROC-008, FR-014/028/032/039 | Nguồn báo giao/khách chưa nhận: có việc kiểm, không tự xóa phản ánh hoặc hoàn tiền |
| 6. Sau nhận | Biết điều kiện/hướng liên hệ, không cần học thuật ngữ nội bộ | Hỏi người bán khi có nhu cầu | Chính sách/đầu mối, hồ sơ hậu mãi liên kết đơn khi cần | PROC-010, FR-020/031; BPI-007/010 | Không hứa7/30 ngày/miễn phí; case đổi size tách thành CJ-003, không giả đã xảy ra ở ca này |

**Moment of truth:** lúc shop xác nhận đúng SKU/tổng và lúc trả kết quả chưa rõ. Nội dung thông báo dự kiến chỉ là lời giải thích nghiệp vụ: “đã nhận yêu cầu, đang kiểm kết quả theo tham chiếu”; không hiển thị thành công nếu hệ thống chưa xác nhận. Không hứa thời gian xử lý cụ thể khi OQ chưa chốt.

**Nguồn:** [INT-006/01](../02-requirement-elicitation/interviews/INT-006.md#ans-006-01), [INT-006/10](../02-requirement-elicitation/interviews/INT-006.md#ans-006-10), [INT-006/11](../02-requirement-elicitation/interviews/INT-006.md#ans-006-11), [OBS-002/007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007). **BO:**001/002/003/004/007; **PP:**001/002/004/007. **OQ:**001/002/004/014/017/018/019/020/023. **Kiểm tiếp:** sau prototype thử tác vụ chọn–xác nhận–tra kết quả ở nhánh thuận lợi/thất bại/chưa rõ, không gọi journey map là usability test.

<a id="cj-002"></a>
## CJ-002 — Mua quầy thuận lợi, kèm nhánh chiếc cuối

**Persona:** khách SH-006 được phục vụ bởi PER-003; PER-004 kiểm kho khi cần. **Ca chính:** `SIM-CJ-02A`, một áo đen M250.000đ, không ưu đãi, dữ liệu khớp, tiền mặt mô phỏng. **Biến thể riêng:** `SIM-CJ-02B` có một SKU cuối và yêu cầu social đồng thời; không giả biến thể này là mọi lần mua quầy.

| Chặng | Nhu cầu / cảm xúc giả thuyết | AS-IS mô phỏng | TO-BE Proposed | Backstage/trace | Điểm kiểm và phản ví dụ |
|---|---|---|---|---|---|
| 1. Xem/thử | Tìm món phù hợp, có thể quyết định nhanh nếu thông tin đủ | Xem hàng/nhãn, thử, hỏi E02 | Nhân viên tra đúng SKU/guide, vẫn hỗ trợ trực tiếp | PROC-002/012; BPI-001, FR-001/002 | Không buộc khách thao tác web để mua tại quầy |
| 2. Chốt món/giá | Biết đúng màu/size và tổng | Đối chiếu phiếu, báo250.000đ | POS cùng nguồn giá/tồn; xác nhận số lượng/tổng | PROC-007/013/015; FR-011/017/018 | Ca thường lệ không cần owner duyệt; ca cuối phải cam kết chung, không tự ưu tiên quầy |
| 3. Ghi nhận/thu | Không nhập quá nhiều dữ liệu cho ca đơn giản | Ghi bán/thu trên phiếu mô phỏng | Ghi đơn/thu đúng nguồn, khách ẩn danh hợp lệ nếu không cần định danh | PROC-004/005/015; BPI-002/010, FR-004/006/012 | Không ép đăng ký; gián đoạn phải tra kết quả, không thu/giữ lặp hoặc hứa offline |
| 4. Nhận hàng | Nhận đúng món, có thể thấy thuận lợi nếu khớp | Giao đúng áo, không cần hỏi lại ở caA | Giao và lưu dấu vết phù hợp, cập nhật lượng một lần | SH-003; PROC-015/007, FR-025 | Không bắt chuyến carrier cho giao quầy; trường hợp hết SKU trả kết quả/lựa chọn rõ |
| 5. Cần hỗ trợ sau đó | Biết đầu mối và điều kiện | Liên hệ người bán, tra phiếu gốc | Có đường tìm giao dịch và tiếp nhận yêu cầu theo quyền | PROC-010/014, FR-020/031 | Không biến không có account thành không được hỗ trợ; chưa hứa policy chưa chốt |

**Điểm cần giữ:** caA đúng ngay là phản ví dụ quan trọng, cải tiến không được thêm duyệt mọi thay đổi nhỏ hoặc làm chậm người mua chỉ để thu thêm dữ liệu. Biến thểB cần đường không hứa được chiếc cuối và gợi ý lựa chọn có consent, không ghi tồn âm để giữ doanh số.

**Nguồn:** [OBS-001](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001), [OBS-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [INT-003/01](../02-requirement-elicitation/interviews/INT-003.md#ans-003-01). **BO:**001/002/003/007, **PP:**001/002/003/007, **OQ:**001/002/004/006/012/014/015. **Kiểm tiếp:** so cùng loại tác vụ/ca trước sau khi được phép đo; không so vài giây dựng cảnh với baseline12 phút hoặc gán tiền lương tiết kiệm.

<a id="cj-003"></a>
## CJ-003 — Sau mua: muốn đổi từ M sang L nhưng L hết

**Persona:** PER-002; PER-005 phối hợp PER-004/PER-006 và owner khi cần quyết định. **Ca riêng:** `SIM-CJ-03` đã nhận hàng; không trộn vào đơn hủy chưa nhận của ca khác. **Mục tiêu khách:** được giải thích điều kiện, biết kết quả và tự chọn phương án thực hiện được.

| Chặng | Nhu cầu / cảm xúc giả thuyết | AS-IS mô phỏng | TO-BE Proposed / frontstage | Backstage/trace | Điểm gãy và cách xử lý dự kiến |
|---|---|---|---|---|---|
| 1. Liên hệ | Biết bắt đầu ở đâu, có thể chưa nhớ mã đơn | Nhắn người bán, tìm lại phiếu/tin | Tiếp nhận có đầu mối, xác minh đúng người/đơn phù hợp | PROC-001/010, FR-005/020/031; BPI-002/007 | Không tiết lộ lịch sử theo tên/số dùng chung hoặc ép account như điều kiện ngầm |
| 2. Hiểu điều kiện | Biết cần cung cấp gì và có thể bị từ chối không | Nhân viên hỏi tình trạng/lý do, tra policy giả định chưa chốt | Ghi yêu cầu kể cả từ chối, giải thích điều kiện/nguồn | SH-005/002; PROC-010, OQ-010 | Không đặt thời hạn7/30 ngày hay miễn phí; consent không thay điều kiện/quyền |
| 3. Hàng về và kiểm | Biết nhận về khác đã duyệt, có thể chờ nhưng chưa đo cảm xúc | Nhận/kiểm và ghi chú rời | Báo đã nhận/chờ kiểm theo nguồn; tách lượng chờ kiểm khỏi sẵn bán | SH-004; FR-020/025, BPI-004/007 | Không cộng lại tồn hoặc báo hoàn khi mới có hàng vật lý |
| 4. Size L không còn | Muốn lựa chọn khả thi, có thể thất vọng nhưng chưa đo | Hỏi lại kho/khách, không có căn cứ hứa ngày | Giải thích hết L và các lựa chọn chờ/mẫu khác/hoàn tùy điều kiện | PROC-007/010; FR-010/021/022 | Không tự đổi màu/size hoặc hứa ngày; không giả survey quyết định phương án khách chọn |
| 5. Đồng ý phương án | Biết chênh lệch/ảnh hưởng và ai đang xử lý | Trao đổi, ghi lại lựa chọn trong kịch bản | Lưu lựa chọn/consent và quyết định đủ quyền, kiểm/giữ được hàng thay trước hứa | SH-002/005; BPI-007/009, OQ-007 | Thiếu reviewer giữ chờ; owner và account Admin khác vẫn một người |
| 6. Thực hiện và tra kết quả | Biết đã thực hiện hay đang xác minh | Hỏi lại nguồn thu/đổi/hoàn | Ghi tác động kho/hoàn mock có tham chiếu, báo kết quả hoặc chờ rõ | PROC-005/010/014; NFR-004/009 | Nhận kết quả lặp không tạo lần hoàn/lượt tăng tồn khác; không hứa tiền thật |

**Cách khép case:** chỉ gọi hoàn tất khi nghĩa vụ đã được quyết định và kết quả tương ứng đủ nguồn; nếu khách chưa chọn hoặc kết quả chưa rõ thì giữ việc chờ. Core dùng hồ sơ/kiểm/hoàn có kiểm soát, chưa tự động hóa toàn workflow FR-021; không có nút đổi thành công giả.

**Nguồn:** [INT-006/09](../02-requirement-elicitation/interviews/INT-006.md#ans-006-09), [OBS-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004), [CFX-005](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [SVF-010](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-010). **BO:**001/006/008/009, **PP:**001/006/008/009, **OQ:**006/007/010/018/019. **Phản ví dụ:** hàng đạt và size thay còn sẵn có thể xử lý thuận lợi; survey9/16 NONE không bị loại. **Kiểm tiếp:** nhánh được/từ chối/chờ và khách không đồng ý thay; không đặt điểm cảm xúc hoặc số ngày xử lý từ bài dựng.

## Cơ hội kiểm trải nghiệm và giới hạn

Các điểm cần thử: chọn đúng mẫu, hiểu tổng/giữ hàng, xác nhận địa chỉ, tra kết quả chưa rõ, biết đầu mối và hiểu lựa chọn hậu mãi. Dùng thông tin đúng nhu cầu thay thuật ngữ triển khai; không bắt khách hiểu callback/idempotency hoặc tự giải quyết đối soát nội bộ. Tác vụ phía sau phải có owner/quyền/source để lời giải thích phía trước có căn cứ.

Chưa có prototype, người dùng thật hoặc kết quả thử. Điều kiện thử/khả năng tiếp cận/thời gian vẫn OQ-015/021; ngưỡng/SLA/policy không được chốt bằng journey. Không thay80 requirement/MoSCoW/24 OQ hoặc tuyên bố đạt BO. BPMN chi tiết và UAT sản phẩm Not Run.

<!-- p07-journey-refinement:start -->

## bước 07.01 — Journey sang Screen ID (mô phỏng)

Giữ nguyên nội dung/nguồn Phase3 phía trên. Đây là refinement thiết kế Proposed, chưa nghiên cứu hoặc đo tác vụ thật; không đổi headcount/policy hoặc coi gallery là sản phẩm. [UX Foundation](../07-ui-ux-design/UX_FOUNDATION.md), [Screen Register](../07-ui-ux-design/SCREEN_REGISTER.md).

- CJ-001: Chọn SKU→xem tổng/consent→mock→tra kết quả. Mất phản hồi vẫn tra own intent khi chưa biết Order ID, không thu/tạo đơn mới. [SCR-002](../07-ui-ux-design/SCREEN_REGISTER.md#scr-002), [SCR-003](../07-ui-ux-design/SCREEN_REGISTER.md#scr-003), [SCR-004](../07-ui-ux-design/SCREEN_REGISTER.md#scr-004), [SCR-005](../07-ui-ux-design/SCREEN_REGISTER.md#scr-005), [SCR-006](../07-ui-ux-design/SCREEN_REGISTER.md#scr-006), [SCR-007](../07-ui-ux-design/SCREEN_REGISTER.md#scr-007), [SCR-012](../07-ui-ux-design/SCREEN_REGISTER.md#scr-012), [SCR-017](../07-ui-ux-design/SCREEN_REGISTER.md#scr-017), [SCR-043](../07-ui-ux-design/SCREEN_REGISTER.md#scr-043).
- CJ-002: Quầy250.000đ trong caA không ép account hoặc duyệt mọi sửa nhỏ. CaB tranh chiếc cuối dùng cùng nguồn cam kết, không ưu tiên quầy. [SCR-023](../07-ui-ux-design/SCREEN_REGISTER.md#scr-023), [SCR-025](../07-ui-ux-design/SCREEN_REGISTER.md#scr-025), [SCR-020](../07-ui-ux-design/SCREEN_REGISTER.md#scr-020), [SCR-022](../07-ui-ux-design/SCREEN_REGISTER.md#scr-022), [SCR-034](../07-ui-ux-design/SCREEN_REGISTER.md#scr-034).
- CJ-003: M→L hết: ghi nhu cầu/lựa chọn, nhận/kiểm và xét theo policy. Core không có workflow đổi đầy đủ hoặc thu chênh tự động. [SCR-012](../07-ui-ux-design/SCREEN_REGISTER.md#scr-012), [SCR-014](../07-ui-ux-design/SCREEN_REGISTER.md#scr-014), [SCR-015](../07-ui-ux-design/SCREEN_REGISTER.md#scr-015), [SCR-028](../07-ui-ux-design/SCREEN_REGISTER.md#scr-028), [SCR-031](../07-ui-ux-design/SCREEN_REGISTER.md#scr-031), [SCR-016](../07-ui-ux-design/SCREEN_REGISTER.md#scr-016), [SCR-032](../07-ui-ux-design/SCREEN_REGISTER.md#scr-032), [SCR-033](../07-ui-ux-design/SCREEN_REGISTER.md#scr-033).

<!-- p07-journey-refinement:end -->
