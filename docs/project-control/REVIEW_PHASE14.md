# Review GitHub Portfolio

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-064 |
| Nguồn | MASTER_PROMPT Phase14; yêu cầu làm Phase14 trước rồi dừng |

Tự review có AI hỗ trợ, không reviewer độc lập. Phase14 chỉ trình bày repository và truy nguyên hiện vật; không sửa giao diện, cấu hình tài khoản hoặc DB online, không thực hiện Phase15–17.

| Phản ví dụ | Consumer / kiểm thực | Disposition |
|---|---|---|
| Đổi tên/move cây thư mục làm gãy18nghìnlinks | Script check_documents đối chiếu đường dẫn, repository-map giải thích canonical paths | Giữ paths, tên remote và Render link hiện hành |
| README biến thành nhật ký commit dài khó đọc | Hai README26anchor chung,12đường dẫn BA +website; chi tiết tách4docs portfolio | Bỏ lịch sử dài khỏi entry point, giữ trong Git và case study cũ |
| Foundation home chỉ có2fixture bị gọi dataset160 | Đã xem ảnh thật; chọn container-home từ receipt +hash | Ảnh giữ nguyên byte, caption nguồn localHTTPS; không gọi screenshotlive |
| Report300đơn bị coi doanh số/ROI thật | Đã xem report có count300/source; source SHA/runtime receipt | Công khai dữ liệu mô phỏng, không bịa business outcome |
| CI auto-deploy e8ce730 bị gọi xanh vì QA Passed | Đã đọc log và failure artifact qua GitHub API; Docker smoke fullgateFailed | Nêu failure riêng; receipt30e là historical xanh, không nhận lại vào source mới |
| Link đã tồn tại nhưng không đúng consumer | Case COD file test thực là order-work.test.ts, checker bắt cod.test.ts không tồn tại | Sửa link và đọc named COD assertions; không tạo test file giả |
| Public repo lộ private credential | git ls-files check privateprefix, git diff staged và check_documents secret patterns | .credentials/.backups/.env.local không tracked; không in password hoặc ảnh desktop có secret |
| HoànPhase14 bị hiểu đã fixliveauth hoặc xongCV | Scope/roadmap và NEXT_STEPS ghi pausedrequests/Phase15–17 | Chốt Phase14 tài liệu riêng, chờ user yêu cầu tiếp |

Kiểm nhận: `python -X utf8 scripts/check_portfolio.py` đọc manifest26section/12links/8visualhash và source receipts; `python -X utf8 scripts/check_documents.py` đọc links/IDs/text hygiene; `git diff --check`. Checker portfolio được chạy bằng workflow tài liệu riêng, không thay/làm xanh giả workflow full application. README song ngữ cùng claims và limitations; các preview design có editable source. CI actual theo commit trên GitHub, không tự gắn kết quả tương lai.
