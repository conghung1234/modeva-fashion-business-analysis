# MODEVA — Fashion & Everyday

Báo cáo tại `/van-hanh/bao-cao` đã có10 định nghĩa, API số tổng/nguồn, asOf và nguồn phân trang. Tỷ lệ trả/khách quay lại chưa có số cuối khi thiếu coverage exchange/lịch sử; incoming tồn vẫn chưa xác định. Thiếu producer hoặc kỳ trước ngày thiết lập nguồn không bị biến thành0. [Công thức, quyền và hướng dẫn](docs/09-development/REPORTING_GUIDE.md).

**Kiểm chứng hiện hành: 70 unit / 268 Mongo / 158 browser Passed** trên [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474) (`78509db`); [receipt](docs/09-development/evidence/reporting/validation.json), 302 source hashes / 91 ảnh runtime. Commit tài liệu/bằng chứng sau không đổi nguồn đã kiểm.

![Báo cáo MODEVA thực tế](docs/09-development/evidence/reporting/accounts/reports/report-1440.png)


[English](README.md) · [Hồ sơ portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Nhận diện mới](docs/09-development/BRAND_REFRESH.md)

![Logo MODEVA](designs/brand/logo-selected.png)

Ứng dụng thương mại thời trang và vận hành cửa hàng, phục vụ portfolio Dev & BA. Giao diện trắng–xanh theo mẫu người dùng chọn, giữ màu nguyên bản của sản phẩm. Đây là mô phỏng học tập, chưa mở bán hoặc triển khai production.

![Giao diện MODEVA thực tế](docs/09-development/evidence/brand-refresh/foundation/home-1440.png)

[Điện thoại](docs/09-development/evidence/brand-refresh/foundation/home-390.png) · [Vận hành](docs/09-development/evidence/brand-refresh/accounts/workspace-1440.png) · [Thiết kế tham khảo được chọn](designs/brand/interface-selected.png)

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

## Kiểm chứng

`pnpm check`, `pnpm test:integration`, `pnpm build`; `pnpm verify:aftersales` chạy chuỗi hồi quy đầy đủ và chụp màn hình thực. [GitHub CI](https://github.com/conghung1234/modeva-fashion-commerce/actions) chạy cùng chuỗi trên Ubuntu/Chromium. [Tiến độ](PROGRESS.md) ghi kết quả bản mới; các số kiểm thử cũ không được xem là kết quả của giao diện mới.

## Phần tiếp theo

Hoàn thiện coverage exchange/lịch sử/incoming của báo cáo; sau đó tích hợp thật, full UAT, tải, restore và triển khai. Đổi hàng đầy đủ, sửa thương mại nhiều phiên bản, POS/social vẫn còn ngoài phần lõi hiện tại. [Kế hoạch tiếp tục](NEXT_STEPS.md).

Bản nhận diện trước đó: **59 unit / 265 Mongo / 154 browser Passed**, lint/typecheck/build/peers/audit trên [CI Ubuntu/Chromium đúng mã nguồn](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093) (`7a3d716`). [Receipt runtime](docs/09-development/evidence/brand-refresh/validation.json): 292 source hashes / 89 ảnh thực. [CI receipt](docs/09-development/evidence/brand-refresh/ci.json). Commit tài liệu/bằng chứng sau đó không đổi mã nguồn đã kiểm.
