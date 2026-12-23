## 2026-12-23 — Đăng nhập trước mua sắm

- Sửa fixture nền tảng có phiên riêng và login thật cho trang trạng thái;
  đồng bộ hướng dẫn giỏ/đơn với việc mua sắm bằng tài khoản.

- Kiểm phiên máy chủ cho33 trang riêng và HTTP giỏ/checkout; public preview
  Nam/Nữ và thông tin/chính sách tiếp tục mở.
- Giữ target nội bộ/query/fragment qua login/register; báo hết phiên và giữ
  lựa chọn SKU/quantity hoặc cart draft, không tự đặt đơn/ghi nhận thanh toán.
- Bổ sung25 unit/5 browser cases; chuyển hồi quy HTTP Guest sang account riêng.
- [Phạm vi và kiểm chứng](docs/09-development/GATED_SHOPPING_GUIDE.md).

## 2026-12-23 — Ràng buộc email và mật khẩu đăng ký

- Kiểm email/password mới thống nhất ở form và server; xác nhận bắt buộc,
  hiện/ẩn riêng, lỗi tiếng Việt tại trường, không cắt mật khẩu khi dán.
- Email trùng trả409; giữ credential legacy đăng nhập, không sửa dữ liệu cũ.
- Thêm 46 unit và 4 browser cases; review lại hai binding QA bị thay đổi.
- [Phạm vi, bằng chứng và giới hạn](docs/09-development/AUTH_CREDENTIAL_POLICY.md).

## 2026-12-23 — Đăng nhập online và thống kê tài khoản

- Sửa origin Render/Blueprint, chặn origin .invalid từ startup và auth config.
- Thêm thống kê tài khoản/đăng nhập 24 giờ bằng SSR, chỉ quyền technical.
- Giữ băm mật khẩu, session, rate limit và dữ liệu Atlas; cải thiện lỗi tài khoản.
- [Phạm vi và kiểm chứng](docs/09-development/CUSTOMER_AUTH_GUIDE.md); không
  dùng kết quả deploy cấu hình để nhận đã kiểm mã mới hoặc sẵn sàng kinh doanh.

# Phase14 — GitHub Portfolio

Viết lại README tiếngAnh/Việt, thêm mục lục/case study/map/evidenceguide, previews có nguồn, assetcreditindex, manifestSHA và documentCI. Giữ app/DB/design và historicalreceipts. Không sửa liveauth/UI hoặc MoMo. Xem [portfolio index](docs/14-github-portfolio/README.md).

---

## Đóng gói triển khai và20tài liệu bàn giao

Docker standalone/Linux native/non-root/read-only; runtime config/private build context; Compose HTTPS edge/Render Blueprint, online Blocked do owner chưa accounts/config. Thêm standard quiesced mongodump/mongorestore, private config/archive, occupied/corrupt/concurrent guards và isolated replica-set300-order report drill. Local92unit/3backup/6HTTPS container groups Passed; [CI `30e225d`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331) Passed: 92 unit / 284 integration / 170 Playwright,6Docker groups,141TC/14SimulatedUAT Passed (9TC/1journeyBlocked); source/image/evidence verified. Sửa raw snapshot assertion sang orders.revisions thật; case134 là supporting measured recovery, không production SLA. Tài liệu/test/evidence tách release Phase13, giữ dữ liệu/brand/schema/API và các batch trước.

## Chọn địa chỉ đã lưu và quản lý thay đổi sau MVP

CR-001 nối own address book với delivery quote: explicit selection, editable copy, manual fallback, current-session reads, no implicit profile update/email reuse, new quote/consent after edits and immutable historical order address. Added6 browser cases;32cart/checkout and88unit/lint/typecheck/build Passed locally. CR-002 loyalty/CR-003 freeship remain Deferred.3full impact profiles, before/after, versioned addenda across BRD/SRS/rules/process/stories/backlog/data/UI/RTM; Phase12 evidence isolated from Phase11. Full [CI `b6f4732`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637) Passed: 88 unit / 280 integration / 170 Playwright;133TC Passed/10Blocked,13/14SimulatedUAT Passed; 383 source hashes / 105 ảnh. Verified archive digest and evidence freshness. No new schema/API or pricing policy.

