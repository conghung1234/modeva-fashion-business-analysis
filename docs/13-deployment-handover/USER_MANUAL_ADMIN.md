# Hướng dẫn Admin kỹ thuật

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-246 |
| Trách nhiệm | Quản lý tài khoản nhân viên/grants kỹ thuật, không mặc định có quyền kinh doanh |

Đăng nhập account được provision qua kênh private. Khu Vận hành có các phần Nhân viên và Phân quyền theo quyền hiện hành. Tạo nhân viên theo dữ liệu bắt buộc, trạng thái/identity và reason của contract; không tự cấp Admin từ đăng ký public. Xem trạng thái active/locked/retired và authVersion sau khi thay; khi cấp/thu hồi grants, kiểm scope/action cụ thể thay vì gán “mọi quyền”.

Mỗi lần ghi cần bản hiện hành, If-Match và idempotency intent của UI. Khi stale, đọc lại và rà thay đổi; không đổi version/actor/client flags để vượt server guard. Lock/retire/thu hồi quyền tác động phiên hiện hành theo authVersion/current permission; nút từng hiển thị không phải bằng chứng còn được làm.

Admin không thay Manager để approve adjustment, kết luận dispute, đối soát COD hoặc approve/execute refund. Người kiêm nhiều vai vẫn phải có nguồn quyền và tách personKey maker/checker; hai account cùng người không thành hai người duyệt. [Permission matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md) và [Account guide](../09-development/ACCOUNT_GUIDE.md) là nguồn exact actions/fields.

Triển khai, secrets, backup/restore là tác vụ operator có quyền máy chủ/DB, không chức năng browser Admin. Dùng [Environment](ENVIRONMENT_SETUP_GUIDE.md) và [Backup](BACKUP_RECOVERY_GUIDE.md); không thêm endpoint sửa balance hoặc trả lại verifier/password để hỗ trợ.

Khi trợ giúp khách, chỉ mở view được cấp purpose; không tìm profile khác bằng số điện thoại rồi tự gộp ownership. Không yêu cầu khách gửi session cookie, plaintext password hoặc provider credential. Log chẩn đoán dùng request/operation ID và thời điểm; nguồn kinh tế/custody giữ nguyên.

Checklist chuyển giao quyền: chủ tài khoản nhận credential qua kênh riêng, thử login và đúng màn kỹ thuật, thử route báo cáo/tiền bị từ chối khi không business grant, thử thu hồi trên phiên đang mở. Ghi kết quả theo build trong [Training](TRAINING_MATERIALS.md), không coi việc đọc hướng dẫn là nghiệm thu quyền thật.
