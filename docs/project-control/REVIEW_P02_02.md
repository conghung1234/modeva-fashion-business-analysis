# Rà soát bước 02.02 — Nguồn elicitation đầu tiên

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-005 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phạm vi | Ba bản ghi mô phỏng đầu, một biên bản, nhu cầu nguồn và vấn đề mở |
| Loại | Review cùng người soạn có AI hỗ trợ và kiểm tra liên kết bằng Python |
| Trạng thái | Hoàn thành phần bước 02.02; Phase 2 chưa hoàn thành |

## Chỉ dẫn và khôi phục công bố

Đầu phiên bước 02.02 Git sạch và local/remote cùng 7f0e4e1. Chỉ dẫn hiện hành là DEC-027: trở lại prompt ban đầu, công bố đầy đủ câu hỏi, bản ghi mô phỏng và tài liệu nghiệp vụ liên quan. Đã khôi phục bằng commit mới, không reset/rewrite/force-push. Những quyết định giữ riêng trước đây là lịch sử, không còn áp dụng cho nội dung dự án đã được cho phép công bố.

## Đầu ra được review

| Hiện vật | Nội dung thực tế | Giới hạn |
|---|---|---|
| [INT-001](../02-requirement-elicitation/interviews/INT-001.md) | Chủ shop/SH-001: 12 câu hỏi, 12 đoạn trả lời, ghi chú BA riêng | Nhân vật giả định, không ghi âm hoặc ngân sách được duyệt |
| [INT-002](../02-requirement-elicitation/interviews/INT-002.md) | Quản lý/SH-002: 12 câu hỏi, 12 đoạn trả lời, ghi chú BA riêng | Chưa có ca làm thật hoặc xác nhận quyền/ủy quyền |
| [INT-003](../02-requirement-elicitation/interviews/INT-003.md) | Bán hàng/SH-003: 12 câu hỏi, 12 đoạn trả lời, ghi chú BA riêng | REP-E03 chưa có phát biểu bổ sung, không giả đã quan sát cả hai ca |
| [MTG-001](../02-requirement-elicitation/meetings/MTG-001.md) | Sáu quyết định làm việc mô phỏng, năm action Planned, khác biệt quan điểm và scope dừng | Không có họp thật, chữ ký hay sign-off; chưa giải quyết đủ năm conflict của bước 02.03 |
| [Candidate Source Map](../02-requirement-elicitation/CANDIDATE_SOURCE_MAP.md) | 18 CND có tên/mô tả/nguồn/SH/value/BO/phụ thuộc; status/priority/type/evidence ghi chung áp dụng từng dòng | Draft, Unprioritized, không phải 18 BR/FR hoặc catalogue đã baseline |
| [Open Questions Log](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) | 18 OQ Open có nguồn, ảnh hưởng, vai trò theo dõi, mốc và tiêu chí đóng | Không có deadline/người chịu trách nhiệm thật hoặc kết luận xác nhận ngoài đời |

## Kiểm tra đã thực hiện

| Tiêu chí | Kết quả / bằng chứng |
|---|---|
| Đầu vào | bước 02.01 đủ Plan và 72 câu hỏi; khôi phục đường dẫn repository và quyền công bố mới nhất |
| Đủ nội dung mỗi vai trò | Passed: mỗi bản có 12 cặp câu hỏi/trả lời, nằm khoảng 10–15; các câu hỏi đúng nguồn OWN/MGR/SAL trong question bank |
| Phân biệt dữ liệu và suy luận | Passed qua review: từng đoạn trả lời ghi phát biểu mô phỏng, ghi chú BA tách riêng; câu trả lời có ví dụ, actor/điều kiện và giới hạn, không chỉ đồng ý với câu hỏi |
| Chất lượng nguồn | Passed trong phạm vi mô phỏng: không tự tạo sổ thật, số đo, giá vendor, thời gian họp thực hoặc nhân sự mới; ASM-B04…13 vẫn chưa kiểm chứng |
| Truy xuất hai chiều | Passed bằng Python: đoạn trả lời → CND/OQ và bản tổng hợp → đúng đoạn nguồn khớp; anchor ANS/CND/OQ tồn tại |
| Metadata/ID và trạng thái | Passed: ba INT, 36 ANS, 18 CND, 18 OQ, sáu MD và năm action không trùng trong namespace; Draft/Open/Planned chưa đổi thành Approved/Closed |
| Tính nhất quán | Passed qua review: core khác full scope, không chốt TTL/ủy quyền/hạn mức/đổi trả/công thức thiếu nguồn; không mở offline/production hoặc thay target BO |
| File/đường dẫn | Passed: Markdown UTF-8, link/anchor nội bộ mở tới file/đoạn tồn tại; không có đường dẫn bản sao hoặc thư mục riêng trong hiện vật công khai |
| Kiểm credential và Git | Không phát hiện mẫu token/private-key phổ biến trong tài liệu kiểm; diff check đạt; từng nhóm đã push và đối chiếu local/remote |
| Thực thi sản phẩm | Not Run: không có code/build/test ứng dụng/UAT/pilot ở phần này |

Kiểm tra file/link và dữ liệu mô phỏng không chứng minh khách hàng thật đồng ý. Nguồn do người soạn xây dựng là một mô hình học tập, không phải các nguồn độc lập xác nhận kết quả thị trường. Candidate/OQ có thể thay đổi sau bước 02.03/04; không viết ngược quyết định tương lai vào các bản ghi hiện tại.

## Git và điểm dừng

Nhóm khôi phục 18f312c; nhóm nguồn eb766de; nhóm biên bản/truy xuất 36eca6c đã push thành công, local/remote cùng SHA sau từng nhóm. Review và trạng thái cuối được commit riêng; mã chứa bản ghi này tra bằng Git log/remote, không nhúng mã tự tham chiếu.

bước 02.02 đã đủ đầu ra. **Chưa bắt đầu bước 02.03**, chưa có INT-004/005/006, MTG-002/003 hoặc bản giải quyết đủ năm conflict. Phần tiếp theo lấy nguồn kho, xử lý đơn và khách, sau đó cập nhật OQ/candidate có revision; chỉ thực hiện khi người dùng yêu cầu.
