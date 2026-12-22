> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — Checkout nguyên tử và đơn Pending

**Kế thừa bước 09.08:** Own Pending online_mock nay có thanh toán mock theo intent/nguồn/ghi sổ riêng, xem [Payment guide182](PAYMENT_GUIDE.md). Các trạng thái/kết quả kiểm và phần “chưa payment” bên dưới là snapshot bước 09.07; checkout vẫn không tự thu tiền. Thu ở bước riêng không tự Confirmed/giao hoặc thay đổi R/quota.

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-180 |
| Phần | bước 09.07 / MÔ PHỎNG, chưa mở bán |

## Chạy và chuẩn bị

Giữ Mongo replica set theo [local setup](../11-deployment/LOCAL_SETUP.md), tài khoản theo [account guide](ACCOUNT_GUIDE.md), rồi:

```powershell
pnpm commerce:bootstrap
pnpm checkout:bootstrap
pnpm dev
```

Hai bootstrap đã chạy local theo phạm vi: additive/no reset, không sinh hàng, đơn, người hoặc quyền. Pricing/coupon theo bước 09.06, policy checkout chỉ web→Pending theo SIM-COM-1. Căn cứ mô phỏng hiệu lực UTC2026–2029, không tự kéo dài hoặc sửa policy có sẵn. Không cần migration mới hoặc chạy seed cũ lại.

SKU phải published/active, có balance known đủ A và journal nguồn khớp; R phải khớp tổng held reservations. Chuẩn bị nguồn nhập qua [stock guide](STOCK_GUIDE.md) nếu cần. Không lấy0 thay Chưa rõ hoặc reset/direct-set kho để demo. Toàn bộ hàng/giá/địa chỉ/định danh và kết quả đều mô phỏng, không giao dịch thật.

## Demo từ giỏ đến Pending

