# PROC-007 — Kiểm tra, giữ và nhả tồn kho

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-013 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.04 / PROC-007; alias PR-007 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, chưa policy TTL, schema hoặc concurrency test |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Chỉ hứa lượng đúng SKU có thể cấp, dùng chung quầy/social/website và giữ dấu vết từng tác động. Chủ quy trình đề xuất SH-004 (E04 kho); bán hàng SH-003 (E02/E03), xử lý đơn SH-005 (E05) và quản lý SH-002 (E01) tham gia theo quyền. Chủ shop quyết định ngoại lệ theo phạm vi còn phải chốt; không tăng nhân sự hoặc tạo kho thứ hai.

AS-IS là đọc bảng/hỏi kho/ghi phiếu thủ công, có ca thuận lợi và ca hai lời hứa cho chiếc cuối; chưa cơ chế khóa tồn MODEVA. TO-BE nhận tra lượng từ lựa chọn/giỏ, yêu cầu cam kết trong [PROC-004](PROC-004.md), kiểm cam kết hiện hành ở [PROC-005](PROC-005.md)/[PROC-006](PROC-006.md), căn cứ nhả từ hủy/hết giữ hợp lệ. Xuất bàn giao PROC-008 và nhận hàng về PROC-010/011 là các loại biến động riêng, không thực hiện như nhả giữ.

Hai pool: người gửi yêu cầu black-box và shop/ứng dụng. AS-IS có lane bán hàng, kho và đối chiếu kho/ORD; TO-BE mô hình trách nhiệm ứng dụng, nhân viên là bên tương tác theo quyền. Message flow tổng hợp yêu cầu/kết quả qua hai pool; sequence nội bộ có thể qua lane, không message giữa hai lane cùng shop.

## Trigger, input, output và điều kiện

- **Trigger:** yêu cầu tra, cam kết hoặc nhả đúng lượng SKU từ một nghiệp vụ hợp lệ; gồm gửi lại/kết quả trước còn chưa rõ. Sự kiện hết giữ chỉ được xét khi policy/mốc có căn cứ, không timer15 phút/24 giờ tự đặt.
- **Input:** SKU/biến thể, lượng dương phù hợp, đơn/bản/tham chiếu gốc, quyền/mốc, loại tác động, lượng theo nguồn và trạng thái cam kết/đã xuất/chờ kiểm. Không dùng tồn cấp mẫu để hứa một size cụ thể.
- **Output:** thông tin dự kiến chưa giữ; cam kết/nhả đã xác nhận một lần; hoặc không đủ/không hợp lệ/kết quả cũ/việc tra nguồn. Tác động giữ/nhả có nguồn, trước/sau và người/thời điểm phù hợp.
- **Preconditions:** một nguồn tồn chung; SKU và loại lượng được hiểu đúng, dữ liệu đủ tin, policy liên quan đủ để áp đúng tác vụ. OQ-001/010/014/019 chưa đóng. Nếu chưa có căn cứ phải chờ, không giả policy đủ để giữ/nhả tự động.
- **Postconditions:** không hứa vượt lượng cho phép/không available âm; không lặp giữ/nhả từ cùng việc. Tra cứu không làm đổi lượng. Nhả chỉ phần còn giữ/chưa xuất và đủ điều kiện; không nhận lại hàng vật lý hoặc xóa lịch sử tiền/đơn bằng thao tác nhả.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-007/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-007/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-007/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-007/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-007/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-007/to-be.png) |

![PROC-007 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-007/to-be.png)

Prefix `PROC007_ASIS_`/`PROC007_TOBE_`, suffix dưới tra được trong Modeler. XML có BPMNDI và `isExecutable=false`; điều kiện là diễn giải nghiệp vụ. [Editor evidence](../../../diagrams/bpmn/PROC-007/editor-validation.json) kiểm tài liệu, không engine/DB transaction thực thi.

## Main Flow — AS-IS mô phỏng

