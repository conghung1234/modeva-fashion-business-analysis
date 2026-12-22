# Dữ liệu demo — catalogue và tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-205 |
| Nguồn | MASTER_PROMPT: Phase10, WP-10 trong WBS |
| Phần hiện tại | Catalogue và tài khoản; không phải hoàn tất toàn bộ Phase10 |

Phần lõi trả hàng/hoàn tiền đã xong; phần báo cáo tiếp nối cũng đã có. Theo [prompt chính](../project-control/MASTER_PROMPT.txt), bước tiếp theo là dữ liệu demo. WP-10 đã chia hai phần trong [WBS](../01-project-initiation/WBS.md); đây là phần đầu, không suy rằng toàn bộ30chức năng khách/28chức năng quản trị của prompt đã nghiệm thu.

## Kết quả phần này

8 danh mục,60 sản phẩm công bố,238SKU đang bán theo model catalogue,50khách hàng giả lập và5nhân viên (Admin, Manager, Warehouse,2Sales). Hai mẫu/6SKU foundation giữ nguyên, bổ sung58mẫu×4SKU (2size×2màu),6danh mục mới. Tổng306document catalogue. Mỗi mẫu mới có bảng đo mô phỏng và ảnh đúng loại/màu đại diện, không thay DB bằng mảng hardcode trên trang sản phẩm.

Chỉ số “đang bán” của SKU khác có hàng vật lý. Không seed inventory, order, payment, refund hoặc số doanh thu ở phần này. Tồn/availability chưa có nguồn vẫn unknown, không giả0 hoặc sẵn hàng. 300đơn trong6tháng,10khuyến mãi, nhập/xuất/hủy/trả/hết-sắp-hết hàng và reviews thuộc phần tiếp nối, cần tạo đúng producer và đối soát kho–tiền–báo cáo. Không cấy order/recognition giả chỉ để làm đầy dashboard.

## Ảnh và nhận diện

[Catalogue asset manifest](catalogue-assets.json) lưu8atlas AI, prompt nguyên văn, kích thước và SHA256. Tất cả tạo bằng built-in imagegen; đã nhìn và đối chiếu8ô/ảnh, không text/logo/người. [Asset credits](ASSET_CREDITS.md). 58ô được dùng cho58mẫu mới;6ô còn lại giữ trong atlas gốc nhưng không cộng thành sản phẩm. Hai mẫu cũ dùng ảnh nhận diện hiện hành. Áo quần giữ màu kem/navy/burgundy/olive/hồng/tím/denim nguyên bản, không grayscale.

Atlas4cột×2hàng được renderer cắt theo assetKey đã allowlist, giữ tỷ lệ0.75 và cả garment. Schema Mongo không thêm field: product.media vẫn assetKey/alt/credit/rightsRef, vị trí ô là metadata ứng dụng. Rights key legacy giữ tương thích, credits trỏ nguồn AI mới đã review. Màu ảnh đại diện luôn có SKU tương ứng; màu SKU thứ hai chưa có ảnh riêng được ghi rõ trong mô tả. Không đổi logo/token/bố cục đã chọn. Editor ảnh quản trị hiển thị toàn bộ thư viện đã đăng ký, mặc định đúng ảnh của mẫu được chọn.

## Tạo và mở demo trên Windows

Giữ Node/pnpm ghim trong repo và Docker Desktop Linux containers. Trong root repository:

```powershell
pnpm db:up
pnpm showcase:seed
pnpm showcase:verify
pnpm showcase:dev
```

Mở `http://127.0.0.1:4700` khi lệnh cuối chạy. Dùng cửa sổ riêng tư/profile trình duyệt khác nếu app khác trên127.0.0.1 đang đăng nhập. Helper chỉ đặt DB/origin cho tiến trình con; không sửa `.env.local` hoặc DB `modeva_demo` đang dùng. Dừng bằng Ctrl+C.

Lần đầu tạo namespace mới `modeva_showcase_<16hex>` trên localhost và file `.credentials/showcase.json`. File chứa tên DB, dấu sở hữu và55credential ngẫu nhiên; nằm trong .gitignore, không đưa lên GitHub hoặc ảnh/CI artifact. Người dùng mở file local để lấy tài khoản từng vai trò; không in password ra logs. Guest không có account. File chứa credential ban đầu, không tự reset nếu bạn đã đổi password/khóa tài khoản.

CLI từ chối production, remote/authenticated MongoURI, tên DB thông thường/DB test hoặc namespace không khớp dấu sở hữu. Không có reset/drop hoặc seed endpoint trên web. DB mới có cùng24collection/368field/migration0001; migration chỉ thêm tùy chọn đánh dấu sourceRef cho namespace demo được tạo, trong cùng transaction với receipt schema/store. Không thêm schema field hoặc đổi migration checksum.

## Chạy lặp và xử lý gián đoạn

Receipt được ghi private trước seed; chạy lại dùng cùng DB/credential. Ownership marker phải khớp trước ghi; migration không nhận DB có dữ liệu không rõ nguồn. Catalogue có ID/slug/SKU tổ hợp ổn định, đọc so sánh BSON trước khi insert. Khác fixture thì báo `SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE`, không ghi đè thay đổi người dùng. Transaction/fence và unique indexes bảo vệ insert; lỗi hoặc chạy gián đoạn có thể chạy lại với receipt cũ. Không xóa receipt để “sửa” database đang sử dụng; mất receipt thì không tự nhận lại DB đã có dữ liệu.

Tài khoản tồn tại được kiểm đúng nguồn rồi giữ nguyên password hash, lock/state, grants, authVersion và hồ sơ. Không tự cấp C mới cho Manager/Admin hoặc reset counters nghiệp vụ. Lần seed lặp không thay đổi user/customer/catalogue/store khi fixture đã đủ; kiểm bằng Mongo snapshot thực. Một DB đã bị sửa catalogue được giữ nguyên và báo xung đột; người dùng chọn tiếp tục dữ liệu đã sửa hoặc tự tạo sandbox khác, không có auto-force.

## Kiểm chứng

Unit kiểm cardinality, ID/slug/SKU uniqueness, category/media references, atlas hàng dưới và guard môi trường. Mongo4ca chạy schema validators thật,60/8/238/50/5, public catalogue, availabilityunknown, rerun bảo toàn toàn bộ user/grants/hash/lock và catalogue/store, wrong password, tamper/ownership reject. DB test là namespace sinh mới sau khi xác nhận rỗng, chỉ cleanup namespace đó.

Browser4ca xác minh public pagination50+10,8category, SKU size/màu từ DB,5staff+Customerlogin, reportScope không bị mở rộng và không bịa số khi producer chưa cài. Chụp desktop/mobile catalogue và lower-row denim để kiểm atlas. Bài chụp dài cuộn từng thẻ như người xem và decode ảnh lazy trước khi về đầu trang; không tắt lazy loading hoặc sửa CSS chỉ để test Passed. Full regression/CI đúng source và ảnh/hash receipt cuối ghi trong PROGRESS. Đây là dữ liệu mô phỏng, không actual bán hàng hoặc full UAT.
