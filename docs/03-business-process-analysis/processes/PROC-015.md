# PROC-015 — Bán hàng tại cửa hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-021 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.06 / PROC-015, alias PR-015 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, chưa POS MODEVA hoạt động |

## Mục tiêu, actor và ranh giới

**Mô phỏng học tập, không khách/giao dịch/thu tiền thật.** Giữ ca mua quầy thường lệ gọn nhưng dùng chung giá/SKU/quota/quyền với online; có nguồn thu/giao và xử lý bất định. Chủ quy trình SH-003 (E02/E03 bán hàng), SH-004 (E04 kho) kiểm SKU khi cần, SH-002 (E01 quản lý) xét ngoại lệ đúng quyền, SH-006 khách lựa chọn. SH-001 owner chỉ tham gia ngoại lệ cần quyền có sẵn; không thêm thu ngân hoặc bắt owner duyệt mọi ca. Owner/Admin cùng người, không reviewer độc lập.

Hai pool: khách/bên yêu cầu black-box và shop, một lane tổng hợp ghi actor trên task; hai message flow dữ liệu. AS-IS phiếu/bảng và giao nhận thủ công; TO-BE người bán thao tác, ứng dụng kiểm/ghi Proposed. Dùng lại [PROC-004](PROC-004.md)/[006](PROC-006.md) cho đơn/bản, [007](PROC-007.md) SKU, [013](PROC-013.md) giá/quota, [005](PROC-005.md) nguồn thu, [008](PROC-008.md) nguyên tắc quyền bàn giao, [009](PROC-009.md)/[010](PROC-010.md) hủy/hậu mãi. Giao tại quầy không ép tạo vận đơn/carrier hoặc thêm sổ tồn riêng.

## Trigger, input, output và điều kiện

- **Trigger:** khách tại quầy chọn SKU/lượng và đề nghị mua/nhận hàng; lượt tiếp tục khi thao tác trước còn cần xác minh.
- **Input:** SKU/lượng/giá và nguồn hiện hành; dữ liệu khách tối thiểu hoặc ẩn danh hợp lệ; lựa chọn voucher/consent/tổng; quyền/bản/tham chiếu ý định, phần dành, nguồn tiền mock và bằng chứng bàn giao.
- **Output:** đơn/snapshot/lượt dùng liên kết nguồn chung; khoản thu/đổi tiền mô phỏng có căn cứ, giao quầy/biến động đúng phần; phiếu thông tin mô phỏng và việc còn lại. Không gọi phiếu bài tập là hóa đơn pháp định.
- **Preconditions:** đủ quyền/điều kiện để từng tác động, cùng nguồn tồn/giá/quota; dữ liệu tối thiểu theo policy sẽ chốt. OQ-001/002/003/004/006/013/014/015/018/019 chưa đóng. Không mặc định cần account/số điện thoại/địa chỉ giao cho mọi khách quầy; voucher có quota theo khách vẫn phải có căn cứ eligibility, không tạo định danh giả để né quota.
- **Postconditions:** giao dịch rõ có nguồn/đơn/tiền/hàng nhất quán hoặc việc chờ/người phụ trách; không thu/xuất/nhả lặp. Tám trạng thái đơn gốc giữ nguyên, mapping mốc giao quầy/Completed cần OQ-013, không ép Shipping cho một chuyến carrier không tồn tại. Không hứa bán offline khi mất kết nối.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-015/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-015/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-015/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-015/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-015/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-015/to-be.png) |

![PROC-015 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-015/to-be.png)

Prefix `PROC015_ASIS_`/`PROC015_TOBE_`; suffix flow dưới khớp node. XML/BPMNDI `isExecutable=false`; [editor evidence](../../../diagrams/bpmn/PROC-015/editor-validation.json) chưa là test bán hàng/stock/thu ngân.

## Main Flow — AS-IS mô phỏng

1. `Start → Select → SelectOK`: khách chọn/thử, E02 đối chiếu áo đen M250.000đ trong ca thuận lợi OBS-001, báo tổng và khách xác nhận. Không buộc ca thuận lợi phải phát sinh lỗi hay xin duyệt.
2. `Commit → CommitOK`: dò/ghi phiếu và phần dành theo nguồn; `Payment → PaymentOK`: ghi phương thức/thu giả lập có căn cứ. Chưa có POS/lock quota MODEVA hiện tại, phiếu rời chưa bảo đảm đồng thời.
3. `Ready → ReadyOK → Handoff → HandoffOK`: tra phiếu hiện hành, đúng hàng/điều kiện, giao tại quầy. `Record → RecordOK → Close → End`: ghi xuất/giao và báo phiếu/việc còn; cuối ca bàn giao nguồn cho quản lý. Không gọi đây là thời gian tiết kiệm đã đo.

