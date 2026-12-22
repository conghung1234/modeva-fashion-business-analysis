# MODEVA — GAP Analysis đối chiếu đủ15 quy trình (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-003 |
| Version / ngày | 0.2 / 2026-12-20 |
| Phần | bước 03.01, hoàn thiện sau bước 03.06 |
| Trạng thái | 12 GAP/12 BPI Proposed đã rà với15 mô tả/30 BPMN; chưa triển khai hoặc xác thực hiệu quả |

## Phương pháp

So cách đáp ứng thủ công **giả định** với năng lực TO-BE trong [15 quy trình](PROCESS_REGISTER.md) và [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md). GAP là khoảng cách năng lực/quy ước/nguồn dữ liệu, không tự là bug đã tái hiện. BPI là hướng cải tiến, không là requirement/CR mới; priority/phạm vi vẫn theo MoSCoW, không tự thay từ bảng này. Toàn bộ là **mô phỏng phục vụ học tập**, cùng người soạn các nguồn, không phải triangulation độc lập.

Nguyên nhân là giả thuyết RCA cần đối chứng. “Kiểm tiếp” là kế hoạch; chưa có actual tỷ lệ lỗi, thời gian, ROI hoặc mức hài lòng. Không lấy số tình huống dựng làm tần suất; giữ ca thuận lợi OBS-001 và các kết quả NONE/EASY trong survey. Không phải khoảng cách nào cũng giải quyết bằng thêm chức năng: có cả trách nhiệm, định nghĩa, dữ liệu và điều kiện vận hành.

<a id="gap-001"></a>
## GAP-001 — Định danh biến thể và nguồn thông tin

**AS-IS mô phỏng:** ảnh/tên/nhãn size trên phiếu hoặc bài đăng có thể không đủ phân biệt hai mẫu. **TO-BE Proposed:** dữ liệu mẫu/SKU/ảnh/size guide có nguồn dùng chung, tra theo thuộc tính. **Khoảng cách:** thiếu nguồn chuẩn và quy tắc cập nhật/ngừng bán, không chỉ thiếu ô tìm kiếm.

