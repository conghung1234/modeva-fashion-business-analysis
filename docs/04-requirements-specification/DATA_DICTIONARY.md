# MODEVA — Data Dictionary mức phân tích

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-006 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 04.02 |
| Trạng thái | Draft/Proposed, mô phỏng phục vụ học tập; chưa baseline/phê duyệt/triển khai |

## Ranh giới và quy ước

**Mô phỏng phục vụ học tập.** Đây là từ điển khái niệm/field logic để thống nhất SRS/FRD/CRUD/quyền, không ERD/physical tables/SQL types/PK-index/API payload đã thiết kế.46 khái niệm bao phủ toàn bộ data effects của41 FR, gồm full scope/conditional, không46 bảng phải xây ngay. Một entity có thể thành nhiều bảng/view/value object hoặc được gộp ở Phase6 khi có lý do; không suy schema từ số mục.

Nguồn canonical [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [SRS](SRS.md)/[FRD](FRD.md), [MVP](MVP_SCOPE.md),15 process/CFX/ASM. analysis-data-model.json là diễn giải dẫn xuất, không dataset thật. Mỗi field có kiểu logic, điều kiện có mặt, phân loại, validation/ý nghĩa và ví dụ SIM. R=require khi đối tượng nghiệp vụ tồn tại trong ca áp dụng, C=phụ thuộc điều kiện được ghi, N=có thể chưa biết/không áp dụng. R không cho phép bịa dữ liệu để lấp; thiếu nguồn thì chưa nhận hoặc giữ việc xác minh. N khác0/chuỗi rỗng; rule chưa chốt giữ OQ, chưa chọn max length/money scale/timezone tùy ý.

Các kiểu Ref/List/Record là quan hệ logic, cardinality/phân rã vật lý phải chốt theo case thiết kế; không tự chọn join hoặc ownership từ việc cùng số điện thoại. MoneyVND tính chính xác theo rule, không dùng format hiển thị làm dữ liệu gốc; dấu/amount theo loại event, không một cột tổng trộn thu/hoàn/phí. Qty phải đúng SKU/đơn vị/loại tác động, không tự lượng cấp mẫu. Instant giữ occurred khác recorded, thời điểm/zone/cut-off theo định nghĩa; thiếu occurred không dùng recorded thay.

Phân loại public chỉ cho field/bản đã công bố; internal cần capability/object-scope; personal cần mục đích/ownership/che dữ liệu; secret không trả API/log/export. Customer/Guest không vì biết record_ref mà sở hữu đối tượng. Dữ liệu ví dụ không là PII/credential/seed thực. Chủ+5 nhân viên, sáu app role gốc; System/mock actor không thêm role/người.

## Field chung (áp dụng theo ca, không yêu cầu public response chứa tất cả)

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM |
|---|---|---|---|---|---|
| record_ref | ID | R | internal | Định danh/correlation logic duy nhất trong nguồn/loại; biết ID không chứng minh quyền sở hữu. | SIM-REC-01 |
| version_ref | Version | C | internal | Có khi kiểm bản hoặc snapshot; không overwrite mới bằng bản cũ. | SIM-V2 |
| source_ref | EvidenceRef | R | internal | Nguồn tạo/ý định/event/chứng từ có thể tra; không chỉ ảnh minh họa không căn cứ. | SIM-SRC-01 |
| actor_ref | Ref | C | internal | Có khi actor là tài khoản xác định; System/mock giữ context loại nguồn riêng, không user giả. | SIM-USR-01 |
| occurred_at | Instant | N | internal | Mốc thực nếu có nguồn, không thay bằng giờ nhập; thiếu giữ null/missing. | Ngày logic D1; zone chưa chốt |
| recorded_at | Instant | R | internal | Mốc ghi hệ thống có nguồn khi record được lưu; khác occurred. | Ngày logic D3; zone chưa chốt |

Không mọi entity là persisted record: Report/StockBalance có thể là snapshot/projection, record_ref có thể là correlation/bản định nghĩa được chọn, chưa là DB primary key. Actor System ghi loại nguồn và context/capability, không giả user account thứ bảy. Retention/xóa/ẩn và phạm vi export còn OQ-006/018/022, không tự hứa thời gian giữ hoặc xóa lịch sử giao dịch.

## Khái niệm và field nghiệp vụ

<a id="data-category"></a>
### Category — Danh mục hàng công bố

**Loại:** master. **Ràng buộc/lifecycle:** Ngừng hiển thị giữ quan hệ Product; cardinality/taxonomy chốt OQ-017, không cascade xóa đơn.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| display_name | Text | R | public | Tên Unicode, public chỉ bản đã công bố. | Danh mục SIM | — |
| parent_ref | Ref | N | internal | Quan hệ danh mục nếu có theo chuẩn sẽ chốt; không tự cây phân cấp thực. | SIM-CAT-ROOT | [Category](DATA_DICTIONARY.md#data-category) |
| publication_condition | Choice Proposed | R | internal | Nháp/công bố/ngừng là ý nghĩa logic, chưa DB enum. | Đã công bố trong kịch bản | — |
| source_note | Text | R | internal | Căn cứ phân loại và lịch sử chỉnh theo quyền. | Nguồn catalogue mô phỏng | — |

<a id="data-product"></a>
### Product — Mẫu sản phẩm

**Loại:** master. **Ràng buộc/lifecycle:** Không tự tạo mọi màu×size; thay nội dung không sửa snapshot đơn.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| display_name | Text | R | public | Tên/mô tả đúng mẫu được công bố. | Áo SIM | — |
| category_refs | List Ref | C | internal | Quan hệ danh mục có nguồn; cardinality thiết kế sau. | SIM-CAT-01 | [Category](DATA_DICTIONARY.md#data-category) |
| lifecycle | Choice Proposed | R | internal | Đang bán/ngừng hiển thị không xóa dòng đơn/ledger. | Ngừng bán mới | — |
| content_note | Text | C | public | Mô tả có nguồn và khác thông tin đã chốt tại OrderLine. | Chất liệu mô phỏng | — |

<a id="data-sku"></a>
### SKU — Biến thể thực kinh doanh

**Loại:** master. **Ràng buộc/lifecycle:** Mã/tổ hợp không trùng theo chuẩn cần chốt OQ-017; không form set tồn.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| product_ref | Ref | R | internal | Mẫu gốc đúng nguồn, không ghép mẫu gần giống. | SIM-PROD-01 | [Product](DATA_DICTIONARY.md#data-product) |
| attributes | Record | R | public | Màu/size và thuộc tính thực bán; M không mặc định cùng số đo mọi mẫu. | Đen/M | — |
| business_code | Text | R | internal | Mã kinh doanh/normalization/alias phải chốt, không tự casefold để merge lịch sử. | SIM-TEE-BLK-M | — |
| current_price | MoneyVND | C | public | Giá hiện hành theo quyền/rule, không đè snapshot đơn; không số âm tùy ý. | 250000 VND mô phỏng | — |
| sale_condition | Choice Proposed | R | internal | Điều kiện nhận bán mới, nghĩa vụ cũ vẫn truy được. | Không bán mới | — |

<a id="data-mediaasset"></a>
### MediaAsset — Nguồn ảnh/media và quyền sử dụng

**Loại:** master. **Ràng buộc/lifecycle:** Không có evidence quyền thì không công bố; ngừng public vẫn giữ trace nội bộ.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| subject_ref | Ref | C | internal | Đối tượng mẫu khi áp dụng, asset policy/collection có liên kết riêng ở thiết kế. | SIM-PROD-01 | [Product](DATA_DICTIONARY.md#data-product) |
| origin_credit | Text | R | public | Nguồn/credit và loại placeholder/tự tạo ghi đúng. | Placeholder do người soạn tạo | — |
| usage_rights | Evidence | R | internal | Căn cứ quyền sử dụng, chưa mạo nhận ảnh hãng có license. | SIM-RIGHTS-01 | — |
| resource_ref | ResourceRef | C | internal | Tham chiếu asset hợp lệ khi có file, không URL website giả. | SIM-ASSET-01 | — |
| publication_condition | Choice Proposed | R | internal | Chỉ public khi nguồn/quyền/đúng mẫu đủ. | Chờ kiểm quyền | — |

<a id="data-sizeguide"></a>
### SizeGuide — Bảng đo gắn mẫu/nguồn

**Loại:** master. **Ràng buộc/lifecycle:** Không gán bảng M chung cho mọi mẫu hoặc nhận là dữ liệu hãng thật.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| product_ref | Ref | R | internal | Mẫu được đo/tham chiếu đúng nguồn. | SIM-PROD-01 | [Product](DATA_DICTIONARY.md#data-product) |
| measurement_rows | Record list | R | internal | Size/thông số/giá trị có đơn vị, không tự làm tròn chưa policy. | M/ngực96; số giả định | — |
| unit_note | Text | R | internal | Đơn vị/phương pháp/nguồn theo bảng. | cm, bảng đo mô phỏng | — |
| credit_ref | EvidenceRef | R | internal | Nguồn/bản của số đo, giữ lịch sử. | SIM-SIZE-SOURCE-01 | — |

<a id="data-collection"></a>
### Collection — Bộ sưu tập và thứ tự hiển thị

**Loại:** master. **Ràng buộc/lifecycle:** Full scope; thay membership không xóa Product/SKU hoặc ảnh lịch sử.

**Trace FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| display_name | Text | R | public | Tên/nội dung bộ sưu tập theo quyền. | Bộ SIM | — |
| product_members | List Ref | C | internal | Mẫu và thứ tự/hiệu lực membership theo thiết kế. | SIM-PROD-01 | [Product](DATA_DICTIONARY.md#data-product) |
| sku_members | List Ref | C | internal | Nếu chọn mô hình theo SKU phải giữ định danh đúng, chưa chốt bắt buộc cả hai loại. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| publication_condition | Choice Proposed | R | internal | Chỉ bản được quyền công bố hiển thị public. | Nháp | — |

<a id="data-useraccount"></a>
### UserAccount — Danh tính và trạng thái tài khoản

**Loại:** master. **Ràng buộc/lifecycle:** Sáu role gốc; role không người/headcount; credential không lộ qua API/log/export.

**Trace FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| login_identity | Text | R | personal | Định danh xác thực theo thiết kế/ownership, không PII thật trong demo. | SIM-LOGIN-01 | — |
| credential_verifier | Secret | C | secret | Do thư viện xác thực/băm phù hợp quản lý, không plaintext/trả/log; đây không chọn thuật toán/SQL type. | KHÔNG XUẤT | — |
| account_condition | Choice Proposed | R | internal | Khóa/ngừng/được dùng theo nguồn quyền và phiên, không role client tự gửi. | Quyền đang bị thu | — |
| customer_ref | Ref | N | personal | Liên kết hồ sơ khách nếu đủ căn cứ, không ép mọi Guest có account. | SIM-CUS-01 | [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile) |
| session_revocation_evidence | EvidenceRef | C | internal | Căn cứ kết thúc/thu quyền phiên nếu áp dụng, cơ chế Phase6. | SIM-SESSION-END-01 | — |

<a id="data-rolegrant"></a>
### RoleGrant — Cấp/thu role-capability theo phạm vi

**Loại:** operational. **Ràng buộc/lifecycle:** Grant cần đúng thẩm quyền và audit; không self-elevate, owner hai account vẫn một người. Guest có thể là context chưa xác thực, không bắt tạo UserAccount/RoleGrant cho mỗi Guest.

**Trace FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| account_ref | Ref | R | internal | Đối tượng nhận grant được xác định, giữ actor cũ khi bị thu quyền. | SIM-USR-01 | [UserAccount](DATA_DICTIONARY.md#data-useraccount) |
| role_name | Choice | R | internal | Chỉ Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest, không thêm ORD role. | Sales Staff | — |
| capability_scope | Record | R | internal | Action/đối tượng/phân công/field/mốc được phép theo policy, role riêng chưa đủ. | Chỉ nhận request được giao | — |
| grant_condition | Choice Proposed | R | internal | Hiệu lực/thu hồi theo nguồn/mốc, không xóa history. | Đã thu hồi | — |
| authority_ref | EvidenceRef | R | internal | Căn cứ ủy quyền/người đủ quyền OQ-006 chưa baseline. | SIM-GRANT-DEC-01 | — |

<a id="data-customerprofile"></a>
### CustomerProfile — Hồ sơ khách có căn cứ liên kết

**Loại:** master. **Ràng buộc/lifecycle:** Tên/số dùng chung không auto-merge; khách quầy ẩn danh không phải hồ sơ giả.

**Trace FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| display_name | Text | R | personal | Tên nhận diện theo nguồn/phạm vi; không tự unique theo tên. | Khách SIM | — |
| contact_evidence | Record | C | personal | Thông tin liên hệ/định danh có nguồn, giới hạn purpose/field và không PII thật. | SIM-CONTACT-01 | — |
| identity_confidence | Choice Proposed | R | internal | Đủ/thiếu căn cứ liên kết, không coi có số là chắc một người. | Chưa đủ căn cứ | — |
| account_ref | Ref | N | personal | Account nếu đã liên kết đúng, không bắt mọi profile có tài khoản. | SIM-USR-01 | [UserAccount](DATA_DICTIONARY.md#data-useraccount) |

<a id="data-addresssnapshot"></a>
### AddressSnapshot — Địa chỉ/nội dung nhận tại mốc xác nhận

**Loại:** operational. **Ràng buộc/lifecycle:** Bản đơn đã chốt bất biến theo mốc, profile mới không đè; giao quầy có thể không áp dụng.

**Trace FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | C | internal | Đơn nhận snapshot khi áp dụng; bản dữ liệu địa chỉ hiện tại chưa gắn đơn có context riêng. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| customer_ref | Ref | N | personal | Hồ sơ nếu đủ căn cứ, không bịa cho ca ẩn danh. | SIM-CUS-01 | [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile) |
| recipient_data | Record | C | personal | Người nhận/liên hệ/địa chỉ đủ cho hình thức giao, không dữ liệu thật. | Người nhận SIM/địa chỉ SIM | — |
| confirmation_evidence | EvidenceRef | R | internal | Nguồn/bản/consent tại mốc mua, không overwrite cũ. | SIM-CONSENT-01 | — |

<a id="data-purchaserequest"></a>
### PurchaseRequest — Ý định mua được tiếp nhận

**Loại:** operational. **Ràng buộc/lifecycle:** Một request có thể chưa thành đơn; không mỗi tin nhắn là một request hoặc gộp chỉ theo số liên hệ.

**Trace FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| origin_channel | Choice Proposed | R | internal | Quầy/social/web theo nguồn, không auto integration social. | Social qua nhân viên | — |
| customer_ref | Ref | N | personal | Chỉ khi đủ căn cứ, giữ ca ẩn danh/chưa rõ. | SIM-CUS-01 | [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile) |
| requested_items | Record list | R | internal | SKU/lượng/nội dung đã nhận và phần thiếu, chưa là giữ. | SKU-M/1/thiếu địa chỉ | — |
| outcome_note | Text | R | internal | Không thành/chờ/đã liên kết với lý do/coverage, không xóa ca thất bại. | Chờ khách xác nhận | — |
| order_ref | Ref | N | internal | Đơn nếu được tạo có nguồn cùng ý định. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |

<a id="data-workitem"></a>
### WorkItem — Việc chờ/phân công/bàn giao

**Loại:** operational. **Ràng buộc/lifecycle:** Người tạo khác người phụ trách; thiếu reviewer giữ chờ thay thêm người giả.

**Trace FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| subject_ref | Ref | C | internal | Nguồn request trong ca áp dụng; đơn/case khác dùng link context có quyền. | SIM-REQ-01 | [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest) |
| assignee_ref | Ref | N | internal | Người nhận việc hiện hành đúng capability, không tự grant quyền tiền. | SIM-USR-01 | [UserAccount](DATA_DICTIONARY.md#data-useraccount) |
| reason_next_step | Text | R | internal | Thiếu gì/căn cứ/bước tiếp đủ để đổi ca, không secret. | Tra nguồn bàn giao | — |
| work_condition | Choice Proposed | R | internal | Việc chờ/đã nhận/đang tra theo action, không state đơn thứ chín. | Cần xác minh | — |

<a id="data-cart"></a>
### Cart — Giỏ và dòng chọn chưa cam kết

**Loại:** draft. **Ràng buộc/lifecycle:** Own account/session; D chỉ dòng giỏ nháp, không cascade đơn/ledger; merge Guest cần policy.

**Trace FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| owner_context | EvidenceRef | R | personal | Phạm vi phiên/account hợp lệ, không quyền từ ID giỏ đoán được. | SIM-CART-CONTEXT-01 | — |
| items | List CartItem | R | internal | SKU/qty dương và tùy chọn quote, cấu trúc con không phải OrderLine. | SIM-SKU-01/1 | — |
| quote_note | Record | C | internal | Tổng dự kiến/bản/nguồn/missing, chưa SKU R/quota. | Dự kiến250000 VND | — |
| draft_condition | Choice Proposed | R | internal | Còn nháp/đã chuyển nội dung theo intent, không xóa lịch sử đơn đã chốt. | Đang chọn | — |

<a id="data-order"></a>
### Order — Đơn và mốc nghiệp vụ có nguồn

**Loại:** operational. **Ràng buộc/lifecycle:** Tám state gốc, money/shipment/work khác; field thay đổi phải theo bản/mốc/impact/quyền.

**Trace FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| request_ref | Ref | R | internal | Nguồn request/ý định gốc để chống đơn lặp. | SIM-REQ-01 | [PurchaseRequest](DATA_DICTIONARY.md#data-purchaserequest) |
| customer_ref | Ref | N | personal | Có thể null với quầy ẩn danh, quyền truy đơn vẫn cần chứng minh. | SIM-CUS-01 | [CustomerProfile](DATA_DICTIONARY.md#data-customerprofile) |
| state | Eight original states | R | internal | Pending/Confirmed/Processing/Shipping/Delivered/Completed/Cancelled/Returned; transitions chưa baseline. | Processing | — |
| decision_ref | Ref | R | internal | Snapshot quyết định tổng/giảm/phí tại mốc, không đọc catalogue hiện tại để đè. | SIM-PRICE-01 | [PriceDecision](DATA_DICTIONARY.md#data-pricedecision) |
| address_ref | Ref | C | personal | Có khi hình thức giao cần địa chỉ, giữ bản nhận đã xác nhận. | SIM-ADDR-01 | [AddressSnapshot](DATA_DICTIONARY.md#data-addresssnapshot) |
| fulfillment_obligation | Record | R | internal | Nguồn giao/hủy/tiền/việc còn, chưa Completed mặc định. | Giao đang bất định | — |

<a id="data-orderline"></a>
### OrderLine — Dòng hàng đã chốt

**Loại:** operational. **Ràng buộc/lifecycle:** Snapshot SKU/thuộc tính/đơn giá/giảm không đổi chỉ vì catalogue sửa; điều chỉnh có bản/nguồn riêng.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | R | internal | Đơn cha và phạm vi quyền theo đơn. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| sku_ref | Ref | R | internal | SKU thực đã xác nhận, ngừng bán không mất trace. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| confirmed_qty | Qty | R | internal | Lượng dương theo ca chốt, trả/xuất là tác động riêng không overwrite để giấu. | 1 | — |
| commercial_snapshot | Record MoneyVND | R | internal | SKU attributes/giá/giảm/phí phân bổ/đơn vị và rule version có nguồn. | Đen/M/250000 VND | — |

<a id="data-pricedecision"></a>
### PriceDecision — Căn cứ báo/chốt giá và phân bổ

**Loại:** operational. **Ràng buộc/lifecycle:** Quote chưa quota; snapshot đã chốt giữ phiên bản, sửa bằng quyết định mới đủ quyền.

**Trace FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | C | internal | Có nếu quyết định đã gắn đơn, quote có thể chưa đơn. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| rule_snapshot | Record | R | internal | Basis/tương thích/thứ tự/cap/minimum/hiệu lực/phân bổ đã đủ cho ca. | A15% cap50000, fixture | — |
| amount_breakdown | Record MoneyVND | R | internal | Tiền hàng/giảm/phí/tổng tách, không âm/vượt quyền; fees/rounding cần policy. | 400000-50000=350000 trước phí | — |
| customer_confirmation | EvidenceRef | C | internal | Consent/bản nội dung tại chốt, chưa có không hứa tổng mới. | SIM-CONSENT-01 | — |

<a id="data-promotion"></a>
### Promotion — Chương trình ưu đãi theo phiên bản

**Loại:** master. **Ràng buộc/lifecycle:** Chưa policy tổ hợp/thứ tự/cap/eligibility không tự bật; không hồi tố snapshot.

**Trace FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| name | Text | R | internal | Tên chương trình có nguồn, không campaign thật. | Ưu đãi SIM | — |
| conditions | Record | R | internal | Hiệu lực/basis/minimum/cap/tương thích/thứ tự theo rule chốt. | 15%, cap50000; fixture | — |
| effective_evidence | Record | R | internal | Mốc/quyền/phạm vi được áp, timezone/rounding còn policy. | SIM-PROMO-V1 | — |
| lifecycle | Choice Proposed | R | internal | Nháp/hiệu lực/ngừng theo quyền, giữ lịch sử usage. | Chờ rule | — |
| quota_policy | Record | C | internal | Giới hạn tổng/theo khách và khôi phục chưa tự chọn số. | SIM-QUOTA-RULE-01 | — |

<a id="data-coupon"></a>
### Coupon — Mã gắn chương trình/điều kiện

**Loại:** master. **Ràng buộc/lifecycle:** Core một mã cấp đơn nhưng vẫn cần tương thích giảm sản phẩm, không tự stacking.

**Trace FR:** [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| promotion_ref | Ref | R | internal | Chương trình gốc/phiên bản có nguồn. | SIM-PROMO-01 | [Promotion](DATA_DICTIONARY.md#data-promotion) |
| business_code | Text | R | internal | Mã/normalization theo thiết kế, không giả code thực. | SIM-A | — |
| eligibility_rule | Record | R | internal | Điều kiện khách/SKU/minimum/hiệu lực/cap có căn cứ. | 400000 đủ điều kiện ví dụ | — |
| usage_policy | Record | R | internal | Quota/restoration gắn rule version, không mất lượt hay tự cộng vì request hủy. | SIM-USE-RULE-01 | — |

<a id="data-voucherusage"></a>
### VoucherUsage — Cam kết/sử dụng/khôi phục lượt dùng

**Loại:** operational. **Ràng buộc/lifecycle:** Một phần chốt chung với đơn/SKU; counter là projection theo nguồn, không khách tự sửa.

**Trace FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| coupon_ref | Ref | R | internal | Mã/chương trình nguồn đủ rule. | SIM-COUPON-A | [Coupon](DATA_DICTIONARY.md#data-coupon) |
| order_ref | Ref | R | internal | Đơn/ý định cam kết lượt, quote không tự tạo use. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| customer_eligibility | EvidenceRef | C | personal | Định danh/quy tắc quota theo khách nếu áp dụng, không bịa GuestID. | SIM-ELIG-01 | — |
| usage_condition | Choice Proposed | R | internal | Phần đang giữ/đã dùng/khôi phục có nguồn; không enum đã baseline. | Đang xác minh | — |
| restoration_evidence | EvidenceRef | N | internal | Kết quả hủy/hoàn và quyết định policy, không chỉ ACK. | SIM-RESTORE-01 | — |

<a id="data-stockreservation"></a>
### StockReservation — Phần dành SKU theo đơn/ý định

**Loại:** operational. **Ràng buộc/lifecycle:** Không tạo từ giỏ/quote; nhả chỉ R còn giữ/chưa xuất, journal một lần.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_line_ref | Ref | R | internal | Dòng gốc đủ điều kiện cam kết. | SIM-LINE-01 | [OrderLine](DATA_DICTIONARY.md#data-orderline) |
| sku_ref | Ref | R | internal | Đúng biến thể và nguồn chung. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| committed_qty | Qty | R | internal | Lượng dương cam kết tại mốc hợp lệ. | 1 | — |
| remaining_held_qty | Qty | R | internal | Phần còn R chưa xuất/nhả, không âm hay vượt committed. | 1 đang giữ | — |
| release_or_issue_evidence | EvidenceRef | C | internal | Nguồn nhả/xuất đúng loại, không đoán từ state. | SIM-HANDOFF-01 | — |
| expiry_rule_ref | EvidenceRef | N | internal | TTL/mốc theo phương thức chưa chốt, không số phút default. | SIM-TTL-POLICY | — |

<a id="data-stockbalance"></a>
### StockBalance — Q/R/A/H/I theo SKU và nguồn

**Loại:** projection. **Ràng buộc/lifecycle:** Không field set tồn cho người;0≤R≤Q khi đã xác minh, nguồn bất định giữ coverage thay0 giả.

**Trace FR:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| sku_ref | Ref | R | internal | Một nguồn nghĩa lượng theo SKU, không tổng mẫu. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| good_in_shop_q | Qty | N | internal | Q đủ điều kiện còn shop gồm R, không gồm H/I; null nếu chưa rõ. | 8 đã xác minh | — |
| held_r | Qty | N | internal | R còn giữ, không phần đã xuất/kết thúc. | 0 đã xác minh | — |
| available_a | Derived Qty | N | internal | Q−R khi cả hai rõ, không hứa H/I hoặc projection chưa đủ nguồn. | 8 suy từQ8/R0 | — |
| quarantine_h | Qty | N | internal | Hàng cách ly/chờ kiểm có nguồn, chưa vàoQ. | 1 lỗi/chờ kiểm | — |
| incoming_i | Qty | N | internal | Lượng đang về/dự kiến có nguồn, chưa nhận không làA. | 1 còn dự kiến | — |
| coverage_note | Record | R | internal | Mốc/as-of/loại nguồn/độ rõ của projection; không xác nhận thực tế chỉ bằng current state. | Thiếu nguồn bàn giao | — |

<a id="data-stockmovement"></a>
### StockMovement — Biến động kho bất biến có nguồn

**Loại:** journal. **Ràng buộc/lifecycle:** Chỉ append theo handler hợp lệ; không U/D, correction/tác động bù có tham chiếu mới và lý do.

**Trace FR:** [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| sku_ref | Ref | R | internal | Biến thể chịu tác động đúng nguồn. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| operation_identity | EvidenceRef | R | internal | Ý định+source+loại tác động phân biệt retry với kiểm tiếp/đợt mới. | SIM-RCV-A/inspect-1 | — |
| movement_type_qty | Record | R | internal | Dành/nhả/xuất/nhận/chuyển loại/điều chỉnh và lượng/chiều có định nghĩa. | H→Q1 | — |
| before_after | Record | R | internal | Đối chiếu lượng trước-sau và nguồn, không nhảR đã xuất rồi nhập lại hai lần. | Q0/H2→Q1/H1 | — |
| correction_of | Ref | N | internal | Nếu bù/sửa, trỏ tác động gốc và quyết định đủ quyền, không overwrite. | SIM-MOVE-01 | [StockMovement](DATA_DICTIONARY.md#data-stockmovement) |

<a id="data-receipt"></a>
### Receipt — Lần nhận vật lý/chứng từ

**Loại:** operational. **Ràng buộc/lifecycle:** Một PO nhiều lần nhận khác retry; phiếu khách trả dùng cùng source case, không nhập hai lần.

**Trace FR:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| physical_receipt_evidence | EvidenceRef | R | internal | Có mặt thực tế theo nguồn, callback quay về chưa chứng minh nhận. | SIM-RCV-01 | — |
| purchase_order_ref | Ref | N | internal | Nếu là nhận từPO, không bắt mọi core receipt phải PO số. | SIM-PO-01 | [PurchaseOrder](DATA_DICTIONARY.md#data-purchaseorder) |
| return_case_ref | Ref | N | internal | Nếu nhận hàng khách trả liên kết case gốc. | SIM-RET-01 | [ReturnCase](DATA_DICTIONARY.md#data-returncase) |
| receipt_condition | Choice Proposed | R | internal | Đang kiểm/đủ phần chấp nhận/chênh lệch theo nguồn, không đóng tranh lệch vì đủ số vật lý. | Nhận9, thiếu1 | — |

<a id="data-receiptline"></a>
### ReceiptLine — Số đếm/phân loại theo dòng lần nhận

**Loại:** operational. **Ràng buộc/lifecycle:** Thực nhận khác đạt; chưa định danh giữ vùng cách ly chưa gán, không bịa SKU để lấp field.

**Trace FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| receipt_ref | Ref | R | internal | Lần nhận vật lý gốc. | SIM-RCV-01 | [Receipt](DATA_DICTIONARY.md#data-receipt) |
| sku_ref | Ref | C | internal | Có khi định danh đã rõ, phần không rõ giữ cách ly ngoài ledgerSKU. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| expected_received | Record Qty | R | internal | Dự kiến/thực nhận/thiếu/thừa theo nguồn/đợt, không copy phiếu. | 10 dự kiến/9 nhận/1 thiếu | — |
| inspection_split | Record Qty | R | internal | Đạt/lỗi/chờ kiểm có lượng/nguồn, chỉ phần đủ điều kiện vàoQ. | 8 đạt/1 lỗi | — |
| inspection_effect_ref | Ref | C | internal | Chuyển loại sau nhận là tác động mới có nguồn, không nhận vật lý mới. | SIM-MOVE-INSPECT-01 | [StockMovement](DATA_DICTIONARY.md#data-stockmovement) |

<a id="data-stockcount"></a>
### StockCount — Kết quả kiểm đếm có mốc/phạm vi

**Loại:** operational. **Ràng buộc/lifecycle:** Số kiểm không tự ghi đè sổ; cần đề nghị/duyệt điều chỉnh đủ quyền nếu có lệch.

**Trace FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| sku_ref | Ref | R | internal | SKU/phần lượng được kiểm đúng nguồn. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| observed_qty | Qty | R | internal | Lượng đếm thực có căn cứ theo loại Q/H, không0 khi thiếu nguồn. | 9 vật lý trong ca | — |
| comparison_snapshot | Record | R | internal | Loại lượng/mốc/bản sổ dùng so, tránh so khác kỳ/nghĩa. | Sổ Q8/H1 tạiD1 | — |
| adjustment_ref | Ref | N | internal | Nếu cần xử lý lệch liên kết đề nghị, không tự action approve. | SIM-ADJ-01 | [Adjustment](DATA_DICTIONARY.md#data-adjustment) |

<a id="data-adjustment"></a>
### Adjustment — Đề nghị/quyết định điều chỉnh tồn

**Loại:** operational. **Ràng buộc/lifecycle:** Request/approve/apply tách, thiếu reviewer không mượn account, projection qua handler.

**Trace FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| count_ref | Ref | C | internal | Kết quả kiểm/nguồn lệch gốc khi áp dụng. | SIM-COUNT-01 | [StockCount](DATA_DICTIONARY.md#data-stockcount) |
| proposed_effect | Record | R | internal | SKU/loại lượng/chiều/lượng/lý do và chứng cứ, không set tổng tùy ý. | SIM-SKU-01/chênh1 | — |
| decision_evidence | EvidenceRef | C | internal | Người đủ quyền/ủy quyền/policy/maker-checker nếu cần OQ-006. | SIM-APPROVAL-01 | — |
| application_evidence | Ref | N | internal | Biến động đã áp/unknown phải tra gốc. | SIM-MOVE-ADJ-01 | [StockMovement](DATA_DICTIONARY.md#data-stockmovement) |

<a id="data-payment"></a>
### Payment — Ý định/nghĩa vụ thu và kết quả ghi nội bộ

**Loại:** operational. **Ràng buộc/lifecycle:** Không tiền thật; source và posting riêng, thu muộn không hồi phục đơn/SKU tự động.

**Trace FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | R | internal | Đơn/nghĩa vụ gốc có quyền. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| method_obligation | Record | R | internal | Cash/COD/online mock và số phải thu/chiều, không giao=shop nhận tiền. | COD350000 VND | — |
| confirmed_source_refs | List Ref | C | internal | Chỉ nguồn đủ căn cứ; unknown không biến thành confirmed/0 chắc. | SIM-PAY-EVENT-01 | [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent) |
| internal_result | Choice Proposed | R | internal | Kết quả ghi nhận nội bộ khác nguồn thành công; chưa state machine DB. | Chưa rõ ghi nội bộ | — |
| cash_received_change | Record MoneyVND | C | internal | Nếu cash mock, nhận-trả=áp đơn; không doanh số theo số khách đưa. | 300000-50000=250000 | — |

<a id="data-moneyevent"></a>
### MoneyEvent — Sự kiện nguồn tiền bất biến

**Loại:** journal. **Ràng buộc/lifecycle:** Event ID có scope nguồn, duplicate khác hai khoản thật cùng amount; không U/D để cân số.

**Trace FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| payment_ref | Ref | C | internal | Khoản thu/nghĩa vụ nguồn liên quan. | SIM-PAY-01 | [Payment](DATA_DICTIONARY.md#data-payment) |
| refund_ref | Ref | C | internal | Nếu là hoàn liên kết intent gốc riêng, không suy từ hàng trả. | SIM-RF-01 | [Refund](DATA_DICTIONARY.md#data-refund) |
| external_event_identity | EvidenceRef | R | internal | Nguồn+event/ref nguyên thủy, cùng key khác nội dung phải tra. | SIM-SOURCE-A/EVENT-01 | — |
| economic_effect | Record MoneyVND | R | internal | Loại thu/hoàn/phí/settlement/gross/net phải tách, không cộng gross+net thành thu. | Gross350000/phí25000/net325000 | — |
| source_result | Choice Proposed | R | internal | Nguồn xác nhận/thất bại/chưa rõ tại lúc ghi, nguồn mới làevent mới có trace. | Nguồn đã xác nhận | — |

<a id="data-refund"></a>
### Refund — Đề nghị/duyệt/nghĩa vụ/kết quả hoàn

**Loại:** operational. **Ràng buộc/lifecycle:** Mock only; trần xét confirmed thu−đã hoàn−nghĩa vụ đang xử lý, không auto stock.

**Trace FR:** [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| original_payment_ref | Ref | R | internal | Khoản thu gốc đủ căn cứ, chưa thu thật thì không có khoản thu để hoàn. | SIM-PAY-01 | [Payment](DATA_DICTIONARY.md#data-payment) |
| amount_requested | MoneyVND | R | internal | Số đề nghị dương/phần cho phép theo policy; không tự trần từ số hàng. | 150000 VND | — |
| pending_obligation | MoneyVND | C | internal | Phần nhận xử lý/chưa rõ vẫn chiếm trần, thất bại chắc mới xét giải phóng theo rule. | 150000 VND đang xử lý | — |
| authority_and_case | Record | R | internal | Case/quyết định/quyền/consent/nguồn gốc và liên kết hủy/trả. | SIM-RET-01/quyết định chờ | — |
| confirmed_event_ref | Ref | N | internal | Nguồn hoàn nếu có, ghi nội bộ chưa rõ không gửi lại khoản mới. | SIM-RF-EVENT-01 | [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent) |

<a id="data-reconciliation"></a>
### Reconciliation — Đối chiếu khoản/settlement/chênh lệch

**Loại:** operational. **Ràng buộc/lifecycle:** Không sửa nguồn giao/thu để khớp tổng; nguồn/tranh lệch/pending còn truy được.

**Trace FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| source_events | List Ref | C | internal | Các khoản thật/event đủ nguồn, không nhân do replay. | SIM-SET-A | [MoneyEvent](DATA_DICTIONARY.md#data-moneyevent) |
| lines | Record list | R | internal | Mỗi dòng có grain/nguồn/loại khoản/mốc/gross/phí/net/phần còn. | 350000-25000=325000 | — |
| unresolved_note | Record | R | internal | Thiếu nguồn/trái số/chờ/coverage khác0. | Chờ xác minh450000 | — |
| work_ref | Ref | N | internal | Người/việc tra liên quan khi còn lệch. | SIM-WORK-01 | [WorkItem](DATA_DICTIONARY.md#data-workitem) |

<a id="data-shipment"></a>
### Shipment — Kiện/giao và nguồn bàn giao

**Loại:** operational. **Ràng buộc/lifecycle:** Quầy không ép carrier; giao bất định có thể hàng đã ra shop dù state chưa ghi; không tự thu COD.

**Trace FR:** [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | R | internal | Đơn/bản gốc; split/merge kiện phải đặc tả theo nguồn OQ-020. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| parcel_context | Record | C | internal | Tham chiếu kiện/nguồn carrier mock/hình thức giao, không vận đơn thật. | SIM-PARCEL-01 | — |
| handoff_evidence | Record | C | internal | Ý định/quyền giao/bản/mốc/kết quả thực đã biết; hủy phải loại trừ tác động trái nhau. | Có thể đã bàn giao | — |
| carrier_events | Record list | C | internal | Append nguồn/mốc/lý do, giữ cả nguồn trái khách; projection hiện hành khác lịch sử. | Carrier báo giaoD1 | — |
| cod_payment_ref | Ref | N | internal | Nghĩa vụ COD nếu có, giao không tự tiền về. | SIM-PAY-01 | [Payment](DATA_DICTIONARY.md#data-payment) |

<a id="data-cancellation"></a>
### Cancellation — Yêu cầu hủy/rút và kết quả xét

**Loại:** operational. **Ràng buộc/lifecycle:** Request/ACK không là hủy; trước/sau/bàn giao bất định dùng nguồn khác, rút không xóa tác động.

**Trace FR:** [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | R | internal | Đơn/bản thuộc phạm vi quyền người yêu cầu. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| request_reason | Text | R | internal | Lý do/ý định gửi-rút và nguồn được giữ kể cả từ chối. | Xin hủy mô phỏng | — |
| handoff_assessment | Record | R | internal | Nguồn chắc chưa giao/đã giao/bất định, không lấy thiếu Shipping làm chưa giao. | Đang tra bàn giao | — |
| stop_result | Record | C | internal | ACK/chặn thất bại/thành công/chưa rõ và căn cứ xét riêng. | Carrier chỉ ACK | — |
| decision_obligations | Record | C | internal | Quyền/kết quả/state/nhả R/nhận kiểm/tiền tách, chưa tự hoàn tất hết. | Chờ nhận kiểm riêng | — |

<a id="data-returncase"></a>
### ReturnCase — Hồ sơ đổi/trả và lựa chọn khách

**Loại:** operational. **Ràng buộc/lifecycle:** Giữ từ chối/chờ, end chờ không đóng case; nhận/kiểm/policy/tiền theo trường hợp.

**Trace FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | R | internal | Đơn gốc và ownership đã xác minh; không truy bằng số đoán. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| reason_eligibility | Record | R | internal | Lý do/điều kiện/nguồn/policy; không tự7/30ngày. | Đổi M sangL, policy cần chốt | — |
| customer_choice | Record | C | personal | Consent/phương án/thông tin chênh lệch, chưa chọn giữ pending. | Chờ size có nguồn | — |
| decision_note | Record | R | internal | Nhận/kiểm áp dụng hay không có căn cứ, người có quyền/việc tiếp. | Hủy trước giao: không có hàng phải nhận lại | — |
| receipt_ref | Ref | N | internal | Nhận vật lý cùng nguồn011 khi cần, không callback=nhận. | SIM-RCV-01 | [Receipt](DATA_DICTIONARY.md#data-receipt) |

<a id="data-returnline"></a>
### ReturnLine — Dòng hàng hậu mãi và kiểm nhận

**Loại:** operational. **Ràng buộc/lifecycle:** Lượng đã trả/đổi/đã xử lý cần truy, không case cùng hàng được nhập hai lần.

**Trace FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| case_ref | Ref | R | internal | Case gốc đúng scope. | SIM-RET-01 | [ReturnCase](DATA_DICTIONARY.md#data-returncase) |
| original_line_ref | Ref | R | internal | Dòng/SKU/snapshot gốc, không SKU hiện hành gần giống. | SIM-LINE-01 | [OrderLine](DATA_DICTIONARY.md#data-orderline) |
| requested_received_qty | Record Qty | R | internal | Yêu cầu/nhận thật/đã xử lý tách, chưa nhận không bịa số. | Yêu cầu2/nhận2 | — |
| inspection_disposition | Record | R | internal | Đạt/lỗi/chờ/thiếu và nguồnReceiptLine; lỗi không tự mất quyền hoàn hoặc thành bán được. | 1 đạt/1 lỗi | — |
| receipt_line_ref | Ref | N | internal | Dòng nhận/kiểm dùng chung với011 và loại tác động. | SIM-RCV-L1 | [ReceiptLine](DATA_DICTIONARY.md#data-receiptline) |

<a id="data-exchange"></a>
### Exchange — Liên kết đổi hàng cũ-mới/chênh lệch

**Loại:** operational. **Ràng buộc/lifecycle:** Full scope; cam kết thay trước hứa, không tự đổi size gần nhất hoặc auto-refund.

**Trace FR:** [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| return_line_ref | Ref | R | internal | Dòng cũ đủ điều kiện theo policy. | SIM-RET-L1 | [ReturnLine](DATA_DICTIONARY.md#data-returnline) |
| replacement_line_ref | Ref | C | internal | Dòng hàng mới sau quyết định/chốt có nguồn. | SIM-NEW-L1 | [OrderLine](DATA_DICTIONARY.md#data-orderline) |
| replacement_reservation | Ref | C | internal | Dành SKU thay đã rõ trước hứa, unknown cần tra. | SIM-RES-NEW | [StockReservation](DATA_DICTIONARY.md#data-stockreservation) |
| difference_decision | Record MoneyVND | R | internal | Giá/chênh/phí/thu-hoàn/consent theo rule, không tự tính từ giá mới. | Chênh50000 cần xác minh | — |
| remaining_work | Record | R | internal | Nghĩa vụ chưa xong sau một tác động, không case hoàn tất giả. | Chờ nguồn tiền | — |

<a id="data-deliverydispute"></a>
### DeliveryDispute — Tranh lệch giao và phản ánh khách

**Loại:** operational. **Ràng buộc/lifecycle:** Giữ cả hai nguồn, kết luận có quyền/evidence; không sửa giao/hoàn để đóng nhanh.

**Trace FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| order_ref | Ref | R | internal | Đơn thuộc quyền đối tượng. | SIM-ORD-01 | [Order](DATA_DICTIONARY.md#data-order) |
| shipment_ref | Ref | C | internal | Kiện/nguồn giao liên quan nếu có. | SIM-PARCEL-01 | [Shipment](DATA_DICTIONARY.md#data-shipment) |
| conflicting_evidence | Record | R | personal | Carrier báo giao và khách chưa nhận giữ nguồn/mốc riêng. | NguồnA giaoD1/khách chưa nhận | — |
| work_ref | Ref | R | internal | Người/việc kiểm và bước tiếp. | SIM-WORK-01 | [WorkItem](DATA_DICTIONARY.md#data-workitem) |
| conclusion_evidence | EvidenceRef | N | internal | Quyết định và nguồn của người đủ quyền, chưa có giữ chờ. | SIM-CASE-DEC-01 | — |

<a id="data-supplier"></a>
### Supplier — Nguồn NCC/chứng từ mua

**Loại:** master. **Ràng buộc/lifecycle:** Full scope; không phải app role/shop staff và không integration NCC thật.

**Trace FR:** [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| display_name | Text | R | internal | Tên NCC mô phỏng có nguồn. | NCC SIM | — |
| contact_note | Record | C | personal | Thông tin giao tiếp cần thiết theo quyền, không PII/địa chỉ thật. | SIM-SUP-CONTACT | — |
| source_documents | EvidenceRef list | C | internal | Nguồn/chứng từ liên quan có thể tra. | SIM-NCC-DOC-01 | — |
| lifecycle | Choice Proposed | R | internal | Nguồn đang dùng/ngừng nhưng PO/receipt lịch sử giữ. | Ngừng nguồn mới | — |

<a id="data-purchaseorder"></a>
### PurchaseOrder — Đơn mua và lượng đang về

**Loại:** operational. **Ràng buộc/lifecycle:** Full scope; chưa nhận không tạo Q/A, nhận đủ vật lý không tự hết lỗi/claim.

**Trace FR:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| supplier_ref | Ref | R | internal | Nguồn NCC gốc. | SIM-NCC-01 | [Supplier](DATA_DICTIONARY.md#data-supplier) |
| lines | Record list | R | internal | SKU/lượng đặt/dự kiến/đã nhận/nguồn giá nếu đủ quyền, không tự actual. | SKU-M/đặt10 | — |
| receipt_refs | List Ref | C | internal | Nhiều đợt thật khác retry; mỗi đợt có nguồn riêng. | SIM-RCV-01/02 | [Receipt](DATA_DICTIONARY.md#data-receipt) |
| outstanding_note | Record | R | internal | Lượng còn/thiếu/thừa/claim lỗi tách, không tự PO bù khi chưa quyết định. | Còn1 đang về/lỗi1 đang tra | — |

<a id="data-stockalert"></a>
### StockAlert — Thiết lập/cảnh báo lượng theo SKU

**Loại:** projection. **Ràng buộc/lifecycle:** Full scope; ngưỡng/loại lượng/người nhận có nguồn OQ-008/017, không tự đặt mua/AI.

**Trace FR:** [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| sku_ref | Ref | R | internal | SKU cụ thể và dữ liệu được phép xem. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| threshold_definition | Record Qty | C | internal | Giá trị/nghĩa lượng/bản khi đã chốt, không dùngI che thiếuA. | Chưa chốt ngưỡng | — |
| balance_evidence | Ref | R | internal | Nguồn/as-of/coverage của lượng dùng so. | SIM-BAL-01 | [StockBalance](DATA_DICTIONARY.md#data-stockbalance) |
| alert_condition | Choice Proposed | R | internal | Cảnh báo/chưa đủ nguồn/đã xử lý theo rule, không0 hóa missing. | Nguồn chưa đủ | — |
| work_ref | Ref | N | internal | Người nhận/việc cần kiểm nếu có, không tự tạoPO. | SIM-WORK-01 | [WorkItem](DATA_DICTIONARY.md#data-workitem) |

<a id="data-wishlist"></a>
### Wishlist — Danh sách yêu thích của chủ thể

**Loại:** draft. **Ràng buộc/lifecycle:** Full scope; Guest persistence/merge còn thiết kế, lưu không giữ hàng/giá/quota.

**Trace FR:** [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| owner_context | EvidenceRef | R | personal | Account/phiên theo mô hình cho phép, không quyền từID list. | SIM-WISH-OWNER-01 | — |
| product_ref | Ref | C | internal | Nếu mô hình lưu theo mẫu, không tự bắt cả2ref. | SIM-PROD-01 | [Product](DATA_DICTIONARY.md#data-product) |
| sku_ref | Ref | C | internal | Nếu lưu theo SKU phải đúng biến thể, chuẩn mô hình cần chốt. | SIM-SKU-01 | [SKU](DATA_DICTIONARY.md#data-sku) |
| saved_context | Record | C | internal | Mốc/lựa chọn/hiện trạng, không lời hứa giá lúc mua. | Mẫu đã ngừng bán mới | — |

<a id="data-review"></a>
### Review — Đánh giá đủ điều kiện mua/kiểm duyệt

**Loại:** operational. **Ràng buộc/lifecycle:** Full scope; OQ-024 còn eligibility/sửa-ẩn/dữ liệu, không review giả hoặc xóa điểm xấu.

**Trace FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| author_ref | Ref | R | personal | Chủ thể đủ căn cứ và scope, không Guest đoán đơn để viết. | SIM-USR-01 | [UserAccount](DATA_DICTIONARY.md#data-useraccount) |
| purchase_evidence | Ref | C | internal | Dòng mua hợp lệ khi policy yêu cầu, chưa đủ giữ không verified. | SIM-LINE-01 | [OrderLine](DATA_DICTIONARY.md#data-orderline) |
| content_rating | Record | R | public | Nội dung/mức đánh giá theo policy sẽ chốt, không tự định thang điểm. | Review SIM | — |
| moderation_history | Record list | R | internal | Lý do/actor/version/ẩn-công bố có nguồn, không xóa lịch sử để đẹp điểm. | Chờ kiểm duyệt | — |
| subject_ref | Ref | R | internal | Mẫu/SKU được đánh giá theo mô hình, cardinality thiết kế sau. | SIM-PROD-01 | [Product](DATA_DICTIONARY.md#data-product) |

<a id="data-notification"></a>
### Notification — Ý định/kết quả thông báo theo lựa chọn thiết kế

**Loại:** operational. **Ràng buộc/lifecycle:** Conditional FR-039, chưa chọn thì không gửi/thành công giả/dịch vụ trả phí.

**Trace FR:** [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| source_event_ref | EvidenceRef | R | internal | Sự kiện gốc/loại/phạm vi, gửi không tự đổi state đơn. | SIM-EVENT-01 | — |
| recipient_context | Record | R | personal | Đúng người/kênh/capability/consent khi cần, dữ liệu tối thiểu. | SIM-RECIPIENT-01 | — |
| content_version | EvidenceRef | R | internal | Bản nội dung/policy đã được phép. | SIM-NOTICE-V1 | — |
| delivery_result | Choice Proposed | R | internal | Gửi/chờ/lỗi/unknown theo nguồn, không chứng minh khách đọc/giao hàng/paid. | Chưa rõ ACK | — |
| dedup_context | EvidenceRef | R | internal | Cùng ý định/event tra lại, không spam vì timeout. | SIM-NOTICE-INTENT-01 | — |

<a id="data-report"></a>
### Report — Định nghĩa/bản số quản trị có nguồn

**Loại:** projection. **Ràng buộc/lifecycle:** Có thể là view/snapshot logic, chưa DB table; grain/filter/as-of/coverage quyết định số, chưa doanh thu pháp định.

**Trace FR:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| definition_version | Record | R | internal | Metric/công thức/grain/timezone/cut-off/bản đủ nguồn cho ca. | SIM-REPORT-DEF-V1 | — |
| filters_period_asof | Record | R | internal | Kênh/phạm vi/kỳ/mốc biết được, không dùng nguồn tương lai. | KỳD1-D3/as-ofD3 | — |
| metrics_source_lines | Record list | R | internal | Aggregate đúng grain trước nối, tổng/drill-down dùng chung; loại gross/phí/net tách. | 350000 gross/25000 phí/325000 net | — |
| coverage_condition | Record | R | internal | Phần biết/thiếu/chờ/draft/công bố có giới hạn theo quyền, không0 giả. | Online450000 pending | — |

<a id="data-export"></a>
### Export — Bản xuất được phép và metadata

**Loại:** artifact. **Ràng buộc/lifecycle:** Full scope; cùng số/filter/quyền/report, text không thành công thức, quyền tạo/tải đều kiểm.

**Trace FR:** [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| report_ref | Ref | R | internal | Bản/căn cứ report và nguồn đúng định nghĩa. | SIM-REPORT-01 | [Report](DATA_DICTIONARY.md#data-report) |
| format_filter_snapshot | Record | R | internal | Excel/CSV/filter/kỳ/as-of/coverage/grain đúng nguồn. | CSV mock cùng kỳD1-D3 | — |
| authorized_scope | Record | R | internal | Actor/capability/field/mục đích tải; không public link dữ liệu riêng. | SIM-EXPORT-SCOPE | — |
| artifact_result | Record | R | internal | Tham chiếu file khi thật sự tạo/đọc được và trạng thái lỗi/unknown, không URL fake. | Chưa tạo file ở bước 04.02 | — |
| validation_evidence | EvidenceRef | N | internal | Mở file/so tổng-dòng/text-safe khi triển khai, chưa test Passed. | Not Run | — |

<a id="data-audit"></a>
### Audit — Dấu vết thao tác/sự kiện nhạy cảm

**Loại:** journal. **Ràng buộc/lifecycle:** Append-only, đúng nguồn/actor/context kể cả deny phù hợp; không raw secret/PII thật.

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| action_context | Record | R | internal | Loại hành động/đối tượng/bản/quyền/nguồn, không ghi toàn payload nhạy cảm. | SIM-ACTION-01/order.change | — |
| before_after_filtered | Record | C | internal | Trước-sau thích hợp và field che theo quyền, read/deny không bắt bịa giá trị sửa. | Trước-v1/sau-v2 đã lọc | — |
| reason_result | Record | R | internal | Lý do/decision/kết quả đủ căn cứ hoặc chờ, không success giả. | Bị từ chối do quyền | — |
| correlation_ref | EvidenceRef | R | internal | Gắn ý định/event gốc và chuỗi effect/recovery, không copy mật khẩu/token. | SIM-INTENT-01 | — |

<a id="data-policy"></a>
### Policy — Nội dung chính sách/liên hệ/giới thiệu có nguồn

**Loại:** policy. **Ràng buộc/lifecycle:** Chỉ bản được phép public; giữ mô phỏng/điều kiện chưa chốt, không hứa7/30ngày hoặc phí/SLA thật.

**Trace FR:** [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039).

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |
|---|---|---|---|---|---|---|
| content_type | Choice Proposed | R | internal | Giới thiệu/liên hệ/giao/đổi-trả theo nguồn và quyền. | Chính sách đổi trả SIM | — |
| published_content | Text | R | public | Bản nội dung/nguồn rõ, chỉ public khi công bố; không PII thật. | Nội dung mô phỏng, điều kiện chờ chốt | — |
| approval_source | EvidenceRef | C | internal | Căn cứ/quyền công bố phù hợp, không phê duyệt khách thật giả. | SIM-POLICY-DEC-01 | — |
| publication_condition | Choice Proposed | R | internal | Nháp/công bố/ngừng theo action/bản, thaypolicy không đè snapshot nghĩa vụ cũ. | Nháp | — |
| asset_ref | Ref | N | internal | Nếu có hình/liên hệmedia cần quyền theo NFR-014. | SIM-ASSET-01 | [MediaAsset](DATA_DICTIONARY.md#data-mediaasset) |

## Cấu trúc lồng/nhóm quan hệ

Cart.items là danh sách CartItem logic: sku_ref bắt buộc tham chiếu SKU, requested_qty dương, quote_ref/bản nếu có; không reservation_ref tự tạo. Collection.members là quan hệ Product/SKU và thứ tự/hiệu lực có nguồn, không xóa đối tượng đích khi bỏ membership. PurchaseOrder.lines gồm sku_ref/ordered_qty/received_refs và phần còn theo nguồn; tiền/giá mua chỉ field đủ quyền, chưa schema mua hoàn chỉnh. Report.metrics/filters/source_lines và Reconciliation.lines phải có grain/loại khoản/mốc/coverage/reference, không join để nhân tổng.

Promotion/Coupon.conditions và PriceDecision.allocations là cấu trúc rule/version/basis/eligibility/minimum/cap/thời hạn/quota/tương thích/thứ tự/phân bổ được đặc tả theo OQ-004, chưa JSON schema hay engine tự chạy. Không coi thiếu một điều kiện là mọi tổ hợp được phép. WorkItem/Refund/Exchange có trạng thái tác vụ logic Proposed riêng, **không thêm enum state đơn thứ chín**. Bản state matrix chi tiết thuộc phần được giao sau.

## Ràng buộc liên đối tượng và chất lượng dữ liệu

- OrderLine giữ SKU/thuộc tính/giá/giảm/phí ở snapshot đã xác nhận, không query catalogue mới rồi ghi đè. CustomerProfile/AddressSnapshot khác nhau; order/customer link có thể không áp dụng cho khách quầy ẩn danh, không auto-merge theo tên/số liên hệ.
- StockBalance Q/R/H/I là projection có nguồn, A=Q−R khi các lượng đã xác minh;0≤R≤Q và không hứa H/I. Giao bất định giữ nguồn/việc tra, không dùng projection chưa đồng bộ để kết luận chưa xuất. StockReservation còn giữ khác phần đã xuất/kết thúc; StockMovement append-only theo loại/nguồn/tác động.
- Receipt/ReceiptLine nhận thực/đạt/lỗi/thiếu-thừa và chuyển loại kiểm sau dùng cùng nguồn, loại operation khác; cùng operation retry không tăng lại. Hàng chưa định danh ở vùng cách ly vật lý/ghi nhận chưa gán, không bịa SKU gần giống để có field bắt buộc.
- Payment/Refund là intent/nghĩa vụ/kết quả nội bộ, MoneyEvent là nguồn tiền bất biến. Trần hoàn dựa confirmed capture−confirmed refund−nghĩa vụ đang xử lý; hai người không cùng nhận hoàn vượt trần. Nguồn thành công/ghi nội bộ unknown giữ cả hai, không xóa event hoặc charge/refund mới mù.
- Audit/MoneyEvent/StockMovement không CRUD U/D lịch sử. Sai sót cần case/tác động đối ứng có quyền/lý do và tham chiếu gốc; không mặc định giữ vĩnh viễn theo pháp luật, retention là quyết định còn cần chốt và không xóa âm thầm để retry.
- Report/Export cùng definition_version/filter/cut-off/as-of/coverage/grain; missing/pending khác0, text xuất không thành công thức ngoài ý muốn. Không áp thông tin tương lai cho bản as-of cũ hoặc gọi dòng tiền gross/phí/net là doanh thu pháp định.

## Điểm còn mở và trạng thái

OQ-001/003/004/005/006/007/010/011/013/014/017/018/019/020/021/022/023/024 giữ theo nguồn; đặc biệt mã/normalization/cardinality/retention/Guest proof và field-level permission chưa baseline. Có từ điển không tự đóng OQ/chuẩn schema. [CRUD_MATRIX](CRUD_MATRIX.md) chỉ tác động nghiệp vụ, quyền hành động/field/object phải đọc cùng Role & Permission Matrix khi bàn giao nhóm tiếp. Chưa code/seed/migration/API hoặc test dữ liệu thật/UAT.
