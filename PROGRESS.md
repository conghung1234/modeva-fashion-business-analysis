# Phase12 — thay đổi sau MVP đang kiểm chứng

Đã lập [3 CR mô phỏng với16 trường impact/decision](docs/12-change-management/CHANGE_REQUESTS.md), chọn **CR-001: chọn địa chỉ own đã lưu tại giao hàng**, hoãn loyalty và freeship vì cần policy/ledger/activation. Tái dùng API/schema/quyền hiện có; không auto-default, copy/edit cho lần mua, phone bắt buộc, đổi input bỏ quote/consent; profile thay không hồi tính đơn. Giữ UI MODEVA và dataset lịch sử. [Spec](docs/12-change-management/CR-001.md) · [impact/RTM](docs/12-change-management/IMPACT_AND_TRACE.md) · [trước/sau](docs/12-change-management/BEFORE_AFTER.md) · [review062](docs/project-control/REVIEW_PHASE12.md).

Local đã Passed88unit/lint/typecheck/build, **17cart +15checkout browser**, gồm6case mới, bốnviewport và source snapshot A→B→C.7 source/view checks/3CR16fields/BPMN structure và local links Passed; đây là document checks riêng. Active QA chuyển riêng sang Phase12,143cases/133bindings/10blockers,14SimulatedUAT journeys; hiện báo cáo thiết kế Not Run, **chưa nhận full regression/CI Passed**. Bộ Phase11 và evidence cũ giữ nguyên. Mốc source sẽ push để CI chạy toàn bộ; kết quả cuối cập nhật sau đúng receipt.

---

# Phase11 — QA trong phạm vi web đã triển khai

Đã chốt **13 đầu ra QA, 137 TC: 127 Passed / 10 Blocked / 0 Failed / 0 Not Run**. [Test cases và CSV](docs/11-testing/TEST_CASES.md) · [Execution](docs/11-testing/TEST_EXECUTION_REPORT.md) · [Summary](docs/11-testing/TEST_SUMMARY_REPORT.md) · [Coverage80 requirement/120AC](docs/11-testing/TEST_COVERAGE_MATRIX.md). Mỗi ca có steps/data/expected/actual/status/priority/severity/evidence và một binding được review; không nhân count theo role/viewport/300order hoặc blanket full-AC acceptance.

**CI đúng source `db40b70` Passed: 88 unit / 280 integration / 164 Playwright**, lint/typecheck/build/peers/audit. [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51047314349) · [Runtime](docs/09-development/evidence/phase11/validation.json) · [CI receipt](docs/09-development/evidence/phase11/ci.json) · [QA normalized evidence](docs/11-testing/evidence/execution.json). **367 source hashes / 103 ảnh**; archive SHA256 và `pnpm verify:qa-evidence` Passed sau import artifact CI. Commit chốt sau chỉ docs/evidence, không đổi nguồn đã kiểm.

**Simulated UAT:12 Passed /1 Blocked**, tổng hợp từ testcase thật cùng batch, không independent business UAT/sign-off.10blocker: native exchange/hết size, POS-vs-web, amendments nhiều revision, review API, purchase/incoming, load, backup/restore, wishlist, promotion management đầy đủ, report history coverage. Web mô phỏng có conditional QA gate Passed; full scope/production vẫn No-Go.99business+2health/112API120AC còn partial.

Đã sửa lỗi generator RTM lệch nhãn hiển thị khiến --check fail; giữ41FR/103designpaths/39other/40US/120AC và thêm runtime overlay. Hai integration case mới đạt: coupon hết hạn sau preview dù quote còn hạn; tăng catalogue price sau checkout không đổi snapshot/tổng đơn cũ.10 QA adapter unit chặn report cũ/tương lai, file/title/report mơ hồ, skipped/todo, failed hook, retry/expected-failure bị coi Passed. [Self-review061](docs/project-control/REVIEW_PHASE11.md); không gọi kiểm tài liệu là product tests.

Local:88unit/lint/typecheck,23checkoutfocused và format adapters Passed. Lượt full local dừng sau khi CI đã đạt toàn bộ để tránh chờ chạy trùng; không nhận local full Passed. Đã lấy artifact đúng SHA, kiểm source/screenshot và generated documents trên Windows. DB/credentials demo, ảnh/hero/nổi bật/NamNữ/footer giữ nguyên. Lệnh hiện hành `verify:qa`/`verify:qa-evidence`; alias `verify:aftersales` đi tới active QA release, không ghi đè evidence Phase10.

Bước prompt tiếp theo: **Phase12 — Change Management**, tối thiểu3 CR mô phỏng, phân tích tác động đầy đủ, chọn ít nhất1 CR triển khai/kiểm thử và lưu trước/sau. Deployment ở Phase13 sau đó theo gate và cấu hình thực tế. [NEXT_STEPS](NEXT_STEPS.md).

---

# Phase10 — bộ dữ liệu giao dịch sáu tháng

