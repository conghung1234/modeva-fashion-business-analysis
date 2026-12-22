# Lưu bằng chứng local trước CI

Các receipt/ảnh ở đây được lấy nguyên byte từ commit30e225d, nơi lưu lần đầu bằng chứng chuẩn bị local. manifest.json nối path gốc với bản lưu có cùng SHA256. Receipt gốc giữ nguyên nội dung; khi đọc các path gốc của nó, dùng snapshot Git ghi trong manifest hoặc bản archive tương ứng.

Đây không là CI đúng source: Docker image local mang base SHA trước commit. Batch hiện hành ở thư mục cha có validation/deployment/recovery/ci receipts và source/image hashes đã kiểm. Không cộng hai ảnh local này vào107ảnh của batch CI.
