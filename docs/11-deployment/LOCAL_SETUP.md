# MODEVA — Chạy nền tảng local trên Windows

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-168 |
| Phần | bước 09.01/bước 09.02 / local development / MÔ PHỎNG |

Đã có trang chủ Next.js đọc hai sản phẩm mẫu từ MongoDB, tài khoản/phiên, hồ sơ/địa chỉ và phân quyền sáu vai trò. Ảnh AI, dữ liệu và giá là mô phỏng; chưa cart/checkout/POS/thu–hoàn hoặc deploy Vercel/Atlas. Phần dưới giữ hướng dẫn nền tảng; hướng dẫn tài khoản hiện hành ở ngay đây và [ACCOUNT_GUIDE](../09-development/ACCOUNT_GUIDE.md).

## Tài khoản bước 09.02

Sau seed nền tảng, chạy `pnpm auth:bootstrap` trước `pnpm dev`. Secret tự sinh trong .env.local khi thiếu; mật khẩu riêng cho năm account mô phỏng ở .credentials/p09-02.local.json (Git ignored). Mở file local để xem, không đưa mật khẩu lên GitHub. Guest không account. Bootstrap lặp không reset quyền/trạng thái/profile/password hoặc công việc đã sửa. Nếu dev đã chạy trước khi sinh secret, khởi động lại app.

Mở [đăng nhập](http://127.0.0.1:3000/dang-nhap). Email mô phỏng: admin@modeva.test, manager@modeva.test, sales@modeva.test, warehouse@modeva.test, customer@modeva.test. Admin chỉ kỹ thuật; Manager/Sales hồ sơ trong việc được giao; Customer chỉ own. [Luồng demo và staff provisioning](../09-development/ACCOUNT_GUIDE.md).

Kiểm hiện hành: `pnpm verify:accounts`,30unit/22Mongo integration/14browser, evidence tại docs/09-development/evidence/p09-02. `pnpm verify:accounts-evidence` kiểm hash, không chạy tests. CI hiện chạy bộ này. Bộ verify:foundation/verify:evidence và số17/6/4 phía dưới là công cụ/snapshot bước 09.01; không dùng freshness cũ để xác nhận app bước 09.02.

## Chuẩn bị một lần

Cài Node24 (đã kiểm24.24.0), pnpm11.25.0 và Docker Desktop chạy Linux containers. Mở terminal tại repository, ví dụ D:\web\modeva-fashion-commerce. [Phiên bản/ADR](../09-development/ADR-001-FOUNDATION.md).

```powershell
node --version
pnpm --version
```

Nếu chưa có pnpm, dùng npm có trong bản Node chuẩn để chạy `npm install --global pnpm@11.25.0`. Môi trường Codex đang có pnpm trực tiếp nên không yêu cầu npm. Các lệnh bên dưới dùng pnpm; không đổi package manager hoặc tạo thêm lockfile.

## Cài, khởi tạo và mở web

```powershell
pnpm install --frozen-lockfile
if (-not (Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm db:verify
pnpm dev
```

Chỉ copy .env.example khi chưa có .env.local để giữ cấu hình hiện tại. Không commit .env.local. Đây là local demo không có credential thật; APP_ORIGIN mặc định http://127.0.0.1:3000.

Mở [trang chủ local](http://127.0.0.1:3000) và [trạng thái kết nối](http://127.0.0.1:3000/trang-thai). Bấm “Khám phá bộ sưu tập”, mở “Thông tin mẫu”, rồi “Trạng thái demo”/“Kiểm tra lại”. Chưa có nút mua/đăng nhập giả. Thay dữ liệu public hợp lệ trong MongoDB rồi tải lại trang sẽ đọc dữ liệu server, không catalogue hardcode ở browser.

db:up tạo một replica set rs0 bền vững trong volume modeva-foundation_modeva-mongo-data, chỉ mở127.0.0.1:27018. Không sử dụng database MongoDB đang có trên27017. URI mặc định có replicaSet=rs0/directConnection=true để app trên host kết nối đúng cấu hình local này.

Kết quả mong đợi: migrate applied lần đầu, already-applied khi chạy lại; seed inserted10 rồi0; verify categories2/products2/skus6. Tổng24collections có validator/index, chưa có dữ liệu kho/tài khoản/đơn. Không xem số lượng này là hoàn thành demo data Phase10.

## Kiểm tra và bản production local

```powershell
pnpm check
pnpm test:integration
pnpm build
pnpm test:e2e
pnpm start
```

pnpm check chạy lint/typecheck/17unit tests. Integration dùng MongoDB thật trong namespace modeva_test_ ngẫu nhiên, chỉ xóa database test do run tự tạo. Browser test dùng Chrome đã cài, tự mở server production tại3100; phải build trước và để trống3100. Tắt server pnpm start nếu đang dùng3100 trước khi chạy suite.

Typecheck tự chạy next typegen trước tsc nên checkout mới không cần có sẵn .next. next-env.d.ts và .next là generated/ignored, không sửa hoặc commit các file này.

Có thể chạy `pnpm verify:foundation` để thực hiện toàn bộ các kiểm nền tảng, kiểm peer/dependency audit và ghi receipts/hash/screenshot tại docs/09-development/evidence/p09-01/validation.json. `pnpm verify:evidence` chỉ đối chiếu freshness, không chạy lại tests. CI dùng cùng lệnh với Playwright Chromium trên Ubuntu; trạng thái GitHub Actions cần xem run thực, không suy Passed từ file workflow.

**E2E có ca tắt/bật chính container MongoDB demo** để kiểm503, không fallback dữ liệu và phục hồi; chỉ chạy lúc không có tác vụ demo khác đang ghi. finally khởi động lại container, không xóa volume. Ảnh kiểm nằm docs/09-development/evidence/p09-01; JSON/traces tạm nằm test-results. Không Simulated UAT hay test nghiệp vụ hoàn chỉnh.

Health live chỉ kiểm process; ready200 khi replica set/receipt/checksum và24collections có mặt. DB lỗi trả503, không lộ URI/credentials. Migration absent/sai version cần setup; seed chưa có cho trạng thái empty. Health không chứng minh mọi validator/index hoặc business workflow đúng — db:verify kiểm schema/index/seed riêng.

## Dừng, mở lại và xử lý lỗi

- Dừng app bằng Ctrl+C; dừng DB bằng `pnpm db:stop`. Lần sau `pnpm db:up` rồi `pnpm dev`; volume và seed còn nguyên.
- Docker pipe/daemon unavailable: mở Docker Desktop, đợi Linux engine sẵn sàng rồi db:up. Port27018 đang bị dùng: kiểm process/service trước, không dừng hoặc xóa dữ liệu ngoài MODEVA.
- Migration/seed từ chối target hoặc dữ liệu đã sửa: giữ nguyên DB, xem mã lỗi và đối chiếu .env.local/source. Script cố ý không tự overwrite, không reset database để “chạy xanh”. Receipt/checksum lệch cần migration mới, không sửa receipt để bỏ kiểm.
- Web báo chưa tải được mẫu: xem trang trạng thái, chạy db:verify; database không kết nối khác tập mẫu trống. Không sửa UI thành success hoặc thêm fallback sample.

DDL/migration backup/restore toàn bộ chưa được diễn tập trong bước 09.01. Trước migration dữ liệu đang sử dụng phải có backup/đối chiếu và phương án khôi phục được kiểm; không chạy rollback/drop tùy tiện. Native Windows mongod/Atlas không được cấu hình trong lượt này, chỉ Docker local đã kiểm.
