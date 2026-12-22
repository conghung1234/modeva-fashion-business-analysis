> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Hướng dẫn bước 09.13 — Thu và đối soát COD có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-196 |
| Trạng thái | Nghiệp vụ, nguồn và tiền mô phỏng; chưa production |

Đọc [ADR195](ADR-013-SOURCED-COD.md), [hợp đồng](IMPLEMENTATION_CONTRACT.md) và [OpenAPI](../06-system-design/api/openapi.yaml). API097 ghi annotation từ nguồn độc lập,098 ghi sổ receipt,111 đọc đối soát theo mốc;062 lookup và071 own payment thêm mode COD. Không mở endpoint tạo trusted source cho browser.

## Cài local và cấp quyền riêng

Chạy `pnpm db:up`, các bootstrap trước theo guide tương ứng, rồi:

```powershell
pnpm cod:bootstrap
```

Chỉ cài policy/binding, không grants/order/source/tiền/reset. Sau cài, checkout mới delivery/COD tự tạo pending obligation cùng consent. Order trước đó chưa có payment: `pnpm cod:bootstrap --order <orderId>` để chuẩn bị từng nghĩa vụ từ checkout gốc; in paymentId/operationId, không thu tiền. Không chạy seed/reset để thêm demo.

Dùng version hiện hành của đúng verified Manager/Sales, key và lý do riêng:

```powershell
pnpm cod:bootstrap --delegate manager@modeva.test --version <currentVersion> --key SIM-COD-MANAGER-001 --reason "SIM operator delegation for COD"
pnpm cod:bootstrap --delegate sales@modeva.test --version <currentVersion> --key SIM-COD-SALES-001 --reason "SIM assigned COD delegation"
```

Đăng nhập lại sau grant; session cũ invalid. CLI mặc định cấp hai purpose COD và reconcile cho đúng grant, không cấp domain cho Sales. Không dùng số version ví dụ hoặc bootstrap làm merchant approval. Admin không business bypass. Root demo không được tự cấp C chỉ để chụp ảnh; test fixtures riêng có delegation rõ.

## Nhập statement độc lập

Cần đơn web delivery/COD đã bàn giao vật lý theo bước 09.10, đúng issue proof. T04 giao đến khách không đồng nghĩa đã thu COD; nguồn tiền có thể đến khi vẫn Shipping. Tra paymentId từ dữ liệu scoped/owned hoặc kết quả CLI backfill; không lấy orderId thay paymentId.

```powershell
pnpm cod:source --payment <paymentId> --ref SIM-COLLECT-001 --economic SIM-COLLECT-EFFECT-001 --kind cod_collected --gross <consentedGross> --fee 0 --net <consentedGross> --at <actualSourceUtcTime>
pnpm cod:source --payment <paymentId> --ref SIM-SETTLE-001 --economic SIM-SETTLE-EFFECT-001 --kind cod_settled --gross <settledGross> --fee <actualFee> --net <actualNet> --at <actualSourceUtcTime>
```

Các giá trị phải từ fixture/chứng từ độc lập; không lấy giờ nhập làm giờ nguồn. Gross−fee=net; collection fee0/net=gross. `--gross unknown --fee unknown --net unknown --at unknown` giữ nguồn thiếu. Bổ sung bằng ref mới cùng economic identity chỉ được điền phần null còn thiếu, giữ lịch sử. Nguồn confirmed cùng identity khác payload bị409; hai khoản thật phải có economic identity khác dù amount bằng nhau. Đây là adapter offline mô phỏng, không xác nhận giao dịch ngân hàng/carrier thật.

## Luồng giao diện

1. Nhân viên có delegation vào `/van-hanh` → **Thu & đối soát COD** → `/van-hanh/cod/{paymentId}`. Queue chỉ phạm vi hiện hành, không contact/raw statement.
2. Rà nghĩa vụ, chứng từ độc lập, ba mốc và checkbox xác nhận. Chọn nguồn, **Ghi chứng từ COD**. Chỉ receipt, chưa posting; fields phải khớp nguồn đã nhập.
3. Chọn receipt, **Đối soát chứng từ đã chọn**. Thu khách ghi C/gross memo; settlement ghi cash-in net, giữ fee thành phần. Có thể xử lý theo các đợt thật, không lấy amount để gộp khoản.
4. Owner thấy public PaymentOwnView/nguồn thu và nextAction; không thấy private ledger/phí/authority. Nguồn mới hoặc lệch vẫn review, không yêu cầu khách trả lần nữa theo timeout.
5. Giao hàng/recognition/hoàn tất/hoàn tiền vẫn quy trình riêng. Hồ sơ phản ánh bước 09.12 không bị kết luận COD ghi đè.

## Contract, errors và phục hồi

| API | Input và effect |
|---|---|
|097 POST /ops/cod-evidence | Exact CodEvidence(paymentId/sourceReceiptRef/gross/fee/net/occurredAt/reason); source match + receipt/audit/projections atomic, không posting |
|098 POST /ops/money-reconciliations | Exact paymentId/sourceEventIds/reason; actual receipt/current proof/current permission, one posting per effect |
|111 GET /ops/money-reconciliations/{operationId} | asOf bắt buộc, limit/cursor; canonical source lines/null/coverage; không mutate |
|062 GET /commerce/operations/{id} | Reauthorize purpose command gốc; không trả inputSnapshot/raw source |
|066 GET /payments/{paymentId} | Own COD allowlist sau proof đơn; staff dùng scoped workspace/111 |

