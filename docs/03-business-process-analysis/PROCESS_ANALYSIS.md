# MODEVA — Process Analysis: AS-IS/TO-BE tổng quan (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-002 |
| Version / ngày | 0.6 / 2026-12-20 |
| Phần | bước 03.01, nguồn/trace cập nhật sau bước 03.06 |
| Trạng thái | Tài liệu tổng quan Proposed; BPMN chi tiết theo tracking register, chưa BRL baseline hoặc quan sát thật |

## Cách đọc và giới hạn

**Mô phỏng phục vụ học tập.** Cùng người soạn dựng AS-IS từ transcript/OBS/Scope và đề xuất TO-BE theo catalogue/CFX; không có xác nhận độc lập. [JSON chuẩn](process-model.json), [register/quy ước](PROCESS_REGISTER.md) và [pipeline](../../scripts/process_pipeline.py) giữ ID/field nhất quán. Mỗi khối có đủ14 nhóm mô tả quy trình từ prompt và thêm source/trace/OQ; đây là mức tổng quan, không gọi là30 BPMN đã hoàn tất.

Actor là nhóm vai trò, không phải thêm người: một owner + E01 quản lý, E02/E03 bán hàng, E04 kho, E05 ORD. Owner kiêm Admin vẫn một người. Những ví dụ số dưới đây là hiện vật dựng; không phải log vận hành, thời gian đo hoặc bằng chứng đạt KPI. Main Flow dưới đây là TO-BE đề xuất; AS-IS, Alternative và Exception được tách riêng. Rule notes là hướng/điểm chưa rõ, chưa có BRL đã baseline.

<a id="proc-001"></a>
## PROC-001 — Đăng ký và đăng nhập

**Process ID:** PROC-001. **Mục tiêu:** Nhận diện và cấp truy cập đúng phạm vi cho khách/nhân viên, không đồng nhất tài khoản với danh tính nghiệp vụ chưa xác minh.

**Actor:** SH-006, SH-009, SH-002, SH-003. **Owner đề xuất:** SH-009.

**Trigger:** Khách muốn dùng không gian tài khoản hoặc nhân viên bắt đầu tác vụ cần quyền.

**Input:** Yêu cầu truy cập; Thông tin đăng ký/xác thực mô phỏng; Tập quyền và trạng thái tài khoản cần đặc tả.

**Output:** Kết quả đăng ký/xác thực hoặc từ chối có lý do phù hợp; Phiên truy cập đúng phạm vi hoặc đã đăng xuất; Dấu vết cấp/thu quyền theo policy.

**Preconditions:** AS-IS không có tài khoản website MODEVA; TO-BE có ma trận quyền được chốt trước code; bước 03.01 chưa có ứng dụng.

### AS-IS — Digital absent; manual analogue

1. Khách mua quầy hoặc nhắn qua kênh xã hội; nhân viên nhận diện theo cuộc trao đổi và thông tin khách cung cấp.
2. Tên/số liên hệ hoặc địa chỉ được chép vào phiếu/Excel trong kịch bản; không có bước khách đăng nhập MODEVA.
3. Người tiếp nhận hỏi lại khi không chắc; cách giao quyền xem/sửa dữ liệu nội bộ còn chưa được xác nhận.

### Main Flow — TO-BE Proposed

1. Phân biệt Guest, Customer và tài khoản nhân viên theo nhiệm vụ; tiếp nhận đăng ký/đăng nhập đúng luồng.
2. Kiểm dữ liệu/trạng thái/xác thực và quyền server; chỉ cho truy đối tượng thuộc phạm vi được phép.
3. Trả kết quả có thể hiểu, quản lý phiên/đăng xuất và dấu vết phù hợp; không lấy việc ẩn nút làm kiểm quyền.

**Alternative Flow:**

- Khách quầy không có tài khoản vẫn được ghi đơn qua nhân viên, không ép đăng ký để nhập nhanh.
- Không đủ căn cứ liên kết khách cũ thì giữ riêng và xử lý xác minh, không tự gộp.

**Exception Flow:**

- Thông tin trùng hoặc không khớp: không tiết lộ lịch sử người khác.
- Tài khoản bị thu quyền/phiên không hợp lệ: dừng tác vụ và thông báo phù hợp; không mượn account.

**Postconditions:**

- Không có phiên/quyền mới nếu thất bại
- Hồ sơ khách, tài khoản và quyền giữ quan hệ có căn cứ

**Business Rules — ghi chú Proposed, chưa BRL:**

- Quyền phải kiểm ở server và theo đối tượng; ma trận chi tiết còn OQ-006.
- Owner kiêm Admin vẫn một người; chưa có BRL hoặc thiết kế session được baseline.

**Improvement Opportunities:**

- Giảm nhận nhầm khách và chia sẻ account
- Ghi rõ ai cấp/thu quyền, không tăng nhân sự giả

**Pain Points:** [PP-006](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-006), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-006, BO-009.

**Requirements:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-006), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-018).

**Nguồn mô phỏng/Scope:** [INT-006/ans-006-07](../02-requirement-elicitation/interviews/INT-006.md#ans-006-07), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-003/ans-003-08](../02-requirement-elicitation/interviews/INT-003.md#ans-003-08).

<a id="proc-002"></a>
## PROC-002 — Tìm kiếm và lựa chọn sản phẩm

**Process ID:** PROC-002. **Mục tiêu:** Chọn đúng mẫu/màu/size dựa trên thông tin có nguồn, phân biệt xem hàng với cam kết tồn.

**Actor:** SH-003, SH-004, SH-006. **Owner đề xuất:** SH-003.

**Trigger:** Khách có nhu cầu xem hoặc hỏi một mặt hàng.

**Input:** Ảnh/mã/thuộc tính khách quan tâm; Catalogue/bảng size/giá có nguồn; Thông tin lượng có thể hứa từ PROC-007.

**Output:** Lựa chọn SKU hoặc kết quả chưa chọn/hết hàng; Thông tin size/giá/tồn được giải thích; Danh sách lựa chọn cho PROC-003 hoặc yêu cầu cho PROC-004.

**Preconditions:** Không có website MODEVA AS-IS; TO-BE dữ liệu mẫu/SKU được quản lý ở PROC-012.

### AS-IS — Manual simulated

1. Khách xem tại quầy hoặc gửi ảnh/bài đăng qua tin nhắn; nhân viên tìm mẫu gần giống trong danh sách thủ công.
2. Nhân viên hỏi size/màu và nhờ kho xem lại khi chưa chắc; nhãn M không tự bảo đảm cùng số đo giữa mẫu.
3. Khách thử hoặc hỏi thêm; ca thuận lợi chọn đúng ngay, ca thiếu thông tin phải trao đổi lại.

### Main Flow — TO-BE Proposed

1. Khách/nhân viên tra danh mục, tìm/lọc/sắp xếp và xem chi tiết có ảnh/size guide gắn mẫu.
2. Chọn biến thể hợp lệ, đọc lượng sẵn bán đúng nghĩa và giá dự kiến; không giữ hàng ở bước xem.
3. Chuyển lựa chọn sang giỏ hoặc tiếp nhận yêu cầu; phần bộ sưu tập/wishlist là full scope sau core, không coi đã có ở AS-IS.

**Alternative Flow:**

- Không tìm được mẫu: ghi thông tin cần bổ sung, không tự chọn mẫu gần giống thay khách.
- Hết size: giải thích lựa chọn khác/chờ nếu có căn cứ, khách có quyền không mua.

**Exception Flow:**

- Ảnh/bảng size thiếu nguồn hoặc dữ liệu lỗi: đánh dấu cần kiểm, không gán như thông tin hãng xác nhận.
- Lượng vừa thay đổi: kiểm lại ở PROC-007 trước cam kết, không dùng màn hình tra cũ làm bằng chứng giữ.

**Postconditions:**

- Chỉ có lựa chọn đã xác nhận thuộc tính, chưa tạo nghĩa vụ giữ/thu
- Yêu cầu không thành mua được ghi đúng khi đủ tiêu chí cần chốt

**Business Rules — ghi chú Proposed, chưa BRL:**

- Hàng đang về/đã dành/chờ kiểm không được hứa như sẵn bán.
- Wishlist không giữ tồn; review đã mua và moderation là năng lực bổ trợ full scope, eligibility còn OQ-024.

**Improvement Opportunities:**

- Tra một nguồn SKU/size thay ảnh/tên rời rạc
- Giữ phản ví dụ ca quầy đơn giản, không thêm phê duyệt không cần thiết

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-003](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-003). **BO:** BO-001, BO-002, BO-003.

