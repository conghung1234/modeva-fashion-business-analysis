# MODEVA — Success Metrics & KPI

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-015 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Kế hoạch đo đề xuất; không có actual kinh doanh hoặc kết quả test sản phẩm |
| Revision | 0.1: công thức, nguồn, cohort, người kiểm và xử lý dữ liệu thiếu |

## Phân biệt mục tiêu và bằng chứng

[Business Objectives](BUSINESS_OBJECTIVES.md) là nguồn target BO duy nhất. KPI dưới đây vận hành hóa mục tiêu, **không thay target**. Baseline 4%, 8%, 12 phút, 6 giờ là ASM-B06…09 chưa đo; các baseline khác giữ Chưa đo. Không lấy target làm actual hoặc gọi baseline chưa biết là 0%.

T0 là ngày pilot thật có giám sát sau kiểm thử và kiểm kê mở đầu, chưa được ấn định. Baseline thật dự kiến lấy bốn tuần trước T0; kỳ sau lấy cửa sổ 30 ngày `[T0+60 ngày, T0+90 ngày)` và chốt ở T0+90, trừ chỉ số ghi rõ pre-pilot hoặc kỳ chốt tháng thứ ba. Dùng giờ địa phương Việt Nam (UTC+07:00) cho cut-off, lưu timestamp có timezone để không lệch ngày. Hai kỳ có độ dài/khối lượng khác phải báo số đếm và cơ cấu kênh, không ép baseline bốn tuần thành 400 yêu cầu.

400 yêu cầu/tháng và 16/32 trường hợp trong tài liệu khởi tạo chỉ minh họa kịch bản. Dự án portfolio không có cửa hàng thật: **toàn bộ Actual KPI kinh doanh hiện là Chưa đo**, kết quả test sản phẩm là **Not Run**. Được kiểm phép tính ví dụ không có nghĩa đã kiểm chứng BO.

## Công thức, mẫu số và target

Request ID là mã tiếp nhận một ý định mua hợp lệ, khác Order ID; một request có thể thất bại trước tạo đơn. Nguồn dữ liệu bên dưới là đề xuất để đặc tả ở phase sau, chưa phải bảng database/API đã triển khai.

| ID | BO / loại | Công thức và phạm vi đếm | Baseline → target | Cửa sổ / nhịp xem | Nguồn dự kiến và owner đo/kiểm |
|---|---|---|---|---|---|
| KPI-001 | BO-001 / vận hành | Request đã được shop nhận rồi từ chối/hủy do thiếu đúng SKU / tất cả request hợp lệ tiếp nhận trong kỳ × 100%; mỗi request một lần | 4% giả định → ≤1% | Cohort theo lúc tiếp nhận, rà hằng tuần và chốt T0+90 | DS-001 + biến động tồn/lý do thất bại; ORD/SAL ghi, MGR kiểm |
| KPI-002 | BO-002 / chất lượng dữ liệu | Request có ≥1 lỗi do nhập liệu cần sửa sau tiếp nhận / tất cả request hợp lệ kỳ × 100%; không cộng số lần sửa | 8% giả định → ≤2% | Cùng cohort KPI-001; rà tuần | DS-001 + lịch sử field/lý do sửa; MGR phân loại nguyên nhân, BA rà mẫu |
| KPI-003 | BO-003 / năng lực thao tác | Tổng phút thao tác chủ động trong mẫu / số request hợp lệ có quan sát đầy đủ; loại chờ khách/đóng gói/vận chuyển/ngoại lệ-hủy | 12 phút giả định → ≤8 phút | Đo mẫu trước/sau cùng phân tầng quầy/online; chốt T0+90 | DS-002; BA quan sát, MGR kiểm cách chọn mẫu và thời gian bị loại |
| KPI-004 | BO-004 / cập nhật trạng thái | Số mốc nội bộ được ghi với `recorded_at − occurred_at ≤15 phút` / tất cả mốc nội bộ phải ghi trong kỳ × 100%; không chỉ đếm mốc đã có log | Chưa đo → ≥95% | Theo thời điểm sự kiện xác nhận/đóng gói/bàn giao/hủy; rà ngày/tuần | DS-003 đối chiếu sổ vận hành; ORD/WH ghi, MGR kiểm; không gồm sự kiện carrier mock ngoài shop kiểm soát |
| KPI-005 | BO-005 / báo cáo | Tổng giờ công chủ động để tổng hợp và đối chiếu báo cáo quản trị tháng; ghi cả thời gian nhiều người nếu cùng làm | 6 giờ giả định → ≤1 giờ/kỳ | Kỳ chốt tháng thứ ba sau T0; rà từng kỳ tháng | DS-004; ORD chuẩn bị, MGR đối chiếu, OWN nhận số; kiểm số đúng là điều kiện đi kèm |
| KPI-006 | BO-006 / dữ liệu khách | Đơn mới có định danh đủ được gắn **đúng** hồ sơ / tổng đơn mới có định danh đủ trong kỳ × 100%; cần rà đúng người, không chỉ FK khác null | Chưa đo → ≥95% | Cohort theo lúc tạo đơn; rà tuần, chốt T0+90 | DS-005 + DS-001; MGR rà mẫu và trường hợp trùng; không tự gộp người dùng chung số điện thoại |
| KPI-007 | BO-007 / xác minh phần mềm | Case voucher ưu tiên Passed / toàn bộ case voucher ưu tiên đã baseline × 100%; Failed/Blocked/Not Run vẫn nằm mẫu số | Chưa có hệ thống → 100% | Trước pilot và regression khi đổi rule | DS-006: expected từ AC/decision table độc lập trước chạy; TECH thực thi, BA review |
| KPI-008 | BO-008 / kiểm soát đổi-trả | Hồ sơ đổi/trả có đơn gốc và kết quả/ quyết định kiểm nhận đầy đủ trước tác động kho/tiền / mọi yêu cầu đổi/trả tiếp nhận trong kỳ × 100% | Chưa đo → 100% | Cohort theo tiếp nhận đổi/trả; rà pending hằng ngày, snapshot chốt T0+90 | DS-007; ORD nhận, WH kiểm, MGR rà; cả từ chối/đang chờ trong mẫu số |
| KPI-009 | BO-009 / quyền server | Nhóm thao tác nhạy cảm đã có đủ allow/deny tests server đạt / tất cả nhóm nhạy cảm baseline × 100% | Chưa có hệ thống → 100% | Trước pilot, khi đổi role/permission hoặc thêm chức năng nhạy cảm | DS-006 + ma trận permission; TECH chạy, BA đối chiếu phạm vi, MGR tham vấn nghiệp vụ |
| KPI-010 | BO-009 / audit | Nhóm thao tác nhạy cảm đạt checks audit cho hành động hợp lệ và bị từ chối / tất cả nhóm nhạy cảm baseline × 100% | Chưa có hệ thống → 100% | Cùng KPI-009 | DS-006 + log an toàn; TECH chạy/kiểm, BA review; không log mật khẩu/token/chi tiết nhạy cảm không cần |

