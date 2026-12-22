# MODEVA — Quy tắc trả hàng và liên kết hoàn tiền core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-094 |
| Phần / phiên bản | bước 05.03 / 0.1 |
| Trạng thái | Draft/Proposed; mọi yêu cầu/hàng/số tiền/tình huống đều mô phỏng |
| Scope | FR-020/022 core; FR-021 workflow đổi đầy đủ giữ ngoài core |

Refinement của [BRL-026/027/028/029](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), từ [UC-018](../04-requirements-specification/use-cases/UC-018.md), [FRD](../04-requirements-specification/FRD.md), [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md). Tái dùng [inventory rules](INVENTORY_RULES.md) và [payment/refund rules](PAYMENT_RULES.md), không tạo công thức/sổ tiền-kho cạnh tranh.

<a id="return-eligibility"></a>
## Tiếp nhận khác quyết định đủ điều kiện

| Bước | Actor/action và điều kiện |
|---|---|
| Gửi yêu cầu | Customer own/Guest đủ proof hoặc Sales/Manager đúng scope qua return.request. Lưu đơn/dòng/SKU/lượng/lý do/bằng chứng và tham chiếu; client eligible=true không phải quyết định |
| Đối chiếu phần yêu cầu | Kiểm đúng SKU/dòng đã giao, phần đã nhận trả/đổi hoặc đã nhận xử lý, không xét trùng cùng phần ở hai case. Request mới vẫn được lưu đúng phạm vi, chưa tự cấp thêm quyền trả |
| Nhận/kiểm | Warehouse qua return.inspect_goods theo nguồn thực; Manager theo capability. Người kiểm phân loại, không tự approve refund hoặc chọn giá/chênh lệch |
| Xét eligibility/phương án | return.assess_eligibility chỉ người đủ authority/policy. Thiếu điều kiện thì chờ/từ chối có nguồn; Admin kỹ thuật không tự được quyền nghiệp vụ |
| Tiền/kho/giao tiếp | Hoàn qua workflow riêng; nhận/kiểm/đủ bán qua receipt/journal riêng. Thể hiện việc còn và người phụ trách, không gọi case xong chỉ vì đã gửi/nhận hàng |

Ví dụ lượng mô phỏng: dòng đã giao3, thực nhận trả1, không có phần pending khác thì phần có thể xét mới tối đa2 nếu policy cho phép. Nếu có1 phần khác đã nhận xử lý/chờ nhận thì đối chiếu phần không trùng trước xét thêm; không trừ cùng phần hai lần sau khi pending đã thành thực nhận. Gửi yêu cầu khác ID không tự thành lượng mới hợp lệ; cũng không tự gộp case chỉ vì cùng tên/số điện thoại.

Chỉ ghi yêu cầu nghiệp vụ sau kiểm quyền/scope phù hợp; “giữ cả yêu cầu bị từ chối” không cấp quyền đọc hoặc tạo case vào đơn người khác. Giữ lý do/evidence/consent, phần được xét và phần chưa đủ căn cứ, kể cả khách không đồng ý kết luận. Nếu cần bổ sung/xem lại thì giữ lịch sử, không xóa lần từ chối để đẹp tỷ lệ.

<a id="return-window"></a>
## Thời hạn, điều kiện và từ chối

Thời hạn W, mốc bắt đầu, đơn vị, timezone, quy ước biên và việc xét theo ngày gửi yêu cầu hay ngày nhận vật lý phải có policy/nguồn được quyết định. Chưa tự chọn7/30 ngày hoặc lấy giờ nhập thay giờ sự kiện. Kiểm bản điều kiện áp dụng cho đơn theo policy, không tự lấy điều kiện hiện hành để từ chối đơn cũ.

