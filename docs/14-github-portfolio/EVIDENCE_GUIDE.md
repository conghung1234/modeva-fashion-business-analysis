# Cách đọc bằng chứng và giới hạn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-280 |
| Ngày rà | 2026-12-22 |

## Loại bằng chứng

| Loại | Nguồn | Chứng minh / không chứng minh |
|---|---|---|
| Thiết kế | diagrams, wireframes, selected UI reference | Mô hình/ý đồ thiết kế; không phải screenshot tính năng đã chạy |
| Website screenshot | [HTTPS container home](../09-development/evidence/phase13/container-home-1440.png) | Runtime thật, fixture đủ300đơn; không ảnh chụp online |
| Dashboard screenshot | [Manager report](../09-development/evidence/phase13/demo/report-1440.png) |300đơn mô phỏng và source drill-down; không doanh thu thật |
| Release CI đầy đủ | [30e225d run](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331), [receipt](../09-development/evidence/phase13/ci.json) |92unit/284integration/170browser,6HTTPS groups;141TC Passed/9Blocked,14/15SimulatedUAT; chỉ đúng source đó |
| CI auto-deploy mới hơn | [e8ce730 run](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51081127844) | Application QA hardGate Passed; full run Failed ở container smoke, không gọi release mới Passed |
| Online | [MODEVA](https://modeva-demo.onrender.com) | Owner gửi ảnh Render Live của3ac01a0; local restore receipt riêng Passed24collections/18141documents; không full live acceptance |

## Screenshot provenance

[portfolio-map.json](portfolio-map.json) ghi path và SHA256 của logo/preview dùng trong portfolio. Ảnh runtime lấy nguyên byte từ bằng chứng Phase13 đã có; checker xác minh cả SHA256 trong runtime/deployment receipts. Không dùng ảnh foundation chỉ có2sản phẩm làm đại diện cho dataset160products: README dùng container-home. Product art là ảnh AI, screenshot là trang web render thật với ảnh đó. Các ảnh người dùng gửi để hướng dẫn deploy giữ trong hội thoại, không tự đưa private desktop capture lên public GitHub.

## Lỗi và giới hạn còn mở

- Live đăng nhập đã trả403 ORIGIN_REJECTED khi gửi từ origin thật; origin tạm modeva.invalid đi qua guard và trả401 cho tài khoản không tồn tại. Cần sửa APP_ORIGIN trong môi trường hosting, không bỏ guard; Phase14 chưa thực hiện sửa.
- Auto-deploy YAML đã đặt commit nhưng chưa có bằng chứng Dashboard Auto-Deploy=On Commit. Git push không thay bằng xác nhận provider.
- CI e8ce730 thất bại sau Docker build ở smoke stage; log đã được đọc riêng, không công bố credential. Application QA Passed không che failure đó. Theo dõi CI phase14 riêng; không sửa assertion hoặc nhận lại receipt cũ để xanh.
- Các yêu cầu giao diện4sản phẩm, policy30ngày đã duyệt, sửa auth và QR MoMo cá nhân đang tạm hoãn theo yêu cầu ưu tiên Phase14. Chưa có ảnh QR để gắn; nút đã chuyển khoản không được tự chứng minh đã nhận tiền.
- [Known issues](../13-deployment-handover/KNOWN_ISSUES.md) ghi native exchange, POS/amendments, reviews/incoming/wishlist/promotion gaps, report nulls, load và business acceptance. Mục chưa có tài khoản hosting trong tài liệu cũ đã được thông tin online hiện hành ở đây thay thế; giữ lịch sử.

Không cấp tài khoản staff công khai; truy cập báo cáo cần quyền Manager. Người xem tái tạo fixture local bằng guide, không lấy credential từ ảnh. Không seed hoặc restore lại Atlas để phục vụ portfolio. Mọi số liệu về doanh thu/ROI trong business case là giả định, không kết quả kinh doanh đã xác minh.
