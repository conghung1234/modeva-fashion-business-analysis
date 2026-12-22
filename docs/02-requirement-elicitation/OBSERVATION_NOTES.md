# MODEVA — Observation Notes (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-008 |
| Version / ngày soạn | 0.1 / 2026-12-19 |
| Phần | bước 02.04 |
| Trạng thái | Scripted walkthrough trên tình huống giấy; không quan sát cửa hàng/người thật |
| Revision | 0.1: bảy kịch bản, hiện vật tổng hợp và phân biệt diễn biến với suy luận |

## Phương pháp và giới hạn

Người soạn đóng các vai theo [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md), dựng hiện vật và đi qua từng bước trên văn bản. Không có hệ thống MODEVA đang chạy, camera, bản ghi màn hình, thao tác người dùng hoặc máy bấm giờ. Đây là **mô phỏng phục vụ học tập**, không phải phát hiện thực địa, usability test hay bằng chứng lỗi phần mềm. AS-IS dưới đây nghĩa là cách làm thủ công giả định; nhánh kiểm soát là phương án TO-BE đề xuất, chưa triển khai.

Chọn có chủ ý một ca thường lệ và sáu ca ngoại lệ để kiểm độ đầy đủ elicitation, không lấy mẫu ngẫu nhiên từ đơn. Mã hàng/phiếu/khách đều là token hư cấu, không có liên hệ thật. Thứ tự bước là đồng hồ logic, không phải timestamp vận hành. Không tính tần suất sự cố từ số kịch bản; không lấy thời gian dựng cảnh xác nhận baseline 12 phút hay target 8 phút.

Nguồn thiết kế: [sáu transcript](ELICITATION_PLAN.md), [CFX-001…005](REQUIREMENT_CONFLICT_RESOLUTION.md), [survey mô phỏng](SURVEY_RESULTS.md) và [sổ OQ](OPEN_QUESTIONS_LOG.md). Các nguồn cùng được AI hỗ trợ soạn, không phải kiểm chứng độc lập. Chi tiết actor E01 quản lý, E02/E03 bán hàng, E04 kho, E05 xử lý đơn; owner kiêm Admin không thành hai người độc lập.

<a id="obs-001"></a>
## OBS-001 — Ca quầy thường lệ: giữ trường hợp không có vấn đề

**Bối cảnh/input mô phỏng:** SH-003/E02 tiếp một khách SH-006; token `SIM-REQ-01`, áo `SIM-TS01-BLK-M`, một chiếc. Phiếu mẫu có mã/màu/size, đơn giá 250.000đ, không ưu đãi, nhận tại quầy, tiền mặt. Ảnh và nhãn size trong kịch bản khớp, còn đúng hàng.

**Diễn biến dựng:** (1) Khách chỉ mẫu và thử size. (2) E02 đối chiếu nhãn với phiếu. (3) Khách xác nhận một chiếc và giá. (4) Ghi nhận bán/thu theo cách thủ công giả định, giao đúng hàng. (5) Cuối ca E02 chuyển phiếu đủ dữ liệu cho E01. Không phát sinh hỏi lại, đổi địa chỉ hay nhờ E04 kiểm SKU cuối.

**Ghi chú BA:** không ép ca thuận lợi thành pain point. Quy trình đề xuất nên giữ thao tác thường lệ ngắn, không bắt phê duyệt mọi trường thông tin. Ca này không chứng minh quy trình thủ công luôn đúng, cũng không chứng minh phần mềm nhanh hơn. Tách phiếu bán/thu khỏi căn cứ kiểm tồn thực tế.

