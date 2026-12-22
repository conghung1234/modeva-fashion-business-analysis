# Release notes — triển khai và bàn giao demo

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-253 |
| Baseline | ff737e6 Phase12 closure; application source b6f4732 |
| Release mới | Commit/image/run chính xác theo PROGRESS và evidence/phase13, không gán tag/version chưa tạo |

Thêm Docker multi-stage standalone chạy non-root/read-only, private build-context allowlist, startup runtime validation, Compose HTTPS edge và Render Blueprint free/manual deploy. Node/glibc được ghim để native argon2 chạy cùng platform; host Next build/start vẫn giữ đường local hiện hành. Không thay nhận diện MODEVA, catalogue, checkout economics hoặc schema/API.

Thêm công cụ quiesced mongodump/mongorestore có private config/archives, schema/scope/digest verification, fresh-namespace/occupied/concurrent restore guards; không --drop, không auto restore/seed ở startup. Bài full300đơn phục hồi trên replica set riêng đối chiếu toàn BSON/validators/indexes và báo cáo thật, đo exercise timings/backup age theo target mô phỏng.

Thêm20tài liệu bàn giao, hướng dẫn vai, đào tạo, mẫu UAT chưa ký, maintenance/known issues/improvements và status online riêng. Owner xác nhận chưa có hosting/Atlas account: online status Blocked, URL=null; HTTPS container local không được gọi là public deployment.

Sửa assertion snapshot của bài chọn địa chỉ: kiểm mảng thật orders.revisions và có một revision thay vì truy vấn một collection không tồn tại. Hành vi ứng dụng đã có snapshot vẫn giữ nguyên, nhưng bằng chứng raw-storage nay quan sát đúng model. Rà exact callback và chỉ cập nhật binding hiện hành TC-QA-143; giữ hồ sơ Phase12 lịch sử.

Kiểm thử mới:4unit startup config,3integration backup guards và1full300restore; case TC-QA-134 từ Blocked chuyển thành supporting recovery drill có giới hạn, không full production NFR sign-off.150TC gồm141bindings/9scope blockers,15SimulatedUAT journeys. Số runtime Passed và CI phải đọc receipt hiện hành, không lấy thiết kế case làm execution. Load/native exchange/POS/review/promotion full và business UAT vẫn chưa hoàn tất.

Upgrade: build image mới từ lockfile, chuẩn bị runtime env, verify target DB và image trước switch. Không migration mới. Rollback image/commit bằng commit/release mới, giữ dữ liệu; session secret rotation cần kế hoạch đăng nhập lại/Guest proof. Các effect tiền/kho đã commit không bị undo bằng rollout app. [Checklist](HANDOVER_CHECKLIST.md), [deployment](DEPLOYMENT_GUIDE.md), [known issues](KNOWN_ISSUES.md).