SAL/WH/ORD/MGR/OWN theo [RACI](RACI_MATRIX.md). Người soạn và kiểm trong portfolio có thể cùng người; các vai trò không tạo ra đánh giá độc lập thật. Test evidence phải lưu command, dữ liệu đầu vào, expected, actual, thời điểm và version môi trường khi được thực thi sau này.

## Quy tắc đếm và chất lượng dữ liệu

1. Mỗi ý định mua có một Request ID; khách nhắn lại cùng ý định hoặc gửi lại form không thành request mới để làm loãng tỷ lệ lỗi. Cách nhận diện/dedup cần elicitation, chưa giả đã có thuật toán nhận diện khách hoàn hảo. Giữ trường kênh và dấu vết hợp nhất.
2. Mẫu KPI-001/002 gồm request thất bại trước Order ID. Từ chối vì khách đổi ý/không nhận hàng tách lý do; một request có thể xuất hiện ở cả hai tử số nên không cộng hai tỷ lệ thành tổng lỗi. Request cohort cũ phát hiện lỗi muộn phải bổ sung/restate kỳ có version, không giấu sang kỳ mới.
3. KPI-003: lấy mẫu có cả quầy/online, giờ thường/bận và hai đại diện bán hàng; số mẫu/chọn mẫu chốt sau elicitation. Báo n theo kênh, thời gian bị loại và coverage; không chọn chỉ người thao tác nhanh. Nếu thay tỷ trọng kênh, so riêng từng kênh hoặc chuẩn hóa cùng tỷ trọng. Tiết kiệm năng lực không tự suy thành giảm biên chế/chi tiền.
4. KPI-004 cần timestamp sự kiện được ghi đối chứng (ví dụ phiếu bàn giao hoặc log thao tác nguồn) và timestamp hệ thống nhận. Không lấy cùng một timestamp do người dùng tự điền làm cả hai. Mốc bị thiếu log vẫn phải nằm mẫu số nếu có evidence nguồn. Nếu không biết tổng mốc bắt buộc, báo Chưa đo được + coverage, không chỉ chia trên log còn lại. Hiệu âm là lỗi thời gian cần điều tra, không tính đạt.
5. KPI-005 chỉ tính hoàn thành khi tổng quản trị đối chiếu đúng fixture/nguồn độc lập; tạo dashboard nhanh nhưng sai số không đạt BO-005. Đây không phải đóng sổ kế toán hoặc báo cáo pháp định.
6. KPI-006 loại đơn quầy cố ý ẩn danh khỏi mẫu đủ định danh nhưng báo số đơn bị loại/tổng đơn; không cải thiện tỷ lệ bằng bỏ các trường hợp khó. Không coi số điện thoại dùng chung là cùng khách mặc định.
7. KPI-008: hồ sơ đang chờ chưa đủ kết quả không vào tử số, vẫn vào mẫu số; báo pending theo tuổi, không tự đóng để đủ 100%. Từ chối trước nhận hàng phải có quyết định và lý do “kiểm nhận vật lý không áp dụng”, không tạo chứng từ kiểm hàng giả. Hàng đã nhận phải có kết quả thực sự trước cộng kho/hoàn tiền; kiểm thêm mọi giao dịch kho/tiền để phát hiện xử lý không có hồ sơ. Snapshot chưa đủ 100% vì pending không được tự ghi đạt; khi hoàn tất theo dõi cohort thì lưu lần chốt sau, giữ bản trước.
8. KPI-009/010 baseline nhóm gồm sửa đơn/giá, điều chỉnh kho, voucher, đổi/trả/hoàn tiền, phân quyền; tách chi tiết qua permission/rule ở Phase 4. Một nhóm chỉ đạt nếu mọi test bắt buộc của nhóm có bằng chứng đúng, không lấy một endpoint đại diện cho tất cả. Đủ permission mà thiếu audit thì BO-009 chưa đạt.
9. Mẫu số bằng 0: **N/A — chưa có mẫu**, không 0%/100% hoặc tự Passed. Thiếu trường bắt buộc: báo số thiếu và trạng thái chất lượng dữ liệu; không điền target thay thế. Dữ liệu demo được ghi Simulation/Fixture, không vào actual pilot.

