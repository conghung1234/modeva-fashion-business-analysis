# Bổ sung Prompt6 — DEC-163 / MOMO-REPORT-1

[Hợp đồng QR và thông báo](MOMO_TRANSFER_GUIDE.md) triển khai owner QR nguyên byte,
own notification và scoped staff read. Không mở nhận/xác nhận tiền thật, không đổi
24 collections/migration0001 hay dùng mô phỏng làm chứng từ thật. Phần xác nhận
nhận tiền thật của yêu cầu Prompt6 còn thiếu hợp đồng nguồn/quyền/ledger tương ứng.

# Hợp đồng triển khai và đường tra nguồn

## Prompt5 — thông tin và chính sách — 2026-12-23

DEC-162 bổ sung7 bài public theo FR-031 và điều kiện đổi size30 ngày do chủ
website duyệt. Publication Mongo hiện hành giữ quyền ưu tiên; chỉ confirmed404
dùng bản website được duyệt, lỗi khác báo unavailable. Ba key hướng dẫn mới
không mở API/model. Không đổi eligibility return/refund, full exchange hoặc
payment thật. [Contract nội dung, nguồn và kiểm chứng](STOREFRONT_INFORMATION_GUIDE.md).

## Prompt 4 — trang chủ và lời văn khách hàng — 2026-12-23

DEC-161 giới hạn4 featured và4 gợi ý theo Nam/Nữ, giữ đường xem toàn bộ,
Bộ liền thân độc lạ và nhận diện hiện hành. Khung UI dùng lời văn khách hàng,
giữ disclosure chưa mở bán/không thu tiền thật và thanh toán chưa xác minh.
Nguồn sản phẩm/chính sách MongoDB, API, auth/quyền và giao dịch không đổi.
[Contract hiển thị và kiểm chứng](STOREFRONT_PRESENTATION_GUIDE.md).

## Prompt 3 — đăng nhập trước mua sắm — 2026-12-23

DEC-160 áp guard máy chủ cho trang mua sắm/tài khoản, HTTP giỏ/checkout yêu
cầu phiên account và scope hiện hành. Login giữ target nội bộ an toàn và
lựa chọn nháp, không tự tạo cart/order/payment. Giữ mô hình và dữ liệu Guest
cũ, không tự merge hoặc migration. [Contract hiện hành](GATED_SHOPPING_GUIDE.md).

## Bổ sung Prompt 2 — 2026-12-23

DEC-159 áp chính sách email/password đăng ký mới theo yêu cầu chủ website;
confirmPassword là request-only và duplicate trả409 lỗi trường email.
Đăng nhập giữ credential legacy, không trim password hoặc reset dữ liệu.
[Contract chi tiết và giới hạn kiểm chứng](AUTH_CREDENTIAL_POLICY.md) thay
riêng các đoạn chính sách đăng ký cũ; không đổi model, quyền hoặc phiên.

## Bổ sung theo yêu cầu người dùng 2026-12-23 — tài khoản online

Prompt 1 sửa cấu hình origin, giữ session/authorization. Trang SSR quản trị
`/van-hanh/tai-khoan` tiêu thụ `account.inspect_scope` technical để đọc số
tổng hợp users/auth.login trong 24 giờ; không mở hồ sơ khách, password/token,
quyền nghiệp vụ hoặc API mới. Không đổi model 24 collections/368 fields.
[Hợp đồng số liệu, kiểm chứng và giới hạn](CUSTOMER_AUTH_GUIDE.md).


| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-187 |
| Trạng thái | Mô phỏng; cập nhật theo yêu cầu người dùng 2026-12-21 |

Đọc tài liệu này cùng [SRS](../04-requirements-specification/SRS.md), [OpenAPI](../06-system-design/api/openapi.yaml), [data model](../06-system-design/mongo-data-model.json) và [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md). Mỗi tệp có một trách nhiệm; ví dụ trong tài liệu không tự bổ sung quyền hoặc endpoint.

## Dữ liệu đủ để Dev triển khai

MongoDB là lựa chọn hiện hành theo DEC-088. Tinh thần schema SQL của nguồn tham khảo được áp dụng bằng BSON type, nullability, uniqueness, reference và transaction; không có chuyển hệ quản trị. 24 collections/368 fields/migration0001 tiếp tục là nguồn chuẩn.

