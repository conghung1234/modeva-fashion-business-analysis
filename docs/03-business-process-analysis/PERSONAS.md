# MODEVA — User Personas (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-004 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 03.01 |
| Trạng thái | 6 proto-persona do BA dựng từ nguồn mô phỏng; chưa nghiên cứu/tuyển người thật |

## Cách sử dụng

Đây là **proto-persona mô phỏng phục vụ học tập**, dùng kiểm phạm vi nhu cầu/hành trình, không phải hồ sơ người dùng đã được xác thực. Không có tên thật, ảnh, tuổi/thu nhập hoặc phân khúc nhân khẩu học suy từ survey. Số persona không đại diện tỷ trọng khách hoặc nhân sự. Hai persona khách có thể là cùng một người ở hai bối cảnh; persona nhân viên đại diện nhiệm vụ, không tăng headcount.

Nguồn là [sáu INT](../02-requirement-elicitation/ELICITATION_PLAN.md), [OBS](../02-requirement-elicitation/OBSERVATION_NOTES.md), [survey](../02-requirement-elicitation/SURVEY_RESULTS.md) và [PP](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md), cùng tác giả mô phỏng nên không độc lập. “Bối cảnh/hành vi/cảm xúc” là giả thuyết do BA đặt, không lời người thật hoặc đặc tính đã quan sát. Dùng để thử tác vụ sau thiết kế, không để tuyên bố adoption/usability đã đạt.

<a id="per-001"></a>
## PER-001 — Khách chọn mua lần đầu từ xa

