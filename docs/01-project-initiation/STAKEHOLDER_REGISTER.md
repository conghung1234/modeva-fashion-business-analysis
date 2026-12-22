# MODEVA — Stakeholder Register

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-007 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.02 — Stakeholder và trách nhiệm |
| Trạng thái | Danh mục mô phỏng, chưa xác nhận bằng phỏng vấn hoặc hợp đồng thật |
| Revision | 0.1: nhận diện chín nhóm, đại diện và đầu mối tương tác; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Mục đích, nguồn gốc và quy ước

Nhận diện ai quyết định, ai thực hiện, ai chịu tác động và ai cung cấp thông tin trước khi elicitation. Nguồn đầu vào là chín nhóm của [prompt gốc](../project-control/MASTER_PROMPT.txt), [Charter](PROJECT_CHARTER.md), [Scope](PROJECT_SCOPE.md) và ASM-B01/03 tại [sổ giả định](../../ASSUMPTIONS.md). Mọi đại diện dưới đây đều là **vai trò giả định**, không phải người đã được tiếp xúc. Không có số điện thoại, email hoặc tên nhân viên thật.

`SH-001` đến `SH-009` là ID nhóm stakeholder ổn định, không phải User ID, Requirement ID hoặc mã tài khoản. `REP-…` chỉ là đại diện trong kịch bản. Một người có thể đại diện nhiều nhóm; một nhóm có thể gồm nhiều người. Danh mục không cấp quyền ứng dụng hoặc xác nhận bất kỳ đối tác nào đã đồng ý tham gia.

## Danh mục chín nhóm

