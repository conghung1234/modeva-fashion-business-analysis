# Review bước 09.01 — Nền tảng web và MongoDB local

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-040 |
| Ngày / trạng thái |2026-12-21 / hoàn thành nền tảng local và kiểm thực thi |
| Phạm vi | bước 09.01; không tự bước 09.02 hoặc các luồng thương mại |
| Dữ liệu | MÔ PHỎNG; ảnh AI/giá/sản phẩm không phải cửa hàng đang mở bán |

**Web và MongoDB đã chạy local.** [Trang chủ](http://127.0.0.1:3000), [trạng thái](http://127.0.0.1:3000/trang-thai), [hướng dẫn Windows](../11-deployment/LOCAL_SETUP.md), [ADR/version167](../09-development/ADR-001-FOUNDATION.md), [receipts/hash local](../09-development/evidence/p09-01/validation.json). Gate đầu vào đã Ready trước code;42source/design checks được refresh sau khi checker loại dependencies/build artifacts, không đổi business baseline để code được phép chạy.

## Đã triển khai

| Nhóm | Kết quả |
|---|---|
| Web/server | Next16.5.3/React19.3.1/TypeScript6.0.3, Node24.24.0/pnpm11.25.0; server Node runtime, MongoDB driver7.10.1; không NestJS/PostgreSQL/Prisma riêng |
| Giao diện | Trang chủ theo trắng/đen/kem, Lora/Be Vietnam Pro, assets Design System/bước 07.02 giữ nguồn/quyền; responsive, disclosure sản phẩm, anchor navigation, trang trạng thái/404/loading/error |
| Dữ liệu đọc | Catalogue preview server-rendered từ MongoDB; public projection, decimal money string/BigInt hiển thị. Không fallback catalogue cứng khi DB lỗi; empty/unavailable riêng. Chưa full catalogue/search/variants workflow |
| Technical API | GET /api/health/live và /api/health/ready, no-store; ready kiểm replica set/receipt/checksum và24collections, lỗi trả503 không lộ URI. Không thay112business API contracts |
| MongoDB | Docker8.0.40 replica set rs0, loopback27018 và volume riêng;24collections/21shapes/368logical fields theo model, BSON validators/indexes; Q≥R được DB kiểm |
| Migration |0001-core-schema, immutable receipt policies +binding storeConfig, checksum schema/index; retry kiểm drift. Setup chỉ local demo/test namespace, từ chối production/remote/occupied unversioned DB; không reset/drop database demo |
| Seed |2categories/2products/6SKUs trong transaction, simulated/sourceRef/ID ổn định; replay inserted0, không overwrite bản đã sửa. Chưa accounts/password/stock/orders/payments hoặc dataset đầy đủ TR-001 |
| Tooling | ESLint10 với Next plugin/typescript-eslint/hooks có peer range tương thích, typegen trước tsc cho checkout sạch, production build; Vitest/Playwright và CI dùng lệnh kiểm chung. next-env/.next/.env.local/dependencies ignored |

## Kiểm thực sự đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| Install/compatibility | pnpm frozen lockfile/peer checks qua; Node/Next/driver thực thi trên Windows, CI trên Ubuntu; production dependency audit tại thời điểm run không thấy known vulnerabilities. Không chứng nhận bảo mật toàn sản phẩm |
| Unit |17Passed: VND không float/invalid money và local setup boundary/config errors, từ chối production/remote/credentialed/khác namespace |
| MongoDB integration |6Passed trên database test riêng: create24schemas/indexes và replay, seed/verify/replay, uniqueSKU, rollback transaction khi BSON fail, Q≥R, không overwrite seed đã sửa |
| Browser |4Passed trên production build/Chrome; đọc tên/giá seed, thông tin mẫu/điều hướng/404/keyboard skip link;4width320/390/768/1440 không tràn ngang; chờ font/ảnh tải thật trước screenshot |
| Mất DB/phục hồi | Tắt container demo thật: ready503, live200, UI báo unavailable và không hiện sản phẩm giả. finally bật lại, ready200/catalogue hồi phục. Không test payment/race/restore hoặc offline sales |
| CI thật | [Run50736745005 Passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50736745005) cho commit aaf6da1: checkout mới/Node/pnpm/install, Docker/migrate/seed/verify, Chromium và verify:foundation, document check/upload artifacts/cleanup. [Receipt API GitHub](../09-development/evidence/p09-01/ci.json) |
| Freshness |61app/config/dependency/asset source hashes +4runtime screenshots khớp staged bytes; receipts có command/output/exit/timestamp/runtime, không secret/build output.4manifests/316ảnh thiết kế cũ vẫn độc lập, không nhận44màn đã implement |

Ảnh thực: [desktop](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-01/home-1440.png), [mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-01/home-390.png), [ready](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-01/status-ready.png), [DB unavailable](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-01/status-unavailable.png). Đã xem ảnh và tăng cỡ chữ cho nội dung dễ đọc hơn. Không full WCAG/cross-browser/usability study hoặc Simulated UAT.

Các lỗi môi trường/type compatibility lúc dựng đã được sửa trước kết quả cuối: Docker daemon chưa chạy, Vitest5 không còn describe.sequential, Mongo driver type narrowing/index types, typed image assertions và clean-checkout typegen. Không tiếp tục publish Passed khi check fail; evidence cuối chỉ sinh khi mọi command exit0.

## Phạm vi còn lại

bước 09.01 là nền tảng, chưa đăng ký/login/logout/session/RBAC/profile/address/staff/customer management, cart/checkout/order/POS/promo/payment/refund/reporting handlers. Ma trận sáu role và112OpenAPI operations vẫn là design contracts; không tự đánh dấu các FR/AC/business APIs Implemented hoặc Passed trong RTM. Chỉ technical foundation đã triển khai và có tests nêu trên.

Mongo validators không tự kiểm mọiFK/immutable business state/authorization/quota/refund invariants. Chưa migration rollback/backup–restore toàn bộ, load targets, server auth enforcement, business UAT hoặc deploy Vercel/Atlas. Không dữ liệu/secret thật hoặc dịch vụ trả phí được tạo. Giữ27UC/40US/120AC/6roles và dữ liệu mô phỏng đầy đủ theo các phần trước.

**Tiếp bước 09.02 khi được giao:** triển khai account/session/profile/address/customers/staff/roles theo contract, thư viện auth đã chốt và native compatibility checks; server kiểm grant/object/field/version/current authority, Admin kỹ thuật không tự businessC. Giữ giao diện và MongoDB hiện có.

## Git / bàn giao

- A [8c37cc1](https://github.com/conghung1234/modeva-fashion-commerce/commit/8c37cc150e3b7b0112156820a2ade7ee773ff698): web/database/migration/seed/tests/ADR/local guide, đã push riêng.
- B [aaf6da1](https://github.com/conghung1234/modeva-fashion-commerce/commit/aaf6da11e314f3e8044049f2729ec78fa8c37c04): CI/evidence/clean-checkout tooling, đã push riêng và có CI Passed.
- C: README/tiến độ/checklist/decisions/assumptions/review, CI receipt và AGENTS do Next dev tự sinh; commit/push sau kiểm. Hash cuối theo Git log; C không đổi app source đã kiểm.

Local HEAD/remote main đã đối chiếu sau A/B, kiểm lại sau C. Giữ web local hoạt động để người dùng mở xem; nếu dừng terminal/máy, khởi động lại theo LOCAL_SETUP. ID tiếp DOC-SPEC-169/DEC-117/CTRL-REVIEW-041/API-113 khi có nội dung cần cấp thật.
