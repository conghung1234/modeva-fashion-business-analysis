# MODEVA — Quy tắc tồn kho cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-088 |
| Phần / phiên bản | bước 05.01 / 0.1 |
| Trạng thái | Draft/Proposed; toàn bộ tình huống và số liệu là mô phỏng |
| Trace | FR-003/010/023/024/025/028; UC-007/010/016/017/018/020/021/026; US-007/011/028/029/030/033/034/035/038 |

Refinement của [BRL-012/016/017/023/024/026/029/031/032](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md). Nguồn: [FRD](../04-requirements-specification/FRD.md), [StockBalance/Reservation/Movement](../04-requirements-specification/DATA_DICTIONARY.md), [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [nhận kho](../04-requirements-specification/use-cases/UC-020.md), [kiểm kê](../04-requirements-specification/use-cases/UC-021.md). Một cửa hàng/khu chứa, một nguồn tồn chung theo SKU; không thêm kho, reviewer hoặc ưu tiên kênh để làm tình huống dễ hơn.

<a id="quantity-contract"></a>
## Định nghĩa lượng

| Ký hiệu | Nghĩa / cách dùng |
|---|---|
| Q | Hàng đủ điều kiện bán còn tại shop, **đã gồm R**. Khi dùng nhãn On-hand trong core phải ghi rõ phạm vi đủ bán này |
| R | Phần của Q còn dành cho cam kết hợp lệ, chưa xuất/nhả; theo dòng đơn/SKU và nguồn |
| A | Available = Q−R khi Q/R có nguồn rõ và cùng phạm vi/mốc. Điều kiện đã xác minh: Q,R,H,I là số nguyên không âm, 0≤R≤Q |
| H | Hàng cách ly/lỗi/chờ kiểm đã định danh, ngoài Q và A. Hàng chưa rõ SKU có hồ sơ cách ly riêng, không gán vào SKU gần giống |
| I | Đang về/còn dự kiến có nguồn, ngoài Q và A. Nhận lỗi vẫn là đã nhận vật lý theo chứng từ; claim thay hàng lỗi là việc riêng |

Tổng hàng vật lý **đã định danh/phân loại** còn shop là Q+H nếu cùng mốc/phạm vi; không cộng R lần nữa, không cộng I. Kiểm kê phải bao gồm hàng dành vẫn còn shop. Không có nguồn hoặc số liệu mâu thuẫn thì đánh dấu chưa rõ/cần đối soát và chặn cam kết cần dữ liệu đó; không ép A về0 bằng `max(0,Q−R)` để giấu R>Q. Không tuyên bố toàn kho khớp khi còn hàng chưa định danh.

Độ rõ theo từng loại lượng: I chưa rõ riêng không làm A=0 hoặc thay công thức nếu Q/R đã được xác minh độc lập. Nếu phần thiếu nguồn ảnh hưởng độ tin cậy Q/R thì A chưa được dùng để cam kết. Không coi việc tính được A là đã đối soát xong H/I hoặc toàn kho.

<a id="movement-contract"></a>
## Tác động hợp lệ theo SKU

q là lượng dương; d là chênh lệch có dấu đã được duyệt. Mọi dòng phải đúng quyền, nguồn, bản và định danh thao tác; ô C chưa đủ điều kiện thì chờ/từ chối. System handler tạo sổ/projection, người dùng không ghi trực tiếp balance.

| Sự kiện | Actor/action khởi phát | Guard tại lúc ghi | ΔQ | ΔR | ΔH | ΔI | ΔA |
|---|---|---|---|---|---|---|---|
| Xem/giỏ/báo giá/soạn | Đúng quyền xem/giỏ hoặc fulfillment.pack | Chưa là cam kết/bàn giao | 0 | 0 | 0 | 0 | 0 |
| Dành | order.create từ Customer/Guest hoặc Sales/Manager đúng scope | Đúng SKU/bản, q≤A, cam kết toàn bộ dữ liệu cần thiết đủ điều kiện | 0 | +q | 0 | 0 | −q |
| Nhả trước xuất | Quyết định cancel.assess_decide → cancel.apply_effect | Xác nhận chưa ra shop, q≤phần R còn của dòng; loại trừ handoff cạnh tranh | 0 | −q | 0 | 0 | +q |
| Xuất thực | fulfillment.handoff đúng scope → handler | Có nguồn bàn giao, không hủy thắng trước; q≤R của dòng và q≤Q | −q | −q | 0 | 0 | 0 |
| Nhận đạt | Kho ghi kiểm; receipt.accept_qualified theo authority | Thực nhận/định danh/đủ bán, cùng nguồn nhận chưa áp | +q | 0 | 0 | −u | +q |
| Nhận cách ly | Kho ghi kiểm; phần nhận được quyền xác nhận | Thực nhận lỗi/chờ kiểm, chưa đủ bán | 0 | 0 | +q | −u | 0 |
| H→Q sau kiểm | Kho ghi kiểm, người đủ capability xác nhận theo nguồn receipt/return | q≤H của phần hàng đó, đủ bán và đủ quyền | +q | 0 | −q | 0 | +q |
| Cách ly từ Q | Người đủ authority qua nguồn nghiệp vụ nhận/kiểm/điều chỉnh liên quan | Có bằng chứng, q≤A; không chiếm phần đã dành hoặc sửa tổng tự do | −q | 0 | +q | 0 | −q |
| Áp điều chỉnh Q | inventory.adjust_apply sau quyết định hợp lệ | Bản/mốc/căn cứ còn đúng, Q+d≥R và Q+d≥0 | d | 0 | 0 | 0 | d |

u là phần thực nhận đối ứng đúng nguồn I, 0≤u≤q và không vượt I của nguồn đó; không phải hàng nhận nào cũng giảm I. Nhận trả từ khách không tự giảm I của đơn mua hàng. Tách lượng đạt/lỗi/chờ của một lần nhận thành các phần **không giao nhau**; tổng đối ứng I không vượt lượng nhận của cùng nguồn. Phần thừa/chưa rõ authority giữ chờ xử lý, không tự đưa vào bán. Dòng cách ly là guard cần thiết, không cấp action mới hoặc tự mở quyền hiện có.

Nếu hàng lỗi/mất ảnh hưởng phần đang dành, ghi nhận bằng chứng/chặn cam kết hoặc fulfillment liên quan và chuyển việc xử lý thiếu hàng. Không che thực tế bằng balance giả, cũng không tự chuyển reservation của đơn khác. Cần quyết định xử lý cam kết trước khi coi projection là đã xác minh; quy trình correction giữ nguồn và audit.

<a id="commit-concurrency"></a>
## Chốt giao dịch và cạnh tranh

Web/quầy dùng cùng nguồn cam kết. Tại điểm ghi cần xét quyền/proof, SKU còn bán, số lượng, bản đơn, giá/snapshot khách đồng ý và quota liên quan; dành toàn bộ dòng hợp lệ cùng kết quả đơn/journal cần thiết một cách nhất quán. Nếu một dòng không đủ, không để đơn thành công với nửa reservation/quota ngoài thỏa thuận. Query A trước đó và vô hiệu hóa nút trên UI chưa bảo đảm chống bán vượt tồn.

**Hai người mua chiếc cuối — fixture mô phỏng:** Q1/R0/A1. Cả web và quầy cùng đọc A1. Nếu web cam kết trước thì Q1/R1/A0, quầy phải bị từ chối/chờ phương án theo kiểm tại ghi; nếu quầy cam kết trước thì kết quả đảo lại. Không mặc định quầy thắng. Không được nhận cả hai rồi chờ sửa tồn âm. Khi một giao dịch rollback, không giữ lại reservation/quota hoặc thông báo đơn đã thành công của giao dịch đó. Cách bảo đảm bằng database/giao dịch cụ thể cần được chọn và kiểm ở phần thiết kế/implementation.

Hủy và bàn giao cũng phải được phân xử nhất quán theo bản/mốc và bằng chứng. Hủy thắng khi chắc chưa ra shop: chỉ nhả R chưa xuất; handoff không được xuất tiếp theo bản cũ. Handoff thực đã thắng: xuất Q/R một lần, request hủy đi theo chặn/thu hồi/hậu mãi, không nhả R đã kết thúc. Kết quả handoff chưa rõ có thể hàng đã ra shop dù Shipping chưa ghi; giữ việc tra, không nhả/giao lại mù.

<a id="effect-identity"></a>
## Retry, sự cố và định danh tác động

Định danh ý định/operation kèm loại tác động, nguồn, dòng và phần lượng; đối chiếu nội dung khi gửi lại, không tái dùng một tham chiếu cho payload khác để ghi đè. Cùng tác động đã áp trả/tra kết quả gốc, chưa rõ thì giữ trạng thái đang kiểm; không gửi lệnh mới mù. Hai lần giao thực khác nhau không bị gộp chỉ vì trùng SKU/lượng. Nhận vật lý và H→Q sau kiểm là hai loại tác động khác nhau, có cùng chuỗi nguồn nhưng không được nhập vật lý lần hai.

Journal/reservation/projection và kết quả nghiệp vụ liên quan phải nhất quán tại commit. Mất phản hồi sau commit không nghĩa thất bại; thiếu một phần evidence sau sự cố phải được đối soát, chưa được dựng balance chắc chắn hoặc sửa sổ để khớp kỳ vọng. Chưa quy định key format, TTL hay cơ chế lock; đó là chi tiết thiết kế cần kiểm bằng database thật sau gate.

<a id="release-issue"></a>
## Nhả, xuất và hàng quay về

Nhả và xuất là các nhánh khác cho **cùng phần giữ**: trước xuất nhả R làm A tăng, Q giữ nguyên; đã xuất thì Q/R đã giảm, không còn R để nhả. Hàng đã xuất quay về cần nguồn thực nhận và kiểm theo điều kiện; callback Returned/refund/COD/ACK không tự tăng Q/A. Phần nhận chưa đủ bán vào H. Sửa số lượng đơn phải xét phần R còn lại và tác động chênh lệch theo quyền/consent, không nhả toàn bộ rồi dành lại mù làm mất cam kết.

Không tự chạy job hết giữ theo số phút tự chọn; [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001) còn TTL/ngoại lệ chưa chốt. Thu tiền muộn không tự hồi đơn/giữ lại SKU; xử lý nguồn tiền và nghĩa vụ theo [BRL-019](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-019), không thay rule tồn.

<a id="receipts"></a>
## Ví dụ nhận kho và kiểm hàng

Fixture từ FR-023: đầu kỳ Q0/R0/H0/I10. Nhận9 gồm8 đạt+1 lỗi: Q8/R0/A8/H1/I1; không coi thiếu2 vì đã nhận1 lỗi. Retry cùng lần nhận giữ nguyên. Đợt giao mới nhận1 đạt: Q9/R0/A9/H1/I0, việc claim1 lỗi vẫn còn. Không tự thêm hàng thay hoặc giảm I của nguồn khác để đóng case.

Fixture riêng: Q0/R0/H2/I0, kiểm1 đạt/1 chờ cho Q1/R0/A1/H1/I0. Đây là chuyển H→Q của1 phần, không nhận mới2 lần. Hàng trả và hàng nhập mua không được cộng trùng từ hai hồ sơ cho cùng thực nhận.

<a id="ledger"></a>
## Lịch sử bất biến và quyền xem

Mỗi tác động cần SKU, loại, lượng, nguồn/dòng/lần, actor thực, tham chiếu ý định, mốc xảy ra nếu biết, mốc ghi nhận, trước/sau và kết quả. Thiếu mốc thật giữ chưa rõ, không dùng giờ nhập giả làm giờ xảy ra. Sai sót sửa bằng tác động đối ứng có căn cứ/quyền và liên kết bản gốc, không sửa/xóa StockMovement hoặc tự set StockBalance; tránh thêm correction lần nữa khi kết quả trước chưa rõ.

stock.append_movement là System handler của action hợp lệ, không role thứ7. stock.direct_set và history.direct_edit bị từ chối cho cả6 role. Manager/Kho đọc theo nhiệm vụ; Sales chỉ phạm vi công việc cần thiết; Admin kỹ thuật không tự xem toàn bộ kho. Customer/Guest chỉ availability công khai, không Q/R/H/I hoặc reservation/đơn người khác.

<a id="stock-count"></a>
## Kiểm kê và điều chỉnh

Kho ghi số kiểm theo SKU/loại lượng/mốc/phạm vi qua inventory.record_count; Manager/Kho có thể đề nghị qua inventory.adjust_request, chưa thay Q. So cùng định nghĩa, kể cả phần dành còn nằm shop. Ví dụ lúc t0 Q5/R2/H1 có6 hàng vật lý đã phân loại. Trong lúc đếm, xuất1 làm t1 Q4/R1/H1, còn5 vật lý; không lấy số đếm6 ở t0 so tổng5 ở t1 rồi tự cộng1. Cần đối chiếu mốc hoặc các movement giữa hai mốc, không giả đã đóng băng giao dịch.

Manager đủ authority xét qua inventory.adjust_approve; Admin chỉ ô C khi có authority riêng, không vì quản trị tài khoản. Quyết định cần lý do/nguồn/phần chênh lệch, reviewer nếu policy yêu cầu. Người được giao áp qua inventory.adjust_apply phải tái kiểm bản, ghi một journal và trước/sau. Bản cũ thì rà lại, không overwrite số kiểm thành tổng hiện hành. Điều chỉnh Q từ4 xuống2 với R1 có thể xét d=−2 nếu đủ căn cứ; từ2 xuống0 với R1 chưa được áp như balance hợp lệ, phải xử lý thiếu hàng/cam kết. Không bỏ reservation để cho phép phép trừ.

Thiếu authority/hạn mức/reviewer theo [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006)/[OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007) thì chờ; điều kiện hàng trả vẫn theo [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010). Owner hai account vẫn một người. Điều chỉnh H/I cần nguồn và rule đúng loại riêng, không bù qua Q để che lệch.

<a id="alert-boundary"></a>
## Cảnh báo và đầu vào UI

Core cần hiển thị availability theo SKU và trạng thái đang xác minh, không tự có chức năng ngưỡng/cảnh báo/mua hàng. FR-036 vẫn **Full scope after core**: khi được chọn phải chốt loại lượng, ngưỡng theo SKU, so sánh biên, người nhận và chống lặp; I không che thiếu A, chưa rõ nguồn không coi0, cảnh báo không tự tạo PO. [OQ-008](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-008)/OQ-017 còn mở, không tự đặt ngưỡng hoặc baseline rule so sánh.

UI khách có nhãn còn/hết/đang xác minh và nhắc giỏ chưa giữ. UI vận hành tách “Đủ bán tại shop (Q)”, “Đã dành (R)”, “Còn khả dụng (A)”, “Cách ly (H)”, “Đang về (I)” cùng nguồn/mốc; bảng lịch sử mở theo đúng action, không nút sửa tổng. Hủy/nhận/điều chỉnh có preview tác động, lỗi sát trường, kết quả đang kiểm khi bất định và đường tra tham chiếu cũ. Đây là hợp đồng thiết kế để tiếp tục [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff), chưa app hoặc usability test.

Các ví dụ trên là expected behavior mô phỏng, không test concurrency/rollback/permission/recovery bằng ứng dụng. [Decision Tables và20 fixture số học](INVENTORY_DECISION_TABLES.md) có nguồn riêng để kiểm mô hình; Screen/API/TC và sản phẩm vẫn chưa triển khai.
