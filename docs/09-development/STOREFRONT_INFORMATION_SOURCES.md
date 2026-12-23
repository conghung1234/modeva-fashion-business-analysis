# Nguồn và phạm vi tham khảo nội dung thông tin MODEVA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-286 |
| Ngày truy cập nguồn công khai | 2026-12-23 |
| Phạm vi | Tham khảo cách tổ chức thông tin; nội dung MODEVA viết riêng theo Prompt 5 |

## Nguồn công khai đã đọc

| Nguồn chính thức | URL | Phần tham khảo | Không áp cho MODEVA |
|---|---|---|---|
| UNIQLO Việt Nam — Hướng dẫn Đổi & Trả hàng | https://faq-vn.uniqlo.com/pkb_Home_UQ_VN?id=kA0Ie000000TOXc&l=vi | Tách thời hạn, tình trạng hàng, chứng từ và cách liên hệ/thực hiện thành mục dễ tìm | Không lấy thời hạn của UNIQLO làm quyết định MODEVA; không nhận điều kiện hoàn, điểm gửi, ngoại lệ sản phẩm, carrier, phí hoặc thời hạn phản hồi của nguồn |
| UNIQLO Việt Nam — Hướng dẫn mua hàng | https://www.uniqlo.com/feature/shopping-guide/vn/vi/store/ | Nhóm các bước tìm mẫu, thanh toán, đổi và hỗ trợ | Không nhận app, quét mã, membership, khuyến mại, dịch vụ lên lai hoặc tính năng chưa có |
| H&M Việt Nam — Các điều khoản & điều kiện | https://www2.hm.com/vi_vn/customer-service/legal-and-privacy/terms-and-conditions.html | Tách thông tin giao nhận, chi phí trước đặt hàng và đầu mối xử lý vấn đề | Không nhận lịch giao, phạm vi giao, miễn phí, hoàn tiền, phí không nhận hàng hoặc cam kết thương mại của H&M |
| H&M Việt Nam — Privacy Notice | https://www2.hm.com/vi_vn/customer-service/privacy-link.html | Cấu trúc loại dữ liệu, mục đích, bên xử lý, khả năng sửa thông tin và liên hệ | Không nhận pháp nhân, địa chỉ, cơ sở pháp lý, phạm vi chia sẻ, quyền tự phục vụ, dữ liệu marketing hoặc thời hạn xử lý của H&M |

Không sao chép câu chữ, ảnh hoặc template của các thương hiệu. Các nguồn công
khai giúp kiểm tra độ đủ của nhóm thông tin, không là source authority cho phí,
thời hạn hoặc chức năng MODEVA. Không tuyên bố các thương hiệu bảo trợ, liên kết
hoặc xác nhận chính sách MODEVA. Trang chính sách hướng khách không mang phần
nghiên cứu kỹ thuật này vào luồng mua sắm.

## Nguồn quyết định MODEVA

| Nội dung | Nguồn có thẩm quyền / consumer đã đối chiếu |
|---|---|
| 30 ngày từ ngày nhận; chưa mặc/giặt; còn tem/mã đơn; tồn; hai bên chịu phí; gọi trước | Quyết định chủ website trong bộ prompt cải tiến, được gọi thực hiện qua Prompt 5; DEC-162. Không suy từ nguồn ngoài |
| Điện thoại, địa chỉ, email và giờ mở cửa | Thông tin chủ website đã có trong footer; gom một nguồn tại src/lib/store-contact.ts, không thay giá trị |
| Nội dung đã được Manager công bố | database/catalogue.ts publicPolicy/publicationView và quyền policy.edit_publication; không thay title/contentText/version hiện hành |
| Login trước mua sắm, không tự thêm/đặt sau login | [Guard hiện hành](GATED_SHOPPING_GUIDE.md), requirePageAccount, auth-form và AddToCart |
| Giỏ/báo giá5 phút/consent/trạng thái riêng | src/components/cart-manager.tsx, checkout-control.tsx; [checkout](CHECKOUT_GUIDE.md) |
| Payment thử nghiệm, unknown/same-key, chưa có tích hợp thật | payment-control.tsx và [payment guide](PAYMENT_GUIDE.md); trạng thái receipt không là tiền thật |
| Đổi size không là full exchange/refund | [Aftersales](AFTERSALES_GUIDE.md); API071 chỉ ghi mong muốn, nguồn hàng/tiền và quyền vẫn riêng |
| Dữ liệu tài khoản, bảo vệ phiên, nơi lưu | profile-editor.tsx; database/account-auth.ts; src/lib/server/accounts.ts; cart/checkout/payment sessionStorage; render.yaml và MongoDB Atlas đang dùng |
| Xóa tài khoản/export/retention/SLA chưa có | Không có endpoint hoặc thao tác tự phục vụ tương ứng trong contract/UI hiện hành; công bố giới hạn, dẫn liên hệ, không hứa đã thực hiện |

[Hợp đồng hiển thị, ưu tiên nguồn và kiểm chứng](STOREFRONT_INFORMATION_GUIDE.md)
ghi rõ ranh giới website copy so với Mongo policy/API, cùng hạn chế vận hành
và pháp lý trước khi mở bán. Tham khảo nội dung không thay nghiệm thu nghiệp vụ.
