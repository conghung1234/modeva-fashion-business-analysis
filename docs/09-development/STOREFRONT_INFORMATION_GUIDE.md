# Thông tin và chính sách dành cho khách hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-285 |
| Nguồn | Prompt 5 được người dùng giao ngày 2026-12-23; DEC-162; FR-031 |

## Phạm vi được giao

Hoàn thiện giới thiệu, liên hệ, hướng dẫn mua hàng, giao nhận, đổi size,
thanh toán và bảo mật. Nội dung viết riêng cho MODEVA theo chức năng thực có;
[nguồn tham khảo và giới hạn sử dụng](STOREFRONT_INFORMATION_SOURCES.md)
ghi URL/ngày đọc/phạm vi tham khảo. Không sao chép hoặc nhận cam kết của
thương hiệu khác. Không mở portfolio tuyển dụng hoặc prompt tiếp theo.

Người dùng đã duyệt đổi size trong 30 ngày từ khi nhận hàng; chưa mặc/chưa
giặt, còn tem nhãn và mã đơn; đổi tùy tồn kho; MODEVA chịu phí nếu giao sai/lỗi,
khách chịu phí nếu tự đổi size; gọi 0989413460 trước khi gửi. Đây là quyết định
của chủ website, không phải điều kiện suy từ nguồn tham khảo. Không bổ sung thời
hạn hoàn tiền, miễn phí vận chuyển hoặc giao nhanh.

Quyết định này cập nhật riêng phần nội dung công khai FR-031 và khoảng trống
chính sách đổi size của FR-021 trong phạm vi thông tin. Không triển khai full
exchange workflow: API071 vẫn chỉ ghi mong muốn, chưa tự giữ SKU thay thế,
xử lý chênh lệch hoặc tạo đơn đổi. Không áp 30 ngày đổi size thành cửa sổ tự
duyệt trả hàng/hoàn tiền của các API hậu mãi. Các nguồn phân tích cũ chưa chốt
30 ngày hoặc cấm liên hệ thật là lịch sử trước quyết định của chủ website;
không sửa lịch sử nghiên cứu để làm bằng chứng mới.

## Đường dẫn và điều hướng

| Đường dẫn công khai | Nội dung |
|---|---|
| /thong-tin | 7 thẻ nội dung, đường đọc chính sách đổi size và liên hệ |
| /thong-tin/about | Về MODEVA, chọn mẫu/size, ảnh AI và trạng thái chưa mở bán |
| /thong-tin/contact | Địa chỉ, điện thoại/email, giờ mở cửa và thông tin cần chuẩn bị |
| /thong-tin/shopping | Đăng nhập, chọn SKU/số lượng, lưu giỏ, báo giá, consent và tra cùng lần đặt |
| /thong-tin/shipping | Cách nhận, thông tin người nhận, phí theo báo giá và theo dõi đơn |
| /thong-tin/returns | Điều kiện đổi size 30 ngày, phí hai trường hợp và liên hệ trước khi gửi |
| /thong-tin/payment | Thử nghiệm không tiền thật, unknown không trả lại lần mới, thu/hoàn tách biệt |
| /thong-tin/privacy | Thông tin xử lý, Render/Atlas, phiên/bản nháp, sửa hồ sơ và giới hạn tự phục vụ |

Trang chi tiết có mục lục neo, điều hướng giữa 7 bài, mục liên hệ và CTA đúng
chức năng. Link mua sắm/tài khoản/đơn vẫn qua guard Prompt 3 và giữ `next`.
Không tạo chat, biểu mẫu hỗ trợ hoặc email/SMS tự động chưa có. Các link điện
thoại/email chỉ mở ứng dụng của khách, không tự gửi tin. Footer và trang liên
hệ dùng chung `store-contact.ts` để giữ đúng địa chỉ/điện thoại/email/giờ đã có.
Không đổi logo, ảnh hero, màu quần áo hoặc palette trắng–xanh.

## Nguồn nội dung và biên lỗi

`src/lib/storefront-information.ts` lưu bản nội dung website được duyệt theo
DEC-162, ngày cập nhật 2026-12-23. Registry này không ghi MongoDB hoặc tự tạo
business authority cho giao dịch. Với bốn key đã có (`about`, `contact`,
`shipping`, `returns`), đọc publication hiện hành qua `publicPolicy`:

1. Nếu có publication hiện hành: hiển thị nguyên title/contentText/version,
   giữ cơ chế công bố có quyền, nguồn và lịch sử; không ghi đè bản của người dùng.
2. Chỉ khi publicPolicy xác nhận404: dùng nội dung website đã duyệt. Đây là
   bản công khai mới cho trường hợp chưa từng có bản đang công bố; không seed DB.