## Footer liên hệ và giờ mở cửa — 22/12/2026

Thêm thông tin liên hệ do người dùng cung cấp và hai khung giờ theo screenshot; lucide outline icons, tel/mailto, layout ba cột và reflow mobile. Root footer dùng chung, không đổi dữ liệu/quyền/ảnh/catalogue. UI 3 route ×5 width và full local **75 unit / 273 Mongo / 164 browser Passed**; [guide/receipt](docs/09-development/FOOTER_CONTACT_GUIDE.md). Gom code, docs và bằng chứng vào một mốc; CI chạy sau push và gắn với commit trên GitHub.


## Bộ sưu tập Nam/Nữ và10 bộ liền thân độc lạ — 22/12/2026

100 sản phẩm mới với ảnh AI riêng, tổng160/638SKU/11category. Gợi ý8mẫu tương ứng lựa chọn;10unisex có khu riêng và cả hai trang collection. Gợi ý nổi bật/haihero giữ nguyên. Seed thêm503document giữ accounts/dữ liệu cũ, không stock/money/order. 12atlas3×3 có prompt/hash/credits. Kiểm bàn phím/4width, APIpagination/variant/ownership/upgrade; full **75 unit / 273 Mongo / 164 browser Passed**, [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499), 342 hashes/101ảnh. [Guide](docs/10-demo-data/COLLECTIONS_GUIDE.md), [review](docs/project-control/REVIEW_COLLECTIONS.md).


## Ảnh hero người mẫu mặc đầm — 22/12/2026

Chỉ thay ô bên phải bằng ảnh AI đầm xanh nhạt/nón cói/kính đen. File ảnh và renderer bên trái giữ nguyên, catalogue áo thun không đổi. Ảnh riêng dùng Next Image trong khung hiện có; crop giữ nón/mặt/dáng đầm ở desktop/mobile. Prompt/hash trong manifest và ASSET_CREDITS. Local check 74 unit và kiểm ảnh/reflow 4 chiều rộng Passed; full CI **74 unit / 272 Mongo / 162 browser**, [đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51007866018), 324 source hashes / 95 ảnh. Không thay nghiệp vụ hoặc dữ liệu DB.


## Dữ liệu demo: catalogue và tài khoản — 22/12/2026

60 sản phẩm, 8 danh mục, 238 SKU, 50 khách hàng và 5 staff giả lập. CLI seed/verify/dev dùng DB localhost sở hữu riêng, giữ nguyên môi trường/DB hiện tại, không reset hash/lock/quyền hoặc ghi đè catalogue đã chỉnh. 8 atlas AI có nguồn và renderer 4×2, editor giữ media hiện hành. Full **74 unit / 272 Mongo / 162 browser Passed**; [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51004751733) / [receipt](docs/09-development/evidence/showcase/validation.json), 322 source hashes / 95 ảnh. Chưa seed giao dịch/kho/tiền/khuyến mãi; phần tiếp là 300 đơn/6 tháng theo prompt chính.

> Mới: báo cáo nguồn tại `/van-hanh/bao-cao`,10 công thức/API100/101/phân trang, producer coverage đầu kỳ và quyền Manager. 70 unit / 268 Mongo / 158 browser; [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474), [guide](docs/09-development/REPORTING_GUIDE.md).

> Hiện hành: MODEVA — Fashion & Everyday, nhận diện trắng/xanh theo mẫu mới. Xem [tiến độ](PROGRESS.md) và [nhận diện](docs/09-development/BRAND_REFRESH.md). Nội dung bên dưới giữ lịch sử từng bước; receipts cũ không kiểm chứng giao diện hiện tại.

## Nhận diện MODEVA mới — 22/12/2026

Logo nguồn người dùng, favicon M xanh/đen, storefront trắng/xanh và shared account/commerce/workspace controls. Ảnh AI mới giữ sơ mi kem/áo thun đen, crop theo tỷ lệ; ảnh cũ được thay trên nhánh hiện tại. README song ngữ, About GitHub, token, contrast và gallery được đồng bộ. Search header có nhãn riêng; media editor dùng chung credit với server, có tương thích provenance legacy và kiểm thử Mongo. Kết quả hồi quy/CI đúng bản tại [tiến độ](PROGRESS.md).

