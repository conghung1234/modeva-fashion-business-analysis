# Giả định và điểm cần kiểm chứng

Sổ gồm giả định quản lý thực thi, kinh doanh và lập kế hoạch Phase 1. Các con số và phân công bên dưới là kịch bản mô phỏng do người soạn đề xuất, chưa được doanh nghiệp hoặc khảo sát thật xác nhận.

| ID | Giả định / điều kiện | Trạng thái | Cách xử lý |
|---|---|---|---|
| ASM-001 | Toàn bộ tình huống MODEVA phục vụ học tập và portfolio; không có khách hàng thật. | Được quy định trong prompt | Ghi nhãn dữ liệu mô phỏng trên các tài liệu liên quan. |
| ASM-002 | Người dùng muốn tiếp tục từng phần qua các lượt riêng. | Được xác nhận trong yêu cầu | Kết thúc mỗi phần bằng báo cáo và prompt tiếp theo; không tự làm phần mới. |
| ASM-003 | Dùng tài khoản GitHub `conghung1234` hiện có để lưu dự án. | Đăng nhập đã xác minh | Kiểm tra đúng chủ sở hữu và remote; không ghi token vào file hoặc log. |
| ASM-004 | Có thể dùng môi trường local Windows để phát triển ứng dụng ở các lượt sau. | Mới kiểm tra công cụ, chưa xác minh đủ runtime | Kiểm tra lại package manager, Docker daemon, database và phiên bản ở phần nền tảng kỹ thuật. |
| ASM-005 | Các phần đã chia vừa một lượt làm việc. | Ước lượng, không phải cam kết thời gian | Nếu vượt dung lượng phiên, lưu tiến độ; tiếp tục chính phần đó. Có thể tách ID hậu tố và cập nhật phụ thuộc trước khi làm. |
| ASM-006 | Có thể triển khai demo công cộng bằng dịch vụ phù hợp. | Chưa xác minh tài khoản, quota hoặc chi phí | Đánh giá tại Phase 13; không tự đăng ký dịch vụ trả phí hoặc tạo URL giả. |
| ASM-007 | Các chỉ tiêu số lượng trong prompt là mức tối thiểu về độ bao phủ. | Được quy định trong prompt | Không tạo nội dung lặp để đạt chỉ tiêu; đo số lượng thật tại các gate. |
| ASM-008 | Công cụ xuất tài liệu và thiết kế có thể sử dụng được ở các lượt tương ứng. | Chưa kiểm chứng | Đọc hướng dẫn công cụ khi thực hiện; kiểm tra mở file và bố cục thật, ghi Blocked khi thiếu điều kiện. |

## Giả định kinh doanh dùng chung

### Giới hạn fixture thiết kế bước 07.02…04

