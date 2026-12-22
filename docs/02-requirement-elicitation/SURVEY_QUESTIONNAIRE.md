# MODEVA — Customer Survey Questionnaire (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-006 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 02.04 |
| Survey ID | SURVEY-001 |
| Trạng thái | Thiết kế và bộ trả lời tổng hợp bằng script; không phát hành khảo sát hoặc tiếp xúc người thật |
| Revision | 0.1: câu hỏi, codebook, skip logic và cơ sở tạo mẫu |

## Mục tiêu và đối tượng tham chiếu

Làm rõ thông tin cần trước khi chọn size/chốt giá, cách hiểu lời hứa hàng/trạng thái và khó khăn hậu mãi. Đây là **khảo sát mô phỏng về trải nghiệm mua thời trang nói chung**, không hỏi người dùng về website MODEVA đã hoạt động: MODEVA chưa có website. Một bản ghi tham chiếu **một lần chọn/đặt mua gần nhất trong 90 ngày giả định**, gồm trường hợp chưa mua thành công. Không thu danh tính, liên hệ, tuổi, IP, vị trí hoặc thời điểm gửi thật.

Input thiết kế từ [PB/BO](../01-project-initiation/PROBLEM_STATEMENT.md), [nguồn khách](interviews/INT-006.md), [năm CFX](REQUIREMENT_CONFLICT_RESOLUTION.md) và OQ. Người soạn cũng tạo dữ liệu nên các nguồn không độc lập; số liệu chỉ dùng học cách xử lý dữ liệu, đặt câu hỏi và kiểm phạm vi yêu cầu. Không suy ra tỷ lệ lỗi thị trường, mức hài lòng thật hoặc actual KPI MODEVA.

## Lời mở đầu nếu áp dụng cho người thật

“Khảo sát tìm hiểu trải nghiệm chọn/mua quần áo. Bạn có thể không trả lời hoặc dừng bất cứ lúc nào. Không cần cung cấp tên, số điện thoại, mã đơn, ảnh thanh toán hoặc thông tin thẻ. Hãy chọn một lần chọn/đặt mua gần nhất làm tình huống tham chiếu; nếu không nhớ, chọn không nhớ thay vì đoán.” Trong portfolio đây chỉ là mẫu lời giới thiệu, không có người thật được mời hay đồng ý.

## Câu hỏi và logic rẽ nhánh

Mỗi câu là một trường đơn lựa chọn, trừ SQ-18 là ghi chú tự do tùy chọn. Thang 1–5 tăng theo độ tự tin/rõ ràng/quan trọng, không dùng chung ý nghĩa cho mọi câu. `NO_ANSWER` = chọn không trả lời; `NO_RECALL` = không nhớ; `NOT_APPLICABLE` = điều kiện không áp dụng; `NOT_ASKED` = chưa tới câu do sàng lọc. Không mã hóa các trạng thái này thành 0 hoặc 3.

