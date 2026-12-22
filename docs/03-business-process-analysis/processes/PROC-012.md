# PROC-012 — Quản lý sản phẩm, SKU và nguồn nội dung

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-018 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần / Process ID | bước 03.05 / PROC-012; alias PR-012 theo DEC-043 |
| Trạng thái | AS-IS mô phỏng / TO-BE Proposed, chưa baseline catalogue/asset/permission |

## Mục tiêu, actor và ranh giới

**Mô phỏng phục vụ học tập.** Một nguồn định danh mẫu/SKU/màu/size và dữ liệu hiện hành có quyền/nguồn, giữ lịch sử khi sửa/ngừng bán. Chủ quy trình SH-002 (E01 quản lý); SH-004 (E04 kho) đối chiếu nhãn/thuộc tính; SH-003 (E02/E03 bán hàng) phản hồi/tra thông tin mới; SH-009 Admin là owner hiện có, không một nhân viên thứ sáu. Thao tác giá ngoại lệ cần owner/quyền theo policy, không tự cấp quyền rộng để bỏ lỗi.

Hai pool: bên gửi thông tin/nội dung black-box và shop, một lane tổng hợp actor trên tác vụ. Hai message flow dữ liệu, không API hãng/CMS thật. AS-IS bảng/nhãn/bài đăng thủ công; TO-BE người quản trị kiểm nội dung rồi ứng dụng lưu Proposed. [PROC-002](PROC-002.md)/[PROC-003](PROC-003.md) đọc catalogue, [PROC-004](PROC-004.md)/[PROC-006](PROC-006.md) giữ snapshot giá/thuộc tính đã chốt, [PROC-007](PROC-007.md)/[PROC-011](PROC-011.md) quản lượng; form sản phẩm **không là đường sửa số tồn**. [PROC-010](PROC-010.md) vẫn truy được SKU/dòng cũ cho hậu mãi.

## Trigger, input, output và điều kiện

- **Trigger:** thêm mẫu/biến thể/danh mục, sửa giá/thuộc tính/ảnh/bảng đo, ngừng bán/hiển thị hoặc nhận phản hồi sai dữ liệu.
- **Input:** thao tác/bản hiện tại/quyền, mã mẫu/SKU và tổ hợp thực kinh doanh; giá và phạm vi hiệu lực; danh mục/bộ sưu tập; nội dung/nguồn/quyền sử dụng/credit; bảng đo gắn mẫu/phiên bản/nguồn; quan hệ đơn/tồn/cam kết/hậu mãi đã phát sinh.
- **Output:** catalogue/SKU hiện hành hoặc bản cần bổ sung/chờ, audit lý do/actor/trước-sau/nguồn, trạng thái hiển thị-bán phù hợp và việc cập nhật kênh; lịch sử và nghĩa vụ không bị xóa.
- **Preconditions:** một nguồn định danh chung, quyền hợp lệ, nguồn nội dung có căn cứ cho thao tác; chưa có catalogue/ảnh thương hiệu thật được xác nhận. OQ-003/004/006/017/024 chưa đóng: chưa tự chọn chuẩn mã/case/alias/retention/quyền ẩn review.
- **Postconditions:** dữ liệu công bố theo quyền/nguồn, định danh không trùng; đơn cũ không đổi giá/size chỉ vì sửa catalogue; SKU ngừng bán vẫn truy được để xử lý việc đã có. Nếu ghi chưa rõ/bản xung đột thì có việc tra, chưa báo thay đổi thành công.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview |
|---|---|---|
| AS-IS thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-012/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-012/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-012/as-is.png) |
| TO-BE Proposed | [to-be.bpmn](../../../diagrams/bpmn/PROC-012/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-012/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-012/to-be.png) |

![PROC-012 TO-BE mô phỏng](../../../diagrams/bpmn/PROC-012/to-be.png)

Prefix `PROC012_ASIS_`/`PROC012_TOBE_`; suffix flow bên dưới tra được. XML/BPMNDI `isExecutable=false`. [Editor evidence](../../../diagrams/bpmn/PROC-012/editor-validation.json) không là test CMS/DB hoặc bằng chứng có quyền ảnh thật.

## Main Flow — AS-IS mô phỏng

1. `Start → Request → RequestOK`: quản lý nhận thông tin từ bảng/ảnh/nhãn, ghi đề nghị và dò nguồn/bản cần sửa. Chưa mô tả màn hình MODEVA đã tồn tại.
2. `Identity → IdentityOK`: kho/quản lý đối chiếu đúng mẫu/màu/size, mã và tổ hợp bán. Tên/ảnh giống nhau không đủ định danh; nhãn mờ cần hỏi lại.
3. `Content → ContentOK → History → HistoryOK`: kiểm thông tin/nguồn ảnh/bảng đo/giá và ảnh hưởng tới phiếu đã có, hỏi quyền cho sửa/ngừng. `Save → SaveOK` sửa bảng/nhãn và ghi lý do; `Publish → End` báo dữ liệu hiện hành cho người bán. Đây là việc thủ công trong ca dựng, không bảo đảm mọi kênh đồng bộ hoặc unique constraint đã có.