**Requirements:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014).

**Open Questions:** [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017), [OQ-024](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-024).

**Nguồn mô phỏng/Scope:** [INT-006/ans-006-01](../02-requirement-elicitation/interviews/INT-006.md#ans-006-01), [OBSERVATION_NOTES/obs-001](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001), [SURVEY_RESULTS/svf-004](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-004).

<a id="proc-003"></a>
## PROC-003 — Quản lý giỏ hàng

**Process ID:** PROC-003. **Mục tiêu:** Giữ tập lựa chọn và tổng dự kiến rõ ràng trước khi khách xác nhận mua, không khóa tồn chỉ vì quan tâm.

**Actor:** SH-006, SH-003. **Owner đề xuất:** SH-003.

**Trigger:** Khách thêm/bớt hoặc đổi số lượng biến thể đang xem.

**Input:** SKU/số lượng lựa chọn; Giá và điều kiện giảm dự kiến từ PROC-013.

**Output:** Giỏ/nháp lựa chọn cập nhật; Tổng dự kiến và lý do thay đổi; Dữ liệu sang PROC-004 hoặc dừng mua.

**Preconditions:** AS-IS chưa có giỏ hàng số; Lựa chọn SKU đủ xác định từ PROC-002.

### AS-IS — Digital absent; manual analogue

1. Khách gom món tại quầy hoặc nhắn nhiều mẫu; nhân viên ghi nháp các món đang hỏi.
2. Khi khách thay món/số lượng, nhân viên rà lại tin/phiếu; tổng có thể cần báo lại.
3. Nháp này chưa có quy tắc số hóa giỏ và không là cam kết giữ hàng đã được thống nhất.

### Main Flow — TO-BE Proposed

1. Lưu lựa chọn đúng SKU, thêm/xóa/đổi số lượng có kiểm tra.
2. Tính lại tổng dự kiến và điều kiện ưu đãi, phân biệt dự kiến với giá snapshot lúc xác nhận.
3. Khách chọn tiếp tục PROC-004 hoặc bỏ; tới điểm cam kết mới kiểm/giữ ở PROC-007.

**Alternative Flow:**

- Khách bỏ giỏ: không phát sinh nhả kho nếu chưa từng giữ.
- Mua quầy có thể đi từ lựa chọn sang POS, không bắt khách tạo giỏ online.

**Exception Flow:**

- SKU ngừng bán/giá đổi: nêu thay đổi trước khách đồng ý.
- Số lượng không hợp lệ hoặc phản hồi mất: không tự nhân đôi dòng mua.

**Postconditions:**

- Giỏ có lựa chọn hiện hành hoặc rỗng
- Chưa tự tạo đơn/giữ tồn/ghi thu

**Business Rules — ghi chú Proposed, chưa BRL:**

- Xem hàng/thêm giỏ không tự giữ; không tự chọn TTL giỏ hoặc giữ tồn.
- Tổng phải được kiểm lại tại xác nhận, không hứa giá cũ vô thời hạn.

**Improvement Opportunities:**

- Giảm copy lựa chọn nhiều lần
- Tránh khóa chiếc cuối do giỏ không mua

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-007](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-007). **BO:** BO-001, BO-002, BO-007.

**Requirements:** [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014).

**Nguồn mô phỏng/Scope:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [INT-006/ans-006-04](../02-requirement-elicitation/interviews/INT-006.md#ans-006-04).

<a id="proc-004"></a>
## PROC-004 — Đặt hàng

**Process ID:** PROC-004. **Mục tiêu:** Tiếp nhận đúng ý định mua và nội dung xác nhận, giữ đường tra kết quả kể cả chưa thành đơn.

**Actor:** SH-003, SH-005, SH-006, SH-004, SH-002. **Owner đề xuất:** SH-005.

**Trigger:** Khách muốn xác nhận mua qua quầy/social hoặc checkout website TO-BE.

**Input:** Giỏ/nháp SKU/số lượng; Thông tin nhận hiện tại và căn cứ nhận diện; Giá/giảm/phí, phương thức tiền.

**Output:** Request liên kết đơn hoặc kết quả còn thiếu/từ chối/chưa rõ; Snapshot nội dung đã chốt; Tham chiếu để tra lại và người phụ trách.

**Preconditions:** Định nghĩa valid request còn OQ-002; Giá/địa chỉ cần xác nhận; xem hàng chưa là hứa giữ.

### AS-IS — Manual simulated

1. Nhân viên gom ảnh/mẫu/size/địa chỉ từ cuộc trao đổi rồi ghi phiếu/Excel.
2. Thiếu mã mẫu hoặc địa chỉ mới thì hỏi lại; đổi người có thể phải đọc lại tin.
3. Yêu cầu hết hàng trước tạo dòng đơn và tin gửi lại có nguy cơ bị bỏ/đếm lặp; chưa có số đo tần suất.

### Main Flow — TO-BE Proposed

1. Ghi request và tình trạng đủ/thiếu thông tin, giữ một liên kết cho cùng ý định mua theo quy tắc sẽ chốt.
2. Xác minh khách/địa chỉ hiện tại, trình nội dung/tổng/phương thức để đồng ý; gọi kiểm cam kết PROC-007 tại mốc hợp lệ.
3. Tạo đơn/snapshot và tham chiếu trong ranh giới nhất quán; trả kết quả rõ hoặc chờ xác minh trước retry.
4. Chuyển nghĩa vụ thanh toán PROC-005 và xác nhận/xử lý PROC-006 theo phương thức; không mặc định thu trước hoặc sau cho mọi nhánh.

**Alternative Flow:**

- Khách quầy ẩn danh được nhân viên ghi đúng phạm vi; không ép account.
- Thiếu thông tin: giữ request chờ và người xử lý, chưa hứa hàng/giá vô điều kiện.

**Exception Flow:**

- Hai lần gửi cùng ý định hoặc mất phản hồi: tra tham chiếu trước tạo thêm đơn.
- SKU hết hoặc giá thay đổi trước xác nhận: báo lại lựa chọn, ghi kết quả không thành thay vì xóa.

**Postconditions:**

- Có đúng kết quả/việc chờ truy được, không thành công giả
- Không có hiệu ứng giữ/thu lặp do gửi lại

**Business Rules — ghi chú Proposed, chưa BRL:**

- Snapshot không bị giá catalogue mới đè lịch sử.
- Bàn giao/nguồn request khác với trạng thái đơn; không tự đóng OQ về dedup, quyền sửa hoặc cam kết.

**Improvement Opportunities:**

- Một bản dữ liệu hiện hành thay nhiều mảnh tin
- Giữ cả yêu cầu chưa thành đơn để có nguồn đo đầy đủ

**Pain Points:** [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-003](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-003), [PP-006](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-006), [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001). **BO:** BO-001, BO-002, BO-003, BO-006, BO-007, BO-009.

**Requirements:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-002](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-018](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-018), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019).

