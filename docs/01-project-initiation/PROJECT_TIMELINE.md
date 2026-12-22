# MODEVA — Project Timeline

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-012 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Kịch bản lịch tương đối, chưa có ngày khởi công/công suất cá nhân được xác nhận |
| Revision | 0.1: phụ thuộc, mốc và phân tích công suất |

## Cách tính và giới hạn

Dựa [WBS](WBS.md), một người với AI hỗ trợ, tuần quy đổi có **20 giờ công hữu ích** để đọc/soạn/triển khai/kiểm tra. Đây là ASM-bước 01 đề xuất, không phải người dùng đã cam kết 20 giờ/tuần. Tổng WBS 976–1.580 giờ, cộng **một lần** dự phòng 20%; timeline làm tròn lên tuần nguyên từ giờ chưa làm tròn. Không suy 76 prompt thành 76 ngày, không lấy giờ AI chạy làm actual của người học.

S0 = đầu tuần của lịch thực hiện giả định khi có công suất được thống nhất. Mốc trong bảng là tuần lũy kế kể từ S0 cho **toàn bộ kế hoạch**, gồm cả Phase 1. Một số đầu ra Phase 1 đã có thật nhưng không có actual hours để trừ chính xác; khi lập lịch triển khai cá nhân phải ước lượng remaining effort và rebase, không coi các tuần dưới đây là thời gian còn lại kể từ hôm nay.

Khoảng là hai tình huống thấp/cao cùng công suất, không phải confidence interval. Chờ người dùng yêu cầu phần mới, nghỉ học/việc hoặc chờ quyền ngoài làm tăng lịch thực tế và chưa được định lượng. Không tự đặt ngày deadline hay lịch họp cho người dùng.

## Mốc lũy kế và gate

| Mốc | Các gói hoàn tất | Giờ lũy kế trước dự phòng | Tuần hoàn tất tương đối ở 20 giờ/tuần | Tiêu chí chuyển |
|---|---|---|---|---|
| M1 — Khởi tạo | WP-01 | 24–40 | S0+2 đến S0+3 | Đủ 18 loại nội dung Phase 1, review nội bộ; tiếp tục từng phần theo yêu cầu |
| M2 — Phân tích baseline | WP-01…05 | 256–412 | S0+16 đến S0+25 | Nguồn/ID/AS-IS/TO-BE/BRL/UC/US/AC và mâu thuẫn được xử lý |
| M3 — Gate trước code | WP-01…08 | 396–640 | S0+24 đến S0+39 | Thiết kế/database/API/UI/RTM đủ; Phase 8 kết luận Ready hoặc Blocked |
| M4 — Phát triển, demo data và QA | WP-01…11B | 792–1.280 | S0+48 đến S0+77 | Chức năng toàn scope, test và số liệu thật; không gọi demo là pilot kinh doanh |
| M5 — CR, bàn giao và bộ xuất | WP-01…15 | 920–1.492 | S0+56 đến S0+90 | CR đã triển khai, tài liệu đồng bộ, file xuất mở được; deploy theo điều kiện thực tế |
| M6 — Portfolio và audit cuối | WP-01…17 | 976–1.580 | S0+59 đến S0+95 | Case study/CV và báo cáo cuối có số xác minh, không che phần chưa xong |

Ví dụ M3 thấp = ceil(396 × 1,2 / 20) = 24 tuần. Cộng 20% trên effort lũy kế, không cộng thêm các tuần đã làm tròn từng phase, tránh dồn sai số. Thứ tự tuần tuân phụ thuộc WBS; các gói chung có thể được refine nhưng không tự code trước M3.

## Công suất và tính thực tế

| Công suất giả định | Tổng effort có dự phòng, chưa làm tròn | Toàn lịch làm tròn lên | Ý nghĩa |
|---|---|---|---|
| 10 giờ/tuần | 1.171,2–1.896 giờ | 118–190 tuần | Dễ kéo dài nếu vừa học/vừa làm; cần xem lại độ rộng portfolio |
| 20 giờ/tuần | 1.171,2–1.896 giờ | 59–95 tuần | Kịch bản tham chiếu, chưa phải deadline đã thống nhất |
| 30 giờ/tuần | 1.171,2–1.896 giờ | 40–64 tuần | Cần đủ thời gian học và tự kiểm, không mặc định ba góc nhìn = ba người |

Điểm giữa 1.278 × 1,2 / 20 = 76,68 → 77 tuần chỉ dùng giải thích cách tính. Phạm vi đầy đủ rất rộng cho portfolio BA Intern. Có thể giới thiệu một mốc trung gian với công bố phần chưa hoàn thành, nhưng không được âm thầm bỏ tính năng/đầu ra gốc để tuyên bố toàn dự án xong. Nếu cần deadline ngắn, ghi đề xuất giảm phạm vi để người dùng quyết định riêng.

## Mốc pilot và KPI khác lịch phát triển

T0 của BO là lúc bắt đầu pilot có giám sát sau kiểm thử và kiểm kê mở đầu, **không phải S0, ngày tạo GitHub hay mốc M1**. Baseline thật dự kiến đo bốn tuần trước T0; đánh giá BO ở T0+60…90 và lần chốt tháng thứ ba như tài liệu Objectives. Dự án hiện chỉ có mô phỏng: chưa có lịch pilot, không cộng 90 ngày vào deadline phát triển hoặc tự báo hiệu quả đã đạt.

## Theo dõi và replan

Khi mở mỗi phần, ghi output còn lại và điều kiện môi trường; kết thúc bằng bằng chứng kiểm tra và push nhóm đã xong. Có thể dừng giữa các phần bao lâu tùy người dùng. Khi phát hiện scope thay đổi, gate không đạt, môi trường chặn hoặc effort vượt khoảng, cập nhật WBS và Timeline cùng revision; không lấp blocker bằng giả định PASS.