| Điều cần biết | Nguồn quyết định | Cách xác minh |
|---|---|---|
| Field bắt buộc, nullable, enum, giới hạn tiền/lượng | mongo-data-model.json; database/schema.ts sinh validator từ cùng model | tests/integration/database.test.ts: validators reject invalid money/Q<R; transaction rollback,24collections/indexes và no-reset seed |
| Unique allocation/intent/receipt | indexes trong model; schema.ts cài index | race/replay trong checkout/order-work integration |
| Tham chiếu liên collection | service kiểm trong session; không giả Mongo có foreign key | linked request/order, source operation, reservation, posting guards |
| Biên transaction | snapshot/majority + storeConfig fence; operation và audit cùng commit | rollback sau write, competing keys, lost-commit-ACK |
| Thời gian/tiền | Date UTC; MoneyVND BSON Long/DTO decimal string; qty integer | strict input, source timestamp, server price tests |
| Version | BSON Long; If-Match target resource; không dùng version operation thay order | 428 thiếu, 412 stale, replay trước stale sau current authorization |

## Quy tắc áp dụng cho hợp đồng API

API ID/path/method/request/response/capability lấy OpenAPI. Route chưa triển khai trả lỗi; một API có nhiều mode phải ghi rõ mode đã chạy. Không đổi toàn bộ status OpenAPI thành Implemented khi mới xong một mode. Khi tài liệu phân tích cũ khác quyết định mới: đọc overlay DEC/SIM có version và runtime guide, không chọn tùy ý một đoạn hợp ý.

Mỗi action phải xác định đủ: actor/purpose/object/field; preconditions; strict request; transaction/effects; response allowlist; errors; replay/unknown; tests; limitations. Input không nhận actor/role/state/paid/price/verified flags để cấp quyền. Cookie hiện hành được tái xác minh trong transaction. Current permission trước replay; DTO cũ không cấp ETag target hiện hành.

| Kết quả | Ví dụ trigger | Hành vi client |
|---|---|---|
| 200 + DTO | command đã known; replay có cùng input | hiển thị kết quả, GET lại target nếu cần version mới |
| 202 + operation | mất ACK commit; chưa biết kết quả | giữ key/nội dung/context, tra/replay; khóa ý định mới |
| 400/422 | query/field lạ, SKU/lượng/time sai | sửa input sau kết quả no-effect rõ |
| 401/403/404 | phiên/quyền/phân công mất | không coi là bằng chứng ý định cũ chưa thực hiện |
| 428/412 | thiếu/stale If-Match | đọc lại target, rà thay đổi trước intent mới |
| 409 | source/policy/R/money chưa đủ hoặc input khác key cũ | phân biệt guard no-effect với uncertainty; không tự giao/nhả hàng |
| 503/network | dịch vụ/đáp ứng chưa rõ | giữ intent gốc, không suy thất bại kinh tế |

## Ví dụ bước 09.10, không phải API mới

API084 `POST /ops/orders/{orderId}/pack`: đúng PackRequest; Processing và scope; đối chiếu đủ lineId/skuId/qty; ghi shipment prepared + operation/audit + tăng order version. Q/R/H/money/quota không đổi.

API085 `POST /ops/orders/{orderId}/handoff`: PhysicalHandoff gồm handoffEvidenceRef/occurredAt/reason; source độc lập đã nhập tại local adapter phải khớp đơn/bản/mốc, pack proof và consent/R/money hiện hành. T03 delivery→Shipping; T12 pickup→Delivered. Mỗi allocation issued một lần, Q và R cùng giảm qty, A=Q−R giữ nguyên. Không ghi nhận doanh thu, thu COD hoặc xác nhận carrier đã giao đến khách.

Nguồn label/ACK không đủ; may_have_left giữ chờ. Browser không tạo physical authority. Adapter offline mô phỏng được ghi audit và tách khỏi action nhân viên; production adapter/carrier callback ở bước sau. [Guide bước 09.10](FULFILLMENT_GUIDE.md) có setup/recovery.

## Hoàn thành một lát cắt

Trace đến FR/UC/AC/API/model và named tests; compile/lint/DB/HTTP/UI phù hợp; adversarial race/rollback/revocation nếu có critical write; screenshots thật; receipts gắn source hash; CI đúng application SHA; README/progress/limitations đồng bộ. Tài liệu/gate Passed chỉ chứng minh đúng phạm vi tài liệu. Không tự nghiệm thu full UAT/load/restore/deploy.

## Ví dụ nối tiếp bước 09.11

API105 giữ strict MockEvent và thêm shipment source mode: credential/audience riêng, original physical intent/T03/issue proof và timestamp nguồn phải đủ trước T04. Transport replay trả receipt gốc; alias cùng delivery effect không thêm mốc. ACK/unknown/failure không Delivered/Returned; thiếu mốc không dùng recordedAt thay thế. T04 không thu COD, issue kho hoặc commercial recognition.