**Alternative Flow:** mua không tài khoản/không ưu đãi hợp lệ vẫn gọn; chưa mua ghi ý khách, chưa phát sinh đơn/thu/xuất. **Exception Flow:** SKU cuối, giá lệch, thu/giao chưa rõ hoặc phiếu thay thì hỏi/tra đúng nguồn; không dựng reviewer nhiều tầng cho mọi lượt hay giả thủ công luôn sai.

## Main Flow — TO-BE Proposed

1. `Select` kiểm đúng mẫu/SKU/màu/size/lượng và nguồn giá012/013; ghi dữ liệu cần thiết/ẩn danh, giải thích tiền hàng/giảm/phí/tổng trước consent. Quét/tra SKU không tự giữ. Sửa lựa chọn/tổng phải xác nhận bản mới; dữ liệu không đủ đi `SelectHold`, không lách điều kiện mã theo khách bằng số điện thoại ngẫu nhiên.
2. `Commit` tra cùng ý định và kết quả gốc, tái kiểm quyền/bản/SKU/quota tại điểm chung004/007/013, giữ snapshot nhất quán. `CommitOK` chỉ chắc đủ tác động mới tiếp tục; thiếu hàng hoặc chốt bất định đi `CommitHold`, không ưu tiên quầy mặc định hay tạo đơn lần hai vì nhấn đúp.
3. `Payment` sử dụng005: ghi phương thức/nghĩa vụ, nguồn xác nhận hợp lệ và kết quả nội bộ. Tiền mặt mô phỏng phải đối chiếu số nhận/tiền trả lại/số áp vào đơn; online mock cần nguồn đáng tin, ảnh chuyển/return page không đủ. `PaymentOK` xét điều kiện tiền theo policy, không tự tạo chính sách bán chịu hay coi giao xong=đã thu. Đã biết thu nhưng ghi nội bộ bất định tra gốc, không yêu cầu khách trả lại lần nữa.
4. `Ready` tái kiểm phiên bản, yêu cầu hủy, cam kết SKU/quota, tiền và quyền giao **tại mốc bàn giao**. Quyền giao với hủy phải loại trừ tác động trái nhau như008/009, không đọc cũ rồi giao bất chấp. Bị chặn/chưa rõ thì `ReadyHold`; không tự nhả nếu có khả năng hàng đã ra shop.
5. `Handoff` người bán đối chiếu đúng món/lượng/bản và xác nhận giao thực trong kịch bản. `HandoffOK` không rõ thì `HandoffHold`, giữ nguồn và tra hiện trạng; mất ACK không chứng minh chưa giao. Không đưa thêm chiếc khác hoặc thu lần nữa để “chắc hơn”.
6. `Record` ghi nguồn/mốc thực và mốc ghi nhận, xuất đúng Q và kết thúc đúng R tương ứng một lần, có audit. `RecordOK` chỉ rõ đủ tác động mới `Close`; nếu đã giao nhưng ghi dở phải tra/reconcile tác động gốc, không rollback vật lý giả, nhả R đã xuất hoặc xuất hai lần. `Close` thông báo phiếu/kết quả và nghĩa vụ còn; bán/giao/thu không tự đồng nghĩa Completed theo mọi policy.

**Alternative Flow:** khách đổi ý trước giao được ghi nguồn và chuyển009, tiền đã thu thành nghĩa vụ cần xét010, nhả chỉ phần chưa xuất có căn cứ; sau giao đi hậu mãi010/nhận kiểm011. Thay đổi đơn qua006 có quyền/bản/lý do, không xóa phiếu để tạo mới che lịch sử. Cuối ca bàn giao khoản/đơn/việc chờ cho014, không chỉ một số tổng không nguồn.

**Exception Flow:** Hold ở từng gate ghi lý do/việc tiếp/người chịu trách nhiệm. Mất kết nối trước chốt chưa xác nhận bán mới; kết quả đã gửi bất định phải tra cùng ý định khi kết nối lại, không tạo sổ offline/ưu tiên kho riêng. Ca thiếu reviewer hợp lệ chờ/ghi giới hạn, không mượn account hoặc owner tự tạo reviewer thứ hai. Không ép thông tin nhận dạng khách để tăng BO-006; đơn ẩn danh vẫn tính trong tổng kiểm soát phù hợp, tách khỏi mẫu số định danh theo định nghĩa.

## Business Rules và fixture — Proposed

| Note | Quy tắc / trace | Còn mở |
|---|---|---|
| PROC-015-R01 | POS dùng chung đơn/SKU/quota/giá, không ưu tiên kênh/kho riêng. FR-011/004/006/010/018, NFR-003/005 | OQ-001/004/014: cam kết/TTL/race |
| PROC-015-R02 | Có tổng/consent/dữ liệu tối thiểu, ẩn danh không né eligibility voucher. FR-006/011/017, NFR-008 | OQ-002/015/018: request/UX/định danh |
| PROC-015-R03 | Nguồn thu/nghĩa vụ khác kết quả giao, chưa rõ không thu lại. FR-012/013, NFR-004/009 | OQ-019: tiền mock muộn/retry |
| PROC-015-R04 | Bản/quyền/hủy hợp lệ lúc giao, xuất và kết thúc R một lần. FR-014/015/016/025/028, NFR-001/002/003 | OQ-003/006/013: quyền/state |
| PROC-015-R05 | Chưa policy offline, không hứa tiếp tục bán chắc chắn khi mất nguồn chung. FR-011, NFR-009 | Thiết kế xử lý mất kết nối |