| ID / cột CSV | Câu hỏi | Lựa chọn / rẽ nhánh | PB / BO liên quan |
|---|---|---|---|
| SQ-00 / consent | Bạn có muốn tham gia phần câu hỏi này không? | YES/NO. NO: kết thúc, các câu sau NOT_ASKED | Điều kiện dữ liệu, không đo BO |
| SQ-01 / recent_shopping | Trong 90 ngày gần đây, bạn có lần chọn/đặt mua quần áo nào, kể cả chưa mua được, để làm tình huống tham chiếu không? | YES/NO. Chỉ hỏi nếu consent YES; NO: kết thúc | Nguồn/cỡ mẫu, không tự xác nhận ASM-B04 |
| SQ-02 / reference_channel | Lần tham chiếu gần nhất của bạn diễn ra chủ yếu qua kênh nào? | STORE: tại cửa hàng; SOCIAL: tin nhắn/mạng xã hội; EXTERNAL_SITE: website/sàn bên ngoài MODEVA | PB-003 / BO-003 |
| SQ-03 / receipt_state | Đến thời điểm tham chiếu, tình trạng nhận hàng của lần đó là gì? | RECEIVED, NOT_RECEIVED, CANCELLED, PENDING. Cơ sở rẽ nhánh, không phải state machine hệ thống | PB-004/008 / BO-004/008 |
| SQ-04 / payment_method | Cách thanh toán đã dùng hoặc dự định dùng cho lần đó là gì? | CASH, COD, ONLINE. Không có giao dịch thật trong bộ mẫu | PB-004 / BO-004 |
| SQ-05 / size_confidence | Khi chọn size, bạn tự tin tới mức nào với thông tin đã có? | 1 rất thiếu tự tin…5 rất tự tin; NO_RECALL, NO_ANSWER | PB-001/002 / BO-001/002 |
| SQ-06 / stock_experience | Với đúng mẫu/màu/size cần mua, tình huống nào gần nhất với lần đó? | NONE: không gặp thiếu; UNAVAILABLE_BEFORE_CONFIRM: biết thiếu trước xác nhận; UNAVAILABLE_AFTER_CONFIRM: được nhận mua rồi báo thiếu; NO_RECALL | PB-001 / BO-001; đây là hồi tưởng, không mẫu số KPI |
| SQ-07 / size_guide_importance | Thông tin số đo/cách chọn size phù hợp đúng mẫu quan trọng thế nào đối với bạn? | 1 không quan trọng…5 rất quan trọng; NO_ANSWER | PB-001/002 / BO-001/002 |
| SQ-08 / price_clarity | Trước khi đồng ý mua, bạn thấy tổng tiền hàng/giảm/phí rõ tới mức nào? | 1 rất không rõ…5 rất rõ; NO_RECALL, NO_ANSWER | PB-007 / BO-007 |
| SQ-09 / promotion_used | Lần đó bạn có áp dụng hoặc thử dùng một ưu đãi/mã giảm không? | YES/NO | PB-007 / BO-007 |
| SQ-10 / promotion_understanding | Bạn hiểu điều kiện ưu đãi đã thử như thế nào? | Chỉ SQ-09 YES: EASY/UNCLEAR/NO_RECALL. NO: NOT_APPLICABLE | PB-007 / BO-007 |
| SQ-11 / status_importance | Việc biết yêu cầu mua đã được nhận/chờ gì/đã gửi quan trọng thế nào với bạn? | 1 không quan trọng…5 rất quan trọng; NO_ANSWER. Là ý kiến, không đánh giá tracking đã có | PB-004 / BO-004 |
| SQ-12 / cancel_requested | Với lần tham chiếu qua kênh từ xa, bạn có yêu cầu hủy sau khi đặt không? | SOCIAL/EXTERNAL_SITE: YES/NO. STORE: NOT_APPLICABLE; không suy khách quầy không bao giờ có nhu cầu hủy | PB-004/008 / BO-004/008 |
| SQ-13 / cancel_outcome | Kết quả gần nhất của yêu cầu hủy đó là gì? | Nếu SQ-12 YES: CANCELLED_CONFIRMED, NOT_STOPPED, PENDING_UNKNOWN, NO_RECALL. Còn lại NOT_APPLICABLE | PB-004/008 / BO-004/008 |
| SQ-14 / return_requested | Nếu đã nhận hàng, bạn có đề nghị đổi/trả cho lần đó không? | SQ-03 RECEIVED: YES/NO; còn lại NOT_APPLICABLE | PB-008 / BO-008 |
| SQ-15 / return_difficulty | Nếu đã đề nghị đổi/trả, điều nào mô tả khó khăn chính của bạn? | SQ-14 YES: NONE, SIZE_UNAVAILABLE, POLICY_UNCLEAR, WAITING_OUTCOME, NO_RECALL. Còn lại NOT_APPLICABLE | PB-001/008 / BO-001/008 |
| SQ-16 / payment_uncertainty | Nếu chọn trả online, bạn có gặp lúc chưa rõ tiền đã được ghi nhận nhưng đơn đã xong hay chưa không? | SQ-04 ONLINE: YES/NO/NO_RECALL; còn lại NOT_APPLICABLE. Không yêu cầu ảnh/số tiền/tài khoản | PB-004/009 / BO-004/009 |
| SQ-17 / top_priority | Nếu chỉ chọn một điều giúp bạn quyết định/mua dễ hơn, bạn ưu tiên điều nào? | SIZE_INFO, STOCK_RELIABILITY, TOTAL_PRICE, ORDER_STATUS, RETURN_CLARITY, QUICK_ENTRY; NO_ANSWER. Không phải xếp hạng MoSCoW | Liên kết theo nhóm PB/BO, không tự quyết requirement |
| SQ-18 / improvement_note | Bạn muốn bổ sung điều gì về lần tham chiếu, không gồm thông tin nhận dạng? | Tùy chọn; NO_ANSWER nếu bỏ. Trong dữ liệu tổng hợp mọi note bắt đầu SIM_NOTE và được tạo từ mẫu câu công khai | Nguồn định tính giả lập, không trích như lời người thật |

