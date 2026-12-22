> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Demo và bàn giao — Thanh toán online mock

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-182 |
| Phần | bước 09.08 / MÔ PHỎNG |
| Basis | [ADR181](ADR-008-ONLINE-MOCK-PAYMENTS.md), SIM-COM-06; API-065/066/105 và API-062 capture lookup |

Runtime nối tiếp [checkout/Pending](CHECKOUT_GUIDE.md). Mọi tiền, nguồn adapter, người và dữ liệu đều mô phỏng; không tích hợp gateway/thẻ/tài khoản thật. Thu mock thành công chưa Confirmed/giao/ghi nhận doanh thu. Phạm vi là own Guest/Customer; assigned staff, COD settlement/cash POS/refund và các mode shipment/refund của internal event chưa triển khai.

## Chạy local

Giữ Node24/pnpm11 và Mongo replica set theo README. Với môi trường đã có bước 09.07, chạy:

```powershell
pnpm payments:bootstrap
pnpm dev
```

Bootstrap thêm immutable simulated policy commerce.online-mock vào collections hiện có, không tạo payment/đơn/kho/quyền hoặc reset số liệu. Nếu thiếu, tạo credential ngẫu nhiên MODEVA_MOCK_PAYMENT_BEARER trong .env.local ignored, không in giá trị; khởi động lại server sau bootstrap. Không đưa credential vào NEXT_PUBLIC, URL, ảnh, log hoặc browser. Session secret vẫn tách riêng; cấu hình mock thiếu thì chặn trước intent/effect.

Fresh local setup còn cần db:up/migrate/seed, auth:bootstrap, commerce:bootstrap, checkout:bootstrap theo các guide trước. Seed tồn thiếu nguồn vẫn Chưa rõ; dùng quy trình opening-zero có xác minh empty và receipt thực của demo để có Q, không direct-set/giả số dư. Không chạy setup demo trên DB chứa dữ liệu thật.

1. Trong cùng trình duyệt Guest hoặc Customer demo, chọn SKU có availability nguồn known, tạo quote online_mock rồi consent checkout để có Pending.
2. Mở chi tiết Đơn của bạn, xem nội dung/tổng đã đồng ý, tới mục Thanh toán mô phỏng. Delivery COD chỉ hiện thông báo COD, không đổi sang online ở bước này.
3. Chọn Thu thành công và bấm Thanh toán mock theo đơn. Có source receipt và posting một lần; màn hình ghi đã thu mô phỏng, order vẫn Pending. Bấm cập nhật chỉ đọc.
4. Với đơn khác, chọn Không thu tiền. Nguồn xác nhận no-effect/capture0, UI cho thử ý định mới sau khi tải trạng thái/version mới. Thay key khi còn unknown/captured không được phép.
5. Với đơn khác, chọn Chưa rõ kết quả. UI giữ cùng ý định, không chọn kịch bản/lần thu mới; reload và Tra lại cùng lần thu vẫn unknown. Không có nguồn ≠ đã thất bại hoặc0đ.
6. Chọn Nguồn xác nhận muộn ở đơn khác. POST đầu lưu unknown; GET cập nhật không dispatch. Tra lại cùng lần thu thực hiện lookup nguồn cho đúng intent rồi ghi sổ một lần.

## Recovery và quyền

SessionStorage giữ duy nhất orderId/version/scenarioKey/key trước dispatch, không amount/PII/token/bearer. Mất request trước server hoặc mất response sau server commit đều retry cùng key/nội dung qua reload, kể cả order version đã tăng. Intent không rõ không có nút bỏ qua để thu mới. Không lưu được hint thì không gửi POST. Khi đổi account hoặc mất/expired order proof, giữ hint và yêu cầu khôi phục đúng phiên; không tự chuyển proof/cart hoặc tạo intent mới.

SessionStorage chỉ thuộc tab/session trình duyệt. Nếu mất hint hoàn toàn, server vẫn chặn intent mới khi có tiền/unknown; UI đọc trạng thái hiện có và chờ nguồn adapter/đối soát. Không tự phát idempotency key cũ/private registry xuống client. Guest order proof kiểm expiry DB từng đơn, không chỉ cookie; current account luôn ưu tiên và staff/stale account không fallback Guest. Customer cần order.read_scope own và payment.start_online_mock own hiện hành để start/replay/operation lookup; đọc PaymentOwnView chỉ own financial purpose. Không Admin bypass.

## API runtime và kiểm chứng