097/098 có Idempotency-Key, Origin/X-Modeva-Intent và strict JSON/query; không If-Match theo contract hiện hành. Input thêm confirmed/actor/state/economicRef bị422, nguồn giả/khác khoản hoặc lệch dữ liệu409, thiếu quyền403, assignment khác404. Source thiếu giờ/amount có thể ghi annotation needs_review200; không đồng nghĩa đủ ghi sổ. Mất ACK transaction trả unknown202 với operationId gốc; same-key/input replay sau current auth, changed input409.

Hint `modeva.cod.pending.v1:{paymentId}` chỉ version/payment/binding/key/action/input máy: receipt refs/IDs và số tiền bất biến, reason dùng template trong app. Không free text/PII/source credential. Persist trước POST; network/unknown/401/403/404 giữ hint, reload **Tra lại cùng thao tác COD**; không đổi key khi chưa rõ. Storage lỗi chưa dispatch; context khác/corrupt hint khóa dispatch. Known no-effect source/input error cho tải/rà lại trước intent mới. CLI source confirmed và receipt đã ghi không bị rollback khi một command đối soát sau thất bại.

`asOf` dùng recordedAt của nguồn/posting, không occurredAt thay recordedAt; nguồn nhận sau cutoff không xuất hiện. Cursor khác actor/authVersion/purpose/operation/cutoff bị từ chối. Coverage incomplete/unknown không biến thành known0. Dòng alias được canonical theo economic identity; không cộng source receipt + posting hoặc collection + settlement thành hai lần cash-in.

Kết quả runtime đã chốt bên dưới; tài liệu và design gate không thay runtime/QA/UAT acceptance. Chưa production bank/carrier, cash/POS, online/refund reconciliation, report modes, Completed/recognition, cancellation/refund, full UAT/load/restore/deploy. Giữ schema, prompt gốc và evidence lịch sử.

## Kết quả chốt

`pnpm verify:cod` CI Ubuntu/Chromium Passed **59 unit / 200 Mongo / 123 browser**, lint/typecheck/build/peers/auditprod; 245 source hashes / 65 runtime screenshots. [Receipt](evidence/p09-13/validation.json), [CI exact code4c3b397 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50949624552), [CI receipt](evidence/p09-13/ci.json). `pnpm verify:cod-evidence` Passed. Targeted local:59 unit,77-case Mongo run Passed,19 selected Passed/59 skipped sau thêm negative guard case;9 browser Passed và owner-after-payment-before-T04 check Passed. Không cộng targeted checks/screenshot/document checks vào tổng CI.

Local đã cài policy không grant/reset/order/source/tiền. Test namespaces owned/teardown, orphan check sạch; evidence bước 09.01…12, prompt và design assets giữ nguyên. Backend 29fb961/UI4c3b397 kiểm/push riêng, commit chốt chỉ docs/evidence. Mode API066 own COD không cho chủ đơn xem private settlement/phí; API111 COD-only, chưa general report/online/refund modes.

ID tiếp DOC-SPEC-197 / DEC-141 / CTRL-REVIEW-053. bước 09.14 chỉ đề xuất hoàn tất/ghi nhận theo nguồn và authority sau khi người dùng giao; chưa triển khai.

## Nối tiếp bước 09.14

Phạm vi/kết quả bước 09.14 ở [hướng dẫn hoàn tất và ghi nhận](COMPLETION_GUIDE.md). Khi policy bước 14 được cài, first Delivered mới ghi nhận theo nguồn cùng transaction, T05 vẫn là action riêng có đủ guards. Completed giữ COD/claim/hậu mãi theo nguồn; các giới hạn và receipts bước 09.10…13 phía trên là snapshot của từng bước, không thay runtime hiện hành bước 14.

## Nối tiếp bước 09.15

Phạm vi hiện hành và bằng chứng ở [hướng dẫn hủy có nguồn](CANCELLATION_GUIDE.md). Request hủy riêng với quyết định C/nguồn độc lập; active request giữ fence với chuyển bước/physical issue/new capture. T06/T07/T08 chỉ R-release/Qsame trước bàn giao và tiền đã rõ; actual handoff/unknown/ACK giữ stop/reconciliation work. Không tự đảo COD/recognition/refund hoặc quota; Manager restore quota là action riêng. Kết quả/giới hạn phía trên là snapshot từng phase, không thay receipt/runtime bước 15.

## Nối tiếp bước 09.16

Scope hiện hành/bằng chứng ở [hướng dẫn trả hàng và hoàn tiền](AFTERSALES_GUIDE.md). Physical return/eligibility/commercial reduce/cash refund có nguồn và quyền riêng; H không đồng nghĩa mất quyền hoàn, source unknown không cho lặp effect. Paid cancellation giữ nguồn bước 15, refund proposal không tạo case nhận hàng giả; Returned giữ recognition/COD history, cash refund không tự tăng Q hoặc hoàn quota. Các kết quả/giới hạn phía trên là historical snapshot từng phase.