| ID | Giả định thiết kế | Trạng thái / cách kiểm |
|---|---|---|
| ASM-UI01 |2 mẫu/5 SKU tổ hợp, giá và bảng đo trong prototype đủ minh họa chọn hàng/tìm/lọc; không là catalogue60 mẫu/240 SKU baseline hoặc seed database | MÔ PHỎNG. Có size hết/không bán/unknown; kiểm fixture bằng Chrome. Chưa đo coverage dữ liệu production hoặc performance |
| ASM-UI02 | Email/password, maxlength input, ngưỡng giá và form địa chỉ đầy đủ là concept phục vụ bố cục | Proposed, chưa chốt identity/password/address contract hoặc OQ. Cần auth library/policy/nguồn hành chính hợp lệ và server validation trước code; không tự chọn OTP/TTL hoặc auto-merge |
| ASM-UI03 | Ảnh thời trang AI riêng và CSS panel layout phù hợp hướng nhận diện MODEVA | Có prompt/nguồn/nhãn và xem ảnh/screenshot thực; không ảnh hàng bán thật, không research/brand approval hoặc bản quyền độc quyền. Usability với người thật Not Run |
| ASM-UI04 | Cart/fee/promo và3 order snapshots của bước 07.03 là các ca độc lập, giá lịch sử có thể khác catalogue hiện hành | MÔ PHỎNG:708k+25k=733k, mã cap50k→683k; A450k/B274k/COD350k không dữ liệu bán hàng/seed hoặc KPI thật. Phí25k/nhận0 chỉ riêng fixture, không policy được phê duyệt |
| ASM-UI05 | UI có thể minh họa nguồn unknown/late capture/warehouse chưa nhận/refund pending và consent thay đổi mà chưa chạy backend | Chỉ design artifact có kiểm Chrome; chưa chứng minh transactions/races/proof/source/dedup/posting. C450k−Rf0−P100k=350k còn xét trong ca, không số chắc chắn được hoàn hoặc auto-release pending |
| ASM-UI06 |20 customer/shared screen concept đủ điểm chạm20 customer stories trước chuyển thiết kế vận hành | Partial design coverage/không AC Passed;24 màn vận hành và staff-specific views chưa có. API bước 06.05/06/gate8 vẫn dependency, không coi HTML client role/allowlist là server guard |
| ASM-UI07 | bước 07.04 dùng5 SKU và các ca kho độc lập: tra tồnQ12/R5/H2/I8, receiptQ0/I10 nhận9/8đạt1lỗi, return2 món, countT0/T1 | MÔ PHỎNG, không cộng các snapshot vào sổ thật/seed hoặc KPI. Bảng đo/quantity bounds/slug/code guard chỉ đề xuất UI, không source policy đã phê duyệt |
| ASM-UI08 | Field projection theo6 review roles và C-condition scenarios giúp rà thiết kế trước API | Không authz/transaction hoặc reviewer proof thật; role picker là công cụ, toàn dữ liệuSIM công khai. Admin technical không default business, Guest không user grant; scope/reviewer phải kiểm lại ở server |
| ASM-UI09 |4 staff accounts mẫu/3 người gồm owner2 account đủ minh họa grant/reviewer | Không đổi owner+5 headcount. Account mới chỉ đề xuất locked/no proof/no grant; chưa provisioning/phiên/thu hồi. Hai account owner chung personKey không reviewer độc lập |

Ngày lập: 2026-12-19. Nguồn tất cả ASM-B là mô hình do người soạn xây dựng dựa bối cảnh prompt, không phải số liệu từ nguồn công khai. Khi tiếp tục Phase 2, dùng các giả định này để thiết kế câu hỏi; không đổi nhãn thành dữ liệu doanh nghiệp đã xác minh.