1. Guest hoặc Customer chọn đúng variant trong bộ sưu tập, thêm vào [giỏ](http://127.0.0.1:3000/gio-hang), sửa qty/mã và lưu. Chi tiết theo [cart/quote guide](CART_QUOTE_GUIDE.md), có refinement bước 09.07: cash chỉ dành POS, web pickup dùng online_mock; delivery dùng online_mock hoặc COD. Quote cash/pickup cũ chỉ là snapshot lịch sử, không được checkout.
2. Chọn cách nhận và phương thức dự kiến, nhập người nhận/điện thoại/địa chỉ khi delivery. Xem báo giá5phút còn hạn; đọc lại từng SKU/qty/giá/giảm/phí/tổng, cách nhận, phương thức và địa chỉ hiển thị tại bản xem. Với linen459.000×2, mã cap40.000 và delivery25.000, tổng903.000đ.
3. Chỉ khi đã đồng ý đúng bản, tick checkbox đồng ý và bấm **Đặt đơn mô phỏng**. Không client total/paid/hold/quota/owner. Mã rejected/identity_required/incompatible hoặc quote expired không đủ điều kiện. Đổi bản cần quote mới và tick lại; không âm thầm consent giá mới.
4. Thành công chuyển tới /don-hang/{orderId}. Trang ghi **Đã tiếp nhận — chờ bước xác nhận**, state Pending, nội dung/giá/địa chỉ snapshot và việc còn chờ. Chưa thu tiền, chưa tự Confirmed, giao hàng hoặc ghi nhận bán.
5. Quan sát kho bằng tài khoản Kho có quyền riêng: Q/H giữ nguyên, R tăng đúng qty và A giảm. Có reserve journal/stockReservations, quote consumed, cart closed, request web converted→đúng một order, registry/audit và coupon usage/counter cùng transaction. Một SKU hoặc audit lỗi rollback tất cả; không giữ dở/quota dở.
6. Mở [Đơn của bạn](http://127.0.0.1:3000/don-hang), xem đúng đơn của phiên sở hữu, có phân trang. Customer dùng owner account hiện hành; Guest cần cookie đơn riêng được phát sau checkout known succeeded. Cookie giỏ/biết số đơn không mở được nội dung. Login/logout không merge đơn/giỏ Guest với account.

Request nguồn ở web tạo một lần từ ý định checkout, không merge theo điện thoại hoặc biến mỗi lần bấm/retry thành request mới. Assignee null giữ việc chờ nhận xử lý, không gán staff giả hoặc Admin mặc định.

## Mất response, tải lại và hết hạn

Trước gửi checkout, browser lưu tối thiểu cartId/quoteId/key trong sessionStorage, không địa chỉ/password/proof. Khi đang gửi hoặc chưa rõ, khóa chỉnh giỏ/tạo ý định mới. **Kiểm tra cùng lần đặt** dùng lại đúng key/body đã đồng ý, kể cả sau reload. POST thành công được đọc lại qua order proof/current account trước chuyển trang; chỉ khi có kết quả known mới xóa hint đang chờ. Đây là recovery hint, không credential hoặc quyền sở hữu.

Nếu response mất sau server commit, retry tìm operation gốc trước xét cart closed/quote expired, không giữ hàng hoặc dùng mã thêm. Cookie đơn Guest được phát lại cùng proof và expiry cũ, không raw token trong JSON/URL/log/DB snapshot. API-062 có thể tra checkout gốc bằng cart context, nhưng để phục hồi cookie cần POST retry cùng ý định; GET không ghi nghiệp vụ.

401/403/404 chưa chứng minh ý định không tác động: giữ hint, trở lại đúng tài khoản/phiên gốc. Không dùng key mới để né unknown. Nếu server đã xác minh lỗi no-effect như quote expired/changed/không đủ nguồn sau cùng key, UI mở lại việc sửa giỏ/quote. Nếu mất cả proof/phiên, hiện chưa có recovery theo contact/email; không đoán quyền từ số đơn. SessionStorage bị chặn thì UI không gửi khi chưa lưu được ý định.

Online chưa thu có mốc cần rà giữ15phút, COD Pending2giờ. Trang đơn hiển thị mốc/việc còn chờ; đến hạn **không tự hủy, xóa reservation hoặc nhả R/quota**. Phải có người đủ quyền và nguồn tiền/handoff rõ ở workflow sau; GET/đồng hồ không là business action. Cookie Guest order24h kiểm DB expiry từng đơn, không chỉ envelope; đặt đơn khác hoặc retry không kéo hạn đơn cũ. Danh sách không hiển thị đơn đã hết proof, không xóa hồ sơ; hết toàn bộ proof thì deny.

Nếu browser có cookie giỏ và cookie đơn thuộc các Guest context khác nhau, lookup kiểm mỗi proof hoàn chỉnh theo purpose riêng. Cart context còn hợp lệ chỉ tra metadata checkout gốc; order proof chỉ tra metadata/nội dung đơn của nó. Cookie đơn expired không biến cart thành quyền đọc order PII, và không chặn cart context còn hợp lệ tra metadata checkout gốc. Phiên account hiện hành vẫn ưu tiên, không fallback Guest.

## Conflict và nguồn cần chốt lại

| Tình huống | Kết quả / hành động |
|---|---|
| Quote hết5phút |409, lập quote mới và đồng ý lại |
| Cart version, SKU/product hoặc price/promotion policy bản đổi |412/409, giữ giỏ, đối chiếu và quote lại |
| StockVersion/R đổi nhưng A vẫn đủ và giá/policy đúng bản | Tái kiểm live rồi có thể commit, không tự tính giá khác |
| Promotion counter/version tăng do claim khác, quota vẫn còn | Tái kiểm holdsQuota/current rules và CAS counter/quotaRevision; không nhầm với đổi policy |
| Thiếu A một SKU / quota cuối bị intent khác lấy | Toàn transaction thất bại, không giữ các dòng còn lại hoặc tạo đơn dở |
| Unknown stock/ledger/reservation aggregate/policy/counter | Chờ đối soát; không lấy0/unlimited hoặc tự tạo nguồn |
| Quote/cart đã consumed, key mới |409, tra lần đặt gốc/đơn riêng, không tạo request/order thứ hai |
| Cùng key nhưng body khác |409, giữ ý định gốc, không overwrite registry |
| Current grants/session bị thu hồi | Deny trước replay/recovery, không fallback từ staff/stale account sang Guest |

## DTO, trace và scope

| Contract | Runtime bước 09.07 |
|---|---|
| API-061, UC-010, AC-028…036 theo checkout core | POST /checkouts → CommerceOperationView, nguyên tử tạo Pending và giữ nguồn |
| API-062 | Mở kind checkout với action/purpose scope; cart chỉ cart và checkout gốc, order proof chỉ own order; không union quyền |
| API-063, SCR-011 | GET /me/orders, current owned account/Guest proof, opaque cursor và limit20/max50 |
| API-064, SCR-007/012 | GET /orders/{id}, chỉ own OrderOwnView trong phần này, không staff work/packing DTO |
| SCR-005 | Consent đúng quote còn hạn và recovery cùng ý định |

Thêm3business route-method pairs, tổng63business+2health theo scope. API062/064 và các màn/order workflows vẫn partial; không112API/120AC hoàn tất. Không payment start/capture/COD settlement, staff request conversion/POS/assignment/confirm/process/pack/handoff/cancel/return/refund/report/fullUAT/load/restore/deploy. Unknown opening/reject-cancel/return_receipt/ngoại lệ kho vẫn giữ giới hạn cũ. Mọi snapshot thiết kế và bằng chứng bước 09.01…06 được giữ.

## Kiểm thực thi

```powershell
pnpm verify:checkout
pnpm verify:checkout-evidence
```

`pnpm verify:checkout` đã Passed46unit/101Mongo integration/64browser (4foundation+10account+8catalogue+8stock+8inventory+12cart+14checkout), lint/typecheck/build/peers/auditprod. [Receipt tổng hợp](evidence/p09-07/validation.json) chốt169source hashes/34ảnh runtime; [review/CI](../project-control/REVIEW_P09_07.md) ghi code cuối. `pnpm test:checkout` riêng port3600, DBtest/credential/ownership receipt riêng, không reset demo hoặc lưu auth traces. Các cổng3100…3500 là regression trước; foundation outage test tắt/bật Mongo thật nên tránh tác vụ demo ghi đồng thời.

Fault injection second-reservation/audit chỉ ở DBtest được sở hữu, có kiểm snapshot rollback đầy đủ. Race last-SKU/last-coupon và Pending/reservation/usage là runtime thật trong namespace test; không lấy model arithmetic hoặc document checks thay bằng chứng DB/UI, không nhận nghiệm thu UAT/load/restore.

[ADR179](ADR-007-ATOMIC-CHECKOUT.md) · [Consent mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-07/checkout-390.png) · [Pending](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-07/pending-1440.png).
