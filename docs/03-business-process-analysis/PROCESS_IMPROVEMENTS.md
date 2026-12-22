# MODEVA — Kế hoạch cải tiến quy trình sau phân tích

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-022 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 03.06, tổng hợp đủ15 quy trình |
| Trạng thái |12 BPI Proposed; Implementation Not Started, business verification Not Run |

## Mục đích và quy ước

**Mô phỏng phục vụ học tập.** Chuyển12 hướng BPI của [GAP Analysis](GAP_ANALYSIS.md) thành việc có owner, điều kiện vào, tác động quy trình, trade-off và evidence cần thu. BPI-001…012 giữ ID/nguồn canonical tại GAP, không tạo12 requirement/CR mới hay sao chép nguyên văn thành kết quả triển khai. Các link quy trình trong [ma trận15 quy trình](GAP_ANALYSIS.md) có cặp BPMN/preview, mô tả chi tiết; các bước kiểm tương lai dưới đây chưa được chạy trên sản phẩm.

Owner là **đề xuất mô phỏng**: SH-001 owner,002 quản lý,003 bán hàng,004 kho,005 ORD,009 Admin cùng owner; vẫn chủ+5 nhân viên. BA/TECH/QA là vai trò thực hiện dự án của người soạn/công cụ AI, không thêm nhân sự vận hành. Không bảo đảm duyệt độc lập khi cùng một người; thiếu quyền/reviewer phải giữ việc và ghi giới hạn.

Mọi BPI hiện **Proposed / Not Started / Not Run**. “Đã rà thiết kế” chỉ nói tài liệu đủ nguồn/đường đi, không là Implemented/Verified. MoSCoW của [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) là nguồn ưu tiên; thứ tự phụ thuộc bên dưới không tự đổi Must/Should hoặc chứng minh core fit400 giờ.80 yêu cầu/24 OQ, giả định và headcount không đổi.

## Trình tự refinement và thực hiện đề xuất

| Giai đoạn có điều kiện | Việc cần đủ trước khi chuyển | Đầu ra/evidence cần có, hiện còn Planned |
|---|---|---|
| Phase4–5: đặc tả | Chốt định nghĩa/request/quyền/mốc/policy cho phạm vi sẽ baseline; giữ câu hỏi chưa chốt có owner | BRD/MVP/ID, BRL/UC/US/AC và trace BO→BR→FR; full scope ngoài core vẫn có kế hoạch |
| Phase6–7: thiết kế | Đặc tả đủ để quyết định transaction/recovery, schema/API/screen/quyền và UX | Snapshot/grain/source ID, cơ chế quota/SKU, luồng chờ/lỗi, file xuất/restore, workload/tiêu chí có căn cứ |
| Gate Phase8 | Review yêu cầu/thiết kế/điểm thiếu trước code; không dùng BPMN thay gate | Kết luận gate có evidence và unresolved blockers đúng mức, không tự Approved từ AI role-play |
| Phase9–11 khi được giao | Chỉ triển khai theo baseline/gate và công suất thật được xác nhận | UI–API–DB thật, kiểm positive/negative/concurrency/recovery/quyền, TC có kết quả thật; mock ghi rõ |
| Đo/thay đổi/bàn giao theo phase | Có tập đối chứng/coverage và vận hành đủ điều kiện; thay baseline phải kiểm soát thay đổi | Dataset/biên bản/phép đo có nguồn, runbook/training/backup/restore khi được giao; chưa có thực địa thì giữ mô phỏng |

Dependency nghiệp vụ không bắt mọi người duyệt mọi giao dịch. Có thể refinement song song những mục độc lập, nhưng không bypass nguồn/phê duyệt cần thiết; chưa lập lịch effort/calendar mới hoặc tiêu tiền thuê dịch vụ.

<a id="action-bpi-001"></a>
## BPI-001 — Nguồn SKU và thông tin sản phẩm

