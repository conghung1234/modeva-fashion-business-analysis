# MODEVA — Simulated Survey Results

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-007 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 02.04 |
| Trạng thái | Phân tích dữ liệu tổng hợp, không khảo sát người thật hoặc kiểm chứng KPI |
| Revision | 0.1: sinh từ CSV bằng pipeline v1, seed 20261219 |

## Nguồn, mẫu và cách tính

Nguồn [CSV](survey-data.csv), [questionnaire/codebook](SURVEY_QUESTIONNAIRE.md), [summary JSON](survey-summary.json) và [script](../../scripts/survey_pipeline.py). Báo cáo được tính lại từ CSV, không ghi đè bằng số kỳ vọng. Có 80 dòng giả lập, 4 NO_CONSENT, 4 NO_RECENT_EXPERIENCE, **72 ELIGIBLE**.

Không có lời mời/phản hồi người thật; không tính response rate. Mẫu quota 24 dòng mỗi kênh là thiết kế bài tập, không đại diện thị trường hoặc kênh bán MODEVA. EXTERNAL_SITE là tình huống ở website/sàn bên ngoài, không tạo website MODEVA hiện tại. Tất cả số dưới đây chỉ mô tả fixture, không là kết quả khảo sát kinh doanh thật.

Tỷ lệ một chữ số thập phân, có thể không cộng đúng 100% do làm tròn. Bảng phân phối dùng mẫu số 72 trừ khi ghi khác; bảng có điều kiện giữ cả NO_RECALL trong mẫu số được hỏi, không đưa NOT_APPLICABLE vào. Với thang điểm chỉ tính median/nhóm thấp trên giá trị 1–5, báo rõ missing; không coi NO_ANSWER/NO_RECALL là điểm 0.

## Phân phối chính

<a id="svf-001"></a>
### SVF-001 — Kênh tham chiếu — quota thiết kế

| Giá trị | Số dòng | Tỷ lệ / 72 |
|---|---:|---:|
| EXTERNAL_SITE | 24 | 33.3% |
| SOCIAL | 24 | 33.3% |
| STORE | 24 | 33.3% |

<a id="svf-002"></a>
### SVF-002 — Trải nghiệm còn đúng biến thể — hồi tưởng giả lập

| Giá trị | Số dòng | Tỷ lệ / 72 |
|---|---:|---:|
| NONE | 50 | 69.4% |
| UNAVAILABLE_BEFORE_CONFIRM | 10 | 13.9% |
| NO_RECALL | 6 | 8.3% |
| UNAVAILABLE_AFTER_CONFIRM | 6 | 8.3% |

<a id="svf-003"></a>
### SVF-003 — Một ưu tiên chính — không phải MoSCoW

| Giá trị | Số dòng | Tỷ lệ / 72 |
|---|---:|---:|
| SIZE_INFO | 17 | 23.6% |
| STOCK_RELIABILITY | 15 | 20.8% |
| TOTAL_PRICE | 15 | 20.8% |
| ORDER_STATUS | 10 | 13.9% |
| QUICK_ENTRY | 7 | 9.7% |
| RETURN_CLARITY | 7 | 9.7% |
| NO_ANSWER | 1 | 1.4% |

<a id="svf-004"></a>
### SVF-004 — Mức quan trọng của hướng dẫn size

| Giá trị | Số dòng | Tỷ lệ / 72 |
|---|---:|---:|
| 4 | 25 | 34.7% |
| 5 | 23 | 31.9% |
| 3 | 14 | 19.4% |
| 1 | 5 | 6.9% |
| 2 | 3 | 4.2% |
| NO_ANSWER | 2 | 2.8% |

<a id="svf-005"></a>
### SVF-005 — Mức quan trọng của thông tin trạng thái

| Giá trị | Số dòng | Tỷ lệ / 72 |
|---|---:|---:|
| 5 | 22 | 30.6% |
| 3 | 20 | 27.8% |
| 4 | 20 | 27.8% |
| 2 | 5 | 6.9% |
| 1 | 3 | 4.2% |
| NO_ANSWER | 2 | 2.8% |

<a id="svf-006"></a>
### SVF-006 — Tình trạng nhận hàng tham chiếu

| Giá trị | Số dòng | Tỷ lệ / 72 |
|---|---:|---:|
| RECEIVED | 52 | 72.2% |
| PENDING | 9 | 12.5% |
| CANCELLED | 6 | 8.3% |
| NOT_RECEIVED | 5 | 6.9% |

<a id="svf-007"></a>
## SVF-007 — Đối chiếu tự tin size và độ rõ tổng tiền theo kênh

| Kênh | N nhóm | Chỉ số | N điểm 1–5 | Missing | Điểm 1–2 | Tỷ lệ thấp / N điểm | Median |
|---|---:|---|---:|---:|---:|---:|---:|
| STORE | 24 | size_confidence | 23 | 1 | 4 | 17.4% | 4 |
| STORE | 24 | price_clarity | 24 | 0 | 2 | 8.3% | 4.0 |
| SOCIAL | 24 | size_confidence | 23 | 1 | 10 | 43.5% | 3 |
| SOCIAL | 24 | price_clarity | 23 | 1 | 4 | 17.4% | 3 |
| EXTERNAL_SITE | 24 | size_confidence | 23 | 1 | 4 | 17.4% | 3 |
| EXTERNAL_SITE | 24 | price_clarity | 21 | 3 | 3 | 14.3% | 4 |

