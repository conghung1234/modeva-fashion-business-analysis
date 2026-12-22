> Kết quả cuối: **74 unit / 272 Mongo / 162 browser Passed**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51004751733) và [runtime receipt](../09-development/evidence/showcase/validation.json); 322 source hashes / 95 ảnh. Kiểm freshness tách khỏi runtime; đây là self-review.

# Review dữ liệu demo: catalogue và tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-058 |
| Trạng thái | Self-review; kết quả CI cuối tại PROGRESS |
| Nguồn | MASTER_PROMPT Phase10; WP-10, phần đầu trong hai phần |

[Hướng dẫn](../10-demo-data/SHOWCASE_GUIDE.md) · [Nguồn ảnh và prompt](../10-demo-data/catalogue-assets.json).

| Yêu cầu → consumer / phản ví dụ | Assertion hoặc xử lý |
|---|---|
| Quy mô demo → public API; trang đầu 50 bị gọi là đủ 60 | Browser đi cursor 50+10, không trùng ID, hết cursor; Mongo kiểm 8 danh mục/60 mẫu/238 SKU |
| 50 khách/5 staff → auth; chỉ tạo hồ sơ không đăng nhập được | 55 tài khoản `.test`, liên kết 50 customer; login 5 staff và customer sinh mới, wrong password bị từ chối |
| Seed an toàn → CLI/migration; cấu hình nhầm DB đang dùng | Tên namespace sinh mới, localhost và opt-in; từ chối production/remote/tên thường; sourceRef và migration receipt cùng transaction |
| DB có tên hợp lệ nhưng thuộc lần chạy khác | requireShowcaseOwner kiểm namespace/sourceRef, không nhận DB chưa rõ nguồn; test foreign owner reject |
| Chạy lặp làm reset password/khóa/quyền hoặc tăng số bản ghi | Snapshot BSON users/customers/catalogue/store trước/sau; cố ý khóa staff rồi seed lại vẫn giữ nguyên; catalogue inserted=0 |
| Người dùng sửa mô tả sau seed | Preflight BSON báo SHOWCASE_CATALOGUE_CHANGED_NO_OVERWRITE, giữ nguyên mô tả; không force/reset |
| Mất receipt/gián đoạn | Receipt private ghi trước seed; ID ổn định và unique index; không tự nhận DB đã tồn tại khi thiếu ownership |
| Ảnh đẹp nhưng không tương ứng SKU | Màu đại diện phải có SKU; mô tả nói rõ màu thứ hai chưa có ảnh riêng; manifest lưu prompt/kích thước/hash, 64 ô review và chỉ 58 ô dùng |
| Crop chỉ đúng hàng đầu hoặc ảnh lazy chưa tải | Unit kiểm panel0/7 và out-of-range; browser mở denim hàng dưới ở 320/390/768/1440, cuộn frame và decode ảnh trước screenshot |
| Editor mở mẫu mới lại mặc định ảnh sơ mi cũ | Browser chọn mẫu từ DB, mở thao tác media và kiểm current assetKey; thư viện editor lấy registry chung |
| Dữ liệu chưa có kho nhưng hiển thị sẵn hàng hoặc báo cáo complete0 | SKU availability unknown; browser Manager nhận report incomplete/null, các role còn lại 403; không seed money/stock/order |
| Credential lọt vào ảnh/artifact/Git | File dưới .credentials ignored; runtime receipt chỉ counts/hash/path và ảnh công khai; không in mật khẩu |
| Dữ liệu mô phỏng bị gọi là hoàn thành toàn bộ dự án | Không thêm endpoint/model field; 99 business +2 health, 112 API/120 AC còn partial; 300 đơn/6 tháng,10 khuyến mãi và luồng kho–tiền thuộc phần sau |

Tự review không thay QA độc lập hoặc nghiệm thu kinh doanh. Local seed chạy lại và verify thành công trên DB showcase riêng, không đổi `.env.local`; test dùng namespace khác và chỉ cleanup DB có ownership khớp. Kết quả hồi quy toàn bộ, CI đúng source và source freshness được ghi tại [PROGRESS](../../PROGRESS.md), không cộng lặp các run local.
