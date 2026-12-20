# PROC-011 — Nhập kho và kiểm nhận theo nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-017 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | P03-05 / PROC-011; alias PR-011 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, chưa baseline quy tắc nhập/điều chỉnh |

## Mục tiêu, actor và ranh giới

**Toàn bộ nghiệp vụ, số liệu và chứng từ là mô phỏng học tập.** Ghi đúng phần thực nhận/đạt/cách ly/thiếu theo SKU, có nguồn và quyền; không biến phiếu dự kiến thành available. Chủ quy trình SH-004 (E04 kho), phối hợp SH-002 (E01 quản lý) và SH-001 owner cho ngoại lệ theo quyền chưa chốt. NCC là bên cung cấp hàng/chứng từ thủ công, không thêm nhân sự shop hoặc API production.

Hai pool: NCC/bên bàn giao chứng từ black-box và shop. Một lane tổng hợp có actor trên từng task; AS-IS phiếu/Excel và trao đổi, TO-BE người dùng nhập/duyệt rồi ứng dụng ghi biến động Proposed. Hai message flow chỉ tóm tắt dữ liệu, không vận chuyển vật lý. Định danh sản phẩm tại PROC-012 cùng lượt; nhận hàng trả từ [PROC-010](PROC-010.md)/[PROC-009](PROC-009.md), biến động và nghĩa lượng từ [PROC-007](PROC-007.md). Mỗi luồng dùng **cùng nguồn nhận và từng loại tác động**, không tạo phiếu nhập độc lập lần nữa trong case đổi trả.

## Trigger, input, output và điều kiện

- **Trigger:** lô giao đến cần nhận/kiểm, hoặc kết quả kiểm tiếp theo của lượng đã cách ly. PO mới chưa có lô thực nhận chỉ tạo I/tham chiếu dự kiến theo định nghĩa, chưa chạy tăng Q.
- **Input:** phiếu giao/PO nếu có; lần giao và dòng/SKU, lượng dự kiến/đã nhận; số đếm thực tế, kết quả kiểm/lý do/nguồn ảnh giả lập; quyền và biến động trước của cùng tác động.
- **Output:** phiếu thực nhận, đạt/cách ly/thiếu/thừa; biến động kho có trước/sau và nguồn; lượng còn đang về/việc chênh lệch; thông tin đủ để nhắc nhập theo FR-036 khi điều kiện/ngưỡng được chốt.
- **Preconditions:** hàng có mặt để xác nhận nhận; SKU hợp lệ từ một nguồn, người có quyền và chứng từ đủ căn cứ cho phần áp. Không tự ghép mã gần giống. OQ-006/010/017 còn mở; không đặt hạn mức/over-delivery policy hoặc tự duyệt sửa tồn. Core có thể dùng chứng từ ngoài hệ thống, không giả module PO FR-035 đã có.
- **Postconditions:** chỉ phần được chấp nhận đủ điều kiện bán vào Q/A; H chưa vào Q, I chưa nhận ngoài Q. Lần nhận rõ không tự đóng PO hoặc tranh lệch. Phiếu/nguồn gốc còn truy được kể cả khi bị từ chối/chờ; ghi bất định có việc tra/người phụ trách.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-011/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-011/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-011/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-011/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-011/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-011/to-be.png) |

![PROC-011 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-011/to-be.png)

Prefix `PROC011_ASIS_`/`PROC011_TOBE_`; suffix trong flow dưới khớp node. BPMNDI có layout, `isExecutable=false`. [Editor evidence](../../../diagrams/bpmn/PROC-011/editor-validation.json) là kiểm tài liệu, không là chạy nhập kho/transaction.

## Main Flow — AS-IS mô phỏng

1. `Start → Source → SourceOK`: kho đọc phiếu, hỏi đúng mẫu/màu/size và dò lần đã ghi. Nguồn OBS-006 là walkthrough giấy, không kiểm kê shop thật.
2. `Count → CountOK`: đếm/kiểm thực tế; ca dự kiến10, nhận9 gồm8 đạt1 lỗi và thiếu1 được ghi riêng. Không copy10 từ phiếu hay gọi9 nhận là9 bán được.
3. `Review → ReviewOK`: kho/quản lý trao đổi về phần đủ nhận và chênh lệch. `Post → PostOK`: ghi phiếu/sổ thủ công. `Balance → End` báo phần đạt/cách ly/thiếu và việc còn lại. Đây là đường làm khi có nguồn, chưa bảo đảm đồng thời/chống lặp tự động.

