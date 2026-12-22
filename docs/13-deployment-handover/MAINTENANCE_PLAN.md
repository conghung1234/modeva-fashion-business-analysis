# Kế hoạch bảo trì và trách nhiệm vận hành

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-257 |
| Trạng thái | Runbook/kế hoạch; chưa có đội trực hoặc external scheduler được thiết lập |

| Chu kỳ / trigger | Người chịu trách nhiệm đề xuất | Công việc / output phải có |
|---|---|---|
| Mỗi release | Technical owner + business reviewer đúng scope | Lint/typecheck/build/tests/CI exact SHA; config/schema checks; backup; rollout/smoke/rollback decision |
| Hằng ngày, trước mutation lớn | DB operator | Quiesced backup, verify manifest, offsite storage quyền riêng, retention7daily theo target; ghi completion/failure |
| Hằng ngày | Người vận hành nghiệp vụ được cấp | Rà pending/unknown/custody/refund liabilities và nguồn đến muộn; không auto complete/hủy để làm sạch |
| Hằng tuần | Technical owner | Restore drill định kỳ trên namespace/replica set riêng; đối chiếu dữ liệu/report/ảnh/config/credentials/recovery timings |
| Hằng tháng | Owner/security maintainer | Dependencies/pinned images/advisories, grants/retired accounts/secrets/access list, storage quota và cloud spending |
| Sau incident/rotate/provider change | Chủ thay đổi có authority | Review source of truth, current auth/source, migration/compatibility, revoke/reissue và replay plan; lưu before/after |

Monitoring cần tách liveness, readiness, error rate/latency và business work coverage.200health không có nghĩa không còn unknown payments hoặc policy thiếu. Không cấu hình external alert/email/SMS hoặc gọi SLA đã đo khi chưa có dịch vụ/quyền. Render cold-start/free constraints cần ghi riêng với lỗi app; không tự nâng gói để tránh cảnh báo.

Backup/recovery task hiện chạy theo lệnh, chưa cron/offsite upload. Owner online phải cấp nơi lưu, lịch, encryption/access và retention policy rồi kiểm job thật. Không backup live bằng --db kết hợp --oplog sai scope; không tự sửa effect ledger. Raw logs/archives chứa thông tin private phải giới hạn quyền và thời gian lưu; không mặc định CI artifact7ngày là retention backup7daily.

Update dependencies/images có lý do, lock/version trước/sau, focused tests và full regression phù hợp; không đổi major theo thông báo update nếu chưa được giao. Rebuild native dependencies trên đúng target platform. Giữ image trước và DB-compatible rollback path; không docker prune/down -v hoặc reset branch để “giải phóng” dữ liệu người dùng.

Mọi CR phát sinh theo quy trình baseline→impact→decision→implementation→verification→closure. Đọc NEXT_STEPS/PROGRESS trước công việc; giữ case/receipt lịch sử, không force-rebind callback hoặc gọi Not Run là Pass. Người nhận còn phải xác nhận owner/back-up owner/contact trực trong phiên bàn giao thật; chưa tự điền tên/người trực giả.