3. Lỗi kết nối/đọc/parse khác: hiển thị “Chưa tải được bản thông tin hiện hành”,
   không thay bằng bản dự phòng có thể đã cũ. Có nút tải lại và liên hệ; lỗi
   kỹ thuật không được coi là không có publication.

Ba hướng dẫn mới (`shopping`, `payment`, `privacy`) do website quản lý, không
phụ thuộc publication Mongo. Index luôn có đủ 7 đường đọc, đánh dấu bài chưa
đọc được bản hiện hành nếu có lỗi. Key lạ dùng notFound, không truy DB hoặc
tạo một bài mặc định. Kiểm browser quan sát giao diện not-found, không nhầm
HTTP200 của phản hồi streaming Next.js là một bài chính sách hợp lệ.

Website chưa có publication trực tuyến ở mốc bắt đầu Prompt 5. Chức năng
Manager công bố nội dung vẫn hoạt động; publisher hiện hành có thể thay nội
dung mặc định trong 4 key cũ. Người biên tập cần đối chiếu điều kiện chủ website
đã duyệt trước khi công bố; prompt này không tự viết lại publication hiện hữu.

Không mở key mới trong `publicationInput`, Mongo model, OpenAPI hoặc API.
GET catalogue/policies vẫn chỉ hỗ trợ 4 key cũ; 3 key hướng dẫn mới qua API
vẫn404. Không tạo collection/field/index, migration, bootstrap, seed, reset,
restore hoặc write Atlas. Cache React chỉ trong request để các lần tải mới
đọc lại publication, không giữ bản lỗi hoặc điều kiện cũ giữa các request.

## Nội dung khớp chức năng

Mua sắm cần tài khoản; đăng ký không tự đăng nhập; đăng nhập không tự thêm giỏ,
đặt đơn hoặc thanh toán. Quote5 phút và giỏ chưa giữ hàng; consent là thao tác
của khách; trạng thái đơn/tiền/giao tách biệt. Chưa có thanh toán thật, xác nhận
ngân hàng/ví, gửi thông báo tự động hoặc đặt size thay thế. Không thêm QR hoặc
provider thanh toán ở Prompt 5.

Bảo mật mô tả đúng hồ sơ/sổ địa chỉ/giỏ/đơn/audit, password hash, cookie phiên,
bản nháp và operation refs trong sessionStorage, hosting Render/Atlas. Chỉ có
sửa hồ sơ/sổ địa chỉ tự phục vụ; không hứa tự xóa tài khoản, tự export dữ liệu,
retention SLA, chứng nhận hoặc hoàn thiện tuân thủ pháp lý. Khách được dẫn liên
hệ; chưa xác minh yêu cầu không được nói dữ liệu đã xóa. Nội dung và self-review
không thay đánh giá pháp lý trước khi mở bán.

## Kiểm chứng ở mốc trước công bố

8 unit mới kiểm precedence publication, confirmed absence, lỗi đọc không tự
dùng điều kiện cũ, static guide không đọc DB và một key lỗi không che key khác.
2 browser mới kiểm public7 bài, điều kiện30 ngày/phí/điện thoại, nội dung thanh
toán/bảo mật, API boundary, TOC bàn phím, shopping/account guard và responsive
320/390/768/1440. Chờ riêng information-heading h1 của bài đã tải, không dùng
h1 tổng quát có thể là trạng thái loading khi Next đang stream. Bốn screenshot
index/returns390/1440 được đăng ký freshness.
Ca Mongo outage thật trong foundation nay kiểm không rơi về30 ngày khi DB
không đọc được, rồi đọc lại bản đã duyệt sau recovery. Ca Manager publication
hiện có tiếp tục kiểm title mới do Manager công bố được hiển thị.

Local lint/typecheck/178unit/build và kiểm tài liệu đã Passed; accounts
discovery34. Kiểm UI production local dùng riêng localhost59999 không kết nối:
privacy đọc được ở320/390/768/1440, không tràn; index7 thẻ/4 unavailable;
returns không hiện30 ngày khi chưa đọc được publication; key lạ trả UI
not-found/no article dù HTTP200 streaming. Đã xem ảnh desktop/mobile.
Đây không phải kiểm policy source khi DB hoạt động. CI và Render cần kết quả
riêng theo đúng source mới. Docker local chưa khả dụng, không dùng Atlas để
thay môi trường test. Giữ9 QA Blocked ngoài
phạm vi, không nhận full exchange/refund hoặc full production readiness.
[Review và giới hạn bằng chứng](../project-control/REVIEW_STOREFRONT_INFORMATION.md).
