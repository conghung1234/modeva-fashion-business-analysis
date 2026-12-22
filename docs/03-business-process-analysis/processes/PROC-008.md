# PROC-008 — Đóng gói, bàn giao và theo dõi giao hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-014 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.04 / PROC-008; alias PR-008 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed; carrier chỉ mock, chưa SLA/tích hợp thật |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Soạn đúng bản đơn, ghi bàn giao có căn cứ, biết việc phải làm khi giao lỗi/tranh lệch và không trộn giao với tiền. Chủ quy trình SH-005 (E05 ORD), SH-004 (E04 kho), SH-002 (E01 quản lý), SH-006 khách và SH-007 carrier mô phỏng. Owner xét ngoại lệ theo quyền còn phải chốt; không có nhân viên/carrier thật nhận nhiệm vụ.

Nhận việc soạn/bản hiệu lực từ [PROC-006](PROC-006.md), cam kết SKU từ [PROC-007](PROC-007.md), điều kiện tiền từ [PROC-005](PROC-005.md). Hủy cần phối hợp PROC-009 trước/sau bàn giao. Hàng về chuyển nhận/kiểm PROC-010/011; không thực hiện toàn bộ hậu mãi phần sau trong lượt này. Giao trực tiếp tại quầy thuộc PROC-015, không ép tạo chuyến carrier.

Ba pool: người yêu cầu/khách black-box, shop/ứng dụng và carrier black-box. AS-IS chia kho/ORD; TO-BE chia ứng dụng/kho/ORD. Bốn message flow tổng hợp dữ liệu yêu cầu/kết quả giữa các pool; **không biểu diễn hàng vật lý hay tiền chạy trên message flow**. Kho/ORD cùng shop dùng sequence qua lane. Gửi dữ liệu carrier/cho khách không tự chứng minh đối tác/khách đã nhận hoặc xử lý xong.

## Trigger, input, output và điều kiện

- **Trigger:** việc soạn mới/gửi lại, nguồn carrier hoặc phản ánh khách về giao nhận. Nhánh nguồn sự kiện không đi đóng gói lại đơn.
- **Input:** đơn/bản/SKU/lượng/địa chỉ đã chốt, cam kết hiện hành, điều kiện tiền theo phương thức, quyền/người phụ trách và việc hủy/bàn giao còn chờ; mã kiện/tham chiếu/sự kiện/nguồn, mốc xảy ra nếu biết và mốc ghi nhận riêng. Chỉ token dữ liệu mô phỏng, không địa chỉ thật.
- **Output:** kết quả soạn/bàn giao/biến động xuất có nguồn hoặc việc tra; kết quả giao/không giao được/hàng quay về/tranh lệch có người phụ trách, tham chiếu và bước tiếp. COD/hoàn tiếp tục theo nguồn tiền riêng.
- **Preconditions:** điều kiện soạn/giao theo bản/quyền/mốc đủ căn cứ; không có hủy hợp lệ hoặc tác động đồng thời đang cản bàn giao; biết phần giữ của đơn. Nguồn carrier chỉ mock/nhập có audit, không cam kết real-time/SLA. OQ-001/003/006/011/013/014/020/023 vẫn chưa đóng.
- **Postconditions:** đúng bản khi soạn và tại bàn giao; không gửi/xuất/ghi giao hai lần vì retry. Nguồn chưa rõ không tự kết luận kiện chưa ra shop; thất bại giao/hủy không tự tăng sẵn bán/hoàn. Không xóa nguồn trái nhau để đóng việc; khách có đường tra kết quả đã chắc hoặc việc đang kiểm.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-008/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-008/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-008/as-is.png) |
| TO-BE Proposed / carrier mock | [to-be.bpmn](../../../diagrams/bpmn/PROC-008/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-008/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-008/to-be.png) |

![PROC-008 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-008/to-be.png)

Prefix `PROC008_ASIS_`/`PROC008_TOBE_`, suffix dưới tra được trong Modeler; XML BPMN2.0/BPMNDI `isExecutable=false`. [Editor evidence](../../../diagrams/bpmn/PROC-008/editor-validation.json) là kiểm tài liệu, chưa thực thi process hoặc vận chuyển thật.

## Main Flow — AS-IS mô phỏng

1. `Start → Read → Type`: đọc đúng phiếu/bản/người phụ trách và loại việc soạn hay theo dõi nguồn giao. Không bịa tracking MODEVA hiện tại.
2. Soạn: `Check → Ready`, đối chiếu SKU/lượng/phần dành; đủ thì `Pick → Pack`. Món đặt riêng chờ đóng gói vẫn còn vật lý trong shop, chưa xuất giao.
3. `Handoff → Record → End`: ORD đối chiếu/bàn giao trong kịch bản và ghi mã kiện/bản/nguồn/mốc. Đây là ghi thủ công, chưa bảo đảm đồng bộ khi phiếu mới vừa đổi hoặc tin ghi muộn.
4. Nhánh theo dõi: `Source → Result`, đọc nguồn giao/phản ánh khách; đủ căn cứ giao mới `Delivered → DeliveredEnd`, giữ riêng tiền COD.

