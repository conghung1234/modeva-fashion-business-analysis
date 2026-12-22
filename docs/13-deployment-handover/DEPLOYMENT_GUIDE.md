# Triển khai và kiểm chứng release

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-244 |
| Trạng thái online | Blocked: chủ dự án xác nhận chưa có hosting/MongoDB online; không URL live được cấp hoặc bịa |

MODEVA cần Node server và Mongo replica set; static export/GitHub Pages không chạy backend này. Hosting Sites hiện kết nối chỉ cung cấp Worker HTTP, không raw TCP, nên không thay stack hoặc làm trang giả thay ứng dụng. Phương án đã chuẩn bị là Docker trên Render cùng MongoDB Atlas. [Render hỗ trợ Next server](https://render.com/docs/deploy-nextjs-app), [dịch vụ Free chỉ cho demo và có giới hạn](https://render.com/docs/free); kiểm lại quyền/hạn mức khi chủ tài khoản tạo, không tự nâng gói. [Next standalone](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) là định dạng image đang dùng.

## Phần chủ dự án còn phải cung cấp

1. Tài khoản Render và quyền kết nối repository GitHub, hoặc kết nối Render trong ứng dụng trợ lý.
2. Tài khoản/project Atlas có replica set và DB user theo quyền app/restore tách biệt. Chọn free tier nếu khả dụng, không enable backup subscription có phí chỉ vì tên cluster là Free. [Atlas backup options](https://www.mongodb.com/docs/atlas/backup-restore-cluster/) là nguồn hiện hành.
3. Mongo URI TLS private và egress IP access list phù hợp của hosting; không mở Mongo local/laptop hoặc dùng allow-all thay cho kế hoạch mạng.
4. Runtime secrets, DB đã khôi phục/kiểm và HTTPS origin thật. Điền qua secret UI hoặc local ignored file, không dán vào hội thoại.

## Docker/Compose trên máy chủ đã có

Build image từ commit đã kiểm, ghi immutable image ID/digest và MODEVA_RELEASE_SHA. `docker compose -f docker-compose.deploy.yml --env-file .credentials/compose.env config --quiet` kiểm interpolation; file Compose env chỉ chứa MODEVA_DEPLOY_ENV_FILE, MODEVA_IMAGE, MODEVA_HTTP_PORT và nếu dùng edge thì MODEVA_DOMAIN. Không dùng `config` không có --quiet để tránh in env đã resolve.

```powershell
docker build --target runtime --build-arg MODEVA_RELEASE_SHA=<commit-sha> -t modeva-app:<release> .
docker compose -f docker-compose.deploy.yml --env-file .credentials/compose.env up -d app
```

Các dấu <…> trong lệnh là tham số phải thay trước khi chạy, không phải giá trị mặc định hoạt động. App chỉ publish HTTP ở127.0.0.1:4900, chạy non-root/read-only/cap-drop. Khi có domain DNS thật trỏ về máy chủ và mở đúng80/443, chạy thêm `--profile edge up -d`; Caddy cấp TLS theo domain. Không chạy profile edge trên laptop chỉ để tìm URL. Dữ liệu TLS thuộc volume riêng; DB là dịch vụ bên ngoài được cấu hình, không Mongo unauth public trong Compose deploy.

## Render Blueprint

Cập nhật2026-12-22: owner đã xác nhận Render Live + Atlas restore. Xem [auto deployment hiện hành](AUTODEPLOY.md); trạng thái Blocked ở metadata là baseline trước khi owner tạo tài khoản.

render.yaml đặt Docker/free, health/ready, autoDeployTrigger=commit; không tạo tài nguyên chỉ bằng việc commit file. Chủ tài khoản chọn New Blueprint từ repo/branch, xác nhận plan và quyền. Điền MONGODB_URI/MONGODB_DB/adapter secrets, lấy origin do Render cấp rồi đặt APP_ORIGIN chính xác trước khi service được đánh dấu ready. SESSION_PASSWORD có generateValue, không ARG secret trong Dockerfile. Chuẩn bị DB ở bước restore trước khi rollout: readiness sẽ giữ503 nếu chưa có schema/receipt. Không chạy seed hoặc restore tự động mỗi lần container khởi động.

Sau CI xanh của đúng source, deploy **đúng commit/image** đã review. Provider Free có thể không cung cấp shell/preDeploy đầy đủ; dùng workstation/operator được cấp quyền để restore bằng công cụ đã bàn giao. Theo yêu cầu owner, On Commit tự triển khai mỗi push/merge vào main mà không chờ CI; kiểm thử trước push, CI tiếp tục chạy riêng. Restore chỉ thực hiện một lần có kiểm soát, không gắn vào startup/deploy. Nếu sau này chuyển checksPass, yêu cầu cả job release đã thành công, không coi skipped/neutral là QA đã thực thi. [Render deploy semantics](https://render.com/docs/deploys).

## Kiểm sau deploy và rollback

Ghi literal URL/commit/deployment ID/UTC. Kiểm TLS/health, ảnh/font, Guest/customer login/own data, các role, report và mock-only notice; kiểm cookie Secure, Origin guard, no-store/private pages. Không đưa staff credentials vào browser bundle hoặc README. Chạy `pnpm verify:release-evidence` cho receipt source đã kiểm; live smoke là bằng chứng bổ sung của URL đó, không dùng local HTTPS thay online.

Rollback bằng image/commit trước đã kiểm và runtime env tương thích; giữ DB và lịch sử operations, không reseed hoặc tự giải quyết unknown payment/refund. Migration tương lai phải backward-compatible hoặc có restore-to-new-DB plan trước rollout. Trong phase này schema0001 không đổi. Xem [Backup & Recovery](BACKUP_RECOVERY_GUIDE.md), [Checklist](HANDOVER_CHECKLIST.md) và evidence/phase13 trong docs/09-development; kết quả hiện hành ở PROGRESS.
