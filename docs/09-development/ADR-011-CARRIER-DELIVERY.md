# ADR — Nguồn carrier và T04 có kiểm chứng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-191 |
| Phần | bước 09.11 / nghiệp vụ và nguồn hoàn toàn mô phỏng |

## Phạm vi và nguồn

Người dùng giao bước 09.11, tiếp tục áp dụng tài liệu tham khảo phù hợp và đẩy nhanh tiến độ. Tái dùng [implementation contract](IMPLEMENTATION_CONTRACT.md), [review protocol](AI_REVIEW_PROTOCOL.md), hạ tầng transaction/test bước 09.10; giữ các phần đã hoàn chỉnh. Không cài framework/hook tham khảo. Nguồn canonical: [SIM-COM-03/06/10/11](../06-system-design/COMMERCE_DECISIONS.md), [T04](../05-business-rules/ORDER_STATE_RULES.md), [API105/072/073](../06-system-design/api/openapi.yaml). Giữ 6 roles, 24 collections/368 fields, migration0001, stack và Design System.

Mở shipment mode trên API105 hiện có; không thêm public callback hoặc nút client set Delivered. Thêm hai route-method API072 own dispute request và API073 own/Sales-assigned read để lời khách không bị carrier claim ghi đè. Không triển khai investigations/conclusions103/104, COD, completion, recognition/reporting hoặc hậu mãi trong phần này.

## Authority và source identity

Policy commerce.carrier-delivery ID90000000000000000000000c immutable SIM-COM-1, bootstrap additive/no-reset/no-grant. Adapter bearer riêng MODEVA_MOCK_SHIPMENT_BEARER và audience modeva.mock-shipments; không dùng payment bearer, cookie staff/Customer/Guest hoặc client verified/state/amount. API105 body đúng MockEvent; sourceKind phải shipment, intentOperationId là operation physical-handoff bước 09.10 đã persisted và succeeded. Fixture server giới hạn ack/unknown/delivered/delivered-alias/delivery-failed; không tạo scenario tùy ý.

Transport identity là sourceEventRef; cùng ID khác canonical payload409, cùng ID/cùng payload trả receipt gốc kể cả sau chuyển bước. Different event IDs cùng delivery effect dựa original handoff chỉ áp T04 một lần. Cùng key khác source409. Không dedup theo amount/time đơn lẻ. Không lộ credential/payload nội bộ qua public order DTO.

## Guard và transaction

Cùng store fence/snapshot/majority: tái kiểm policy, original T03/physical operation/receipt, shipment đúng revision/mode, issued allocation và issue journal đúng từng line. Không yêu cầu nhân viên cũ còn active để tiếp nhận sự thật từ nguồn carrier có authority; không mượn grant của người đó. Không đòi current inventory còn nguyên lúc issue vì các đơn khác được phép làm biến động tồn sau bàn giao.

Shipping→Delivered chỉ khi nguồn delivered có occurredAt từ handoffAt đến thời điểm server biết, original stage chain đúng và chưa có T04. Missing occurredAt giữ review; không dùng recordedAt thay thế. Stage ghi occurredAt nguồn và recordedAt server riêng. Shipment/source identity, order version/stage/policy/evidence refs, operation và audit cùng transaction. Recheck original T04 operation khi dedup, không tin nhãn Delivered. Q/R/H/quota/payments/moneyEvents không thay đổi.

ACK/unknown/failure không Delivered hoặc Returned; không release/reissue. Callback muộn không lùi Delivered; nguồn không tương thích trạng thái giữ needs_review và lịch sử, không hồi sinh đơn. Sai clock/identity/physical proof bị từ chối rõ. Source confirmed không đồng nghĩa khách đã xác nhận nhận hàng hoặc COD đã thu.

Recognition theo SIM-COM-10 còn cần reporting/recognition policy và definition runtime, hiện recognitionPolicyId null. bước 09.11 chỉ áp nguồn/T04 và giữ recognition* chưa áp như giới hạn bước 09.10; không tuyên bố hoàn tất FR026/027 hoặc doanh thu kinh doanh. Không tự chuyển Completed hay sửa kỳ báo cáo.

## Hai phía của phản ánh

Customer cần current own capabilities; Guest cần đúng order proof/DB expiry và policy hiện hành cho conditional request. Staff không fallback Guest. API072 strict claim/evidenceRefs + If-Match order; chỉ delivery Shipping/Delivered. Tối đa một hồ sơ mở/order trong scope này; same key/input trả snapshot gốc sau current ownership trước stale check. Case needs_review giữ original claim, evidence và assignment, không kết luận/refund/cancel/rewrite nguồn.

API073 GET dựng carrierClaim từ nguồn T04 hiện hành, giữ claim gốc/publicConclusion null. Sales cần một grant đầy đủ order.read_scope+dispute.investigate/assigned:self và current assignment. Warehouse/Admin denied; Manager investigation C chưa có delegation trong phase này, không cấp bằng domain read. Own order/work/packing pendingWork phản ánh việc cần xác minh nhưng không thêm field ngoài DTO. Danh sách/điều tra/kết luận case đầy đủ ở bước tiếp.

UI own order hiển thị đúng Shipping/Delivered; form chỉ lựa chọn claim có mã. Durable hint trước POST chỉ version/target/expected/key/binding/claimCode, không lưu text/PII/proof/secret. Network/202/401/403/404 giữ ý định; retry cùng key qua reload; storage lỗi không dispatch. Known no-effect lỗi cho tải lại/rà trước ý định mới. Stage và case là hai trục riêng.

## Kiểm và tradeoff

Dùng named Mongo/HTTP/UI tests cho source-time/dedup/races/rollback/lost ACK/ownership/revocation/parallel claims; chụp viewport thật và full regression với nguồn hashes. Dừng sau bước 09.11, không fullUAT/load/restore/deploy. Store fence ưu tiên correctness core một shop, chưa benchmark throughput; adapter là nguồn mô phỏng riêng, không carrier production. Kết quả thực ghi trong guide/review sau local/CI hoàn tất.
