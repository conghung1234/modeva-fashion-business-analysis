# MODEVA — Pain Point Analysis (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-010 |
| Version / ngày soạn | 0.1 / 2026-12-19 |
| Phần | bước 02.04 |
| Trạng thái | Tổng hợp giả thuyết nghiệp vụ từ nguồn mô phỏng, chưa xác thực thị trường/doanh nghiệp |
| Revision | 0.1: chín pain point có nguồn, phản ví dụ, hướng xử lý và cách kiểm tiếp |

## Cách đọc bằng chứng và đánh giá ảnh hưởng

PP là góc phân tích vấn đề, không phải Requirement ID. Mỗi PP nối [PB](../01-project-initiation/PROBLEM_STATEMENT.md), [BO](../01-project-initiation/BUSINESS_OBJECTIVES.md), candidate, OQ và nguồn cụ thể. Không tạo thêm PB/BO hoặc nhân số requirement theo số nguồn. Tần suất survey chỉ là số dòng được tạo bởi [generator/codebook](SURVEY_QUESTIONNAIRE.md); [báo cáo](SURVEY_RESULTS.md) tính trực tiếp CSV. OBS là walkthrough giấy, WKS là role-play; cùng một tác giả AI hỗ trợ, không phải ba phương pháp độc lập chứng minh cùng sự thật.

**Mọi PP có độ tin cậy ngoài thực tế: chưa xác thực.** “Ảnh hưởng cao” dưới đây chỉ nghĩa nếu tình huống xảy ra sẽ tác động cam kết hàng/tiền, khách hoặc tính toàn vẹn; không phải điểm xác suất, RPN hay MoSCoW. Hướng xử lý là Proposed, cần phân loại/phân rã và lý do ưu tiên ở bước 02.05. Số 400 yêu cầu/tháng, 4% thiếu hàng, 8% lỗi nhập, 12 phút và 6 giờ báo cáo vẫn là assumption Phase 1, không được thay bằng tỷ lệ khảo sát tổng hợp.

<a id="pp-001"></a>
## PP-001 — Còn trên bảng nhưng không còn đúng biến thể có thể hứa

**Liên kết:** PB-001 → BO-001; CND-002/014/015/018/019/020. **Actor/mốc:** bán hàng–kho–ORD khi xác nhận mẫu/màu/size, nhận hàng hoặc kết quả gửi lại chưa rõ. **Ảnh hưởng nếu xảy ra:** cao vì hai lời hứa cho một chiếc hoặc hứa cả phần hàng lỗi/đã dành.