**Nguồn mô phỏng/Scope:** [INT-005/ans-005-03](../02-requirement-elicitation/interviews/INT-005.md#ans-005-03), [OBSERVATION_NOTES/obs-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002), [WORKSHOP_NOTES/wsd-003](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-003), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).

<a id="proc-005"></a>
## PROC-005 — Thanh toán

**Process ID:** PROC-005. **Mục tiêu:** Phân biệt khoản phải thu, xác nhận thu và kết quả chưa rõ, không nhân hiệu ứng do gửi lại.

**Actor:** SH-003, SH-005, SH-006, SH-008, SH-002, SH-007, SH-001. **Owner đề xuất:** SH-005.

**Trigger:** Đơn có phương thức/giá trị phải thu hoặc nhận kết quả giao dịch/thu hộ.

**Input:** Đơn/snapshot và phương thức tiền; Tham chiếu mock/COD/phiếu thu; Nguồn đối chứng và mốc thời gian.

**Output:** Nghĩa vụ thu/kết quả thu/chờ xác minh có tham chiếu; Thông tin cho xử lý đơn và PROC-014; Việc cần kiểm nếu đến muộn hoặc không khớp.

**Preconditions:** bước 03.01 không có giao dịch thật; Cần nguồn đủ tin và quy tắc kết quả muộn trước thiết kế.

### AS-IS — Manual simulated

1. Ca quầy ghi thu tiền mô phỏng trên phiếu; ca từ xa theo dõi COD hoặc phản ánh chuyển tiền trong kịch bản.
2. ORD/manager đối chiếu nguồn thủ công; ảnh khách gửi hoặc báo đã giao không tự là xác nhận shop đã nhận tiền.
3. Khi kết quả chưa rõ phải hỏi/tra lại, chưa có gateway MODEVA hoặc webhook thật.

### Main Flow — TO-BE Proposed

1. Tách phương thức/nghĩa vụ phải thu và kết quả thu; dùng mock/sandbox, không xử lý tiền thật.
2. Ghi nguồn/tham chiếu/kết quả duy nhất; ca online chưa rõ đi nhánh xác minh, không báo thành công từ trang quay về.
3. Đối chiếu kết quả với đơn/cam kết; nhận lặp không tạo thêm khoản thu, đến muộn sau hết giữ cần quyết định phù hợp.
4. Chuyển dữ liệu đối soát PROC-014; nghĩa vụ hoàn đi PROC-010, không đảo lịch sử thu.

**Alternative Flow:**

- COD: đơn có thể được giao trong khi shop chưa nhận tiền đối soát.
- Thanh toán thất bại: báo đúng và giữ/nhả theo policy chưa chốt, không tự gộp thất bại đơn với thất bại thu.

**Exception Flow:**

- Phản hồi muộn/trùng/trái nguồn hoặc khách thử lại: giữ tham chiếu và việc kiểm, không thu thêm mặc định.
- Đã thu nhưng lượng đã nhả: không tự hứa lại hàng hoặc hoàn thật; theo OQ-019.

**Postconditions:**

- Kết quả tiền có nguồn hoặc còn chờ, không giả đã xong
- Dấu vết thu/hoàn và đơn giữ liên hệ có thể đối chiếu

**Business Rules — ghi chú Proposed, chưa BRL:**

- Giao thành công khác shop đã thu COD; không tự ghi nhận doanh thu kế toán.
- Mock là nguồn thử, không chứng minh gateway/đối tác production.

**Improvement Opportunities:**

- Kết quả chưa rõ có đường xử lý thay bấm lại mù
- Tách nghĩa vụ và dòng tiền theo kỳ/tham chiếu

**Pain Points:** [PP-004](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-004), [PP-005](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-005), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-001, BO-004, BO-005, BO-009.

**Requirements:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007).

**Open Questions:** [OQ-005](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-005), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019), [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007).

**Nguồn mô phỏng/Scope:** [INT-005/ans-005-05](../02-requirement-elicitation/interviews/INT-005.md#ans-005-05), [OBSERVATION_NOTES/obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [SURVEY_RESULTS/svf-011](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-011), [INT-005/ans-005-08](../02-requirement-elicitation/interviews/INT-005.md#ans-005-08), [INT-005/ans-005-10](../02-requirement-elicitation/interviews/INT-005.md#ans-005-10), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).

<a id="proc-006"></a>
## PROC-006 — Xác nhận đơn hàng

**Process ID:** PROC-006. **Mục tiêu:** Xác nhận đúng bản nội dung và điều kiện xử lý, biết người chịu trách nhiệm trước bàn giao.

**Actor:** SH-005, SH-003, SH-004, SH-002, SH-006, SH-001. **Owner đề xuất:** SH-005.

**Trigger:** Có request/đơn đủ thông tin để xem xét nhận xử lý hoặc có yêu cầu sửa trước bàn giao.

**Input:** Snapshot đơn/request; Kết quả cam kết SKU và nghĩa vụ tiền; Quyền/mốc tác động và việc chờ.

**Output:** Kết quả xác nhận/chưa đủ/từ chối có căn cứ; Bản hiện hành và người phụ trách; Yêu cầu soạn/bàn giao PROC-008.

**Preconditions:** Không mặc định mọi đơn phải trả online trước; Không gọi Confirmed khi chưa đáp ứng điều kiện sẽ được đặc tả.

### AS-IS — Manual simulated

1. E05 đọc phiếu/Excel/tin xác nhận nội dung và hỏi kho; người tạo không luôn là người tiếp tục xử lý.
2. Nếu thiếu dữ liệu hoặc thay ca, hỏi lại và ghi chú rời.
3. Sửa địa chỉ/SKU/giá có thể làm phiếu người sau dùng khác bản mới; đây là rủi ro dựng, không tần suất đã đo.

### Main Flow — TO-BE Proposed

1. Rà bản hiện hành, thông tin đủ, cam kết từ PROC-007 và điều kiện tiền từ PROC-005 theo nhánh.
2. Xác nhận hoặc ghi rõ việc thiếu/chờ và người phụ trách; gửi nội dung khách cần biết.
3. Sửa theo field × mốc × tác động/quyền, giữ trước/sau/lý do; bảo đảm kho/giao dùng bản còn hiệu lực.
4. Chuyển xử lý tiếp theo có dấu vết; hàng đợi nâng cao FR-007 là Should, workaround core vẫn phải có chủ thể/căn cứ.

**Alternative Flow:**

- Không đủ dữ liệu: chờ có người phụ trách, chưa hứa hoàn tất.
- Khách đổi ý đúng mốc: đi nhánh sửa/hủy có kiểm, không coi là lỗi gõ tự động.

**Exception Flow:**

- Hai người sửa hoặc phiếu đã bàn giao: kiểm phiên bản/tác động, dừng thay đổi không được phép.
- Thiếu người duyệt hợp lệ: giữ việc chờ, không cho account khác của cùng người giả duyệt độc lập.

**Postconditions:**

- Trách nhiệm và bản xử lý hiện hành truy được
- Không có thay đổi nhạy cảm ngoài quyền

**Business Rules — ghi chú Proposed, chưa BRL:**

- Giữ tám trạng thái đơn gốc; chờ khách/chờ duyệt có thể là tác vụ, không tự thêm trạng thái thứ chín.
- Ma trận chuyển trạng thái/quyền chưa baseline ở bước 03.01.

**Improvement Opportunities:**

- Giảm đọc lại cả cuộc trao đổi khi đổi người
- Tách sửa thường lệ với thay đổi ảnh hưởng kho/tiền

**Pain Points:** [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-003](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-003), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-002, BO-003, BO-004, BO-009.

**Requirements:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013), [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019).

