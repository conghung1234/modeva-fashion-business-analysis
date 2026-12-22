# PROC-014 — Báo cáo doanh thu quản trị và đối chiếu nguồn

**Refinement bước 05.04 (mô phỏng):** [10 chỉ số báo cáo](../../05-business-rules/REPORTING_METRICS.md) có công thức/grain/kỳ/as-of/coverage và ví dụ đối chiếu; [Business Rules Review](../../05-business-rules/BUSINESS_RULES_REVIEW.md) giữ policy/gap cần xử lý. Định nghĩa Proposed chưa tự vượt DefinitionOK hoặc chọn ngày giao làm doanh thu. Luồng/node/XML BPMN bên dưới không đổi; snapshot/source Phase3 được giữ, chưa app hoặc business approval.

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-020 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.06 / PROC-014, alias PR-014 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed; công thức/cut-off chưa baseline |

## Mục tiêu, actor và ranh giới

**Mô phỏng học tập, không sổ doanh thu/thanh toán thật.** Tổng hợp số quản trị có định nghĩa/nguồn/kỳ/coverage, tách giá trị bán và tiền, truy được phần thiếu/chờ và chênh lệch. Chủ quy trình SH-002 quản lý; SH-001 owner xem/quyết định theo quyền; SH-005 ORD đối chiếu nguồn thu/giao, SH-004 kho xác minh biến động/đổi trả khi cần. Không tự thêm kế toán hoặc reviewer độc lập. Owner/Admin cùng người.

Hai pool: nguồn/bên gửi thông tin black-box và shop, một lane tổng hợp actor trên task; hai message flow chỉ dữ liệu. AS-IS gom phiếu/bảng và đối chiếu tay; TO-BE ứng dụng đọc/tổng/xuất Proposed, người dùng kiểm số/nguồn. Đơn [004](PROC-004.md)/[006](PROC-006.md), tiền [005](PROC-005.md), kho [007](PROC-007.md)/[011](PROC-011.md), giao [008](PROC-008.md), hủy [009](PROC-009.md), hoàn [010](PROC-010.md), giá [013](PROC-013.md) là nguồn, không chỉnh lịch sử các nguồn để làm báo cáo đẹp. Quầy015 nhập cùng nguồn bán/tiền, không một sổ tổng cạnh tranh.

## Trigger, input, output và điều kiện

- **Trigger:** yêu cầu xem/đối chiếu kỳ hoặc nguồn mới/muộn làm cần bản cập nhật.
- **Input:** người/quyền/phạm vi và bản định nghĩa chỉ tiêu; kỳ/cut-off/múi giờ/as-of; dòng đơn/SKU/giảm/hủy/trả; giao dịch thu/hoàn/COD/phí và ID nguồn; mốc xảy ra và mốc ghi nhận, trạng thái xác minh/coverage/việc thiếu.
- **Output:** tổng quản trị và drill-down theo cùng công thức/bộ lọc; danh sách nguồn thiếu/chờ/lệch; nhãn bản nháp/đủ điều kiện theo policy; dashboard ngày/tháng/năm và export full scope có quyền/cùng số; evidence công thực đo khi thực sự có, không target điền thành actual.
- **Preconditions:** định nghĩa đủ cho chỉ tiêu đang xét, đúng quyền tại lúc xem/xuất. OQ-005/008/009/011/012/021 còn mở; chưa tự chọn ngày giao=ngày ghi nhận doanh thu, công thức hàng bán/hoàn khác kỳ hoặc timezone. Bản chưa có định nghĩa là nháp, không chốt cuối. Baseline6 giờ/target1 giờ là ASM-B09, không actual.
- **Postconditions:** số có nguồn/công thức/bộ lọc/kỳ/as-of và giới hạn; missing không bị giấu thành0, dữ liệu gốc không bị sửa để khớp tổng. Báo cáo quản trị **không là chuẩn kế toán/thuế pháp định**. End chờ kết thúc lượt, vẫn có việc/người tra.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-014/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-014/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-014/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-014/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-014/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-014/to-be.png) |

