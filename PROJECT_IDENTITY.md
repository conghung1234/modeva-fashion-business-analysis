> Báo cáo có nguồn hiện hành:10 công thức, API tổng/nguồn và giao diện; coverage còn thiếu được giữ null. 70 unit / 268 Mongo / 158 browser trong [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474); [guide](docs/09-development/REPORTING_GUIDE.md). Các đoạn báo cáo “chưa bắt đầu” bên dưới là lịch sử.

# MODEVA — Fashion & Everyday

MODEVA là portfolio mô phỏng thương mại thời trang và vận hành cửa hàng, thể hiện cả năng lực Developer và Business Analyst. Chưa mở bán, chưa production hoặc full UAT.

Nhận diện hiện hành do người dùng chọn: M đen/xanh, wordmark MODEVA và Fashion & Everyday; trắng/xanh dương, Be Vietnam Pro và các khối bo góc. [Logo và UI nguồn](docs/09-development/BRAND_REFRESH.md), [Design System](designs/design-system/DESIGN_SYSTEM.md). Quần áo giữ màu gốc; dữ liệu giá/size/tồn và chính sách phải có nguồn.

Stack ghim: Next.js/React, TypeScript, Node24, pnpm11, MongoDB8 replica set. Sáu vai trò: Guest, Customer, Sales Staff, Warehouse Staff, Store Manager, Admin. Mô hình chuẩn gồm24collection/368field; quyền, phân công và nguồn thực thi được kiểm tại server.

Phạm vi đã có: account/catalogue, nhập/kiểm kê/điều chỉnh tồn, cart/quote/checkout, mock payments, order work, packing/handoff/delivery, delivery disputes, COD, completion/cancellation và return/refund có nguồn. 99 business route-method pairs +2 health; thiết kế112API/120AC chưa hoàn thành toàn bộ.

[README tiếng Việt](README.vi.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Tiến độ](PROGRESS.md) · [Bước tiếp](NEXT_STEPS.md). Original prompt và nguồn lịch sử giữ tại `docs/project-control`; nhãn giai đoạn không dùng làm tên sản phẩm hoặc tên tính năng. Các khóa dữ liệu nội bộ giữ tương thích.
