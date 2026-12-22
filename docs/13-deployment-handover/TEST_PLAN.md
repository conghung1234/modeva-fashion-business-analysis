# Kế hoạch kiểm thử

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-264 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Phạm vi: hệ thống web MODEVA mô phỏng đã triển khai. Test liên quan một requirement/AC là ví dụ hỗ trợ được review, không tự chứng minh toàn bộ Given/When/Then hoặc nghiệm thu kinh doanh. Giữ 99 business +2 health so với112 API/120 AC là partial. Các ca thiếu producer/load còn Blocked có nguồn; recovery drill chỉ chứng minh phạm vi đã đo, không production disaster-recovery acceptance.

| Bước | Thực hiện | Điều kiện ra |
|---|---|---|
| 1 — Review | Đọc expected và body hash của từng binding; validate requirement/AC/duplicate | pnpm qa:design, không chạy product tests |
| 2 — Chuẩn bị | pnpm install --frozen-lockfile; pnpm db:up; db:migrate/db:seed/db:verify trên local dev baseline theo CI | Replica set khỏe; không tác động các DB demo đang dùng |
| 3 — Thực thi | pnpm verify:qa: check, build, unit/integration và bộ Playwright đầy đủ, peers/audit | Report mới theo từng command và source hash |
| 4 — Triage | Failed giữ Failed; phân biệt lỗi sản phẩm/tooling/fixture; sửa đúng consumer | Chạy focused test rồi regression phù hợp |
| 5 — Đối chiếu | pnpm verify:qa-evidence; python -X utf8 scripts/traceability_pipeline.py --check | Cases/RTM/reports/ảnh không stale |
| 6 — Bàn giao | README song ngữ, progress, handoff, exact-source CI | Commit/push mốc quan trọng; không rewrite history |


Node24/pnpm11 theo file ghim; Mongo8 replica-set rs0, Next.js16/React19/TypeScript6 theo lockfile. Chrome local hoặc Chromium CI. Clock giả lập chỉ child seed Phase10; web và QA runner dùng giờ thật. CI timeout40phút là giới hạn job, không là benchmark/RTO.

Người thực hiện: Codex/AI hỗ trợ BA/Dev/QA trong cùng workspace; không tự gán reviewer độc lập. Business owner chưa ký UAT. Khi fail: giữ log trong CI/artifact và ID thao tác, không tự nhận timeout là no-effect; không dùng secret thật làm test data.

| TC thiết kế | Có binding | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|---|
| 150 | 141 | 141 | 0 | 9 | 0 |

Nguồn thực thi: commit/base `30e225d8b19ee568bb03577b36fc2e797f74330f`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase13/validation.json).