**Alternative Flow:** nhận nhiều đợt, đối chiếu số đã nhận trước đó; có phiếu nguồn hợp lệ dù chưa có PO số. **Exception Flow:** mã mờ/trùng, số kiểm chưa rõ hoặc thiếu quyền thì ghi/cách ly/hỏi lại. Phiếu rời có rủi ro nhập trùng hoặc ghi sửa tổng thiếu lý do; không khẳng định tỷ lệ lỗi thực tế từ ca mô phỏng.

## Main Flow — TO-BE Proposed

1. `Source` kiểm quyền, nguồn/lần giao/dòng/SKU/bản và **loại tác động** đã có. `SourceOK` chỉ đi tiếp khi chắc chưa áp cùng tác động, dữ liệu hợp lệ. Kết quả cũ đọc lại ở `SourceHold`, bất định tra gốc; không dùng một số PO để gộp mọi đợt, cũng không đổi mã phiếu để né chống lặp.
2. `Count` ghi đúng thực nhận từng SKU, phân loại đạt/lỗi/chờ kiểm, thiếu/thừa so với lượng còn dự kiến; giữ chứng cứ và người kiểm. Hàng chưa định danh nằm vùng cách ly vật lý/chưa gán SKU, **không bịa ledger H của một SKU gần giống**. `CountOK` xét căn cứ của phần sẽ xử lý, phần chưa rõ giữ ngoài bán.
3. `Review` xét quyền chấp nhận phần đủ căn cứ, chênh lệch và hướng xử lý. Có thể nhận8 đạt và1 cách ly khi có đủ quyền, đồng thời giữ thiếu1 để theo dõi; không đòi phải sửa hết lệch mới nhận phần tốt, cũng không tự cho phép hàng thừa. Thay đổi lượng đã ghi đi đề nghị/duyệt/điều chỉnh FR-024 có lý do, không sửa trực tiếp số tổng.
4. `Post` ghi biến động và tham chiếu nguồn nhất quán một lần, chỉ tăng Q cho phần đủ điều kiện, H riêng; tái kiểm bản/quyền/lượng tại lúc áp. Nếu hàng trả đã ghi H ở lần nhận ban đầu, kiểm đạt sau là **H→Q** của phần đó, không tạo một nhận vật lý mới rồi Q+hai lần. Ghi nguồn nhận, phân loại và ledger không được báo chắc xong nếu một phần ghi còn bất định; cơ chế transaction/recovery thiết kế sau.
5. `PostOK` kết quả rõ mới `Balance`, đối chiếu số trên phiếu/ledger theo SKU, cập nhật lượng còn của từng đợt/PO và chênh lệch riêng. FR-035 full scope giữ NCC/PO và liên kết nhiều lần nhận; FR-036 cảnh báo theo lượng/ngưỡng sẽ chốt không tự đặt mua.

**Alternative Flow:** một PO nhận đợt1/đợt2 có định danh nguồn thật khác nhau; mỗi đợt chỉ áp phần mới. Hàng khách trả dùng nguồn case/phiếu chung với PROC-010, kiểm lại theo loại tác động mới có nguồn, không chặn mọi lần kiểm hợp lệ vì “phiếu đã tồn tại”.

**Exception Flow:** `SourceHold` trả hiệu ứng gốc hoặc tra mã/phiếu sai/trùng; `CountHold` giữ số đếm thật và phần chờ kiểm, không làm đẹp phiếu; `ReviewHold` chờ quyền hoặc xử lý thiếu/thừa/lỗi; `PostHold` tra lần ghi gốc, kể cả ledger đã có nhưng ACK không về. Không nhập lại mù, không xóa chứng từ để retry, không dùng tài khoản owner/Admin giả người duyệt khác.

## Business Rules và fixture lượng — Proposed

Quy ước minh họa kế thừa PROC-007: Q hàng đủ điều kiện còn trong shop gồm phần dành R, A=Q−R; H cách ly/chờ kiểm, I đang về đều ngoài Q. Không là schema dữ liệu cuối cùng.

| Mốc ca `SIM-RCV-11A` độc lập | Q / R / A / H / I | Diễn giải |
|---|---|---|
| Dự kiến10, chưa về, khởi đầu không tồn | 0 / 0 / 0 / 0 / 10 | PO không làm available10 |
| Nhận9, đủ quyền ghi8 đạt1 lỗi | 8 / 0 / 8 / 1 / 1 | 8+1 thực nhận=9; thiếu1 còn theo dõi |
| Gửi lại cùng lần nhận/tác động | 8 / 0 / 8 / 1 / 1 | Không Q16/H2 |
| Lần giao mới nhận nốt1 đạt | 9 / 0 / 9 / 1 / 0 | PO nhận đủ10 vật lý; lỗi1 vẫn còn hồ sơ riêng |

