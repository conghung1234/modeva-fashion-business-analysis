# Điểm tiếp tục

Bước tiếp theo trong prompt chính: **Phase12 — Change Management**. Phase11 đã chốt13 đầu ra,137TC với127Passed/10Blocked,13SimulatedUAT với12Passed/1Blocked. CI đúng source,88unit/280integration/164Playwright và367hashes/103ảnh trong [PROGRESS](PROGRESS.md), [summaryQA](docs/11-testing/TEST_SUMMARY_REPORT.md). Phạm vi web mô phỏng có QA gate Passed; không phải full-scope hoặc production sign-off.

Đọc MASTER_PROMPT phần Phase12: tạo ít nhất3 CR mô phỏng có description, business justification, current/proposed state, impact, requirements/rules/screens/database/APIs/testcases bị ảnh hưởng, effort, risk, priority, recommendation và decision. Chọn ít nhất1 CR phù hợp để triển khai thực tế sau MVP và chạy kiểm thử. Các ví dụ trong prompt là gợi ý; pickup đã có nên không mô tả nó như chức năng mới chưa tồn tại.

Lưu rõ trước/sau và cập nhật các nguồn bị tác động: BRD/SRS/rules/BPMN/stories/backlog/model/API/UI/code/tests/RTM/changelog, không blanket sửa tài liệu không liên quan. Mọi quyết định/approval nghiệp vụ giả lập phải ghi Simulated; không tự ký business sign-off. Giữ source model/OpenAPI/permission matrix đúng trách nhiệm; cập nhật Case binding và body hash sau review khi test bị đổi, không tự force rebind để ép Passed.

Chạy `pnpm verify:qa` và `pnpm verify:qa-evidence` cho release đang hoạt động, giữ evidence Phase10/11 đã chốt khi chuyển release. JSON per-test, cases.json và uat-journeys.json tạoMD/CSV kết quả tự động; không sửa Actual/Status tay hoặc dùng report cũ. Cases block native exchange/POS/amendments/review/purchase/load/restore/wishlist/promotion/report history phải được mở lại đúng producer/contract nếu CR giải quyết chúng. Không biến127pass supporting examples thành full120AC/112API đã đạt.

Giữ DB demo và .env.local, credential private .credentials/phase10.json, showroom4700 và demo đầy đủ4800. Không drop/reset/sửa checkpoint/force-overwrite. Giữ logo trắng/xanh, haihero, Gợi ý nổi bật, Nam/Nữ/onesie và footer liên hệ. Commit theo mốc đủ nghĩa kèm test/docs/evidence, push mốc xong, không rewrite lịch sử.

Sau Phase12 mới tới **Phase13 — Deployment & Handover**: cấu hình triển khai/backup/restore/tài liệu theo prompt, chạy thực tế khi đủ quyền và cấu hình; không dịch vụ có phí/tài khoản mới hoặc URL giả. Next IDs DOC222/DEC155/CTRL062; không cấp trùng.