Chênh lệch giữa nhóm chịu ảnh hưởng trực tiếp trọng số đã chọn trong generator; không chứng minh kênh gây lỗi hoặc có khác biệt thị trường có ý nghĩa thống kê. Không gộp các thang đo thành một điểm hài lòng chung.

## Cơ sở lọc các bảng điều kiện

| Điều kiện | N được hỏi câu lọc | Số dòng thỏa điều kiện vào bảng chi tiết |
|---|---:|---:|
| SQ-09 thử ưu đãi = YES | 72 | 31 |
| SQ-12 yêu cầu hủy từ xa = YES | 48 | 17 |
| SQ-14 đã nhận và yêu cầu đổi/trả = YES | 52 | 16 |
| SQ-04 chọn ONLINE | 72 | 25 |

N của bảng kết quả hủy là số đã yêu cầu hủy, không phải mọi người mua từ xa; tương tự, N khó khăn đổi/trả không phải mọi người đã nhận hàng. Không dùng tỷ lệ trong bảng chi tiết làm tỷ lệ phát sinh hủy/đổi của toàn mẫu.

<a id="svf-008"></a>
## SVF-008 — Điều kiện ưu đãi — chỉ người thử ưu đãi

Mẫu số được hỏi: **31**; phần không áp dụng = 41/72, không tính là không gặp lỗi.

| Giá trị | Số dòng | Tỷ lệ / 31 |
|---|---:|---:|
| EASY | 21 | 67.7% |
| NO_RECALL | 1 | 3.2% |
| UNCLEAR | 9 | 29.0% |

<a id="svf-009"></a>
## SVF-009 — Kết quả yêu cầu hủy — chỉ nhóm đã yêu cầu từ xa

Mẫu số được hỏi: **17**; phần không áp dụng = 55/72, không tính là không gặp lỗi.

| Giá trị | Số dòng | Tỷ lệ / 17 |
|---|---:|---:|
| CANCELLED_CONFIRMED | 6 | 35.3% |
| NOT_STOPPED | 4 | 23.5% |
| NO_RECALL | 2 | 11.8% |
| PENDING_UNKNOWN | 5 | 29.4% |

<a id="svf-010"></a>
## SVF-010 — Khó khăn đổi/trả — chỉ nhóm đã nhận và yêu cầu đổi/trả

Mẫu số được hỏi: **16**; phần không áp dụng = 56/72, không tính là không gặp lỗi.

| Giá trị | Số dòng | Tỷ lệ / 16 |
|---|---:|---:|
| NONE | 9 | 56.2% |
| POLICY_UNCLEAR | 4 | 25.0% |
| SIZE_UNAVAILABLE | 3 | 18.8% |

<a id="svf-011"></a>
## SVF-011 — Payment chưa rõ — chỉ nhóm chọn ONLINE

Mẫu số được hỏi: **25**; phần không áp dụng = 47/72, không tính là không gặp lỗi.

| Giá trị | Số dòng | Tỷ lệ / 25 |
|---|---:|---:|
| NO | 20 | 80.0% |
| NO_RECALL | 1 | 4.0% |
| YES | 4 | 16.0% |

## Diễn giải trong phạm vi bài tập

- Chủ đề đứng đầu theo số dòng fixture là **SIZE_INFO: 17/72 (23.6%)**. Đây là kết quả của mẫu được sinh, không tự biến thành Must Have hoặc chứng minh khách thị trường ưu tiên tương tự.
- Trong mẫu có 6/72 chọn được nhận mua rồi báo thiếu và 10/72 biết thiếu trước xác nhận. Hai hiện tượng khác nhau; không cộng rồi gọi là tỷ lệ hủy hoặc KPI-001 của MODEVA.
- Có 60/72 note tổng hợp từ mẫu câu; không trích như lời người thật, không coi việc lặp cùng note là nhiều chứng cứ độc lập.
- Các tình huống thuận lợi/NONE/EASY cũng được giữ lại; không xóa để mọi dòng đều ủng hộ pain point. Các phân phối không chứng minh CFX đã được đồng ý hoặc policy TTL/đổi-trả nên là giá trị cụ thể.
- Cần kiểm chéo nội bộ với [nguồn phỏng vấn](interviews/INT-006.md), ghi chú quan sát và phân tích pain point khi các tài liệu cùng phần hoàn tất. Tất cả cùng tác giả mô phỏng, không phải triangulation độc lập ngoài đời.

## Giới hạn và việc tiếp theo

Mẫu nhỏ, quota nhân tạo, trọng số có chủ ý, case tham chiếu gồm chưa mua thành công và có hồi tưởng/missing. Không có phân bố dân số, response rate, confidence interval, p-value hoặc quan hệ nhân quả. Dữ liệu không dùng để xác minh ASM về 400 yêu cầu, 4%/8% lỗi, 12 phút hay lợi ích tài chính; không đánh dấu BO đã đạt. Nhóm có điều kiện có thể rất ít dòng nên luôn đọc N trước tỷ lệ.

bước 02.05 sẽ dùng các chủ đề và giới hạn như một nguồn mô phỏng để phân loại catalogue có giá trị/lý do, không chỉ đếm phiếu cao nhất. bước 02.04 không tự làm MoSCoW cuối, BR/FR baseline hoặc kiểm thử phần mềm. Actual KPI kinh doanh vẫn Chưa đo; test/build/UAT/pilot sản phẩm Not Run.
