# MODEVA — RACI Matrix

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-010 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.02 |
| Trạng thái | Phân công đề xuất trong mô phỏng; không phải bằng chứng công việc đã thực hiện hoặc được nghiệm thu |
| Revision | 0.1: trách nhiệm vận hành, trách nhiệm dự án và kiểm soát kiêm nhiệm; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Quy ước

Đọc cùng [Stakeholder Register](STAKEHOLDER_REGISTER.md), [Stakeholder Analysis](STAKEHOLDER_ANALYSIS.md), [Scope](PROJECT_SCOPE.md) và [Charter](PROJECT_CHARTER.md).

- **R — Responsible:** trực tiếp thực hiện công việc.
- **A — Accountable:** chịu trách nhiệm cuối cho đầu ra/quyết định của dòng đó.
- **C — Consulted:** được hỏi ý kiến trước hoặc trong khi thực hiện.
- **I — Informed:** nhận thông tin kết quả hoặc thay đổi liên quan.
- **A/R:** cùng vai trò chịu trách nhiệm cuối và trực tiếp làm một hoạt động không yêu cầu người duyệt độc lập; tính là một A và một R.
- **—:** không có trách nhiệm trực tiếp trong hoạt động cụ thể; không đồng nghĩa không phải stakeholder.

Mỗi dòng có **đúng một A** (gồm A/R) và ít nhất một R. C chỉ dành người cần đóng góp để tránh mọi thao tác phải chờ tất cả. RACI không cấp quyền API, không thay ma trận permission, không định nghĩa SLA hay chuyển trạng thái chi tiết. Số đầu dòng `ACT-…`/`PRJ-…` là ID hoạt động quản trị, không phải FR/UC.

## A. Trách nhiệm vận hành đề xuất

OWN = SH-001; MGR = SH-002; SAL = SH-003; WH = SH-004; ORD = SH-005; CUS = SH-006; CAR = SH-007; PAY = SH-008; ADM = SH-009. Tất cả đối tượng là mô phỏng.

Mỗi dòng là một công việc **của shop** hoặc của người mua, không áp đặt nghĩa vụ/hợp đồng cho một carrier/gateway chưa tồn tại. CAR/PAY chỉ là nguồn tham khảo được C/I tại các dòng liên quan; mock không phải đối tác thật đã nhận việc.

| ID | Hoạt động và ranh giới | OWN | MGR | SAL | WH | ORD | CUS | CAR | PAY | ADM |
|---|---|---|---|---|---|---|---|---|---|---|
| ACT-001 | Quyết định phạm vi kinh doanh và mức đầu tư | A/R | C | I | I | I | — | — | — | C |
| ACT-002 | Soạn/đề xuất policy giá, voucher và đổi trả để owner quyết định | A | R | C | C | C | C | — | — | I |
| ACT-003 | Khách xác nhận thông tin mua/nhận hàng của chính mình | — | I | C | — | C | A/R | — | — | — |
| ACT-004 | Shop tiếp nhận/kiểm thông tin yêu cầu mua ở quầy hoặc tin nhắn | I | A | R | C | R | C | — | — | — |
| ACT-005 | Kiểm tra và ghi biến động kho theo giao dịch hợp lệ | I | A | C | R | C | — | — | — | — |
| ACT-006 | Đề nghị điều chỉnh chênh lệch có chứng từ/lý do | I | A | C | R | C | — | — | — | — |
| ACT-007 | Quyết định cho phép điều chỉnh tồn sau kiểm tra chứng từ | C | A/R | I | C | I | — | — | — | — |
| ACT-008 | Nhập sản phẩm/SKU/size/màu theo catalogue được giao | I | A | R | C | C | — | — | — | — |
| ACT-009 | Xác nhận đơn online sau kiểm tồn và điều kiện đã chốt | I | A | C | C | R | C | — | — | — |
| ACT-010 | Soạn/kiểm/đóng gói theo đơn hợp lệ | — | A | I | R | C | — | — | — | — |
| ACT-011 | Ghi nhận bàn giao kiện cho nguồn vận chuyển mô phỏng | I | A | — | R | R | I | C | — | — |
| ACT-012 | Shop cập nhật/theo dõi giao, hoàn từ nguồn có bằng chứng | I | A | I | C | R | I | C | — | — |
| ACT-013 | Xử lý hủy theo điều kiện thường lệ và ghi lý do | I | A | C | C | R | C | C | — | — |
| ACT-014 | Tiếp nhận yêu cầu đổi/trả, kiểm đơn gốc và thông báo khách | I | A | C | C | R | C | — | — | — |
| ACT-015 | Kiểm nhận tình trạng hàng trả và đề nghị xử lý tồn | I | A | — | R | C | I | C | — | — |
| ACT-016 | Quyết định ngoại lệ vượt policy/tiền hoàn đề xuất | A | R | — | C | C | I | C | C | — |
| ACT-017 | Thực hiện hoàn tiền mock đã có quyết định cho phép | A | R | — | I | C | I | — | C | — |
| ACT-018 | Đối soát quản trị đơn–COD/payment–hoàn tiền, xử lý lệch | A | R | — | C | R | — | C | C | — |
| ACT-019 | Lập báo cáo quản trị, nêu ngoại lệ và gửi owner | I | A | C | C | R | — | — | — | — |
| ACT-020 | Đề xuất và quyết định phạm vi truy cập nghiệp vụ | A | R | I | I | I | — | — | — | C |
| ACT-021 | Thực hiện cấp/thu hồi quyền đúng quyết định, có log | A | C | I | I | I | — | — | — | R |
| ACT-022 | Rà soát thay đổi quyền và thao tác quản trị nhạy cảm | C | A/R | — | — | — | — | — | — | C |
| ACT-023 | Thực hiện hướng dẫn khôi phục kỹ thuật trên môi trường demo | I | A | I | I | I | — | — | — | R |

