# PROC-009 — Hủy đơn và theo dõi kết quả sau bàn giao

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-015 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.04 / PROC-009; alias PR-009 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed; chưa policy hủy/state/permission matrix baseline |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Nhận và giải quyết đề nghị hủy theo đúng mốc/căn cứ, không báo hủy xong sớm hoặc tạo tồn/tiền ảo. Chủ quy trình đề xuất SH-005 (E05 ORD), phối hợp SH-004 (E04 kho), SH-002 (E01 quản lý), SH-006 khách, SH-007 carrier mock; SH-001 xét ngoại lệ tiền theo phạm vi chưa chốt. Owner kiêm Admin cùng một người, không giả reviewer độc lập.

Đọc đơn/bản từ [PROC-004](PROC-004.md)/[PROC-006](PROC-006.md), giữ/nhả từ [PROC-007](PROC-007.md), mốc bàn giao/kiện và tranh lệch từ [PROC-008](PROC-008.md), nguồn tiền từ [PROC-005](PROC-005.md). Hàng đã xuất quay về phải có nhận/kiểm PROC-010/011, hoàn mock theo PROC-010 và quyền/số tiền có căn cứ; chưa thực hiện chi tiết toàn bộ hậu mãi phần bước 03.05 ở đây.

Ba pool: khách/người yêu cầu black-box, shop/ứng dụng và carrier mock black-box. AS-IS có lane ORD/quản lý và kho/ORD; TO-BE có lane ứng dụng và người kiểm/xét. Bốn message flow trao đổi dữ liệu qua pool; không là hàng/tiền vật lý, không sequence xuyên pool. Kho/ORD nội bộ dùng sequence qua lane.

## Trigger, input, output và điều kiện

- **Trigger:** đề nghị hủy/gửi lại, nguồn kết quả chặn/hoàn, hoặc đề nghị rút yêu cầu hủy. Không phải mọi tin nhắn đều là một yêu cầu mới hay quyền hủy mới.
- **Input:** đơn/bản/tham chiếu yêu cầu, actor/quyền/lý do, ý định hiện tại; nguồn mốc bàn giao hoặc việc bàn giao bất định, cam kết/đã xuất/đã nhả, nguồn thu/hoàn đã biết, kết quả carrier và nhận/kiểm khi có.
- **Output:** yêu cầu có nguồn và kết quả cũ/không hợp lệ/thiếu căn cứ/đang kiểm; hủy được xác nhận theo điều kiện hoặc không chặn được/hậu mãi; nghĩa vụ nhả/nhận kiểm/tiền có tham chiếu/người phụ trách riêng. Không chỉ ghi nhãn hủy rồi bỏ việc còn lại.
- **Preconditions:** đủ quyền/đối tượng, đúng bản và điều kiện policy để áp từng tác động; biết mốc không đồng nghĩa đoán từ số trạng thái. OQ-001/003/006/007/010/013/014/019/020 chưa đóng. Không có carrier/tiền thật, không tự chọn thời hạn/hạn mức để đủ hình.
- **Postconditions:** không hủy/nhả/hoàn lặp; không vừa giao vừa nhả cùng phần hàng. Kết quả hủy đã biết không chứng minh hàng đã về bán được hoặc tiền đã hoàn. Từ chối/đang kiểm vẫn giữ yêu cầu/lý do/nguồn và thông tin khách cần biết; không xóa trường hợp không thành.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-009/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-009/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-009/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-009/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-009/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-009/to-be.png) |

![PROC-009 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-009/to-be.png)

Prefix `PROC009_ASIS_`/`PROC009_TOBE_`; suffix dưới tra được trong Modeler. XML có BPMNDI/`isExecutable=false`, điều kiện là diễn giải Proposed. [Editor evidence](../../../diagrams/bpmn/PROC-009/editor-validation.json) không là test xử lý hủy trên phần mềm.

## Main Flow — AS-IS mô phỏng

