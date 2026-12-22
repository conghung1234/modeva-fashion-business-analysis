# Checklist hồi quy

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-270 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Nguồn thực thi: commit/base `30e225d8b19ee568bb03577b36fc2e797f74330f`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase13/validation.json).

| Hạng mục | Căn cứ | Trạng thái |
|---|---|---|
| Contract/công thức và schema validators | Unit + Mongo integration | Passed |
| Role/current scope/private fields | Cases RBAC, không dựa nút ẩn | Passed |
| Race/rollback/response loss | Mongo và HTTP/Playwright cases | Passed |
| Desktop/mobile/keyboard | Native browser suite + dataset UI | Passed |
| Kho/đơn/tiền/nhận diện/ảnh hiện hành | Full suite và source/screenshot hashes | Passed |
| Baseline RTM generator | python -X utf8 scripts/traceability_pipeline.py --check | Kiểm riêng trong wrapper/CI; không là product assertion |
| Evidence freshness | pnpm verify:qa-evidence | Kiểm riêng; không chạy lại product tests |
| Native exchange/POS/review/load; production DR acceptance | Blockers trong catalogue | Blocked |
