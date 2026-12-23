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