## Cột provenance và điều kiện hợp lệ

`respondent_id` = SYN-001…080, mã dòng giả định, không phải Customer ID; `evidence_type` luôn Simulated. `eligibility` suy từ SQ-00/01: ELIGIBLE, NO_CONSENT, NO_RECENT_EXPERIENCE. Mọi dòng không đủ điều kiện giữ trong CSV để kiểm sàng lọc nhưng không vào phân tích nội dung; các cột không được hỏi phải NOT_ASKED. Dòng không consent không có câu trả lời về trải nghiệm, kể cả ghi chú.

Không ép câu tùy chọn thành đã trả lời. Giá trị số trong CSV là chuỗi 1…5, không coi NO_RECALL/NO_ANSWER là điểm 0. Mỗi record chỉ có một kênh tham chiếu và một ưu tiên chính. Nếu hủy đã xác nhận thì receipt_state CANCELLED, không có đổi/trả của cùng tình huống; hủy đang chờ thì PENDING. Người từng có hai tình huống khác nhau không được trộn vào cùng dòng để đếm thuận ý.

## Cách tạo mẫu và nguồn giả định

1. Tạo **80 dòng tổng hợp**: bốn NO_CONSENT, bốn đồng ý nhưng không có trải nghiệm 90 ngày, 72 ELIGIBLE. Đây là số thiết kế cho bài tập, không phải 80 lời mời/response rate thật.
2. Phân quota **24 STORE, 24 SOCIAL, 24 EXTERNAL_SITE** trong 72 dòng hợp lệ để đủ nhóm so sánh; không dùng tỷ lệ 60/40 giả định vận hành MODEVA hoặc coi đây là thị phần. Trộn thứ tự nhóm bằng seed cố định 20261219, generator v1.
3. Chọn giá trị bằng phân phối rời rạc công khai trong script: giả lập nhóm STORE có xu hướng tự tin chọn size hơn, nhưng vẫn có người chưa rõ; cả SOCIAL và EXTERNAL_SITE đều có trường hợp thuận lợi và khó. Đây là tham số người soạn, không fit dữ liệu thị trường hoặc cố tái tạo target BO.
4. Sinh theo thứ tự phụ thuộc (kênh → yêu cầu hủy → kết quả/receipt → đổi/trả, payment → payment uncertainty); dùng skip logic để tránh người chưa nhận hàng lại có kiểm nhận trả. Note lấy từ các mẫu theo chủ đề, không phải lời khách thật.
5. Có NO_RECALL/NO_ANSWER và NOT_APPLICABLE rõ; giữ mọi dòng, không đổi seed/lọc phản hồi chỉ để số ủng hộ phương án CFX cao hơn. Chi tiết trọng số/skip ở [script nguồn](../../scripts/survey_pipeline.py); [kết quả](SURVEY_RESULTS.md) đọc từ CSV đã tạo, không viết số đếm bằng tay.

Nhãn trải nghiệm thuận/lỗi không phải bằng chứng MODEVA đã vận hành hoặc có tỷ lệ lỗi tương ứng. Kênh EXTERNAL_SITE là kinh nghiệm giả định ở nơi khác, không tạo website AS-IS cho MODEVA. Đây là tổng hợp trong máy, không chọn mẫu ngẫu nhiên từ dân số: không tính khoảng tin cậy, p-value, response rate, tăng trưởng hoặc kết luận nhân quả/thị trường.

## Tái lập và kiểm dữ liệu

Chạy `python scripts/survey_pipeline.py --write` từ thư mục gốc để tạo CSV/JSON/Results. Chạy `python scripts/survey_pipeline.py --check` để kiểm schema, ID, eligibility, enum, rẽ nhánh và sự đồng bộ số liệu. Script chỉ tạo/kiểm tài liệu dữ liệu, không là ứng dụng trước gate Phase 8. Không đổi input thủ công rồi báo vẫn là bản seed ban đầu; khi thay logic phải tăng version và tái sinh, review lại nguồn liên quan.

Thông tin giúp thiết kế catalogue sau này; không bắt đầu bước 02.05, không tự chuyển candidate sang Approved hoặc đóng OQ về policy chỉ từ bảng khảo sát này.