Lưu ý ACT-004 có hai R: SAL tiếp nhận quầy/tin nhắn được phân công, ORD tiếp nhận luồng online được giao; mỗi yêu cầu chỉ có một người phụ trách hiện hành. ACT-011: WH bàn giao vật lý, ORD ghi mốc/kiện; không coi hai R là cùng bấm hoàn tất độc lập. ACT-018: ORD chuẩn bị tham chiếu/số liệu, MGR đối chiếu và đề xuất xử lý; OWN chịu trách nhiệm cuối quyết định chênh lệch tiền. Các điểm bàn giao này sẽ thành quy trình, rule và permission ở phase sau.

ACT-003 chỉ xác nhận lời khai khách, không chuyển trách nhiệm validation của shop sang khách. ACT-013 áp dụng trong policy, không cho tự xác nhận hủy xong khi kiện đã bàn giao; ngoại lệ hoặc tác động tiền chưa được cho phép phải dừng và chuyển ACT-016.

## B. Trách nhiệm tạo và kiểm chứng sản phẩm portfolio

**PF** = chủ portfolio/người dùng thật, quyết định phạm vi được thực thi và công bố; **BA** = góc nhìn phân tích được người làm thực hiện với AI hỗ trợ; **TECH** = góc nhìn thiết kế/lập trình/kiểm thử/triển khai cùng cách thực hiện. BA/TECH không phải nhân sự mới trong năm nhân viên của shop. OWN/MGR vẫn là vai trò giả định dùng để đánh giá business fit.

| ID | Hoạt động dự án | PF | BA | TECH | OWN | MGR |
|---|---|---|---|---|---|---|
| PRJ-001 | Soạn và quản lý tài liệu, nguồn giả định, ID và traceability | A | R | C | C | C |
| PRJ-002 | Review business fit của đề xuất theo kịch bản mô phỏng | A | R | C | C | C |
| PRJ-003 | Review nội bộ đủ điều kiện qua gate Phase 8 | A | R | R | C | C |
| PRJ-004 | Thiết kế và triển khai theo baseline đã đủ điều kiện | A | C | R | I | C |
| PRJ-005 | Thiết kế/thực thi test, ghi evidence và giới hạn | A | R | R | I | C |
| PRJ-006 | Chuẩn bị và ghi nhận Simulated UAT | A | R | C | C | C |
| PRJ-007 | Đánh giá CR mô phỏng và cập nhật artifacts nếu được giao | A | R | R | C | C |
| PRJ-008 | Kiểm tra đầu ra, commit/push và chuẩn bị release demo theo quyền đã cấp | A | C | R | I | I |

