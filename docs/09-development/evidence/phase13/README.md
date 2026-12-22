# Bằng chứng release triển khai

Runtime QA, restore drill và HTTPS Docker smoke được lưu riêng cho Phase13.
Kết quả gắn source/hash/CI trong validation.json, recovery-drill.json,
deployment.json và ci.json sau batch tương ứng. File thiếu/Not Run không phải Pass.
Local preparation không thay bằng chứng CI đúng source.

Không đưa .credentials, .backups, dump/archive, env, password hoặc bearer vào đây.
Online URL vẫn null/Blocked khi người dùng chưa có hosting/Atlas accounts.

Bằng chứng chuẩn bị local trước CI được giữ nguyên byte trong [local archive](local/README.md); manifest nối đường dẫn gốc tại Git30e225d với ảnh/receipt lịch sử. Batch CI hiện hành ở thư mục cha, không cộng ảnh local vào107ảnh của batch đã kiểm.
