# MODEVA — Workshop Notes (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-009 |
| Version / ngày soạn | 0.2 / 2026-12-19 |
| Phần | bước 02.04 |
| Trạng thái | Ba phiên role-play bằng văn bản, không tổ chức workshop người thật |
| Revision | 0.1: đối chiếu nguồn, phương án, sáu kết luận Proposed và action còn mở |

## Cách tổ chức mô phỏng

Mục đích là tìm lỗ hổng và hệ quả của khuyến nghị bước 02.03 qua các hiện vật bước 02.04. Người soạn đóng vai BA điều phối, owner/SH-001, quản lý/SH-002, bán hàng/SH-003, kho/SH-004, xử lý đơn/SH-005 và khách/SH-006 theo từng phiên. TECH là góc nhìn phân tích khả thi, không đại diện vendor, carrier hay gateway thật. Owner kiêm Admin/SH-009 vẫn một người. Không có lời mời, người tham dự thật, phiếu biểu quyết, thời lượng actual hoặc chữ ký.

Đầu vào chung: [survey/codebook](SURVEY_QUESTIONNAIRE.md), [báo cáo tính từ CSV](SURVEY_RESULTS.md), [bảy walkthrough](OBSERVATION_NOTES.md), [CFX](REQUIREMENT_CONFLICT_RESOLUTION.md), [candidate](CANDIDATE_SOURCE_MAP.md) và [OQ](OPEN_QUESTIONS_LOG.md). Ký hiệu WKS là phiên mô phỏng, WSD là kết luận làm việc **Proposed**, ACT-W là việc theo dõi, không trùng MTG/MD/ACT-M. Lời vai trò dưới đây là **lập luận được dựng**, không trích dẫn người thật hoặc sửa lời transcript cũ.

Trình tự mỗi phiên: đọc một hiện vật thường lệ/ngoại lệ → từng vai nêu mục tiêu và hệ quả bất lợi → so các lựa chọn → BA ghi hướng đề xuất và điều chưa đủ → xác định nguồn/điều kiện cần trước khi chốt. Không dùng số nguồn do cùng người soạn tạo làm bằng chứng đồng thuận độc lập.

<a id="wks-001"></a>
## WKS-001 — Lời hứa hàng, hủy và nghĩa trạng thái