**Nguồn mô phỏng/Scope:** [INT-002/ans-002-02](../02-requirement-elicitation/interviews/INT-002.md#ans-002-02), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [WORKSHOP_NOTES/wsd-005](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-005), [INT-005/ans-005-03](../02-requirement-elicitation/interviews/INT-005.md#ans-005-03), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).

<a id="proc-007"></a>
## PROC-007 — Kiểm tra và giữ tồn kho

**Process ID:** PROC-007. **Mục tiêu:** Chỉ hứa lượng có thể cam kết đúng SKU, dùng chung quầy/từ xa và bảo toàn dấu vết giữ/nhả.

**Actor:** SH-003, SH-004, SH-005, SH-002, SH-001. **Owner đề xuất:** SH-004.

**Trigger:** Có yêu cầu tra hoặc cam kết/nhả một lượng SKU theo sự kiện hợp lệ.

**Input:** SKU/số lượng/tham chiếu ý định; Sổ lượng đủ điều kiện/đã dành/chờ kiểm; Mốc cam kết/nhả và kết quả tiền/đơn liên quan.

**Output:** Kết quả có thể hứa/không đủ/chưa rõ; Biến động giữ/nhả một lần có nguồn; Lịch sử và cảnh báo cần kiểm.

**Preconditions:** Một nguồn tồn chung, không nhiều kho/ưu tiên kênh tự phát; TTL và điều kiện nhả chưa chốt.

### AS-IS — Manual simulated

1. Quầy/social tra bảng hoặc hỏi E04 ở các thời điểm khác nhau.
2. Trong ca chiếc cuối dựng, cả hai cùng đọc còn1 trước khi cập nhật cam kết chung và có thể cùng hứa.
3. Hàng lỗi/chờ kiểm/đang về dễ bị hiểu như bán được nếu chỉ đọc tổng vật lý; ca khác đủ hàng có thể xử lý thuận lợi.

### Main Flow — TO-BE Proposed

1. Định danh SKU và đọc đúng loại lượng, không coi tra cứu là giữ.
2. Ở điểm cam kết hợp lệ, kiểm/dành chung có tính nhất quán để chỉ một bên nhận chiếc cuối.
3. Ghi giữ/nhả theo nguồn và kết quả, tránh tác động lại khi retry; việc chưa rõ được đối soát.
4. Theo dõi lượng thấp/đang về cho nhập hàng về sau; cảnh báo không tự thành đơn mua.

**Alternative Flow:**

- Không đủ: báo lựa chọn khác/chờ có căn cứ hoặc dừng, không âm kho.
- Mới xem/giỏ: không giữ nên không tự nhả lượng chưa từng cam kết.

**Exception Flow:**

- Tranh chấp SKU cuối: bên không cam kết được nhận kết quả rõ, không tự ưu tiên quầy.
- Hết giữ rồi payment đến muộn hoặc phản hồi mất: giữ việc xác minh, không cấp lại/hoàn lặp ngầm.

**Postconditions:**

- Lượng hứa không vượt lượng được phép
- Giữ/nhả có tham chiếu và không nhân hiệu ứng

**Business Rules — ghi chú Proposed, chưa BRL:**

- Ví dụ mô phỏng trước xuất: đủ điều kiện1/đã dành0/có thể hứa1 → 1/1/0 sau một cam kết.
- Đây không phải thiết kế schema hoặc kiểm concurrency đã chạy; TTL còn OQ-001.

**Improvement Opportunities:**

- Một mốc cam kết thay hai lời hứa trên ảnh chụp tồn
- Phân biệt lượng, nguồn và nhánh kết quả chưa rõ

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-004](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-004), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-001, BO-004, BO-009.

**Requirements:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013).

