# Tiến độ MODEVA

## Footer liên hệ và giờ mở cửa — hiện hành

Đã thêm địa chỉ 33B Tân Trụ, phường Tân Sơn, Thành phố Hồ Chí Minh; điện thoại 0989413460; email anhhung202008@gmail.com. Icon ghim/điện thoại/phong bì/đồng hồ theo mẫu, giữ giao diện MODEVA trắng/xanh. Giờ: Thứ 2–Thứ 6 7:00–22:00; Thứ 7–CN 6:30–23:00. Footer dùng chung mọi trang, có tel/mailto và responsive; không đổi DB hoặc dữ liệu catalogue.

Kiểm UI trên 3 route ×5 chiều rộng Passed. Full **local** regression: 75 unit / 273 Mongo / 164 browser Passed, 342 source hashes/101 ảnh; [receipt](docs/09-development/evidence/footer/validation.json), [UI receipt](docs/09-development/evidence/footer/ui-check.json), [guide](docs/09-development/FOOTER_CONTACT_GUIDE.md). Receipt local chạy trước commit gom, baseCommit là nền 503ff3f, mã thực kiểm theo sourceSha256; không gọi đó là CI của commit nền. CI bản push được gắn với commit tại [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml). Không tạo commit vụn chỉ để lưu trạng thái CI.

Quy ước Git mới đã lưu trong AGENTS.md: gom theo tính năng/bản sửa/đầu ra quan trọng; push ngay mốc hoàn thành, không tự squash/reset/force-push lịch sử. Bước tiếp prompt chính vẫn là dữ liệu giao dịch demo trong NEXT_STEPS.

## Bộ sưu tập và phạm vi nghiệp vụ hiện có

**Đã thêm lựa chọn Nam/Nữ và 100 mẫu mới:** 45 mẫu nam, 45 mẫu nữ, 10 bộ unisex áo nối liền quần. Tổng catalogue demo hiện có **160 sản phẩm / 638 SKU / 11 danh mục**, vẫn 50 khách giả lập và 5 staff. Mục Gợi ý nổi bật và hai hình hero giữ nguyên; khu gợi ý mới cùng lối vào collection ở trang catalogue là phần bổ sung.

## Hành vi và nguồn

Nam/Nữ là lựa chọn bộ sưu tập, không là giới tính bắt buộc của hồ sơ. Các nhóm curated dùng categories/categoryIds có sẵn, public catalogue lọc categoryId và cursor hiện hành; không suy từ tên/màu, không thêm field/endpoint/quyền. Khu gợi ý hiển thị 8 mẫu riêng của từng nhóm; bộ unisex nằm ở khu độc lạ riêng và xuất hiện trong cả hai trang xem toàn bộ. Thiếu dữ liệu và lỗi tải có trạng thái riêng, không quay về danh sách tất cả khi chưa có category.

10 bộ liền thân: Siêu nhân Sao Băng, Khủng long Rừng Xanh, Gián Phi Hành, Phi hành gia Mặt Trăng, Rồng Lửa, Cá mập Đại Dương, Ong Mật, Gấu Trúc, Cánh Cụt và Robot Tương Lai. 12 atlas AI mới/100 ô sử dụng, prompt/hash/kích thước và review lưu rõ; 8 ô dự phòng không cộng thành sản phẩm. Màu ảnh có SKU tương ứng, màu thứ hai chưa có ảnh riêng được ghi rõ. Hai ảnh hero và atlas cũ giữ nguyên.

Seed thực đã thêm 503 document vào DB showcase đang dùng: 3 category +100 product +400 SKU. ID ổn định, ownership guard/preflight BSON giữ dữ liệu cũ; không reset users/password/lock/grants. 60 mẫu cũ không bị ép phân loại lại. Không sửa `.env.local`, không ghi stock/đơn/tiền/khuyến mãi. Availability thiếu nguồn vẫn unknown. Credential private/ignored, không lên GitHub. `pnpm showcase:dev` mở tại cổng 4700.

## Kiểm chứng bộ sưu tập trước thay đổi footer

Full `pnpm verify:aftersales` trên Ubuntu/Chromium: **75 unit / 273 Mongo / 164 browser Passed**, lint/typecheck/build/peers/audit; [CI đúng source `cbcd096`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), [runtime receipt](docs/09-development/evidence/collections/validation.json), [CI receipt](docs/09-development/evidence/collections/ci.json). 342 source hashes / 101 ảnh runtime. `pnpm verify:aftersales-evidence` kiểm freshness riêng; commit tài liệu/bằng chứng không đổi nguồn đã kiểm.

Local: check (75 unit), build, 5 Mongo showcase và 6 browser showcase Passed. Mongo quan sát nâng từ 60, giữ toàn bộ bản ghi cũ/accounts rồi thêm 503; lặp không sinh trùng, chỉnh catalogue báo no-overwrite. Browser đi 50+50+50+10, lọc đúng Nam/Nữ, giữ hrefs nổi bật và src hero, 10 bộ đủ 4 SKU, tương tác Space và reflow 320/390/768/1440. Link bỏ qua nội dung giữ Tab/Enter và chỉ hiện khi focus, tránh vẽ lạc trong capture dài. Kết quả local không cộng lặp vào CI. Seed thực và verify đạt 160/11/638/50/5. Kiểm link/tài liệu và hai contract generator tách khỏi runtime, không phải UAT.

Code/ảnh/seed/UI/tests đã push trong `cbcd096`; commit cuối chỉ docs/evidence xem Git log. Model vẫn 6 vai trò/24 collection/368 field, 99 business +2 health so với 112 API/120 AC còn partial. Đặc tả mở rộng mới không phải xác nhận đủ 120 AC cũ.

**Bước tiếp trong prompt chính vẫn là dữ liệu giao dịch:** 300 đơn/6 tháng, 10 khuyến mãi, kho–tiền–hủy–trả/reviews/hết-sắp-hết có nguồn và đối soát. Phần này chưa seed các luồng đó. Reporting 10 công thức đã có, thiếu exchange/history/incoming vẫn null/incomplete. Full exchange/amendments/POS/social/production adapters/UAT/load/restore/deploy còn backlog; dữ liệu và ảnh là mô phỏng, không KPI/ROI hoặc business sign-off.

[Hướng dẫn lựa chọn](docs/10-demo-data/COLLECTIONS_GUIDE.md) · [Nguồn ảnh và prompt](docs/10-demo-data/ASSET_CREDITS.md) · [Review](docs/project-control/REVIEW_COLLECTIONS.md) · [Bước tiếp](NEXT_STEPS.md).
