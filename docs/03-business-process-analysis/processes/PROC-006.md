# PROC-006 — Xác nhận đơn hàng và bản xử lý hiện hành

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-012 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần / Process ID | bước 03.03 / PROC-006; alias PR-006 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, chưa state/permission matrix baseline hoặc ứng dụng |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Chỉ xác nhận nhận xử lý theo đúng bản nội dung/điều kiện và người chịu trách nhiệm; sửa có căn cứ, kho dùng bản hiệu lực. Chủ quy trình SH-005 (E05), phối hợp bán hàng SH-003 (E02/E03), kho SH-004 (E04), quản lý SH-002 (E01) và khách SH-006. SH-001 xét ngoại lệ theo phạm vi sẽ chốt; owner kiêm Admin không tạo ra hai người độc lập. Nếu policy yêu cầu người xét độc lập mà không có thì chờ, không đổi account để giả độc lập.

Nhận đơn/snapshot từ [PROC-004](PROC-004.md), nghĩa vụ/kết quả tiền từ [PROC-005](PROC-005.md), kết quả cam kết đúng SKU qua interface PROC-007. Kết quả là xác nhận có căn cứ và việc soạn/bàn giao sang PROC-008, chưa Shipping/Delivered/Completed. Chi tiết PROC-007/008/009 nằm ở bước 03.04; quy trình này chỉ ghi handoff/điều kiện, không hoàn thành thay các phần đó.

Hai pool: người yêu cầu black-box và shop/ứng dụng. AS-IS có lane ORD/bán hàng/quản lý, lane kho; TO-BE có lane ứng dụng và lane người rà/đề nghị sửa/xét hợp lệ. Message flow tổng hợp trao đổi qua biên pool; kho và ORD cùng tổ chức nên dùng sequence nội bộ/lane, không message flow giữa hai lane. Thông báo nội dung không hứa email/SMS/carrier integration tự động.

## Trigger, input, output và điều kiện

- **Trigger:** có đơn/request cần xét nhận xử lý, gửi lại việc xác nhận chưa rõ, hoặc yêu cầu sửa liên quan trước bàn giao.
- **Input:** mã đơn/request/tham chiếu tác vụ, bản snapshot hiện hành và bản khách đã đồng ý, trách nhiệm/quyền hiện tại, tình trạng cam kết SKU, nghĩa vụ/kết quả tiền, mốc bàn giao và dữ liệu trước/sau/lý do/căn cứ xét nếu sửa.
- **Output:** xác nhận đúng bản/người phụ trách và việc soạn có tham chiếu; hoặc kết quả cũ, cần bổ sung, chờ người xét, sửa chưa rõ, xác nhận/bàn giao chưa rõ, dừng/chuyển yêu cầu riêng. Không coi “đã gửi tin” là khách đã nhận/đồng ý mới.
- **Preconditions:** quyền kiểm tại server theo đối tượng/mốc, thông tin đủ, trạng thái cho phép, dữ liệu nguồn có căn cứ. Quy tắc cụ thể OQ-001/003/006/011/013/014/019 còn mở; không tuyên bố Confirmed vô điều kiện khi chúng chưa được đặc tả.
- **Postconditions:** bản/người xử lý và trước/sau/lý do truy được; không sửa nhạy cảm ngoài quyền, không dùng xét duyệt cho bản cũ để áp bản mới; không xác nhận/giữ/soạn thêm vì gửi lại. Kết quả bất định hoặc thiếu người xét có việc chờ và tham chiếu, không báo thành công giả.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-006/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-006/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-006/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-006/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-006/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-006/to-be.png) |

![PROC-006 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-006/to-be.png)

Prefix `PROC006_ASIS_`/`PROC006_TOBE_`. BPMN2.0 XML/BPMNDI `isExecutable=false`; suffix dưới tra được trong Modeler. [Editor evidence](../../../diagrams/bpmn/PROC-006/editor-validation.json) là bằng chứng kiểm tài liệu, không xác nhận nghiệp vụ đang vận hành.

## Main Flow — AS-IS mô phỏng

1. `Start → Read → Lookup → Repeat`: ORD đọc phiếu/tin và người phụ trách, tra bản đã gửi/việc đã ghi trước khi làm thêm.
2. Ca mới/cần kiểm: `Stock → Enough`, kho kiểm lại đúng SKU/lượng theo phiếu; nguồn thủ công có rủi ro lệch thời điểm, chưa version guard số.
3. Kho báo đủ: `Review → Ready`, ORD rà nội dung khách đã chốt, địa chỉ lần này và điều kiện tiền theo phương thức. COD chưa nhận tiền đối soát không mặc định là không được nhận xử lý.
4. Đủ căn cứ: `Confirm → Notify → End`, ghi bản/nhân sự xử lý và trao đổi cho khách/kho. Đây là ghi/gửi thủ công trong kịch bản, không giả trạng thái số hoặc kho đã xác nhận nhận việc.

