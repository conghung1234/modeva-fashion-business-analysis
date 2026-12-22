# Rà soát bước 02.04 — Khảo sát, quan sát và workshop

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-007 |
| Version / ngày soạn | 0.1 / 2026-12-19 |
| Phạm vi | Sáu đầu ra bước 02.04, nguồn bổ sung, trạng thái và điểm tiếp tục |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ; Python kiểm cấu trúc/số học |
| Trạng thái | Đủ đầu ra/review nội bộ bước 02.04; chưa catalogue bước 02.05, chưa đóng Phase 2 |

## Đầu vào, phạm vi và đầu ra

Đã đọc prompt bước 02.04 cùng phần Phase 2 trích dẫn, trạng thái root, sáu transcript, CFX/candidate/OQ và giới hạn Phase 1. Git đầu phiên sạch, HEAD local/remote cùng `42adc780d8a9c4e35acde3f232b8b165eba7322a`. Quyền hiện hành là công bố đầy đủ theo prompt và commit/push từng nhóm đã kiểm tra; không phục hồi giới hạn công bố đã bị thay thế.

| Đầu ra yêu cầu | Nội dung có thật | Giới hạn |
|---|---|---|
| [SURVEY_QUESTIONNAIRE.md](../02-requirement-elicitation/SURVEY_QUESTIONNAIRE.md) | 19 câu SQ-00…18, codebook, sàng lọc/rẽ nhánh, provenance, cách tạo và tái lập | Chưa phát hành; hỏi trải nghiệm mua thời trang nói chung; EXTERNAL_SITE là bên ngoài MODEVA |
| [survey-data.csv](../02-requirement-elicitation/survey-data.csv) | 80 dòng, 22 cột; 4 NO_CONSENT, 4 NO_RECENT_EXPERIENCE, 72 ELIGIBLE; mỗi kênh 24 | Không phải người thật/phản hồi thật/market share; mọi dòng có evidence_type Simulated |
| [SURVEY_RESULTS.md](../02-requirement-elicitation/SURVEY_RESULTS.md) | 11 SVF, phân phối/crosstab/median/missing/mẫu số có điều kiện và diễn giải | Chỉ thống kê fixture; không có kiểm định thị trường, actual KPI hoặc nhận định nhân quả |
| [OBSERVATION_NOTES.md](../02-requirement-elicitation/OBSERVATION_NOTES.md) | 7 walkthrough giấy: ca thường lệ, thiếu dữ liệu/bàn giao, chiếc cuối, hủy/đổi, giá, nhận lệch/quyền, đối soát | Không thực địa, UI, bấm giờ hoặc test phần mềm; tách diễn biến dựng và suy luận BA |
| [WORKSHOP_NOTES.md](../02-requirement-elicitation/WORKSHOP_NOTES.md) | 3 phiên role-play, 6 WSD Proposed, 5 ACT-W Planned; có lựa chọn, trade-off, giới hạn và follow-up | Không workshop người thật, biểu quyết, đồng thuận độc lập hoặc sign-off |
| [PAIN_POINT_ANALYSIS.md](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md) | 9 PP nối PB/BO, actor/mốc, nguồn, nguyên nhân ứng viên, tác động, phản ví dụ, hướng xử lý và kiểm tiếp | Chưa xác thực thực tế; “ảnh hưởng cao” không là MoSCoW hoặc tần suất đã đo |

Hiện vật hỗ trợ: [JSON tổng hợp](../02-requirement-elicitation/survey-summary.json), [pipeline](../../scripts/survey_pipeline.py), [checker tài liệu](../../scripts/check_documents.py), Source Map/OQ v0.4 và phần theo dõi sau MTG-001/003. Script chỉ phục vụ tạo/kiểm tài liệu, không là code ứng dụng hoặc tính năng hoàn thành.

## Kiểm tra đã chạy và kết quả

