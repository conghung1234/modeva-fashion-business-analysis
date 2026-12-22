# MODEVA — Work Breakdown Structure

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-011 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Ước lượng sơ bộ theo đầu ra, chưa baseline sau thiết kế |
| Revision | 0.1: phân rã đủ 17 phase, ranh giới công sức và phụ thuộc; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Cơ sở ước lượng

Nguồn phạm vi là [Project Scope](PROJECT_SCOPE.md) và prompt 17 phase, thực thi qua 76 phần. Đây là **giờ công quy đổi để lập kế hoạch**, do người soạn ước lượng theo khối lượng hiện vật và việc tự kiểm tra, không phải giờ đã ghi nhận, báo giá hoặc thời gian chạy AI. Một người làm với AI hỗ trợ, không coi các góc nhìn BA/Dev/QA là ba người chạy song song.

Khoảng thấp giả định công cụ quen thuộc, đầu ra đạt sau một vòng sửa thông thường; khoảng cao cho thêm thời gian tìm hiểu và sửa. Chưa gồm gián đoạn cá nhân, chờ quyền ngoài hoặc yêu cầu mới. Dự phòng chung 20% bổ sung riêng, không cộng lại dự phòng 20% của mô hình core Business Case. Phase 1 có đầu ra đã làm nhưng chưa có timesheet, vì vậy bảng không tự ghi actual hours bằng giờ ước lượng.

## Work package cấp phase

BA/TECH là góc nhìn thực hiện, PF là chủ portfolio chịu trách nhiệm cuối theo [RACI](RACI_MATRIX.md); không phải nhân sự được thuê. Mỗi dòng có đầu ra và kiểm tra đóng gói, chưa phải sprint backlog hoặc FR đã thu thập.

| WBS ID | Phase / phần | Đầu ra và tiêu chí đóng gói | Giờ thấp | Giờ cao | Phụ thuộc | Góc nhìn R |
|---|---|---|---:|---:|---|---|
| WP-01 | Phase 1 / bước 01.01…03 | Hồ sơ khởi tạo đủ 18 loại nội dung; giả định/nguồn rõ; review nhất quán | 24 | 40 | Không | BA |
| WP-02 | Phase 2 / bước 02.01…05 | Elicitation mô phỏng, ≥6 phỏng vấn, survey/data, ≥3 biên bản, 5 xung đột, catalogue/MoSCoW có nguồn | 40 | 64 | WP-01 | BA |
| WP-03 | Phase 3 / bước 03.01…06 | 15 đặc tả quy trình, 30 BPMN XML có BPMNDI và preview; AS-IS/TO-BE/GAP/Journey | 60 | 100 | WP-02 | BA |
| WP-04 | Phase 4 / bước 04.01…07 | BRD/SRS/FRD, ≥10 BR/40 FR/15 NFR/25 UC/40 US, AC, BRL nền, backlog, RTM và Excel bước đầu | 100 | 160 | WP-03 | BA |
| WP-05 | Phase 5 / bước 05.01…04 | ≥30 BRL có nghĩa, decision tables, trạng thái và công thức báo cáo; đồng bộ đặc tả | 32 | 48 | WP-04 | BA |
| WP-06 | Phase 6 / bước 06.01…06 | Đủ 15 loại sơ đồ, 10 sequence, data dictionary từng trường, ERD/OpenAPI và preview | 64 | 104 | WP-05 | BA/TECH |
| WP-07 | Phase 7 / bước 07.01…05 | Design System, wireframe/mockup, screen specs, responsive và prototype xem được | 64 | 104 | WP-06 | BA/TECH |
| WP-08 | Phase 8 / bước 08.01 | Checklist requirement review đạt hoặc Blocked có lý do; không code trước gate | 12 | 20 | WP-07 | BA/TECH |
| WP-09A | Phase 9 / core, nằm trong bước 09.01…13 | Nền tảng, tài khoản, catalog, kho, giá/voucher, checkout/payment mock, xử lý đơn/POS core; test mức tính năng đi kèm | 180 | 280 | WP-08 | TECH |
| WP-09B | Phase 9 / phần còn lại bước 09.01…13 | Hoàn thiện đủ chức năng khách/quản trị, báo cáo, đổi/trả, review/wishlist và tích hợp; không gọi core là toàn scope | 120 | 200 | WP-09A | TECH |
| WP-10 | Phase 10 / bước 10.01…02 | Seed đầy đủ, ≥60 sản phẩm/200 SKU/300 đơn và các số lượng nguồn; chạy lại an toàn, đối soát | 24 | 40 | WP-09B | TECH |
| WP-11A | Phase 11 / bước 11.01…06, core | Thiết kế/thực thi bộ case core, regression, evidence, Simulated UAT và summary core | 40 | 64 | WP-10 | BA/TECH |
| WP-11B | Phase 11 / phần còn lại bước 11.01…06 | Đủ ≥100 TC toàn scope; API/E2E/concurrency, desktop/mobile, sửa lỗi tích hợp, RTM kết quả thật | 32 | 56 | WP-11A | BA/TECH |
| WP-12 | Phase 12 / bước 12.01…03 | ≥3 CR mô phỏng, ít nhất một CR triển khai/kiểm thử thật, lưu trước/sau | 36 | 60 | WP-11B | BA/TECH |
| WP-13 | Phase 13 / bước 13.01…04 | CI/Docker, hướng dẫn, bàn giao/vận hành; deploy hoặc ghi chính xác blocker; đủ 20 loại đầu ra | 28 | 48 | WP-12 | TECH/BA |
| WP-14 | Phase 14 / bước 14.01 | README hai ngôn ngữ, điều hướng/ảnh/link thật, disclosure; hoàn thiện portfolio GitHub | 16 | 24 | WP-13 | BA |
| WP-15 | Phase 15 / bước 15.01…05 | Pipeline nguồn chung, 16 Word + 16 Excel + PDF quan trọng, kiểm mở/render/bố cục | 48 | 80 | WP-14 | TECH/BA |
| WP-16 | Phase 16 / bước 16.01…03 | Case study/CV, ≥50 câu hỏi, learning guide, PPTX 10–15 slide, kịch bản thuyết trình/demo | 32 | 48 | WP-15 | BA |
| WP-17 | Phase 17 / bước 17.01…02 | Audit ID/link/RTM/source/export và môi trường mới; final report bằng số thực | 24 | 40 | WP-16 | BA/TECH |

