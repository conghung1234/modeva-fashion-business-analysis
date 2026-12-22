# Dữ liệu giao dịch demo sáu tháng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-208 |
| Nguồn | MASTER_PROMPT Phase 10; yêu cầu hoàn thành Phase 10 |

Giữ catalogue 160 sản phẩm/638 SKU/11 danh mục, 50 khách và 5 staff. Tạo DB mô phỏng sở hữu riêng và credential riêng; không sửa DB showcase/catalogue đang dùng, không reset người dùng hoặc `.env.local`. Sáu tháng là sáu tháng UTC đã kết thúc trước tháng bắt đầu seed; khoảng ngày được đóng băng trong receipt để chạy lặp không đổi kế hoạch.

300 đơn, mỗi tháng 50: Pending4, Confirmed3, Processing3, Shipping4, Delivered2, Completed28, Cancelled4, Returned2. Tổng 24/18/18/24/12/168/24/12. Đơn online dùng pickup; đơn giao xa COD có nguồn giao, collection và settlement phù hợp trạng thái. Có 10 mã khuyến mãi đi qua quote/checkout, kho có receipt/issue/reservation/return nguồn thật của mô phỏng. Ít nhất ba mẫu hết và ba mẫu sắp hết; ngưỡng minh họa sắp hết là tổng A dương không quá 3, không thêm policy production.

Tạo đơn bằng cart→quote→checkout và các producer nghiệp vụ hiện có. Giờ mô phỏng chỉ nằm trong tiến trình CLI worker biệt lập sau kiểm namespace local/ownership; không chỉnh đồng hồ web/server/database. Các record nền trong DB mới được tạo một ngày trước đầu kỳ mô phỏng; không backdate DB đã sử dụng hoặc làm giả coverage quá khứ. Real creation time của lần dựng được giữ trong receipt local. Khi hoàn tất, web chạy giờ thật.

Review là dữ liệu fixture Phase10 liên kết tới đơn Completed của đúng khách, với rating/nội dung/thời gian mô phỏng, xuất ra JSON có kiểm tham chiếu. Model core đang deferred FR-038/OQ-024 và chưa có collection/API review: không nhét review vào sản phẩm/operation để giả schema, không tuyên bố đã triển khai chức năng đánh giá production. Fixture đánh giá thuộc bộ dữ liệu bàn giao, được kiểm với đơn mua thực trong DB demo.

Sáu ví dụ đổi hàng sử dụng cách minh bạch: khách đề nghị replacement, chọn trả/hoàn theo nguồn rồi mua SKU khác qua checkout/thu tiền riêng. Mapping liên kết returnCase, choice consent và đơn mua mới trong dataset. Đây không phải native full-exchange hoặc chuyển tiền ngầm; giữ backlog full exchange ngoài core. 12 đơn Returned và 6 đơn mua thay thế nằm trong tổng300, không cộng thêm ngoài kế hoạch.

Seed có lease độc quyền và checkpoint trước từng lệnh, giữ nguyên key/input/expected/time khi khôi phục sau mất phản hồi. Job metadata dùng policy normalization riêng không bind làm authority; không lưu password/session proof vào metadata. Hoàn tất thì seed chạy lại chỉ kiểm chứng, không chạy lại effects hoặc đặt lại quyền/counters. Chỉnh dữ liệu đã seed thì báo drift, không force overwrite.

Đầu ra phải gồm DB demo, manifest/reconciliation/review/replacement fixtures có nguồn, credential private, CLI seed/verify/dev/export, kiểm thử chạy lại/gián đoạn/đúng ownership và bằng chứng CI. Chỉ chốt Phase10 khi mọi tiêu chí dữ liệu được kiểm; không đồng nhất với hoàn tất toàn bộ Phase9, QA độc lập hoặc triển khai production.

## Chạy và mở demo đầy đủ

Dùng Node/pnpm đã ghim, Docker Mongo replica set và `.env.local` theo `.env.example`, `MODEVA_ALLOW_DEMO_SETUP=true`, Mongo không xác thực trên localhost. Không thay `.env.local` đang dùng.

```sh
pnpm db:up
pnpm demo:seed
pnpm demo:verify
pnpm demo:export
pnpm build
pnpm demo:dev
```

Mở <http://127.0.0.1:4800>. Lệnh cuối chạy bản build ở giờ thật; có thể dùng đồng thời showcase cũ ở port4700. `demo:seed` tự tạo `.credentials/phase10.json`, gồm namespace sở hữu riêng, mốc sáu tháng, thời điểm dựng thật và 55 credential ngẫu nhiên. Mở file local để lấy tài khoản; không công bố hoặc gửi lên GitHub. Manager xem `/van-hanh/bao-cao`, chọn kỳ `start/end` từ receipt, `asOf` là giờ hiện tại và kênh Web. Customer xem đơn của mình; Sales/Sales2 xem đơn được phân công. Chỉ số SKU/tồn dùng SKU filter để không vượt giới hạn 50 dòng của report hiện hành.

File trong `.demo-data/<database>/`: `manifest.json` (cardinality, tháng/trạng thái, đối soát, số kỳ vọng báo cáo, fingerprint); `reviews.json` (56 đánh giá giả lập có purchase proof); `replacements.json` (6 mapping nguồn đổi theo cách trả/hoàn rồi mua mới). Mọi ID tham chiếu là ID thực của DB vừa dựng. Các file này và credentials không được Git theo dõi; Git chỉ giữ code, đặc tả và bằng chứng kiểm thử đã chọn. `demo:export` chỉ thêm file thiếu hoặc xác nhận file giống hệt, từ chối ghi đè file người dùng sửa.

