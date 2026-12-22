# MODEVA — Phạm vi MVP đề xuất và kế hoạch đầy đủ

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-003 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 04.01 |
| Trạng thái | Proposed MVP/core, chưa Approved/baseline/fit effort hoặc triển khai |

## Quyết định phạm vi và căn cứ

**Mô phỏng phục vụ học tập.** MVP đề xuất dùng ranh giới Core của catalogue hiện có, giữ luồng bán tại quầy và website với cùng nguồn SKU/giá/quota/tiền. Mục tiêu là một luồng bán–cam kết–giao–tiền–hậu mãi–đối chiếu có kiểm soát; không chỉ trang trưng bày hoặc nút thành công giả. Đây là đề xuất trình tự phát hành, không xác nhận mọi Must đủ chi tiết hoặc vừa400 giờ.

[CSV catalogue](../02-requirement-elicitation/requirements-catalogue.csv)/[MoSCoW](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md) vẫn là nguồn priority/release/dependencies, [BRD](BRD.md) giải thích10 BR/9 BO và [Scope](../01-project-initiation/PROJECT_SCOPE.md) giữ nghĩa vụ full scope. [JSON phạm vi](mvp-scope.json) bổ sung lý do/nhóm/workaround/điều kiện quay lại, [pipeline](../../scripts/mvp_pipeline.py) sinh bản này; không sửa riêng Markdown hoặc âm thầm đổi CSV để giảm số lượng. Owner refinement trong bảng là đề xuất điều phối, không phê duyệt shop thật hoặc thay Stakeholder nguồn.

Chưa có capacity/timesheet/ước lượng chi tiết đủ để hạ Must. Giữ nguyên68 Must/9 Should/1 Could/2 Won't core,21 Proposed/59 Needs clarification. Nếu sau thiết kế vượt công suất, phải replan hoặc đề nghị thay đổi scope/priority có lý do/impact/nguồn, giữ lịch sử và full scope; không bỏ quyền/toàn vẹn/đối soát để ép fit lịch. FR-007 là Should nhưng đang Core, có cách giản lược được nêu; Core không đồng nghĩa mọi dòng là Must.

## Số lượng và ý nghĩa

| Phân loại | Core | Full scope after core | Conditional design | Tổng |
|---|---:|---:|---:|---:|
| BR | 10 | 0 | 0 | 10 |
| SHR | 9 | 0 | 0 | 9 |
| FR | 31 | 9 | 1 | 41 |
| NFR | 15 | 0 | 0 | 15 |
| TR | 4 | 1 | 0 | 5 |
| Tổng dòng catalogue | 69 | 10 | 1 | 80 |

69 dòng Core gồm10 BR/9 SHR/31 FR/15 NFR/4 TR; không69 feature/69 task hoặc % effort vì có quan hệ cha/con và kiểm soát xuyên luồng. Ngoài core có9 FR+TR-001 full scope và FR-039 conditional. Không lấy174 tình huống Phase3 hoặc30 case BRD làm TC Passed/coverage triển khai.

## 10 nhóm năng lực core và kết quả tối thiểu cần có

Các kết quả dưới đây là phạm vi nghiệp vụ/định hướng refinement, chưa AC/TC/baseline hoặc chức năng đã chạy. Toàn bộ FR Core xuất hiện đúng một nhóm để quản lý phạm vi; luồng thực thi có thể dùng lại giữa các nhóm, không tạo engine/tồn/quyền riêng.

<a id="core-group-01"></a>
### Nhóm 1 — Catalogue và tra SKU có nguồn

**Phạm vi:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003).

**Lý do giữ trong MVP:** Khách/nhân viên phải phân biệt đúng mẫu/màu/size và biết lượng nào có thể hứa trước nhận mua.

**Kết quả tối thiểu cần đặc tả/kiểm:** Danh mục/SKU/ảnh/bảng đo có quyền/nguồn; tìm/lọc/chọn và loading/empty/error, H/I/R không tự là available; xem chưa giữ.

