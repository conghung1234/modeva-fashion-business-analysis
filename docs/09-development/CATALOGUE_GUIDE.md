> Prompt5/DEC-162 bổ sung [7 bài thông tin công khai](STOREFRONT_INFORMATION_GUIDE.md),
> giữ publication hiện hành cho4key cũ và không seed Atlas. Nội dung website
> được duyệt chỉ dùng khi chưa có publication; lỗi đọc không coi là thiếu bản.
> Contract nghiệp vụ và bằng chứng cũ bên dưới là lịch sử.

> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — Catalogue và sản phẩm

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-172 |
| Phạm vi | bước 09.03 / dữ liệu MÔ PHỎNG, chưa mở bán |

## Chạy và xem

Dùng [local setup](../11-deployment/LOCAL_SETUP.md) và [tài khoản](ACCOUNT_GUIDE.md). Không cần cài dependency mới, migration mới hoặc reset DB. Bật Docker rồi chạy pnpm dev tại root. Trang danh sách: http://127.0.0.1:3000/san-pham. Trang quản lý: http://127.0.0.1:3000/van-hanh/san-pham.

Seed vẫn chỉ2mẫu/6SKU, không là bộ demo data Phase10. Tồn hiển thị chưa xác định do chưa có chứng từ kho; không sửa trực tiếp inventory để làm demo. Hai mẫu cũ chưa có guide; có thể nhập guide mô phỏng qua Manager theo các bước dưới. Không báo các số đo này là hướng dẫn của nhà sản xuất thật.

## Demo khách

1. Vào Bộ sưu tập trên header; tìm linen hoặc cotton.
2. Lọc danh mục, size M/L/XL, màu CRM/BLK, khoảng giá; đổi sort. URL giữ bộ lọc khi tải lại. Trang tiếp dùng cursor nếu có hơn20mẫu; tìm rỗng khác lỗi bộ lọc/DB.
3. Mở chi tiết, chọn đúng một SKU size/màu; kiểm tra lại tình trạng hàng. Bảng size có thể mở bằng bàn phím. Xem chưa giữ hàng.

## Demo Manager

Đăng nhập manager@modeva.test bằng mật khẩu riêng ở .credentials local, chọn Sản phẩm từ workspace. Không đưa mật khẩu lên Git.

1. Danh mục: tạo tên+slug, sau đó chọn lại danh mục, chuyển published. Parent không tự trỏ hoặc tạo cycle.
2. Thông tin sản phẩm: tạo tên, slug, danh mục, mô tả và lý do. Bản mới draft; chọn lại ở danh sách để sửa.
3. SKU: chọn mẫu; tạo code/size/màu/giá nguyên VNĐ. SKU mới not_for_sale. Chọn lại SKU, chuyển active. Code/tổ hợp không sửa hoặc dùng trùng; SKU có version riêng.
4. Ảnh: chọn đúng ảnh linen kem hoặc cotton đen đã có quyền; nhập alt đúng mẫu. Đây là ảnh AI mô phỏng và nguồn được lưu tự động.
5. Bảng size: mỗi dòng theo định dạng M; Vòng ngực; 96. Size phải thuộc SKU mẫu, cm, giá trị lớn hơn0 và không quá300. Ghi cách đo và source/version mô phỏng. Không dùng số đo tưởng tượng để bán hàng thật.
6. Công bố: đọc xác nhận. Nếu thiếu category published, active SKU, ảnh hoặc bảng size có nguồn thì bị chặn. Mở trang public để kiểm.
7. Ngừng công bố: đọc xác nhận; public trả404 và giữ lịch sử/SKU. Không xóa cascade. Mọi thao tác có lý do và audit; dữ liệu stale cần tải lại.

Khi chưa rõ kết quả mạng, giữ nguyên nội dung và gửi lại; client giữ cùng ý định. Không đổi nội dung để né lỗi. API có If-Match/Idempotency-Key, unknown202 và own operation recovery. API-047 nay hỗ trợ catalogue theo actor/action hiện hành.

Nội dung chính sách: chọn thao tác tương ứng, nhập loại shipping/returns/contact/about, tiêu đề, nội dung và source mô phỏng; xác nhận công bố. Mỗi lần thêm một revision, giữ bản cũ; không tự đổi rule phí/thời hạn. Khách đọc tại /thong-tin và link footer. Nếu phiên bản thay đổi, tải lại thao tác trước khi gửi.

## Kho và các vai trò khác

Warehouse chỉ đọc identity/tên/SKU/bảng size và gửi đề xuất tên/mã vào registry. Đề xuất không tự sửa master, giá hoặc kho. Chưa có màn Manager duyệt hàng đợi đề xuất; đây là giới hạn workflow hiện tại. Admin/Sales/Customer không được phép vào màn quản trị catalogue; API kiểm độc lập với menu.

## Runtime API

| IDs | Đã hiện thực |
|---|---|
| API-008…011 | Categories published, search/filter/sort/keyset, product detail, public availability |
| API-013…014 | Catalogue list/detail, master hoặc identity theo quyền |
| API-015…020 | Category create/patch, product draft create/patch/publish/retire |
| API-021…025 | SKU create/patch, media/guide replace, identity proposal |
| API-047 | Mở rộng own catalogue lookup, current authority trước recovery |
| API-012/048/049 | Public policy, protected list có bindingVersion và append publication revision |
| API-050/051 | Danh mục vận hành list/detail theo scope |

Có22route-method pairs mới; tổng40business route-method pairs cùng2health kỹ thuật. Đây là coverage route trong phạm vi trên, không112API hoặc toàn nhánh fullscope. Work list dùng limit/cursor đúng contract. Full media/collections chưa triển khai.

## Kiểm tra

pnpm verify:catalogue chạy lint/typecheck/unit/Mongo/build,4foundation+10account+8catalogue browser, peers và audit prod, ghi receipt riêng bước 09.03. pnpm verify:catalogue-evidence kiểm freshness. Ảnh và nguồn bước 09.01/bước 09.02 giữ snapshot lịch sử; freshness của chúng không phải app hiện tại. E2E dùng DBtest riêng; ca foundation tắt/bật Mongo thật nên chạy lúc không có tác vụ demo ghi.

[ADR](ADR-003-CATALOGUE.md) · [Review](../project-control/REVIEW_P09_03.md) · [Receipts](evidence/p09-03/validation.json).
