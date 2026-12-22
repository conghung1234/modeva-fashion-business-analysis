> Cập nhật hiện hành: catalogue đã mở rộng lên160 mẫu/638SKU/11danh mục, giữ50khách/5staff. [Nam/Nữ và10 bộ liền thân](COLLECTIONS_GUIDE.md), [credits/prompt](ASSET_CREDITS.md). Các số60/238/8 bên dưới mô tả dữ liệu nền trước mở rộng; lệnh seed/verify/dev vẫn dùng chung. Kết quả kiểm thử mới tại PROGRESS.

**Bản đầy đủ hiện hành:** [bộ dữ liệu giao dịch DOC208](TRANSACTION_DATA_SPEC.md) có300 đơn/6 tháng và mở ở port4800. Hướng dẫn này vẫn dành cho showcase catalogue riêng ở4700; helper đó giữ0đơn/kho theo thiết kế, không phải lỗi mất dữ liệu. Catalogue đã mở rộng160/11/638 theo [bộ sưu tập](COLLECTIONS_GUIDE.md).

# Dữ liệu demo — catalogue và tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-205 |
| Nguồn | MASTER_PROMPT: Phase 10, WP-10 trong WBS |
| Phần hiện tại | Catalogue và tài khoản; không phải hoàn tất toàn bộ Phase 10 |

Phần lõi trả hàng/hoàn tiền đã xong; phần báo cáo tiếp nối cũng đã có. Theo [prompt chính](../project-control/MASTER_PROMPT.txt), bước tiếp theo là dữ liệu demo. WP-10 đã chia hai phần trong [WBS](../01-project-initiation/WBS.md); đây là phần đầu, không suy rằng toàn bộ 30 chức năng khách/28 chức năng quản trị của prompt đã nghiệm thu.

## Kết quả phần này

8 danh mục, 60 sản phẩm công bố, 238 SKU đang bán theo model catalogue,50 khách hàng giả lập và 5 nhân viên (Admin, Manager, Warehouse, 2 Sales). Hai mẫu/6 SKU foundation giữ nguyên, bổ sung 58 mẫu × 4 SKU (2 size × 2 màu), 6 danh mục mới. Tổng 306 document catalogue. Mỗi mẫu mới có bảng đo mô phỏng và ảnh đúng loại/màu đại diện, không thay DB bằng mảng hardcode trên trang sản phẩm.

Chỉ số “đang bán” của SKU khác có hàng vật lý. Không seed inventory, order, payment, refund hoặc số doanh thu ở phần này. Tồn/availability chưa có nguồn vẫn unknown, không giả0 hoặc sẵn hàng. 300 đơn trong 6 tháng, 10 khuyến mãi, nhập/xuất/hủy/trả/hết-sắp-hết hàng và reviews thuộc phần tiếp nối, cần tạo đúng producer và đối soát kho–tiền–báo cáo. Không cấy order/recognition giả chỉ để làm đầy dashboard.

## Ảnh và nhận diện

[Catalogue asset manifest](catalogue-assets.json) lưu 8 atlas AI, prompt nguyên văn, kích thước và SHA256. Tất cả tạo bằng built-in imagegen; đã nhìn và đối chiếu 8 ô/ảnh, không text/logo/người. [Asset credits](ASSET_CREDITS.md). 58 ô được dùng cho58 mẫu mới;6 ô còn lại giữ trong atlas gốc nhưng không cộng thành sản phẩm. Hai mẫu cũ dùng ảnh nhận diện hiện hành. Áo quần giữ màu kem/navy/burgundy/olive/hồng/tím/denim nguyên bản, không grayscale.

Atlas 4 cột × 2 hàng được renderer cắt theo assetKey đã allowlist, giữ tỷ lệ 0.75 và cả garment. Schema Mongo không thêm field: product.media vẫn assetKey/alt/credit/rightsRef, vị trí ô là metadata ứng dụng. Rights key legacy giữ tương thích, credits trỏ nguồn AI mới đã review. Màu ảnh đại diện luôn có SKU tương ứng; màu SKU thứ hai chưa có ảnh riêng được ghi rõ trong mô tả. Không đổi logo/token/bố cục đã chọn. Editor ảnh quản trị hiển thị toàn bộ thư viện đã đăng ký, mặc định đúng ảnh của mẫu được chọn.