**Alternative Flow:** đã đối chiếu cùng kết quả ở `Repeat` thì `Existing → OldEnd`, đọc lại việc chờ và không ghi thêm. Nhân viên tạo ban đầu khác người tiếp tục phải bàn giao nội dung/người xử lý hiện hành, không mặc định người tạo luôn chịu trách nhiệm suốt vòng đời.

**Exception Flow:** thiếu/chưa rõ SKU đi `Short → ShortEnd`, chưa hứa tiếp; bản thay đổi/không đủ dữ liệu/cần người kiểm đi `Hold → HoldEnd`. Không sửa phiếu đã giao ngầm; phải xác minh và báo người đang giữ bản cũ. AS-IS chưa chứng minh cơ chế loại trừ đồng thời hoặc kiểm quyền tự động.

## Main Flow — TO-BE Proposed

1. `Start → Load → Outcome`: kiểm quyền/đối tượng, tra bản và tác vụ gốc. Nếu cùng kết quả đã có, trả đúng bản và việc chờ; không làm lại xác nhận/giữ/soạn.
2. Chưa xử lý và được xem xét: `Review → Action`, người phụ trách rà nội dung với khách/chứng cứ hiện có, chọn xét xác nhận, đề nghị sửa hoặc dừng. Đây là user task, không ứng dụng tự đồng ý thay khách.
3. Nhánh xác nhận: `Check → Ready` kiểm bản/quyền/mốc, thông tin hiện tại/đồng ý, nghĩa vụ tiền theo phương thức và **cam kết SKU còn hiệu lực**. Không chỉ kiểm con số tồn ở màn hình hoặc cờ payment do client gửi.
4. `Confirm` chỉ ghi Confirmed khi các điều kiện vẫn hợp lệ tại thời điểm ghi; giữ version/người phụ trách/lý do/lịch sử và tham chiếu một lần. Bản/quyền/cam kết thay đổi sau bước rà phải bị chặn hoặc xác minh, không dùng check-then-write rời để bảo đảm đồng thời.
5. `Saved` xác định đã ghi mới `Handoff`: ghi việc soạn/bản hiệu lực và người tiếp nhận theo phạm vi PROC-008. `Sent` biết đã ghi nhận bàn giao mới `Reply → End`. Không tự gửi hàng hoặc chuyển Processing chỉ vì tạo việc soạn; mapping cụ thể còn Phase4–5.

**Alternative Flow — sửa có kiểm:** `Action → Propose → Permission → Allowed`. Người đề nghị nêu trước/sau/lý do và nguồn; ứng dụng kiểm field × mốc × quyền × tác động × bản hiện hành, căn cứ khách/người xét theo trường hợp. Khi đủ, `Apply → Applied` áp bản sửa và tác động liên quan đồng bộ. Đã rõ mới vòng về `Check` để rà toàn bộ, gồm tồn/tiền/đồng ý với giá hoặc SKU mới, rồi mới xét Confirmed. Không coi mọi sửa ghi chú là đổi SKU/giá hoặc mọi thay đổi đều cần owner; chi tiết matrix chưa chốt. Chỉ có thể áp khi căn cứ xét/đồng ý còn hiệu lực đúng bản tại lúc ghi.

**Alternative Flow — dừng:** `Action → Stop → StopEnd`, ghi dừng/yêu cầu khác và chuyển yêu cầu hủy nếu cần sang PROC-009. Không coi dừng màn hình là Cancelled, không tự nhả/hoàn.

**Exception Flow:**

- `Outcome` chưa rõ/xung đột: `Wait → WaitEnd`, giao việc xác minh; kết quả trước đó có thể đã được ghi, không áp lại.
- `Allowed` thiếu quyền/người xét, qua mốc hoặc bản khác: `Hold → HoldEnd`, chờ/tra lại. Nếu người lập và người xét phải độc lập mà cùng người thì chưa đủ điều kiện; không cấp quyền hoàn/tồn cho mọi nhân viên để xử lý nhanh.
- `Applied` chưa rõ/lỗi cần kiểm: `Pending → PendingEnd`, có thể đã thay đổi một phần hoặc hoàn tất nhưng mất phản hồi; tra theo tham chiếu trước sửa lại/xác nhận. Không báo rollback thành công khi chưa biết.
- `Ready` thiếu/chưa rõ/không hợp lệ: `Missing → MissingEnd`, ghi lý do/người kiểm. Ví dụ cam kết đã hết hoặc payment cần đối chiếu; không Confirmed mới hay tự giữ lại/thu thêm.
- `Saved` chưa rõ/xung đột: `Recheck → RecheckEnd`, tra tác vụ gốc; chưa tạo bàn giao mù. Nếu biết bị từ chối vì version đổi, ghi lý do và rà bản hiện hành, không khẳng định Confirmed.
- `Sent` chưa rõ/lỗi: `HandoffPending → HandoffEnd`, giữ Confirmed đã biết, tra việc bàn giao trước gửi lại. Lần sau kết quả cũ phải trả kèm việc còn chờ và đường tiếp tục đúng việc gốc; không làm mất việc hoặc xác nhận lại đơn để “kích hoạt” lần nữa.

