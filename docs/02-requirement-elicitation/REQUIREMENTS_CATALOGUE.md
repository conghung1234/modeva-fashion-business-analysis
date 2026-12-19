# MODEVA — Requirements Catalogue (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-011 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | P02-05 |
| Trạng thái | Catalogue elicitation Proposed/Needs clarification; chưa baseline, phê duyệt hoặc triển khai |
| Revision | 0.1: hợp nhất nguồn P02-01…04 và phạm vi prompt, CSV là nguồn chỉnh sửa |

## Nguồn và quy ước

Đây là **mô phỏng phục vụ học tập**, không thu yêu cầu doanh nghiệp thật. [CSV chuẩn](requirements-catalogue.csv) chứa đầy đủ từng trường; [script](../../scripts/requirements_pipeline.py) đọc/kiểm và sinh bản này, không tạo ứng dụng. CSV là nguồn chỉnh sửa, không sửa riêng Markdown rồi để hai bản lệch nhau.

Nguồn từ sáu transcript/ba biên bản, năm CFX, survey tổng hợp, OBS/WKS/PP và Project Scope/prompt. Mục có nguồn Prompt/Scope là yêu cầu sản phẩm hoặc suy luận BA từ phạm vi, không được gọi là phát biểu khách hàng. CND giữ dấu vết nhu cầu nguồn; một CND có thể tách nhiều loại yêu cầu, nhiều CND có thể hợp nhất vào một yêu cầu. Không lấy số lần nhắc, 72 câu hỏi hay 72 dòng survey làm số requirement độc lập.

BR là nhu cầu/kết quả ở cấp kinh doanh; BO là mục tiêu đo, không phải cùng một ID. SHR diễn đạt nhu cầu vai trò. FR mô tả năng lực hành vi ở mức catalogue; còn phân rã ở Phase 4, không giả đã là đặc tả hoàn chỉnh. NFR đặt giới hạn chất lượng/kiểm soát; tham số chưa đủ phải giữ Needs clarification. TR là chuẩn bị/chuyển tiếp, không phải tính năng tồn tại mãi trong sản phẩm.

Priority là MoSCoW **đề xuất cho ranh giới core**; Must không nghĩa đã Approved, đủ chi tiết hoặc có thể fit 400 giờ. Should/Could và Won't Have (core) không bị xóa khỏi full scope. FR-039 là ứng viên có điều kiện thiết kế, chưa được chọn để hứa gửi thật. Trạng thái mọi dòng chỉ Proposed hoặc Needs clarification; Implementation/Test/UAT toàn bộ Not Run, không suy từ trạng thái tài liệu.

Parent Requirements là quan hệ phân rã/đóng góp, không tính như tính năng trùng hoặc thứ tự thực hiện. Dependencies là điều kiện năng lực/chuẩn bị trực tiếp, không phải call graph hoặc thứ tự transaction; OQ nằm cột riêng. None nghĩa không có dependency ID trực tiếp ở mức catalogue, không nghĩa bỏ điều kiện quyền/chất lượng áp dụng toàn cục. NFR-001…015 là giới hạn chất lượng của các luồng liên quan dù không lặp trên mọi dòng FR.

Các trường CSV: Requirement_ID, Classification, Name, Description, Source, Stakeholder, Business_Value, Priority, Status, Related_Business_Objective, Dependencies, Parent_Requirements, Candidate_IDs, Open_Questions, Release_Scope, Priority_Rationale, Deferral_Impact, Validation_Approach, Evidence_Type. Mười trường bắt buộc theo prompt được giữ đủ; các trường bổ sung giúp phân loại, truy xuất và quyết định. None là không có ID trực tiếp; không dùng ô trống. Validation Approach là cách kiểm dự kiến, **không phải AC/TC hoặc kết quả đã chạy**.

## Thống kê catalogue

Tổng **80 yêu cầu cấp catalogue**, không gồm BO/CND/OQ/PP và không cộng số yêu cầu cha với con để tính % tính năng.

| Phân loại | Số dòng |
|---|---:|
| BR | 10 |
| SHR | 9 |
| FR | 41 |
| NFR | 15 |
| TR | 5 |

| Priority đề xuất | Số dòng |
|---|---:|
| Must Have | 68 |
| Should Have | 9 |
| Could Have | 1 |
| Won't Have (core) | 2 |

| Trạng thái | Số dòng |
|---|---:|
| Needs clarification | 59 |
| Proposed | 21 |

## Chỉ mục

