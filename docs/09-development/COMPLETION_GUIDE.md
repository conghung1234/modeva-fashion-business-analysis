> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Hướng dẫn bước 09.14 — Hoàn tất và ghi nhận theo nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-198 |
| Trạng thái | Lõi mô phỏng; chưa production |

Đọc [ADR197](ADR-014-SOURCED-COMPLETION.md), [OpenAPI](../06-system-design/api/openapi.yaml) và [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md). API082 nhận đúng ReasonRequest và If-Match order. API062 thêm lookup completion;063/064/066/072/073 giữ shape và mở hành vi Completed theo nguồn trong scope. Không thêm API recognition/report ngoài hợp đồng.

## Cài policy và Manager C

Giữ các bootstrap trước theo guide tương ứng, không reset/seed để có demo mới:

```powershell
pnpm completion:bootstrap
```

Chỉ policy/binding/audit; không order/source/tiền/tồn/grants hoặc backfill tự động. Sau cài, first Delivered mới theo T04 hoặc T12 ghi nhận ngay trong cùng transaction, độc lập tiền. Sales W assigned có thể T05 khi đủ guards. Manager C cần delegation bước 14 riêng, dù đã được cấp confirm/process/COD ở bước trước:

```powershell
pnpm completion:bootstrap --delegate manager@modeva.test --version <currentVersion> --key SIM-COMPLETE-MANAGER-001 --reason "SIM explicit T05 Manager delegation"
```

Dùng version hiện hành, target verified active và lý do thật trong mô phỏng; đăng nhập lại sau grant. Không dùng Manager/Admin mặc định làm authority hoàn tất hoặc coi delegation này là business approval. CLI không cấp Sales domain/C mới.

## Ghi nhận và đơn lịch sử

Đơn mới: source đủ, consent/revision/physical issue đúng → T04/T12 + recognition operation + order.recognition* + audit atomic. COD chưa thu vẫn có thể ghi nhận bán khi giao có nguồn; chưa được T05. Pickup paid dùng T12, không giả carrier callback. Source thiếu giờ/unknown/ACK/label hoặc đến sau cancel không tự ghi nhận; recordedAt không thay occurredAt.

Đơn Delivered trước khi cài policy không tự được ghi nhận bởi GET hoặc retry. Rà nguồn gốc rồi backfill từng đơn:

```powershell
pnpm completion:bootstrap --order <orderId>
```

CLI kiểm original consent, first Delivered/physical proof và revision; giữ giờ giao/bản cũ, ghi recordedAt mới thực tế, trả operationId để tra. Same source/backfill lại không đổi mốc hoặc thêm recognition. Không tạo source giao/mốc/tiền giả để vượt guard. Hệ báo cáo sau này phải kiểm observed recordedAt của operation khi đọc asOf; báo cáo chưa triển khai ở bước 14.

## Hoàn tất trên UI

1. `/van-hanh` → **Hoàn tất & ghi nhận**, hoặc liên kết từ phần việc đơn. Queue `/van-hanh/hoan-tat` chỉ Delivered/Completed trong order scope; không contact/private statement.
2. Mở `/van-hanh/hoan-tat/{orderId}`: card ghi nhận có giờ giao gốc, bản, giá trị bản đơn và thời điểm ghi hồ sơ. Giá trị này khác net COD/ngân hàng.
3. Rà lý do chưa đủ: thiếu source/meta, tiền/đối soát chưa xong hoặc open work. Online cần capture/posting known đủ due; COD cần collected + settlement net/fee có nguồn và known. Chứng từ independent chưa annotation/reconcile cũng chặn, kể cả public paymentSummary đã confirmed.
4. Không còn pending source/dispute/return/refund/cancel, quyền/version hiện hành và checkbox reviewer → **Hoàn tất đơn theo nguồn**. Chỉ T05 + operation/audit/version, không charge/reserve/issue lần hai, không đổi recognition.
5. Owner thấy Completed và timeline đúng nguồn. Vẫn nhận phản ánh sau hoàn tất; nguồn mới/claim/hậu mãi là hồ sơ riêng, không xóa hoặc lùi trạng thái cũ.

Giữ unknown/null/source trái nhau. Không đóng phản ánh thay khách hoặc sửa source/fee/refund flag cho màn hình đủ điều kiện. Nếu carrier source trái nguồn sau Delivered, dùng bước 12 với current evidence/conclusion hoặc chờ nguồn được giải quyết đúng authority; không mượn Admin.

