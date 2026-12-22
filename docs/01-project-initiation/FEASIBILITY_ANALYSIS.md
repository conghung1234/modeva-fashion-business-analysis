# MODEVA — Feasibility Analysis

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-017 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Đánh giá sơ bộ có điều kiện cho portfolio; không phải phê duyệt đầu tư/production |
| Revision | 0.1: khả thi kỹ thuật, kinh tế, vận hành, lịch và điều kiện kiểm chứng; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Câu hỏi quyết định

Tiếp tục **phân tích dự án học tập** có hợp lý không, và bằng chứng nào cần trước phát triển/triển khai? Không dùng việc Git push thành công để kết luận toàn sản phẩm khả thi. Nguồn đánh giá: Business Case, Scope, WBS/Timeline, Stakeholder/RACI, [Risk Register](RISK_REGISTER.md), [Assumptions & Constraints](ASSUMPTIONS_CONSTRAINTS.md) và kiểm tra môi trường đã ghi nhận.

Đầu vào vẫn là tình huống mô phỏng, không có nhu cầu/doanh thu/dữ liệu nhân sự đã xác minh từ doanh nghiệp. Không chấm điểm tổng hợp “8/10 khả thi” khi chưa có trọng số và evidence phù hợp.

## Đánh giá theo góc nhìn

| Góc nhìn | Bằng chứng đang có | Khoảng trống / rủi ro | Kết luận hiện tại và điều kiện tiếp tục |
|---|---|---|---|
| Business fit | Chín PB/BO, core/full scope, bốn phương án và trade-off | Chưa elicitation, chưa đánh giá vendor; các pain point chi tiết và target còn giả định | Đủ cơ sở học tập để sang elicitation; chưa đủ nói cửa hàng thật nên tự xây |
| Kỹ thuật | Git, Node/Python đã được kiểm ở lượt đầu; yêu cầu ưu tiên stack quan hệ/full-stack; quy mô một điểm tồn không cần giả định kiến trúc đa dịch vụ | DB/container chưa sẵn sàng được xác minh lại; phiên bản tương thích, concurrency, payment/refund, phân quyền và export chưa triển khai | Có hướng thiết kế để kiểm chứng, **chưa được coi Technical Ready**; trước code phải gate Phase 8, trước chạy DB cần sửa môi trường nếu còn lỗi |
| Kinh tế | Mô hình core giả định, sensitivity và phân biệt công sức với tiền mặt | Chưa báo giá, chưa actual, chưa ngân sách; full scope lớn hơn nhiều; lợi ích tránh hủy là giả định mạnh | Không đủ bằng chứng ROI thương mại. Chỉ tiếp tục portfolio nếu chấp nhận công sức học tập, không tự mua dịch vụ |
| Vận hành | Owner + năm nhân viên giả định; RACI tách bước, có kiểm soát kiêm nhiệm và người thay | Chưa quan sát ca, kỹ năng thực, tải duyệt, khả năng ngừng ghi ngoài; owner/Admin không độc lập | Khả thi có điều kiện theo mô phỏng; cần walkthrough, prototype tasks và Simulated UAT, không gọi adoption đã xác nhận |
| Tiến độ/nguồn lực | WBS 19 gói, effort khoảng và sensitivity 10/20/30 giờ | Công suất người dùng chưa xác nhận; đủ toàn scope có thể vượt nhu cầu portfolio Intern; chờ lượt/quyền chưa tính | Không có ngày cam kết. Tiếp tục từng phần, re-estimate ở gate; không hứa hoàn tất toàn dự án trong vài tuần |
| Dữ liệu | Kịch bản 60 mẫu/~240 SKU, 400 yêu cầu/tháng, dữ liệu demo có chỉ tiêu | Chưa có catalogue/ảnh/seed/khách thật hoặc data contract hiện thực; sample demo không đại diện baseline | Dùng dữ liệu giả có nhãn và nguồn asset; trước seed/test phải đối soát, trước KPI thật phải có dữ liệu độc lập |
| An toàn dữ liệu và quyền sử dụng | Repo có gitignore, quy định không secret/PII, mock/không tiền thật, yêu cầu asset credits | Chưa có ứng dụng hoặc đánh giá kiểm soát thật; quyền ảnh/điều khoản dịch vụ phụ thuộc tài nguyên sẽ dùng | Chỉ kết luận giới hạn học tập hiện tại. Không coi tài liệu là chứng nhận pháp lý/bảo mật; xác minh nguồn/quyền và điều kiện cụ thể trước công bố tài nguyên hoặc production |
| Bàn giao/vận hành dài hạn | Có kế hoạch Docker/CI/hướng dẫn/runbook/bộ xuất | Chưa chạy từ máy sạch, chưa backup/restore, chưa xác nhận quyền deploy hay người hỗ trợ thật | Chưa sẵn sàng vận hành; Phase 13/15/17 phải thực thi kiểm tra tương ứng, ghi Blocked nếu thiếu |

