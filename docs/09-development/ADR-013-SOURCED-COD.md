# ADR — Thu và đối soát COD theo nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-195 |
| Phần | bước 09.13, người/nguồn/tiền mô phỏng |

## Nguồn, quyết định và phạm vi

Theo yêu cầu bước 09.13, nối FR-012/026/028, UC-023/026, AC-109…111 và SCR-034 tới API097/098/111 trong [OpenAPI](../06-system-design/api/openapi.yaml), [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md) và SIM-COM-06/10. Áp dụng cách tách preconditions, nguồn, bất biến và verification của SRS template tham khảo; dùng [implementation contract](IMPLEMENTATION_CONTRACT.md)/[review protocol](AI_REVIEW_PROTOCOL.md) đã hoàn chỉnh. Không nhập framework BMAD hoặc thay schema SQL cho MongoDB.

Giao hàng, carrier thu khách và cửa hàng nhận tiền là ba mốc khác nhau. COD obligation theo consent không chứng minh thu tiền. Khi policy commerce.cod được cài, checkout delivery/COD tạo thêm payment pending và operation capture ghi việc lập nghĩa vụ trong cùng transaction. Không tạo MoneyEvent. Root operation succeeded nghĩa đã lập nghĩa vụ, không paid. Checkout trước policy giữ nguyên; CLI backfill từng đơn có nguồn, không reset/backfill hàng loạt hoặc GET mutate.

Guard trước bàn giao chỉ chấp nhận một nghĩa vụ COD gốc pending/incomplete, mọi projection tiền bằng0, không MoneyEvent, amount/revision/checkout intent đúng consent. Giữ nhánh legacy chưa có payment. Khoản thu, projection hoặc intent khác/chưa rõ vẫn chặn; không bỏ guard tiền để có demo.

## Nguồn và authority

Policy ID90000000000000000000000e, exact immutable SIM-COM-1 order_stage, thời hạn2026–2029. Bootstrap chỉ policy/binding/audit. Manager và Sales cần explicit offline delegation riêng cho cod.record_evidence và/hoặc money.reconcile, proof gắn user/role/identity/policy, một grant đủ purpose + order.read_scope. Manager trong shop, Sales assigned:self/current order. Admin/Warehouse/Customer/Guest không business write hoặc drilldown. Grant report không cấp COD. Không tự thêm maker/checker không có trong matrix; self-review không là independent QA hoặc merchant approval.

Adapter offline mô phỏng nhập statement riêng với paymentId, sourceReceiptRef, economicRef, kind cod_collected/cod_settled, gross/fee/net và occurredAt. CLI bắt buộc local demo setup. Nó kiểm original physical handoff/issue, policy và thời điểm; không tạo thu/settlement posting. Browser không nhập economic identity, confirmed flag hoặc sửa trusted source. API097 là annotation đối chiếu chính xác statement đã có; input staff không tự thành nguồn.

Chứng từ thiếu số/mốc giữ null, source unknown. MoneyEvent bắt buộc amountVnd nên receipt memo unknown có placeholder0; sourcePayload và DTO vẫn null, không cộng placeholder thành tiền biết chắc. Bản bổ sung mới có thể điền trường null của cùng economic identity; không sửa receipt cũ, không đổi trường đã biết hoặc thay payload của nguồn confirmed.

## Grain và ghi sổ

| Mốc | Receipt | Posting | Ý nghĩa |
|---|---|---|---|
| Carrier thu khách | cod_collected/gross, memo | cod_collected/gross, memo | C là gross khách đã trả theo nguồn; chưa phải shop nhận tiền |
| Cửa hàng nhận tiền | cod_settled/net, memo; payload giữ gross/phí/net | cod_settled/net, in | Shop nhận net; phí đã nằm trong gross−phí=net, không trừ hoặc post thêm lần nữa |

Ví dụ350.000−25.000=325.000: C350.000, shop cash-in325.000, fee25.000 là thành phần đối soát; không thu675.000 hoặc net300.000. Một settlement chỉ một economicRef trong drilldown. Nhiều khoản thật khác identity, kể cả cùng amount, vẫn là nhiều effects. Alias transport của cùng effect không post lại. Partial source được giữ từng phần; overcollection/settlement lệch hoặc chronology không phủ được giữ needs_review, không sửa nguồn cho số khớp.

API098 chỉ chọn actual sourceEventIds cùng payment. Mỗi posting append-only trỏ receipt confirmed và command đối soát thật. Common store fence + snapshot/majority, command registry, payment projection, order version và audit cùng commit. Source receipt đã commit từ097 vẫn còn nếu transaction ghi sổ sau thất bại. Cập nhật C chỉ từ cod_collected; không cộng settlement/net vào C. Unknown hoặc confirmed chưa post giữ nghĩa vụ; không tự retry khoản thu, release hàng/quota hoặc tạo refund.

Nguồn đến muộn sau thay đổi trạng thái vẫn ghi phần tiền thực có căn cứ và để review; không hồi sinh đơn, sửa source giao, xuất/nhập kho, recognition hoặc Completed. Thiếu original handoff/issue proof chặn ghi sổ. Current authorization/assignment/policy kiểm trước replay và lookup; same key trả kết quả command gốc, không coi kết quả cũ là live payment.

## Read và recovery

API111 nhận operationId, asOf bắt buộc, limit1…50 và opaque cursor gắn actor/authVersion/scope/purpose/operation/asOf. Đọc nguồn và posting có recordedAt<=asOf, không dùng projection tiền hiện tại để chèn posting vào quá khứ; không ghi ledger. Canonical effect loại alias trong drilldown, lịch sử receipt vẫn giữ đủ. API062 lookup command theo purpose gốc; API066 own PaymentOwnView thêm COD, không lộ phí/raw statement/nhân viên.

UI dùng source IDs, số tiền bất biến và template reason, không lưu free text/PII/bearer trong durable hint. Persist trước dispatch; reload/network/401/403/404 giữ ý định; storage lỗi chưa gửi. Annotation unknown-source có outcome needs_review đã biết, không nhầm với mất ACK commit unknown202. Backend không nhận If-Match cho097/098 vì contract không có resource version; transaction/current source guards thay thế việc tự thêm field version.

Chưa production carrier/bank, cash/POS, online/refund reconcile modes, report drilldown modes, cancellation/refund execution, Completed/recognition/reporting, full UAT/load/restore/deploy. Giữ6roles/24collections/368fields/migration0001/stack/Design System. Không gọi toàn bộ112 API/120 AC là xong.
