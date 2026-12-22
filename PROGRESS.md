# Tiến độ MODEVA

**Báo cáo có nguồn đã triển khai trong phạm vi core mô phỏng.** Có 10 định nghĩa/công thức, API tổng và nguồn phân trang, UI `/van-hanh/bao-cao` theo nhận diện MODEVA mới. Manager W theo shop/current identity; không mặc định Admin/Sales có business scope. Kỳ [start,end), offset rõ/hiển thị UTC, asOf tách occurred/recorded, producer coverage từ đầu kỳ và không dùng kiến thức tương lai.

**Giới hạn nguồn:** tỷ lệ hậu giao/khách quay lại giữ null khi chưa bao phủ full exchange/lịch sử nhận diện. Incoming tồn kho chưa có lịch sử đầy đủ nên null; Q/R/A/H lấy projection ghi sổ có nguồn. Kỳ trước ngày thiết lập producer hoặc kênh chưa có feed giữ incomplete, không tạo 0 giả. Công thức cả 10 đã kiểm trên fixture; không tuyên bố đã có đủ mọi feed hoặc số liệu thật.

## Kiểm chứng bản cuối

Full `pnpm verify:aftersales` (bao gồm reports) trên Ubuntu/Chromium: **70 unit / 268 Mongo / 158 browser Passed**, lint/typecheck/build/peers/audit. [CI đúng source `78509db`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474) · [CI receipt](docs/09-development/evidence/reporting/ci.json) · [runtime receipt](docs/09-development/evidence/reporting/validation.json): 302 source hashes / 91 screenshot thật. `pnpm verify:aftersales-evidence` kiểm freshness riêng, không chạy lại runtime. Commit chốt tài liệu/bằng chứng không đổi mã nguồn đã kiểm.

Local: 70 unit, 3 Mongo reporting với producer thật, 22 browser account/catalogue/report Passed; sau sửa producer coverage chạy lại 3 Mongo + 4 report browser cùng build Passed. Cả foundation và commerce contract generator --check Passed; document/link checks tách khỏi runtime. Số hồi quy đầy đủ trong dòng trên lấy từ CI, không cộng lặp các run local.

Các phần push: `b2eb841` engine/adapter/tests; `639d559` API/UI/drilldown/guide; `917932f` generator giữ nhận diện; `78509db` positive coverage từ đầu kỳ. Không reset DB hoặc ghi nguồn/tiền/tồn/grant khi GET báo cáo. Các lỗi đã xử lý: expected gross bị nhầm net trong fixture test; createdAt không tồn tại trong model; generator cũ đưa lại nhãn giai đoạn; empty DB thiếu producer bị gọi complete0.

Phạm vi hiện có 99 business route-method + 2 health so với 112 API/120 AC thiết kế; 6 vai trò/24 collection/368 field giữ nguyên. Chưa đầy đủ exchange/history/incoming/report source feeds, POS/social, general commercial amendments, bank/carrier thật, full UAT/load/restore/deploy. Không đo ROI/KPI hay business acceptance thật.

[Guide và công thức](docs/09-development/REPORTING_GUIDE.md) · [Review](docs/project-control/REVIEW_REPORTING.md) · [Bước tiếp](NEXT_STEPS.md).