<a id="core-group-02"></a>
### Nhóm 2 — Tiếp nhận, dữ liệu khách và nội dung đã chốt

**Phạm vi:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007).

**Lý do giữ trong MVP:** Cần một ý định mua/nguồn/bản và người nhận việc thay vì phiếu đứt đoạn; giữ ca quầy đơn giản.

**Kết quả tối thiểu cần đặc tả/kiểm:** Tạo/liên kết request kể cả chưa thành đơn, snapshot/consent và dữ liệu tối thiểu; không gộp theo số chung. FR-007 Should/Core có queue giản lược hoặc bàn giao kiểm soát, không bỏ nguồn việc.

<a id="core-group-03"></a>
### Nhóm 3 — Giỏ và checkout

**Phạm vi:** [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009).

**Lý do giữ trong MVP:** Website phải đi từ lựa chọn tới quyết định mua có tổng rõ, không chỉ trưng bày.

**Kết quả tối thiểu cần đặc tả/kiểm:** Giỏ đúng biến thể/lượng, tổng dự kiến; checkout xác nhận tổng/địa chỉ/điều kiện và kết quả gửi chưa rõ có đường tra, giỏ chưa SKU/quota cam kết.

<a id="core-group-04"></a>
### Nhóm 4 — Cam kết và nguồn hình thành tồn

**Phạm vi:** [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025).

**Lý do giữ trong MVP:** Không thể bán đúng hoặc giải thích tồn nếu bỏ giữ/nhả/nhận/điều chỉnh có nguồn.

**Kết quả tối thiểu cần đặc tả/kiểm:** Điểm cam kết chung, không âm/lặp; Q/R/A/H/I tách rõ, nhả chưa xuất khác nhận lại; phiếu thực nhận/đạt/lỗi/thiếu và kiểm kê/duyệt/ledger có trước-sau/lý do.

<a id="core-group-05"></a>
### Nhóm 5 — Bán quầy và nguồn thu mock

**Phạm vi:** [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013).

**Lý do giữ trong MVP:** Quầy là kênh chính trong kịch bản và tiền cần nguồn độc lập với kết quả giao.

**Kết quả tối thiểu cần đặc tả/kiểm:** POS cùng giá/tồn/quota, khách ẩn danh hợp lệ, không kho riêng/offline/carrier ép buộc. Cash/COD/online mock có nghĩa vụ/nguồn/kết quả nội bộ; bất định không thu lại mù hoặc báo thành công giả.

<a id="core-group-06"></a>
### Nhóm 6 — Vòng đời đơn, sửa/hủy và tranh lệch

**Phạm vi:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032).

**Lý do giữ trong MVP:** Cần biết việc đã xảy ra và nghĩa vụ còn lại, không chỉ nhãn trạng thái.

**Kết quả tối thiểu cần đặc tả/kiểm:** Tám state đơn gốc/mapping phải chốt, mốc thực/ghi riêng; sửa theo field×mốc×impact/quyền/bản. Hủy-giao loại trừ tác động trái nhau, tranh lệch giữ hai nguồn và người tra, request/ACK chưa kết quả.

<a id="core-group-07"></a>
### Nhóm 7 — Giá, chương trình và lượt dùng

**Phạm vi:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019).

**Lý do giữ trong MVP:** Lời hứa tổng/quy tắc giảm phải thống nhất trước khi nhận tiền và cam kết hàng.

**Kết quả tối thiểu cần đặc tả/kiểm:** Core một mã cấp đơn có tương thích giảm sản phẩm, minimum/cap/thời hạn theo rule sẽ chốt; báo giá chưa quota, chốt đơn/SKU/quota/snapshot nhất quán; hủy/hoàn không tự khôi phục lượt.

<a id="core-group-08"></a>
### Nhóm 8 — Tiếp nhận hậu mãi, hoàn mock và thông tin chính sách

**Phạm vi:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031).

