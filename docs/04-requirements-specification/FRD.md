# MODEVA — Functional Requirements Document

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-005 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 04.02 |
| Trạng thái | Draft/Proposed, mô phỏng phục vụ học tập; chưa baseline/phê duyệt/triển khai |

## Phương pháp, nguồn và giới hạn

**Mô phỏng phục vụ học tập**, chi tiết41 FR canonical từ [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [BRD](BRD.md), [MVP](MVP_SCOPE.md), [SRS](SRS.md) và15 quy trình. Tên/nội dung/priority/status/release/parent/source/OQ lấy CSV, không nhân FR cho đủ số. functional-details.json là phân tích dẫn xuất, pipeline sinh view; không stakeholder mới hoặc nguồn nghiên cứu độc lập.

Các actor dưới đây là người/tác nhân tham gia, **không là grant toàn bộ capability cho cả role**. Role & Permission Matrix của lượt này tách request/approve/execute/read/object-scope; Admin kỹ thuật không tự có quyền kinh doanh, System/payment/carrier mock không phải role thứ bảy. Policy/ủy quyền/ownership/version và phạm vi kênh phải được kiểm tại server. Guest xem/giỏ công khai không tự đọc đơn bằng ID; khi chưa có cơ chế chứng minh quyền/eligibility thì deny/chờ thiết kế.

Mỗi FR có input/precondition, luồng phân tích, output, ngoại lệ và tiêu chí positive/negative/boundary để thiết kế test sau này; **chưa cấp UC/US/AC/TC hoặc chạy test**. Dữ liệu C/R/U/D là hiệu ứng nghiệp vụ qua handler có kiểm soát, không cấp quyền SQL/sửa field tự do. C có thể ghi một intent/event/snapshot khi ca cần lưu, không buộc mọi lần xem tạo DB row. U thay đổi hiện hành qua đúng action/version, không đè lịch sử; D chỉ loại bỏ phần chưa giao dịch theo policy, không xóa lịch sử tiền/kho/đơn.

Data Dictionary/CRUD/permission chi tiết thuộc cùng bước 04.02, được bàn giao theo nhóm; đây là tên khái niệm logic, chưa physical table/API/schema enum. Toàn bộ41 FR gồm core31/after-core9/conditional1 vẫn giữ; source Status/24 OQ không tự thay bởi việc viết chi tiết. Mọi kiểm sản phẩm/UI/API/DB/UAT Not Run.

## Danh mục chức năng

| FR | Tên | Priority / release / Status |
|---|---|---|
| [FR-001](#fr-001) | Quản lý danh mục và biến thể | Must Have / Core / Needs clarification |
| [FR-002](#fr-002) | Tra cứu và chọn hàng | Must Have / Core / Needs clarification |
| [FR-003](#fr-003) | Tra lượng có thể cam kết | Must Have / Core / Needs clarification |
| [FR-004](#fr-004) | Ghi nhận yêu cầu mua đa kênh | Must Have / Core / Needs clarification |
| [FR-005](#fr-005) | Quản lý và liên kết hồ sơ khách | Must Have / Core / Needs clarification |
| [FR-006](#fr-006) | Tạo đơn và giữ nội dung đã chốt | Must Have / Core / Needs clarification |
| [FR-007](#fr-007) | Hàng đợi việc chờ và bàn giao | Should Have / Core / Needs clarification |
| [FR-008](#fr-008) | Quản lý giỏ theo biến thể | Must Have / Core / Needs clarification |
| [FR-009](#fr-009) | Checkout xác nhận tổng và kết quả | Must Have / Core / Needs clarification |
| [FR-010](#fr-010) | Giữ và nhả cam kết SKU | Must Have / Core / Needs clarification |
| [FR-011](#fr-011) | POS dùng chung nguồn nghiệp vụ | Must Have / Core / Needs clarification |
| [FR-012](#fr-012) | Ghi nhận COD và thu tại quầy mô phỏng | Must Have / Core / Needs clarification |
| [FR-013](#fr-013) | Thanh toán online mô phỏng có nhánh chưa rõ | Must Have / Core / Needs clarification |
| [FR-014](#fr-014) | Xử lý và theo dõi tám trạng thái đơn | Must Have / Core / Needs clarification |
| [FR-015](#fr-015) | Yêu cầu hủy và xác minh kết quả | Must Have / Core / Needs clarification |
| [FR-016](#fr-016) | Sửa đơn có kiểm soát tác động | Must Have / Core / Needs clarification |
| [FR-017](#fr-017) | Tính giá và voucher core giải thích được | Must Have / Core / Needs clarification |
| [FR-018](#fr-018) | Kiểm lượt dùng và khôi phục voucher | Must Have / Core / Needs clarification |
| [FR-019](#fr-019) | Quản trị promotion và coupon | Must Have / Core / Needs clarification |
| [FR-020](#fr-020) | Tiếp nhận và kiểm nhận đổi trả | Must Have / Core / Needs clarification |
| [FR-021](#fr-021) | Đổi size màu và xử lý chênh lệch | Should Have / Full scope after core / Needs clarification |
| [FR-022](#fr-022) | Hoàn tiền mô phỏng theo quyết định | Must Have / Core / Needs clarification |
| [FR-023](#fr-023) | Nhận kho và tách hàng lệch lỗi | Must Have / Core / Needs clarification |
| [FR-024](#fr-024) | Kiểm kê và điều chỉnh có căn cứ | Must Have / Core / Needs clarification |
| [FR-025](#fr-025) | Sổ biến động theo SKU và nguồn | Must Have / Core / Needs clarification |
| [FR-026](#fr-026) | Đối soát thu hộ và giao dịch tiền | Must Have / Core / Needs clarification |
| [FR-027](#fr-027) | Báo cáo quản trị cơ bản truy nguồn | Must Have / Core / Needs clarification |
| [FR-028](#fr-028) | Ghi nguồn và mốc sự kiện | Must Have / Core / Needs clarification |
| [FR-029](#fr-029) | Tài khoản và không gian khách | Must Have / Core / Needs clarification |
| [FR-030](#fr-030) | Quản lý nhân viên và tập quyền | Must Have / Core / Needs clarification |
| [FR-031](#fr-031) | Thông tin chính sách và thương hiệu | Must Have / Core / Needs clarification |
| [FR-032](#fr-032) | Theo dõi tranh lệch giao nhận | Must Have / Core / Needs clarification |
| [FR-033](#fr-033) | Bộ sưu tập và quản trị media mở rộng | Should Have / Full scope after core / Needs clarification |
| [FR-034](#fr-034) | Danh sách yêu thích | Won't Have (core) / Full scope after core / Proposed |
| [FR-035](#fr-035) | Nhà cung cấp và đơn mua | Should Have / Full scope after core / Needs clarification |
| [FR-036](#fr-036) | Cảnh báo tồn thấp theo SKU | Should Have / Full scope after core / Needs clarification |
| [FR-037](#fr-037) | Dashboard quản trị mở rộng | Should Have / Full scope after core / Needs clarification |
| [FR-038](#fr-038) | Review đã mua và kiểm duyệt | Won't Have (core) / Full scope after core / Needs clarification |
| [FR-039](#fr-039) | Thông báo theo sự kiện được chọn | Could Have / Conditional design / Needs clarification |
| [FR-040](#fr-040) | Xuất số liệu Excel và CSV | Should Have / Full scope after core / Needs clarification |
| [FR-041](#fr-041) | Cộng dồn ưu đãi trong phạm vi đầy đủ | Should Have / Full scope after core / Needs clarification |

<a id="fr-001"></a>
## FR-001 — Quản lý danh mục và biến thể

**Yêu cầu nguồn:** Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-004.md#ans-004-02](../02-requirement-elicitation/interviews/INT-004.md#ans-004-02). **Parent/BO:** SHR-001 / BO-001;BO-002.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-017.

**Actor tham gia:** Admin, Store Manager, Warehouse Staff. **Process:** [PROC-012](../03-business-process-analysis/processes/PROC-012.md).

**Input:** Thông tin danh mục/mẫu/SKU/màu/size/giá, ảnh/credit/size guide, action/bản/lý do.

**Preconditions:** Có quyền đúng loại field; chuẩn mã/nguồn nội dung đủ cho action, không form sửa tồn.

**Luồng xử lý phân tích:**

1. Đối chiếu mã và tổ hợp thực bán, chỉ nhận SKU có nguồn; bản đọc cũ phải tái kiểm lúc ghi.
2. Kiểm dữ liệu/giá/nguồn ảnh/bảng đo theo mẫu và quyền; không tự sinh mọi tổ hợp.
3. Lưu thay đổi hiện hành/audit; ngừng bán giữ lịch sử/đơn/R/hậu mãi và không đè snapshot cũ.

**Output / postconditions:** Catalogue hiện hành hoặc lỗi/chờ có lý do, nguồn/lịch sử truy được.

**Alternative / exception:**

- Mã trùng/normalization chưa rõ giữ kiểm, không tự gộp SKU đã có ledger.
- Ảnh thiếu quyền chặn công bố; ẩn ảnh vi phạm không bị bắt có ảnh mới trước mới được ẩn.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Thêm3 tổ hợp thực bán đen M/L,trắng M chỉ tạo3 SKU. |
| Negative | API giả quyền sửa giá/stock hoặc xóa SKU lịch sử không có effect. |
| Boundary / uncertain | Hai người thêm cùng mã chỉ một ghi hợp lệ; bản khác cần tra. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Category, Product, SKU, MediaAsset, SizeGuide, Audit; R: Category, Product, SKU, MediaAsset, SizeGuide, OrderLine, StockReservation; U: Category, Product, SKU, MediaAsset, SizeGuide; D: —.

<a id="fr-002"></a>
## FR-002 — Tra cứu và chọn hàng

**Yêu cầu nguồn:** Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-006.md#ans-006-01](../02-requirement-elicitation/interviews/INT-006.md#ans-006-01); [SURVEY_RESULTS.md#svf-003](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-003); [SURVEY_RESULTS.md#svf-004](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-004); [SURVEY_RESULTS.md#svf-007](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-007). **Parent/BO:** SHR-001 / BO-001;BO-002;BO-003.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-017.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. **Process:** [PROC-002](../03-business-process-analysis/processes/PROC-002.md).

**Input:** Từ khóa/bộ lọc giá-size-màu-danh mục/sắp xếp/trang và SKU chọn.

**Preconditions:** Chỉ dữ liệu được công bố và giá/availability đúng mức quyền.

**Luồng xử lý phân tích:**

1. Kiểm bộ lọc và phạm vi hiển thị, truy nguồn phân trang.
2. Trả danh mục/trang chủ/kết quả/chi tiết có ảnh-size guide đúng mẫu; thứ tự/bộ lọc nhất quán.
3. Cho chọn đúng biến thể và nêu khả năng còn thay đổi, không cam kết tồn từ thao tác xem.

**Output / postconditions:** Danh sách/chi tiết hoặc empty/loading/error rõ, chưa R/quota/đơn.

**Alternative / exception:**

- Query lỗi không giả kết quả rỗng/available0.
- Mẫu ngừng bán/ảnh không đạt quyền không được lộ bản nội bộ qua URL đoán.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Lọc áo đen M trả đúng tổ hợp công bố. |
| Negative | Bộ lọc sai hoặc yêu cầu field nội bộ không làm lộ dữ liệu. |
| Boundary / uncertain | Trang cuối/tập rỗng được xác minh khác lỗi truy vấn. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: —; R: Category, Product, SKU, MediaAsset, SizeGuide, Collection, Review; U: —; D: —.

<a id="fr-003"></a>
## FR-003 — Tra lượng có thể cam kết

**Yêu cầu nguồn:** Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng.

**Source:** [interviews/INT-004.md#ans-004-04](../02-requirement-elicitation/interviews/INT-004.md#ans-004-04); [OBSERVATION_NOTES.md#obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003). **Parent/BO:** SHR-001 / BO-001.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-001;OQ-010.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. **Process:** [PROC-002](../03-business-process-analysis/processes/PROC-002.md), [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** SKU/lượng/kênh và actor, nguồn lượng hiện hành.

**Preconditions:** Có định nghĩa Q/R/A/H/I; Customer/Guest chỉ mức availability công khai theo thiết kế.

**Luồng xử lý phân tích:**

1. Tra SKU/nguồn lượng và phần dành/cách ly/đang về đúng loại.
2. Chiếu dữ liệu phù hợp quyền, không đưa thông tin vận hành/đơn khác cho khách.
3. Nêu kết quả tra chưa là giữ; cam kết cần kiểm lại tại lúc ghi.

**Output / postconditions:** Lượng/availability có nghĩa rõ hoặc chưa rõ có nguồn, không tạo R.

**Alternative / exception:**

- Nguồn thiếu/lệch giữ trạng thái cần xác minh, không gán0 như số chắc.
- Không tính hàng I/H vào A hoặc tổng cấp mẫu thay SKU.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Q2/R1/H1/I3 cho A1 khi nguồn rõ. |
| Negative | Guest không đọc danh sách reservation/đơn nội bộ. |
| Boundary / uncertain | Sau tra A1, ca khác đã chốt thì query cũ không bảo đảm mua được. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: —; R: SKU, StockBalance, StockReservation, Receipt, PurchaseOrder; U: —; D: —.

<a id="fr-004"></a>
## FR-004 — Ghi nhận yêu cầu mua đa kênh

**Yêu cầu nguồn:** Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request.

**Source:** [interviews/INT-001.md#ans-001-02](../02-requirement-elicitation/interviews/INT-001.md#ans-001-02); [OBSERVATION_NOTES.md#obs-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002). **Parent/BO:** SHR-002 / BO-001;BO-002;BO-003.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-002.

**Actor tham gia:** Store Manager, Sales Staff. **Process:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Yêu cầu quầy/social, nội dung đủ/thiếu, nguồn/kênh và ý định gốc.

**Preconditions:** Actor được nhận việc, định nghĩa valid request giữ OQ-002.

**Luồng xử lý phân tích:**

1. Ghi nguồn và thông tin đã nhận, kiểm liên kết cùng ý định/tham chiếu trước tạo mới.
2. Ghi nội dung thiếu/người phụ trách/việc tiếp và xác nhận cần thiết.
3. Liên kết khi tạo đơn hoặc ghi không thành/lý do; giữ dấu vết để bàn giao và đo coverage.

**Output / postconditions:** Request có kết quả/việc/người, kể cả chưa thành đơn.

**Alternative / exception:**

- Số liên hệ chung không tự gộp hai người/ý định.
- Retry cùng việc đọc gốc; key trùng khác nội dung giữ kiểm.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Request thiếu địa chỉ vẫn được tiếp nhận với việc cần bổ sung. |
| Negative | Không có quyền nhận việc không tự tạo/sửa request người khác. |
| Boundary / uncertain | Nhiều tin nhắn cùng ý định không mặc định nhiều valid request. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: PurchaseRequest, WorkItem, Audit; R: PurchaseRequest, WorkItem, CustomerProfile, Order; U: PurchaseRequest, WorkItem; D: —.

<a id="fr-005"></a>
## FR-005 — Quản lý và liên kết hồ sơ khách

**Yêu cầu nguồn:** Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung.

**Source:** [interviews/INT-003.md#ans-003-08](../02-requirement-elicitation/interviews/INT-003.md#ans-003-08); [interviews/INT-006.md#ans-006-03](../02-requirement-elicitation/interviews/INT-006.md#ans-006-03). **Parent/BO:** SHR-005 / BO-006;BO-002;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-018.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Customer. **Process:** [PROC-001](../03-business-process-analysis/processes/PROC-001.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md).

**Input:** Hồ sơ/địa chỉ hiện tại, bằng chứng liên kết và đối tượng/bản.

**Preconditions:** Có quyền field/object, không Guest xem hồ sơ chỉ bằng số liên hệ.

**Luồng xử lý phân tích:**

1. Tra hồ sơ đúng phạm vi và xác minh căn cứ liên kết.
2. Ghi/tái xác nhận dữ liệu lần mua hiện tại theo actor; lịch sử/snapshot cũ giữ nguyên.
3. Lưu liên kết có nguồn hoặc giữ ẩn danh/chưa chắc để người đủ quyền xử lý.

**Output / postconditions:** Profile hiện hành và liên kết có căn cứ, không auto-merge.

**Alternative / exception:**

- Tên/số dùng chung giữ riêng khi chưa đủ căn cứ.
- Yêu cầu xóa/retention dữ liệu chưa policy không hard-delete lịch sử giao dịch.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Khách sửa địa chỉ lần này không đổi địa chỉ đơn cũ. |
| Negative | Customer đổi ID không đọc/sửa profile người khác. |
| Boundary / uncertain | Ca quầy ẩn danh vẫn có đơn kiểm soát, không bịa định danh. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: CustomerProfile, AddressSnapshot, Audit; R: CustomerProfile, AddressSnapshot, UserAccount, Order; U: CustomerProfile; D: —.

<a id="fr-006"></a>
## FR-006 — Tạo đơn và giữ nội dung đã chốt

**Yêu cầu nguồn:** Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới.

**Source:** [interviews/INT-003.md#ans-003-09](../02-requirement-elicitation/interviews/INT-003.md#ans-003-09); [interviews/INT-005.md#ans-005-03](../02-requirement-elicitation/interviews/INT-005.md#ans-005-03); [WORKSHOP_NOTES.md#wsd-003](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-003). **Parent/BO:** SHR-002;SHR-006 / BO-002;BO-007.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-002;OQ-003;OQ-004.

**Actor tham gia:** Store Manager, Sales Staff, Customer, Guest, System. **Process:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** SKU/lượng/nội dung mua/tổng/consent/bản/request và ý định gốc.

**Preconditions:** Đủ dữ liệu cho hình thức nhận, Guest/ownership theo thiết kế; giá/SKU/quota phải hợp lệ lúc ghi.

**Luồng xử lý phân tích:**

1. Tra cùng ý định; dựng snapshot SKU/giá/giảm/phí/địa chỉ từ nguồn có quyền, không tin tổng client.
2. Tái kiểm bản/consent và cam kết chung với SKU/quota/nguồn đơn trong ranh giới nhất quán.
3. Trả tham chiếu và kết quả biết được; giữ nghĩa vụ tiền/giao riêng và audit.

**Output / postconditions:** Một đơn/snapshot hợp lệ hoặc từ chối/chưa rõ; không thêm effect do retry.

**Alternative / exception:**

- Thiếu hàng/quota/bản đổi không báo đơn chắc thành công.
- Timeout sau ghi giữ nguồn để tra, không tự tạo lại hoặc coi rollback.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Đơn chốt450k giữ450k dù catalogue sau đổi470k. |
| Negative | Client đổi giá/owner/quyền hoặc lượng âm bị chặn ở server. |
| Boundary / uncertain | Hai kênh tranh SKU/quota cuối chỉ cam kết hợp lệ thắng. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Order, OrderLine, AddressSnapshot, PriceDecision, StockReservation, VoucherUsage, Audit; R: PurchaseRequest, Cart, SKU, StockBalance, Promotion, CustomerProfile, Order; U: PurchaseRequest, StockBalance, VoucherUsage; D: —.

<a id="fr-007"></a>
## FR-007 — Hàng đợi việc chờ và bàn giao

**Yêu cầu nguồn:** Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý.

**Source:** [interviews/INT-002.md#ans-002-02](../02-requirement-elicitation/interviews/INT-002.md#ans-002-02); [OBSERVATION_NOTES.md#obs-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002). **Parent/BO:** SHR-002 / BO-003;BO-004.

**Priority / release / Status:** Should Have / Core / Needs clarification. **OQ trực tiếp:** OQ-003;OQ-006.

**Actor tham gia:** Store Manager, Sales Staff, Warehouse Staff. **Process:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Người phụ trách hiện hành, loại việc chờ/lý do, nguồn/bản và người nhận.

**Preconditions:** Được xem/giao/nhận loại việc trong phạm vi, không quyền duyệt tiền từ quyền queue.

**Luồng xử lý phân tích:**

1. Lọc việc theo actor/phân công và nguồn, phân biệt người tạo với người đang xử lý.
2. Giao/nhận theo bản và quyền, ghi thiếu gì/bước tiếp/lịch sử.
3. Cho tiếp tục cùng request/đơn khi đủ điều kiện, không đóng nghĩa vụ chỉ vì đổi ca.

**Output / postconditions:** Queue/bàn giao truy được, chưa tự đổi state đơn.

**Alternative / exception:**

- Không có reviewer hợp lệ giữ chờ và giới hạn, không mượn account.
- FR-007 Should/Core có thể giản lược queue bằng bàn giao kiểm soát, không giả đã có phần mềm.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Đổi ca khi chờ kho vẫn có người nhận và tham chiếu. |
| Negative | Sales chỉ thấy phần việc được giao, không tất cả hồ sơ nhạy cảm. |
| Boundary / uncertain | Hai người nhận cùng bản phải có kết quả xung đột/tra, không ghi đè mù. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: WorkItem, Audit; R: WorkItem, PurchaseRequest, Order, Shipment; U: WorkItem; D: —.

<a id="fr-008"></a>
## FR-008 — Quản lý giỏ theo biến thể

**Yêu cầu nguồn:** Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001). **Parent/BO:** SHR-001;SHR-006 / BO-001;BO-002;BO-003.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-001;OQ-004.

**Actor tham gia:** Customer, Guest. **Process:** [PROC-003](../03-business-process-analysis/processes/PROC-003.md).

**Input:** SKU/lượng và ngữ cảnh giỏ riêng của khách/phiên.

**Preconditions:** Object-scope giỏ hợp lệ; nguồn giá/điều kiện xác minh tại checkout.

**Luồng xử lý phân tích:**

1. Kiểm SKU/lượng và cho thêm/đổi/xóa dòng giỏ theo quyền phiên/tài khoản.
2. Tính tổng dự kiến từ nguồn hiện hành, chỉ rõ chưa cam kết hàng/giá.
3. Giữ nội dung nhập an toàn và chuyển nội dung cần xác nhận sang checkout, không tạo R/quota.

**Output / postconditions:** Giỏ cập nhật hoặc lỗi/nguồn chưa rõ, chưa đơn/thu.

**Alternative / exception:**

- SKU ngừng bán/lượng sai không âm thầm đổi món.
- Guest không truy giỏ của phiên khác; việc lưu/merge giỏ khi đăng nhập cần policy OQ-014/018.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Thêm M1 rồi đổi M2 chỉ đổi giỏ, không reservation. |
| Negative | Bỏ UI validation gửi lượng0/âm không tạo dòng sai. |
| Boundary / uncertain | Query giá lỗi khác giỏ rỗng; xóa dòng chưa giao dịch không xóa đơn cũ. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Cart; R: Cart, SKU, PriceDecision, Promotion; U: Cart; D: Cart.

<a id="fr-009"></a>
## FR-009 — Checkout xác nhận tổng và kết quả

**Yêu cầu nguồn:** Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-006.md#ans-006-10](../02-requirement-elicitation/interviews/INT-006.md#ans-006-10); [WORKSHOP_NOTES.md#wsd-001](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-001). **Parent/BO:** SHR-001;SHR-003;SHR-006 / BO-001;BO-002;BO-004.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-001;OQ-004;OQ-014.

**Actor tham gia:** Customer, Guest, Sales Staff, Store Manager, System. **Process:** [PROC-003](../03-business-process-analysis/processes/PROC-003.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-005](../03-business-process-analysis/processes/PROC-005.md).

**Input:** Nội dung giỏ/request, nhận-giao, phương thức tiền, tổng/consent và tham chiếu.

**Preconditions:** Có quyền/định danh theo hình thức; Guest checkout là conditional policy chưa tự mở truy đơn.

**Luồng xử lý phân tích:**

1. Đọc lại SKU/giá/giảm/phí/địa chỉ và nêu tổng cuối cùng trước xác nhận.
2. Kiểm dữ liệu/consent/bản và gửi chốt qua FR-006/010/018, không coi giỏ đã giữ.
3. Trả đơn/tham chiếu hoặc unknown có đường tra; tiền xử lý theo 005 riêng.

**Output / postconditions:** Checkout có kết quả biết được và snapshot đúng bản, chưa tự chứng minh đã thu.

**Alternative / exception:**

- Bản giá/thông tin đổi phải hỏi consent mới, không áp im lặng.
- Mất phản hồi sau gửi chốt tra cùng ý định, không nhấn lại tạo đơn mới.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Thông tin hợp lệ dẫn một đơn và nguồn tiền phù hợp. |
| Negative | Tổng client/số điện thoại đoán được không tạo quyền đối tượng. |
| Boundary / uncertain | SKU/lượt vừa hết lúc chốt cần phương án, không success giả. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Order, OrderLine, AddressSnapshot, PriceDecision, StockReservation, Payment, VoucherUsage, Audit; R: Cart, PurchaseRequest, SKU, StockBalance, Promotion, Order; U: PurchaseRequest, StockBalance, VoucherUsage; D: —.

<a id="fr-010"></a>
## FR-010 — Giữ và nhả cam kết SKU

**Yêu cầu nguồn:** Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về.

**Source:** [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001); [OBSERVATION_NOTES.md#obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003); [WORKSHOP_NOTES.md#wsd-001](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-001); [interviews/INT-005.md#ans-005-09](../02-requirement-elicitation/interviews/INT-005.md#ans-005-09). **Parent/BO:** SHR-001 / BO-001.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-001;OQ-014;OQ-019.

**Actor tham gia:** System, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. **Process:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Đơn/dòng/bản/ý định, SKU/lượng và căn cứ dành/nhả.

**Preconditions:** Có quyền tác vụ; trạng thái bàn giao/money/TTL theo policy, không sửa stock trực tiếp.

**Luồng xử lý phân tích:**

1. Tra tác động gốc và đúng loại lượng/phần giữ còn hiệu lực.
2. Tại điểm chốt kiểm và dành chung hoặc nhả đúng R chưa xuất có căn cứ với journal một lần.
3. Trả kết quả rõ hoặc giữ đường tra; xuất/nhận lại là loại tác động khác.

**Output / postconditions:** Reservation/biến động có nguồn; không A âm/tăng Q vì nhả.

**Alternative / exception:**

- Đã xuất hoặc bàn giao bất định không nhả mù.
- TTL chưa chốt không tự chạy job nhả theo số phút tự đặt.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Q1/R0/A1 dành1 thành1/1/0; nhả trước xuất thành1/0/1. |
| Negative | Không dành I/H hoặc biến query thành reservation. |
| Boundary / uncertain | Replay/late result không thêm R hoặc nhả đã kết thúc lần hai. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: StockReservation, StockMovement, Audit; R: Order, OrderLine, SKU, StockBalance, StockReservation, Shipment, Cancellation; U: StockReservation, StockBalance; D: —.

<a id="fr-011"></a>
## FR-011 — POS dùng chung nguồn nghiệp vụ

**Yêu cầu nguồn:** Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [OBSERVATION_NOTES.md#obs-001](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001). **Parent/BO:** SHR-001;SHR-002 / BO-001;BO-002;BO-003.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-001;OQ-014.

**Actor tham gia:** Store Manager, Sales Staff, System. **Process:** [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** SKU/lượng/tổng/consent, dữ liệu khách tối thiểu hoặc ẩn danh, phương thức thu mock.

**Preconditions:** Cùng nguồn đơn/giá/quota/tồn với web; nhân viên có quyền ca/quầy, không sổ offline riêng.

**Luồng xử lý phân tích:**

1. Ghi request/chọn đúng SKU và tổng từ nguồn, xác nhận với khách; ca thường lệ không duyệt nhiều tầng.
2. Chốt đơn/SKU/quota/snapshot chung, ghi nguồn thu qua 005 và tái kiểm quyền/bản/hủy trước giao.
3. Đối chiếu giao quầy thực và ghi xuất/kết thúc giữ một lần; trả phiếu mô phỏng/việc còn cho report.

**Output / postconditions:** Đơn quầy có nguồn hoặc pending rõ, không ép vận đơn/khách tạo account.

**Alternative / exception:**

- Cash nhận300k/trả50k cho đơn250k chỉ áp250k.
- Giao/money/ghi bất định giữ việc tra, không thu/đưa hàng thêm hoặc nhả phần có thể đã xuất.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Ca áo đen M250k khép luồng cùng journal chung. |
| Negative | Quầy không được ưu tiên tranh chiếc cuối hoặc sửa giá ngoài quyền. |
| Boundary / uncertain | Mất mạng trước chốt chưa hứa bán; sau gửi chốt tra gốc, không retry mù. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: PurchaseRequest, Order, OrderLine, PriceDecision, StockReservation, Payment, StockMovement, WorkItem, Audit; R: SKU, StockBalance, Promotion, Coupon, Order, Payment; U: PurchaseRequest, StockReservation, StockBalance, VoucherUsage, WorkItem; D: —.

<a id="fr-012"></a>
## FR-012 — Ghi nhận COD và thu tại quầy mô phỏng

**Yêu cầu nguồn:** Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật.

**Source:** [interviews/INT-005.md#ans-005-04](../02-requirement-elicitation/interviews/INT-005.md#ans-005-04); [OBSERVATION_NOTES.md#obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-003;SHR-004 / BO-004;BO-005.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-005;OQ-019.

**Actor tham gia:** Store Manager, Sales Staff, System, Carrier mock. **Process:** [PROC-005](../03-business-process-analysis/processes/PROC-005.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Phương thức/nghĩa vụ COD hoặc cash, chứng từ xác nhận thu/đổi tiền/lần settlement.

**Preconditions:** Nguồn xác nhận đủ tin theo policy, actor đủ quyền ghi; không tiền thật.

**Luồng xử lý phân tích:**

1. Ghi nghĩa vụ phải thu và tham chiếu đơn/khoản/mốc.
2. Phân biệt khách trả, carrier thu hộ, shop được đối soát/chuyển tiền; cash kiểm số nhận/trả/áp.
3. Ghi source event và khoản được xác nhận một lần, unknown giữ riêng để đối chiếu.

**Output / postconditions:** Nguồn thu/nhận tiền mock tách giao và phí, không tự Completed.

**Alternative / exception:**

- Giao xong/ảnh khách gửi không tự shop nhận COD.
- Hai khoản thật cùng tiền khác ID giữ để kiểm; settlement gửi lại không nhân thu.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Gross350k/phí25k/net325k hiện riêng, cash300-50 áp250k. |
| Negative | Actor chỉ có quyền bán không tự xác nhận settlement trái phạm vi. |
| Boundary / uncertain | Nguồn đã xác nhận nhưng ghi nội bộ chưa rõ phải tra, không thu lần nữa. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Payment, MoneyEvent, Reconciliation, Audit; R: Order, Payment, MoneyEvent, Shipment, Reconciliation; U: Payment, Reconciliation; D: —.

<a id="fr-013"></a>
## FR-013 — Thanh toán online mô phỏng có nhánh chưa rõ

**Yêu cầu nguồn:** Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-005.md#ans-005-10](../02-requirement-elicitation/interviews/INT-005.md#ans-005-10); [SURVEY_RESULTS.md#svf-011](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-011). **Parent/BO:** SHR-003 / BO-001;BO-004;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-014;OQ-019.

**Actor tham gia:** Customer, Guest, Store Manager, Sales Staff, System, Payment mock. **Process:** [PROC-005](../03-business-process-analysis/processes/PROC-005.md).

**Input:** Payment intent/đơn/số tiền/phương thức, event/nguồn đáng tin và mốc/ý định gốc.

**Preconditions:** Mock/sandbox được chọn theo thiết kế, quyền đối tượng và điều kiện áp được kiểm.

**Luồng xử lý phân tích:**

1. Tra intent/kết quả đã có trước gửi hoặc xử lý nguồn đến.
2. Đối chiếu đơn/khoản/amount/source event và mốc, lưu nguồn thu mock/ghi nhận nội bộ theo kết quả.
3. Trả confirmed/failed/đang xác minh theo điều biết; nghĩa vụ tiếp tục gắn đúng nguồn.

**Output / postconditions:** Payment/source/journal có tham chiếu, không báo success do return page.

**Alternative / exception:**

- Cùng source key khác nội dung/nguồn trái nhau giữ việc tra, không event đến cuối mặc định đúng.
- Thu muộn sau hủy/hết giữ giữ nghĩa vụ, không phục hồi đơn/giành SKU hoặc auto-refund.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Nguồn mock hợp lệ có kết quả thu và ghi nội bộ rõ mới báo đã xác nhận. |
| Negative | Client tự gửi success/amount/owner khác không tạo thu. |
| Boundary / uncertain | Timeout sau nguồn thành công đi reconcile gốc, không tạo charge intent mới mù. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Payment, MoneyEvent, Audit; R: Order, Payment, MoneyEvent, Cancellation, StockReservation; U: Payment; D: —.

<a id="fr-014"></a>
## FR-014 — Xử lý và theo dõi tám trạng thái đơn

**Yêu cầu nguồn:** Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-005.md#ans-005-01](../02-requirement-elicitation/interviews/INT-005.md#ans-005-01); [meetings/MTG-002.md](../02-requirement-elicitation/meetings/MTG-002.md). **Parent/BO:** SHR-003 / BO-004;BO-008.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-003;OQ-013;OQ-020.

**Actor tham gia:** Store Manager, Sales Staff, Warehouse Staff, Customer, Guest, System, Carrier mock. **Process:** [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Đơn/bản, action/mốc, kết quả giao/tiền và actor/nguồn hiện có.

**Preconditions:** Có quyền đúng action/đối tượng/mốc; Guest tra đơn phải có căn cứ sở hữu thiết kế sau.

**Luồng xử lý phân tích:**

1. Tra state đơn/bản/nghĩa vụ và nguồn thực, không chỉ tin nhãn hiện tại.
2. Xét điều kiện chuyển trong8 state gốc; phối hợp giao/hủy/SKU/tiền và ghi lịch sử/mốc.
3. Chiếu trạng thái/kết quả/việc chờ theo quyền, không thêm state đơn cho payment/approval.

**Output / postconditions:** Order history và thông tin đang biết, không đồng nhất Delivered/Completed/đã thu.

**Alternative / exception:**

- Nguồn báo giao trái khách mở tranh lệch thay sửa trạng thái để đóng nhanh.
- Bàn giao đang bất định dù Shipping chưa ghi phải giữ khả năng hàng đã ra shop.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Chuyển hợp lệ có bản/mốc/nguồn và action đúng quyền. |
| Negative | Warehouse không tự chuyển Completed bằng quyền soạn hàng. |
| Boundary / uncertain | Bản cũ/nguồn muộn không rollback hoặc bỏ lịch sử bên đã xảy ra. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Audit, WorkItem; R: Order, Shipment, Payment, MoneyEvent, StockMovement, WorkItem; U: Order, Shipment, WorkItem; D: —.

<a id="fr-015"></a>
## FR-015 — Yêu cầu hủy và xác minh kết quả

**Yêu cầu nguồn:** Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ.

**Source:** [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002); [OBSERVATION_NOTES.md#obs-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004); [SURVEY_RESULTS.md#svf-009](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-009); [interviews/INT-005.md#ans-005-06](../02-requirement-elicitation/interviews/INT-005.md#ans-005-06). **Parent/BO:** SHR-003;SHR-007 / BO-001;BO-004;BO-008.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-007;OQ-010;OQ-013.

**Actor tham gia:** Customer, Guest, Store Manager, Sales Staff, System, Carrier mock. **Process:** [PROC-009](../03-business-process-analysis/processes/PROC-009.md).

**Input:** Yêu cầu hủy/rút đề nghị, đơn/bản/lý do và nguồn mốc bàn giao/khả năng chặn.

**Preconditions:** Được gửi/xét theo đối tượng; request khác quyền quyết định và policy chưa chốt.

**Luồng xử lý phân tích:**

1. Ghi mọi đề nghị có nguồn, tra việc cũ/mốc/bản/căn cứ.
2. Chắc trước giao và đủ điều kiện mới hủy/nhả R chưa xuất cùng quota theo policy; sau giao gửi/tra tác vụ chặn mock một lần.
3. Xét kết quả nguồn, phản hồi đúng mức; nhận/kiểm/tiền còn riêng, không chặn được đi hậu mãi hợp lệ.

**Output / postconditions:** Cancellation/việc chờ/kết quả có lý do; hủy không tự nhập hàng/hoàn tiền.

**Alternative / exception:**

- ACK chặn không phải đã chặn; giao bất định không nhả mù.
- Rút yêu cầu giữ lịch sử và rà tác động, không tự phục hồi đơn.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Q1/R1/A0 hủy trước xuất đủ căn cứ cho1/0/1, Q không2. |
| Negative | Customer/Guest không tự ghi Cancelled hoặc nhả kho qua request. |
| Boundary / uncertain | Hủy và giao cùng bản chỉ một quyền/tác động hợp lệ, phần chưa rõ được tra. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Cancellation, WorkItem, StockMovement, Audit; R: Order, Shipment, StockReservation, Payment, MoneyEvent, Cancellation; U: Cancellation, Order, StockReservation, StockBalance, VoucherUsage, WorkItem; D: —.

<a id="fr-016"></a>
## FR-016 — Sửa đơn có kiểm soát tác động

**Yêu cầu nguồn:** Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm.

**Source:** [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003); [OBSERVATION_NOTES.md#obs-005](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-005); [interviews/INT-002.md#ans-002-05](../02-requirement-elicitation/interviews/INT-002.md#ans-002-05). **Parent/BO:** SHR-002;SHR-008 / BO-002;BO-003;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-003;OQ-006.

**Actor tham gia:** Admin, Store Manager, Sales Staff, System. **Process:** [PROC-006](../03-business-process-analysis/processes/PROC-006.md).

**Input:** Field muốn sửa/giá trị/lý do/bản/consent và tác động lên đơn/kho/quota/phiếu.

**Preconditions:** Field×mốc×impact đúng quyền, có reviewer hợp lệ nếu policy yêu cầu.

**Luồng xử lý phân tích:**

1. Đọc bản/snapshot/việc bàn giao đang có và dự tính phần chịu tác động.
2. Xét quyền/consent, không sửa lịch sử ngầm hoặc giả hai account owner thành hai người.
3. Tại lúc ghi tái kiểm phiên bản/mốc, cập nhật phần đủ quyền nhất quán và audit; phần chưa rõ giữ tra.

**Output / postconditions:** Bản thay đổi có trước-sau/lý do hoặc chờ/từ chối, không overwrite mới bằng bản cũ.

**Alternative / exception:**

- Đã giao/đang bàn giao có thể không sửa được như trước giao.
- Giá catalogue đổi không tự đổi đơn, thiếu reviewer thì chờ thay mượn account.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Khách đổi địa chỉ ở mốc được phép có bản/nguồn/consent. |
| Negative | Sales không tự duyệt giảm giá/hoàn hoặc sửa ledger lịch sử. |
| Boundary / uncertain | Hai người sửa cùng bản xử lý xung đột, không mất tác động bên trước. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: AddressSnapshot, PriceDecision, WorkItem, Audit; R: Order, OrderLine, AddressSnapshot, PriceDecision, StockReservation, VoucherUsage, Shipment; U: Order, OrderLine, StockReservation, StockBalance, VoucherUsage, WorkItem; D: —.

<a id="fr-017"></a>
## FR-017 — Tính giá và voucher core giải thích được

**Yêu cầu nguồn:** Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá.

**Source:** [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004); [OBSERVATION_NOTES.md#obs-005](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-005); [SURVEY_RESULTS.md#svf-008](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-008); [interviews/INT-003.md#ans-003-06](../02-requirement-elicitation/interviews/INT-003.md#ans-003-06). **Parent/BO:** SHR-006 / BO-007;BO-002.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-004.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Customer, Guest, System. **Process:** [PROC-003](../03-business-process-analysis/processes/PROC-003.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Giỏ/dòng hàng/khách/thời điểm, coupon/giá nguồn và bản rule.

**Preconditions:** Rule cơ sở giá/tương thích/fees/rounding đủ cho ca; một mã core không tự tương thích mọi giảm sản phẩm.

**Luồng xử lý phân tích:**

1. Kiểm hiệu lực/minimum/cap/tương thích/eligibility từ nguồn.
2. Tính và giải thích tiền hàng/giảm/phí/tổng, cho chọn/thay mã nếu không tương thích.
3. Lưu căn cứ khi chốt; quote chỉ dự kiến không chiếm quota, snapshot không đè đơn cũ.

**Output / postconditions:** PriceDecision và lý do áp/từ chối, tổng rõ trước consent.

**Alternative / exception:**

- Thiếu policy tổ hợp/phí giữ chưa đủ căn cứ, không tự cộng tất cả.
- Không giảm tiền tay để né cap/quota hoặc âm tiền hàng.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | 400k với15% cap50k giảm50k còn350k trước phí. |
| Negative | Mã chưa hợp lệ hoặc tổng client bị sửa không được chấp nhận. |
| Boundary / uncertain | MãB30k thayA cho370k, core không tự320k; rule đổi trước chốt phải rà bản. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: PriceDecision, Audit; R: SKU, Cart, Order, Promotion, Coupon, PriceDecision; U: Order; D: —.

<a id="fr-018"></a>
## FR-018 — Kiểm lượt dùng và khôi phục voucher

**Yêu cầu nguồn:** Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004). **Parent/BO:** SHR-006;SHR-008 / BO-007;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-004;OQ-019.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Customer, Guest, System. **Process:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Coupon/promotion, khách theo eligibility, đơn/ý định gốc và kết quả hủy/hoàn.

**Preconditions:** Phạm vi quota/identity và policy restoration được đặc tả; không tính quote là use.

**Luồng xử lý phân tích:**

1. Tra usage gốc và điều kiện quota tổng/theo khách, không bịa định danh Guest.
2. Chốt lượt cùng đơn/SKU/snapshot nhất quán tại lúc ghi.
3. Khôi phục hay không theo kết quả có nguồn/policy một lần, chưa rõ giữ tra và lịch sử.

**Output / postconditions:** Usage/counter có căn cứ hoặc chặn/chờ, không vượt hoặc khôi phục lặp.

**Alternative / exception:**

- Hủy request/hoàn phần không tự trả đủ lượt.
- Cùng key khác intent/payload không tái dùng kết quả tùy ý.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Một lượt cuối chỉ một cam kết hợp lệ dùng. |
| Negative | Guest thiếu căn cứ quota theo khách không được tạo ID giả để vượt. |
| Boundary / uncertain | Replay chốt/khôi phục không tăng effect, timeout không tự rollback. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: VoucherUsage, Audit; R: Promotion, Coupon, Order, Cancellation, Refund, VoucherUsage; U: VoucherUsage; D: —.

<a id="fr-019"></a>
## FR-019 — Quản trị promotion và coupon

**Yêu cầu nguồn:** Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-001.md#ans-001-06](../02-requirement-elicitation/interviews/INT-001.md#ans-001-06); [meetings/MTG-003.md](../02-requirement-elicitation/meetings/MTG-003.md). **Parent/BO:** SHR-006;SHR-008 / BO-007;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-004;OQ-006.

**Actor tham gia:** Admin, Store Manager. **Process:** [PROC-013](../03-business-process-analysis/processes/PROC-013.md).

**Input:** Chương trình/coupon/điều kiện/hiệu lực/phạm vi và bản/lý do.

**Preconditions:** Capability kinh doanh được ủy quyền rõ; Admin kỹ thuật không mặc nhiên được chỉnh giá.

**Luồng xử lý phân tích:**

1. Rà loại ưu đãi/rule/tương thích/minimum/cap/quota/hiệu lực theo phạm vi.
2. Kiểm bản/quyền trước ghi và công bố, giữ lịch sử thay đổi/ngừng.
3. Đơn đã chốt giữ snapshot; thay rule ảnh hưởng lần áp mới theo policy.

**Output / postconditions:** Promotion/coupon version và audit hoặc chờ bổ sung.

**Alternative / exception:**

- Thiếu bảng tương thích không bật như đã đủ.
- Ngừng chương trình không xóa usage/giá lịch sử.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Tạo coupon có bộ điều kiện đủ và người đúng quyền. |
| Negative | Sales/Admin chỉ quyền kỹ thuật không tự vượt cap/duyệt campaign. |
| Boundary / uncertain | Hai người sửa cùng bản hoặc quota đã có usage cần xử lý version, không overwrite mù. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Promotion, Coupon, Audit; R: Promotion, Coupon, VoucherUsage, PriceDecision; U: Promotion, Coupon; D: —.

<a id="fr-020"></a>
## FR-020 — Tiếp nhận và kiểm nhận đổi trả

**Yêu cầu nguồn:** Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách.

**Source:** [interviews/INT-004.md#ans-004-09](../02-requirement-elicitation/interviews/INT-004.md#ans-004-09); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005); [OBSERVATION_NOTES.md#obs-004](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-004). **Parent/BO:** SHR-007 / BO-001;BO-008.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-007;OQ-010.

**Actor tham gia:** Store Manager, Sales Staff, Warehouse Staff, Customer, Guest, System. **Process:** [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md).

**Input:** Đơn/dòng/SKU/lý do/nguồn yêu cầu, hàng nhận/kiểm và lựa chọn khách.

**Preconditions:** Có quyền tiếp nhận/xem đúng case; eligibility/thời hạn/phí chưa chốt không tự hứa.

**Luồng xử lý phân tích:**

1. Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn gốc và phần đã trả/đổi.
2. Kho ghi nhận/kiểm/phân loại theo cùng nguồn011, H chưa A; ca chưa giao ghi không áp dụng có căn cứ.
3. Ghi quyết định/lựa chọn/việc còn và người phụ trách, kho/tiền xử lý theo action riêng.

**Output / postconditions:** ReturnCase/line/kết quả kiểm và consent có nguồn, không tự refund/restock.

**Alternative / exception:**

- Carrier quay về/ảnh gửi chưa chứng minh đã nhận đủ.
- Hàng lỗi có thể đủ điều kiện hoàn nhưng chưa bán lại; không buộc mọi món đạt mới xét case.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Nhận2 kiểm1 đạt1 lỗi; chỉ phần đạt có thể chuyển H→Q bằng tác động kiểm đạt có nguồn, tách nhận vật lý và hoàn tiền. |
| Negative | Không có quyền hoặc case người khác không được lộ/sửa. |
| Boundary / uncertain | Hết size/khách chưa chọn giữ việc chờ, không tự đóng case hay xóa yêu cầu từ chối. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: ReturnCase, ReturnLine, WorkItem, Audit; R: Order, OrderLine, ReturnCase, ReturnLine, ReceiptLine, MoneyEvent; U: ReturnCase, ReturnLine, WorkItem; D: —.

<a id="fr-021"></a>
## FR-021 — Đổi size màu và xử lý chênh lệch

**Yêu cầu nguồn:** Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng.

**Source:** [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005); [WORKSHOP_NOTES.md#wsd-004](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-004); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-007 / BO-001;BO-008.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-007;OQ-010.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest, System. **Process:** [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md).

**Input:** Case/dòng cũ-mới, SKU/lượng thay, kết quả kiểm, consent và chênh lệch.

**Preconditions:** Full scope after core; policy đổi/chênh/tiền/quyền và nguồn hàng đủ, không nút đổi giả trong core.

**Luồng xử lý phân tích:**

1. Rà eligibility/nhận-kiểm và đề xuất lựa chọn thực cho khách.
2. Khách chọn và xác nhận giá/chênh lệch; cam kết SKU thay qua điểm chung trước hứa.
3. Liên kết cũ-mới với đơn/tiền/giao và nghĩa vụ còn; chống lặp từng tác động, không nhập hàng về lần hai.

**Output / postconditions:** Exchange link/đơn thay/consent và nghĩa vụ chênh lệch có nguồn, chưa tự coi giao/hoàn xong.

**Alternative / exception:**

- L A0: chờ có nguồn/món khác/đề nghị hoàn theo điều kiện, không tự chọn size gần nhất.
- Chốt SKU thay hoặc tiền bất định giữ tra gốc, không hứa lại/hủy cam kết mù.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | SKU thay có sẵn và đủ policy được dành trước xác nhận đổi. |
| Negative | Không có consent/quyền không đổi món/chênh tiền im lặng. |
| Boundary / uncertain | Hai case chọn chiếc L cuối chỉ cam kết hợp lệ thắng; core vẫn giữ020/022 khi021 chưa làm. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Exchange, Order, OrderLine, PriceDecision, StockReservation, Payment, Refund, VoucherUsage, Audit; R: ReturnCase, ReturnLine, SKU, StockBalance, Order, MoneyEvent; U: Exchange, ReturnCase, StockReservation, StockBalance, VoucherUsage; D: —.

<a id="fr-022"></a>
## FR-022 — Hoàn tiền mô phỏng theo quyết định

**Yêu cầu nguồn:** Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng.

**Source:** [interviews/INT-005.md#ans-005-07](../02-requirement-elicitation/interviews/INT-005.md#ans-005-07); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-007;SHR-008 / BO-008;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-007;OQ-019.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Customer, Guest, System, Payment mock. **Process:** [PROC-005](../03-business-process-analysis/processes/PROC-005.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md).

**Input:** Đề nghị hoàn/khoản thu gốc/số đã hoàn/nghĩa vụ đang xử lý, quyền/quyết định/nguồn thực hiện.

**Preconditions:** Request khác approve/execute; đủ căn cứ tiền/policy/maker-checker nếu yêu cầu; mock không tiền thật.

**Luồng xử lý phân tích:**

1. Ghi đề nghị và kiểm khoản gốc/trần còn có thể hoàn gồm pending, không suy từ hàng trả.
2. Người đủ quyền xét quyết định, nhận nghĩa vụ hoàn nhất quán tại lúc thực hiện/tra ý định gốc.
3. Gửi/tra mock theo nguồn, lưu kết quả nguồn và ghi nội bộ; chỉ báo chắc khi đủ căn cứ.

**Output / postconditions:** Refund/nguồn tiền/việc chờ có trace, không tự cộng tồn.

**Alternative / exception:**

- COD đã xác minh chưa thu không có khoản để hoàn; tiền chưa rõ không gán0.
- Nguồn thành công nhưng ghi nội bộ/ACK chưa rõ tra gốc, không hoàn lần hai; thất bại chắc mới xét giải phóng nghĩa vụ theo policy.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | 450k thu-100k đã hoàn-150k đang xử lý còn tối đa200k xét mới nếu đủ rule. |
| Negative | Sales/khách gửi đề nghị không tự duyệt/thực hiện hoàn hoặc vượt trần. |
| Boundary / uncertain | Hai yêu cầu150k tranh200k không cùng được nhận vượt; refund muộn/lặp không nhân tiền. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Refund, MoneyEvent, WorkItem, Audit; R: Payment, MoneyEvent, ReturnCase, Cancellation, Refund, Order; U: Refund, WorkItem; D: —.

<a id="fr-023"></a>
## FR-023 — Nhận kho và tách hàng lệch lỗi

**Yêu cầu nguồn:** Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch.

**Source:** [interviews/INT-004.md#ans-004-01](../02-requirement-elicitation/interviews/INT-004.md#ans-004-01); [OBSERVATION_NOTES.md#obs-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006). **Parent/BO:** SHR-001;SHR-008 / BO-001;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-006;OQ-010;OQ-017.

**Actor tham gia:** Store Manager, Warehouse Staff, System. **Process:** [PROC-011](../03-business-process-analysis/processes/PROC-011.md).

**Input:** Chứng từ/lần nhận/dòng-SKU, dự kiến/thực nhận/đạt/cách ly/thiếu-thừa và nguồn.

**Preconditions:** Hàng nhận vật lý có căn cứ cho phần áp, SKU xác định, quyền phần nhận/ngoại lệ phù hợp.

**Luồng xử lý phân tích:**

1. Tra nguồn/lần nhận/tác động cũ và định danh SKU, không copy lượng phiếu.
2. Đếm/kiểm/tách phần đạt/lỗi/chờ/thiếu/thừa, quản lý xét phần cần quyền; giữ chứng từ gốc.
3. Ghi nhận/phân loại/biến động một lần, chỉ phần đủ điều kiện vào Q; giữ đợt còn lại/việc lệch.

**Output / postconditions:** Receipt/line/journal/coverage có nguồn, PO nhận đủ không tự hết tranh lệch hàng lỗi.

**Alternative / exception:**

- Mã mờ/sai/trùng cách ly chưa định danh, không gán SKU gần giống.
- Hàng trả đã ghi H kiểm sau chuyển H→Q là loại tác động mới cùng nguồn, không nhận vật lý/Q hai lần.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Đầu kỳQ/R/H0,I10: nhận9=8 đạt1 lỗi choQ/A8,H1,I1 nếu đủ quyền. |
| Negative | Thừa/điều chỉnh chưa quyền không tự đưa vào bán hoặc sửa tổng che lệch. |
| Boundary / uncertain | Retry giữ nguyên; đợt mới nhận1 đạt thànhQ/A9,H1,I0, lỗi1 còn riêng. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Receipt, ReceiptLine, StockMovement, Audit; R: SKU, Receipt, ReceiptLine, PurchaseOrder, ReturnLine, StockBalance; U: Receipt, ReceiptLine, StockBalance; D: —.

<a id="fr-024"></a>
## FR-024 — Kiểm kê và điều chỉnh có căn cứ

**Yêu cầu nguồn:** Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn.

**Source:** [interviews/INT-004.md#ans-004-06](../02-requirement-elicitation/interviews/INT-004.md#ans-004-06); [interviews/INT-004.md#ans-004-07](../02-requirement-elicitation/interviews/INT-004.md#ans-004-07); [OBSERVATION_NOTES.md#obs-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006). **Parent/BO:** SHR-001;SHR-008 / BO-001;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-006;OQ-010.

**Actor tham gia:** Admin, Store Manager, Warehouse Staff, System. **Process:** [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md).

**Input:** Kết quả kiểm đếm SKU/mốc/phạm vi, chênh lệch sổ và đề nghị/lý do/chứng cứ/quyết định.

**Preconditions:** Người kiểm/đề nghị/duyệt/thực hiện theo quyền, đúng bản/scope không tự sửa total.

**Luồng xử lý phân tích:**

1. Ghi số kiểm với nguồn và mốc, so sổ cùng định nghĩa lượng.
2. Tạo đề nghị điều chỉnh phần lệch, xét quyền/lý do/bằng chứng và reviewer khi cần.
3. Chỉ áp quyết định đủ điều kiện tại lúc ghi, tạo journal và cập nhật projection qua handler, giữ trước-sau.

**Output / postconditions:** StockCount/Adjustment/quyết định và biến động có nguồn hoặc chờ/từ chối.

**Alternative / exception:**

- Thiếu reviewer/bản lệch giữ chờ, không owner dùng hai account giả độc lập.
- Kết quả ghi chưa rõ tra operation gốc, không điều chỉnh thêm cho khớp mong muốn.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Số kiểm khác sổ tạo đề nghị có nguồn, được xét trước áp. |
| Negative | Warehouse không tự duyệt lệch/tùy ý set balance bằng quyền đếm. |
| Boundary / uncertain | Hai điều chỉnh cùng bản không mất tác động; thiếu mốc/căn cứ không giả0. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: StockCount, Adjustment, StockMovement, Audit; R: SKU, StockBalance, StockMovement, StockCount, Adjustment; U: StockCount, Adjustment, StockBalance; D: —.

<a id="fr-025"></a>
## FR-025 — Sổ biến động theo SKU và nguồn

**Yêu cầu nguồn:** Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh.

**Source:** [interviews/INT-004.md#ans-004-04](../02-requirement-elicitation/interviews/INT-004.md#ans-004-04); [interviews/INT-004.md#ans-004-10](../02-requirement-elicitation/interviews/INT-004.md#ans-004-10); [OBSERVATION_NOTES.md#obs-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006). **Parent/BO:** SHR-001;SHR-008 / BO-001;BO-004;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-010;OQ-011.

**Actor tham gia:** Store Manager, Sales Staff, Warehouse Staff, System. **Process:** [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Tác động dành/nhả/xuất/nhận/cách ly/điều chỉnh, SKU/lượng/nguồn/actor/ý định.

**Preconditions:** Chỉ handler của action đủ quyền tạo biến động, không màn hình edit ledger/balance tự do.

**Luồng xử lý phân tích:**

1. Tra cùng source operation và loại tác động, biết phần đã áp.
2. Append biến động với trước-sau/loại/lượng/mốc và tham chiếu, cập nhật lượng liên quan nhất quán.
3. Cho vai trò phù hợp truy lịch sử theo nguồn; sai lịch sử xử lý bằng tác động đối ứng có căn cứ, không overwrite.

**Output / postconditions:** StockMovement bất biến/StockBalance projection theo nguồn, không âm/nhân lần.

**Alternative / exception:**

- Nhả chưa xuất không tăngQ, đã xuất không nhảR lần nữa.
- Source/mốc thiếu giữ việc tra, không ghi giả hàng nhận để cân sổ.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Dành1 từ1/0/1 thành1/1/0, xuất thật thành0/0/0 một lần. |
| Negative | Không ai có capability sửa/xóa StockMovement cũ. |
| Boundary / uncertain | Same source/type replay giữ effect; inspectionH→Q có tham chiếu riêng không double-count. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: StockMovement, Audit; R: StockMovement, StockBalance, StockReservation, ReceiptLine, Adjustment, OrderLine; U: StockBalance, StockReservation; D: —.

<a id="fr-026"></a>
## FR-026 — Đối soát thu hộ và giao dịch tiền

**Yêu cầu nguồn:** Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp.

**Source:** [interviews/INT-005.md#ans-005-08](../02-requirement-elicitation/interviews/INT-005.md#ans-005-08); [OBSERVATION_NOTES.md#obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007). **Parent/BO:** SHR-003;SHR-004 / BO-004;BO-005.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-005;OQ-019.

**Actor tham gia:** Admin, Store Manager, Sales Staff, System. **Process:** [PROC-005](../03-business-process-analysis/processes/PROC-005.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** Nguồn settlement/COD/payment/refund, đơn/kiện/phí/gross/net, event và các mốc.

**Preconditions:** Đúng quyền đối chiếu, nguồn/công thức đủ; không real bank/carrier API.

**Luồng xử lý phân tích:**

1. Liên kết nguồn với khoản/đơn/kiện, kiểm event trùng và khác kỳ.
2. So gross/phí/net/khoản xác nhận với nghĩa vụ, giữ phần pending/tranh lệch.
3. Ghi kết quả/nguồn/người tra và việc tiếp, không sửa giao/tiền gốc để khớp số.

**Output / postconditions:** Reconciliation với line nguồn/phí/chênh lệch/coverage, không nhân thu do replay.

**Alternative / exception:**

- Cùng settlement gửi lại không thêm dòng tiền; hai paymentID thật cùngamount không tự gộp.
- Nguồn chưa đủ không tự gán 0 hoặc hạ chênh lệch về0 để báo xong.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | 350k-25k=325k chuyển ròng, ngày giaoD1 khác nhận bảngD3. |
| Negative | Sales chỉ ghi nguồn/phần việc được giao, không tự duyệt xóa khoản lệch. |
| Boundary / uncertain | Source confirmed/internal write unknown phải tra, không tiếp nhận cùng khoản như tiền mới. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Reconciliation, WorkItem, Audit; R: Order, Shipment, Payment, MoneyEvent, Refund, Reconciliation; U: Reconciliation, WorkItem; D: —.

<a id="fr-027"></a>
## FR-027 — Báo cáo quản trị cơ bản truy nguồn

**Yêu cầu nguồn:** Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định.

**Source:** [interviews/INT-001.md#ans-001-04](../02-requirement-elicitation/interviews/INT-001.md#ans-001-04); [interviews/INT-002.md#ans-002-08](../02-requirement-elicitation/interviews/INT-002.md#ans-002-08); [OBSERVATION_NOTES.md#obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007). **Parent/BO:** SHR-004 / BO-005.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-005;OQ-012.

**Actor tham gia:** Admin, Store Manager, Sales Staff, System. **Process:** [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** Metric/định nghĩa/bản/filter/kỳ/timezone/cut-off/as-of và nguồn.

**Preconditions:** Quyền report theo scope, công thức/grain đủ cho metric; thiếu thì bản nháp chưa số cuối.

**Luồng xử lý phân tích:**

1. Đọc nguồn bán/hủy/giảm/thu/hoàn và coverage, phân biệt missing/pending/queryfail với empty thật.
2. Aggregate đúng grain trước join, giữ source line/loại trừ/còn chờ và đối chiếu độc lập.
3. Trình bày tổng/filter/định nghĩa/as-of và mở dòng nguồn đúng quyền; bản cập nhật muộn giữ lịch sử.

**Output / postconditions:** Report có nguồn/giới hạn rõ; không báo cáo pháp định/KPI actual từfixture.

**Alternative / exception:**

- OQ-005 chưa có công thức thì không tự chọn ngày giao là ngày ghi nhận doanh thu.
- Chưa đủ nguồn chỉ công bố bản có giới hạn nếu được phép, không giả chốt cuối.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Gross/phí/net hiển thị riêng, refund khác kỳ theo định nghĩa. |
| Negative | Đổi filter/row grain không được cho tổng không khớp hoặc lộ data scope khác. |
| Boundary / uncertain | Đơn2lines×2payments không nhân tổng; as-ofD3 không dùng kết quảD4/D5. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Report; R: Order, OrderLine, PriceDecision, MoneyEvent, Refund, Reconciliation, StockMovement, WorkItem, Report; U: —; D: —.

<a id="fr-028"></a>
## FR-028 — Ghi nguồn và mốc sự kiện

**Yêu cầu nguồn:** Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế.

**Source:** [interviews/INT-002.md#ans-002-10](../02-requirement-elicitation/interviews/INT-002.md#ans-002-10); [interviews/INT-005.md#ans-005-04](../02-requirement-elicitation/interviews/INT-005.md#ans-005-04); [WORKSHOP_NOTES.md#wsd-006](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-006). **Parent/BO:** SHR-003;SHR-004 / BO-004;BO-005.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-011.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Warehouse Staff, System, Carrier mock, Payment mock. **Process:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-005](../03-business-process-analysis/processes/PROC-005.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Mốc xảy ra nếu có nguồn, mốc hệ thống ghi, actor/reference và bản bổ sung.

**Preconditions:** Nguồn đủ cho occurred, missing phân biệt rõ; actor chỉ sự kiện thuộc phạm vi.

**Luồng xử lý phân tích:**

1. Nhận sự kiện/ý định và giữ nguồn định danh/tác động.
2. Ghi occurred riêng recorded, thiếu occurred giữ missing thay giờ nhập.
3. Bổ sung/chỉnh có lý do/phiên bản và dấu vết, report/as-of không viết lại nguồn cũ im lặng.

**Output / postconditions:** Lịch sử sự kiện/mốc truy được để đối chiếu/đo coverage.

**Alternative / exception:**

- Nguồn muộn/lặp/trái thứ tự không mặc định cuối cùng đúng hoặc đổi mốc giao để khớp settlement.
- Không dump raw payload chứa secret vào audit.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Sự kiệnD1 nhậpD3 giữ cảD1/D3. |
| Negative | Client/nhân viên không tự sửa timestamp history không lý do/quyền. |
| Boundary / uncertain | Không có occurred vẫn recorded và missing, chưa tính độ trễ như0. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Audit; R: Order, Shipment, MoneyEvent, PurchaseRequest, WorkItem, Audit; U: Order, Shipment, PurchaseRequest, WorkItem; D: —.

<a id="fr-029"></a>
## FR-029 — Tài khoản và không gian khách

**Yêu cầu nguồn:** Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-006.md#ans-006-07](../02-requirement-elicitation/interviews/INT-006.md#ans-006-07). **Parent/BO:** SHR-005;SHR-008 / BO-006;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-018.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest, System. **Process:** [PROC-001](../03-business-process-analysis/processes/PROC-001.md), [PROC-002](../03-business-process-analysis/processes/PROC-002.md), [PROC-003](../03-business-process-analysis/processes/PROC-003.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md).

**Input:** Đăng ký/đăng nhập/đăng xuất/profile/address và role/ownership context.

**Preconditions:** Nguồn xác thực/credential library theo thiết kế; không trả/log verifier/token, policyGuest/merge còn mở.

**Luồng xử lý phân tích:**

1. Xác nhận danh tính theo flow thiết kế, thiết lập hoặc kết thúc phiên/phạm vi.
2. Cho khách quản lý dữ liệu mình đủ quyền và xem lịch sử/đơn đã chứng minh ownership.
3. Guest ở phạm vi public/giỏ; ranh giới checkout/tra đơn cần xác minh, nhân viên vẫn ghi khách quầy ẩn danh hợp lệ.

**Output / postconditions:** Account/không gian khách/phiên và quyền phù hợp hoặc từ chối, khôngauto-merge hồ sơ.

**Alternative / exception:**

- Không chứng minh sở hữu thì không tra đơn bằng số đơn/số điện thoại.
- Khóa/thu quyền giữa phiên phải tái kiểm server; retention/xóa profile khôngxóa lịch sử giao dịch ngầm.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Customer chỉ đọc đơn mình, logout làm mất quyền phiên theo thiết kế. |
| Negative | Khách đổiobjectID/role client không thành staff hoặc xem đơn người khác. |
| Boundary / uncertain | Tên/số chung hoặc đăng nhập khi có giỏ Guest không tự gộp dữ liệu thiếu policy. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: UserAccount, CustomerProfile, AddressSnapshot, Audit; R: UserAccount, RoleGrant, CustomerProfile, AddressSnapshot, Order, Cart; U: UserAccount, CustomerProfile; D: —.

<a id="fr-030"></a>
## FR-030 — Quản lý nhân viên và tập quyền

**Yêu cầu nguồn:** Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-002.md#ans-002-07](../02-requirement-elicitation/interviews/INT-002.md#ans-002-07); [WORKSHOP_NOTES.md#wsd-005](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-005). **Parent/BO:** SHR-008 / BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-006.

**Actor tham gia:** Admin, Store Manager, System. **Process:** [PROC-001](../03-business-process-analysis/processes/PROC-001.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md).

**Input:** Hồ sơ/tài khoản staff/trạng thái/role grant/capability/bản và lý do.

**Preconditions:** Đúng capability quản trị danh tính; sáu role gốc, quyền nghiệp vụ tiền/kho riêng và khôngself-elevation.

**Luồng xử lý phân tích:**

1. Đối chiếu nhân sự/identity với role/nhiệm vụ, ORD là subset Sales theo ASM-B17.
2. Xét phạm viquyền/ủyquyền/người đủ quyền, không mặc địnhAdmin kỹ thuật duyệt tài chính.
3. Ghi grant/revoke/trạng thái và audit, hiệu lực được kiểm ở server, không xóa lịch sử actor cũ.

**Output / postconditions:** UserAccount/RoleGrant có nguồn/version và hạn chế rõ, không tăng headcount.

**Alternative / exception:**

- Customer/Guest/staff không tự gán role/capability.
- Owner hai account vẫn một người, thiếu reviewer không giả độc lập.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Grant/revoke hợp lệ có audit, quyền bị thu không dùng thao tác nhạy cảm tiếp. |
| Negative | Admin không có business capability khôngtự approve refund/stock. |
| Boundary / uncertain | Bản quyền cũ/cùng người đề nghị-duyệt cần xử lý theo policy chưa chốt. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: UserAccount, RoleGrant, Audit; R: UserAccount, RoleGrant, Audit; U: UserAccount, RoleGrant; D: —.

<a id="fr-031"></a>
## FR-031 — Thông tin chính sách và thương hiệu

**Yêu cầu nguồn:** Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-006.md#ans-006-04](../02-requirement-elicitation/interviews/INT-006.md#ans-006-04). **Parent/BO:** SHR-003;SHR-007 / BO-003;BO-008.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-010;OQ-013.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. **Process:** [PROC-002](../03-business-process-analysis/processes/PROC-002.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Nội dung giới thiệu/liên hệ/chính sách giao-đổi trả và nguồn/quyền công bố/bản.

**Preconditions:** Chỉ người có quyền biên tập; điều kiện chưa chốt không hứa như policy thật.

**Luồng xử lý phân tích:**

1. So nguồn/policy/asset và ghi rõ dự án mô phỏng.
2. Người được ủy quyền duyệt/công bố phiên bản nội dung phù hợp.
3. Hiển thị công khai bản đang công bố, giữ lịch sử và liên kết hướng dẫn khi khách có việc chờ.

**Output / postconditions:** Trang thông tin có nguồn/bản/giới hạn, không số điện thoại/địa chỉ thật hoặc lời hứa miễn phí/SLA giả.

**Alternative / exception:**

- Thiếu policy cửa sổ đổi/hoàn/phí giữ điểm chưa chốt, không tự7/30 ngày.
- Không cho Guest/staff chỉ đọc sửa bản nội dung hoặc lộ bản nháp.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Khách đọc bản chính sách mô phỏng có điều kiện rõ. |
| Negative | Sửa URL/payload không có quyền không công bố policy mới. |
| Boundary / uncertain | Policy đổi không âm thầm thay căn cứ đơn đã chốt; phiên bản trước vẫn truy được nội bộ. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Policy, MediaAsset, Audit; R: Policy, MediaAsset; U: Policy; D: —.

<a id="fr-032"></a>
## FR-032 — Theo dõi tranh lệch giao nhận

**Yêu cầu nguồn:** Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ.

**Source:** [interviews/INT-005.md#ans-005-11](../02-requirement-elicitation/interviews/INT-005.md#ans-005-11); [interviews/INT-006.md#ans-006-08](../02-requirement-elicitation/interviews/INT-006.md#ans-006-08); [OBSERVATION_NOTES.md#obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007). **Parent/BO:** SHR-003;SHR-007 / BO-004;BO-008;BO-009.

**Priority / release / Status:** Must Have / Core / Needs clarification. **OQ trực tiếp:** OQ-020.

**Actor tham gia:** Store Manager, Sales Staff, Customer, Guest, System, Carrier mock. **Process:** [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** Phản ánh chưa nhận/nguồn báo đã giao, đơn/kiện/bản/lý do và bằng chứng.

**Preconditions:** Khách chứng minh quyền đối tượng; nhân viên có phạm vi tiếp nhận/kiểm.

**Luồng xử lý phân tích:**

1. Ghi cả phản ánh khách và sự kiện carrier gốc, không xóa một phía.
2. Giao người kiểm/việc chờ, đối chiếu bằng chứng và quyền kết luận.
3. Lưu kết luận/nguồn hoặc việc tiếp, tác động hoàn/hủy/stock nếu có phải qua đúng action riêng.

**Output / postconditions:** DeliveryDispute và trách nhiệm/bằng chứng/kết quả, không đóng bằng đổi trạng thái tùy ý.

**Alternative / exception:**

- Carrier báo delivered không tự bác phản ánh khách.
- Khách phản ánh chưa nhận không tự tạo refund hoặc hủy đơn thành công.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Một case liên kết nguồn giao và phản ánh, có người xử lý. |
| Negative | Guest không sở hữu đơn không được đọc kiện/địa chỉ qua case. |
| Boundary / uncertain | Kết quả nguồn muộn/trái nhau giữ lịch sử/việc tra thay bản đến cuối luôn đúng. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: DeliveryDispute, WorkItem, Audit; R: Shipment, Order, DeliveryDispute, MoneyEvent; U: DeliveryDispute, WorkItem; D: —.

<a id="fr-033"></a>
## FR-033 — Bộ sưu tập và quản trị media mở rộng

**Yêu cầu nguồn:** Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt). **Parent/BO:** SHR-001;SHR-008 / BO-003;BO-009.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-017.

**Actor tham gia:** Admin, Store Manager, Customer, Guest. **Process:** [PROC-002](../03-business-process-analysis/processes/PROC-002.md), [PROC-012](../03-business-process-analysis/processes/PROC-012.md).

**Input:** Bộ sưu tập/quan hệ mẫu-SKU/thứ tự media/hiển thị/credit và bản.

**Preconditions:** Full scope after core, người biên tập có quyền và asset đủ nguồn.

**Luồng xử lý phân tích:**

1. Ghi tổ chức collection/membership và thứ tự hiển thị theo dữ liệu thực.
2. Rà nguồn/quyền media và ảnh hưởng lifecycle, không dùng ảnh không rõ quyền.
3. Công bố/ẩn phiên bản phù hợp, giữ dữ liệu lịch sử cho đơn/nội bộ.

**Output / postconditions:** Collection/media hiện hành và audit, ảnh SKU core không giả đã đủ editor nâng cao.

**Alternative / exception:**

- Asset thiếu quyền chặn công bố, ẩn không cần ảnh thay trước.
- Bỏ khỏi collection không xóa product/SKU/đơn hoặc lịch sử asset.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Sắp xếp3 mẫu/media hợp lệ hiển thị đúng thứ tự. |
| Negative | Guest/Customer chỉ đọc bản public, không sửa collection. |
| Boundary / uncertain | Mẫu ngừng bán không còn hứa mua nhưng tham chiếu lịch sử vẫn còn. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Collection, MediaAsset, Audit; R: Collection, MediaAsset, Product, SKU; U: Collection, MediaAsset; D: —.

<a id="fr-034"></a>
## FR-034 — Danh sách yêu thích

**Yêu cầu nguồn:** Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt). **Parent/BO:** SHR-001;SHR-005 / BO-003;BO-006.

**Priority / release / Status:** Won't Have (core) / Full scope after core / Proposed. **OQ trực tiếp:** None.

**Actor tham gia:** Customer, Guest. **Process:** [PROC-002](../03-business-process-analysis/processes/PROC-002.md), [PROC-012](../03-business-process-analysis/processes/PROC-012.md).

**Input:** Mục yêu thích theo sản phẩm/SKU và chủ thể theo mô hình sẽ chốt.

**Preconditions:** Full scope after core; Customer own list, lưu bền Guest còn conditional theo ranh giới thiết kế.

**Luồng xử lý phân tích:**

1. Xác minh ownership/list-scope và đối tượng còn tham chiếu hợp lệ.
2. Lưu/bỏ mục một lần theo mô hình sản phẩm/SKU, giữ quyền riêng tư.
3. Cho xem lại tình trạng hiện hành; không giữ hàng hoặc hứa giá vì được lưu.

**Output / postconditions:** Wishlist của đúng chủ thể, không reservation/quota.

**Alternative / exception:**

- Chưa policy Guest persistent list thì deny/chờ thiết kế, không tự ghép account.
- SKU ngừng bán phải thông tin rõ theo policy, không xóa lịch sử đơn.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Customer lưu/bỏ và xem lại đúng mục của mình. |
| Negative | Khách đổi ID list không đọc/sửa của người khác. |
| Boundary / uncertain | Nhấn lưu lặp không nhiều mục cùng quan hệ hợp lệ; lưu không làm A thay đổi. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Wishlist; R: Wishlist, UserAccount, Product, SKU; U: Wishlist; D: Wishlist.

<a id="fr-035"></a>
## FR-035 — Nhà cung cấp và đơn mua

**Yêu cầu nguồn:** Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-004.md#ans-004-08](../02-requirement-elicitation/interviews/INT-004.md#ans-004-08). **Parent/BO:** SHR-001;SHR-004 / BO-001;BO-005.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-017.

**Actor tham gia:** Admin, Store Manager, Warehouse Staff. **Process:** [PROC-011](../03-business-process-analysis/processes/PROC-011.md).

**Input:** NCC/PO/dòng SKU/lượng đặt/dự kiến/lần nhận và chứng từ.

**Preconditions:** Full scope after core, quyền quản trị mua/nhận tách nhau; chưa API NCC thật.

**Luồng xử lý phân tích:**

1. Quản lý nguồn NCC/PO/dòng hàng và lượng đang về có căn cứ.
2. Liên kết nhiều đợt thực nhận theo 023, giữ phần thiếu/thừa/lỗi và chứng từ gốc.
3. Cập nhật phần còn/việc chênh lệch theo nguồn, không tự đặt mua hay cộng tồn bán từ PO.

**Output / postconditions:** Supplier/PurchaseOrder và liên kết nhận có lịch sử, I khác A.

**Alternative / exception:**

- Đợt nhận đã ghi gửi lại không nhập thêm.
- PO nhận đủ số vật lý chưa tự đóng tranh lệch hàng lỗi hoặc tự tạo PO bù.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | PO10 nhận9 rồi1 có hai nguồn đợt và phần còn đúng. |
| Negative | Warehouse quyền nhận không tự đổi giá mua/duyệt PO ngoài quyền. |
| Boundary / uncertain | PO chưa giao20 chỉ I dự kiến, Q/A không tăng. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Supplier, PurchaseOrder, Audit; R: Supplier, PurchaseOrder, Receipt, ReceiptLine, SKU; U: Supplier, PurchaseOrder; D: —.

<a id="fr-036"></a>
## FR-036 — Cảnh báo tồn thấp theo SKU

**Yêu cầu nguồn:** Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI.

**Source:** [interviews/INT-004.md#ans-004-08](../02-requirement-elicitation/interviews/INT-004.md#ans-004-08); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-001;SHR-004 / BO-001;BO-005.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-008;OQ-017.

**Actor tham gia:** Admin, Store Manager, Warehouse Staff, System. **Process:** [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** SKU/ngưỡng/định nghĩa lượng/người nhận và nguồn lượng hiện hành.

**Preconditions:** Full scope after core, ngưỡng theo SKU được người đủ quyền thiết lập; OQ-008/017 chưa tự chọn số.

**Luồng xử lý phân tích:**

1. Rà quyền và ý nghĩa loại lượng dùng so ngưỡng.
2. So nguồn hiện hành, phân biệt R/H/I và độ mới/coverage.
3. Hiển thị/cập nhật cảnh báo có nguồn/việc tiếp phù hợp, không tự PO hoặc dự báo AI.

**Output / postconditions:** StockAlert và căn cứ, không thay đổi A chỉ vì có cảnh báo.

**Alternative / exception:**

- Nguồn chưa rõ không giả tồn0 tạo cảnh báo chắc chắn.
- Lặp cùng điều kiện không spam hoặc tạo đơn mua mới.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | SKU có A dưới ngưỡng đã chốt xuất hiện cảnh báo đúng nghĩa lượng. |
| Negative | Sales/Guest không tự chỉnh ngưỡng hoặc đọc số kho nội bộ. |
| Boundary / uncertain | I đang về không tự che thiếu A; ngưỡng chưa chốt giữ thiết lập chờ. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: StockAlert, WorkItem, Audit; R: SKU, StockBalance, StockReservation, PurchaseOrder, StockAlert; U: StockAlert, WorkItem; D: —.

<a id="fr-037"></a>
## FR-037 — Dashboard quản trị mở rộng

**Yêu cầu nguồn:** Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [interviews/INT-001.md#ans-001-12](../02-requirement-elicitation/interviews/INT-001.md#ans-001-12). **Parent/BO:** SHR-004 / BO-005.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-005;OQ-008.

**Actor tham gia:** Admin, Store Manager, System. **Process:** [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** Metric/chỉ số ngày-tháng-năm/top SKU/tồn, filter/kỳ/as-of và bản định nghĩa.

**Preconditions:** Full scope after core, dùng cùng định nghĩa027/quyền và đủ nguồn metric.

**Luồng xử lý phân tích:**

1. Chọn metric/chế độ xem và đọc nguồn/coverage.
2. Aggregate/tái dùng số core theo grain/filter/cut-off, không tính cạnh tranh công thức.
3. Hiển thị chart/drill-down/phần thiếu theo quyền và giới hạn, không dữ liệu cố định giả.

**Output / postconditions:** Report/dashboard truy được về số nguồn, chưa actual hiệu quả.

**Alternative / exception:**

- Chưa định nghĩa bán chạy theo lượng/tiền/hủy-trả thì chưa tự xếp hạng như đã thống nhất.
- Query lỗi/missing không tô0 cho chart đẹp.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Tổng ngày/tháng/năm và report cùng filter khớp khi định nghĩa cho phép cộng. |
| Negative | Đổi filter hoặc quyền không lộ dòng ngoài phạm vi. |
| Boundary / uncertain | Hoàn khác kỳ/source muộn cập nhật bản có trace, không viết lại snapshot as-of cũ. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Report; R: Report, Order, OrderLine, PriceDecision, MoneyEvent, Refund, StockBalance, Reconciliation; U: —; D: —.

<a id="fr-038"></a>
## FR-038 — Review đã mua và kiểm duyệt

**Yêu cầu nguồn:** Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt). **Parent/BO:** SHR-005;SHR-008 / BO-006;BO-009.

**Priority / release / Status:** Won't Have (core) / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-024.

**Actor tham gia:** Admin, Store Manager, Customer, Guest. **Process:** [PROC-002](../03-business-process-analysis/processes/PROC-002.md), [PROC-012](../03-business-process-analysis/processes/PROC-012.md).

**Input:** Đánh giá/nội dung/quan hệ đã mua và tác vụ kiểm duyệt có lý do/bản.

**Preconditions:** Full scope after core, OQ-024 phải chốt eligibility mua/đơn/dòng/sửa-ẩn và dữ liệu hiển thị.

**Luồng xử lý phân tích:**

1. Xác minh điều kiện người gửi/đối tượng và phạm vi nội dung theo policy.
2. Ghi review của chủ thể đủ điều kiện, xử lý sửa/ẩn theo quyền/bản/lý do.
3. Công bố phần được phép và giữ lịch sử kiểm duyệt, không xóa đánh giá xấu để làm đẹp điểm.

**Output / postconditions:** Review/moderation/audit hoặc từ chối/chờ eligibility, không fake verified purchase.

**Alternative / exception:**

- Guest chỉ đọc public, chưa được giả quyền viết bằng số đơn đoán được.
- Ẩn nội dung không hard-delete lịch sử/tác giả/nguồn mua khi chưa policy retention.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Người mua đủ điều kiện theo rule được chốt có review liên kết đúng. |
| Negative | Không đủ điều kiện/khác customer không tạo đánh giá đã mua. |
| Boundary / uncertain | Hủy/hoàn/đơn phần eligibility cần policy; chưa chốt thì giữ điều thiếu thay tự approved. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Review, Audit; R: Review, Order, OrderLine, CustomerProfile, Product, SKU, UserAccount; U: Review; D: —.

<a id="fr-039"></a>
## FR-039 — Thông báo theo sự kiện được chọn

**Yêu cầu nguồn:** Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [interviews/INT-006.md#ans-006-05](../02-requirement-elicitation/interviews/INT-006.md#ans-006-05); [SURVEY_RESULTS.md#svf-005](../02-requirement-elicitation/SURVEY_RESULTS.md#svf-005). **Parent/BO:** SHR-003 / BO-004;BO-003.

**Priority / release / Status:** Could Have / Conditional design / Needs clarification. **OQ trực tiếp:** OQ-023.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Customer, System. **Process:** [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** Sự kiện/kênh/người nhận/consent/bản nội dung và nguồn tác vụ gửi.

**Preconditions:** Conditional design, OQ-023 còn phải quyết định chọn; không hứa email/SMS thật hoặc phí dịch vụ.

**Luồng xử lý phân tích:**

1. Nếu chọn, xét event hợp lệ/phạm vi người nhận/quyền/consent và dữ liệu tối thiểu.
2. Tạo/tra ý định notification cùng nguồn, gửi mock hoặc kênh đã được phép theo thiết kế.
3. Ghi gửi/chờ/lỗi và đường tra/chống gửi lặp, kết quả gửi không thay state đơn/money.

**Output / postconditions:** Notification có nguồn hoặc không phát sinh khi chưa chọn/không đủ consent.

**Alternative / exception:**

- Nguồn event trùng/timeout gửi phải tra gốc, không spam để chắc hơn.
- Không gửi PII/secret/đơn của người khác hoặc quảng cáo mặc định từ thông báo giao dịch.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Khi lựa chọn thiết kế/consent đủ, sự kiện hợp lệ tạo một tác vụ mock. |
| Negative | Chưa chọn hoặc không quyền không gửi thật/gắn success giả. |
| Boundary / uncertain | Gửi thành công không chứng minh delivered/paid hoặc khách đã đọc. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Notification, Audit; R: Order, Shipment, ReturnCase, UserAccount, Policy, Notification; U: Notification; D: —.

<a id="fr-040"></a>
## FR-040 — Xuất số liệu Excel và CSV

**Yêu cầu nguồn:** Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [interviews/INT-002.md#ans-002-08](../02-requirement-elicitation/interviews/INT-002.md#ans-002-08). **Parent/BO:** SHR-004;SHR-008 / BO-005;BO-009.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-005;OQ-006.

**Actor tham gia:** Admin, Store Manager, Sales Staff, System. **Process:** [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Input:** Bộ lọc/kỳ/as-of/định nghĩa số, định dạng Excel/CSV và actor/phạm vi tải.

**Preconditions:** Full scope after core, quyền report không tự là quyền export, dataset/field phù hợp mục đích.

**Luồng xử lý phân tích:**

1. Tái kiểm quyền/phạm vi/bản report tại tạo và lấy file.
2. Xuất đúng dòng/tổng/coverage/filter, xử lý field text không bị thực thi như công thức ngoài ý muốn.
3. Kiểm file đọc được/khớp số/giới hạn và ghi audit, lỗi/quyền thiếu không bàn giao file.

**Output / postconditions:** Export với metadata/căn cứ/quyền hoặc lỗi/việc tra, không file rỗng giả thành công.

**Alternative / exception:**

- Quyền bị thu hoặc nguồn/bộ lọc lệch chặn tải/công bố.
- Không xuất field nhạy cảm ngoài quyền hoặc link tải công khai không kiểm soát.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | File mở thực sau triển khai có tổng/dòng giống027 cùng filter. |
| Negative | Sales/Admin kỹ thuật không có grant business export không lấy toàn bộ dữ liệu. |
| Boundary / uncertain | Văn bản giống công thức vẫn là text an toàn; file lỗi không báo complete. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: Export, Audit; R: Report, Export, UserAccount, RoleGrant, Audit; U: Export; D: —.

<a id="fr-041"></a>
## FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

**Yêu cầu nguồn:** Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm.

**Source:** [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004); [interviews/INT-001.md#ans-001-06](../02-requirement-elicitation/interviews/INT-001.md#ans-001-06). **Parent/BO:** SHR-006;SHR-008 / BO-007;BO-009.

**Priority / release / Status:** Should Have / Full scope after core / Needs clarification. **OQ trực tiếp:** OQ-004.

**Actor tham gia:** Admin, Store Manager, Sales Staff, Customer, Guest, System. **Process:** [PROC-003](../03-business-process-analysis/processes/PROC-003.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Input:** Tổ hợp ưu đãi/mã, nhóm/thứ tự/basis/cap/quota và phân bổ hoàn/bản rule.

**Preconditions:** Full scope after core, bảng rule tổ hợp được đặc tả; không đổi core một mã ngầm.

**Luồng xử lý phân tích:**

1. Xét tương thích và thứ tự/cơ sở tính/quota từng thành phần theo policy.
2. Tính/giải thích tổng/phân bổ theo bản, từ chối tổ hợp không cho phép và lấy consent.
3. Cam kết usage/SKU/đơn/snapshot chung, lưu căn cứ phân bổ để sửa/hủy/hoàn theo nguồn.

**Output / postconditions:** PriceDecision/usage/phân bổ giữ lịch sử, không mặc nhiên cộng mọi mã.

**Alternative / exception:**

- Thiếu thứ tự/basis/cap/refund allocation giữ chưa đủ rule, không hứa tổng.
- Hủy/hoàn phần không tự phục hồi hết quota hoặc đổi công thức đơn cũ.

| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |
|---|---|
| Positive | Tổ hợp được phép có expected tính độc lập và trace từng mức giảm. |
| Negative | Tổ hợp cấm/không đủ eligibility/quota không áp lách bằng sửa tiền tay. |
| Boundary / uncertain | Rule đổi giữa quote/chốt phải kiểm bản, tổng không âm/vượt quyền; core400k không tự320k. |

**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** C: PriceDecision, VoucherUsage, Audit; R: Promotion, Coupon, VoucherUsage, Order, OrderLine, Refund; U: VoucherUsage; D: —.

## Quy tắc áp dụng chung và phần còn lại

Từng luồng chịu NFR-001…015 phù hợp trong SRS, nhất là quyền server/đối tượng, audit, nhất quán tại lúc chốt, không âm/vượt quota, nguồn/ý định/chống lặp, unknown có đường tra, validation và confidentiality. Những chiều kiểm trong từng FR không thay bộ negative/concurrency/recovery/UX/performance rộng hơn sau thiết kế; không coi3 expected/FR là đã đủ coverage sản phẩm.

Giữ8 state đơn gốc và snapshot, tác vụ/money/stock/carrier riêng; không tự chốt TTL/fees/permission/eligibility/refund/window/rounding/cut-off/quota restoration. Hủy trước giao khác sau giao/bất định, nhả R khác nhận/kiểm H→Q, source thành công/ghi nội bộ chưa rõ phải reconcile gốc. Điều kiện chưa rõ không tự dùng default cho thao tác nhạy cảm.

Full scope và conditional được đặc tả dù chưa MVP, workaround không thay chức năng yêu cầu. SRS/FRD hoàn thành đầu ra Draft/Proposed không là baseline/gate8 hoặc triển khai; BRL/UC/US/AC/TC/RTM/API/ERD chi tiết còn Planned đúng phần, chưa bước 04.03/code.

## Refinement bước 05.04 — nguồn hiện có và điểm bàn giao

Các đoạn Planned/chưa thực hiện trong phạm vi bước 04.01/02 phía trên là **snapshot khi lập tài liệu**, không phủ nhận những phần được bổ sung sau đó. Đã có [catalogue BRL](BUSINESS_RULES_CATALOGUE.md), [27 UC](use-cases/README.md), [stories/AC](user-stories/README.md), [RTM/Excel](RTM.md) và [refinement/reporting Phase5](../05-business-rules/REPORTING_METRICS.md).

[Business Rules Review bước 05.04](../05-business-rules/BUSINESS_RULES_REVIEW.md) đối chiếu các tầng và ghi cách xử lý gap/policy còn mở. Định nghĩa số là Proposed có grain/kỳ/as-of/coverage, không tự chọn Delivered thành doanh thu hoặc đổi requirement/release. Đây là snapshot đầu vào thiết kế bước 05.04. Hiện đã có [SIM-FND-1](../06-system-design/FOUNDATION_DECISIONS.md), [SIM-COM-1](../06-system-design/COMMERCE_DECISIONS.md), [OpenAPI](../06-system-design/api/openapi.yaml) và [gate review hiện hành](REQUIREMENTS_REVIEW.md). Quyết định mới chốt demo recognition/targets có version, không hồi tính fixture lịch sử; trạng thái triển khai/gate theo báo cáo mới. Không coi tài liệu hay fixture là sản phẩm đã chạy.
