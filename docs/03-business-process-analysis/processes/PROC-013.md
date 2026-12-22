# PROC-013 — Quản lý khuyến mãi, quyết định giá và lượt dùng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-019 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.06 / PROC-013, alias PR-013 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, chưa baseline policy giá/khuyến mãi |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập; không campaign, doanh số hoặc tiền thật.** Giải thích cùng một quyết định giá/ưu đãi giữa các kênh; kiểm quyền/hiệu lực/giới hạn và giữ nguồn khi chốt, hủy hoặc hoàn. Chủ quy trình SH-001 owner, SH-002 quản lý cấu hình/xét ngoại lệ, SH-003 bán hàng giải thích tổng, SH-006 khách lựa chọn; SH-009 Admin là owner kiêm nhiệm, không một reviewer độc lập hay nhân viên Marketing mới.

Hai pool: bên yêu cầu/thông tin black-box và shop, một lane tổng hợp trách nhiệm trên task. Hai message flow tóm tắt dữ liệu qua pool, không giao dịch hay gửi marketing thật. AS-IS người tra ảnh/bảng/phiếu và tính tay; TO-BE người cấu hình/giải thích, ứng dụng kiểm/tính/ghi Proposed. Tạo đơn [PROC-004](PROC-004.md), SKU [PROC-007](PROC-007.md), thay đổi đơn [PROC-006](PROC-006.md), thu [PROC-005](PROC-005.md), hủy [PROC-009](PROC-009.md), hoàn [PROC-010](PROC-010.md), giá catalogue [PROC-012](PROC-012.md) là interface dùng chung; quầy015 dùng cùng quyết định, không engine giá riêng.

## Trigger, input, output và điều kiện

- **Trigger:** tạo/sửa/hiệu lực/ngừng chương trình, báo giá/thử mã, chốt đơn có consent hoặc nhận kết quả hủy/hoàn cần xét tác động lượt dùng.
- **Input:** loại việc hợp lệ, actor/quyền/bản/tham chiếu gốc; mẫu/SKU/giá nguồn/điều kiện khách; kỳ hiệu lực, minimum/cap/quota và bảng tương thích; snapshot đơn/lượt đã dùng và nguồn hủy/hoàn.
- **Output:** phiên bản chương trình có lịch sử hoặc từ chối/việc cần bổ sung; tiền hàng/giảm/phí/tổng và lý do mã không áp; kết quả cam kết/khôi phục theo nguồn, không nhân lượt khi gửi lại.
- **Preconditions:** đúng quyền/đối tượng và bản; loại việc chỉ báo giá/chốt phải rõ trước `Mode`, thiếu/sai đi `Invalid`. Policy tương thích kể cả giảm cấp sản phẩm, minimum/cap/thời hạn/quota/phân bổ/rounding cần đủ cho ca xét; chưa có thì chưa hứa. Core một mã cấp đơn là hướng Proposed CFX-004; FR-041 stacking full scope giữ nguyên. OQ-001/003/004/006/007/019 còn mở.
- **Postconditions:** tổng và tác động lượt có căn cứ/nguồn/bản hoặc việc chờ/người nhận; không âm tiền hàng/giảm ngoài điều kiện, không hồi tố giá cũ hay tự khôi phục vì request hủy. Chốt giá/quota không là thu tiền thành công. End chờ chỉ hết lượt, không tự đóng nghĩa vụ.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-013/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-013/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-013/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-013/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-013/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-013/to-be.png) |

![PROC-013 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-013/to-be.png)

Prefix `PROC013_ASIS_`/`PROC013_TOBE_`, suffix dưới khớp node Modeler. XML/BPMNDI `isExecutable=false`; điều kiện văn bản chưa là engine. [Editor evidence](../../../diagrams/bpmn/PROC-013/editor-validation.json) là kiểm tài liệu.

## Main Flow — AS-IS mô phỏng

1. `Start → Load → Type`: tra yêu cầu/phiếu chương trình và người có quyền; phân loại cấu hình, tính báo/chốt hoặc xét lượt sau hủy/hoàn.
2. Cấu hình: `Config → ConfigOK → Save → Saved → ConfigReply → ConfigEnd`, owner/QL ghi điều kiện/hiệu lực theo phiếu và thông tin phiên bản. Không có màn hình/engine MODEVA hiện tại.
3. Báo/chốt: `Check → Eligible → Calculate → Mode`. Người bán tra điều kiện, tính tay; chỉ hỏi tổng đi `Quote → QuoteEnd`, khách xác nhận đủ điều kiện chốt đi `Commit → Committed → CommitReply → CommitEnd`, dò/ghi lượt theo phiếu. Chưa bảo đảm kiểm đồng thời tự động.
4. Sau hủy/hoàn: `RestoreCheck → RestoreOK → Restore → Restored → RestoreReply → RestoreEnd`, tra phiếu/lý do và policy trước ghi thay đổi lượt. Không lấy một ảnh báo hủy làm căn cứ tự cộng.