Đã dựng thực tế trong DB local sở hữu riêng: **160 sản phẩm /11 danh mục /638SKU /50 khách /5staff /300đơn /10khuyếnmãi**. Sáu tháng UTC đã đóng2026-06→2026-11,50đơn/tháng. Có638balance/1807movement,288payment,12refundposted,192recognition;56reviewfixture và6 mapping trả/hoàn→mua thay thế. [Manifest mô phỏng](docs/10-demo-data/evidence/manifest.json) · [đặc tả208](docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · [self-review060](docs/project-control/REVIEW_PHASE10.md).

Dữ liệu qua producer cart/quote/checkout và từng nguồn kho/giao/COD/hủy/trả/refund, không cấy trạng thái kinh tế. Checkpoint trước effect, lease/CAS, replay đúng intent; seed complete chỉ đọc và báo drift/no-overwrite. Giờ giả lập chỉ child CLI; nền mới tại start−1day. DB/showcase cũ, `.env.local`, ảnh/hero/footer/NamNữ được giữ. Demo đầy đủ port4800, credential private `.credentials/phase10.json`, exports private `.demo-data/<database>/`.

**Chốt Phase10: CI đúng source `c7b85e5` Passed — 78 unit / 278 integration / 164 Playwright**, lint/typecheck/build/peers/audit. [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51038209225) · [runtime receipt](docs/09-development/evidence/phase10/validation.json) · [CI receipt](docs/09-development/evidence/phase10/ci.json). **354 source hashes / 103 ảnh runtime**; `pnpm verify:aftersales-evidence` Passed sau lấy artifact Ubuntu/Chromium và kiểm SHA256 archive. Integration có test dataset/report UI390/1440; không cộng lại thành Playwright case thứ165. Commit chốt chỉ docs/evidence, không đổi nguồn đã kiểm.

Local:78 unit/lint/typecheck/build,4 Mongo dataset tests đầu (661s), full278 integration trước sửa đường dẫn ảnh và12 browser hậu mãi sau sửa (51.4s) Passed. Seed300/rerun/verify/export và UI thực tế390/1440/HTTP count300 Passed; [ảnh DB demo local](docs/10-demo-data/evidence/runtime/report-390.png). Showcase cũ verify vẫn160/11/638,0order/stock. Local full chain được dừng trước hậu mãi khi cần sửa path, không nhận local full/fresh receipt; CI ở trên là bằng chứng hồi quy đầy đủ.

CI đầu [de3f05d](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51034684998) chạy đạt các test nhưng job Failed ở gom ảnh vì consumer hậu mãi còn hard-code footer. Đã sửa runner truyền output path qua env, test local12case và CI full `c7b85e5` xanh; không sao chép ảnh cũ lấp chỗ trống hoặc gọi failed job là Passed.

RPT01 kỳ vọng135.914.000đ, RPT02=124.990.540đ, RPT03=300, RPT04=24/300; đây là số mô phỏng, không doanh thu thực.

Review chỉ fixture có purchase proof; native exchange/review API vẫn deferred. Exchange/history/incoming report coverage vẫn incomplete/null. Không claim full112API/120AC, independent UAT, production hoặc deploy. Bước tiếp sau chốt validation: Phase11 QA theo [NEXT_STEPS](NEXT_STEPS.md).

---

# Tiến độ MODEVA

## Footer liên hệ và giờ mở cửa — hiện hành

Đã thêm địa chỉ 33B Tân Trụ, phường Tân Sơn, Thành phố Hồ Chí Minh; điện thoại 0989413460; email anhhung202008@gmail.com. Icon ghim/điện thoại/phong bì/đồng hồ theo mẫu, giữ giao diện MODEVA trắng/xanh. Giờ: Thứ 2–Thứ 6 7:00–22:00; Thứ 7–CN 6:30–23:00. Footer dùng chung mọi trang, có tel/mailto và responsive; không đổi DB hoặc dữ liệu catalogue.

Kiểm UI trên 3 route ×5 chiều rộng Passed. Full **local** regression: 75 unit / 273 Mongo / 164 browser Passed, 342 source hashes/101 ảnh; [receipt](docs/09-development/evidence/footer/validation.json), [UI receipt](docs/09-development/evidence/footer/ui-check.json), [guide](docs/09-development/FOOTER_CONTACT_GUIDE.md). Receipt local chạy trước commit gom, baseCommit là nền 503ff3f, mã thực kiểm theo sourceSha256; không gọi đó là CI của commit nền. CI bản push được gắn với commit tại [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml). Không tạo commit vụn chỉ để lưu trạng thái CI.

Quy ước Git mới đã lưu trong AGENTS.md: gom theo tính năng/bản sửa/đầu ra quan trọng; push ngay mốc hoàn thành, không tự squash/reset/force-push lịch sử. Bước tiếp prompt chính vẫn là dữ liệu giao dịch demo trong NEXT_STEPS.

## Bộ sưu tập và phạm vi nghiệp vụ hiện có

**Đã thêm lựa chọn Nam/Nữ và 100 mẫu mới:** 45 mẫu nam, 45 mẫu nữ, 10 bộ unisex áo nối liền quần. Tổng catalogue demo hiện có **160 sản phẩm / 638 SKU / 11 danh mục**, vẫn 50 khách giả lập và 5 staff. Mục Gợi ý nổi bật và hai hình hero giữ nguyên; khu gợi ý mới cùng lối vào collection ở trang catalogue là phần bổ sung.

## Hành vi và nguồn

Nam/Nữ là lựa chọn bộ sưu tập, không là giới tính bắt buộc của hồ sơ. Các nhóm curated dùng categories/categoryIds có sẵn, public catalogue lọc categoryId và cursor hiện hành; không suy từ tên/màu, không thêm field/endpoint/quyền. Khu gợi ý hiển thị 8 mẫu riêng của từng nhóm; bộ unisex nằm ở khu độc lạ riêng và xuất hiện trong cả hai trang xem toàn bộ. Thiếu dữ liệu và lỗi tải có trạng thái riêng, không quay về danh sách tất cả khi chưa có category.

10 bộ liền thân: Siêu nhân Sao Băng, Khủng long Rừng Xanh, Gián Phi Hành, Phi hành gia Mặt Trăng, Rồng Lửa, Cá mập Đại Dương, Ong Mật, Gấu Trúc, Cánh Cụt và Robot Tương Lai. 12 atlas AI mới/100 ô sử dụng, prompt/hash/kích thước và review lưu rõ; 8 ô dự phòng không cộng thành sản phẩm. Màu ảnh có SKU tương ứng, màu thứ hai chưa có ảnh riêng được ghi rõ. Hai ảnh hero và atlas cũ giữ nguyên.

Seed thực đã thêm 503 document vào DB showcase đang dùng: 3 category +100 product +400 SKU. ID ổn định, ownership guard/preflight BSON giữ dữ liệu cũ; không reset users/password/lock/grants. 60 mẫu cũ không bị ép phân loại lại. Không sửa `.env.local`, không ghi stock/đơn/tiền/khuyến mãi. Availability thiếu nguồn vẫn unknown. Credential private/ignored, không lên GitHub. `pnpm showcase:dev` mở tại cổng 4700.

## Kiểm chứng bộ sưu tập trước thay đổi footer

Full `pnpm verify:aftersales` trên Ubuntu/Chromium: **75 unit / 273 Mongo / 164 browser Passed**, lint/typecheck/build/peers/audit; [CI đúng source `cbcd096`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), [runtime receipt](docs/09-development/evidence/collections/validation.json), [CI receipt](docs/09-development/evidence/collections/ci.json). 342 source hashes / 101 ảnh runtime. `pnpm verify:aftersales-evidence` kiểm freshness riêng; commit tài liệu/bằng chứng không đổi nguồn đã kiểm.

Local: check (75 unit), build, 5 Mongo showcase và 6 browser showcase Passed. Mongo quan sát nâng từ 60, giữ toàn bộ bản ghi cũ/accounts rồi thêm 503; lặp không sinh trùng, chỉnh catalogue báo no-overwrite. Browser đi 50+50+50+10, lọc đúng Nam/Nữ, giữ hrefs nổi bật và src hero, 10 bộ đủ 4 SKU, tương tác Space và reflow 320/390/768/1440. Link bỏ qua nội dung giữ Tab/Enter và chỉ hiện khi focus, tránh vẽ lạc trong capture dài. Kết quả local không cộng lặp vào CI. Seed thực và verify đạt 160/11/638/50/5. Kiểm link/tài liệu và hai contract generator tách khỏi runtime, không phải UAT.

Code/ảnh/seed/UI/tests đã push trong `cbcd096`; commit cuối chỉ docs/evidence xem Git log. Model vẫn 6 vai trò/24 collection/368 field, 99 business +2 health so với 112 API/120 AC còn partial. Đặc tả mở rộng mới không phải xác nhận đủ 120 AC cũ.

**Bước tiếp trong prompt chính vẫn là dữ liệu giao dịch:** 300 đơn/6 tháng, 10 khuyến mãi, kho–tiền–hủy–trả/reviews/hết-sắp-hết có nguồn và đối soát. Phần này chưa seed các luồng đó. Reporting 10 công thức đã có, thiếu exchange/history/incoming vẫn null/incomplete. Full exchange/amendments/POS/social/production adapters/UAT/load/restore/deploy còn backlog; dữ liệu và ảnh là mô phỏng, không KPI/ROI hoặc business sign-off.

[Hướng dẫn lựa chọn](docs/10-demo-data/COLLECTIONS_GUIDE.md) · [Nguồn ảnh và prompt](docs/10-demo-data/ASSET_CREDITS.md) · [Review](docs/project-control/REVIEW_COLLECTIONS.md) · [Bước tiếp](NEXT_STEPS.md).