# MODEVA — Changelog

## bước 09.16 — 2026-12-22

- Sourced return claims, physical receipts/inspection, separate Manager eligibility, T09/T10/T11 and original-line commercial reductions.
- Independent maker/checker refund proposals and live C−Rf−P/entitlement/source-request budgets; durable original intent, separate trusted receipts/postings and unknown/no-effect/alias recovery.
- Role-specific API/SSR data and durable UI recovery across state changes. Full CI **59 unit / 264 Mongo / 154 browser**, 292 source hashes / 89 runtime screenshots; [CI57d77ae success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005), [guide202](docs/09-development/AFTERSALES_GUIDE.md)/[review055](docs/project-control/REVIEW_P09_16.md).

## bước 09.15 — 2026-12-22

- Scoped cancellation request, independent current custody and stop-source receipts, separately delegated assessment and atomic T06/T07/T08 with R-only release.
- Known paid money remains a separate liability; uncertain sources/ACK/physical handoff block forced cancellation. Separate Manager unpaid coupon restoration runs once.
- Durable request/assessment/quota UI, scoped queue, response-loss recovery and full prior regression: **59 unit / 238 Mongo / 142 browser**, 270 source hashes / 79 runtime screenshots; [CI bbd3dfb success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765), [guide200](docs/09-development/CANCELLATION_GUIDE.md)/[review054](docs/project-control/REVIEW_P09_15.md).

## bước 09.14 — 2026-12-22

- First-sourced Delivered recognition, immutable original revision/time and separately observed history, optional policy activation and per-order source-checked backfill.
- Guarded T05 completion with current authority, consent/delivery/money/work evidence; COD and after-completion delivery claims preserve source history.
- Scoped staff readiness/owner timeline and durable UI recovery. Full CI **59 unit / 218 Mongo / 132 browser**, 256 source hashes / 72 runtime screenshots, exact codeb36b284 success; [guide198](docs/09-development/COMPLETION_GUIDE.md)/[review053](docs/project-control/REVIEW_P09_14.md).

## bước 09.13 — 2026-12-22

- Consent-bound COD obligation, explicitly delegated scoped evidence/reconciliation and independent statement adapter; collection/gross, fee and shop net remain distinct.
- Economic dedup, null/source completion, partial/late liabilities, current proofs, scoped asOf/cursor and durable browser recovery; owner payment progress preserves delivery history.
- Full CI **59 unit / 200 Mongo / 123 browser**, 245 source hashes / 65 runtime screenshots, exact code4c3b397 success. [Guide196](docs/09-development/COD_GUIDE.md)/[review052](docs/project-control/REVIEW_P09_13.md); pending production/financial completion scopes remain explicit.

## bước 09.12 — 2026-12-22

- Scoped case queue, strict evidence-bound investigations and role/identity-bound delegated conclusions; immutable claims/source/history, public conclusion only.
- Source drift blocks stale conclusions; material source reopens latest case with prior conclusion retained; source-linked case audit.
- Durable replay/reload/no-storage dispatch, private/public projections, responsive UI. 56 unit / 182 Mongo / 114 browser, 230 source hashes / 59 runtime screenshots, exact-code CI 5858ba1 success.
- [Guide194](docs/09-development/DISPUTE_WORK_GUIDE.md), [review051](docs/project-control/REVIEW_P09_12.md); future financial/deployment scopes remain pending.

## bước 09.11 — 2026-12-22

- Trusted carrier source mode105, T04 source/physical issue/time guards, duplicate/effect dedup, late/unknown/failure handling.
- Own dispute request/read and Sales assigned view; source/customer claims remain separate; durable UI recovery and responsive source timeline.
- 54 unit / 169 Mongo / 106 browser, 218 source hashes / 54 runtime screenshots; lint/typecheck/build/peers/audit and exact-code CI 4914b4b Passed. [Guide192](docs/09-development/DELIVERY_SOURCE_GUIDE.md), [review050](docs/project-control/REVIEW_P09_11.md).

## bước 09.10 và cải tiến tham khảo — 2026-12-21

