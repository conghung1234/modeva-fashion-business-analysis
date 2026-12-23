# Trang chủ và lời văn dành cho khách hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-284 |
| Nguồn | Người dùng giao Prompt 4 ngày 2026-12-23; DEC-161 |

## Phạm vi

“Gợi ý nổi bật cho bạn” lấy tối đa 4 sản phẩm đã công bố từ MongoDB, giữ
thứ tự hiện có và thêm nút “Xem toàn bộ sản phẩm”. “Khám phá theo lựa chọn”
lấy tối đa 4 sản phẩm Nam hoặc Nữ, giữ bộ chuyển lựa chọn và nút xem tất cả
đúng danh mục. Bộ liền thân độc lạ giữ nguyên 4 gợi ý và đường xem bộ sưu tập.
Không phân trang hoặc cắt bớt danh sách sản phẩm tại `/san-pham` và API.

Khi nguồn có ít hơn 4 sản phẩm hợp lệ, chỉ hiển thị số thực có; không lặp thẻ,
không chèn sản phẩm giả hoặc giả định còn hàng. Nguồn rỗng và lỗi kết nối vẫn
có thông báo riêng. Skeleton 4 ô chỉ là trạng thái tải, không phải dữ liệu.

Lưới nổi bật có 4 cột trên 1100px, 2 cột ở 601–1100px và 1 cột dưới 601px.
Lưới Nam/Nữ và bộ liền thân giữ cách xuống cột hiện hành. Các ca browser kiểm
320/390/768/1440px, ảnh giải mã được, không tràn ngang, đổi Nam/Nữ bằng phím
Space và đường xem tất cả. Logo, màu trắng–xanh, hai ảnh hero, tài nguyên ảnh
và màu quần áo giữ nguyên; không tạo hoặc sửa ảnh.

## Nội dung hiển thị

Metadata, hero, footer, đăng ký/đăng nhập, tài khoản khách, danh sách thông tin,
khung chính sách, danh mục, sản phẩm, giỏ, đặt đơn và thanh toán dùng lời văn
dành cho khách. Footer giữ nguyên địa chỉ, điện thoại, email và giờ mở cửa;
liên kết hỗ trợ dẫn ngay đến mục liên hệ. Trang chẩn đoán `/trang-thai` còn
nguyên nhưng không còn được quảng bá bằng nhãn “Trạng thái demo” ở footer.
Nhãn nội bộ của workspace vẫn giữ để người vận hành biết giới hạn môi trường.

Vẫn công khai ảnh AI, giá tham khảo, chức năng đặt hàng thử nghiệm, chưa mở bán
và không thu tiền thật. Thanh toán hiển thị “thử nghiệm”, nói rõ kết quả chưa
xác minh cần kiểm tra trước khi thanh toán lại. Không đổi trạng thái giao dịch,
phương thức `online_mock`/COD, kịch bản adapter, số tiền, consent, key khôi phục,
scope, kiểm tra origin, session hoặc phân quyền. Không tích hợp thanh toán thật.

Nội dung sản phẩm/chính sách do nguồn MongoDB công bố vẫn được hiển thị nguyên
văn, kể cả nội dung lịch sử còn nhắc mô phỏng. Prompt này sửa khung và lời văn
do mã giao diện quản lý, không tự biên tập chính sách đã công bố, ghi đè Atlas,
seed hoặc xóa bằng chứng. Tài liệu kỹ thuật, README, nhật ký và provenance
tiếp tục mô tả trung thực dự án mô phỏng; yêu cầu làm gọn giao diện không áp
dụng cho nguồn kỹ thuật nội bộ.

## Kiểm chứng và giới hạn

Đọc [review](../project-control/REVIEW_STOREFRONT_PRESENTATION.md) cùng
[guard mua sắm](GATED_SHOPPING_GUIDE.md). Ca mới mở homepage trong context đã
xóa cookie: kiểm 4 thẻ thật/không lặp, đổi Nữ khi chưa đăng nhập, thông tin
liên hệ/giờ, disclosure và cả hai nút xem toàn bộ về login với đúng `next`.
Ca Nam/Nữ hiện có kiểm category membership, loại danh mục đối diện, số cột,
hero/featured không đổi khi chuyển lựa chọn và ảnh ở các kích thước.

Các ca checkout/payment vẫn kiểm consent, tổng tiền bất biến, unknown không
thu lại, response loss dùng cùng key và storage lỗi không dispatch. Chỉ đổi
nhãn selector tương ứng; QA063/090/092/110 được đọc lại trước khi cập nhật
body hash. Không chỉnh receipts runtime cũ để nhận kết quả mới.

Mốc tài liệu này ở trước công bố mã: local lint/typecheck/170unit/build và kiểm
tài liệu Passed; discovery showcase7 ca. Docker/Mongo local chưa khả dụng. CI và
Render phải được kiểm trên đúng SHA mới sau push. Các QA Blocked và giới hạn
full release/kinh doanh từ các giai đoạn trước vẫn còn hiệu lực; self-review
và deployment không thay nghiệm thu độc lập hoặc xác nhận mở bán.
