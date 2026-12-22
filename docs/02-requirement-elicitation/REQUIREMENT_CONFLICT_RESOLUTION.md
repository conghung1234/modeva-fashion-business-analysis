# MODEVA — Requirement Conflict Resolution

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-005 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 02.03 |
| Trạng thái | Năm xung đột đã phân tích; quyết định đề xuất trong mô phỏng, chưa baseline/triển khai/phê duyệt thật |
| Revision | 0.1: phương án, trade-off, hướng chọn và điểm cần đặc tả tiếp |

## Phương pháp và giới hạn quyết định

Phân biệt **mong muốn**, **ràng buộc nghiệp vụ** và **cách thực hiện**; một câu stakeholder nói không tự quyết định solution. So phương án theo: đúng hàng/tiền, trải nghiệm khách, công thao tác, khả năng kiểm soát/đối soát và độ phức tạp phù hợp một shop. Không chấm điểm giả định thành số liệu khảo sát hoặc ROI.

Source là sáu transcript mô phỏng, bản đồ [CND](CANDIDATE_SOURCE_MAP.md) và [OQ](OPEN_QUESTIONS_LOG.md); tất cả cùng do người soạn dựng cho học tập, không phải sáu nguồn thật độc lập xác nhận nhu cầu thị trường. Khuyến nghị CFX dưới đây do BA phân tích, không được chép ngược thành lời đã được stakeholder phê duyệt. Biên bản MTG-002/003 ghi hướng lựa chọn **Proposed — Simulated**. CFX không phải CR sau MVP, không phải BRL/FR đã baseline.

## Chỉ mục