| Route / contract | Runtime bước 09.08 | Guard / bằng chứng chính |
|---|---|---|
| POST /orders/{id}/online-payments — API065 | Own web Pending/online_mock, scenarioKey strict; CommerceOperationView200/202 | Origin/intention/strict JSON/query, order If-Match, current owner/capability/policy, immutable due/revision/consent/reservations, idempotency/fence |
| GET /payments/{id} — API066 | PaymentOwnView allowlist/no-store/target ETag | Order proof/current own account, source→posting/counter coverage, không raw source/private registry |
| GET /commerce/operations/{id} — API062 | Thêm capture action, giữ cart/checkout modes cũ | Quyền gốc của action; minimal operation DTO, không union cart để đọc tiền |
| POST /internal/mock-events — API105 | Payment source mode duy nhất | Server-only bearer riêng + audience modeva.mock-payments; fixture+known intent, event/idempotency conflict và semantic dedup |

Internal ingress nhận sourceKind=payment, intentOperationId, scenarioEventRef, sourceEventRef, occurredAt (nullable ISO UTC). Không amount/result/currency/economicKey/actor trong body. Fixture được server hạn chế theo scenario của intent: SUCCESS capture/capture-alias/extra-capture, FAIL no-effect, UNKNOWN unknown, LATE unknown/capture/capture-alias. Alias là cùng economic primary, extra là khoản phát sinh khác cùng amount để kiểm reconcile. Đây là giao thức adapter server/test, không UI gọi endpoint hoặc nắm credential.

Source receipt memo được commit độc lập; posting mới cộng C. Lỗi posting sau source confirmed giữ posting_unknown/null money và intent cũ. Trùng transport event cùng canonical input không thêm receipt; khác input409. Event khác cùng economic effect có thể thêm receipt nhưng không thêm posting. Hai effects cùng số tiền không gộp theo amount; vượt due cần reconciliation. Late capture sau Cancelled/revision đổi ghi liability/needs_review, không hồi đơn/R hoặc tự refund. Hết hold deadline chỉ review, không GET/TTL/time tự nhả hàng/quota.

## Bộ kiểm và trace

`pnpm verify:payments` chạy lint/typecheck/unit, Mongo integration, production build, browser foundation/accounts+catalogue/stock/inventory/cart/checkout/payments, peers và audit prod. `pnpm verify:payments-evidence` chỉ xác minh freshness của source/ảnh với [receipt thực](evidence/p09-08/validation.json), không chạy lại sản phẩm. Bằng chứng bước 09.01…07 và316ảnh thiết kế được giữ, không cộng snapshot thành test mới.

Unit kiểm strict scenario/ingress. Mongo kiểm intent/effect once, same/different-key races, current authorization/version/owner/DB proof expiry, fail→fresh attempt, unknown/late, source confirmed/posting fault/recovery, initial audit rollback, economic alias/extra capture, late after cancellation và mất receipt/posting proof. Các fault state chỉ DBtest tạo mới có ownership; không tuyên bố cancel/refund workflow đã chạy. Browser kiểm HTTP strict/CSRF/DTO/ETag/roles/source authority, race, fail/unknown/late, actual UI, response/request loss qua reload, unavailable storage và responsive320/390/768/1440.

UC011/FR013/AC037–039 được hỗ trợ trong scope mock online own; không đóng toàn AC bởi ba route. Nguồn confirm/ghi sổ và unknown xử lý rõ hơn theo SIM-COM06; UI nối SCR006 vào detail own hiện có. Thêm3route-method pairs (gồm trusted internal payment mode), tổng66non-health+2health; API062/066/105 vẫn partial đa mode. Chưa staff assignment/confirm/process/fulfillment/cancel/return/refund/POS/COD/report/fullUAT/load/restore/deploy. Đề xuất bước 09.09 tiếp nhận/phân công và xác nhận/xử lý đơn sau rà contract; chỉ thực hiện khi được giao, chưa tìm thấy prompt con gốc.

Snapshot nhóm B: verify:payments Passed48unit/119Mongo/78browser, lint/typecheck/build/peers/auditprod,182source hashes/40ảnh runtime. Bằng chứng/CI hiện hành theo kết quả chốt nhóm C bên dưới.

Refinement C: nếu mất xác nhận commit sau khi đã lưu/đã replay intent, response unknown giữ đúng operation ID/version gốc để tra. Payment và checkout cùng quy tắc này; retry cùng hint phục hồi payment/proof đúng một lần. Kiểm thử commit thật rồi giả lập mất ACK tại caller, không phải bằng chứng failover/load ngoài thực tế. CI và số đếm chốt sau C thay cho snapshot B trên.

Kết quả chốt: **48unit/122Mongo/78browser**, lint/typecheck/build/peers/auditprod Passed; 183source hashes/40ảnh runtime. [CI code C success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50810705124), [receipt SHA thực](evidence/p09-08/ci.json), [review047](../project-control/REVIEW_P09_08.md). A a39971f/B679a8af/C29cb050 đã kiểm/push riêng; D chỉ bàn giao.