**Vai trò mô phỏng:** BA, bán hàng, kho, ORD, quản lý, khách; owner xem xét ảnh hưởng chính sách. **Agenda:** chiếc cuối, chờ kết quả hủy, hàng quay về và tranh lệch giao nhận. **Hiện vật:** [OBS-003](OBSERVATION_NOTES.md#obs-003), [OBS-004](OBSERVATION_NOTES.md#obs-004), [OBS-007](OBSERVATION_NOTES.md#obs-007), [SVF-002](SURVEY_RESULTS.md#svf-002), [SVF-009](SURVEY_RESULTS.md#svf-009), CFX-001/002/005.

| Căng thẳng được dựng | Các lựa chọn được xem | Kết quả phân tích của BA |
|---|---|---|
| Bán hàng muốn trả lời nhanh; kho muốn tránh hai lời hứa; khách muốn biết chắc | Giữ khi xem/giỏ; giữ khi xác nhận hợp lệ; ưu tiên cố định kênh quầy | Giữ sớm dễ khóa hàng không mua, ưu tiên quầy làm social mất công bằng. Đề xuất cam kết chung ở mốc hợp lệ; phải có cách báo chưa đủ dữ liệu và hết hàng |
| ORD muốn đóng việc hủy; khách muốn chắc đã dừng giao; kho chưa nhận lại hàng | Đổi đơn sang hủy ngay; chờ và theo dõi yêu cầu; lấy lời báo của một bên làm kết quả cuối | Chọn hướng theo dõi yêu cầu/kết quả riêng. Chưa chặn được không được hứa đã hủy; không nhả hàng đang ngoài kho hoặc hoàn tiền sớm |
| Nguồn báo đã giao nhưng khách chưa nhận | Tin carrier tuyệt đối; tin khách tuyệt đối; kiểm tranh lệch có đầu mối/bằng chứng | Theo dõi việc kiểm, giữ các nguồn và thông báo đang xác minh; chưa tự sửa trạng thái/tiền để đóng việc |

<a id="wsd-001"></a>
**WSD-001 — Proposed:** tiếp tục CFX-001: dùng lượng có thể cam kết theo SKU dùng chung, không giữ chỉ vì xem/giỏ, không âm hoặc ưu tiên kênh tùy tiện. Bài tập chiếc cuối là tình huống cần đặc tả sau, chưa chứng minh kỹ thuật an toàn đồng thời. TTL, cách thu/nhả khi kết quả payment đến muộn còn thiếu. Liên quan CND-002/014/015/019, BO-001; OQ-001 Partially clarified — Proposed và OQ-019 Open, giữ nguyên.

<a id="wsd-002"></a>
**WSD-002 — Proposed:** tiếp tục CFX-002/005 và CND-021: đọc riêng yêu cầu hủy, tiến độ giao, hàng kiểm nhận và nghĩa vụ tiền; tác vụ chờ không tự trở thành trạng thái đơn mới. Không thay tám trạng thái đơn gốc trong prompt. Việc giải quyết tranh lệch cần quyền và căn cứ, không cam kết SLA carrier chưa có. BO-004/008/009; OQ-007/010/013 chưa đóng, OQ-020 Open.

**Điểm trái chiều được giữ:** 50/72 dòng survey không gặp thiếu biến thể; 6/17 yêu cầu hủy có kết quả CANCELLED_CONFIRMED, 5/17 PENDING_UNKNOWN, 4/17 NOT_STOPPED, 2/17 NO_RECALL. Không gọi 11/17 là “hủy thất bại” hoặc lấy 6/72 thiếu sau xác nhận làm tỷ lệ hủy MODEVA. Tốc độ thao tác quầy vẫn cần bảo vệ theo OBS-001, không để mọi ca thường lệ phải qua phê duyệt nhiều tầng.

<a id="wks-002"></a>
## WKS-002 — Giá rõ, đổi size và dùng lại dữ liệu khách

**Vai trò mô phỏng:** BA, owner, quản lý, bán hàng, ORD, kho, khách. **Agenda:** phương án ưu đãi, size theo mẫu, lựa chọn khi hết size đổi, nhận diện khách. **Hiện vật:** [OBS-002](OBSERVATION_NOTES.md#obs-002), [OBS-004](OBSERVATION_NOTES.md#obs-004), [OBS-005](OBSERVATION_NOTES.md#obs-005), [SVF-003](SURVEY_RESULTS.md#svf-003), [SVF-008](SURVEY_RESULTS.md#svf-008), [SVF-010](SURVEY_RESULTS.md#svf-010), CFX-003/004/005.

| Căng thẳng được dựng | Các lựa chọn được xem | Kết quả phân tích của BA |
|---|---|---|
| Owner muốn kiểm chi phí giảm; bán hàng cần giải thích mã khách mang tới | Cho cộng mọi mã; một mã cấp đơn có tương thích rõ; không có ưu đãi | Hướng core một mã theo CFX-004 có phạm vi dễ giải thích; vẫn phải mô tả tương thích cấp sản phẩm/đơn và full scope stacking sau này |
| Khách muốn đúng size; kho không có L để đổi | Hứa có hàng ngày mai; tự đổi màu; hỏi lựa chọn khác/chờ/hoàn có điều kiện | Không hứa tồn/ngày chưa có. Kiểm điều kiện, hiện trạng hàng trả và consent; xác nhận được SKU thay thế trước cam kết |
| Bán hàng muốn nhập nhanh; khách không muốn gắn nhầm hồ sơ | Gộp theo số/tên gần giống; bắt tạo account; tra có xác minh và xác nhận dữ liệu lần mua | Tránh gộp mù và bắt đăng ký chỉ để nhập nhanh. Tiêu chí định danh, trường được dùng lại và quyền xem còn phải đặc tả |

<a id="wsd-003"></a>
**WSD-003 — Proposed:** giữ tiền hàng/giảm/phí/tổng và căn cứ giá đã xác nhận; không dùng giá catalogue mới đè lịch sử. Ví dụ 400.000đ có mã A ra tiền hàng 350.000đ, mã B 370.000đ, không tự cộng thành 320.000đ trong core. Chưa chốt công thức phí/thuế/làm tròn và tác động hoàn. CND-004/005/006, BO-002/007/009; OQ-003/004 còn Partially clarified — Proposed. Không gọi ví dụ tính đúng là policy đã được phê duyệt.

<a id="wsd-004"></a>
**WSD-004 — Proposed:** thông tin size phải gắn đúng mẫu/nguồn, không coi nhãn M giống nhau giữa mọi mẫu. Đổi/trả có kiểm nhận và lựa chọn rõ; nhận diện khách có xác minh và xác nhận địa chỉ hiện tại. CND-007/009/018, BO-001/002/006/008/009; OQ-017/018 Open, OQ-007/010 còn Partially clarified — Proposed. Không tự đặt thời hạn đổi, miễn phí đổi hay bảo đảm vừa size.

**Điểm trái chiều được giữ:** SIZE_INFO đứng đầu fixture 17/72 nhưng không là ý kiến đa số hoặc Must tự động; STOCK_RELIABILITY và TOTAL_PRICE cùng 15/72. Ưu đãi có 21/31 EASY bên cạnh 9/31 UNCLEAR và 1/31 NO_RECALL. Đổi/trả có 9/16 NONE, 4/16 POLICY_UNCLEAR, 3/16 SIZE_UNAVAILABLE; WAITING_OUTCOME không xuất hiện trong CSV, dù là ngoại lệ hợp lý được dựng riêng. Không nói survey đã quan sát ngoại lệ đó.

<a id="wks-003"></a>
## WKS-003 — Phân quyền, đối soát và thiết kế cách đo

**Vai trò mô phỏng:** BA, quản lý, kho, ORD, bán hàng, owner/Admin; TECH góp góc nhìn yêu cầu. **Agenda:** ai được sửa/duyệt, nhận hàng lệch, báo cáo và chất lượng mẫu số. **Hiện vật:** [OBS-001](OBSERVATION_NOTES.md#obs-001), [OBS-002](OBSERVATION_NOTES.md#obs-002), [OBS-006](OBSERVATION_NOTES.md#obs-006), [OBS-007](OBSERVATION_NOTES.md#obs-007), [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md), CFX-003 và RACI.

| Căng thẳng được dựng | Các lựa chọn được xem | Kết quả phân tích của BA |
|---|---|---|
| Nhân viên cần sửa lỗi nhỏ; quản lý muốn kiểm thay đổi giá/SKU sau chốt | Khóa hết; cho sửa hết; kiểm theo field × stage × impact | Tiếp tục CFX-003, cân bằng ca thường lệ và tác động kho/tiền; quyền kiểm phía server/audit khi triển khai, không chỉ ẩn nút |
| Kho nhận lệch; người duyệt vắng | Copy lượng phiếu; dùng chung account; ghi thực tế/cách ly và việc chờ | Giữ chứng từ lệch, không bán phần lỗi; người tạo và duyệt độc lập khi policy yêu cầu. Owner kiêm Admin không đủ độc lập |
| Muốn KPI đẹp/đo nhanh; thiếu đơn không thành, giờ thực xảy ra và công theo bước | Chỉ đo đơn còn lại; điền giờ nhập làm giờ sự kiện; công khai coverage/missing và thu nguồn phù hợp | Tập yêu cầu đầy đủ và định nghĩa trước, không loại hồ sơ bất lợi; survey khách không thay nhật ký công/bảng đối soát |

<a id="wsd-005"></a>
**WSD-005 — Proposed:** tiếp tục mô hình sửa có kiểm soát và lịch sử trước/sau/lý do/tham chiếu. Hạn mức, người thay ca, việc owner tự tạo và kiểm soát bù phải có phương án minh bạch trước baseline. Không cấp quyền hoàn/điều chỉnh tồn chỉ vì cần thao tác nhanh. CND-004/010/015/019, BO-001/002/009; OQ-006/010 còn Partially clarified — Proposed. Chưa thực hiện kiểm quyền trên ứng dụng.

<a id="wsd-006"></a>
**WSD-006 — Proposed:** giữ baseline Phase 1 là assumption. Thiết kế thu tập valid request kể cả không thành đơn; phân biệt giờ công chủ động/chờ/elapsed; nguồn sự kiện khác giờ ghi; tiền hàng khác thu ròng/khác kỳ. Ví dụ 155 giây công ở OBS-002 không là actual; 350.000 − 25.000 = 325.000đ ở OBS-007 không là phương pháp ghi nhận doanh thu đã chốt. CND-001/011/012/013, BO-001…005; OQ-005/008/011/012 Open. Không có survey trực tiếp cho chất lượng báo cáo hoặc kiểm soát quyền, không bịa N cho các chủ đề đó.

**Giới hạn còn giữ:** chưa có người dùng thật thử thao tác, dữ liệu lỗi đầy đủ, nguồn giá/size có quyền sử dụng, báo cáo thực tế hoặc hợp đồng carrier/payment. Không hạ risk chỉ vì viết được quy trình. Chưa đủ để tuyên bố đạt BO hoặc qua Requirement Review Gate.

## Action theo dõi — chưa phải cam kết người thật

| Action ID | Việc cần làm / owner đề xuất | Điều kiện hoàn tất | Mốc / trạng thái |
|---|---|---|---|
| ACT-W01 | BA hợp nhất nguồn và tách candidate trùng, làm catalogue/phân loại/MoSCoW | Requirement có nguồn, giá trị/phụ thuộc và lý do; không tự coi lượt chọn survey là priority | bước 02.05 / Planned |
| ACT-W02 | BA với SH-002/004/005 mô hình hóa giữ/nhả, tiền đến muộn và nhánh kết quả chưa rõ; TECH kiểm khả thi | Bảng tình huống và tham số còn thiếu được quyết định/giữ mở rõ; kiểm kỹ thuật sau | Phase 4–6 / Planned |
| ACT-W03 | BA với SH-001/002/003/006 làm rõ ưu đãi/đổi trả và dữ liệu giá/size | Điều kiện, ngoại lệ, quyền, căn cứ và tác động hoàn có thể kiểm tra | Phase 4–5 / Planned |
| ACT-W04 | BA với SH-001/002/004 xác định ma trận sửa/duyệt và kiêm nhiệm | Field × mốc × tác động, hạn mức/ủy quyền/kiểm soát bù; không duyệt độc lập giả | Phase 4–6 / Planned |
| ACT-W05 | BA với SH-002/003/005 thiết kế lấy mẫu đo theo Success Metrics | Nguồn tập đầy đủ, cách lấy ca, missing, đồng hồ, cut-off và công thức; thực đo chỉ khi có môi trường/người được phép | Trước baseline/pilot thật / Planned |

Các action ghi ở đây là kế hoạch phát sinh từ mô phỏng; không báo Completed chỉ vì đã viết tên việc. Sáu WSD đều **Proposed**, không thay quyết định kinh doanh có thẩm quyền. Sau bước 02.04 vẫn 21 CND Draft/Unprioritized, 20 OQ (7 Partially clarified — Proposed, 13 Open, 0 Closed); bước 02.05 chưa thực hiện.

## Theo dõi sau bước 02.05 — không sửa kết luận workshop gốc

ACT-W01 hoàn thành **đầu ra catalogue/ưu tiên mô phỏng**: [catalogue](REQUIREMENTS_CATALOGUE.md), [MoSCoW](MOSCOW_PRIORITIZATION.md), mapping CND và OQ. Không dùng lượt chọn survey làm priority tự động, chưa có phê duyệt/capacity. ACT-W02…05 vẫn Planned; sáu WSD vẫn Proposed. Các số trạng thái “sau bước 02.04” phía trên giữ như snapshot; trạng thái OQ hiện hành xem sổ riêng (24 mục: 8 partial/16 Open).
