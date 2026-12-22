# Checklist bàn giao

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-254 |
| Cách dùng | Ghi actual build/receipt/người nhận khi bàn giao; không tự đánh dấu người nhận đã nghiệm thu |

| Hạng mục | Artifact / cách xác minh | Trạng thái và giới hạn |
|---|---|---|
| Source/repository | Main, grouped commits/push; PROGRESS; source SHA trong receipt/image | Theo exact-source CI; không rewrite lịch sử |
|20đầu ra | README/register và handover-map.json | Có catalogue và checker local links/ID; doc check riêng product test |
| Cài/env | INSTALLATION/ENVIRONMENT, deploy:preflight | Có command và field rules; private values do owner cung cấp |
| Docker/TLS/runtime | Dockerfile, Compose deploy, Caddy, startup guards | Kết quả thực thi theo deployment.json; local internal CA không online cert |
| Database | Canonical24/368/schema0001; deployment-preflight --database | Không schema mới/auto migration/adoption |
| Backup/restore | BACKUP_RECOVERY, native tools, recovery-drill.json | Real isolated DB drill theo receipt; offsite/schedule/production SLA chưa bàn giao tài khoản |
| CI/test evidence | verify:release; verify:release-evidence; runtime/QA/deployment receipts | Source/hash/body binding phải current; skip/stale/retry không ép Passed |
| Role manuals/training | Customer/Admin/Sales/Warehouse + Manager/Guest trong training | Hành trình mô phỏng, chưa người dùng thật ký |
| UAT sign-off | Template riêng, supporting SimulatedUAT | Chưa ký, không tự điền Approved/accepted bởi AI |
| Online hosting | Render Blueprint, Atlas requirements, provider guides | Blocked: owner chưa tài khoản/cấu hình; URL=null |
| Secrets/access | .env/.credentials/.backups ignored, runtime secret UI | Không trong image/Git/artifact; người nhận nhận riêng và xác minh quyền |
| Data/brand preservation | User demo fingerprint, original prompt/schema/API/Phase11/12 receipts | Không reset/reseed/overwrite dataset hoặc phục hồi ảnh cũ |
| Incidents/rollback | TROUBLESHOOTING, MAINTENANCE, original-intent recovery | Current authority và economic source vẫn quyết định |
| Gaps/next phase | KNOWN_ISSUES/FUTURE_IMPROVEMENTS/NEXT_STEPS | Không full scope/production approval từ CI xanh |

Phiên bàn giao thật cần ghi: ngày/UTC, người giao/nhận, exact source/image/URL, môi trường, checklist chạy thực, case pending/unknown, credential/access transfer riêng và decision có thẩm quyền. Giữ các mục chưa đủ là Blocked/Not Run, owner và điều kiện mở lại. Đừng gửi password trong biên bản GitHub.

Khi người dùng yêu cầu bước sau, đọc NEXT_STEPS và prompt chính: Phase14 GitHub Portfolio sau Phase13 engineering/handover. Phần public deployment còn Blocked không biến mất khi chuyển phase; giữ nó trong bàn giao cho tới khi owner cấp tài khoản/quyền và URL thực đã kiểm.
