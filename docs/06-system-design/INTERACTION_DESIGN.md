# MODEVA — Thiết kế tương tác web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-101 |
| Phần / phiên bản | bước 06.03 / 0.1 |
| Ngày / trạng thái | 2026-12-20 / Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập; sơ đồ/contract dự kiến, chưa UI/API/database hoặc giao dịch chạy thật** |

## Phạm vi và cách đọc

Năm Sequence: đăng nhập, thêm/sửa giỏ, đặt hàng, thanh toán online mock và nhân viên xác nhận đơn. Checkout dẫn cả báo giá UC-009 và tạo đơn UC-010; xác nhận đơn chỉ lát cắt T01 của UC-015/US-025. Không gọi năm hình là toàn bộ27 UC đã có interaction design. Tái dùng [kiến trúc](SYSTEM_ARCHITECTURE.md), [dữ liệu MongoDB](DATABASE_DESIGN.md), [38 BRL](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md) và [quyền6 role](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); chưa thêm endpoint/Screen/API/TC ID hoặc đổi scope.

Mỗi Sequence đúng **1 actor +4 lifeline đối tượng**, lần lượt2 Boundary,1 Control và1 Entity. Boundary là màn hình logic dự kiến, không đã dựng UI. Actor chỉ gửi vào Boundary; chỉ Control gọi Entity; Entity trả về Control; DTO có scope mới qua Boundary cho actor. `break` kết thúc nhánh lỗi, `alt` tách kết quả, `opt` có điều kiện; `group` có nhãn transaction là chú thích ranh giới thực thi dự kiến. Các thanh activation minh họa xử lý, không thời gian đo hoặc app trace.

Entity là **facade phân tích của aggregate và UoW/repositories liên quan**, không một collection tự có mọi field. Ví dụ AccountSession ánh xạ users/sessions; Order lúc checkout điều phối cả snapshot/kho/quota/intent/audit; Payment tách receipt nguồn với posting. Next.js server boundary/use-case coordinator/DAL trong bước 06.01/02 vẫn giữ; Controller ở hình không có nghĩa đã tách NestJS backend.

Theo mẫu cố định bốn cột, MongoDB và adapter mock không thêm lifeline. Self-call PaymentController mô tả phần adapter/source nằm ngoài góc nhìn này; **nguồn phải là scenario/adapter server đã xác minh**, không cờ success/amount/event từ browser. `payment.ingest_mock` là external_mock action, không quyền của Customer. Đây là lược đồ tương tác có ranh giới rõ, không đầy đủ protocol tích hợp hoặc bằng chứng chống giả mạo đã kiểm thử.

## Điều kiện phải giữ ở server

| Điểm quyết định | Hợp đồng dự kiến |
|---|---|
| Danh tính/phạm vi | Login không lấy role client; kiểm account/grant/authVersion và phiên có hiệu lực server. Own cart/order khác biết ID; Guest thiếu proof/eligibility policy thì deny/chờ, không tạo identity giả hoặc tự merge giỏ |
| Đọc trước khi hiển thị | Mỗi method read…Scope/Own/Authorized phải kiểm quyền và chỉ trả DTO khi nguồn đọc thành công. Lỗi đọc ban đầu trả error/unknown an toàn và không tiếp tục action phụ thuộc, không biến thành snapshot rỗng/giá0 hoặc cho xác nhận nội dung chưa biết |
| Giỏ | Ghi lượng đích/SKU/bản/intent, không cộng lượng vì retry. Cart đã lưu nhưng query giá lỗi thì báo saved + estimate unknown; không giỏ rỗng hoặc thất bại ghi giả |
| Checkout | Quote không giữ SKU/quota/thu tiền. Trong transaction ngắn cùng fence, kiểm lại scope/bản/giá/tất cả SKU/quota/consent và commit order/snapshot/allocation/usage/intent/audit cùng nhau; thiếu một phần thì không giữ dở. Giá đổi cần consent mới |
| Kết quả chưa rõ | Timeout/lost ACK không chứng minh rollback. Tra đúng intent/context và kết quả nguồn trước retry; cùng key khác input là conflict. Tái kiểm quyền khi tra, không trả dữ liệu cũ sau thu quyền |
| Payment mock | Intent đã lưu chắc chắn trước dispatch ngoài transaction; nếu commit intent chưa rõ chỉ tra. Adapter dự kiến phải dedup/query được cùng intent, có nguồn/effectRef/amount; không hứa exactly-once ở mọi tích hợp. Chỉ resume intent cũ khi chứng minh chưa dispatch và policy/quyền đủ; không thu mới mù vì timeout |
| Receipt/posting/thu muộn | Nguồn confirmed khác posting nội bộ; cùng event hoặc economic effect không post lần hai. Thu muộn giữ nguồn/nghĩa vụ, không revive đơn/giành SKU/tự refund. Source/posting unknown giữ việc chờ, không giả paid hoặc thất bại |
| Nhân viên xác nhận | `order.confirm_process` trên đúng đơn/phân công/field/mốc/nguồn, T01 Pending→Confirmed nếu đủ guard. Không đòi COD phải paid, không tự T02/Shipping/Completed hoặc giữ SKU/lượt/thu lần hai. Admin kỹ thuật không tự có quyền nghiệp vụ |

