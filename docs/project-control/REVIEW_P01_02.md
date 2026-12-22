# Rà soát bước 01.02 — Stakeholder và trách nhiệm

Ngày: 2026-12-19. Phạm vi: review nội bộ tài liệu và kiểm tra cấu trúc bằng Python. Các phân công, điểm số và phản hồi dự kiến là **mô phỏng**, không phải ý kiến người thật đã được thu thập hay phê duyệt.

## Đầu vào và đầu ra

Đã đọc prompt bước 01.02, sáu tài liệu nền tảng bước 01.01 và trạng thái quản lý. Đầu phiên, repository sạch; HEAD local và remote cùng `ddec4fd19aa0a8e85de2793f81ad666fc0c1053f`. Không thay đổi BO, baseline khối lượng, số nhân viên hoặc phạm vi tích hợp của bước 01.01.

Bốn đầu ra có Document ID riêng:

- DOC-INIT-007: [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md), gồm nhận diện chín nhóm và đại diện mô phỏng.
- DOC-INIT-008: [Stakeholder Analysis](../01-project-initiation/STAKEHOLDER_ANALYSIS.md), gồm lợi ích, nhu cầu thông tin, ảnh hưởng, lo ngại và tương tác.
- DOC-INIT-009: [Power-Interest Matrix](../01-project-initiation/POWER_INTEREST_MATRIX.md), có thang điểm, ngưỡng, căn cứ và điều kiện đổi nhóm.
- DOC-INIT-010: [RACI Matrix](../01-project-initiation/RACI_MATRIX.md), gồm 23 hoạt động vận hành và 8 hoạt động portfolio.

## Kiểm tra đã thực hiện

| Nội dung | Kết quả | Bằng chứng / giới hạn |
|---|---|---|
| Đủ chín nhóm bắt buộc, ID không trùng | Passed | Python đối chiếu SH-001…SH-009 trong register, analysis và hai ma trận; không có SH ngoài danh mục |
| BO tham chiếu có định nghĩa | Passed | BO xuất hiện trong hai tài liệu nhóm A đều có trong BUSINESS_OBJECTIVES.md; không tạo FR/SHR giả |
| Quy mô nhân sự | Passed qua review | Owner + E01 quản lý + E02/E03 bán hàng + E04 kho + E05 xử lý đơn = owner + năm nhân viên; SH-009 là vai trò owner kiêm, không tạo nhân viên thứ sáu |
| Application role khác business role | Passed qua review | Nêu mapping dự kiến xử lý đơn với Sales Staff giới hạn; chưa chốt role mới hoặc cấp quyền thật |
| Power/interest theo đúng quy tắc | Passed | Python kiểm điểm 1–5, cao từ 4; 2 Manage closely, 4 Keep informed, 2 Monitor, 1 Keep satisfied; từng dòng có căn cứ |
| RACI có cấu trúc hợp lệ | Passed | Python parse 23 dòng ACT và 8 dòng PRJ; ID liên tiếp; đúng số cột; đúng ký hiệu; mỗi dòng đúng một A/A-R và ít nhất một R/A-R |
| Trách nhiệm không mâu thuẫn với kiêm nhiệm | Passed qua review, chưa xác minh vận hành thật | Tách đề nghị/duyệt điều chỉnh; đề xuất/duyệt/thực hiện hoàn mock; công bố owner/Admin không độc lập; chỉ ra người thay và điểm dừng nếu thiếu người hợp lệ |
| Nhiều R có điểm bàn giao rõ | Passed qua review | ACT-004 theo kênh/người phụ trách; ACT-011 bàn giao vật lý khác ghi mốc; ACT-018 chuẩn bị số liệu khác đối chiếu/quyết định lệch |
| Không mở tích hợp/đội ngũ thật | Passed qua review | CAR/PAY không bị gán cam kết hợp đồng; mock/sandbox giữ nguyên; BA/TECH là góc nhìn làm portfolio, không phải nhân sự thật hoặc independent QA |
| File, metadata, link nội bộ và encoding | Passed | Kiểm file thực, ID tài liệu duy nhất, đọc UTF-8, kiểm link Markdown tới file tồn tại; Git diff check không lỗi |
| Mẫu credential phổ biến | Passed trong phạm vi kiểm tra | Không phát hiện mẫu GitHub token/private-key trong Markdown kiểm tra; không coi đây là chứng nhận bao phủ mọi dạng secret |
| Push nhóm A | Passed | 52bcca3, kiểm local/remote cùng SHA sau push |
| Push nhóm B | Passed | 5660d80, kiểm local/remote cùng SHA sau push |
| Xác nhận của stakeholder thật | Not Run | Không có người thật/phỏng vấn/hợp đồng; điểm số và phân công chưa xác nhận |
| Kiểm thử sản phẩm / Simulated UAT | Not Run | Chưa có ứng dụng, đây không phải phase thực thi UAT |

`A/R` là một ô đồng thời có A và R. Kiểm cú pháp không chứng minh người làm thực tế có đủ thời gian, kỹ năng hoặc quyền; những điều đó phải hỏi và refine sau. Reviewer trong lượt này là cùng người soạn với AI hỗ trợ, không phải đánh giá độc lập.

## Điều chỉnh qua review

Làm rõ diễn đạt về dữ liệu thanh toán để không tạo hiểu nhầm ứng dụng tự lưu thông tin thẻ. Giữ giới hạn cần dùng của từng nhóm; không tạo thêm NFR hoặc policy thẻ đã được chốt. Các nhãn thái độ và thời lượng trao đổi đều được ghi giả định, không viết transcript hoặc biên bản họp ngoài phạm vi.

## Kết luận và tồn đọng đúng phạm vi

**bước 01.02 đủ bốn đầu ra và review nội bộ.** Phase 1 chưa hoàn thành. bước 01.03 chưa bắt đầu; cần timeline/WBS/risk/assumptions-constraints/KPI/glossary/feasibility ở phần đó. Lịch ca, ủy quyền, hạn mức duyệt, nhu cầu khách, mức phù hợp vendor và mapping permission cần elicitation/thiết kế ở các phần sau; không âm thầm coi là dữ liệu thật.

Nhóm cập nhật review/tiến độ được commit và push riêng sau nhóm A/B. Tra commit chứa bản ghi bằng Git log và đối chiếu remote khi tiếp tục, tránh ghi mã tự tham chiếu vào chính file của commit đó.
