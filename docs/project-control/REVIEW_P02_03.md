# Rà soát bước 02.03 — Nguồn còn lại và giải quyết xung đột

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-006 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phạm vi | INT-004…006, MTG-002/003, năm conflict và cập nhật nguồn/OQ |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ và kiểm tra cấu trúc bằng Python |
| Trạng thái | Hoàn thành đầu ra bước 02.03; Phase 2 chưa hoàn thành, bước 02.04 chưa bắt đầu |

## Đầu vào và đầu ra

Đầu phiên Git sạch, local/remote cùng 7fe43bd. Đã đọc prompt bước 02.03, question bank còn lại, nguồn bước 02.02, candidate/OQ và các giới hạn Phase 1. Người dùng yêu cầu giữ đủ nội dung theo prompt ban đầu và commit/push từng nhóm; chỉ dẫn công bố hiện hành không thay đổi.

| Hiện vật | Đầu ra đã có | Giới hạn evidence |
|---|---|---|
| [INT-004](../02-requirement-elicitation/interviews/INT-004.md) | Kho/SH-004: 12 câu chính + 12 đoạn trả lời, ghi chú BA, nguồn CND/OQ | Hàng/chứng từ và cách làm là mô phỏng, không phải kiểm kê thật |
| [INT-005](../02-requirement-elicitation/interviews/INT-005.md) | Xử lý đơn/SH-005: 12 cặp hỏi–đáp và ghi chú tách biệt | Không có giao dịch tiền/carrier thật hoặc SLA được xác nhận |
| [INT-006](../02-requirement-elicitation/interviews/INT-006.md) | Khách/SH-006: 12 cặp hỏi–đáp có ngữ cảnh và ngoại lệ | Một nhân vật giả định, không phải khảo sát đại diện người mua |
| [Nguồn câu trả lời](../02-requirement-elicitation/interviews/RESPONSES_P02_03.json) | 36 bản ghi chỉnh sửa được; question ID, câu trả lời, BA note, CND/OQ tách field | JSON là nguồn authoring, không phải dữ liệu API hoặc hồ sơ khách thật |
| [MTG-002](../02-requirement-elicitation/meetings/MTG-002.md), [MTG-003](../02-requirement-elicitation/meetings/MTG-003.md) | Hai biên bản bổ sung: tổng 10 quyết định đề xuất và 7 action Planned mới | Không có người thật tham gia hoặc chữ ký; quyết định thuộc mô hình phân tích |
| [Conflict Resolution](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md) | Đủ năm CFX; mỗi trường hợp có ≥3 phương án, ưu/nhược, hướng chọn, lý do, tác động và follow-up | Recommended — Simulated, không phải business rules được phê duyệt/triển khai |
| [Candidate Source Map](../02-requirement-elicitation/CANDIDATE_SOURCE_MAP.md) | 21 CND Draft/Unprioritized; thêm nhận/kiểm kê, cảnh báo tồn và tranh lệch giao; giữ ID cũ, bổ sung nguồn | Chưa là catalogue BR/FR và chưa gán MoSCoW baseline |
| [Open Questions Log](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) | 20 mục: 13 Open, 7 Partially clarified — Proposed, 0 Closed | Chưa đủ TTL/hạn mức/matrix/policy hoặc dữ liệu đo để đóng |

MTG-001 giữ nội dung gốc và bổ sung bảng theo dõi ACT-M01…03 hoàn thành đầu ra mô phỏng ở bước 02.03; ACT-M04/05 vẫn Planned. Không viết lại lời họp gốc như thể đã biết quyết định tương lai.

## Kiểm tra đã thực hiện

| Tiêu chí | Kết quả / bằng chứng |
|---|---|
| Coverage nguồn | Passed: tổng sáu transcript, mỗi vai trò 12 cặp hỏi–đáp; 72 question ID đúng nguyên văn question bank, không nhân probes thành câu chính |
| Phân biệt phát biểu và suy luận | Passed qua review: đoạn trả lời mô phỏng khác BA note; recommendations CFX nằm riêng, không sửa lời cũ thành Approved |
| Nội dung sát bối cảnh | Passed trong phạm vi mô phỏng: SKU cuối quầy/online, nhận thiếu/sai size, hàng trả chờ kiểm, payment muộn/lặp, hủy Shipping và khách cần lựa chọn; không thêm nhân viên marketing, đa kho, tiền thật hoặc offline scope ngầm |
| Năm xung đột | Passed: CFX-001…005 liên tiếp; mỗi khối có các phương án, trade-off, quyết định đề xuất/lý do, nguồn/BO/CND/OQ, ví dụ và bước đặc tả sau |
| Số học fixture | Passed: 400.000 × 15% = 60.000, cap 50.000 → 350.000; mã 30.000 → 370.000; 320.000 là kết quả cộng hai mã không được khuyến nghị trong ví dụ core. Đây chỉ là tính minh họa, không test tính năng |
| Biên bản/ID | Passed: ba MTG đủ mục tiêu/nguồn/quyết định/action; tổng MD-001…016 và action gốc ACT-M01…12 không trùng; bảng theo dõi không tạo action mới giả |
| Truy xuất | Passed bằng Python: liên kết hai chiều mọi đoạn ANS → CND/OQ và bảng nguồn → đúng ANS; các anchor ANS/CND/OQ/CFX có thật |
| Trạng thái | Passed: 21 candidate vẫn Draft/Unprioritized; OQ-001/003/004/006/007/010/013 chuyển rõ một phần, không Closed; các biện pháp thiết kế/test vẫn Planned |
| Nhất quán baseline | Passed: không thay BO/ASM định lượng hoặc số người; chưa khẳng định ROI/KPI, thời hạn đổi, hạn mức hoàn hoặc TTL đã được xác nhận |
| File/link/encoding | Passed: Markdown/JSON đọc được, các link nội bộ và anchor trỏ đúng file/đoạn; không có đường dẫn máy riêng hoặc bản sao cũ trong tài liệu public |
| Git và nội dung xuất bản | Nhóm A/B đã push và xác minh local/remote sau mỗi nhóm; diff check đạt; không thấy mẫu credential phổ biến trong tài liệu kiểm tra |
| Build/test/UAT/pilot | Not Run: chưa có ứng dụng, giao dịch thật, khách hàng thật hoặc kiểm thử phần mềm ở phần này |

Review cùng người soạn không phải independent QA. Sáu nguồn mô phỏng cùng mô hình authoring không tạo xác nhận thị trường độc lập. Các chỉ tiêu 400 yêu cầu/tháng, tỷ lệ lỗi, thời gian/chi phí và lợi ích của Phase 1 vẫn là giả định chưa kiểm chứng.

## Kết luận và điểm tiếp tục

bước 02.03 đủ đầu ra: tổng ≥6 transcript và ≥3 biên bản, năm conflict được xử lý ở mức khuyến nghị có lý do. Chưa đủ đóng Phase 2 vì survey/observation/workshop/pain point bước 02.04 và catalogue/MoSCoW bước 02.05 chưa làm. Phase 8 chưa thực hiện nên chưa code.

Nhóm A nguồn/sourcemap đã push d504590; nhóm B conflict/meetings/trạng thái đã push 6eb69f0. Nhóm review/README/tiến độ này được commit riêng; mã chứa chính file tra qua Git log/remote, tránh mã tự tham chiếu. Chỉ mở bước 02.04 khi người dùng yêu cầu.