![PROC-014 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-014/to-be.png)

Prefix `PROC014_ASIS_`/`PROC014_TOBE_`; suffix flow dưới khớp node. BPMN/BPMNDI `isExecutable=false`, chưa ứng dụng báo cáo. [Editor evidence](../../../diagrams/bpmn/PROC-014/editor-validation.json) không chứng minh công thức nghiệp vụ đã baseline.

## Main Flow — AS-IS mô phỏng

1. `Start → Definition → DefinitionOK`: quản lý chọn cần xem số gì/kỳ nào và tra cách tính; chưa biết thì ghi câu hỏi/bản nháp, không dùng từ “doanh thu” cho mọi khoản về.
2. `Collect → CollectOK → Reconcile → ReconcileOK`: ORD/QL gom phiếu/Excel/bảng COD, so nguồn bán/giao/thu/hoàn/phí. Ca OBS-007 giao D1, chuyển COD D3 không đổi ngày giao cho khớp tiền.
3. `Aggregate → AggregateOK → Publish → PublishOK`: tính và rà tổng theo bộ lọc/cách tính, ghi hạn chế trước đưa owner xem. `View → Mode → ViewEnd` hoặc `Export → ExportOK → Deliver → ExportEnd`: xem bảng hoặc bàn giao bản xuất thủ công có kiểm. Chưa có dashboard MODEVA đang chạy hoặc tự đồng bộ ngân hàng/carrier.

**Alternative Flow:** phí/khác kỳ giải thích được vẫn được ghi, không gọi thất thoát; bảng nháp công khai thiếu nguồn khi phù hợp quyền. **Exception Flow:** công thức/nguồn thiếu, dòng lặp/tổng sai, quyền/file xuất không đạt thì giữ việc tra ở Hold/Wait. AS-IS có thể tổng đúng trong ca thuận lợi; chưa đo sáu giờ từ walkthrough hoặc survey khách.

## Main Flow — TO-BE Proposed

1. `Definition` chọn chỉ tiêu với phiên bản định nghĩa, grain (một dòng đại diện đơn/dòng hàng/giao dịch/settlement nào), bộ lọc kênh/mốc/kỳ, timezone/cut-off/as-of. Chỉ tiêu chưa chốt giữ `DefinitionHold` dưới nhãn nháp; không tự lấy giờ nhập làm giờ giao.
2. `Collect` đọc nguồn/actor/ID/bản/mốc và coverage. Query lỗi/nguồn chưa có khác tập rỗng đã xác minh đầy đủ. `CollectOK` chỉ qua khi biết coverage và phần thiếu: **không đòi mọi khoản pending phải biến thành settled**, nhưng phải chỉ rõ phần chưa đủ. Chưa biết coverage thì không tô0 trên chart.
3. `Reconcile` đối chiếu bán–giao–thu–hoàn/COD/phí theo quan hệ có nguồn. Cùng event ID gửi lại không thêm tiền; hai giao dịch thật khác ID có cùng số tiền vẫn giữ để kiểm, không gộp chỉ vì giống số tiền/đơn. Nguồn carrier nói giao khác khách chưa nhận giữ cả nguồn/tranh lệch, không sửa trạng thái để “đối soát xong”.
4. `Aggregate` dùng cùng công thức cho tổng/drill-down/dashboard/export. Tổng ở đúng grain rồi liên kết nguồn, tránh nhân tổng đơn khi join nhiều dòng hàng×nhiều khoản thu. Hủy/hoàn chỉ nhận khi có kết quả/căn cứ; hàng trả, đề nghị hoàn và khoản hoàn xác nhận là ba dữ kiện khác nhau. `AggregateOK` so tổng với các dòng được tính/bị loại/còn chờ, không loại âm thầm để khớp.
5. `Publish` rà quyền, nhãn bản/coverage và việc còn thiếu. Báo cáo có nguồn pending được công bố như **bản có giới hạn** nếu policy/quyền cho phép; không báo đã chốt cuối. `View` cho mở đúng dòng nguồn theo quyền. Khi nhận sự kiện muộn, giữ mốc thật/mốc ghi và bản/as-of trước; lập bản đối chiếu/cập nhật có lý do, không sửa mốc cũ để dời kỳ.
6. `Mode` chỉ xuất full scope khi đúng quyền/phạm vi; không đủ quyền xuất vẫn chỉ xem được phần có quyền, không lộ dữ liệu qua file. `Export` dùng đúng phiên bản/bộ lọc/công thức, xử lý giá trị văn bản để không thành công thức ngoài ý muốn. `ExportOK` kiểm file đọc được, tổng/dòng/nhãn khớp và quyền còn hợp lệ tại tạo/lấy file; sai thì chưa bàn giao. Cơ chế định dạng, retention/link tải thiết kế sau, không xuất PII thật trong bài tập.

