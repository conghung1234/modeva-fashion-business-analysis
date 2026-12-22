# Review bước 09.08 — Thanh toán online mock

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-047 |
| Trạng thái | Hoàn thành core local / MÔ PHỎNG |
| Scope | API065/066/105 payment mode và capture lookup062; own Pending online_mock |

## Đầu ra và quyền

Intent/payment/operation/order version/audit được commit trước mock adapter bên ngoài transaction. Current owner/capability/policy kiểm trước replay, same key/input trước stale version; due/revision/consent/giữ SKU từ server. Fresh intent chỉ khi chưa có capture/unknown hoặc nguồn no-effect/capture0 đầy đủ và phiên bản đơn mới. Không amount/paid/economic/source authority từ browser; nguồn adapter credential riêng, audience payment và fixture theo intent, không Customer/staff cookie giả nguồn.

Source receipt memo commit riêng trước posting. Source confirmed/posting fault giữ posting_unknown/unknown/null money và cùng intent. Economic key unique chống cộng lặp khác eventID; hai capture thật cùng số tiền giữ hai postings và reconcile. Mất receipt no-effect hoặc posting proof không cấp0/new capture. Late after cancel/revision drift giữ liability/needs_review, không hồi đơn/R hoặc tự refund. Thu mock thành công vẫn Pending, không Confirmed/giao/recognition. GET/timeout không nhả tồn/quota hoặc dispatch.

Guest order proof riêng/DB expiry, Customer own current capabilities; staff chưa có assigned financial workflow nên deny, Admin không bypass. PaymentOwnView allowlist/no-store/target ETag; operation lookup đúng quyền gốc, không union cart proof. UI4scenario và durable non-secret hint trước POST, lost request/response recovery qua reload; storage unavailable không dispatch; unknown không nút thu mới, mất hint chờ nguồn. Bootstrap additive/no-reset và credential ignored server-only.

## Kiểm thực tế và Git

[A a39971f](https://github.com/conghung1234/modeva-fashion-commerce/commit/a39971f0d2074f44dd708fe1ea032d787f4a6ade) backend đã kiểm48unit/118Mongo/build và push riêng. [B679a8af](https://github.com/conghung1234/modeva-fashion-commerce/commit/679a8afd9d0e6a8b5ee8c822dfc6c7b475ce8919) UI/HTTP/browser/runner/evidence đã kiểm48/119/78 và push riêng. [C29cb050](https://github.com/conghung1234/modeva-fashion-commerce/commit/29cb05005bc9f10844eaf9c3c32569b7c4f15318) sửa operation ID/version gốc sau mất ACK commit ở new/replay checkout/payment; thêm3Mongo cases dùng helper commit thật rồi giả lập lỗi ACK ở caller, không nhận failover thực tế. `pnpm verify:payments` cuối Passed **48unit/122Mongo/78browser** (4foundation+10account+8catalogue+8stock+8inventory+12cart+14checkout+14payment), lint/typecheck/production build/peers/auditprod; [183source hashes/40ảnh thực](../09-development/evidence/p09-08/validation.json), không skipped/flaky/source đổi trong run. Đã xem ảnh mobile/desktop, ảnh sau nội dung thật và bỏ focus skip-link trước desktop capture.

[CI code C success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50810705124), [receipt API thực](../09-development/evidence/p09-08/ci.json) xác minh head_sha29cb05005bc9f10844eaf9c3c32569b7c4f15318 và mọi job success. Document/UTF-8/limited secret/gate cùng source/screenshot freshness checks Passed. D chỉ tài liệu/bằng chứng bàn giao, không đổi app source; hash cuối theo Git log. CI A/B success không thay CI C.

Coverage gồm strict input/JSON/query/Origin/preconditions, Guest/Customer/staff/owner/capability revocation/stale session/DB proof expiry; same/different key races, no-effect retry, unknown/late GET/retry, initial audit rollback, commit-ACK uncertainty giữ original operation ID/version (payment/checkout), confirmed-source/posting fault recovery, event conflict/economic alias/extra capture, late cancellation liability, thiếu receipt/posting proof, actual UI/scenario/response/request loss/storage disabled và responsive320–1440. Cancelled fixture trong DBtest không đại diện cancel workflow runtime.

Các lượt UI ban đầu phát hiện nhãn select không chính xác và selector alert đụng Next route announcer; đã sửa theo semantics, không bỏ test hoặc tăng timeout. Chốt lại toàn bộ nguồn và receipts sau refinement auth/no-effect proof và ảnh unknown chờ kết quả ổn định. Lượt UI bị ngắt có receipt cũ bị ghi đè khi thử cleanup; đã khôi phục bằng chứng ownership bằng đúng namespace/mốc13:01:58–13:02:52 UTC/ba receipt fixture đã áp/capture sources và toàn bộ24collections chỉ simulated, lưu receipt hash trước khi dọn đúng một namespace. Không xóa theo prefix hoặc chạm DB demo. Setup bước 09.08 nay từ chối ghi đè receipt cũ. Các lượt kiểm hoàn chỉnh cuối dùng namespace/receipt riêng và cleanup có ownership; kiểm cuối không còn namespace test.

## Giới hạn và tiếp tục

Thêm3route-method pairs (gồm source-adapter payment), tổng66non-health+2health;062/066/105 đa mode partial, không112API/120AC/fullUAT hoàn tất. Chưa tiền thật, assigned staff payments/COD settlement/POS, staff phân công/confirm/process/fulfillment/cancel/return/refund/report/load/restore/deploy. Giữ stack/Design System/6roles/24collections/368fields/migration0001 và toàn bộ snapshots cũ. [Guide182](../09-development/PAYMENT_GUIDE.md), [ADR181](../09-development/ADR-008-ONLINE-MOCK-PAYMENTS.md).

bước 09.09 đề xuất tiếp nhận/phân công và xác nhận–xử lý đơn theo nguồn/quyền, rà contract/phụ thuộc trước code; chưa tự triển khai hoặc tìm thấy prompt con gốc. ID tiếp DOC-SPEC-183/DEC-131/CTRL-REVIEW-048.
