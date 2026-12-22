# PROC-001 — Đăng ký/đăng nhập và nhu cầu nhận diện tương ứng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-007 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 03.02 |
| Process ID / alias | PROC-001 / PR-001 theo tên gợi ý prompt |
| Trạng thái | Chi tiết AS-IS mô phỏng / TO-BE Proposed; BPMN non-executable, chưa ứng dụng hoặc policy baseline |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** AS-IS chưa có đăng ký/đăng nhập MODEVA: mô hình cách nhận diện khách qua trao đổi/phiếu để đáp ứng nhu cầu tương ứng, không giả website đã có. TO-BE mô hình đăng ký/đăng nhập/đăng xuất và phạm vi truy cập, không thiết kế thuật toán xác thực hoặc cơ chế session cụ thể.

**Actor:** AS-IS khách SH-006, bán hàng SH-003 và quản lý SH-002 khi cần đối chiếu; TO-BE người yêu cầu mang vai trò khách/nhân viên và ứng dụng MODEVA. Owner quản trị tài khoản đề xuất SH-009, SH-002 phối hợp. Cấp/thu quyền nhân viên FR-030 là điều kiện quản trị liên quan, không tự cấp quyền khi khách đăng ký. Owner kiêm Admin vẫn một người; không thêm nhân sự hoặc reviewer độc lập giả.

Pool black-box biểu diễn bên gửi/nhận thông tin; pool còn lại là trách nhiệm shop thủ công trong AS-IS hoặc ứng dụng trong TO-BE. Participant TO-BE là vai trò tương tác, không khẳng định nhân viên ở ngoài tổ chức. Hai message flow ở biên pool tổng hợp yêu cầu/dữ liệu bổ sung và kết quả, không là sequence flow hoặc cam kết gửi email/SMS thật. Sequence flow chỉ trong process; AS-IS dùng lane bán hàng/quản lý, TO-BE lane ứng dụng.

## Trigger, input, output và điều kiện

- **Trigger:** AS-IS khách liên hệ/mua cần thông tin nhận diện; TO-BE yêu cầu đăng ký/đăng nhập/đăng xuất, gồm đầu vào chưa đúng.
- **Input:** thông tin khách tự cung cấp/phiếu trao đổi giả lập; TO-BE dữ liệu tác vụ tài khoản, trạng thái và tập quyền theo policy chưa chốt. Không có giá trị mật khẩu/token/PII thật trong tài liệu.
- **Output:** thông tin nhận diện đủ hoặc còn thiếu; TO-BE kết quả đăng ký/phiên/đăng xuất đã được xác nhận hoặc từ chối/chưa rõ. Không tự biến tạo account thành liên kết đúng mọi hồ sơ khách.
- **Preconditions:** có đường xử lý đúng vai trò; trước triển khai phải chốt ma trận quyền, định danh/gộp và phiên phù hợp. Khách quầy không buộc account. bước 03.02 chỉ có mô hình, chưa dịch vụ xác thực thật.
- **Postconditions:** chưa cấp phiên/quyền nếu không đủ điều kiện; kết quả chưa rõ được nêu rõ và tra theo tham chiếu thích hợp, không báo đã tạo/đã logout khi chưa biết. Cấp quyền quản trị không phát sinh từ đăng ký công khai.

## BPMN và preview

| Biến thể | File chỉnh sửa | Preview | Quy mô đã kiểm |
|---|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-001/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-001/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-001/as-is.png) | 11 flow node/11 sequence flow, 2 pool/2 lane/2 message flow; phiếu là data object với association |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-001/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-001/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-001/to-be.png) | 25 flow node/27 sequence flow, 2 pool/1 lane/2 message flow |

![PROC-001 TO-BE BPMN mô phỏng](../../../diagrams/bpmn/PROC-001/to-be.png)

XML có BPMNDI shape/edge/label/waypoint và `isExecutable=false`. Prefix phần tử là `PROC001_ASIS_` hoặc `PROC001_TOBE_`; bảng luồng dưới dùng suffix để tra trong Modeler. Message flow ở biên pool không thể hiện thứ tự token nội bộ của người gửi, vì participant đó black-box.