| Tình huống | Kết quả kỳ vọng |
|---|---|
| Trong hạn, đúng SKU/lượng/tình trạng theo policy, đủ căn cứ | Có thể đưa phương án lên người đủ authority xét; chưa đồng nghĩa đã hoàn/đủ bán |
| Quá hạn theo mốc/policy rõ và đã xác minh không có ngoại lệ áp dụng | Có thể ghi từ chối theo lý do/version/bằng chứng, giải thích và giữ case; không xóa yêu cầu |
| Quá hạn nhưng hàng lỗi/ngoại lệ chưa có rule hoặc mốc còn thiếu | Chờ người có authority xét/tra nguồn, không tự từ chối chỉ bằng số ngày |
| Sai mẫu/không rõ SKU, lượng vượt phần có thể xét | Ghi phần lệch/từ chối hoặc chờ xác minh phù hợp, không gán SKU gần giống hoặc nhận tất cả bằng cờ client |
| Thiếu policy nhãn/tình trạng/phí hoặc chưa đủ bằng chứng | Giữ chờ/bổ sung theo phạm vi, không hứa miễn phí/đã đủ điều kiện hoặc tự lấy giá trị0 |
| Đủ điều kiện xét hoàn nhưng hàng không đủ bán lại | Vẫn xét nghĩa vụ hoàn theo policy/nguồn tiền, hàng lỗi giữ cách ly; không bắt mọi món đạt rồi mới nhận case |

Các guard “đủ điều kiện” là điều kiện ca mô phỏng, không xác nhận [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007)/[OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010) đã đóng. Với hủy trước giao/ca không cần nhận vật lý theo policy, ghi không áp dụng có căn cứ thay vì tạo phiếu nhận giả hoặc ép trả hàng chưa giao.

<a id="return-receipt"></a>
## Nhận hàng về, hàng lỗi và chống cộng trùng

Carrier callback/ảnh khách gửi không chứng minh shop đã nhận đủ. Ghi thực nhận theo lần/SKU/phần, đạt/lỗi/chờ/thiếu khác lượng khách khai. Hàng nhận chưa đủ bán vào H, hàng chưa rõ SKU cách ly chưa định danh; chỉ phần kiểm đạt và được xác nhận đúng quyền mới H→Q. Nhận vật lý và kiểm sau là hai loại tác động có liên kết, không tạo hai lần nhập cho cùng hàng.

**Fixture mô phỏng:** nhận2 món vào H2, kiểm1 đạt/1 lỗi hoặc chờ cho Q1/H1/R0/A1. Nếu policy cho phép xét hoàn cả hai thì đó là eligibility tiền, không làm Q2/A2. Refund chỉ từ capture/quyết định/trần, không mặc định số món×giá hiện hành. Retry cùng lần nhận/kiểm trả kết quả gốc; lần giao thực khác cần nguồn riêng, không gộp chỉ vì cùng SKU/lượng.

Hàng đã xuất quay về không còn reservation cũ để nhả; không vừa nhả R đã kết thúc vừa nhập Q. Hàng trả không giảm I của đơn nhập mua khác. Trả một phần ở cấp dòng/case, chưa ép toàn Order Returned hoặc Completed; xem [state rules](ORDER_STATE_RULES.md).

<a id="exchange-boundary"></a>
## Hết size/màu, SKU thay và chênh lệch

Core lưu nhu cầu/lựa chọn và đường xử lý hợp lệ; **không có nút đổi trọn workflow FR-021 giả**. Phân tích phần đổi đầy đủ dưới đây giữ để thiết kế phần sau, không đổi release hoặc cấp story ngoài core.

SKU thay phải đúng tổ hợp thực bán, A đủ và được cam kết qua nguồn chung trước hứa. Query còn hàng chưa là giữ; H/I hoặc mẫu gần giống không thay đúng size khách chọn. A0/chưa rõ: ghi lựa chọn chờ có nguồn, món khác/chênh lệch có consent, hoặc đề nghị hoàn theo điều kiện. Không ép size gần, hứa ngày hàng về chưa có nguồn, tạo kho giả hoặc tự refund khi khách chưa chọn.

