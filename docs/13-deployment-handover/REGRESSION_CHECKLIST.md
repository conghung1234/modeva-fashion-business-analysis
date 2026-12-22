# Checklist hồi quy

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-270 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

**Not Run** — đây là thiết kế kiểm thử; chưa có batch QA hiện hành. Không dùng kết quả Phase10 thay cho batch này.

| Hạng mục | Căn cứ | Trạng thái |
|---|---|---|
| Contract/công thức và schema validators | Unit + Mongo integration | Not Run |
| Role/current scope/private fields | Cases RBAC, không dựa nút ẩn | Not Run |
| Race/rollback/response loss | Mongo và HTTP/Playwright cases | Not Run |
| Desktop/mobile/keyboard | Native browser suite + dataset UI | Not Run |
| Kho/đơn/tiền/nhận diện/ảnh hiện hành | Full suite và source/screenshot hashes | Not Run |
| Baseline RTM generator | python -X utf8 scripts/traceability_pipeline.py --check | Kiểm riêng trong wrapper/CI; không là product assertion |
| Evidence freshness | pnpm verify:qa-evidence | Kiểm riêng; không chạy lại product tests |
| Native exchange/POS/review/load; production DR acceptance | Blockers trong catalogue | Blocked |
