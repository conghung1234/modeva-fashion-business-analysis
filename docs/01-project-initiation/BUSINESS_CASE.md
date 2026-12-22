# MODEVA — Business Case

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-004 |
| Version / ngày | 0.4 / 2026-12-19 |
| Trạng thái | Đề xuất mô phỏng, chưa phải quyết định đầu tư hoặc báo giá |
| Revision | 0.1: phương án, mô hình core và độ nhạy; 0.2: liên kết WBS/Feasibility bước 01.03, giữ nguyên mô hình kinh tế core chưa kiểm chứng; 0.3: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.4: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Cơ hội và phạm vi quyết định

Ở quy mô giả định một cửa hàng, 240 SKU và 400 yêu cầu mua/tháng, vấn đề cần giải quyết là khả năng tin cậy dữ liệu và kiểm soát vận hành, không phải khả năng chịu tải lớn. [PB-001 đến PB-009](PROBLEM_STATEMENT.md) liên kết với [BO-001 đến BO-009](BUSINESS_OBJECTIVES.md). Chi tiết baseline, mức giá và chi phí quy đổi ở [ASM-B01 đến ASM-B14](../../ASSUMPTIONS.md) đều chưa có dữ liệu doanh nghiệp xác minh.

Quyết định khởi tạo cần trả lời hai câu khác nhau: cửa hàng giả định có nên thay cách vận hành không, và portfolio nên xây hiện vật gì để chứng minh năng lực BA. Không dùng giá trị học tập thay thế bằng chứng hoàn vốn của cửa hàng.

## Các phương án

| Phương án | Nội dung | Lợi thế | Hạn chế / rủi ro | Khuyến nghị |
|---|---|---|---|---|
| A — Giữ cách cũ | Excel và tin nhắn, bổ sung biểu mẫu và quy ước xử lý | Ít thay đổi công cụ; có thể chuẩn hóa nhanh | Vẫn phải phối hợp giữ hàng và đối chiếu thủ công; phụ thuộc ca trực | Là đối chứng và biện pháp tạm thời; không đủ để chứng minh kiểm soát đồng thời bằng hệ thống |
| B — Phần mềm bán lẻ có sẵn | Khảo sát giải pháp có SKU, tồn chung, POS, website, phân quyền; thử kịch bản nghiệp vụ trên môi trường demo của vendor | Có thể giảm công xây mới và vận hành, nếu đáp ứng đúng nghiệp vụ | Cần fit-gap, báo giá đầy đủ, đánh giá export dữ liệu, tích hợp, quota và hỗ trợ; chưa có đánh giá vendor thật | **Ưu tiên khảo sát trước nếu là cửa hàng thật**; chưa kết luận vendor nào phù hợp hoặc rẻ hơn |
| C — Xây riêng toàn bộ ngay | Phát triển trọn danh sách chức năng trước pilot | Chủ động điều chỉnh quy tắc và trải nghiệm | Rủi ro phạm vi, chậm học từ người dùng, gánh bảo trì cao; thiếu căn cứ ở quy mô nhỏ | Không đề xuất triển khai big-bang |
| D — Xây riêng tăng dần cho portfolio | Phân tích đầy đủ, làm core MVP rồi hoàn thiện các yêu cầu và CR theo từng phần | Quan sát được traceability, quyết định thiết kế, kiểm thử, quản lý thay đổi; kiểm soát điểm dừng | Có chi phí cơ hội, cần tự bảo trì; giá trị học tập không chứng minh lợi ích kinh doanh | **Chọn cho dự án mô phỏng**, có gate và công bố giới hạn |

So sánh là định tính, chưa dùng bảng điểm giả chính xác khi chưa có trọng số từ stakeholder và báo giá. Nếu triển khai thật, điều kiện chọn D thay B phải là fit-gap có giá trị đo được vượt chi phí sở hữu bổ sung. Không dùng giá SaaS hoặc lương thị trường chưa khảo sát làm bằng chứng.

## Tính lợi ích cơ sở — toàn bộ là giả định

Đơn vị bảng: VNĐ/tháng; số liệu làm tròn cuối phép tính. Không phải doanh thu hoặc tiết kiệm đã đo.

