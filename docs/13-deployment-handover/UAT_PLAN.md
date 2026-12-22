# Kế hoạch Simulated UAT

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-271 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Mục tiêu là kiểm lại các hành trình nghiệp vụ bằng bằng chứng UI/API đã chạy. Đây là **Simulated UAT** do cùng AI/người triển khai hỗ trợ, không thay phiên nghiệm thu với người dùng cửa hàng hoặc reviewer độc lập.

15 hành trình trong [uat-journeys.json](uat-journeys.json) chỉ ra actor, objective, case IDs và acceptance. Kết quả tổng hợp từ các TC liên quan của cùng batch: có Failed→Failed, thiếu execution→Not Run, có blocker→Blocked. Không cộng lại số TC vào regression. Dữ liệu giả lập, source policies có version; không dùng số doanh thu làm ROI.

Entry: môi trường test tách, role fixtures đủ, requirements/AC/scope nguồn được dẫn, known blockers đã nêu. Exit trong phạm vi web: hành trình có binding đều Passed và hard gate xanh; full business UAT vẫn chưa ký. Native exchange là hành trình Blocked riêng, không lấy return/refund + purchase thay nghiệm thu đổi size. Các case ngoài scope chỉ được mở lại khi có producer/hợp đồng/dữ liệu đủ căn cứ.