- SRS generated reading/verification map, implementation contract, reference audit, portfolio case study và AI review protocol/AGENTS; giữ phần đã đủ, không đổi Mongo/schema/IDs.
- Scoped packing + independent simulated physical receipts; Warehouse minimum projection; explicit Manager delegation; T03/T12 atomic Q/R issue-once, no COD/recognition.
- Durable pack/physical recovery; source uncertainty increments target version; regression 52 unit / 157 Mongo / 98 browser, 208 source hashes / 50 runtime screenshots, exact CI 4a7fc4e success.
- [Guide186](docs/09-development/FULFILLMENT_GUIDE.md), [review049](docs/project-control/REVIEW_P09_10.md); unfinished scopes remain explicit.

Lịch sử chi tiết các phần trước được giữ trong Git, PROGRESS.md và các review tương ứng. File này bắt đầu ghi từ bước 09.03; không dựng lại ngày phát hành hoặc kết quả chưa kiểm chứng.

## bước 09.09 — 2026-12-21

- Scoped queue/current receiver, atomic request/order handoff, explicit identity-bound Manager delegation; creator/history/next work preserved.
- T01/T02 recheck consent/revision/R/ledger/coupon/payment source/posting and current scope; no duplicate capture/reservation/physical issue, no automatic release.
- UI review/recovery/reload/storage failures and responsive layouts; 50unit/146Mongo/90browser, 197hashes/46ảnh Passed, CI code B2bcd05f success run50820530064. C only documentation/evidence.
- Six new route-method pairs/72non-health+2health within scope; multi-mode/fullUAT/fulfillment/deploy remain incomplete.

## bước 09.08 — 2026-12-21

- Durable online mock payment intent trước dispatch, current owner/grants/order version/due/revision/reservation và strict request không client amount/paid/source authority.
- Server-only bearer/audience/fixture; source receipt riêng posting, transport/economic dedup, unknown/late/extra capture cần đối soát; mất no-effect/posting proof giữ unknown/null, không thu mới.
- UI4scenario/recovery qua reload, mất request/response, disabled storage; own financial DTO/ETag và capture lookup theo quyền gốc. Thu mock vẫn Pending, không stock/refund/fulfillment effects.
- Passed48unit/122Mongo/78browser, lint/typecheck/build/peers/auditprod,183hashes/40ảnh; A a39971f/B679a8af/C29cb050 đã kiểm/push riêng. CI code C success run50810705124, receipt đúng SHA; D README/tracking/bàn giao.
- Tổng66non-health+2health theo scope; staff/COD/POS/refund/fullUAT/deploy chưa triển khai. Giữ các snapshots trước.

## bước 09.07 — 2026-12-21

- Atomic web checkout: current owner/grants/quote/consent/catalogue/policy/stock/quota; request→Pending order/revision/holds/journal/coupon/cart close/quote consume/registry/audit cùng transaction/fence.
- Same key replay/unknown recovery, no double order bằng key/quote mới cùng cart; last-SKU/last-coupon race, multi-SKU/audit rollback toàn lô.
- Guest order proof riêng24h/DB expiry, own detail/history/cursor; cart không order PII, không staff/stale fallback; GET/expiry không nhả R/quota hoặc tự thu/giao.
- UI consent, Pending receipt, own history và durable non-secret recovery qua reload. Web cash sửa theo contract POS-only; pickup online_mock, delivery online_mock/COD.
- Bộ kiểm cuối Passed46unit/101Mongo/64browser +lint/typecheck/build/peers/auditprod,169hashes/34ảnh; A4504046/B0ba0760 đã kiểm/push riêng. CI code B success trên Ubuntu/Chromium (run50802990498), receipt xác minh đúng SHA; nhóm C chốt README/tracking/bàn giao.
- Thêm3business route-method pairs/tổng63+2health; chưa xử lý tiền/staff workflows/POS/cancel/return/refund/report/UAT/load/restore/deploy.

## bước 09.06 — 2026-12-21

