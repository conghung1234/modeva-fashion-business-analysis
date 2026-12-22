> Kết quả cuối: **75 unit / 273 Mongo / 164 browser Passed**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), [receipt](../09-development/evidence/collections/validation.json); 342 source hashes/101ảnh, freshness kiểm riêng. Self-review không là UAT độc lập.

# Review bộ sưu tập Nam/Nữ và đồ liền thân

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-059 |
| Nguồn | Yêu cầu người dùng và DOC-SPEC-206 |
| Trạng thái | Self-review; kết quả runtime/CI cuối tại PROGRESS |

[Đặc tả](../10-demo-data/COLLECTIONS_GUIDE.md).

| Consumer và phản ví dụ | Assertion / quyết định |
|---|---|
| Nam/Nữ bị hiểu là giới tính bắt buộc của tài khoản | Chỉ lựa chọn bộ sưu tập ở trang; categoryIds hiện có, không sửa user/customer/schema/quyền |
| Tên có chữ nam/nữ hoặc màu sắc tự quyết định phân loại | Danh mục curated tại seed và lọc categoryId server, không regex tên để phân loại |
| 10 bộ unisex chiếm hết gợi ý, hai lựa chọn ra cùng đồ | Gợi ý loại các mẫu thuộc cả hai collection, đọc tiếp cursor tới đủ 8; unisex có khu riêng và vẫn có trong trang xem toàn bộ cả hai giới |
| Chuyển Nữ làm đổi Gợi ý nổi bật hoặc ảnh hero | Browser đối chiếu hrefs featured và src hero trước/sau ở 4 chiều rộng; giữ loader/markup featured và ảnh hero |
| Trang đầu có 50 bị xem là đủ 160 | Browser đi hết 50+50+50+10, kiểm unique IDs và 11 category; Mongo kiểm 638 SKU |
| Thiết kế độc lạ là hai món rời hoặc thiếu mẫu yêu cầu | 10 mẫu có áo nối hai ống quần; ảnh được nhìn từng ô, API kiểm siêu nhân/khủng long/gián và 4 biến thể/mẫu |
| Update seed reset dữ liệu cũ/tài khoản | Mongo mô phỏng nâng từ 60, thêm đúng 503 document, so toàn bộ bản ghi cũ và users/customers; rerun inserted=0 |
| Có ảnh nhưng ô hàng dưới crop sai hoặc lazy chưa tải | Metadata 3×3, unit panel8/out-of-bounds; browser decode ảnh sau scroll frame và chụp Nam/Nữ/10 bộ ở desktop/mobile |
| Catalogue query trench cũ chỉ nhận một mẫu | Nay có thêm trench nữ; Mongo kỳ vọng 2 kết quả thật thay vì giới hạn/ẩn sản phẩm mới để giữ count cũ |
| Lỗi tải bị gọi là hết hàng hoặc empty | Loader có unavailable riêng; empty collection không quay về toàn bộ catalogue; availability giữ unknown khi chưa có nguồn kho |
| Link bỏ qua nội dung bị compositor vẽ vào ảnh chụp dài dù đang ngoài viewport | Ẩn mặc định bằng opacity/pointer-events, hiện lại khi focus; vẫn giữ link trong tab order và kiểm Tab/Enter, không ẩn link khỏi hỗ trợ tiếp cận |

Ảnh/prompt/hash và số kiểm thử phải lấy từ artifact thực; không tự review thành nghiệm thu độc lập, không dùng sản phẩm mô phỏng làm kết quả kinh doanh. Giao dịch 300 đơn/6 tháng vẫn là phần tiếp theo riêng trong NEXT_STEPS.
