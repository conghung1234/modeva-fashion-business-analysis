# MODEVA — User Stories khách hàng cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-038 |
| Phần / ngày | P04-05 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| Hiện có | 20/20 stories, 60 AC canonical dự thảo |

[AC Gherkin chung](../ACCEPTANCE_CRITERIA.md) · [UC](../use-cases/README.md) · [Nguồn JSON](../web-core-stories.json).

Tập trung hành trình khách để chuẩn bị thiết kế web: tài khoản → tìm/chọn hàng → giỏ/giá → thông tin/xác nhận đơn → tiền mock/COD → lịch sử/theo dõi → yêu cầu hậu mãi. Public/Guest không tự quyền account/đơn; action conditional thiếu proof/policy thì deny/chờ. Gợi ý điểm chạm là đầu vào thiết kế, chưa UI/code/Screen ID. Không nhận làm đủ31 FR vận hành hoặc40 stories toàn Phase4.

BRL canonical chưa có: từng story dẫn đúng rule cục bộ trong UC và ghi Planned, không cấp BRL giả. AC-001 trở đi là ID toàn cục có thật; scenario cũ trong UC không được đánh số lại thành AC. P04-06 tiếp tục US-021/AC sau ID cuối hiện có. Wishlist/NCC/cảnh báo/review/notification và đổi size đầy đủ sau core tiếp tục giữ ở nguồn, chưa mở trong lượt này.

| Story | Vai trò | FR | UC | Điểm chạm đề xuất |
|---|---|---|---|---|
| [US-001 — Đăng ký tài khoản khách](US-001.md) | Guest | FR-029 | UC-001 | Đăng ký |
| [US-002 — Đăng nhập đúng phạm vi](US-002.md) | Guest, Customer | FR-029 | UC-002 | Đăng nhập |
| [US-003 — Đăng xuất phiên hiện tại](US-003.md) | Customer | FR-029 | UC-003 | Đăng xuất / trạng thái phiên |
| [US-004 — Cập nhật hồ sơ và địa chỉ hiện hành](US-004.md) | Customer | FR-005, FR-029 | UC-004 | Hồ sơ và địa chỉ |
| [US-005 — Khám phá danh mục công khai](US-005.md) | Guest, Customer | FR-002 | UC-005 | Trang chủ / danh mục |
| [US-006 — Tìm kiếm và lọc sản phẩm](US-006.md) | Guest, Customer | FR-002 | UC-006 | Tìm kiếm / bộ lọc / danh sách |
| [US-007 — Xem chi tiết và chọn đúng biến thể](US-007.md) | Guest, Customer | FR-002, FR-003 | UC-007 | Chi tiết sản phẩm / chọn size-màu |
| [US-008 — Quản lý giỏ theo SKU](US-008.md) | Customer, Guest | FR-008 | UC-008 | Giỏ hàng |
| [US-009 — Xem giá và xét một mã ưu đãi](US-009.md) | Customer, Guest | FR-017, FR-018 | UC-009 | Giỏ / tổng tiền checkout / mã ưu đãi |
| [US-010 — Xác nhận thông tin cho lần mua](US-010.md) | Customer, Guest | FR-009, FR-006 | UC-010 | Checkout / thông tin giao nhận |
| [US-011 — Đặt hàng với kết quả có thể tra](US-011.md) | Customer, Guest | FR-006, FR-009, FR-010, FR-018 | UC-010 | Checkout / kết quả đặt hàng |
| [US-012 — Chọn COD và hiểu nghĩa vụ tiền](US-012.md) | Customer, Guest | FR-009, FR-012 | UC-010 | Checkout / lựa chọn COD / kết quả đơn |
| [US-013 — Thanh toán online mô phỏng](US-013.md) | Customer, Guest | FR-013 | UC-011 | Thanh toán mock / kết quả thanh toán |
| [US-014 — Đọc chính sách và liên hệ](US-014.md) | Customer, Guest | FR-031 | UC-005 | Chính sách / liên hệ / giới thiệu |
| [US-015 — Xem lịch sử đơn của mình](US-015.md) | Customer | FR-029, FR-014 | UC-012 | Tài khoản / danh sách đơn |
| [US-016 — Theo dõi một đơn đã chứng minh quyền](US-016.md) | Customer, Guest | FR-014, FR-029, FR-028 | UC-013 | Chi tiết đơn / tiến độ |
| [US-017 — Gửi yêu cầu hủy và biết kết quả](US-017.md) | Customer, Guest | FR-015, FR-010, FR-018 | UC-017 | Chi tiết đơn / đề nghị hủy |
| [US-018 — Gửi và theo dõi yêu cầu trả hàng](US-018.md) | Customer, Guest | FR-020 | UC-018 | Hậu mãi / case trả hàng |
| [US-019 — Gửi đề nghị hoàn tiền từ case của mình](US-019.md) | Customer, Guest | FR-022 | UC-018, UC-019 | Hậu mãi / đề nghị hoàn |
| [US-020 — Phản ánh tranh lệch giao nhận](US-020.md) | Customer, Guest | FR-032, FR-028 | UC-027 | Chi tiết đơn / phản ánh giao nhận |
