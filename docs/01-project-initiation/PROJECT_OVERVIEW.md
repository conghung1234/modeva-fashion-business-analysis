# MODEVA — Fashion Commerce & Store Operations

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-001 |
| Version / ngày | 0.4 / 2026-12-20 |
| Phần thực hiện | bước 01.01 |
| Trạng thái | Bản phân tích mô phỏng ban đầu; chưa elicitation hoặc phê duyệt kinh doanh |
| Người soạn | Chủ portfolio với hỗ trợ AI |
| Revision | 0.1: xác lập bối cảnh, quy mô và cơ sở phân tích; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất; 0.4: cập nhật nhận diện/mục tiêu Dev +BA theo DEC-094, giữ bối cảnh nghiệp vụ |

## Mục đích và tính xác thực

MODEVA là cửa hàng thời trang nam/nữ **giả định**, dùng để thực hành toàn bộ SDLC cho portfolio Developer Intern và Business Analyst Intern (định hướng cập nhật theo DEC-094). Không có khách hàng, sổ bán hàng hoặc phỏng vấn thật. Nguồn yêu cầu là [prompt dự án](../project-control/MASTER_PROMPT.txt); giả định bổ sung có mã tại [ASSUMPTIONS.md](../../ASSUMPTIONS.md). Các nguồn công khai dưới đây chỉ xác nhận cách nghiệp vụ có thể vận hành, không chứng minh số liệu của MODEVA.

Cần đánh giá riêng hai loại thành công: (1) chất lượng hồ sơ và phần mềm được kiểm chứng trong môi trường dự án; (2) hiệu quả kinh doanh kỳ vọng cần pilot thật mới xác nhận. Hiện chưa có kết quả thuộc loại (2).

## Quy mô giả định dùng chung

| Nội dung | Kịch bản cơ sở | Căn cứ lựa chọn và giới hạn |
|---|---|---|
| Điểm bán | Một cửa hàng kèm khu chứa hàng, một nguồn tồn dùng chung | Giới hạn phù hợp dự án cá nhân; chưa quản lý chuyển kho nhiều chi nhánh (ASM-B01) |
| Hàng hóa | 60 mẫu ban đầu, 8 danh mục, khoảng 240 SKU | Ví dụ 40 mẫu × 1 màu × 3 size + 20 mẫu × 2 màu × 3 size = 240 SKU; danh mục thực tế có thể phân bổ size khác, không ép mọi mẫu đủ mọi tổ hợp (ASM-B02) |
| Vận hành | Chủ cửa hàng và 5 nhân viên kiêm nhiệm; không giả định mỗi vai trò là một người riêng | Vai trò sẽ phân tích ở bước 01.02; chưa phỏng vấn hoặc phân công thật (ASM-B03) |
| Khối lượng | 400 yêu cầu mua hợp lệ/tháng: 240 tại quầy, 160 từ Facebook/Instagram/tin nhắn | Khoảng 13 yêu cầu/ngày trên 30 ngày; đủ thể hiện xung đột kho nhưng không phải doanh nghiệp lớn (ASM-B04) |
| Giỏ trung bình | 450.000 VNĐ tiền hàng/yêu cầu trước hủy/hoàn, không gồm phí giao hàng | Giá trị mô hình tính toán, không phải AOV doanh thu đã thực hiện hoặc số liệu ngành (ASM-B05) |
| Hoạt động hiện tại | Tư vấn qua tin nhắn, nhập Excel, kiểm kho thủ công, cập nhật vận chuyển riêng | Xuất phát bối cảnh prompt; chi tiết thời gian/tỷ lệ lỗi là giả định cần kiểm chứng |

Ví dụ áo mã MD-TS001 màu đen size M và cùng mẫu size L là hai SKU khác nhau. Có áo cùng mẫu không có nghĩa còn đúng biến thể khách cần. Việc nhân viên tại quầy bán chiếc M cuối trong lúc một khách đang nhắn tin là tình huống trọng tâm.

## Nhu cầu thay đổi

Dữ liệu đơn, tồn và trạng thái nằm rải rác khiến việc kiểm tra phụ thuộc người đang trực. Mục đích của hệ thống là tập trung dữ liệu bán tại quầy và website, kiểm soát hàng đã giữ, hạn chế nhập sai, theo dõi vòng đời đơn và tổng hợp báo cáo theo định nghĩa thống nhất. Đơn từ mạng xã hội sẽ do nhân viên nhập vào hệ thống; chưa giả định có API tự đồng bộ tin nhắn.

[Problem Statement](PROBLEM_STATEMENT.md) phân tích nguyên nhân; [Business Objectives](BUSINESS_OBJECTIVES.md) mô tả mục tiêu SMART. Phân tích này không mặc định “làm website sẽ tăng doanh thu”: thiếu quy tắc và kỷ luật nhập liệu thì phần mềm vẫn có thể cho dữ liệu sai.

## Phạm vi thực hiện và cách kiểm chứng

bước 01.01 tạo nền tảng nghiệp vụ; stakeholder chi tiết ở bước 01.02, khả thi/timeline/risk register ở bước 01.03. Elicitation Phase 2 sẽ dùng các giả định hiện tại làm câu hỏi kiểm chứng, không được mô phỏng câu trả lời để tạo cảm giác đã xác nhận khách quan. Phase 8 là gate trước code; UI prototype hoặc tài liệu không được tính là chức năng đã triển khai.

MVP là lát cắt ưu tiên để chứng minh luồng mua–giữ kho–thanh toán–xử lý đơn–báo cáo, nằm trong phạm vi đầy đủ của prompt. [Project Scope](PROJECT_SCOPE.md) tách phạm vi MVP, phần hoàn thiện sau MVP và nội dung loại trừ; không lược bỏ yêu cầu chỉ vì chưa đưa vào lần phát hành đầu.

## Nguồn tham khảo nghiệp vụ công khai

Đã truy cập ngày 2026-12-19. Mỗi nguồn chỉ hỗ trợ nhận định được nêu, không được dùng để gán tỷ lệ hoặc kết quả cho MODEVA.

| ID | Nguồn | Nội dung tham khảo / cách sử dụng |
|---|---|---|
| SRC-001 | [Shopify — Variants](https://help.shopify.com/en/manual/products/variants) | Tổ hợp size/màu tạo thành biến thể. Áp dụng cách nhìn tồn theo biến thể; không áp đặt cấu trúc dữ liệu Shopify. |
| SRC-002 | [Shopify — Inventory states](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states) | Phân biệt tồn vật lý, lượng sẵn bán, đã cam kết, hàng không sẵn bán và hàng đang về. MODEVA cần xác định cách ly hàng lỗi trước khi chốt công thức tồn. |
| SRC-003 | [GHN — Quy trình gửi hàng](https://ghn.vn/pages/dich-vu-giao-hang) | Có bước giao hàng, thu hộ và đối soát. MODEVA tách theo dõi giao hàng khỏi tiền thu hộ; đây không phải cam kết tích hợp GHN thật. |

## Cách giải thích khi phỏng vấn

“Tôi chọn cửa hàng nhỏ để có thể đi sâu vào tình huống SKU cuối và đơn đa kênh. Dữ liệu là giả định có lý do, không phải kết quả khảo sát. Tôi dùng tài liệu sản phẩm công khai để tham khảo khái niệm biến thể, trạng thái tồn và COD; các baseline phải đo lại nếu áp dụng cho cửa hàng thật.”