Chủ portfolio đã cho phép AI thực hiện các task trong phần được giao và commit/push nhóm đã kiểm tra; PF là A **không có nghĩa phải hỏi lại mỗi thao tác**. Chỉ chuyển phần theo yêu cầu mới. TECH trực tiếp kiểm thử sản phẩm do cùng người xây là kiểm tra nội bộ, không được gọi independent QA; nhận xét mô phỏng từ OWN/MGR không phải khách hàng thật sign-off.

## C. Kiểm soát khi một người có nhiều vai trò

| Tình huống | Kiểm soát đề xuất | Điểm cần xác minh/giới hạn |
|---|---|---|
| WH đề nghị và MGR duyệt điều chỉnh tồn | Tách ACT-006 với ACT-007, giữ chứng từ, actor, lý do và kết quả | Nếu MGR phải kiêm WH ở ca vắng người, OWN là người duyệt thay cho giao dịch đó; ghi ủy quyền và không tự duyệt |
| MGR chuẩn bị hoàn mock, OWN quyết định cho phép | ACT-016 phải có quyết định trước ACT-017; ORD không được tự bấm duyệt hoàn | Nếu OWN là người lập yêu cầu, cần MGR được ủy quyền đủ phạm vi làm người xét độc lập; nếu không có thì dừng, không “đổi tài khoản” để hợp thức |
| OWN vừa quyết định quyền vừa vận hành ADM | Dùng tài khoản kỹ thuật riêng, log thay đổi; MGR rà ở ACT-022 | ACT-021 có A/R khác vai trò nhưng cùng người: **không phải maker–checker độc lập**. Rà hậu kiểm không thay cho duyệt độc lập; giới hạn này phải được công bố |
| Thay đổi quyền cho chính MGR hoặc người rà log | OWN hoặc người khác đủ thẩm quyền rà thay, ghi người nhận bàn giao kiểm tra | Không để người được tăng quyền tự là người duy nhất xác nhận; nếu không có reviewer thì giữ trạng thái chờ |
| Shop bận, nhờ SAL hỗ trợ soạn/xử lý đơn | Giao người phụ trách cụ thể và tập quyền tối thiểu theo nhiệm vụ/thời gian | Kiêm nhiệm nghiệp vụ không tự cấp Store Manager/Admin; mapping sẽ được chốt tại Phase 4 |
| Mất truy cập, cần khôi phục | ADM thực hiện theo runbook với hỗ trợ kỹ thuật được giao; MGR quyết định tạm ngừng bán và đối soát sau khôi phục | Không giả định chủ shop tự sửa database; chưa có hỗ trợ kỹ thuật thật hoặc SLA. Runbook/backup thuộc phase bàn giao |

Các cơ chế trên là đề xuất trách nhiệm để elicitation, không phải hạn mức tiền hoặc business rules đã được khách xác nhận. Khi người thay thế đổi A/R cho một trường hợp, ghi rõ giao dịch, căn cứ, người thay, phạm vi và thời điểm; vẫn chỉ có một A và người duyệt độc lập khi bắt buộc. Trường hợp không có người hợp lệ phải chờ, không tự bỏ kiểm soát để chạy theo tốc độ BO-003.

## Kiểm tra tính nhất quán và phạm vi tiếp theo

Kiểm tra từng dòng có đúng một A, ít nhất một R; tham chiếu SH khớp register; không gán tiền thật/integration production cho mock; không nhầm người có kỹ năng kỹ thuật với người có quyền chấp thuận nghiệp vụ. Kiểm tra cú pháp ma trận không chứng minh khả năng bố trí người thật; Phase 2 cần hỏi lịch ca, người thay thế và tải phê duyệt.

Khi phỏng vấn có thể nói: “RACI giúp tôi phát hiện điểm nghẽn phê duyệt và trường hợp kiêm nhiệm. Tôi tách người tạo, người quyết định và người kiểm tra. Cửa hàng nhỏ có chủ shop kiêm Admin, nên tôi công bố giới hạn thay vì vẽ hai cột rồi tuyên bố đã tách trách nhiệm.”