**Tổng trước dự phòng: 976–1.580 giờ công quy đổi.** Điểm giữa để minh họa kế hoạch: 1.278 giờ, không phải ước lượng có xác suất 50%. Dự phòng 20%: 195,2–316 giờ; tổng 1.171,2–1.896 giờ, làm tròn lên **1.172–1.896 giờ** khi trình bày ngân lượng công sức. Không coi số thập phân là độ chính xác thực tế.

## Quy tắc phân rã và tránh tính trùng

- WP-09A/09B là hai lát cắt công sức trong cùng Phase 9, **không tạo lượt mới hoặc đổi thứ tự** bước 09.01…13. Việc mở rộng mỗi module vẫn làm trong phần được giao. WP-11A/11B cũng chia công sức, không yêu cầu chạy trước Phase 10.
- WP-09 gồm test/sửa tại tính năng; WP-11 gồm bộ test quản trị, kiểm thử độc lập theo expected nghiệp vụ, E2E/cross-module, regression toàn scope. Không tính lại cùng một test chỉ vì lưu ở hai thư mục.
- WP-04 tạo data dictionary phân tích/RTM bước đầu; WP-06 bổ sung thiết kế vật lý/API; WP-15 xuất từ nội dung đã có, không viết lại cả bộ BA; WP-17 audit/rework phát hiện cuối, không tái thực hiện mọi phase.
- Công việc review, ghi tiến độ, commit/push thuộc gói tương ứng, không tạo gói tính tiền riêng cho mỗi commit.
- Core 400 giờ trong Business Case là mô hình kinh tế tham chiếu từ bước 01.01, **không cộng thêm** vào tổng WBS này và không đủ bao phủ toàn bộ hồ sơ portfolio. Chưa có phân bổ đủ tin cậy để tái ước lượng riêng tổng core từ mọi gói dùng chung; phải refine sau Phase 8.

## Cách quản lý và cập nhật

Mỗi gói khi được mở phải tách thành task của đúng phần, có file đầu ra và kiểm tra thật trong TASKS.md. Ghi actual nếu có timesheet; chưa ghi thì để chưa đo, không suy từ thời điểm commit. Khi thay đổi effort hoặc scope, lưu version, lý do, gói bị tác động và cập nhật Timeline/Plan/Feasibility. Nếu vượt khoảng cao hoặc dùng quá nửa dự phòng mà chưa qua gate kế, phải replan; không giảm tiêu chí chất lượng để giữ lịch.

Đây là WBS cho dự án có phạm vi học tập rộng, không phải khẳng định cửa hàng nhỏ cần gần hai nghìn giờ mới có thể dùng phần mềm bán hàng. Business Case vẫn yêu cầu so sánh giải pháp có sẵn nếu triển khai thật.