## Hòa giải core Business Case với WBS đầy đủ

[Business Case](BUSINESS_CASE.md) giữ mô hình ban đầu: core 400 giờ × 100.000 VNĐ, dự phòng 20% = 48 triệu giá trị công sức; lợi ích quy đổi cơ sở ròng khoảng 2.268.333/tháng. Chưa đo hoặc cam kết. WBS lần này bao phủ cả phân tích sâu, thiết kế, phần mở rộng, hồ sơ kiểm thử, CR, bàn giao, bộ xuất và tài liệu tuyển dụng, nên không thể dùng 400 giờ đại diện cho toàn bộ.

Để minh họa quy mô chi phí cơ hội, nếu **chỉ dùng cùng đơn giá nội bộ giả định** 100.000 VNĐ/giờ: 976–1.580 giờ = 97,6–158 triệu trước dự phòng; cộng một lần 20% = **117,12–189,6 triệu VNĐ quy đổi**. Đây không phải tiền sẽ chi, báo giá thị trường hoặc ngân sách được người dùng duyệt. Không cộng thêm 48 triệu vào dải này; không dùng dải này với dòng lợi ích core để tự báo ROI toàn scope.

Chưa có estimate core bottom-up đủ tách phần dùng chung nên không thay ngầm giá trị 48 triệu hoặc kết luận payback cũ thành dự báo mới. Khi đã có baseline/design, phải refine core/full riêng, chi phí vận hành và cách đo lợi ích; nếu kết quả khác, lưu revision và tính lại. Đối với cửa hàng thật, khảo sát giải pháp sẵn có và fit-gap trước khi quyết định tự xây; chưa có vendor/pricing được xác minh trong phần này.

## Điều kiện go, hold và không được suy diễn

| Mốc quyết định | Điều kiện | Trạng thái ở bước 01.03 |
|---|---|---|
| Tiếp tục học tập sang bước 02.01 | Hồ sơ khởi tạo đủ nội dung, giả định và giới hạn công bố, người dùng yêu cầu mở phần kế | Có thể đề xuất sau review Phase 1; **không tự bắt đầu** bước 02.01 |
| Bắt đầu lập trình | Elicitation/đặc tả/quy trình/rule/design/UI/RTM đủ và Phase 8 đạt | Chưa đủ; Hold code |
| Pilot kinh doanh thật | Baseline đủ, dữ liệu mở đầu đúng, test đạt, người dùng thật/quyền vận hành và kế hoạch đối soát | Ngoài thực tế dự án hiện có; không có pilot hay kết quả KPI thật |
| Public demo | Cấu hình, quyền, điều kiện dịch vụ, dữ liệu/tài khoản và checks phù hợp | Chưa xác nhận; local là phương án bàn giao dự phòng, không giả deploy |
| Tuyên bố toàn portfolio hoàn thành | Đủ scope hoặc công bố thiếu rõ, audit nguồn/file/test/link/source và kết quả cuối | Chưa đạt; mới Phase 1 |

Nếu phát hiện scope không phù hợp thời gian người học, đưa lựa chọn thu hẹp cho quyết định riêng và giữ dấu vết, không âm thầm xóa yêu cầu. Nếu chỉ thiếu môi trường deploy tương lai, không cản thu thập/đặc tả hiện tại; blocker phải đặt đúng mốc.

## Kết luận sơ bộ

**Tiếp tục có điều kiện ở mức phân tích portfolio**, chưa đủ cơ sở phê duyệt đầu tư hoặc vận hành production. Rủi ro lớn nhất là độ rộng scope/công suất, dữ liệu giả định và tự kiểm chứng, không phải khối lượng giao dịch cửa hàng. Việc hoàn thành Phase 1 giúp ra câu hỏi tốt hơn cho Phase 2, không thay thế bằng chứng từ elicitation và test.

Khi phỏng vấn: “Tôi thấy scope đầy đủ có chi phí cơ hội lớn hơn core ban đầu. Tôi nêu khoảng effort và công suất thay vì hứa deadline; giữ phần mềm sẵn có là phương án cần khảo sát cho cửa hàng thật. Quyết định go của tôi chỉ là tiếp tục phân tích, chưa phải go-live.”
