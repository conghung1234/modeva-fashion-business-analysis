# MODEVA — Quy tắc sản phẩm, SKU và bảng size cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-087 |
| Phần / phiên bản | bước 05.01 / 0.1 |
| Trạng thái | Draft/Proposed; dữ liệu và tình huống mô phỏng phục vụ học tập |
| Trace | FR-001/002/003; UC-007/014; US-006/007/021; BRL-008/011/038 |

Refinement của [BRL-011](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-011) và [BRL-038](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-038), không tạo ID mới cho cùng quy tắc. Nguồn: [FRD](../04-requirements-specification/FRD.md#fr-001), [dữ liệu logic](../04-requirements-specification/DATA_DICTIONARY.md), [UC-014](../04-requirements-specification/use-cases/UC-014.md), [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017).

<a id="sku-identity"></a>
## SKU và tính duy nhất

| Quy tắc | Điều kiện / hành vi cần thiết |
|---|---|
| Phân biệt mẫu và biến thể | Product là mẫu; SKU là tổ hợp thực bán của đúng mẫu, màu và size. Tồn/giỏ/dòng đơn phải tham chiếu SKU, không dùng tổng tồn Product để hứa một size cụ thể |
| Chỉ tổ hợp có thật | Có đen M, đen L và trắng M chỉ tạo3 SKU. Không tự sinh trắng L hoặc ghép size của SKU này với màu SKU khác khi lọc |
| Không trùng định danh | Không nhận mã kinh doanh đã dùng hoặc bản ghi trùng tổ hợp theo chuẩn được quyết định. Kiểm tại lúc ghi; hai người cùng tạo cùng mã chỉ một kết quả hợp lệ, bên còn lại tra bản có trước |
| Mã gần giống | Case/space/dấu/alias và phạm vi duy nhất cần chốt tại OQ-017. Chưa có chuẩn thì giữ nghi vấn để rà, không tự casefold/gộp hoặc đổi mã rồi chuyển lịch sử sang SKU khác |
| Sửa master | Kiểm quyền/field/bản và nguồn. Thay đổi thuộc tính làm đổi danh tính biến thể phải được rà riêng; không đổi đen M thành trắng L để né mã trùng hoặc làm sai hàng đã đặt |
| Ngừng bán | Chặn bán mới theo điều kiện công bố, giữ SKU, ledger, reservation/đơn và hậu mãi đã có. Không hard-delete/cascade lịch sử hoặc tự nhả phần giữ cũ |
| Giá và lịch sử | Giá/ảnh/bảng size hiện hành không đè snapshot đơn khách đã xác nhận. Thay đơn là nghiệp vụ riêng, có consent, quyền và impact |
| Master khác tồn | Form sản phẩm không có quyền set Q/R/H/I. Kho góp dữ liệu nhận diện qua catalogue.propose_identity, không tự ghi master/giá/công bố bằng quyền góp dữ liệu |

`catalogue.write_master` và `catalogue.archive` đều có điều kiện authority; Admin kỹ thuật không tự có quyền kinh doanh. Ô C thiếu điều kiện thì chờ/từ chối. Thiết kế database/API bảo đảm unique và xử lý cạnh tranh thuộc phần sau; kiểm form trước khi gửi chưa đủ bảo đảm duy nhất.

## Fixture chọn biến thể

**Mô phỏng do người soạn tạo, không phải mã hàng hoặc bảng đo của thương hiệu thật.** Một mẫu áo thun SIM-PROD-01 có dữ liệu sau; mã là ví dụ đọc được, chưa là quy ước đặt mã đã duyệt.

| SKU ví dụ | Màu | Size | Tổ hợp thực bán | Q | R | A=Q−R |
|---|---|---|---|---|---|---|
| SIM-TEE-BLK-M | Đen | M | Có | 2 | 1 | 1 |
| SIM-TEE-BLK-L | Đen | L | Có | 1 | 1 | 0 |
| SIM-TEE-WHT-M | Trắng | M | Có | 0 | 0 | 0 |

Trắng L không có SKU, khác với trắng M có SKU nhưng hết A. Lọc Trắng+L phải trả rỗng theo tổ hợp, dù mẫu có màu trắng và có size L ở SKU khác. Đen L còn hàng trong shop nhưng đã dành hết, không được hứa thêm. Bản công khai chỉ cho biết mức availability phù hợp quyền; bảng Q/R/A này dành giải thích nghiệp vụ nội bộ.

<a id="size-guide"></a>
## Bảng size và nội dung có nguồn

Bảng đo gắn đúng mẫu, phiên bản và nguồn; size M của hai mẫu không mặc định cùng số đo. Phải nêu đơn vị và đây là số đo áo hay số đo cơ thể. Ví dụ dưới là số đo áo trải phẳng mô phỏng, ngang ngực đo một mặt, không là tư vấn bảo đảm mặc vừa:

| Mẫu / nguồn giả lập | Size | Ngang ngực áo (cm) | Dài áo (cm) |
|---|---|---|---|
| SIM-PROD-01 / SIM-GUIDE-TEE-v1 do người soạn tạo | M | 51 | 69 |
| SIM-PROD-01 / cùng nguồn trên | L | 53 | 71 |
| SIM-PROD-02 áo sơ mi / SIM-GUIDE-SHIRT-v1 do người soạn tạo | M | 53 | 72 |

Chưa có bảng đúng mẫu thì hiển thị “Chưa có bảng size cho mẫu này” và đường hỗ trợ, không chép bảng của mẫu gần giống hoặc hứa số đo. Nguồn/phương pháp/dung sai/quyền dùng ảnh cần xác nhận theo OQ-017. Đây không thay thế bảng mô phỏng khác ở Data Dictionary và không được coi là dữ liệu hãng đã kiểm chứng. Ảnh phải đúng mẫu/màu và có quyền; thiếu quyền chặn công bố asset, có thể ẩn ảnh vi phạm ngay theo action hợp lệ.

<a id="ui-variant-handoff"></a>
## Bàn giao ngắn cho thiết kế giao diện

- Chọn màu/size theo tổ hợp thực; hiển thị rõ “Không có tổ hợp này” và “Hết hàng”, không chỉ đổi màu nút. Khi đổi màu làm size cũ không hợp lệ, bỏ lựa chọn size và yêu cầu chọn lại rõ ràng.
- Đặt tên màu, size đang chọn, bảng đo và nút thêm giỏ gần nhau. Mẫu có nhiều SKU vẫn là một thẻ sản phẩm, nhưng availability ở chi tiết phải theo SKU.
- Giỏ hiển thị đúng ảnh/tên/màu/size/số lượng, thông báo cần kiểm lại khi đặt. Chưa xác định tồn là trạng thái “Đang xác minh”, không tự ghi “Hết hàng” hoặc “Còn hàng”.
- Form master giữ dữ liệu khi lỗi trùng/bản cũ, lỗi sát field và một nút lưu chính. Không đặt ô sửa tồn trong form này; tác vụ kho đi qua nghiệp vụ có quyền riêng.

Giữ [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff): bố cục sáng/thoáng, dễ đọc trên mobile và thao tác bàn phím. Các điểm trên là yêu cầu thiết kế, chưa Screen ID/giao diện đã xây dựng hoặc kết quả UX test. Ba tình huống ngắn để giải thích khi có prototype: trắng L không tồn tại, đen L A0 dù Q1, và hai người tạo mã trùng chỉ một bản hợp lệ. Tất cả là mô phỏng.