**Alternative Flow:** giao thất bại/hàng quay về đi `Failure → FailureEnd`, ghi lý do/phương án/việc nhận kiểm; không tự hủy/cộng kho/hoàn. Giao quầy là quy trình bán tại cửa hàng riêng, không bắt mọi đơn đi carrier.

**Exception Flow:** thiếu/sai hàng/bản đổi đi `Missing → MissingEnd` trước bàn giao; nguồn chưa rõ/trái khách đi `Wait → WaitEnd`, giữ nguồn và người kiểm. Đã ghi chữ “giao” trên phiếu không chứng minh tiền COD đã về hoặc hàng trả đã được kiểm đạt.

## Main Flow — TO-BE Proposed

1. `Start → Load → Dedup`: kiểm quyền/đối tượng, đơn/bản/kiện và tác động gốc. Cùng kết quả đã có trả kết quả/việc chờ thay làm lại; xung đột payload/chưa rõ đi xác minh.
2. `Type → Check → Ready`: với nhánh carrier, rà bản hiện hành, cam kết SKU/điều kiện tiền và yêu cầu hủy có hiệu lực. Chỉ đủ mới `Pick → Pack`, kho soạn và đối chiếu SKU/lượng/địa chỉ theo bản. Việc soạn nội bộ chưa làm Q giảm/R nhả.
3. `Claim → Allowed`: sau đóng gói, rà lại quyền/bản/cam kết/điều kiện tại mốc bàn giao và chốt quyền thực hiện cho đúng việc. **Bàn giao và hủy phải loại trừ các tác động mâu thuẫn trên cùng bản/đơn**; một lần kiểm trước đóng gói chưa đủ bảo đảm lúc sau.
4. `Handoff`: người có trách nhiệm xác nhận bàn giao trong kịch bản. Trong khoảng đã cho phép/đang thực hiện mà kết quả chưa rõ, phải theo dõi việc bàn giao bất định và ngăn nhả/xuất lại trái nhau; không coi đây là chắc chắn chưa xuất. Cơ chế kỹ thuật bảo vệ khoảng này thuộc Phase6, chưa chọn khóa DB/adapter từ hình.
5. `Record → Saved`: ghi bằng chứng/nguồn/mốc bàn giao, biến động xuất và kết thúc đúng phần giữ một lần, cập nhật Shipping theo điều kiện Proposed. Q và R giảm lượng xuất tương ứng như ví dụ PROC-007, A không tự tăng. Đã rõ mới `Reply → End`; tiền vẫn riêng.
6. Nhánh sự kiện `Type → Event → Result`: đối chiếu nguồn/kiện/đơn/bản/nghĩa sự kiện/thứ tự và tác động đã có. Kết quả giao chỉ có căn cứ khi liên kết bàn giao/kiện phù hợp, không chấp nhận Delivered đi trước nguồn bàn giao chưa được xác minh chỉ vì message đến sớm.
7. Giao đã xác nhận: `Write → Written → Info → InfoEnd`, ghi nguồn/mốc giao (mapping Delivered Proposed khi đủ điều kiện), không tự Completed hoặc xác nhận shop nhận COD. Không sửa mốc giao thành ngày tiền về.

**Alternative Flow:** `Type → POS → POSEnd` cho giao quầy đúng phạm vi PROC-015, cùng nguồn tồn/giá, không chuyến carrier giả. `Dedup → Old → OldEnd` trả kết quả cũ kèm việc còn chờ; không làm mất việc kiểm khi bỏ qua thông tin lặp. Nhập trạng thái thủ công được phép phải có actor/nguồn/audit như nguồn mock, không bypass kiểm.

**Exception Flow:**