## Main Flow — AS-IS mô phỏng

1. `Start → Receive`: tiếp nhận thông tin khách cung cấp qua quầy/tin nhắn.
2. `Lookup → Enough`: đọc trao đổi/tra phiếu cũ, xem có đủ căn cứ để tiếp tục ghi nhận không; đây là tình huống giả lập, chưa policy nhận diện được xác nhận.
3. Nhánh `Đủ → Record`: ghi thông tin theo phiếu/Excel, không có thao tác tạo account MODEVA.
4. `Reply → End`: tiếp tục trao đổi với thông tin đã ghi; chưa chứng minh liên kết đúng mọi hồ sơ hoặc đã xác thực người dùng.

**Alternative Flow:** `Enough → Ask → Known`; hỏi thêm/đối chiếu quản lý hoặc khách. Nếu đã rõ thì quay `Record`. Không có mô tả “Admin duyệt đăng ký trên website hiện tại”.

**Exception Flow:** vẫn chưa rõ ở `Known` thì `Unclear → Wait`: báo cần bổ sung, không khẳng định đủ căn cứ. Không tự ghép hai người cùng tên/số. Phiếu mô phỏng chỉ là hiện vật, không chứa dữ liệu thật.

## Main Flow — TO-BE Proposed

1. `Start → Input → Action`: nhận yêu cầu và phân biệt tác vụ; yêu cầu ngoài/thiếu đi nhánh mặc định `Bad`.
2. **Đăng ký:** `RegCheck → RegOK`; chỉ khi đủ điều kiện mới `Create`. `Persisted` kiểm kết quả lưu đã xác nhận; khi rõ mới `RegReply → RegEnd`. Tài khoản khách không tự có quyền nhân viên hoặc gộp hồ sơ cũ.
3. **Đăng nhập:** `Auth → AuthOK`; khi xác thực/trạng thái phù hợp mới `Session`. `SessionKnown` kiểm phiên đã được xác nhận trước `AuthReply → AuthEnd`; dữ liệu/đối tượng vẫn phải kiểm quyền server khi dùng.
4. **Đăng xuất:** `Logout → LogoutKnown`; kết quả rõ mới `OutReply → OutEnd`. Chưa chốt cách revoke/session/timeout bằng BPMN này.

**Alternative Flow:** người mua quầy không dùng tài khoản đi quy trình bán hàng do nhân viên, ngoài mô hình yêu cầu account này; không đồng nghĩa từ chối phục vụ. Account đã có có thể chọn đăng nhập; không tự định nghĩa recovery/verification policy chưa có trong nguồn.

**Exception Flow:**

- `RegOK` chưa đủ: `RegFail → RegStop`; trả thông tin phù hợp để sửa/kiểm, không khẳng định tạo account thành công.
- `Persisted` chưa rõ: cùng `RegFail`, ghi chưa xác nhận thay vì tạo thêm account mù; cơ chế tham chiếu/retry sẽ đặc tả, không đặt TTL/số lần thử.
- `AuthOK` không hợp lệ hoặc `SessionKnown` chưa rõ: `Deny → DenyEnd`, chưa cấp quyền hoặc báo cần kiểm, không lộ lịch sử người khác.
- `Action` không thuộc tác vụ/thiếu dữ liệu hoặc `LogoutKnown` chưa rõ: `Bad → BadEnd`; không tuyên bố trạng thái đã thay đổi. Một end event khép lần xử lý mô hình, không đóng mọi việc xác minh còn chờ.

## Business Rules — ràng buộc Proposed trong phạm vi này

Các nhãn dưới chỉ là rule note của quy trình, **không phải BRL đã baseline hoặc cộng vào chỉ tiêu Phase4**.

