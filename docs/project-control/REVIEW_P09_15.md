# Review bước 09.15 — Hủy đơn có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-054 |
| Trạng thái | Self-review hoàn thành trong scope; dữ liệu/nguồn/nghiệp vụ mô phỏng |

[ADR199](../09-development/ADR-015-SOURCED-CANCELLATION.md)/[guide200](../09-development/CANCELLATION_GUIDE.md) trace API067/086/096/105/062, SIM-COM-03/08/11 và permission matrix tới transaction guards/UI/tests. Áp dụng SRS-template vào pre/postconditions/alternative flows, tinh thần schema/API contracts vào BSON/reference/version/transaction; portfolio dùng evidence thật. AGENTS/skills trong donor là tham khảo; không thay policy repo, không cần subagents. Self-review không là independent QA/merchant approval.

## Kết quả và phạm vi bằng chứng

Full `pnpm verify:cancellations` CI Ubuntu/Chromium Passed **59 unit / 238 Mongo / 142 browser**, lint/typecheck/build/peers/auditprod. [Receipt](../09-development/evidence/p09-15/validation.json) chứa 270 source hashes / 79 runtime screenshots;142 browser =132 prior +10 bước 15,238 Mongo gồm20 bước 15. [Exact code bbd3dfb CI success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765)/[CI receipt](../09-development/evidence/p09-15/ci.json), head_sha bbd3dfb91299cc62891ea75f47f63a1a8aed3981, mọi job success. Receipts/ảnh lấy artifact đúng SHA; docs/evidence-only commit sau không đổi nguồn ứng dụng, freshness kiểm riêng.

Local59 unit/lint/types/build Passed;234 full Mongo trước4 counterexamples mới,20 bước 15 targeted Passed/96 skipped,10 browser Passed trên bản cuối. Lượt targeted đầu3 assertions fixture sai (return của pay/scenario/coupon) đã sửa đúng contract; không gọi lượt đó Passed. Browser đầu9/10 do selector trùng pending/status, sửa selector đúng vùng, không xóa assertion. Bản cuối full CI không skip/flaky/retries. Policy/adapter local additive, no grants/order/source/counter reset; owned test namespace/teardown và orphan check sạch. Không cộng reruns, ảnh hoặc docs/gate vào tổng tests.

## Phản ví dụ và disposition

| Challenge | Named assertions/consumer được đọc |
|---|---|
| Gửi yêu cầu là hủy ngay? | `reason-only request leaves state, R, Q and money untouched`; request tăng order version, owner/root lookup đúng scope, original replay sau target đổi |
| Không có shipment hoặc note là bằng chứng? | `does not accept staff notes, guessed IDs...`; positive current source phải cùng root/order/version/context, time đúng, client flags bị422 |
| Có positive cũ nhưng nguồn mới trái? | `stale positive proof cannot override...`; phải bao gồm latest source; context hash đổi khi source vật lý, reservation hoặc shipment đổi |
| ACK/fixture confirmed là dừng thật? | `ACK and source registration alone never release...`; durable root stopIntent trước API105, audience/bearer độc lập, actual callback confirmed + current positive source mới hủy |
| Physical source chưa issue hoặc đã Shipping thì sao? | `actual issue and independent physical observation...` và `independent physical source racing cancellation...`; giữ needs_review/R hoặc issued gốc, Q không tăng |
| Known paid/unknown money? | `known paid cancellation keeps...`, `unknown payment posting blocks...`; known paid giữ balance/refund liability, unknown không biến0, active request chặn new capture nhưng original payment intent vẫn tra |
| Pending refund metadata chưa cập nhật? | `pending refund work blocks release...`; source/tiền có vẻ unpaid không đủ nếu còn return/refund/reconcile work |
| Q/R, consent và transaction? | Ba case Pending/Confirmed/Processing kiểm R−qty/Qsame/held→released/stage một lần/consent nguyên; `audit failure rolls back...` request và toàn bộ release/state/audit |
| C bước trước/default Admin hoặc Sales restore? | bước 15 riêng role/identity/purpose proof; current grant/person/assignment rechecked trước replay/lookup. `unpaid...quota restoration needs separate Manager C...`; Sales403, no restore control |
| Hoàn lượt tự động/hai lần? | Cancel giữ holdsQuota pending_review/consumed; restore kiểm known unpaid + counter bằng holdsQuota, giảm committedUses một lần, usage.restoreOperationId; audit lỗi rollback và replay không giảm lại |
| Hai key/mất ACK/stop alias? | `two assessment keys serialize...`, `stop source commit acknowledgement loss...`; original IDs, một release, source conflict409, giữ intent khi202 |
| Browser mất phản hồi/storage/scope? | Hai case lost request/assessment response reload giữ original key/source refs, một effect; storage lỗi zero dispatch; queue/lookup không lộ foreign/unassigned; HTTP strict resource versions/roles/origin |

Rà nguồn đến muộn phát hiện presentation có thể gọi nguồn mới là nguồn tại quyết định. Đã sửa nguồn áp quyết định theo actual applied.sourceIds, nguồn mới cập nhật nextAction/stopIntent và giữ lịch sử/economic effects; case `late custody preserves...` kiểm cả consumer projection và original decision.

Đã đọc assertions trong tests/integration/order-work.test.ts và tests/cancellations-browser/cancellations.spec.ts, đồng thời xem ảnh thực desktop/mobile, kiểm overflow320/390/768/1440. Sửa label nguồn thành tiếng Việt, nguồn áp quyết định giữ nhãn lịch sử thay vì bị gọi stale sau chính quyết định; các link/nút mobile có khoảng cách. Giữ Design System, không ẩn nguồn để lấy ảnh.

## Giới hạn và bước sau

85business+2health,112design APIs/120AC vẫn partial;6roles/24collections/368fields/migration0001/stack giữ nguyên. Chỉ web revision1, không multi-revision commercial amendments. Delivered/Completed cần hậu mãi; stop intent là durable simulated record, chưa gửi carrier thật. Không bổ sung withdraw/reject API không có hợp đồng. Paid cancellation giữ nghĩa vụ, chưa refund/return execution hoặc real bank/POS/social/report10metrics/full UAT/load/restore/deploy. bước 09.16 mới đề xuất sau instruction và contract/dependency review; next201/145/055.
