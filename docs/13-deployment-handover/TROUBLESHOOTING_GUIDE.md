# Xử lý sự cố và khôi phục công việc

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-252 |
| Trách nhiệm | Người vận hành kỹ thuật phối hợp đúng role nghiệp vụ |

| Dấu hiệu | Kiểm tra theo thứ tự | Cách xử lý đúng phạm vi |
|---|---|---|
| Docker build module-not-found | Build context allowlist, access-policy/foundation-decisions/model/font inputs, frozen lockfile | Thêm đúng input public cần build; không COPY .env/.credentials/backups để sửa |
| Native argon2 không load | Linux architecture/glibc của build/runtime, dependency install hooks | Rebuild image cùng họ Node/glibc; không copy node_modules từ Windows |
| Startup DEPLOY_CONFIGURATION_REQUIRED | Field codes trong diagnostics; deploy:preflight | Sửa secret/origin/runtime env trong secret UI, không hardcode vào source |
| Live200, ready503/unavailable | Replica primary, DNS/TLS/access list/auth, schema receipt/24collections | Sửa connectivity hoặc restore verified DB; readiness không seed DB |
| Ready setup_required | Migration version/checksum/collections | Verify đúng DB/release, xem plan restore/migrate; không sửa receipt hoặc bỏ validator |
|401 login/session | Account active, authVersion/current session, cookie Secure và origin, secret rotation | Đăng nhập lại theo purpose; không bật cookie insecure trên public hosting |
|403/404 | Current grants/assignment/ownership và route/mode | Đọc matrix, chuyển đúng người có quyền; Admin technical không thay Manager |
|428/412 | If-Match đúng target và version hiện hành | Tải lại, rà before/after rồi tạo ý định mới sau kết quả no-effect rõ |
|409 source/budget/coverage | Exact error code, original operation, custody/money/policy hiện hành | Giữ việc chờ, bổ sung đúng nguồn/quyền; không set flags/state/amount tùy ý |
|202/network/lost response | Original intent/key/input và durable recovery | Tra/replay cùng lần; không coi lỗi mạng là thất bại kinh tế hoặc gửi lần mới |
| Report null/incomplete | Definition/kỳ/asOf/source coverage và role | Giữ null/reason; không thay0 hoặc lấy ngày nhập làm giờ thực xảy ra |
| Restore target occupied | Target prefix/name, collection list và ownership | Dừng, chọn namespace mới; không thêm --drop hoặc xóa source |
| Backup quiescence/digest fail | Writers đã dừng? archive/manifest cùng batch? | Không công bố backup usable; quiesce/lấy bản mới, giữ file lỗi riêng private |
| Render cold start/hạn mức | Provider dashboard/deploy state/free limits | Ghi đúng unavailable/cold-start, không sửa số liệu SLA hoặc tự nâng plan có phí |

Thu thập UTC, release SHA/image ID, request/operation ID, HTTP status/error code, target version và màn thao tác. Không chụp password, session cookie, bearer, Mongo URI hoặc raw provider diagnostics có credential lên GitHub. health endpoint đã redacted; log của công cụ DB được wrapper giữ khỏi stdout vì có thể chứa URI.

Incident money/stock: dừng action mới theo cùng ý định, bảo toàn nguồn/ledger, giao người có quyền kiểm current source và pending liability. Không xóa operation/audit hoặc tự chạy refund/cancel để đưa dashboard về đẹp. Hỏng DB: maintenance writers, giữ bản lỗi, [restore ra DB mới](BACKUP_RECOVERY_GUIDE.md), verify/cutover; app rollback không tự rollback dữ liệu.

Khi liên hệ người bàn giao, gửi bản chẩn đoán đã lược secrets và đường dẫn receipt đúng commit. Thay config/source phải chạy kiểm phù hợp; `verify:release-evidence` chỉ kiểm freshness/consistency, không chạy lại sản phẩm. CI fail cần đọc assertion/step thật, không đổi status tay hoặc force rebind case để ép Passed.
