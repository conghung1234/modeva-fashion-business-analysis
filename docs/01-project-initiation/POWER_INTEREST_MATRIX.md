# MODEVA — Power-Interest Matrix

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-009 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.02 |
| Trạng thái | Chấm điểm định tính mô phỏng, chưa được stakeholder xác nhận |
| Revision | 0.1: thang điểm, phân nhóm và chiến lược điều chỉnh; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Mục đích và căn cứ

Ưu tiên cách tương tác phù hợp, không xếp hạng giá trị con người hoặc quyết định ai được bỏ qua. Chín nhóm lấy từ [Stakeholder Register](STAKEHOLDER_REGISTER.md); nhu cầu và cách tương tác tại [Stakeholder Analysis](STAKEHOLDER_ANALYSIS.md). Điểm do người soạn đề xuất từ phạm vi một shop, chủ shop + năm nhân viên, tích hợp ngoài mock/sandbox. Không phải điểm khảo sát, mức hài lòng hay kết quả bỏ phiếu.

## Thang đo và quy tắc phân nhóm

| Điểm | Power — khả năng ảnh hưởng quyết định/khả năng triển khai | Interest — mức quan tâm tới thay đổi trong dự án |
|---:|---|---|
| 1 | Hầu như không tác động quyết định hoặc điều kiện thực hiện | Không bị thay đổi đáng kể, ít nội dung cần theo dõi |
| 2 | Đóng góp phản hồi/yêu cầu dữ liệu trong phạm vi hẹp, không duyệt phạm vi | Chỉ cần cập nhật khi giao diện/quy trình liên quan thay đổi |
| 3 | Có thể ảnh hưởng ưu tiên vận hành hoặc làm dữ liệu/điểm bàn giao không đầy đủ | Quan tâm một số gate hoặc nhiệm vụ cụ thể, không theo mọi quyết định nghiệp vụ |
| 4 | Quyết định vận hành quan trọng hoặc có thể chặn điều kiện triển khai/truy cập | Chịu tác động thường xuyên, cần tham gia rà soát chủ động |
| 5 | Quyết định cuối về ngân sách/phạm vi hoặc dừng thay đổi kinh doanh | Công việc/kết quả của nhóm gắn trực tiếp thay đổi, cần phản hồi thường xuyên |

Cao = 4–5; thấp/tương đối thấp = 1–3 trên từng trục. Giữ điểm gốc khi phân nhóm, không nhân hai điểm thành “độ ưu tiên” giả chính xác. Power đánh giá trong dự án MODEVA hiện tại; chưa suy ra sức mạnh thương lượng thị trường hoặc quyền trong production. Điểm bằng nhau vẫn có nhu cầu tương tác khác nhau.

## Bảng đánh giá

| ID | Nhóm | Power | Interest | Chiến lược | Căn cứ đề xuất / điều kiện cần rà lại |
|---|---|---:|---:|---|---|
| SH-001 | Chủ cửa hàng | 5 | 5 | Manage closely — phối hợp chặt | Quyết định đầu tư/phạm vi và chịu kết quả kinh doanh; cần xem phương án, chi phí và ngoại lệ, không nhất thiết dự mọi buổi thao tác |
| SH-002 | Quản lý cửa hàng | 4 | 5 | Manage closely — phối hợp chặt | Điều phối người, quy trình và kiểm tra dữ liệu; thay đổi quy trình khó vận hành nếu quản lý không thống nhất |
| SH-003 | Nhân viên bán hàng | 3 | 5 | Keep informed — cập nhật và lấy phản hồi | Chưa có quyền duyệt đầu tư nhưng trực tiếp quyết định chất lượng tiếp nhận; phải có tiếng nói trong walkthrough/usability, không chỉ nhận thông báo |
| SH-004 | Nhân viên kho | 3 | 5 | Keep informed — cập nhật và lấy phản hồi | Hiểu chênh lệch vật lý và lượng sẵn bán; có thể phát hiện sai quy tắc dù không quyết định phạm vi; cần tham vấn sâu về SKU/giữ hàng |
| SH-005 | Nhân viên xử lý đơn | 3 | 5 | Keep informed — cập nhật và lấy phản hồi | Điều phối nhiều điểm bàn giao; lỗi trạng thái/đối soát ảnh hưởng công việc hằng ngày; cần tham gia thiết kế ngoại lệ |
| SH-006 | Khách hàng | 2 | 5 | Keep informed — cập nhật và lấy phản hồi | Cá nhân không duyệt backlog, chịu trực tiếp lời hứa về hàng/giá/đổi trả; phản hồi tổng hợp có thể nâng power hoặc đổi ưu tiên |
| SH-007 | Đơn vị vận chuyển | 2 | 2 | Monitor — theo dõi theo mốc liên quan | Hiện chỉ mô phỏng và chưa có hợp đồng/API thật; không thể bỏ qua dữ liệu bàn giao/COD. Khi carrier thành điều kiện go-live phải đánh giá lại |
| SH-008 | Đối tác thanh toán | 2 | 2 | Monitor — theo dõi theo mốc liên quan | Adapter mock/sandbox chưa ràng buộc vendor thật; vẫn phải rà ngữ nghĩa transaction/refund. Khi tích hợp thật power có thể tăng vì điều kiện kỹ thuật/đăng ký |
| SH-009 | Quản trị viên hệ thống | 4 | 3 | Keep satisfied — chủ động đáp ứng tại gate kỹ thuật | Có thể tác động truy cập/cấu hình/khôi phục nhưng không quyết định mọi policy bán hàng; interest ở góc vai trò kỹ thuật theo gate, khác chủ shop cùng người ở SH-001 |