## Handoff và kiểm tồn qua ba quy trình

| Mốc / chủ trì | Kiểm và nghĩa vụ ở lượt này | Điều không được suy ra |
|---|---|---|
| PROC-003 → PROC-004 | Giỏ chỉ dự kiến; checkout kiểm lại SKU/giá/thông tin, trình bản mua | Thêm giỏ không dành chiếc cuối |
| PROC-004 `Commit` → PROC-007 | Cam kết SKU dùng chung/quota nếu có và tạo snapshot nhất quán tại mốc hợp lệ | Query đủ trước đó không bảo đảm thắng đồng thời; chưa chốt TTL |
| PROC-005 có kết quả thu | Tiền có căn cứ phải giữ lịch sử; kiểm lại điều kiện cấp nếu muộn/hết giữ | Thu tiền không tự phục hồi đơn/cam kết hoặc tự hoàn |
| PROC-006 `Check/Confirm` | Xác minh cam kết liên kết đơn/bản còn hiệu lực, điều kiện tiền theo phương thức và quyền tại lúc ghi | Xác nhận lại không dành thêm lượng; COD không bắt buộc tiền đã về như online |
| PROC-006 `Apply` → `Check` | Đổi SKU/lượng/giá cần kiểm/căn cứ và tác động nhất quán theo policy, trình lại khi cần | Không chỉ sửa nhãn, không tự nhả M rồi hứa L chưa giữ được |
| PROC-006 `Handoff` → PROC-008 | Việc soạn dùng đúng bản/người phụ trách/tham chiếu; chưa rõ phải tra | Đã tạo việc chưa là kho nhận hàng vật lý, Shipping hoặc giao xong |

Các interface giữ/nhả/hết hạn/tác động quota/hoàn còn cần đặc tả. bước 03.03 không tự hoàn thành PROC-007/008/009, state machine, API transaction hoặc schema.

## Business Rules — rule note Proposed

| Note | Nội dung và căn cứ | Cần refine |
|---|---|---|
| PROC-006-R01 | Xác nhận theo bản/quyền/khách/cam kết/điều kiện tiền, không chỉ nút UI. FR-006/014, NFR-001/007 | Ma trận điều kiện/chuyển trạng thái và OQ-001/006/019 |
| PROC-006-R02 | Sửa theo field × mốc × tác động, trước/sau/lý do, đúng bản và căn cứ xét. FR-016, CFX-003/WSD-005 | OQ-003/006: trường/quyền/hạn mức/người thay |
| PROC-006-R03 | Tạo/xác nhận/bàn giao nhận lại không nhân hiệu ứng, bản đã đổi không dùng quyết định cũ. NFR-003/004/009 | Transaction/version/retry ở Phase6 |
| PROC-006-R04 | Thiếu người xét hợp lệ thì chờ, owner/Admin cùng người không là hai reviewer. CFX-003, NFR-001/002 | Quy tắc ủy quyền/kiểm soát bù trước gate |
| PROC-006-R05 | Giữ tám trạng thái đơn gốc; chờ khách/chờ xét/chờ bàn giao là tác vụ có thể độc lập. FR-014/007 | OQ-011/013: mốc/nguồn/định nghĩa đóng việc |
| PROC-006-R06 | Hàng đợi nâng cao FR-007 là Should core; workaround vẫn cần người/lý do/phiếu hiệu lực và lịch sử. FR-028 | Không dùng Should để bỏ kiểm soát thiết yếu hoặc tuyên bố đủ capacity |

Các note không phải BRL baseline và không tăng số lượng AC/TC đã chạy. Không tự đặt giờ chờ/TTL/ngưỡng quyền hoặc khẳng định hợp lệ mọi chuyển trạng thái chỉ từ đường vẽ.

## Tình huống kiểm mô hình — không phải test ứng dụng

