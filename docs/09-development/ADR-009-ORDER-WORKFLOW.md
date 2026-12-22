> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# ADR — Tiếp nhận, phân công và xác nhận–xử lý đơn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-183 |
| Phần | bước 09.09 / MÔ PHỎNG |
| Basis | SIM-COM04/05; API074/076/078/080/081/106, mở work view064 và action lookup062; UC015/FR004/006/007/014/016 |

Người dùng giao bước 09.09, kiểm thử/CI/push từng nhóm/bàn giao. Scope nối web checkout của bước 09.07 và online mock bước 09.08: nhận hàng đợi, bàn giao request–đơn, T01 Pending→Confirmed và T02 Confirmed→Processing. Giữ 6roles/24collections/368fields/migration0001, stack và MODEVA Design System. Không thêm API, state, collection/field hoặc ngầm triển khai physical fulfillment/cancel/refund/POS/social conversion.

## Contract và phân công

Contract đã có API078 POST /ops/purchase-requests/{id}/handoffs cập nhật purchaseRequests và orders liên kết, x-if-match-resource=request. Dùng đúng HandoffWorkRequest(receiverUserId,nextAction,reason), không invent PATCH assignedTo hoặc tự chọn assignee lúc checkout. API074 WorkItem queue cho web requests đã converted, API076 đọc RequestView để mở linked order; API106 danh sách WorkOrder và API064 chọn Work view ở server theo current actor. Customer/Guest vẫn own view, không client chọn role/view. Warehouse chưa có purpose/phân công fulfillment trong phần này nên không cấp work/money DTO; Admin kỹ thuật không business bypass. APIs đa mode vẫn partial.

Manager đọc domain, Sales chỉ current assigned; request và order phải cùng assignee/link nguồn. Bàn giao tới người active, có đăng nhập/định danh và toàn bộ capability/scope cho phần việc nhận; giữ creator/revision/outcome và audit người cũ/người nhận/bước tiếp. Update hai links/version, registry/audit cùng transaction store fence/snapshot/majority. Không người nhận hợp lệ thì giữ chờ, không thêm account/người duyệt giả hoặc đóng việc. Người giao Sales mất scope ngay sau bàn giao, kể cả lookup/replay; Manager còn domain có thể tra. Bàn giao không đổi stage, giữ kho, thu hoặc recognition.

Người nhận được chọn từ projection SSR giới hạn100 active staff có quyền nhận, chỉ id và nhãn vai trò/mã tham chiếu; không password/login email/personKey/identity evidence/grants private. Đây là read phục vụ HandoffWorkRequest sau current assignment authority, không mở staff.manage_identity/directory API cho Manager. Id vẫn được kiểm lại trong transaction; danh sách không là authority.

## Conditional authority

Policy commerce.order-work là immutable simulated order_stage SIM-COM1, được bootstrap additive/no-reset. Cài policy không đổi grants/đơn/tồn. Sales W dùng FND current grants trong assigned:self. Manager C cho request.update_assigned và order.confirm_process phải có explicit offline simulated delegation +capability trong grant active, policy hiện hành và proof ở operation kind grant. Delegation gắn user/policy và fingerprint bằng chứng định danh; thay người/evidence không dùng lại quyền cũ. Không sửa canonical matrix hoặc eligibility mặc định, không tự bật toàn bộ SIM-COM conditional actions.

CLI riêng trong local demo cấp đúng hai codes cho verified active Manager đã có scope shop, ghi source/audit, tăng authVersion để phiên cũ mất hiệu lực. Operator nêu target/version/key/reason rõ; không gán maker/checker/phê duyệt doanh nghiệp hoặc gọi đây là Admin business action. Replay không regrant code đã bị thu; bootstrap không reset. Mỗi action cần một grant/purpose/scope hoàn chỉnh, không ghép Sales action với Manager read để nhận domain authority. Các role/policy khác giữ nguyên.

## T01/T02 và nguồn

Server chỉ nhận reason, không state/paid/amount/reserve flags. Current owner-work/conditional policy kiểm trước idempotency replay, cùng key/input trả snapshot gốc trước stale target version; key mới stale412, thiếu If-Match428. Consent/current revision gốc, linked request, quote/checkout succeeded có due/lines phù hợp, reservation từng dòng đủ held và ledger known/aggregate R/current movement/succeeded operation, coupon claim nếu dùng mã phải đủ nguồn. Không reprice theo catalogue mới hoặc hủy consent vì quote đã hết hạn sau checkout.

Online chỉ chuyển khi mọi capture source/posting/coverage đã rõ và tổng đúng due, không refund pending/liability/unknown/missing proof; COD delivery chỉ xác nhận nghĩa vụ chưa thu, không tạo tiền thu. Assignee còn active/đủ quyền; T02 kiểm lại nguồn và T01 event/operation, không tin label Confirmed. Shipment/cancel/reconcile/return/refund/dispute work chưa đủ nguồn giữ review. Hạn giữ cần người có quyền rà, không GET/TTL tự nhả R/quota; nguồn giữ/tiền còn đủ có thể được người có quyền xét sau mốc, không tự đóng việc theo đồng hồ.

Stage event append với timestamp quyết định server và policy/operation refs, order version/audit/registry cùng transaction. Không reserve lại, issue Q/R, capture lại, tự Shipping/Completed hoặc recognition. Own DTO/timeline/pending work phản ánh Confirmed/Processing, không giả physical event. Operation registry không lộ raw input/source/proof. Mất ACK sau commit new/replay giữ ID/version operation gốc, cùng key phục hồi không thêm tác động. GET không xử lý nghiệp vụ.

API080/081200 trả WorkOrder view, 202 chỉ minimal CommerceOperationView khi commit chưa rõ. Replay snapshot cũ vẫn là kết quả gốc, ETag chỉ phát khi version snapshot là target hiện tại; đọc lại GET để lấy current target ETag, không lấy operation ETag thay order/request.

## Kiểm và giới hạn

Unit strict fields; Mongo tests chạy namespace mới có ownership, không sửa/xóa demo để làm xanh. Coverage gồm scope/link/creator, explicit delegation/identity drift/no role union, receiver readiness, stale/missing version/illegal jumps, assignment/stage races, same-key/new-key/revocation, audit rollback sau updates, unknown ACK recovery, source/posting/stock/consent/coupon evidence, COD/online, T02 recheck, immutable master history và read/expiry no effects. Kết quả backend/UI/CI chốt theo receipts khi tích hợp xong, không nhận toàn112API/120AC/UAT/load/restore/deploy.

Nhóm backend A đã kiểm50unit/146Mongo integration, lint/typecheck/build Passed;24ca order-work mới gồm identity binding/no-role-union và original-purpose lookup. UI/browser/full evidence/CI chốt sau tích hợp, không dùng kiểm thiết kế thay product tests.

Nhóm B chốt local verify:orders Passed50unit/146Mongo/90browser, lint/typecheck/build/peers/auditprod,197source hashes/46ảnh runtime. Đã rà ảnh mobile/desktop; local demo đã cài policy/delegation Manager (cần đăng nhập lại), không reset hoặc tạo kho/đơn. CI code B đã success đúng SHA; receipt và kết quả chốt được ghi bên dưới.

Kết quả chốt bước 09.09: 50unit/146Mongo/90browser, lint/typecheck/build/peers/auditprod Passed, 197source hashes/46ảnh runtime. [CI mã cuối success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50820530064), [receipt SHA](evidence/p09-09/ci.json). A b1814ea/B 2bcd05f đã push riêng, C bàn giao; snapshot/limitations cũ giữ nguyên.
