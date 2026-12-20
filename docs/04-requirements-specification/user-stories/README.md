# MODEVA — User Stories khách hàng cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-038 |
| Phần / ngày | P04-05 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| Hiện có | 7/20 stories, 21 AC canonical dự thảo |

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