**Nguyên nhân ứng viên:** [RCA-001/002](PROCESS_ANALYSIS.md#rca-001); [PP-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001), [PP-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002). Nguồn tình huống: [INT-004/02](../02-requirement-elicitation/interviews/INT-004.md#ans-004-02), PROC-002/012. Không kết luận mọi khách chọn sai size.

<a id="bpi-001"></a>
**BPI-001 — Proposed:** SH-002/004 chuẩn hóa mã/thuộc tính và nguồn ảnh/bảng đo; SH-003 tra đúng mẫu trước hứa. Liên kết FR-001/002/033, NFR-014; BO-001/002/003. **Rủi ro/điều kiện:** dữ liệu chuẩn sai sẽ phát tán sai nhanh hơn; không tự sinh mọi tổ hợp hoặc dùng ảnh chưa có quyền. OQ-017 còn Open. **Kiểm tiếp:** mẫu gần giống, nhãn M khác số đo, ngừng bán nhưng đơn cũ còn truy được; chưa công bố asset hoặc đo giảm lỗi.

<a id="gap-002"></a>
## GAP-002 — Nội dung xác nhận và nhận diện khách

**AS-IS:** copy thông tin qua tin/phiếu, địa chỉ cũ có thể bị dùng lại khi chưa xác nhận. **TO-BE:** một request liên kết dữ liệu hiện hành/snapshot và hồ sơ khách khi đủ căn cứ. **Khoảng cách:** thiếu tiêu chí valid request, định danh/gộp và phiên bản dữ liệu, không chỉ thiếu customer database.

**Nguồn/giả thuyết:** [OBS-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002), [RCA-002](PROCESS_ANALYSIS.md#rca-002), [RCA-006](PROCESS_ANALYSIS.md#rca-006), PP-002/006; PROC-001/004/006. Không có dữ liệu khảo sát trực tiếp đo tỷ lệ hồ sơ trùng.

<a id="bpi-002"></a>
**BPI-002 — Proposed:** SH-003/005 xác nhận SKU/địa chỉ/tổng tại lần mua, giữ một liên kết ý định mua và phiên bản thay đổi; không ép account hoặc gộp theo số dùng chung. FR-004/005/006/016/029; BO-002/006/009. **Điều kiện:** OQ-002/003/018 cần ví dụ tính/không tính và ma trận sửa; thêm quá nhiều trường có thể tăng công. **Kiểm tiếp:** tin gửi lại, khách đổi địa chỉ, tên gần giống, khách quầy ẩn danh; rà nguyên nhân sửa để tách lỗi gõ với đổi ý.

<a id="gap-003"></a>
## GAP-003 — Việc chờ và trách nhiệm bàn giao

**AS-IS:** người nhận sau đọc lại cuộc trao đổi để biết đang thiếu gì; tên người tạo không nói ai đang xử lý. **TO-BE:** request có chủ thể, việc chờ/căn cứ; hàng đợi/giao nhận nâng cao khi đủ capacity. **Khoảng cách:** thiếu trách nhiệm và hiện vật bàn giao, không đồng nhất với thiếu trạng thái đơn.

**Nguồn:** [INT-002/02](../02-requirement-elicitation/interviews/INT-002.md#ans-002-02), [RCA-003](PROCESS_ANALYSIS.md#rca-003), PP-003, PROC-004/006/015. Ca quầy đơn giản vẫn là phản ví dụ, không bắt mọi ca phải thêm bước nhận việc.

<a id="bpi-003"></a>
**BPI-003 — Proposed:** SH-002 phân công, SH-003/005 ghi người hiện hành/thiếu gì/việc còn lại. FR-004 là nền core; FR-007 Should/core có workaround sổ bàn giao có người chịu trách nhiệm và nguồn, FR-028 ghi mốc. BO-003/004. **Rủi ro:** quá nhiều thông báo/bước xác nhận gây nghẽn; OQ-003/006/015. **Kiểm tiếp:** đổi ca khi chờ khách/kho/duyệt, đo active/chờ tách riêng khi có điều kiện; không nhận 155 giây dựng cảnh là thời gian chuẩn.

<a id="gap-004"></a>
## GAP-004 — Lượng có thể hứa và nguồn nhận kho

**AS-IS:** hai kênh cùng đọc còn một chiếc trước cập nhật; hàng có mặt/lỗi/đã dành dễ bị gộp tổng. **TO-BE:** lượng theo nghĩa rõ, điểm cam kết dùng chung và sổ biến động có nguồn. **Khoảng cách:** thiếu mốc/trách nhiệm và kiểm toàn vẹn giữa đơn/kho, không thể chỉ đặt auto-refresh.

**Nguồn:** [OBS-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003), [OBS-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006), [RCA-001](PROCESS_ANALYSIS.md#rca-001), PP-001; PROC-007/011/015. Không coi mọi thiếu size là lỗi tồn hệ thống.

<a id="bpi-004"></a>
**BPI-004 — Proposed:** SH-004/005 dùng cùng tham chiếu/nguồn lượng; chỉ phần đủ điều kiện được hứa, giữ/nhả một lần, điều chỉnh có chứng từ/quyền. FR-003/010/023/024/025/035/036, NFR-003/004/005; BO-001/009. **Điều kiện:** OQ-001/006/010/014/019 chưa chốt TTL/nhả/muộn/quyền, phần NCC/cảnh báo đầy đủ vẫn sau core. **Kiểm tiếp:** chiếc cuối đồng thời, phiếu10/thực9/8 đạt1 lỗi1 thiếu, nhận lặp và hàng đang về; chưa có concurrency test.

<a id="gap-005"></a>
## GAP-005 — Kết quả giao, thu và yêu cầu hủy

**AS-IS:** ghi “hủy/đã giao/đã trả” có thể bị người sau hiểu là mọi nghĩa vụ đã xong. **TO-BE:** tác vụ/kết quả/nguồn riêng và đường xác minh khi hai phía trái nhau. **Khoảng cách:** thiếu ngữ nghĩa và bằng chứng, không phải cứ thêm một trạng thái mới.

**Nguồn:** [CFX-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBS-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [RCA-004](PROCESS_ANALYSIS.md#rca-004), PP-004; PROC-005/008/009.

<a id="bpi-005"></a>
**BPI-005 — Proposed:** SH-005 ghi nguồn, việc đang kiểm và kết quả đủ căn cứ trước tác động đơn/kho/tiền; SH-002 xử lý tranh lệch theo quyền. FR-012/013/014/015/028/032; BO-004/008/009. **Rủi ro:** thông báo “đang kiểm” kéo dài nếu không có owner/đường giải quyết; OQ-011/013/019/020. **Kiểm tiếp:** đã bàn giao chưa chặn được, carrier báo giao/khách chưa nhận, tiền đến muộn/lặp. Giữ tám trạng thái đơn gốc, không coi gửi yêu cầu là hoàn tất.

<a id="gap-006"></a>
## GAP-006 — Quyết định giá, quota và lịch sử

**AS-IS:** nhân viên giải thích mã bằng ảnh chương trình/tính tay, chưa có bảng tương thích chung. **TO-BE:** cấu hình/hiệu lực/giới hạn có quyền và căn cứ giá được giữ. **Khoảng cách:** thiếu policy/cơ sở tính/quyền trước khi có engine.

**Nguồn:** [OBS-005](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-005), [RCA-007](PROCESS_ANALYSIS.md#rca-007), PP-007, PROC-013. Survey có cả 21/31 EASY và9/31 UNCLEAR; không chứng minh ai cũng muốn cộng nhiều mã.

<a id="bpi-006"></a>
**BPI-006 — Proposed:** SH-001/002 chốt điều kiện và tổ hợp, SH-003 giải thích tiền hàng/giảm/phí/tổng. Core FR-017/018/019 có một mã cấp đơn với tương thích rõ; stacking FR-041 sau core vẫn được giữ. BO-007/002/009. **Rủi ro:** đơn giản core có thể chưa đủ chiến dịch full scope; OQ-004 còn partial, không tự bỏ stacking. **Kiểm tiếp:** ví dụ 400k→350k hoặc370k, cap/minimum/quota cuối/hoàn một phần; không lấy phép tính đúng làm policy Approved.

<a id="gap-007"></a>
## GAP-007 — Kiểm hàng trả, lựa chọn đổi và nghĩa vụ hoàn

**AS-IS:** hồ sơ yêu cầu/nhận vật lý/kiểm/hoàn có thể rời nhau; hết size phải hỏi lại. **TO-BE:** liên kết đơn gốc, kết quả kiểm, lựa chọn khách và quyết định có quyền. **Khoảng cách:** thiếu điểm kiểm trước tác động và đường xử lý chờ/từ chối.

**Nguồn:** [OBS-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004), [RCA-008](PROCESS_ANALYSIS.md#rca-008), PP-008, PROC-010. Có9/16 dòng đổi/trả survey NONE; không giả mọi hồ sơ bị tắc.

<a id="bpi-007"></a>
**BPI-007 — Proposed:** SH-005 tiếp nhận cả bị từ chối, SH-004 kiểm/cách ly, người đủ quyền quyết định và lấy lựa chọn khách khi hết size. FR-020/022 core, FR-021 workflow đầy đủ sau core; FR-010 khi cam kết SKU thay. BO-001/008/009. **Điều kiện:** OQ-007/010/019, không tự chọn7/30 ngày/miễn phí hoặc hoàn tiền thật. **Kiểm tiếp:** chưa về/đạt/lỗi/hết size/khách không chọn phương án và hoàn chưa rõ; không nhả hàng/tiền lặp.

<a id="gap-008"></a>
## GAP-008 — Báo cáo và định nghĩa số/kỳ

**AS-IS:** gom bảng, so số tổng, có thể trộn giá trị hàng với chuyển COD ròng khác kỳ. **TO-BE:** số có công thức/cut-off, drill-down và phần thiếu/chờ rõ. **Khoảng cách:** thiếu hợp đồng định nghĩa/nguồn đối chiếu, không chỉ thiếu biểu đồ.

**Nguồn:** [OBS-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007), [RCA-005](PROCESS_ANALYSIS.md#rca-005), PP-005, PROC-014. Không có survey khách đo chất lượng báo cáo nội bộ.

<a id="bpi-008"></a>
**BPI-008 — Proposed:** SH-002/005 đối chiếu đơn/thu/hoàn/phí theo định nghĩa, SH-001 xem cả phần chờ thay zero. FR-026/027/028 core; FR-037/040 sau core; NFR-015. BO-005/004. **Rủi ro:** dashboard làm số sai có vẻ đáng tin hơn; OQ-005/011/012/021. **Kiểm tiếp:**350k−25k=325k, D1 giao/D3 tiền, hoàn khác kỳ và dòng lặp. Baseline6 giờ/target1 giờ chưa được xác nhận.

<a id="gap-009"></a>
## GAP-009 — Thẩm quyền và giới hạn kiêm nhiệm

**AS-IS:** chưa rõ trường/mốc/hạn mức được sửa và ai thay người vắng; hai account có thể vẫn cùng người. **TO-BE:** quyền theo tác động, audit và điểm dừng/kiểm soát bù minh bạch. **Khoảng cách:** thiếu quyết định trách nhiệm trước phần mềm phân quyền.

**Nguồn:** [CFX-003](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [RCA-009](PROCESS_ANALYSIS.md#rca-009), PP-009; PROC-001/006/010/011/013.

<a id="bpi-009"></a>
**BPI-009 — Proposed:** SH-001/002/009 chốt permission/ủy quyền theo nhiệm vụ, không cấp quyền quá rộng chỉ để khỏi chờ; log trước/sau/lý do và kết quả phù hợp. FR-016/030, NFR-001/002/006; BO-009/002. **Rủi ro:** kiểm quá chặt làm nghẽn sửa thường lệ; OQ-003/006/007 giữ mở. **Kiểm tiếp:** sửa giá/tồn/hoàn/phân quyền trái quyền, thiếu reviewer, account bị thu quyền và owner kiêm Admin; chưa test bảo mật ứng dụng.

<a id="gap-010"></a>
## GAP-010 — Tự phục vụ số chưa tồn tại

**AS-IS:** không có đăng nhập/giỏ/checkout/tra đơn MODEVA; nhân viên tiếp nhận qua quầy/tin nhắn. **TO-BE:** khách tự xem/chọn/đặt và tra thông tin của mình, vẫn có nhân viên hỗ trợ ngoại lệ. **Khoảng cách:** năng lực mới, không gọi là lỗi “màn hình hiện tại khó dùng”.

**Nguồn:** [Scope](../01-project-initiation/PROJECT_SCOPE.md), [INT-006](../02-requirement-elicitation/interviews/INT-006.md), PP-003/006 và nhu cầu thông tin PP-001/007; PROC-001/002/003/004. Đây là đề xuất sản phẩm, không bằng chứng khách đã sử dụng website MODEVA.

<a id="bpi-010"></a>
**BPI-010 — Proposed:** website responsive/VNĐ/tiếng Việt, dữ liệu đúng, quyền sở hữu đối tượng và kết quả chưa rõ có đường tra. FR-002/008/009/029/031, NFR-001/008/009/012; BO-002/003/006. **Rủi ro:** thêm kênh tăng tải vận hành và nghĩa vụ dữ liệu; tự phục vụ không thay hết hỗ trợ. OQ-014/015/018/021. **Kiểm tiếp:** persona/journey giả thuyết ở tài liệu riêng, sau thiết kế mới thử tác vụ; không kết luận tăng conversion/adoption từ role-play.

<a id="gap-011"></a>
## GAP-011 — Nguồn đo và sẵn sàng chuyển cách làm

**AS-IS:** chưa có tập request đủ kỳ, giờ đối chứng, công active/chờ hoặc dữ liệu đầu kỳ thật. **TO-BE:** định nghĩa nguồn/mẫu số/coverage và runbook/đào tạo/dry run có kiểm khi được phép. **Khoảng cách:** thiếu evidence và sự chuẩn bị, không được lấp bằng demo data.

**Nguồn:** [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md), [WSD-006](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-006), PP-003/005, PROC-004/014/015 và chuyển tiếp toàn bộ.

<a id="bpi-011"></a>
**BPI-011 — Proposed:** BA với SH-002/003/005 thiết kế thu/đối chứng, SH-004 kiểm tồn đầu, chuẩn bị tác vụ theo vai; TR-001…005 theo phase. BO-001…006/009 tùy phép đo. **Điều kiện:** OQ-002/008/009/011/012/015/016/022. Nếu không có shop thật, tiếp tục ghi mô phỏng/chưa đo, không coi400 yêu cầu/tháng hoặc300 đơn demo là actual. **Kiểm tiếp:** coverage kể cả thất bại, missing khác0, mẫu so sánh theo ca/kênh; chưa có người dùng thật nhận đào tạo.

<a id="gap-012"></a>
## GAP-012 — Chất lượng vận hành và ngân sách kiểm chưa đủ

**AS-IS:** chưa có ứng dụng/benchmark/restore drill MODEVA. **TO-BE:** hệ thống kiểm được quyền, validation, toàn vẹn, phục hồi retry, đáp ứng thiết bị và mục tiêu hiệu năng/khôi phục đã chốt. **Khoảng cách:** yêu cầu/điều kiện kiểm còn thiếu; không phải lỗi hiệu năng hoặc phục hồi đã được quan sát.

**Nguồn:** [catalogue NFR](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [Scope](../01-project-initiation/PROJECT_SCOPE.md), rủi ro xuyên PP-001/002/004/005/009; liên quan tất cả quy trình, không thêm một quy trình bán hàng thứ16.

<a id="bpi-012"></a>
**BPI-012 — Proposed:** BA/TECH/QA chốt tiêu chí và workload/cấu hình/nguồn dữ liệu, sau đó kiểm ở phase tương ứng; NFR-001…015, TR-005. BO-001/002/003/005/009. **Điều kiện:** OQ-021/022 về tải/RPO/RTO chưa có giá trị; còn OQ quyền/giá/dữ liệu. **Kiểm tiếp:** kế hoạch thử lỗi từng bước, retry/concurrency, pagination/keyboard/mobile/validation, mở export/restore; không ghi Passed khi mới viết danh sách.

## Handoff và cách theo dõi lợi ích

Mỗi BPI cần đối chiếu source/owner/quyền và chi phí tác vụ khi đặc tả; giữ tách Proposed, Implemented và Verified. Chưa tạo BRL/UC/AC/TC/CR mới tại bước 03.01. BO-001/002/003/005 dùng baseline giả định Phase1; BO-004/006/007/008/009 có cách đo/điều kiện riêng, không điền tỷ lệ từ survey. BPI không đủ căn cứ để hạ risk hoặc tuyên bố hoàn vốn.

24 OQ vẫn8 Partially clarified — Proposed/16 Open/0 Closed; MoSCoW và core400 giờ chưa được duyệt. Sau bước 03.06 đủ30 BPMN/15 mô tả và đã kiểm tài liệu; không đồng nghĩa GAP đã khép hoặc BPI đã thực hiện. Để qua gate Phase8 vẫn cần policy/đặc tả/tiêu chí kiểm/thiết kế đầy đủ. App build/test/workflow execution/UAT/pilot **Not Run**.

## Đối chiếu15 quy trình sau khi đủ mô tả/BPMN

Đây là coverage phân tích, không bằng chứng khoảng cách thực tế đã được đo hay khắc phục. Các nguồn INT/OBS/CFX và RCA ở12 GAP trên giữ nguyên; các mô tả dưới bổ sung chi tiết thiết kế Proposed từ cùng bộ nguồn mô phỏng, không là nguồn nghiên cứu độc lập. Mỗi link quy trình có cặp AS-IS/TO-BE và preview.

| Quy trình chi tiết | GAP chính / BPI cùng số | Kết quả rà thiết kế và phần còn phải kiểm |
|---|---|---|
| [PROC-001](processes/PROC-001.md) đăng nhập/nhận diện | GAP-002/009/010/012 | AS-IS chưa tài khoản MODEVA, không tự gộp hồ sơ; quyền/session/đối tượng cần đặc tả, chưa security test |
| [PROC-002](processes/PROC-002.md) tra/chọn | GAP-001/010/012 | SKU/size/giá có nguồn, query rỗng khác chưa rõ; xem không giữ, wishlist/review full scope còn điều kiện |
| [PROC-003](processes/PROC-003.md) giỏ | GAP-004/006/010 | Giỏ/tổng dự kiến chưa R/quota; kiểm lại tại chốt, không giữ theo việc xem/thêm |
| [PROC-004](processes/PROC-004.md) đặt | GAP-002/003/004/006/012 | Valid request/consent/bản/đúng SKU và quota cùng mốc; retry không tạo mới, TTL/nguồn khách còn mở |
| [PROC-005](processes/PROC-005.md) tiền | GAP-005/008/009/012 | Thu quầy/COD/online mock và ghi nội bộ riêng; tiền đến muộn/nguồn bất định có đường tra, chưa thanh toán thật |
| [PROC-006](processes/PROC-006.md) xác nhận/sửa | GAP-002/003/009 | Field×mốc×impact và snapshot, chờ reviewer hợp lệ; không giả owner/Admin thành hai người |
| [PROC-007](processes/PROC-007.md) tra/giữ/nhả | GAP-004/012 | Q/R/A/H/I phân biệt, cam kết/nhả đúng loại một lần; cơ chế transaction/TTL còn cần thiết kế/kiểm |
| [PROC-008](processes/PROC-008.md) giao | GAP-003/005/012 | Soạn chưa giao; quyền bàn giao/hủy loại trừ, giao bất định có thể hàng đã ra shop; tranh lệch giữ cả nguồn |
| [PROC-009](processes/PROC-009.md) hủy | GAP-004/005/007 | Request/ACK khác kết quả; trước giao nhả R, sau xuất nhận/kiểm riêng, không tự hoàn hoặc cộng Q |
| [PROC-010](processes/PROC-010.md) đổi/hoàn | GAP-007/009 | Hàng lỗi khác không đủ điều kiện hoàn; hết size có consent/cam kết mới, trần hoàn tính cả nghĩa vụ pending |
| [PROC-011](processes/PROC-011.md) nhận kho | GAP-004/007/009 |10 dự kiến/9 nhận/8 đạt/1 lỗi/1 thiếu; đợt mới khác retry, H→Q không nhận/cộng lần hai |
| [PROC-012](processes/PROC-012.md) catalogue | GAP-001/006/009 | SKU trùng/normalization và quyền nội dung còn cần chốt; giá/size mới không đè đơn cũ, ngừng bán giữ nghĩa vụ |
| [PROC-013](processes/PROC-013.md) ưu đãi | GAP-006/009/012 | Báo giá không quota; core một mã có tương thích, full stacking chưa rule không áp; hủy/hoàn không tự khôi phục lượt |
| [PROC-014](processes/PROC-014.md) báo cáo | GAP-008/011/012 | Công thức/grain/kỳ/as-of/coverage, COD gross/phí/net riêng, pending khác0; export dùng cùng số/quyền |
| [PROC-015](processes/PROC-015.md) quầy | GAP-002/003/004/006/011/012 | Giữ ca thuận lợi ngắn, ẩn danh hợp lệ, cùng tồn/giá/quota; tiền/giao bất định tra gốc, không hứa offline |

GAP-011/012 xuyên cả15 quy trình dù bảng chỉ nêu nơi thể hiện rõ; không tạo quy trình thứ16. Kế hoạch xử lý12 BPI với owner/phụ thuộc/trade-off/phép đo nằm ở [PROCESS_IMPROVEMENTS](PROCESS_IMPROVEMENTS.md), không nhân đôi ID cải tiến.

## Kết luận refinement và quyết định còn thiếu

| Nhóm | Điều đã làm rõ trong thiết kế | Rủi ro dư / quyết định cần trước baseline |
|---|---|---|
| GAP-001/002 | Định danh/SKU/snapshot và nguồn nội dung có lifecycle, khách ẩn danh không bị mất tổng kiểm soát | OQ-002/003/017/018: valid request, merge/normalization/alias, dữ liệu tối thiểu, credit/size guide |
| GAP-003/009 | Người nhận việc và điểm dừng, quyền theo tác động/mốc; không giả maker-checker từ hai account | OQ-003/006/007/015: matrix/ủy quyền/hạn mức/capacity; chưa thêm reviewer hoặc SLA |
| GAP-004/005 | Cam kết dùng chung, nhả/xuất/nhận riêng; hủy/giao/thu có nguồn, kết quả bất định không áp lại mù | OQ-001/010/013/014/019/020: TTL/state/handoff/nguồn carrier-mock và recovery; chưa race test |
| GAP-006/007 | Một quyết định giá có snapshot; đổi size và hoàn có consent/nguồn/quyền, quota không tự khôi phục | OQ-004/007/010/019: compatibility/stacking/phân bổ/phí/rounding/trần và sự kiện nào khôi phục |
| GAP-008 | Tách giá trị hàng/gross/phí/net, grain chống nhân dòng, mốc xảy ra/ghi/as-of và coverage | OQ-005/011/012/021: công thức/cut-off/nguồn/khối lượng; chưa báo cáo pháp định hay exporter chạy |
| GAP-010/011/012 | Năng lực mới phân biệt AS-IS chưa có, full scope và kế hoạch đo/test không bị bỏ | OQ-008/009/016/021/022/023/024: phép đo/effort/tải/restore/notification/review; chưa actual/effort fit/code |

Không tự loại OQ còn lại: [sổ đủ24 OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) là nguồn chuẩn. Ưu tiên/catalogue80 yêu cầu giữ nguyên. Phạm vi full scope wishlist/review/collection/NCC/dashboard/export/stacking vẫn theo yêu cầu; nhãn sau core không xóa yêu cầu gốc. Chỉ đủ đầu ra phân tích Phase3, chưa quyết định đầu tư/production/đạt KPI hoặc gate Phase8.
