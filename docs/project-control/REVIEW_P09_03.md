# Review bước 09.03 — Catalogue/SKU và khám phá sản phẩm

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-042 |
| Kết quả | Hoàn thành core local / MÔ PHỎNG |
| Cơ sở | US-021/005/006/007; API-008…025/047…051; SIM-FND-1 |

## Đầu ra

- Danh mục/product draft, SKU code/tổ hợp bất biến, giá BSON Long, ảnh core từ registry và guide có nguồn; category hierarchy không cycle, công bố/retire giữ lịch sử.
- Public tìm kiếm plain text, lọc danh mục/giá/size/màu trên cùng SKU, sort ổn định và opaque query-bound keyset; chi tiết/chọn SKU/guide/availability không lộ raw Q/R/H/I hoặc giữ hàng.
- Warehouse chỉ identity/proposal requested; Manager đủ capability hiện hành mới ghi master; Admin kỹ thuật không business authority. Phiên/current grants/version/idempotency/fence/registry/audit đồng bộ. API-047 mở kind catalogue và kiểm lại action khi recovery.
- Chính sách shipping/returns/contact/about immutable revisions, bindingVersion và current policy.edit_publication; public chỉ bản đang bind, không thay rule phí/thời hạn/identity.
- /san-pham, /san-pham/[productId], /van-hanh/san-pham, /thong-tin và /thong-tin/[policyKey]; giữ palette/fonts/ảnh AI MODEVA. States pending/empty/error/denied/stale/unknown; editor khóa khi đang refresh version sau write.
-22route-method pairs mới;40business routes theo scope cùng2health. Không112API hoàn chỉnh. Không đổi schema/migration, credentials, số role hoặc nguồn sơ đồ/316ảnh thiết kế.

[ADR171](../09-development/ADR-003-CATALOGUE.md) · [Guide172](../09-development/CATALOGUE_GUIDE.md) · [Receipt thực](../09-development/evidence/p09-03/validation.json).

## Kiểm thực thi và phát hiện

pnpm verify:catalogue Passed: lint/typecheck,33unit/35Mongo integration/22browser (4foundation+10account+8catalogue), production build, peer check và audit prod. Receipt lưu116source hashes/18ảnh runtime. Freshness, document links/UTF-8/limited secrets và design gate freshness đều Passed. Trang local /san-pham trả200. CI code A và code B sửa pagination đều success trên Ubuntu/Chromium từ checkout sạch; [receipt code B](../09-development/evidence/p09-03/ci.json). Không dùng local Passed thay CI. Snapshot bước 09.01/bước 09.02 được giữ, không ghi đè để tạo test mới. Số đo/ảnh/hồ sơ đều MÔ PHỎNG.

Đã bổ sung positive/negative/boundary input, Mongo transaction/parallel replay/rollback/conflict/current authority, draft/public isolation, same-SKU filter, cursor query binding, public field masks, missing/incomplete stock, category cycle, duplicate SKU, evidence-before-publish, immutable policy và sáu role. Browser kiểm luồng Manager từ SKU tới ảnh/guide/publish/retire và policy, Warehouse proposal, public filters/detail và viewport320/390/768/1440.

Trong quá trình kiểm, sửa typecheck ở optional document và typed image locator; chuyển implicit-label locator của combobox sang role/name. Luồng browser mới phát hiện cần đợi cả write và refresh versions; đã khóa editor khi tải version và test đợi response thật, không chỉ dựa notice cũ. Các lần fail không phát hành receipt Passed.

## Giới hạn và tiếp tục

Seed vẫn2mẫu/6SKU, chưa Phase10. Hai mẫu seed chưa guide và chưa có nguồn kho: UI hiển thị thiếu guide/unknown đúng sự thật; Manager có thể nhập guide mô phỏng. Hàng đợi Manager duyệt proposal riêng chưa có contract/runtime, proposal không tự thay master. Editor ảnh core một ảnh mỗi lần, API cho tối đa6; full collections/media ngoài core. Không giỏ/checkout/đơn/payment/POS/nhập kho/report/UAT tổng/load/restore/deploy. Kiểm thử foundation vẫn có DBoutage thật; không chạy khi đang có tác vụ demo ghi.

Bước tiếp đề xuất bước 09.04: đọc tồn và nhập/kiểm nhận core có chứng từ, Q/R/A/H/I và movement nguồn, theo phụ thuộc trước giỏ/checkout. Đây là đề xuất tiếp tục theo backlog, không bản chia prompt gốc tìm lại. Dừng sau bước 09.03 cho đến yêu cầu mới.


## Git và CI

Code/tests/UI/tooling/evidence đã push riêng ở [2f3ae04](https://github.com/conghung1234/modeva-fashion-commerce/commit/2f3ae0490388ac1e64a80311818418fd861194e2), main. CI code A đã success tại [run50746449524](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50746449524); receipt baseline từ API được giữ riêng. Bản sửa phân trang [0b81482](https://github.com/conghung1234/modeva-fashion-commerce/commit/0b81482) giữ selection ngoài trang đầu, dedup khi tải thêm; đã chạy lại toàn verify33/35/22 với hơn20mẫu test, push riêng. CI bản sửa [run50747176186](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50747176186) đã success; receipt API thực giữ riêng, không dùng success A thay thế. Nhóm C README/tracking/CI receipt commit/push sau kiểm; hash cuối theo Git log.