| ID | Nhóm / loại | Đại diện mô phỏng, phạm vi ảnh hưởng | Lợi ích và kỳ vọng chính | Quyết định hoặc đóng góp dự kiến | BO liên quan | Đầu mối và cách tương tác đề xuất |
|---|---|---|---|---|---|---|
| SH-001 | Chủ cửa hàng / nội bộ, sponsor nghiệp vụ | REP-OWN: chủ shop; chịu trách nhiệm lựa chọn mức đầu tư và rủi ro | Số liệu đáng tin, kiểm soát tồn/tiền, chi phí hợp lý | Định hướng phạm vi và policy; quyết định đầu tư/CR trong mô phỏng; không thay khách hàng xác nhận UX | BO-001, BO-005, BO-007, BO-008, BO-009 | BA trao đổi theo mốc quyết định; quản lý tổng hợp ngoại lệ; gửi lựa chọn và tác động thay vì chỉ gửi danh sách tính năng |
| SH-002 | Quản lý cửa hàng / nội bộ, chủ quy trình vận hành | REP-E01: một quản lý, kiêm theo dõi bán hàng và đối soát quản trị | Không nghẽn ca làm, biết đơn nào cần xử lý, truy nguyên sai lệch | Đề xuất phân công, kiểm nhận quy trình, phê duyệt vận hành trong thẩm quyền sẽ được đặc tả | BO-001, BO-002, BO-003, BO-004, BO-005, BO-008, BO-009 | BA làm việc trực tiếp theo cụm quy trình; nhận bản tóm tắt vấn đề từ bán hàng/kho/xử lý đơn |
| SH-003 | Nhân viên bán hàng / nội bộ, người dùng tuyến đầu | REP-E02 và REP-E03: hai người bán tại quầy, tư vấn tin nhắn theo phân công ca | Tra đúng size nhanh, không nhập lại nhiều lần, biết còn sẵn bán hay đã giữ | Cung cấp cách tiếp nhận thực tế, thao tác POS, lỗi nhập liệu và phản hồi usability; không tự thay giá/policy | BO-001, BO-002, BO-003, BO-006, BO-007 | Quản lý sắp lịch quan sát ngoài lúc phục vụ khách; BA thu phản hồi của cả hai ca/đại diện, tránh chỉ hỏi người thao tác nhanh nhất |
| SH-004 | Nhân viên kho / nội bộ, người dùng và quản lý dữ liệu vật lý | REP-E04: một người nhận, kiểm, soạn hàng và ghi nhận biến động | Phân biệt đã giữ/chờ kiểm, rõ ai yêu cầu điều chỉnh và vì sao | Cung cấp quy trình kiểm kê, nhận hàng, xác minh hàng trả; đề nghị điều chỉnh, không tự duyệt sai lệch do mình tạo | BO-001, BO-008, BO-009 | BA walkthrough theo SKU và chứng từ mẫu; quản lý tiếp nhận chênh lệch và xếp ưu tiên xử lý |
| SH-005 | Nhân viên xử lý đơn hàng / nội bộ, người dùng vận hành | REP-E05: một người xác nhận đơn online, điều phối đóng gói và liên hệ vận chuyển | Một danh sách công việc, trạng thái rõ, không phải hỏi lại nhiều nơi | Cung cấp điểm bàn giao, sửa/hủy/đổi/trả và đối chiếu payment/shipment; thực thi trong quyền, không tự duyệt hoàn tiền | BO-001, BO-002, BO-003, BO-004, BO-005, BO-008 | BA xem chuỗi xử lý một đơn và ngoại lệ; quản lý giải quyết xung đột giữa khách, kho và giao nhận |
| SH-006 | Khách hàng / bên ngoài, người mua và người chịu tác động | REP-CUS: nhóm tình huống mua tại quầy, mua từ xa, mua lại/đổi size; chưa tuyển người thật | Thông tin size/tồn/giá rõ, không bị hứa sai, biết cách hủy/đổi và dữ liệu mình được dùng ra sao | Nêu nhu cầu, kiểm tra mức dễ hiểu của hành trình và phản hồi; không có quyền duyệt phạm vi nội bộ | BO-001, BO-002, BO-003, BO-004, BO-006, BO-007, BO-008 | Qua BA cho khảo sát/usability tự nguyện nếu dự án thật; giao tiếp hỗ trợ qua nhân viên xử lý đơn; mô phỏng không được gọi là khảo sát thật |
| SH-007 | Đơn vị vận chuyển / bên ngoài, phụ thuộc dịch vụ | REP-CAR: đại diện vận hành/đối soát giả định; chưa chọn carrier hay có hợp đồng | Thông tin giao đúng, bàn giao rõ, xử lý ngoại lệ có đầu mối | Là nguồn định nghĩa mốc giao/hoàn và bằng chứng COD; không quyết định trạng thái nội bộ thay shop | BO-002, BO-004, BO-005, BO-008 | Nhân viên xử lý đơn là đầu mối nghiệp vụ; quản lý xử lý tranh lệch; Phase 2 dùng tài liệu hoặc tình huống mô phỏng, chưa liên hệ đối tác |
| SH-008 | Đối tác thanh toán / bên ngoài, phụ thuộc dịch vụ | REP-PAY: đại diện kỹ thuật/đối soát giả định cho sandbox/mock, chưa chọn nhà cung cấp | Tham chiếu giao dịch rõ, xử lý trùng và hoàn tiền nhất quán | Cung cấp ngữ nghĩa kết quả/tham chiếu/đối soát để thiết kế adapter; không được phê duyệt policy giá hoặc hoàn tiền của shop | BO-005, BO-008, BO-009 | Quản lý đối soát nghiệp vụ; quản trị viên/nhóm kỹ thuật hỏi về môi trường test. Không gửi dữ liệu hoặc tiền thật |
| SH-009 | Quản trị viên hệ thống / nội bộ theo vai trò, vận hành kỹ thuật | REP-OWN-ADM: chủ shop đảm nhiệm quản lý tài khoản theo quy trình; hỗ trợ kỹ thuật portfolio là vai trò bàn giao riêng | Quản lý truy cập, khôi phục được khi có lỗi, giảm sự cố làm gián đoạn bán hàng | Thực hiện cấp/thu hồi quyền đã được cho phép, giám sát log và phục hồi; không tự quyết định giá, kiểm kê hay tính đúng nghiệp vụ | BO-004, BO-006, BO-009 | Quản lý gửi yêu cầu tài khoản; owner xét quyền nhạy cảm; người thực hiện kỹ thuật phản hồi bằng log/runbook; không giả định chủ shop là kỹ sư vận hành |