1. `Start → Read → Lookup → Action`: đọc đúng SKU/lượng/phiếu và đối chiếu việc đã ghi, phân biệt tra/giữ/nhả. Đây là thao tác người, chưa chống lặp tự động.
2. Nhánh tra: `Query → Known → View → ViewEnd` khi nguồn rõ; đọc bảng/hỏi đúng loại lượng, báo dự kiến chưa hứa giữ.
3. Nhánh giữ: `Check → Enough`; kho kiểm SKU và phần đã dành, đối chiếu chưa ghi cùng việc. Đủ căn cứ thì `Mark → Reply → End`, ghi phần dành theo phiếu/đơn và báo kết quả thủ công.
4. Nhánh nhả: `Review → ReleaseOK`; đối chiếu căn cứ, vị trí và phần giữ chưa xuất/chưa nhả; đủ mới `Release → RelReply → RelEnd`. Không ghi nhận hàng nhập từ việc này.

**Alternative Flow:** tác động đã ghi thì đọc/tra kết quả cũ ở bước đối chiếu; không ghi lại. Nhánh không đủ mới giữ hoặc cần kiểm đi kết quả tương ứng. Tra lượng thuận lợi không bị ép tạo phiếu giữ. Phần đang soạn vẫn vật lý trong shop nhưng đã dành, không hứa cho đơn khác.

**Exception Flow:** nguồn chưa rõ đi `Ask → AskEnd`; thiếu/cũ/chưa rõ giữ đi `Short → ShortEnd`; nhả đã xuất/cũ/chưa rõ đi `Hold → HoldEnd`; tác vụ/đầu vào khác đi `Bad → BadEnd`. Khe giữa đọc lượng và ghi phiếu có thể tạo hai lời hứa như OBS-003; không tuyên bố AS-IS bảo đảm cam kết đồng thời chỉ vì có bước kiểm.

## Main Flow — TO-BE Proposed

1. `Start → Load → Dedup`: kiểm quyền/đối tượng/SKU/lượng/loại tác vụ, tra kết quả cùng tham chiếu. Dữ liệu sai hoặc kết quả cũ chưa rõ đi việc kiểm, không tác động. Không suy cùng người/số điện thoại là cùng thao tác.
2. Chắc chắn chưa áp mới đi `Action`. **Tra:** `Query → QueryKnown → View → ViewEnd` khi nguồn rõ; không dành, không nhả, không dùng số dự kiến như cam kết bán.
3. **Cam kết:** `Check → Eligible` rà đơn/bản/mốc, số lượng hợp lệ, loại lượng/nguồn và quota nếu có. `Commit` kiểm và dành SKU trong cùng ranh giới nghiệp vụ với tạo đơn/snapshot/quota ở PROC-004. Đủ lúc đọc trước không thay việc kiểm tại lúc ghi, không để hai yêu cầu cùng chiếm chiếc cuối.
4. `Result` hoàn tất đã rõ mới `Reply → End`; trả tham chiếu cam kết/đúng lượng. Từ chối đã xác nhận là biết không có tác động thành công/cập nhật bù đã được xác minh, không coi mọi timeout là từ chối.
5. **Nhả:** `ReleaseCheck → ReleaseOK` kiểm loại tác vụ, nguồn quyết định/mốc, bản hiện hành, phần giữ thuộc đúng đơn, còn chưa xuất và chưa nhả. Chỉ đủ căn cứ mới `Release → Released`; ghi nguồn một lần, giảm phần giữ tương ứng, không tăng số hàng đang có. Nhả thành công đã rõ mới `RelReply → RelEnd`.

**Alternative Flow:** `Dedup → Old → OldEnd` trả đúng tác động gốc và việc chờ nếu có, không tăng hiệu ứng. Cùng tham chiếu nhưng nội dung khác phải xác minh. Không đủ SKU có thể hỏi lựa chọn khác cần đồng ý; không tự đổi size, bán preorder hoặc ưu tiên quầy. Cam kết cũ còn hiệu lực khi PROC-006 kiểm lại không tạo một phần giữ mới.

**Exception Flow:**