- Giỏ Guest/Customer đúng owner, cookie Guest24h kiểm DB expiry, không login merge;20SKU/qty1…99, replace/xóa và một coupon đề nghị.
- Quote5phút immutable từ catalogue/known A/policy version; delivery25k/pickup0, integer half-up/cap/clamp/largest remainder; explicit coupon outcomes và quota/identity/effectivity guards.
- Common fence/reauthorization/idempotency/ETag/recovery/audit; quote không giữ R/quota hoặc tạo đơn/tiền. Bootstrap pricing/coupon local additive/no-reset, không sửa seed/schema/tồn.
- UI /gio-hang và thêm SKU tại detail theo MODEVA;44unit/81Mongo/50browser +lint/typecheck/build/peers/auditprod Passed;154hashes/29ảnh riêng, giữ snapshots cũ. A bfde6ab/B fdef53f đã kiểm/push riêng; CI code B success trên Ubuntu/Chromium (run50795901327), receipt xác minh đúng SHA; nhóm C chốt README/tracking/bàn giao.
- Thêm6business route-method pairs, tổng60+2health; API062 chỉ cart, chưa checkout/reserve/order/payment/POS/promotion management/UAT/load/restore/deploy.

## bước 09.05 — 2026-12-21

- Kiểm kê nhiều SKU có server book/version/time snapshot, ghi số đếm bất biến và submit không đổi kho.
- Đề nghị đúng delta; Manager khác requester/counter theo personKey/evidence duyệt, người được giao áp. Quyền/identity/authority hiện hành kiểm lại cả retry.
- Bridge đủ ledger/version/mốc; physical drift giữ delta gốc, tồn đổi sau duyệt yêu cầu duyệt lại. Unknown/backdated/missing/correction khác giữ chờ, không lấy0 hoặc direct-set.
- Journal/projection/document/Approval/registry/audit atomic, một count-line một điều chỉnh; race/rollback, Q+delta≥R và audit quyết định trước/sau.
- UI /van-hanh/kiem-ke theo MODEVA, actual Warehouse→Manager→Warehouse và responsive320–1440;40unit/64Mongo/38browser Passed,138hashes/26ảnh. A0ad3539/Ba669297 đã kiểm và push riêng; CI code B success trên Ubuntu/Chromium (run50791755890), receipt xác minh đúng SHA; nhóm C chốt README/tracking/bàn giao.
- Thêm5business route-method pairs, tổng54+2health; giữ snapshots cũ. Chưa unknown opening reconciliation/reject-cancel/return_receipt/giỏ/đơn/tiền/POS/report/fullUAT/load/restore/deploy.

## bước 09.03 — 2026-12-21

- Catalogue/category/SKU, ảnh core/bảng size, công bố/retire và đề xuất Kho theo server authority.
- Public search/filter/sort/keyset, chi tiết/chọn SKU, availability unknown khi thiếu nguồn.
- Immutable nội dung chính sách và các trang thông tin công khai.
- Runtime evidence33unit/35Mongo/22browser; giữ snapshot cũ. Code2f3ae04 đã push main.
- Chưa kho nhập/kiểm nhận, giỏ/checkout/đơn/POS/thu–hoàn/report hoặc deploy; dữ liệu hoàn toàn mô phỏng.

- Sửa giữ selection ngoài trang đầu và loại trùng khi tải thêm (0b81482); kiểm lại toàn bộ và CI Ubuntu/Chromium success.


## bước 09.04 — 2026-12-21

- Đọc tồn theo quyền, Sales assigned availability, sổ biến động, phiếu nhập nhiều dòng/đợt và kiểm nhận/kiểm lại H→Q.
- Registry/journal/projection/document/audit atomic; source ceiling, no duplicate physical receipt, rollback lô và race nhận phần cuối.
- Opening-zero local explicit evidence, chặn history/quan sát nhận-đếm và giữ unknown khi chưa đủ nguồn.
- /van-hanh/kho theo MODEVA;37unit/48Mongo/30browser Passed,128hashes/22ảnh runtime. A a41932a/B f27fcd4 đã push main.
- Chưa kiểm kê/điều chỉnh/nhận trả từ case/duyệt ngoại lệ, giỏ/đơn/tiền/POS/report hoặc deploy.

- Chuẩn hóa stock mutation/recovery thành OperationView theo contract, hydrate chứng từ qua resultId/GET hiện hành; bản sửa8a2c913 kiểm lại toàn bộ37/48/30 và push riêng.

- Chốt CI bản sửa8a2c913: run50752217601 success trên Ubuntu/Chromium; lưu receipt thực, hoàn tất README/tiến độ/review và prompt tiếp tục bước 09.05 đề xuất.