| ID | Giá trị / giả định | Lý do, nhạy cảm và cách kiểm chứng trong tình huống thật |
|---|---|---|
| ASM-B01 | Một cửa hàng và khu chứa hàng, một nguồn tồn dùng chung | Tránh giả định chuỗi nhiều chi nhánh. Kiểm tra sơ đồ điểm bán/kho và nơi thực sự ghi nhận hàng. |
| ASM-B02 | 60 mẫu, 8 danh mục, khoảng 240 SKU ở baseline | Trung bình 4 SKU/mẫu, phục vụ đa biến thể và đạt mức demo tối thiểu. Kiểm tra catalogue, không tạo mọi tổ hợp nếu không kinh doanh thật. |
| ASM-B03 | Chủ cửa hàng + 5 nhân viên, có kiêm nhiệm | Vai trò hệ thống không đồng nghĩa số người. Xác minh ca làm và trách nhiệm ở elicitation. |
| ASM-B04 | 400 yêu cầu mua hợp lệ/tháng, 60% tại quầy và 40% tư vấn online | Tương đương khoảng 13/ngày; kịch bản nhỏ, không phải benchmark. Đếm sổ tiếp nhận, gồm trường hợp chưa tạo đơn. |
| ASM-B05 | Giá trị tiền hàng trung bình 450.000 VNĐ/yêu cầu, chưa gồm phí giao, chưa trừ hủy/hoàn | Khoảng một đến hai món theo dải giá giả định của cửa hàng. Cần dữ liệu dòng hàng và giảm giá để đo AOV thực tế. |
| ASM-B06 | 4% yêu cầu đã nhận bị từ chối/hủy vì thiếu SKU; target 1% | 16 xuống 4/400 là giả thuyết cải tiến, không phải tỷ lệ ngành. Đo lý do thất bại và tồn tại thời điểm nhận. |
| ASM-B07 | 8% yêu cầu có lỗi nhập liệu; target 2% | 32 xuống 8/400, có thể trùng nhóm thiếu hàng. Rà lý do sửa, tách khách đổi ý; không cộng hai nhóm lỗi. |
| ASM-B08 | Thời gian nhập/tra soát thường quy 12 phút/yêu cầu; target 8 phút | Loại trừ chờ khách, đóng gói, vận chuyển, xử lý ngoại lệ/hủy. Quan sát thời gian thao tác để tránh gán thời gian chờ thành tiết kiệm lao động. |
| ASM-B09 | Báo cáo quản trị tháng cần 6 giờ công; target 1 giờ | Bao gồm tổng hợp và đối chiếu số quản trị, không phải đóng sổ kế toán. Ghi giờ thực tế mỗi bước. |
| ASM-B10 | Giá trị quy đổi giờ công 35.000 VNĐ; biên đóng góp tăng thêm 40% tiền hàng | Tham số bài tính, không phải lương thị trường hoặc lợi nhuận ròng. Biên đã trừ giá vốn và chi phí biến đổi liên quan; phải kiểm tra sổ chi phí. |
| ASM-B11 | Phạm vi core giả định 400 giờ × 100.000 VNĐ/giờ + 20% dự phòng = 48.000.000 VNĐ | Đơn giá quy đổi và effort học tập, không phải báo giá. Core không gồm toàn bộ phần mở rộng/portfolio; cần ước lượng bottom-up sau thiết kế. |
| ASM-B12 | Chi phí vận hành tăng thêm 1.000.000 VNĐ/tháng, gồm 400.000 hạ tầng + 600.000 hỗ trợ quy đổi | Chỉ là dự trù, không phải giá nền tảng được xác minh; chưa phát sinh chi tiêu. Phải khảo sát vendor và quyền triển khai sau. |
| ASM-B13 | Mô hình lợi ích cơ sở đạt target sau 3 tháng làm quen; 12 giao dịch tránh hủy đều hoàn tất và không thay thế giao dịch khác | Giả định mạnh, cần sensitivity. Tiền hàng phục hồi không tự đồng nghĩa tiền về hoặc lợi nhuận; giờ công tiết kiệm chưa đồng nghĩa cắt chi phí. |
| ASM-B14 | 300 đơn demo trong 6 tháng là bộ mẫu tình huống, không phải toàn bộ hoạt động 400 yêu cầu/tháng | Bảo đảm đủ tình huống, không dùng bộ demo để suy ra baseline kinh doanh hoặc chứng minh BO đạt. |
| ASM-B15 | Năm nhân viên gồm một quản lý, hai bán hàng/tư vấn, một kho, một xử lý đơn; chủ shop kiêm đầu mối quản trị tài khoản | Phân bổ vừa đủ để phân tích điểm bàn giao mà không tăng headcount. Không phải danh sách nhân sự hoặc lịch ca thật; phải hỏi cách thay ca và kiêm nhiệm khi elicitation. |
| ASM-B16 | Điểm power/interest, lợi ích, lo ngại và thời lượng tương tác ở bước 01.02 là đánh giá đề xuất | Chưa có người thật chấm điểm hoặc tham gia. Cần rà lại sau elicitation, khi thay đổi scope hoặc từ mock sang tích hợp thật. |
| ASM-B17 | Vai trò xử lý đơn dự kiến dùng tập quyền giới hạn trên Sales Staff; chưa thêm application role mới | Vai trò nghiệp vụ không đồng nghĩa role ứng dụng. Phase 4 phải xác định permission đủ hẹp, không cấp quyền duyệt hoàn tiền cho mọi Sales Staff. |