Fixture thường lệ `SIM-POS-15A`: SKU áo đen M250.000đ, không mã/phí, đủ điều kiện. Q1/R0/A1→cam kết Q1/R1/A0→giao/xuất rõ Q0/R0/A0; cùng tác động gửi lại giữ0/0/0. Tiền mặt giả lập nhận300.000, trả lại50.000, áp đơn250.000; không ghi doanh số/thu ròng300.000 và không trừ thêm50.000 lần nữa trong báo cáo. Đây không giá/số tồn/tiền thật.

Ca thay thế hủy **chắc trước giao** từ Q1/R1/A0 cho Q1/R0/A1, không Q2; không ghép cùng chiếc vừa nhả vừa đã giao. Ca giao bất định giữ việc xác minh, không suy Q/R/A cuối khi thiếu nguồn. Đổi/trả sau giao nhận/kiểm riêng, không nhả R đã kết thúc.

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả mong đợi |
|---|---|---|
| P036-015-S01 | Ca thường lệ áo đen M250k, đủ hàng/quyền | Đi nhánh chính, không duyệt nhiều tầng/ép carrier |
| P036-015-S02 | Khách quầy ẩn danh, không ưu đãi cần định danh | Dữ liệu tối thiểu hợp lệ, đơn vẫn có nguồn/tổng kiểm soát |
| P036-015-S03 | Mã quota theo khách nhưng chưa có căn cứ eligibility | Hỏi điều kiện/chọn không mã hợp lệ, không bịa ID khách |
| P036-015-S04 | Quầy và social cùng muốn chiếc M cuối | Chỉ cam kết hợp lệ thắng, không mặc định quầy ưu tiên |
| P036-015-S05 | Nhấn đúp/gửi lại cùng ý định bán | Đọc gốc, không hai đơn/thu/xuất hoặc thêm R |
| P036-015-S06 | Nhận tiền mặt mock300k cho đơn250k, trả50k | Áp đơn250k, không doanh số300k hay trừ50k hai lần |
| P036-015-S07 | Ảnh chuyển khoản/return page, nguồn chưa rõ | `PaymentHold`, chưa kết luận đã thu/giao đủ điều kiện |
| P036-015-S08 | Đã thu xác nhận, ghi nội bộ/mạng bất định | Tra005/gốc, không yêu cầu trả lần hai |
| P036-015-S09 | Khách đổi ý trước giao, đủ nguồn chắc chưa xuất |009 nhả đúng R, Q không tăng; tiền đi nghĩa vụ010 riêng |
| P036-015-S10 | Hủy/sửa bản tranh quyền giao | `ReadyHold` hoặc một quyền hợp lệ; không vừa nhả vừa xuất |
| P036-015-S11 | Có thể đã giao, ACK/ghi xuất mất | `HandoffHold/RecordHold`, tra, không đưa thêm hàng/nhả R mù |
| P036-015-S12 | Mạng mất trước chốt; ca khác mất sau gửi chốt | Ca đầu chưa hứa bán; ca sau tra cùng ý định, không sổ offline riêng |
| P036-015-S13 | Sau giao yêu cầu đổi/trả hoặc sửa giá | Dùng006/010/011 theo mốc/nguồn, không sửa lịch sử im lặng |
| P036-015-S14 | Cuối ca còn khoản pending/đơn ẩn danh | Bàn giao nguồn/việc cho014, không loại pending hoặc gộp khách để đẹp KPI |

Đã rà mô hình và số học, chưa bán/thu/giao thực, test race/version/idempotency/permission/offline/UX hoặc UAT: **Not Run**.

## Pain Points, Improvements và trace nguồn

PP-001/002/003/007 nối BO-001/002/003/007: giữ ca thuận lợi ngắn, dùng chung kiểm soát để tránh hai sổ/giá; không khẳng định nhanh hơn từ walkthrough.

- [OBS-001](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001), [INT-003 câu1](../../02-requirement-elicitation/interviews/INT-003.md#ans-003-01), [Scope](../../01-project-initiation/PROJECT_SCOPE.md): nguồn mô phỏng/ranh giới gốc.
- [Catalogue](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md): FR-011/004/006/010/012/013/014/015/016/017/018/025/028, NFR-001/002/003/004/005/008/009. [OQ](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) như trên; BRL/UC/AC/TC/API/Implementation/Test Result chi tiết còn Planned đúng phase.