**Nguồn mô phỏng/Scope:** [OBSERVATION_NOTES/obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [INT-004/ans-004-03](../02-requirement-elicitation/interviews/INT-004.md#ans-004-03), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [INT-004/ans-004-04](../02-requirement-elicitation/interviews/INT-004.md#ans-004-04), [INT-004/ans-004-11](../02-requirement-elicitation/interviews/INT-004.md#ans-004-11), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).

<a id="proc-008"></a>
## PROC-008 — Đóng gói và giao hàng

**Process ID:** PROC-008. **Mục tiêu:** Soạn đúng bản đơn, ghi bàn giao và xử lý nguồn giao nhận/tranh lệch mà không đồng nhất với thu tiền.

**Actor:** SH-004, SH-005, SH-006, SH-007, SH-002, SH-001. **Owner đề xuất:** SH-005.

**Trigger:** Đơn đáp ứng điều kiện soạn/giao hoặc nhận sự kiện/khách phản ánh giao nhận.

**Input:** Bản đơn hiện hành/SKU/địa chỉ; Lượng đã cam kết; Phiếu bàn giao/trạng thái carrier mock/đối chứng khách.

**Output:** Kết quả soạn/bàn giao hoặc việc lệch/chờ; Mốc/nguồn giao nhận; Hồ sơ tranh lệch và thông tin COD cho PROC-005/014.

**Preconditions:** Mô phỏng carrier, không API production hoặc SLA real-time; Sửa đơn đã bàn giao phải qua quy tắc tác động.

### AS-IS — Manual simulated

1. E04 soạn theo phiếu; E05 trao đổi/bàn giao và ghi mốc thủ công trong kịch bản.
2. Thay đổi bản đơn hoặc thiếu mốc có thể khiến người sau dùng nhầm.
3. Khi nguồn báo giao nhưng khách chưa nhận, E05 phải hỏi/kiểm thêm; chưa có tracking MODEVA thật.

### Main Flow — TO-BE Proposed

1. Rà SKU/số lượng/địa chỉ bản còn hiệu lực trước đóng gói.
2. Ghi nhận soạn/bàn giao với nguồn, giờ xảy ra nếu có và giờ ghi riêng; cập nhật trạng thái đúng điều kiện.
3. Nhận dữ liệu carrier mock hoặc nhập có audit; giữ nghĩa kết quả giao riêng khỏi thu COD.
4. Nếu khách phản ánh trái nguồn, mở việc kiểm với người phụ trách/bằng chứng, không xóa một phía để đóng.
5. Notification chủ động chỉ là conditional design; core có đường tra trạng thái, không hứa SMS/email thật.

**Alternative Flow:**

- Đơn quầy giao trực tiếp theo PROC-015, không bắt tạo chuyến carrier.
- Không liên hệ/không giao được: giữ lý do/kết quả nguồn và bước tiếp theo được đặc tả.

**Exception Flow:**

- Thiếu/sai SKU trước giao: dừng bàn giao và kiểm lại, không xuất hàng thay tùy ý.
- Nguồn giao lặp/đến muộn hoặc khách chưa nhận: theo dõi tranh lệch, không tự hoàn/thu hoặc tuyên bố xong.

**Postconditions:**

- Hàng/đơn có nguồn bàn giao và việc còn chờ rõ
- Trạng thái giao không tự xóa nghĩa vụ thu/hoàn

**Business Rules — ghi chú Proposed, chưa BRL:**

- Không sửa giờ giao thành ngày tiền về để khớp báo cáo.
- Kết quả nhận vật lý/kiểm hàng quay về thuộc PROC-010 trước ảnh hưởng lượng bán.

**Improvement Opportunities:**

- Gắn mốc với nguồn và bản đơn
- Có đầu mối khi hai nguồn giao nhận trái nhau

**Pain Points:** [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-004](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-004), [PP-005](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-005). **BO:** BO-002, BO-004, BO-008, BO-009.

**Requirements:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005).

**Open Questions:** [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-020](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-020), [OQ-023](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-023), [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014).

**Nguồn mô phỏng/Scope:** [INT-005/ans-005-11](../02-requirement-elicitation/interviews/INT-005.md#ans-005-11), [INT-006/ans-006-08](../02-requirement-elicitation/interviews/INT-006.md#ans-006-08), [OBSERVATION_NOTES/obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [INT-004/ans-004-03](../02-requirement-elicitation/interviews/INT-004.md#ans-004-03), [INT-004/ans-004-12](../02-requirement-elicitation/interviews/INT-004.md#ans-004-12), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).

<a id="proc-009"></a>
## PROC-009 — Hủy đơn hàng

**Process ID:** PROC-009. **Mục tiêu:** Tiếp nhận hủy và theo dõi kết quả đúng mốc, không nhả kho/hoàn tiền chỉ vì đã nhận yêu cầu.

**Actor:** SH-005, SH-004, SH-006, SH-007, SH-002, SH-001. **Owner đề xuất:** SH-005.

**Trigger:** Khách hoặc vai trò hợp lệ đề nghị hủy đơn.

**Input:** Đơn/bản hiện hành và lý do; Mốc bàn giao/cam kết/thu; Kết quả chặn giao mock hoặc nguồn kiểm.

**Output:** Yêu cầu hủy có tham chiếu; Kết quả chấp nhận/từ chối/chưa rõ; Nghĩa vụ kho/tiền được chuyển xử lý khi đủ căn cứ.

**Preconditions:** Phải biết mốc/nguồn hiện hành; Policy hủy, quyền hoàn và nhả lượng chưa đủ để gọi Approved.

### AS-IS — Manual simulated

1. Khách nhắn hủy; E05 dò phiếu và hỏi hàng đã giao đi chưa.
2. Nếu đã bàn giao, phải liên hệ/kiểm kết quả; lời khách đề nghị không chứng minh chặn thành công.
3. Trong kịch bản ghi rời, ghi chữ hủy quá sớm có thể làm người khác hiểu đã xong và cộng hàng/hoàn thiếu căn cứ.

### Main Flow — TO-BE Proposed

1. Nhận yêu cầu/lý do, kiểm quyền và mốc đơn/giao/tiền.
2. Nếu còn được hủy trước bàn giao, xử lý trạng thái và giữ/nhả theo điều kiện đã đặc tả.
3. Nếu đã bàn giao, theo dõi tác vụ chặn/xác minh độc lập; thông báo đang kiểm, không đổi đơn sang Cancelled chỉ do nhận yêu cầu.
4. Khi có kết quả đủ tin, quyết định bước hủy/tiếp tục/hậu mãi và điều phối PROC-007/010; giữ lịch sử.

**Alternative Flow:**

- Không chặn được: báo đúng kết quả và giải thích hậu mãi theo điều kiện, không hứa hủy chắc.
- Khách rút yêu cầu trước quyết định: lưu dấu vết và rà tác động đã phát sinh.

**Exception Flow:**

- Kết quả muộn/trái nguồn hoặc hàng chưa về: giữ việc chờ, không tự sẵn bán/hoàn.
- Yêu cầu lặp: gắn tham chiếu gốc thay sinh nhiều lần nhả/hoàn.

**Postconditions:**

- Khách biết kết quả đã chắc hoặc việc còn chờ
- Tác động đơn/kho/tiền chỉ theo căn cứ hợp lệ

**Business Rules — ghi chú Proposed, chưa BRL:**

- Task yêu cầu hủy khác trạng thái đơn; không tự thêm trạng thái thứ chín.
- Điều kiện hoàn và hàng quay về phải qua PROC-010/kiểm nhận; không giả đã kiểm thực tế.

**Improvement Opportunities:**

- Không báo hủy thành công quá sớm
- Theo dõi nghĩa vụ còn lại sau bàn giao

**Pain Points:** [PP-004](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-004), [PP-008](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-008), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-001, BO-004, BO-008, BO-009.

**Requirements:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019), [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-020](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-020).

**Nguồn mô phỏng/Scope:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBSERVATION_NOTES/obs-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004), [SURVEY_RESULTS/svf-009](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-009), [INT-004/ans-004-11](../02-requirement-elicitation/interviews/INT-004.md#ans-004-11), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005).

<a id="proc-010"></a>
## PROC-010 — Đổi trả và hoàn tiền

**Process ID:** PROC-010. **Mục tiêu:** Giữ hồ sơ yêu cầu, kiểm hàng/căn cứ và lựa chọn khách trước quyết định kho/tiền; không hứa size chưa có.

**Actor:** SH-001, SH-002, SH-004, SH-005, SH-006, SH-008. **Owner đề xuất:** SH-002.

**Trigger:** Tiếp nhận đề nghị đổi/trả, hàng quay về hoặc khoản hoàn cần quyết định.

**Input:** Đơn/dòng gốc và lý do; Hàng/biên bản kiểm mô phỏng; Lượng thay thế, nghĩa vụ thu/hoàn và quyền quyết định.

**Output:** Hồ sơ nhận/kể cả từ chối; Kết quả kiểm và phân loại hàng; Lựa chọn/consent và quyết định đổi/hoàn mock/việc chờ; Dấu vết ảnh hưởng kho/tiền.

**Preconditions:** Không tự đặt thời hạn7/30 ngày/hạn mức hoàn; Nhận vật lý không đồng nghĩa hàng sẵn bán.

### AS-IS — Manual simulated

1. Khách hỏi đổi size, E05 tra đơn và E04 kiểm hàng/size còn; trao đổi và quyết định được ghi thủ công trong kịch bản.
2. Khi size L hết, shop phải hỏi lại lựa chọn; không có căn cứ hứa ngày có L.
3. Việc nhận về, kiểm hàng và xác nhận hoàn có thể rời nhau; không giả mọi ca đều khó hoặc đã có workflow số.

### Main Flow — TO-BE Proposed

1. Ghi yêu cầu và liên kết đơn/dòng gốc, kiểm điều kiện; giữ cả trường hợp bị từ chối và lý do.
2. Nhận/kiểm/phân loại hàng về, giữ phần chờ kiểm/không đạt ngoài lượng bán.
3. Kiểm/giữ được SKU thay thế trước hứa; nếu hết, giải thích phương án chờ/mẫu khác/hoàn theo điều kiện và lấy lựa chọn rõ.
4. Người đủ quyền quyết định; thực hiện tác động kho/hoàn mock có nguồn, số còn được hoàn và chống lặp.
5. Core có thể ghi quyết định kiểm soát thủ công qua FR-020/022; workflow đổi/chênh lệch đầy đủ FR-021 thuộc sau core, không có nút tự động giả.

**Alternative Flow:**

- Hàng không đủ điều kiện: ghi kết quả và thông báo rõ, không xóa yêu cầu để làm đẹp KPI.
- Khách không đồng ý lựa chọn thay: giữ việc chờ hoặc kết quả từ chối theo policy sẽ chốt.

**Exception Flow:**

- Thiếu người duyệt hợp lệ hoặc owner tự tạo/tự kiểm bằng account khác: dừng/ghi giới hạn, không giả maker-checker.
- Hoàn chưa rõ/lặp hoặc hàng thay vừa hết: tra lại nguồn và chưa hứa hoàn tất.

**Postconditions:**

- Mọi yêu cầu nhận có nguồn và kết quả/việc chờ
- Hàng/tiền không tác động sớm hoặc lặp, nghĩa vụ chưa xong được giữ

**Business Rules — ghi chú Proposed, chưa BRL:**

- CFX-005 là khuyến nghị, chưa policy đã duyệt; consent không thay việc đủ điều kiện/thẩm quyền.
- Số kiểm nhận và giao dịch hoàn tách riêng; hoàn không tự cộng tồn.
- Trần hoàn tính cả khoản đã hoàn và nghĩa vụ hoàn đang xử lý; gửi lại/chưa rõ tra ý định gốc. Trang chính sách FR-031 chỉ công bố điều kiện đã chốt, quyền/audit theo NFR-001/002.

**Improvement Opportunities:**

- Không hứa đổi size hết
- Tách hàng quay về, kiểm đạt và tiền hoàn theo căn cứ

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-008](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-008), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-001, BO-008, BO-009.

**Requirements:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019), [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013), [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017).