## Ma trận hai chiều

| Power \ Interest | Thấp/tương đối thấp (1–3) | Cao (4–5) |
|---|---|---|
| **Cao (4–5)** | **Keep satisfied:** SH-009 | **Manage closely:** SH-001, SH-002 |
| **Thấp/tương đối thấp (1–3)** | **Monitor:** SH-007, SH-008 | **Keep informed:** SH-003, SH-004, SH-005, SH-006 |

“Keep informed” không có nghĩa chỉ gửi bản tin; với người trực tiếp thao tác phải lấy phản hồi tác vụ. “Monitor” không có nghĩa không cần thiết kế thanh toán/giao hàng; nghĩa là nhịp tương tác dự kiến thấp hơn trong phạm vi mock. “Keep satisfied” không loại SH-009 khỏi review quyền và phục hồi bắt buộc.

## Hành động tương ứng và tín hiệu thay đổi

| Nhóm chiến lược | Cách áp dụng cho MODEVA | Khi nào cần rà lại |
|---|---|---|
| Manage closely | SH-001 xem quyết định phạm vi/chi phí; SH-002 review thao tác và điểm bàn giao; ghi khác biệt trước khi baseline | Owner thay mục tiêu, quản lý thay người, quy trình không thực hiện được hoặc quá nhiều phê duyệt |
| Keep informed | Dùng tình huống ngắn theo ca/nhóm khách; phản hồi lỗi được tổng hợp cho SH-002/BA và thông báo kết quả xử lý | Nhân viên ghi ngoài hệ thống, khách hiểu sai giá/đổi trả, dữ liệu thiếu từ ca chưa được quan sát |
| Monitor | Rà hợp đồng dữ liệu mock tại mốc thiết kế; giữ danh sách điều chưa xác nhận, không liên hệ đối tác thật trong phần này | Quyết định chuyển tích hợp thật, xuất hiện ràng buộc go-live hoặc phương thức thu hộ khác |
| Keep satisfied | SH-009 được cung cấp yêu cầu quyền/cấu hình, tham gia gate kỹ thuật, biết giới hạn khôi phục và điều kiện dừng | Sự cố mất truy cập, thay người hỗ trợ kỹ thuật, thay đổi quyền nhạy cảm hoặc môi trường public |

Ví dụ độ nhạy: nếu chọn thanh toán production, SH-008 có thể được đánh giá lại từ (2,2) lên (4,3), chuyển Monitor sang Keep satisfied. Đây là ví dụ giả định, **không phải mở phạm vi production**; phải có quyết định riêng, cập nhật Scope và tác động liên quan trước.

Chủ shop đại diện cả SH-001 và SH-009 nên không đặt hai cuộc họp giống nhau chỉ vì có hai ID. Có thể kết hợp phiên trao đổi nhưng giữ tách nội dung business/technical, quyền ra quyết định và evidence. Không cộng power của hai vai trò để tạo ảnh hưởng “10 điểm”.

## Cách giải thích khi phỏng vấn

“Tôi dùng ngưỡng 4 để chia nhóm nhất quán, nhưng điểm chỉ là đánh giá định tính. Nhân viên kho power 3 vẫn được tham vấn sâu vì biết tồn thực tế. Đối tác thanh toán đang mock nên tôi không gán quyền go-live của một đối tác production chưa tồn tại. Khi phạm vi đổi, tôi rà lại ma trận.”