**Trace:** [GAP/BPI-001](GAP_ANALYSIS.md#bpi-001), PROC-002/012; FR-001/002/033, NFR-014; BO-001/002/003. **Owner:** SH-002, phối hợp004/003. **Đầu vào phải chốt:** OQ-017 về mã/tổ hợp/normalization/nguồn ảnh/bảng đo; quyền cập nhật trước công bố.

**Việc đề xuất:** thống nhất định danh/tổ hợp thực bán và nguồn/phiên bản/credit; giữ snapshot và lịch sử khi ngừng bán. **Trade-off/kiểm soát bù:** dữ liệu chuẩn sai phát tán nhanh, cần rà đúng mẫu/M-L/nguồn; không tự gộp SKU đang có ledger. **Evidence tương lai:** ca trùng mã đồng thời, mẫu giống ảnh khác size, ngừng bán vẫn hậu mãi được; kiểm quyền ảnh trước đưa demo. Đo lỗi chọn SKU theo nguồn/lý do, không quy mọi chọn sai size là lỗi hệ thống; chưa số actual.

<a id="action-bpi-002"></a>
## BPI-002 — Nội dung mua và liên kết hồ sơ

**Trace:** [GAP/BPI-002](GAP_ANALYSIS.md#bpi-002), PROC-001/004/006/015; FR-004/005/006/016/029; BO-002/006/009. **Owner:** SH-002, phối hợp003/005. **Đầu vào:** OQ-002/003/018, valid request và field×mốc×impact, điều kiện liên kết/gộp hồ sơ.

**Việc:** giữ ý định/tham chiếu/bản/consent, xác nhận dữ liệu mua hiện tại; khách ẩn danh hợp lệ không bị ép account/PII. **Trade-off:** quá nhiều trường/tái xác nhận tăng công; giữ ca quầy đơn giản và không merge theo số liên hệ chung. **Evidence:** gửi lại, đổi địa chỉ/giá, hai người dùng số liên hệ chung, đơn ẩn danh và denominator liên kết đúng. Đo KPI-002 và BO-006 đúng mẫu số [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md), tách lỗi gõ với khách đổi ý, chưa actual.

<a id="action-bpi-003"></a>
## BPI-003 — Bàn giao việc chờ

**Trace:** [GAP/BPI-003](GAP_ANALYSIS.md#bpi-003), PROC-004/006/008/015; FR-004/007/028; BO-003/004. **Owner:** SH-002, phối hợp003/005/004. **Đầu vào:** OQ-003/006/015, danh sách người có quyền/capacity và cách nhận việc.

**Việc:** ghi người hiện hành, thiếu gì, tham chiếu/nguồn và bước tiếp; core FR-007 Should có thể dùng sổ bàn giao kiểm soát, không giả queue số đã có. **Trade-off:** thông báo quá nhiều gây nghẽn; không bắt mọi ca thuận lợi qua reviewer hoặc thêm nhân sự. **Evidence:** đổi ca lúc chờ khách/kho/duyệt, kết quả đến muộn còn người nhận; đo active/wait/elapsed riêng, không dùng155 giây walkthrough làm benchmark.

<a id="action-bpi-004"></a>
## BPI-004 — Cam kết tồn và nhận kho có nguồn

**Trace:** [GAP/BPI-004](GAP_ANALYSIS.md#bpi-004), PROC-004/007/008/009/011/015; FR-003/010/023/024/025/035/036, NFR-003/004/005; BO-001/009. **Owner:** SH-004, phối hợp002/005/003. **Đầu vào:** OQ-001/006/010/014/017/019, nghĩa lượng/TTL/mốc/reviewer.

**Việc:** Q/R/A/H/I và loại biến động nhất quán, kiểm đúng SKU/quota tại lúc chốt; nhả trước xuất khác xuất và nhận lại. Nhận từng đợt/kiểm tiếp có cùng nguồn đúng loại tác động, H→Q không cộng hai lần. **Trade-off:** chặn thiếu nguồn làm chờ lâu hơn lời hứa tùy ý, cần owner/đường tra; không ưu tiên quầy mặc định. **Evidence:** chiếc cuối hai kênh, retry, hủy-giao tranh quyền, nhận10/9/8 đạt1 lỗi1 thiếu, điều chỉnh trái quyền. KPI-001 dùng tất cả request hợp lệ; giảm4%→1% vẫn giả định, không kết quả.

<a id="action-bpi-005"></a>
## BPI-005 — Nguồn kết quả giao/thu/hủy

**Trace:** [GAP/BPI-005](GAP_ANALYSIS.md#bpi-005), PROC-005/008/009/015; FR-012/013/014/015/028/032; BO-004/008/009. **Owner:** SH-005, phối hợp002/004. **Đầu vào:** OQ-011/013/019/020, mapping8 trạng thái đơn và nguồn mock/độ chắc chắn.

**Việc:** phân biệt request/ACK/kết quả, mốc xảy ra/ghi và nghĩa vụ tiền/kho; giữ cả carrier báo giao và khách chưa nhận, có người tra. **Trade-off:** “đang kiểm” không thể là cách bỏ việc; cần đường tiếp tục có trách nhiệm, không tự chốt SLA. **Evidence:** giao bất định, không chặn được, tiền muộn/lặp, nguồn trái nhau; đo độ trễ mốc theo coverage thật KPI-004, chưa log sản phẩm/actual.

<a id="action-bpi-006"></a>
## BPI-006 — Quyết định giá và lượt dùng

**Trace:** [GAP/BPI-006](GAP_ANALYSIS.md#bpi-006), PROC-003/004/006/012/013/015; FR-017/018/019/041; BO-002/007/009. **Owner:** SH-001, phối hợp002/003. **Đầu vào:** OQ-004/006/007/019, tương thích/basis/thứ tự/minimum/cap/quota/rounding và điều kiện khôi phục.

**Việc:** core một mã cấp đơn có tương thích giảm sản phẩm, giải thích lựa chọn khách; chốt cùng SKU/quota/snapshot. Full stacking FR-041 giữ bảng tổ hợp/thứ tự/phân bổ hoàn, chưa rule không áp bừa. **Trade-off:** core chưa đủ mọi chiến dịch, không bù tiền tay để né quota hoặc âm thầm bỏ mã. **Evidence:**400k→350k cap hoặc370k mã khác, không tự320k core; quota cuối, retry, hủy request/hoàn phần chưa tự khôi phục lượt. Đo tỷ lệ giải thích/lý do tranh lệch theo định nghĩa BO-007, chưa chứng minh tăng doanh số.

<a id="action-bpi-007"></a>
## BPI-007 — Hồ sơ đổi trả/hoàn

**Trace:** [GAP/BPI-007](GAP_ANALYSIS.md#bpi-007), PROC-009/010/011; FR-020/021/022/010; BO-001/008/009. **Owner:** SH-002, phối hợp005/004. **Đầu vào:** OQ-007/010/019, eligibility/quyền/hạn mức/phí/nguồn tiền và consent.

**Việc:** nhận cả từ chối, kiểm/phân loại hàng, dành size thay trước hứa, tiền hoàn theo khoản gốc−đã hoàn−nghĩa vụ đang xử lý. Hủy chắc trước giao ghi nhận/kiểm không áp dụng có nguồn, không nhận hàng trả giả. **Trade-off:** nhiều bước hơn auto-refund nhưng tránh hàng/tiền ảo; core020/022 giữ kiểm soát, workflow đổi021 đầy đủ sau core không bị bỏ. **Evidence:** hết size/khách không chọn, lỗi vẫn có thể đủ điều kiện hoàn, trần hai người cùng xét, nguồn thành công/ghi nội bộ bất định. Đo BO-008 kể cả từ chối/chờ theo định nghĩa, chưa phần trăm actual.

<a id="action-bpi-008"></a>
## BPI-008 — Một định nghĩa số quản trị

**Trace:** [GAP/BPI-008](GAP_ANALYSIS.md#bpi-008), PROC-005/010/013/014/015; FR-026/027/028/037/040, NFR-015; BO-004/005. **Owner:** SH-002, phối hợp005/001. **Đầu vào:** OQ-005/011/012/021, công thức/grain/filter/kỳ/timezone/cut-off/as-of/coverage.

**Việc:** tách giá trị hàng/gross/phí/net và khoản pending, aggregate đúng grain trước khi nối; dashboard ngày/tháng/năm/top SKU/export full scope dùng cùng số core. **Trade-off:** chart đẹp không sửa được định nghĩa sai; bản có giới hạn phải nhãn rõ, không giấu thiếu thành0. **Evidence:** D1/D3,350k−25k=325k, hoàn khác kỳ, nguồn muộn/duplicated event,2 dòng hàng×2 khoản thu không nhân tổng, file đúng quyền/văn bản an toàn. Đo KPI-005 công chủ động tổng hợp **và đối chiếu đúng**;6h→1h chưa được xác nhận.

<a id="action-bpi-009"></a>
## BPI-009 — Quyền và kiểm soát kiêm nhiệm

**Trace:** [GAP/BPI-009](GAP_ANALYSIS.md#bpi-009), xuyên001/006/010/011/012/013/014/015; FR-016/030, NFR-001/002/006; BO-002/009. **Owner:** SH-001, phối hợp002/009. **Đầu vào:** OQ-003/006/007, field×mốc×impact, ủy quyền và giới hạn thay người vắng.

**Việc:** phân quyền server theo vai trò/đối tượng/tác động, log từ chối/trước-sau/lý do; thiếu reviewer giữ chờ hoặc quyết định kiểm soát bù có căn cứ. **Trade-off:** quyền quá hẹp gây nghẽn, quá rộng phá kiểm soát; không dùng hai account cùng owner làm bằng chứng độc lập, không chốt hạn mức tùy ý. **Evidence:** truy dữ liệu/đổi giá/tồn/hoàn ngoài quyền, quyền vừa bị thu, tự duyệt và reviewer vắng; chỉ sau gate mới có product permission tests, chưa Passed bảo mật.

<a id="action-bpi-010"></a>
## BPI-010 — Tự phục vụ có đường hỗ trợ

**Trace:** [GAP/BPI-010](GAP_ANALYSIS.md#bpi-010), PROC-001…004 và tra đơn; FR-002/008/009/029/031, NFR-001/008/009/012; BO-002/003/006. **Owner:** SH-002, phối hợp003/005; BA/UX chuẩn bị thiết kế. **Đầu vào:** OQ-014/015/018/021, dữ liệu/định danh/thiết bị và phép đo.

**Việc:** website tiếng Việt/VNĐ/responsive, giá/tổng/trạng thái chờ rõ, loading/empty/error và keyboard/focus; trang chính sách FR-031 chỉ công bố điều kiện đã chốt. Wishlist034/review038/collection033 full scope vẫn giữ ở scope và UC phụ trợ sau này. **Trade-off:** thêm kênh tăng tải hỗ trợ, không hứa thay toàn bộ nhân viên. **Evidence:** thử tác vụ có phương pháp/coverage khi thiết kế đủ, lỗi kết nối/không biết đã gửi hay chưa; chưa conversion/adoption thật từ persona/role-play.

<a id="action-bpi-011"></a>
## BPI-011 — Đo/đối chứng và chuyển cách làm

**Trace:** [GAP/BPI-011](GAP_ANALYSIS.md#bpi-011), xuyên15 quy trình, nhất là004/014/015; TR-001…005; BO-001…006/009 theo phép đo. **Owner:** SH-002, phối hợp003/004/005, BA tổng hợp. **Đầu vào:** OQ-002/008/009/011/012/015/016/022 và nguồn đo sẵn có.

**Việc:** xác định tập request đủ kỳ kể cả thất bại, coverage/missing, thời gian active/wait/elapsed, kiểm tồn đầu và đào tạo/runbook theo vai. **Trade-off:** thu mẫu quá nặng tốn công và lệch về ca dễ; phân tầng quầy/social, giữ phản ví dụ/NONE/EASY. **Evidence:** kế hoạch đo [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md), đối chứng/biên bản/dataset khi thật sự có. Nếu chỉ portfolio thì ghi simulated/chưa đo;400 request/tháng và data demo không là actual, không tính ROI lại bằng số giả.

<a id="action-bpi-012"></a>
## BPI-012 — Chất lượng, recovery và điều kiện gate

**Trace:** [GAP/BPI-012](GAP_ANALYSIS.md#bpi-012), tất cả15 quy trình; NFR-001…015, TR-005; BO-001/002/003/005/009. **Owner nghiệp vụ:** SH-002/001, BA/TECH/QA thiết kế/kiểm theo phase. **Đầu vào:** OQ-021/022 về workload/RPO/RTO và các OQ quyền/giá/nguồn còn thiếu.

**Việc:** thiết kế ranh giới nhất quán/retry/recovery/mốc và tiêu chí hiệu năng/restore/UX có căn cứ; gate8 mới cho code. **Trade-off:** test đúng công cụ không tự chứng minh nghiệp vụ;30 BPMN qua XSD/Modeler chưa race/permission/backup/UAT. **Evidence:** fault injection đúng mốc sau khi có sản phẩm, thử quota/SKU cuối, unknown outcome, phục hồi dữ liệu/restore, xuất/mở file thật và kiểm theo workload đã chốt. Không tự điền ngưỡng hiệu năng hoặc tiêu tiền để lấy kết quả.

## Cách đo và chống báo cáo lợi ích sai

Nguồn chuẩn [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md) và [Assumptions](../../ASSUMPTIONS.md); các công thức/target giả định không đổi. Phải giữ denominator, nguồn/lý do loại, coverage và kỳ so sánh. KPI-001/002 có thể trùng cùng request nên không cộng số tránh lỗi thành lợi ích hai lần; KPI-003 loại chờ/ngoại lệ theo định nghĩa, KPI-005 cộng công nhiều người nếu cùng làm. Đơn ẩn danh không bị loại khỏi toàn bộ tổng bán chỉ để tăng tỷ lệ liên kết hồ sơ.

Chưa có actual/baseline thực địa/nhóm đối chứng, không ghi % cải thiện/ROI/giảm rủi ro từ số diagram/scenario, không đặt deadline hoặc effort mới giả đã được chấp nhận. Core400h×100k+20%=48 triệu là giả định core, WBS976–1580h trước dự phòng toàn phạm vi là cơ sở kế hoạch khác;12 BPI không xác nhận cả hai fit nhau.

## Bàn giao và điều kiện xem xét hoàn thành

Mỗi BPI cần trace BO→BR/FR nguồn→rule/UC/US/AC→screen/API→TC→implementation/test result khi đúng phase; đoạn chưa có ghi Planned, không phát sinh ID giả. “Đóng cải tiến” sau này cần policy đã thống nhất, triển khai có evidence, kiểm đạt và phép đo/giới hạn rõ; trạng thái tài liệu hiện tại không đủ đóng bất kỳ GAP/BPI/OQ.

bước 03.06 chỉ hoàn thành **hồ sơ phân tích**15 quy trình/12 GAP/12 BPI và kế hoạch này.24 OQ giữ8 partial/16 Open/0 Closed; wishlist/review/stacking/NCC/cảnh báo/dashboard/export và notification conditional không bị bỏ. Phần tiếp bước 04.01 khi được giao sẽ làm BRD/ID/MVP theo prompt15; chưa thực hiện trong tài liệu này, chưa gate8/code.