**Nguồn mô phỏng/Scope:** [INT-004/ans-004-09](../02-requirement-elicitation/interviews/INT-004.md#ans-004-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [SURVEY_RESULTS/svf-010](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-010).

<a id="proc-011"></a>
## PROC-011 — Nhập kho

**Process ID:** PROC-011. **Mục tiêu:** Ghi đúng thực nhận/đạt/cách ly/thiếu theo SKU với chứng từ, không biến hàng đang về thành có sẵn.

**Actor:** SH-004, SH-002, SH-001. **Owner đề xuất:** SH-004.

**Trigger:** Có lô giao và chứng từ cần đối chiếu hoặc bổ sung hàng theo nhu cầu.

**Input:** Chứng từ/PO tham chiếu nếu có; Kết quả đếm/kiểm từng SKU; Quyền quyết định chênh lệch.

**Output:** Phiếu thực nhận và phần đạt/cách ly/thiếu; Biến động kho có nguồn; Việc xử lý lệch và thông tin lượng đang về còn lại.

**Preconditions:** SKU đã định danh ở PROC-012; Nhà cung cấp là nguồn chứng từ thủ công, không có API production trong scope.

### AS-IS — Manual simulated

1. E04 nhận phiếu và đếm/kiểm theo mẫu, màu, size; ghi Excel/phiếu thủ công.
2. Ca dựng dự kiến10/thực9 gồm8 đạt1 lỗi/1 thiếu phải được phản ánh riêng.
3. Copy lượng10 từ phiếu hoặc coi9 vật lý là9 bán được sẽ làm sai nguồn tồn; không gọi đây là số lệch thực địa.

### Main Flow — TO-BE Proposed

1. Tra SKU/chứng từ nguồn và ghi lượng thực nhận, không sửa phiếu gốc để che thiếu.
2. Tách phần đạt/cách ly/thiếu, tạo biến động một lần có tham chiếu.
3. Gửi chênh lệch/đề nghị điều chỉnh tới người đủ quyền; phần chờ kiểm không vào lượng bán.
4. Quản trị NCC/PO và cảnh báo nhập lại đầy đủ nối sau core; đơn mua chưa nhận không tạo lượng sẵn bán.

**Alternative Flow:**

- Nhận nhiều đợt: giữ tham chiếu và lượng còn lại, không nhập trùng cả lô.
- Không có PO số ở core: dùng chứng từ nguồn có căn cứ; không giả module mua đã có.

**Exception Flow:**

- Sai SKU/thiếu mã/ảnh không rõ: cách ly kiểm, không tự gán mẫu gần giống.
- Gửi lại phiếu hoặc thiếu reviewer: kiểm hiệu ứng đã có/giữ chờ, không cộng lần nữa.

**Postconditions:**

- 8 đạt+1 lỗi+1 thiếu=10 dự kiến;9 thực có trong ví dụ, chưa phải toàn kho
- Nguồn lượng tăng và việc lệch truy được

**Business Rules — ghi chú Proposed, chưa BRL:**

- Số dự kiến/thực nhận/đạt/cách ly là các khái niệm khác nhau.
- Hạn mức/ủy quyền điều chỉnh còn OQ-006; không tự sửa tồn chỉ để khớp phiếu.
- Nhận đợt mới khác retry; kiểm tiếp H→Q là tác động mới có nguồn trên phần đã nhận, không tăng Q hai lần. Bất định ghi phải tra, không tự đóng PO/chênh lệch.

**Improvement Opportunities:**

- Chỉ đưa phần được bán vào lượng phù hợp
- Theo dõi nguồn nhận/đang về thay một số tổng không giải thích được

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-005](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-005), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-001, BO-005, BO-009.

**Requirements:** [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017).

**Nguồn mô phỏng/Scope:** [INT-004/ans-004-01](../02-requirement-elicitation/interviews/INT-004.md#ans-004-01), [OBSERVATION_NOTES/obs-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).

<a id="proc-012"></a>
## PROC-012 — Quản lý sản phẩm

**Process ID:** PROC-012. **Mục tiêu:** Giữ dữ liệu mẫu/SKU/ảnh/bảng đo có nguồn và quyền, thay đổi không phá lịch sử giao dịch.

**Actor:** SH-002, SH-003, SH-004, SH-009. **Owner đề xuất:** SH-002.

**Trigger:** Thêm/sửa/ngừng mẫu hoặc cần chỉnh dữ liệu/ảnh/size guide.

**Input:** Thông tin mẫu/màu/size/mã; Ảnh/bảng đo có nguồn/quyền; Quyền quản trị và dữ liệu liên quan đã phát sinh.

**Output:** Catalogue/SKU hiện hành; Nguồn/credit và lịch sử thay đổi; Mẫu ngừng bán vẫn giữ tham chiếu lịch sử.

**Preconditions:** Chưa có catalogue/asset hãng được xác nhận thật; Một nguồn định danh sản phẩm dùng chung các kênh.

### AS-IS — Manual simulated

1. Thông tin nằm ở bảng ghi/ảnh bài đăng/nhãn; nhân viên phải phân biệt mẫu gần giống.
2. Bảng size hoặc giá sửa ở một chỗ có thể chưa tới phiếu/bài đăng khác.
3. Chưa có workflow CMS MODEVA hoặc quyền ảnh được kiểm thực tế.

### Main Flow — TO-BE Proposed

1. Chuẩn hóa mã mẫu/SKU và thuộc tính thực kinh doanh, không tự sinh mọi tổ hợp.
2. Quản lý ảnh/size guide/credit, giá trị hiện hành theo quyền; kiểm thiếu/trùng và nguồn.
3. Ngừng hiển thị/bán phù hợp nhưng không xóa quan hệ đơn/kho; snapshot đơn cũ không bị đè.
4. Bộ sưu tập/media mở rộng và moderation review là phần bổ trợ full scope, cần điều kiện quyền/eligibility riêng.

**Alternative Flow:**

- Mẫu mới thiếu ảnh có quyền hoặc số đo: giữ cần bổ sung, không công bố như đầy đủ.
- Một size dùng nhiều mẫu: vẫn giữ số đo theo nguồn từng mẫu, không mặc định giống nhau.

**Exception Flow:**

- Mã trùng/asset không có quyền: từ chối công bố hoặc chuyển kiểm.
- Đổi/xóa SKU có giao dịch: giữ tham chiếu/historical trace, không làm mất dòng nguồn.

**Postconditions:**

- Dữ liệu hiện hành và lịch sử tách rõ
- Asset công bố có nguồn/quyền đã được kiểm khi thực hiện

**Business Rules — ghi chú Proposed, chưa BRL:**

- Không biến ảnh/nhãn giả lập thành dữ liệu thương hiệu đã xác nhận.
- Review sau core vẫn giữ trong full scope; moderation không tự xóa đánh giá tiêu cực.
- Kiểm quyền/bản/trùng tại lúc lưu; giá/size hiện hành không đè snapshot đơn cũ, form mẫu không sửa số tồn. Wishlist không giữ kho, review/media full scope vẫn giữ theo quyền/eligibility còn mở.

**Improvement Opportunities:**

- Giảm chọn nhầm mẫu/SKU
- Không làm thay đổi giá/thuộc tính lịch sử chỉ vì sửa catalogue

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-007](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-007), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-001, BO-002, BO-007, BO-009.

**Requirements:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017), [OQ-024](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-024), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004).

**Nguồn mô phỏng/Scope:** [INT-004/ans-004-02](../02-requirement-elicitation/interviews/INT-004.md#ans-004-02), [INT-003/ans-003-09](../02-requirement-elicitation/interviews/INT-003.md#ans-003-09), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).

<a id="proc-013"></a>
## PROC-013 — Quản lý khuyến mãi

**Process ID:** PROC-013. **Mục tiêu:** Áp dụng cùng điều kiện giá/ưu đãi và giải thích tổng, kiểm lượt dùng và giữ căn cứ xử lý hoàn.

**Actor:** SH-001, SH-002, SH-003, SH-006, SH-009. **Owner đề xuất:** SH-001.

**Trigger:** Tạo/sửa chương trình hoặc khách thử mã, xác nhận mua, hủy/hoàn tác động lượt dùng.

**Input:** Điều kiện chương trình/giỏ/khách; Thời hạn/minimum/cap/quota; Bảng tương thích và quyền quyết định chưa chốt.

**Output:** Quyết định giá/giảm/phí/tổng có căn cứ; Lượt dùng/khôi phục đúng điều kiện; Lý do từ chối hoặc việc cần duyệt.

**Preconditions:** Một mã cấp đơn/core là khuyến nghị Proposed, không policy đã được duyệt; Cần đặc tả thứ tự/cơ sở tính/làm tròn/hoàn.

### AS-IS — Manual simulated

1. Khách đưa mã/ảnh chương trình; nhân viên tra điều kiện và tính/báo tổng thủ công.
2. Nếu có hai mã hoặc giá bài đăng khác, phải hỏi quản lý/owner thay vì cộng tùy ý.
3. Chưa có engine/quota MODEVA đang chạy hoặc số thiệt hại do ưu đãi đã đo.

### Main Flow — TO-BE Proposed

1. Người đủ quyền cấu hình/hiệu lực/ngừng chương trình có lịch sử.
2. Kiểm điều kiện/tương thích/giới hạn; core một mã cấp đơn, hiển thị rõ phần giảm và lý do mã bị từ chối.
3. Cam kết lượt dùng theo ranh giới nhất quán; nhận lặp/hủy/hoàn không tự khôi phục nhiều lần.
4. Giữ snapshot quyết định giá; full scope vẫn làm stacking FR-041 qua bảng tổ hợp/ thứ tự/cap và phân bổ hoàn.

**Alternative Flow:**

- Không dùng ưu đãi: vẫn có tổng tiền hàng/phí rõ.
- Hai mã không tương thích: giải thích phương án được phép để khách chọn, không tự áp phương án bất lợi không báo.

**Exception Flow:**

- Quota cuối có hai yêu cầu hoặc kết quả chưa rõ: không cho vượt/khôi phục lặp.
- Giá/catalogue đổi sau chốt: giữ căn cứ cũ, sửa có quyền nếu thực sự cần.

**Postconditions:**

- Tổng và lượt dùng giải thích được theo policy sẽ chốt
- Không có giảm ngoài quyền hoặc sửa lịch sử ngầm

**Business Rules — ghi chú Proposed, chưa BRL:**

- Ví dụ riêng:400.000đ ×15%=60.000đ, cap50.000đ →350.000đ; mã khác giảm30.000đ →370.000đ.
- Không tự cộng thành320.000đ trong core; phí/thuế/làm tròn/khôi phục chưa phải policy cố định.
- Báo giá chưa chiếm lượt; chốt cùng đơn/SKU/quota/snapshot và tra cùng ý định. Request hủy/hoàn một phần chưa là policy khôi phục lượt; nguồn/ghi bất định tra gốc.

**Improvement Opportunities:**

- Một quyết định giá có thể giải thích giữa các kênh
- Giữ stacking trong full scope mà không cho cộng mã tùy tiện

**Pain Points:** [PP-007](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-007), [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-002, BO-007, BO-009.

**Requirements:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-012), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019), [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007).