**Lý do giữ trong MVP:** Hoãn workflow đổi nâng cao không cho phép bỏ tiếp nhận/từ chối hoặc tạo hàng/tiền ảo.

**Kết quả tối thiểu cần đặc tả/kiểm:** Case gắn đơn/dòng/kiểm hàng/consent, kho và tiền riêng; trần hoàn tính cả đang xử lý, đúng quyền/nguồn/không lặp. Trang chính sách/giao-đổi/liên hệ/giới thiệu chỉ hứa điều kiện đã chốt, mô phỏng rõ; core chưa nút đổi021 tự động giả.

<a id="core-group-09"></a>
### Nhóm 9 — Đối soát và số quản trị nền

**Phạm vi:** [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027).

**Lý do giữ trong MVP:** Owner cần kiểm số bán/giao/thu/hoàn/phí theo nguồn trước chart nâng cao.

**Kết quả tối thiểu cần đặc tả/kiểm:** Core báo cáo/lọc/drill-down nguồn, công thức/grain/kỳ/as-of/coverage phải chốt; gross/phí/net/tiền chưa rõ tách; không nhân do join/retry hoặc điền missing thành0.

<a id="core-group-10"></a>
### Nhóm 10 — Không gian khách và quản trị quyền

**Phạm vi:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030).

**Lý do giữ trong MVP:** Tài khoản/phạm vi dữ liệu và quyền sửa nhạy cảm là điều kiện vận hành, không phần trang trí.

**Kết quả tối thiểu cần đặc tả/kiểm:** Khách chỉ dữ liệu mình được phép, staff quyền server/đối tượng; quản lý nhân viên/tập quyền/audit. Không ép account quầy, không cấp quyền toàn Sales hoặc owner/Admin giả hai reviewer; matrix chi tiết ở phần sau.

## Danh mục 31 FR Core — lấy trực tiếp từ catalogue