- **Đại diện/ranh giới:** SH-006, Guest hoặc Customer theo TO-BE, chưa là khách thật. Không tự giả định mọi khách dùng điện thoại; mobile là một kịch bản cần thiết kế và thử.
- **Nhiệm vụ/bối cảnh giả định:** xem một ảnh áo, cần chọn đúng mẫu/màu/size và biết tổng trước khi xác nhận; có thể phải ngắt giữa cuộc trao đổi.
- **Mục tiêu:** biết thông tin nào đáng tin, có đủ size không, cần trả bao nhiêu; nếu kết quả đặt/tiền chưa rõ có đường tra thay trả lại lần nữa.
- **Nhu cầu quan trọng:** ảnh/size guide đúng mẫu, SKU rõ, lượng có thể mua, phần giảm/phí/tổng, kết quả đơn và hỗ trợ; không cần hiểu schema kho hoặc payment callback.
- **Hành vi ứng viên:** hỏi lại khi nhãn size chưa đủ; có thể không mua nếu hết đúng biến thể. Đây là case thiết kế, không kết luận tần suất hoặc conversion.
- **Pain/barrier:** PP-001/002/004/007; ảnh gần giống, giá không rõ hoặc thông báo “xong” thiếu căn cứ. Cảm giác thiếu chắc chắn là giả thuyết, chưa đo mức lo âu/hài lòng.
- **Kịch bản sát nghiệp vụ:** chọn áo size M; hai ảnh gần giống cần phân biệt, mã không tương thích cần giải thích. Checkout TO-BE mất phản hồi thì tra request/đơn gốc, không tự tạo thêm đơn.
- **Tiêu chí thành công dự kiến:** chọn được đúng SKU hoặc biết chưa đủ/hết, xác nhận tổng/địa chỉ và hiểu kết quả/chỗ chờ. Chưa đặt thời gian hoàn thành hoặc tỷ lệ thành công chưa có cơ sở.
- **Trace:** PROC-002/003/004/005/008; FR-002/008/009/013/017/029/031, NFR-008/009; BO-001/002/003/004/007. OQ-001/004/014/017/018/021.
- **Nguồn/kiểm tiếp:** [INT-006/01](../02-requirement-elicitation/interviews/INT-006.md#ans-006-01), [INT-006/04](../02-requirement-elicitation/interviews/INT-006.md#ans-006-04), [SVF-003/004](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-004). Thử chọn SKU/tổng và nhánh chưa rõ sau khi có prototype; hỏi trường hợp dễ mua làm phản ví dụ.

<a id="per-002"></a>
## PER-002 — Khách mua lại và cần đổi size

- **Đại diện:** SH-006 ở bối cảnh mua lại/hậu mãi, không thêm một nhóm stakeholder mới hoặc giả có lịch sử giao dịch thật.
- **Nhiệm vụ:** xác nhận đúng dữ liệu lần mua này, tìm đơn gốc, yêu cầu đổi từ M sang L và biết lựa chọn khi L hết.
- **Mục tiêu:** được hỗ trợ mà không bị gắn nhầm hồ sơ, không phải kể lại mọi chi tiết; không bị tự đổi màu hoặc hứa ngày chưa chắc.
- **Nhu cầu:** xác minh phù hợp, địa chỉ hiện tại, điều kiện được giải thích, kết quả kiểm hàng và nghĩa vụ đổi/hoàn còn chờ; chỉ người đủ quyền được xem dữ liệu.
- **Hành vi ứng viên:** có thể dùng số liên hệ chung, đổi địa chỉ hoặc chưa nhớ mã đơn; không suy mọi khách mua lại đều vậy. Lựa chọn chờ/mẫu khác/hoàn cần hỏi từng trường hợp, không gán ưu tiên mặc định.
- **Pain/barrier:** PP-006/008/004; nhận diện theo tên gần giống, hàng đã gửi về nhưng chưa biết kết quả, size thay hết. Survey có cả9/16 NONE trong nhóm đổi/trả, không coi mọi lần đổi đều tranh chấp.
- **Kịch bản:** hàng M đã nhận ở đơn riêng `SIM-CJ-03`; yêu cầu đổi L, L không có lượng hứa. Chờ kiểm, giải thích phương án theo policy, ghi lựa chọn; chưa hứa miễn phí, số ngày đổi hoặc hoàn thật.
- **Thành công dự kiến:** hồ sơ yêu cầu gắn đúng đơn/người, biết kết quả đã chắc/chờ và đồng ý phương án khả thi; chưa có kết quả thử tác vụ.
- **Trace:** PROC-001/004/009/010, FR-005/020/021/022/029, NFR-001/006; BO-006/008/009. OQ-007/010/018/019.
- **Nguồn/kiểm tiếp:** [INT-006/03](../02-requirement-elicitation/interviews/INT-006.md#ans-006-03), [INT-006/09](../02-requirement-elicitation/interviews/INT-006.md#ans-006-09), [OBS-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004). Kiểm case dữ liệu cũ vẫn đúng và hàng đủ size để không thiết kế chỉ cho ngoại lệ.

<a id="per-003"></a>
## PER-003 — Nhân viên bán quầy kiêm tư vấn tin nhắn

- **Đại diện:** SH-003, E02/E03 là hai nhân viên trong mô hình năm người; persona này đại diện nhiệm vụ chung, không phải nhân viên thứ sáu.
- **Bối cảnh giả định:** phục vụ khách quầy trong khi có tin hỏi size; cần tra đủ nhanh mà vẫn đúng, cuối ca chuyển việc cho E05/E01.
- **Mục tiêu:** ghi một lần thông tin đã xác nhận, không hứa SKU đã dành cho kênh khác, biết việc nào được sửa và việc nào phải chuyển người đủ quyền.
- **Nhu cầu:** tra mẫu/SKU/giá/tồn, xác nhận dữ liệu hiện tại, POS dùng chung nguồn, kết quả thu/đơn rõ và bàn giao có người nhận trách nhiệm.
- **Hành vi ứng viên:** ca quầy đơn giản có thể làm đúng ngay; ca ảnh gần giống/thiếu địa chỉ phải hỏi lại. Không tự đánh giá nhân viên kém kỹ năng hoặc luôn nhập sai.
- **Pain/barrier:** PP-001/002/003/007; copy nhiều mảnh tin, người sau dùng bản cũ, chờ duyệt cả sửa nhỏ. Thêm field/bước duyệt có thể làm ca thường lệ chậm hơn.
- **Kịch bản:** bán một áo đen M250.000đ ở quầy; ca riêng quầy và social cùng hỏi chiếc cuối. Không ưu tiên quầy tùy tiện; kết quả chưa rõ thì tra tham chiếu, không bán offline được hứa sẵn.
- **Thành công dự kiến:** bán đúng hoặc từ chối/chờ có căn cứ, bàn giao được việc dở; thời gian active khác chờ. Mức kỹ năng/thiết bị và thời gian thật chưa được đo.
- **Trace:** PROC-002/004/006/007/013/015, FR-004/006/007/011/016/018, NFR-007/008; BO-001/002/003/007. OQ-002/003/006/012/014/015.
- **Nguồn/kiểm tiếp:** [INT-003/01](../02-requirement-elicitation/interviews/INT-003.md#ans-003-01), [OBS-001](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001), [OBS-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002). Khi có điều kiện, lấy ca thuận lợi/bận/đổi người; không chỉ chọn người thao tác nhanh nhất.

<a id="per-004"></a>
## PER-004 — Nhân viên kho kiểm nhận và soạn hàng

- **Đại diện:** SH-004/E04; một người trong mô hình, không mặc định luôn rảnh để trả lời từng tin nhắn.
- **Nhiệm vụ:** nhận/đếm/kiểm theo SKU, phân biệt đạt/cách ly/thiếu và hàng đã dành, soạn đúng bản đơn; ghi đề nghị điều chỉnh có nguồn.
- **Mục tiêu:** lượng có thể hứa đúng nghĩa, biết ai yêu cầu giữ/nhả/đổi và vì sao; không bị buộc sửa tổng cho khớp phiếu.
- **Nhu cầu:** định danh đúng biến thể, chứng từ, tham chiếu tác động, phần chờ kiểm, quyền đề nghị/duyệt khác nhau; xem lượng đang về như kế hoạch, không có sẵn.
- **Hành vi ứng viên:** có thể xử lý lô nhận nhiều đợt, phát hiện nhãn/mẫu gần giống hoặc hàng lỗi; chưa có số lô/thời gian soạn thật.
- **Pain/barrier:** PP-001/008/009; hàng nhận vật lý bị đưa sẵn bán sớm, lời hứa từ hai kênh, người duyệt vắng hoặc phiếu gửi lại.
- **Kịch bản:** phiếu10 chiếc, nhận9 gồm8 đạt1 lỗi và1 thiếu; hoặc size M hàng trả chờ kiểm trong khi khách muốn L hết. Không tự cộng phần lỗi hoặc tự duyệt đề nghị của mình.
- **Thành công dự kiến:** lượng/nguồn/việc lệch đối chiếu được, không tạo thêm biến động khi gửi lại; không có kết quả kiểm kê thật trong portfolio.
- **Trace:** PROC-007/008/010/011/012; FR-003/010/023/024/025/035/036, NFR-002/004/005; BO-001/008/009. OQ-001/006/010/017.
- **Nguồn/kiểm tiếp:** [INT-004/01](../02-requirement-elicitation/interviews/INT-004.md#ans-004-01), [INT-004/07](../02-requirement-elicitation/interviews/INT-004.md#ans-004-07), [OBS-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006). Thử lô đủ/thiếu/lỗi và thực hiện lặp sau thiết kế; nguồn dữ liệu vẫn mô phỏng.

<a id="per-005"></a>
## PER-005 — Nhân viên xử lý đơn và phối hợp hậu mãi

- **Đại diện:** SH-005/E05; nhiệm vụ vận hành, chưa tự thêm application role mới ngoài tập quyền hạn chế sẽ chốt.
- **Bối cảnh:** nhận bàn giao social, xác nhận bản đơn, phối hợp kho/carrier và giải thích tiến độ với khách; có việc chờ khách, chờ nguồn hoặc chờ quyết định.
- **Mục tiêu:** thấy bản hiện hành và người phụ trách, không phải đoán nhận yêu cầu có nghĩa đã xử lý xong; không hứa thu/hoàn/chặn giao vượt nguồn/quyền.
- **Nhu cầu:** phân biệt đơn/giao/tiền/tác vụ, tham chiếu gốc khi retry, nguồn/mốc, hồ sơ tranh lệch/đổi trả và người quyết định.
- **Hành vi ứng viên:** tra lại khi nguồn báo đã giao mà khách chưa nhận; theo dõi khoản COD khác ngày giao; không mặc định mọi ca có nhân sự khác sẵn hỗ trợ.
- **Pain/barrier:** PP-003/004/005/008; dữ liệu phân tán, mất phản hồi, khách nhắn hủy khi đã bàn giao. Không coi tất cả phản ánh là lỗi khách/carrier.
- **Kịch bản:** đơn riêng đã bàn giao, nhận yêu cầu hủy nhưng chưa có kết quả chặn; thông báo đang kiểm, không nhả hàng/hoàn. Một đơn khác có COD350k/phí25k/chuyển325k ở kỳ sau cần đối soát.
- **Thành công dự kiến:** mỗi việc có đầu mối/kết quả hoặc chờ rõ; khách biết điều gì đã chắc; nguồn tiền/giao truy được. Chưa có SLA/thời gian trả lời được xác nhận.
- **Trace:** PROC-004/005/006/008/009/010/014; FR-007/013/014/015/026/028/032, NFR-004/009; BO-003/004/005/008. OQ-003/007/011/013/019/020.
- **Nguồn/kiểm tiếp:** [INT-005/06](../02-requirement-elicitation/interviews/INT-005.md#ans-005-06), [INT-005/08](../02-requirement-elicitation/interviews/INT-005.md#ans-005-08), [OBS-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007). Kiểm cả thành công/thất bại/chưa rõ, không đóng việc chỉ để sạch hàng đợi.

<a id="per-006"></a>
## PER-006 — Quản lý ca và đối soát quản trị

- **Đại diện:** SH-002/E01. Owner/SH-001 và Admin/SH-009 là stakeholder liên quan; E01 không được gộp thành owner hoặc tự có mọi quyền.
- **Nhiệm vụ:** phân công/bàn giao, xem xét ngoại lệ trong thẩm quyền, đối chiếu số quản trị và đề xuất bổ sung hàng; giới hạn người/ca chưa được xác minh.
- **Mục tiêu:** kiểm rủi ro kho/tiền nhưng không làm nghẽn ca quầy, giải thích số báo cáo/khác kỳ và biết quyền nào chưa có người hợp lệ.
- **Nhu cầu:** sổ nguồn, dòng đối chứng, việc chờ/coverage/missing, field/mốc/tác động cần duyệt và audit; capacity/giờ công có căn cứ trước hứa tiến độ.
- **Hành vi ứng viên:** kiểm nguyên nhân trước quy trách nhiệm; cần xem cả ca không lỗi để cân bằng kiểm soát và tốc độ. Chưa có hành vi/khả năng phân tích dữ liệu thật được quan sát.
- **Pain/barrier:** PP-003/005/009; chỉ có số tổng, giá trị giao bị nhầm tiền ròng, reviewer không độc lập hoặc mọi sửa nhỏ đều dồn lên quản lý.
- **Kịch bản:** số giao350k nhưng chuyển325k ở D3: kiểm phí/kỳ/nguồn thay kết luận mất25k. Đề nghị kho khi owner vắng: xử lý theo quyền chưa chốt, không tự dùng account owner.
- **Thành công dự kiến:** giải thích chênh lệch có nguồn, biết phần chưa đo/chờ và phân công hợp lệ; không gọi báo cáo nhanh là đúng hoặc lấy target1 giờ làm actual.
- **Trace:** PROC-006/010/011/013/014/015; FR-024/026/027/030/037/040, TR-002/004/005; BO-003/005/009. OQ-005/006/007/009/011/012/015/016/021/022.
- **Nguồn/kiểm tiếp:** [INT-002/01](../02-requirement-elicitation/interviews/INT-002.md#ans-002-01), [INT-002/08](../02-requirement-elicitation/interviews/INT-002.md#ans-002-08), [WKS-003](../02-requirement-elicitation/WORKSHOP_NOTES.md#wks-003). Kiểm tác vụ review/đối soát và điểm không đủ thẩm quyền; chưa gọi là khách hàng sign-off.

## Khoảng trống nghiên cứu và handoff

Chưa biết thiết bị/kỹ năng thực tế, khả năng tiếp cận, mức chịu chờ, cách chia ca hoặc nhu cầu theo phân khúc. Không suy những điều đó từ quota24 người mỗi kênh tổng hợp. Nếu áp dụng thật, cần tuyển/nghiên cứu phù hợp và xác nhận giả thuyết; trong portfolio chỉ đóng vai có nhãn, ghi Simulated UAT ở đúng phase khi chạy tác vụ thật trên sản phẩm.

Không persona nào tự phê duyệt policy, TTL, hạn mức hoặc scope; 24 OQ và trạng thái catalogue giữ nguyên. Persona để thử mô hình và UI sau này, không là bằng chứng đã đạt BO hoặc thêm nhân sự/ngân sách.

<!-- p07-persona-refinement:start -->

## bước 07.01 — Refine cho UI/UX (mô phỏng)

Giữ nguyên nội dung/nguồn Phase3 phía trên. Đây là refinement thiết kế Proposed, chưa nghiên cứu hoặc đo tác vụ thật; không đổi headcount/policy hoặc coi gallery là sản phẩm. [UX Foundation](../07-ui-ux-design/UX_FOUNDATION.md), [Screen Register](../07-ui-ux-design/SCREEN_REGISTER.md).

- PER-001: Chọn đúng SKU, hiểu tổng và biết phần chắc/chưa rõ; không phải học thuật ngữ kỹ thuật. Size/màu có tên, guide theo mẫu; breakdown/consent, giỏ chưa giữ và trang tra own intent khi ACK mất. [SCR-001](../07-ui-ux-design/SCREEN_REGISTER.md#scr-001), [SCR-002](../07-ui-ux-design/SCREEN_REGISTER.md#scr-002), [SCR-003](../07-ui-ux-design/SCREEN_REGISTER.md#scr-003), [SCR-004](../07-ui-ux-design/SCREEN_REGISTER.md#scr-004), [SCR-005](../07-ui-ux-design/SCREEN_REGISTER.md#scr-005), [SCR-006](../07-ui-ux-design/SCREEN_REGISTER.md#scr-006), [SCR-007](../07-ui-ux-design/SCREEN_REGISTER.md#scr-007), [SCR-008](../07-ui-ux-design/SCREEN_REGISTER.md#scr-008), [SCR-009](../07-ui-ux-design/SCREEN_REGISTER.md#scr-009), [SCR-043](../07-ui-ux-design/SCREEN_REGISTER.md#scr-043).
- PER-002: Tìm đúng đơn/dữ liệu lần mua, gửi hậu mãi và đọc nhận/kiểm/quyết định/tiền riêng. Own/proof và snapshot rõ; partial qty/case, lựa chọn đổi chỉ ghi nhu cầu trong core, không full exchange giả. [SCR-010](../07-ui-ux-design/SCREEN_REGISTER.md#scr-010), [SCR-011](../07-ui-ux-design/SCREEN_REGISTER.md#scr-011), [SCR-012](../07-ui-ux-design/SCREEN_REGISTER.md#scr-012), [SCR-013](../07-ui-ux-design/SCREEN_REGISTER.md#scr-013), [SCR-014](../07-ui-ux-design/SCREEN_REGISTER.md#scr-014), [SCR-015](../07-ui-ux-design/SCREEN_REGISTER.md#scr-015), [SCR-016](../07-ui-ux-design/SCREEN_REGISTER.md#scr-016), [SCR-017](../07-ui-ux-design/SCREEN_REGISTER.md#scr-017).
- PER-003: Ca quầy/social thường lệ nhanh gọn, ghi đủ nguồn và bàn giao được việc dở. Queue theo người phụ trách, form tối thiểu có phần thiếu, POS không ép account; preview sửa đúng field/mốc. [SCR-018](../07-ui-ux-design/SCREEN_REGISTER.md#scr-018), [SCR-019](../07-ui-ux-design/SCREEN_REGISTER.md#scr-019), [SCR-020](../07-ui-ux-design/SCREEN_REGISTER.md#scr-020), [SCR-021](../07-ui-ux-design/SCREEN_REGISTER.md#scr-021), [SCR-023](../07-ui-ux-design/SCREEN_REGISTER.md#scr-023), [SCR-025](../07-ui-ux-design/SCREEN_REGISTER.md#scr-025).
- PER-004: Đúng SKU/lần thực nhận/mốc kiểm; tách đạt/H/I/phần đã dành và authority. Bảng kiểm theo phần, nguồn/effect không lặp; Kho không có nút duyệt/chạy hoàn, approval tồn riêng capability. [SCR-018](../07-ui-ux-design/SCREEN_REGISTER.md#scr-018), [SCR-022](../07-ui-ux-design/SCREEN_REGISTER.md#scr-022), [SCR-025](../07-ui-ux-design/SCREEN_REGISTER.md#scr-025), [SCR-026](../07-ui-ux-design/SCREEN_REGISTER.md#scr-026), [SCR-027](../07-ui-ux-design/SCREEN_REGISTER.md#scr-027), [SCR-028](../07-ui-ux-design/SCREEN_REGISTER.md#scr-028), [SCR-029](../07-ui-ux-design/SCREEN_REGISTER.md#scr-029), [SCR-030](../07-ui-ux-design/SCREEN_REGISTER.md#scr-030).
- PER-005: Biết việc thuộc ai, đơn/giao/tiền/claim khác nhau và nguồn nào còn chờ. Timeline nhiều chiều, hủy cần evidence handoff, deny/pending có lý do và đường tra cùng tham chiếu. [SCR-018](../07-ui-ux-design/SCREEN_REGISTER.md#scr-018), [SCR-019](../07-ui-ux-design/SCREEN_REGISTER.md#scr-019), [SCR-020](../07-ui-ux-design/SCREEN_REGISTER.md#scr-020), [SCR-021](../07-ui-ux-design/SCREEN_REGISTER.md#scr-021), [SCR-024](../07-ui-ux-design/SCREEN_REGISTER.md#scr-024), [SCR-015](../07-ui-ux-design/SCREEN_REGISTER.md#scr-015), [SCR-017](../07-ui-ux-design/SCREEN_REGISTER.md#scr-017), [SCR-034](../07-ui-ux-design/SCREEN_REGISTER.md#scr-034).
- PER-006: Xét ngoại lệ đúng thẩm quyền và đối chiếu số có grain/kỳ/as-of/coverage. Request/approve/execute tách; kiểm độc lập theo người thật; báo cáo mở dòng nguồn, thiếu khác0. [SCR-018](../07-ui-ux-design/SCREEN_REGISTER.md#scr-018), [SCR-020](../07-ui-ux-design/SCREEN_REGISTER.md#scr-020), [SCR-024](../07-ui-ux-design/SCREEN_REGISTER.md#scr-024), [SCR-030](../07-ui-ux-design/SCREEN_REGISTER.md#scr-030), [SCR-031](../07-ui-ux-design/SCREEN_REGISTER.md#scr-031), [SCR-032](../07-ui-ux-design/SCREEN_REGISTER.md#scr-032), [SCR-033](../07-ui-ux-design/SCREEN_REGISTER.md#scr-033), [SCR-034](../07-ui-ux-design/SCREEN_REGISTER.md#scr-034), [SCR-035](../07-ui-ux-design/SCREEN_REGISTER.md#scr-035), [SCR-036](../07-ui-ux-design/SCREEN_REGISTER.md#scr-036), [SCR-037](../07-ui-ux-design/SCREEN_REGISTER.md#scr-037), [SCR-038](../07-ui-ux-design/SCREEN_REGISTER.md#scr-038).

<!-- p07-persona-refinement:end -->
