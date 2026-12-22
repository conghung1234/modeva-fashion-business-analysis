> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Tiếp nhận, phân công và xác nhận–xử lý đơn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-184 |
| Phần | bước 09.09 / MÔ PHỎNG |
| Basis | [ADR183](ADR-009-ORDER-WORKFLOW.md), SIM-COM04/05; API074/076/078/080/081/106 và work064/lookup062 |

Phần này tiếp nối checkout web và online mock. Hàng đợi chỉ web requests converted có đơn bước 09.07; chưa intake social/POS, physical fulfillment, cancel/return/refund/report. Giữ schema/stack/Design System. Thu mock, Confirmed và Processing là các mốc riêng; tiếp nhận soạn không xuất kho/giao hàng hoặc ghi nhận doanh thu.

## Setup local và quyền

Trên setup bước 09.08 đang có Mongo replica set, chạy `pnpm orders:bootstrap`. Lệnh chỉ cài policy commerce.order-work additive/no-reset, không tạo đơn/tồn/grants. Manager đọc domain; Sales đọc phần việc hiện được giao. Admin, Warehouse, Customer/Guest không vào work/money view này. Customer/Guest tiếp tục đọc own order bằng đúng session/order proof.

Manager cần delegation mô phỏng riêng cho request.update_assigned và order.confirm_process. CLI chỉ dùng local demo với target verified active Manager, version hiện hành, key và lý do rõ; không phải phê duyệt doanh nghiệp hoặc Admin tự xử lý nghiệp vụ:

```powershell
pnpm orders:bootstrap --delegate manager@modeva.test --version 1 --key SIM-orderwork-manager-01 --reason "SIM explicit local order-work delegation"
```

Version1 chỉ là ví dụ, phải đối chiếu user hiện tại; stale bị từ chối. Delegation tăng authVersion, cần đăng nhập lại. Replay không khôi phục code đã bị thu, bootstrap không reset. Proof gắn policy/user/identity binding; thay identity không dùng quyền cũ. Sales W theo assigned:self không cần mượn Manager. Không ghép Sales action với Manager read để được domain authority.

## Demo

1. Guest/Customer đặt web order bằng quote/consent hợp lệ và nguồn tồn known như guide checkout. COD delivery có contact/address; online_mock cần nguồn thu và posting đủ due trước T01.
2. Đăng nhập Manager, vào /van-hanh → Tiếp nhận & xử lý đơn. Mở phần việc; nếu chưa có người phụ trách thì chọn receiver, lý do và việc tiếp theo, bấm Bàn giao phần việc. Request/order cùng assignee, creator và snapshots giữ nguyên. Receiver còn active/đủ quyền mới nhận.
3. Đăng nhập Sales được giao, mở hàng đợi riêng. Rà đúng nội dung/tổng/nguồn, đánh dấu đã rà rồi Xác nhận đơn. Thiếu tiền online/giữ SKU/policy/consent hoặc có work chưa rõ thì server từ chối, không tạo T01 hoặc sửa nguồn giả.
4. Sau Confirmed, rà lại và Tiếp nhận soạn. Server kiểm lại nguồn hiện hành và T01. Đơn Processing, chưa xuất kho/giao/recognition; owner có timeline tương ứng.
5. Sales bàn giao sang receiver khác sẽ mất quyền đọc/lookup/replay ngay; về hàng đợi rà phân công mới. Manager còn domain có thể đối chiếu. Không có receiver thì giữ việc chờ, không tự đóng hoặc dùng account giả.

Receiver picker là projection SSR tối đa100 staff đủ quyền, chỉ ID và vai trò/mã tham chiếu cho mục đích bàn giao; không email đăng nhập, credential, personKey hay raw grants. Danh sách không thay cho kiểm quyền trong transaction.

## Recovery và API

Hint được lưu trước POST trong sessionStorage: version/action/target/expected/key/binding và mã lựa chọn reason/nextAction/receiver ID. Không lưu text tự do/contact/address/password/proof/bearer. Network/unknown giữ cùng hint qua reload và khóa form mới. Nếu không lưu được hint thì không dispatch. Binding khác tài khoản không được gửi lại; trở về đúng context. Mất ACK commit new/replay giữ original operation ID/version. Lỗi chắc chắn không tác động cho rà lại nguồn/version trước thao tác mới; 401/403/404 không âm thầm bỏ ý định chưa rõ. Sau bàn giao mất scope, không coi không đọc được là quyền để giao lại.

| API | Phạm vi runtime |
|---|---|
| GET /ops/work (074) | WorkItem queue web converted, no PII, Manager domain/Sales assigned, cursor bound actor/authVersion/scope/purpose |
| GET /ops/purchase-requests/{id} (076) | RequestView, đủ cả work.read_handoff/request.intake |
| POST /ops/purchase-requests/{id}/handoffs (078) | receiverUserId/nextAction/reason, If-Match request, atomic linked order/request |
| GET /ops/orders (106), GET /orders/{id} (064) | WorkOrder theo server purpose, không client role/view; own mode giữ riêng |
| POST /ops/orders/{id}/confirm (080) | ReasonRequest; T01 đủ consent/revision/R/money/assignment/policy |
| POST /ops/orders/{id}/start-processing (081) | ReasonRequest; T02 rà lại nguồn và T01 |
| GET /commerce/operations/{id} (062) | Minimal metadata, reauthorize đúng original action và current object scope |

Strict Origin/intent/JSON/query, version/idempotency/store fence/audit. 200 command trả RequestView/WorkOrder;202 chỉ unknown operation. Same key/input sau quyền hiện hành trả snapshot gốc trước stale check; target hiện tại đã đổi thì không phát ETag của snapshot cũ, GET lại để có target version. Không dùng operation ETag thay order/request.

## Kiểm và giới hạn

`pnpm verify:orders` chạy unit/Mongo/build và tất cả browser suites trước cộng order-work, peers/auditprod; `pnpm verify:orders-evidence` kiểm freshness source/ảnh. Bằng chứng mới ở evidence/p09-09, giữ bước 09.01…08 và ảnh thiết kế. Unit50 và Mongo146 đã Passed ở backend A; số đếm/bằng chứng/CI cuối ghi sau tích hợp UI. Test fixtures chỉ trong DBtest generated có ownership, không reset demo.

Thêm6route-method pairs, tổng72non-health+2health trong scope; các API đa mode vẫn partial, không đóng112API/120AC/full UAT. Ngoài phạm vi: social/POS conversion, physical pack/handoff/ship/delivery/complete, cancel/return/refund/COD settlement/report, load/restore/deploy và các phase sau. Chỉ tiếp bước 09.10 khi người dùng giao và rà phụ thuộc; chưa có prompt con gốc đầy đủ.

Nhóm B chốt local verify:orders Passed50unit/146Mongo/90browser, lint/typecheck/build/peers/auditprod,197source hashes/46ảnh runtime. Đã rà ảnh mobile/desktop; local demo đã cài policy/delegation Manager (cần đăng nhập lại), không reset hoặc tạo kho/đơn. CI code B đã success đúng SHA; receipt và kết quả chốt được ghi bên dưới.

Kết quả chốt bước 09.09: 50unit/146Mongo/90browser, lint/typecheck/build/peers/auditprod Passed, 197source hashes/46ảnh runtime. [CI mã cuối success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50820530064), [receipt SHA](evidence/p09-09/ci.json). A b1814ea/B 2bcd05f đã push riêng, C bàn giao; snapshot/limitations cũ giữ nguyên.
