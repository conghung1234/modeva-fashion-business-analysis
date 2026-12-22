> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Soạn/đóng gói và bàn giao hàng có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-186 |
| Trạng thái | Mô phỏng; cập nhật theo yêu cầu người dùng 2026-12-21 |

bước 09.10 nối web checkout/order-work; mọi dữ liệu/nguồn/người/tiền mô phỏng. [ADR185](ADR-010-SOURCED-FULFILLMENT.md), [implementation contract187](IMPLEMENTATION_CONTRACT.md), [reference review188](REFERENCE_IMPROVEMENT_REVIEW.md), [portfolio189](PORTFOLIO_CASE_STUDY.md), [review protocol190](AI_REVIEW_PROTOCOL.md).

## Setup và quyền

Trên môi trường Mongo replica set đã setup đến bước 09.09, chạy `pnpm fulfillment:bootstrap`. Lệnh chỉ cài policy additive, không tạo đơn/tồn/nguồn hoặc tự cấp Manager actions. Sales/Warehouse W cần current identity/active grant/assigned:self; Manager đọc domain, muốn pack/handoff cần delegation riêng:

```powershell
pnpm fulfillment:bootstrap --delegate manager@modeva.test --version 2 --key SIM-fulfillment-manager-01 --reason "SIM explicit local fulfillment delegation"
```

Version2 là ví dụ, phải dùng user version hiện hành; delegation tăng authVersion, đăng nhập lại. Không cấp tự động, không giả business approval, không reset seed/password/quota/tồn. Không in credentials hoặc lưu chúng vào tài liệu.

## Luồng demo

1. Tạo đơn web đúng nguồn như checkout/payment/order-work guide. Sales đủ quyền xác nhận rồi tiếp nhận soạn, đơn Processing. Nếu muốn Warehouse soạn: Manager/Sales đủ handoff purpose chọn receiver Kho khi đơn Processing và chưa có shipment; request/order chuyển cùng người.
2. Từ workspace mở **Soạn & bàn giao hàng** `/van-hanh/soan-hang`. Chỉ danh sách đúng scope. Mở `/van-hanh/soan-hang/{orderId}`; rà từng SKU/lượng, đánh dấu và Ghi đóng gói.
3. Shipment prepared; đơn vẫn Processing. Q/R, tiền/quota/recognition không thay đổi. Không dùng label làm bằng chứng đã ra shop.
4. Operator local nhập receipt vật lý đã xác minh vào file JSON ignored, ví dụ `tmp/physical-source.json` với nội dung bên dưới. Dùng order version sau pack và occurredAt thực trên nguồn, không mốc tương lai/trước pack.
5. Chạy `pnpm fulfillment:bootstrap --source tmp/physical-source.json`. Đây là source adapter mô phỏng độc lập với action browser; không tự issue. Nhập đúng evidenceRef/occurredAt lên màn hình bàn giao, rà và Ghi bàn giao có nguồn.
6. Delivery thành Shipping; pickup online đã thu đủ thành Delivered trực tiếp. Q/R giảm đúng qty một lần, A giữ nguyên. COD chưa thu, Shipping chưa chứng minh giao đến khách; chưa Completed/recognition.

```json
{
  "orderId": "aaaaaaaaaaaaaaaaaaaaaaaa",
  "expected": "5",
  "evidenceRef": "SIM-PHYSICAL-LOCAL-001",
  "occurredAt": "2026-12-21T15:00:00.000Z",
  "kind": "physical",
  "reason": "SIM đã đối chiếu chứng từ bàn giao đúng toàn bộ kiện"
}
```

ID/version/time chỉ minh họa, thay bằng nguồn mô phỏng thực tế. Adapter không nhận PII, email, secret hoặc payload provider tùy ý. Source ref phải SIM và giới hạn120ký tự. Nhập cùng ref/kind khác payload bị conflict; cùng payload replay nguồn cũ. Source label/ack chỉ để đối chiếu. `may_have_left` tăng order version và giữ handoff_unknown, không xuất/nhả/giao lại; khi có xác minh physical phải dùng cùng ref/time/order version. Nguồn mâu thuẫn cần rà, không tự chọn một nguồn thuận lợi.

## API, guard và recovery

| API | Phạm vi |
|---|---|
| 084 POST /ops/orders/{id}/pack | PackRequest strict, If-Match order, idempotent, exact lines, prepared chưa issue |
| 085 POST /ops/orders/{id}/handoff | PhysicalHandoff strict, source independent, T03/T12 và issue once |
| 064 GET /orders/{id} | Warehouse được server chọn fulfillment projection; Manager/Sales commercial mode/own modes giữ riêng |
| 106 GET /ops/orders | Warehouse assigned fulfillment list; Manager/Sales work list; cursor bound actor/authVersion/scope/resource |
| 062 GET /commerce/operations/{id} | kind handoff chỉ lookup original command purpose/current scope, không raw source payload |

Thêm2route-method pairs, tổng74non-health+2health trong scope;112design operations vẫn chưa tất cả implemented/mode-complete. API084/085200trả OrderPackingView,202trả operation minimal khi commit chưa rõ. Source/pack/cancel/stock/money/permission/version thiếu chặn không effects; 401/403/404 hoặc network không chứng minh ý định cũ thất bại.