**Nguồn mô phỏng/Scope:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBSERVATION_NOTES/obs-005](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-005), [SURVEY_RESULTS/svf-008](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-008).

<a id="proc-014"></a>
## PROC-014 — Báo cáo doanh thu quản trị

**Process ID:** PROC-014. **Mục tiêu:** Tổng hợp/đối chiếu số bán và tiền theo nguồn/kỳ/công thức thống nhất, không coi tiền COD về là doanh thu mặc định.

**Actor:** SH-001, SH-002, SH-005, SH-004. **Owner đề xuất:** SH-002.

**Trigger:** Owner/manager cần xem hoặc chốt kỳ quản trị và kiểm chênh lệch.

**Input:** Dòng đơn/giảm/hủy/trả/hoàn; Giao dịch tiền/COD/phí và nguồn kỳ; Định nghĩa chỉ tiêu/cut-off và dữ liệu thiếu.

**Output:** Số tổng và dòng nguồn đối chiếu được; Danh sách chờ/thiếu/chênh lệch; Dashboard/export full scope theo quyền; Coverage và công thực đo nếu có.

**Preconditions:** Công thức/cut-off vẫn OQ-005; 6 giờ baseline và1 giờ target là giả định, không actual.

### AS-IS — Manual simulated

1. Manager gom phiếu/Excel và bảng thu hộ, so số tổng bằng tay trong kịch bản.
2. Đơn giao D1 nhưng COD chuyển D3 dễ bị so khác kỳ; phí chưa tách có thể bị hiểu là thiếu tiền.
3. Chưa có dataset thật để xác nhận thời gian báo cáo hoặc sản phẩm bán chạy.

### Main Flow — TO-BE Proposed

1. Dùng định nghĩa số/kỳ/nguồn đã được thống nhất sau refinement, giữ mốc xảy ra và ghi nhận riêng.
2. Đối chiếu đơn–giao–thu–hoàn, phân biệt giá trị hàng và tiền ròng, hiển thị phần thiếu/chờ thay zero.
3. Cho drill-down dòng nguồn; kiểm độc lập tổng trước dùng quyết định.
4. Dashboard ngày/tháng/năm, chỉ số đầy đủ và export Excel/CSV nối sau core, phải dùng cùng định nghĩa; bảo vệ file xuất và quyền dữ liệu.

**Alternative Flow:**

- Chưa đủ nguồn: báo chưa đo/chưa chốt số và coverage, không điền target làm actual.
- Chênh lệch giải thích được bởi phí/khác kỳ thì giữ lời giải có nguồn, không tự quy thất thoát.

**Exception Flow:**

- Hoàn khác kỳ, dòng lặp hoặc thiếu sự kiện: đưa vào đối chiếu, không âm thầm loại khỏi mẫu số.
- Xuất dữ liệu trái quyền hoặc chuỗi có ký tự công thức: kiểm quyền/định dạng phù hợp, không thực thi ngoài ý muốn.

**Postconditions:**

- Số có công thức/nguồn/coverage và phần chưa rõ được công bố
- Không tuyên bố chuẩn kế toán/thuế pháp định hoặc đạt KPI từ fixture

**Business Rules — ghi chú Proposed, chưa BRL:**

- Ví dụ dựng:350.000đ phải thu−25.000đ phí=325.000đ chuyển ròng; ngày giao khác ngày tiền về.
- So thời gian công chủ động, chờ và tổng trôi qua riêng; không lấy155 giây dựng cảnh làm baseline.
- Tổng theo grain trước khi liên kết, không nhân do nhiều dòng hàng/khoản thu. Kỳ/bộ lọc/as-of/coverage và quyền giữ cùng trên chart/drill-down/export; pending/missing khác0, chưa chuẩn doanh thu pháp định.

**Improvement Opportunities:**

- Một định nghĩa số nguồn dùng cho báo cáo/biểu đồ/export
- Có cách kiểm thiếu và khác kỳ thay đối chiếu số tổng đơn lẻ

**Pain Points:** [PP-004](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-004), [PP-005](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-005), [PP-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009). **BO:** BO-004, BO-005, BO-009.

**Requirements:** [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040), [NFR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-010), [NFR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-012), [NFR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-015), [TR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-004), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Open Questions:** [OQ-005](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-012), [OQ-021](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-021), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006).

**Nguồn mô phỏng/Scope:** [INT-001/ans-001-04](../02-requirement-elicitation/interviews/INT-001.md#ans-001-04), [OBSERVATION_NOTES/obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [SUCCESS_METRICS](../01-project-initiation/SUCCESS_METRICS.md).

<a id="proc-015"></a>
## PROC-015 — Bán hàng tại cửa hàng

**Process ID:** PROC-015. **Mục tiêu:** Khép ca mua quầy đơn giản nhưng dùng chung giá/tồn/quyền với từ xa, không hi sinh kiểm soát để nhanh.

**Actor:** SH-003, SH-004, SH-002, SH-006, SH-001. **Owner đề xuất:** SH-003.

**Trigger:** Khách tại quầy chọn mua và yêu cầu thanh toán/nhận hàng.

**Input:** Lựa chọn SKU/số lượng; Dữ liệu khách đủ/ẩn danh và giá/voucher; Lượng có thể hứa, phương thức thu mô phỏng.

**Output:** Đơn quầy/phiếu thu/giao có nguồn; Tác động tồn đúng một lần; Kết quả chưa rõ/ngoại lệ được bàn giao.

**Preconditions:** POS TO-BE không là sổ tồn riêng; Ca thường lệ không bắt mọi nhân viên/khách qua phê duyệt nhiều tầng.

### AS-IS — Manual simulated

1. Khách xem/thử, E02 đối chiếu đúng áo đen M giá250.000đ trong ca thuận lợi dựng.
2. Khách xác nhận một chiếc, ghi bán/thu và giao; không cần hỏi lại hoặc reviewer ở ca này.
3. Cuối ca chuyển phiếu; ca SKU cuối đồng thời social hoặc mạng/kết quả chưa rõ phải kiểm riêng, chưa có POS MODEVA hiện tại.

### Main Flow — TO-BE Proposed

1. Nhân viên tra đúng SKU, ghi dữ liệu cần thiết hoặc khách ẩn danh hợp lệ.
2. Dùng cùng giá/voucher và điểm cam kết PROC-007; kiểm quota, xác nhận tổng trước thu.
3. Ghi đơn/thu mô phỏng và giao quầy theo quyền, lưu biến động/audit phù hợp.
4. Nếu cần sửa/hủy/đổi, liên kết hồ sơ gốc và đi đúng quy trình tương ứng; cuối ca bàn giao khoản/việc chờ.

**Alternative Flow:**

- Không ưu đãi/không tài khoản khách: giữ luồng thường lệ ngắn với dữ liệu tối thiểu.
- Khách đổi ý trước hoàn tất: cập nhật kết quả/nhả theo căn cứ, không xóa dấu vết.

**Exception Flow:**

- Quầy và social tranh SKU cuối: cùng kiểm nguồn, không mặc định quầy thắng.
- Mất mạng/kết quả không rõ: tra tham chiếu, không hứa bán offline hoặc ghi thu/giao lặp.

**Postconditions:**

- Một giao dịch có căn cứ và lượng/tiền nhất quán hoặc việc chờ rõ
- Không thêm lời hứa/kho riêng cho quầy

**Business Rules — ghi chú Proposed, chưa BRL:**

- Vai trò E02/E03 không là hai nguồn tồn; chỉ có chủ shop+năm nhân viên.
- Khách quầy ẩn danh tách mẫu định danh BO-006 nhưng không mất tổng đơn kiểm soát.
- Owner chỉ ngoại lệ đúng quyền, không reviewer mọi ca. Rà bản/hủy/quyền tại giao; có thể hàng đã ra shop khi ghi chưa rõ. Thu/giao/xuất retry không lặp, khách ẩn danh không né quota theo khách.

**Improvement Opportunities:**

- Giữ điểm tốt của ca quầy thuận lợi
- POS và website dùng chung kiểm soát thay hai sổ tồn/giá

**Pain Points:** [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002), [PP-003](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-003), [PP-007](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-007). **BO:** BO-001, BO-002, BO-003, BO-007.

**Requirements:** [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [NFR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-008), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005).

**Open Questions:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-002](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-002), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013), [OQ-015](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-015), [OQ-018](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-018), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019).