**Alternative Flow:** core FR-026/027/028 cho đối chiếu/số có nguồn, FR-037 dashboard đầy đủ và FR-040 Excel/CSV full scope vẫn giữ; tất cả dùng chung định nghĩa. Chỉ số sản phẩm bán chạy/tồn cần metric/quantity/điều kiện hủy-trả rõ, không xếp hạng từ 400 yêu cầu giả định hoặc lẫn lượt hỏi với đơn hoàn tất.

**Exception Flow:** `DefinitionHold` thiếu định nghĩa/quyền; `CollectHold` thiếu nguồn/query lỗi; `ReconcileHold` lệch chưa giải thích; `AggregateHold` duplicate/join/kỳ/tổng sai; `PublishHold` chưa đủ điều kiện công bố bản này; `ExportHold` file lỗi/quyền thiếu. Giao người tra và giữ nguồn; không mặc định số thiếu=0, tự sửa source hoặc gọi dữ liệu mô phỏng là actual KPI.

## Fixture đối chiếu — không định nghĩa doanh thu pháp định

Ngày D1…D5 là ngày logic, không ấn định timezone/cut-off. Các case độc lập được ghép để thử cách phân biệt nguồn, không là dataset vận hành.

| Nguồn mô phỏng | Mốc / dữ kiện | Cách trình bày |
|---|---|---|
| `SIM-RPT-A`, `SIM-SET-A` | Giao D1; COD gross350.000, phí25.000, chuyển ròng325.000 D3 | Giá trị hàng/gross/phí/net là cột khác nhau; không cộng350k+325k thành675k thu |
| `SIM-SET-A` gửi lại | Cùng settlement gốc | Không thêm một khoản325.000 hoặc350.000 |
| `SIM-RF-A` | Hoàn mock60.000 xác nhận D4 có nguồn riêng | Tiền hoàn60k riêng; chưa tự quyết cách trừ chỉ tiêu hàng bán khác kỳ |
| `SIM-RPT-B` | Đơn hủy trước giao; thu muộn450.000 D2, hoàn450.000 xác nhận D5 | Tiền vẫn có nguồn/nghĩa vụ, không tự doanh thu bán450k hay phục hồi đơn |
| `SIM-RPT-C` | Kết quả online450.000 chưa rõ | Giữ khoản đang kiểm, không ghi đã thu450k hoặc chắc0 |

Chỉ cho phép thử số dòng tiền mock trên các khoản **đã xác nhận** trong fixture:325.000+450.000−60.000−450.000=265.000 ròng, phần C vẫn pending riêng. Đây không công thức lợi nhuận/doanh thu hoặc actual cash của shop. Bản as-of D3 chưa được lấy kết quả D4/D5 làm dữ liệu đã biết lúc đó; bổ sung muộn có bản/nguồn mới. Mốc chưa biết giữ missing, không thay bằng giờ nhập.

## Business Rules — note Proposed

