# bước 09.15 — Hủy đơn có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-199 |
| Trạng thái | Lõi mô phỏng đã kiểm/CI; chưa production |

## Hợp đồng và quyết định

Nguồn chuẩn: [OpenAPI](../06-system-design/api/openapi.yaml) API067/086/096/105/062; [quyết định thương mại](../06-system-design/api/commerce-decisions.json) SIM-COM-03/08/11; [ma trận quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); [data model](../06-system-design/mongo-data-model.json). Áp dụng hướng dẫn SRS trong nguồn tham khảo bằng preconditions, transaction, luồng thay thế và assertion quan sát được; không đổi MongoDB sang schema SQL mẫu.

API067 nhận đúng `{reason}`, If-Match **order**, owner Customer/verified Guest hoặc staff W đúng scope. Request tạo operation gốc và tăng order.version trong một transaction; state, stock, money và quota không đổi. Chủ đơn vẫn tra được yêu cầu qua API062. Không coi ghi chú của nhân viên hay ID do trình duyệt gửi là nguồn lưu ký.

API086 nhận đúng `{reason,handoffEvidenceRefs}`, If-Match **cancellation root**, cần C gắn vai trò/danh tính/purpose/policy; Manager domain hoặc Sales assigned có delegation riêng. Không thêm decision/force flag hoặc endpoint rút/từ chối không có trong hợp đồng. Nguồn chưa đủ → needs_review, giữ yêu cầu và nghĩa vụ. Chỉ nguồn độc lập dương tính, đúng order/version/fingerprint và bao gồm quan sát mới nhất, trước bàn giao, không issue/handoff vật lý, tiền đã rõ mới áp T06/T07/T08. Chưa hỗ trợ sửa đổi thương mại nhiều revision.

Transaction hủy: assessment child + Cancelled stage event + nhả đúng reservation R còn giữ + stockMovement release (deltaQ=0, deltaR=-held) + usage pending_review nếu chưa thu/consumed nếu đã thu + root result + audit. Giữ nguyên Q, consent/pricing/revision, khoản đã thu, recognition và lịch sử nguồn. Kiểm aggregate R và journal gốc; lỗi audit rollback toàn bộ. Tiền pending/unknown, source confirmed nhưng posting chưa rõ hoặc COD có nguồn chưa đối soát đều chặn nhả R.

Nếu hàng có thể đã rời shop, ghi ý định chặn giao vào root trước khi nhận callback. API105 thêm audience `modeva.mock-cancellations`, bearer server riêng; callback phải trỏ fixture độc lập đúng root/order/time. ACK, nhãn, ghi chú, registration hoặc “không có shipment” đều không đủ để nhả R. Cần callback confirmed_stopped **và** quan sát before_handoff còn đúng tình trạng thực tế. Có actual issue/physical source/Shipping → giữ needs_review và nghĩa vụ đối soát, không ép Cancelled hoặc cộng Q. Delivered/Completed đi luồng hậu mãi sau, không nhận yêu cầu hủy mới tại đây.

API096 nhận đúng `{cancellationOperationId,reason}`, If-Match **promotion**, Manager C riêng. Chỉ root đã hủy trước bàn giao, tiền hiện hành xác định chưa thu, usage pending_review/holdsQuota và counter bằng tổng holdsQuota mới trả một lượt. Transaction tăng version/quotaRevision, giảm committedUses và lưu restoreOperationId một lần. Sales/Admin không có mặc định; paid cancellation không tự hoàn lượt mã/tiền.

## Quyền, cạnh tranh và mất phản hồi

Mọi mutation dùng store fence/snapshot/majority chung với checkout, payment, fulfillment và completion. Request đang mở chặn chuyển bước/issue/thu online mới; retry intent thanh toán cũ vẫn tra nguồn gốc. Nguồn vật lý mới vẫn được ghi như sự thật bên ngoài và làm stale fingerprint cũ. Scope đọc/ghi dựa current assignment của linked request/order, không snapshot assignee của root. Không hợp quyền nhiều role/grant thành domain C.

Request/assess/restore kiểm current authorization trước replay, cùng key khác nội dung409; replay giữ ID/result gốc dù target version đã đổi. Lỗi UnknownTransactionCommitResult trả202 cùng ID để API062/intent gốc phục hồi. Stop callback dedup sourceEventRef, payload conflict409; late ACK không hạ confirmed_stopped. Nguồn đến sau kết quả không lặp effect hoặc sửa lịch sử quyết định. Không phát sinh outbox/network trong transaction; stop intent là hồ sơ bền vững của adapter mô phỏng, chưa tích hợp carrier thật.

Browser lưu hint trước POST: mã target/root/source refs, expected version, template, opaque actor binding và key; không reason tự do/PII/bearer. Không lưu được thì chưa dispatch. Mất mạng/202/đổi quyền giữ hint; kết quả rõ mới đóng hint. Mỗi action dùng đúng resource version; không gắn ETag của assessment child lên root hoặc promotion.

## Phản ví dụ cần kiểm

ACK nhưng vẫn có thể rời shop; positive cũ bị nguồn mới trái; independent physical source chưa issue journal; known paid nhưng chưa refund; nguồn tiền unknown không phải0; Sales có assess C không có restore C; audit lỗi sau release; hai key cùng version; mất commit ACK; đổi identity/assignment trước replay; quota counter drift/đã trả; page GET không đăng ký nguồn. Kiểm thử transaction và browser quan sát state, Q/R, journal, money, usages, original IDs và visibility; xem [guide](CANCELLATION_GUIDE.md) và review bước 09.15 khi chốt.

Chưa bao gồm refund/return execution, carrier thật, POS/social, commercial amendments,10metrics/report APIs, full UAT/load/restore/deploy hoặc merchant sign-off. Tài liệu tự phản biện không phải QA độc lập.

Nguồn lưu ký đến sau Cancelled cập nhật nextAction và durable stopIntent khi trái/chưa rõ; giữ nguyên state/decision.applied/sourceIds/economic effects. UI chỉ gọi actual applied.sourceIds là nguồn tại quyết định, không gán nhãn lịch sử đó cho nguồn mới đến sau. Case late-custody kiểm root/workspace projection và money/stock/order unchanged qua callback.
