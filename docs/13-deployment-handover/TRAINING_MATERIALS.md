# Đào tạo và bài thực hành theo vai

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-255 |
| Loại | Kế hoạch/lab mô phỏng; chưa lớp học hoặc nghiệm thu thật |

Chuẩn bị clone test sở hữu riêng, đúng release và credentials cấp riêng cho mỗi vai; không thực hành mutation lên300đơn người dùng đang trình bày. Người hướng dẫn kiểm health/config, đọc giới hạn mock và chuẩn bị case/rules có nguồn. Thời lượng dưới là agenda đề xuất, không actual attendance hoặc kết quả đào tạo đã đạt.

| Vai / thời lượng đề xuất | Bài thực hành | Tiêu chí quan sát |
|---|---|---|
| Guest,15phút | Chọn SKU/size/màu, giỏ, delivery nhập tay, quote/consent Pending; mất phản hồi | Không giữ hàng ở add/quote, dùng cùng intent để tra, không lộ own account book |
| Customer,20phút | Hồ sơ/sổ địa chỉ, chọn/sửa bản sao, đổi địa chỉ báo giá lại, xem đơn own | Profile mới không rewrite order; không xem đơn khác; hiểu Pending/unknown/money |
| Sales,25phút | Request/assignment, rà trước T01/T02, investigation, chuyển việc thiếu nguồn | Không confirm ngoài scope hoặc tự conclude/thu tiền/giao |
| Warehouse,25phút | Receipt expected/received/good/H; count→adjustment đề nghị; pack/handoff; return receive | Không sửa balance/duyệt tiền; pack khác issue; nguồn independent và version |
| Store Manager,30phút | Delegated C, adjust approve, dispute conclude, COD gross/net, completion, refund checker/report | Đúng nguồn/quyền/personKey; không dùng Admin thay business; null/incomplete không0 |
| Admin,20phút | Provision/lock/grants, thu hồi trên phiên đang mở, kiểm technical purpose | Current permission có hiệu lực; không cấp kinh doanh qua client flags |
| Technical operator,30phút | Preflight, image/TLS, quiesced backup→restore DB mới, compare report, restart/outage | Không đưa secrets lên Git; không overwrite; literal URL/status và timings có receipt |

Mỗi lab ghi Given/dataset/release/actor, bước thật, expected, actual, evidence/request ID, kết quả Passed/Failed/Blocked/Not Run và người quan sát. Người tham gia giải thích lại ba phân biệt: request chưa outcome; source receipt chưa posting; giao hàng chưa thu tiền/Completed. Nếu chỉ xem screenshot/video, không đánh dấu thao tác thực Passed.

Bài phản ví dụ bắt buộc: sửa địa chỉ sau consent; thu hồi quyền khi màn đang mở; chọn SKU cuối; source unknown; refund maker/checker cùng personKey; report thiếu coverage. Tận dụng TC có binding trong TEST_CASES thay vì tạo success toast giả. Không tự sửa data expected để bài chạy qua.

Kết thúc buổi, đối chiếu việc chưa hiểu/bug/requirement gap, ghi quyết định và follow-up owner. Business acceptance dùng [UAT template](UAT_SIGNOFF_TEMPLATE.md), không thay bởi điểm đào tạo hoặc SimulatedUAT của cùng người triển khai.
