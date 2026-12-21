# MODEVA — Changelog

Lịch sử chi tiết các phần trước được giữ trong Git, PROGRESS.md và các review tương ứng. File này bắt đầu ghi từ P09-03; không dựng lại ngày phát hành hoặc kết quả chưa kiểm chứng.

## P09-03 — 2026-12-21

- Catalogue/category/SKU, ảnh core/bảng size, công bố/retire và đề xuất Kho theo server authority.
- Public search/filter/sort/keyset, chi tiết/chọn SKU, availability unknown khi thiếu nguồn.
- Immutable nội dung chính sách và các trang thông tin công khai.
- Runtime evidence33unit/35Mongo/22browser; giữ snapshot cũ. Code2f3ae04 đã push main.
- Chưa kho nhập/kiểm nhận, giỏ/checkout/đơn/POS/thu–hoàn/report hoặc deploy; dữ liệu hoàn toàn mô phỏng.

- Sửa giữ selection ngoài trang đầu và loại trùng khi tải thêm (0b81482); kiểm lại toàn bộ và CI Ubuntu/Chromium success.


## P09-04 — 2026-12-21

- Đọc tồn theo quyền, Sales assigned availability, sổ biến động, phiếu nhập nhiều dòng/đợt và kiểm nhận/kiểm lại H→Q.
- Registry/journal/projection/document/audit atomic; source ceiling, no duplicate physical receipt, rollback lô và race nhận phần cuối.
- Opening-zero local explicit evidence, chặn history/quan sát nhận-đếm và giữ unknown khi chưa đủ nguồn.
- /van-hanh/kho theo MODEVA;37unit/48Mongo/30browser Passed,128hashes/22ảnh runtime. A a41932a/B f27fcd4 đã push main.
- Chưa kiểm kê/điều chỉnh/nhận trả từ case/duyệt ngoại lệ, giỏ/đơn/tiền/POS/report hoặc deploy.

- Chuẩn hóa stock mutation/recovery thành OperationView theo contract, hydrate chứng từ qua resultId/GET hiện hành; bản sửa8a2c913 kiểm lại toàn bộ37/48/30 và push riêng.

- Chốt CI bản sửa8a2c913: run50752217601 success trên Ubuntu/Chromium; lưu receipt thực, hoàn tất README/tiến độ/review và prompt tiếp tục P09-05 đề xuất.
