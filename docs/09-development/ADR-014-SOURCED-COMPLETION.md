# ADR — Hoàn tất đơn và ghi nhận theo nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-197 |
| Phần | bước 09.14 / nguồn, người và nghiệp vụ mô phỏng |

## Định nghĩa và đường tra

Theo yêu cầu bước 09.14, dùng API082 `POST /ops/orders/{orderId}/complete` với ReasonRequest/If-Match order, order.confirm_process và CommerceOrderView/CommerceOperationView hiện hành. Trace FR006/014, UC015, AC073…075, SCR020; SIM-COM-04 cho T05, SIM-COM-10 cho first Delivered recognition. [OpenAPI](../06-system-design/api/openapi.yaml), [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md) và [decision pack](../06-system-design/api/commerce-decisions.json) là nguồn; không lấy timestamp hoặc state flag do browser tự cấp.

Áp dụng SRS pre/postconditions, source/consumer và counterexamples theo [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md)/[review protocol](AI_REVIEW_PROTOCOL.md). Giữ stack,6roles/24collections/368fields/migration0001/Design System và phần tham khảo đã đủ. Không thêm endpoint report, collection hoặc field song song.

## Hai mốc độc lập

| Mốc | Trigger | Căn cứ | Không phát sinh |
|---|---|---|---|
| Ghi nhận bán | First Delivered có nguồn T04 hoặc T12 | Checkout/quote consent, bản chốt, physical issue/handoff, carrier khi giao xa, timestamp nguồn | Thu tiền, settlement, T05 hoặc tồn kho lần nữa |
| Hoàn tất T05 | Người đủ quyền thao tác trên Delivered/version hiện hành | Hồ sơ ghi nhận gốc, tiền đủ nguồn/ghi sổ, COD đối soát đủ, không việc chưa rõ | Charge/refund/reserve/issue mới, đóng phản ánh hoặc đổi mốc ghi nhận |

Policy commerce.completion ID90000000000000000000000f, immutable SIM-COM-1 order_stage, hiệu lực2026–2029. Bootstrap chỉ cài policy/binding/audit; không ghi nhận hàng loạt, reset hoặc cấp quyền. Handler chỉ tạo recognition cùng transaction của lần Delivered mới sau khi policy được cài. Đơn Delivered trước đó cần CLI từng đơn; GET và source replay/alias không tự backfill.

`orders.recognitionAt` lấy occurredAt của Delivered; recognitionRevision giữ bản1 của core web hiện hành; recognitionPolicyId và recognitionSourceRef trỏ policy/operation thật. Operation edit_order/source SIM-bước 09.14:recognition giữ definition/version, timestamp nguồn và recordedAt riêng, deliveryOperationId, line/pricing allowlist bất biến. Không contact/recipient/raw source credential. Giá trị bản đơn không được gọi nhầm là bank net hoặc toàn bộ metric báo cáo.

Backfill ghi observed/recordedAt tại lần nhập thực, giữ occurredAt lịch sử. Báo cáo asOf sau này phải kiểm recordedAt của recognition operation; không chỉ lọc recognitionAt rồi làm dữ liệu xuất hiện trong snapshot quá khứ. Không sửa evidence/fixture định nghĩa bước 05 sang SIM-COM-1 hoặc tuyên bố đã triển khai10metrics.

## Authority, guards và transaction

Sales W chỉ đơn được giao, một active grant đủ order.read_scope + order.confirm_process. Manager cần delegation riêng bước 14 gắn role/user/identity/policy/purpose; C của confirm/process bước 09.09 không tự mở T05. Admin/Warehouse/Customer/Guest không complete. Session cũ invalid sau delegation; current grants/identity/assignment/policy kiểm trước replay/lookup. Manager đọc hồ sơ theo order scope không thay C ghi.

T05 chỉ Delivered, core web revision1 chưa commercial adjustment. Kiểm lại request/order assignment, quote/consent/pricing/lines, T01/T02 source, original physical issue từng SKU, T04 hoặc T12 và metadata recognition. Online phải known capture/posting đủ due, không P/Rf hoặc source unknown. COD phải collected gross và shop settled net cân với gross/phí, known coverage/posted, không independent statement chưa được đối chiếu; không lấy public paymentSummary thay đối soát đầy đủ.

Open dispute, refund/return/cancel work hoặc carrier contradiction hiện hành chặn T05. Nguồn unknown cũ trước valid Delivered không chặn vĩnh viễn; COD unknown đã được statement confirmed cùng economic identity phủ và post không bị0 hóa hoặc buộc sửa lịch sử. Carrier trái nguồn sau Delivered cần hồ sơ phản ánh có conclusion đúng context hiện hành. Case lịch sử đã đóng giữ nguyên; chỉ case mới nhất cần khớp context nguồn mới. Không tự tạo conclusion hoặc claim thay khách.

Store fence + snapshot/majority: recognition/meta/audit cùng source Delivered; T05 stage/version/operation/saved DTO/audit cùng commit. Không MoneyEvent/stock movement/quota changes trong recognition/T05. Pickup response được cập nhật tới version thật sau recognition, không phát ETag cũ. Cùng key/input trả snapshot sau current scope trước stale/state guard; changed input409, thiếu428/stale412. Unknown commit giữ operationId gốc, không tạo T05 mới theo timeout.

## Nguồn đến sau và presentation

Completed không xóa quyền gửi phản ánh giao hàng; điều tra/kết luận vẫn theo bước 12 authority và evidence. Carrier source mới có thể mở lại phản ánh sau Completed, giữ Completed/recognition và tạo việc hậu mãi, không âm thầm lùi đơn. COD valid projection tiếp tục đọc được trên Completed; khoản thu mới/lệch vẫn liability cần review. Không cưỡng bức source hoặc claim để giữ màn hình xanh.

Public Own/Work DTO giữ allowlist; thêm Completed label/timeline/nextAction trong shape cũ. Readiness và recognition source card là SSR sau scoped staff auth, không thêm JSON fields vào OpenAPI. UI persist hint codes-only trước POST, giữ same key qua reload/network/401/403/404; storage/corrupt context không dispatch. T05 success khác nguồn mới xuất hiện về sau; replay saved DTO không cấp ETag target cũ khi version đã đổi.

Chưa commercial amendment/multiple revisions, return/refund execution, report10metrics/asOf endpoint, production carrier/bank, POS/social/full UAT/load/restore/deploy. Đây là self-review và runtime mô phỏng, không merchant sign-off/independent QA hoặc nghiệm thu sản phẩm toàn bộ.
