# Self-review Prompt6: QR và thông báo MoMo

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-REVIEW-070 |
| Quyết định | DEC-163; self-review, không QA độc lập |

[Contract và phần chưa triển khai](../09-development/MOMO_TRANSFER_GUIDE.md).

| Phản ví dụ | Consumer/assertion đã đọc | Disposition |
|---|---|---|
| Đổi QR hoặc suy ví từ phone | asset request SHA256 bằng nguồn gốc; unoptimized | Giữ ảnh JPG gốc113373byte |
| Khách gửi paid/amount/receipt/role | strict empty schema + API422 | Không nhận quyền/số tiền từ client |
| Khách báo thành tiền đã thu | Mongo snapshot orders/payments/moneyEvents/inventory/reservations/quota trước/sau | Chỉ needs_review+audit, receiptConfirmed false |
| Mất ACK, reload, hai request | commit-ack helper thực sự commit; same report ID; count1 | Server key một báo/đơn, auth trước replay |
| Identity hết hiệu lực sau báo | locked user bị401 trước replay | Không đọc receipt cũ thay authorization |
| Admin/foreign/unassigned Sales | own404/currentstaff403/assignment404 | Current readWorkOrder; không financial bypass |
| Mock SUCCESS bị hiểu là tiền MoMo | capture-source guard hai chiều và GET summary not_confirmed | Không dùng mock result làm receipt, không mở confirm endpoint |
| Report ghi nhưng audit lỗi | injected audit fault, toàn snapshot bằng trước | Transaction rollback cả hai |
| Đơn mô phỏng bị mở thu thật | warning trước QR; không endpoint xác nhận | Phần real receipt/quyền tài chính còn thiếu, không claim full Prompt6 |

5 integration+3 browser cases mới được thêm; local check/build/doc và CI runtime
phải ghi riêng theo source hiện hành. Không seed/reset/restore Atlas. Trường hợp
cancellation là guard bảo thủ: bất kỳ cancellation operation hiện có đều chặn báo
mới; không tự xóa báo cũ. Không nới auth, CI assertion hoặc blocker để tuyên bố đạt.

## Rà sau công bố

Chủ website đã đồng ý rõ công khai ảnh QR trong repository và deploy Render.
eb5d08b đã Live đúng source (dep-dclu0qbncjis738m3gh0); online đã đọc bài payment,
xem ảnh QR1142x1249 và kiểm /don-hang chuyển về login giữ next. CI51361471871
sau đó dừng1/290integration ở assertion409 dùng stale If-Match sau mock capture;
289integration/178unit Passed riêng, browser chưa chạy. Những quan sát này không phải test
mua hàng/thu tiền trên Atlas.

Finding: UI vẫn trưng QR trên COD hoặc sau thông báo dù POST đã chặn. Đã thêm guard
ẩn panel khi không có report và không eligible; khi đã có report chỉ hiện trạng thái.
Browser case MoMo original QR nay tạo COD, chờ .order-code thật trước kiểm không
panel/QR; sau lost-response/reload cũng kiểm không QR. Không đổi số lượng test/gate.
Phần xác nhận tiền thật chờ chủ website chỉ định tài khoản phụ trách, không tự
chuyển Admin kỹ thuật hay delegation COD thành quyền tài chính MoMo.

Finding từ CI: report trả412 trước guard409 vì p.version vẫn1 sau capture. Đã giữ
kiểm stale412, đọc đúng own order version rồi kiểm409/MOMO_REPORT_NOT_ALLOWED.
Không nới API hoặc đổi thứ tự guard chỉ để khớp test. Race với mock giữ nguyên
assert một operation/canonical intent. Lịch sử run thất bại vẫn được giữ.

Rà fixture browser trước chạy lại: suite payments chưa cài order-work read policy,
nên Manager không thể là positive scoped-reader fixture. Đã bootstrapOrderWork
chỉ trong namespace test được xác minh; không cấp delegation/quyền tài chính hoặc
thay dữ liệu live. Giữ assertion Manager200, Sales unassigned404, Admin403.