- `Dedup → Wait → WaitEnd`: tham chiếu/kết quả/đầu vào chưa đủ; lần gửi sau tra lại trước tác động.
- `QueryKnown → QueryWait → QueryEnd`: nguồn thiếu/lệch phải kiểm vật lý/sổ theo FR-024, không sửa số tổng cho vừa lời hứa.
- `Eligible → Reject → NoEnd`: điều kiện cam kết không đạt, không giữ mới. `Result → Short → ShortEnd` khi thua tranh SKU/quota hoặc từ chối tại lúc cam kết đã rõ.
- `Result → Pending → PendingEnd`: chưa biết đơn/tồn/quota đã áp đủ chưa, ghi việc tra/bù có căn cứ; không báo thành công, giữ lại hoặc nhả mù.
- `ReleaseOK → RelReject → RelNoEnd`: phần đã xuất/đã nhả/căn cứ không hợp lệ không được cộng. Hàng đã xuất muốn quay về phải có nhận/kiểm riêng, không nhả rồi nhập lại hai lần.
- `Released → RelPending → RelWait`: nhả bị chặn hoặc chưa rõ kết quả; giữ lý do/việc tra, không nhả thêm. Nhả biết chắc bị chặn khác nhả có thể đã áp nhưng mất phản hồi; phản hồi phải nêu đúng điều biết được.
- Thu tiền đến muộn sau hết giữ: trả kết quả thực của cam kết, phối hợp PROC-005 kiểm cấp lại/ý khách; không tự lấy hàng của đơn khác/khôi phục giữ cũ/hoàn thật. Thời hạn và lựa chọn vẫn OQ-001/019.

## Các loại lượng và ví dụ bảo toàn

Đây là **mô hình lượng minh họa**, chưa schema hoặc công thức kế toán kho cuối cùng. Trong ví dụ một SKU trước xuất: `Q` là hàng còn trong shop đủ điều kiện bán (gồm phần đã dành), `R` là phần Q còn giữ cho đơn, `A = Q − R` là phần có thể hứa. Hàng cách ly/chờ kiểm `H` và đang về `I` không nằm trong Q. Tổng vật lý nếu cùng phạm vi có thể gồm Q và H, không lấy toàn bộ vật lý trừ mỗi đơn đang giao.

| Sự kiện mô phỏng | Q / R / A | Ý nghĩa |
|---|---|---|
| Ban đầu SKU cuối | 1 / 0 / 1 | A/B đều xem còn1 chưa ai được hứa |
| A cam kết hợp lệ1 | 1 / 1 / 0 | B không được cam kết thêm1; không có ưu tiên kênh tự phát |
| Gửi lại cùng cam kết A | 1 / 1 / 0 | Không thành R2 hoặc A−1 |
| A hủy hợp lệ trước xuất, đã chắc không bàn giao | 1 / 0 / 1 | Nhả R; Q không tăng lên2 |
| Nhánh riêng: từ1/1/0 bàn giao ra ngoài1 có căn cứ | 0 / 0 / 0 | Xuất Q và kết thúc R tương ứng; A không tăng thành1 |
| Hàng đã xuất về nhưng chờ kiểm1 | 0 / 0 / 0; H1 | Chưa sẵn bán dù có mặt vật lý |
| Kiểm đạt1, ghi nhận lại đúng một lần | 1 / 0 / 1; H0 | Chuyển lượng theo nhận/kiểm, không nhả R lần nữa |

Các nhánh nhả và xuất ở bảng là **hai lịch sử thay thế**, không cùng chiếc vừa nhả vừa xuất. Bằng chứng nhả/xuất/nhận phải khớp nguồn; hàng thiếu/lỗi tiếp tục theo dõi, không sửa Q để bù giả. Ngưỡng thấp/đang về FR-036 chỉ cảnh báo khi đã đặc tả, không tự tạo PO hoặc lời hứa hàng.

## Business Rules — note Proposed

| Note | Ràng buộc và căn cứ | Còn mở |
|---|---|---|
| PROC-007-R01 | Một tồn chung theo SKU; tra/giỏ không giữ. FR-003/010, CFX-001 | OQ-001: TTL/mốc theo nhánh |
| PROC-007-R02 | Cam kết cùng đơn/snapshot/quota nhất quán, không âm/vượt lượng khi đồng thời. NFR-003/005 | Cơ chế transaction/concurrency ở thiết kế/test |
| PROC-007-R03 | Cùng tham chiếu không ghi thêm giữ/nhả; chưa rõ phải tra. NFR-004/009 | OQ-014/019: retry/nguồn muộn |
| PROC-007-R04 | Nhả R chưa xuất khác nhập lại Q sau nhận/kiểm; không cộng hai lần. FR-025, INT-004/11 | OQ-010/013: điều kiện nhận/đóng việc |
| PROC-007-R05 | Lệch phải kiểm/chứng cứ/điều chỉnh theo quyền, không sửa tổng trực tiếp. FR-024, NFR-001/002 | OQ-006: phân quyền/ủy quyền |
| PROC-007-R06 | Không hứa hàng đang về/chờ kiểm hoặc tự ưu tiên kênh khi đã dành. CFX-001/005 | Không thêm preorder/đa kho/policy giả |