- `Dedup → Wait → WaitEnd`: chưa rõ hoặc đầu vào/tham chiếu xung đột; không gửi/xuất lại.
- `Ready → Missing → MissingEnd`: sai SKU, thiếu, bản/địa chỉ mới hoặc điều kiện chưa đủ thì dừng, phối hợp PROC-006/007. Không tự thay size/hứa hàng đang về.
- `Allowed → Hold → HoldEnd`: hủy đã được quyền xử lý, bản thay đổi hoặc không rõ quyền bàn giao; chặn bàn giao mới và ghi việc kiểm. Nếu đang có bàn giao bất định phải tra, không báo chắc chưa giao để nhả hàng.
- `Saved → Pending → PendingEnd`: có thể kiện đã ra shop nhưng ghi nội bộ còn thiếu/chưa rõ; đối chiếu nguồn và biến động gốc, không tự ghi lại/xuất lại/nhả giữ hoặc nói rollback vật lý thành công.
- `Result → Failure → FailureEnd`: giao thất bại có lý do; ORD chọn phương án có căn cứ **giao lại, chờ liên hệ hoặc chuyển nhận về** theo policy và ý khách. Giao lại chỉ khi còn nghĩa vụ/quyền/địa chỉ/tham chiếu hợp lệ, không tự tạo đơn/kiện mới vì callback lặp; sửa địa chỉ phải qua kiểm tác động, không sửa phiếu cũ ngầm. Chưa có policy thì giữ việc chờ và người phụ trách, không tự đặt số lần giao/SLA.
- `Result → Return → ReturnEnd`: nguồn báo quay về chỉ tạo/đọc việc nhận/kiểm. Chưa có nhận vật lý và kết quả phân loại thì không tăng hàng sẵn bán. Hàng thiếu/lỗi/cách ly theo dõi riêng, không vừa nhả phần đã xuất vừa nhập lại.
- `Result → Dispute → DisputeEnd`: khách phủ nhận giao hoặc nguồn muộn/trái nhau/không đủ tin; giữ cả nguồn, tham chiếu và đầu mối kiểm, không chọn bản mới nhất làm sự thật, hoàn ngay hoặc xóa lịch sử để khớp.
- `Written → Unclear → UnclearEnd`: việc ghi kết quả giao chưa rõ phải tra trước ghi lại; phân biệt nguồn giao đã biết với ghi nội bộ chưa biết.

## Đồng bộ kho, đơn, vận chuyển và tiền

| Mốc / tình huống | Căn cứ và tác động Proposed | Nghĩa vụ còn lại |
|---|---|---|
| Soạn/đóng gói nội bộ | Đúng bản, Q/R chưa thay chỉ vì chuyển món trong shop | Tái kiểm trước bàn giao, theo dõi sửa/hủy |
| Bàn giao xác nhận | Nguồn/kiện/bản; xuất Q và kết thúc R tương ứng một lần, Shipping khi đủ điều kiện | Theo dõi giao/COD; chưa Delivered/thu tiền |
| Bàn giao chưa rõ | Giữ tham chiếu và việc đối chiếu, coi có khả năng hàng đã ra shop | Chưa cho nhả/giao lại mù, xử lý khoảng bất định |
| Carrier báo giao thất bại | Ghi lý do/nguồn, chọn bước tiếp có căn cứ | Không suy Cancelled, hàng đã về hoặc có refund |
| Carrier báo đã giao, khách phủ nhận | Giữ nguồn và việc tranh lệch | Không tự xóa Delivered hay hứa hoàn; chốt sau xác minh |
| Carrier báo quay về | Tạo/đọc việc nhận/kiểm hàng | Q chưa tăng sẵn bán khi còn ngoài shop/chờ kiểm |
| Delivered có căn cứ, COD chưa đối soát | Giao và khoản phải thu/tiền về tách biệt | PROC-005/014 giữ nghĩa vụ/mốc riêng, chưa Completed tự động |

Mapping Processing/Shipping/Delivered trong mô hình chỉ là Proposed theo tám trạng thái gốc. “Đang bàn giao/chờ kiểm/chờ giao lại/tranh lệch” ở đây là tác vụ/thuộc tính nguồn, không trạng thái đơn thứ chín. Toàn bộ ma trận chuyển trạng thái/quyền vẫn phải đặc tả Phase4–5.

## Business Rules — note Proposed

| Note | Nội dung và căn cứ | Cần refine |
|---|---|---|
| PROC-008-R01 | Soạn/giao dùng bản còn hiệu lực, sửa có kiểm tác động. FR-014/016, INT-004/12 | OQ-003/006: field/mốc/quyền |
| PROC-008-R02 | Trước bàn giao kiểm điều kiện và loại trừ hủy/nhả trái nhau; giữ khoảng bất định có nguồn. NFR-003/005/009 | Interface transaction/bù và OQ-001/013/014 |
| PROC-008-R03 | Ghi sự kiện/biến động đúng một lần, phân biệt mốc xảy ra/ghi. FR-025/028, NFR-002/004 | OQ-011: nguồn mốc/timezone/cut-off |
| PROC-008-R04 | Giao lỗi/hàng quay về chưa tự sẵn bán hoặc hoàn tiền. CFX-002, FR-020 | OQ-010/013: nhận/kiểm/đóng việc |
| PROC-008-R05 | Nguồn giao trái ý khách phải có người kiểm/bằng chứng, không xóa một phía. FR-032, INT-005/11 | OQ-020: quyết định/ngoại lệ |
| PROC-008-R06 | Thông báo chủ động FR-039 vẫn Conditional design, gửi/không gửi không thay trạng thái đơn. Core có tra trạng thái FR-014 | OQ-023: kênh/consent/thiết kế, không SMS/email thật |

