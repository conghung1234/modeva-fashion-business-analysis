> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# ADR — Thanh toán online mock

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-181 |
| Phần | bước 09.08 / MÔ PHỎNG |
| Basis | SIM-COM-06, API-065/066/105 và lookup API-062; UC-011, AC-037/038/039 |

Người dùng giao thanh toán online mock, kiểm thử, CI và commit/push từng nhóm. Giữ stack, MODEVA Design System, 6 roles/24 collections/368 fields/migration0001; không tiền thật. Phạm vi runtime là chủ đơn web Pending của bước 09.07: Guest order proof riêng còn hạn DB hoặc Customer current own grants. Bốn role staff chưa có assigned order workflow/financial purpose đủ nguồn nên deny, không cấp business authority bằng Admin. API đa mode vẫn partial.

## Intent và nguồn

API-065 nhận duy nhất scenarioKey trong bốn kịch bản SUCCESS/FAIL/UNKNOWN/LATE, Idempotency-Key và If-Match của order. Server kiểm current owner/capability/policy trước replay; cùng key/input trả intent gốc trước stale version. Key đổi/input đổi không vượt qua current version hoặc khoản thu/pending/unknown đã tồn tại. Chỉ nguồn xác nhận no-effect với capture0 mới cho ý định mới và phiên bản đơn mới. Due/revision/consent/method và lượng giữ lấy từ server, không amount/paid/source/economic identity của browser.

Transaction snapshot/majority và common store fence lưu payment+capture operation+order version+audit trước dispatch. Adapter chạy ngoài transaction, chỉ nhận intent đã lưu. Registry snapshot version1 giữ action/digest/scenario/orderRevision/due/paymentId và ingress idempotency dictionary tối đa200 entry; không PII/token/proof/bearer. Bootstrap policy commerce.online-mock dùng kind order_stage có sẵn, additive/no-reset, không đổi dictionary/migration hoặc reset tiền/tồn/quyền. CLI tạo credential ngẫu nhiên server-only trong .env.local ignored nếu thiếu, không in giá trị.

API-105 payment mode cần bearer riêng và X-Modeva-Audience modeva.mock-payments, không cookie/role người dùng cấp authority. Refund/shipment mode chưa triển khai. Server resolve fixture từ scenario của intent: capture/capture-alias cùng economic primary, extra-capture là tác động khác của SUCCESS; no-effect chỉ FAIL; unknown chỉ UNKNOWN/LATE. sourceEventRef là transport identity, không economic identity. Cùng event khác canonical payload409; cùng ingress key khác input409. OccurredAt nullable theo nguồn, không tự lấy giờ ghi thay giờ phát sinh. Nguồn mô phỏng và không có gateway ngoài.

## Receipt khác posting

Receipt append-only commit riêng trước posting. Source confirmed nhưng transaction posting lỗi giữ source confirmed/internal posting_unknown/coverage unknown; DTO capture/refund null, operation unknown và không cho thu mới. Retry cùng key tra/dispatch cùng intent, hoàn tất posting thiếu; không có GET dispatch. UNKNOWN luôn chưa rõ, LATE lần đầu unknown và lần lookup bằng POST cùng intent cho nguồn capture muộn. Không background timer hoặc timeout tự failed/release.

Posting economicKey+effectType unique và source transport unique giữ một tác động chỉ ghi một lần dù event khác ID. Receipt memo không cộng vào tiền; posting in mới tăng C. Hai economic captures cùng amount vẫn hai postings, C là tổng và cần reconciliation nếu vượt due. Late capture sau Cancelled/revision đổi vẫn ghi nghĩa vụ/needs_review, không hồi đơn/R, tự hoàn hoặc tạo recognition. Refund/COD/POS chưa triển khai. Tiền chưa rõ không cho suy0. DTO read kiểm source→posting và counter; bằng chứng mất không được hiển thị đã thu.

Thu mock thành công giữ order Pending, chưa Confirmed/giao/ghi nhận doanh thu. Stock/coupon không thay bởi payment hoặc GET. Hold deadline vẫn việc cần review có quyền, không nhả theo đồng hồ. Phạm vi API-062 thêm capture lookup có quyền gốc; API-066 chỉ own financial DTO, không raw source/private registry/credential.

## Kiểm và giới hạn

Nhóm backend có unit input và Mongo tests trên namespace test tạo mới, kiểm ownership trước drop: once/races, current auth/owner/expiry, no-effect retry, unknown/late, source confirmed/posting fault/recovery, intent audit rollback, event conflicts/semantic dedup, hai capture cùng amount, late after cancel và mất posting proof. UI/browser/CI và số đếm cuối theo receipts bước 09.08 sau tích hợp. Cancelled trong fault test là fixture chuyển trạng thái trong DBtest, không tuyên bố đã triển khai cancel workflow.

Nhóm backend A đã chạy lint/typecheck/build,48unit/118Mongo integration Passed (17ca payment mới), document hygiene và diff check. UI/full browser/CI chưa chốt ở nhóm A.

Snapshot nhóm B: verify:payments Passed48unit/119Mongo/78browser, lint/typecheck/build/peers/auditprod,182source hashes/40ảnh runtime. Bằng chứng/CI hiện hành theo kết quả chốt nhóm C bên dưới.

Rà sau B bổ sung tình huống mất ACK sau transaction đã commit: response unknown của replay phải giữ operation ID/version đã quan sát từ intent gốc, không ID mới cấp cho lần gọi. Đồng bộ payment và checkout recovery, không đổi nghiệp vụ hoặc phát hiệu ứng mới. Helper test commit Mongo thật rồi giả lập driver error label ở caller; có ca new intent và replay, kiểm một payment/posting/order/hold và proof phục hồi. Nhóm C chốt bằng chứng mới và CI đúng SHA C; D chỉ bàn giao, không dùng CI B thay C.

C 29cb050 đã push sau verify cuối; [CI code C success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50810705124), [receipt đúng SHA](evidence/p09-08/ci.json). D chốt tài liệu bàn giao sau CI và document/gate/freshness checks, không đổi source đã kiểm.