`storeConfig.version` và các guard order/SKU/quota/payment/intent trong [Database Design](DATABASE_DESIGN.md#transactions) giữ đúng ranh giới. Các tên method ở hình là hợp đồng phân tích, không source code đã triển khai. `operations.kind` dùng cart/checkout/capture/edit_order tương ứng; T01 là sub-action có quyền trong edit_order, không thêm enum kind chưa thiết kế. Login giao cơ chế phiên cho auth library và session model, không tạo operations.kind=login ngoài schema.

Mốc tạo Pending/Confirmed còn Proposed; hình checkout chỉ trả state theo policy đã được chọn trong kịch bản, không gán sẵn Confirmed. Source [8 state/12 cạnh](../05-business-rules/ORDER_STATE_RULES.md) giữ nguyên; state Returned/Completed/POS và các policy Guest/TTL/window/phí/rounding/authority/reviewer vẫn có điều kiện.24 OQ chưa đóng, NFR010/011 quantitative Blocked,15 đường RTM thiếu rule trực tiếp/11 FR còn theo review; không sửa trace giả để gọi sẵn sàng code.

<!-- interaction-trace:start -->

## Trace và hợp đồng5 luồng

| Luồng | UC / US / AC canonical | Quyền / Entity → dữ liệu chính | Kết quả và ngoại lệ |
|---|---|---|---|
| [Đăng nhập đúng phạm vi](../../diagrams/uml/sequences/login.svg) | [UC-002](../04-requirements-specification/use-cases/UC-002.md); US-002; AC-004, AC-005, AC-006 | Guest: auth.start; AccountSession → users, sessions, storeConfig, auditLogs | Thành công có nguồn, deny/conflict và unknown/recovery. AccountSession là facade phân tích cho users/sessions, không collection mới. Chưa chọn auth provider, TTL/lockout/merge; Guest là actor trước xác thực. |
| [Thêm / sửa giỏ theo SKU](../../diagrams/uml/sequences/cart.svg) | [UC-008](../04-requirements-specification/use-cases/UC-008.md); US-008; AC-022, AC-023, AC-024 | Customer: cart.edit_own; Cart → carts, skus, products, promotions, policies, operations | Thành công có nguồn, deny/conflict và unknown/recovery. Lệnh đặt lượng đích; retry không biến thành increment thêm lần nữa. Giỏ rỗng hợp lệ khác query lỗi; xóa dòng nháp không xóa đơn/snapshot cũ. |
| [Đặt hàng và cam kết web core](../../diagrams/uml/sequences/checkout.svg) | [UC-009](../04-requirements-specification/use-cases/UC-009.md), [UC-010](../04-requirements-specification/use-cases/UC-010.md); US-009, US-010, US-011, US-012; AC-025, AC-026, AC-027, AC-028, AC-029, AC-030, AC-031, AC-032, AC-033, AC-034, AC-035, AC-036 | Customer: price.preview, checkout.submit, order.create; Order → orders, purchaseRequests, inventory, stockReservations, stockMovements, promotions, couponUsages, policies, operations, auditLogs, storeConfig, carts, skus, products, users, sessions | Thành công có nguồn, deny/conflict và unknown/recovery. Order lifeline là aggregate qua coordinator/UoW, không chỉ một document MongoDB. Giá/quota/stock phải kiểm tại ghi; Pending/Confirmed lúc tạo vẫn là policy Proposed. |
| [Thanh toán online MOCK và tra kết quả](../../diagrams/uml/sequences/payment.svg) | [UC-011](../04-requirements-specification/use-cases/UC-011.md); US-013; AC-037, AC-038, AC-039 | Customer: payment.start_online_mock; Payment → payments, moneyEvents, operations, orders, auditLogs, storeConfig | Thành công có nguồn, deny/conflict và unknown/recovery. Payment mock không vẽ thành actor/lifeline thứ6; adapter/source trusted được ghi rõ trong self-call của Control. Nguồn callback thuộc payment.ingest_mock/external_mock, không quyền của Customer. |
| [Nhân viên xác nhận đơn được phân công](../../diagrams/uml/sequences/order-confirmation.svg) | [UC-015](../04-requirements-specification/use-cases/UC-015.md); US-025; AC-073, AC-074, AC-075 | Sales Staff: order.confirm_process; Order → orders, stockReservations, payments, shipments, operations, policies, auditLogs, storeConfig | Thành công có nguồn, deny/conflict và unknown/recovery. Chỉ minh họa T01 Pending→Confirmed của UC-015/US-025; tiếp nhận request và sửa đơn không bị coi đã vẽ đủ. Actor Sales Staff/ORD là subset được giao, Admin không tự có action nghiệp vụ. |

## Bảng bước Sequence (cùng nguồn với hình)

<a id="flow-login"></a>
### Đăng nhập đúng phạm vi

[SVG](../../diagrams/uml/sequences/login.svg) · [PNG](../../diagrams/uml/sequences/login.png) · [PlantUML](../../diagrams/uml/sequences/login.puml)

| Bước / fragment | Từ → đến | Nội dung |
|---|---|---|
| 1 | A → H | Chọn đăng nhập |
| 2 | H → C | openLogin(safeReturnTarget) |
| 3 | C → F | showLoginForm() |
| 4 | F → A | Hiển thị form xác thực demo |
| 5 | A → F | Nhập thông tin và gửi đăng nhập |
| 6 | F → C | authenticate(demoInput) |
| 7 | C → E | readAccountAuthContext() |
| 8 | E → C | accountState / authVersion |
| 9 | C → C | verifyWithMaintainedAuthLibrary() / Bỏ role client; không log credential |
| break | — | Sai thông tin / account không hợp lệ / thiếu policy xác thực |
| 10 | C → F | showSafeAuthError() |
| 11 | F → A | Không mở phiên được xác thực |
| end | — | Kết thúc fragment |
| group | — | Transaction ngắn: kiểm lại account/quyền, fence; tạo phiên có hiệu lực server |
| 12 | C → E | createSessionIfAuthVersionCurrent() |
| 13 | E → C | sessionSaved / rejected / unknown |
| end | — | Kết thúc fragment |
| alt | — | Đã biết phiên hợp lệ và quyền đích còn hiệu lực |
| 14 | C → F | openSafeDestination(minimalDto) / Không tự merge giỏ Guest |
| 15 | F → A | Vào đúng phạm vi được cấp |
| else | — | Quyền vừa bị thu / đích không còn được phép |
| 16 | C → F | denyTargetOrShowSafeHome() |
| 17 | F → A | Không tải dữ liệu đích trái quyền |
| else | — | Chưa rõ kết quả thiết lập phiên |
| 18 | C → E | readEffectiveSessionIfCookiePresent() |
| 19 | E → C | currentSession / unverified |
| 20 | C → F | showKnownSessionOrReauthenticate() |
| 21 | F → A | Xác thực lại theo policy nếu cần / Không tự nhận đã có quyền |
| end | — | Kết thúc fragment |

<a id="flow-cart"></a>
### Thêm / sửa giỏ theo SKU

[SVG](../../diagrams/uml/sequences/cart.svg) · [PNG](../../diagrams/uml/sequences/cart.png) · [PlantUML](../../diagrams/uml/sequences/cart.puml)

| Bước / fragment | Từ → đến | Nội dung |
|---|---|---|
| 1 | A → H | Chọn SKU thực bán và lượng |
| 2 | H → C | openOwnCart(ownerContext) |
| 3 | C → E | readCartInVerifiedScope() |
| 4 | E → C | cart / version |
| 5 | C → F | showCart(cartDto) |
| 6 | F → A | Giỏ hiện hành, tổng dự kiến |
| 7 | A → F | Thêm SKU / đổi lượng đích / Hoặc chọn bỏ dòng nháp |
| 8 | F → C | setDraftLine(intent, expectedVersion) / SKU + targetQty hoặc remove |
| break | — | Sai chủ giỏ / SKU ngừng / lượng không hợp lệ / policy thiếu |
| 9 | C → F | rejectDraftChangeSafely() |
| 10 | F → A | Giữ input an toàn, không đổi SKU hộ |
| end | — | Kết thúc fragment |
| group | — | Transaction draft: kiểm bản/intent, chỉ carts + operation; không tồn/quota/tiền |
| 11 | C → E | saveTargetQuantityOnce(intent, version) |
| 12 | E → C | saved / stale / commit_unknown |
| end | — | Kết thúc fragment |
| alt | — | Đã lưu nháp hoặc replay cùng nội dung |
| 13 | C → E | readCurrentPriceForSavedCart() |
| 14 | E → C | quoteKnown / priceUnavailable |
| alt | — | Nguồn giá có đủ căn cứ |
| 15 | C → F | showSavedCartAndEstimate() |
| 16 | F → A | Giỏ mới; chưa giữ SKU/lượt |
| else | — | Lỗi nguồn giá sau khi giỏ đã lưu |
| 17 | C → F | showSavedCartWithUnknownEstimate() |
| 18 | F → A | Giỏ đã lưu, tổng đang cần tra / Không trình bày như giỏ rỗng |
| end | — | Kết thúc fragment |
| else | — | Bản cũ / intent trùng nhưng nội dung khác |
| 19 | C → F | showConflictAndReloadOwnVersion() |
| 20 | F → A | Xem lại bản; không cộng lượng mù |
| else | — | Mất phản hồi ghi, chưa biết kết quả |
| 21 | C → E | readDraftResultBySameIntent() |
| 22 | E → C | knownDraftResult / stillUnknown |
| 23 | C → F | showKnownDraftOrPendingLookup() |
| 24 | F → A | Tra cùng ý định trước gửi lại / Không tự tăng thêm lượng |
| end | — | Kết thúc fragment |

<a id="flow-checkout"></a>
### Đặt hàng và cam kết web core

[SVG](../../diagrams/uml/sequences/checkout.svg) · [PNG](../../diagrams/uml/sequences/checkout.png) · [PlantUML](../../diagrams/uml/sequences/checkout.puml)

| Bước / fragment | Từ → đến | Nội dung |
|---|---|---|
| 1 | A → H | Chọn đặt hàng từ giỏ của mình |
| 2 | H → C | openCheckout(ownCartContext) |
| 3 | C → E | readOwnDraftAndPricingRules() |
| 4 | E → C | draft / quote / policyVersion |
| 5 | C → F | showCheckoutWithEstimate() |
| 6 | F → A | Thông tin nhận / tổng / phương thức |
| 7 | A → F | Xác nhận nội dung, nhận hàng / Chọn COD hoặc online mock |
| 8 | F → C | previewFinalQuote(ownContext) |
| 9 | C → E | quoteWithoutReservationOrQuota() |
| 10 | E → C | quoteVersion / breakdown hoặc lỗi nguồn |
| break | — | Query giá lỗi / phí-rounding-policy chưa đủ để báo tổng |
| 11 | C → F | showQuoteUnavailableWithoutCommit() |
| 12 | F → A | Chưa có tổng cuối để consent / Không giữ SKU/lượt hoặc điền số giả |
| end | — | Kết thúc fragment |
| 13 | C → F | showExactQuoteForConsent() |
| 14 | F → A | Đọc tổng/điều kiện đúng phiên bản |
| 15 | A → F | Đồng ý và gửi cùng ý định mua |
| 16 | F → C | commitOrder(intent, consent, version) |
| break | — | Input/quyền/proof/policy/consent chưa đủ |
| 17 | C → F | showDeniedOrNeedsClarification() |
| 18 | F → A | Chưa tạo đơn; bổ sung căn cứ / Không tạo Guest identity giả |
| end | — | Kết thúc fragment |
| group | — | MongoDB transaction + fence: tái kiểm giá/SKU/quota/quyền; tất cả hoặc không |
| 19 | C → E | commitOrderAndAllEffectsOnce() / Snapshot + giữ SKU/lượt + intent/audit |
| 20 | E → C | committed / rejected / commit_unknown / Replay đúng intent trả bản gốc |
| end | — | Kết thúc fragment |
| alt | — | Đã chốt hoặc replay kết quả đã chốt |
| 21 | C → F | showOrderSnapshotAndNextStep() / State theo policy tạo đơn, không tự Confirmed |
| 22 | F → A | Có mã đơn; COD chưa thu / Online tiếp tục thanh toán mock |
| else | — | Chắc chắn chưa chốt: hết SKU/quota hoặc giá/bản đổi |
| 23 | C → F | showRejectionOrNewQuote() / Không giữ dở; tổng mới cần consent mới |
| 24 | F → A | Chọn lại sau khi biết kết quả gốc |
| else | — | Mất ACK / commit chưa rõ |
| 25 | C → E | readOrderOutcomeBySameIntent() |
| 26 | E → C | knownOutcome / stillUnknown |
| 27 | C → F | showKnownOutcomeOrPending() |
| 28 | F → A | Giữ tham chiếu, tra tiếp / Không báo rollback hoặc tạo đơn mới mù |
| end | — | Kết thúc fragment |

<a id="flow-payment"></a>
### Thanh toán online MOCK và tra kết quả

[SVG](../../diagrams/uml/sequences/payment.svg) · [PNG](../../diagrams/uml/sequences/payment.png) · [PlantUML](../../diagrams/uml/sequences/payment.puml)

| Bước / fragment | Từ → đến | Nội dung |
|---|---|---|
| 1 | A → H | Chọn thanh toán / tra kết quả own |
| 2 | H → C | openPayment(orderRef, ownContext) |
| 3 | C → E | readOwnObligationAndExistingIntent() |
| 4 | E → C | amount / currentIntent / sourceState |
| 5 | C → F | showMockAmountAndCurrentStatus() |
| 6 | F → A | Nhãn MOCK; phần tiền/đơn tách riêng |
| 7 | A → F | Xác nhận thu mock hoặc tra lại |
| 8 | F → C | payOrQuerySameIntent(context) |
| 9 | C → C | ignoreBrowserSuccessFlag() / Return page không là nguồn thu |
| break | — | Sai owner/amount/policy hoặc nghĩa vụ không đủ điều kiện |
| 10 | C → F | denyOrRequireReconciliation() |
| 11 | F → A | Không khởi tạo khoản thu mới |
| end | — | Kết thúc fragment |
| group | — | Transaction ngắn + fence: persist/reuse ý định, không gọi mock trong transaction |
| 12 | C → E | ensureCollectionIntentOnce() |
| 13 | E → C | newPersisted / existing / commit_unknown |
| end | — | Kết thúc fragment |
| alt | — | Ý định mới đã lưu chắc chắn, chưa dispatch |
| 14 | C → C | dispatchMockAdapterAfterCommit() / Nguồn scenario server, không tiền thật |
| 15 | C → C | validateTrustedMockSource() / Đúng source/effect/intent/amount |
| group | — | Transaction receipt/posting: fence + nguồn/economicKey + payment/audit |
| 16 | C → E | ingestReceiptAndPostOnce() / Unique event + economicKey; fence/UoW |
| 17 | E → C | sourceState / internalPosting / orderFacts |
| end | — | Kết thúc fragment |
| alt | — | Nguồn xác nhận + posting đủ rõ, đơn còn hiệu lực |
| 18 | C → F | showConfirmedMockCollection() |
| 19 | F → A | Đã thu MOCK; không tự Confirmed / Không tự Shipping/Completed |
| else | — | Thu muộn, đơn đã hủy/hết giữ |
| 20 | C → F | showLateCaptureLiabilityAndWork() / Giữ lịch sử; không revive/giành SKU |
| 21 | F → A | Tiền có nguồn, nghĩa vụ cần xử lý / Không tự refund hoặc đặt lại |
| else | — | Nguồn tin cậy xác nhận thất bại và không có effect |
| 22 | C → F | showKnownMockFailure() |
| 23 | F → A | Chỉ thử mới theo policy sau xác minh |
| else | — | Nguồn/commit/posting chưa rõ hoặc payload xung đột |
| 24 | C → F | showPendingOrConflict() |
| 25 | F → A | Chưa rõ khác thất bại / Tra cùng ý định, không thu mới |
| end | — | Kết thúc fragment |
| else | — | Ý định cũ / ghi ý định chưa rõ |
| 26 | C → C | queryTrustedMockBySameIntent() / Không tạo ý định thu mới |
| opt | — | Đã tra thấy intent lưu bền; chứng minh chưa dispatch, đủ policy/quyền/dedup |
| 27 | C → C | resumePersistedIntentAfterProof() / Dùng đúng intent cũ, không thu mới |
| end | — | Kết thúc fragment |
| group | — | Khôi phục posting nếu đủ nguồn trong transaction; không gọi mock ở đây |
| 28 | C → E | reconcileReceiptAndPostingSameIntent() |
| 29 | E → C | knownSourceAndPosting / stillUnknown |
| end | — | Kết thúc fragment |
| 30 | C → F | showKnownStateOrPendingLookup() |
| 31 | F → A | Giữ tham chiếu/việc chờ / Không gửi ý định thu mới vì timeout |
| end | — | Kết thúc fragment |

<a id="flow-order-confirmation"></a>
### Nhân viên xác nhận đơn được phân công

[SVG](../../diagrams/uml/sequences/order-confirmation.svg) · [PNG](../../diagrams/uml/sequences/order-confirmation.png) · [PlantUML](../../diagrams/uml/sequences/order-confirmation.puml)

| Bước / fragment | Từ → đến | Nội dung |
|---|---|---|
| 1 | A → H | Mở đơn được phân công |
| 2 | H → C | openAssignedOrder(orderId) |
| 3 | C → E | readAuthorizedOrderFacts() |
| 4 | E → C | currentVersion / stage / sourceFacts |
| 5 | C → F | showOrderAndAllowedActions() |
| 6 | F → A | Nội dung/giữ hàng/tiền/giao/việc chờ |
| 7 | A → F | Chọn xác nhận đơn đang Pending |
| 8 | F → C | confirmT01(intent, expectedVersion) |
| 9 | C → C | authorizeAssignmentAndStage() / Consent/nguồn/authority; không đòi paid cho COD |
| break | — | Sai quyền/phân công, policy/nguồn thiếu hoặc handoff bất định |
| 10 | C → F | denyOrKeepPendingWork() |
| 11 | F → A | Giữ mốc trước; cần tra nguồn / Không tự nhả/giao lại để né conflict |
| end | — | Kết thúc fragment |
| group | — | Transaction + fence: kiểm lại order.version/T01; state event + intent + audit |
| 12 | C → E | applyT01OnceIfCurrent() / Không giữ SKU/quota hoặc thu lần hai |
| 13 | E → C | confirmed / rejected / commit_unknown |
| end | — | Kết thúc fragment |
| alt | — | T01 đã áp hoặc replay đúng ý định |
| 14 | C → F | showConfirmedVersionAndRemainingWork() / Không tự T02, không paid/xuất kho |
| 15 | F → A | Đơn Confirmed, các nghĩa vụ riêng |
| else | — | Bản/mốc đổi, hủy trước hoặc intent khác nội dung |
| 16 | C → E | readLatestAuthorizedFacts() |
| 17 | E → C | latestStage / reason / work |
| 18 | C → F | showConflictWithoutReapplying() |
| 19 | F → A | Đọc lại bản trước quyết định mới |
| else | — | Mất phản hồi, chưa biết transaction kết thúc |
| 20 | C → E | readT01ResultBySameIntent() |
| 21 | E → C | knownVersion / stillUnknown |
| 22 | C → F | showKnownStateOrPendingLookup() |
| 23 | F → A | Tra cùng ý định, không đẩy tiếp mốc |
| end | — | Kết thúc fragment |

<!-- interaction-trace:end -->

## Activity, State và Use Case đồng bộ

| View bổ sung | Hình / nguồn |
|---|---|
| Activity checkout core | [SVG](../../diagrams/uml/activities/checkout-core.svg) · [PNG](../../diagrams/uml/activities/checkout-core.png) · [Draw.io](../../diagrams/uml/activities/checkout-core.drawio) · [JSON](../../diagrams/uml/activities/checkout-core.json) |
| State trước bàn giao | [SVG](../../diagrams/uml/confirmation-state.svg) · [PNG](../../diagrams/uml/confirmation-state.png) · [guard/table](../../diagrams/uml/confirmation-state.md) · [PlantUML](../../diagrams/uml/confirmation-state.puml) |
| Use Case focused | [SVG](../../diagrams/uml/interaction-use-cases.svg) · [PNG](../../diagrams/uml/interaction-use-cases.png) · [PlantUML](../../diagrams/uml/interaction-use-cases.puml) · [JSON](interaction-support.json) |

bước 06.04 cập nhật theo yêu cầu mới: cả Activity checkout hiện hành và mẫu cũ đều13 node/15 cạnh, đúng1 final ở System; các nhánh hội tụ qua merge. Sequence chi tiết giữ quote/consent/transaction/recovery. State4 node/5 cạnh T01/T02/T06/T07/T08 lấy guard nguyên từ source bước 05.02, chỉ lát cắt trước bàn giao; không đổi8 state/12 cạnh hoặc tự gán initial/final Order. Use Case focused6 UC/7 association theo actor chính của5 Sequence, gồm UC-009 trong checkout; không thêm UC canonical hoặc thay tổng quan27 UC. Guest checkout còn điều kiện trong matrix/tổng quan, sơ đồ focused không cấp hoặc thu quyền mới.

Phạm vi mở rộng bước 06.04: [27 cặp Activity–Sequence theo chức năng](../../diagrams/uml/functions/README.md) và [10 Sequence chi tiết](../../diagrams/uml/sequences/README.md), gồm thanh toán, thống kê/báo cáo và nhập hàng. Nhận diện hiện hành [MODEVA — Fashion Commerce & Store Operations](../../PROJECT_IDENTITY.md), portfolio Developer Intern + BA Intern; mô tả bước 06.03 phía trên là snapshot phạm vi lúc lập.

Sinh/kiểm các view này: `python -X utf8 scripts/interaction_support.py --write` / `--check`. Renderer dùng lại Canvas/Activity của repo và nguồn riêng của lượt này; Draw.io/PlantUML engines chưa chạy. Sitemap/navigation và5 luồng vận hành còn lại thuộc bước 06.04, chưa thực hiện ở đây.

## Cách chỉnh nguồn

Nguồn sửa [interaction-model.json](interaction-model.json). Sinh/kiểm bằng `python -X utf8 scripts/interaction_pipeline.py --write` / `--check`. Bảng bước trong marker và5 bộ PNG/SVG/PlantUML cùng sinh từ JSON, field/role/UC/US/AC/collection đối chiếu nguồn hiện hành. SVG/PNG vẽ trực tiếp từ nguồn qua Canvas của repo, **không tuyên bố PlantUML engine đã chạy**. Các tag safety kiểm sự có mặt/thứ tự ranh giới trong tài liệu, không chứng minh code/DB thực thi bất biến.

Các nhánh thành công chỉ đúng khi đủ precondition/policy của kịch bản mô phỏng. Chưa app/API/DB/transaction/idempotency/race/security/UX/UAT/deploy hoặc gate8 Passed. Chỉ tiếp phần sau khi được giao.