**Căn cứ mô phỏng:** [INT-004/03](interviews/INT-004.md#ans-004-03), [OBS-003](OBSERVATION_NOTES.md#obs-003), [OBS-006](OBSERVATION_NOTES.md#obs-006), [WSD-001](WORKSHOP_NOTES.md#wsd-001). [SVF-002](SURVEY_RESULTS.md#svf-002): 6/72 (8,3%) báo thiếu sau xác nhận, 10/72 (13,9%) biết thiếu trước, 50/72 (69,4%) NONE, 6/72 (8,3%) NO_RECALL. Đây không phải tỷ lệ hủy MODEVA; hai loại thiếu không gộp thành KPI-001.

**Nguyên nhân ứng viên:** thiếu một mốc cam kết chung, nhầm lượng vật lý với lượng đủ điều kiện/chưa dành và định danh biến thể chưa rõ. Survey không chứng minh các nguyên nhân kỹ thuật này. **Hướng xử lý:** giữ CFX-001, tra đúng SKU và điều chỉnh có chứng từ; không giữ khi chỉ xem/giỏ, không ưu tiên kênh tùy tiện. **Kiểm tiếp:** OQ-001/010 còn Partially clarified — Proposed; OQ-017/019 Open. Cần sổ yêu cầu kể cả thất bại, mốc cam kết/nhả, nguyên nhân thiếu và kiểm invariant đồng thời ở phase sau.

<a id="pp-002"></a>
## PP-002 — Dữ liệu đơn sai hoặc bản sửa không tới người đang xử lý

**Liên kết:** PB-002 → BO-002; CND-001/004/006/017/018. **Actor/mốc:** bán hàng/ORD nhập nháp, khách xác nhận, kho/giao dùng bản đã chốt. **Ảnh hưởng nếu xảy ra:** cao khi sai SKU/số lượng/địa chỉ dẫn giao sai hoặc thay đổi kho/tiền không có căn cứ.

**Căn cứ mô phỏng:** [INT-003/03](interviews/INT-003.md#ans-003-03), [INT-005/03](interviews/INT-005.md#ans-005-03), [OBS-002](OBSERVATION_NOTES.md#obs-002), [OBS-005](OBSERVATION_NOTES.md#obs-005), [WSD-003](WORKSHOP_NOTES.md#wsd-003). Survey không hỏi số lỗi do nhân viên gõ; SIZE_INFO 17/72 là ưu tiên thông tin, không phải bằng chứng tỷ lệ nhập sai.

**Nguyên nhân ứng viên:** copy tin/ảnh sang phiếu rời, thiếu phân biệt nháp–đã xác nhận và không nhận biết phiên bản sau sửa. **Hướng xử lý:** kiểm dữ liệu theo bước, xác nhận tác động trước sửa, giữ căn cứ giá; kiểm theo field × mốc × tác động của CFX-003. **Phản ví dụ:** [OBS-001](OBSERVATION_NOTES.md#obs-001) đúng ngay, không nên khóa mọi sửa nhỏ hoặc bắt duyệt mọi đơn. **Kiểm tiếp:** OQ-002 Open, OQ-003/006 Partially clarified — Proposed; cần log trước/sau/lý do và rà nguyên nhân để tách lỗi nhập với khách đổi ý, không lấy tổng lượt sửa làm tỷ lệ lỗi.

<a id="pp-003"></a>
## PP-003 — Tra cứu và bàn giao phân tán làm phát sinh hỏi lại

**Liên kết:** PB-003 → BO-003, hỗ trợ BO-002/004; CND-001/003/012/016/017. **Actor/mốc:** E03 nhận tin, E05 tiếp nhận và nhân viên đổi ca. **Ảnh hưởng nếu xảy ra:** tăng công tìm dữ liệu, bỏ việc hoặc chậm phản hồi; mức công chưa đo.

**Căn cứ mô phỏng:** [INT-003/01](interviews/INT-003.md#ans-003-01), [INT-005/01](interviews/INT-005.md#ans-005-01), [OBS-002](OBSERVATION_NOTES.md#obs-002), [WSD-006](WORKSHOP_NOTES.md#wsd-006). QUICK_ENTRY có 7/72 lựa chọn ở [SVF-003](SURVEY_RESULTS.md#svf-003), chỉ là ưu tiên giả lập; không đo giờ công, adoption hoặc tốc độ màn hình.

**Nguyên nhân ứng viên:** không rõ ai phụ trách/đang chờ gì, một yêu cầu bị tách nhiều mẩu và thiếu thông tin đúng lúc. **Hướng xử lý:** liên kết yêu cầu, việc chờ và bàn giao; thử chuỗi tác vụ thường lệ/ngoại lệ trước áp dụng. Không giả giải quyết bằng thêm nhiều trạng thái hoặc bỏ kiểm dữ liệu để nhanh. **Phản ví dụ:** ca quầy OBS-001 đã đơn giản. **Kiểm tiếp:** OQ-012/015 Open; số 155 giây chủ động + 180 giây chờ = 335 giây ở OBS-002 là phép tính dựng cảnh. Muốn đo BO-003 cần mẫu ca tương đương, công từng bước/người và cách xử lý đa nhiệm, không trộn chờ khách vào active handling.

<a id="pp-004"></a>
## PP-004 — Nhận yêu cầu bị hiểu thành hoàn tất; đã giao bị hiểu thành đã thu

**Liên kết:** PB-004 → BO-004/005, hỗ trợ BO-008; CND-008/011/015/017/021. **Actor/mốc:** ORD–khách–quản lý khi hủy/giao/thu và phản hồi kết quả chưa rõ. **Ảnh hưởng nếu xảy ra:** cao vì thông báo sai, thu/hoàn lặp hoặc bỏ nghĩa vụ còn chờ.

**Căn cứ mô phỏng:** [INT-005/04](interviews/INT-005.md#ans-005-04), [INT-005/05](interviews/INT-005.md#ans-005-05), [OBS-004](OBSERVATION_NOTES.md#obs-004), [OBS-007](OBSERVATION_NOTES.md#obs-007), [WSD-002](WORKSHOP_NOTES.md#wsd-002). [SVF-009](SURVEY_RESULTS.md#svf-009): 5/17 yêu cầu hủy PENDING_UNKNOWN, 4/17 NOT_STOPPED, 6/17 CANCELLED_CONFIRMED, 2/17 NO_RECALL. [SVF-011](SURVEY_RESULTS.md#svf-011): 4/25 ONLINE có YES, 20/25 NO, 1/25 NO_RECALL. Không cộng hai mẫu điều kiện vì có thể trùng dòng.

**Nguyên nhân ứng viên:** gộp đơn/giao/tiền và kết quả sự kiện vào một nhãn, thiếu nguồn/giờ sự kiện và đầu mối kiểm. **Hướng xử lý:** tách tác vụ hủy với kết quả, giữ nguồn đối chứng và nhánh chưa rõ/tranh lệch; không tự sửa theo một phía. **Phản ví dụ:** nhiều dòng không gặp uncertainty, không kết luận mọi giao dịch online lỗi. **Kiểm tiếp:** OQ-011/019/020 Open, OQ-013 Partially clarified — Proposed; cần ma trận mốc, đối chứng giờ và nhánh nhận lặp/đến muộn. CFX-002 không tự thay tám trạng thái đơn gốc; survey không đo KPI ghi mốc trong 15 phút.

<a id="pp-005"></a>
## PP-005 — Báo cáo không đối chiếu được nguồn, khác kỳ và khoản khấu trừ

**Liên kết:** PB-005 → BO-005; CND-008/011/013/020. **Actor/mốc:** owner/quản lý/ORD tổng hợp tháng và quyết định nhập hàng. **Ảnh hưởng nếu xảy ra:** cao về quyết định quản trị, chưa có số thiệt hại.

**Căn cứ mô phỏng:** [INT-001/04](interviews/INT-001.md#ans-001-04), [INT-002/08](interviews/INT-002.md#ans-002-08), [INT-005/08](interviews/INT-005.md#ans-005-08), [OBS-007](OBSERVATION_NOTES.md#obs-007), [WSD-006](WORKSHOP_NOTES.md#wsd-006). **Không có câu survey trực tiếp về báo cáo nội bộ.** Không mượn độ rõ giá của khách để chứng minh tính đúng dashboard.

**Nguyên nhân ứng viên:** định nghĩa chỉ tiêu/cut-off khác nhau; dòng thu COD ròng bị so trực tiếp với giá trị hàng; hoàn/hủy/đối soát khác kỳ và dữ liệu nhập lặp. **Hướng xử lý:** chỉ tiêu có nguồn/tham chiếu, tách giá trị hàng/giảm/phí/thu/hoàn; đối chiếu tổng với drill-down và theo dõi pending. **Phản ví dụ:** chênh 25.000đ trong ví dụ 350.000đ/325.000đ có thể giải thích bằng phí, không tự là thiếu tiền. **Kiểm tiếp:** OQ-005/008/012 Open; cần fixture hủy/hoàn/khác kỳ và dữ liệu bán theo SKU để kiểm sản phẩm bán chạy, không chỉ màn hình tổng. Chưa xác nhận 6 giờ công/tháng hoặc khoản tiết kiệm thành tiền mặt.

<a id="pp-006"></a>
## PP-006 — Dùng lại dữ liệu nhanh nhưng có nguy cơ nhận nhầm khách

**Liên kết:** PB-006 → BO-006, hỗ trợ BO-002/009; CND-007/010. **Actor/mốc:** bán hàng/ORD tra khách cũ, tiếp nhận địa chỉ mới, xem lịch sử hậu mãi. **Ảnh hưởng nếu xảy ra:** cao về gắn sai đơn, giao sai hoặc lộ lịch sử.

**Căn cứ mô phỏng:** [INT-003/08](interviews/INT-003.md#ans-003-08), [INT-006/03](interviews/INT-006.md#ans-006-03), [INT-006/07](interviews/INT-006.md#ans-006-07), [OBS-002](OBSERVATION_NOTES.md#obs-002), [WSD-004](WORKSHOP_NOTES.md#wsd-004). SQ-18 chỉ có note mẫu về nhập/xác nhận, không có trường đo hồ sơ trùng hoặc hành vi dùng chung số. Không định lượng PP này từ survey.

**Nguyên nhân ứng viên:** định danh và địa chỉ bị đồng nhất, copy dữ liệu cũ như mặc định đúng, thiếu quyền xem/tiêu chí gộp. **Hướng xử lý:** xác minh trước dùng lại, xác nhận địa chỉ lần mua và giữ quan hệ khách–đơn có căn cứ; trường hợp không chắc có đường xử lý. **Phản ví dụ:** khách có thể xác nhận dữ liệu cũ đúng, không bắt nhập lại toàn bộ hay bắt account để giải quyết mọi ca. **Kiểm tiếp:** OQ-018 Open; cần mẫu tổng hợp số dùng chung/tên gần giống/khách đổi địa chỉ, quy tắc gộp và quyền. Chưa đặt tỷ lệ trùng giả làm actual BO-006.

<a id="pp-007"></a>
## PP-007 — Điều kiện ưu đãi và căn cứ giá không thống nhất

**Liên kết:** PB-007 → BO-007, hỗ trợ BO-002/009; CND-004/005/006. **Actor/mốc:** khách đưa mã, bán hàng giải thích tổng, quản lý xử lý ngoại lệ và hoàn sau giảm. **Ảnh hưởng nếu xảy ra:** cao vì lời hứa giá sai hoặc giảm ngoài thẩm quyền.

**Căn cứ mô phỏng:** [INT-003/06](interviews/INT-003.md#ans-003-06), [INT-006/04](interviews/INT-006.md#ans-006-04), [OBS-005](OBSERVATION_NOTES.md#obs-005), [WSD-003](WORKSHOP_NOTES.md#wsd-003). [SVF-008](SURVEY_RESULTS.md#svf-008) có 9/31 (29,0%) UNCLEAR, 21/31 EASY và 1/31 NO_RECALL; 41 dòng không thử ưu đãi không được tính là hiểu rõ. TOTAL_PRICE là 15/72 ở SVF-003, không chứng minh mong muốn cộng dồn.

**Nguyên nhân ứng viên:** điều kiện mã, tương thích giảm theo cấp và nguồn giá xác nhận chưa rõ; ảnh chương trình cũ bị coi như policy hiện hành. **Hướng xử lý:** hiển thị căn cứ tiền hàng/giảm/phí/tổng, lý do mã không hợp lệ và lịch sử đã chốt; core một mã cấp đơn theo CFX-004 nhưng vẫn phải làm quy tắc full scope stacking. **Kiểm tiếp:** OQ-003/004 Partially clarified — Proposed; chốt ngưỡng, trần, nhóm hàng, làm tròn/thuế/phí, thay đổi và phân bổ hoàn trước BRL. Phép tính 350.000/370.000 đúng trong fixture không chứng minh chương trình có lợi hoặc đã được duyệt.

<a id="pp-008"></a>
## PP-008 — Hứa đổi khi hết size hoặc đưa hàng trả vào bán trước kiểm

**Liên kết:** PB-008 → BO-008, hỗ trợ BO-001/004; CND-002/008/009/019/021. **Actor/mốc:** khách–ORD–kho khi yêu cầu, nhận và quyết định đổi/trả. **Ảnh hưởng nếu xảy ra:** cao vì thất hứa đổi, bán phần không đạt hoặc hoàn sai căn cứ.

**Căn cứ mô phỏng:** [INT-004/09](interviews/INT-004.md#ans-004-09), [INT-006/09](interviews/INT-006.md#ans-006-09), [OBS-004](OBSERVATION_NOTES.md#obs-004), [WSD-004](WORKSHOP_NOTES.md#wsd-004). [SVF-010](SURVEY_RESULTS.md#svf-010): chỉ 16 dòng đã nhận và yêu cầu đổi/trả, trong đó 3 SIZE_UNAVAILABLE, 4 POLICY_UNCLEAR và **9 NONE**. Không có WAITING_OUTCOME trong fixture; tình huống chờ kiểm được dựng riêng, không nhận là câu trả lời survey.

**Nguyên nhân ứng viên:** gộp nhận vật lý với đủ điều kiện bán, chưa kiểm tồn thay thế trước hứa và thiếu cách lấy lựa chọn khách. **Hướng xử lý:** CFX-005: kiểm eligibility/tình trạng, giữ phần chờ kiểm, đề xuất lựa chọn có consent; không tự hoàn/đổi khác màu hoặc cộng lại tồn. **Kiểm tiếp:** OQ-007/010/013 Partially clarified — Proposed; cần điều kiện theo đơn/SKU, chứng cứ, phí/thời hạn, quyền quyết định, nguồn tiền và ảnh hưởng số lượng. Không dùng 3/16 để suy tỷ lệ đổi size của mọi khách hoặc SLA hậu mãi.

<a id="pp-009"></a>
## PP-009 — Quyền sửa/duyệt và dấu vết chưa đủ để quy trách nhiệm

**Liên kết:** PB-009 → BO-009, hỗ trợ BO-001/002; CND-004/010/015/019. **Actor/mốc:** người sửa giá/tồn/trạng thái, người duyệt và owner/Admin kiêm nhiệm. **Ảnh hưởng nếu xảy ra:** cao vì thay đổi tài chính/tồn khó truy nguyên hoặc người tạo tự duyệt không được nhận diện.

**Căn cứ mô phỏng:** [INT-002/07](interviews/INT-002.md#ans-002-07), [INT-004/07](interviews/INT-004.md#ans-004-07), [INT-005/07](interviews/INT-005.md#ans-005-07), [OBS-006](OBSERVATION_NOTES.md#obs-006), [WSD-005](WORKSHOP_NOTES.md#wsd-005), [CFX-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003). **Không có survey khách đo quyền/audit**; payment uncertainty không chứng minh gian lận hoặc sai permission.

**Nguyên nhân ứng viên:** quyền theo tên vai trò quá rộng, thiếu điều kiện field/mốc/tác động và nhầm hai account với hai người. **Hướng xử lý:** phạm vi thao tác rõ, kiểm phía server khi triển khai, audit trước/sau/lý do/tham chiếu; mô tả giới hạn kiêm nhiệm và kiểm soát bù. **Phản ví dụ:** không phải mọi sửa địa chỉ đều cần owner; phải cân bằng BO-003. **Kiểm tiếp:** OQ-006 Partially clarified — Proposed; cần ma trận quyền/ủy quyền/hạn mức, tình huống từ chối và coverage cả quyền lẫn audit. Chưa có kết quả test bảo mật hoặc đạt 100% BO-009.

## Đào sâu nguyên nhân ứng viên, không giả kết luận thực địa

**Chuỗi PP-001:** hai lời hứa cho chiếc cuối → hai bên cùng đọc lượng 1 trước cam kết → không có điểm xác lập cam kết dùng chung trong tình huống thủ công → lượng có mặt/được bán/đã dành chưa phân biệt → thiếu định nghĩa và chủ thể chịu trách nhiệm cập nhật. Đây là chuỗi giả thuyết từ OBS-003, cần kiểm từng mắt bằng sổ yêu cầu, mốc giữ/nhả và thực hành của từng vai; không kết luận chỉ cần “realtime” là đủ.

**Chuỗi PP-005:** chênh số giao và tiền về → thu ròng bị so với giá trị hàng → phí và khác kỳ chưa tách → chỉ tiêu/cut-off/nguồn đối chứng chưa cùng định nghĩa → thiếu hợp đồng dữ liệu báo cáo và đường truy ngược. OBS-007 có lời giải hợp lệ cho một ca, chưa chứng minh đây là nguyên nhân của mọi chênh lệch; còn phải kiểm hoàn/hủy, dữ liệu thiếu và trùng.

## Handoff đúng phần tiếp theo

Chuyển chín PP và 21 CND cùng nguồn/giới hạn sang bước 02.05 để phân loại và đánh giá ưu tiên theo BO, nghĩa vụ, rủi ro, phụ thuộc và công sức. Không loại PP-005/009 vì không có phiếu survey, không xếp SIZE_INFO tự động cao hơn tính toàn vẹn kho/tiền chỉ vì nhiều lựa chọn hơn. Survey không xác nhận baseline, không là nghiệm thu hoặc kiểm thử sản phẩm.

Giữ 20 OQ: 7 Partially clarified — Proposed, 13 Open, 0 Closed. Sáu WSD Proposed không là sign-off; requirement catalogue/BR/FR/MoSCoW chưa làm ở bước 02.04. Build/test/UAT/pilot sản phẩm **Not Run**.