| Thành phần | Cách tính theo giả định | Giá trị kỳ vọng ở mức hoạt động ổn định |
|---|---|---:|
| Năng lực tiếp nhận được giải phóng | 400 × (12 − 8) / 60 = 26,6667 giờ | Chưa quy đổi tiền riêng ở hàng này |
| Năng lực báo cáo được giải phóng | 6 − 1 = 5 giờ | Chưa quy đổi tiền riêng ở hàng này |
| Tổng giá trị giờ công quy đổi | (26,6667 + 5) × 35.000 | 1.108.333 |
| Giao dịch tránh hủy do thiếu hàng | 400 × (4% − 1%) = 12 giao dịch; giả định cả 12 đều hoàn tất | Không tính trực tiếp như lợi nhuận |
| Tiền hàng cơ hội phục hồi | 12 × 450.000 | 5.400.000; chỉ để diễn giải quy mô, không cộng vào lợi ích lần nữa |
| Đóng góp từ giao dịch phục hồi | 5.400.000 × 40% biên đóng góp | 2.160.000 |
| Tổng giá trị kinh tế quy đổi | 1.108.333 + 2.160.000 | 3.268.333 |
| Vận hành tăng thêm | 400.000 hạ tầng + 600.000 hỗ trợ quy đổi (ASM-B12) | 1.000.000 |
| Giá trị ròng quy đổi ổn định | 3.268.333 − 1.000.000 | 2.268.333 |

Giá trị 180.000.000 = 400 × 450.000 chỉ là tổng tiền hàng của nhu cầu hợp lệ trong mô hình trước thất bại; **không phải doanh thu thuần của MODEVA**. 400 yêu cầu có thể chưa thành 400 đơn và có hủy/hoàn.

Không định giá riêng giảm lỗi nhập liệu để tránh trùng với giờ tiếp nhận. Giờ tiếp nhận loại thời gian xử lý hủy/ngoại lệ; phần đóng góp chỉ tính giao dịch tăng thêm không thay thế doanh số khác (ASM-B13). Chưa định lượng lòng tin, kiểm soát gian lận hay khả năng quyết định nhập hàng; không cộng các lợi ích khó chứng minh này vào mô hình.

Giờ công được giải phóng chỉ tạo năng lực, chưa tự làm giảm chi phí lương hoặc phát sinh tiền mặt. Nếu nhân viên vẫn được trả như cũ, phần 1.108.333 không được báo cáo là tiền tiết kiệm thực nhận. Biên đóng góp 40% đã giả định loại chi phí biến đổi như giá vốn, giảm giá và chi phí phục vụ tăng thêm; chưa phải lợi nhuận ròng sau mọi chi phí cửa hàng.

## Chi phí và phạm vi ước lượng

Ước lượng sơ bộ **chỉ cho core pilot** của [Scope](PROJECT_SCOPE.md), không bao gồm trọn bộ tính năng mở rộng, 76 lượt hoặc toàn bộ tài liệu portfolio. Đây là mô hình khởi tạo bước 01.01 trước WBS; bước 01.03 đã bổ sung [WBS toàn scope](WBS.md) và [Feasibility](FEASIBILITY_ANALYSIS.md), nhưng chưa có thiết kế/phân bổ core bottom-up để cam kết effort riêng core. Giữ mô hình bên dưới làm tham chiếu lịch sử, không coi là tổng dự toán full scope. Đơn giá 100.000 VNĐ/giờ là giá trị quy đổi công sức nội bộ cho bài tập, không phải đơn giá thuê ngoài được khảo sát.

| Nhóm công việc | Giờ giả định | Chi phí quy đổi |
|---|---:|---:|
| Phân tích và chuẩn bị dữ liệu core | 60 | 6.000.000 |
| Thiết kế core | 40 | 4.000.000 |
| Phát triển core | 200 | 20.000.000 |
| Kiểm thử core | 60 | 6.000.000 |
| Setup, hướng dẫn và chuyển giao core | 40 | 4.000.000 |
| Tổng nền | 400 | 40.000.000 |
| Dự phòng giả định 20% | Không phải giờ đã tiêu | 8.000.000 |
| Tổng khởi tạo quy đổi core | Chưa phải ngân sách được duyệt | **48.000.000** |

Toàn bộ phạm vi mở rộng phải ước lượng riêng sau backlog và thiết kế, rồi cập nhật mô hình trước khi quyết định đầu tư thật. Bộ demo không xử lý tiền thật; triển khai public, tích hợp thật, thuế, pháp lý, thiết bị và công di chuyển dữ liệu phức tạp ngoài core chưa được coi là đã tính đủ.

## Độ nhạy và khả năng hoàn vốn