Lỗi1 không tự làm I tăng lại: yêu cầu bù/đổi từ NCC cần quyết định/chứng từ mới, chưa có thì không bịa incoming. Ca riêng hàng trả: ban đầu Q0/H2, kiểm1 đạt/1 chờ; chuyển H→Q đúng1 cho Q1/H1, gửi lại cùng tác động vẫn Q1/H1. Hỏng không thể chuyển Q chỉ vì muốn khớp số phiếu.

| Note | Quy tắc / trace | Còn mở |
|---|---|---|
| PROC-011-R01 | Dự kiến/thực nhận/đạt/cách ly/thiếu tách rõ. FR-023/035, OBS-006 | OQ-017: mã/lần nhận/chứng từ |
| PROC-011-R02 | Mỗi tác động có nguồn/actor/trước-sau, không cộng lặp. FR-025, NFR-001/004/009 | OQ-010/017: kiểm tiếp, retry |
| PROC-011-R03 | Điều chỉnh phải có quyền/lý do/duyệt khi cần. FR-024/031, NFR-002/003 | OQ-006: hạn mức/matrix |
| PROC-011-R04 | Chỉ phần đạt đủ căn cứ vào bán; thiếu/thừa/lỗi giữ việc. FR-023 | OQ-010: nhận/kiểm và ngoại lệ |
| PROC-011-R05 | Cảnh báo dựa lượng/ngưỡng định nghĩa, không tự mua. FR-036 | OQ-017 và thiết lập chưa baseline |

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến mô phỏng | Kết quả mong đợi |
|---|---|---|
| P035-011-S01 | Dự kiến10, nhận9:8 đạt1 lỗi, thiếu1 | `Count/Review/Post`, Q/A8,H1,I1 nếu ghi rõ |
| P035-011-S02 | Gửi lại đúng phiếu/lần nhận đã ghi | `SourceHold`, đọc kết quả, không nhân đôi |
| P035-011-S03 | Cùng PO nhận nốt1 ở đợt có nguồn khác | Q/A9,H1,I0, không đóng tranh lệch lỗi1 tự động |
| P035-011-S04 | Có PO20 nhưng chưa giao | I20 theo nguồn, Q/A không tăng |
| P035-011-S05 | Nhận nhầm size/tem mờ/mã trùng | Cách ly chưa định danh, xử lý PROC-012, không gán mã gần giống |
| P035-011-S06 | Nhận11 so với dự kiến10, phần thừa chưa được nhận | Ghi thực11 và giữ phần thừa ngoài bán/chờ quyền, không copy10 để giấu |
| P035-011-S07 | Hàng trả2 đã ghi H2, sau kiểm1 đạt1 chờ | Q1/H1; cùng nguồn nhận010, không Q2 hoặc tái nhập vật lý |
| P035-011-S08 | Gửi lại kết quả chuyển H→Q cùng tác động | Không chuyển/cộng lần hai; kiểm mới hợp lệ có tham chiếu riêng |
| P035-011-S09 | Ledger đã ghi nhưng ACK/bản phiếu chưa rõ | `PostHold`, tra gốc/reconcile, không post mới |
| P035-011-S10 | Số kiểm lệch sổ, thiếu reviewer hợp lệ | Đề nghị FR-024, giữ việc chờ, không sửa số tổng |
| P035-011-S11 | Một phần tốt rõ, phần khác chờ kiểm | Nhận phần đủ căn cứ theo quyền, phần kia ngoài bán/không mất hồ sơ |
| P035-011-S12 | Tồn thấp nhưng có I chưa nhận | Cảnh báo theo định nghĩa lượng, không coi I là A hoặc tự tạo mua |

Các số lượng là fixture thay thế, không là số toàn kho/KPI thật. Đã rà mô hình/số học, chưa test nhập kho, concurrency/recovery/permission/UAT: **Not Run**.

## Pain Points, Improvements và trace nguồn

PP-001/005/009 nối BO-001/005/009: giảm nguy cơ copy phiếu, truy nguồn lượng và giữ chênh lệch; chưa chứng minh giảm sai tồn bằng dữ liệu vận hành.

- [INT-004 câu1](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-01), [OBS-006](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006), [Scope](../../01-project-initiation/PROJECT_SCOPE.md): nguồn mô phỏng/ràng buộc gốc.
- [Catalogue](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md): FR-023/024/025/035/036/031, NFR-001/002/003/004/009; [OQ](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md): OQ-006/010/017. Không đổi trạng thái yêu cầu/ưu tiên hoặc policy nguồn.