| Note | Quy tắc / trace | Còn mở |
|---|---|---|
| PROC-014-R01 | Chỉ tiêu/kỳ/mốc có phiên bản/nguồn, không nhầm thu và bán. FR-026/027/028 | OQ-005/011: công thức/cut-off |
| PROC-014-R02 | Dòng lặp/khác kỳ/thiếu phải giải thích, snapshot source không sửa để khớp. NFR-002/004/009/015 | OQ-011/012: nguồn đối chứng/coverage |
| PROC-014-R03 | Dashboard đầy đủ và file dùng cùng số/filters/grain, có quyền. FR-037/040, NFR-001/015 | OQ-006/021: quyền/tải/khối lượng |
| PROC-014-R04 | Bản chưa đủ không gọi chốt cuối; KPI cần actual thật/coverage và đối chứng. FR-027, TR-004 | OQ-008/009/012: phép đo |
| PROC-014-R05 | Văn bản xuất không thực thi công thức ngoài ý muốn; tổng/file truy được về nguồn. FR-040 | Thiết kế định dạng/download/retention |

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến mô phỏng | Kết quả mong đợi |
|---|---|---|
| P036-014-S01 | Giao D1, COD gross350k/phí25k/net325k D3 | Tách nguồn/kỳ/khái niệm, không đổi ngày giao |
| P036-014-S02 | Bảng gửi lại `SIM-SET-A` | Không nhân thu; nguồn gốc còn truy được |
| P036-014-S03 | Hai payment ID thật khác nhau mỗi150k cùng đơn | Giữ cả hai và xét nghĩa vụ, không gộp chỉ vì cùng tiền |
| P036-014-S04 | Refund60k ở D4, report as-of D3 | Bản D3 không chứa kiến thức tương lai; bản sau có trace |
| P036-014-S05 | Đơn hủy nhưng thu muộn450k rồi hoàn450k | Tiền riêng, không tự bán thành công/đổi lịch sử đơn |
| P036-014-S06 | Online450k chưa rõ hoặc thiếu ngày sự kiện | Pending/missing riêng, không coi0/đã thu hay dùng giờ nhập |
| P036-014-S07 | Query lỗi so với tập rỗng có coverage đầy đủ | Trạng thái khác nhau, lỗi không hiện chart0 như số thật |
| P036-014-S08 | Đơn2 dòng hàng,2 khoản thu, join thành4 dòng | Aggregate đúng grain, tổng đơn/thu không nhân đôi |
| P036-014-S09 | Công thức doanh thu/cut-off chưa chốt | `DefinitionHold`, bản nháp/câu hỏi OQ, không số cuối |
| P036-014-S10 | Nguồn đủ biết có1 case pending và được phép công bố giới hạn | Báo cả phần biết/phần chờ, không giả coverage100% |
| P036-014-S11 | File dùng khác filter hoặc dòng nguồn không khớp tổng | `ExportHold/AggregateHold`, chưa bàn giao file sai |
| P036-014-S12 | Không có quyền xuất hoặc văn bản giống công thức | Không lộ file; định dạng an toàn theo thiết kế, chưa test exporter thật |
| P036-014-S13 | Chart ngày/tháng/năm/top SKU yêu cầu ngoài core | Giữ FR-037 full scope cùng nguồn/định nghĩa, không lấy ASM làm actual |
| P036-014-S14 | Hỏi giảm6 giờ xuống1 giờ đã đạt chưa | Chưa đo, không dùng thời gian walkthrough/dữ liệu dựng để kết luận |

Rà số học/đường đi chưa là test dataset/API/report/export mở trong Excel, performance, quyền hoặc UAT: **Not Run**.

## Pain Points, Improvements và trace nguồn

PP-004/005/009 nối BO-004/005/009: số có định nghĩa và đường kiểm nguồn/thiếu/chờ, chưa xác nhận tiết kiệm công hoặc hiệu quả.

- [INT-001 câu4](../../02-requirement-elicitation/interviews/INT-001.md#ans-001-04), [OBS-007](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [Success Metrics](../../01-project-initiation/SUCCESS_METRICS.md): nguồn/điều kiện mô phỏng.
- [Catalogue](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md): FR-026/027/028/037/040, NFR-001/002/004/009/010/012/015, TR-004; [OQ](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) chưa đóng. BRL/UC/AC/TC/API/Implementation/Test Result chi tiết còn Planned, không tạo bằng chứng test giả.
