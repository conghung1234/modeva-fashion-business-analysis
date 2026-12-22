# MODEVA — User Stories web core: khách và vận hành

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-038 |
| Phần / ngày | bước 04.05/06 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| Hiện có | 40/40 stories, 120 AC canonical dự thảo |

[AC Gherkin chung](../ACCEPTANCE_CRITERIA.md) · [UC](../use-cases/README.md) · [Nguồn JSON](../web-core-stories.json).

Tập trung web core:20 stories khách và20 stories vận hành/quản trị, FR được nối theo nhu cầu thật. Public/Guest chỉ own/public; staff theo scope, Admin technical tách quyền kinh doanh. Gợi ý điểm chạm là đầu vào thiết kế, chưa UI/code/Screen ID hoặc scope đã duyệt. Backlog và phụ thuộc được lập riêng tại bước 04.06; số story không là số feature/effort.

Từng story dẫn BRL canonical theo đúng rule UC/Rn trong [catalogue bước 04.07](../BUSINESS_RULES_CATALOGUE.md). AC là ID toàn cục, giữ60 AC đầu; scenario cũ UC không được đánh số lại thành AC. Chỉ cấp40 stories/120 AC khi đã đủ file; ID mới sau đó tiếp US-041/AC-121. Các FR ngoài core giữ ở nguồn, chưa triển khai trong lượt này.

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
| [US-021 — Quản lý catalogue thực bán](US-021.md) | Store Manager, Warehouse Staff | FR-001, FR-031 | UC-014 | Quản trị sản phẩm / nội dung công bố |
| [US-022 — Kiểm tra phản ánh giao nhận](US-022.md) | Sales Staff, Store Manager | FR-032, FR-028 | UC-027 | Vận hành / phản ánh giao nhận |
| [US-023 — Tiếp nhận yêu cầu mua đa kênh](US-023.md) | Sales Staff, Store Manager | FR-004, FR-005 | UC-015 | Yêu cầu mua / hồ sơ liên quan |
| [US-024 — Bàn giao việc và người phụ trách](US-024.md) | Sales Staff, Store Manager | FR-007, FR-004, FR-016 | UC-015 | Hàng đợi việc / bàn giao ca |
| [US-025 — Xác nhận và xử lý đơn được giao](US-025.md) | Sales Staff, Store Manager | FR-006, FR-014 | UC-015 | Danh sách đơn / xử lý đơn |
| [US-026 — Sửa đơn theo field và mốc](US-026.md) | Sales Staff, Store Manager | FR-016 | UC-015 | Chi tiết đơn / sửa có kiểm soát |
| [US-027 — Soạn hàng theo đúng SKU](US-027.md) | Warehouse Staff, Sales Staff, Store Manager | FR-014, FR-028 | UC-016 | Việc soạn hàng |
| [US-028 — Bàn giao và ghi xuất một lần](US-028.md) | Warehouse Staff, Sales Staff, Store Manager | FR-014, FR-025, FR-028 | UC-016 | Bàn giao hàng / kết quả giao |
| [US-029 — Xét hủy và theo dõi chặn giao](US-029.md) | Sales Staff, Store Manager | FR-015, FR-010, FR-018 | UC-017 | Vận hành / xét hủy |
| [US-030 — Kiểm nhận và xét điều kiện trả](US-030.md) | Warehouse Staff, Store Manager | FR-020, FR-023 | UC-018, UC-020 | Hậu mãi / kiểm nhận và xét trả |
| [US-031 — Duyệt đề nghị hoàn mô phỏng](US-031.md) | Store Manager | FR-022 | UC-019 | Hậu mãi / xét duyệt hoàn |
| [US-032 — Thực hiện và tra hoàn mô phỏng](US-032.md) | Store Manager | FR-022 | UC-019 | Hoàn mock / kết quả xử lý |
| [US-033 — Nhận kho và phân loại hàng](US-033.md) | Warehouse Staff, Store Manager | FR-023, FR-025, FR-028 | UC-020 | Nhập kho / kiểm nhận |
| [US-034 — Kiểm kê và đề nghị điều chỉnh](US-034.md) | Warehouse Staff, Store Manager | FR-024, FR-025 | UC-021 | Kiểm kê / đề nghị lệch |
| [US-035 — Duyệt và áp điều chỉnh có căn cứ](US-035.md) | Store Manager | FR-024, FR-025 | UC-021 | Kiểm kê / xét và áp điều chỉnh |
| [US-036 — Quản lý khuyến mãi và quota core](US-036.md) | Store Manager | FR-019, FR-017, FR-018 | UC-022 | Quản trị ưu đãi / mã core |
| [US-037 — Ghi thu quầy và đối soát COD](US-037.md) | Sales Staff, Store Manager | FR-012, FR-026, FR-028 | UC-023, UC-026 | Thu mock / đối soát COD |
| [US-038 — Bán tại quầy bằng nguồn chung](US-038.md) | Sales Staff, Store Manager | FR-011, FR-012, FR-006, FR-010, FR-017, FR-018, FR-028 | UC-026 | POS / kết quả bán quầy |
| [US-039 — Xem báo cáo và tra dòng nguồn](US-039.md) | Store Manager, Sales Staff | FR-027, FR-028 | UC-024, UC-023 | Báo cáo core / dòng nguồn |
| [US-040 — Quản trị nhân viên và tập quyền](US-040.md) | Admin, Store Manager | FR-030 | UC-025 | Quản trị nhân viên / quyền |

[Product Backlog/DoR/DoD](../../08-product-backlog/PRODUCT_BACKLOG.md) · [Sprint candidate](../../08-product-backlog/SPRINT_BACKLOG.md). Đây là kế hoạch Proposed, chưa sprint cam kết hoặc actual implementation.
