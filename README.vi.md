# MODEVA — Fashion & Everyday

**Demo online:** [Mở MODEVA](https://modeva-demo.onrender.com). Chủ tài khoản đã xác nhận Render Live và nhập dữ liệu Atlas thành công. `render.yaml` đặt **On Commit** để mỗi push/merge vào `main` tự triển khai; đồng bộ Blueprint và kiểm trong Settings của Render. [Cách cập nhật và phạm vi đã kiểm](docs/13-deployment-handover/AUTODEPLOY.md). Ghi chú chưa online bên dưới thuộc bản bàn giao trước đó.

**Đã kiểm chứng đóng gói và bàn giao:** [20đầu ra](docs/13-deployment-handover/README.md), Docker/HTTPS và backup/restore thật. [CI đúng source `30e225d`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331): **92 unit / 284 integration / 170 Playwright Passed**, thêm6nhóm Docker smoke và phục hồi300đơn trên replica set riêng.141TC đạt/9Blocked;14/15SimulatedUAT đạt. **Chưa deploy online** vì chưa tài khoản/cấu hình hosting và Atlas; [hướng dẫn phần còn thiếu](docs/13-deployment-handover/DEPLOYMENT_GUIDE.md).

**Đã chốt quản lý thay đổi:** [3 CR mô phỏng](docs/12-change-management/CHANGE_REQUESTS.md); triển khai chọn địa chỉ đã lưu cho lần mua, giữ consent và snapshot đơn; tích điểm/freeship hoãn. [CI đúng source `b6f4732`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637): **88 unit / 280 integration / 170 Playwright Passed**,133TC đạt/10Blocked,13/14SimulatedUAT đạt; 383 source hashes / 105 ảnh. [Tổng kết và giới hạn](docs/12-change-management/TEST_SUMMARY_REPORT.md). Bước tiếp theo: triển khai và bàn giao.

**QA Phase 11:** [13 đầu ra](docs/11-testing/TEST_PLAN.md), [137 test case](docs/11-testing/TEST_CASES.md): **127 Passed /10 Blocked**; Simulated UAT12/13 đạt, native exchange còn Blocked. [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51047314349) (`db40b70`): **88 unit /280 integration /164 Playwright Passed**,367hashes/103ảnh. [Tổng kết và giới hạn](docs/11-testing/TEST_SUMMARY_REPORT.md). Lệnh `pnpm verify:qa`/`verify:qa-evidence`; chỉ xác nhận phạm vi web mô phỏng đã triển khai, chưa full business/production acceptance.

**Bộ dữ liệu giao dịch Phase10:** 300 đơn có nguồn trong6 tháng giả lập,10 khuyến mãi,638 số dư kho đã đối soát,12 khoản hoàn đã ghi sổ,56 đánh giá fixture gắn đơn mua và6 ví dụ trả/hoàn rồi mua thay thế riêng. Giữ giao diện MODEVA hiện hành. [Cách chạy, công thức và giới hạn](docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · [Manifest mô phỏng thực tế](docs/10-demo-data/evidence/manifest.json).

**Kiểm chứng Phase10 trước bộ QA: 78 unit / 278 integration / 164 Playwright Passed**, lint/typecheck/build/peers/audit trên [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51038209225) (`c7b85e5`). [Receipt](docs/09-development/evidence/phase10/validation.json): 354 source hashes và103 ảnh runtime. [Báo cáo300đơn](docs/09-development/evidence/phase10/demo/report-1440.png). Commit tài liệu/bằng chứng sau giữ nguyên nguồn đã kiểm.

Footer đã có **Liên hệ và Giờ mở cửa**, icon địa chỉ/điện thoại/email/đồng hồ theo mẫu và bố cục responsive. [Nội dung và kiểm chứng](docs/09-development/FOOTER_CONTACT_GUIDE.md).

Chọn **Nam/Nữ** để nhận gợi ý tương ứng; Gợi ý nổi bật và hai ảnh hero giữ nguyên. Đã thêm 100 mẫu: 45 nam, 45 nữ, 10 bộ unisex liền từ áo xuống quần, gồm siêu nhân, khủng long, gián và các thiết kế riêng khác. [Hướng dẫn](docs/10-demo-data/COLLECTIONS_GUIDE.md).

Hero bên phải đã đổi sang người mẫu mặc đầm xanh nhạt, đội nón cói và đeo kính đen theo yêu cầu. Hình bên trái giữ nguyên byte và cách hiển thị. [Ảnh và prompt gốc](docs/10-demo-data/hero-summer-dress.json).

**Demo catalogue và tài khoản đã sẵn sàng:** 160 sản phẩm, 11 danh mục, 638 SKU, 50 khách hàng giả lập và 5 nhân viên. Ảnh AI nhiều màu có nguồn/prompt; giao diện MODEVA trắng–xanh được giữ nguyên. DB showcase riêng, seed chạy lặp an toàn và credential local không đưa lên GitHub. [Hướng dẫn](docs/10-demo-data/SHOWCASE_GUIDE.md) · [Credits ảnh](docs/10-demo-data/ASSET_CREDITS.md).

**Kiểm chứng bản bộ sưu tập trước thay đổi footer: 75 unit / 273 Mongo / 164 browser Passed** trên [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499) (`cbcd096`); [receipt](docs/09-development/evidence/collections/validation.json), 342 source hashes / 101 ảnh runtime. Commit tài liệu/bằng chứng sau không đổi nguồn đã kiểm.

![Gợi ý bộ sưu tập MODEVA thực tế](docs/09-development/evidence/collections/showcase/men-1440.png)

[Gợi ý nữ](docs/09-development/evidence/collections/showcase/women-1440.png) · [10 bộ liền thân](docs/09-development/evidence/collections/showcase/onesies-1440.png) · [Trang chủ](docs/09-development/evidence/collections/foundation/home-1440.png)

[English](README.md) · [Hồ sơ portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Nhận diện mới](docs/09-development/BRAND_REFRESH.md)

![Logo MODEVA](designs/brand/logo-selected.png)

Ứng dụng thương mại thời trang và vận hành cửa hàng, phục vụ portfolio Dev & BA. Giao diện trắng–xanh theo mẫu người dùng chọn, giữ màu nguyên bản của sản phẩm. Đây là mô phỏng học tập, chưa mở bán hoặc triển khai production.


[Điện thoại](docs/09-development/evidence/collections/foundation/home-390.png) · [Vận hành](docs/09-development/evidence/collections/accounts/workspace-1440.png) · [Thiết kế tham khảo được chọn](designs/brand/interface-selected.png)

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

## Mở demo giao dịch đầy đủ

Chạy `pnpm demo:seed`, `pnpm demo:verify`, `pnpm build`, rồi `pnpm demo:dev`; mở <http://127.0.0.1:4800>. Tài khoản từng vai trò ở `.credentials/phase10.json` trên máy. Dùng DB local sở hữu riêng, giữ demo catalogue ở port4700. `pnpm demo:export` xuất manifest/review fixtures/mapping mua thay thế vào `.demo-data/<database>/` đã ignore. Seed đã complete thì chạy lại chỉ đọc; phát hiện thay đổi sẽ từ chối ghi đè. [Hướng dẫn](docs/10-demo-data/TRANSACTION_DATA_SPEC.md).

## Kiểm chứng

`pnpm check`, `pnpm test:integration`, `pnpm build`; `pnpm verify:aftersales` chạy chuỗi hồi quy đầy đủ và chụp màn hình thực. [GitHub CI](https://github.com/conghung1234/modeva-fashion-commerce/actions) chạy cùng chuỗi trên Ubuntu/Chromium. [Tiến độ](PROGRESS.md) ghi kết quả bản mới; các số kiểm thử cũ không được xem là kết quả của giao diện mới.

## Phần tiếp theo

Tiếp Phase12 Change Management: tối thiểu3 Change Requests mô phỏng, phân tích tác động và triển khai/kiểm thử ít nhất1CR, giữ trước/sau cùng truy vết. Review là fixture dữ liệu; core review API và native full exchange vẫn deferred. Báo cáo10 công thức giữ coverage thiếu cho exchange/lịch sử/incoming. Amendments, POS/social, nguồn production, load/restore/deploy còn backlog. [Kế hoạch tiếp tục](NEXT_STEPS.md).

Bản nhận diện trước đó: **59 unit / 265 Mongo / 154 browser Passed**, lint/typecheck/build/peers/audit trên [CI Ubuntu/Chromium đúng mã nguồn](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093) (`7a3d716`). [Receipt runtime](docs/09-development/evidence/brand-refresh/validation.json): 292 source hashes / 89 ảnh thực. [CI receipt](docs/09-development/evidence/brand-refresh/ci.json). Commit tài liệu/bằng chứng sau đó không đổi mã nguồn đã kiểm.