| Kiểm tra | Kết quả / bằng chứng |
|---|---|
| Sinh dữ liệu và báo cáo | Passed: `python -X utf8 scripts/survey_pipeline.py --write`, sau đó `--check`; seed 20261219/generator v1, đọc lại CSV rồi tính JSON/Markdown, tái lập đúng nội dung |
| Schema/sàng lọc | Passed: 80 ID duy nhất/liên tiếp; 22 trường không rỗng; enum, evidence flag, quota 24×3; không thu nội dung trải nghiệm sau từ chối hoặc không đủ điều kiện |
| Skip logic | Passed: ưu đãi chỉ người đã thử; hủy chỉ từ xa; đổi/trả chỉ đã nhận; khó khăn chỉ người yêu cầu; uncertainty chỉ ONLINE. N/A/NOT_ASKED/NO_ANSWER/NO_RECALL khác nhau, không điền 0 |
| Kiểm độc lập số đếm | Passed bằng Python đọc CSV riêng, không gọi hàm summarize: 48 dòng từ xa/17 yêu cầu hủy; 52 đã nhận/16 yêu cầu đổi trả; 31 thử ưu đãi; 25 ONLINE; 6 thiếu sau xác nhận; 17 chọn SIZE_INFO |
| Mẫu số và phản ví dụ | Passed qua đối chiếu: chi tiết ưu đãi N31, hủy N17, đổi/trả N16, ONLINE N25; giữ 50/72 stock NONE, 21/31 ưu đãi EASY, 9/16 đổi/trả NONE, 20/25 uncertainty NO. Không tính phần N/A là “không lỗi” |
| Coverage/mã | Passed bằng Python: đủ sáu file không rỗng, 19 SQ, 7 OBS, 3 WKS, 6 WSD, 9 PP liên tiếp; từng PP-i có PB-i/BO-i; bảng nguồn bổ sung bao phủ đủ 21 CND, không thêm candidate trùng |
| OQ | Passed bằng đọc trạng thái từng block: 7 Partially clarified — Proposed đúng OQ-001/003/004/006/007/010/013; 13 Open, 0 Closed. Bổ sung nguồn không tự thay tiêu chí đóng |
| Số học walkthrough | Passed: 40+70+45=155 giây công, +180=335 giây trôi qua; 8 đạt+1 lỗi+1 thiếu=10 dự kiến/9 thực có; 400.000−min(60.000,50.000)=350.000, mã khác ra 370.000; cộng phí ví dụ ra 375.000/395.000; COD 350.000−25.000=325.000đ |
| Độ đúng ý nghĩa | Review nội bộ: mọi thời gian/giá trị là input dựng; không suy thời gian chuẩn, thiếu tiền, doanh thu kế toán, hiệu quả BO hoặc policy phê duyệt từ phép tính đúng |
| Link/encoding/ID | Passed: `python -X utf8 scripts/check_documents.py` kiểm toàn repository, 52 Markdown và 27 business Document ID duy nhất; file/anchor nội bộ tồn tại, đọc UTF-8 và không có replacement character |
| Nội dung public/Git | Passed: kiểm mẫu secret phổ biến trong Markdown/CSV/JSON/Python và `git diff --check`; không thấy token/private key theo các pattern đã kiểm. Đây là kiểm tra giới hạn, không kiểm toán bảo mật đầy đủ |
| Build/test/UAT/pilot sản phẩm | **Not Run**: chưa có ứng dụng hoặc môi trường/người dùng kinh doanh thật; không gọi kiểm tài liệu là product test |

Các kiểm đếm coverage, OQ, CSV độc lập và số học được chạy trực tiếp bằng Python trong phiên; hai script lưu trong repository tái chạy được các kiểm tra dữ liệu/báo cáo và link/encoding/ID. Không gọi review cùng người soạn là independent QA.

## Coverage lũy kế Phase 2 — chưa đóng phase

| Loại đầu ra theo prompt gốc | Hiện vật / phần | Trạng thái |
|---|---|---|
| 1. Elicitation Plan | [Plan](../02-requirement-elicitation/ELICITATION_PLAN.md), bước 02.01 và tracking bổ sung | Đã soạn/review nội bộ |
| 2. Interview Questions | [Question bank](../02-requirement-elicitation/INTERVIEW_QUESTIONS.md), bước 02.01 | 12 câu chính × 6 vai trò, mô phỏng |
| 3. Interview Transcripts | INT-001…006 liên kết trong Plan, bước 02.02/03 | 6 bản/72 cặp hỏi–đáp mô phỏng |
| 4. Meeting Minutes | MTG-001…003 liên kết trong Plan, bước 02.02/03 | 3 biên bản; cập nhật action ghi sau tách riêng |
| 5. Customer Survey Questionnaire | Questionnaire bước 02.04 ở bảng trên | Đã soạn |
| 6. Simulated Survey Results | CSV + Results + JSON bước 02.04 | Đã tạo/tính/kiểm, không là thị trường thật |
| 7. Observation Notes | 7 OBS bước 02.04 | Đã soạn mô phỏng |
| 8. Workshop Notes | 3 WKS bước 02.04 | Đã soạn mô phỏng |
| 9. Requirements Catalogue | bước 02.05 | **Chưa thực hiện**; 21 CND không thay catalogue |
| 10. Pain Point Analysis | 9 PP bước 02.04 | Đã soạn, gắn PB/BO/nguồn |
| 11. Conflict Resolution | [5 CFX](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md), bước 02.03 | Phương án/khuyến nghị Proposed, không tự thành BRL |
| 12. Open Questions Log | [20 OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md), bước 02.02…04 | Còn 7 partial/13 Open, không giả đã đóng |

Đã có 11/12 loại hồ sơ, còn catalogue/phân loại/MoSCoW bước 02.05. Đây là coverage tài liệu, không phải % hoàn thành effort hoặc xác nhận vận hành. Các phần phỏng vấn/câu hỏi vẫn giữ đầy đủ theo chỉ dẫn công bố hiện hành.

## Kết luận và điểm tiếp tục

bước 02.04 đủ đầu ra và review nội bộ, không có blocker tài liệu để **đề xuất** bước 02.05 khi người dùng giao. Chưa có dữ liệu đo/đối chứng thật, TTL, quyền/hạn mức, eligibility ưu đãi/đổi trả và nguồn ảnh/size vẫn phải refine. Không đổi 28 ASM, 9 BO, quy mô nhân sự, gate Phase 8 hoặc baseline thành actual.

Nhóm A đã push [fcc63f2](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/fcc63f2c42204d91dc25e27a2cc95c87a4becf57), nhóm B đã push [0aa600c](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/0aa600cf2a50a8b49a76b60fabc178e9fd8822da); từng nhóm đã đối chiếu SHA local/remote. Nhóm C gồm review/index/tiến độ, commit riêng sau kiểm tra; mã cuối tra Git log/remote sau push để tránh tự tham chiếu. Dừng ở bước 02.04; chưa thực hiện bước 02.05 hoặc code sản phẩm.