Browser sessionStorage `modeva.fulfillment.pending.v1:{orderId}` chỉ action/target/expected/key/binding/SIMreference/time và các dòng lineId/SKU/qty gốc khi pack; không giá/contact/address/token/password. Ghi trước POST; storage lỗi không gửi; reload giữ cùng key/input. Sau known guard failure, bỏ hint no-effect, rà/tải lại target trước lần mới. Sau uncertainty giữ hint/khóa form, dùng Tra lại cùng thao tác. Đổi tài khoản không gửi lại context cũ. GET không xử lý nghiệp vụ.

## Truy vết kiểm chứng

| Nguồn | Behaviour | Named evidence |
|---|---|---|
| FR014/028; UC016; API084 | Pack đúng dòng và chưa issue | integration `packing verifies exact lines...`; browser `actual responsive UI packs...` |
| FR006/010/011/014; UC016/026; API085; T03/T12 | Physical source và Q/R once | integration T03/T12/racing keys/audit rollback/lost ACK; browser paid pickup |
| Role matrix/OrderPackingView | Warehouse assigned, no PII/money | integration Warehouse...; browser Warehouse packing mode... |
| NFR001/002 | current auth/source/audit, rollback | integration original purpose/revocation + audit failure |
| NFR reliability, source decisions | unknown/label/ACK không effect | integration unknown physical source...; browser may-have-left/lost response/storage |

Lệnh hiện hành: `pnpm verify:fulfillment`; freshness: `pnpm verify:fulfillment-evidence`. Runner chạy tất cả suite trước +8browser fulfillment, giữ evidence lịch sử, nguồn test DB có ownership/teardown. Kết quả đã kiểm được ghi ở mục chốt bên dưới; giới hạn theo từng bộ kiểm. Nguồn kết quả: evidence/p09-10/validation.json và ci.json khi được tạo bởi checks.

Chưa carrier delivery T04/COD settlement/Completed/cancel/returns/refunds/POS/social conversion/report/full UAT/load/restore/deploy. Hết hạn chỉ cần rà; không tự nhả R/quota. Không sửa dữ liệu demo để làm test xanh.

## Kết quả chốt thực tế

`pnpm verify:fulfillment` Passed **52 unit / 157 Mongo / 98 browser**, lint/typecheck/build/peers/auditprod; 208 source hashes / 50 runtime screenshots. [Receipt](evidence/p09-10/validation.json), [CI exact code D 4a7fc4e success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50827896819), [CI receipt](evidence/p09-10/ci.json).42design/document checks Passed, giữ kết luận gate historical; source/screenshot freshness Passed sau chốt. A7471255/B8fd4bf8/C022e08b/D4a7fc4e commit/push riêng; E tài liệu/evidence chỉ theo Git log.

Local policy bootstrap đã thực hiện, ordersCreated/grantsChanged/countersReset đều false. Không tự áp Manager delegation, không tạo physical source hoặc đơn demo. Để demo dùng assignment Sales/Warehouse hiện hành hoặc delegation explicit trong guide. Nguồn/ảnh UI test là từ DB test có ownership đã teardown; không reset DB demo.

ID tiếp DOC-SPEC-191/DEC-135/CTRL-REVIEW-050. Chỉ đề xuất bước 09.11 nguồn giao đến khách/T04 sau rà contract; dừng sau bước 09.10 theo yêu cầu.

## Nối tiếp bước 09.14

Phạm vi/kết quả bước 09.14 ở [hướng dẫn hoàn tất và ghi nhận](COMPLETION_GUIDE.md). Khi policy bước 14 được cài, first Delivered mới ghi nhận theo nguồn cùng transaction, T05 vẫn là action riêng có đủ guards. Completed giữ COD/claim/hậu mãi theo nguồn; các giới hạn và receipts bước 09.10…13 phía trên là snapshot của từng bước, không thay runtime hiện hành bước 14.

## Nối tiếp bước 09.15

Phạm vi hiện hành và bằng chứng ở [hướng dẫn hủy có nguồn](CANCELLATION_GUIDE.md). Request hủy riêng với quyết định C/nguồn độc lập; active request giữ fence với chuyển bước/physical issue/new capture. T06/T07/T08 chỉ R-release/Qsame trước bàn giao và tiền đã rõ; actual handoff/unknown/ACK giữ stop/reconciliation work. Không tự đảo COD/recognition/refund hoặc quota; Manager restore quota là action riêng. Kết quả/giới hạn phía trên là snapshot từng phase, không thay receipt/runtime bước 15.

## Nối tiếp bước 09.16

Scope hiện hành/bằng chứng ở [hướng dẫn trả hàng và hoàn tiền](AFTERSALES_GUIDE.md). Physical return/eligibility/commercial reduce/cash refund có nguồn và quyền riêng; H không đồng nghĩa mất quyền hoàn, source unknown không cho lặp effect. Paid cancellation giữ nguồn bước 15, refund proposal không tạo case nhận hàng giả; Returned giữ recognition/COD history, cash refund không tự tăng Q hoặc hoàn quota. Các kết quả/giới hạn phía trên là historical snapshot từng phase.