Các BO tham chiếu định nghĩa duy nhất tại [Business Objectives](BUSINESS_OBJECTIVES.md); danh mục chưa tạo SHR/FR hoặc xác nhận yêu cầu đã thu thập.

## Số người, kiêm nhiệm và quyền tài khoản

| Đại diện mô phỏng | Vai trò nghiệp vụ chính | Kiêm nhiệm dự kiến và giới hạn |
|---|---|---|
| REP-OWN | SH-001 | Đại diện SH-009 khi quản lý tài khoản; dùng tài khoản thao tác kỹ thuật riêng, có ghi nhận và người rà soát phù hợp |
| REP-E01 | SH-002 | Điều phối và soát dữ liệu, hỗ trợ bán khi cần; không có nghĩa làm thay mọi bước để tránh phân quyền |
| REP-E02 | SH-003 | Bán quầy và tư vấn theo ca; không mặc định được điều chỉnh kho hoặc hoàn tiền |
| REP-E03 | SH-003 | Bán quầy và tư vấn theo ca; là đại diện bổ sung để tránh lệch góc nhìn một ca |
| REP-E04 | SH-004 | Nhận/soạn/kiểm kê, kiểm nhận hàng trả; chưa kiêm nhiệm duyệt điều chỉnh |
| REP-E05 | SH-005 | Xác nhận đơn, liên hệ giao nhận, theo dõi trả hàng; không phải người tự duyệt tiền hoàn |

Tổng vẫn là **chủ cửa hàng + 5 nhân viên**, không phải chín nhân viên tương ứng chín nhóm stakeholder. Đây không phải lịch ca đã khảo sát; tình huống vắng người và ủy quyền cần kiểm chứng tại Phase 2. Người thay ca có thể được giao nhiệm vụ nhưng không tự được quyền duyệt yêu cầu của chính mình.

Sáu role ứng dụng trong prompt (Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest) khác chín nhóm stakeholder. SH-005 là vai trò nghiệp vụ chưa có role ứng dụng riêng trong danh sách gốc: đề xuất ánh xạ một tập quyền giới hạn trên Sales Staff, sẽ kiểm chứng trong ma trận permission Phase 4; không tự thêm role toàn quyền. SH-001 có thể dùng Store Manager cho báo cáo/quyết định, Admin chỉ cho tác vụ kỹ thuật. Khách vãng lai/Guest thuộc SH-006; hai đối tác ngoài không được cấp tài khoản nhân viên.

## Ngoài chín nhóm bắt buộc

Nhà cung cấp hàng có liên quan nhập kho, nên ghi là đầu mối cần đánh giá bổ sung ở Phase 2; chưa xác định số lượng, tên hay hợp đồng. Không loại nhu cầu supplier/purchase order của Scope. Chủ portfolio là bên thực sự quyết định phiên làm việc; các góc nhìn BA/UX/Dev/QA/DevOps do một người với AI hỗ trợ thể hiện, không phải nhóm nhân sự được tuyển thêm cho shop.

## Cách duy trì danh mục

Chỉ cập nhật SH khi vai trò/đầu mối/ảnh hưởng thay đổi có lý do và revision. Điểm power/interest thuộc tài liệu ma trận riêng sau nhóm này, không suy từ chức danh để cấp quyền phần mềm. Nếu tìm được người thật ở dự án khác, cần thay nhãn “mô phỏng” đúng phạm vi và có căn cứ; tuyệt đối không chuyển transcript mô phỏng thành evidence phỏng vấn thật.