## Giả định lập kế hoạch bước 01.03

| ID | Giả định | Căn cứ / cách xác minh và xử lý khi sai |
|---|---|---|
| ASM-bước 01 | Một người học/làm với AI hỗ trợ, kịch bản 20 giờ công hữu ích/tuần | Chưa phải cam kết cá nhân; dùng sensitivity 10/20/30 giờ. Rebase khi biết công suất và remaining effort, không coi 76 lượt là 76 ngày. |
| ASM-bước 02 | WBS toàn scope 976–1.580 giờ trước dự phòng, thêm 20% một lần | Ước lượng theo khối lượng đầu ra; không actual hoặc báo giá. Gồm công kiểm tra, học công cụ và quản lý trong từng gói; refine sau baseline/gate. |
| ASM-bước 03 | Có thể đo baseline bốn tuần trước pilot thật và giữ log tiếp nhận/sự kiện độc lập | Chưa có cửa hàng/pilot thật; nếu thiếu sổ tiếp nhận hoặc mốc sự kiện độc lập, KPI tương ứng chưa đo được, không tự dùng 0 hoặc dữ liệu demo làm baseline. |

## Quyết định mô phỏng cho contract bước 06.05

Các ASM-UI về bounds/identity chưa chốt ở snapshot bước 07 nay có [SIM-FND-1](docs/06-system-design/FOUNDATION_DECISIONS.md) cho phần foundation. Không đổi nguồn/ASM kinh doanh thành actual hoặc đóng toàn bộ24OQ.

| ID | Lựa chọn cho demo | Căn cứ / giới hạn |
|---|---|---|
| ASM-FND-01 | Session8h, guestcontext24h ởP06-06, loginemail normalized, password15…128 và thư viện hiện có | Quyết định contract có version, chưa auth/proof chạy hoặc chọn quyền doanh nghiệp thật; không merge bằngcontact |
| ASM-FND-02 | Một shop dùng fence và audit index có sẵn để throttle bền vững; phân trang20/max50; qty/input bounds theoSIM-FND-1 | Không thêm Redis/collection hoặc cam kết performance; NFR010/011 vẫn cần targets phù hợp và đo sauimplementation |
| ASM-FND-03 | C-authority từ grant/policy có nguồn; Kho chỉ ordinaryreceipt/approved adjustment, Admintechnical không mặc định nghiệp vụ | 6role/kiêm nhiệm giữ nguyên; bodyauthorityRef/owner2account không reviewer proof; bootstrap phải ghi đúng người/nguồn trong thế giới mô phỏng |

## Quyết định mô phỏng cho contract bước 06.06

[SIM-COM-1](docs/06-system-design/COMMERCE_DECISIONS.md) là overlay có version để implement demo; không đổi dữ liệu elicitation thành khảo sát thật hoặc tự đóng24OQ. Các ASM-UI/ASM-FND trước là snapshot, targets nay được định nghĩa ở mức thiết kế nhưng chưa đo.

| ID | Lựa chọn cho demo | Giới hạn / cách kiểm về sau |
|---|---|---|
| ASM-COM-01 | Quote5phút;20SKU/qty1…99; fee delivery25k/pickup0; một mã không đi cùng product discount; rounding integer/largest remainder | Có consent và price/policy snapshot, không luật thuế/phí thật; test price/quota/stock races khi có app |
| ASM-COM-02 | Giữ online Pending15phút/COD2h, operator xét hết hạn có nguồn; change-of-mind7×24h từ Delivered có nguồn; recognition tại Delivered phiên bảnSIM-COM-1 | Không TTL release/callback nhập kho, không trộn recognition definition lịch sử; source chưa rõ giữ nghĩa vụ |
| ASM-COM-03 | Refund maker/checker khác người; Sales chỉ assigned/delegated, Admin không businessC mặc định; Guest context/proof riêng | Đây là contract authority; bootstrap và kiểm server sau, owner hai account không tự độc lập |
| ASM-COM-04 | Dataset240SKU/300orders/50profiles/5staff;10clients/1000requests; p95 read800/checkout1500/report2000ms; RPO24h/RTO60phút/7dailycopies | SIM-COM-12 quy định tài nguyên/cửa sổ/cách đo; không SLA đã đạt; load/backup/restore Not Run |