**Alternative Flow:** không dùng mã vẫn có tổng rõ; hai mã chưa cho phép cộng thì giải thích cho khách chọn, không tự áp cả hai. **Exception Flow:** thiếu quyền/rule, phiếu cũ/mâu thuẫn hoặc số lượt chưa rõ thì ghi/tra/hỏi lại ở các nhánh Hold/Wait/Invalid; phiếu rời có nguy cơ áp nhầm/cộng lặp, không gọi đây là tỷ lệ lỗi thật. Survey có cả EASY, không ép mọi ca khuyến mãi thành khó.

## Main Flow — TO-BE Proposed

1. `Load` kiểm quyền/bản/loại việc và kết quả cùng tham chiếu. Việc đã rõ trả kết quả gốc ở `Invalid`, kèm nghĩa vụ còn lại; tham chiếu trùng khác nội dung/nguồn bất định phải tra, không dùng để ghi thêm lượt. `Type` chỉ đưa đầu vào hợp lệ vào đúng nhánh.
2. `Config/ConfigOK` xét bộ điều kiện và phạm vi core/full; `Save` tái kiểm quyền/bản trước ghi hiệu lực/ngừng và audit. Ngừng chương trình ảnh hưởng lần áp mới theo policy, không xóa snapshot đơn đã chốt. `Saved` chưa rõ giữ `SaveHold`, không overwrite bản sau. Không dùng biên40% giả định Business Case làm hạn mức chiến dịch đã duyệt.
3. `Check/Eligible` xét đúng giá cơ sở, SKU/khách, mốc hiệu lực, minimum, cap, tương thích và quota. Không có policy tổ hợp thì chưa hứa cộng; một mã cấp đơn cũng không mặc nhiên cộng mọi giảm sản phẩm. `Calculate` tách tiền hàng/giảm/phí/tổng, không giảm vượt số được phép hoặc làm tiền hàng âm; phí/thuế/rounding chưa chốt không tự bịa công thức.
4. `Mode → Quote` cho báo giá có căn cứ, chưa dùng lượt hoặc giữ SKU; khách thay mã/thông tin phải báo tổng mới trước consent. Từ chối mã có lý do và phương án không mã/mã khác, không im lặng đổi lựa chọn khách.
5. `Mode → Commit` chỉ khi loại chốt/consent/bản đã xác định. Tái kiểm tại điểm chốt cùng đơn/SKU/quota/snapshot004/007, không check-then-write rời để hai kênh cùng lấy lượt cuối. `Committed` chắc đủ tác động mới báo cam kết, chưa thu tiền. Quota hết/bản đổi/kết quả dở đều `CommitHold`, tra gốc và báo đúng điều biết; không tự giữ SKU/lượt thêm bằng retry.
6. `RestoreCheck/RestoreOK` rà lượt gốc, nguồn kết quả hủy/hoàn và policy khôi phục. Hủy request/ACK, hoàn một phần hay hàng trả không tự có nghĩa khôi phục đủ một lượt. Đủ căn cứ và chưa áp cùng việc mới `Restore`, kết quả rõ mới báo; nguồn muộn/lặp giữ lịch sử và tra, không khôi phục nhiều lần.

**Alternative Flow:** full scope FR-041 giữ cấu hình bảng tương thích/nhóm/thứ tự/cơ sở tính/cap và phân bổ hoàn, dùng cùng nhánh kiểm/tính/chốt khi đủ rule, không giả mọi stacking đã được cho phép. Policy chưa đủ đi Hold/Reject, chưa loại bỏ yêu cầu khỏi scope. Đơn không mã vẫn đi giá/quota thích hợp (không tạo lượt voucher giả).

**Exception Flow:** `ConfigHold` thiếu quyền/rule; `SaveHold` ghi bất định/xung đột; `Reject` hết hiệu lực/minimum không đạt/không tương thích/quota chưa rõ; `CommitHold` chốt bị chặn hoặc chưa rõ; `RestoreHold/RestorePending` kết quả cũ, thiếu policy hay ghi lượt bất định. Giữ người xử lý và nguồn, không giảm tiền tay để né cap/quota hoặc dùng account owner/Admin làm hai reviewer.

## Business Rules — note Proposed

