# Cập nhật website tự động từ GitHub

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-276 |
| Yêu cầu | Owner: mỗi lần push GitHub thì web tự cập nhật |
| Website | https://modeva-demo.onrender.com |
| Nhánh / dịch vụ | main / modeva-demo |
| Cấu hình | render.yaml: autoDeployTrigger: commit |

`commit` là **On Commit**: Render build và deploy khi push/merge vào nhánh main. Website đổi sau khi build và health check thành công, không ngay lúc push. CI GitHub vẫn chạy riêng; chế độ này không đợi CI. Đây là lựa chọn theo yêu cầu owner. Xem [Render Blueprint reference](https://render.com/docs/blueprint-spec#autodeploytrigger) và [deploy behavior](https://render.com/docs/deploys).

## Áp dụng và xác nhận

1. Commit/push render.yaml cùng tài liệu liên quan lên main.
2. Render → Blueprints → modeva → Syncs: xác nhận sync mới thành công và chứa commit vừa push. Nếu Blueprint không tự sync, bấm Manual sync. Không tạo service mới.
3. Dịch vụ modeva-demo → Settings → Auto-Deploy phải là **On Commit**. Nếu cấu hình chưa đổi, xem lỗi Blueprint sync; chỉnh bằng YAML để lần sync sau giữ đúng lựa chọn.
4. Deploys phải có lượt tự triển khai ứng với commit mới, rồi Live. Nếu chưa tự deploy cho commit kích hoạt cấu hình lần đầu, manual deploy một lần; các push tiếp theo mới là bằng chứng kiểm end-to-end của trigger.
5. Mở trang chủ và /api/health/ready; kiểm thêm hành trình có thay đổi. Không gọi việc push YAML thành bằng chứng Dashboard đã áp dụng.

## Dữ liệu và bàn giao

Ứng dụng tiếp tục dùng runtime secrets và DB Atlas đã restore. Không thêm migration/seed/restore vào Docker startup hoặc mỗi lần deploy. Giữ APP_ORIGIN đúng origin HTTPS hiện hành, không dấu / cuối. Không commit .credentials, .env hoặc .backups.

Owner đã cung cấp ảnh Render Live của commit3ac01a0 ngày2026-12-22 lúc21:16GMT+7. Receipt restore riêng Passed24collections/18141documents, fingerprint bằng archive, có160products/638SKU/300orders. Bằng chứng này không thay full live browser/role smoke hoặc business acceptance. Tài khoản restore tạm phải được thu hồi sau kiểm tra, không dùng cho runtime.

Các QA/CI receipts và handover-map baseline trước đây giữ nguyên lịch sử. Khi render.yaml đổi, hashes cũ không chứng minh bản cấu hình mới; kiểm config hiện hành và theo dõi CI của commit mới. Không nhận lại receipt cũ thành batch mới.

## Tự phản biện thay đổi

Consumer là GitHub main → Blueprint sync → Render deployment. Phản ví dụ: sửa Settings trực tiếp rồi YAML off đồng bộ lại sẽ tắt auto deploy; do đó sửa canonical YAML. Push nhánh khác không cập nhật main. CI thất bại không ngăn On Commit; đó là semantics được công khai, không nhầm thành checksPass. Dữ liệu Atlas không được reset khi đổi image. Không thay mã ứng dụng hoặc schema cho yêu cầu này.
