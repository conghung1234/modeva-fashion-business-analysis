# Điểm tiếp tục

Theo prompt chính và yêu cầu mới nhất, đang ở dữ liệu demo. Phần catalogue đã mở rộng lên 160 sản phẩm, 11 danh mục, 638 SKU, 50 khách hàng và 5 nhân viên; CI/receipt ở [PROGRESS](PROGRESS.md). [Hướng dẫn chạy](docs/10-demo-data/SHOWCASE_GUIDE.md). Nam/Nữ và 10 bộ liền thân đã hoàn thành theo yêu cầu bổ sung. Không làm lại phần lõi trả/hoàn đã xong.

Bước tiếp theo là phần giao dịch của dữ liệu demo (phần hai WP-10): 300 đơn trải trong 6 tháng giả lập, 10 khuyến mãi, nhập/xuất, hủy/trả/hoàn, reviews và tình huống sắp hết/hết hàng theo prompt chính. Trước seed phải chốt ma trận phân bố/mốc thời gian/expected totals và nguồn cho từng luồng, rà producer/policy/delegation hiện có. Tạo qua nghiệp vụ thật, không trực tiếp cấy trạng thái Completed, balances, money hoặc recognition để lấp dashboard. Thiếu producer cho review/khuyến mãi/đổi hàng thì ghi rõ và hoàn thiện hợp đồng/triển khai cần thiết trước, không gán đã đạt.

Giữ DB showcase và receipt private hiện có; không drop/reset DB đang sử dụng hoặc ghi đè catalogue đã chỉnh. Seed giao dịch cần ID ổn định, checkpoint chạy lại, current authorization, nguồn độc lập và đối soát kho–đơn–tiền–báo cáo; bảo toàn lịch sử/asOf. Tài khoản và dữ liệu `.test` là giả lập, không actual bán hàng.

Sau khi hoàn thành đủ yêu cầu dữ liệu mới sang QA theo prompt chính. Backlog chức năng vẫn còn: exchange/history/incoming coverage báo cáo, full exchange, amendments nhiều phiên bản, POS/social, tích hợp nguồn thật, full UAT/load/restore/deploy. Không suy từ 99 business route-method hoặc receipt CI rằng thiết kế 112 API/120 AC đã nghiệm thu toàn bộ.