Note cục bộ không phải BRL baseline hoặc bằng chứng exactly-once đã chạy.

## Tình huống kiểm mô hình — chưa test phần mềm

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả mong đợi |
|---|---|---|
| P034-007-S01 | `SIM-DR01-NV-L`, Q1/R0, hai yêu cầu A/B cùng muốn1 | Chỉ một cam kết hợp lệ; bên còn lại `Short`/chưa rõ có căn cứ, không A−1 |
| P034-007-S02 | Xem/giỏ đúng SKU còn1, không gửi mua | `ViewEnd`, R vẫn0, không nhả một phần giữ chưa từng có |
| P034-007-S03 | Nhận lại cam kết A cùng tham chiếu | `Old`, Q1/R1/A0 giữ nguyên |
| P034-007-S04 | Cùng tham chiếu nhưng SKU/lượng khác | `Wait`, không trả thành công bản cũ cho yêu cầu mới hoặc giữ thêm |
| P034-007-S05 | H1 chờ kiểm và I2 đang về, Q0 | Không cam kết; không lấy3 món đó làm available |
| P034-007-S06 | Hủy trước xuất có căn cứ, Q1/R1 | Nhả thành Q1/R0/A1, không Q2; bản ghi nhả lặp không tăng tiếp |
| P034-007-S07 | Kiện đã ra shop Q0/R0 nhưng nhận yêu cầu hủy | `RelReject`, không A1 từ nhả; chờ nhận/kiểm riêng |
| P034-007-S08 | Mất phản hồi sau ghi giữ/nhả | `Pending`/`RelPending`, tra tác động gốc, không thao tác lại mù |
| P034-007-S09 | Cam kết được nhả theo policy fixture, sau đó nguồn báo đã thu | Kiểm cấp lại và lựa chọn với PROC-005; không khôi phục phần giữ lấy hàng của đơn khác |
| P034-007-S10 | Bản đơn/thẩm quyền thay đổi trước lúc ghi | Chặn/rà lại theo điều kiện, không dùng kiểm trước làm bảo đảm |
| P034-007-S11 | Nhập đơn thất bại/quota không đạt trong cam kết nhiều phần | Chỉ từ chối chắc khi không hiệu ứng/đã bù xác minh; còn dở thì việc kiểm, không báo xong |
| P034-007-S12 | Nguồn bảng nói1 nhưng kiểm thực tế thiếu/chưa rõ | `QueryWait`, xử lý sai lệch FR-024; không sửa tổng/âm để che lời hứa |

Đã rà diễn giải/đường đi; chưa chạy race, idempotency, transaction, UI/API/database hoặc UAT. App/workflow execution **Not Run**.

## Pain Points, Improvement Opportunities và nguồn

PP-001/004/009; BO-001/004/009. Cải tiến kỳ vọng: một mốc cam kết và loại lượng rõ, biết tác động/việc còn chờ, không chỉ cùng xem một bảng. Chưa có actual về tỷ lệ thiếu hàng hoặc mục tiêu BO đạt.

- Nguồn: [OBS-003](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [INT-004/03](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-03), [INT-004/04](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-04), [INT-004/11](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-11), [CFX-001](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [CFX-002](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- Requirement: [FR-010](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), FR-003/024/025/036, NFR-001/002/003/004/005/007/009. Snapshot/quota liên quan FR-006/018 qua PROC-004, không thêm requirement mới.
- [OQ Log](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md): OQ-001/006/010/013/014/019 vẫn chưa đóng; không tự chốt giá trị TTL bằng hình.
- [Overview](../PROCESS_ANALYSIS.md#proc-007), [register](../PROCESS_REGISTER.md#proc-007), [tooling](../../project-control/BPMN_TOOLING.md). BRL/UC/US/AC/Screen/API/TC/Implementation/Test Result còn Planned/Not Run theo phase, không tạo trace/test giả.