| ID | Tên | Priority | Trạng thái |
|---|---|---|---|
| [BR-001](#br-001) | Cam kết đúng biến thể | Must Have | Proposed |
| [BR-002](#br-002) | Thông tin mua được xác nhận | Must Have | Proposed |
| [BR-003](#br-003) | Tiếp nhận và bàn giao liên tục | Must Have | Proposed |
| [BR-004](#br-004) | Nghĩa vụ đơn giao tiền rõ ràng | Must Have | Proposed |
| [BR-005](#br-005) | Số quản trị đối chiếu được | Must Have | Proposed |
| [BR-006](#br-006) | Liên kết khách có căn cứ | Must Have | Proposed |
| [BR-007](#br-007) | Ưu đãi nhất quán với lời hứa giá | Must Have | Proposed |
| [BR-008](#br-008) | Hậu mãi có kiểm nhận và lựa chọn | Must Have | Proposed |
| [BR-009](#br-009) | Trách nhiệm và quyền rõ ràng | Must Have | Proposed |
| [BR-010](#br-010) | Bổ sung hàng theo chứng từ và nhu cầu | Must Have | Proposed |
| [SHR-001](#shr-001) | Thông tin đủ để hứa đúng SKU | Must Have | Proposed |
| [SHR-002](#shr-002) | Dữ liệu và trách nhiệm hiện hành | Must Have | Proposed |
| [SHR-003](#shr-003) | Kết quả xử lý không gây hiểu nhầm | Must Have | Proposed |
| [SHR-004](#shr-004) | Số liệu truy ngược theo kỳ và SKU | Must Have | Proposed |
| [SHR-005](#shr-005) | Dùng lại dữ liệu khách có xác nhận | Must Have | Proposed |
| [SHR-006](#shr-006) | Giá tổng và điều kiện giải thích được | Must Have | Proposed |
| [SHR-007](#shr-007) | Lựa chọn đổi trả thực hiện được | Must Have | Proposed |
| [SHR-008](#shr-008) | Phạm vi quyền và lịch sử thay đổi | Must Have | Proposed |
| [SHR-009](#shr-009) | Chuyển cách làm và đánh giá có căn cứ | Must Have | Proposed |
| [FR-001](#fr-001) | Quản lý danh mục và biến thể | Must Have | Needs clarification |
| [FR-002](#fr-002) | Tra cứu và chọn hàng | Must Have | Needs clarification |
| [FR-003](#fr-003) | Tra lượng có thể cam kết | Must Have | Needs clarification |
| [FR-004](#fr-004) | Ghi nhận yêu cầu mua đa kênh | Must Have | Needs clarification |
| [FR-005](#fr-005) | Quản lý và liên kết hồ sơ khách | Must Have | Needs clarification |
| [FR-006](#fr-006) | Tạo đơn và giữ nội dung đã chốt | Must Have | Needs clarification |
| [FR-007](#fr-007) | Hàng đợi việc chờ và bàn giao | Should Have | Needs clarification |
| [FR-008](#fr-008) | Quản lý giỏ theo biến thể | Must Have | Needs clarification |
| [FR-009](#fr-009) | Checkout xác nhận tổng và kết quả | Must Have | Needs clarification |
| [FR-010](#fr-010) | Giữ và nhả cam kết SKU | Must Have | Needs clarification |
| [FR-011](#fr-011) | POS dùng chung nguồn nghiệp vụ | Must Have | Needs clarification |
| [FR-012](#fr-012) | Ghi nhận COD và thu tại quầy mô phỏng | Must Have | Needs clarification |
| [FR-013](#fr-013) | Thanh toán online mô phỏng có nhánh chưa rõ | Must Have | Needs clarification |
| [FR-014](#fr-014) | Xử lý và theo dõi tám trạng thái đơn | Must Have | Needs clarification |
| [FR-015](#fr-015) | Yêu cầu hủy và xác minh kết quả | Must Have | Needs clarification |
| [FR-016](#fr-016) | Sửa đơn có kiểm soát tác động | Must Have | Needs clarification |
| [FR-017](#fr-017) | Tính giá và voucher core giải thích được | Must Have | Needs clarification |
| [FR-018](#fr-018) | Kiểm lượt dùng và khôi phục voucher | Must Have | Needs clarification |
| [FR-019](#fr-019) | Quản trị promotion và coupon | Must Have | Needs clarification |
| [FR-020](#fr-020) | Tiếp nhận và kiểm nhận đổi trả | Must Have | Needs clarification |
| [FR-021](#fr-021) | Đổi size màu và xử lý chênh lệch | Should Have | Needs clarification |
| [FR-022](#fr-022) | Hoàn tiền mô phỏng theo quyết định | Must Have | Needs clarification |
| [FR-023](#fr-023) | Nhận kho và tách hàng lệch lỗi | Must Have | Needs clarification |
| [FR-024](#fr-024) | Kiểm kê và điều chỉnh có căn cứ | Must Have | Needs clarification |
| [FR-025](#fr-025) | Sổ biến động theo SKU và nguồn | Must Have | Needs clarification |
| [FR-026](#fr-026) | Đối soát thu hộ và giao dịch tiền | Must Have | Needs clarification |
| [FR-027](#fr-027) | Báo cáo quản trị cơ bản truy nguồn | Must Have | Needs clarification |
| [FR-028](#fr-028) | Ghi nguồn và mốc sự kiện | Must Have | Needs clarification |
| [FR-029](#fr-029) | Tài khoản và không gian khách | Must Have | Needs clarification |
| [FR-030](#fr-030) | Quản lý nhân viên và tập quyền | Must Have | Needs clarification |
| [FR-031](#fr-031) | Thông tin chính sách và thương hiệu | Must Have | Needs clarification |
| [FR-032](#fr-032) | Theo dõi tranh lệch giao nhận | Must Have | Needs clarification |
| [FR-033](#fr-033) | Bộ sưu tập và quản trị media mở rộng | Should Have | Needs clarification |
| [FR-034](#fr-034) | Danh sách yêu thích | Won't Have (core) | Proposed |
| [FR-035](#fr-035) | Nhà cung cấp và đơn mua | Should Have | Needs clarification |
| [FR-036](#fr-036) | Cảnh báo tồn thấp theo SKU | Should Have | Needs clarification |
| [FR-037](#fr-037) | Dashboard quản trị mở rộng | Should Have | Needs clarification |
| [FR-038](#fr-038) | Review đã mua và kiểm duyệt | Won't Have (core) | Needs clarification |
| [FR-039](#fr-039) | Thông báo theo sự kiện được chọn | Could Have | Needs clarification |
| [FR-040](#fr-040) | Xuất số liệu Excel và CSV | Should Have | Needs clarification |
| [FR-041](#fr-041) | Cộng dồn ưu đãi trong phạm vi đầy đủ | Should Have | Needs clarification |
| [NFR-001](#nfr-001) | Kiểm quyền server và sở hữu đối tượng | Must Have | Needs clarification |
| [NFR-002](#nfr-002) | Audit thay đổi nhạy cảm | Must Have | Needs clarification |
| [NFR-003](#nfr-003) | Toàn vẹn thay đổi nhiều thành phần | Must Have | Needs clarification |
| [NFR-004](#nfr-004) | Hiệu ứng một lần khi nhận lại | Must Have | Needs clarification |
| [NFR-005](#nfr-005) | An toàn cam kết đồng thời | Must Have | Needs clarification |
| [NFR-006](#nfr-006) | Bảo vệ dữ liệu và thông tin đăng nhập | Must Have | Needs clarification |
| [NFR-007](#nfr-007) | Validation và phản hồi dữ liệu | Must Have | Needs clarification |
| [NFR-008](#nfr-008) | Responsive và accessibility cơ bản | Must Have | Needs clarification |
| [NFR-009](#nfr-009) | Phục hồi thao tác chưa rõ | Must Have | Needs clarification |
| [NFR-010](#nfr-010) | Ngân sách hiệu năng theo tải | Must Have | Needs clarification |
| [NFR-011](#nfr-011) | Sao lưu và khôi phục kiểm chứng được | Must Have | Needs clarification |
| [NFR-012](#nfr-012) | Tiếng Việt và quy ước hiển thị | Must Have | Needs clarification |
| [NFR-013](#nfr-013) | Chạy lại môi trường và dữ liệu | Must Have | Proposed |
| [NFR-014](#nfr-014) | Nguồn và quyền sử dụng asset | Must Have | Needs clarification |
| [NFR-015](#nfr-015) | Nhất quán báo cáo và xuất | Must Have | Needs clarification |
| [TR-001](#tr-001) | Chuẩn bị demo data và đối soát đầu kỳ | Should Have | Needs clarification |
| [TR-002](#tr-002) | Hướng dẫn và tập tác vụ theo vai | Must Have | Needs clarification |
| [TR-003](#tr-003) | Kế hoạch chuyển dữ liệu và chạy thử | Must Have | Needs clarification |
| [TR-004](#tr-004) | Thiết kế thu baseline và pilot | Must Have | Needs clarification |
| [TR-005](#tr-005) | Bàn giao demo và giới hạn vận hành | Must Have | Needs clarification |

## BR — Yêu cầu chi tiết ở mức catalogue

<a id="br-001"></a>
### BR-001 — Cam kết đúng biến thể

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần thống nhất lời hứa theo SKU giữa quầy và kênh từ xa để không nhận quá lượng có thể bán; không coi hàng đang về hoặc chờ kiểm là có sẵn.
- **Source:** [INT-001/ans-001-05](interviews/INT-001.md#ans-001-05), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-001;SH-003;SH-004;SH-005;SH-006. **Business Value:** Bảo vệ lời hứa hàng, hỗ trợ BO-001; không cam kết tỷ lệ lỗi thực tế.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu nguyên tắc này có thể tạo hai lời hứa cho chiếc cuối.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** So kịch bản hai kênh cùng SKU cuối và hàng không đủ điều kiện.

<a id="br-002"></a>
### BR-002 — Thông tin mua được xác nhận

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần giữ đúng nội dung đã xác nhận và căn cứ thay đổi để hạn chế sai SKU, số lượng, địa chỉ và giá khi bàn giao.
- **Source:** [INT-003/ans-003-03](interviews/INT-003.md#ans-003-03), [PAIN_POINT_ANALYSIS/pp-002](PAIN_POINT_ANALYSIS.md#pp-002).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nguy cơ giao sai và công sửa; baseline 8% vẫn là giả định.
- **Related Business Objective:** BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai dữ liệu đầu vào lan sang kho, giao và tiền.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu phiếu trước/sau sửa và phân biệt lỗi gõ với khách đổi ý.

<a id="br-003"></a>
### BR-003 — Tiếp nhận và bàn giao liên tục

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi một ý định mua và trách nhiệm xử lý qua các kênh, kể cả chưa thành đơn, để không bỏ sót hoặc đếm lặp công việc.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Giảm hỏi lại, cung cấp tập đầu vào đo công có coverage.
- **Related Business Objective:** BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có tập yêu cầu và người chịu trách nhiệm sẽ mất việc khi đổi ca.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ca bàn giao có thiếu thông tin, nhắn lại và yêu cầu thất bại.

<a id="br-004"></a>
### BR-004 — Nghĩa vụ đơn giao tiền rõ ràng

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần phân biệt trạng thái đơn, giao nhận, yêu cầu hủy và nghĩa vụ thu/hoàn, dựa trên nguồn xác nhận và việc còn chờ.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [MTG-002](meetings/MTG-002.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-006. **Business Value:** Tránh thông báo hoàn tất hoặc tiền về sai, hỗ trợ BO-004.
- **Related Business Objective:** BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gộp nghĩa trạng thái có thể nhả kho hoặc thu/hoàn sai.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Đi qua hủy sau bàn giao, COD chưa về và nguồn báo giao khác phản ánh khách.

<a id="br-005"></a>
### BR-005 — Số quản trị đối chiếu được

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Owner và quản lý cần giải thích số bán, hủy, hoàn, giảm và tiền thực nhận theo nguồn/kỳ thống nhất trước khi ra quyết định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Báo cáo có thể kiểm lại, không nhầm dòng tiền với doanh thu quản trị.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dashboard nhanh nhưng sai có thể dẫn quyết định nhập/giảm giá không phù hợp.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu bộ số chuẩn độc lập có khác kỳ, hoàn một phần và phí COD.

<a id="br-006"></a>
### BR-006 — Liên kết khách có căn cứ

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần liên kết đúng giao dịch với hồ sơ đủ định danh và tôn trọng dữ liệu lần mua hiện tại, không tự gộp chỉ vì tên hoặc số dùng chung.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [PAIN_POINT_ANALYSIS/pp-006](PAIN_POINT_ANALYSIS.md#pp-006).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nhập lại và nhầm lịch sử/địa chỉ; chưa có tỷ lệ trùng actual.
- **Related Business Objective:** BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gắn sai người có thể giao nhầm hoặc lộ lịch sử.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Rà số dùng chung, tên gần giống, địa chỉ mới và khách quầy ẩn danh.

<a id="br-007"></a>
### BR-007 — Ưu đãi nhất quán với lời hứa giá

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần áp dụng và giải thích cùng điều kiện giá/ưu đãi giữa các kênh, bảo toàn giá đã chốt và kiểm soát ngoại lệ giảm.
- **Source:** [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hạn chế hứa giảm ngoài thẩm quyền, hỗ trợ xác minh BO-007.
- **Related Business Objective:** BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cho tùy ý cộng mã ảnh hưởng tiền phải thu và xử lý hoàn.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** So bảng tổ hợp hợp lệ/không hợp lệ và phép tính độc lập theo policy sẽ chốt.

<a id="br-008"></a>
### BR-008 — Hậu mãi có kiểm nhận và lựa chọn

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần tiếp nhận cả yêu cầu đổi/trả bị từ chối, kiểm căn cứ hàng/đơn và lấy lựa chọn khách trước quyết định tác động kho/tiền.
- **Source:** [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [PAIN_POINT_ANALYSIS/pp-008](PAIN_POINT_ANALYSIS.md#pp-008).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Tránh hứa đổi khi hết size hoặc bán phần hàng trả chưa kiểm.
- **Related Business Objective:** BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ hậu mãi trong core để lại nghĩa vụ chưa có đường xử lý.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Theo một yêu cầu từ tiếp nhận tới kiểm, quyết định, kho/tiền và trường hợp hết size.

<a id="br-009"></a>
### BR-009 — Trách nhiệm và quyền rõ ràng

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần biết ai được đề nghị, duyệt và thực hiện thay đổi nhạy cảm, lưu căn cứ truy nguyên và công bố giới hạn khi kiêm nhiệm.
- **Source:** [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PAIN_POINT_ANALYSIS/pp-009](PAIN_POINT_ANALYSIS.md#pp-009).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Bảo vệ dữ liệu, tồn và tiền; owner kiêm Admin không là hai người độc lập.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu quyền/audit làm thay đổi nhạy cảm không kiểm soát.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ma trận thao tác nhạy cảm và ca không có reviewer hợp lệ.

<a id="br-010"></a>
### BR-010 — Bổ sung hàng theo chứng từ và nhu cầu

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi nhận, lệch, kiểm kê và nhu cầu bổ sung theo SKU để quyết định nhập có căn cứ, phân biệt đang về với đã sẵn bán.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Giữ nguồn hình thành tồn và hỗ trợ quyết định mua; không cam kết dự báo tối ưu.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tin lượng sẵn bán nếu đầu vào kho không có căn cứ.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Lần từ lô nhận thiếu/lỗi tới biến động SKU và đề xuất nhập có ngưỡng.

<a id="shr-001"></a>
### SHR-001 — Thông tin đủ để hứa đúng SKU

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Bán hàng và kho cần đọc đúng mẫu/màu/size cùng lượng có thể cam kết, nhận cảnh báo chưa đủ/hết trước khi trả lời khách.
- **Source:** [INT-003/ans-003-05](interviews/INT-003.md#ans-003-05), [INT-004/ans-004-03](interviews/INT-004.md#ans-004-03), [SURVEY_RESULTS/svf-002](SURVEY_RESULTS.md#svf-002).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Nhân viên trả lời đúng biến thể còn có thể hứa, giảm xin lỗi sau nhận mua.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có thông tin đúng SKU thì không thể xác nhận mua an toàn.
- **Deferral Impact:** Dễ nhận trùng chiếc cuối hoặc hứa hàng đang về.
- **Dependencies:** None. **Parent Requirements:** [BR-001](#br-001), [BR-010](#br-010).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-002"></a>
### SHR-002 — Dữ liệu và trách nhiệm hiện hành

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Bán hàng và ORD cần biết dữ liệu khách đã xác nhận, bản sửa mới nhất và ai xử lý việc chờ khi tiếp nhận/bàn giao.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Người tiếp nhận dùng đúng bản dữ liệu và trách nhiệm, giảm hỏi lại/bỏ việc.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chuỗi tiếp nhận phải có một bản dữ liệu có thể tin trước giao kho/tiền.
- **Deferral Impact:** Người sau dùng giá hoặc địa chỉ cũ, không biết ai đang xử lý.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-003"></a>
### SHR-003 — Kết quả xử lý không gây hiểu nhầm

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** ORD, kho và khách cần phân biệt nhận yêu cầu với xử lý xong, biết nguồn trạng thái và đầu mối khi kết quả chưa rõ hoặc tranh lệch.
- **Source:** [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [INT-006/ans-006-11](interviews/INT-006.md#ans-006-11), [WORKSHOP_NOTES/wsd-002](WORKSHOP_NOTES.md#wsd-002).
- **Stakeholder:** SH-004;SH-005;SH-006. **Business Value:** Khách/ORD biết kết quả nào đã chắc và việc nào cần xác minh, tránh gửi/thu/hoàn lại.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ chưa rõ không được che bằng thông báo thành công.
- **Deferral Impact:** Khách tưởng đã hủy/đã trả trong khi nghĩa vụ vẫn còn.
- **Dependencies:** None. **Parent Requirements:** [BR-004](#br-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-004"></a>
### SHR-004 — Số liệu truy ngược theo kỳ và SKU

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Owner/quản lý cần xem số quản trị và các khoản đối soát với dòng nguồn, biết phần chờ/thiếu và căn cứ sản phẩm bán chạy hoặc cần nhập.
- **Source:** [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Owner/quản lý giải thích được chênh số và nhu cầu nhập, giảm quyết định cảm tính.
- **Related Business Objective:** BO-005;BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Báo cáo core phải đối chiếu nguồn được trước khi sử dụng ra quyết định.
- **Deferral Impact:** Không phân biệt khác kỳ/khấu trừ với thiếu tiền hoặc sai số bán.
- **Dependencies:** None. **Parent Requirements:** [BR-005](#br-005), [BR-010](#br-010).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-005"></a>
### SHR-005 — Dùng lại dữ liệu khách có xác nhận

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Khách và nhân viên cần dùng lại dữ liệu đúng người cho lần mua hiện tại, có đường xử lý khi không chắc, không bắt đăng ký chỉ để nhân viên ghi đơn nhanh.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Khách được nhận diện đúng và không phải nhập lại dữ liệu đã xác nhận.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đánh đổi danh tính/quyền riêng tư để nhập đơn nhanh.
- **Deferral Impact:** Đơn và lịch sử gắn nhầm người hoặc giao địa chỉ cũ.
- **Dependencies:** None. **Parent Requirements:** [BR-006](#br-006).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-006"></a>
### SHR-006 — Giá tổng và điều kiện giải thích được

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Khách/bán hàng cần thấy tiền hàng, giảm, phí và tổng trước chốt, biết lý do mã không hợp lệ và cơ sở thay đổi được phép.
- **Source:** [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008).
- **Stakeholder:** SH-001;SH-003;SH-006. **Business Value:** Khách biết tổng cần trả; nhân viên giải thích ưu đãi thay vì tự đoán.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Xác nhận mua/thu tiền cần căn cứ tổng và điều kiện giảm có thể giải thích.
- **Deferral Impact:** Lời hứa giá khác nhau giữa nhân viên/kênh hoặc giảm vượt quyền.
- **Dependencies:** None. **Parent Requirements:** [BR-007](#br-007).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-007"></a>
### SHR-007 — Lựa chọn đổi trả thực hiện được

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Khách, kho và ORD cần biết điều kiện/kiểm nhận, lựa chọn có thể cung cấp khi hết size và tiến độ nghĩa vụ đổi/hoàn theo quyết định đủ quyền.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [SURVEY_RESULTS/svf-010](SURVEY_RESULTS.md#svf-010).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Khách có phương án hậu mãi khả thi và kho/ORD không cam kết vượt điều kiện.
- **Related Business Objective:** BO-008;BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core tạo nghĩa vụ hậu mãi nên không được bỏ đường tiếp nhận/kiểm nhận.
- **Deferral Impact:** Hứa đổi size hết hoặc hàng trả chưa kiểm bị bán lại.
- **Dependencies:** None. **Parent Requirements:** [BR-008](#br-008).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-008"></a>
### SHR-008 — Phạm vi quyền và lịch sử thay đổi

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Quản lý/owner cần giao đúng quyền theo nhiệm vụ, theo dõi thao tác nhạy cảm và nhận biết trường hợp không đủ người duyệt; nhân viên biết việc nào bị dừng.
- **Source:** [INT-001/ans-001-07](interviews/INT-001.md#ans-001-07), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005;SH-009. **Business Value:** Quản lý giao đúng quyền và lần được người/căn cứ khi dữ liệu nhạy cảm thay đổi.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có người chịu trách nhiệm và điểm dừng thì core không an toàn.
- **Deferral Impact:** Sửa giá/tồn/hoàn trái quyền hoặc giả hai account là hai reviewer.
- **Dependencies:** None. **Parent Requirements:** [BR-009](#br-009).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-009"></a>
### SHR-009 — Chuyển cách làm và đánh giá có căn cứ

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Quản lý/nhân viên cần tập tác vụ theo ca, có hỗ trợ/chỉ dẫn và biết cách thu nguồn đo trước khi đánh giá cải tiến; không dùng đóng vai thay actual.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Nhân viên được chuẩn bị tác vụ; người đánh giá biết dữ liệu nào có thể đo cải tiến.
- **Related Business Objective:** BO-002;BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần kế hoạch tập tác vụ/đo đúng trước tuyên bố pilot core sẵn sàng.
- **Deferral Impact:** Người dùng chưa biết xử lý ngoại lệ hoặc dùng thời gian dựng cảnh làm actual.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003), [BR-005](#br-005).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="fr-001"></a>
### FR-001 — Quản lý danh mục và biến thể

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-02](interviews/INT-004.md#ans-004-02).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Hỗ trợ BO-001;BO-002; Tránh tác động: Không xác định được đúng mặt hàng để bán/kiểm.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** SKU là nền tảng của mọi lời hứa, kho và dòng đơn.
- **Deferral Impact:** Không xác định được đúng mặt hàng để bán/kiểm.
- **Dependencies:** None. **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà hai mẫu gần giống, SKU ngừng bán và bảng size khác mẫu.

<a id="fr-002"></a>
### FR-002 — Tra cứu và chọn hàng

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-01](interviews/INT-006.md#ans-006-01), [SURVEY_RESULTS/svf-003](SURVEY_RESULTS.md#svf-003).
- **Stakeholder:** SH-003;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có đường chọn biến thể đúng trong core.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách và nhân viên phải tìm/chọn được hàng trước mua.
- **Deferral Impact:** Không có đường chọn biến thể đúng trong core.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Tìm mẫu không có, lọc size hết và đọc guide theo mẫu.

<a id="fr-003"></a>
### FR-003 — Tra lượng có thể cam kết

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thông tin tồn đúng nghĩa là điều kiện hứa hàng.
- **Deferral Impact:** Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** So lượng vật lý, chờ kiểm, đã dành và lượng hứa được cùng SKU.

<a id="fr-004"></a>
### FR-004 — Ghi nhận yêu cầu mua đa kênh

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được bỏ đầu vào thất bại hoặc đếm lặp để có KPI đẹp.
- **Deferral Impact:** Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002).
- **Validation Approach — Planned:** So hỏi giá, thiếu thông tin, cùng ý định nhắn lại và thất bại trước tạo đơn.

<a id="fr-005"></a>
### FR-005 — Quản lý và liên kết hồ sơ khách

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung.
- **Source:** [INT-003/ans-003-08](interviews/INT-003.md#ans-003-08), [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-006;BO-002;BO-009; Tránh tác động: Giao nhầm hoặc lộ lịch sử khách khác.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Danh tính đúng quan trọng hơn giảm vài thao tác nhập.
- **Deferral Impact:** Giao nhầm hoặc lộ lịch sử khách khác.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Thử số dùng chung, tên gần giống và đổi địa chỉ có xác nhận.

<a id="fr-006"></a>
### FR-006 — Tạo đơn và giữ nội dung đã chốt

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới.
- **Source:** [INT-003/ans-003-09](interviews/INT-003.md#ans-003-09), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [WORKSHOP_NOTES/wsd-003](WORKSHOP_NOTES.md#wsd-003).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-002;BO-007; Tránh tác động: Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Related Business Objective:** BO-002;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải có dữ liệu đơn xác nhận được trước kho/tiền.
- **Deferral Impact:** Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Dependencies:** [FR-001](#fr-001), [FR-004](#fr-004), [FR-005](#fr-005), [FR-017](#fr-017). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Đổi giá catalogue sau chốt, sửa địa chỉ trước/sau bàn giao và kiểm bản lưu.

<a id="fr-007"></a>
### FR-007 — Hàng đợi việc chờ và bàn giao

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-003;BO-004; Tránh tác động: Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Related Business Objective:** BO-003;BO-004.
- **Priority / Release Scope:** Should Have / Core.
- **Priority Rationale:** Giảm hỏi lại giữa ca, nhưng có thể dùng sổ bàn giao có người chịu trách nhiệm tạm thời.
- **Deferral Impact:** Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Dependencies:** [FR-004](#fr-004), [FR-014](#fr-014). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Đi qua thay người, việc chờ khách/kho/duyệt và chưa nhận bàn giao.

<a id="fr-008"></a>
### FR-008 — Quản lý giỏ theo biến thể

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đường mua website core cần tập hợp lựa chọn rõ ràng.
- **Deferral Impact:** Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Dependencies:** [FR-002](#fr-002), [FR-017](#fr-017). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Tăng/xóa số lượng, SKU ngừng bán và thay giá trước checkout.

<a id="fr-009"></a>
### FR-009 — Checkout xác nhận tổng và kết quả

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-10](interviews/INT-006.md#ans-006-10), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-004; Tránh tác động: Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Related Business Objective:** BO-001;BO-002;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điểm xác nhận rõ cho luồng mua website.
- **Deferral Impact:** Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Dependencies:** [FR-006](#fr-006), [FR-008](#fr-008), [FR-010](#fr-010), [FR-029](#fr-029), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-003](#shr-003), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Đủ/thiếu dữ liệu, tổng thay đổi, SKU hết và phản hồi bị mất.

<a id="fr-010"></a>
### FR-010 — Giữ và nhả cam kết SKU

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001), [INT-005/ans-005-09](interviews/INT-005.md#ans-005-09).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Làm mất tính toàn vẹn tồn/cam kết.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho hai lời hứa cùng chiếc cuối.
- **Deferral Impact:** Làm mất tính toàn vẹn tồn/cam kết.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau đặc tả kiểm SKU cuối đồng thời, hết giữ, retry và tiền đến muộn.

<a id="fr-011"></a>
### FR-011 — POS dùng chung nguồn nghiệp vụ

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-001](OBSERVATION_NOTES.md#obs-001).
- **Stakeholder:** SH-002;SH-003. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quầy là một kênh thuộc core, phải chia sẻ cam kết tồn.
- **Deferral Impact:** Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012), [FR-030](#fr-030), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Bán quầy thường lệ và tranh cùng SKU với yêu cầu từ xa.

<a id="fr-012"></a>
### FR-012 — Ghi nhận COD và thu tại quầy mô phỏng

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: Báo đã thu sai hoặc bỏ công nợ COD.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải biết nghĩa vụ tiền trước khi báo hoàn tất.
- **Deferral Impact:** Báo đã thu sai hoặc bỏ công nợ COD.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** COD giao D1/chuyển D3, tiền mặt quầy và bản xác nhận thu lặp.

<a id="fr-013"></a>
### FR-013 — Thanh toán online mô phỏng có nhánh chưa rõ

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-10](interviews/INT-005.md#ans-005-10), [SURVEY_RESULTS/svf-011](SURVEY_RESULTS.md#svf-011).
- **Stakeholder:** SH-005;SH-006;SH-008. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Online mock là đường tiền core bắt buộc, bao gồm kết quả chưa rõ.
- **Deferral Impact:** Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Dự kiến sự kiện lặp/muộn, phản hồi mất, hết giữ rồi mới báo thu.

<a id="fr-014"></a>
### FR-014 — Xử lý và theo dõi tám trạng thái đơn

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-01](interviews/INT-005.md#ans-005-01), [MTG-002](meetings/MTG-002.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-008; Tránh tác động: Các bước hiểu khác nhau và báo xong sai.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể xử lý/theo dõi đơn nếu không có điều kiện trạng thái.
- **Deferral Impact:** Các bước hiểu khác nhau và báo xong sai.
- **Dependencies:** [FR-006](#fr-006), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013), [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Lập bảng chuyển hợp lệ/từ chối và lịch sử nguồn; chưa tự chốt transition matrix.

<a id="fr-015"></a>
### FR-015 — Yêu cầu hủy và xác minh kết quả

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004), [SURVEY_RESULTS/svf-009](SURVEY_RESULTS.md#svf-009), [INT-005/ans-005-06](interviews/INT-005.md#ans-005-06).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-004;BO-008; Tránh tác động: Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Related Business Objective:** BO-001;BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ nhánh hủy sẽ để nghĩa vụ hàng/tiền không kiểm soát.
- **Deferral Impact:** Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Dependencies:** [FR-014](#fr-014), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Hủy trước/sau bàn giao, không chặn được và hàng quay về chờ kiểm.

<a id="fr-016"></a>
### FR-016 — Sửa đơn có kiểm soát tác động

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [INT-002/ans-002-05](interviews/INT-002.md#ans-002-05).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-002;BO-003;BO-009; Tránh tác động: Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần sửa lỗi mà không cấp quyền thay đổi mọi dữ liệu.
- **Deferral Impact:** Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Dependencies:** [FR-006](#fr-006), [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Sửa lỗi gõ, đổi SKU sau chốt, hai người sửa và thiếu người duyệt.

<a id="fr-017"></a>
### FR-017 — Tính giá và voucher core giải thích được

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008), [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-002; Tránh tác động: Thu sai hoặc giảm ngoài thẩm quyền.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Giá/tổng là điều kiện của xác nhận và tiền, không để cộng mã tùy ý.
- **Deferral Impact:** Thu sai hoặc giảm ngoài thẩm quyền.
- **Dependencies:** [FR-001](#fr-001), [FR-019](#fr-019). **Parent Requirements:** [SHR-006](#shr-006).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** 400k giảm 15% cap50k ra350k, mã30k ra370k; bổ sung biên theo policy.

<a id="fr-018"></a>
### FR-018 — Kiểm lượt dùng và khôi phục voucher

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Vượt quota hoặc hoàn lượt nhiều lần.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ kiểm lượt dùng làm ưu đãi không còn đúng điều kiện.
- **Deferral Impact:** Vượt quota hoặc hoàn lượt nhiều lần.
- **Dependencies:** [FR-017](#fr-017), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Quota còn1/hai yêu cầu, hủy chưa rõ và nhận kết quả lặp.

<a id="fr-019"></a>
### FR-019 — Quản trị promotion và coupon

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Động cơ tính giá cần cấu hình/nguồn điều kiện có quyền.
- **Deferral Impact:** Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Ngừng mã, sửa ngày/giới hạn và đọc lại căn cứ đơn cũ.

<a id="fr-020"></a>
### FR-020 — Tiếp nhận và kiểm nhận đổi trả

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phát sinh hậu mãi phải có hồ sơ và chặn tác động sớm.
- **Deferral Impact:** Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Dependencies:** [FR-014](#fr-014), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Hàng chưa về, đạt/không đạt, bị từ chối, hết size muốn đổi.

<a id="fr-021"></a>
### FR-021 — Đổi size màu và xử lý chênh lệch

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Workflow đầy đủ có giá trị nhưng core có thể ghi quyết định kiểm soát thủ công.
- **Deferral Impact:** Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Dependencies:** [FR-020](#fr-020), [FR-010](#fr-010), [FR-022](#fr-022). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Đổi cùng giá/chênh lệch, SKU hết sau kiểm và khách không chấp nhận thay thế.

<a id="fr-022"></a>
### FR-022 — Hoàn tiền mô phỏng theo quyết định

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng.
- **Source:** [INT-005/ans-005-07](interviews/INT-005.md#ans-005-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-008. **Business Value:** Hỗ trợ BO-008;BO-009; Tránh tác động: Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Related Business Objective:** BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ hoàn trong core cần thực hiện/ghi kết quả có kiểm soát.
- **Deferral Impact:** Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Dependencies:** [FR-020](#fr-020), [FR-012](#fr-012), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Hoàn một phần/lặp/chưa rõ, không đủ quyền, số dư hoàn và kiêm nhiệm.

<a id="fr-023"></a>
### FR-023 — Nhận kho và tách hàng lệch lỗi

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tồn core cần đầu vào đúng và có nguồn.
- **Deferral Impact:** Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Phiếu10/thực9 gồm8 đạt1 lỗi1 thiếu, nhận lại cùng tham chiếu.

<a id="fr-024"></a>
### FR-024 — Kiểm kê và điều chỉnh có căn cứ

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn.
- **Source:** [INT-004/ans-004-06](interviews/INT-004.md#ans-004-06), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần đường xử lý lệch core có kiểm soát.
- **Deferral Impact:** Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Lệch dương/âm, hàng cách ly, người duyệt vắng và sửa lặp.

<a id="fr-025"></a>
### FR-025 — Sổ biến động theo SKU và nguồn

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [INT-004/ans-004-10](interviews/INT-004.md#ans-004-10), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đây là nguồn giải thích lượng, chưa chọn schema database.
- **Deferral Impact:** Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Lần chứng từ nhận/giữ/nhả/xuất/trả và tổng biến động từng SKU.

<a id="fr-026"></a>
### FR-026 — Đối soát thu hộ và giao dịch tiền

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp.
- **Source:** [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tiền và giá trị hàng cần đối chiếu được trong core.
- **Deferral Impact:** COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Dependencies:** [FR-012](#fr-012), [FR-022](#fr-022), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** 350k phải thu/trừ25k/chuyển325k D3 khác D1, hoàn khác kỳ.

<a id="fr-027"></a>
### FR-027 — Báo cáo quản trị cơ bản truy nguồn

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần kiểm được đúng số trước làm dashboard đẹp.
- **Deferral Impact:** Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Dependencies:** [FR-014](#fr-014), [FR-026](#fr-026). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Tổng độc lập có hủy, giảm, hoàn một phần/khác kỳ và dữ liệu thiếu.

<a id="fr-028"></a>
### FR-028 — Ghi nguồn và mốc sự kiện

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế.
- **Source:** [INT-002/ans-002-10](interviews/INT-002.md#ans-002-10), [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có nguồn/mốc riêng thì không đánh giá độ trễ đúng.
- **Deferral Impact:** KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Ghi muộn, thiếu mốc, bổ sung nguồn và timezone/cut-off sẽ chốt.

<a id="fr-029"></a>
### FR-029 — Tài khoản và không gian khách

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07).
- **Stakeholder:** SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Khách xem lịch sử không có kiểm soát sở hữu.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quyền truy cập và lịch sử đúng người thuộc core website.
- **Deferral Impact:** Khách xem lịch sử không có kiểm soát sở hữu.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** KháchA không xem/sửa đơnB; đăng xuất, dữ liệu địa chỉ mới và ca quầy ẩn danh.

<a id="fr-030"></a>
### FR-030 — Quản lý nhân viên và tập quyền

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-009; Tránh tác động: Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Phải có nguồn cấp/thu quyền cho các thao tác core.
- **Deferral Impact:** Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Dependencies:** None. **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Cấp/thu quyền, đổi vai trò, kiêm nhiệm owner và thiếu reviewer.

<a id="fr-031"></a>
### FR-031 — Thông tin chính sách và thương hiệu

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04).
- **Stakeholder:** SH-001;SH-002;SH-006. **Business Value:** Hỗ trợ BO-003;BO-008; Tránh tác động: Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Related Business Objective:** BO-003;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách cần biết điều kiện và đầu mối trước quyết định.
- **Deferral Impact:** Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Dependencies:** None. **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Đối chiếu trang chính sách với quyết định/BRL khi có, link liên hệ và nhãn mô phỏng.

<a id="fr-032"></a>
### FR-032 — Theo dõi tranh lệch giao nhận

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ.
- **Source:** [INT-005/ans-005-11](interviews/INT-005.md#ans-005-11), [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-002;SH-005;SH-006;SH-007. **Business Value:** Hỗ trợ BO-004;BO-008;BO-009; Tránh tác động: Nghĩa vụ bị đóng chỉ dựa một phía.
- **Related Business Objective:** BO-004;BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể bỏ phản ánh bất đồng của khách khi core có giao hàng.
- **Deferral Impact:** Nghĩa vụ bị đóng chỉ dựa một phía.
- **Dependencies:** [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Nguồn giao và khách trái nhau, thiếu chứng cứ, kết luận/ngoại lệ.

<a id="fr-033"></a>
### FR-033 — Bộ sưu tập và quản trị media mở rộng

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-003;BO-009; Tránh tác động: Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Related Business Objective:** BO-003;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Có giá trị trưng bày, có thể dùng danh mục/ảnh core tạm thời.
- **Deferral Impact:** Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Bộ sưu tập có sản phẩm ngừng bán, media thiếu nguồn/quyền và thứ tự hiển thị.

<a id="fr-034"></a>
### FR-034 — Danh sách yêu thích

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-003;BO-006; Tránh tác động: Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Related Business Objective:** BO-003;BO-006.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không nằm trên đường xác nhận/giữ/thu core; giữ trong full scope.
- **Deferral Impact:** Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Dependencies:** [FR-002](#fr-002), [FR-029](#fr-029). **Parent Requirements:** [SHR-001](#shr-001), [SHR-005](#shr-005).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Lưu lại, xóa, hàng ngừng bán và không sinh giữ tồn.

<a id="fr-035"></a>
### FR-035 — Nhà cung cấp và đơn mua

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core nhận theo chứng từ nguồn; quản trị mua đầy đủ có thể nối sau.
- **Deferral Impact:** Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Dependencies:** [FR-023](#fr-023), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Một PO nhận nhiều đợt, nhận thiếu và đang về khác sẵn bán.

<a id="fr-036"></a>
### FR-036 — Cảnh báo tồn thấp theo SKU

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI.
- **Source:** [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Hỗ trợ nhập lại, nhưng core có thể xem lượng thủ công theo SKU.
- **Deferral Impact:** Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Dependencies:** [FR-003](#fr-003), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đúng ngưỡng, đã dành cao, hàng về chưa nhận và ngưỡng chưa cấu hình.

<a id="fr-037"></a>
### FR-037 — Dashboard quản trị mở rộng

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-001/ans-001-12](interviews/INT-001.md#ans-001-12).
- **Stakeholder:** SH-001;SH-002. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core ưu tiên đối chiếu đúng, rồi mới mở rộng lát cắt/biểu đồ.
- **Deferral Impact:** Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-003](#fr-003). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008).
- **Validation Approach — Planned:** Đối chiếu mọi lát cắt/biểu đồ với cùng nguồn, hủy/hoàn và dữ liệu thiếu.

<a id="fr-038"></a>
### FR-038 — Review đã mua và kiểm duyệt

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không chặn hoàn tất giao dịch core; thuộc full scope bắt buộc.
- **Deferral Impact:** Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Dependencies:** [FR-014](#fr-014), [FR-029](#fr-029), [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-024](OPEN_QUESTIONS_LOG.md#oq-024).
- **Validation Approach — Planned:** Không mua/đã mua/đã trả, review lặp và ẩn/sửa theo quyền.

<a id="fr-039"></a>
### FR-039 — Thông báo theo sự kiện được chọn

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-05](interviews/INT-006.md#ans-006-05), [SURVEY_RESULTS/svf-005](SURVEY_RESULTS.md#svf-005).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-003; Tránh tác động: Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Related Business Objective:** BO-004;BO-003.
- **Priority / Release Scope:** Could Have / Conditional design.
- **Priority Rationale:** Trạng thái tra cứu core đã phục vụ kiểm kết quả; chủ động báo là ứng viên có điều kiện.
- **Deferral Impact:** Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Dependencies:** [FR-014](#fr-014), [FR-028](#fr-028), [FR-029](#fr-029). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-023](OPEN_QUESTIONS_LOG.md#oq-023).
- **Validation Approach — Planned:** Sự kiện lặp, địa chỉ/kênh không hợp lệ, consent và gửi thất bại.

<a id="fr-040"></a>
### FR-040 — Xuất số liệu Excel và CSV

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005;BO-009; Tránh tác động: Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core xem/đối chiếu trên ứng dụng được; export đầy đủ nối sau.
- **Deferral Impact:** Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-030](#fr-030). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Xuất cùng bộ lọc/cut-off, mở file, tiếng Việt và chuỗi có ký tự công thức.

<a id="fr-041"></a>
### FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hoàn thiện yêu cầu cộng dồn của full scope mà không phá kiểm soát giá/hoàn core.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core dùng một mã cấp đơn có bảng tương thích rõ; stacking đầy đủ được giữ và làm sau để chốt được thứ tự/cơ sở tính.
- **Deferral Impact:** Chỉ hoãn khỏi core, không bỏ yêu cầu marketing/cộng dồn trong prompt hoặc tuyên bố full scope hoàn thành trước khi có.
- **Dependencies:** [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019), [FR-022](#fr-022). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Lập bảng tổ hợp hợp lệ/từ chối, thứ tự, quota cuối và hoàn một phần theo nhiều mức giảm sau khi policy được chốt.

<a id="nfr-001"></a>
### NFR-001 — Kiểm quyền server và sở hữu đối tượng

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Mọi API/thao tác nhạy cảm phải kiểm vai trò/quyền và phạm vi đối tượng ở server, gồm hành động bị từ chối; khách chỉ truy cập dữ liệu được phép, không dựa vào ẩn nút.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn thay đổi hoặc đọc dữ liệu vượt quyền và bảo vệ đơn thuộc khách khác.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho kiểm soát quyền core.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Kiểm quyền âm cho từng nhóm hành động và truy đối tượng khác khách.

<a id="nfr-002"></a>
### NFR-002 — Audit thay đổi nhạy cảm

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Nhóm thao tác sửa đơn/giá, kho, voucher, đổi/trả/hoàn và phân quyền phải có actor, nguồn, trước/sau phù hợp, lý do/kết quả và lịch sử tra được; không chứa mật khẩu/token.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Truy nguyên thao tác và chứng minh phạm vi kiểm soát BO-009 bằng dấu vết phù hợp.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu audit thì không truy trách nhiệm hoặc đối chiếu quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Rà audit của hành động thành công/bị từ chối theo policy, không sửa log qua quyền vận hành.

<a id="nfr-003"></a>
### NFR-003 — Toàn vẹn thay đổi nhiều thành phần

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Thay đổi liên quan đơn, cam kết tồn, quota và tiền mock phải có ranh giới nhất quán: hoàn tất đủ tác động hoặc không để cập nhật dở; xác định cơ chế bù nếu vượt một giao dịch nội bộ.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không để trạng thái nửa chừng làm lệch cam kết tồn, quota hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-001;BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không an toàn nếu chỉ ghi được nửa đơn/nửa tồn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau thiết kế đưa lỗi tại từng bước và đối chiếu invariant/sổ nguồn.

<a id="nfr-004"></a>
### NFR-004 — Hiệu ứng một lần khi nhận lại

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Cùng một ý định thao tác/sự kiện có tham chiếu gốc không được tạo thêm đơn, giữ/nhả, thu/hoàn hoặc lượt dùng voucher khi gửi lại; kết quả chưa rõ phải có đường tra/xác minh.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không phát sinh thêm đơn/kho/thu/hoàn chỉ vì gửi lại cùng tham chiếu.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không chấp nhận nhân nghĩa vụ do retry.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Gửi lặp/đến sai thứ tự/mất phản hồi, kiểm tổng hiệu ứng và kết quả truy lại.

<a id="nfr-005"></a>
### NFR-005 — An toàn cam kết đồng thời

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Các cam kết đồng thời không được vượt lượng SKU/quota được phép hoặc đưa lượng sẵn bán âm; phải từ chối/xác minh kết quả thua tranh chấp theo policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Bảo toàn lượng hứa được và quota trong tranh chấp nhiều yêu cầu.
- **Related Business Objective:** BO-001;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Kiểm lại riêng lẻ không thay bảo toàn khi đồng thời.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Sau thiết kế chạy tranh SKU cuối/quota cuối với dữ liệu và kết quả độc lập.

<a id="nfr-006"></a>
### NFR-006 — Bảo vệ dữ liệu và thông tin đăng nhập

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Giới hạn dữ liệu theo mục đích/quyền, không công bố PII/secret thật; mật khẩu dùng thư viện băm phù hợp, secret qua cấu hình và log được lọc; chốt lưu giữ/xóa dữ liệu ở thiết kế.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Hạn chế rò lịch sử khách và credential trong demo/vận hành được phép.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Rò dữ liệu/credential làm core không đủ điều kiện demo công khai.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Review cấu hình/log và kiểm truy cập/đầu ra; không tự thiết kế thuật toán mật mã.

<a id="nfr-007"></a>
### NFR-007 — Validation và phản hồi dữ liệu

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Các trường/điều kiện nghiệp vụ phải được kiểm ở server và phản hồi client có thể hiểu; không chấp nhận dữ liệu sai qua API dù UI đã chặn, giữ nội dung người dùng khi sửa lỗi phù hợp.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn dữ liệu đầu vào sai đi vào nghiệp vụ dù bỏ qua kiểm tra UI.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dữ liệu sai lan vào đơn/kho/tiền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Gửi thiếu/sai kiểu/vượt miền/thay giá trái quyền trực tiếp và từ UI.

<a id="nfr-008"></a>
### NFR-008 — Responsive và accessibility cơ bản

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Luồng core dùng được trên desktop/tablet/mobile, có nhãn trường, focus/keyboard và lỗi/loading/empty rõ; không dùng màu làm tín hiệu duy nhất; tiêu chí chi tiết chốt Phase 7.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Nhân viên/khách thao tác được ở thiết bị và phương thức nhập phù hợp.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không dùng được ở thiết bị chính hoặc gây thao tác nhầm.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Rà breakpoint, bàn phím, nhãn/lỗi và luồng chọn SKU/checkout theo thiết kế.

<a id="nfr-009"></a>
### NFR-009 — Phục hồi thao tác chưa rõ

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Khi mất kết nối hoặc nguồn mock chưa rõ, không báo thành công giả hay tự gửi lại tác động nhạy cảm; giữ tham chiếu và đường xác minh/tiếp tục an toàn, không cam kết bán offline.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không biến mất kết nối thành hai lời hứa hoặc kết quả thu/hoàn giả.
- **Related Business Objective:** BO-001;BO-003;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được hứa hàng/tiền khi chưa biết kết quả.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Ngắt mạng trước/sau gửi, tải lại và tra kết quả đã có; kiểm không tăng hiệu ứng.

<a id="nfr-010"></a>
### NFR-010 — Ngân sách hiệu năng theo tải

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Phải xác định và đo ngưỡng phản hồi cho tra cứu, checkout và báo cáo dưới bộ tải/dataset/cấu hình tái lập; chỉ kết luận đạt khi percentile, warm-up và ngưỡng OQ-021 đã chốt, không lấy thao tác nhanh bằng mắt làm bằng chứng.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ kiểm tốc độ/khả năng phục vụ thay nhận xét nhanh bằng mắt.
- **Related Business Objective:** BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chưa đủ tiêu chí hiệu năng để qua gate; không phải cam kết p95 có sẵn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-021](OPEN_QUESTIONS_LOG.md#oq-021).
- **Validation Approach — Planned:** Lập workload và thu phân phối thời gian/mức lỗi, chưa gán milliseconds hoặc số người đồng thời.

<a id="nfr-011"></a>
### NFR-011 — Sao lưu và khôi phục kiểm chứng được

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Dữ liệu/cấu hình cần có quy trình sao lưu và khôi phục được thử trên môi trường tách, kiểm số lượng/liên kết/invariant; RPO/RTO, retention và dữ liệu cần bảo vệ chốt tại OQ-022.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có thể phục hồi dữ liệu và chứng minh giới hạn mất dữ liệu/thời gian.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tuyên bố sẵn sàng dữ liệu nếu chưa biết phục hồi.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Thử restore bản sao và đối chiếu toàn vẹn, ghi thời gian/mất dữ liệu thực đo ở phase triển khai.

<a id="nfr-012"></a>
### NFR-012 — Tiếng Việt và quy ước hiển thị

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Hiển thị/nhập tiếng Việt Unicode, tiền VNĐ và ngày giờ theo quy ước được đặc tả; tính tiền không mất độ chính xác do biểu diễn, làm tròn/thuế/phí chờ policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Cùng số tiền/thông tin Việt được hiểu và đối chiếu nhất quán giữa màn hình/kỳ.
- **Related Business Objective:** BO-002;BO-005;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể giải thích cùng một tổng tiền/ngày theo hai cách.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Đối chiếu số tiền, Unicode, timezone/cut-off và case làm tròn sau khi chốt.

<a id="nfr-013"></a>
### NFR-013 — Chạy lại môi trường và dữ liệu

- **Classification / Status / Evidence:** BR / Proposed / Simulated.
- **Description:** Ứng dụng phải chạy được theo hướng dẫn Windows/Docker Compose với cấu hình mẫu không secret; migration/seed có thể chạy theo quy trình an toàn, dùng database thật, không hardcode thay dữ liệu.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Người khác tái lập demo được, tránh dữ liệu hoặc cấu hình chỉ có trên máy soạn.
- **Related Business Objective:** BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Demo không tái lập được không đủ điều kiện bàn giao.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Từ môi trường sạch chạy setup/migration/seed, lặp theo hướng dẫn và lưu log thật.

<a id="nfr-014"></a>
### NFR-014 — Nguồn và quyền sử dụng asset

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Ảnh/media được đưa vào demo phải có nguồn và quyền sử dụng lưu trong credits, gắn đúng mặt hàng; không dùng ảnh không rõ quyền hoặc gán size guide như dữ liệu hãng đã xác nhận.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ công bố media và tránh mô tả sai size/mẫu trong dữ liệu học tập.
- **Related Business Objective:** BO-001;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đủ điều kiện công bố media không có nguồn/quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà từng asset/credit và mapping mẫu; chưa tải/cấp quyền giả trong P02-05.

<a id="nfr-015"></a>
### NFR-015 — Nhất quán báo cáo và xuất

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Tổng báo cáo/export phải khớp dòng nguồn và cùng bộ lọc/cut-off theo định nghĩa; giữ dấu missing/pending thay zero, ngăn văn bản export bị chạy thành công thức ngoài ý muốn.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Các góc nhìn báo cáo và file xuất cho cùng một kết quả có thể kiểm lại.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai số hoặc mất nghĩa dữ liệu làm báo cáo core không kiểm được.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-027](#fr-027). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005).
- **Validation Approach — Planned:** Đối chiếu fixture độc lập, file xuất và dữ liệu có ký tự công thức sau triển khai.

<a id="tr-001"></a>
### TR-001 — Chuẩn bị demo data và đối soát đầu kỳ

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Chuẩn bị bộ tổng hợp có ít nhất 60 sản phẩm / 8 danh mục / 200 SKU (kịch bản khoảng 240), 50 khách / 5 nhân viên / 300 đơn trong 6 tháng / 10 promotion, nhận/xuất/hủy/đổi và case biên; seed liên kết nhất quán và asset có quyền. Không coi bộ này là baseline vận hành.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Có tập demo tái lập cho phát triển/kiểm thử và portfolio.
- **Related Business Objective:** BO-001;BO-002;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Bộ đầy đủ phục vụ Phase 10; core có thể dùng fixture nhỏ hơn nhưng nhất quán.
- **Deferral Impact:** Chưa đủ số lượng/chất lượng để tuyên bố hoàn thành demo data toàn dự án.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-013](#nfr-013), [NFR-014](#nfr-014). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đếm thực tế và kiểm quan hệ/tiền/tồn/asset sau seed; không tạo dataset đó trong lượt này.

<a id="tr-002"></a>
### TR-002 — Hướng dẫn và tập tác vụ theo vai

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn và các bài tập ca thường lệ/ngoại lệ cho nhân viên, đổi người/chờ kết quả; chạy thử khi có ứng dụng và ghi Simulated UAT nếu AI đóng vai, không nhận là adoption khách thật.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-12](interviews/INT-003.md#ans-003-12), [WORKSHOP_NOTES/wks-003](WORKSHOP_NOTES.md#wks-003).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Giảm chuyển cách làm thiếu chuẩn bị.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điều kiện tập thao tác trước pilot core.
- **Deferral Impact:** Không được giả đã đào tạo/chấp nhận chỉ vì viết kế hoạch.
- **Dependencies:** [FR-006](#fr-006), [FR-011](#fr-011), [FR-014](#fr-014), [FR-020](#fr-020), [FR-030](#fr-030), [NFR-008](#nfr-008). **Parent Requirements:** [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Sau triển khai theo tác vụ và lưu kết quả thực thi, lỗi và hỗ trợ còn thiếu.

<a id="tr-003"></a>
### TR-003 — Kế hoạch chuyển dữ liệu và chạy thử

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Lập danh sách làm sạch/ánh xạ dữ liệu, đối chiếu tồn đầu và nghĩa vụ đơn/tiền còn chờ, diễn tập cutover/rollback trong môi trường demo; không tự nhập Excel thật hoặc chuyển cửa hàng vận hành.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-009. **Business Value:** Tránh dữ liệu khởi đầu sai và mất nghĩa vụ khi đổi cách ghi.
- **Related Business Objective:** BO-001;BO-002;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần runbook/dry run trước nói sẵn sàng pilot.
- **Deferral Impact:** Không có đường quay lại hoặc không biết tồn/nghĩa vụ đầu kỳ.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Đối chiếu trước/sau nạp, dữ liệu lỗi, dừng/rollback và kiểm quyền khi diễn tập.

<a id="tr-004"></a>
### TR-004 — Thiết kế thu baseline và pilot

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Chuẩn bị định nghĩa valid request/lỗi, tập nguồn đầy đủ, mốc sự kiện độc lập, mẫu theo ca/kênh và tách công/chờ; giữ missing và coverage. Chỉ thu thực khi có cửa hàng/người/môi trường được phép; hiện chỉ mô phỏng.
- **Source:** [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006), [SUCCESS_METRICS](../01-project-initiation/SUCCESS_METRICS.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Có cách đánh giá cải tiến mà không dùng fixture làm actual.
- **Related Business Objective:** BO-001;BO-002;BO-003;BO-004;BO-005;BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Điều kiện cần trước tuyên bố KPI có cơ sở.
- **Deferral Impact:** Tiếp tục assumption có nhãn nếu không có nguồn; không báo đã đạt target.
- **Dependencies:** [FR-004](#fr-004), [FR-028](#fr-028). **Parent Requirements:** [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Review định nghĩa/nguồn/mẫu số/cut-off; thực đo và kết luận chỉ ở pilot được phép.

<a id="tr-005"></a>
### TR-005 — Bàn giao demo và giới hạn vận hành

- **Classification / Status / Evidence:** BR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn chạy/dừng/sao lưu/restore, vai trò demo, hỗ trợ, known issues và điều kiện triển khai; không công bố admin phá dữ liệu/secret hoặc tuyên bố production khi chỉ có mock.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Người nhận có thể tái lập và biết giới hạn demo.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần gói vận hành tối thiểu trước bàn giao core.
- **Deferral Impact:** Chạy được trên máy người soạn chưa đủ để nhận bàn giao.
- **Dependencies:** [FR-030](#fr-030), [NFR-006](#nfr-006), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Người đóng vai nhận chạy theo guide trên môi trường tách và ghi bằng chứng thật.

## SHR — Yêu cầu chi tiết ở mức catalogue

<a id="br-001"></a>
### BR-001 — Cam kết đúng biến thể

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần thống nhất lời hứa theo SKU giữa quầy và kênh từ xa để không nhận quá lượng có thể bán; không coi hàng đang về hoặc chờ kiểm là có sẵn.
- **Source:** [INT-001/ans-001-05](interviews/INT-001.md#ans-001-05), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-001;SH-003;SH-004;SH-005;SH-006. **Business Value:** Bảo vệ lời hứa hàng, hỗ trợ BO-001; không cam kết tỷ lệ lỗi thực tế.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu nguyên tắc này có thể tạo hai lời hứa cho chiếc cuối.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** So kịch bản hai kênh cùng SKU cuối và hàng không đủ điều kiện.

<a id="br-002"></a>
### BR-002 — Thông tin mua được xác nhận

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần giữ đúng nội dung đã xác nhận và căn cứ thay đổi để hạn chế sai SKU, số lượng, địa chỉ và giá khi bàn giao.
- **Source:** [INT-003/ans-003-03](interviews/INT-003.md#ans-003-03), [PAIN_POINT_ANALYSIS/pp-002](PAIN_POINT_ANALYSIS.md#pp-002).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nguy cơ giao sai và công sửa; baseline 8% vẫn là giả định.
- **Related Business Objective:** BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai dữ liệu đầu vào lan sang kho, giao và tiền.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu phiếu trước/sau sửa và phân biệt lỗi gõ với khách đổi ý.

<a id="br-003"></a>
### BR-003 — Tiếp nhận và bàn giao liên tục

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi một ý định mua và trách nhiệm xử lý qua các kênh, kể cả chưa thành đơn, để không bỏ sót hoặc đếm lặp công việc.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Giảm hỏi lại, cung cấp tập đầu vào đo công có coverage.
- **Related Business Objective:** BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có tập yêu cầu và người chịu trách nhiệm sẽ mất việc khi đổi ca.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ca bàn giao có thiếu thông tin, nhắn lại và yêu cầu thất bại.

<a id="br-004"></a>
### BR-004 — Nghĩa vụ đơn giao tiền rõ ràng

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần phân biệt trạng thái đơn, giao nhận, yêu cầu hủy và nghĩa vụ thu/hoàn, dựa trên nguồn xác nhận và việc còn chờ.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [MTG-002](meetings/MTG-002.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-006. **Business Value:** Tránh thông báo hoàn tất hoặc tiền về sai, hỗ trợ BO-004.
- **Related Business Objective:** BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gộp nghĩa trạng thái có thể nhả kho hoặc thu/hoàn sai.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Đi qua hủy sau bàn giao, COD chưa về và nguồn báo giao khác phản ánh khách.

<a id="br-005"></a>
### BR-005 — Số quản trị đối chiếu được

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Owner và quản lý cần giải thích số bán, hủy, hoàn, giảm và tiền thực nhận theo nguồn/kỳ thống nhất trước khi ra quyết định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Báo cáo có thể kiểm lại, không nhầm dòng tiền với doanh thu quản trị.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dashboard nhanh nhưng sai có thể dẫn quyết định nhập/giảm giá không phù hợp.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu bộ số chuẩn độc lập có khác kỳ, hoàn một phần và phí COD.

<a id="br-006"></a>
### BR-006 — Liên kết khách có căn cứ

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần liên kết đúng giao dịch với hồ sơ đủ định danh và tôn trọng dữ liệu lần mua hiện tại, không tự gộp chỉ vì tên hoặc số dùng chung.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [PAIN_POINT_ANALYSIS/pp-006](PAIN_POINT_ANALYSIS.md#pp-006).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nhập lại và nhầm lịch sử/địa chỉ; chưa có tỷ lệ trùng actual.
- **Related Business Objective:** BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gắn sai người có thể giao nhầm hoặc lộ lịch sử.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Rà số dùng chung, tên gần giống, địa chỉ mới và khách quầy ẩn danh.

<a id="br-007"></a>
### BR-007 — Ưu đãi nhất quán với lời hứa giá

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần áp dụng và giải thích cùng điều kiện giá/ưu đãi giữa các kênh, bảo toàn giá đã chốt và kiểm soát ngoại lệ giảm.
- **Source:** [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hạn chế hứa giảm ngoài thẩm quyền, hỗ trợ xác minh BO-007.
- **Related Business Objective:** BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cho tùy ý cộng mã ảnh hưởng tiền phải thu và xử lý hoàn.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** So bảng tổ hợp hợp lệ/không hợp lệ và phép tính độc lập theo policy sẽ chốt.

<a id="br-008"></a>
### BR-008 — Hậu mãi có kiểm nhận và lựa chọn

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần tiếp nhận cả yêu cầu đổi/trả bị từ chối, kiểm căn cứ hàng/đơn và lấy lựa chọn khách trước quyết định tác động kho/tiền.
- **Source:** [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [PAIN_POINT_ANALYSIS/pp-008](PAIN_POINT_ANALYSIS.md#pp-008).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Tránh hứa đổi khi hết size hoặc bán phần hàng trả chưa kiểm.
- **Related Business Objective:** BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ hậu mãi trong core để lại nghĩa vụ chưa có đường xử lý.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Theo một yêu cầu từ tiếp nhận tới kiểm, quyết định, kho/tiền và trường hợp hết size.

<a id="br-009"></a>
### BR-009 — Trách nhiệm và quyền rõ ràng

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần biết ai được đề nghị, duyệt và thực hiện thay đổi nhạy cảm, lưu căn cứ truy nguyên và công bố giới hạn khi kiêm nhiệm.
- **Source:** [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PAIN_POINT_ANALYSIS/pp-009](PAIN_POINT_ANALYSIS.md#pp-009).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Bảo vệ dữ liệu, tồn và tiền; owner kiêm Admin không là hai người độc lập.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu quyền/audit làm thay đổi nhạy cảm không kiểm soát.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ma trận thao tác nhạy cảm và ca không có reviewer hợp lệ.

<a id="br-010"></a>
### BR-010 — Bổ sung hàng theo chứng từ và nhu cầu

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi nhận, lệch, kiểm kê và nhu cầu bổ sung theo SKU để quyết định nhập có căn cứ, phân biệt đang về với đã sẵn bán.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Giữ nguồn hình thành tồn và hỗ trợ quyết định mua; không cam kết dự báo tối ưu.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tin lượng sẵn bán nếu đầu vào kho không có căn cứ.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Lần từ lô nhận thiếu/lỗi tới biến động SKU và đề xuất nhập có ngưỡng.

<a id="shr-001"></a>
### SHR-001 — Thông tin đủ để hứa đúng SKU

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Bán hàng và kho cần đọc đúng mẫu/màu/size cùng lượng có thể cam kết, nhận cảnh báo chưa đủ/hết trước khi trả lời khách.
- **Source:** [INT-003/ans-003-05](interviews/INT-003.md#ans-003-05), [INT-004/ans-004-03](interviews/INT-004.md#ans-004-03), [SURVEY_RESULTS/svf-002](SURVEY_RESULTS.md#svf-002).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Nhân viên trả lời đúng biến thể còn có thể hứa, giảm xin lỗi sau nhận mua.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có thông tin đúng SKU thì không thể xác nhận mua an toàn.
- **Deferral Impact:** Dễ nhận trùng chiếc cuối hoặc hứa hàng đang về.
- **Dependencies:** None. **Parent Requirements:** [BR-001](#br-001), [BR-010](#br-010).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-002"></a>
### SHR-002 — Dữ liệu và trách nhiệm hiện hành

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Bán hàng và ORD cần biết dữ liệu khách đã xác nhận, bản sửa mới nhất và ai xử lý việc chờ khi tiếp nhận/bàn giao.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Người tiếp nhận dùng đúng bản dữ liệu và trách nhiệm, giảm hỏi lại/bỏ việc.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chuỗi tiếp nhận phải có một bản dữ liệu có thể tin trước giao kho/tiền.
- **Deferral Impact:** Người sau dùng giá hoặc địa chỉ cũ, không biết ai đang xử lý.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-003"></a>
### SHR-003 — Kết quả xử lý không gây hiểu nhầm

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** ORD, kho và khách cần phân biệt nhận yêu cầu với xử lý xong, biết nguồn trạng thái và đầu mối khi kết quả chưa rõ hoặc tranh lệch.
- **Source:** [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [INT-006/ans-006-11](interviews/INT-006.md#ans-006-11), [WORKSHOP_NOTES/wsd-002](WORKSHOP_NOTES.md#wsd-002).
- **Stakeholder:** SH-004;SH-005;SH-006. **Business Value:** Khách/ORD biết kết quả nào đã chắc và việc nào cần xác minh, tránh gửi/thu/hoàn lại.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ chưa rõ không được che bằng thông báo thành công.
- **Deferral Impact:** Khách tưởng đã hủy/đã trả trong khi nghĩa vụ vẫn còn.
- **Dependencies:** None. **Parent Requirements:** [BR-004](#br-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-004"></a>
### SHR-004 — Số liệu truy ngược theo kỳ và SKU

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Owner/quản lý cần xem số quản trị và các khoản đối soát với dòng nguồn, biết phần chờ/thiếu và căn cứ sản phẩm bán chạy hoặc cần nhập.
- **Source:** [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Owner/quản lý giải thích được chênh số và nhu cầu nhập, giảm quyết định cảm tính.
- **Related Business Objective:** BO-005;BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Báo cáo core phải đối chiếu nguồn được trước khi sử dụng ra quyết định.
- **Deferral Impact:** Không phân biệt khác kỳ/khấu trừ với thiếu tiền hoặc sai số bán.
- **Dependencies:** None. **Parent Requirements:** [BR-005](#br-005), [BR-010](#br-010).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-005"></a>
### SHR-005 — Dùng lại dữ liệu khách có xác nhận

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Khách và nhân viên cần dùng lại dữ liệu đúng người cho lần mua hiện tại, có đường xử lý khi không chắc, không bắt đăng ký chỉ để nhân viên ghi đơn nhanh.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Khách được nhận diện đúng và không phải nhập lại dữ liệu đã xác nhận.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đánh đổi danh tính/quyền riêng tư để nhập đơn nhanh.
- **Deferral Impact:** Đơn và lịch sử gắn nhầm người hoặc giao địa chỉ cũ.
- **Dependencies:** None. **Parent Requirements:** [BR-006](#br-006).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-006"></a>
### SHR-006 — Giá tổng và điều kiện giải thích được

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Khách/bán hàng cần thấy tiền hàng, giảm, phí và tổng trước chốt, biết lý do mã không hợp lệ và cơ sở thay đổi được phép.
- **Source:** [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008).
- **Stakeholder:** SH-001;SH-003;SH-006. **Business Value:** Khách biết tổng cần trả; nhân viên giải thích ưu đãi thay vì tự đoán.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Xác nhận mua/thu tiền cần căn cứ tổng và điều kiện giảm có thể giải thích.
- **Deferral Impact:** Lời hứa giá khác nhau giữa nhân viên/kênh hoặc giảm vượt quyền.
- **Dependencies:** None. **Parent Requirements:** [BR-007](#br-007).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-007"></a>
### SHR-007 — Lựa chọn đổi trả thực hiện được

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Khách, kho và ORD cần biết điều kiện/kiểm nhận, lựa chọn có thể cung cấp khi hết size và tiến độ nghĩa vụ đổi/hoàn theo quyết định đủ quyền.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [SURVEY_RESULTS/svf-010](SURVEY_RESULTS.md#svf-010).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Khách có phương án hậu mãi khả thi và kho/ORD không cam kết vượt điều kiện.
- **Related Business Objective:** BO-008;BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core tạo nghĩa vụ hậu mãi nên không được bỏ đường tiếp nhận/kiểm nhận.
- **Deferral Impact:** Hứa đổi size hết hoặc hàng trả chưa kiểm bị bán lại.
- **Dependencies:** None. **Parent Requirements:** [BR-008](#br-008).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-008"></a>
### SHR-008 — Phạm vi quyền và lịch sử thay đổi

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Quản lý/owner cần giao đúng quyền theo nhiệm vụ, theo dõi thao tác nhạy cảm và nhận biết trường hợp không đủ người duyệt; nhân viên biết việc nào bị dừng.
- **Source:** [INT-001/ans-001-07](interviews/INT-001.md#ans-001-07), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005;SH-009. **Business Value:** Quản lý giao đúng quyền và lần được người/căn cứ khi dữ liệu nhạy cảm thay đổi.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có người chịu trách nhiệm và điểm dừng thì core không an toàn.
- **Deferral Impact:** Sửa giá/tồn/hoàn trái quyền hoặc giả hai account là hai reviewer.
- **Dependencies:** None. **Parent Requirements:** [BR-009](#br-009).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-009"></a>
### SHR-009 — Chuyển cách làm và đánh giá có căn cứ

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Quản lý/nhân viên cần tập tác vụ theo ca, có hỗ trợ/chỉ dẫn và biết cách thu nguồn đo trước khi đánh giá cải tiến; không dùng đóng vai thay actual.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Nhân viên được chuẩn bị tác vụ; người đánh giá biết dữ liệu nào có thể đo cải tiến.
- **Related Business Objective:** BO-002;BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần kế hoạch tập tác vụ/đo đúng trước tuyên bố pilot core sẵn sàng.
- **Deferral Impact:** Người dùng chưa biết xử lý ngoại lệ hoặc dùng thời gian dựng cảnh làm actual.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003), [BR-005](#br-005).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="fr-001"></a>
### FR-001 — Quản lý danh mục và biến thể

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-02](interviews/INT-004.md#ans-004-02).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Hỗ trợ BO-001;BO-002; Tránh tác động: Không xác định được đúng mặt hàng để bán/kiểm.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** SKU là nền tảng của mọi lời hứa, kho và dòng đơn.
- **Deferral Impact:** Không xác định được đúng mặt hàng để bán/kiểm.
- **Dependencies:** None. **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà hai mẫu gần giống, SKU ngừng bán và bảng size khác mẫu.

<a id="fr-002"></a>
### FR-002 — Tra cứu và chọn hàng

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-01](interviews/INT-006.md#ans-006-01), [SURVEY_RESULTS/svf-003](SURVEY_RESULTS.md#svf-003).
- **Stakeholder:** SH-003;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có đường chọn biến thể đúng trong core.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách và nhân viên phải tìm/chọn được hàng trước mua.
- **Deferral Impact:** Không có đường chọn biến thể đúng trong core.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Tìm mẫu không có, lọc size hết và đọc guide theo mẫu.

<a id="fr-003"></a>
### FR-003 — Tra lượng có thể cam kết

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thông tin tồn đúng nghĩa là điều kiện hứa hàng.
- **Deferral Impact:** Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** So lượng vật lý, chờ kiểm, đã dành và lượng hứa được cùng SKU.

<a id="fr-004"></a>
### FR-004 — Ghi nhận yêu cầu mua đa kênh

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được bỏ đầu vào thất bại hoặc đếm lặp để có KPI đẹp.
- **Deferral Impact:** Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002).
- **Validation Approach — Planned:** So hỏi giá, thiếu thông tin, cùng ý định nhắn lại và thất bại trước tạo đơn.

<a id="fr-005"></a>
### FR-005 — Quản lý và liên kết hồ sơ khách

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung.
- **Source:** [INT-003/ans-003-08](interviews/INT-003.md#ans-003-08), [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-006;BO-002;BO-009; Tránh tác động: Giao nhầm hoặc lộ lịch sử khách khác.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Danh tính đúng quan trọng hơn giảm vài thao tác nhập.
- **Deferral Impact:** Giao nhầm hoặc lộ lịch sử khách khác.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Thử số dùng chung, tên gần giống và đổi địa chỉ có xác nhận.

<a id="fr-006"></a>
### FR-006 — Tạo đơn và giữ nội dung đã chốt

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới.
- **Source:** [INT-003/ans-003-09](interviews/INT-003.md#ans-003-09), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [WORKSHOP_NOTES/wsd-003](WORKSHOP_NOTES.md#wsd-003).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-002;BO-007; Tránh tác động: Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Related Business Objective:** BO-002;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải có dữ liệu đơn xác nhận được trước kho/tiền.
- **Deferral Impact:** Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Dependencies:** [FR-001](#fr-001), [FR-004](#fr-004), [FR-005](#fr-005), [FR-017](#fr-017). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Đổi giá catalogue sau chốt, sửa địa chỉ trước/sau bàn giao và kiểm bản lưu.

<a id="fr-007"></a>
### FR-007 — Hàng đợi việc chờ và bàn giao

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-003;BO-004; Tránh tác động: Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Related Business Objective:** BO-003;BO-004.
- **Priority / Release Scope:** Should Have / Core.
- **Priority Rationale:** Giảm hỏi lại giữa ca, nhưng có thể dùng sổ bàn giao có người chịu trách nhiệm tạm thời.
- **Deferral Impact:** Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Dependencies:** [FR-004](#fr-004), [FR-014](#fr-014). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Đi qua thay người, việc chờ khách/kho/duyệt và chưa nhận bàn giao.

<a id="fr-008"></a>
### FR-008 — Quản lý giỏ theo biến thể

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đường mua website core cần tập hợp lựa chọn rõ ràng.
- **Deferral Impact:** Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Dependencies:** [FR-002](#fr-002), [FR-017](#fr-017). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Tăng/xóa số lượng, SKU ngừng bán và thay giá trước checkout.

<a id="fr-009"></a>
### FR-009 — Checkout xác nhận tổng và kết quả

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-10](interviews/INT-006.md#ans-006-10), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-004; Tránh tác động: Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Related Business Objective:** BO-001;BO-002;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điểm xác nhận rõ cho luồng mua website.
- **Deferral Impact:** Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Dependencies:** [FR-006](#fr-006), [FR-008](#fr-008), [FR-010](#fr-010), [FR-029](#fr-029), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-003](#shr-003), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Đủ/thiếu dữ liệu, tổng thay đổi, SKU hết và phản hồi bị mất.

<a id="fr-010"></a>
### FR-010 — Giữ và nhả cam kết SKU

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001), [INT-005/ans-005-09](interviews/INT-005.md#ans-005-09).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Làm mất tính toàn vẹn tồn/cam kết.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho hai lời hứa cùng chiếc cuối.
- **Deferral Impact:** Làm mất tính toàn vẹn tồn/cam kết.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau đặc tả kiểm SKU cuối đồng thời, hết giữ, retry và tiền đến muộn.

<a id="fr-011"></a>
### FR-011 — POS dùng chung nguồn nghiệp vụ

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-001](OBSERVATION_NOTES.md#obs-001).
- **Stakeholder:** SH-002;SH-003. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quầy là một kênh thuộc core, phải chia sẻ cam kết tồn.
- **Deferral Impact:** Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012), [FR-030](#fr-030), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Bán quầy thường lệ và tranh cùng SKU với yêu cầu từ xa.

<a id="fr-012"></a>
### FR-012 — Ghi nhận COD và thu tại quầy mô phỏng

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: Báo đã thu sai hoặc bỏ công nợ COD.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải biết nghĩa vụ tiền trước khi báo hoàn tất.
- **Deferral Impact:** Báo đã thu sai hoặc bỏ công nợ COD.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** COD giao D1/chuyển D3, tiền mặt quầy và bản xác nhận thu lặp.

<a id="fr-013"></a>
### FR-013 — Thanh toán online mô phỏng có nhánh chưa rõ

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-10](interviews/INT-005.md#ans-005-10), [SURVEY_RESULTS/svf-011](SURVEY_RESULTS.md#svf-011).
- **Stakeholder:** SH-005;SH-006;SH-008. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Online mock là đường tiền core bắt buộc, bao gồm kết quả chưa rõ.
- **Deferral Impact:** Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Dự kiến sự kiện lặp/muộn, phản hồi mất, hết giữ rồi mới báo thu.

<a id="fr-014"></a>
### FR-014 — Xử lý và theo dõi tám trạng thái đơn

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-01](interviews/INT-005.md#ans-005-01), [MTG-002](meetings/MTG-002.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-008; Tránh tác động: Các bước hiểu khác nhau và báo xong sai.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể xử lý/theo dõi đơn nếu không có điều kiện trạng thái.
- **Deferral Impact:** Các bước hiểu khác nhau và báo xong sai.
- **Dependencies:** [FR-006](#fr-006), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013), [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Lập bảng chuyển hợp lệ/từ chối và lịch sử nguồn; chưa tự chốt transition matrix.

<a id="fr-015"></a>
### FR-015 — Yêu cầu hủy và xác minh kết quả

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004), [SURVEY_RESULTS/svf-009](SURVEY_RESULTS.md#svf-009), [INT-005/ans-005-06](interviews/INT-005.md#ans-005-06).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-004;BO-008; Tránh tác động: Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Related Business Objective:** BO-001;BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ nhánh hủy sẽ để nghĩa vụ hàng/tiền không kiểm soát.
- **Deferral Impact:** Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Dependencies:** [FR-014](#fr-014), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Hủy trước/sau bàn giao, không chặn được và hàng quay về chờ kiểm.

<a id="fr-016"></a>
### FR-016 — Sửa đơn có kiểm soát tác động

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [INT-002/ans-002-05](interviews/INT-002.md#ans-002-05).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-002;BO-003;BO-009; Tránh tác động: Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần sửa lỗi mà không cấp quyền thay đổi mọi dữ liệu.
- **Deferral Impact:** Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Dependencies:** [FR-006](#fr-006), [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Sửa lỗi gõ, đổi SKU sau chốt, hai người sửa và thiếu người duyệt.

<a id="fr-017"></a>
### FR-017 — Tính giá và voucher core giải thích được

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008), [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-002; Tránh tác động: Thu sai hoặc giảm ngoài thẩm quyền.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Giá/tổng là điều kiện của xác nhận và tiền, không để cộng mã tùy ý.
- **Deferral Impact:** Thu sai hoặc giảm ngoài thẩm quyền.
- **Dependencies:** [FR-001](#fr-001), [FR-019](#fr-019). **Parent Requirements:** [SHR-006](#shr-006).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** 400k giảm 15% cap50k ra350k, mã30k ra370k; bổ sung biên theo policy.

<a id="fr-018"></a>
### FR-018 — Kiểm lượt dùng và khôi phục voucher

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Vượt quota hoặc hoàn lượt nhiều lần.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ kiểm lượt dùng làm ưu đãi không còn đúng điều kiện.
- **Deferral Impact:** Vượt quota hoặc hoàn lượt nhiều lần.
- **Dependencies:** [FR-017](#fr-017), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Quota còn1/hai yêu cầu, hủy chưa rõ và nhận kết quả lặp.

<a id="fr-019"></a>
### FR-019 — Quản trị promotion và coupon

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Động cơ tính giá cần cấu hình/nguồn điều kiện có quyền.
- **Deferral Impact:** Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Ngừng mã, sửa ngày/giới hạn và đọc lại căn cứ đơn cũ.

<a id="fr-020"></a>
### FR-020 — Tiếp nhận và kiểm nhận đổi trả

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phát sinh hậu mãi phải có hồ sơ và chặn tác động sớm.
- **Deferral Impact:** Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Dependencies:** [FR-014](#fr-014), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Hàng chưa về, đạt/không đạt, bị từ chối, hết size muốn đổi.

<a id="fr-021"></a>
### FR-021 — Đổi size màu và xử lý chênh lệch

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Workflow đầy đủ có giá trị nhưng core có thể ghi quyết định kiểm soát thủ công.
- **Deferral Impact:** Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Dependencies:** [FR-020](#fr-020), [FR-010](#fr-010), [FR-022](#fr-022). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Đổi cùng giá/chênh lệch, SKU hết sau kiểm và khách không chấp nhận thay thế.

<a id="fr-022"></a>
### FR-022 — Hoàn tiền mô phỏng theo quyết định

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng.
- **Source:** [INT-005/ans-005-07](interviews/INT-005.md#ans-005-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-008. **Business Value:** Hỗ trợ BO-008;BO-009; Tránh tác động: Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Related Business Objective:** BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ hoàn trong core cần thực hiện/ghi kết quả có kiểm soát.
- **Deferral Impact:** Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Dependencies:** [FR-020](#fr-020), [FR-012](#fr-012), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Hoàn một phần/lặp/chưa rõ, không đủ quyền, số dư hoàn và kiêm nhiệm.

<a id="fr-023"></a>
### FR-023 — Nhận kho và tách hàng lệch lỗi

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tồn core cần đầu vào đúng và có nguồn.
- **Deferral Impact:** Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Phiếu10/thực9 gồm8 đạt1 lỗi1 thiếu, nhận lại cùng tham chiếu.

<a id="fr-024"></a>
### FR-024 — Kiểm kê và điều chỉnh có căn cứ

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn.
- **Source:** [INT-004/ans-004-06](interviews/INT-004.md#ans-004-06), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần đường xử lý lệch core có kiểm soát.
- **Deferral Impact:** Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Lệch dương/âm, hàng cách ly, người duyệt vắng và sửa lặp.

<a id="fr-025"></a>
### FR-025 — Sổ biến động theo SKU và nguồn

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [INT-004/ans-004-10](interviews/INT-004.md#ans-004-10), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đây là nguồn giải thích lượng, chưa chọn schema database.
- **Deferral Impact:** Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Lần chứng từ nhận/giữ/nhả/xuất/trả và tổng biến động từng SKU.

<a id="fr-026"></a>
### FR-026 — Đối soát thu hộ và giao dịch tiền

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp.
- **Source:** [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tiền và giá trị hàng cần đối chiếu được trong core.
- **Deferral Impact:** COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Dependencies:** [FR-012](#fr-012), [FR-022](#fr-022), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** 350k phải thu/trừ25k/chuyển325k D3 khác D1, hoàn khác kỳ.

<a id="fr-027"></a>
### FR-027 — Báo cáo quản trị cơ bản truy nguồn

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần kiểm được đúng số trước làm dashboard đẹp.
- **Deferral Impact:** Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Dependencies:** [FR-014](#fr-014), [FR-026](#fr-026). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Tổng độc lập có hủy, giảm, hoàn một phần/khác kỳ và dữ liệu thiếu.

<a id="fr-028"></a>
### FR-028 — Ghi nguồn và mốc sự kiện

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế.
- **Source:** [INT-002/ans-002-10](interviews/INT-002.md#ans-002-10), [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có nguồn/mốc riêng thì không đánh giá độ trễ đúng.
- **Deferral Impact:** KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Ghi muộn, thiếu mốc, bổ sung nguồn và timezone/cut-off sẽ chốt.

<a id="fr-029"></a>
### FR-029 — Tài khoản và không gian khách

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07).
- **Stakeholder:** SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Khách xem lịch sử không có kiểm soát sở hữu.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quyền truy cập và lịch sử đúng người thuộc core website.
- **Deferral Impact:** Khách xem lịch sử không có kiểm soát sở hữu.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** KháchA không xem/sửa đơnB; đăng xuất, dữ liệu địa chỉ mới và ca quầy ẩn danh.

<a id="fr-030"></a>
### FR-030 — Quản lý nhân viên và tập quyền

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-009; Tránh tác động: Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Phải có nguồn cấp/thu quyền cho các thao tác core.
- **Deferral Impact:** Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Dependencies:** None. **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Cấp/thu quyền, đổi vai trò, kiêm nhiệm owner và thiếu reviewer.

<a id="fr-031"></a>
### FR-031 — Thông tin chính sách và thương hiệu

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04).
- **Stakeholder:** SH-001;SH-002;SH-006. **Business Value:** Hỗ trợ BO-003;BO-008; Tránh tác động: Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Related Business Objective:** BO-003;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách cần biết điều kiện và đầu mối trước quyết định.
- **Deferral Impact:** Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Dependencies:** None. **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Đối chiếu trang chính sách với quyết định/BRL khi có, link liên hệ và nhãn mô phỏng.

<a id="fr-032"></a>
### FR-032 — Theo dõi tranh lệch giao nhận

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ.
- **Source:** [INT-005/ans-005-11](interviews/INT-005.md#ans-005-11), [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-002;SH-005;SH-006;SH-007. **Business Value:** Hỗ trợ BO-004;BO-008;BO-009; Tránh tác động: Nghĩa vụ bị đóng chỉ dựa một phía.
- **Related Business Objective:** BO-004;BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể bỏ phản ánh bất đồng của khách khi core có giao hàng.
- **Deferral Impact:** Nghĩa vụ bị đóng chỉ dựa một phía.
- **Dependencies:** [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Nguồn giao và khách trái nhau, thiếu chứng cứ, kết luận/ngoại lệ.

<a id="fr-033"></a>
### FR-033 — Bộ sưu tập và quản trị media mở rộng

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-003;BO-009; Tránh tác động: Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Related Business Objective:** BO-003;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Có giá trị trưng bày, có thể dùng danh mục/ảnh core tạm thời.
- **Deferral Impact:** Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Bộ sưu tập có sản phẩm ngừng bán, media thiếu nguồn/quyền và thứ tự hiển thị.

<a id="fr-034"></a>
### FR-034 — Danh sách yêu thích

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-003;BO-006; Tránh tác động: Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Related Business Objective:** BO-003;BO-006.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không nằm trên đường xác nhận/giữ/thu core; giữ trong full scope.
- **Deferral Impact:** Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Dependencies:** [FR-002](#fr-002), [FR-029](#fr-029). **Parent Requirements:** [SHR-001](#shr-001), [SHR-005](#shr-005).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Lưu lại, xóa, hàng ngừng bán và không sinh giữ tồn.

<a id="fr-035"></a>
### FR-035 — Nhà cung cấp và đơn mua

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core nhận theo chứng từ nguồn; quản trị mua đầy đủ có thể nối sau.
- **Deferral Impact:** Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Dependencies:** [FR-023](#fr-023), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Một PO nhận nhiều đợt, nhận thiếu và đang về khác sẵn bán.

<a id="fr-036"></a>
### FR-036 — Cảnh báo tồn thấp theo SKU

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI.
- **Source:** [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Hỗ trợ nhập lại, nhưng core có thể xem lượng thủ công theo SKU.
- **Deferral Impact:** Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Dependencies:** [FR-003](#fr-003), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đúng ngưỡng, đã dành cao, hàng về chưa nhận và ngưỡng chưa cấu hình.

<a id="fr-037"></a>
### FR-037 — Dashboard quản trị mở rộng

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-001/ans-001-12](interviews/INT-001.md#ans-001-12).
- **Stakeholder:** SH-001;SH-002. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core ưu tiên đối chiếu đúng, rồi mới mở rộng lát cắt/biểu đồ.
- **Deferral Impact:** Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-003](#fr-003). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008).
- **Validation Approach — Planned:** Đối chiếu mọi lát cắt/biểu đồ với cùng nguồn, hủy/hoàn và dữ liệu thiếu.

<a id="fr-038"></a>
### FR-038 — Review đã mua và kiểm duyệt

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không chặn hoàn tất giao dịch core; thuộc full scope bắt buộc.
- **Deferral Impact:** Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Dependencies:** [FR-014](#fr-014), [FR-029](#fr-029), [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-024](OPEN_QUESTIONS_LOG.md#oq-024).
- **Validation Approach — Planned:** Không mua/đã mua/đã trả, review lặp và ẩn/sửa theo quyền.

<a id="fr-039"></a>
### FR-039 — Thông báo theo sự kiện được chọn

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-05](interviews/INT-006.md#ans-006-05), [SURVEY_RESULTS/svf-005](SURVEY_RESULTS.md#svf-005).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-003; Tránh tác động: Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Related Business Objective:** BO-004;BO-003.
- **Priority / Release Scope:** Could Have / Conditional design.
- **Priority Rationale:** Trạng thái tra cứu core đã phục vụ kiểm kết quả; chủ động báo là ứng viên có điều kiện.
- **Deferral Impact:** Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Dependencies:** [FR-014](#fr-014), [FR-028](#fr-028), [FR-029](#fr-029). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-023](OPEN_QUESTIONS_LOG.md#oq-023).
- **Validation Approach — Planned:** Sự kiện lặp, địa chỉ/kênh không hợp lệ, consent và gửi thất bại.

<a id="fr-040"></a>
### FR-040 — Xuất số liệu Excel và CSV

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005;BO-009; Tránh tác động: Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core xem/đối chiếu trên ứng dụng được; export đầy đủ nối sau.
- **Deferral Impact:** Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-030](#fr-030). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Xuất cùng bộ lọc/cut-off, mở file, tiếng Việt và chuỗi có ký tự công thức.

<a id="fr-041"></a>
### FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hoàn thiện yêu cầu cộng dồn của full scope mà không phá kiểm soát giá/hoàn core.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core dùng một mã cấp đơn có bảng tương thích rõ; stacking đầy đủ được giữ và làm sau để chốt được thứ tự/cơ sở tính.
- **Deferral Impact:** Chỉ hoãn khỏi core, không bỏ yêu cầu marketing/cộng dồn trong prompt hoặc tuyên bố full scope hoàn thành trước khi có.
- **Dependencies:** [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019), [FR-022](#fr-022). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Lập bảng tổ hợp hợp lệ/từ chối, thứ tự, quota cuối và hoàn một phần theo nhiều mức giảm sau khi policy được chốt.

<a id="nfr-001"></a>
### NFR-001 — Kiểm quyền server và sở hữu đối tượng

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Mọi API/thao tác nhạy cảm phải kiểm vai trò/quyền và phạm vi đối tượng ở server, gồm hành động bị từ chối; khách chỉ truy cập dữ liệu được phép, không dựa vào ẩn nút.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn thay đổi hoặc đọc dữ liệu vượt quyền và bảo vệ đơn thuộc khách khác.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho kiểm soát quyền core.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Kiểm quyền âm cho từng nhóm hành động và truy đối tượng khác khách.

<a id="nfr-002"></a>
### NFR-002 — Audit thay đổi nhạy cảm

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Nhóm thao tác sửa đơn/giá, kho, voucher, đổi/trả/hoàn và phân quyền phải có actor, nguồn, trước/sau phù hợp, lý do/kết quả và lịch sử tra được; không chứa mật khẩu/token.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Truy nguyên thao tác và chứng minh phạm vi kiểm soát BO-009 bằng dấu vết phù hợp.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu audit thì không truy trách nhiệm hoặc đối chiếu quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Rà audit của hành động thành công/bị từ chối theo policy, không sửa log qua quyền vận hành.

<a id="nfr-003"></a>
### NFR-003 — Toàn vẹn thay đổi nhiều thành phần

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Thay đổi liên quan đơn, cam kết tồn, quota và tiền mock phải có ranh giới nhất quán: hoàn tất đủ tác động hoặc không để cập nhật dở; xác định cơ chế bù nếu vượt một giao dịch nội bộ.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không để trạng thái nửa chừng làm lệch cam kết tồn, quota hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-001;BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không an toàn nếu chỉ ghi được nửa đơn/nửa tồn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau thiết kế đưa lỗi tại từng bước và đối chiếu invariant/sổ nguồn.

<a id="nfr-004"></a>
### NFR-004 — Hiệu ứng một lần khi nhận lại

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Cùng một ý định thao tác/sự kiện có tham chiếu gốc không được tạo thêm đơn, giữ/nhả, thu/hoàn hoặc lượt dùng voucher khi gửi lại; kết quả chưa rõ phải có đường tra/xác minh.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không phát sinh thêm đơn/kho/thu/hoàn chỉ vì gửi lại cùng tham chiếu.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không chấp nhận nhân nghĩa vụ do retry.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Gửi lặp/đến sai thứ tự/mất phản hồi, kiểm tổng hiệu ứng và kết quả truy lại.

<a id="nfr-005"></a>
### NFR-005 — An toàn cam kết đồng thời

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Các cam kết đồng thời không được vượt lượng SKU/quota được phép hoặc đưa lượng sẵn bán âm; phải từ chối/xác minh kết quả thua tranh chấp theo policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Bảo toàn lượng hứa được và quota trong tranh chấp nhiều yêu cầu.
- **Related Business Objective:** BO-001;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Kiểm lại riêng lẻ không thay bảo toàn khi đồng thời.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Sau thiết kế chạy tranh SKU cuối/quota cuối với dữ liệu và kết quả độc lập.

<a id="nfr-006"></a>
### NFR-006 — Bảo vệ dữ liệu và thông tin đăng nhập

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Giới hạn dữ liệu theo mục đích/quyền, không công bố PII/secret thật; mật khẩu dùng thư viện băm phù hợp, secret qua cấu hình và log được lọc; chốt lưu giữ/xóa dữ liệu ở thiết kế.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Hạn chế rò lịch sử khách và credential trong demo/vận hành được phép.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Rò dữ liệu/credential làm core không đủ điều kiện demo công khai.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Review cấu hình/log và kiểm truy cập/đầu ra; không tự thiết kế thuật toán mật mã.

<a id="nfr-007"></a>
### NFR-007 — Validation và phản hồi dữ liệu

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Các trường/điều kiện nghiệp vụ phải được kiểm ở server và phản hồi client có thể hiểu; không chấp nhận dữ liệu sai qua API dù UI đã chặn, giữ nội dung người dùng khi sửa lỗi phù hợp.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn dữ liệu đầu vào sai đi vào nghiệp vụ dù bỏ qua kiểm tra UI.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dữ liệu sai lan vào đơn/kho/tiền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Gửi thiếu/sai kiểu/vượt miền/thay giá trái quyền trực tiếp và từ UI.

<a id="nfr-008"></a>
### NFR-008 — Responsive và accessibility cơ bản

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Luồng core dùng được trên desktop/tablet/mobile, có nhãn trường, focus/keyboard và lỗi/loading/empty rõ; không dùng màu làm tín hiệu duy nhất; tiêu chí chi tiết chốt Phase 7.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Nhân viên/khách thao tác được ở thiết bị và phương thức nhập phù hợp.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không dùng được ở thiết bị chính hoặc gây thao tác nhầm.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Rà breakpoint, bàn phím, nhãn/lỗi và luồng chọn SKU/checkout theo thiết kế.

<a id="nfr-009"></a>
### NFR-009 — Phục hồi thao tác chưa rõ

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Khi mất kết nối hoặc nguồn mock chưa rõ, không báo thành công giả hay tự gửi lại tác động nhạy cảm; giữ tham chiếu và đường xác minh/tiếp tục an toàn, không cam kết bán offline.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không biến mất kết nối thành hai lời hứa hoặc kết quả thu/hoàn giả.
- **Related Business Objective:** BO-001;BO-003;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được hứa hàng/tiền khi chưa biết kết quả.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Ngắt mạng trước/sau gửi, tải lại và tra kết quả đã có; kiểm không tăng hiệu ứng.

<a id="nfr-010"></a>
### NFR-010 — Ngân sách hiệu năng theo tải

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Phải xác định và đo ngưỡng phản hồi cho tra cứu, checkout và báo cáo dưới bộ tải/dataset/cấu hình tái lập; chỉ kết luận đạt khi percentile, warm-up và ngưỡng OQ-021 đã chốt, không lấy thao tác nhanh bằng mắt làm bằng chứng.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ kiểm tốc độ/khả năng phục vụ thay nhận xét nhanh bằng mắt.
- **Related Business Objective:** BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chưa đủ tiêu chí hiệu năng để qua gate; không phải cam kết p95 có sẵn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-021](OPEN_QUESTIONS_LOG.md#oq-021).
- **Validation Approach — Planned:** Lập workload và thu phân phối thời gian/mức lỗi, chưa gán milliseconds hoặc số người đồng thời.

<a id="nfr-011"></a>
### NFR-011 — Sao lưu và khôi phục kiểm chứng được

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Dữ liệu/cấu hình cần có quy trình sao lưu và khôi phục được thử trên môi trường tách, kiểm số lượng/liên kết/invariant; RPO/RTO, retention và dữ liệu cần bảo vệ chốt tại OQ-022.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có thể phục hồi dữ liệu và chứng minh giới hạn mất dữ liệu/thời gian.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tuyên bố sẵn sàng dữ liệu nếu chưa biết phục hồi.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Thử restore bản sao và đối chiếu toàn vẹn, ghi thời gian/mất dữ liệu thực đo ở phase triển khai.

<a id="nfr-012"></a>
### NFR-012 — Tiếng Việt và quy ước hiển thị

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Hiển thị/nhập tiếng Việt Unicode, tiền VNĐ và ngày giờ theo quy ước được đặc tả; tính tiền không mất độ chính xác do biểu diễn, làm tròn/thuế/phí chờ policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Cùng số tiền/thông tin Việt được hiểu và đối chiếu nhất quán giữa màn hình/kỳ.
- **Related Business Objective:** BO-002;BO-005;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể giải thích cùng một tổng tiền/ngày theo hai cách.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Đối chiếu số tiền, Unicode, timezone/cut-off và case làm tròn sau khi chốt.

<a id="nfr-013"></a>
### NFR-013 — Chạy lại môi trường và dữ liệu

- **Classification / Status / Evidence:** SHR / Proposed / Simulated.
- **Description:** Ứng dụng phải chạy được theo hướng dẫn Windows/Docker Compose với cấu hình mẫu không secret; migration/seed có thể chạy theo quy trình an toàn, dùng database thật, không hardcode thay dữ liệu.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Người khác tái lập demo được, tránh dữ liệu hoặc cấu hình chỉ có trên máy soạn.
- **Related Business Objective:** BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Demo không tái lập được không đủ điều kiện bàn giao.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Từ môi trường sạch chạy setup/migration/seed, lặp theo hướng dẫn và lưu log thật.

<a id="nfr-014"></a>
### NFR-014 — Nguồn và quyền sử dụng asset

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Ảnh/media được đưa vào demo phải có nguồn và quyền sử dụng lưu trong credits, gắn đúng mặt hàng; không dùng ảnh không rõ quyền hoặc gán size guide như dữ liệu hãng đã xác nhận.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ công bố media và tránh mô tả sai size/mẫu trong dữ liệu học tập.
- **Related Business Objective:** BO-001;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đủ điều kiện công bố media không có nguồn/quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà từng asset/credit và mapping mẫu; chưa tải/cấp quyền giả trong P02-05.

<a id="nfr-015"></a>
### NFR-015 — Nhất quán báo cáo và xuất

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Tổng báo cáo/export phải khớp dòng nguồn và cùng bộ lọc/cut-off theo định nghĩa; giữ dấu missing/pending thay zero, ngăn văn bản export bị chạy thành công thức ngoài ý muốn.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Các góc nhìn báo cáo và file xuất cho cùng một kết quả có thể kiểm lại.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai số hoặc mất nghĩa dữ liệu làm báo cáo core không kiểm được.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-027](#fr-027). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005).
- **Validation Approach — Planned:** Đối chiếu fixture độc lập, file xuất và dữ liệu có ký tự công thức sau triển khai.

<a id="tr-001"></a>
### TR-001 — Chuẩn bị demo data và đối soát đầu kỳ

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Chuẩn bị bộ tổng hợp có ít nhất 60 sản phẩm / 8 danh mục / 200 SKU (kịch bản khoảng 240), 50 khách / 5 nhân viên / 300 đơn trong 6 tháng / 10 promotion, nhận/xuất/hủy/đổi và case biên; seed liên kết nhất quán và asset có quyền. Không coi bộ này là baseline vận hành.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Có tập demo tái lập cho phát triển/kiểm thử và portfolio.
- **Related Business Objective:** BO-001;BO-002;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Bộ đầy đủ phục vụ Phase 10; core có thể dùng fixture nhỏ hơn nhưng nhất quán.
- **Deferral Impact:** Chưa đủ số lượng/chất lượng để tuyên bố hoàn thành demo data toàn dự án.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-013](#nfr-013), [NFR-014](#nfr-014). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đếm thực tế và kiểm quan hệ/tiền/tồn/asset sau seed; không tạo dataset đó trong lượt này.

<a id="tr-002"></a>
### TR-002 — Hướng dẫn và tập tác vụ theo vai

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn và các bài tập ca thường lệ/ngoại lệ cho nhân viên, đổi người/chờ kết quả; chạy thử khi có ứng dụng và ghi Simulated UAT nếu AI đóng vai, không nhận là adoption khách thật.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-12](interviews/INT-003.md#ans-003-12), [WORKSHOP_NOTES/wks-003](WORKSHOP_NOTES.md#wks-003).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Giảm chuyển cách làm thiếu chuẩn bị.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điều kiện tập thao tác trước pilot core.
- **Deferral Impact:** Không được giả đã đào tạo/chấp nhận chỉ vì viết kế hoạch.
- **Dependencies:** [FR-006](#fr-006), [FR-011](#fr-011), [FR-014](#fr-014), [FR-020](#fr-020), [FR-030](#fr-030), [NFR-008](#nfr-008). **Parent Requirements:** [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Sau triển khai theo tác vụ và lưu kết quả thực thi, lỗi và hỗ trợ còn thiếu.

<a id="tr-003"></a>
### TR-003 — Kế hoạch chuyển dữ liệu và chạy thử

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Lập danh sách làm sạch/ánh xạ dữ liệu, đối chiếu tồn đầu và nghĩa vụ đơn/tiền còn chờ, diễn tập cutover/rollback trong môi trường demo; không tự nhập Excel thật hoặc chuyển cửa hàng vận hành.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-009. **Business Value:** Tránh dữ liệu khởi đầu sai và mất nghĩa vụ khi đổi cách ghi.
- **Related Business Objective:** BO-001;BO-002;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần runbook/dry run trước nói sẵn sàng pilot.
- **Deferral Impact:** Không có đường quay lại hoặc không biết tồn/nghĩa vụ đầu kỳ.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Đối chiếu trước/sau nạp, dữ liệu lỗi, dừng/rollback và kiểm quyền khi diễn tập.

<a id="tr-004"></a>
### TR-004 — Thiết kế thu baseline và pilot

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Chuẩn bị định nghĩa valid request/lỗi, tập nguồn đầy đủ, mốc sự kiện độc lập, mẫu theo ca/kênh và tách công/chờ; giữ missing và coverage. Chỉ thu thực khi có cửa hàng/người/môi trường được phép; hiện chỉ mô phỏng.
- **Source:** [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006), [SUCCESS_METRICS](../01-project-initiation/SUCCESS_METRICS.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Có cách đánh giá cải tiến mà không dùng fixture làm actual.
- **Related Business Objective:** BO-001;BO-002;BO-003;BO-004;BO-005;BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Điều kiện cần trước tuyên bố KPI có cơ sở.
- **Deferral Impact:** Tiếp tục assumption có nhãn nếu không có nguồn; không báo đã đạt target.
- **Dependencies:** [FR-004](#fr-004), [FR-028](#fr-028). **Parent Requirements:** [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Review định nghĩa/nguồn/mẫu số/cut-off; thực đo và kết luận chỉ ở pilot được phép.

<a id="tr-005"></a>
### TR-005 — Bàn giao demo và giới hạn vận hành

- **Classification / Status / Evidence:** SHR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn chạy/dừng/sao lưu/restore, vai trò demo, hỗ trợ, known issues và điều kiện triển khai; không công bố admin phá dữ liệu/secret hoặc tuyên bố production khi chỉ có mock.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Người nhận có thể tái lập và biết giới hạn demo.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần gói vận hành tối thiểu trước bàn giao core.
- **Deferral Impact:** Chạy được trên máy người soạn chưa đủ để nhận bàn giao.
- **Dependencies:** [FR-030](#fr-030), [NFR-006](#nfr-006), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Người đóng vai nhận chạy theo guide trên môi trường tách và ghi bằng chứng thật.

## FR — Yêu cầu chi tiết ở mức catalogue

<a id="br-001"></a>
### BR-001 — Cam kết đúng biến thể

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần thống nhất lời hứa theo SKU giữa quầy và kênh từ xa để không nhận quá lượng có thể bán; không coi hàng đang về hoặc chờ kiểm là có sẵn.
- **Source:** [INT-001/ans-001-05](interviews/INT-001.md#ans-001-05), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-001;SH-003;SH-004;SH-005;SH-006. **Business Value:** Bảo vệ lời hứa hàng, hỗ trợ BO-001; không cam kết tỷ lệ lỗi thực tế.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu nguyên tắc này có thể tạo hai lời hứa cho chiếc cuối.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** So kịch bản hai kênh cùng SKU cuối và hàng không đủ điều kiện.

<a id="br-002"></a>
### BR-002 — Thông tin mua được xác nhận

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần giữ đúng nội dung đã xác nhận và căn cứ thay đổi để hạn chế sai SKU, số lượng, địa chỉ và giá khi bàn giao.
- **Source:** [INT-003/ans-003-03](interviews/INT-003.md#ans-003-03), [PAIN_POINT_ANALYSIS/pp-002](PAIN_POINT_ANALYSIS.md#pp-002).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nguy cơ giao sai và công sửa; baseline 8% vẫn là giả định.
- **Related Business Objective:** BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai dữ liệu đầu vào lan sang kho, giao và tiền.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu phiếu trước/sau sửa và phân biệt lỗi gõ với khách đổi ý.

<a id="br-003"></a>
### BR-003 — Tiếp nhận và bàn giao liên tục

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi một ý định mua và trách nhiệm xử lý qua các kênh, kể cả chưa thành đơn, để không bỏ sót hoặc đếm lặp công việc.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Giảm hỏi lại, cung cấp tập đầu vào đo công có coverage.
- **Related Business Objective:** BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có tập yêu cầu và người chịu trách nhiệm sẽ mất việc khi đổi ca.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ca bàn giao có thiếu thông tin, nhắn lại và yêu cầu thất bại.

<a id="br-004"></a>
### BR-004 — Nghĩa vụ đơn giao tiền rõ ràng

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần phân biệt trạng thái đơn, giao nhận, yêu cầu hủy và nghĩa vụ thu/hoàn, dựa trên nguồn xác nhận và việc còn chờ.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [MTG-002](meetings/MTG-002.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-006. **Business Value:** Tránh thông báo hoàn tất hoặc tiền về sai, hỗ trợ BO-004.
- **Related Business Objective:** BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gộp nghĩa trạng thái có thể nhả kho hoặc thu/hoàn sai.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Đi qua hủy sau bàn giao, COD chưa về và nguồn báo giao khác phản ánh khách.

<a id="br-005"></a>
### BR-005 — Số quản trị đối chiếu được

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Owner và quản lý cần giải thích số bán, hủy, hoàn, giảm và tiền thực nhận theo nguồn/kỳ thống nhất trước khi ra quyết định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Báo cáo có thể kiểm lại, không nhầm dòng tiền với doanh thu quản trị.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dashboard nhanh nhưng sai có thể dẫn quyết định nhập/giảm giá không phù hợp.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu bộ số chuẩn độc lập có khác kỳ, hoàn một phần và phí COD.

<a id="br-006"></a>
### BR-006 — Liên kết khách có căn cứ

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần liên kết đúng giao dịch với hồ sơ đủ định danh và tôn trọng dữ liệu lần mua hiện tại, không tự gộp chỉ vì tên hoặc số dùng chung.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [PAIN_POINT_ANALYSIS/pp-006](PAIN_POINT_ANALYSIS.md#pp-006).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nhập lại và nhầm lịch sử/địa chỉ; chưa có tỷ lệ trùng actual.
- **Related Business Objective:** BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gắn sai người có thể giao nhầm hoặc lộ lịch sử.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Rà số dùng chung, tên gần giống, địa chỉ mới và khách quầy ẩn danh.

<a id="br-007"></a>
### BR-007 — Ưu đãi nhất quán với lời hứa giá

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần áp dụng và giải thích cùng điều kiện giá/ưu đãi giữa các kênh, bảo toàn giá đã chốt và kiểm soát ngoại lệ giảm.
- **Source:** [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hạn chế hứa giảm ngoài thẩm quyền, hỗ trợ xác minh BO-007.
- **Related Business Objective:** BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cho tùy ý cộng mã ảnh hưởng tiền phải thu và xử lý hoàn.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** So bảng tổ hợp hợp lệ/không hợp lệ và phép tính độc lập theo policy sẽ chốt.

<a id="br-008"></a>
### BR-008 — Hậu mãi có kiểm nhận và lựa chọn

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần tiếp nhận cả yêu cầu đổi/trả bị từ chối, kiểm căn cứ hàng/đơn và lấy lựa chọn khách trước quyết định tác động kho/tiền.
- **Source:** [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [PAIN_POINT_ANALYSIS/pp-008](PAIN_POINT_ANALYSIS.md#pp-008).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Tránh hứa đổi khi hết size hoặc bán phần hàng trả chưa kiểm.
- **Related Business Objective:** BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ hậu mãi trong core để lại nghĩa vụ chưa có đường xử lý.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Theo một yêu cầu từ tiếp nhận tới kiểm, quyết định, kho/tiền và trường hợp hết size.

<a id="br-009"></a>
### BR-009 — Trách nhiệm và quyền rõ ràng

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần biết ai được đề nghị, duyệt và thực hiện thay đổi nhạy cảm, lưu căn cứ truy nguyên và công bố giới hạn khi kiêm nhiệm.
- **Source:** [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PAIN_POINT_ANALYSIS/pp-009](PAIN_POINT_ANALYSIS.md#pp-009).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Bảo vệ dữ liệu, tồn và tiền; owner kiêm Admin không là hai người độc lập.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu quyền/audit làm thay đổi nhạy cảm không kiểm soát.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ma trận thao tác nhạy cảm và ca không có reviewer hợp lệ.

<a id="br-010"></a>
### BR-010 — Bổ sung hàng theo chứng từ và nhu cầu

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi nhận, lệch, kiểm kê và nhu cầu bổ sung theo SKU để quyết định nhập có căn cứ, phân biệt đang về với đã sẵn bán.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Giữ nguồn hình thành tồn và hỗ trợ quyết định mua; không cam kết dự báo tối ưu.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tin lượng sẵn bán nếu đầu vào kho không có căn cứ.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Lần từ lô nhận thiếu/lỗi tới biến động SKU và đề xuất nhập có ngưỡng.

<a id="shr-001"></a>
### SHR-001 — Thông tin đủ để hứa đúng SKU

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Bán hàng và kho cần đọc đúng mẫu/màu/size cùng lượng có thể cam kết, nhận cảnh báo chưa đủ/hết trước khi trả lời khách.
- **Source:** [INT-003/ans-003-05](interviews/INT-003.md#ans-003-05), [INT-004/ans-004-03](interviews/INT-004.md#ans-004-03), [SURVEY_RESULTS/svf-002](SURVEY_RESULTS.md#svf-002).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Nhân viên trả lời đúng biến thể còn có thể hứa, giảm xin lỗi sau nhận mua.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có thông tin đúng SKU thì không thể xác nhận mua an toàn.
- **Deferral Impact:** Dễ nhận trùng chiếc cuối hoặc hứa hàng đang về.
- **Dependencies:** None. **Parent Requirements:** [BR-001](#br-001), [BR-010](#br-010).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-002"></a>
### SHR-002 — Dữ liệu và trách nhiệm hiện hành

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Bán hàng và ORD cần biết dữ liệu khách đã xác nhận, bản sửa mới nhất và ai xử lý việc chờ khi tiếp nhận/bàn giao.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Người tiếp nhận dùng đúng bản dữ liệu và trách nhiệm, giảm hỏi lại/bỏ việc.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chuỗi tiếp nhận phải có một bản dữ liệu có thể tin trước giao kho/tiền.
- **Deferral Impact:** Người sau dùng giá hoặc địa chỉ cũ, không biết ai đang xử lý.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-003"></a>
### SHR-003 — Kết quả xử lý không gây hiểu nhầm

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** ORD, kho và khách cần phân biệt nhận yêu cầu với xử lý xong, biết nguồn trạng thái và đầu mối khi kết quả chưa rõ hoặc tranh lệch.
- **Source:** [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [INT-006/ans-006-11](interviews/INT-006.md#ans-006-11), [WORKSHOP_NOTES/wsd-002](WORKSHOP_NOTES.md#wsd-002).
- **Stakeholder:** SH-004;SH-005;SH-006. **Business Value:** Khách/ORD biết kết quả nào đã chắc và việc nào cần xác minh, tránh gửi/thu/hoàn lại.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ chưa rõ không được che bằng thông báo thành công.
- **Deferral Impact:** Khách tưởng đã hủy/đã trả trong khi nghĩa vụ vẫn còn.
- **Dependencies:** None. **Parent Requirements:** [BR-004](#br-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-004"></a>
### SHR-004 — Số liệu truy ngược theo kỳ và SKU

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Owner/quản lý cần xem số quản trị và các khoản đối soát với dòng nguồn, biết phần chờ/thiếu và căn cứ sản phẩm bán chạy hoặc cần nhập.
- **Source:** [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Owner/quản lý giải thích được chênh số và nhu cầu nhập, giảm quyết định cảm tính.
- **Related Business Objective:** BO-005;BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Báo cáo core phải đối chiếu nguồn được trước khi sử dụng ra quyết định.
- **Deferral Impact:** Không phân biệt khác kỳ/khấu trừ với thiếu tiền hoặc sai số bán.
- **Dependencies:** None. **Parent Requirements:** [BR-005](#br-005), [BR-010](#br-010).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-005"></a>
### SHR-005 — Dùng lại dữ liệu khách có xác nhận

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Khách và nhân viên cần dùng lại dữ liệu đúng người cho lần mua hiện tại, có đường xử lý khi không chắc, không bắt đăng ký chỉ để nhân viên ghi đơn nhanh.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Khách được nhận diện đúng và không phải nhập lại dữ liệu đã xác nhận.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đánh đổi danh tính/quyền riêng tư để nhập đơn nhanh.
- **Deferral Impact:** Đơn và lịch sử gắn nhầm người hoặc giao địa chỉ cũ.
- **Dependencies:** None. **Parent Requirements:** [BR-006](#br-006).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-006"></a>
### SHR-006 — Giá tổng và điều kiện giải thích được

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Khách/bán hàng cần thấy tiền hàng, giảm, phí và tổng trước chốt, biết lý do mã không hợp lệ và cơ sở thay đổi được phép.
- **Source:** [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008).
- **Stakeholder:** SH-001;SH-003;SH-006. **Business Value:** Khách biết tổng cần trả; nhân viên giải thích ưu đãi thay vì tự đoán.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Xác nhận mua/thu tiền cần căn cứ tổng và điều kiện giảm có thể giải thích.
- **Deferral Impact:** Lời hứa giá khác nhau giữa nhân viên/kênh hoặc giảm vượt quyền.
- **Dependencies:** None. **Parent Requirements:** [BR-007](#br-007).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-007"></a>
### SHR-007 — Lựa chọn đổi trả thực hiện được

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Khách, kho và ORD cần biết điều kiện/kiểm nhận, lựa chọn có thể cung cấp khi hết size và tiến độ nghĩa vụ đổi/hoàn theo quyết định đủ quyền.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [SURVEY_RESULTS/svf-010](SURVEY_RESULTS.md#svf-010).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Khách có phương án hậu mãi khả thi và kho/ORD không cam kết vượt điều kiện.
- **Related Business Objective:** BO-008;BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core tạo nghĩa vụ hậu mãi nên không được bỏ đường tiếp nhận/kiểm nhận.
- **Deferral Impact:** Hứa đổi size hết hoặc hàng trả chưa kiểm bị bán lại.
- **Dependencies:** None. **Parent Requirements:** [BR-008](#br-008).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-008"></a>
### SHR-008 — Phạm vi quyền và lịch sử thay đổi

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Quản lý/owner cần giao đúng quyền theo nhiệm vụ, theo dõi thao tác nhạy cảm và nhận biết trường hợp không đủ người duyệt; nhân viên biết việc nào bị dừng.
- **Source:** [INT-001/ans-001-07](interviews/INT-001.md#ans-001-07), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005;SH-009. **Business Value:** Quản lý giao đúng quyền và lần được người/căn cứ khi dữ liệu nhạy cảm thay đổi.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có người chịu trách nhiệm và điểm dừng thì core không an toàn.
- **Deferral Impact:** Sửa giá/tồn/hoàn trái quyền hoặc giả hai account là hai reviewer.
- **Dependencies:** None. **Parent Requirements:** [BR-009](#br-009).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-009"></a>
### SHR-009 — Chuyển cách làm và đánh giá có căn cứ

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Quản lý/nhân viên cần tập tác vụ theo ca, có hỗ trợ/chỉ dẫn và biết cách thu nguồn đo trước khi đánh giá cải tiến; không dùng đóng vai thay actual.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Nhân viên được chuẩn bị tác vụ; người đánh giá biết dữ liệu nào có thể đo cải tiến.
- **Related Business Objective:** BO-002;BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần kế hoạch tập tác vụ/đo đúng trước tuyên bố pilot core sẵn sàng.
- **Deferral Impact:** Người dùng chưa biết xử lý ngoại lệ hoặc dùng thời gian dựng cảnh làm actual.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003), [BR-005](#br-005).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="fr-001"></a>
### FR-001 — Quản lý danh mục và biến thể

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-02](interviews/INT-004.md#ans-004-02).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Hỗ trợ BO-001;BO-002; Tránh tác động: Không xác định được đúng mặt hàng để bán/kiểm.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** SKU là nền tảng của mọi lời hứa, kho và dòng đơn.
- **Deferral Impact:** Không xác định được đúng mặt hàng để bán/kiểm.
- **Dependencies:** None. **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà hai mẫu gần giống, SKU ngừng bán và bảng size khác mẫu.

<a id="fr-002"></a>
### FR-002 — Tra cứu và chọn hàng

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-01](interviews/INT-006.md#ans-006-01), [SURVEY_RESULTS/svf-003](SURVEY_RESULTS.md#svf-003).
- **Stakeholder:** SH-003;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có đường chọn biến thể đúng trong core.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách và nhân viên phải tìm/chọn được hàng trước mua.
- **Deferral Impact:** Không có đường chọn biến thể đúng trong core.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Tìm mẫu không có, lọc size hết và đọc guide theo mẫu.

<a id="fr-003"></a>
### FR-003 — Tra lượng có thể cam kết

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thông tin tồn đúng nghĩa là điều kiện hứa hàng.
- **Deferral Impact:** Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** So lượng vật lý, chờ kiểm, đã dành và lượng hứa được cùng SKU.

<a id="fr-004"></a>
### FR-004 — Ghi nhận yêu cầu mua đa kênh

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được bỏ đầu vào thất bại hoặc đếm lặp để có KPI đẹp.
- **Deferral Impact:** Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002).
- **Validation Approach — Planned:** So hỏi giá, thiếu thông tin, cùng ý định nhắn lại và thất bại trước tạo đơn.

<a id="fr-005"></a>
### FR-005 — Quản lý và liên kết hồ sơ khách

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung.
- **Source:** [INT-003/ans-003-08](interviews/INT-003.md#ans-003-08), [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-006;BO-002;BO-009; Tránh tác động: Giao nhầm hoặc lộ lịch sử khách khác.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Danh tính đúng quan trọng hơn giảm vài thao tác nhập.
- **Deferral Impact:** Giao nhầm hoặc lộ lịch sử khách khác.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Thử số dùng chung, tên gần giống và đổi địa chỉ có xác nhận.

<a id="fr-006"></a>
### FR-006 — Tạo đơn và giữ nội dung đã chốt

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới.
- **Source:** [INT-003/ans-003-09](interviews/INT-003.md#ans-003-09), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [WORKSHOP_NOTES/wsd-003](WORKSHOP_NOTES.md#wsd-003).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-002;BO-007; Tránh tác động: Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Related Business Objective:** BO-002;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải có dữ liệu đơn xác nhận được trước kho/tiền.
- **Deferral Impact:** Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Dependencies:** [FR-001](#fr-001), [FR-004](#fr-004), [FR-005](#fr-005), [FR-017](#fr-017). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Đổi giá catalogue sau chốt, sửa địa chỉ trước/sau bàn giao và kiểm bản lưu.

<a id="fr-007"></a>
### FR-007 — Hàng đợi việc chờ và bàn giao

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-003;BO-004; Tránh tác động: Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Related Business Objective:** BO-003;BO-004.
- **Priority / Release Scope:** Should Have / Core.
- **Priority Rationale:** Giảm hỏi lại giữa ca, nhưng có thể dùng sổ bàn giao có người chịu trách nhiệm tạm thời.
- **Deferral Impact:** Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Dependencies:** [FR-004](#fr-004), [FR-014](#fr-014). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Đi qua thay người, việc chờ khách/kho/duyệt và chưa nhận bàn giao.

<a id="fr-008"></a>
### FR-008 — Quản lý giỏ theo biến thể

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đường mua website core cần tập hợp lựa chọn rõ ràng.
- **Deferral Impact:** Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Dependencies:** [FR-002](#fr-002), [FR-017](#fr-017). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Tăng/xóa số lượng, SKU ngừng bán và thay giá trước checkout.

<a id="fr-009"></a>
### FR-009 — Checkout xác nhận tổng và kết quả

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-10](interviews/INT-006.md#ans-006-10), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-004; Tránh tác động: Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Related Business Objective:** BO-001;BO-002;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điểm xác nhận rõ cho luồng mua website.
- **Deferral Impact:** Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Dependencies:** [FR-006](#fr-006), [FR-008](#fr-008), [FR-010](#fr-010), [FR-029](#fr-029), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-003](#shr-003), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Đủ/thiếu dữ liệu, tổng thay đổi, SKU hết và phản hồi bị mất.

<a id="fr-010"></a>
### FR-010 — Giữ và nhả cam kết SKU

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001), [INT-005/ans-005-09](interviews/INT-005.md#ans-005-09).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Làm mất tính toàn vẹn tồn/cam kết.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho hai lời hứa cùng chiếc cuối.
- **Deferral Impact:** Làm mất tính toàn vẹn tồn/cam kết.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau đặc tả kiểm SKU cuối đồng thời, hết giữ, retry và tiền đến muộn.

<a id="fr-011"></a>
### FR-011 — POS dùng chung nguồn nghiệp vụ

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-001](OBSERVATION_NOTES.md#obs-001).
- **Stakeholder:** SH-002;SH-003. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quầy là một kênh thuộc core, phải chia sẻ cam kết tồn.
- **Deferral Impact:** Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012), [FR-030](#fr-030), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Bán quầy thường lệ và tranh cùng SKU với yêu cầu từ xa.

<a id="fr-012"></a>
### FR-012 — Ghi nhận COD và thu tại quầy mô phỏng

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: Báo đã thu sai hoặc bỏ công nợ COD.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải biết nghĩa vụ tiền trước khi báo hoàn tất.
- **Deferral Impact:** Báo đã thu sai hoặc bỏ công nợ COD.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** COD giao D1/chuyển D3, tiền mặt quầy và bản xác nhận thu lặp.

<a id="fr-013"></a>
### FR-013 — Thanh toán online mô phỏng có nhánh chưa rõ

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-10](interviews/INT-005.md#ans-005-10), [SURVEY_RESULTS/svf-011](SURVEY_RESULTS.md#svf-011).
- **Stakeholder:** SH-005;SH-006;SH-008. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Online mock là đường tiền core bắt buộc, bao gồm kết quả chưa rõ.
- **Deferral Impact:** Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Dự kiến sự kiện lặp/muộn, phản hồi mất, hết giữ rồi mới báo thu.

<a id="fr-014"></a>
### FR-014 — Xử lý và theo dõi tám trạng thái đơn

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-01](interviews/INT-005.md#ans-005-01), [MTG-002](meetings/MTG-002.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-008; Tránh tác động: Các bước hiểu khác nhau và báo xong sai.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể xử lý/theo dõi đơn nếu không có điều kiện trạng thái.
- **Deferral Impact:** Các bước hiểu khác nhau và báo xong sai.
- **Dependencies:** [FR-006](#fr-006), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013), [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Lập bảng chuyển hợp lệ/từ chối và lịch sử nguồn; chưa tự chốt transition matrix.

<a id="fr-015"></a>
### FR-015 — Yêu cầu hủy và xác minh kết quả

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004), [SURVEY_RESULTS/svf-009](SURVEY_RESULTS.md#svf-009), [INT-005/ans-005-06](interviews/INT-005.md#ans-005-06).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-004;BO-008; Tránh tác động: Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Related Business Objective:** BO-001;BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ nhánh hủy sẽ để nghĩa vụ hàng/tiền không kiểm soát.
- **Deferral Impact:** Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Dependencies:** [FR-014](#fr-014), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Hủy trước/sau bàn giao, không chặn được và hàng quay về chờ kiểm.

<a id="fr-016"></a>
### FR-016 — Sửa đơn có kiểm soát tác động

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [INT-002/ans-002-05](interviews/INT-002.md#ans-002-05).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-002;BO-003;BO-009; Tránh tác động: Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần sửa lỗi mà không cấp quyền thay đổi mọi dữ liệu.
- **Deferral Impact:** Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Dependencies:** [FR-006](#fr-006), [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Sửa lỗi gõ, đổi SKU sau chốt, hai người sửa và thiếu người duyệt.

<a id="fr-017"></a>
### FR-017 — Tính giá và voucher core giải thích được

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008), [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-002; Tránh tác động: Thu sai hoặc giảm ngoài thẩm quyền.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Giá/tổng là điều kiện của xác nhận và tiền, không để cộng mã tùy ý.
- **Deferral Impact:** Thu sai hoặc giảm ngoài thẩm quyền.
- **Dependencies:** [FR-001](#fr-001), [FR-019](#fr-019). **Parent Requirements:** [SHR-006](#shr-006).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** 400k giảm 15% cap50k ra350k, mã30k ra370k; bổ sung biên theo policy.

<a id="fr-018"></a>
### FR-018 — Kiểm lượt dùng và khôi phục voucher

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Vượt quota hoặc hoàn lượt nhiều lần.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ kiểm lượt dùng làm ưu đãi không còn đúng điều kiện.
- **Deferral Impact:** Vượt quota hoặc hoàn lượt nhiều lần.
- **Dependencies:** [FR-017](#fr-017), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Quota còn1/hai yêu cầu, hủy chưa rõ và nhận kết quả lặp.

<a id="fr-019"></a>
### FR-019 — Quản trị promotion và coupon

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Động cơ tính giá cần cấu hình/nguồn điều kiện có quyền.
- **Deferral Impact:** Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Ngừng mã, sửa ngày/giới hạn và đọc lại căn cứ đơn cũ.

<a id="fr-020"></a>
### FR-020 — Tiếp nhận và kiểm nhận đổi trả

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phát sinh hậu mãi phải có hồ sơ và chặn tác động sớm.
- **Deferral Impact:** Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Dependencies:** [FR-014](#fr-014), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Hàng chưa về, đạt/không đạt, bị từ chối, hết size muốn đổi.

<a id="fr-021"></a>
### FR-021 — Đổi size màu và xử lý chênh lệch

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Workflow đầy đủ có giá trị nhưng core có thể ghi quyết định kiểm soát thủ công.
- **Deferral Impact:** Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Dependencies:** [FR-020](#fr-020), [FR-010](#fr-010), [FR-022](#fr-022). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Đổi cùng giá/chênh lệch, SKU hết sau kiểm và khách không chấp nhận thay thế.

<a id="fr-022"></a>
### FR-022 — Hoàn tiền mô phỏng theo quyết định

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng.
- **Source:** [INT-005/ans-005-07](interviews/INT-005.md#ans-005-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-008. **Business Value:** Hỗ trợ BO-008;BO-009; Tránh tác động: Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Related Business Objective:** BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ hoàn trong core cần thực hiện/ghi kết quả có kiểm soát.
- **Deferral Impact:** Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Dependencies:** [FR-020](#fr-020), [FR-012](#fr-012), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Hoàn một phần/lặp/chưa rõ, không đủ quyền, số dư hoàn và kiêm nhiệm.

<a id="fr-023"></a>
### FR-023 — Nhận kho và tách hàng lệch lỗi

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tồn core cần đầu vào đúng và có nguồn.
- **Deferral Impact:** Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Phiếu10/thực9 gồm8 đạt1 lỗi1 thiếu, nhận lại cùng tham chiếu.

<a id="fr-024"></a>
### FR-024 — Kiểm kê và điều chỉnh có căn cứ

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn.
- **Source:** [INT-004/ans-004-06](interviews/INT-004.md#ans-004-06), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần đường xử lý lệch core có kiểm soát.
- **Deferral Impact:** Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Lệch dương/âm, hàng cách ly, người duyệt vắng và sửa lặp.

<a id="fr-025"></a>
### FR-025 — Sổ biến động theo SKU và nguồn

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [INT-004/ans-004-10](interviews/INT-004.md#ans-004-10), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đây là nguồn giải thích lượng, chưa chọn schema database.
- **Deferral Impact:** Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Lần chứng từ nhận/giữ/nhả/xuất/trả và tổng biến động từng SKU.

<a id="fr-026"></a>
### FR-026 — Đối soát thu hộ và giao dịch tiền

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp.
- **Source:** [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tiền và giá trị hàng cần đối chiếu được trong core.
- **Deferral Impact:** COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Dependencies:** [FR-012](#fr-012), [FR-022](#fr-022), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** 350k phải thu/trừ25k/chuyển325k D3 khác D1, hoàn khác kỳ.

<a id="fr-027"></a>
### FR-027 — Báo cáo quản trị cơ bản truy nguồn

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần kiểm được đúng số trước làm dashboard đẹp.
- **Deferral Impact:** Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Dependencies:** [FR-014](#fr-014), [FR-026](#fr-026). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Tổng độc lập có hủy, giảm, hoàn một phần/khác kỳ và dữ liệu thiếu.

<a id="fr-028"></a>
### FR-028 — Ghi nguồn và mốc sự kiện

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế.
- **Source:** [INT-002/ans-002-10](interviews/INT-002.md#ans-002-10), [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có nguồn/mốc riêng thì không đánh giá độ trễ đúng.
- **Deferral Impact:** KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Ghi muộn, thiếu mốc, bổ sung nguồn và timezone/cut-off sẽ chốt.

<a id="fr-029"></a>
### FR-029 — Tài khoản và không gian khách

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07).
- **Stakeholder:** SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Khách xem lịch sử không có kiểm soát sở hữu.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quyền truy cập và lịch sử đúng người thuộc core website.
- **Deferral Impact:** Khách xem lịch sử không có kiểm soát sở hữu.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** KháchA không xem/sửa đơnB; đăng xuất, dữ liệu địa chỉ mới và ca quầy ẩn danh.

<a id="fr-030"></a>
### FR-030 — Quản lý nhân viên và tập quyền

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-009; Tránh tác động: Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Phải có nguồn cấp/thu quyền cho các thao tác core.
- **Deferral Impact:** Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Dependencies:** None. **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Cấp/thu quyền, đổi vai trò, kiêm nhiệm owner và thiếu reviewer.

<a id="fr-031"></a>
### FR-031 — Thông tin chính sách và thương hiệu

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04).
- **Stakeholder:** SH-001;SH-002;SH-006. **Business Value:** Hỗ trợ BO-003;BO-008; Tránh tác động: Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Related Business Objective:** BO-003;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách cần biết điều kiện và đầu mối trước quyết định.
- **Deferral Impact:** Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Dependencies:** None. **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Đối chiếu trang chính sách với quyết định/BRL khi có, link liên hệ và nhãn mô phỏng.

<a id="fr-032"></a>
### FR-032 — Theo dõi tranh lệch giao nhận

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ.
- **Source:** [INT-005/ans-005-11](interviews/INT-005.md#ans-005-11), [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-002;SH-005;SH-006;SH-007. **Business Value:** Hỗ trợ BO-004;BO-008;BO-009; Tránh tác động: Nghĩa vụ bị đóng chỉ dựa một phía.
- **Related Business Objective:** BO-004;BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể bỏ phản ánh bất đồng của khách khi core có giao hàng.
- **Deferral Impact:** Nghĩa vụ bị đóng chỉ dựa một phía.
- **Dependencies:** [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Nguồn giao và khách trái nhau, thiếu chứng cứ, kết luận/ngoại lệ.

<a id="fr-033"></a>
### FR-033 — Bộ sưu tập và quản trị media mở rộng

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-003;BO-009; Tránh tác động: Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Related Business Objective:** BO-003;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Có giá trị trưng bày, có thể dùng danh mục/ảnh core tạm thời.
- **Deferral Impact:** Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Bộ sưu tập có sản phẩm ngừng bán, media thiếu nguồn/quyền và thứ tự hiển thị.

<a id="fr-034"></a>
### FR-034 — Danh sách yêu thích

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-003;BO-006; Tránh tác động: Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Related Business Objective:** BO-003;BO-006.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không nằm trên đường xác nhận/giữ/thu core; giữ trong full scope.
- **Deferral Impact:** Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Dependencies:** [FR-002](#fr-002), [FR-029](#fr-029). **Parent Requirements:** [SHR-001](#shr-001), [SHR-005](#shr-005).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Lưu lại, xóa, hàng ngừng bán và không sinh giữ tồn.

<a id="fr-035"></a>
### FR-035 — Nhà cung cấp và đơn mua

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core nhận theo chứng từ nguồn; quản trị mua đầy đủ có thể nối sau.
- **Deferral Impact:** Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Dependencies:** [FR-023](#fr-023), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Một PO nhận nhiều đợt, nhận thiếu và đang về khác sẵn bán.

<a id="fr-036"></a>
### FR-036 — Cảnh báo tồn thấp theo SKU

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI.
- **Source:** [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Hỗ trợ nhập lại, nhưng core có thể xem lượng thủ công theo SKU.
- **Deferral Impact:** Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Dependencies:** [FR-003](#fr-003), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đúng ngưỡng, đã dành cao, hàng về chưa nhận và ngưỡng chưa cấu hình.

<a id="fr-037"></a>
### FR-037 — Dashboard quản trị mở rộng

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-001/ans-001-12](interviews/INT-001.md#ans-001-12).
- **Stakeholder:** SH-001;SH-002. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core ưu tiên đối chiếu đúng, rồi mới mở rộng lát cắt/biểu đồ.
- **Deferral Impact:** Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-003](#fr-003). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008).
- **Validation Approach — Planned:** Đối chiếu mọi lát cắt/biểu đồ với cùng nguồn, hủy/hoàn và dữ liệu thiếu.

<a id="fr-038"></a>
### FR-038 — Review đã mua và kiểm duyệt

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không chặn hoàn tất giao dịch core; thuộc full scope bắt buộc.
- **Deferral Impact:** Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Dependencies:** [FR-014](#fr-014), [FR-029](#fr-029), [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-024](OPEN_QUESTIONS_LOG.md#oq-024).
- **Validation Approach — Planned:** Không mua/đã mua/đã trả, review lặp và ẩn/sửa theo quyền.

<a id="fr-039"></a>
### FR-039 — Thông báo theo sự kiện được chọn

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-05](interviews/INT-006.md#ans-006-05), [SURVEY_RESULTS/svf-005](SURVEY_RESULTS.md#svf-005).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-003; Tránh tác động: Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Related Business Objective:** BO-004;BO-003.
- **Priority / Release Scope:** Could Have / Conditional design.
- **Priority Rationale:** Trạng thái tra cứu core đã phục vụ kiểm kết quả; chủ động báo là ứng viên có điều kiện.
- **Deferral Impact:** Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Dependencies:** [FR-014](#fr-014), [FR-028](#fr-028), [FR-029](#fr-029). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-023](OPEN_QUESTIONS_LOG.md#oq-023).
- **Validation Approach — Planned:** Sự kiện lặp, địa chỉ/kênh không hợp lệ, consent và gửi thất bại.

<a id="fr-040"></a>
### FR-040 — Xuất số liệu Excel và CSV

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005;BO-009; Tránh tác động: Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core xem/đối chiếu trên ứng dụng được; export đầy đủ nối sau.
- **Deferral Impact:** Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-030](#fr-030). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Xuất cùng bộ lọc/cut-off, mở file, tiếng Việt và chuỗi có ký tự công thức.

<a id="fr-041"></a>
### FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hoàn thiện yêu cầu cộng dồn của full scope mà không phá kiểm soát giá/hoàn core.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core dùng một mã cấp đơn có bảng tương thích rõ; stacking đầy đủ được giữ và làm sau để chốt được thứ tự/cơ sở tính.
- **Deferral Impact:** Chỉ hoãn khỏi core, không bỏ yêu cầu marketing/cộng dồn trong prompt hoặc tuyên bố full scope hoàn thành trước khi có.
- **Dependencies:** [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019), [FR-022](#fr-022). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Lập bảng tổ hợp hợp lệ/từ chối, thứ tự, quota cuối và hoàn một phần theo nhiều mức giảm sau khi policy được chốt.

<a id="nfr-001"></a>
### NFR-001 — Kiểm quyền server và sở hữu đối tượng

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Mọi API/thao tác nhạy cảm phải kiểm vai trò/quyền và phạm vi đối tượng ở server, gồm hành động bị từ chối; khách chỉ truy cập dữ liệu được phép, không dựa vào ẩn nút.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn thay đổi hoặc đọc dữ liệu vượt quyền và bảo vệ đơn thuộc khách khác.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho kiểm soát quyền core.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Kiểm quyền âm cho từng nhóm hành động và truy đối tượng khác khách.

<a id="nfr-002"></a>
### NFR-002 — Audit thay đổi nhạy cảm

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Nhóm thao tác sửa đơn/giá, kho, voucher, đổi/trả/hoàn và phân quyền phải có actor, nguồn, trước/sau phù hợp, lý do/kết quả và lịch sử tra được; không chứa mật khẩu/token.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Truy nguyên thao tác và chứng minh phạm vi kiểm soát BO-009 bằng dấu vết phù hợp.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu audit thì không truy trách nhiệm hoặc đối chiếu quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Rà audit của hành động thành công/bị từ chối theo policy, không sửa log qua quyền vận hành.

<a id="nfr-003"></a>
### NFR-003 — Toàn vẹn thay đổi nhiều thành phần

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Thay đổi liên quan đơn, cam kết tồn, quota và tiền mock phải có ranh giới nhất quán: hoàn tất đủ tác động hoặc không để cập nhật dở; xác định cơ chế bù nếu vượt một giao dịch nội bộ.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không để trạng thái nửa chừng làm lệch cam kết tồn, quota hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-001;BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không an toàn nếu chỉ ghi được nửa đơn/nửa tồn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau thiết kế đưa lỗi tại từng bước và đối chiếu invariant/sổ nguồn.

<a id="nfr-004"></a>
### NFR-004 — Hiệu ứng một lần khi nhận lại

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Cùng một ý định thao tác/sự kiện có tham chiếu gốc không được tạo thêm đơn, giữ/nhả, thu/hoàn hoặc lượt dùng voucher khi gửi lại; kết quả chưa rõ phải có đường tra/xác minh.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không phát sinh thêm đơn/kho/thu/hoàn chỉ vì gửi lại cùng tham chiếu.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không chấp nhận nhân nghĩa vụ do retry.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Gửi lặp/đến sai thứ tự/mất phản hồi, kiểm tổng hiệu ứng và kết quả truy lại.

<a id="nfr-005"></a>
### NFR-005 — An toàn cam kết đồng thời

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Các cam kết đồng thời không được vượt lượng SKU/quota được phép hoặc đưa lượng sẵn bán âm; phải từ chối/xác minh kết quả thua tranh chấp theo policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Bảo toàn lượng hứa được và quota trong tranh chấp nhiều yêu cầu.
- **Related Business Objective:** BO-001;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Kiểm lại riêng lẻ không thay bảo toàn khi đồng thời.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Sau thiết kế chạy tranh SKU cuối/quota cuối với dữ liệu và kết quả độc lập.

<a id="nfr-006"></a>
### NFR-006 — Bảo vệ dữ liệu và thông tin đăng nhập

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Giới hạn dữ liệu theo mục đích/quyền, không công bố PII/secret thật; mật khẩu dùng thư viện băm phù hợp, secret qua cấu hình và log được lọc; chốt lưu giữ/xóa dữ liệu ở thiết kế.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Hạn chế rò lịch sử khách và credential trong demo/vận hành được phép.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Rò dữ liệu/credential làm core không đủ điều kiện demo công khai.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Review cấu hình/log và kiểm truy cập/đầu ra; không tự thiết kế thuật toán mật mã.

<a id="nfr-007"></a>
### NFR-007 — Validation và phản hồi dữ liệu

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Các trường/điều kiện nghiệp vụ phải được kiểm ở server và phản hồi client có thể hiểu; không chấp nhận dữ liệu sai qua API dù UI đã chặn, giữ nội dung người dùng khi sửa lỗi phù hợp.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn dữ liệu đầu vào sai đi vào nghiệp vụ dù bỏ qua kiểm tra UI.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dữ liệu sai lan vào đơn/kho/tiền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Gửi thiếu/sai kiểu/vượt miền/thay giá trái quyền trực tiếp và từ UI.

<a id="nfr-008"></a>
### NFR-008 — Responsive và accessibility cơ bản

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Luồng core dùng được trên desktop/tablet/mobile, có nhãn trường, focus/keyboard và lỗi/loading/empty rõ; không dùng màu làm tín hiệu duy nhất; tiêu chí chi tiết chốt Phase 7.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Nhân viên/khách thao tác được ở thiết bị và phương thức nhập phù hợp.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không dùng được ở thiết bị chính hoặc gây thao tác nhầm.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Rà breakpoint, bàn phím, nhãn/lỗi và luồng chọn SKU/checkout theo thiết kế.

<a id="nfr-009"></a>
### NFR-009 — Phục hồi thao tác chưa rõ

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Khi mất kết nối hoặc nguồn mock chưa rõ, không báo thành công giả hay tự gửi lại tác động nhạy cảm; giữ tham chiếu và đường xác minh/tiếp tục an toàn, không cam kết bán offline.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không biến mất kết nối thành hai lời hứa hoặc kết quả thu/hoàn giả.
- **Related Business Objective:** BO-001;BO-003;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được hứa hàng/tiền khi chưa biết kết quả.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Ngắt mạng trước/sau gửi, tải lại và tra kết quả đã có; kiểm không tăng hiệu ứng.

<a id="nfr-010"></a>
### NFR-010 — Ngân sách hiệu năng theo tải

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Phải xác định và đo ngưỡng phản hồi cho tra cứu, checkout và báo cáo dưới bộ tải/dataset/cấu hình tái lập; chỉ kết luận đạt khi percentile, warm-up và ngưỡng OQ-021 đã chốt, không lấy thao tác nhanh bằng mắt làm bằng chứng.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ kiểm tốc độ/khả năng phục vụ thay nhận xét nhanh bằng mắt.
- **Related Business Objective:** BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chưa đủ tiêu chí hiệu năng để qua gate; không phải cam kết p95 có sẵn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-021](OPEN_QUESTIONS_LOG.md#oq-021).
- **Validation Approach — Planned:** Lập workload và thu phân phối thời gian/mức lỗi, chưa gán milliseconds hoặc số người đồng thời.

<a id="nfr-011"></a>
### NFR-011 — Sao lưu và khôi phục kiểm chứng được

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Dữ liệu/cấu hình cần có quy trình sao lưu và khôi phục được thử trên môi trường tách, kiểm số lượng/liên kết/invariant; RPO/RTO, retention và dữ liệu cần bảo vệ chốt tại OQ-022.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có thể phục hồi dữ liệu và chứng minh giới hạn mất dữ liệu/thời gian.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tuyên bố sẵn sàng dữ liệu nếu chưa biết phục hồi.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Thử restore bản sao và đối chiếu toàn vẹn, ghi thời gian/mất dữ liệu thực đo ở phase triển khai.

<a id="nfr-012"></a>
### NFR-012 — Tiếng Việt và quy ước hiển thị

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Hiển thị/nhập tiếng Việt Unicode, tiền VNĐ và ngày giờ theo quy ước được đặc tả; tính tiền không mất độ chính xác do biểu diễn, làm tròn/thuế/phí chờ policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Cùng số tiền/thông tin Việt được hiểu và đối chiếu nhất quán giữa màn hình/kỳ.
- **Related Business Objective:** BO-002;BO-005;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể giải thích cùng một tổng tiền/ngày theo hai cách.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Đối chiếu số tiền, Unicode, timezone/cut-off và case làm tròn sau khi chốt.

<a id="nfr-013"></a>
### NFR-013 — Chạy lại môi trường và dữ liệu

- **Classification / Status / Evidence:** FR / Proposed / Simulated.
- **Description:** Ứng dụng phải chạy được theo hướng dẫn Windows/Docker Compose với cấu hình mẫu không secret; migration/seed có thể chạy theo quy trình an toàn, dùng database thật, không hardcode thay dữ liệu.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Người khác tái lập demo được, tránh dữ liệu hoặc cấu hình chỉ có trên máy soạn.
- **Related Business Objective:** BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Demo không tái lập được không đủ điều kiện bàn giao.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Từ môi trường sạch chạy setup/migration/seed, lặp theo hướng dẫn và lưu log thật.

<a id="nfr-014"></a>
### NFR-014 — Nguồn và quyền sử dụng asset

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Ảnh/media được đưa vào demo phải có nguồn và quyền sử dụng lưu trong credits, gắn đúng mặt hàng; không dùng ảnh không rõ quyền hoặc gán size guide như dữ liệu hãng đã xác nhận.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ công bố media và tránh mô tả sai size/mẫu trong dữ liệu học tập.
- **Related Business Objective:** BO-001;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đủ điều kiện công bố media không có nguồn/quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà từng asset/credit và mapping mẫu; chưa tải/cấp quyền giả trong P02-05.

<a id="nfr-015"></a>
### NFR-015 — Nhất quán báo cáo và xuất

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Tổng báo cáo/export phải khớp dòng nguồn và cùng bộ lọc/cut-off theo định nghĩa; giữ dấu missing/pending thay zero, ngăn văn bản export bị chạy thành công thức ngoài ý muốn.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Các góc nhìn báo cáo và file xuất cho cùng một kết quả có thể kiểm lại.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai số hoặc mất nghĩa dữ liệu làm báo cáo core không kiểm được.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-027](#fr-027). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005).
- **Validation Approach — Planned:** Đối chiếu fixture độc lập, file xuất và dữ liệu có ký tự công thức sau triển khai.

<a id="tr-001"></a>
### TR-001 — Chuẩn bị demo data và đối soát đầu kỳ

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Chuẩn bị bộ tổng hợp có ít nhất 60 sản phẩm / 8 danh mục / 200 SKU (kịch bản khoảng 240), 50 khách / 5 nhân viên / 300 đơn trong 6 tháng / 10 promotion, nhận/xuất/hủy/đổi và case biên; seed liên kết nhất quán và asset có quyền. Không coi bộ này là baseline vận hành.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Có tập demo tái lập cho phát triển/kiểm thử và portfolio.
- **Related Business Objective:** BO-001;BO-002;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Bộ đầy đủ phục vụ Phase 10; core có thể dùng fixture nhỏ hơn nhưng nhất quán.
- **Deferral Impact:** Chưa đủ số lượng/chất lượng để tuyên bố hoàn thành demo data toàn dự án.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-013](#nfr-013), [NFR-014](#nfr-014). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đếm thực tế và kiểm quan hệ/tiền/tồn/asset sau seed; không tạo dataset đó trong lượt này.

<a id="tr-002"></a>
### TR-002 — Hướng dẫn và tập tác vụ theo vai

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn và các bài tập ca thường lệ/ngoại lệ cho nhân viên, đổi người/chờ kết quả; chạy thử khi có ứng dụng và ghi Simulated UAT nếu AI đóng vai, không nhận là adoption khách thật.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-12](interviews/INT-003.md#ans-003-12), [WORKSHOP_NOTES/wks-003](WORKSHOP_NOTES.md#wks-003).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Giảm chuyển cách làm thiếu chuẩn bị.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điều kiện tập thao tác trước pilot core.
- **Deferral Impact:** Không được giả đã đào tạo/chấp nhận chỉ vì viết kế hoạch.
- **Dependencies:** [FR-006](#fr-006), [FR-011](#fr-011), [FR-014](#fr-014), [FR-020](#fr-020), [FR-030](#fr-030), [NFR-008](#nfr-008). **Parent Requirements:** [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Sau triển khai theo tác vụ và lưu kết quả thực thi, lỗi và hỗ trợ còn thiếu.

<a id="tr-003"></a>
### TR-003 — Kế hoạch chuyển dữ liệu và chạy thử

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Lập danh sách làm sạch/ánh xạ dữ liệu, đối chiếu tồn đầu và nghĩa vụ đơn/tiền còn chờ, diễn tập cutover/rollback trong môi trường demo; không tự nhập Excel thật hoặc chuyển cửa hàng vận hành.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-009. **Business Value:** Tránh dữ liệu khởi đầu sai và mất nghĩa vụ khi đổi cách ghi.
- **Related Business Objective:** BO-001;BO-002;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần runbook/dry run trước nói sẵn sàng pilot.
- **Deferral Impact:** Không có đường quay lại hoặc không biết tồn/nghĩa vụ đầu kỳ.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Đối chiếu trước/sau nạp, dữ liệu lỗi, dừng/rollback và kiểm quyền khi diễn tập.

<a id="tr-004"></a>
### TR-004 — Thiết kế thu baseline và pilot

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Chuẩn bị định nghĩa valid request/lỗi, tập nguồn đầy đủ, mốc sự kiện độc lập, mẫu theo ca/kênh và tách công/chờ; giữ missing và coverage. Chỉ thu thực khi có cửa hàng/người/môi trường được phép; hiện chỉ mô phỏng.
- **Source:** [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006), [SUCCESS_METRICS](../01-project-initiation/SUCCESS_METRICS.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Có cách đánh giá cải tiến mà không dùng fixture làm actual.
- **Related Business Objective:** BO-001;BO-002;BO-003;BO-004;BO-005;BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Điều kiện cần trước tuyên bố KPI có cơ sở.
- **Deferral Impact:** Tiếp tục assumption có nhãn nếu không có nguồn; không báo đã đạt target.
- **Dependencies:** [FR-004](#fr-004), [FR-028](#fr-028). **Parent Requirements:** [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Review định nghĩa/nguồn/mẫu số/cut-off; thực đo và kết luận chỉ ở pilot được phép.

<a id="tr-005"></a>
### TR-005 — Bàn giao demo và giới hạn vận hành

- **Classification / Status / Evidence:** FR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn chạy/dừng/sao lưu/restore, vai trò demo, hỗ trợ, known issues và điều kiện triển khai; không công bố admin phá dữ liệu/secret hoặc tuyên bố production khi chỉ có mock.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Người nhận có thể tái lập và biết giới hạn demo.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần gói vận hành tối thiểu trước bàn giao core.
- **Deferral Impact:** Chạy được trên máy người soạn chưa đủ để nhận bàn giao.
- **Dependencies:** [FR-030](#fr-030), [NFR-006](#nfr-006), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Người đóng vai nhận chạy theo guide trên môi trường tách và ghi bằng chứng thật.

## NFR — Yêu cầu chi tiết ở mức catalogue

<a id="br-001"></a>
### BR-001 — Cam kết đúng biến thể

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần thống nhất lời hứa theo SKU giữa quầy và kênh từ xa để không nhận quá lượng có thể bán; không coi hàng đang về hoặc chờ kiểm là có sẵn.
- **Source:** [INT-001/ans-001-05](interviews/INT-001.md#ans-001-05), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-001;SH-003;SH-004;SH-005;SH-006. **Business Value:** Bảo vệ lời hứa hàng, hỗ trợ BO-001; không cam kết tỷ lệ lỗi thực tế.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu nguyên tắc này có thể tạo hai lời hứa cho chiếc cuối.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** So kịch bản hai kênh cùng SKU cuối và hàng không đủ điều kiện.

<a id="br-002"></a>
### BR-002 — Thông tin mua được xác nhận

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần giữ đúng nội dung đã xác nhận và căn cứ thay đổi để hạn chế sai SKU, số lượng, địa chỉ và giá khi bàn giao.
- **Source:** [INT-003/ans-003-03](interviews/INT-003.md#ans-003-03), [PAIN_POINT_ANALYSIS/pp-002](PAIN_POINT_ANALYSIS.md#pp-002).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nguy cơ giao sai và công sửa; baseline 8% vẫn là giả định.
- **Related Business Objective:** BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai dữ liệu đầu vào lan sang kho, giao và tiền.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu phiếu trước/sau sửa và phân biệt lỗi gõ với khách đổi ý.

<a id="br-003"></a>
### BR-003 — Tiếp nhận và bàn giao liên tục

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi một ý định mua và trách nhiệm xử lý qua các kênh, kể cả chưa thành đơn, để không bỏ sót hoặc đếm lặp công việc.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Giảm hỏi lại, cung cấp tập đầu vào đo công có coverage.
- **Related Business Objective:** BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có tập yêu cầu và người chịu trách nhiệm sẽ mất việc khi đổi ca.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ca bàn giao có thiếu thông tin, nhắn lại và yêu cầu thất bại.

<a id="br-004"></a>
### BR-004 — Nghĩa vụ đơn giao tiền rõ ràng

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần phân biệt trạng thái đơn, giao nhận, yêu cầu hủy và nghĩa vụ thu/hoàn, dựa trên nguồn xác nhận và việc còn chờ.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [MTG-002](meetings/MTG-002.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-006. **Business Value:** Tránh thông báo hoàn tất hoặc tiền về sai, hỗ trợ BO-004.
- **Related Business Objective:** BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gộp nghĩa trạng thái có thể nhả kho hoặc thu/hoàn sai.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Đi qua hủy sau bàn giao, COD chưa về và nguồn báo giao khác phản ánh khách.

<a id="br-005"></a>
### BR-005 — Số quản trị đối chiếu được

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Owner và quản lý cần giải thích số bán, hủy, hoàn, giảm và tiền thực nhận theo nguồn/kỳ thống nhất trước khi ra quyết định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Báo cáo có thể kiểm lại, không nhầm dòng tiền với doanh thu quản trị.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dashboard nhanh nhưng sai có thể dẫn quyết định nhập/giảm giá không phù hợp.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu bộ số chuẩn độc lập có khác kỳ, hoàn một phần và phí COD.

<a id="br-006"></a>
### BR-006 — Liên kết khách có căn cứ

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần liên kết đúng giao dịch với hồ sơ đủ định danh và tôn trọng dữ liệu lần mua hiện tại, không tự gộp chỉ vì tên hoặc số dùng chung.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [PAIN_POINT_ANALYSIS/pp-006](PAIN_POINT_ANALYSIS.md#pp-006).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nhập lại và nhầm lịch sử/địa chỉ; chưa có tỷ lệ trùng actual.
- **Related Business Objective:** BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gắn sai người có thể giao nhầm hoặc lộ lịch sử.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Rà số dùng chung, tên gần giống, địa chỉ mới và khách quầy ẩn danh.

<a id="br-007"></a>
### BR-007 — Ưu đãi nhất quán với lời hứa giá

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần áp dụng và giải thích cùng điều kiện giá/ưu đãi giữa các kênh, bảo toàn giá đã chốt và kiểm soát ngoại lệ giảm.
- **Source:** [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hạn chế hứa giảm ngoài thẩm quyền, hỗ trợ xác minh BO-007.
- **Related Business Objective:** BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cho tùy ý cộng mã ảnh hưởng tiền phải thu và xử lý hoàn.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** So bảng tổ hợp hợp lệ/không hợp lệ và phép tính độc lập theo policy sẽ chốt.

<a id="br-008"></a>
### BR-008 — Hậu mãi có kiểm nhận và lựa chọn

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần tiếp nhận cả yêu cầu đổi/trả bị từ chối, kiểm căn cứ hàng/đơn và lấy lựa chọn khách trước quyết định tác động kho/tiền.
- **Source:** [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [PAIN_POINT_ANALYSIS/pp-008](PAIN_POINT_ANALYSIS.md#pp-008).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Tránh hứa đổi khi hết size hoặc bán phần hàng trả chưa kiểm.
- **Related Business Objective:** BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ hậu mãi trong core để lại nghĩa vụ chưa có đường xử lý.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Theo một yêu cầu từ tiếp nhận tới kiểm, quyết định, kho/tiền và trường hợp hết size.

<a id="br-009"></a>
### BR-009 — Trách nhiệm và quyền rõ ràng

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần biết ai được đề nghị, duyệt và thực hiện thay đổi nhạy cảm, lưu căn cứ truy nguyên và công bố giới hạn khi kiêm nhiệm.
- **Source:** [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PAIN_POINT_ANALYSIS/pp-009](PAIN_POINT_ANALYSIS.md#pp-009).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Bảo vệ dữ liệu, tồn và tiền; owner kiêm Admin không là hai người độc lập.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu quyền/audit làm thay đổi nhạy cảm không kiểm soát.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ma trận thao tác nhạy cảm và ca không có reviewer hợp lệ.

<a id="br-010"></a>
### BR-010 — Bổ sung hàng theo chứng từ và nhu cầu

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi nhận, lệch, kiểm kê và nhu cầu bổ sung theo SKU để quyết định nhập có căn cứ, phân biệt đang về với đã sẵn bán.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Giữ nguồn hình thành tồn và hỗ trợ quyết định mua; không cam kết dự báo tối ưu.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tin lượng sẵn bán nếu đầu vào kho không có căn cứ.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Lần từ lô nhận thiếu/lỗi tới biến động SKU và đề xuất nhập có ngưỡng.

<a id="shr-001"></a>
### SHR-001 — Thông tin đủ để hứa đúng SKU

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Bán hàng và kho cần đọc đúng mẫu/màu/size cùng lượng có thể cam kết, nhận cảnh báo chưa đủ/hết trước khi trả lời khách.
- **Source:** [INT-003/ans-003-05](interviews/INT-003.md#ans-003-05), [INT-004/ans-004-03](interviews/INT-004.md#ans-004-03), [SURVEY_RESULTS/svf-002](SURVEY_RESULTS.md#svf-002).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Nhân viên trả lời đúng biến thể còn có thể hứa, giảm xin lỗi sau nhận mua.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có thông tin đúng SKU thì không thể xác nhận mua an toàn.
- **Deferral Impact:** Dễ nhận trùng chiếc cuối hoặc hứa hàng đang về.
- **Dependencies:** None. **Parent Requirements:** [BR-001](#br-001), [BR-010](#br-010).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-002"></a>
### SHR-002 — Dữ liệu và trách nhiệm hiện hành

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Bán hàng và ORD cần biết dữ liệu khách đã xác nhận, bản sửa mới nhất và ai xử lý việc chờ khi tiếp nhận/bàn giao.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Người tiếp nhận dùng đúng bản dữ liệu và trách nhiệm, giảm hỏi lại/bỏ việc.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chuỗi tiếp nhận phải có một bản dữ liệu có thể tin trước giao kho/tiền.
- **Deferral Impact:** Người sau dùng giá hoặc địa chỉ cũ, không biết ai đang xử lý.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-003"></a>
### SHR-003 — Kết quả xử lý không gây hiểu nhầm

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** ORD, kho và khách cần phân biệt nhận yêu cầu với xử lý xong, biết nguồn trạng thái và đầu mối khi kết quả chưa rõ hoặc tranh lệch.
- **Source:** [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [INT-006/ans-006-11](interviews/INT-006.md#ans-006-11), [WORKSHOP_NOTES/wsd-002](WORKSHOP_NOTES.md#wsd-002).
- **Stakeholder:** SH-004;SH-005;SH-006. **Business Value:** Khách/ORD biết kết quả nào đã chắc và việc nào cần xác minh, tránh gửi/thu/hoàn lại.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ chưa rõ không được che bằng thông báo thành công.
- **Deferral Impact:** Khách tưởng đã hủy/đã trả trong khi nghĩa vụ vẫn còn.
- **Dependencies:** None. **Parent Requirements:** [BR-004](#br-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-004"></a>
### SHR-004 — Số liệu truy ngược theo kỳ và SKU

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Owner/quản lý cần xem số quản trị và các khoản đối soát với dòng nguồn, biết phần chờ/thiếu và căn cứ sản phẩm bán chạy hoặc cần nhập.
- **Source:** [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Owner/quản lý giải thích được chênh số và nhu cầu nhập, giảm quyết định cảm tính.
- **Related Business Objective:** BO-005;BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Báo cáo core phải đối chiếu nguồn được trước khi sử dụng ra quyết định.
- **Deferral Impact:** Không phân biệt khác kỳ/khấu trừ với thiếu tiền hoặc sai số bán.
- **Dependencies:** None. **Parent Requirements:** [BR-005](#br-005), [BR-010](#br-010).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-005"></a>
### SHR-005 — Dùng lại dữ liệu khách có xác nhận

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Khách và nhân viên cần dùng lại dữ liệu đúng người cho lần mua hiện tại, có đường xử lý khi không chắc, không bắt đăng ký chỉ để nhân viên ghi đơn nhanh.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Khách được nhận diện đúng và không phải nhập lại dữ liệu đã xác nhận.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đánh đổi danh tính/quyền riêng tư để nhập đơn nhanh.
- **Deferral Impact:** Đơn và lịch sử gắn nhầm người hoặc giao địa chỉ cũ.
- **Dependencies:** None. **Parent Requirements:** [BR-006](#br-006).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-006"></a>
### SHR-006 — Giá tổng và điều kiện giải thích được

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Khách/bán hàng cần thấy tiền hàng, giảm, phí và tổng trước chốt, biết lý do mã không hợp lệ và cơ sở thay đổi được phép.
- **Source:** [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008).
- **Stakeholder:** SH-001;SH-003;SH-006. **Business Value:** Khách biết tổng cần trả; nhân viên giải thích ưu đãi thay vì tự đoán.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Xác nhận mua/thu tiền cần căn cứ tổng và điều kiện giảm có thể giải thích.
- **Deferral Impact:** Lời hứa giá khác nhau giữa nhân viên/kênh hoặc giảm vượt quyền.
- **Dependencies:** None. **Parent Requirements:** [BR-007](#br-007).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-007"></a>
### SHR-007 — Lựa chọn đổi trả thực hiện được

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Khách, kho và ORD cần biết điều kiện/kiểm nhận, lựa chọn có thể cung cấp khi hết size và tiến độ nghĩa vụ đổi/hoàn theo quyết định đủ quyền.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [SURVEY_RESULTS/svf-010](SURVEY_RESULTS.md#svf-010).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Khách có phương án hậu mãi khả thi và kho/ORD không cam kết vượt điều kiện.
- **Related Business Objective:** BO-008;BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core tạo nghĩa vụ hậu mãi nên không được bỏ đường tiếp nhận/kiểm nhận.
- **Deferral Impact:** Hứa đổi size hết hoặc hàng trả chưa kiểm bị bán lại.
- **Dependencies:** None. **Parent Requirements:** [BR-008](#br-008).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-008"></a>
### SHR-008 — Phạm vi quyền và lịch sử thay đổi

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Quản lý/owner cần giao đúng quyền theo nhiệm vụ, theo dõi thao tác nhạy cảm và nhận biết trường hợp không đủ người duyệt; nhân viên biết việc nào bị dừng.
- **Source:** [INT-001/ans-001-07](interviews/INT-001.md#ans-001-07), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005;SH-009. **Business Value:** Quản lý giao đúng quyền và lần được người/căn cứ khi dữ liệu nhạy cảm thay đổi.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có người chịu trách nhiệm và điểm dừng thì core không an toàn.
- **Deferral Impact:** Sửa giá/tồn/hoàn trái quyền hoặc giả hai account là hai reviewer.
- **Dependencies:** None. **Parent Requirements:** [BR-009](#br-009).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-009"></a>
### SHR-009 — Chuyển cách làm và đánh giá có căn cứ

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Quản lý/nhân viên cần tập tác vụ theo ca, có hỗ trợ/chỉ dẫn và biết cách thu nguồn đo trước khi đánh giá cải tiến; không dùng đóng vai thay actual.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Nhân viên được chuẩn bị tác vụ; người đánh giá biết dữ liệu nào có thể đo cải tiến.
- **Related Business Objective:** BO-002;BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần kế hoạch tập tác vụ/đo đúng trước tuyên bố pilot core sẵn sàng.
- **Deferral Impact:** Người dùng chưa biết xử lý ngoại lệ hoặc dùng thời gian dựng cảnh làm actual.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003), [BR-005](#br-005).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="fr-001"></a>
### FR-001 — Quản lý danh mục và biến thể

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-02](interviews/INT-004.md#ans-004-02).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Hỗ trợ BO-001;BO-002; Tránh tác động: Không xác định được đúng mặt hàng để bán/kiểm.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** SKU là nền tảng của mọi lời hứa, kho và dòng đơn.
- **Deferral Impact:** Không xác định được đúng mặt hàng để bán/kiểm.
- **Dependencies:** None. **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà hai mẫu gần giống, SKU ngừng bán và bảng size khác mẫu.

<a id="fr-002"></a>
### FR-002 — Tra cứu và chọn hàng

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-01](interviews/INT-006.md#ans-006-01), [SURVEY_RESULTS/svf-003](SURVEY_RESULTS.md#svf-003).
- **Stakeholder:** SH-003;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có đường chọn biến thể đúng trong core.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách và nhân viên phải tìm/chọn được hàng trước mua.
- **Deferral Impact:** Không có đường chọn biến thể đúng trong core.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Tìm mẫu không có, lọc size hết và đọc guide theo mẫu.

<a id="fr-003"></a>
### FR-003 — Tra lượng có thể cam kết

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thông tin tồn đúng nghĩa là điều kiện hứa hàng.
- **Deferral Impact:** Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** So lượng vật lý, chờ kiểm, đã dành và lượng hứa được cùng SKU.

<a id="fr-004"></a>
### FR-004 — Ghi nhận yêu cầu mua đa kênh

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được bỏ đầu vào thất bại hoặc đếm lặp để có KPI đẹp.
- **Deferral Impact:** Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002).
- **Validation Approach — Planned:** So hỏi giá, thiếu thông tin, cùng ý định nhắn lại và thất bại trước tạo đơn.

<a id="fr-005"></a>
### FR-005 — Quản lý và liên kết hồ sơ khách

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung.
- **Source:** [INT-003/ans-003-08](interviews/INT-003.md#ans-003-08), [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-006;BO-002;BO-009; Tránh tác động: Giao nhầm hoặc lộ lịch sử khách khác.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Danh tính đúng quan trọng hơn giảm vài thao tác nhập.
- **Deferral Impact:** Giao nhầm hoặc lộ lịch sử khách khác.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Thử số dùng chung, tên gần giống và đổi địa chỉ có xác nhận.

<a id="fr-006"></a>
### FR-006 — Tạo đơn và giữ nội dung đã chốt

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới.
- **Source:** [INT-003/ans-003-09](interviews/INT-003.md#ans-003-09), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [WORKSHOP_NOTES/wsd-003](WORKSHOP_NOTES.md#wsd-003).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-002;BO-007; Tránh tác động: Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Related Business Objective:** BO-002;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải có dữ liệu đơn xác nhận được trước kho/tiền.
- **Deferral Impact:** Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Dependencies:** [FR-001](#fr-001), [FR-004](#fr-004), [FR-005](#fr-005), [FR-017](#fr-017). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Đổi giá catalogue sau chốt, sửa địa chỉ trước/sau bàn giao và kiểm bản lưu.

<a id="fr-007"></a>
### FR-007 — Hàng đợi việc chờ và bàn giao

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-003;BO-004; Tránh tác động: Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Related Business Objective:** BO-003;BO-004.
- **Priority / Release Scope:** Should Have / Core.
- **Priority Rationale:** Giảm hỏi lại giữa ca, nhưng có thể dùng sổ bàn giao có người chịu trách nhiệm tạm thời.
- **Deferral Impact:** Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Dependencies:** [FR-004](#fr-004), [FR-014](#fr-014). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Đi qua thay người, việc chờ khách/kho/duyệt và chưa nhận bàn giao.

<a id="fr-008"></a>
### FR-008 — Quản lý giỏ theo biến thể

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đường mua website core cần tập hợp lựa chọn rõ ràng.
- **Deferral Impact:** Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Dependencies:** [FR-002](#fr-002), [FR-017](#fr-017). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Tăng/xóa số lượng, SKU ngừng bán và thay giá trước checkout.

<a id="fr-009"></a>
### FR-009 — Checkout xác nhận tổng và kết quả

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-10](interviews/INT-006.md#ans-006-10), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-004; Tránh tác động: Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Related Business Objective:** BO-001;BO-002;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điểm xác nhận rõ cho luồng mua website.
- **Deferral Impact:** Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Dependencies:** [FR-006](#fr-006), [FR-008](#fr-008), [FR-010](#fr-010), [FR-029](#fr-029), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-003](#shr-003), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Đủ/thiếu dữ liệu, tổng thay đổi, SKU hết và phản hồi bị mất.

<a id="fr-010"></a>
### FR-010 — Giữ và nhả cam kết SKU

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001), [INT-005/ans-005-09](interviews/INT-005.md#ans-005-09).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Làm mất tính toàn vẹn tồn/cam kết.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho hai lời hứa cùng chiếc cuối.
- **Deferral Impact:** Làm mất tính toàn vẹn tồn/cam kết.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau đặc tả kiểm SKU cuối đồng thời, hết giữ, retry và tiền đến muộn.

<a id="fr-011"></a>
### FR-011 — POS dùng chung nguồn nghiệp vụ

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-001](OBSERVATION_NOTES.md#obs-001).
- **Stakeholder:** SH-002;SH-003. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quầy là một kênh thuộc core, phải chia sẻ cam kết tồn.
- **Deferral Impact:** Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012), [FR-030](#fr-030), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Bán quầy thường lệ và tranh cùng SKU với yêu cầu từ xa.

<a id="fr-012"></a>
### FR-012 — Ghi nhận COD và thu tại quầy mô phỏng

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: Báo đã thu sai hoặc bỏ công nợ COD.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải biết nghĩa vụ tiền trước khi báo hoàn tất.
- **Deferral Impact:** Báo đã thu sai hoặc bỏ công nợ COD.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** COD giao D1/chuyển D3, tiền mặt quầy và bản xác nhận thu lặp.

<a id="fr-013"></a>
### FR-013 — Thanh toán online mô phỏng có nhánh chưa rõ

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-10](interviews/INT-005.md#ans-005-10), [SURVEY_RESULTS/svf-011](SURVEY_RESULTS.md#svf-011).
- **Stakeholder:** SH-005;SH-006;SH-008. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Online mock là đường tiền core bắt buộc, bao gồm kết quả chưa rõ.
- **Deferral Impact:** Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Dự kiến sự kiện lặp/muộn, phản hồi mất, hết giữ rồi mới báo thu.

<a id="fr-014"></a>
### FR-014 — Xử lý và theo dõi tám trạng thái đơn

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-01](interviews/INT-005.md#ans-005-01), [MTG-002](meetings/MTG-002.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-008; Tránh tác động: Các bước hiểu khác nhau và báo xong sai.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể xử lý/theo dõi đơn nếu không có điều kiện trạng thái.
- **Deferral Impact:** Các bước hiểu khác nhau và báo xong sai.
- **Dependencies:** [FR-006](#fr-006), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013), [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Lập bảng chuyển hợp lệ/từ chối và lịch sử nguồn; chưa tự chốt transition matrix.

<a id="fr-015"></a>
### FR-015 — Yêu cầu hủy và xác minh kết quả

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004), [SURVEY_RESULTS/svf-009](SURVEY_RESULTS.md#svf-009), [INT-005/ans-005-06](interviews/INT-005.md#ans-005-06).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-004;BO-008; Tránh tác động: Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Related Business Objective:** BO-001;BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ nhánh hủy sẽ để nghĩa vụ hàng/tiền không kiểm soát.
- **Deferral Impact:** Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Dependencies:** [FR-014](#fr-014), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Hủy trước/sau bàn giao, không chặn được và hàng quay về chờ kiểm.

<a id="fr-016"></a>
### FR-016 — Sửa đơn có kiểm soát tác động

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [INT-002/ans-002-05](interviews/INT-002.md#ans-002-05).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-002;BO-003;BO-009; Tránh tác động: Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần sửa lỗi mà không cấp quyền thay đổi mọi dữ liệu.
- **Deferral Impact:** Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Dependencies:** [FR-006](#fr-006), [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Sửa lỗi gõ, đổi SKU sau chốt, hai người sửa và thiếu người duyệt.

<a id="fr-017"></a>
### FR-017 — Tính giá và voucher core giải thích được

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008), [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-002; Tránh tác động: Thu sai hoặc giảm ngoài thẩm quyền.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Giá/tổng là điều kiện của xác nhận và tiền, không để cộng mã tùy ý.
- **Deferral Impact:** Thu sai hoặc giảm ngoài thẩm quyền.
- **Dependencies:** [FR-001](#fr-001), [FR-019](#fr-019). **Parent Requirements:** [SHR-006](#shr-006).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** 400k giảm 15% cap50k ra350k, mã30k ra370k; bổ sung biên theo policy.

<a id="fr-018"></a>
### FR-018 — Kiểm lượt dùng và khôi phục voucher

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Vượt quota hoặc hoàn lượt nhiều lần.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ kiểm lượt dùng làm ưu đãi không còn đúng điều kiện.
- **Deferral Impact:** Vượt quota hoặc hoàn lượt nhiều lần.
- **Dependencies:** [FR-017](#fr-017), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Quota còn1/hai yêu cầu, hủy chưa rõ và nhận kết quả lặp.

<a id="fr-019"></a>
### FR-019 — Quản trị promotion và coupon

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Động cơ tính giá cần cấu hình/nguồn điều kiện có quyền.
- **Deferral Impact:** Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Ngừng mã, sửa ngày/giới hạn và đọc lại căn cứ đơn cũ.

<a id="fr-020"></a>
### FR-020 — Tiếp nhận và kiểm nhận đổi trả

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phát sinh hậu mãi phải có hồ sơ và chặn tác động sớm.
- **Deferral Impact:** Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Dependencies:** [FR-014](#fr-014), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Hàng chưa về, đạt/không đạt, bị từ chối, hết size muốn đổi.

<a id="fr-021"></a>
### FR-021 — Đổi size màu và xử lý chênh lệch

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Workflow đầy đủ có giá trị nhưng core có thể ghi quyết định kiểm soát thủ công.
- **Deferral Impact:** Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Dependencies:** [FR-020](#fr-020), [FR-010](#fr-010), [FR-022](#fr-022). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Đổi cùng giá/chênh lệch, SKU hết sau kiểm và khách không chấp nhận thay thế.

<a id="fr-022"></a>
### FR-022 — Hoàn tiền mô phỏng theo quyết định

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng.
- **Source:** [INT-005/ans-005-07](interviews/INT-005.md#ans-005-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-008. **Business Value:** Hỗ trợ BO-008;BO-009; Tránh tác động: Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Related Business Objective:** BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ hoàn trong core cần thực hiện/ghi kết quả có kiểm soát.
- **Deferral Impact:** Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Dependencies:** [FR-020](#fr-020), [FR-012](#fr-012), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Hoàn một phần/lặp/chưa rõ, không đủ quyền, số dư hoàn và kiêm nhiệm.

<a id="fr-023"></a>
### FR-023 — Nhận kho và tách hàng lệch lỗi

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tồn core cần đầu vào đúng và có nguồn.
- **Deferral Impact:** Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Phiếu10/thực9 gồm8 đạt1 lỗi1 thiếu, nhận lại cùng tham chiếu.

<a id="fr-024"></a>
### FR-024 — Kiểm kê và điều chỉnh có căn cứ

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn.
- **Source:** [INT-004/ans-004-06](interviews/INT-004.md#ans-004-06), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần đường xử lý lệch core có kiểm soát.
- **Deferral Impact:** Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Lệch dương/âm, hàng cách ly, người duyệt vắng và sửa lặp.

<a id="fr-025"></a>
### FR-025 — Sổ biến động theo SKU và nguồn

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [INT-004/ans-004-10](interviews/INT-004.md#ans-004-10), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đây là nguồn giải thích lượng, chưa chọn schema database.
- **Deferral Impact:** Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Lần chứng từ nhận/giữ/nhả/xuất/trả và tổng biến động từng SKU.

<a id="fr-026"></a>
### FR-026 — Đối soát thu hộ và giao dịch tiền

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp.
- **Source:** [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tiền và giá trị hàng cần đối chiếu được trong core.
- **Deferral Impact:** COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Dependencies:** [FR-012](#fr-012), [FR-022](#fr-022), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** 350k phải thu/trừ25k/chuyển325k D3 khác D1, hoàn khác kỳ.

<a id="fr-027"></a>
### FR-027 — Báo cáo quản trị cơ bản truy nguồn

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần kiểm được đúng số trước làm dashboard đẹp.
- **Deferral Impact:** Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Dependencies:** [FR-014](#fr-014), [FR-026](#fr-026). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Tổng độc lập có hủy, giảm, hoàn một phần/khác kỳ và dữ liệu thiếu.

<a id="fr-028"></a>
### FR-028 — Ghi nguồn và mốc sự kiện

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế.
- **Source:** [INT-002/ans-002-10](interviews/INT-002.md#ans-002-10), [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có nguồn/mốc riêng thì không đánh giá độ trễ đúng.
- **Deferral Impact:** KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Ghi muộn, thiếu mốc, bổ sung nguồn và timezone/cut-off sẽ chốt.

<a id="fr-029"></a>
### FR-029 — Tài khoản và không gian khách

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07).
- **Stakeholder:** SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Khách xem lịch sử không có kiểm soát sở hữu.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quyền truy cập và lịch sử đúng người thuộc core website.
- **Deferral Impact:** Khách xem lịch sử không có kiểm soát sở hữu.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** KháchA không xem/sửa đơnB; đăng xuất, dữ liệu địa chỉ mới và ca quầy ẩn danh.

<a id="fr-030"></a>
### FR-030 — Quản lý nhân viên và tập quyền

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-009; Tránh tác động: Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Phải có nguồn cấp/thu quyền cho các thao tác core.
- **Deferral Impact:** Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Dependencies:** None. **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Cấp/thu quyền, đổi vai trò, kiêm nhiệm owner và thiếu reviewer.

<a id="fr-031"></a>
### FR-031 — Thông tin chính sách và thương hiệu

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04).
- **Stakeholder:** SH-001;SH-002;SH-006. **Business Value:** Hỗ trợ BO-003;BO-008; Tránh tác động: Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Related Business Objective:** BO-003;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách cần biết điều kiện và đầu mối trước quyết định.
- **Deferral Impact:** Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Dependencies:** None. **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Đối chiếu trang chính sách với quyết định/BRL khi có, link liên hệ và nhãn mô phỏng.

<a id="fr-032"></a>
### FR-032 — Theo dõi tranh lệch giao nhận

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ.
- **Source:** [INT-005/ans-005-11](interviews/INT-005.md#ans-005-11), [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-002;SH-005;SH-006;SH-007. **Business Value:** Hỗ trợ BO-004;BO-008;BO-009; Tránh tác động: Nghĩa vụ bị đóng chỉ dựa một phía.
- **Related Business Objective:** BO-004;BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể bỏ phản ánh bất đồng của khách khi core có giao hàng.
- **Deferral Impact:** Nghĩa vụ bị đóng chỉ dựa một phía.
- **Dependencies:** [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Nguồn giao và khách trái nhau, thiếu chứng cứ, kết luận/ngoại lệ.

<a id="fr-033"></a>
### FR-033 — Bộ sưu tập và quản trị media mở rộng

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-003;BO-009; Tránh tác động: Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Related Business Objective:** BO-003;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Có giá trị trưng bày, có thể dùng danh mục/ảnh core tạm thời.
- **Deferral Impact:** Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Bộ sưu tập có sản phẩm ngừng bán, media thiếu nguồn/quyền và thứ tự hiển thị.

<a id="fr-034"></a>
### FR-034 — Danh sách yêu thích

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-003;BO-006; Tránh tác động: Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Related Business Objective:** BO-003;BO-006.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không nằm trên đường xác nhận/giữ/thu core; giữ trong full scope.
- **Deferral Impact:** Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Dependencies:** [FR-002](#fr-002), [FR-029](#fr-029). **Parent Requirements:** [SHR-001](#shr-001), [SHR-005](#shr-005).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Lưu lại, xóa, hàng ngừng bán và không sinh giữ tồn.

<a id="fr-035"></a>
### FR-035 — Nhà cung cấp và đơn mua

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core nhận theo chứng từ nguồn; quản trị mua đầy đủ có thể nối sau.
- **Deferral Impact:** Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Dependencies:** [FR-023](#fr-023), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Một PO nhận nhiều đợt, nhận thiếu và đang về khác sẵn bán.

<a id="fr-036"></a>
### FR-036 — Cảnh báo tồn thấp theo SKU

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI.
- **Source:** [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Hỗ trợ nhập lại, nhưng core có thể xem lượng thủ công theo SKU.
- **Deferral Impact:** Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Dependencies:** [FR-003](#fr-003), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đúng ngưỡng, đã dành cao, hàng về chưa nhận và ngưỡng chưa cấu hình.

<a id="fr-037"></a>
### FR-037 — Dashboard quản trị mở rộng

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-001/ans-001-12](interviews/INT-001.md#ans-001-12).
- **Stakeholder:** SH-001;SH-002. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core ưu tiên đối chiếu đúng, rồi mới mở rộng lát cắt/biểu đồ.
- **Deferral Impact:** Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-003](#fr-003). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008).
- **Validation Approach — Planned:** Đối chiếu mọi lát cắt/biểu đồ với cùng nguồn, hủy/hoàn và dữ liệu thiếu.

<a id="fr-038"></a>
### FR-038 — Review đã mua và kiểm duyệt

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không chặn hoàn tất giao dịch core; thuộc full scope bắt buộc.
- **Deferral Impact:** Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Dependencies:** [FR-014](#fr-014), [FR-029](#fr-029), [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-024](OPEN_QUESTIONS_LOG.md#oq-024).
- **Validation Approach — Planned:** Không mua/đã mua/đã trả, review lặp và ẩn/sửa theo quyền.

<a id="fr-039"></a>
### FR-039 — Thông báo theo sự kiện được chọn

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-05](interviews/INT-006.md#ans-006-05), [SURVEY_RESULTS/svf-005](SURVEY_RESULTS.md#svf-005).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-003; Tránh tác động: Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Related Business Objective:** BO-004;BO-003.
- **Priority / Release Scope:** Could Have / Conditional design.
- **Priority Rationale:** Trạng thái tra cứu core đã phục vụ kiểm kết quả; chủ động báo là ứng viên có điều kiện.
- **Deferral Impact:** Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Dependencies:** [FR-014](#fr-014), [FR-028](#fr-028), [FR-029](#fr-029). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-023](OPEN_QUESTIONS_LOG.md#oq-023).
- **Validation Approach — Planned:** Sự kiện lặp, địa chỉ/kênh không hợp lệ, consent và gửi thất bại.

<a id="fr-040"></a>
### FR-040 — Xuất số liệu Excel và CSV

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005;BO-009; Tránh tác động: Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core xem/đối chiếu trên ứng dụng được; export đầy đủ nối sau.
- **Deferral Impact:** Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-030](#fr-030). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Xuất cùng bộ lọc/cut-off, mở file, tiếng Việt và chuỗi có ký tự công thức.

<a id="fr-041"></a>
### FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hoàn thiện yêu cầu cộng dồn của full scope mà không phá kiểm soát giá/hoàn core.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core dùng một mã cấp đơn có bảng tương thích rõ; stacking đầy đủ được giữ và làm sau để chốt được thứ tự/cơ sở tính.
- **Deferral Impact:** Chỉ hoãn khỏi core, không bỏ yêu cầu marketing/cộng dồn trong prompt hoặc tuyên bố full scope hoàn thành trước khi có.
- **Dependencies:** [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019), [FR-022](#fr-022). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Lập bảng tổ hợp hợp lệ/từ chối, thứ tự, quota cuối và hoàn một phần theo nhiều mức giảm sau khi policy được chốt.

<a id="nfr-001"></a>
### NFR-001 — Kiểm quyền server và sở hữu đối tượng

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Mọi API/thao tác nhạy cảm phải kiểm vai trò/quyền và phạm vi đối tượng ở server, gồm hành động bị từ chối; khách chỉ truy cập dữ liệu được phép, không dựa vào ẩn nút.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn thay đổi hoặc đọc dữ liệu vượt quyền và bảo vệ đơn thuộc khách khác.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho kiểm soát quyền core.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Kiểm quyền âm cho từng nhóm hành động và truy đối tượng khác khách.

<a id="nfr-002"></a>
### NFR-002 — Audit thay đổi nhạy cảm

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Nhóm thao tác sửa đơn/giá, kho, voucher, đổi/trả/hoàn và phân quyền phải có actor, nguồn, trước/sau phù hợp, lý do/kết quả và lịch sử tra được; không chứa mật khẩu/token.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Truy nguyên thao tác và chứng minh phạm vi kiểm soát BO-009 bằng dấu vết phù hợp.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu audit thì không truy trách nhiệm hoặc đối chiếu quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Rà audit của hành động thành công/bị từ chối theo policy, không sửa log qua quyền vận hành.

<a id="nfr-003"></a>
### NFR-003 — Toàn vẹn thay đổi nhiều thành phần

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Thay đổi liên quan đơn, cam kết tồn, quota và tiền mock phải có ranh giới nhất quán: hoàn tất đủ tác động hoặc không để cập nhật dở; xác định cơ chế bù nếu vượt một giao dịch nội bộ.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không để trạng thái nửa chừng làm lệch cam kết tồn, quota hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-001;BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không an toàn nếu chỉ ghi được nửa đơn/nửa tồn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau thiết kế đưa lỗi tại từng bước và đối chiếu invariant/sổ nguồn.

<a id="nfr-004"></a>
### NFR-004 — Hiệu ứng một lần khi nhận lại

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Cùng một ý định thao tác/sự kiện có tham chiếu gốc không được tạo thêm đơn, giữ/nhả, thu/hoàn hoặc lượt dùng voucher khi gửi lại; kết quả chưa rõ phải có đường tra/xác minh.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không phát sinh thêm đơn/kho/thu/hoàn chỉ vì gửi lại cùng tham chiếu.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không chấp nhận nhân nghĩa vụ do retry.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Gửi lặp/đến sai thứ tự/mất phản hồi, kiểm tổng hiệu ứng và kết quả truy lại.

<a id="nfr-005"></a>
### NFR-005 — An toàn cam kết đồng thời

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Các cam kết đồng thời không được vượt lượng SKU/quota được phép hoặc đưa lượng sẵn bán âm; phải từ chối/xác minh kết quả thua tranh chấp theo policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Bảo toàn lượng hứa được và quota trong tranh chấp nhiều yêu cầu.
- **Related Business Objective:** BO-001;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Kiểm lại riêng lẻ không thay bảo toàn khi đồng thời.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Sau thiết kế chạy tranh SKU cuối/quota cuối với dữ liệu và kết quả độc lập.

<a id="nfr-006"></a>
### NFR-006 — Bảo vệ dữ liệu và thông tin đăng nhập

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Giới hạn dữ liệu theo mục đích/quyền, không công bố PII/secret thật; mật khẩu dùng thư viện băm phù hợp, secret qua cấu hình và log được lọc; chốt lưu giữ/xóa dữ liệu ở thiết kế.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Hạn chế rò lịch sử khách và credential trong demo/vận hành được phép.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Rò dữ liệu/credential làm core không đủ điều kiện demo công khai.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Review cấu hình/log và kiểm truy cập/đầu ra; không tự thiết kế thuật toán mật mã.

<a id="nfr-007"></a>
### NFR-007 — Validation và phản hồi dữ liệu

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Các trường/điều kiện nghiệp vụ phải được kiểm ở server và phản hồi client có thể hiểu; không chấp nhận dữ liệu sai qua API dù UI đã chặn, giữ nội dung người dùng khi sửa lỗi phù hợp.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn dữ liệu đầu vào sai đi vào nghiệp vụ dù bỏ qua kiểm tra UI.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dữ liệu sai lan vào đơn/kho/tiền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Gửi thiếu/sai kiểu/vượt miền/thay giá trái quyền trực tiếp và từ UI.

<a id="nfr-008"></a>
### NFR-008 — Responsive và accessibility cơ bản

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Luồng core dùng được trên desktop/tablet/mobile, có nhãn trường, focus/keyboard và lỗi/loading/empty rõ; không dùng màu làm tín hiệu duy nhất; tiêu chí chi tiết chốt Phase 7.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Nhân viên/khách thao tác được ở thiết bị và phương thức nhập phù hợp.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không dùng được ở thiết bị chính hoặc gây thao tác nhầm.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Rà breakpoint, bàn phím, nhãn/lỗi và luồng chọn SKU/checkout theo thiết kế.

<a id="nfr-009"></a>
### NFR-009 — Phục hồi thao tác chưa rõ

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Khi mất kết nối hoặc nguồn mock chưa rõ, không báo thành công giả hay tự gửi lại tác động nhạy cảm; giữ tham chiếu và đường xác minh/tiếp tục an toàn, không cam kết bán offline.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không biến mất kết nối thành hai lời hứa hoặc kết quả thu/hoàn giả.
- **Related Business Objective:** BO-001;BO-003;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được hứa hàng/tiền khi chưa biết kết quả.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Ngắt mạng trước/sau gửi, tải lại và tra kết quả đã có; kiểm không tăng hiệu ứng.

<a id="nfr-010"></a>
### NFR-010 — Ngân sách hiệu năng theo tải

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Phải xác định và đo ngưỡng phản hồi cho tra cứu, checkout và báo cáo dưới bộ tải/dataset/cấu hình tái lập; chỉ kết luận đạt khi percentile, warm-up và ngưỡng OQ-021 đã chốt, không lấy thao tác nhanh bằng mắt làm bằng chứng.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ kiểm tốc độ/khả năng phục vụ thay nhận xét nhanh bằng mắt.
- **Related Business Objective:** BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chưa đủ tiêu chí hiệu năng để qua gate; không phải cam kết p95 có sẵn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-021](OPEN_QUESTIONS_LOG.md#oq-021).
- **Validation Approach — Planned:** Lập workload và thu phân phối thời gian/mức lỗi, chưa gán milliseconds hoặc số người đồng thời.

<a id="nfr-011"></a>
### NFR-011 — Sao lưu và khôi phục kiểm chứng được

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Dữ liệu/cấu hình cần có quy trình sao lưu và khôi phục được thử trên môi trường tách, kiểm số lượng/liên kết/invariant; RPO/RTO, retention và dữ liệu cần bảo vệ chốt tại OQ-022.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có thể phục hồi dữ liệu và chứng minh giới hạn mất dữ liệu/thời gian.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tuyên bố sẵn sàng dữ liệu nếu chưa biết phục hồi.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Thử restore bản sao và đối chiếu toàn vẹn, ghi thời gian/mất dữ liệu thực đo ở phase triển khai.

<a id="nfr-012"></a>
### NFR-012 — Tiếng Việt và quy ước hiển thị

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Hiển thị/nhập tiếng Việt Unicode, tiền VNĐ và ngày giờ theo quy ước được đặc tả; tính tiền không mất độ chính xác do biểu diễn, làm tròn/thuế/phí chờ policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Cùng số tiền/thông tin Việt được hiểu và đối chiếu nhất quán giữa màn hình/kỳ.
- **Related Business Objective:** BO-002;BO-005;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể giải thích cùng một tổng tiền/ngày theo hai cách.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Đối chiếu số tiền, Unicode, timezone/cut-off và case làm tròn sau khi chốt.

<a id="nfr-013"></a>
### NFR-013 — Chạy lại môi trường và dữ liệu

- **Classification / Status / Evidence:** NFR / Proposed / Simulated.
- **Description:** Ứng dụng phải chạy được theo hướng dẫn Windows/Docker Compose với cấu hình mẫu không secret; migration/seed có thể chạy theo quy trình an toàn, dùng database thật, không hardcode thay dữ liệu.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Người khác tái lập demo được, tránh dữ liệu hoặc cấu hình chỉ có trên máy soạn.
- **Related Business Objective:** BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Demo không tái lập được không đủ điều kiện bàn giao.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Từ môi trường sạch chạy setup/migration/seed, lặp theo hướng dẫn và lưu log thật.

<a id="nfr-014"></a>
### NFR-014 — Nguồn và quyền sử dụng asset

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Ảnh/media được đưa vào demo phải có nguồn và quyền sử dụng lưu trong credits, gắn đúng mặt hàng; không dùng ảnh không rõ quyền hoặc gán size guide như dữ liệu hãng đã xác nhận.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ công bố media và tránh mô tả sai size/mẫu trong dữ liệu học tập.
- **Related Business Objective:** BO-001;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đủ điều kiện công bố media không có nguồn/quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà từng asset/credit và mapping mẫu; chưa tải/cấp quyền giả trong P02-05.

<a id="nfr-015"></a>
### NFR-015 — Nhất quán báo cáo và xuất

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Tổng báo cáo/export phải khớp dòng nguồn và cùng bộ lọc/cut-off theo định nghĩa; giữ dấu missing/pending thay zero, ngăn văn bản export bị chạy thành công thức ngoài ý muốn.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Các góc nhìn báo cáo và file xuất cho cùng một kết quả có thể kiểm lại.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai số hoặc mất nghĩa dữ liệu làm báo cáo core không kiểm được.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-027](#fr-027). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005).
- **Validation Approach — Planned:** Đối chiếu fixture độc lập, file xuất và dữ liệu có ký tự công thức sau triển khai.

<a id="tr-001"></a>
### TR-001 — Chuẩn bị demo data và đối soát đầu kỳ

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Chuẩn bị bộ tổng hợp có ít nhất 60 sản phẩm / 8 danh mục / 200 SKU (kịch bản khoảng 240), 50 khách / 5 nhân viên / 300 đơn trong 6 tháng / 10 promotion, nhận/xuất/hủy/đổi và case biên; seed liên kết nhất quán và asset có quyền. Không coi bộ này là baseline vận hành.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Có tập demo tái lập cho phát triển/kiểm thử và portfolio.
- **Related Business Objective:** BO-001;BO-002;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Bộ đầy đủ phục vụ Phase 10; core có thể dùng fixture nhỏ hơn nhưng nhất quán.
- **Deferral Impact:** Chưa đủ số lượng/chất lượng để tuyên bố hoàn thành demo data toàn dự án.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-013](#nfr-013), [NFR-014](#nfr-014). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đếm thực tế và kiểm quan hệ/tiền/tồn/asset sau seed; không tạo dataset đó trong lượt này.

<a id="tr-002"></a>
### TR-002 — Hướng dẫn và tập tác vụ theo vai

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn và các bài tập ca thường lệ/ngoại lệ cho nhân viên, đổi người/chờ kết quả; chạy thử khi có ứng dụng và ghi Simulated UAT nếu AI đóng vai, không nhận là adoption khách thật.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-12](interviews/INT-003.md#ans-003-12), [WORKSHOP_NOTES/wks-003](WORKSHOP_NOTES.md#wks-003).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Giảm chuyển cách làm thiếu chuẩn bị.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điều kiện tập thao tác trước pilot core.
- **Deferral Impact:** Không được giả đã đào tạo/chấp nhận chỉ vì viết kế hoạch.
- **Dependencies:** [FR-006](#fr-006), [FR-011](#fr-011), [FR-014](#fr-014), [FR-020](#fr-020), [FR-030](#fr-030), [NFR-008](#nfr-008). **Parent Requirements:** [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Sau triển khai theo tác vụ và lưu kết quả thực thi, lỗi và hỗ trợ còn thiếu.

<a id="tr-003"></a>
### TR-003 — Kế hoạch chuyển dữ liệu và chạy thử

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Lập danh sách làm sạch/ánh xạ dữ liệu, đối chiếu tồn đầu và nghĩa vụ đơn/tiền còn chờ, diễn tập cutover/rollback trong môi trường demo; không tự nhập Excel thật hoặc chuyển cửa hàng vận hành.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-009. **Business Value:** Tránh dữ liệu khởi đầu sai và mất nghĩa vụ khi đổi cách ghi.
- **Related Business Objective:** BO-001;BO-002;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần runbook/dry run trước nói sẵn sàng pilot.
- **Deferral Impact:** Không có đường quay lại hoặc không biết tồn/nghĩa vụ đầu kỳ.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Đối chiếu trước/sau nạp, dữ liệu lỗi, dừng/rollback và kiểm quyền khi diễn tập.

<a id="tr-004"></a>
### TR-004 — Thiết kế thu baseline và pilot

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Chuẩn bị định nghĩa valid request/lỗi, tập nguồn đầy đủ, mốc sự kiện độc lập, mẫu theo ca/kênh và tách công/chờ; giữ missing và coverage. Chỉ thu thực khi có cửa hàng/người/môi trường được phép; hiện chỉ mô phỏng.
- **Source:** [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006), [SUCCESS_METRICS](../01-project-initiation/SUCCESS_METRICS.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Có cách đánh giá cải tiến mà không dùng fixture làm actual.
- **Related Business Objective:** BO-001;BO-002;BO-003;BO-004;BO-005;BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Điều kiện cần trước tuyên bố KPI có cơ sở.
- **Deferral Impact:** Tiếp tục assumption có nhãn nếu không có nguồn; không báo đã đạt target.
- **Dependencies:** [FR-004](#fr-004), [FR-028](#fr-028). **Parent Requirements:** [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Review định nghĩa/nguồn/mẫu số/cut-off; thực đo và kết luận chỉ ở pilot được phép.

<a id="tr-005"></a>
### TR-005 — Bàn giao demo và giới hạn vận hành

- **Classification / Status / Evidence:** NFR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn chạy/dừng/sao lưu/restore, vai trò demo, hỗ trợ, known issues và điều kiện triển khai; không công bố admin phá dữ liệu/secret hoặc tuyên bố production khi chỉ có mock.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Người nhận có thể tái lập và biết giới hạn demo.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần gói vận hành tối thiểu trước bàn giao core.
- **Deferral Impact:** Chạy được trên máy người soạn chưa đủ để nhận bàn giao.
- **Dependencies:** [FR-030](#fr-030), [NFR-006](#nfr-006), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Người đóng vai nhận chạy theo guide trên môi trường tách và ghi bằng chứng thật.

## TR — Yêu cầu chi tiết ở mức catalogue

<a id="br-001"></a>
### BR-001 — Cam kết đúng biến thể

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần thống nhất lời hứa theo SKU giữa quầy và kênh từ xa để không nhận quá lượng có thể bán; không coi hàng đang về hoặc chờ kiểm là có sẵn.
- **Source:** [INT-001/ans-001-05](interviews/INT-001.md#ans-001-05), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-001;SH-003;SH-004;SH-005;SH-006. **Business Value:** Bảo vệ lời hứa hàng, hỗ trợ BO-001; không cam kết tỷ lệ lỗi thực tế.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu nguyên tắc này có thể tạo hai lời hứa cho chiếc cuối.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** So kịch bản hai kênh cùng SKU cuối và hàng không đủ điều kiện.

<a id="br-002"></a>
### BR-002 — Thông tin mua được xác nhận

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần giữ đúng nội dung đã xác nhận và căn cứ thay đổi để hạn chế sai SKU, số lượng, địa chỉ và giá khi bàn giao.
- **Source:** [INT-003/ans-003-03](interviews/INT-003.md#ans-003-03), [PAIN_POINT_ANALYSIS/pp-002](PAIN_POINT_ANALYSIS.md#pp-002).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nguy cơ giao sai và công sửa; baseline 8% vẫn là giả định.
- **Related Business Objective:** BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai dữ liệu đầu vào lan sang kho, giao và tiền.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu phiếu trước/sau sửa và phân biệt lỗi gõ với khách đổi ý.

<a id="br-003"></a>
### BR-003 — Tiếp nhận và bàn giao liên tục

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi một ý định mua và trách nhiệm xử lý qua các kênh, kể cả chưa thành đơn, để không bỏ sót hoặc đếm lặp công việc.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Giảm hỏi lại, cung cấp tập đầu vào đo công có coverage.
- **Related Business Objective:** BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có tập yêu cầu và người chịu trách nhiệm sẽ mất việc khi đổi ca.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ca bàn giao có thiếu thông tin, nhắn lại và yêu cầu thất bại.

<a id="br-004"></a>
### BR-004 — Nghĩa vụ đơn giao tiền rõ ràng

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần phân biệt trạng thái đơn, giao nhận, yêu cầu hủy và nghĩa vụ thu/hoàn, dựa trên nguồn xác nhận và việc còn chờ.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [MTG-002](meetings/MTG-002.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-006. **Business Value:** Tránh thông báo hoàn tất hoặc tiền về sai, hỗ trợ BO-004.
- **Related Business Objective:** BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gộp nghĩa trạng thái có thể nhả kho hoặc thu/hoàn sai.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Đi qua hủy sau bàn giao, COD chưa về và nguồn báo giao khác phản ánh khách.

<a id="br-005"></a>
### BR-005 — Số quản trị đối chiếu được

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Owner và quản lý cần giải thích số bán, hủy, hoàn, giảm và tiền thực nhận theo nguồn/kỳ thống nhất trước khi ra quyết định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Báo cáo có thể kiểm lại, không nhầm dòng tiền với doanh thu quản trị.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dashboard nhanh nhưng sai có thể dẫn quyết định nhập/giảm giá không phù hợp.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Đối chiếu bộ số chuẩn độc lập có khác kỳ, hoàn một phần và phí COD.

<a id="br-006"></a>
### BR-006 — Liên kết khách có căn cứ

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần liên kết đúng giao dịch với hồ sơ đủ định danh và tôn trọng dữ liệu lần mua hiện tại, không tự gộp chỉ vì tên hoặc số dùng chung.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [PAIN_POINT_ANALYSIS/pp-006](PAIN_POINT_ANALYSIS.md#pp-006).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Giảm nhập lại và nhầm lịch sử/địa chỉ; chưa có tỷ lệ trùng actual.
- **Related Business Objective:** BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Gắn sai người có thể giao nhầm hoặc lộ lịch sử.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Rà số dùng chung, tên gần giống, địa chỉ mới và khách quầy ẩn danh.

<a id="br-007"></a>
### BR-007 — Ưu đãi nhất quán với lời hứa giá

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần áp dụng và giải thích cùng điều kiện giá/ưu đãi giữa các kênh, bảo toàn giá đã chốt và kiểm soát ngoại lệ giảm.
- **Source:** [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hạn chế hứa giảm ngoài thẩm quyền, hỗ trợ xác minh BO-007.
- **Related Business Objective:** BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cho tùy ý cộng mã ảnh hưởng tiền phải thu và xử lý hoàn.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** So bảng tổ hợp hợp lệ/không hợp lệ và phép tính độc lập theo policy sẽ chốt.

<a id="br-008"></a>
### BR-008 — Hậu mãi có kiểm nhận và lựa chọn

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần tiếp nhận cả yêu cầu đổi/trả bị từ chối, kiểm căn cứ hàng/đơn và lấy lựa chọn khách trước quyết định tác động kho/tiền.
- **Source:** [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [PAIN_POINT_ANALYSIS/pp-008](PAIN_POINT_ANALYSIS.md#pp-008).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Tránh hứa đổi khi hết size hoặc bán phần hàng trả chưa kiểm.
- **Related Business Objective:** BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ hậu mãi trong core để lại nghĩa vụ chưa có đường xử lý.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Theo một yêu cầu từ tiếp nhận tới kiểm, quyết định, kho/tiền và trường hợp hết size.

<a id="br-009"></a>
### BR-009 — Trách nhiệm và quyền rõ ràng

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần biết ai được đề nghị, duyệt và thực hiện thay đổi nhạy cảm, lưu căn cứ truy nguyên và công bố giới hạn khi kiêm nhiệm.
- **Source:** [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PAIN_POINT_ANALYSIS/pp-009](PAIN_POINT_ANALYSIS.md#pp-009).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Bảo vệ dữ liệu, tồn và tiền; owner kiêm Admin không là hai người độc lập.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu quyền/audit làm thay đổi nhạy cảm không kiểm soát.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Rà ma trận thao tác nhạy cảm và ca không có reviewer hợp lệ.

<a id="br-010"></a>
### BR-010 — Bổ sung hàng theo chứng từ và nhu cầu

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cửa hàng cần theo dõi nhận, lệch, kiểm kê và nhu cầu bổ sung theo SKU để quyết định nhập có căn cứ, phân biệt đang về với đã sẵn bán.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Giữ nguồn hình thành tồn và hỗ trợ quyết định mua; không cam kết dự báo tối ưu.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tin lượng sẵn bán nếu đầu vào kho không có căn cứ.
- **Deferral Impact:** Không thể tuyên bố core đáp ứng mục tiêu liên quan nếu bỏ hoàn toàn nhu cầu này.
- **Dependencies:** None. **Parent Requirements:** None.
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Lần từ lô nhận thiếu/lỗi tới biến động SKU và đề xuất nhập có ngưỡng.

<a id="shr-001"></a>
### SHR-001 — Thông tin đủ để hứa đúng SKU

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Bán hàng và kho cần đọc đúng mẫu/màu/size cùng lượng có thể cam kết, nhận cảnh báo chưa đủ/hết trước khi trả lời khách.
- **Source:** [INT-003/ans-003-05](interviews/INT-003.md#ans-003-05), [INT-004/ans-004-03](interviews/INT-004.md#ans-004-03), [SURVEY_RESULTS/svf-002](SURVEY_RESULTS.md#svf-002).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Nhân viên trả lời đúng biến thể còn có thể hứa, giảm xin lỗi sau nhận mua.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có thông tin đúng SKU thì không thể xác nhận mua an toàn.
- **Deferral Impact:** Dễ nhận trùng chiếc cuối hoặc hứa hàng đang về.
- **Dependencies:** None. **Parent Requirements:** [BR-001](#br-001), [BR-010](#br-010).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-002"></a>
### SHR-002 — Dữ liệu và trách nhiệm hiện hành

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Bán hàng và ORD cần biết dữ liệu khách đã xác nhận, bản sửa mới nhất và ai xử lý việc chờ khi tiếp nhận/bàn giao.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Người tiếp nhận dùng đúng bản dữ liệu và trách nhiệm, giảm hỏi lại/bỏ việc.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chuỗi tiếp nhận phải có một bản dữ liệu có thể tin trước giao kho/tiền.
- **Deferral Impact:** Người sau dùng giá hoặc địa chỉ cũ, không biết ai đang xử lý.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003), [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-003"></a>
### SHR-003 — Kết quả xử lý không gây hiểu nhầm

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** ORD, kho và khách cần phân biệt nhận yêu cầu với xử lý xong, biết nguồn trạng thái và đầu mối khi kết quả chưa rõ hoặc tranh lệch.
- **Source:** [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [INT-006/ans-006-11](interviews/INT-006.md#ans-006-11), [WORKSHOP_NOTES/wsd-002](WORKSHOP_NOTES.md#wsd-002).
- **Stakeholder:** SH-004;SH-005;SH-006. **Business Value:** Khách/ORD biết kết quả nào đã chắc và việc nào cần xác minh, tránh gửi/thu/hoàn lại.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ chưa rõ không được che bằng thông báo thành công.
- **Deferral Impact:** Khách tưởng đã hủy/đã trả trong khi nghĩa vụ vẫn còn.
- **Dependencies:** None. **Parent Requirements:** [BR-004](#br-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-004"></a>
### SHR-004 — Số liệu truy ngược theo kỳ và SKU

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Owner/quản lý cần xem số quản trị và các khoản đối soát với dòng nguồn, biết phần chờ/thiếu và căn cứ sản phẩm bán chạy hoặc cần nhập.
- **Source:** [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005. **Business Value:** Owner/quản lý giải thích được chênh số và nhu cầu nhập, giảm quyết định cảm tính.
- **Related Business Objective:** BO-005;BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Báo cáo core phải đối chiếu nguồn được trước khi sử dụng ra quyết định.
- **Deferral Impact:** Không phân biệt khác kỳ/khấu trừ với thiếu tiền hoặc sai số bán.
- **Dependencies:** None. **Parent Requirements:** [BR-005](#br-005), [BR-010](#br-010).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-005"></a>
### SHR-005 — Dùng lại dữ liệu khách có xác nhận

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Khách và nhân viên cần dùng lại dữ liệu đúng người cho lần mua hiện tại, có đường xử lý khi không chắc, không bắt đăng ký chỉ để nhân viên ghi đơn nhanh.
- **Source:** [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Khách được nhận diện đúng và không phải nhập lại dữ liệu đã xác nhận.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đánh đổi danh tính/quyền riêng tư để nhập đơn nhanh.
- **Deferral Impact:** Đơn và lịch sử gắn nhầm người hoặc giao địa chỉ cũ.
- **Dependencies:** None. **Parent Requirements:** [BR-006](#br-006).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-006"></a>
### SHR-006 — Giá tổng và điều kiện giải thích được

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Khách/bán hàng cần thấy tiền hàng, giảm, phí và tổng trước chốt, biết lý do mã không hợp lệ và cơ sở thay đổi được phép.
- **Source:** [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008).
- **Stakeholder:** SH-001;SH-003;SH-006. **Business Value:** Khách biết tổng cần trả; nhân viên giải thích ưu đãi thay vì tự đoán.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Xác nhận mua/thu tiền cần căn cứ tổng và điều kiện giảm có thể giải thích.
- **Deferral Impact:** Lời hứa giá khác nhau giữa nhân viên/kênh hoặc giảm vượt quyền.
- **Dependencies:** None. **Parent Requirements:** [BR-007](#br-007).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-007"></a>
### SHR-007 — Lựa chọn đổi trả thực hiện được

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Khách, kho và ORD cần biết điều kiện/kiểm nhận, lựa chọn có thể cung cấp khi hết size và tiến độ nghĩa vụ đổi/hoàn theo quyết định đủ quyền.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [INT-006/ans-006-09](interviews/INT-006.md#ans-006-09), [SURVEY_RESULTS/svf-010](SURVEY_RESULTS.md#svf-010).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Khách có phương án hậu mãi khả thi và kho/ORD không cam kết vượt điều kiện.
- **Related Business Objective:** BO-008;BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core tạo nghĩa vụ hậu mãi nên không được bỏ đường tiếp nhận/kiểm nhận.
- **Deferral Impact:** Hứa đổi size hết hoặc hàng trả chưa kiểm bị bán lại.
- **Dependencies:** None. **Parent Requirements:** [BR-008](#br-008).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-008"></a>
### SHR-008 — Phạm vi quyền và lịch sử thay đổi

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Quản lý/owner cần giao đúng quyền theo nhiệm vụ, theo dõi thao tác nhạy cảm và nhận biết trường hợp không đủ người duyệt; nhân viên biết việc nào bị dừng.
- **Source:** [INT-001/ans-001-07](interviews/INT-001.md#ans-001-07), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005;SH-009. **Business Value:** Quản lý giao đúng quyền và lần được người/căn cứ khi dữ liệu nhạy cảm thay đổi.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có người chịu trách nhiệm và điểm dừng thì core không an toàn.
- **Deferral Impact:** Sửa giá/tồn/hoàn trái quyền hoặc giả hai account là hai reviewer.
- **Dependencies:** None. **Parent Requirements:** [BR-009](#br-009).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="shr-009"></a>
### SHR-009 — Chuyển cách làm và đánh giá có căn cứ

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Quản lý/nhân viên cần tập tác vụ theo ca, có hỗ trợ/chỉ dẫn và biết cách thu nguồn đo trước khi đánh giá cải tiến; không dùng đóng vai thay actual.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-004;SH-005. **Business Value:** Nhân viên được chuẩn bị tác vụ; người đánh giá biết dữ liệu nào có thể đo cải tiến.
- **Related Business Objective:** BO-002;BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần kế hoạch tập tác vụ/đo đúng trước tuyên bố pilot core sẵn sàng.
- **Deferral Impact:** Người dùng chưa biết xử lý ngoại lệ hoặc dùng thời gian dựng cảnh làm actual.
- **Dependencies:** None. **Parent Requirements:** [BR-002](#br-002), [BR-003](#br-003), [BR-005](#br-005).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Walkthrough thường lệ/ngoại lệ với vai trò được nêu; chưa UAT thực thi.

<a id="fr-001"></a>
### FR-001 — Quản lý danh mục và biến thể

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-02](interviews/INT-004.md#ans-004-02).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Hỗ trợ BO-001;BO-002; Tránh tác động: Không xác định được đúng mặt hàng để bán/kiểm.
- **Related Business Objective:** BO-001;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** SKU là nền tảng của mọi lời hứa, kho và dòng đơn.
- **Deferral Impact:** Không xác định được đúng mặt hàng để bán/kiểm.
- **Dependencies:** None. **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà hai mẫu gần giống, SKU ngừng bán và bảng size khác mẫu.

<a id="fr-002"></a>
### FR-002 — Tra cứu và chọn hàng

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-01](interviews/INT-006.md#ans-006-01), [SURVEY_RESULTS/svf-003](SURVEY_RESULTS.md#svf-003).
- **Stakeholder:** SH-003;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có đường chọn biến thể đúng trong core.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách và nhân viên phải tìm/chọn được hàng trước mua.
- **Deferral Impact:** Không có đường chọn biến thể đúng trong core.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Tìm mẫu không có, lọc size hết và đọc guide theo mẫu.

<a id="fr-003"></a>
### FR-003 — Tra lượng có thể cam kết

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thông tin tồn đúng nghĩa là điều kiện hứa hàng.
- **Deferral Impact:** Hai kênh có thể hứa trên cùng lượng không còn khả dụng.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** So lượng vật lý, chờ kiểm, đã dành và lượng hứa được cùng SKU.

<a id="fr-004"></a>
### FR-004 — Ghi nhận yêu cầu mua đa kênh

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request.
- **Source:** [INT-001/ans-001-02](interviews/INT-001.md#ans-001-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được bỏ đầu vào thất bại hoặc đếm lặp để có KPI đẹp.
- **Deferral Impact:** Mất việc hoặc sai mẫu số; không thể đo lợi ích.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002).
- **Validation Approach — Planned:** So hỏi giá, thiếu thông tin, cùng ý định nhắn lại và thất bại trước tạo đơn.

<a id="fr-005"></a>
### FR-005 — Quản lý và liên kết hồ sơ khách

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung.
- **Source:** [INT-003/ans-003-08](interviews/INT-003.md#ans-003-08), [INT-006/ans-006-03](interviews/INT-006.md#ans-006-03).
- **Stakeholder:** SH-002;SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-006;BO-002;BO-009; Tránh tác động: Giao nhầm hoặc lộ lịch sử khách khác.
- **Related Business Objective:** BO-006;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Danh tính đúng quan trọng hơn giảm vài thao tác nhập.
- **Deferral Impact:** Giao nhầm hoặc lộ lịch sử khách khác.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Thử số dùng chung, tên gần giống và đổi địa chỉ có xác nhận.

<a id="fr-006"></a>
### FR-006 — Tạo đơn và giữ nội dung đã chốt

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới.
- **Source:** [INT-003/ans-003-09](interviews/INT-003.md#ans-003-09), [INT-005/ans-005-03](interviews/INT-005.md#ans-005-03), [WORKSHOP_NOTES/wsd-003](WORKSHOP_NOTES.md#wsd-003).
- **Stakeholder:** SH-003;SH-005;SH-006. **Business Value:** Hỗ trợ BO-002;BO-007; Tránh tác động: Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Related Business Objective:** BO-002;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải có dữ liệu đơn xác nhận được trước kho/tiền.
- **Deferral Impact:** Các bước sau dùng dữ liệu cũ hoặc giá thay đổi ngầm.
- **Dependencies:** [FR-001](#fr-001), [FR-004](#fr-004), [FR-005](#fr-005), [FR-017](#fr-017). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Đổi giá catalogue sau chốt, sửa địa chỉ trước/sau bàn giao và kiểm bản lưu.

<a id="fr-007"></a>
### FR-007 — Hàng đợi việc chờ và bàn giao

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý.
- **Source:** [INT-002/ans-002-02](interviews/INT-002.md#ans-002-02), [OBSERVATION_NOTES/obs-002](OBSERVATION_NOTES.md#obs-002).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-003;BO-004; Tránh tác động: Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Related Business Objective:** BO-003;BO-004.
- **Priority / Release Scope:** Should Have / Core.
- **Priority Rationale:** Giảm hỏi lại giữa ca, nhưng có thể dùng sổ bàn giao có người chịu trách nhiệm tạm thời.
- **Deferral Impact:** Tăng công bàn giao; workaround phải giữ nguồn request và người chịu trách nhiệm.
- **Dependencies:** [FR-004](#fr-004), [FR-014](#fr-014). **Parent Requirements:** [SHR-002](#shr-002).
- **Candidate IDs:** [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Đi qua thay người, việc chờ khách/kho/duyệt và chưa nhận bàn giao.

<a id="fr-008"></a>
### FR-008 — Quản lý giỏ theo biến thể

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đường mua website core cần tập hợp lựa chọn rõ ràng.
- **Deferral Impact:** Không có giỏ hoặc giữ hàng quá sớm khiến lời hứa sai.
- **Dependencies:** [FR-002](#fr-002), [FR-017](#fr-017). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017), [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Tăng/xóa số lượng, SKU ngừng bán và thay giá trước checkout.

<a id="fr-009"></a>
### FR-009 — Checkout xác nhận tổng và kết quả

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-10](interviews/INT-006.md#ans-006-10), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-002;BO-004; Tránh tác động: Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Related Business Objective:** BO-001;BO-002;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điểm xác nhận rõ cho luồng mua website.
- **Deferral Impact:** Khách không biết đã có đơn hay gửi lại tạo trùng.
- **Dependencies:** [FR-006](#fr-006), [FR-008](#fr-008), [FR-010](#fr-010), [FR-029](#fr-029), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-003](#shr-003), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Đủ/thiếu dữ liệu, tổng thay đổi, SKU hết và phản hồi bị mất.

<a id="fr-010"></a>
### FR-010 — Giữ và nhả cam kết SKU

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003), [WORKSHOP_NOTES/wsd-001](WORKSHOP_NOTES.md#wsd-001), [INT-005/ans-005-09](interviews/INT-005.md#ans-005-09).
- **Stakeholder:** SH-003;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001; Tránh tác động: Làm mất tính toàn vẹn tồn/cam kết.
- **Related Business Objective:** BO-001.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho hai lời hứa cùng chiếc cuối.
- **Deferral Impact:** Làm mất tính toàn vẹn tồn/cam kết.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025). **Parent Requirements:** [SHR-001](#shr-001).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau đặc tả kiểm SKU cuối đồng thời, hết giữ, retry và tiền đến muộn.

<a id="fr-011"></a>
### FR-011 — POS dùng chung nguồn nghiệp vụ

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-001](OBSERVATION_NOTES.md#obs-001).
- **Stakeholder:** SH-002;SH-003. **Business Value:** Hỗ trợ BO-001;BO-002;BO-003; Tránh tác động: Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Related Business Objective:** BO-001;BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quầy là một kênh thuộc core, phải chia sẻ cam kết tồn.
- **Deferral Impact:** Website đúng nhưng quầy vẫn bán trùng chiếc cuối.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012), [FR-030](#fr-030), [FR-018](#fr-018). **Parent Requirements:** [SHR-001](#shr-001), [SHR-002](#shr-002).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014).
- **Validation Approach — Planned:** Bán quầy thường lệ và tranh cùng SKU với yêu cầu từ xa.

<a id="fr-012"></a>
### FR-012 — Ghi nhận COD và thu tại quầy mô phỏng

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật.
- **Source:** [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-003;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: Báo đã thu sai hoặc bỏ công nợ COD.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phải biết nghĩa vụ tiền trước khi báo hoàn tất.
- **Deferral Impact:** Báo đã thu sai hoặc bỏ công nợ COD.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** COD giao D1/chuyển D3, tiền mặt quầy và bản xác nhận thu lặp.

<a id="fr-013"></a>
### FR-013 — Thanh toán online mô phỏng có nhánh chưa rõ

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-10](interviews/INT-005.md#ans-005-10), [SURVEY_RESULTS/svf-011](SURVEY_RESULTS.md#svf-011).
- **Stakeholder:** SH-005;SH-006;SH-008. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Online mock là đường tiền core bắt buộc, bao gồm kết quả chưa rõ.
- **Deferral Impact:** Thu/hoàn lặp hoặc cam kết hàng đã nhả.
- **Dependencies:** [FR-006](#fr-006), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Dự kiến sự kiện lặp/muộn, phản hồi mất, hết giữ rồi mới báo thu.

<a id="fr-014"></a>
### FR-014 — Xử lý và theo dõi tám trạng thái đơn

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-005/ans-005-01](interviews/INT-005.md#ans-005-01), [MTG-002](meetings/MTG-002.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-008; Tránh tác động: Các bước hiểu khác nhau và báo xong sai.
- **Related Business Objective:** BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể xử lý/theo dõi đơn nếu không có điều kiện trạng thái.
- **Deferral Impact:** Các bước hiểu khác nhau và báo xong sai.
- **Dependencies:** [FR-006](#fr-006), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013), [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Lập bảng chuyển hợp lệ/từ chối và lịch sử nguồn; chưa tự chốt transition matrix.

<a id="fr-015"></a>
### FR-015 — Yêu cầu hủy và xác minh kết quả

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004), [SURVEY_RESULTS/svf-009](SURVEY_RESULTS.md#svf-009), [INT-005/ans-005-06](interviews/INT-005.md#ans-005-06).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-004;BO-008; Tránh tác động: Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Related Business Objective:** BO-001;BO-004;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ nhánh hủy sẽ để nghĩa vụ hàng/tiền không kiểm soát.
- **Deferral Impact:** Nhả kho/hoàn khi hàng vẫn ngoài kho hoặc hủy chưa thành công.
- **Dependencies:** [FR-014](#fr-014), [FR-010](#fr-010), [FR-012](#fr-012). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Hủy trước/sau bàn giao, không chặn được và hàng quay về chờ kiểm.

<a id="fr-016"></a>
### FR-016 — Sửa đơn có kiểm soát tác động

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [INT-002/ans-002-05](interviews/INT-002.md#ans-002-05).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Hỗ trợ BO-002;BO-003;BO-009; Tránh tác động: Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần sửa lỗi mà không cấp quyền thay đổi mọi dữ liệu.
- **Deferral Impact:** Phiếu kho/giao dùng bản cũ hoặc giá bị thay trái quyền.
- **Dependencies:** [FR-006](#fr-006), [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Sửa lỗi gõ, đổi SKU sau chốt, hai người sửa và thiếu người duyệt.

<a id="fr-017"></a>
### FR-017 — Tính giá và voucher core giải thích được

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [OBSERVATION_NOTES/obs-005](OBSERVATION_NOTES.md#obs-005), [SURVEY_RESULTS/svf-008](SURVEY_RESULTS.md#svf-008), [INT-003/ans-003-06](interviews/INT-003.md#ans-003-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-002; Tránh tác động: Thu sai hoặc giảm ngoài thẩm quyền.
- **Related Business Objective:** BO-007;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Giá/tổng là điều kiện của xác nhận và tiền, không để cộng mã tùy ý.
- **Deferral Impact:** Thu sai hoặc giảm ngoài thẩm quyền.
- **Dependencies:** [FR-001](#fr-001), [FR-019](#fr-019). **Parent Requirements:** [SHR-006](#shr-006).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** 400k giảm 15% cap50k ra350k, mã30k ra370k; bổ sung biên theo policy.

<a id="fr-018"></a>
### FR-018 — Kiểm lượt dùng và khôi phục voucher

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Vượt quota hoặc hoàn lượt nhiều lần.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Bỏ kiểm lượt dùng làm ưu đãi không còn đúng điều kiện.
- **Deferral Impact:** Vượt quota hoặc hoàn lượt nhiều lần.
- **Dependencies:** [FR-017](#fr-017), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Quota còn1/hai yêu cầu, hủy chưa rõ và nhận kết quả lặp.

<a id="fr-019"></a>
### FR-019 — Quản trị promotion và coupon

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06), [MTG-003](meetings/MTG-003.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-007;BO-009; Tránh tác động: Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Động cơ tính giá cần cấu hình/nguồn điều kiện có quyền.
- **Deferral Impact:** Hardcode chương trình hoặc không biết ai thay điều kiện.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Ngừng mã, sửa ngày/giới hạn và đọc lại căn cứ đơn cũ.

<a id="fr-020"></a>
### FR-020 — Tiếp nhận và kiểm nhận đổi trả

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách.
- **Source:** [INT-004/ans-004-09](interviews/INT-004.md#ans-004-09), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [OBSERVATION_NOTES/obs-004](OBSERVATION_NOTES.md#obs-004).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core phát sinh hậu mãi phải có hồ sơ và chặn tác động sớm.
- **Deferral Impact:** Mất yêu cầu hoặc bán hàng lỗi/hoàn thiếu căn cứ.
- **Dependencies:** [FR-014](#fr-014), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Hàng chưa về, đạt/không đạt, bị từ chối, hết size muốn đổi.

<a id="fr-021"></a>
### FR-021 — Đổi size màu và xử lý chênh lệch

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng.
- **Source:** [REQUIREMENT_CONFLICT_RESOLUTION/cfx-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005), [WORKSHOP_NOTES/wsd-004](WORKSHOP_NOTES.md#wsd-004), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-005;SH-006. **Business Value:** Hỗ trợ BO-001;BO-008; Tránh tác động: Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Related Business Objective:** BO-001;BO-008.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Workflow đầy đủ có giá trị nhưng core có thể ghi quyết định kiểm soát thủ công.
- **Deferral Impact:** Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.
- **Dependencies:** [FR-020](#fr-020), [FR-010](#fr-010), [FR-022](#fr-022). **Parent Requirements:** [SHR-007](#shr-007).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Đổi cùng giá/chênh lệch, SKU hết sau kiểm và khách không chấp nhận thay thế.

<a id="fr-022"></a>
### FR-022 — Hoàn tiền mô phỏng theo quyết định

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng.
- **Source:** [INT-005/ans-005-07](interviews/INT-005.md#ans-005-07), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-005;SH-008. **Business Value:** Hỗ trợ BO-008;BO-009; Tránh tác động: Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Related Business Objective:** BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Nghĩa vụ hoàn trong core cần thực hiện/ghi kết quả có kiểm soát.
- **Deferral Impact:** Mất dấu khoản phải hoàn hoặc hoàn quá/lặp.
- **Dependencies:** [FR-020](#fr-020), [FR-012](#fr-012), [FR-030](#fr-030). **Parent Requirements:** [SHR-007](#shr-007), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-007](OPEN_QUESTIONS_LOG.md#oq-007), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Hoàn một phần/lặp/chưa rõ, không đủ quyền, số dư hoàn và kiêm nhiệm.

<a id="fr-023"></a>
### FR-023 — Nhận kho và tách hàng lệch lỗi

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch.
- **Source:** [INT-004/ans-004-01](interviews/INT-004.md#ans-004-01), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tồn core cần đầu vào đúng và có nguồn.
- **Deferral Impact:** Lượng 9 vật lý bị coi thành9 sẵn bán dù1 lỗi.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Phiếu10/thực9 gồm8 đạt1 lỗi1 thiếu, nhận lại cùng tham chiếu.

<a id="fr-024"></a>
### FR-024 — Kiểm kê và điều chỉnh có căn cứ

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn.
- **Source:** [INT-004/ans-004-06](interviews/INT-004.md#ans-004-06), [INT-004/ans-004-07](interviews/INT-004.md#ans-004-07), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-009; Tránh tác động: Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Related Business Objective:** BO-001;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần đường xử lý lệch core có kiểm soát.
- **Deferral Impact:** Sổ tồn không truy được nguyên nhân điều chỉnh.
- **Dependencies:** [FR-001](#fr-001), [FR-025](#fr-025), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010).
- **Validation Approach — Planned:** Lệch dương/âm, hàng cách ly, người duyệt vắng và sửa lặp.

<a id="fr-025"></a>
### FR-025 — Sổ biến động theo SKU và nguồn

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh.
- **Source:** [INT-004/ans-004-04](interviews/INT-004.md#ans-004-04), [INT-004/ans-004-10](interviews/INT-004.md#ans-004-10), [OBSERVATION_NOTES/obs-006](OBSERVATION_NOTES.md#obs-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-001;BO-004;BO-009; Tránh tác động: Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Đây là nguồn giải thích lượng, chưa chọn schema database.
- **Deferral Impact:** Không đối chiếu được lượng cam kết, nhận và điều chỉnh.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Lần chứng từ nhận/giữ/nhả/xuất/trả và tổng biến động từng SKU.

<a id="fr-026"></a>
### FR-026 — Đối soát thu hộ và giao dịch tiền

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp.
- **Source:** [INT-005/ans-005-08](interviews/INT-005.md#ans-005-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Tiền và giá trị hàng cần đối chiếu được trong core.
- **Deferral Impact:** COD khác kỳ bị coi thiếu tiền hoặc ghi trùng.
- **Dependencies:** [FR-012](#fr-012), [FR-022](#fr-022), [FR-028](#fr-028). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** 350k phải thu/trừ25k/chuyển325k D3 khác D1, hoàn khác kỳ.

<a id="fr-027"></a>
### FR-027 — Báo cáo quản trị cơ bản truy nguồn

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định.
- **Source:** [INT-001/ans-001-04](interviews/INT-001.md#ans-001-04), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần kiểm được đúng số trước làm dashboard đẹp.
- **Deferral Impact:** Không xác minh được BO-005 hoặc nghĩa vụ tiền.
- **Dependencies:** [FR-014](#fr-014), [FR-026](#fr-026). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Tổng độc lập có hủy, giảm, hoàn một phần/khác kỳ và dữ liệu thiếu.

<a id="fr-028"></a>
### FR-028 — Ghi nguồn và mốc sự kiện

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế.
- **Source:** [INT-002/ans-002-10](interviews/INT-002.md#ans-002-10), [INT-005/ans-005-04](interviews/INT-005.md#ans-005-04), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-004;SH-005. **Business Value:** Hỗ trợ BO-004;BO-005; Tránh tác động: KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Related Business Objective:** BO-004;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có nguồn/mốc riêng thì không đánh giá độ trễ đúng.
- **Deferral Impact:** KPI giả đạt do hai timestamp bị coi cùng nhau.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Ghi muộn, thiếu mốc, bổ sung nguồn và timezone/cut-off sẽ chốt.

<a id="fr-029"></a>
### FR-029 — Tài khoản và không gian khách

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-07](interviews/INT-006.md#ans-006-07).
- **Stakeholder:** SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Khách xem lịch sử không có kiểm soát sở hữu.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Quyền truy cập và lịch sử đúng người thuộc core website.
- **Deferral Impact:** Khách xem lịch sử không có kiểm soát sở hữu.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** KháchA không xem/sửa đơnB; đăng xuất, dữ liệu địa chỉ mới và ca quầy ẩn danh.

<a id="fr-030"></a>
### FR-030 — Quản lý nhân viên và tập quyền

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-002/ans-002-07](interviews/INT-002.md#ans-002-07), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Hỗ trợ BO-009; Tránh tác động: Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Phải có nguồn cấp/thu quyền cho các thao tác core.
- **Deferral Impact:** Không có căn cứ ai được sửa/duyệt và account đã nghỉ còn quyền.
- **Dependencies:** None. **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Cấp/thu quyền, đổi vai trò, kiêm nhiệm owner và thiếu reviewer.

<a id="fr-031"></a>
### FR-031 — Thông tin chính sách và thương hiệu

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-04](interviews/INT-006.md#ans-006-04).
- **Stakeholder:** SH-001;SH-002;SH-006. **Business Value:** Hỗ trợ BO-003;BO-008; Tránh tác động: Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Related Business Objective:** BO-003;BO-008.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Khách cần biết điều kiện và đầu mối trước quyết định.
- **Deferral Impact:** Hứa chính sách không có căn cứ hoặc khách không biết đường yêu cầu.
- **Dependencies:** None. **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-010](OPEN_QUESTIONS_LOG.md#oq-010), [OQ-013](OPEN_QUESTIONS_LOG.md#oq-013).
- **Validation Approach — Planned:** Đối chiếu trang chính sách với quyết định/BRL khi có, link liên hệ và nhãn mô phỏng.

<a id="fr-032"></a>
### FR-032 — Theo dõi tranh lệch giao nhận

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ.
- **Source:** [INT-005/ans-005-11](interviews/INT-005.md#ans-005-11), [INT-006/ans-006-08](interviews/INT-006.md#ans-006-08), [OBSERVATION_NOTES/obs-007](OBSERVATION_NOTES.md#obs-007).
- **Stakeholder:** SH-002;SH-005;SH-006;SH-007. **Business Value:** Hỗ trợ BO-004;BO-008;BO-009; Tránh tác động: Nghĩa vụ bị đóng chỉ dựa một phía.
- **Related Business Objective:** BO-004;BO-008;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể bỏ phản ánh bất đồng của khách khi core có giao hàng.
- **Deferral Impact:** Nghĩa vụ bị đóng chỉ dựa một phía.
- **Dependencies:** [FR-014](#fr-014), [FR-030](#fr-030). **Parent Requirements:** [SHR-003](#shr-003), [SHR-007](#shr-007).
- **Candidate IDs:** [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021). **Open Questions:** [OQ-020](OPEN_QUESTIONS_LOG.md#oq-020).
- **Validation Approach — Planned:** Nguồn giao và khách trái nhau, thiếu chứng cứ, kết luận/ngoại lệ.

<a id="fr-033"></a>
### FR-033 — Bộ sưu tập và quản trị media mở rộng

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-003;BO-009; Tránh tác động: Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Related Business Objective:** BO-003;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Có giá trị trưng bày, có thể dùng danh mục/ảnh core tạm thời.
- **Deferral Impact:** Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Bộ sưu tập có sản phẩm ngừng bán, media thiếu nguồn/quyền và thứ tự hiển thị.

<a id="fr-034"></a>
### FR-034 — Danh sách yêu thích

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-006. **Business Value:** Hỗ trợ BO-003;BO-006; Tránh tác động: Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Related Business Objective:** BO-003;BO-006.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không nằm trên đường xác nhận/giữ/thu core; giữ trong full scope.
- **Deferral Impact:** Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.
- **Dependencies:** [FR-002](#fr-002), [FR-029](#fr-029). **Parent Requirements:** [SHR-001](#shr-001), [SHR-005](#shr-005).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** None.
- **Validation Approach — Planned:** Lưu lại, xóa, hàng ngừng bán và không sinh giữ tồn.

<a id="fr-035"></a>
### FR-035 — Nhà cung cấp và đơn mua

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08).
- **Stakeholder:** SH-001;SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core nhận theo chứng từ nguồn; quản trị mua đầy đủ có thể nối sau.
- **Deferral Impact:** Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.
- **Dependencies:** [FR-023](#fr-023), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Một PO nhận nhiều đợt, nhận thiếu và đang về khác sẵn bán.

<a id="fr-036"></a>
### FR-036 — Cảnh báo tồn thấp theo SKU

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI.
- **Source:** [INT-004/ans-004-08](interviews/INT-004.md#ans-004-08), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004. **Business Value:** Hỗ trợ BO-001;BO-005; Tránh tác động: Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Related Business Objective:** BO-001;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Hỗ trợ nhập lại, nhưng core có thể xem lượng thủ công theo SKU.
- **Deferral Impact:** Tăng công rà kho; không loại khỏi phạm vi đầy đủ.
- **Dependencies:** [FR-003](#fr-003), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đúng ngưỡng, đã dành cao, hàng về chưa nhận và ngưỡng chưa cấu hình.

<a id="fr-037"></a>
### FR-037 — Dashboard quản trị mở rộng

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-001/ans-001-12](interviews/INT-001.md#ans-001-12).
- **Stakeholder:** SH-001;SH-002. **Business Value:** Hỗ trợ BO-005; Tránh tác động: Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Related Business Objective:** BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core ưu tiên đối chiếu đúng, rồi mới mở rộng lát cắt/biểu đồ.
- **Deferral Impact:** Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-003](#fr-003). **Parent Requirements:** [SHR-004](#shr-004).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008).
- **Validation Approach — Planned:** Đối chiếu mọi lát cắt/biểu đồ với cùng nguồn, hủy/hoàn và dữ liệu thiếu.

<a id="fr-038"></a>
### FR-038 — Review đã mua và kiểm duyệt

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt).
- **Stakeholder:** SH-002;SH-006;SH-009. **Business Value:** Hỗ trợ BO-006;BO-009; Tránh tác động: Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Won't Have (core) / Full scope after core.
- **Priority Rationale:** Không chặn hoàn tất giao dịch core; thuộc full scope bắt buộc.
- **Deferral Impact:** Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.
- **Dependencies:** [FR-014](#fr-014), [FR-029](#fr-029), [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-024](OPEN_QUESTIONS_LOG.md#oq-024).
- **Validation Approach — Planned:** Không mua/đã mua/đã trả, review lặp và ẩn/sửa theo quyền.

<a id="fr-039"></a>
### FR-039 — Thông báo theo sự kiện được chọn

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [INT-006/ans-006-05](interviews/INT-006.md#ans-006-05), [SURVEY_RESULTS/svf-005](SURVEY_RESULTS.md#svf-005).
- **Stakeholder:** SH-005;SH-006. **Business Value:** Hỗ trợ BO-004;BO-003; Tránh tác động: Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Related Business Objective:** BO-004;BO-003.
- **Priority / Release Scope:** Could Have / Conditional design.
- **Priority Rationale:** Trạng thái tra cứu core đã phục vụ kiểm kết quả; chủ động báo là ứng viên có điều kiện.
- **Deferral Impact:** Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.
- **Dependencies:** [FR-014](#fr-014), [FR-028](#fr-028), [FR-029](#fr-029). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-023](OPEN_QUESTIONS_LOG.md#oq-023).
- **Validation Approach — Planned:** Sự kiện lặp, địa chỉ/kênh không hợp lệ, consent và gửi thất bại.

<a id="fr-040"></a>
### FR-040 — Xuất số liệu Excel và CSV

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [INT-002/ans-002-08](interviews/INT-002.md#ans-002-08).
- **Stakeholder:** SH-001;SH-002;SH-005. **Business Value:** Hỗ trợ BO-005;BO-009; Tránh tác động: Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core xem/đối chiếu trên ứng dụng được; export đầy đủ nối sau.
- **Deferral Impact:** Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.
- **Dependencies:** [FR-027](#fr-027), [FR-030](#fr-030). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005), [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Xuất cùng bộ lọc/cut-off, mở file, tiếng Việt và chuỗi có ký tự công thức.

<a id="fr-041"></a>
### FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm.
- **Source:** [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [REQUIREMENT_CONFLICT_RESOLUTION/cfx-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004), [INT-001/ans-001-06](interviews/INT-001.md#ans-001-06).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-006. **Business Value:** Hoàn thiện yêu cầu cộng dồn của full scope mà không phá kiểm soát giá/hoàn core.
- **Related Business Objective:** BO-007;BO-009.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Core dùng một mã cấp đơn có bảng tương thích rõ; stacking đầy đủ được giữ và làm sau để chốt được thứ tự/cơ sở tính.
- **Deferral Impact:** Chỉ hoãn khỏi core, không bỏ yêu cầu marketing/cộng dồn trong prompt hoặc tuyên bố full scope hoàn thành trước khi có.
- **Dependencies:** [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019), [FR-022](#fr-022). **Parent Requirements:** [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Lập bảng tổ hợp hợp lệ/từ chối, thứ tự, quota cuối và hoàn một phần theo nhiều mức giảm sau khi policy được chốt.

<a id="nfr-001"></a>
### NFR-001 — Kiểm quyền server và sở hữu đối tượng

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Mọi API/thao tác nhạy cảm phải kiểm vai trò/quyền và phạm vi đối tượng ở server, gồm hành động bị từ chối; khách chỉ truy cập dữ liệu được phép, không dựa vào ẩn nút.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn thay đổi hoặc đọc dữ liệu vượt quyền và bảo vệ đơn thuộc khách khác.
- **Related Business Objective:** BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không có workaround cho kiểm soát quyền core.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Kiểm quyền âm cho từng nhóm hành động và truy đối tượng khác khách.

<a id="nfr-002"></a>
### NFR-002 — Audit thay đổi nhạy cảm

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Nhóm thao tác sửa đơn/giá, kho, voucher, đổi/trả/hoàn và phân quyền phải có actor, nguồn, trước/sau phù hợp, lý do/kết quả và lịch sử tra được; không chứa mật khẩu/token.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Truy nguyên thao tác và chứng minh phạm vi kiểm soát BO-009 bằng dấu vết phù hợp.
- **Related Business Objective:** BO-009;BO-002.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Thiếu audit thì không truy trách nhiệm hoặc đối chiếu quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006).
- **Validation Approach — Planned:** Rà audit của hành động thành công/bị từ chối theo policy, không sửa log qua quyền vận hành.

<a id="nfr-003"></a>
### NFR-003 — Toàn vẹn thay đổi nhiều thành phần

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Thay đổi liên quan đơn, cam kết tồn, quota và tiền mock phải có ranh giới nhất quán: hoàn tất đủ tác động hoặc không để cập nhật dở; xác định cơ chế bù nếu vượt một giao dịch nội bộ.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không để trạng thái nửa chừng làm lệch cam kết tồn, quota hoặc nghĩa vụ tiền.
- **Related Business Objective:** BO-001;BO-007;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không an toàn nếu chỉ ghi được nửa đơn/nửa tồn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001), [FR-030](#fr-030). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Sau thiết kế đưa lỗi tại từng bước và đối chiếu invariant/sổ nguồn.

<a id="nfr-004"></a>
### NFR-004 — Hiệu ứng một lần khi nhận lại

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Cùng một ý định thao tác/sự kiện có tham chiếu gốc không được tạo thêm đơn, giữ/nhả, thu/hoàn hoặc lượt dùng voucher khi gửi lại; kết quả chưa rõ phải có đường tra/xác minh.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không phát sinh thêm đơn/kho/thu/hoàn chỉ vì gửi lại cùng tham chiếu.
- **Related Business Objective:** BO-001;BO-004;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không chấp nhận nhân nghĩa vụ do retry.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Gửi lặp/đến sai thứ tự/mất phản hồi, kiểm tổng hiệu ứng và kết quả truy lại.

<a id="nfr-005"></a>
### NFR-005 — An toàn cam kết đồng thời

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Các cam kết đồng thời không được vượt lượng SKU/quota được phép hoặc đưa lượng sẵn bán âm; phải từ chối/xác minh kết quả thua tranh chấp theo policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Bảo toàn lượng hứa được và quota trong tranh chấp nhiều yêu cầu.
- **Related Business Objective:** BO-001;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Kiểm lại riêng lẻ không thay bảo toàn khi đồng thời.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002), [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015). **Open Questions:** [OQ-001](OPEN_QUESTIONS_LOG.md#oq-001), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Sau thiết kế chạy tranh SKU cuối/quota cuối với dữ liệu và kết quả độc lập.

<a id="nfr-006"></a>
### NFR-006 — Bảo vệ dữ liệu và thông tin đăng nhập

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Giới hạn dữ liệu theo mục đích/quyền, không công bố PII/secret thật; mật khẩu dùng thư viện băm phù hợp, secret qua cấu hình và log được lọc; chốt lưu giữ/xóa dữ liệu ở thiết kế.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-005](WORKSHOP_NOTES.md#wsd-005).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Hạn chế rò lịch sử khách và credential trong demo/vận hành được phép.
- **Related Business Objective:** BO-006;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Rò dữ liệu/credential làm core không đủ điều kiện demo công khai.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-030](#fr-030). **Parent Requirements:** [SHR-005](#shr-005), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007), [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010). **Open Questions:** [OQ-006](OPEN_QUESTIONS_LOG.md#oq-006), [OQ-018](OPEN_QUESTIONS_LOG.md#oq-018).
- **Validation Approach — Planned:** Review cấu hình/log và kiểm truy cập/đầu ra; không tự thiết kế thuật toán mật mã.

<a id="nfr-007"></a>
### NFR-007 — Validation và phản hồi dữ liệu

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Các trường/điều kiện nghiệp vụ phải được kiểm ở server và phản hồi client có thể hiểu; không chấp nhận dữ liệu sai qua API dù UI đã chặn, giữ nội dung người dùng khi sửa lỗi phù hợp.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Ngăn dữ liệu đầu vào sai đi vào nghiệp vụ dù bỏ qua kiểm tra UI.
- **Related Business Objective:** BO-002;BO-003;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Dữ liệu sai lan vào đơn/kho/tiền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004).
- **Validation Approach — Planned:** Gửi thiếu/sai kiểu/vượt miền/thay giá trái quyền trực tiếp và từ UI.

<a id="nfr-008"></a>
### NFR-008 — Responsive và accessibility cơ bản

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Luồng core dùng được trên desktop/tablet/mobile, có nhãn trường, focus/keyboard và lỗi/loading/empty rõ; không dùng màu làm tín hiệu duy nhất; tiêu chí chi tiết chốt Phase 7.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Nhân viên/khách thao tác được ở thiết bị và phương thức nhập phù hợp.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core không dùng được ở thiết bị chính hoặc gây thao tác nhầm.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Rà breakpoint, bàn phím, nhãn/lỗi và luồng chọn SKU/checkout theo thiết kế.

<a id="nfr-009"></a>
### NFR-009 — Phục hồi thao tác chưa rõ

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Khi mất kết nối hoặc nguồn mock chưa rõ, không báo thành công giả hay tự gửi lại tác động nhạy cảm; giữ tham chiếu và đường xác minh/tiếp tục an toàn, không cam kết bán offline.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [OBSERVATION_NOTES/obs-003](OBSERVATION_NOTES.md#obs-003).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Không biến mất kết nối thành hai lời hứa hoặc kết quả thu/hoàn giả.
- **Related Business Objective:** BO-001;BO-003;BO-004.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không được hứa hàng/tiền khi chưa biết kết quả.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-003](#shr-003).
- **Candidate IDs:** [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014), [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015), [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017). **Open Questions:** [OQ-014](OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](OPEN_QUESTIONS_LOG.md#oq-019).
- **Validation Approach — Planned:** Ngắt mạng trước/sau gửi, tải lại và tra kết quả đã có; kiểm không tăng hiệu ứng.

<a id="nfr-010"></a>
### NFR-010 — Ngân sách hiệu năng theo tải

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Phải xác định và đo ngưỡng phản hồi cho tra cứu, checkout và báo cáo dưới bộ tải/dataset/cấu hình tái lập; chỉ kết luận đạt khi percentile, warm-up và ngưỡng OQ-021 đã chốt, không lấy thao tác nhanh bằng mắt làm bằng chứng.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ kiểm tốc độ/khả năng phục vụ thay nhận xét nhanh bằng mắt.
- **Related Business Objective:** BO-003;BO-005.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Chưa đủ tiêu chí hiệu năng để qua gate; không phải cam kết p95 có sẵn.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-004](#shr-004).
- **Candidate IDs:** [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-021](OPEN_QUESTIONS_LOG.md#oq-021).
- **Validation Approach — Planned:** Lập workload và thu phân phối thời gian/mức lỗi, chưa gán milliseconds hoặc số người đồng thời.

<a id="nfr-011"></a>
### NFR-011 — Sao lưu và khôi phục kiểm chứng được

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Dữ liệu/cấu hình cần có quy trình sao lưu và khôi phục được thử trên môi trường tách, kiểm số lượng/liên kết/invariant; RPO/RTO, retention và dữ liệu cần bảo vệ chốt tại OQ-022.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có thể phục hồi dữ liệu và chứng minh giới hạn mất dữ liệu/thời gian.
- **Related Business Objective:** BO-001;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể tuyên bố sẵn sàng dữ liệu nếu chưa biết phục hồi.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Thử restore bản sao và đối chiếu toàn vẹn, ghi thời gian/mất dữ liệu thực đo ở phase triển khai.

<a id="nfr-012"></a>
### NFR-012 — Tiếng Việt và quy ước hiển thị

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Hiển thị/nhập tiếng Việt Unicode, tiền VNĐ và ngày giờ theo quy ước được đặc tả; tính tiền không mất độ chính xác do biểu diễn, làm tròn/thuế/phí chờ policy.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Cùng số tiền/thông tin Việt được hiểu và đối chiếu nhất quán giữa màn hình/kỳ.
- **Related Business Objective:** BO-002;BO-005;BO-007.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không thể giải thích cùng một tổng tiền/ngày theo hai cách.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-002](#shr-002), [SHR-006](#shr-006).
- **Candidate IDs:** [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011). **Open Questions:** [OQ-004](OPEN_QUESTIONS_LOG.md#oq-004), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011).
- **Validation Approach — Planned:** Đối chiếu số tiền, Unicode, timezone/cut-off và case làm tròn sau khi chốt.

<a id="nfr-013"></a>
### NFR-013 — Chạy lại môi trường và dữ liệu

- **Classification / Status / Evidence:** TR / Proposed / Simulated.
- **Description:** Ứng dụng phải chạy được theo hướng dẫn Windows/Docker Compose với cấu hình mẫu không secret; migration/seed có thể chạy theo quy trình an toàn, dùng database thật, không hardcode thay dữ liệu.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Người khác tái lập demo được, tránh dữ liệu hoặc cấu hình chỉ có trên máy soạn.
- **Related Business Objective:** BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Demo không tái lập được không đủ điều kiện bàn giao.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** None.
- **Validation Approach — Planned:** Từ môi trường sạch chạy setup/migration/seed, lặp theo hướng dẫn và lưu log thật.

<a id="nfr-014"></a>
### NFR-014 — Nguồn và quyền sử dụng asset

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Ảnh/media được đưa vào demo phải có nguồn và quyền sử dụng lưu trong credits, gắn đúng mặt hàng; không dùng ảnh không rõ quyền hoặc gán size guide như dữ liệu hãng đã xác nhận.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Có căn cứ công bố media và tránh mô tả sai size/mẫu trong dữ liệu học tập.
- **Related Business Objective:** BO-001;BO-002;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Không đủ điều kiện công bố media không có nguồn/quyền.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-001](#fr-001). **Parent Requirements:** [SHR-001](#shr-001), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Rà từng asset/credit và mapping mẫu; chưa tải/cấp quyền giả trong P02-05.

<a id="nfr-015"></a>
### NFR-015 — Nhất quán báo cáo và xuất

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Tổng báo cáo/export phải khớp dòng nguồn và cùng bộ lọc/cut-off theo định nghĩa; giữ dấu missing/pending thay zero, ngăn văn bản export bị chạy thành công thức ngoài ý muốn.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006).
- **Stakeholder:** SH-002;SH-009. **Business Value:** Các góc nhìn báo cáo và file xuất cho cùng một kết quả có thể kiểm lại.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Sai số hoặc mất nghĩa dữ liệu làm báo cáo core không kiểm được.
- **Deferral Impact:** Không được bỏ kiểm soát để core trông hoàn thành; tham số chưa rõ phải chốt trước gate.
- **Dependencies:** [FR-027](#fr-027). **Parent Requirements:** [SHR-004](#shr-004), [SHR-008](#shr-008).
- **Candidate IDs:** [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-005](OPEN_QUESTIONS_LOG.md#oq-005).
- **Validation Approach — Planned:** Đối chiếu fixture độc lập, file xuất và dữ liệu có ký tự công thức sau triển khai.

<a id="tr-001"></a>
### TR-001 — Chuẩn bị demo data và đối soát đầu kỳ

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Chuẩn bị bộ tổng hợp có ít nhất 60 sản phẩm / 8 danh mục / 200 SKU (kịch bản khoảng 240), 50 khách / 5 nhân viên / 300 đơn trong 6 tháng / 10 promotion, nhận/xuất/hủy/đổi và case biên; seed liên kết nhất quán và asset có quyền. Không coi bộ này là baseline vận hành.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-002;SH-004;SH-009. **Business Value:** Có tập demo tái lập cho phát triển/kiểm thử và portfolio.
- **Related Business Objective:** BO-001;BO-002;BO-005.
- **Priority / Release Scope:** Should Have / Full scope after core.
- **Priority Rationale:** Bộ đầy đủ phục vụ Phase 10; core có thể dùng fixture nhỏ hơn nhưng nhất quán.
- **Deferral Impact:** Chưa đủ số lượng/chất lượng để tuyên bố hoàn thành demo data toàn dự án.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-013](#nfr-013), [NFR-014](#nfr-014). **Parent Requirements:** [SHR-001](#shr-001), [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017).
- **Validation Approach — Planned:** Đếm thực tế và kiểm quan hệ/tiền/tồn/asset sau seed; không tạo dataset đó trong lượt này.

<a id="tr-002"></a>
### TR-002 — Hướng dẫn và tập tác vụ theo vai

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn và các bài tập ca thường lệ/ngoại lệ cho nhân viên, đổi người/chờ kết quả; chạy thử khi có ứng dụng và ghi Simulated UAT nếu AI đóng vai, không nhận là adoption khách thật.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [INT-003/ans-003-12](interviews/INT-003.md#ans-003-12), [WORKSHOP_NOTES/wks-003](WORKSHOP_NOTES.md#wks-003).
- **Stakeholder:** SH-002;SH-003;SH-004;SH-005. **Business Value:** Giảm chuyển cách làm thiếu chuẩn bị.
- **Related Business Objective:** BO-002;BO-003.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần điều kiện tập thao tác trước pilot core.
- **Deferral Impact:** Không được giả đã đào tạo/chấp nhận chỉ vì viết kế hoạch.
- **Dependencies:** [FR-006](#fr-006), [FR-011](#fr-011), [FR-014](#fr-014), [FR-020](#fr-020), [FR-030](#fr-030), [NFR-008](#nfr-008). **Parent Requirements:** [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015).
- **Validation Approach — Planned:** Sau triển khai theo tác vụ và lưu kết quả thực thi, lỗi và hỗ trợ còn thiếu.

<a id="tr-003"></a>
### TR-003 — Kế hoạch chuyển dữ liệu và chạy thử

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Lập danh sách làm sạch/ánh xạ dữ liệu, đối chiếu tồn đầu và nghĩa vụ đơn/tiền còn chờ, diễn tập cutover/rollback trong môi trường demo; không tự nhập Excel thật hoặc chuyển cửa hàng vận hành.
- **Source:** [INT-002/ans-002-12](interviews/INT-002.md#ans-002-12), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-004;SH-005;SH-009. **Business Value:** Tránh dữ liệu khởi đầu sai và mất nghĩa vụ khi đổi cách ghi.
- **Related Business Objective:** BO-001;BO-002;BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Core cần runbook/dry run trước nói sẵn sàng pilot.
- **Deferral Impact:** Không có đường quay lại hoặc không biết tồn/nghĩa vụ đầu kỳ.
- **Dependencies:** [FR-001](#fr-001), [FR-023](#fr-023), [FR-025](#fr-025), [FR-030](#fr-030), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016), [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-017](OPEN_QUESTIONS_LOG.md#oq-017), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Đối chiếu trước/sau nạp, dữ liệu lỗi, dừng/rollback và kiểm quyền khi diễn tập.

<a id="tr-004"></a>
### TR-004 — Thiết kế thu baseline và pilot

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Chuẩn bị định nghĩa valid request/lỗi, tập nguồn đầy đủ, mốc sự kiện độc lập, mẫu theo ca/kênh và tách công/chờ; giữ missing và coverage. Chỉ thu thực khi có cửa hàng/người/môi trường được phép; hiện chỉ mô phỏng.
- **Source:** [INT-003/ans-003-10](interviews/INT-003.md#ans-003-10), [WORKSHOP_NOTES/wsd-006](WORKSHOP_NOTES.md#wsd-006), [SUCCESS_METRICS](../01-project-initiation/SUCCESS_METRICS.md).
- **Stakeholder:** SH-001;SH-002;SH-003;SH-005. **Business Value:** Có cách đánh giá cải tiến mà không dùng fixture làm actual.
- **Related Business Objective:** BO-001;BO-002;BO-003;BO-004;BO-005;BO-006.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Điều kiện cần trước tuyên bố KPI có cơ sở.
- **Deferral Impact:** Tiếp tục assumption có nhãn nếu không có nguồn; không báo đã đạt target.
- **Dependencies:** [FR-004](#fr-004), [FR-028](#fr-028). **Parent Requirements:** [SHR-004](#shr-004), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001), [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011), [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012), [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013). **Open Questions:** [OQ-002](OPEN_QUESTIONS_LOG.md#oq-002), [OQ-008](OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](OPEN_QUESTIONS_LOG.md#oq-012).
- **Validation Approach — Planned:** Review định nghĩa/nguồn/mẫu số/cut-off; thực đo và kết luận chỉ ở pilot được phép.

<a id="tr-005"></a>
### TR-005 — Bàn giao demo và giới hạn vận hành

- **Classification / Status / Evidence:** TR / Needs clarification / Simulated.
- **Description:** Chuẩn bị hướng dẫn chạy/dừng/sao lưu/restore, vai trò demo, hỗ trợ, known issues và điều kiện triển khai; không công bố admin phá dữ liệu/secret hoặc tuyên bố production khi chỉ có mock.
- **Source:** [MASTER_PROMPT](../project-control/MASTER_PROMPT.txt), [PROJECT_SCOPE](../01-project-initiation/PROJECT_SCOPE.md).
- **Stakeholder:** SH-001;SH-002;SH-009. **Business Value:** Người nhận có thể tái lập và biết giới hạn demo.
- **Related Business Objective:** BO-005;BO-009.
- **Priority / Release Scope:** Must Have / Core.
- **Priority Rationale:** Cần gói vận hành tối thiểu trước bàn giao core.
- **Deferral Impact:** Chạy được trên máy người soạn chưa đủ để nhận bàn giao.
- **Dependencies:** [FR-030](#fr-030), [NFR-006](#nfr-006), [NFR-011](#nfr-011), [NFR-013](#nfr-013). **Parent Requirements:** [SHR-008](#shr-008), [SHR-009](#shr-009).
- **Candidate IDs:** [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016). **Open Questions:** [OQ-015](OPEN_QUESTIONS_LOG.md#oq-015), [OQ-022](OPEN_QUESTIONS_LOG.md#oq-022).
- **Validation Approach — Planned:** Người đóng vai nhận chạy theo guide trên môi trường tách và ghi bằng chứng thật.

## Ánh xạ ngược candidate → requirement

Bảng này chỉ truy xuất/phân rã, không khẳng định các yêu cầu đã Approved hoặc source độc lập.

| Candidate nguồn | Requirement liên quan |
|---|---|
| [CND-001](CANDIDATE_SOURCE_MAP.md#cnd-001) | [BR-002](#br-002), [BR-003](#br-003), [SHR-002](#shr-002), [FR-004](#fr-004), [FR-006](#fr-006), [FR-011](#fr-011), [TR-004](#tr-004) |
| [CND-002](CANDIDATE_SOURCE_MAP.md#cnd-002) | [BR-001](#br-001), [BR-008](#br-008), [SHR-001](#shr-001), [FR-003](#fr-003), [FR-008](#fr-008), [FR-009](#fr-009), [FR-010](#fr-010), [FR-011](#fr-011), [FR-021](#fr-021), [NFR-003](#nfr-003), [NFR-005](#nfr-005) |
| [CND-003](CANDIDATE_SOURCE_MAP.md#cnd-003) | [BR-003](#br-003), [SHR-002](#shr-002), [FR-007](#fr-007) |
| [CND-004](CANDIDATE_SOURCE_MAP.md#cnd-004) | [BR-002](#br-002), [BR-007](#br-007), [BR-009](#br-009), [SHR-002](#shr-002), [SHR-008](#shr-008), [FR-016](#fr-016), [NFR-002](#nfr-002), [NFR-007](#nfr-007) |
| [CND-005](CANDIDATE_SOURCE_MAP.md#cnd-005) | [BR-007](#br-007), [SHR-006](#shr-006), [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019), [FR-041](#fr-041), [NFR-005](#nfr-005) |
| [CND-006](CANDIDATE_SOURCE_MAP.md#cnd-006) | [BR-002](#br-002), [BR-007](#br-007), [SHR-002](#shr-002), [SHR-006](#shr-006), [FR-006](#fr-006), [FR-009](#fr-009), [FR-011](#fr-011), [FR-016](#fr-016), [FR-017](#fr-017), [FR-019](#fr-019), [FR-041](#fr-041), [NFR-012](#nfr-012) |
| [CND-007](CANDIDATE_SOURCE_MAP.md#cnd-007) | [BR-006](#br-006), [SHR-005](#shr-005), [FR-005](#fr-005), [FR-029](#fr-029), [FR-038](#fr-038), [NFR-006](#nfr-006) |
| [CND-008](CANDIDATE_SOURCE_MAP.md#cnd-008) | [BR-004](#br-004), [BR-005](#br-005), [BR-008](#br-008), [SHR-003](#shr-003), [FR-012](#fr-012), [FR-013](#fr-013), [FR-014](#fr-014), [FR-015](#fr-015), [FR-022](#fr-022), [FR-026](#fr-026) |
| [CND-009](CANDIDATE_SOURCE_MAP.md#cnd-009) | [BR-008](#br-008), [SHR-007](#shr-007), [FR-015](#fr-015), [FR-020](#fr-020), [FR-021](#fr-021), [FR-022](#fr-022), [FR-031](#fr-031) |
| [CND-010](CANDIDATE_SOURCE_MAP.md#cnd-010) | [BR-006](#br-006), [BR-009](#br-009), [SHR-005](#shr-005), [SHR-008](#shr-008), [FR-005](#fr-005), [FR-016](#fr-016), [FR-019](#fr-019), [FR-022](#fr-022), [FR-024](#fr-024), [FR-029](#fr-029), [FR-030](#fr-030), [FR-038](#fr-038), [FR-040](#fr-040), [NFR-001](#nfr-001), [NFR-002](#nfr-002), [NFR-006](#nfr-006) |
| [CND-011](CANDIDATE_SOURCE_MAP.md#cnd-011) | [BR-004](#br-004), [BR-005](#br-005), [SHR-003](#shr-003), [FR-014](#fr-014), [FR-025](#fr-025), [FR-028](#fr-028), [NFR-012](#nfr-012), [TR-004](#tr-004) |
| [CND-012](CANDIDATE_SOURCE_MAP.md#cnd-012) | [BR-003](#br-003), [SHR-009](#shr-009), [NFR-010](#nfr-010), [TR-004](#tr-004) |
| [CND-013](CANDIDATE_SOURCE_MAP.md#cnd-013) | [BR-005](#br-005), [SHR-004](#shr-004), [FR-026](#fr-026), [FR-027](#fr-027), [FR-037](#fr-037), [FR-040](#fr-040), [NFR-010](#nfr-010), [NFR-011](#nfr-011), [NFR-015](#nfr-015), [TR-004](#tr-004) |
| [CND-014](CANDIDATE_SOURCE_MAP.md#cnd-014) | [BR-001](#br-001), [FR-010](#fr-010), [NFR-009](#nfr-009) |
| [CND-015](CANDIDATE_SOURCE_MAP.md#cnd-015) | [BR-001](#br-001), [BR-004](#br-004), [BR-009](#br-009), [SHR-003](#shr-003), [FR-009](#fr-009), [FR-010](#fr-010), [FR-012](#fr-012), [FR-013](#fr-013), [FR-018](#fr-018), [FR-022](#fr-022), [FR-026](#fr-026), [FR-041](#fr-041), [NFR-003](#nfr-003), [NFR-004](#nfr-004), [NFR-005](#nfr-005), [NFR-009](#nfr-009) |
| [CND-016](CANDIDATE_SOURCE_MAP.md#cnd-016) | [BR-003](#br-003), [SHR-009](#shr-009), [NFR-008](#nfr-008), [NFR-013](#nfr-013), [TR-002](#tr-002), [TR-003](#tr-003), [TR-005](#tr-005) |
| [CND-017](CANDIDATE_SOURCE_MAP.md#cnd-017) | [BR-003](#br-003), [BR-004](#br-004), [SHR-003](#shr-003), [FR-004](#fr-004), [FR-006](#fr-006), [FR-008](#fr-008), [FR-009](#fr-009), [FR-013](#fr-013), [FR-014](#fr-014), [FR-015](#fr-015), [FR-031](#fr-031), [FR-039](#fr-039), [NFR-004](#nfr-004), [NFR-007](#nfr-007), [NFR-008](#nfr-008), [NFR-009](#nfr-009) |
| [CND-018](CANDIDATE_SOURCE_MAP.md#cnd-018) | [BR-002](#br-002), [SHR-001](#shr-001), [FR-001](#fr-001), [FR-002](#fr-002), [FR-008](#fr-008), [FR-033](#fr-033), [FR-034](#fr-034), [NFR-014](#nfr-014), [TR-001](#tr-001) |
| [CND-019](CANDIDATE_SOURCE_MAP.md#cnd-019) | [BR-001](#br-001), [BR-008](#br-008), [BR-009](#br-009), [BR-010](#br-010), [SHR-007](#shr-007), [SHR-008](#shr-008), [FR-001](#fr-001), [FR-003](#fr-003), [FR-010](#fr-010), [FR-020](#fr-020), [FR-021](#fr-021), [FR-023](#fr-023), [FR-024](#fr-024), [FR-025](#fr-025), [FR-035](#fr-035), [NFR-002](#nfr-002), [NFR-003](#nfr-003), [NFR-011](#nfr-011), [TR-001](#tr-001), [TR-003](#tr-003) |
| [CND-020](CANDIDATE_SOURCE_MAP.md#cnd-020) | [BR-005](#br-005), [BR-010](#br-010), [SHR-001](#shr-001), [SHR-004](#shr-004), [FR-035](#fr-035), [FR-036](#fr-036), [FR-037](#fr-037) |
| [CND-021](CANDIDATE_SOURCE_MAP.md#cnd-021) | [BR-004](#br-004), [BR-008](#br-008), [SHR-003](#shr-003), [SHR-007](#shr-007), [FR-032](#fr-032) |

## Giới hạn và bước refine

Giữ nguyên baseline/BO Phase 1 là giả định; fixture không chứng minh hiệu quả hoặc thống kê thị trường. TTL, permission/hạn mức, giá/đổi trả, nguồn đo và các tham số chất lượng còn OQ. Bộ catalogue không thay BRD/SRS/FRD, 30 BRL, 25 UC, 40 US/AC hoặc 100 TC ở các phần sau. Không tạo các ID đó trước khi có nội dung. Trước gate Phase 8 phải phân rã từng FR/NFR, xử lý mâu thuẫn/điểm thiếu và có tiêu chí kiểm được cho Must. Chưa triển khai/code ứng dụng.
