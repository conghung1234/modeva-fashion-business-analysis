# Cài đặt MODEVA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-242 |
| Người dùng / phạm vi | Người nhận dự án; môi trường mô phỏng, không phải hệ thống bán hàng thật |

Chuẩn bị Git, Node24 theo .node-version, pnpm11.25.0 và Docker chạy Linux containers. Giữ nguyên pnpm-lock.yaml; native argon2 được cài qua allowBuilds đã ghi trong pnpm-workspace.yaml. Không đổi stack sang static hosting hoặc SQLite để lược backend.

```powershell
git clone https://github.com/conghung1234/modeva-fashion-commerce.git
cd modeva-fashion-commerce
pnpm install --frozen-lockfile
if (-not (Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm auth:bootstrap
pnpm build
pnpm start
```

Chỉ copy env khi chưa có file; các lệnh db:seed/migrate/bootstrap trên dành local được kiểm soát. Tài khoản và mật khẩu bootstrap ở .credentials/p09-02.local.json, không in vào log/README. Giỏ và các workflow cần policies/nguồn tương ứng, nên baseline10document không tương đương demo đầy đủ.

Để tạo bộ demo160sản phẩm/638SKU/300đơn/6tháng trong **DB mới sở hữu riêng**, dùng `pnpm demo:seed`, `pnpm demo:verify`, `pnpm demo:dev`. Trình seed tự tạo receipt .credentials/phase10.json; nếu receipt đã tồn tại thì chỉ tiếp tục/verify đúng dataset, không tạo lại/reset. Máy đang làm việc đã có dataset này: chỉ verify và mở, không xóa hoặc chỉnh checkpoint.

Docker app: `docker build --target runtime -t modeva-app:local .`. Dockerfile dùng Node/glibc cùng họ cho build/runtime, standalone output chỉ bật trong Docker; host `pnpm build`/`pnpm start` tiếp tục như trước. Container cần runtime env thật theo [Environment Setup](ENVIRONMENT_SETUP_GUIDE.md), không mang .env.local từ máy lên image. [Deployment](DEPLOYMENT_GUIDE.md) có Compose/Render và smoke tests.

Kiểm cài đặt: health/live200, health/ready200 sau schema hợp lệ, trang chủ tải logo/ảnh, đăng nhập đúng account và vai. `pnpm verify:release` chạy hồi quy và phục hồi trên namespace/replica set riêng. Không dùng các lệnh drop/prune/down -v để “sửa nhanh” DB đang có. Các lỗi phổ biến và recovery ở [Troubleshooting](TROUBLESHOOTING_GUIDE.md).