1. `Start → Receive → Check → Eligible`: ghi đơn/lý do/tham chiếu, dò phiếu/việc cũ và căn cứ xem xét. Chưa có nút hủy MODEVA hoặc phần mềm tự đồng bộ.
2. `Stage` phân biệt chắc chắn chưa giao, đã giao và chưa rõ. Trước giao: `Stock → CancelOK`, hỏi kho đúng phần còn giữ/chưa xuất; đủ căn cứ mới `Cancel → Reply → End`, ghi hủy/nhả theo phiếu và báo nghĩa vụ còn lại.
3. Sau bàn giao: `Contact → Result`, liên hệ/tra nguồn giả lập. Có nguồn để xét thì `Review → ReviewEnd`, đối chiếu và báo kết quả/việc tiếp; chưa tự kết luận kho/tiền xong.

**Alternative Flow:** không chặn được đi `Fail → FailEnd`, giải thích hậu mãi theo điều kiện, không ép hủy thành công. Việc đã ghi phải tra/đọc lại, không ghi nhả/hoàn thêm. Đề nghị rút phải đối chiếu tác động đã phát sinh, không xóa dấu vết cũ.

**Exception Flow:** thiếu/sai quyền đi `Refuse → RefuseEnd`; mốc/chặn/hàng chưa rõ, cũ hoặc đã bàn giao khi xét hủy trước giao đi `Wait → WaitEnd`. Ghi rời chữ “hủy” có thể làm người sau hiểu nhầm đã xong và cộng hàng/hoàn sai như OBS-004; không gọi AS-IS là kiểm soát đồng thời đã được bảo đảm.

## Main Flow — TO-BE Proposed

1. `Start → Receive → Lookup → Outcome`: ghi/liên kết yêu cầu và lý do, kiểm quyền/đối tượng/bản, tra kết quả cùng việc. Cùng tham chiếu khác nội dung hoặc kết quả chưa rõ phải xác minh, không tạo thêm hiệu ứng.
2. Chắc chắn chưa xử lý: `Check → Eligible` rà ý định, điều kiện, bản/mốc/nguồn/đơn/quyền và việc cũ. Từ chối không làm mất yêu cầu. Chờ xét/quyền/thiếu nguồn chưa là hủy thành công.
3. `Stage` xác định mốc thực tế: chỉ **chắc chắn chưa bàn giao và đủ quyền hủy** mới `CancelPre`. Tại lúc ghi phải tái kiểm bản/mốc và loại trừ quyền bàn giao mâu thuẫn từ PROC-008, không dùng check-then-write rời để chứng minh an toàn.
4. `CancelPre` điều phối hủy, nhả đúng R chưa xuất qua PROC-007 và quota nếu có theo policy trong ranh giới nhất quán; không tăng Q, không nhả phần đã xuất. `PreResult` đã hủy nhất quán mới `Work → Reply → End`: giữ kết quả/lịch sử và giao việc tiền nếu có nguồn/đủ điều kiện. **Không gọi hoàn tiền thật hoặc tự coi refund hoàn tất.**
5. Đã bàn giao có căn cứ: `StopLookup → NeedSend`, tra tác vụ chặn/sự kiện gốc. Có kết quả thì đọc `Source`; chưa gửi và đủ điều kiện mới `Send → Source`, gửi/tra carrier mock một lần. Được carrier tiếp nhận đề nghị khác đã chặn/đã hoàn; kết quả chưa đủ tin phải vào việc kiểm.
6. `CarrierResult` có nguồn để xét mới `Assess → CloseOK`: người hợp lệ rà ý khách/bản/mốc/nguồn chặn/đường hàng/tiền và điều kiện chuyển trạng thái. Chỉ **đủ căn cứ policy** mới `WriteAfter → AfterSaved → AfterReply → AfterEnd`, ghi kết quả hủy có lịch sử và giữ các nghĩa vụ nhận/kiểm/tiền riêng. Mapping Cancelled là Proposed, không tự chọn điều kiện đóng trạng thái thay OQ-013.

