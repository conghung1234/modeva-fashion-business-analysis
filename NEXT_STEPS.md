# Điểm dừng sau Phase14

Phase14 GitHub Portfolio đã có [đầu ra](docs/14-github-portfolio/README.md), README song ngữ và checks tài liệu. **Dừng chờ người dùng yêu cầu tiếp**, không tự thực hiện Phase15/16/17 hoặc các thay đổi web.

Việc web chờ: giới hạn4featured và4Nam/Nữ; giữonesies/hero; nội dung khách hàng; policy đổi size30ngày đãduyệt; sửa liveAPP_ORIGIN (hiện origin thật bị403, origin tạm đi qua guard); MoMoQRcánhân cầnảnh, xác nhận chuyển khoản thủ công, không tích hợpPSPAPI/auto paid. Giữ dữ liệu Atlas; không reseed/restore. CI e8ce730 còn full failure tại Docker smoke; đọc evidenceguide, không dùng QA xanh che gate lỗi. Tiếp tục kiểm CI mới/Render khi làm đợt sau.

Prompt chính sauPhase14 làPhase15 xuất bộBAWordExcelPDF,Phase16CVinterview,Phase17finalaudit, đều chưa tự triển khai. Next DOC281/DEC158/CTRL065. Các mục phía dưới là lịch sử.

---

# Cập nhật triển khai hiện hành — 2026-12-22

Website đã được chủ tài khoản đưa lên Render tại https://modeva-demo.onrender.com, restore Atlas đã Passed. Áp dụng Blueprint từ `main` với `autoDeployTrigger: commit`, kiểm Settings → Auto-Deploy → On Commit và deploy ứng với commit mới. [Hướng dẫn](docs/13-deployment-handover/AUTODEPLOY.md). Tiếp tục live smoke đăng nhập/giỏ hàng/phân quyền và thu hồi tài khoản nhập dữ liệu tạm sau khi kiểm xong. Phase14 vẫn là bước nội dung tiếp theo; ghi chú chưa có tài khoản bên dưới là lịch sử.

# Điểm tiếp tục

Bước prompt tiếp theo: **Phase14 — GitHub Portfolio**. Phase13 engineering/handover đã chốt20deliverables, Docker/Compose/Render và real isolated recovery/HTTPS smoke; exact-source CI,150TC=141Passed/9Blocked và15SimulatedUAT=14Passed/1Blocked theo PROGRESS. Không full business/production approval.

**Online còn Blocked**: owner xác nhận chưa có Render/Atlas account/config. Không hỏi lại cùng câu, signup phí, làm static/D1 thay Mongo backend hoặc bịa URL. DEPLOYMENT_GUIDE ghi tài khoản/quyền kết nối repo, Atlas DB user/replica-set/TLS/egress access, runtime secrets và origin thật còn thiếu. Khi được cấp kết nối/quyền/cấu hình, hoàn tất deployment đúng source/image, smoke URL thật và cập nhật status/manifest/checker/evidence tương ứng; không coi local HTTPS là online.

Đọc MASTER_PROMPT Phase14, AGENTS, README song ngữ, PORTFOLIO_CASE_STUDY, docs/13-deployment-handover/README và REVIEW_PHASE13 trước chỉnh. Tổ chức portfolio/điểm vào/case-study theo nguồn→decision→consumer→test/evidence/limitations; giữ các ID/path/source canonical đang hoạt động, không bulk move gây broken links hoặc sửa trạng thái lịch sử. Không lấy số test/dòng code/dataset làm KPI/ROI thật; user UAT template chưa ký.

Active QA ở docs/13-deployment-handover/qa release phase13; verify:release tạo separate replica set và Docker sau fullQA, verify:release-evidence check hashes/source/runtime/recovery/image/screenshots/docs. Khi code/case thay phải chạy batch mới, không dùng receipt cũ hoặc force-rebind. TC134 là supporting quiesced DB drill, chưa offsite/scheduler/live-write/PITR/production DR;9scope blockers/load/trusted ingress/businessUAT và các issue ngoài catalogue giữ công khai. TC143 đã sửa dùng orders.revisions thật, không có collection orderRevisions.

Giữ .env.local/.credentials/.backups private; user dataset300đơn/fingerprint/checkpoints, hai web4700/4800; public logo/trắng-xanh/2hero/featured/NamNữ/onesie/footer; original prompt và Phase10/11/12/13 history. Chỉ cleanup exact owned disposable resources, không drop/reset/adopt demo hoặc docker prune/down -v. Commit mốc đủ nghĩa/tests/docs/evidence và push mốc xong, không rewrite/squash/reset/force. TXT ngoài repo là snapshots cũ, không tự ghi đè. Next DOC276/DEC157/CTRL064.
