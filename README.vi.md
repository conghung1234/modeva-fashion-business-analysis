# MODEVA — Fashion & Everyday

Hero bên phải đã đổi sang người mẫu mặc đầm xanh nhạt, đội nón cói và đeo kính đen theo yêu cầu. Hình bên trái giữ nguyên byte và cách hiển thị. [Ảnh và prompt gốc](docs/10-demo-data/hero-summer-dress.json).

**Demo catalogue và tài khoản đã sẵn sàng:** 60 sản phẩm, 8 danh mục, 238 SKU, 50 khách hàng giả lập và 5 nhân viên. Ảnh AI nhiều màu có nguồn/prompt; giao diện MODEVA trắng–xanh được giữ nguyên. DB showcase riêng, seed chạy lặp an toàn và credential local không đưa lên GitHub. [Hướng dẫn](docs/10-demo-data/SHOWCASE_GUIDE.md) · [Credits ảnh](docs/10-demo-data/ASSET_CREDITS.md).

**Kiểm chứng hiện hành: 74 unit / 272 Mongo / 162 browser Passed** trên [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51007866018) (`add3b44`); [receipt](docs/09-development/evidence/hero-dress/validation.json), 324 source hashes / 95 ảnh runtime. Commit tài liệu/bằng chứng sau không đổi nguồn đã kiểm.

![Trang chủ MODEVA với ảnh hero mới](docs/09-development/evidence/hero-dress/foundation/home-1440.png)

[English](README.md) · [Hồ sơ portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Nhận diện mới](docs/09-development/BRAND_REFRESH.md)

![Logo MODEVA](designs/brand/logo-selected.png)

Ứng dụng thương mại thời trang và vận hành cửa hàng, phục vụ portfolio Dev & BA. Giao diện trắng–xanh theo mẫu người dùng chọn, giữ màu nguyên bản của sản phẩm. Đây là mô phỏng học tập, chưa mở bán hoặc triển khai production.


[Điện thoại](docs/09-development/evidence/hero-dress/foundation/home-390.png) · [Vận hành](docs/09-development/evidence/hero-dress/accounts/workspace-1440.png) · [Thiết kế tham khảo được chọn](designs/brand/interface-selected.png)

## Chức năng hiện có

- Tài khoản, quyền theo vai trò và phân công; danh mục, biến thể, bảng size.
- Nhập kho, sổ biến động, kiểm kê và đề nghị–duyệt–áp điều chỉnh tồn.
- Giỏ hàng, quote, checkout nguyên tử, đơn Pending và thanh toán online mock.
- Tiếp nhận, xử lý, soạn/đóng gói, bàn giao, nguồn giao hàng và điều tra phản ánh.
- Thu/đối soát COD, ghi nhận/hoàn tất, hủy theo nguồn, trả hàng và hoàn tiền với maker–checker và phục hồi mất phản hồi.

99 phương thức nghiệp vụ và 2 health endpoints đã triển khai; thiết kế 112 API/120 AC vẫn chưa nghiệm thu toàn bộ. 6 vai trò, 24 collection, 368 field. Tiền, tồn, nguồn giao và phản ánh có ranh giới riêng.

## Chạy dự án

Node 24 và pnpm theo phiên bản ghim trong repo; Docker Desktop Linux containers.

```sh
pnpm install --frozen-lockfile
```

Sao chép `.env.example` thành `.env.local`, cấu hình theo [hướng dẫn triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md). Với cơ sở dữ liệu demo mới:

```sh
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm db:verify
pnpm dev
```

Với dữ liệu đang dùng, làm theo bootstrap từng tính năng trong [hướng dẫn trả/hoàn](docs/09-development/AFTERSALES_GUIDE.md); không reset dữ liệu để đổi giao diện.

## Mở bộ demo catalogue

Sau khi cấu hình môi trường và chạy `pnpm db:up`: `pnpm showcase:seed`, `pnpm showcase:verify`, rồi `pnpm showcase:dev`. Mở `http://127.0.0.1:4700`; tài khoản nằm trong `.credentials/showcase.json` trên máy, không công bố. Helper không đổi `.env.local`/DB hiện có. Tồn vẫn chưa xác định khi chưa seed luồng kho. [Chi tiết và giới hạn](docs/10-demo-data/SHOWCASE_GUIDE.md).

## Kiểm chứng

`pnpm check`, `pnpm test:integration`, `pnpm build`; `pnpm verify:aftersales` chạy chuỗi hồi quy đầy đủ và chụp màn hình thực. [GitHub CI](https://github.com/conghung1234/modeva-fashion-commerce/actions) chạy cùng chuỗi trên Ubuntu/Chromium. [Tiến độ](PROGRESS.md) ghi kết quả bản mới; các số kiểm thử cũ không được xem là kết quả của giao diện mới.

## Phần tiếp theo

Tiếp tục dữ liệu giao dịch: 300 đơn/6 tháng giả lập, 10 khuyến mãi cùng luồng kho–tiền–hủy–trả có nguồn. Phần hiện tại chưa seed order/stock/payment/promotion và chưa hoàn tất toàn bộ dữ liệu demo. Báo cáo có 10 công thức; coverage exchange/lịch sử/incoming vẫn thiếu. Đổi hàng đầy đủ, amendments, POS/social và full UAT/load/restore/deploy còn trong backlog. [Kế hoạch tiếp tục](NEXT_STEPS.md).

Bản nhận diện trước đó: **59 unit / 265 Mongo / 154 browser Passed**, lint/typecheck/build/peers/audit trên [CI Ubuntu/Chromium đúng mã nguồn](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093) (`7a3d716`). [Receipt runtime](docs/09-development/evidence/brand-refresh/validation.json): 292 source hashes / 89 ảnh thực. [CI receipt](docs/09-development/evidence/brand-refresh/ci.json). Commit tài liệu/bằng chứng sau đó không đổi mã nguồn đã kiểm.