| Note | Nội dung / nguồn | Phần chưa rõ |
|---|---|---|
| PROC-001-R01 | Không gộp khách chỉ theo tên/số dùng chung; xác nhận dữ liệu lần mua. FR-005, CND-007 | OQ-018 về tiêu chí định danh/gộp |
| PROC-001-R02 | Quyền server và theo đối tượng, không chỉ ẩn nút; đăng ký không tự có quyền nhân viên. FR-030, NFR-001 | OQ-006 về tập quyền/ủy quyền |
| PROC-001-R03 | Không có kết quả xác nhận thì không báo thành công/phiên đã kết thúc. NFR-009 và nguyên tắc phản hồi nguồn | Chưa chọn kiến trúc session/retry hoặc thời hạn |
| PROC-001-R04 | Khách quầy không bị ép account; owner/Admin cùng người không là maker-checker. Scope/CFX-003 | Quyền/hạn mức vẫn Proposed |

## Tình huống kiểm mô hình — không phải test ứng dụng

| Scenario | Input/diễn biến giả lập | Đường/expected nghiệp vụ |
|---|---|---|
| P032-001-S01 | Khách chỉ có tên gần giống hồ sơ cũ, chưa đủ thông tin | AS-IS `Enough → Ask`; chưa rõ tiếp thì `Wait`, không tự gộp |
| P032-001-S02 | Khách bổ sung được dữ liệu cần thiết trong kịch bản | AS-IS `Known → Record`, vẫn không có login MODEVA |
| P032-001-S03 | Đăng ký dữ liệu phù hợp, kết quả lưu đã xác nhận | TO-BE `Create → Persisted → RegEnd`; chỉ account phạm vi phù hợp |
| P032-001-S04 | Dữ liệu trùng/cần kiểm hoặc kết quả lưu không chắc | TO-BE `RegFail/RegStop`; chưa xác nhận tạo, không cấp quyền ngầm |
| P032-001-S05 | Login sai/thu quyền hoặc kết quả phiên chưa rõ | `DenyEnd`; không có quyền truy đối tượng khác |
| P032-001-S06 | Yêu cầu logout nhưng kết quả chưa xác nhận | `LogoutKnown → BadEnd`; không thông báo logout thành công giả |

Các đường trên đã rà topology/diễn giải; **chưa chạy user scenario trên hệ thống**, chưa Simulated UAT hay negative security test. Modeler probe chỉ sửa nhãn/vị trí rồi undo để kiểm tính chỉnh sửa được của tài liệu.

## Pain Points, cải tiến và truy nguồn

PP-006 nhận nhầm/dùng lại dữ liệu và PP-009 quyền/trách nhiệm. Hướng cải tiến là phân biệt tài khoản–hồ sơ–quyền, nguồn kết quả rõ và không chia sẻ account; lợi ích kỳ vọng, chưa giảm tỷ lệ lỗi được đo. BO-006/009; persona PER-002/006, GAP-002/009/010, nguồn tổng quan [PROC-001](../PROCESS_ANALYSIS.md#proc-001).

- [FR-005](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [NFR-001](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-006](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-006), [NFR-009](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).
- Nguồn mô phỏng: [INT-006/07](../../02-requirement-elicitation/interviews/INT-006.md#ans-006-07), [INT-003/08](../../02-requirement-elicitation/interviews/INT-003.md#ans-003-08), [CFX-003](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [Scope](../../01-project-initiation/PROJECT_SCOPE.md).
- [OQ-006](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-018) không được đóng; chưa chốt policy theo sơ đồ.

## Kiểm tra và trạng thái

Hai file qua XSD BPMN được cache từ bpmn-moddle10.4.0, check reference/lane/control/message/DI và import Modeler18.33.1 không warning. Sửa nhãn/save/reimport, move/undo và roundtrip ID đã chạy trong Chrome qua Playwright; xem [evidence](../../../diagrams/bpmn/PROC-001/editor-validation.json) và [công cụ/giới hạn](../../project-control/BPMN_TOOLING.md). PNG đã mở để rà, sửa nhãn trùng/đường data object chồng trước công bố; chưa bảo đảm mọi editor đều render giống hệt.

Đây là compatibility/document review, không workflow engine execution, app build/test/UAT hoặc khách phê duyệt. Catalogue/BO/24 OQ giữ trạng thái; không thay baseline hoặc mở bước 03.03.
