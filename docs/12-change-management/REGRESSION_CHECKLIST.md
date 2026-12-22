# Checklist hồi quy

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-236 |
| Giai đoạn | Phase12 — Change Management regression |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Nguồn thực thi: commit/base `b6f47323ce9446e35b7947730d4b3bae0efe0916`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase12/validation.json).

| Hạng mục | Căn cứ | Trạng thái |
|---|---|---|
| Contract/công thức và schema validators | Unit + Mongo integration | Passed |
| Role/current scope/private fields | Cases RBAC, không dựa nút ẩn | Passed |
| Race/rollback/response loss | Mongo và HTTP/Playwright cases | Passed |
| Desktop/mobile/keyboard | Native browser suite + dataset UI | Passed |
| Kho/đơn/tiền/nhận diện/ảnh hiện hành | Full suite và source/screenshot hashes | Passed |
| Baseline RTM generator | python -X utf8 scripts/traceability_pipeline.py --check | Kiểm riêng trong wrapper/CI; không là product assertion |
| Evidence freshness | pnpm verify:qa-evidence | Kiểm riêng; không chạy lại product tests |
| Native exchange/POS/review/load/restore | Blockers trong catalogue | Blocked |