| ID | Xung đột bắt buộc | Khuyến nghị | Trạng thái |
|---|---|---|---|
| [CFX-001](#cfx-001) | Tăng doanh số nhưng không cho âm tồn | Cam kết hàng ở một điểm kiểm/giữ chung theo SKU, không âm kho/không ưu tiên kênh tùy tiện | Recommended — Simulated |
| [CFX-002](#cfx-002) | Khách hủy sau bàn giao carrier | Nhận tác vụ yêu cầu hủy/chặn, theo dõi kết quả trước tác động đơn/kho/tiền | Recommended — Simulated |
| [CFX-003](#cfx-003) | Nhân viên sửa nhanh, quản lý muốn kiểm soát | Quyền sửa theo nhóm trường, tiến độ và tác động; thay đổi nhạy cảm qua quyết định có dấu vết | Recommended — Simulated |
| [CFX-004](#cfx-004) | Marketing muốn cộng nhiều mã | Core một mã cấp đơn hợp lệ, giá/điều kiện rõ; mở stacking chỉ qua bảng tương thích đã đặc tả | Recommended — Simulated |
| [CFX-005](#cfx-005) | Khách đổi size mới đã hết | Tiếp nhận/kiểm điều kiện rồi đưa lựa chọn có consent, kiểm giữ hàng thay trước hứa đổi | Recommended — Simulated |

<a id="cfx-001"></a>
## CFX-001 — Doanh số và bảo toàn tồn SKU

**Nguồn/quan điểm:** [owner](interviews/INT-001.md#ans-001-05) muốn không mất cơ hội; [bán hàng](interviews/INT-003.md#ans-003-05) muốn biết có thể hứa gì; [kho](interviews/INT-004.md#ans-004-05) không muốn tự chọn phiếu cho chiếc cuối; [ORD](interviews/INT-005.md#ans-005-03) còn gặp khách thiếu thông tin; [khách](interviews/INT-006.md#ans-006-05) không muốn bị tự đổi size hoặc hẹn hàng không chắc.

**BO/CND/OQ:** BO-001/003; CND-002/015/017/019; OQ-001, OQ-014, OQ-019. Điều cần bảo vệ là lời hứa đúng **biến thể**, không chỉ số tồn cấp mẫu. Hàng đang về, hàng lỗi/chờ kiểm và phần đã dành không được hứa như phần sẵn bán.

| Phương án | Ưu điểm | Nhược điểm / trường hợp hỏng |
|---|---|---|
| A — Nhận mọi đơn, cho âm rồi gọi xử lý | Không chặn bước chốt trước mắt | Vi phạm mục tiêu không âm, tạo hai lời hứa cho một chiếc, chuyển rủi ro cho khách/kho; không phải tăng doanh số đã thực hiện |
| B — Không giữ, chỉ trừ khi đóng gói/giao | Đỡ khóa hàng khi khách bỏ ngang | Khoảng trống từ nhận tới soạn cho phép nhiều người cùng được hứa; chỉ kiểm ở UI không giải quyết cam kết đồng thời |
| C — Điểm cam kết và giữ SKU dùng chung | Các kênh cùng chịu giới hạn; có thể theo dõi lý do không cấp được hàng | Cần rule hết giữ/nhả/rollback và xử lý payment đến muộn; hàng có thể bị giữ quá lâu nếu thiếu policy |
| D — Kho xác nhận thủ công mọi lời hứa | Có thể kiểm vật lý khi dữ liệu chưa đủ tin | Phụ thuộc một người, chậm và vẫn có race nếu hai phiếu đều chờ; phù hợp xử lý sai lệch tạm thời hơn làm luồng chính |

**Quyết định đề xuất:** chọn C, kết hợp D cho SKU có chênh lệch chưa xác minh. Chỉ tư vấn/thêm giỏ không tự giữ vô hạn. Khi gửi yêu cầu đặt mua đủ điều kiện và tạo đơn hợp lệ, kiểm lượng sẵn bán và ghi phần cam kết trong cùng một bước nghiệp vụ không cho hai yêu cầu cùng chiếm chiếc cuối; POS dùng chung điểm kiểm. Kênh nào đạt cam kết hợp lệ trước được ghi nhận, không ưu tiên quầy hoặc khách quen sau khi đã hứa người khác. Quy tắc transaction cụ thể thuộc thiết kế; chưa viết code hoặc báo concurrency test đạt.

Nếu không cấp đủ, báo đúng SKU/số lượng không đủ và lựa chọn, không tạo thông báo đặt thành công giả. Đơn hàng có thể cần chờ xác nhận theo state machine nhưng không được hứa hàng khi chưa giữ được. Thời hạn giữ theo COD/mock online, xử lý hết hạn và lịch ngoài giờ là **tham số chưa chốt**, không tự điền 15 phút/24 giờ như policy đã có. Khi hết giữ phải giải phóng một lần theo điều kiện; payment đến muộn phải tái kiểm hàng trước hứa, không tự lấy hàng đã dành cho người khác hoặc tự hoàn khi chưa xác minh khoản thu.

**Lý do:** bảo vệ BO-001 và trải nghiệm mà không dùng âm kho để che thiếu hàng; có cơ sở trace/kiểm tra cho cả online và POS. Core vẫn một nguồn tồn, không mở preorder hoặc đa kho.

**Ví dụ minh họa, chưa chạy test:** một chiếc M đủ điều kiện bán, request A/B cùng đòi một chiếc; kết quả mong đợi chỉ một request có cam kết, request kia nhận kết quả không đủ. Retry A không được giữ thêm một chiếc. Nếu chiếc là hàng trả chờ kiểm thì cả hai không được hứa bán. Những điểm này phải thành rule/AC/test ở Phase 4–11, không ghi TC đã Pass ngay lúc phân tích.

**Theo dõi:** OQ-001 được làm rõ một phần về hướng chọn; còn thời hạn/nhả/tiền muộn cần đặc tả. SH-002 tổng hợp với SH-001/004/005; gate trước đặc tả giữ kho Phase 5 và thiết kế API/transaction Phase 6.

<a id="cfx-002"></a>
## CFX-002 — Hủy sau khi đã bàn giao đơn vị vận chuyển

**Nguồn/quan điểm:** [quản lý](interviews/INT-002.md#ans-002-06), [kho](interviews/INT-004.md#ans-004-11), [ORD](interviews/INT-005.md#ans-005-06) và [khách](interviews/INT-006.md#ans-006-06). Khách muốn được hỗ trợ hủy, shop chưa nắm kiện vật lý; bên giao chỉ là mock, chưa có cam kết chặn giao thật.

**BO/CND/OQ:** BO-004/008/009; CND-003/008/009/015/017; OQ-007/010/013/020.

| Phương án | Ưu điểm | Nhược điểm / trường hợp hỏng |
|---|---|---|
| A — Từ chối mọi yêu cầu ngay sau bàn giao | Luồng đơn giản, ít việc kiểm | Bỏ cơ hội chặn/hoàn theo điều kiện, khách không có đường theo dõi; không phân biệt có thể xử lý với đã hoàn tất |
| B — Khách bấm là Cancelled, cộng hàng và hoàn luôn | Hiển thị kết quả nhanh | Hàng vẫn ngoài shop, có thể vẫn giao/thu COD; dư tồn hoặc hoàn chưa có khoản thu; kết quả UI sai thực tế |
| C — Yêu cầu hủy/chặn như tác vụ có người theo dõi | Ghi được nhu cầu và bằng chứng, không tự coi đã thành công | Cần bước chờ, cập nhật kết quả và nhánh không chặn được; trải nghiệm phải giải thích rõ |

**Quyết định đề xuất:** chọn C. Sau bàn giao, nhận **cancellation request/tác vụ**, giao ORD theo dõi nguồn carrier mock, báo khách đã tiếp nhận và đang kiểm, chưa báo hủy xong. Không thêm tùy tiện một trạng thái đơn mới để thay mọi việc chờ; tác vụ có thể độc lập, mapping về tám trạng thái đơn gốc phải chốt ở Phase 5.

Nếu dừng/hoàn được, phải có bằng chứng và xử lý đúng mốc: hàng chưa xuất chỉ nhả giữ khi đủ điều kiện; hàng đã xuất phải về và kiểm trước khi chuyển lượng đạt về sẵn bán. Không vừa nhả phần đã xuất vừa nhập lại để cộng hai lần. Quyết định tiền theo khoản thực đã xác minh và policy/thẩm quyền, không tự hoàn COD chưa thu. Nếu kiện vẫn giao/khách nhận hoặc nguồn giao–khách tranh lệch, không ép Cancelled để đóng việc; chuyển nhánh trả hàng/tra soát phù hợp và giữ dấu vết.

**Lý do:** giữ quyền yêu cầu của khách nhưng không hứa kết quả mà shop/nguồn chưa xác nhận; tách đơn, kiện, tồn và tiền để đối soát.

**Ví dụ minh họa, chưa chạy test:** kiện Shipping được khách xin hủy; record request ở trạng thái chờ, lượng sẵn bán chưa tăng và chưa có refund. Nguồn mock gửi cùng kết quả hoàn hai lần chỉ dẫn tới một xử lý nhận/kiểm thực. Trường hợp nguồn báo giao xong mà khách phủ nhận phải mở kiểm tra, không tự chọn một phía làm sự thật.

**Theo dõi:** hướng C giải quyết mâu thuẫn ở mức đề xuất; OQ-013 còn mapping/điều kiện kết thúc, OQ-007/010 còn tiền/kiểm hàng, OQ-020 còn tranh lệch giao nhận. Không có SLA carrier hoặc thời hạn hoàn được xác nhận. SH-005/002 điều phối; SH-001 quyết định ngoại lệ tiền trong mô phỏng.

<a id="cfx-003"></a>
## CFX-003 — Sửa đơn nhanh và kiểm soát của quản lý

**Nguồn/quan điểm:** [quản lý](interviews/INT-002.md#ans-002-03) lo nghẽn duyệt; [bán hàng](interviews/INT-003.md#ans-003-07) cần sửa lỗi không mượn account; [kho](interviews/INT-004.md#ans-004-12) cần biết phiếu nào đã đổi; [ORD](interviews/INT-005.md#ans-005-07) cần căn cứ cho phép còn đúng với đơn; [khách](interviews/INT-006.md#ans-006-06) có nhu cầu đổi địa chỉ sau gửi.

**BO/CND/OQ:** BO-002/003/009; CND-003/004/006/010/019; OQ-003/006/007.

| Phương án | Ưu điểm | Nhược điểm / trường hợp hỏng |
|---|---|---|
| A — Nhân viên tự sửa tất cả trước/sau giao | Ít chờ quản lý | Đổi giá/SKU/kho/địa chỉ không đồng bộ, khó truy ai hứa gì, sai quyền |
| B — Khóa toàn bộ hoặc xin duyệt mọi field | Kiểm soát tập trung dễ mô tả | Quản lý thành nút nghẽn, cả sửa ghi chú không ảnh hưởng cũng chờ; thúc đẩy ghi ngoài/mượn tài khoản |
| C — Quyền theo nhóm trường × tiến độ × tác động | Thao tác thường lệ nhanh, thay đổi nhạy cảm có kiểm | Cần ma trận rõ, log, kiểm phiên bản và quyền server; không thể chỉ thiết kế nút UI |

**Quyết định đề xuất:** chọn C; dưới đây là **khung đề xuất để đặc tả**, chưa là permission matrix hoàn chỉnh hoặc hạn mức đã duyệt:

| Nhóm thay đổi | Hướng cho phép | Kiểm soát và giới hạn |
|---|---|---|
| Ghi chú nội bộ không đổi lời hứa/giá/hàng/nhận | Người có quyền trong phạm vi việc được giao cập nhật | Lưu actor/thời điểm/lý do khi cần; không dùng ghi chú để sửa ngầm SKU/tiền |
| Liên hệ/địa chỉ trước bàn giao | Người đủ quyền xác minh với khách và cập nhật nếu chưa khóa theo tiến độ | Nếu phiếu đã soạn/lập gửi, phải báo và thay phiếu đúng; không sửa bản cũ mà người sau không biết |
| SKU, số lượng, giá, voucher, hủy/hoàn tác động tiền/kho | Yêu cầu thay đổi có nội dung trước/sau, người xét phù hợp và thực hiện đồng bộ | Tái kiểm tồn/giá/policy tại thời điểm áp dụng; quyết định dựa bản đơn cũ không mặc định hiệu lực cho bản đã đổi |
| Sau bàn giao hoặc kết quả giao/thu còn tranh lệch | Không ghi đè dữ liệu giao/tiền như sửa nháp; tạo yêu cầu xử lý | Theo luồng CFX-002/005 hoặc tra soát; không hứa carrier nhận đổi địa chỉ khi chưa xác nhận |

Đúng quyền phải kiểm ở server, lưu lý do và tham chiếu quyết định; không dùng tài khoản quản lý chung. Người lập và xét phải độc lập khi policy yêu cầu. Nếu quản lý là người lập, owner/người được ủy quyền đủ phạm vi xét; thiếu người hợp lệ thì chờ, không đổi account để hợp thức. Owner kiêm Admin vẫn có hạn chế đã ghi ở RACI; không tự chứng minh maker–checker độc lập từ hai cột tên khác nhau.

**Lý do:** cân bằng BO-003 với BO-002/009; không chọn tốc độ bằng bỏ kiểm hàng/giá hoặc chọn kiểm soát bằng buộc mọi ký tự phải chờ owner.

**Ví dụ minh họa, chưa chạy test:** yêu cầu đổi SKU trên bản đơn v3 được xét, nhưng đơn đã sang v4 và đang soạn; không tự dùng chấp thuận cũ để áp nội dung khác. Đổi chiếc M thành L phải kiểm L và xử lý phần M, giá/phiếu liên quan, không chỉ đổi dòng chữ. Mapping permission/transaction cụ thể để Phase 4–6 quyết định.

**Theo dõi:** OQ-003/006 làm rõ một phần; danh sách field, mốc, người thay/hạn mức chưa đủ để đóng. SH-002/001 với các vai trò trực tiếp và TECH xác minh ở đặc tả/gate trước code.

<a id="cfx-004"></a>
## CFX-004 — Cộng nhiều ưu đãi và kiểm soát giá

**Nguồn/quan điểm:** [owner](interviews/INT-001.md#ans-001-06) đại diện mục tiêu marketing/biên đóng góp, [bán hàng](interviews/INT-003.md#ans-003-06) cần giải thích giá, [khách](interviews/INT-006.md#ans-006-04) muốn tổng rõ trước đồng ý. Không tạo nhân viên Marketing thứ sáu hoặc giả có stakeholder marketing thật mới được phỏng vấn.

**BO/CND/OQ:** BO-002/007/009; CND-005/006/010/017; OQ-004/006.

| Phương án | Ưu điểm | Nhược điểm / trường hợp hỏng |
|---|---|---|
| A — Cộng mọi mã khách nhập | Dễ truyền thông “nhiều ưu đãi” | Giảm vượt dự kiến, thứ tự tính/quota/cap mơ hồ, có thể vượt số tiền cho phép |
| B — Một mã cấp đơn hợp lệ trong core, điều kiện hiển thị rõ | Dễ hiểu và kiểm chứng, ít tổ hợp, khớp hướng đơn giản hóa core | Một số mong muốn marketing phải chờ, cần giải thích không áp đồng thời thay vì im lặng bỏ mã |
| C — Cho stacking theo bảng tương thích/nhóm/ưu tiên | Linh hoạt chiến dịch và có thể kiểm soát nếu đủ rule | Tăng tổ hợp test, cần quy định thứ tự, giá cơ sở, cap/quota/khôi phục; chưa có policy đủ từ nguồn |
| D — Nhân viên tự bù giảm ngoài policy mỗi lần | Xử lý nhanh ngoại lệ bề ngoài | Dễ thành cách né quota/cap, khó audit, lời hứa giữa nhân viên không thống nhất |

**Quyết định đề xuất:** chọn B cho core; C là hướng đặc tả đầy đủ nếu có nhu cầu được ưu tiên và bảng quyết định đủ, không cắt bỏ yêu cầu “quy tắc cộng dồn” của toàn scope. Nhập mã thứ hai phải giải thích không áp đồng thời và cho chọn/thay mã hợp lệ, không tự báo cả hai thành công rồi tính chỉ một. Tương tác với **giá sản phẩm đã giảm** cũng phải nằm trong rule tương thích; không coi một voucher cấp đơn là cho phép tự động cộng mọi loại ưu đãi khác. Khi chưa có policy tổ hợp được cho phép thì không hứa cộng.

Kiểm điều kiện ở thời điểm áp dụng/chốt: hiệu lực, minimum, trần giảm, quota tổng/theo khách và điều kiện khôi phục theo vòng đời; nguồn dữ liệu và cơ chế kiểm sẽ chốt Phase 5–6. Không để giảm vượt số tiền được phép hoặc âm tiền hàng. Ngoại lệ marketing phải thành thay đổi được kiểm soát với dấu vết, không sửa tiền tay để né quota. Giá/giảm lúc chốt phải lưu theo phiên bản, không đổi đơn cũ theo giá catalog mới.

**Ví dụ số hoàn toàn giả lập, chưa test phần mềm:** tiền hàng đủ điều kiện 400.000 VNĐ; mã A giảm 15% nhưng trần 50.000 → giảm 50.000, còn 350.000; mã B giảm cố định 30.000 → còn 370.000. Giả sử các điều kiện khác đều đạt và chưa tính phí giao, core chỉ cho chọn một mã; không hiện 320.000 vì tự cộng tiếp B vào kết quả A. Đây là fixture giải thích cap/stacking, không phải giá sản phẩm hoặc campaign đã tồn tại.

**Lý do:** nguồn cho thấy khách cần minh bạch, không nhất thiết đòi cộng mọi mã; giữ chi phí triển khai core và số tổ hợp hợp lý, không hứa đủ C khi policy chưa có. Chưa kết luận mức biên 40% trong Business Case là ngưỡng phê duyệt chiến dịch thật.

**Theo dõi:** OQ-004 Partial về hướng core; còn bảng tương thích, giá cơ sở, minimum/cap/quota và rounding VNĐ cụ thể. SH-001/002 đề xuất policy, Phase 5 chốt decision table và AC trước triển khai.

<a id="cfx-005"></a>
## CFX-005 — Đổi size khi biến thể thay thế đã hết

**Nguồn/quan điểm:** [owner](interviews/INT-001.md#ans-001-09) muốn căn cứ tiền/kiểm nhận; [kho](interviews/INT-004.md#ans-004-09) tách hàng chờ kiểm; [ORD](interviews/INT-005.md#ans-005-09) cần lựa chọn có quyền; [khách](interviews/INT-006.md#ans-006-09) không muốn bị tự đổi món hoặc im lặng giữ việc.

**BO/CND/OQ:** BO-001/004/008/009; CND-002/009/010/017/019; OQ-001/007/010.

| Phương án | Ưu điểm | Nhược điểm / trường hợp hỏng |
|---|---|---|
| A — Hứa đổi ngay, tạo âm size thay để chờ nhập | Khách nghe có kết quả nhanh | Hứa hàng chưa có, vi phạm không âm, không chắc nguồn/ngày nhập; lặp lỗi thiếu hàng |
| B — Từ chối mọi đổi size khi size mới hết | Dễ vận hành, ít bước | Bỏ lựa chọn khác đủ điều kiện, không xử lý được hàng lỗi hoặc nhu cầu hậu mãi có căn cứ |
| C — Kiểm điều kiện rồi đưa lựa chọn thực, khách xác nhận | Minh bạch, giữ quyền chọn và bảo toàn tồn/tiền | Cần case theo dõi, policy/thẩm quyền, kiểm lại hàng và giá khi thực hiện |
| D — Tự thay bằng size/mẫu khác hoặc tự refund | Chốt việc nhanh trên màn hình | Không có consent, có thể sai tiền hoặc sai điều kiện hoàn, khó giải thích và đối soát |

**Quyết định đề xuất:** chọn C. Nhận case gắn đơn/dòng hàng gốc; kiểm điều kiện theo policy và kết quả nhận hàng khi áp dụng. Nếu size thay không sẵn, thông báo các lựa chọn hợp lệ: chờ khi khách chấp nhận và có nguồn đủ tin (không coi incoming là available), chọn biến thể/mẫu khác với chênh lệch/điều kiện rõ, hoặc đề nghị hoàn theo điều kiện và thẩm quyền. Không hứa ngày chưa biết, không tự giao size gần nhất hay tự refund để đóng case.

Nếu khách chọn món thay có sẵn, kiểm/giữ lượng hợp lệ **trước xác nhận đổi** theo điểm cam kết chung; không chỉ dùng số đã xem trước đó. Hàng cũ về phải nhận/kiểm/cách ly, phần đủ điều kiện mới được bán lại; không nhập/cộng hai lần do ghi trùng hoặc do vừa hủy vừa nhận trả. Tiền chênh/hoàn là luồng có căn cứ, tham chiếu, quyền và chống lặp, không tự động suy từ số hàng đã nhận. Phải giải thích việc đang chờ và điều kiện để đổi/hoàn được xác nhận.

**Lý do:** bảo vệ cả trải nghiệm và tính đúng của hệ thống; không ép khách chịu món khác và không làm tồn ảo để giữ doanh số. Phạm vi chưa có chính sách đổi trong bao nhiêu ngày, bên chịu phí, hoàn một phần/toàn phần cụ thể hoặc thời hạn tiền về đã được duyệt; các tham số đó không bị “đóng” bằng một quyết định hướng lựa chọn.

**Ví dụ minh họa, chưa test:** khách trả M để đổi L, L available = 0; tạo case/đề xuất lựa chọn, không có cam kết L và không cho available âm. Sau đó chỉ còn một L và hai case cùng chọn, chỉ case đạt cam kết hợp lệ nhận được xác nhận, case kia cần phương án khác; món M đang kiểm không tự sẵn bán. Nếu khách không chọn phương án, việc còn chờ/được chuyển người có quyền chứ không đóng như đã phục vụ xong.

**Theo dõi:** OQ-010/007/001 làm rõ hướng nhưng còn policy/TTL/hạn mức và giá chênh; phải đặc tả Phase 4–5 với nguồn/AC. Không gọi đây là chính sách đổi trả hợp pháp đã được thẩm định hoặc cam kết khách hàng thật.

## Chuyển tiếp và quản lý tác động

Các khuyến nghị trên giải quyết **hướng mâu thuẫn** ở mức phân tích mô phỏng, không chứng minh tính năng chạy hoặc doanh thu tăng. CND giữ Draft/Unprioritized; OQ có thể chuyển Partially clarified — Proposed nhưng không Closed khi tiêu chí chi tiết chưa đủ. Không sửa lời của INT-001…006 để làm như stakeholder đã chấp thuận recommendations.

bước 02.05 hợp nhất catalogue; Phase 3 mô hình hóa AS-IS/TO-BE, Phase 4–5 đặc tả/decision/AC, Phase 6 thiết kế, Phase 8 review trước code, Phase 9–11 triển khai/test. Các tình huống cần đưa vào kiểm thử sau gồm tranh SKU cuối, retry/rollback, hết giữ và payment đến muộn, hủy sau giao, sửa phiên bản đã đổi, voucher cap/quota/stacking và đổi size hết hàng; hiện đều **chưa chạy**.
