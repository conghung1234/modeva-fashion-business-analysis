# Review thông tin và chính sách MODEVA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-069 |
| Nguồn | Prompt 5 / DEC-162 / FR-031 / 2026-12-23 |

| Phản ví dụ | Consumer/assertion | Disposition |
|---|---|---|
| Không có publication nên trang chỉ trống, hoặc phải seed Atlas mới có nội dung | publicPolicy xác nhận404; resolver trả approved; browser7 URL công khai | Bản website được duyệt có version trong Git; không write/seed/reset Atlas |
| Default mới đè publication Manager đã sửa | 4 unit cho about/contact/shipping/returns giữ exact object/title/version; ca Manager công bố rồi mở trang có title mới giữ nguyên | Publication hiện hành ưu tiên, không âm thầm sửa nguồn đã công bố |
| DB lỗi bị coi404 rồi hiển thị điều kiện có thể đã cũ | Unit lỗi reader và ca Mongo outage thật không hiện30 ngày; recovery đọc lại nội dung | Chỉ confirmed absence dùng bản được duyệt; lỗi khác hiển thị unavailable/tải lại/liên hệ |
| Một publication lỗi làm tất cả7 bài mất, hoặc static guide vẫn đòi DB | Unit parallel returns lỗi/shipping published; privacy không gọi reader | Trạng thái theo bài; index giữ7 đường đọc, 3 hướng dẫn độc lập publication |
| Mở key website thành quyền/API mới | Browser GET3 key mới qua API vẫn404; schema/OpenAPI/model không có diff | Chỉ thêm trang public dưới /thong-tin, không mở publicationInput hoặc grant |
| Đổi size30 ngày bị hiểu là tự duyệt trả/hoàn | Browser kiểm đủ điều kiện/tồn/phí/gọi trước; copy nói chưa có tự đổi/giữ hàng thay thế; guide nối API071 | 30 ngày là policy đổi size đã duyệt, không tự đổi eligibility của return/refund APIs |
| Mượn SLA, phí hoặc quyền riêng tư của thương hiệu ngoài | Đối chiếu4 nguồn chính thức và bảng phạm vi nguồn | Chỉ tham khảo cấu trúc; nguồn thời hạn/phí MODEVA là chủ website, không hứa miễn phí/giao nhanh/hoàn trong N ngày |
| Hướng dẫn nói nút/tính năng chưa có | Browser link mua/tài khoản về login với exact next; đối chiếu cart/checkout/payment/profile | Giữ consent, báo giá5 phút, same intent, chưa có cổng tiền thật/chat/SMS/email tự động/tự xóa/export |
| Điện thoại/email/giờ giữa footer và bài bị lệch | store-contact dùng chung; browser kiểm tel/mailto/địa chỉ/giờ | Giữ đúng giá trị hiện hữu; không tự gửi liên hệ |
| Mục lục/bài dài tràn mobile, keyboard không dùng được | Browser320/390/768/1440, anchor Enter, 4 screenshot mới và no pageerror | CSS scope information; không sửa hình hoặc màu gốc |
| Key lạ render nhầm default hoặc test épHTTP404 dù đã stream | Load definition trước reader; browser not-found/no information-article | Dùng notFound tại render path; kiểm consumer giao diện, không nhầm streaming200 với bài hợp lệ |
| Test/screenshot chờ nhầm h1 của loading thay vì bài đã tải | Kiểm online fde9191: một lần đọc main h1 còn trả “Đang chuẩn bị không gian…” dù phần bài đang stream; chờ information-heading h1 trả đúng title | Hai test mới chờ heading riêng của nội dung trước assert/screenshot; không đổi website, bỏ assertion hoặc tăng timeout |

8 unit resolver mới và2 browser mới được đọc assertion thực; foundation outage
được mở rộng, không bỏ assertion cũ. Unit kiểm QA catalogue vẫn Passed, không
cập nhật body hash hoặc receipt lịch sử không liên quan. Gate browser tăng
accounts32→34, showcase vẫn7; tổng dự kiến183. Đây là tự phản biện theo
[protocol](../09-development/AI_REVIEW_PROTOCOL.md), không phải independent QA,
legal approval, full exchange/refund hoặc xác nhận sẵn sàng mở bán.
