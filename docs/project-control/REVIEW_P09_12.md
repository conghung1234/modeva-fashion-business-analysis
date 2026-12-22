# Review bước 09.12 — Điều tra và kết luận phản ánh giao hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-051 |
| Trạng thái | Self-review hoàn thành trong scope, nghiệp vụ/nguồn mô phỏng |

Người dùng giao bước 09.12 đầy đủ theo yêu cầu trước, tiếp tục áp dụng tham khảo và đẩy nhanh. Dùng contract/review protocol hiện có; giữ phần đã ổn. Targeted DB/HTTP/UI checks trước commit, hồi quy local và CI ban đầu chạy song song, giữ nguồn lịch sử. [ADR193](../09-development/ADR-012-DISPUTE-INVESTIGATION.md)/[guide194](../09-development/DISPUTE_WORK_GUIDE.md) nối source/authority/evidence/transaction/response/error/recovery đến named tests.

## Kết quả

- API103 strict finding/evidenceRefs; API104 strict conclusion/evidenceRefs; If-Match dispute và idempotency. Sales W assigned, Manager C investigate, Manager/Sales C conclude explicit role/identity proof trong một complete grant. No Admin/Warehouse/own-user bypass hoặc role union.
- Original claim/creator/source không ghi đè; private child actions append-only, root state/version và order version/audit transactional. Conclusion cần latest finding/contextHash/current evidence/physical-carrier proof; no kho/tiền/quota/recognition/order-stage effect.
- API074 scoped request+dispute WorkItem queue no PII, API073 public allowlist/current staff purpose, API062 original-action lookup; SSR private history/evidence không thành API fields mới.
- Material source giữa actions gây stale hoặc source-change guard; sau conclusion mở lại latest case, public conclusion/history giữ nguyên, source-linked case audit. ACK/duplicate aliases không reopen.
- UI templates/codes+real refs và reviewer checkbox, durable hint trước POST, no free text/PII/secret storage; loss/reload same key, corrupt context/no storage không dispatch; responsive320/390/768/1440.
- `pnpm verify:disputes` trên CI Ubuntu/Chromium **56 unit / 182 Mongo / 114 browser** Passed, lint/typecheck/build/peers/auditprod; [receipt](../09-development/evidence/p09-12/validation.json) 230 source hashes / 59 runtime screenshots.114 browser =106 prior +8 new, không cộng ảnh/snapshots thành tests.
- [CI exact code success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50943744611), [receipt](../09-development/evidence/p09-12/ci.json), head_sha 5858ba1b6d44ee411223fbac8c6be315a844b2d0, mọi job success. A f294c23/B c3a9e98/C 5858ba1 đã kiểm/push; D docs/receipts không thay application source.

## Counterexamples / evidence

| Challenge | Named evidence |
|---|---|
| Điều tra có cho kết luận hoặc mượn C/role khác không? | Sales W/no implicit conditional; explicit delegation; role union; identity/revocation checks; no fake approval or unrelated authority |
| Evidence chỉ là chuỗi client tùy ý? | Fake/cross-case/missing proof/unknown-time tests; actual claim/carrier/latest-investigation IDs checked, current original physical journal proof |
| Finding cũ nhưng source đã đổi? | Current version/context guard, material callback vs conclusion race, re-investigation needed; latest closed case reopens with history |
| Retry/new key hoặc duplicate aliases? | Same key original snapshot before stale/closed guards after current scope; changed input409, duplicate aliases/ACK no reopen, one case/action result |
| Audit fail hoặc mất ACK? | Real Mongo rollback of root/child/order/audit, lost commit ACK original operation ID and lookup/replay |
| Browser reload hoặc storage mất? | Response-loss recovery refs/codes-only, one conclusion; disabled storage zero dispatch, DTO privacy and scoped queue/cursors |

Targeted first integration59 có1failure: source-refresh nextAction đã làm mất lời nhắc “Khách phản ánh” trong pending work. Sửa message giữ cả sự tồn tại phản ánh và nguồn mới, không bỏ assertion; targeted60/60 sau đó Passed. Target build đầu dừng vì helper tên evidence trùng const screenshot path; đổi helper thành caseEvidence và compile lại, không tính run dừng là Passed. Sau refinement kiểm riêng subject/source audit và current case assignment. CI đầu c3a9e98 ([run50942397681](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50942397681)) phát hiện2 UI tests bấm khi checkbox còn disabled trước hydration; helper cũ bỏ qua disabled boxes rồi đợi nút không thể enable. Sửa helper chờ checkbox đầu enabled rồi chọn đủ evidence/reviewer, giữ assertions và timeout45s. Targeted8/8 sau sửa Passed; full regression cuối và exact-code CI mới đều Passed. Lượt full local ban đầu không phát hành Passed receipt vì test source đã thay theo lỗi CI. Receipt và59 ảnh cuối lấy từ artifact CI đúng SHA; freshness kiểm lại trên working tree. Local targeted60 Mongo/8 browser Passed; không ghi full local Passed hoặc cộng lại targeted tests vào tổng hồi quy CI.

## Tài liệu/vận hành/giới hạn

README song ngữ, tracking/identity/tasks/decisions/changelog, guide/review/handoff cập nhật; contract/case study/review protocol thêm bước 12 proof, master prompt/design assets giữ nguyên. Document/gate/freshness kiểm riêng; không rerun thiết kế không đổi chỉ để cộng test, gate Ready for Development vẫn historical design review, không full product/UAT acceptance.

Policy local additive không case/grants/order/stock/reset; Manager/Sales cần explicit delegation và đăng nhập lại. Giữ6roles/24collections/368fields/migration0001/stack/Design System.78non-health+ 2 health scoped,112design APIs/120AC partial. Chưa separate case reassignment, carrier production, COD/recognition/reporting/completion/cancel/return/refund/POS/social/fullUAT/load/restore/deploy. Case succeeded chỉ là kết luận phản ánh, không mọi nghĩa vụ đơn đã xong. Không tự thêm independent maker/checker khi matrix không yêu cầu; self-review không là independent QA/business sign-off.

bước 09.13 chỉ đề xuất COD source/settlement sau rà contract/policy/authority, chưa làm. ID tiếp DOC-SPEC-195 / DEC-139 / CTRL-REVIEW-052.
