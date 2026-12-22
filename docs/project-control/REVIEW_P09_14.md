# Review bước 09.14 — Hoàn tất đơn và ghi nhận theo nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-053 |
| Trạng thái | Self-review hoàn thành trong scope; người/nguồn/nghiệp vụ mô phỏng |

[ADR197](../09-development/ADR-014-SOURCED-COMPLETION.md)/[guide198](../09-development/COMPLETION_GUIDE.md) nối API082/FR006/014/UC015/AC073…075 và SIM-COM-04/10 tới guards/consumer/tests. Áp dụng tham khảo về preconditions, scope, immutable source và counterexamples; không thay stack/schema hoặc phần tài liệu đã ổn. AGENTS trong repo tham khảo không thay policy MODEVA; self-review không là independent QA hoặc merchant approval.

## Kết quả

- Full `pnpm verify:completion` trên CI Ubuntu/Chromium: **59 unit / 218 Mongo / 132 browser** Passed, lint/typecheck/build/peers/auditprod; [receipt](../09-development/evidence/p09-14/validation.json) có 256 source hashes / 72 runtime screenshots.132 browser =123 prior +9 bước 14. Không cộng ảnh, review hoặc targeted reruns thành tests mới.
- [Exact code b36b284 CI success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50953893757), [CI receipt](../09-development/evidence/p09-14/ci.json), head_sha b36b28496ce5d43fa511f3d80d86e04d1b3c675d, mọi job success. Backend8324a46/UIb36b284 push riêng; commit chốt chỉ docs/evidence, freshness xác nhận trên working tree. Full receipt/ảnh lấy từ artifact đúng SHA.
- Local lint/types/59 unit/build Passed,18 selected Mongo Passed/78 skipped,9 browser Passed và targeted pending-text case1 Passed. First combined Mongo run94cases có1 assertion failure trong fixture identity; không ghi run đó là Passed. Fixture Sales W đã được sửa để thay identity cùng authVersion như luồng hỗ trợ; thêm riêng Manager C identity-bound/role-union negatives. Full CI cuối chạy mọi case, không skipped/flaky/retries.
- Policy cài additive không grant/reset/backfill/order/tiền/tồn; DB fixtures chỉ namespace generated có ownership/teardown, orphan check sạch. Document/gate/freshness kiểm riêng; design Ready for Development là kết quả lịch sử, không full product/UAT acceptance.

## Counterexamples và xử lý

| Challenge | Named evidence/disposition |
|---|---|
| Ghi nhận tại T05 hay lúc tiền đến? | Unpaid COD Delivered có recognition và T05 bị chặn; pickup T12 nhận nguồn riêng, không giả carrier. First source time/revision giữ nguyên qua alias/backfill/completion |
| GET hoặc bootstrap hồi dữ liệu lịch sử? | Policy install không backfill; readonly workspace không writes; CLI từng đơn giữ occurredAt cũ, recordedAt mới và operation gốc khi replay |
| Metadata ghi nhận có chỉ là flag client? | Source chain consent/quote/pricing/revision/T01/T02/physical issue/T04/T12; missing source/issue/recognition operation hoặc timestamp bị chặn; snapshot không PII/contact |
| Đã giao/thu gross là đủ Completed? | Online exact known due/no P/Rf; COD collection alone hoặc unannotated source vẫn blocked; settled net/fee và current canonical source phải đủ |
| Manager C bước trước hoặc role union mở T05? | bước 14 delegation riêng, role/person/policy/purpose proof; Sales assigned W, Manager changed identity/role union không domain, revoked grants/current assignment rechecked trước replay/lookup |
| Unknown lịch sử đã có nguồn giải quyết có chặn mãi? | Earlier unknown trước later valid Delivered không block; COD canonical confirmed phủ nguồn unknown đúng effect; latest dispute conclusion phải cùng context, case cũ giữ lịch sử |
| Source/claim/return/refund đến lúc T05? | Current work guard, source-vs-completion serialized race; pending return/refund/cancel không đóng ngầm. Later source có thể mở lại case sau Completed, không lùi đơn/xóa recognition |
| Hai keys/mất ACK/audit fail? | Một T05 khi cạnh tranh; original operation ID, same-key snapshot, changed reason409. Fault audit rollback source+T04+recognition hoặc completion stage+operation; money/stock/quota không đổi |
| Pickup response version có cũ sau recognition? | DB test kiểm DTO/resourceVersion bằng order live version; persisted physical result được cập nhật atomically sau metadata. Replay DTO cũ không cấp obsolete target ETag |
| UI còn nói chưa ghi nhận dù metadata đã có? | Manual screenshot/consumer review tìm pending text cũ; sửa conditional theo recognitionAt và thêm actual UI assertion. Completed text/COD payment không tự phủ nhận mốc ghi nhận đã có |
| Reload/storage/permission drift? | Codes-only hint trước dispatch, lost-response reload một T05, disabled storage zero dispatch;403 giữ intent, stale source412 bắt rà lại, owner vẫn tạo claim sau Completed |

Đã đọc assertions ở tests/integration/order-work.test.ts và tests/completion-browser/completion.spec.ts. Ảnh thật1440/390, overflow checks320/390/768/1440; không thay Design System hoặc ẩn dữ liệu để có ảnh đẹp. Recognition snapshot lưu line/pricing allowlist, nguồn và định nghĩa; không gọi payable là bank net hoặc toàn bộ10metrics.

## Giới hạn

Giữ6roles/24collections/368fields/migration0001/stack/DS.82 business route-method pairs +2 health,112design APIs/120AC còn partial. Core chỉ web revision1 chưa commercial adjustment; chưa multi-revision amendment/cancel/return/refund execution,10metrics/report APIs, production sources/POS/social/full UAT/load/restore/deploy. Báo cáo asOf sau này phải kiểm recognition operation recordedAt; không suy acceptance report từ metadata. Completed không xóa hậu mãi hoặc đổi định nghĩa recognition lịch sử bước 05.

Next IDs199/DEC143/CTRL054. bước 09.15 chỉ đề xuất hủy đơn có nguồn sau rà hợp đồng/quyền khi người dùng giao; chưa thực hiện.