Seed mất vài phút vì đi qua transaction và xác thực thật. Bị ngắt thì chạy lại cùng `demo:seed`; không xóa receipt, sửa checkpoint, drop DB hoặc đổi giờ máy. Lease 120 giây theo đồng hồ thật, được gia hạn giữa các bước. Tiến trình khác đang giữ lease bị từ chối. Key/input/If-Match/mốc cũ được giữ trước effect và replay qua producer gốc; credentials/session verifier không ghi vào checkpoint. Gián đoạn khi một batch chưa xong không phải completion. Sau khi đủ300 và đối soát, trạng thái complete được ghi; seed lặp chỉ kiểm/đọc dữ liệu, không đặt lại kho, counters, grants hoặc accounts.

Nếu báo `*_NO_OVERWRITE`, `*_MISMATCH` hoặc ownership conflict: dữ liệu được giữ để điều tra, không có tùy chọn force/reset. Chạy web rồi tự thay đổi dữ liệu có thể làm fingerprint khác baseline; đây là cảnh báo drift, không phải lý do phục hồi đè dữ liệu người dùng. Mất receipt không tự nhận lại namespace. Tạo demo khác bằng `--receipt=.credentials/phase10-<16hex>.json` với suffix mới; helper tự sinh tên DB khác, không nhận tên DB tùy ý.

## Công thức đối soát và nguồn

| Đầu ra | Kiểm độc lập |
|---|---|
| 300 đơn | Mỗi tháng50; đúng tổng trạng thái; checkout source và line/revision thật; 300 allocation |
| Q/R/H | Mỗi movement nối đúng số trước/sau; tổng delta khớp balance/version; Q≥R≥0, H≥0; R bằng tổng held |
| Allocation | committed = held + issued + released; issue/hủy không giải phóng hai lần |
| 10 mã | Mỗi mã đã được checkout sử dụng; committedUses = count(usage.holdsQuota); hoàn quota qua action Manager riêng |
| Tiền | Posting nối confirmed source receipt cùng economic identity/amount; không trùng economic effect; C/Rf khớp projection, P=0 cuối bộ demo |
| COD | 96 collection và84 settlement; gross thu khách là memo, shop nhận net, không cộng gross+net |
| Hậu mãi | 12 case/12 refund posted, có receipt hàng tốt hoặc H và maker/checker; 6 lựa chọn trả/hoàn rồi đơn mới cùng khách/khác SKU |
| Ghi nhận | 192 first-source recognitions =12 Delivered+168 Completed+12 Returned; 12 commercial reductions, refund không trừ doanh thu lần hai |
| Báo cáo | RPT01 tổng qty×unitPrice snapshot; RPT02 trừ discount cùng tập bán và commercial reductions; RPT03=300; RPT04=24/300 |
| Reviews | 56 fixture, rating2–5 và có góp ý; đơn Completed đúng khách/sản phẩm/SKU, sau mốc hoàn tất; không tự cấp quyền viết review qua web |

RPT05/08/09 vẫn giữ incomplete/null do full exchange, incoming history và identity history chưa đủ. Thiết lập catalogue/policies trước đầu kỳ chỉ chứng minh coverage nguồn được dựng trong DB mới, không tạo coverage cho hệ thống production hoặc lịch sử cũ.

## Kiểm thử và giới hạn

`pnpm check`; `pnpm build` rồi `pnpm test:demo-data` để chạy test dataset đầy đủ (cần Chrome local hoặc Chromium đã cài trên CI). `pnpm verify:aftersales` chạy toàn bộ hồi quy và ghi bằng chứng gắn hash nguồn. Test dùng namespace/receipt mới, kiểm rỗng trước dựng và ownership trước cleanup; không drop DB của người dùng.

Named assertions trong `tests/integration/demo-data.test.ts` đi qua mất phản hồi checkout rồi resume, lease cạnh tranh, dataset300 và đối soát, report consumer/quyền, report UI390/1440 và source pagination, completed replay chỉ đọc, catalogue/balance/export/owner drift. Unit plan kiểm closed months, phân bố, mapping khách mua thay thế, đường dẫn private và clock guard. Đây là runtime mô phỏng và tự review; Phase11 QA/UAT, full exchange/review API và deploy vẫn là việc tiếp theo hoặc backlog được ghi rõ.


## Chốt truy vết TR-001

TR-001 và các bullet Phase10 trong MASTER_PROMPT được kiểm ở lớp dữ liệu: cardinality catalogue/accounts,300 order/6 month,10 promotions, receipt/issue/cancel/return/refund,56 purchase-linked review fixtures,6 sourced replacement mappings và out/low stock. [Manifest local](evidence/manifest.json) giữ counts/totals, [credits](ASSET_CREDITS.md) giữ nguồn ảnh. Không thay approval/status của các requirement chức năng core deferred chỉ vì có fixture.

CI source `c7b85e5`:78unit/278integration/164Playwright Passed, lint/typecheck/build/peers/audit; [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51038209225), [receipt](../09-development/evidence/phase10/validation.json), [CI metadata](../09-development/evidence/phase10/ci.json),354hashes/103ảnh. Runtime integration có dataset report UI390/1440; không đếm lặp thành test case khác. Artifact archiveSHA256 và source/screenshot freshness đã kiểm. Các commit docs/evidence sau giữ nguyên nguồn đã được CI chạy. Kết quả này chốt dữ liệu Phase10 theo giới hạn trên, không chốt độc lập QA/UAT hoặc core review/native exchange.
