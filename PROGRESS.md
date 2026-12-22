# Tiến độ MODEVA

**Hoàn thành phần đầu dữ liệu demo theo prompt chính:** 60 sản phẩm, 8 danh mục, 238 SKU, 50 khách hàng giả lập và 5 nhân viên. DB showcase riêng; dữ liệu được đọc qua API/Mongo thật, không thay bằng mảng sản phẩm trên UI. Giữ nhận diện trắng–xanh, logo đã chọn và màu nguyên bản của quần áo.

## Phạm vi và an toàn dữ liệu

Hai mẫu/6 SKU nền giữ nguyên; thêm 58 mẫu × 4 SKU và 6 danh mục. 8 atlas AI có prompt/kích thước/SHA256 và credits, 58 ô dùng, 6 ô chưa dùng. Mỗi ảnh đại diện có màu SKU tương ứng; màu thứ hai chưa có ảnh riêng được ghi rõ. Bộ chọn media quản trị giữ đúng ảnh hiện tại.

`pnpm showcase:seed` tạo namespace localhost riêng có ownership sourceRef và receipt private. Chạy lặp giữ nguyên password/hash/lock/quyền/hồ sơ/catalogue/store; catalogue bị chỉnh thì báo xung đột, không ghi đè. Không sửa `.env.local` hoặc DB đang dùng. Credential `.test` ngẫu nhiên chỉ lưu tại `.credentials/showcase.json`, đã kiểm ignored; không đưa lên GitHub/artifact. Mở demo bằng `pnpm showcase:dev` tại cổng 4700.

**Chưa hoàn tất toàn bộ dữ liệu demo:** phần này không seed đơn, tồn kho, tiền hay khuyến mãi. Availability vẫn unknown khi chưa có nguồn. 300 đơn/6 tháng, 10 khuyến mãi, luồng nhập/xuất/hủy/trả và các tình huống hết/sắp hết/review thuộc phần tiếp nối; phải đi qua producer nghiệp vụ và đối soát, không cấy số báo cáo giả.

## Kiểm chứng bản cuối

Full `pnpm verify:aftersales` bao gồm reporting và showcase trên Ubuntu/Chromium: **74 unit / 272 Mongo / 162 browser Passed**, lint/typecheck/build/peers/audit. [CI đúng source `0176c1f`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51004751733) · [CI receipt](docs/09-development/evidence/showcase/ci.json) · [runtime receipt](docs/09-development/evidence/showcase/validation.json): 322 source hashes / 95 ảnh runtime. `pnpm verify:aftersales-evidence` kiểm freshness riêng; commit tài liệu/bằng chứng không đổi nguồn đã kiểm.

Local: check 74 unit, build, 4 Mongo showcase và 4 browser showcase Passed. Browser kiểm pagination 50+10, 8 danh mục, 4 biến thể/mẫu, đăng nhập 5 staff và customer mới, report authority, media editor và reflow 320/390/768/1440. Seed thực + seed lặp + verify đạt 60/8/238/50/5; lần lặp inserted=0 và `.env.local` không đổi. Không cộng lặp các run local vào tổng CI. Hai contract generator --check và document/link checks là kiểm tài liệu riêng, không phải runtime/UAT.

Các phần đã push: `153da1f` dữ liệu/ownership/ảnh/tests; `0176c1f` browser/media editor/CI/guide; nhóm cuối docs/evidence xem Git log. Model vẫn 6 vai trò/24 collection/368 field, 99 business route-method +2 health so với thiết kế 112 API/120 AC còn partial. Không đồng nhất việc chuyển sang dữ liệu demo với hoàn thành toàn bộ chức năng của prompt.

Báo cáo đã có 10 công thức, quyền Manager, kỳ [start,end), UTC/offset/asOf và nguồn phân trang; missing exchange/history/incoming giữ null/incomplete. Các phần còn thiếu gồm full exchange, general amendments, POS/social, production bank/carrier, full UAT/load/restore/deploy. Không tuyên bố KPI/ROI hoặc nghiệm thu kinh doanh thực.

[Hướng dẫn demo](docs/10-demo-data/SHOWCASE_GUIDE.md) · [Credits/prompt ảnh](docs/10-demo-data/ASSET_CREDITS.md) · [Review](docs/project-control/REVIEW_SHOWCASE.md) · [Bước tiếp](NEXT_STEPS.md).
