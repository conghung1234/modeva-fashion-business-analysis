# Triển khai và bàn giao MODEVA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-262 |
| Nguồn | MASTER_PROMPT Phase13; yêu cầu hoàn thành/deploy nếu đủ điều kiện |
| Online | **Blocked**: người dùng xác nhận chưa có tài khoản/cấu hình hosting và MongoDB online; URL=null |

Đây là bản full-stack Node/Next.js/MongoDB giữ giao diện MODEVA hiện hành. Docker/Compose/Blueprint và20tài liệu dưới đây là đầu ra cụ thể; không làm trang static/D1 thay backend để có đường dẫn. Sites kết nối hiện tại chỉ có HTTP Worker/no raw TCP. Khi có tài khoản Render/Atlas hoặc hosting tương thích, dùng Deployment Guide để hoàn tất bước online còn thiếu mà không viết lại ứng dụng.

| # | Đầu ra | ID |
|---|---|---|
|1|[Installation Guide](INSTALLATION_GUIDE.md)|DOC-SPEC-242|
|2|[Environment Setup](ENVIRONMENT_SETUP_GUIDE.md)|DOC-SPEC-243|
|3|[Deployment Guide](DEPLOYMENT_GUIDE.md)|DOC-SPEC-244|
|4|[Customer/Guest Manual](USER_MANUAL_CUSTOMER.md)|DOC-SPEC-245|
|5|[Admin Manual](USER_MANUAL_ADMIN.md)|DOC-SPEC-246|
|6|[Sales Manual / Manager handoff](USER_MANUAL_SALES.md)|DOC-SPEC-247|
|7|[Warehouse Manual](USER_MANUAL_WAREHOUSE.md)|DOC-SPEC-248|
|8|[API Documentation](API_DOCUMENTATION.md)|DOC-SPEC-249|
|9|[Database Documentation](DATABASE_DOCUMENTATION.md)|DOC-SPEC-250|
|10|[Backup & Recovery](BACKUP_RECOVERY_GUIDE.md)|DOC-SPEC-251|
|11|[Troubleshooting](TROUBLESHOOTING_GUIDE.md)|DOC-SPEC-252|
|12|[Release Notes](RELEASE_NOTES.md)|DOC-SPEC-253|
|13|[Handover Checklist](HANDOVER_CHECKLIST.md)|DOC-SPEC-254|
|14|[Training Materials](TRAINING_MATERIALS.md)|DOC-SPEC-255|
|15|[UAT Sign-off Template — chưa ký](UAT_SIGNOFF_TEMPLATE.md)|DOC-SPEC-256|
|16|[Maintenance Plan](MAINTENANCE_PLAN.md)|DOC-SPEC-257|
|17|[Known Issues](KNOWN_ISSUES.md)|DOC-SPEC-258|
|18|[Future Improvements](FUTURE_IMPROVEMENTS.md)|DOC-SPEC-259|
|19|[Retrospective](PROJECT_RETROSPECTIVE.md)|DOC-SPEC-260|
|20|[Lessons Learned](LESSONS_LEARNED.md)|DOC-SPEC-261|

Exact build/CI và kết quả thực thi theo [PROGRESS](../../PROGRESS.md). Active QA ở thư mục này,150cases/141bindings/9scope blockers và15SimulatedUAT journeys. Case backup được mở thành supporting recovery drill có đo, không production SLA. [Evidence directory](../09-development/evidence/phase13/) tách QA runtime, recovery-drill và HTTPS Docker deployment report; các batch Phase10/11/12 giữ nguyên.

`pnpm verify:release` tạo replica set/namespace riêng, chạy QA, build image và kiểm HTTPS/native login/role/ảnh/restart/outage; cleanup chỉ exact resources có ownership label. `pnpm verify:release-evidence` kiểm source/report/hash/docs, không chạy lại sản phẩm. `pnpm verify:qa` riêng cần recovery fixture từ release runner; không seed lại dataset người dùng để thay fixture.

Tài liệu tham khảo áp dụng: schema/API contracts giúp build allowlist và model/DTO đúng nguồn; SRS verification giúp tách actual/Not Run/Blocked và acceptance; BA case-study giúp before/after/impact/decision; AI review kiểm phản ví dụ và đọc assertion thật theo AI_REVIEW_PROTOCOL. Không tự tạo business sign-off, SLA hoặc KPI/ROI từ dữ liệu giả lập.

Đã chốt: [CI source `30e225d`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331) Passed, 92 unit / 284 integration / 170 Playwright,6HTTPS Docker groups; [QA summary](TEST_SUMMARY_REPORT.md)141Passed/9Blocked,14/15SimulatedUAT Passed. Real isolated recovery exercise5810ms, full source/image/runtime/recovery/screenshot hashes đã kiểm. Online vẫn Blocked/urlnull; next Phase14 portfolio không thay trạng thái phần triển khai còn thiếu.