Các trường hợp là phép thử giả định, không phải xác suất hoặc dự báo. Dùng cùng AOV 450.000, biên 40%, giờ công 35.000 và vận hành 1.000.000/tháng để thấy ảnh hưởng từng tham số. Thực tế vận hành có thể tăng theo khối lượng.

| Kịch bản | Yêu cầu/tháng | Giảm lỗi thiếu hàng | Phút tiếp nhận tiết kiệm/yêu cầu | Giờ báo cáo tiết kiệm | Tổng lợi ích quy đổi | Ròng quy đổi/tháng |
|---|---:|---:|---:|---:|---:|---:|
| Thận trọng | 200 | 1 điểm phần trăm | 2 | 2 | 663.333 | −336.667 |
| Cơ sở | 400 | 3 điểm phần trăm | 4 | 5 | 3.268.333 | 2.268.333 |
| Thuận lợi để kiểm độ nhạy | 600 | 4 điểm phần trăm | 5 | 5 | 6.245.000 | 5.245.000 |

Hoàn vốn đơn giản theo **giá trị quy đổi ổn định**, chưa gồm giai đoạn làm quen: 48.000.000 / 2.268.333 ≈ 21,16 tháng ở cơ sở; trường hợp thận trọng không có điểm hoàn vốn theo dòng giá trị đang âm. Nếu bỏ giá trị giờ công vì không giảm chi trả, phần đóng góp còn lại sau vận hành là 2.160.000 − 1.000.000 = 1.160.000, tương ứng khoảng 41,38 tháng; vẫn phụ thuộc việc thật sự phục hồi 12 giao dịch.

Giả định ba tháng đầu **không ghi nhận lợi ích** nhưng vẫn có chi phí vận hành; chín tháng còn lại đạt cơ sở: 9 × 3.268.333 − 12 × 1.000.000 = 17.415.000 giá trị quy đổi năm đầu trước chi phí khởi tạo, còn −30.585.000 sau 48.000.000 khởi tạo. Đây không phải báo cáo lợi nhuận, không có chiết khấu hoặc cam kết hoàn vốn. Kết luận: dữ liệu hiện tại **không chứng minh xây riêng là khoản đầu tư vượt trội**.

## Rủi ro quan trọng và điều kiện tiếp tục

| Rủi ro ứng viên | Hệ quả | Kiểm soát / bằng chứng cần có |
|---|---|---|
| Nhân viên tiếp tục ghi ngoài hệ thống | Tồn chung không đầy đủ, BO-001 sai lệch | Có bước tiếp nhận tập trung, kiểm kê mở đầu và rà đối chiếu theo ca |
| Dữ liệu gốc thiếu hoặc không đúng SKU | Tự động hóa sai nhanh hơn | Chuẩn hóa catalogue, kiểm đếm và xác nhận dữ liệu trước pilot |
| Mô hình lợi ích quá lạc quan | Lựa chọn phương án sai | Đo baseline, theo dõi thời gian thật và tỷ lệ phục hồi, chạy sensitivity |
| Tự làm vượt năng lực bảo trì | Tính năng chưa ổn định hoặc tốn thời gian | Phạm vi core rõ, gate, kiểm thử và kế hoạch khôi phục; xem xét lại phương án B |
| Đồng thời online/quầy và yêu cầu lặp | Bán vượt tồn hoặc tạo đơn/thanh toán lặp | Invariant và transaction/idempotency phải được đặc tả và kiểm thử ở phase tương ứng |
| COD/hoàn tiền không đối soát | Lệch tiền và chỉ số quản trị | Tách đơn–thanh toán–giao hàng, lưu liên kết và báo cáo đối chiếu |

Đây là phân tích rủi ro trong Business Case; Risk Register, owner và lịch xử lý chi tiết thuộc bước 01.03. Không lập sẵn xác suất “thực đo” cho những rủi ro chưa có dữ liệu.

## Kết luận đề xuất và cách trình bày

Tiếp tục phương án D cho mục tiêu học tập với phạm vi tăng dần, không cam kết doanh thu. Với cửa hàng thật, cần khảo sát phương án B, xác minh số liệu và khả năng vận hành trước quyết định xây riêng. Gate trước phát triển cần phân tích/thiết kế đầy đủ, không chỉ Business Case này.

Khi phỏng vấn: “Tôi không khẳng định giải pháp tự xây tốt nhất cho cửa hàng nhỏ. Tôi tách business value khỏi learning value, dùng 400 yêu cầu/tháng làm kịch bản, không gọi giờ công giải phóng là tiền mặt, và chỉ ra cả trường hợp dự án không hoàn vốn.”
