# Review trang chủ và lời văn khách hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-068 |
| Nguồn | Prompt 4 / DEC-161 / 2026-12-23 |

| Phản ví dụ | Consumer và assertion đã đọc | Xử lý |
|---|---|---|
| Chỉ ẩn thẻ bằng CSS nhưng vẫn trả 6/8 sản phẩm | loadShowcase limit4; loadCollectionSelections Nam/Nữ limit4; browser đếm article và ID duy nhất | Giới hạn truy vấn/projection trước render; API danh mục đầy đủ giữ nguyên |
| Nguồn chỉ có 2 hoặc không kết nối mà vẫn phải đủ 4 | Foundation đọc 2 sản phẩm fixture; ca outage không có sản phẩm giả và báo unavailable | Tối đa 4 theo nguồn thật, không nhân bản hoặc fallback hardcode |
| Nam/Nữ làm đổi ảnh hero hoặc lẫn danh mục | Showcase browser kiểm membership và loại opposite category cho từng ID; so src hero/href featured trước/sau | Giữ lựa chọn local và nguồn phân loại hiện hành; không suy từ giới tính hồ sơ |
| 4 cột gây tràn ở mobile, keyboard không đổi được lựa chọn | Browser 320/390/768/1440 kiểm số cột nổi bật, reflow, decode ảnh và Space/aria-pressed | CSS chỉ scope featured-grid, giữ focus và nhóm Nam/Nữ |
| Preview công khai làm mất gate khi bấm xem tất cả | Ca anonymous mới xóa cookie, đổi Nữ và bấm cả link danh mục/link tất cả; assert login và exact next | Giữ guard máy chủ Prompt 3, không thêm bypass hoặc tự đăng nhập |
| Bỏ chữ mock khiến người xem tưởng đã thu tiền thật | Footer còn chưa mở bán/không thu tiền thật; payment success nói kết quả thử nghiệm; ca unknown/lost-response/storage giữ nguyên | Đổi lời văn, không đổi contract/adapter, không biến unknown thành confirmed |
| Xóa disclaimer bằng cách sửa nguồn dữ liệu hoặc nội dung chính sách | Không có diff database/model/API/media; policy page vẫn render p.contentText, product.description nguyên văn | Giữ provenance và nguồn công bố; chỉ biên tập khung UI, metadata và câu tĩnh |
| Chỉnh nhãn nhưng tái sử dụng dấu QA cũ | Local unit phát hiện QA_REVIEWED_TEST_CHANGED_OR_MISSING; đọc QA063/090/092/110 và actual assertions | Cập nhật đúng 4 body hash sau review, giữ 150 ca và blocker cũ; kết quả runtime mới phải từ CI mới |
| Claim Passed khi thiếu Docker local | Docker daemon không có named pipe; không đổi sang Atlas để test | Báo tách local/CI/Render, không seed/reset/restore Atlas |

Đây là self-review theo [quy trình hiện hành](../09-development/AI_REVIEW_PROTOCOL.md),
không phải QA độc lập, nghiệm thu kinh doanh hoặc cho phép mở bán.
Hợp đồng chi tiết ở [guide](../09-development/STOREFRONT_PRESENTATION_GUIDE.md).