## Tạo và mở demo trên Windows

Giữ Node/pnpm ghim trong repo và Docker Desktop Linux containers. Trong root repository:

```powershell
pnpm db:up
pnpm showcase:seed
pnpm showcase:verify
pnpm showcase:dev
```

Mở `http://127.0.0.1:4700` khi lệnh cuối chạy. Dùng cửa sổ riêng tư/profile trình duyệt khác nếu app khác trên 127.0.0.1 đang đăng nhập. Helper chỉ đặt DB/origin cho tiến trình con; không sửa `.env.local` hoặc DB `modeva_demo` đang dùng. Dừng bằng Ctrl+C.

Lần đầu tạo namespace mới `modeva_showcase_<16hex>` trên localhost và file `.credentials/showcase.json`. File chứa tên DB, dấu sở hữu và 55 credential ngẫu nhiên; nằm trong .gitignore, không đưa lên GitHub hoặc ảnh/CI artifact. Người dùng mở file local để lấy tài khoản từng vai trò; không in password ra logs. Guest không có account. File chứa credential ban đầu, không tự reset nếu bạn đã đổi password/khóa tài khoản.

CLI từ chối production, remote/authenticated MongoURI, tên DB thông thường/DB test hoặc namespace không khớp dấu sở hữu. Không có reset/drop hoặc seed endpoint trên web. DB mới có cùng 24 collection/368 field/migration 0001; migration chỉ thêm tùy chọn đánh dấu sourceRef cho namespace demo được tạo, trong cùng transaction với receipt schema/store. Không thêm schema field hoặc đổi migration checksum.

## Chạy lặp và xử lý gián đoạn

Receipt được ghi private trước seed; chạy lại dùng cùng DB/credential. Ownership marker phải khớp trước ghi; migration không nhận DB có dữ liệu không rõ nguồn. Catalogue có ID/slug/SKU tổ hợp ổn định, đọc so sánh BSON trước khi insert. Khác fixture thì báo `SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE`, không ghi đè thay đổi người dùng. Transaction/fence và unique indexes bảo vệ insert; lỗi hoặc chạy gián đoạn có thể chạy lại với receipt cũ. Không xóa receipt để “sửa” database đang sử dụng; mất receipt thì không tự nhận lại DB đã có dữ liệu.

Tài khoản tồn tại được kiểm đúng nguồn rồi giữ nguyên password hash, lock/state, grants, authVersion và hồ sơ. Không tự cấp C mới cho Manager/Admin hoặc reset counters nghiệp vụ. Lần seed lặp không thay đổi user/customer/catalogue/store khi fixture đã đủ; kiểm bằng Mongo snapshot thực. Một DB đã bị sửa catalogue được giữ nguyên và báo xung đột; người dùng chọn tiếp tục dữ liệu đã sửa hoặc tự tạo sandbox khác, không có auto-force.

## Kiểm chứng

Unit kiểm cardinality, ID/slug/SKU uniqueness, category/media references, atlas hàng dưới và guard môi trường. Mongo 4 ca chạy schema validators thật, 60/8/238/50/5, public catalogue, availability unknown, rerun bảo toàn toàn bộ user/grants/hash/lock và catalogue/store, wrong password, tamper/ownership reject. DB test là namespace sinh mới sau khi xác nhận rỗng, chỉ cleanup namespace đó.

Browser 4 ca xác minh public pagination 50+10, 8 category, SKU size/màu từ DB,5 staff + Customer login, reportScope không bị mở rộng và không bịa số khi producer chưa cài. Chụp desktop/mobile catalogue và lower-row denim để kiểm atlas. Bài chụp dài cuộn từng thẻ như người xem và decode ảnh lazy trước khi về đầu trang; không tắt lazy loading hoặc sửa CSS chỉ để test Passed. Full regression/CI đúng source và ảnh/hash receipt cuối ghi trong PROGRESS. Đây là dữ liệu mô phỏng, không actual bán hàng hoặc full UAT.
