# Review nhận diện MODEVA mới

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-056 |
| Trạng thái | Self-review đã xử lý finding; runtime/CI mô phỏng Passed, không phải full UAT |

[Nguồn và phạm vi](../09-development/BRAND_REFRESH.md) · [Tiến độ](../../PROGRESS.md).

| Consumer / phản ví dụ | Assertion hoặc bằng chứng | Xử lý |
|---|---|---|
| Header thêm ô tìm kiếm làm nhãn biểu mẫu bị trùng | `Guest searches and filters from the UI…` không chọn được duy nhất input; 18 ca chạy lại Passed | Đặt accessible name rõ “Tìm nhanh sản phẩm”; không bỏ test lọc |
| Client ghi credit mới nhưng server chỉ chấp nhận credit cũ | `Manager prepares SKU, media and size guide…` nhận422 thay vì200 | Một nguồn credit/rights dùng chung, server chấp nhận đúng legacy đã kiểm |
| Đổi ảnh làm sản phẩm/đơn cũ mất đọc hoặc bị ghi ngầm | Mongo test `resolves reviewed legacy media…` đọc được public path/credit mới, DB vẫn giữ nguyên; credit lạ404 | Giữ asset keys và provenance gốc, projection phản ánh ảnh đang phục vụ |
| Dùng cover cắt áo/mặt | So sánh screenshot desktop đầu với ảnh sau sửa; viewport320/390/768/1440 | Crop giữ nguyên tỷ lệ cho sản phẩm, canh đỉnh ảnh người mẫu |
| Sao chép claim trong reference tạo số hàng/policy sai | Đọc trang chủ và `loadShowcase`, giá/size DB; không200SKU/2H/30ngày/cart2 | Chỉ hai sản phẩm thật của demo; thêm giỏ qua chọn biến thể |
| Xóa ảnh cũ nhưng README còn trình bày chúng như hiện hành | 1.018 render cũ xóa khỏi current tree, links lịch sử gắn commit gốc | Screenshot mới chỉ ghi từ runtime; không sửa lịch sử Git |
| Shared styles làm lỗi biểu mẫu/thu hồi quyền/recovery | Chuỗi browser đầy đủ từ account qua return/refund trên CI | Giữ guard/DTO/transaction/hint và kiểm lại thực tế; không lấy visual preview thay tests |

Đã đọc assertion thay vì chỉ tên test. Không coi self-review là QA độc lập, full WCAG audit hoặc nghiệm thu nghiệp vụ. Unit/typecheck/build, Mongo, browser, document links, token contrast và CI được ghi tách biệt. Run đầu thất bại, run sau source thay đổi hoặc fixture bị chặn không được công bố Passed receipt.

Kết quả cuối: **59 unit / 265 Mongo / 154 browser**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093), [receipt](../09-development/evidence/brand-refresh/validation.json). 292 source hashes / 89 screenshot; [freshness và tiến độ](../../PROGRESS.md). Bộ chọn giỏ/đơn được đổi sang landmark banner/contentinfo để khớp điều hướng mới; vẫn kiểm cart isolation, owned order và persistence.