| Ví dụ mô phỏng sau khi policy/nguồn/consent đủ | Cách hiểu chênh lệch, chưa thực thi đổi trong core |
|---|---|
| Giá trị đối trừ cũ đã duyệt350.000, SKU mới400.000 | Δ=+50.000 cần xét thu thêm mock theo nguồn, chưa tự ghi đã thu |
| Giá trị đối trừ cũ đã duyệt350.000, SKU mới300.000 | Δ=−50.000 là phương án cần xét hoàn/đối trừ theo policy/trần tiền, chưa tự gửi hoàn |
| Giá trị đối trừ/phân bổ giảm giá/phí chưa rõ | Chưa chốt Δ/tổng, giữ phương án chờ; không lấy giá catalogue cũ/mới tùy tiện |

Giá trị đối trừ phải xét phần đã xử lý khác, không vừa dùng toàn giá trị cũ đổi hàng vừa hoàn trùng khoản đó. Giá/size/ưu đãi snapshot đơn cũ giữ nguyên; đơn/SKU thay có nguồn giá và consent riêng. Đổi/trả làm giỏ còn lại dưới minimum không tự hồi tố giá đơn cũ hoặc khôi phục mọi quota; phân bổ/khôi phục cần [promotion rule](PROMOTION_RULES.md#usage-restoration) đã quyết định.

<a id="refund-link"></a>
## Liên kết hoàn tiền và quyền

Case đủ eligibility chưa là khoản thu hợp lệ hoặc đã hoàn. Customer/Sales chỉ refund.request theo scope; approve/execute qua người đủ authority và reviewer khi policy yêu cầu, owner hai account vẫn một người. Thiếu capture/nguồn/quyết định giữ chờ, COD đã xác minh chưa thu không có capture để hoàn; chưa rõ khác0.

Tái dùng L=C−Rf−P tại [Payment Rules](PAYMENT_RULES.md#refund-cap). Phần hoàn đề nghị phải được phân bổ theo nguồn/policy, không tự hoàn phí vận chuyển/hoàn toàn tiền khi trả một phần. Khi nhận thực hiện tái kiểm và ghi nghĩa vụ nhất quán; nguồn thành công nhưng posting chưa rõ vẫn chiếm trần, tra operation cũ thay gửi lại. Refund không tự cộng tồn, hủy/Returned đơn hoặc trả lượt coupon.

<a id="return-trace"></a>
## Trace và đầu vào giao diện

| Story / UC | AC đã có | Điểm được làm rõ, chưa là kết quả test |
|---|---|---|
| [US-018](../04-requirements-specification/user-stories/US-018.md) / UC-018 | [AC-052](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-052), [053](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-053), [054](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-054) | Tiếp nhận/case own khác eligibility, giữ từ chối/chờ và nhận kiểm có nguồn |
| [US-030](../04-requirements-specification/user-stories/US-030.md) / UC-018/020 | [AC-088](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-088), [089](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-089), [090](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-090) | Kiểm từng phần, hàng lỗi/đủ xét hoàn khác đủ bán, không nhận/nhập hai lần |
| [US-019](../04-requirements-specification/user-stories/US-019.md) / UC-018/019 | [AC-055](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-055), [056](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-056), [057](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-057) | Chỉ gửi đề nghị, không approve/execute, kết quả chưa rõ tra cùng tham chiếu |

Form khách chọn dòng/SKU/lượng, lý do và bằng chứng đúng phạm vi; giữ dữ liệu khi lỗi, nêu phần vượt/thiếu và trạng thái chờ rõ. Trang case tách “Yêu cầu”, “Hàng đã nhận/kiểm”, “Quyết định”, “Tiền/việc còn”. Phần từ chối có lý do và cách bổ sung phù hợp, không chỉ đổi màu đỏ. UI kho không có nút duyệt hoàn; khách không raw ledger hoặc quyền staff. Dùng [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff), chưa Screen ID/prototype/UX test.

[Decision Table eligibility](PROMOTION_RETURN_DECISION_TABLES.md#pr-dt03) và [fixture trả hàng](PROMOTION_RETURN_DECISION_TABLES.md#promotion-return-fixtures) giữ rõ điều kiện từ chối/chờ/xét, không tự chuyển thành refund hoặc nhập kho.