| Scenario | Tình huống dựng | Kết quả nghiệp vụ mong đợi |
|---|---|---|
| P033-006-S01 | Đơn Pending đề xuất, snapshot đúng, COD nghĩa vụ rõ, cam kết còn hiệu lực | `Check → Confirm → Handoff`; có thể Confirmed đề xuất dù shop chưa nhận tiền COD, chưa giao hàng |
| P033-006-S02 | Online mới có ảnh báo450.000đ, nguồn thu chưa rõ | `Missing`, không Confirmed chỉ vì ảnh; phối hợp PROC-005 kiểm |
| P033-006-S03 | Đã Confirmed đúng bản, nhận lại cùng thao tác | `Existing`, không xác nhận/giữ/lập việc soạn lần hai |
| P033-006-S04 | Xét đổi SKU ở v3, đơn đã v4/đã sang mốc khác | `Allowed → Hold` hoặc chặn khi áp, không dùng xét cũ cho nội dung khác |
| P033-006-S05 | Đổi M thành L nhưng L không còn đủ cam kết | Không áp nhãn đơn thuần; chờ lựa chọn/căn cứ và xử lý tác động nhất quán, không làm mất phần M mà chưa biết kết quả |
| P033-006-S06 | Sửa ghi chú nội bộ trong phạm vi không đổi lời hứa | Kiểm đúng nhóm trường/quyền, lưu lịch sử phù hợp; không mặc định mọi ký tự đều phải owner duyệt |
| P033-006-S07 | Policy cần người xét độc lập, owner là người lập và chỉ đổi sang Admin account | `Hold`, cùng người chưa là kiểm độc lập, không thêm reviewer giả |
| P033-006-S08 | Đã ghi Confirmed nhưng mất kết quả ghi việc soạn | `HandoffPending`, giữ trạng thái đã biết và tra việc gốc; không xác nhận lại hoặc bỏ việc chờ |
| P033-006-S09 | Tiền xác nhận đến muộn, cam kết SKU đã hết theo fixture policy | `Missing`/việc kiểm, phối hợp PROC-005/007; không hứa lại hoặc lấy hàng đã dành cho người khác |
| P033-006-S10 | Đơn đã bàn giao có yêu cầu đổi địa chỉ/hủy | Theo mốc/quyền, chuyển yêu cầu xử lý PROC-009 khi phù hợp; không sửa snapshot/phiếu giao/tiền ngầm hoặc auto-Cancelled |
| P033-006-S11 | Sau `Apply` mất phản hồi, chưa biết bản sửa đã lưu chưa | `Pending`, tra trước áp lại/xác nhận; không coi timeout là chưa sửa |
| P033-006-S12 | Chuyển E03 sang E05 khi đang chờ khách, chưa đủ nội dung | Giữ bản/người/lý do/việc chờ; chưa Confirmed mới, không buộc khách trả lời lại vì mất bàn giao |

Các ca được rà ngữ nghĩa/đường đi, chưa chạy qua UI/API/database, chưa Simulated UAT. Kiểm editor không chứng minh chống race/version conflict hay quyền server đã hoạt động. App/workflow execution **Not Run**.

## Pain Points, Improvement Opportunities và truy nguồn

PP-002/003/009, BO-002/003/004/009: giảm rời rạc nội dung, làm rõ trách nhiệm/việc chờ và kiểm soát sửa. Cải tiến kỳ vọng là bản hiện hành có căn cứ và đường xử lý khi thiếu, không chỉ tự động đẩy kho. Chưa có actual về tỷ lệ lỗi/thời gian/adoption; không dùng số scenario thay phép đo.

- Nguồn: [INT-002/02](../../02-requirement-elicitation/interviews/INT-002.md#ans-002-02), [INT-005/03](../../02-requirement-elicitation/interviews/INT-005.md#ans-005-03), [CFX-003](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [CFX-001](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [WSD-005](../../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-005).
- Requirement: [FR-006](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), FR-007/010/014/016/028, NFR-001/002/003/004/007/009. Điều kiện tiền từ FR-012/013; không đổi80 yêu cầu hoặc ưu tiên chỉ từ mô hình.
- OQ-001/003/006/011/013/014/019 theo [OQ Log](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md); chưa bổ sung kết luận đóng hoặc sign-off giả.
- [Tổng quan](../PROCESS_ANALYSIS.md#proc-006), [register](../PROCESS_REGISTER.md#proc-006), [tooling](../../project-control/BPMN_TOOLING.md). Trace BRL/UC/US/AC/Screen/API/TC/Implementation/Test Result tiếp tục Planned/Not Run ở phase tương ứng, chưa code ứng dụng.
