# Self-review Prompt7

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-REVIEW-071 |
| Ngày | 2026-12-25 |

[Phạm vi, mapping và giới hạn bàn giao](../09-development/STOREFRONT_HANDOVER.md).

| Phản ví dụ | Assertion/disposition |
|---|---|
| Asset200 nhưng QR img hỏng/chưa load | Bổ sung naturalWidth1142/naturalHeight1249 sau scroll trước screenshot4width |
| Nút copy chỉ hiện toast giả | Keyboard Enter và clipboard.readText đúng MODEVA+orderCode trong context test thật |
| Test ghi lên Atlas | Docker local không có daemon; suite CI dùng DB localhost ngẫu nhiên có ownership receipt, không đổi URI để né lỗi |
| Gán CI cũ cho test mới | Baseline0884514 chỉ là lịch sử; CI source Prompt7 được kiểm riêng sau push |
| Báo chuyển khoản bị xem như tiền thật | Giữ assert Pending/not_confirmed/moneyEvents0, DTO receiptConfirmed=false; không mở tài chính |
| Prompt7 bị chặn bởi email còn thiếu của Prompt6 | Kiểm thử/bàn giao web tiếp tục; phần xác nhận tiền thật ghi còn chờ, không tự cấp quyền |

Đã đọc auth-navigation/auth-policy/information và assertions MoMo, cùng các kiểm
responsive và category của showcase. Giữ gates/số ca và9QA Blocked. Self-review
không phải QA độc lập hoặc nghiệm thu kinh doanh. Local/CI/Render/online ghi riêng.