| ID | Năng lực | Priority | Dependencies trực tiếp | Status |
|---|---|---|---|---|
| [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Quản lý danh mục và biến thể | Must Have | None | Needs clarification |
| [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002) | Tra cứu và chọn hàng | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Needs clarification |
| [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003) | Tra lượng có thể cam kết | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | Needs clarification |
| [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004) | Ghi nhận yêu cầu mua đa kênh | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Needs clarification |
| [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005) | Quản lý và liên kết hồ sơ khách | Must Have | [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006) | Tạo đơn và giữ nội dung đã chốt | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017) | Needs clarification |
| [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007) | Hàng đợi việc chờ và bàn giao | Should Have | [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014) | Needs clarification |
| [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008) | Quản lý giỏ theo biến thể | Must Have | [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017) | Needs clarification |
| [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009) | Checkout xác nhận tổng và kết quả | Must Have | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | Needs clarification |
| [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010) | Giữ và nhả cam kết SKU | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | Needs clarification |
| [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011) | POS dùng chung nguồn nghiệp vụ | Must Have | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | Needs clarification |
| [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012) | Ghi nhận COD và thu tại quầy mô phỏng | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Needs clarification |
| [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013) | Thanh toán online mô phỏng có nhánh chưa rõ | Must Have | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012) | Needs clarification |
| [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014) | Xử lý và theo dõi tám trạng thái đơn | Must Have | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | Needs clarification |
| [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015) | Yêu cầu hủy và xác minh kết quả | Must Have | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012) | Needs clarification |
| [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016) | Sửa đơn có kiểm soát tác động | Must Have | [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017) | Tính giá và voucher core giải thích được | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019) | Needs clarification |
| [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | Kiểm lượt dùng và khôi phục voucher | Must Have | [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019) | Quản trị promotion và coupon | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020) | Tiếp nhận và kiểm nhận đổi trả | Must Have | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | Hoàn tiền mô phỏng theo quyết định | Must Have | [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023) | Nhận kho và tách hàng lệch lỗi | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | Kiểm kê và điều chỉnh có căn cứ | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | Sổ biến động theo SKU và nguồn | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Needs clarification |
| [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | Đối soát thu hộ và giao dịch tiền | Must Have | [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | Needs clarification |
| [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027) | Báo cáo quản trị cơ bản truy nguồn | Must Have | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | Needs clarification |
| [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | Ghi nguồn và mốc sự kiện | Must Have | [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Needs clarification |
| [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | Tài khoản và không gian khách | Must Have | [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |
| [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Quản lý nhân viên và tập quyền | Must Have | None | Needs clarification |
| [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031) | Thông tin chính sách và thương hiệu | Must Have | None | Needs clarification |
| [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032) | Theo dõi tranh lệch giao nhận | Must Have | [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Needs clarification |

## Kiểm soát/chuyển tiếp core không được hoãn ngầm

**BR Core:** [BR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-001), [BR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-002), [BR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-003), [BR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-004), [BR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-005), [BR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-006), [BR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-007), [BR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-008), [BR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-009), [BR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#br-010).

**SHR Core:** [SHR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-001), [SHR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-002), [SHR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-003), [SHR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-004), [SHR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-005), [SHR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-006), [SHR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-007), [SHR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-008), [SHR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-009).

**NFR Core:** [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-006), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-008), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009), [NFR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-010), [NFR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-011), [NFR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-012), [NFR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-013), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014), [NFR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-015).

**TR Core:** [TR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-002), [TR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-003), [TR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-004), [TR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-005).

NFR-001 quyền server/đối tượng,002 audit,003 nhất quán,004 chống lặp,005 không vượt SKU/quota và009 kết quả chưa rõ là điều kiện của giao dịch core, không giảm thành ẩn nút/log giả. Các NFR còn lại (validation/UX/hiệu năng/restore/deploy/asset/số báo cáo theo catalogue) giữ phạm vi và câu hỏi cần chốt, không tự đặt ngưỡng để giả đủ. TR Core giữ chuẩn bị/chuyển cách làm/đo/bàn giao theo nội dung nguồn, chưa training/restore hoặc dữ liệu thực.

Phụ thuộc core đã đối chiếu không yêu cầu ID deferred trực tiếp; điều này chỉ kiểm cấu trúc, chưa chứng minh policy/thiết kế/effort đã đủ. Mỗi nhóm còn chịu NFR phù hợp dù bảng FR không lặp hết. FR-007 có thể dùng sổ bàn giao có nguồn/người nhận khi giản lược queue, không bỏ FR-004/nguồn việc hoặc gọi sổ giấy là chức năng phần mềm đã triển khai.

## Phần ngoài core vẫn giữ trong kế hoạch đầy đủ

Không có ngày/effort cam kết mới. Điều kiện quay lại là điều kiện refinement/thực hiện sau core, không giấy phép bỏ khỏi prompt. Feature full scope chỉ được coi hoàn tất khi có triển khai/kiểm thật ở phase tương ứng. Conditional FR-039 phải có quyết định thiết kế có nguồn, chưa hứa email/SMS thật hoặc phí dịch vụ.

<a id="scope-fr-021"></a>
### FR-021 — Đổi size màu và xử lý chênh lệch

**Catalogue:** [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022).

**Lý do chưa đưa vào core:** Workflow đổi hàng/chênh lệch cần policy eligibility/giá/thu-hoàn/quyền và liên kết dòng cũ-mới đủ; giữ core tiếp nhận/hoàn trước.

**Workaround và giới hạn:** FR-020/022 ghi case/lựa chọn/quyết định có quyền và nghĩa vụ theo nguồn; nếu xử lý thủ công có kiểm soát phải nói rõ, không nút đổi giả hoặc bỏ consent/kiểm SKU.

**Hệ quả hoãn theo nguồn:** Core phải giữ hồ sơ/lựa chọn và xử lý nghĩa vụ bằng FR-020/022; không có nút đổi tự động giả.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, refine OQ-007/010, cam kết SKU thay, giá/phân bổ và recovery; đặc tả/triển khai/kiểm đổi đầy đủ trong full scope. / SH-002.

<a id="scope-fr-033"></a>
### FR-033 — Bộ sưu tập và quản trị media mở rộng

**Catalogue:** [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030).

**Lý do chưa đưa vào core:** Media/collection/thứ tự hiển thị nâng cao không cần cho đường mua cơ bản nhưng thuộc catalogue đầy đủ.

**Workaround và giới hạn:** FR-001 giữ ảnh/danh mục/size guide cơ bản có quyền; chưa editor media/bộ sưu tập nâng cao, không dùng asset không rõ nguồn.

**Hệ quả hoãn theo nguồn:** Tạm dùng danh mục cơ bản; vẫn phải hoàn thiện phạm vi đầy đủ.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core và dữ liệu/quyền nội dung OQ-017 đủ, đặc tả media/collection/lifecycle và credit rồi thực hiện full scope. / SH-002.

<a id="scope-fr-034"></a>
### FR-034 — Danh sách yêu thích

**Catalogue:** [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034); Won't Have (core) / Full scope after core / Proposed. **Dependencies:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029).

**Lý do chưa đưa vào core:** Wishlist chưa trên đường chốt bán/đối soát, Won't core không xóa nhu cầu lưu yêu thích khỏi prompt.

**Workaround và giới hạn:** Khách tra/mua trực tiếp qua002/008; giỏ không được gọi là wishlist thay thế, chưa hứa giữ hàng/giá vì xem/lưu.

**Hệ quả hoãn theo nguồn:** Core mua trực tiếp; wishlist vẫn cần thực hiện trước tuyên bố xong full scope.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, chốt mô hình lưu theo sản phẩm/SKU/quyền tài khoản, trường hợp ngừng bán và thực hiện wishlist theo full scope. / SH-002.

<a id="scope-fr-035"></a>
### FR-035 — Nhà cung cấp và đơn mua

**Catalogue:** [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030).

**Lý do chưa đưa vào core:** NCC/đơn mua/đang về nhiều đợt cần chuẩn nguồn/dữ liệu riêng ngoài đường nhận core.

**Workaround và giới hạn:** FR-023/025 dùng chứng từ nguồn hợp lệ và lần nhận/ledger, có phần thiếu/lỗi; chưa module quản trị NCC/PO, PO chưa về không tăng A.

**Hệ quả hoãn theo nguồn:** Tạm ghi nguồn chứng từ nhập core; thiếu planning nhà cung cấp/PO đầy đủ.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, OQ-017 và quan hệ đơn mua/lần nhận/chênh lệch được đặc tả, thực hiện quản lý NCC/PO đầy đủ. / SH-004.

<a id="scope-fr-036"></a>
### FR-036 — Cảnh báo tồn thấp theo SKU

**Catalogue:** [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030).

**Lý do chưa đưa vào core:** Cảnh báo cần ngưỡng theo SKU/định nghĩa lượng/điều kiện thông tin, chưa thể tự đặt mức cho đủ tính năng.

**Workaround và giới hạn:** Kho rà lượng theo FR-003 có nguồn, phân biệt R/H/I; tăng công rà và chưa cảnh báo tự động, không tự đặt mua/dự báo AI.

**Hệ quả hoãn theo nguồn:** Tăng công rà kho; không loại khỏi phạm vi đầy đủ.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, refine OQ-008/017/định nghĩa ngưỡng và người nhận, thực hiện cảnh báo có nguồn/không bão thông báo. / SH-004.

<a id="scope-fr-037"></a>
### FR-037 — Dashboard quản trị mở rộng

**Catalogue:** [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003).

**Lý do chưa đưa vào core:** Dashboard/chỉ số đầy đủ cần công thức/grain/kỳ/workload đã thống nhất, ưu tiên số đối chiếu core trước.

**Workaround và giới hạn:** FR-027 báo cáo nền/lọc/dòng nguồn thật khi triển khai, chưa đủ chart ngày/tháng/năm/top SKU/tồn đầy đủ; không hình số cố định giả.

**Hệ quả hoãn theo nguồn:** Core có báo cáo nền; chưa đủ dashboard/chỉ số full scope.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, chốt OQ-005/008 và metric/bộ lọc, tái dùng số nguồn cho dashboard đầy đủ theo Phase5/thiết kế sau. / SH-002.

<a id="scope-fr-038"></a>
### FR-038 — Review đã mua và kiểm duyệt

**Catalogue:** [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038); Won't Have (core) / Full scope after core / Needs clarification. **Dependencies:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030).

**Lý do chưa đưa vào core:** Review sau mua/moderation còn eligibility/quyền/ẩn-sửa cần chốt, chưa cần để khép đơn core.

**Workaround và giới hạn:** Core chưa chức năng review, không tạo đánh giá giả đã mua hoặc xóa phản hồi xấu; catalogue/trang thông tin không được coi đã thay review.

**Hệ quả hoãn theo nguồn:** Core chưa review; vẫn giữ yêu cầu sau core, không coi là bỏ khỏi prompt.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core và OQ-024 đủ điều kiện mua hợp lệ/lifecycle/quyền/dữ liệu, thực hiện review/kiểm duyệt có audit như full scope. / SH-002.

<a id="scope-fr-039"></a>
### FR-039 — Thông báo theo sự kiện được chọn

**Catalogue:** [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039); Could Have / Conditional design / Needs clarification. **Dependencies:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029).

**Lý do chưa đưa vào core:** Ứng viên conditional cần quyết định sự kiện/kênh/nguồn gửi/quyền/cost, không mặc nhiên chọn dịch vụ thật.

**Workaround và giới hạn:** Khách/nhân viên tra kết quả/việc chờ core; chưa hứa email/SMS/push thật hoặc gửi thông tin nhạy cảm.

**Hệ quả hoãn theo nguồn:** Khách tra cứu core; chưa hứa email/SMS thật hoặc dịch vụ trả phí.

**Điều kiện quay lại / owner refinement đề xuất:** OQ-023 cần quyết định thiết kế có nguồn khi được giao; nếu chọn phải đặc tả/kiểm, nếu không chọn ghi rõ căn cứ, không tự xóa dòng. / SH-005.

<a id="scope-fr-040"></a>
### FR-040 — Xuất số liệu Excel và CSV

**Catalogue:** [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030).

**Lý do chưa đưa vào core:** Excel/CSV exporter cần đúng quyền/filters/kỳ/định nghĩa và văn bản an toàn, ngoài báo cáo nền core.

**Workaround và giới hạn:** Đối chiếu trong FR-027 có dòng nguồn, chưa file xuất tự động; không nút tải rỗng hoặc tuyên bố bảng màn hình là export.

**Hệ quả hoãn theo nguồn:** Tạm dùng báo cáo core; vẫn phải có Excel/CSV theo full scope.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, chốt OQ-005/006, định dạng/grain/download/quyền và kiểm file đọc được/tổng khớp/không chạy công thức văn bản ngoài ý muốn. / SH-002.

<a id="scope-fr-041"></a>
### FR-041 — Cộng dồn ưu đãi trong phạm vi đầy đủ

**Catalogue:** [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022).

**Lý do chưa đưa vào core:** Stacking nhiều ưu đãi tăng tổ hợp/tương thích/thứ tự/basis/cap/phân bổ hoàn; core chọn rule tối thiểu thay cộng tùy ý.

**Workaround và giới hạn:** FR-017/018/019 core một mã cấp đơn có tương thích, giải thích chọn/thay mã;400k→350k hoặc370k, không tự320k và không giảm tiền tay né quota.

**Hệ quả hoãn theo nguồn:** Chỉ hoãn khỏi core, không bỏ yêu cầu marketing/cộng dồn trong prompt hoặc tuyên bố full scope hoàn thành trước khi có.

**Điều kiện quay lại / owner refinement đề xuất:** Sau core, OQ-004 và rule/giá/phân bổ hoàn022 đủ; thực hiện stacking/bảng tổ hợp/kiểm đồng thời theo full scope, không tuyên bố xong toàn dự án trước khi có. / SH-001.

<a id="scope-tr-001"></a>
### TR-001 — Chuẩn bị demo data và đối soát đầu kỳ

**Catalogue:** [TR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-001); Should Have / Full scope after core / Needs clarification. **Dependencies:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [NFR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-013), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014).

**Lý do chưa đưa vào core:** Bộ demo định lượng đầy đủ là gói chuẩn bị riêng sau core, không đồng nhất với dữ liệu tối thiểu để phát triển/kiểm mỗi luồng.

**Workaround và giới hạn:** Core vẫn có bootstrap/fixture/seed phù hợp NFR-013 để UI–API–DB chạy thật sau gate; bộ nhỏ phải ghi rõ chưa đạt chỉ tiêu toàn dự án, không hardcode thay database.

**Hệ quả hoãn theo nguồn:** Chưa đủ số lượng/chất lượng để tuyên bố hoàn thành demo data toàn dự án.

**Điều kiện quay lại / owner refinement đề xuất:** Khi đủ chức năng/schema và nguồn/quyền ảnh OQ-017, tạo/đối chiếu bộ đủ60 sản phẩm/8 danh mục/200 SKU/50 khách/5 nhân viên/300 đơn6 tháng/10 promotion và case biên theo nguồn. / SH-004.

## Luồng nghiệm chứng phạm vi dự kiến, chưa test run

| Hành trình cần kiểm sau đặc tả/thiết kế/gate | Kết quả/ranh giới cần giữ |
|---|---|
| Khách web hoặc nhân viên nhận ý định, chọn SKU/tổng và xác nhận | Nguồn request/bản/snapshot, không giỏ giữ hàng; policy định danh/guest cần chốt, không merge theo số dùng chung |
| Quầy và web cùng chọn chiếc/lượt cuối | Một điểm cam kết đơn/SKU/quota nhất quán, không ưu tiên quầy riêng, thua tranh chấp/unknown có đường tra |
| Thu cash/COD/online mock và giao quầy/carrier mock | Nguồn tiền/giao riêng, không dựa ảnh/return page hoặc tạo vận đơn cho quầy; giao bất định không đưa thêm hàng/thu lại |
| Hủy trước/sau/bàn giao đang bất định | Request khác kết quả; nhả R chưa xuất khác nhận/kiểm hàng về, quyền giao và hủy không áp tác động trái nhau |
| Đổi/trả/hoàn, hàng lỗi/size thay hết | Giữ mọi yêu cầu, consent/kiểm nhận/quyền/trần hoàn; core chưa workflow đổi021 tự động nhưng không bỏ nghĩa vụ hoặc auto-refund |
| Nhận kho/điều chỉnh/kiểm lại và báo cáo |10 dự kiến/9 nhận/8 đạt1 lỗi1 thiếu; H→Q không cộng hai lần, báo cáo đúng grain/kỳ/as-of, gross/phí/net/missing rõ |
| Quyền bị thu/owner kiêm Admin/thiếu reviewer | Kiểm server theo đối tượng/tác động, audit, việc chờ và giới hạn; không quyền rộng hoặc reviewer giả |
| Mất kết nối/retry/nguồn muộn | Tra cùng ý định, không đơn/giữ/thu/hoàn/quota/xuất lặp; không hứa bán offline hoặc thành công giả |

MVP khi đến triển khai phải có UI–API–database thật và xử lý nghiệp vụ thực trong môi trường demo; dữ liệu tổng hợp/nguồn thanh toán-vận chuyển mock được ghi đúng, không thay chức năng bằng thông báo thành công giả. Hiện chỉ tài liệu, chưa implementation hoặc test run.

## Demo data, effort và điều kiện phát hành

TR-001 full scope giữ nguyên tối thiểu60 sản phẩm/8 danh mục/200 SKU (kịch bản~240),50 khách/5 nhân viên/300 đơn trong6 tháng/10 promotion cùng nhận/xuất/hủy/đổi/case biên và asset có quyền. Chưa tạo seed ở bước 04.01. Core vẫn cần dữ liệu/khởi tạo đủ để kiểm luồng thực theo NFR-013, không trì hoãn toàn bộ data prerequisite vì TR-001 fullscope; một bộ fixture nhỏ không thay chỉ tiêu bộ demo đầy đủ khi tuyên bố xong toàn dự án.

Core400h×100k/h+20%=48 triệu là ASM-B11, không ngân sách toàn dự án hoặc chứng minh31 FR fit; WBS976–1580h trước dự phòng là ước lượng toàn phạm vi, không actual/remaining từ hôm nay. Cần breakdown/tiêu chí/thiết kế/capacity/độ rủi ro thật ở bước sau, thêm dự phòng một lần theo nguồn; không lấy số requirement làm giờ công. Nếu vượt phải báo trade-off/replan đúng scope, không âm thầm xóa phần full scope.

Điều kiện trước code vẫn gate Phase8 sau đặc tả/thiết kế/review, không mở bằng BRD/MVP này. Trước phát hành phải có phần được chọn rõ policy/quyền/nguồn/AC, phần kiểm sản phẩm positive/negative/concurrency/recovery/UX/data/export nếu thuộc scope và evidence thật, giới hạn được công bố. Thiếu điều kiện ghi Blocked/Not Run đúng phạm vi, không tự Approved/UAT Passed.24 OQ giữ8 partial/16 Open/0 Closed, chưa mục tiêu/KPI/ROI actual hoặc go-live thật.

## Liên kết và trạng thái bàn giao

[BRD](BRD.md), [quy ước ID](ID_CONVENTIONS.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [GAP/cải tiến](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md) và15 quy trình vẫn cùng nguồn/mô phỏng. Chuỗi trace chi tiết BRL/UC/US/AC/Screen/API/TC/Implementation/Test Result còn Planned, không cấp ID hoặc tạo workbook RTM giả để tuyên bố hoàn thành cả phase. bước 04.01 chỉ chốt đầu ra nội bộ theo phạm vi, chưa bước 04.02 hoặc code.

## Refinement bước 05.04 — nguồn hiện có và điểm bàn giao

Các đoạn Planned/chưa thực hiện trong phạm vi bước 04.01/02 phía trên là **snapshot khi lập tài liệu**, không phủ nhận những phần được bổ sung sau đó. Đã có [catalogue BRL](BUSINESS_RULES_CATALOGUE.md), [27 UC](use-cases/README.md), [stories/AC](user-stories/README.md), [RTM/Excel](RTM.md) và [refinement/reporting Phase5](../05-business-rules/REPORTING_METRICS.md).

[Business Rules Review bước 05.04](../05-business-rules/BUSINESS_RULES_REVIEW.md) đối chiếu các tầng và ghi cách xử lý gap/policy còn mở. Định nghĩa số là Proposed có grain/kỳ/as-of/coverage, không tự chọn Delivered thành doanh thu hoặc đổi requirement/release. Đây là snapshot đầu vào thiết kế bước 05.04. Hiện đã có [SIM-FND-1](../06-system-design/FOUNDATION_DECISIONS.md), [SIM-COM-1](../06-system-design/COMMERCE_DECISIONS.md), [OpenAPI](../06-system-design/api/openapi.yaml) và [gate review hiện hành](REQUIREMENTS_REVIEW.md). Quyết định mới chốt demo recognition/targets có version, không hồi tính fixture lịch sử; trạng thái triển khai/gate theo báo cáo mới. Không coi tài liệu hay fixture là sản phẩm đã chạy.