| Note | Quy tắc / trace | Còn mở |
|---|---|---|
| PROC-013-R01 | Điều kiện giá và tương thích rõ, giải thích từ chối; core một mã cấp đơn. FR-017, CFX-004 | OQ-004: basis/minimum/cap/phí/rounding |
| PROC-013-R02 | Chốt quota cùng đơn/SKU, báo giá không dùng lượt. FR-018/004/010, NFR-003/004 | OQ-001/019: mốc/TTL/khôi phục |
| PROC-013-R03 | Cấu hình có quyền/bản/audit, không hồi tố snapshot. FR-019/016, NFR-001/002 | OQ-003/006: quyền/ngoại lệ |
| PROC-013-R04 | Stacking full scope cần bảng thứ tự/cap/phân bổ, không tự cộng tùy ý. FR-041 | OQ-004/007: tổ hợp/hoàn |
| PROC-013-R05 | Hủy/hoàn phải có nguồn và quyết định lượt; bất định tra gốc. FR-018/022, NFR-004/009 | OQ-007/019: muộn, retry |

Fixture riêng: đủ điều kiện tiền hàng400.000đ; A15% tính60.000 nhưng cap50.000 cho tổng350.000 trước phí; B30.000 cho370.000. Core chọn một phương án hợp lệ có consent, **không tự320.000**. Đây không là campaign/giá/policy đã duyệt hoặc phép chứng minh engine chạy.

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả mong đợi |
|---|---|---|
| P036-013-S01 | 400k, A15% cap50k đủ điều kiện | `Calculate/Quote`, giảm50k, tổng350k trước phí |
| P036-013-S02 | Khách chọn B30k thay A, xác nhận lại | Tổng370k, không tự cộng thành320k |
| P036-013-S03 | Mã cấp đơn với hàng đã giảm, rule tương thích thiếu | `Reject`, chưa hứa cộng dù chỉ nhập một mã |
| P036-013-S04 | Minimum không đạt/hết hiệu lực hoặc input điều kiện thiếu | Báo lý do/phương án, không tự giảm ngoài quyền |
| P036-013-S05 | Chỉ thử mã/xem giỏ nhiều lần | `QuoteEnd`, chưa SKU R hoặc quota dùng mới |
| P036-013-S06 | Website/quầy tranh một lượt cuối | Chỉ chốt hợp lệ cùng đơn/SKU/quota, bên còn lại cần phương án |
| P036-013-S07 | Retry cùng ý định chốt đã có kết quả | Đọc nguồn gốc, không thêm đơn/R/lượt |
| P036-013-S08 | Mất phản hồi trong chốt, không biết tác động đã ghi | `CommitHold`, tra, không báo rollback/thành công giả |
| P036-013-S09 | Chỉ có đề nghị hủy/ACK, hoặc hoàn một phần | `RestoreHold` nếu thiếu căn cứ/policy, không khôi phục đủ lượt tùy ý |
| P036-013-S10 | Kết quả khôi phục bị gửi lại/muộn | Một tác động có nguồn; bất định `RestorePending` |
| P036-013-S11 | Owner ngừng chương trình sau chốt đơn | Giữ snapshot cũ; lần mua mới xét hiệu lực theo policy |
| P036-013-S12 | Full scope stacking nhưng thiếu thứ tự/cap/phân bổ hoàn | Giữ FR-041, chưa cho áp tổ hợp; không bỏ yêu cầu |
| P036-013-S13 | Sai quyền/sửa bản cũ hoặc owner dùng hai account tự duyệt | `ConfigHold/SaveHold`, không giả reviewer độc lập |
| P036-013-S14 | Không mã, hàng hợp lệ, tổng khách đồng ý | Không tạo quota voucher giả; cùng điểm chốt chung |

Đã rà đường đi/số học fixture, chưa chạy quota race/transaction/permission/retry hay UAT: **Not Run**.

## Pain Points, Improvements và trace nguồn

PP-007/002/009 nối BO-002/007/009: một căn cứ giá giải thích được, lịch sử/quyền và điểm chốt chung; chưa chứng minh giảm lỗi hoặc tăng doanh số.

- Nguồn mô phỏng: [CFX-004](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBS-005](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-005), [SVF-008](../../02-requirement-elicitation/SURVEY_RESULTS.md#svf-008).
- [Catalogue](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md): FR-017/018/019/041/004/010/016/022, NFR-001/002/003/004/005/009/012; [OQ](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) như trên. BRL/UC/AC/TC/Screen/API/Implementation/Test Result chi tiết còn Planned đúng phase, không thêm ID/kết quả giả.