**Alternative Flow:** mẫu thiếu ảnh có quyền/bảng đo giữ cần bổ sung, không gọi hoàn chỉnh. **Exception Flow:** SKU trùng/mã không rõ/nguồn thiếu/quyền sai/phiếu cũ còn tham chiếu thì kiểm lại. PP-002/007 minh họa người bán tra nhầm giá hoặc size khi bảng/bài đăng lệch, chưa xác nhận lỗi thực địa.

## Main Flow — TO-BE Proposed

1. `Request` ghi thao tác/nguồn/lý do, kiểm quyền/đối tượng/bản và kết quả cùng việc. Gửi lại thao tác đã rõ trả đúng kết quả, không tạo thêm SKU; cùng tham chiếu khác nội dung phải tra. Không sửa dữ liệu chỉ bằng quyền xem catalogue.
2. `Identity` xác định danh mục/mẫu và các tổ hợp thực kinh doanh. Không tự sinh tích Descartes mọi màu×size; SKU và tổ hợp theo chính sách định danh sẽ chốt. `IdentityOK` chặn trùng/chưa rõ: không tự gộp hai SKU có lịch sử hay đổi mã tạm để né lỗi. Nhập “m”/“M”/khoảng trắng cần rà chuẩn OQ-017, chưa tự quyết chúng luôn là một hoặc hai SKU.
3. `Content` kiểm giá hiện hành/phạm vi hiệu lực, mô tả, ảnh và quyền sử dụng/credit, bảng đo/đơn vị gắn đúng mẫu/nguồn. Một ký hiệu M không đồng nghĩa số đo mọi mẫu giống nhau. Điều kiện đủ dữ liệu **phụ thuộc thao tác**: ngừng bán vì ảnh vi phạm không bị bắt bổ sung ảnh mới trước khi ẩn, nhưng công bố mới không được giả có nguồn đủ. Ảnh placeholder/tự tạo phải ghi đúng loại, không nhận là asset hãng đã xác minh.
4. `History` rà đơn/dòng/kho/R/hậu mãi, giữ định danh và nghĩa vụ. Có thể ngừng nhận bán mới nhưng giữ truy cập nội bộ cho giao/đổi/hoàn; không xóa SKU có giao dịch hay bỏ cam kết hiện có. Thay đổi identity có ảnh hưởng lịch sử phải giữ việc kiểm/thiết kế mapping được duyệt, không tự chuyển tồn sang SKU khác. Sửa giá/size catalogue không ghi đè snapshot đơn cũ; điều chỉnh đơn là [PROC-006](PROC-006.md) theo quyền/bản/lý do.
5. `Save` tái kiểm quyền/bản/uniqueness/điều kiện tại lúc lưu, ghi dữ liệu và audit có nguồn nhất quán. Hai người cùng thêm SKU chỉ một lần hợp lệ được ghi; tra trước rồi ghi rời chưa bảo đảm. Chưa chốt transaction/schema/API Phase6. `SaveOK` chỉ báo rõ khi kết quả ghi đủ căn cứ, bất định đi tra cùng thao tác.
6. `Publish` kiểm dữ liệu được hiển thị/bán theo thao tác và thông báo nguồn hiện hành cho bán hàng; bài đăng social/phiếu ngoài ứng dụng cần người cập nhật, không khẳng định có integration tự đồng bộ. Ngừng hiển thị ngoài không xóa nguồn/historical audit nội bộ.

**Alternative Flow:** thêm mẫu còn thiếu nội dung giữ bản cần bổ sung (khái niệm nghiệp vụ, chưa enum DB); ngừng bán phù hợp giữ lịch sử. Bộ sưu tập/media FR-033 full scope có quyền/thứ tự/nguồn; wishlist FR-034 không giữ kho/hứa giá. Review sau mua FR-038 vẫn thuộc full scope, moderation có lý do/quyền/audit, không tự xóa đánh giá xấu; eligibility/ẩn/sửa ở OQ-024, chưa thiết kế chi tiết phần sau hoặc tuyên bố đã triển khai.

**Exception Flow:** `RequestHold` giữ sai quyền/bản/việc cũ; `IdentityHold` giữ trùng/thuộc tính chưa rõ; `ContentHold` bổ sung nguồn/quyền/size guide; `HistoryHold` chọn ngừng bán hoặc giữ việc xử lý nghĩa vụ, không xóa liên kết; `SaveHold` tra kết quả/bản xung đột, không overwrite theo người gửi cuối. Nhánh chờ là hết lượt, không tự coi yêu cầu đã được giải quyết.

## Business Rules — note Proposed

