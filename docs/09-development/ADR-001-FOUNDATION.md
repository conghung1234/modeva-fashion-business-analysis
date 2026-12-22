# ADR-001 — Nền tảng ứng dụng MODEVA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-167 |
| Phần / trạng thái | bước 09.01 / Accepted for simulated portfolio |
| Gate đầu vào | bước 08.01 Ready for Development tại commit db64ec1 |

Một ứng dụng Next.js App Router/TypeScript, server Node.js và MongoDB driver chính thức. MongoDB thay PostgreSQL/Prisma theo lựa chọn người dùng. Giữ Design System, sáu role trong thiết kế và các contract nghiệp vụ; bước 09.01 chỉ triển khai nền tảng, không mở rộng sang đăng nhập hoặc giao dịch.

## Phiên bản và tương thích

Đã đối chiếu tài liệu chính thức, package metadata/peer dependencies và chạy trên Windows ngày2026-12-21. package.json khóa direct dependencies; pnpm-lock.yaml khóa cây phụ thuộc. Node24.24.0/pnpm11.25.0 là môi trường đã kiểm; CI và .node-version dùng cùng Node.

| Thành phần | Phiên bản | Quyết định |
|---|---|---|
| Next.js / React |16.5.3 /19.3.1 | App Router, Node runtime; production build đã chạy, không NestJS riêng |
| TypeScript |6.0.3 | Tương thích typescript-eslint8.76.0, không dùng TS7 ngoài peer range hiện tại |
| MongoDB driver / server |7.10.1 /8.0.40 | Driver Node chính thức, một replica set rs0 local để dùng transaction thật |
| Tailwind |4.3.5 | Giữ tokens trắng/đen/kem, Lora/Be Vietnam Pro và assets hiện có |
| ESLint |10.17.0 | Dùng trực tiếp Next plugin16.5.3 +typescript-eslint8.76.0 +react-hooks7.1.1; tránh cây eslint-config-next còn peer chỉ tớiESLint9 |
| Kiểm thử |Vitest5.1.2 /Playwright1.66.1 | Unit và Mongo integration riêng; browser test trên production build |

[Node LTS](https://nodejs.org/en/about/previous-releases), [Next installation](https://nextjs.org/docs/app/getting-started/installation), [Next ESLint plugin](https://nextjs.org/docs/app/api-reference/config/eslint), [MongoDB compatibility](https://www.mongodb.com/docs/drivers/compatibility/?driver-language=javascript&javascript-driver-framework=nodejs), [Tailwind Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs). Phiên bản chính xác/peer ranges được kiểm lại bằng pnpm peers check và build/test; tài liệu hỗ trợ không thay kết quả thực thi.

## Ranh giới triển khai

- Trang chủ server-rendered đọc catalogue mẫu từ MongoDB; DTO chỉ có tên/giá mô phỏng/size/media public. Chưa là toàn bộ FR catalogue/search hoặc API-009. Hai technical endpoints /api/health/live và /api/health/ready không thay112 API nghiệp vụ còn ở mức contract.
- UI/API/server khác lớp: components, app routes, lib/server và database. Module truy cập DB từ app có server-only, không NEXT_PUBLIC connection string; MongoClient tái sử dụng pool, lỗi kết nối được redacted. Empty khác unavailable, không fallback catalogue cứng khi DB lỗi.
- Migration0001 biên dịch BSON validators/indexes từ model24collections/21shapes. Kiểu bắt buộc, nullable/enums, unique indexes và Q≥R được DB kiểm; FK/mọi business invariant/immutability/authorization vẫn cần handler ở phần sau, không được schema tự bảo đảm.
- Không thêm collection migration. Receipt bất biến trong policies với kind normalization và binding storeConfig, có checksum của cấu trúc/index. DDL trước receipt; retry cùng version kiểm drift, không rewrite dữ liệu có sẵn. Chỉ setup local database modeva_demo hoặc namespace test sinh riêng, không production/Atlas/remote target.
- Seed transaction tối thiểu2categories/2products/6SKUs; không user/password/stock/orders/payments giả. Có evidenceType=simulated/sourceRef, ID ổn định, replay không nhân bản hoặc overwrite bản đã sửa. Chưa bộ dữ liệu đầy đủ của TR-001.
- Docker Compose chỉ MongoDB loopback127.0.0.1:27018, app chạy Node trên host. Cấu hình local không phải deployment production; Atlas/Vercel, auth libraries và business APIs triển khai ở các phần được giao sau.

## Hệ quả và giới hạn

Migration/index creation không giả atomic DDL: nếu chưa có receipt thì app chưa ready; có thể tiếp tục cùng migration trên database demo trống sau lỗi. Khi đã có dữ liệu hoặc checksum khác, dừng và tạo migration mới/đối chiếu; không cung cấp reset/drop để che lỗi. Backup/restore và migration rollback toàn bộ chưa được thực thi; rollback transaction được kiểm riêng trên database test.

Fonts dùng next/font/local từ bản gốc có OFL. Logo và ảnh AI được copy giữ bytes từ Design System/bước 07.02; CSS chỉ hiển thị từng panel, không chỉnh pixel. Giấy phép font nằm public/brand/licenses, nguồn ảnh tại [generation.json](../../designs/mockups/customer-discovery/assets/generation.json). Không nhận ảnh là sản phẩm/khách hàng thật.

Auth/session/RBAC giữ quyết định SIM-FND-1/SIM-COM-1 để bước 09.02 hiện thực; chưa form đăng nhập hoặc authority đang hoạt động. Kiểm native auth-library compatibility trước phần auth, không coi health checks là server authorization đã Passed.