**Alternative Flow:** `Outcome → Old → OldEnd` trả kết quả/việc còn chờ đã có, không nhả/hoàn lại hoặc bỏ việc khi nhận trùng. `Eligible → Withdraw → WithdrawEnd` ghi việc rút và rà tác động đã có: yêu cầu rút chưa là đơn tự phục hồi; chỉ xử lý khi biết việc có thể dừng/đối soát, không đảo kết quả đã quyết bằng xóa yêu cầu.

**Exception Flow:**

- `Outcome → Wait → WaitEnd`: chưa rõ/xung đột; lần sau vẫn tra gốc trước hủy/nhả/hoàn.
- `Eligible → Reject → RejectEnd`: sai quyền, sai đối tượng, policy/mốc/nguồn thiếu hoặc không hợp lệ thì báo đúng lý do phù hợp, giữ record. Không tiết lộ đơn người khác hoặc cấp quyền toàn bộ để cho thao tác qua.
- `Stage → Await → AwaitEnd`: có việc bàn giao đang thực hiện/chưa xác minh hoặc nguồn trái nhau. Phải coi có khả năng hàng đã ra shop, phối hợp PROC-008 tra nguồn; không tự xếp “trước giao” chỉ vì trạng thái Shipping chưa ghi.
- `PreResult → Pending → PendingEnd`: hủy bị chặn vì bản/mốc thay đổi hoặc kết quả nhiều tác động chưa rõ; giữ đúng điều biết được, tra/bù theo căn cứ, không ghi chắc Cancelled/nhả/rollback khi chưa biết.
- `NeedSend` chưa rõ/không đủ điều kiện hoặc `CarrierResult` chưa rõ/muộn/trái nguồn: `Follow → FollowEnd`, có đầu mối kiểm. Không gửi chặn lặp để “chắc hơn”, không nhả/cộng/hoàn vì chưa có câu trả lời.
- `CarrierResult → NoStop → NoStopEnd`: biết không chặn được thì báo đúng, không ép Cancelled; nếu đã giao/khách nhận, xem hậu mãi/tra soát theo điều kiện, không biến thất bại chặn thành hoàn thành yêu cầu hủy.
- `CloseOK → Conditions → ConditionsEnd`: nguồn chặn/chấp nhận đề nghị còn chưa đủ để chuyển trạng thái; ghi điều thiếu và giao nhận/kiểm/hậu mãi. Hàng về có thể thiếu/lỗi/chờ kiểm, không đủ để tăng toàn bộ available.
- `AfterSaved → AfterPending → AfterPendingEnd`: ghi kết quả hủy chưa rõ phải tra trước ghi lại, giữ nghĩa vụ/nguồn; không nói khách chưa được xử lý hoặc báo hoàn tiền đã xong khi không có căn cứ.

## Ranh giới kết quả và tác động

| Mốc / bằng chứng | Đơn / yêu cầu | Tồn | Tiền / việc còn lại |
|---|---|---|---|
| Chỉ nhận đề nghị hủy | Ghi request/việc chờ, chưa tự Cancelled | Chưa nhả/cộng | Chưa hoàn, thông tin đang kiểm |
| Hủy trước xuất đủ điều kiện, kết quả rõ | Cancelled Proposed theo điều kiện đã xét | Chỉ nhả R còn giữ, Q không tăng | Giữ khoản thu đã biết; nếu cần hoàn thì tạo nghĩa vụ có căn cứ |
| Bàn giao đang bất định | Chưa xác định chắc trước/sau giao | Không nhả phần có thể đã xuất | Tra nguồn/việc bàn giao, không tự trả tiền |
| Carrier chỉ nhận yêu cầu chặn | Chưa kết quả hủy chắc chắn | Không tăng available | Theo dõi tác vụ, không hứa SLA |
| Nguồn chặn/hoàn có căn cứ | Xét riêng điều kiện trạng thái; không lấy mỗi ACK để đóng | Đã xuất thì chờ nhận/kiểm; không release R cũ rồi nhập lần nữa | Tiền/case còn theo dõi dù kết quả đơn đã ghi |
| Hàng về2, kiểm đạt1/chờ kiểm1 | Ghi nhận/kiểm theo nguồn | Chỉ phần đạt1 chuyển Q/A khi đủ điều kiện, H1 còn riêng | Quyết định tiền theo khoản/policy, không suy hoàn đủ2 từ số kiện |
| Đã giao/khách nhận hoặc nguồn trái nhau | Không ép Cancelled để đóng việc | Không tự cộng | Hậu mãi/tra soát theo điều kiện, giữ lịch sử |