## Baseline nội bộ mô phỏng khi review lại bước 08.01

| ID | Quyết định | Giới hạn |
|---|---|---|
| ASM-GATE-01 | SIM-GATE-1 đủ basis nghiệm thu thiết kế core:31FR/9SHR/4TR, BR roll-up,12state guards,17path dispositions và24OQ scope decisions | Không customer sign-off, không biến120AC thành120TC/Passed hoặc nhãn Proposed trong nguồn thành actual |
| ASM-GATE-02 | Read DTO cho đối soát/refund-request dùng dữ liệu/fields đã có; BRL039 giữ một intent/source/link/assignment | Không thêm role/headcount/collection/field, không thực hiện giao dịch hoặc query DB trong review |
| ASM-GATE-03 | Gate Ready cho portfolio theo core, prerequisites runtime/version/bootstrap/secret và tests chạy đúng phần triển khai | Chưa app/deploy; giữ MongoDB theo người dùng thay PostgreSQL/Prisma của template cũ; không SLA/benefit/adoption thật |

## Thực thi nền tảng bước 09.01

| ID | Quyết định / điều kiện | Bằng chứng / giới hạn |
|---|---|---|
| ASM-DEV-01 | Local Node24.24.0/pnpm11.25.0, MongoDB8.0.40 Docker replica set; Next16.5.3/React19.3.1/TypeScript6.0.3 | Runtime/peer/build/tests thực, không claim Vercel/Atlas/Node khác đã chạy; không PostgreSQL/Prisma |
| ASM-DEV-02 | Seed tối thiểu2categories/2products/6SKUs, simulated, không credentials/stock/đơn giả | Đây là fixture nền tảng, không60mẫu/240SKU/300đơn hoặc baseline kinh doanh; ảnhAI có nguồn bước 07 |
| ASM-DEV-03 | Schema/index24collections biên dịch từ model; migration receipt trong policies/storeConfig, không thêm collection | BSON/unique/Q≥R đã kiểm; mọiFK/business invariant/authz/immutable handler và full backup/restore vẫn cần phần sau |
| ASM-DEV-04 | Hai technical health endpoints và SSR catalogue preview để kiểm nền tảng, business contract112API vẫn giữ Planned/NotStarted | Không nhận4browser cases thành UAT/120AC Passed; auth/POS/payment/reporting chưa triển khai |

## Thực thi tài khoản bước 09.02

| ID | Quyết định / điều kiện | Bằng chứng / giới hạn |
|---|---|---|
| ASM-DEV-05 | Ngẫu nhiên năm credential riêng, secret local ignored; Guest không account; authority SIM-FND-1 binding trong24collections có sẵn | Identity/enquiry/contact đều mô phỏng, không proof người thật hoặc tự thêm headcount; bootstrap không reset dữ liệu/quyền đã sửa |
| ASM-DEV-06 |18route-method pairs account/staff/assigned contact, API047 chỉ profile/grant; server guard hiện hành, Admin technical tách business C |30unit/22Mongo/14browser actual +build/peers/audit; chưa toàn112API/120AC/UAT/load/restore hoặc thương mại/deploy |
| ASM-DEV-07 | Local loopback, không tin forwarded IP; HTTPS shared bucket bảo thủ; auth audit prune CLI7ngày | Cần trusted ingress IP adapter/scheduler trước production nhiều người dùng; common fence chưa benchmark; không xóa audit business |