| Note | Quy tắc / trace | Còn mở |
|---|---|---|
| PROC-012-R01 | Mã và tổ hợp có nguồn, chỉ variant thực kinh doanh, không trùng. FR-001, INT-004/02 | OQ-017: format/normalization/alias |
| PROC-012-R02 | Ảnh/bảng đo đúng mẫu có nguồn/quyền/credit. FR-001/033, NFR-014 | OQ-017: nguồn, đơn vị, lifecycle |
| PROC-012-R03 | Thay đổi catalogue không đè snapshot đơn/ledger; SKU có lịch sử giữ tham chiếu. FR-001/014/016/025 | OQ-003/004: quyền, giá/mốc |
| PROC-012-R04 | Quyền/bản/unique/audit phải hợp lệ lúc ghi; retry không tạo lặp. NFR-001/002/003/004/009 | OQ-006 và thiết kế Phase6 |
| PROC-012-R05 | Ngừng bán khác xóa lịch sử/đảo cam kết; form sản phẩm không sửa tồn. FR-001/010/023/024 | OQ-017: lifecycle và dữ liệu liên quan |
| PROC-012-R06 | Wishlist/review/media bổ trợ còn full scope; moderation không xóa dấu vết làm đẹp điểm. FR-033/034/038 | OQ-024: review eligibility/quyền |

Không biến các note thành BRL baseline, catalogue seed đầy đủ hoặc dữ liệu thương hiệu thật. Không thêm nhân sự, scope core/full và24 OQ giữ nguyên.

## Tình huống kiểm mô hình — chưa test ứng dụng

| Scenario | Dữ liệu/diễn biến hoàn toàn mô phỏng | Kết quả mong đợi |
|---|---|---|
| P035-012-S01 | Mẫu `SIM-TEE12`, thực bán đen M/L và trắng M | Chỉ3 SKU thực; không tự thêm trắng L |
| P035-012-S02 | Thêm mã `SIM-TEE12-BLK-M` đã tồn tại | `IdentityHold`, không nhân đôi/gộp lịch sử |
| P035-012-S03 | Hai quản trị cùng thêm một mã mới từ bản đọc cũ | Tái kiểm lúc `Save`, chỉ một hiệu ứng hợp lệ |
| P035-012-S04 | Mã khác hoa/thường/khoảng trắng nhưng chưa có chuẩn | Giữ việc chuẩn hóa OQ-017; không tự kết luận giống/khác |
| P035-012-S05 | Giá hiện hành450.000→470.000, đơn cũ snapshot450.000 | Đơn cũ giữ450.000; sửa đơn đi006 riêng, không đổi tổng ngầm |
| P035-012-S06 | M mẫuA ngực96cm, mẫuB100cm (số đo giả định) | Bảng đo gắn nguồn từng mẫu, không copy vì cùng ký hiệu M |
| P035-012-S07 | Thiếu quyền ảnh/credit khi công bố mẫu mới | `ContentHold`, chưa công bố như đủ nguồn |
| P035-012-S08 | Cần ẩn ảnh không có quyền của mẫu đang bán | Xử lý ngừng công bố theo quyền, không bắt ảnh mới rồi mới ẩn |
| P035-012-S09 | Ngừng bán SKU còn R1/đơn chờ giao và case trả | Không bán mới theo quyết định, giữ nghĩa vụ/định danh và nội bộ truy được |
| P035-012-S10 | Đổi/xóa SKU đã có ledger, nhập “tồn20” trên form mẫu | `HistoryHold`, không sửa lượng; thay đổi kho đi011/FR-024 có nguồn |
| P035-012-S11 | Mất phản hồi sau lưu; gửi lại cùng thao tác/bản | `SaveHold`/tra kết quả cũ, không tạo SKU mới hoặc ghi đè bản mới |
| P035-012-S12 | Review tiêu cực hoặc wishlist chứa SKU ngừng bán | Giữ full scope/quyền/audit và policy cần chốt; wishlist không R/giá hứa, không xóa review để đẹp điểm |

Fixture không là danh mục/giá/số đo đã xác nhận. Rà mô hình chưa chạy uniqueness/race/version/permission/CMS/UAT sản phẩm: **Not Run**.

## Pain Points, Improvements và trace nguồn

PP-001/002/007/009 nối BO-001/002/007/009: giảm nguy cơ chọn nhầm SKU/giá/size, giữ nguồn nội dung và lịch sử; chưa số đo hiệu quả/KPI thật.

- [INT-004 câu2](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-02), [INT-003 câu9](../../02-requirement-elicitation/interviews/INT-003.md#ans-003-09), [Scope](../../01-project-initiation/PROJECT_SCOPE.md): nguồn mô phỏng và ranh giới gốc.
- [Catalogue](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md): FR-001/033/034/038/014/016/010/023/024/025, NFR-001/002/003/004/009/014; [OQ](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md): OQ-003/004/006/017/024 còn mở, không thay nguồn thành phê duyệt thật.