Hàng trả chờ kiểm có mặt vật lý chưa là sẵn bán. Tiền COD chưa thu đã được xác minh thì không hoàn một khoản thu không tồn tại; **nếu nguồn tiền chưa rõ thì không tự ghi0**. Khoản thu đến muộn sau hủy vẫn phải giữ/đối chiếu và giải quyết nghĩa vụ theo PROC-005/010, không tự phục hồi đơn/giữ SKU hoặc xóa thu.

## Business Rules — note Proposed

| Note | Nội dung và căn cứ | Còn mở |
|---|---|---|
| PROC-009-R01 | Yêu cầu hủy/chặn khác kết quả và trạng thái đơn; giữ tám trạng thái gốc. FR-015/014, CFX-002 | OQ-013: mapping/điều kiện kết thúc |
| PROC-009-R02 | Quyền/bản/mốc phải đúng tại lúc áp; hủy và bàn giao không tác động trái nhau. FR-016, NFR-001/003/005 | OQ-003/006/014 và thiết kế transaction |
| PROC-009-R03 | Trước xuất chỉ nhả đúng phần còn giữ; sau xuất nhận/kiểm riêng, không cộng hai lần. FR-010/025, INT-004/11 | OQ-001/010: điều kiện/TTL/kiểm hàng |
| PROC-009-R04 | Cùng việc không hủy/nhả/hoàn/sử dụng quota lặp, chưa rõ phải tra. NFR-004/009 | OQ-014/019: muộn/retry/tham chiếu |
| PROC-009-R05 | Quyết định tiền phải có khoản thu/số còn được hoàn/quyền/kết quả mock. FR-022, CFX-002/005 | OQ-007/019: hạn mức/nguồn muộn/hoàn |
| PROC-009-R06 | Từ chối/rút yêu cầu vẫn giữ nguồn/lý do/actor và tác động đã có, không sửa lịch sử ngầm. NFR-002, FR-015/028 | OQ-011/013: mốc/việc chờ |