## HTTP và recovery

API082 `POST /api/v1/ops/orders/{orderId}/complete`, Origin/X-Modeva-Intent, Idempotency-Key, `If-Match: "v<orderVersion>"`, JSON chỉ `{reason}`. Role/state/paid/recognitionAt/economic flags bị422; query lạ400, thiếu version428, stale412, current guard409, scope403/404. Response200 CommerceOrderView; unknown commit202 CommerceOperationView có original operationId. API062 lookup theo original completion purpose/current assignment, không trả inputSnapshot/raw source.

Hint `modeva.completion.pending.v1:{orderId}` chỉ version/target/expected/key/binding/template COMPLETE_REVIEW. Reason v1 cố định trong app, không lưu free text/PII/secret. Persist trước dispatch; reload/network/202/401/403/404 giữ intent. **Tra lại cùng thao tác hoàn tất**, không key mới khi chưa rõ. Storage lỗi/corrupt context khóa dispatch. Guard no-effect rõ cho rà lại trước intent mới; same-key sau commit trả snapshot gốc dù state/nguồn đã tiến thêm. GET hiện tại mới phản ánh nguồn mới nhất; saved DTO không phát ETag target đã cũ.

Manager chưa C có thể đọc hồ sơ theo order scope nhưng không complete. Sales mất grant hoặc assignment sau render vẫn bị server từ chối. Completed không tự khóa hậu mãi, không gọi payment đã thu là nguồn recognition và không coi T05 là report acceptance.

Kết quả runtime/CI đã chốt bên dưới; document/gate review không thay product/UAT. Giữ schema/stack/Design System/prompt/evidence cũ. Chưa multiple-revision amendment, return/refund execution,10metrics/report APIs, production sources/POS/full UAT/load/restore/deploy.

## Kết quả chốt

`pnpm verify:completion` CI Ubuntu/Chromium Passed **59 unit / 218 Mongo / 132 browser**, lint/typecheck/build/peers/auditprod; 256 source hashes / 72 runtime screenshots. [Receipt](evidence/p09-14/validation.json), [CI exact application b36b284 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50953893757), [CI receipt](evidence/p09-14/ci.json). `pnpm verify:completion-evidence` Passed. Local check59 unit/lint/types và build Passed;18 selected Mongo Passed/78 skipped,9 browser Passed, current pending-text check1 Passed. Không gọi targeted là full96/96 hoặc cộng targeted reruns/ảnh/document checks vào tổng full CI.

Policy local additive không grants/reset/backfill/order/tiền/tồn. Test namespaces owned/teardown; orphan check sạch. Backend8324a46/UIb36b284 kiểm/push riêng, commit chốt docs/receipts không thay source ứng dụng. Giữ evidence bước 09.01…13/prompt/design assets và lịch sử định nghĩa bước 05. Next IDs DOC-SPEC-199 / DEC-143 / CTRL-REVIEW-054. bước 09.15 chỉ đề xuất hủy có nguồn sau rà hợp đồng/quyền khi được giao, chưa làm.

## Nối tiếp bước 09.15

Phạm vi hiện hành và bằng chứng ở [hướng dẫn hủy có nguồn](CANCELLATION_GUIDE.md). Request hủy riêng với quyết định C/nguồn độc lập; active request giữ fence với chuyển bước/physical issue/new capture. T06/T07/T08 chỉ R-release/Qsame trước bàn giao và tiền đã rõ; actual handoff/unknown/ACK giữ stop/reconciliation work. Không tự đảo COD/recognition/refund hoặc quota; Manager restore quota là action riêng. Kết quả/giới hạn phía trên là snapshot từng phase, không thay receipt/runtime bước 15.

## Nối tiếp bước 09.16

Scope hiện hành/bằng chứng ở [hướng dẫn trả hàng và hoàn tiền](AFTERSALES_GUIDE.md). Physical return/eligibility/commercial reduce/cash refund có nguồn và quyền riêng; H không đồng nghĩa mất quyền hoàn, source unknown không cho lặp effect. Paid cancellation giữ nguồn bước 15, refund proposal không tạo case nhận hàng giả; Returned giữ recognition/COD history, cash refund không tự tăng Q hoặc hoàn quota. Các kết quả/giới hạn phía trên là historical snapshot từng phase.
