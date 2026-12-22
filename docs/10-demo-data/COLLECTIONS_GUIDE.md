# Bộ sưu tập Nam/Nữ và đồ liền thân độc lạ

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-206 |
| Nguồn | Yêu cầu trực tiếp: lựa chọn Nam/Nữ, giữ Gợi ý nổi bật, thêm khoảng 100 sản phẩm và 10 mẫu độc lạ áo liền quần |

Thêm đúng 100 mẫu: 45 nam, 45 nữ, 10 bộ liền thân unisex. Tổng sau mở rộng: 160 mẫu, 638 SKU, 11 danh mục; tài khoản vẫn 50 khách/5 staff. Các mẫu cũ giữ nguyên, không ép phân loại giới tính khi chưa có nguồn. Hai hình hero và mục Gợi ý nổi bật giữ nguyên.

Nam/Nữ là lựa chọn bộ sưu tập để khám phá, không là giới tính hồ sơ người dùng. Dùng categories/categoryIds hiện có: hai danh mục Nam/Nữ và một danh mục Bộ liền thân độc lạ. Mẫu unisex thuộc cả hai bộ sưu tập. Không thêm trường giới tính, không suy từ tên/màu, không đổi quyền hoặc API. API catalogue categoryId áp dụng lọc và phân trang hiện hành. Lựa chọn chỉ ở trang, không lưu dữ liệu cá nhân. Khu gợi ý mới đọc sản phẩm công bố và biến thể active từ Mongo, phân biệt chưa có dữ liệu với lỗi tải.

Mỗi mẫu mới có 2 size × 2 màu; màu ảnh đại diện có SKU tương ứng, màu còn lại chưa có ảnh riêng được ghi rõ. Bộ độc lạ là một thân áo nối liền hai ống quần, không là bộ áo/quần rời. Thiết kế siêu nhân nguyên bản, không dùng logo thương hiệu; khủng long/gián và các nhân vật là trang phục vải. Ảnh AI có prompt/hash/credits, không là ảnh hàng thật.

Seed thêm bằng ID ổn định và guard sở hữu của showcase, không sửa/xóa 60 mẫu cũ hoặc reset tài khoản; chạy lặp inserted=0. Không tạo stock/đơn/tiền giả. Kiểm chứng phải quan sát API nam/nữ/unisex, 10 bộ liền thân, phân trang 160 mẫu không lặp, giữ mục nổi bật và hero, thao tác bàn phím/mobile, seed bảo toàn dữ liệu khi chạy lại. CI/runtime/evidence cuối ở PROGRESS; không gọi dữ liệu mô phỏng là business acceptance.