Note cục bộ không phải BRL baseline hoặc bộ enum task/payment mới đã thiết kế. Chưa policy hủy trong bao nhiêu giờ, phí hủy hay SLA hoàn/carrier thật.

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả mong đợi |
|---|---|---|
| P034-009-S01 | `SIM-ORD-09A`, Q1/R1/A0, chắc chưa bàn giao, hủy đủ điều kiện | `CancelPre`, Q1/R0/A1 nếu tác động rõ; tiền còn riêng |
| P034-009-S02 | Gửi lại cùng yêu cầu hủy đã rõ | `Old`, không thành Q2/A2 hoặc refund lần hai |
| P034-009-S03 | Actor không có quyền/không thuộc đơn hoặc không đạt điều kiện | `Reject`, không hủy/nhả/hoàn, giữ yêu cầu và phản hồi phù hợp |
| P034-009-S04 | Trạng thái còn Processing nhưng bàn giao thực tế/việc bàn giao chưa rõ | `Await`, không đoán trước giao để nhả |
| P034-009-S05 | `SIM-ORD-04A` Shipping, COD chưa đối soát, khách xin hủy | Ghi request/chặn cần kiểm, chưa tự Cancelled/nhập tồn/hoàn |
| P034-009-S06 | Nguồn mock xác nhận không chặn được/kiện vẫn giao | `NoStop`, giải thích bước hậu mãi hợp lệ, không hủy thành công giả |
| P034-009-S07 | Carrier chỉ ACK đã nhận đề nghị hoặc báo quay về, chưa bằng chứng đủ | `Follow`/`Conditions`, chưa tự kết luận trạng thái/available/tiền xong |
| P034-009-S08 | Ca riêng `SIM-ORD-09B` đã xuất2, hàng về2 nhưng đạt1/chờ kiểm1 | Nhận/kiểm riêng, chỉ phần đạt1 có thể sẵn bán, H1 chưa bán; không nhả R đã kết thúc thêm2 |
| P034-009-S09 | COD xác minh chưa thu, khách hỏi hoàn | Không tạo refund cho khoản chưa thu; nếu chưa rõ tiền thì tiếp tục tra, không coi0 |
| P034-009-S10 | Khoản thu mock380.000đ đến muộn sau kết quả hủy | Giữ nguồn thu, đối chiếu/nghĩa vụ hoàn theo quyền, không phục hồi đơn/giữ hay auto-refund |
| P034-009-S11 | Khách đề nghị rút yêu cầu khi việc chặn đã gửi/kết quả chưa rõ | `Withdraw`, rà tác động/phối hợp; không xóa yêu cầu và tự tiếp tục giao như chưa có gì |
| P034-009-S12 | Hủy và bàn giao tranh cùng bản/đơn | Chỉ một quyền/tác động hợp lệ; bên kia bị chặn/tra, không vừa nhả vừa xuất |
| P034-009-S13 | Mất phản hồi khi ghi hủy/nhả/quota hoặc khi ghi kết quả sau giao | `Pending`/`AfterPending`, tra/bù có căn cứ; không báo rollback/thành công giả |
| P034-009-S14 | Nhận lặp/trái nguồn/cùng tham chiếu khác nội dung hoặc bản đã đổi | Tra gốc/giữ các nguồn, không nhả/hoàn lại hoặc lấy bản đến cuối luôn đúng |

Các nhánh số lượng/tiền là ca riêng hoặc lịch sử thay thế, không ghép một chiếc vừa được nhả trước giao vừa đã xuất. Đã rà đường đi/diễn giải, chưa gọi API/logistics thật, chạy race/permission/idempotency/UAT. App/workflow execution **Not Run**.

## Pain Points, Improvement Opportunities và truy nguồn

PP-004/008/009; BO-001/004/008/009. Cải tiến kỳ vọng là kết quả trung thực, nghĩa vụ kho/tiền truy được và có người theo dõi khi không thể chặn ngay. Chưa có actual tỷ lệ hủy/hoàn hoặc SLA/adoption.

- Nguồn: [CFX-002](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [INT-004/11](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-11), [OBS-004](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004), [SVF-009](../../02-requirement-elicitation/SURVEY_RESULTS.md#svf-009) chỉ bổ sung trải nghiệm tổng hợp, [CFX-005](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005).
- Requirement: [FR-015](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), FR-010/014/016/020/022/025/028; quota liên quan FR-018, NFR-001/002/003/004/005/009. Không đổi catalogue/ưu tiên chỉ vì vẽ thêm luồng.
- [OQ Log](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md): OQ-001/003/006/007/010/011/013/014/019/020 vẫn chưa đóng; chưa giả người thật phê duyệt chính sách.
- [Overview](../PROCESS_ANALYSIS.md#proc-009), [register](../PROCESS_REGISTER.md#proc-009), [tooling](../../project-control/BPMN_TOOLING.md). BRL/UC/US/AC/Screen/API/TC/Implementation/Test Result tiếp tục Planned/Not Run ở phase tương ứng, không tạo test/trace triển khai giả.