API072/073 giữ claim khách và carrierClaim riêng, own proof/current capabilities hoặc Sales assigned purpose; không tự kết luận, refund hoặc rewrite nguồn. [ADR191](ADR-011-CARRIER-DELIVERY.md)/[guide192](DELIVERY_SOURCE_GUIDE.md) nối guards/transaction/errors/unknown đến named tests và receipts, không tạo schema/API song song.

## Ví dụ nối tiếp bước 09.12

Investigation103 và conclusion104 dùng If-Match dispute, không order. Evidence refs phải giải được tới claim/carrier/latest investigation của đúng case; current source/context/version và conditional authority checked tại critical write. Customer claim và source không bị public conclusion ghi đè. Nguồn material mới mở lại latest case nhưng giữ kết luận trước và source-linked audit; duplicate aliases/ACK không tạo vòng đóng/mở. [ADR193](ADR-012-DISPUTE-INVESTIGATION.md)/[guide194](DISPUTE_WORK_GUIDE.md) ghi exact inputs, private SSR projection, scoped queue/replay và giới hạn no economic effects.

## Ví dụ nối tiếp bước 09.13

API097 annotation không biến input gross thành nguồn; statement độc lập phải đã có, đúng khoản/economic identity/mốc/physical proof. API098 chọn actual receipt, post collected gross memo và settled net cash-in; fee là thành phần. API111 ghi rõ asOf/recordedAt/purpose/cursor và canonical effect, không dùng projection hiện tại điền quá khứ. [ADR195](ADR-013-SOURCED-COD.md)/[guide196](COD_GUIDE.md) có pending obligation guard, strict input/transaction/error/recovery và boundaries cho COD-only modes.

## Ví dụ nối tiếp bước 09.14

First sourced Delivered T04/T12 và T05 là hai trigger riêng: recognition giữ first revision/occurredAt cùng observed operation recordedAt, độc lập tiền. API082 chỉ ReasonRequest/If-Match order; current authority/assignment/source/money/work kiểm lại trước commit, không charge/issue mới hoặc đóng claim thay người có trách nhiệm. [ADR197](ADR-014-SOURCED-COMPLETION.md)/[guide198](COMPLETION_GUIDE.md) chốt explicit Manager C, historical backfill boundary, target ETag sau pickup metadata và after-completion claims. Report asOf cần observed time của operation; report endpoints chưa triển khai.

## Ví dụ nối tiếp bước 09.15

API067 If-Match order và chỉ reason; API086 If-Match cancellation root và actual handoffEvidenceRefs; API096 If-Match promotion, cancellationOperationId/reason. Source authority độc lập từ local fixture/stop callback API105 audience riêng; staff selection không tạo nguồn. Transaction hủy nhả đúng R, Q/consent/captured money giữ nguyên. Known paid giữ liability; unknown/ACK/issued giữ work. Hoàn lượt mã Manager C riêng, known unpaid before-handoff/counter fence, không auto refund/quota. [ADR199](ADR-015-SOURCED-CANCELLATION.md)/[guide200](CANCELLATION_GUIDE.md) có preconditions/latest-source guards, durable stop intent, rollback/unknown recovery và boundaries; GET không thêm nguồn.

## Ví dụ nối tiếp bước 09.16

Return request/API068 If-Match order không phải receive/eligibility/refund. API038 tạo draft đúng case/returnLineId; stock count/accept/qualify mode return_receipt kiểm independent source trước Q/H. API087 If-Match case cần Manager C, latest actual evidence/window/fault/physical proof; commercial reduce theo lineNet snapshot tách cash. API070 request chưa P;088 maker giữ source request;089 approve/checker khác personKey chưa reserve;090 If-Match refund và live C−Rf−P/entitlement/source-request cap trước P;091 cùng intent.105 refund audience riêng, receipt/posting riêng, confirmed-posting-unknown vẫn P. [ADR201](ADR-016-SOURCED-RETURNS-REFUNDS.md)/[guide202](AFTERSALES_GUIDE.md) chốt strict inputs, state edges, original-source recovery và role-specific API/SSR projections. Sales không nhận PaymentOwn actual C/Rf trong case workspace; private claim/finding chỉ assess C.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

CR-001 tiêu thụ GET /me/profile đúng own scope/no-store và quote/checkout DTO hiện hữu. Chỉ copy name/phone/addressText, quote recipient.email=null; không nhận addressKey/profileId/role hoặc ghi profile từ form giao hàng. Những giới hạn critical-write/source/replay trước đó tiếp tục áp dụng.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