Note không phải BRL baseline hoặc bằng chứng quyền/đồng thời/API đã triển khai.

## Tình huống kiểm mô hình — không test sản phẩm

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả nghiệp vụ mong đợi |
|---|---|---|
| P034-008-S01 | `SIM-ORD-08A` có bản v3, cam kết1, điều kiện COD cho phép soạn | Soạn đúng v3; chưa xuất khi chỉ đặt riêng/đóng gói |
| P034-008-S02 | Sau soạn v3, đơn đổi sang v4/địa chỉ token mới | `Claim/Allowed` chặn hoặc rà lại, không giao phiếu v3 ngầm |
| P034-008-S03 | Hủy trước giao được chấp nhận đồng thời với bàn giao | Chỉ một quyền/tác động hợp lệ; bên kia dừng/tra, không vừa nhả vừa xuất cùng phần |
| P034-008-S04 | Bằng chứng bàn giao SKU1 rõ, Q1/R1/A0 | Ghi xuất thành Q0/R0/A0 một lần; Shipping Proposed, không available1 |
| P034-008-S05 | Mất phản hồi sau bàn giao kịch bản | `Pending`, có thể hàng đã ra shop; không nhả/đóng gói-giao lại mù |
| P034-008-S06 | Nhận lặp cùng sự kiện/kiện/bản đúng nội dung | `Old`, không xuất/giao/ghi nguồn hoặc tác vụ tiếp lần hai |
| P034-008-S07 | Nguồn báo không liên hệ được / địa chỉ chưa rõ | `Failure`, giữ lý do/đầu mối và phương án có consent/policy, không hủy/nhập/hoàn tự động |
| P034-008-S08 | Carrier mock báo quay về nhưng hàng chưa nhận hoặc còn chờ kiểm | `Return`, tạo việc nhận/kiểm; không cộng available vì callback |
| P034-008-S09 | `SIM-ORD-08B` nguồn báo giao D1, khách nói chưa nhận | `Dispute`, giữ cả nguồn, không tự sửa giờ/trạng thái hoặc hứa refund |
| P034-008-S10 | Sự kiện Delivered đến trước dữ liệu bàn giao, hoặc thất bại đến sau giao đã xác minh | Đối chiếu thứ tự/nguồn, chưa đủ thì `Dispute`; không lùi/nhảy trạng thái mù |
| P034-008-S11 | Giao có căn cứ, COD350.000đ chưa đối soát D1 | Không tự ghi shop nhận350.000đ hoặc Completed; tiền theo PROC-005 |
| P034-008-S12 | Giao trực tiếp tại quầy, chưa chọn thông báo chủ động | Nhánh POS, không chuyến carrier/SMS thật; vẫn tra được kết quả có căn cứ |

Đã rà topology/diễn giải, chưa gọi API carrier/tiền thật hoặc chạy UI/API/database/race/UAT. App/workflow execution **Not Run**.

## Pain Points, Improvement Opportunities và nguồn

PP-002/004/005, BO-002/004/008/009: bản hàng/địa chỉ có nguồn, mốc đúng và đầu mối khi giao lệch. Cải tiến kỳ vọng là giảm dùng sai phiếu và biết việc chờ; chưa actual lỗi/thời gian hoặc hiệu quả kinh doanh.

- Nguồn: [INT-004/03](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-03), [INT-004/12](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-12), [INT-005/11](../../02-requirement-elicitation/interviews/INT-005.md#ans-005-11), [INT-006/08](../../02-requirement-elicitation/interviews/INT-006.md#ans-006-08), [OBS-007](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [CFX-002](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- Requirement: [FR-014](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), FR-010/015/016/020/025/028/032/039; NFR-001/002/003/004/005/009. Không mở integration production/đa kho hoặc bỏ conditional/full scope.
- [OQ Log](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md): OQ-001/003/006/010/011/013/014/020/023 chưa đóng. Không chốt số lần giao/thời gian chờ/SLA bằng số fixture.
- [Overview](../PROCESS_ANALYSIS.md#proc-008), [register](../PROCESS_REGISTER.md#proc-008), [tooling](../../project-control/BPMN_TOOLING.md). BRL/UC/US/AC/Screen/API/TC/Implementation/Test Result còn Planned/Not Run đúng phase; chưa code.
