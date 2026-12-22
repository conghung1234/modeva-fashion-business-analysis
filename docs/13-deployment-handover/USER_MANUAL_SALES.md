# Hướng dẫn Sales Staff và bàn giao Manager

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-247 |
| Phạm vi | Hàng đợi/case đúng assignment hiện hành; dữ liệu và nguồn mock |

Mở Vận hành → tiếp nhận/đơn và lọc phần việc của mình. Phân biệt người tạo với người phụ trách; chuyển người xử lý cần đúng action/source và version, không sửa order actor trong request. Nhân viên không dùng giỏ Guest thay workflow nhân viên hoặc giả POS đã có.

Rà request, order revision, sản phẩm/size/lượng, consent, nguồn giữ hàng và tiền/việc chờ trước xác nhận. T01 Confirmed và T02 Processing có guard riêng; Pending/online intent không là paid. Nếu policy, nguồn tiền hoặc reservation chưa đủ, giữ việc chờ có lý do; không confirm để “đi tiếp”. Xem [Order work](../09-development/ORDER_WORK_GUIDE.md) để dùng exact contracts/trạng thái.

Bàn giao soạn/đóng gói cho Warehouse đúng allocation/bản và nguồn. Pack không xuất kho, label không chứng minh hàng đã rời shop. Nguồn bàn giao/giao đến khách độc lập mới được dùng ở các mốc tương ứng. Không ghi Delivered để xác nhận khách đã nhận tiền/COD.

Phản ánh giao hàng: giữ claim khách, carrier claim, investigation và conclusion tách biệt. Sales chỉ đọc/làm investigation khi được cấp và đúng assignment; conclusion cần Manager C và bằng chứng case hiện hành. Nguồn mới có thể mở lại case, không xóa claim/đóng giả để sạch hàng đợi.

COD annotation chọn khoản có nguồn, không nhập amount để biến thành statement. Manager có quyền đối soát nguồn collected/settled riêng; gross/fee/net không là ba lần thu. Hủy đơn cần mốc custody/stop nguồn và budget hiện hành, không tự nhả kho/hoàn mã/tiền vì khách đã gửi yêu cầu.

Trả/hoàn: Sales có thể lập đề nghị đúng case/request purpose, Warehouse nhận/đếm, Manager xét điều kiện theo bằng chứng. Refund request/maker/approve/execute/source/posting là các bước riêng; maker/checker phải khác personKey, unknown không tự chuyển failed hoặc thành công. Không lấy tiền C/Rf của view khác để hiện trong case purpose không được phép.

Manager là role nghiệp vụ riêng: quyền C phải có delegation identity-bound, không mặc định từ Admin hoặc chức danh. Các phần approve/conclusion/COD/completion/report chỉ hiện khi đủ capability. Dùng [các guide runtime](../09-development/IMPLEMENTATION_CONTRACT.md), [Training](TRAINING_MATERIALS.md); mọi thao tác chưa rõ giữ original intent và tra operation, không nhấn lặp bằng key mới.