**Nguồn mô phỏng/Scope:** [OBSERVATION_NOTES/obs-001](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001), [INT-003/ans-003-01](../02-requirement-elicitation/interviews/INT-003.md#ans-003-01), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).

## Root Cause Analysis — giả thuyết cần kiểm

Chuỗi bên dưới là cách BA phân tích **tình huống được dựng**, không kết luận căn nguyên thực địa hoặc quy lỗi cá nhân. Mỗi mũi tên là một quan hệ cần kiểm bằng hiện vật/quan sát nếu áp dụng thật; có thể có nguyên nhân khác. Không coi mọi vấn đề chỉ do thiếu phần mềm.

| RCA / PP | Chuỗi vì sao ứng viên | Dấu hiệu cần đối chứng và hướng cải tiến |
|---|---|---|
| <a id="rca-001"></a>RCA-001 / PP-001 | Hai lời hứa → cùng đọc lượng cũ → chưa có điểm cam kết chung → nhầm có mặt/được bán/đã dành → thiếu định nghĩa và trách nhiệm cập nhật | So request/phiếu giữ/nhả và nguồn lượng ở PROC-004/007/011; mốc chung + kiểm đồng thời, không chỉ thêm màn hình tồn |
| <a id="rca-002"></a>RCA-002 / PP-002 | Người sau dùng bản cũ → sửa ở tin/phiếu khác → không thấy phiên bản/tác động → chưa định nghĩa trường/mốc được sửa → kiểm soát bàn giao thiếu | So bản trước/sau, ai nhận phiếu ở PROC-004/006/008; snapshot, field/mốc/quyền, xác nhận tác động |
| <a id="rca-003"></a>RCA-003 / PP-003 | Hỏi lại/chờ việc → không rõ ai xử lý/đang thiếu gì → thông tin phân tán → chưa có đơn vị request/bàn giao → thiếu quy ước tiếp nhận | So ca thuận lợi và ca đổi người ở PROC-004/006/015; chủ thể rõ, đo active/chờ riêng, không thêm duyệt mọi ca |
| <a id="rca-004"></a>RCA-004 / PP-004 | Báo đã xong sai → nhận yêu cầu bị hiểu là kết quả → đơn/giao/tiền gộp nhãn → thiếu nguồn/mốc/cách xác minh → chưa định nghĩa nghĩa vụ còn chờ | So nguồn thu/giao/hủy ở PROC-005/008/009; tách trạng thái/tác vụ và giữ nhánh chưa rõ |
| <a id="rca-005"></a>RCA-005 / PP-005 | Số giao khác tiền về → so gross với net/khác kỳ → phí/hoàn/cut-off chưa rõ → nguồn chỉ số rời → thiếu định nghĩa và đường truy dòng | So 350k/25k/325k và kỳ ở PROC-014; kiểm công thức/nguồn/coverage trước dashboard |
| <a id="rca-006"></a>RCA-006 / PP-006 | Đơn gắn sai người → dùng lại địa chỉ/định danh chưa xác minh → tên/số dùng chung bị coi duy nhất → thiếu tiêu chí gộp và quyền xem → ưu tiên nhập nhanh chưa kiểm hệ quả | So tình huống số dùng chung/đổi địa chỉ ở PROC-001/004; không ép account hoặc tự gộp |
| <a id="rca-007"></a>RCA-007 / PP-007 | Tổng ưu đãi khác nhau → hiểu khác tính/tương thích mã → ảnh chương trình cũ thành căn cứ → hiệu lực/cơ sở giảm/quyền chưa rõ → chưa có bảng quyết định chung | So bảng tổ hợp/giá đã chốt ở PROC-013; core một mã có kiểm, full stacking vẫn theo dõi |
| <a id="rca-008"></a>RCA-008 / PP-008 | Hứa đổi hết size/bán hàng chưa kiểm → gộp nhận vật lý với đủ điều kiện → thiếu điểm kiểm/giữ SKU thay và consent → chưa rõ điều kiện/quyền → hồ sơ hậu mãi chưa xuyên suốt | So đơn gốc/kiểm hàng/lựa chọn/hoàn ở PROC-010; cách ly và quyết định trước tác động |
| <a id="rca-009"></a>RCA-009 / PP-009 | Không biết ai sửa → quyền quá rộng/dùng chung account → thiếu audit/thẩm quyền theo tác động → nhầm kiêm nhiệm với reviewer độc lập → chưa chốt kiểm soát bù | So quyền/log/chứng từ ở PROC-001/006/010/011; giữ điểm dừng khi thiếu người hợp lệ |

Nguồn gốc PP/giả thuyết: [Pain Point Analysis](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md), [5 Whys Phase1](../01-project-initiation/PROBLEM_STATEMENT.md) và source từng quy trình. Các chuỗi được mở rộng để định hướng kiểm, không thêm số sự cố hoặc xác nhận baseline.

## Business Process Improvement ban đầu

Ưu tiên khép nghĩa vụ và kiểm soát nguồn: chuẩn SKU/size, một mốc cam kết, bản chốt có lịch sử, phân công/việc chờ, tách giao–thu–hủy, hậu mãi có kiểm, giá có điều kiện và báo cáo truy được. Cải tiến gồm cả quy ước/trách nhiệm/đo lường, không chỉ tự động hóa. Giữ ca quầy thuận lợi, không biến mọi sửa thông tin nhỏ thành chờ owner.

Lợi ích chỉ là kỳ vọng theo BO. Khi có điều kiện thật phải kiểm tập request đầy đủ, lý do lỗi, mốc đối chứng, thời gian active/chờ và số đối soát; không dùng survey/role-play thay actual. Scope core/full và priority vẫn theo catalogue/MoSCoW; quy trình không tự đổi priority hoặc chốt policy. Ở snapshot bước 03.01 chưa có BPMN/XML/BPMNDI; sau bước 03.06 đủ chi tiết PROC-001…015 theo [tracking register](PROCESS_REGISTER.md),30 BPMN đã kiểm tài liệu. GAP và kế hoạch12 BPI được rà đủ15 quy trình, không đồng nghĩa cải tiến đã triển khai hoặc được đo. Chưa test thực thi quy trình hoặc ứng dụng.