## Hợp đồng dữ liệu đo lường đề xuất

| ID | Tập dữ liệu dự kiến | Trường tối thiểu / đối chiếu |
|---|---|---|
| DS-001 | Sổ tiếp nhận + đơn/lý do sửa-hủy | Request ID, kênh, thời điểm nhận, hợp lệ/loại trừ có lý do, Order ID nếu có, SKU, lý do thất bại/sửa, actor và revision; không chỉ lấy order thành công |
| DS-002 | Nhật ký quan sát thời gian | Request ID giả danh, loại kênh/ca, bắt đầu/kết thúc đoạn thao tác, thời gian chờ và bước loại; quan sát không làm lộ thông tin khách |
| DS-003 | Nguồn sự kiện và log hệ thống | Event ID, loại mốc, nguồn đối chứng, occurred_at, recorded_at, actor; expected events thiếu log phải truy được |
| DS-004 | Hồ sơ chốt báo cáo | Kỳ, người/bước, phút công, bảng đối chiếu đơn/payment/refund và version công thức; không coi ảnh dashboard là chứng minh số đúng |
| DS-005 | Kiểm liên kết hồ sơ khách | Order ID, tiêu chí đủ định danh, hồ sơ liên kết, kết luận đúng/sai và căn cứ đã bảo vệ dữ liệu |
| DS-006 | Baseline AC/TC và kết quả run | Rule/AC/TC ID, expected, input, version, trạng thái run, actual và evidence; giữ Not Run/Blocked trong mẫu số coverage |
| DS-007 | Sổ đổi/trả và tác động kho/tiền | Request ID đổi/trả, đơn gốc, thời điểm nhận, kiểm nhận/kết quả/lý do không áp dụng, quyết định, inventory/refund references và timestamp |

## Ví dụ kiểm công thức — hoàn toàn giả lập

| KPI | Input ví dụ | Kết quả cần tính / diễn giải |
|---|---|---|
| KPI-001 | 16/400, rồi 4/400 | 4%, rồi 1%; giảm 3 **điểm phần trăm**, không gọi giảm 3% tương đối |
| KPI-002 | 32/400, rồi 8/400 | 8%, rồi 2%; không cộng với KPI-001 vì giao nhau |
| KPI-003 | 4.800 phút/400, rồi 3.200/400 | 12 và 8 phút; 1.600 phút = 26,6667 giờ năng lực, không tự là tiền mặt |
| KPI-004 | 95 mốc đạt/100 mốc nguồn | 95%; nếu không biết có bao nhiêu mốc nguồn thì chưa tính được |
| KPI-005 | 360 phút, rồi 60 phút | 6 và 1 giờ; số báo cáo vẫn phải khớp |
| KPI-006 | 190 đơn đúng/200 đơn đủ định danh | 95%; phải báo thêm các đơn ngoài mẫu |
| KPI-007 | 12 case baseline, 10 Passed + 1 Failed + 1 Not Run | 83,3333%, chưa đạt 100%; không bỏ Not Run để chia 11 |
| KPI-008 | 20 yêu cầu, 18 đủ liên kết/kết quả đúng thời điểm, 2 pending | 90%, chưa đạt; không loại pending |
| KPI-009/010 | 6/6 nhóm đạt quyền, chỉ 5/6 nhóm đạt audit | 100% và 83,3333%; BO-009 chưa đạt |

## Tiêu chí thành công của portfolio khác KPI kinh doanh

Gate Phase 1: đủ 18 loại nội dung, giả định/nguồn rõ và nhất quán. Gate Phase 8: yêu cầu/thiết kế/RTM đạt checklist trước code. Gate sản phẩm: baseline được triển khai và kiểm chứng bằng test/bằng chứng; lỗi còn lại ghi đúng. Gate bàn giao: file xuất/diagram/hướng dẫn mở/chạy được. Đây là tiêu chí chất lượng dự án, không được thay bằng một con số “đạt 100% BO” khi không có pilot thật.
