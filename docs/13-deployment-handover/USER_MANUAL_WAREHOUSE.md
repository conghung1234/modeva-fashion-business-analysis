# Hướng dẫn Warehouse Staff

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-248 |
| Phạm vi | Chứng từ/kiểm kê/packing đúng quyền và assignment; không quyết định tiền |

Tra SKU và nguồn balance trước thao tác. Q là hàng theo sổ, R là đã dành, H là chờ kiểm/cách ly; sẵn bán không gồm unknown/incoming. Không nhập đè số tổng để khớp kết quả mong muốn. Mọi movement phải gắn chứng từ/operation và đúng lý do/bản.

Nhập hàng: lập draft theo nguồn receipt thực có, ghi đếm, kiểm phần đạt/H/thiếu, rồi accept/apply đúng action. Dự kiến trên phiếu không đồng nghĩa thực nhận; chỉ phần đủ điều kiện mới vào lượng bán. Thực nhận/cách ly có thể khác expected nhưng phải có evidence và guard, không tạo supplier/source authority từ ô text tùy ý.

Kiểm kê: tạo count, ghi số kiểm theo snapshot/mốc, đối chiếu biến động được hỗ trợ; đề nghị adjustment với before/after/reason/evidence. Người có quyền approve khác bước apply. Warehouse không tự duyệt khoản chênh ngoài quyền, không sửa Q/R trực tiếp; stale412 phải đọc lại và đối chiếu.

Soạn hàng: chọn đơn được giao đang Processing, đối chiếu đủ lineId/skuId/qty và revision, ghi pack proof. Pack không issue. Khi bàn giao có independent physical evidence hợp lệ, lệnh mới đổi custody và issue Q/R một lần; source unknown/may_have_left thì giữ chờ. Handover delivery và pickup có nhánh riêng, không giả carrier đã giao đến khách.

Hàng trả: tạo/đếm/nhận theo returnCase/returnLineId và nguồn nhận độc lập. Hàng lỗi vào H theo kết quả kiểm; receive không tự làm return eligible hoặc hoàn tiền. Manager quyết định thương mại, checker/execute và provider posting riêng; đừng hoàn kho/tiền gộp trong một nút.

Lỗi mạng/202: giữ original operation/input và kiểm lại cùng lần. Không tạo phiếu mới để xử lý việc cũ chưa rõ.401/403 sau thu hồi quyền không chứng minh lệnh trước chưa tác động; phối hợp người có quyền tra nguồn. [Stock](../09-development/STOCK_GUIDE.md), [Fulfillment](../09-development/FULFILLMENT_GUIDE.md), [Aftersales](../09-development/AFTERSALES_GUIDE.md) có exact flows; [Training](TRAINING_MATERIALS.md) có bài thực hành không dùng DB người dùng.