**Nguồn/điểm còn thiếu:** [INT-003/01](interviews/INT-003.md#ans-003-01), [INT-003/02](interviews/INT-003.md#ans-003-02), [SVF-002](SURVEY_RESULTS.md#svf-002) giữ 50/72 NONE; CND-001/018, BO-002/003. Chưa có quan sát thật theo ca/quầy hoặc số bước tối ưu; [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012), [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015) vẫn Open.

<a id="obs-002"></a>
## OBS-002 — Đơn social thiếu dữ liệu, đổi người và hỏi lại

**Input mô phỏng:** token `SIM-REQ-02`, ảnh áo gần giống hai mẫu, khách nhắn “M màu kem”; địa chỉ cũ chỉ còn token `ADDR-OLD`. E03 bắt đầu nhận tin, E05 nhận bàn giao. Phiếu nháp ban đầu không có mã SKU, chưa được coi là cam kết hàng hay đơn hợp lệ đầy đủ.

| Bước dựng | Dấu vết trên hiện vật tổng hợp | Rủi ro/điểm cần phân biệt |
|---|---|---|
| 1. E03 đọc lại ảnh/tin | Nháp ghi màu và size nhưng thiếu mã mẫu | “M” không xác định được biến thể nếu chưa biết mẫu |
| 2. Chờ khách trả lời | Khách bổ sung mẫu và địa chỉ token `ADDR-NEW` | Chờ phản hồi không phải thời gian công liên tục |
| 3. E05 tiếp nhận nháp | Bản bàn giao chưa ghi ai phụ trách/đang chờ gì | Dễ hỏi lại hoặc dùng địa chỉ cũ |
| 4. Khách xác nhận lại | Phiếu bổ sung đúng SKU, số lượng, giá, địa chỉ lần mua này | Kiểm đủ trước xác nhận, giữ liên hệ cùng ý định mua |
| 5. Tin cuối được gửi lại | Hai tin cùng nội dung/tham chiếu yêu cầu | Không tự biến hai tin thành hai đơn hay hai lần giữ tồn |

**Minh họa cách đo, số được đặt trước:** đọc tin 40 giây + nhập/đối chiếu 70 giây + bàn giao 45 giây = **155 giây công chủ động**; chờ khách 180 giây; tổng trôi qua 335 giây nếu nối tiếp, không đa nhiệm. Đây không phải mẫu time study. Không suy 155 giây là thời gian chuẩn của đơn, không so trực tiếp với baseline 12 phút. Khi đo thật cần ghi gián đoạn, công từng người, tác vụ chồng lấn và cả ca không thành đơn.

**Suy luận BA:** cần nhận diện ý định mua, trạng thái đủ/thiếu thông tin, người phụ trách và bản dữ liệu hiện hành. Không giải quyết bằng bắt mọi khách đăng ký tài khoản hoặc tự gộp theo số liên hệ. **Chưa rõ:** ngưỡng đủ để coi valid request và cách đếm rework/đơn lặp; không tự đóng [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012), [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).

Nguồn: [INT-003/03](interviews/INT-003.md#ans-003-03), [INT-005/03](interviews/INT-005.md#ans-005-03), [INT-006/03](interviews/INT-006.md#ans-006-03). CND-001/003/007/012/015/017, BO-002/003/006/009. Survey không có trường đo lỗi nhập địa chỉ hoặc số phút công; không dùng QUICK_ENTRY để xác nhận tỷ lệ lỗi.

<a id="obs-003"></a>
## OBS-003 — Hai kênh cùng hỏi chiếc cuối

**Input mô phỏng:** SKU `SIM-DR01-NV-L`; một chiếc đủ điều kiện bán, chưa dành cho ai; một yêu cầu quầy `SIM-REQ-03A` và một yêu cầu social `SIM-REQ-03B`. Không có hàng đang về được phép hứa thay.

**Nhánh thủ công dựng:** A nhìn bảng ghi còn 1; B hỏi E04 cũng nhận câu “còn 1”; A và B cùng báo nhận mua trước khi có một dấu cam kết chung. Bảng chỉ có một chiếc nhưng có hai lời hứa. Đây là lỗi của **tình huống đã viết**, không phải đã tái hiện race condition trên phần mềm.

**Nhánh kiểm soát đề xuất để thảo luận:** trước cam kết, lượng đủ điều kiện 1 / đã dành 0 / còn có thể hứa 1; sau một cam kết hợp lệ, lần lượt 1 / 1 / 0. Bên còn lại phải kiểm lại, báo hết hoặc hỏi khách lựa chọn khác; không ghi tồn âm, không tự ưu tiên kênh quầy. Xem hàng hay thêm giỏ không tự giữ. Đây là mô hình lượng minh họa trước xuất hàng, chưa chốt schema/sổ kho, TTL hoặc thuật toán đồng thời.

**Suy luận BA:** nhìn cùng bảng chưa đủ nếu thời điểm cam kết không nhất quán. Cần đường xử lý kết quả chưa rõ khi mất mạng, tránh bấm lại tạo giữ lặp. **Chưa rõ:** thời hạn giữ/nhả, xử lý thu tiền đến muộn và kiểm kỹ thuật nguyên tử/idempotency ở phase thiết kế/test.

Nguồn: [INT-004/03](interviews/INT-004.md#ans-004-03), [INT-005/09](interviews/INT-005.md#ans-005-09), [CFX-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [SVF-002](SURVEY_RESULTS.md#svf-002) chỉ là trải nghiệm tổng hợp, không đo tranh chấp tồn. CND-002/014/015/019, BO-001/004; [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001) giữ Partially clarified — Proposed, [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019) Open.

<a id="obs-004"></a>
## OBS-004 — Hủy sau bàn giao và đổi size không sẵn hàng

**Input mô phỏng:** `SIM-ORD-04A` đã bàn giao carrier mock, COD chưa đối soát; E05 nhận yêu cầu hủy. Ca riêng `SIM-ORD-04B` khách đã nhận size M, muốn đổi L nhưng lượng L có thể hứa bằng 0. Hai đơn tách biệt, không ghép thành một lịch sử bất khả thi.

**Diễn biến dựng ca A:** (1) Nhận yêu cầu hủy, lập việc chờ xác minh. (2) Chưa có kết quả chặn giao: không báo “đã hủy”, không tự nhả/cộng hàng hay hoàn tiền. (3) Nếu hàng quay lại, ghi nhận nhận vật lý và chờ kiểm riêng; kết quả carrier/kiểm nhận mới làm căn cứ bước tiếp theo. (4) Nếu không chặn được, báo đúng kết quả và hướng hậu mãi theo policy cần chốt. Không thêm trạng thái đơn thứ chín để che tác vụ còn chờ.

**Diễn biến dựng ca B:** E04 ghi hàng M nhận về đang chờ kiểm, không đưa ngay vào sẵn bán. E05 giải thích L hết; trình bày các lựa chọn chờ, mẫu khác hoặc đề nghị hoàn theo điều kiện, lấy lựa chọn rõ của khách. Không hứa ngày có L, tự đổi màu hoặc hoàn tiền trước đủ căn cứ; nếu đổi sang SKU khác phải kiểm/giữ được SKU đó trước cam kết.

**Suy luận BA:** trạng thái yêu cầu, vị trí hàng, kết quả kiểm và nghĩa vụ tiền cần đọc riêng. Survey có 5/17 hủy PENDING_UNKNOWN và 3/16 đổi/trả SIZE_UNAVAILABLE; các N nhỏ này chỉ bổ sung góc nhìn tổng hợp, không xác định SLA/thời hạn đổi. Có 9/16 đổi/trả NONE, nên không giả mọi đổi trả đều vướng.

Nguồn: [INT-005/06](interviews/INT-005.md#ans-005-06), [INT-004/09](interviews/INT-004.md#ans-004-09), [INT-006/09](interviews/INT-006.md#ans-006-09), [CFX-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [CFX-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [SVF-009](SURVEY_RESULTS.md#svf-009), [SVF-010](SURVEY_RESULTS.md#svf-010). CND-008/009/017/019/021, BO-001/004/008. [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013) còn Partially clarified — Proposed; OQ-010 tương tự, không có policy thật được duyệt.

<a id="obs-005"></a>
## OBS-005 — Mã ưu đãi, tổng tiền và sửa giá sau chốt

**Input giả định riêng cho phép tính:** giỏ tiền hàng 400.000đ, mã A giảm 15% tối đa 50.000đ, mã B giảm cố định 30.000đ; cả hai đủ điều kiện riêng và không cộng dồn trong core minh họa CFX-004. Phí 25.000đ ở ví dụ này nằm ngoài cơ sở giảm, chưa phải policy chung.

| Nhánh dựng | Tiền hàng sau giảm | Phí | Tổng khách cần thấy |
|---|---:|---:|---:|
| A | 400.000 − min(60.000, 50.000) = 350.000đ | 25.000đ | 375.000đ |
| B | 400.000 − 30.000 = 370.000đ | 25.000đ | 395.000đ |

**Diễn biến dựng:** E02 định cộng hai mã do khách đưa ảnh chương trình khác; E01 yêu cầu kiểm điều kiện thay vì tự hứa tiền hàng 320.000đ. Khách chọn phương án được giải thích. Sau khi chốt, giá catalogue trong kịch bản đổi; phiếu cũ phải giữ căn cứ đã xác nhận. Thay SKU/số lượng làm tổng tiền đổi cần tính lại theo điều kiện và thông báo tác động, không lặng lẽ sửa lịch sử hoặc lấy giá mới đè giá cũ.

**Suy luận BA:** một mã cấp đơn không giải quyết toàn bộ eligibility, tương thích giảm cấp sản phẩm, phí/thuế/làm tròn và chính sách hoàn. Survey 9/31 UNCLEAR so với 21/31 EASY: thêm tình huống giải thích, không suy tất cả khách muốn cộng dồn. Cần dữ liệu thử điều kiện biên và quy tắc full scope về sau, không cắt stacking khỏi prompt.

Nguồn: [INT-003/06](interviews/INT-003.md#ans-003-06), [INT-003/09](interviews/INT-003.md#ans-003-09), [CFX-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [CFX-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [SVF-008](SURVEY_RESULTS.md#svf-008). CND-004/005/006, BO-002/007/009; [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004) chưa đóng.

<a id="obs-006"></a>
## OBS-006 — Nhận hàng lệch và điều chỉnh không đủ người duyệt

**Input mô phỏng:** phiếu `SIM-RCV-06` dự kiến 10 chiếc cùng SKU; kiểm thực tế 9 chiếc: 8 đạt, 1 lỗi cần cách ly, 1 thiếu so phiếu. E04 nhận hàng; E01 là vai trò xem xét đề xuất, hạn mức chưa chốt.

**Diễn biến dựng:** (1) E04 đối chiếu từng biến thể, ghi chứng từ thực nhận 9 thay vì copy 10. (2) Tách 8 đạt / 1 cách ly; lượng có thể đưa vào bán mới trong lô chỉ 8 nếu không có cam kết khác. (3) Chênh lệch 1 thiếu được theo dõi, không tự sửa phiếu gốc thành 9 để che lệch. (4) Đề nghị điều chỉnh có lý do/tham chiếu, gửi người đủ quyền; khi người đó vắng, giữ việc chờ, không dùng chung account. (5) Gửi lại cùng phiếu không được cộng thêm một lô mới.

**Kiểm số minh họa:** 8 đạt + 1 lỗi + 1 thiếu = 10 dự kiến; hàng thực có của lô = 9, không đồng nghĩa 9 sẵn bán. Đây là kiểm phép tính của hiện vật giấy, chưa test nhập kho.

**Suy luận BA:** nguy cơ không chỉ thiếu tính năng sửa tồn mà còn thiếu căn cứ và phân tách trách nhiệm. Owner tự tạo và tự “duyệt” bằng account Admin khác vẫn là một người; phải công bố giới hạn, cần kiểm soát bù được chốt sau. Chưa chọn ai thay ca được duyệt/hạn mức nào, không dùng survey khách để quyết định quyền nội bộ.

Nguồn: [INT-004/01](interviews/INT-004.md#ans-004-01), [INT-004/06](interviews/INT-004.md#ans-004-06), [INT-004/07](interviews/INT-004.md#ans-004-07), [CFX-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003). CND-010/015/019/020, BO-001/009; [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010) chưa đóng. Không có dữ liệu khảo sát trực tiếp chứng minh kiểm soát quyền/audit.

<a id="obs-007"></a>
## OBS-007 — Đã giao, tiền về khác kỳ và kết quả online chưa rõ

**Input mô phỏng:** `SIM-ORD-07A` có giá trị tiền hàng/COD phải thu 350.000đ, carrier mock báo giao ở ngày logic D1; bảng đối soát ở D3 ghi thu hộ 350.000đ, phí khấu trừ 25.000đ, chuyển ròng 325.000đ, tham chiếu `SIM-SET-07`. Ca riêng `SIM-ORD-07B` chọn online 450.000đ, trình duyệt báo chưa rõ kết quả; chưa có nguồn đáng tin xác nhận thu.

**Diễn biến dựng:** E05 chốt danh sách đã giao D1; E01 thấy tiền về ngày đó chưa có và hỏi có thiếu doanh thu không. Khi nhận bảng D3, họ cần tra đơn/tham chiếu/khấu trừ, không đổi mốc giao thành D3 cho khớp tiền. Một dòng `SIM-SET-07` được gửi lại không tạo thêm khoản thu. Với ca B, khách thấy đang kiểm; không yêu cầu trả lần nữa hoặc báo thành công chỉ dựa trên màn hình quay về. Nếu khách phản ánh chưa nhận dù nguồn báo đã giao, mở việc kiểm tranh lệch, không xóa bằng chứng một phía.

**Kiểm số/khái niệm:** 350.000 − 25.000 = 325.000đ; giá trị hàng của đơn được báo đã giao khác tiền ròng chuyển về. Báo cáo quản trị cần định nghĩa chỉ tiêu và cut-off, không tự kết luận chuẩn ghi nhận doanh thu kế toán từ ví dụ. Thời điểm sự kiện D1 khác lúc nhập/nhận log; thiếu mốc phải ghi missing, không điền giờ nhập làm giờ thực xảy ra.

**Suy luận BA:** dữ liệu đối soát và trạng thái độc lập là điều kiện để báo cáo đáng tin; dashboard nhanh chưa đủ chứng minh đúng. Không có mẫu báo cáo thật để xác nhận sáu giờ công/tháng; survey 4/25 ONLINE có YES chỉ minh họa góc khách về kết quả chưa rõ, không đo lỗi cổng thanh toán hoặc chất lượng báo cáo nội bộ.

Nguồn: [INT-005/04](interviews/INT-005.md#ans-005-04), [INT-005/05](interviews/INT-005.md#ans-005-05), [INT-005/08](interviews/INT-005.md#ans-005-08), [INT-005/11](interviews/INT-005.md#ans-005-11), [SVF-011](SURVEY_RESULTS.md#svf-011). CND-008/011/013/015/017/021, BO-004/005/009; [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019), [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020) vẫn Open.

## Theo dõi sau walkthrough

Chuyển tình huống và phản ví dụ sang workshop để xem phương án có bỏ sót tác động; không gọi bảy kịch bản là bảy issue thực tế. Kế hoạch đo thật ở OQ-008/011/012 phải có tập yêu cầu đầy đủ, ca/quầy/social, tiêu chí hợp lệ/lỗi, nguồn giờ và kiểm thiếu. Chưa có nguồn đó nên actual KPI tiếp tục Chưa đo. Build/test/UAT/pilot sản phẩm **Not Run**.
