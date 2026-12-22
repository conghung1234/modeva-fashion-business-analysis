> Hiện hành: Nam/Nữ và100 mẫu mới (45 nam/45 nữ/10 bộ liền thân unisex), tổng160 sản phẩm/638SKU/11danh mục; giữ nổi bật và hero. **75 unit / 273 Mongo / 164 browser Passed**, [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), [guide](docs/10-demo-data/COLLECTIONS_GUIDE.md). Lịch sử bên dưới không thay trạng thái tại PROGRESS; bước tiếp vẫn là dữ liệu giao dịch.

> Hero bên phải: người mẫu AI mặc đầm xanh nhạt, đội nón cói và kính đen; giữ nguyên hình bên trái. 74 unit / 272 Mongo / 162 browser Passed, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51007866018); [nguồn/prompt](docs/10-demo-data/hero-summer-dress.json). Lịch sử bên dưới giữ nguyên; bước tiếp vẫn là dữ liệu giao dịch demo.

> Hiện hành: dữ liệu demo phần catalogue/tài khoản đã xong: 60 sản phẩm / 8 danh mục / 238 SKU / 50 khách / 5 staff, DB riêng và seed an toàn. **74 unit / 272 Mongo / 162 browser Passed**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51004751733), [hướng dẫn](docs/10-demo-data/SHOWCASE_GUIDE.md). Tiếp theo là 300 đơn/6 tháng và 10 khuyến mãi/luồng kho–tiền; chưa hoàn tất toàn bộ Phase10. Các ghi chú bên dưới giữ lịch sử, không thay trạng thái mới tại [PROGRESS](PROGRESS.md).

> Báo cáo có nguồn hiện hành:10 công thức, API tổng/nguồn và giao diện; coverage còn thiếu được giữ null. 70 unit / 268 Mongo / 158 browser trong [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474); [guide](docs/09-development/REPORTING_GUIDE.md). Các đoạn báo cáo “chưa bắt đầu” bên dưới là lịch sử.

# MODEVA — Fashion & Everyday

MODEVA là portfolio mô phỏng thương mại thời trang và vận hành cửa hàng, thể hiện cả năng lực Developer và Business Analyst. Chưa mở bán, chưa production hoặc full UAT.

Nhận diện hiện hành do người dùng chọn: M đen/xanh, wordmark MODEVA và Fashion & Everyday; trắng/xanh dương, Be Vietnam Pro và các khối bo góc. [Logo và UI nguồn](docs/09-development/BRAND_REFRESH.md), [Design System](designs/design-system/DESIGN_SYSTEM.md). Quần áo giữ màu gốc; dữ liệu giá/size/tồn và chính sách phải có nguồn.

Stack ghim: Next.js/React, TypeScript, Node24, pnpm11, MongoDB8 replica set. Sáu vai trò: Guest, Customer, Sales Staff, Warehouse Staff, Store Manager, Admin. Mô hình chuẩn gồm24collection/368field; quyền, phân công và nguồn thực thi được kiểm tại server.

Phạm vi đã có: account/catalogue, nhập/kiểm kê/điều chỉnh tồn, cart/quote/checkout, mock payments, order work, packing/handoff/delivery, delivery disputes, COD, completion/cancellation và return/refund có nguồn. 99 business route-method pairs +2 health; thiết kế112API/120AC chưa hoàn thành toàn bộ.

[README tiếng Việt](README.vi.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Tiến độ](PROGRESS.md) · [Bước tiếp](NEXT_STEPS.md). Original prompt và nguồn lịch sử giữ tại `docs/project-control`; nhãn giai đoạn không dùng làm tên sản phẩm hoặc tên tính năng. Các khóa dữ liệu nội bộ giữ tương thích.
