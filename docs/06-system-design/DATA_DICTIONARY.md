# MODEVA — Data Dictionary thiết kế MongoDB

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-100 |
| Phần / phiên bản | bước 06.02 / 0.2-bước 06.06 |
| Ngày / trạng thái | 2026-12-20 / Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập; chưa tạo collection, validator, index hoặc dữ liệu trên database** |

Nguồn sửa [mongo-data-model.json](mongo-data-model.json), sinh/kiểm qua [pipeline](../../scripts/data_design_pipeline.py). [Thiết kế và transaction](DATABASE_DESIGN.md). Tài liệu này cụ thể hóa [từ điển logic bước 04](../04-requirements-specification/DATA_DICTIONARY.md), không ghi đè nguồn phân tích.

## Quy ước kiểu và có mặt

R: key bắt buộc; C: chỉ bắt buộc khi điều kiện ghi trong rule áp dụng; N: tùy chọn. `NullableX` cho phép giá trị null có ý nghĩa, không tự biến thành0/rỗng. Các key trong shape có R vẫn phải có (có thể null nếu Nullable); điều kiện liên field/kind được kiểm ở server và schema validator phù hợp. Không nhận field thừa ngoài allowlist, không dùng `Record` không định nghĩa cho dữ liệu nghiệp vụ.

| Kiểu | Lưu / quy tắc |
|---|---|
| ObjectId / Ref | BSON objectId; Ref trỏ `_id` của collection được dẫn. Không có FK/cascade tự động; server kiểm cùng transaction khi cần |
| String | BSON string Unicode; key/slug/code chuẩn hóa theo policy chưa baseline. Mặc định tối đa2000 ký tự đề xuất kỹ thuật |
| Int32 / Int64 | BSON int / long, số nguyên đúng miền kiểu; version/counter không âm. Không ép Long sang JS Number làm mất chính xác |
| MoneyVND | BSON long, đơn vị1 VNĐ; server tính BigInt/64-bit có kiểm tràn, DTO chuỗi số thập phân, không Number/double để tính tiền. Giá trị không âm; yêu cầu hoàn/thu thực dương theo loại |
| Qty / SignedQty | BSON long; Qty nguyên không âm (line yêu cầu/chốt >0 theo rule); SignedQty dùng delta có dấu. Cộng/trừ cũng kiểm tràn |
| Date / Bool | BSON date UTC / bool; occurredAt khác recordedAt. Timezone/cut-off nghiệp vụ chưa được tự chốt |
| Enum / Shape / List | Giá trị enum chính xác / object theo shape / array bounded. Tính duy nhất các entry trong một array do server kiểm, không nhờ unique multikey index |

Ví dụ tiền nguồn là mô phỏng250000 VNĐ, khi truyền qua DTO dự kiến `"250000"`; không phải dữ liệu đã insert. ID BSON minh họa có thể dùng24 hex `000000000000000000000001`; ví dụ `SIM-*` là business/source key. Không có secret/PII thật trong source.

## Field chung — kế thừa vào từng collection

Mỗi collection bên dưới có đầy đủ các field chung này; các shape nhúng không tự có chúng. Với append-only, version cố định lúc tạo; với projection/current state, version dùng guard tăng khi ghi. `_id` duy nhất mặc định; sourceRef/actor/occurredAt vẫn cần bằng chứng hợp lệ theo loại.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| _id | ObjectId | R | internal | PK bất biến trong collection; biết ID không có nghĩa có quyền. |
| schemaVersion | Int32 | R | internal | Phiên bản cấu trúc, ban đầu1; migration có kế hoạch, không sửa rule cũ ngầm. |
| evidenceType | Enum&lt;simulated&gt; | R | internal | Tất cả dữ liệu demo gắn simulated, không giả khách/giao dịch thật. |
| version | Int64 | R | internal | Bản optimistic concurrency tăng qua action hợp lệ; document append-only cố định bản tạo. |
| recordedAt | Date | R | internal | Giờ hệ thống ghi lần đầu, UTC; không thay occurredAt khi mốc thực thiếu. |
| occurredAt | Nullable Date | R | internal | Mốc thực theo nguồn nếu có; null = chưa biết/không áp dụng, không tự giờ nhập. |
| sourceRef | String | R | internal | Nguồn/ý định/căn cứ tạo có thể tra; không chỉ ghi chú tùy ý. |
| actorId | Nullable Ref → [users](#collection-users) | R | internal | Có account hợp lệ thì ghi; mock/System giữ sourceRef riêng, không user giả. |

## Collection và field cấp gốc

<a id="collection-users"></a>
### users

Tài khoản và grants hiện hành, không đại diện headcount. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| loginKey | String | R | personal | Định danh chuẩn hóa theo policy xác thực; không tự merge bằng contact. |
| authHandle | Nullable String | R | secret | Handle/verifier opaque do thư viện auth được duy trì quản lý; không plaintext/trả/log. |
| state | Enum&lt;active,locked,retired&gt; | R | internal | Kiểm cả request đang thực hiện theo policy. |
| personKey | Nullable String | R | personal | Định danh người thực đã có proof khi cần reviewer độc lập; unknown thì chờ, không PII tự suy. |
| identityEvidenceRef | Nullable String | R | internal | Căn cứ personKey/identity, thiếu không gán reviewer độc lập. |
| grants | List&lt;Shape → [RoleGrant](#shape-rolegrant)&gt; | R | internal | Tối đa một grant hiện hành mỗi role; lịch sử append audit. |
| authVersion | Int64 | R | internal | Tăng khi thay quyền/thu phiên để server kiểm lại, không chỉ ẩn UI. |

<a id="collection-sessions"></a>
### sessions

Phiên theo thư viện auth; raw session token không được lưu công khai. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| userId | Ref → [users](#collection-users) | R | internal | Account sở hữu phiên. |
| lookupVerifier | String | R | secret | Verifier/handle server-only do auth library; không raw bearer token. |
| authVersion | Int64 | R | internal | Bản quyền lúc tạo, server đối chiếu users.authVersion. |
| expiresAt | Nullable Date | R | internal | Expiry theo auth policy chốt sau; null không tự phiên vĩnh viễn. |
| revokedAt | Nullable Date | R | internal | Logout own session phải có hiệu lực server. |

<a id="collection-customers"></a>
### customers

Hồ sơ có căn cứ, không tạo profile cho khách ẩn danh để đẹp KPI. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| userId | Nullable Ref → [users](#collection-users) | R | internal | Một profile tối đa một account liên kết có proof; nhiều profile không tự nhập một. |
| contact | Shape → [Contact](#shape-contact) | R | personal | Thông tin theo nguồn và privacy scope. |
| identityState | Enum&lt;unverified,linked,unknown&gt; | R | internal | linked cần proof/policy. |
| addresses | List&lt;Shape → [Address](#shape-address)&gt; | R | personal | Entry có giới hạn kỹ thuật; thiếu địa chỉ không bịa. |

<a id="collection-categories"></a>
### categories

Danh mục đơn giản, taxonomy vẫn Proposed. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| name | String | R | public | Unicode, public chỉ published. |
| slug | String | R | public | Key điều hướng duy nhất theo normalization sẽ chốt. |
| parentId | Nullable Ref → [categories](#collection-categories) | R | internal | Không tự parent, không cycle; null là gốc. |
| state | Enum&lt;draft,published,retired&gt; | R | internal | Không xóa cascade sang sản phẩm/đơn. |

<a id="collection-products"></a>
### products

Mẫu sản phẩm, nhúng ảnh và bảng đo nhỏ theo mẫu. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| name | String | R | public | Tên tại catalogue; snapshot đơn độc lập. |
| slug | String | R | public | Key điều hướng theo normalization policy. |
| categoryIds | List&lt;Ref → [categories](#collection-categories)&gt; | R | public | Mỗi ref tồn tại, không duplicate; không tự taxonomy approved. |
| description | String | R | public | Nội dung có nguồn theo bản công bố. |
| state | Enum&lt;draft,published,retired&gt; | R | internal | Retire giữ mọi reference lịch sử. |
| media | List&lt;Shape → [Media](#shape-media)&gt; | R | public | Chỉ ảnh core đơn giản có nguồn/quyền; không full FR-033. |
| sizeGuide | Nullable Shape → [SizeGuide](#shape-sizeguide) | R | public | Bảng đo đúng mẫu khi có nguồn. |

<a id="collection-skus"></a>
### skus

Biến thể thực bán tách product để giữ nguồn tồn chung. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| productId | Ref → [products](#collection-products) | R | internal | Mẫu gốc. |
| code | String | R | internal | Mã bất biến theo chuẩn đã chốt; không đổi code để né history. |
| sizeCode | String | R | public | Mã size có nguồn. |
| colorCode | String | R | public | Mã màu có nguồn. |
| currentPriceVnd | MoneyVND | R | public | Giá hiện hành, thay giá không sửa đơn. |
| state | Enum&lt;active,not_for_sale,retired&gt; | R | internal | Không nhận bán mới khi thiếu điều kiện; nghĩa vụ cũ giữ. |

<a id="collection-carts"></a>
### carts

Giỏ nháp theo đúng chủ, không giữ tồn/quota. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| ownerKind | Enum&lt;account,guest&gt; | R | internal | Không ép Guest có UserAccount. |
| userId | Nullable Ref → [users](#collection-users) | R | internal | Required khi account, phải null khi guest. |
| guestContextKey | Nullable String | R | secret | Context server xác minh, không client đặt tùy ý; không phải customer identity. |
| lines | List&lt;Shape → [DraftLine](#shape-draftline)&gt; | R | internal | lineId/SKU không trùng theo policy giỏ; qty>0; xóa chỉ nháp. |
| requestedCouponCode | Nullable String | R | internal | Mã khách nhập, chưa coupon usage. |
| state | Enum&lt;active,closed&gt; | R | internal | Đổi login không tự merge giỏ. |

<a id="collection-purchaserequests"></a>
### purchaseRequests

Request web/quầy/social trước khi thành đơn. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| channel | Enum&lt;web,pos,social_manual&gt; | R | internal | Social nhập tay, không giả API mạng xã hội. |
| customerId | Nullable Ref → [customers](#collection-customers) | R | personal | Null cho ẩn danh/chưa đủ identity. |
| contact | Nullable Shape → [Contact](#shape-contact) | R | personal | Thông tin đã nhận để xử lý request; có scope. |
| lines | List&lt;Shape → [DraftLine](#shape-draftline)&gt; | R | internal | Có thể thiếu dữ liệu để chốt, không giữ kho. |
| outcome | Enum&lt;pending,converted,not_converted,unknown&gt; | R | internal | Giữ cả không thành với lý do, không xóa. |
| outcomeReason | String | R | internal | Lý do/còn thiếu. |
| orderId | Nullable Ref → [orders](#collection-orders) | R | internal | 0..1 đơn core, không bản đơn ảo. |
| assignedTo | Nullable Ref → [users](#collection-users) | R | internal | Phân công đúng capability subset ORD. |

<a id="collection-orders"></a>
### orders

Aggregate thương mại: chọn revision bất biến, trạng thái riêng với tiền/giao. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| orderCode | String | R | internal | Business key công khai không là proof sở hữu. |
| requestId | Ref → [purchaseRequests](#collection-purchaserequests) | R | internal | Request nguồn, không mỗi chat là một request. |
| customerId | Nullable Ref → [customers](#collection-customers) | R | personal | Chỉ liên kết có căn cứ, giữ lịch sử ẩn danh. |
| ownerUserId | Nullable Ref → [users](#collection-users) | R | internal | Account sở hữu đã xác minh nếu có; không suy từ số điện thoại. |
| guestProofRef | Nullable String | R | secret | Nguồn proof policy được phép, không raw token; thiếu proof thì deny tra own. |
| channel | Enum&lt;web,pos,social_manual&gt; | R | internal | Không ưu tiên quầy khi tranh tồn. |
| fulfillmentMode | Enum&lt;delivery,pickup&gt; | R | internal | Pickup/POS transition vẫn conditional theo rules nguồn. |
| state | Enum&lt;Pending,Confirmed,Processing,Shipping,Delivered,Completed,Cancelled,Returned&gt; | R | internal | Chỉ8 state nguồn, không PaymentStatus trong cột này. |
| currentRevision | Int64 | R | internal | Trỏ đúng một revision đã commit. |
| revisions | List&lt;Shape → [OrderRevision](#shape-orderrevision)&gt; | R | internal | Chỉ append bản có consent; có giới hạn kích thước kỹ thuật, lịch sử không vô hạn. |
| stageEvents | List&lt;Shape → [StageEvent](#shape-stageevent)&gt; | R | internal | Mốc chấp nhận có occurred/recorded, không rewrite để báo cáo đẹp. |
| commercialAdjustments | List&lt;Shape → [CommercialAdjustment](#shape-commercialadjustment)&gt; | R | internal | Giá trị bán tách tiền; claim ngân sách dòng dưới cùng guard order version. |
| assignedTo | Nullable Ref → [users](#collection-users) | R | internal | Owner công việc khác owner khách, không cấp quyền duyệt hoàn. |
| stagePolicyId | Ref → [policies](#collection-policies) | R | internal | Bản quy tắc mốc đã chọn cho kịch bản, thiếu baseline thì conditional. |
| stageEvidenceRefs | List&lt;String&gt; | R | internal | Nguồn mốc hiện hành/đối chứng; chi tiết lịch sử chuyển mốc ở audit. |
| recognitionAt | Nullable Date | R | internal | Chỉ khi mốc bán theo definition/policy đủ nguồn, không tự Delivered. |
| recognitionPolicyId | Nullable Ref → [policies](#collection-policies) | R | internal | Định nghĩa ghi nhận bán khi áp dụng. |
| recognitionRevision | Nullable Int64 | R | internal | Revision đã ghi nhận bán, giữ bất biến; không dùng currentRevision sau sửa để hồi tính. |
| recognitionSourceRef | Nullable String | R | internal | Căn cứ mốc bán khi recognitionAt có, không tự suy Delivered. |

<a id="collection-inventory"></a>
### inventory

Một balance mỗi SKU tại shop duy nhất; projection có version. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| skuId | Ref → [skus](#collection-skus) | R | internal | Một document cho SKU, dùng chung web/POS. |
| q | Qty | R | internal | Hàng đủ bán còn tại shop, gồm r; q>=r>=0. |
| r | Qty | R | internal | Đang dành; không cộng thêm r vào q. |
| h | Qty | R | internal | Cách ly/chờ kiểm ngoài q. |
| incoming | Nullable Qty | R | internal | Đang về ngoài q; null khi thiếu nguồn, không tự0. |
| coverage | Enum&lt;known,incomplete,unknown&gt; | R | internal | Chỉ cho commit khi phần Q/R đáng tin đủ nguồn. |
| lastOperationId | Ref → [operations](#collection-operations) | R | internal | Nguồn tác động projection; không cho UI set tồn. |

<a id="collection-stockreservations"></a>
### stockReservations

Phân bổ theo dòng/revision/ý định, không từ giỏ. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| orderId | Ref → [orders](#collection-orders) | R | internal | Đơn được cam kết. |
| orderRevision | Int64 | R | internal | Revision chứa lineId. |
| lineId | String | R | internal | Tra trong orderId+revision, không ID trần. |
| skuId | Ref → [skus](#collection-skus) | R | internal | Khớp snapshot dòng. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Intent cam kết gốc. |
| committed | Qty | R | internal | Tổng lượng đã cam kết cho allocation. |
| held | Qty | R | internal | Phần r còn sống. |
| released | Qty | R | internal | Đã nhả trước xuất, không tăng q. |
| issued | Qty | R | internal | Đã xuất có nguồn; held+released+issued=committed. |
| expiryPolicyId | Nullable Ref → [policies](#collection-policies) | R | internal | Không tự TTL hoặc xóa reservation để nhả hàng. |

<a id="collection-stockmovements"></a>
### stockMovements

Sổ tác động kho append-only, không set tổng cho khớp. **Append-only.** Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| skuId | Ref → [skus](#collection-skus) | R | internal | Đúng SKU. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Ý định apply, không mỗi lần retry là ID mới. |
| effectKey | String | R | internal | Key semantic phần tác động trong operation; không gộp hai đợt nhận thật. |
| kind | Enum&lt;reserve,release,issue,receipt,return_inspection,adjustment,correction&gt; | R | internal | Loại tác động có nguồn. |
| deltaQ | SignedQty | R | internal | Tăng/giảm q đúng loại, release=0. |
| deltaR | SignedQty | R | internal | Giữ/nhả/xuất đúng phần còn held. |
| deltaH | SignedQty | R | internal | Nhận/kiểm/cách ly theo nguồn. |
| balanceVersionBefore | Int64 | R | internal | Bản balance trước apply. |
| balanceVersionAfter | Int64 | R | internal | Bản sau apply cùng transaction. |
| reservationId | Nullable Ref → [stockReservations](#collection-stockreservations) | R | internal | Có khi reserve/release/issue liên quan allocation. |
| qBefore | Qty | R | internal | Q ngay trước tác động theo cùng snapshot transaction. |
| rBefore | Qty | R | internal | R ngay trước, thuộc qBefore. |
| hBefore | Qty | R | internal | H ngay trước, ngoài Q. |
| qAfter | Qty | R | internal | qBefore + deltaQ, không âm; cùng transaction projection. |
| rAfter | Qty | R | internal | rBefore + deltaR, 0<=rAfter<=qAfter. |
| hAfter | Qty | R | internal | hBefore + deltaH, không âm; không lấy snapshot sau từ thời điểm khác. |
| documentId | Nullable Ref → [stockDocuments](#collection-stockdocuments) | R | internal | Receipt/count/adjustment khi áp dụng. |
| documentLineId | Nullable String | R | internal | Cặp ID dòng trong documentId. |
| correctsId | Nullable Ref → [stockMovements](#collection-stockmovements) | R | internal | Correction mới tham chiếu tác động gốc. |

<a id="collection-policies"></a>
### policies

Document phiên bản bất biến: nội dung và rule/definition được tham chiếu. **Append-only.** Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| policyKey | String | R | internal | Key gia đình policy/definition. |
| revision | Int64 | R | internal | Bản tăng, immutable; thiếu Approved thật vẫn Proposed. |
| coverage | Enum&lt;complete,incomplete&gt; | R | internal | Đủ rule/nguồn cho kind trong kịch bản; không là khách thật phê duyệt. |
| kind | Enum&lt;storefront,identity,order_stage,promotion,return_refund,report,retention,normalization&gt; | R | internal | Loại để validation kiểm field nào áp dụng. |
| state | Enum&lt;proposed,published,retired&gt; | R | internal | Là trạng thái bản lúc tạo; thay vòng đời bằng revision mới, không rewrite source cũ. |
| contentText | String | R | internal | Nội dung/quy tắc/định nghĩa đầy đủ theo bản; chưa engine rule. |
| rules | Nullable Shape → [PolicyRules](#shape-policyrules) | R | internal | Có cấu trúc cho phần promo/return nếu áp dụng; null cho nội dung chỉ đọc. |
| effectiveFrom | Nullable Date | R | internal | Có nguồn mốc hiệu lực; null không tự active. |
| effectiveTo | Nullable Date | R | internal | Biên kỳ theo policy; null không tự chứng minh không hạn. |
| authorityRef | String | R | internal | Nguồn ban hành/đề xuất, không chữ ký doanh nghiệp thật. |
| assetKey | Nullable String | R | internal | Asset có nguồn nếu policy dùng ảnh; không link private public. |

<a id="collection-promotions"></a>
### promotions

Một chương trình core, tối đa một mã; rule bất biến tách policies. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| name | String | R | internal | Tên chương trình mô phỏng. |
| kind | Enum&lt;product_discount,order_coupon&gt; | R | internal | Core một order_coupon, không full stacking. |
| couponCode | Nullable String | R | internal | Required với order_coupon, null với product_discount; chuẩn hóa theo policy. |
| policyId | Ref → [policies](#collection-policies) | R | internal | Bản kind promotion; đổi policy không reset usage counter. |
| state | Enum&lt;draft,active,stopped&gt; | R | internal | Không active khi rule/authority/hiệu lực thiếu. |
| committedUses | Int64 | R | internal | Số usage đang chiếm lượt có nguồn; mọi claim/restore ghi doc này trong transaction để serialize. |
| quotaRevision | Int64 | R | internal | Guard concurrency kể cả chỉ giới hạn theo khách; không query count rồi insert không tranh ghi. |

<a id="collection-couponusages"></a>
### couponUsages

Usage và khôi phục có nguồn; không quote. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| promotionId | Ref → [promotions](#collection-promotions) | R | internal | Chương trình gốc ổn định qua các policy version. |
| policyId | Ref → [policies](#collection-policies) | R | internal | Rule snapshot lúc claim. |
| orderId | Ref → [orders](#collection-orders) | R | internal | Đơn cam kết chung SKU/quota. |
| customerId | Nullable Ref → [customers](#collection-customers) | R | internal | Chỉ identity đủ proof nếu quota per customer; null không né quota. |
| eligibilityRef | String | R | internal | Căn cứ định danh/điều kiện; không giả GuestID. |
| state | Enum&lt;committed,consumed,restored,pending_review&gt; | R | internal | Chuyển theo policy có nguồn, không request hủy. |
| claimOperationId | Ref → [operations](#collection-operations) | R | internal | Intent claim một lần. |
| restoreOperationId | Nullable Ref → [operations](#collection-operations) | R | internal | Intent restore nếu đủ kết quả và policy. |
| holdsQuota | Bool | R | internal | True khi đang chiếm lượt, kể cả restoration unknown; committedUses bằng số usage holdsQuota. Per-customer count theo holdsQuota, không suy state text. |

<a id="collection-payments"></a>
### payments

Một nghĩa vụ thu cụ thể có nguồn; nhiều payment được phép trên một đơn. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| orderId | Ref → [orders](#collection-orders) | R | internal | Đơn liên quan. |
| method | Enum&lt;online_mock,cash,cod&gt; | R | internal | Không gateway/tiền thật. |
| requestedVnd | MoneyVND | R | internal | Số tiền nghĩa vụ/intent đã consent. |
| sourceState | Enum&lt;pending,confirmed,failed,unknown&gt; | R | internal | Kết quả nguồn tách internalState. |
| internalState | Enum&lt;pending,posted,posting_unknown,reconciliation_required&gt; | R | internal | Không sửa source để giả thất bại. |
| captureConfirmedVnd | MoneyVND | R | internal | C capture hợp lệ nguồn đã xác minh; coverage unknown chặn cấp hoàn mới. |
| refundConfirmedVnd | MoneyVND | R | internal | Rf hoàn xác nhận đã chuyển khỏi pending đúng một lần. |
| refundPendingVnd | MoneyVND | R | internal | P nghĩa vụ đã giữ trần, gồm source-confirmed/posting-unknown; không cộng trùng Rf. |
| cashTenderedVnd | Nullable MoneyVND | R | internal | Tiền khách đưa, chỉ cash và có nguồn. |
| cashChangeVnd | Nullable MoneyVND | R | internal | Tiền thối, chỉ cash; tendered−change là thu đúng, không cộng. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Intent gốc; retry đọc kết quả gốc. |
| coverage | Enum&lt;known,incomplete,unknown&gt; | R | internal | C/Rf/P phải đủ nguồn và bất biến ngân sách mới cho hoàn. |

<a id="collection-refunds"></a>
### refunds

Một yêu cầu/nghĩa vụ hoàn; separate request, approve, execute. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| paymentId | Ref → [payments](#collection-payments) | R | internal | Khoản capture gốc có nguồn; không hoàn theo order total mơ hồ. |
| returnCaseId | Nullable Ref → [returnCases](#collection-returncases) | R | internal | Có khi hậu mãi; hủy/thu muộn có operation nguồn khác. |
| amountVnd | MoneyVND | R | internal | Dương, không vượt C−Rf−P lúc nhận thực hiện. |
| approval | Shape → [Approval](#shape-approval) | R | internal | Phân tách authority/reviewer đúng người. |
| sourceState | Enum&lt;not_sent,pending,confirmed,failed,unknown&gt; | R | internal | Nguồn xác nhận khác posting. |
| internalState | Enum&lt;requested,reserved,posted,posting_unknown,released,rejected&gt; | R | internal | Reserved/unknown vẫn giữ ngân sách; release chỉ có proof không effect. |
| budgetBucket | Enum&lt;none,pending,confirmed&gt; | R | internal | Mỗi refund nằm tối đa một bucket; nguồn confirmed/posting unknown vẫn pending. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Ý định chạy hoàn ổn định. |
| confirmedSourceEventId | Nullable Ref → [moneyEvents](#collection-moneyevents) | R | internal | Receipt nguồn confirmed khi có, chưa tự posted. |

<a id="collection-moneyevents"></a>
### moneyEvents

Sổ receipt/posting/correction append-only; không cộng hai loại thành tiền gấp đôi. **Append-only.** Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| paymentId | Ref → [payments](#collection-payments) | R | internal | Khoản thu gốc. |
| refundId | Nullable Ref → [refunds](#collection-refunds) | R | internal | Có cho nguồn/tác động hoàn. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Intent/economic action liên quan. |
| recordType | Enum&lt;source_receipt,posting,correction&gt; | R | internal | Report chọn đúng grain; source receipt không tự là posting. |
| economicKey | String | R | internal | Key server xác minh theo nguồn/tác động/khoản gốc, không transport event ID; cùng effect khác event ID không post lại. |
| effectType | Enum&lt;capture,refund,cod_collected,cod_settled,fee&gt; | R | internal | Mốc tiền khác doanh thu/đơn; commercial adjustment nằm trong order, không ép paymentId giả. |
| source | Shape → [SourceIdentity](#shape-sourceidentity) | R | internal | ID nguồn/loại/lần phát sinh; conflict payload dừng. |
| amountVnd | MoneyVND | R | internal | Giá trị tuyệt đối theo direction, không signed field mơ hồ. |
| direction | Enum&lt;in,out,memo&gt; | R | internal | memo ghi source/đối chứng không cộng vào cash posting. |
| sourceResult | Enum&lt;confirmed,failed,unknown&gt; | R | internal | Failed/unknown không giả tiền chắc. |
| basedOnEventId | Nullable Ref → [moneyEvents](#collection-moneyevents) | R | internal | Posting cần receipt/căn cứ gốc; correction cần event bị sửa. |

<a id="collection-shipments"></a>
### shipments

Một hồ sơ giao/pickup core mỗi đơn, nhiều event giữ ở audit/operations. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| orderId | Ref → [orders](#collection-orders) | R | internal | Core một fulfillment record; split shipment ngoài thiết kế core. |
| orderRevision | Int64 | R | internal | Revision chứa snapshot nhận/dòng hàng cho lần giao, không dùng address/profile live. |
| reference | String | R | internal | Mã mock/core có nguồn, không tạo chuyến thật. |
| state | Enum&lt;pending,prepared,handoff_unknown,handed_over,delivered,returning,returned,stopped&gt; | R | internal | Prepared/label không đã ra shop. |
| handoffAt | Nullable Date | R | internal | Mốc bàn giao thực có nguồn, không label ACK. |
| handoffEvidenceRef | Nullable String | R | internal | Chứng từ/bằng chứng khi handoff đủ rõ. |
| codPaymentId | Nullable Ref → [payments](#collection-payments) | R | internal | Khoản COD đúng order khi áp dụng. |
| lastSource | Nullable Shape → [SourceIdentity](#shape-sourceidentity) | R | internal | Bản nguồn hiện hành; giữ cả nguồn mâu thuẫn trong audit/operation. |

<a id="collection-returncases"></a>
### returnCases

Hồ sơ trả core, giữ từ chối/lý do; đổi đầy đủ ngoài core. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| orderId | Ref → [orders](#collection-orders) | R | internal | Đơn đã bán/giao theo rule. |
| orderRevision | Int64 | R | internal | Revision snapshot dòng gốc. |
| reason | String | R | internal | Ghi nguồn phản ánh, chưa tự là kết luận. |
| eligibility | Enum&lt;pending,eligible,ineligible,unknown&gt; | R | internal | Policy/bằng chứng chưa đủ không ép true. |
| policyId | Ref → [policies](#collection-policies) | R | internal | Rule cửa sổ/ngoại lệ/phí được chọn cho case. |
| approval | Shape → [Approval](#shape-approval) | R | internal | Quyết định thẩm quyền, khác nhận vật lý/hoàn. |
| lines | List&lt;Shape → [ReturnLine](#shape-returnline)&gt; | R | internal | Dòng/qty/kiểm theo nguồn, không trùng lineId. |
| requestedResolution | Enum&lt;return_refund,replacement_proposed,undecided&gt; | R | internal | replacement_proposed chỉ ghi mong muốn và việc chờ; không triển khai full exchange. |
| customerConsentRef | Nullable String | R | internal | Phương án/giá/phí nếu có, không ép size thay thế. |
| state | Enum&lt;requested,under_review,accepted,rejected,received,closed&gt; | R | internal | Closed theo điều kiện việc/hàng/tiền, không tự Completed/Returned toàn đơn. |

<a id="collection-stockdocuments"></a>
### stockDocuments

Chứng từ nhận/kiểm kê/điều chỉnh theo loại; không sửa sổ đã apply. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| kind | Enum&lt;receipt,return_receipt,count,adjustment&gt; | R | internal | Discriminator quyết định field cần có. |
| reference | String | R | internal | Mã chứng từ nội bộ duy nhất theo loại; không dùng riêng số hóa đơn NCC làm key toàn cục. |
| sourceReceiptKey | Nullable String | R | internal | Required khi receipt/return_receipt: key nguồn + lần nhận thực; hai đợt nhận thật khác nhau, không gộp vì cùng số hóa đơn/SKU. |
| returnCaseId | Nullable Ref → [returnCases](#collection-returncases) | R | internal | Required nếu return_receipt; phải đúng order/dòng. |
| countDocumentId | Nullable Ref → [stockDocuments](#collection-stockdocuments) | R | internal | Adjustment trỏ count hoặc reason nguồn hợp lệ. |
| supplierEvidenceRef | Nullable String | R | internal | Receipt nhập core ghi nguồn NCC/chứng từ tay; PO management ngoài core. |
| physicalReceiptRef | Nullable String | R | internal | Có chứng từ thực nhận trước apply receipt. |
| lines | List&lt;Shape → [StockDocLine](#shape-stockdocline)&gt; | R | internal | Dòng có giới hạn kích thước; lineId duy nhất. |
| approval | Nullable Shape → [Approval](#shape-approval) | R | internal | Required adjustment/ngoại lệ theo policy; nhận thường không tự fake reviewer. |
| state | Enum&lt;draft,received,inspected,approved,applied,rejected,pending_review&gt; | R | internal | Đã apply immutable nội dung nghiệp vụ; correction tạo doc/action mới. |
| appliedOperationId | Nullable Ref → [operations](#collection-operations) | R | internal | Có khi apply; không direct-set inventory. |

<a id="collection-operations"></a>
### operations

Registry ý định/recovery/việc chờ, thay queue riêng cho core. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| scopeKey | String | R | internal | Scope server xác định: account/verified guest/order/source authority; không tin client tự cấp. |
| kind | Enum&lt;checkout,edit_order,cancel_order,handoff,capture,refund,stock_apply,return_request,reconcile,delivery_dispute,grant,catalogue,cart,profile,stock_document,purchase_request,promotion&gt; | R | internal | Mỗi kind có validator/use-case, không lệnh tùy ý. |
| intentKey | String | R | internal | ID ý định ổn định qua retry, không đổi sau timeout. |
| inputSnapshot | String | R | personal | Canonical allowlist input cần đối chiếu/recovery, che secret và giới hạn PII; same key khác input=conflict. |
| orderId | Nullable Ref → [orders](#collection-orders) | R | internal | Đơn khi đã biết; checkout ban đầu có thể null. |
| returnCaseId | Nullable Ref → [returnCases](#collection-returncases) | R | internal | Case khi áp dụng. |
| state | Enum&lt;requested,approved,executing,succeeded,rejected,unknown,needs_review&gt; | R | internal | Unknown không tự reject/retry effect mới. |
| assignedTo | Nullable Ref → [users](#collection-users) | R | internal | Phân công việc chờ có scope; không authority tự cấp. |
| nextAction | String | R | internal | Việc cần kiểm chứng tiếp, không giả worker đã chạy. |
| approval | Nullable Shape → [Approval](#shape-approval) | R | internal | Theo action/policy yêu cầu, tách execute. |
| evidenceRefs | List&lt;String&gt; | R | internal | Giữ cả claim và nguồn mâu thuẫn/ACK, không overwrite bằng kết luận. |
| handoffAssessment | Enum&lt;not_applicable,before_handoff,may_have_left,after_handoff,unknown&gt; | R | internal | Hủy/race xuất: may_have_left không tự nhả hàng. |
| stopResult | Enum&lt;not_applicable,requested,ack_only,confirmed_stopped,failed,unknown&gt; | R | internal | ACK carrier không là Cancelled. |
| reconcileLines | List&lt;Shape → [ReconcileLine](#shape-reconcileline)&gt; | R | internal | Có cho reconcile; nhiều dòng chia batch/chứng từ, không array vô hạn. |
| resultRef | Nullable String | R | internal | Typed result reference/correlation cho recover; resolve phải qua allowlist kind + scope, không eval. |

<a id="collection-auditlogs"></a>
### auditLogs

Dấu vết actor/action/subject/before-after/result append-only. **Append-only.** Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| operationId | Nullable Ref → [operations](#collection-operations) | R | internal | Có khi action có registry; auth/query denial có correlation nguồn riêng. |
| action | String | R | internal | Action canonical theo permission, không secret. |
| subjectType | String | R | internal | Allowlist model/action, không tùy ý collection client đưa. |
| subjectKey | String | R | internal | Định danh subject để tra theo scope. |
| result | Enum&lt;allowed,denied,applied,failed,unknown&gt; | R | internal | Không báo success khi thiếu result source. |
| reason | String | R | internal | Lý do/authority/filter/source khi cần. |
| changes | List&lt;Shape → [Change](#shape-change)&gt; | R | internal | Chỉ field cho phép; projection/ledger theo event nguồn. |
| correlationRef | String | R | internal | Liên kết lần xử lý/trace, không token phiên. |

<a id="collection-storeconfig"></a>
### storeConfig

Một document cấu hình shop + điểm tranh ghi đơn giản cho critical use cases. Ghi qua use case có quyền/bản/nguồn. Kế thừa toàn bộ field chung.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| storeCode | Enum&lt;MODEVA_MAIN&gt; | R | internal | Core một cửa hàng/kho; không tạo multi-tenant/shard. |
| currency | Enum&lt;VND&gt; | R | internal | Core VND. |
| policyBindings | List&lt;Shape → [PolicyBinding](#shape-policybinding)&gt; | R | internal | Con trỏ hiện hành; activate/retire tạo policy version mới rồi đổi binding có quyền. |

## Shape nhúng — field lồng nhau dùng lại

<a id="shape-rolegrant"></a>
### RoleGrant

Grant hiện hành theo role; lịch sử ở audit, tối đa một entry mỗi role.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| role | Enum&lt;Admin,Store Manager,Sales Staff,Warehouse Staff,Customer&gt; | R | internal | Chỉ5 role authenticated; Guest là context không có account/grant. |
| capabilityCodes | List&lt;String&gt; | R | internal | Tập con action từ access-policy.json, ORD dùng subset Sales, không role mới. |
| scopeKeys | List&lt;String&gt; | R | internal | Scope cửa hàng/phân công có căn cứ; empty không mặc nhiên all. |
| state | Enum&lt;active,revoked,pending&gt; | R | internal | Hiệu lực phải kiểm tại server; pending thì deny/chờ. |
| authorityRef | String | R | internal | Căn cứ cấp/thu quyền đúng người/action/scope. |
| effectiveAt | Nullable Date | R | internal | Có nguồn hiệu lực mới active; không tự hồi tố. |
| revokedAt | Nullable Date | R | internal | Null chưa bị thu; thời điểm có nguồn khi revoke. |

<a id="shape-contact"></a>
### Contact

Thông tin liên hệ có nguồn, không dùng để tự merge identity.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| name | String | R | personal | Tên theo nguồn/Unicode; không unique. |
| phone | Nullable String | R | personal | Không unique theo số điện thoại; thiếu giữ null. |
| email | Nullable String | R | personal | Không coi email tự khai là đã verified. |
| evidenceRef | String | R | internal | Nguồn/xác minh liên hệ; policy chưa đủ thì chưa verified. |
| verificationState | Enum&lt;unverified,verified,unknown&gt; | R | internal | verified cần policy và proof có thật trong thế giới mô phỏng. |

<a id="shape-address"></a>
### Address

Địa chỉ hiện hành của hồ sơ; không ghi đè OrderAddress đã chốt.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| addressKey | String | R | internal | ID entry ổn định trong customer, server kiểm không trùng. |
| recipient | Shape → [Contact](#shape-contact) | R | personal | Thông tin người nhận theo nguồn. |
| addressText | String | R | personal | Địa chỉ nhận Unicode, cần đủ cho hình thức giao; không rỗng. |
| isDefault | Bool | R | internal | Tối đa một entry default nếu có; không coi default là consent đơn. |

<a id="shape-orderaddress"></a>
### OrderAddress

Snapshot nhận hàng theo revision đơn.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| recipient | Shape → [Contact](#shape-contact) | R | personal | Copy tại mốc consent; profile sửa không cập nhật lại. |
| addressText | String | R | personal | Địa chỉ lúc chốt; giao quầy có thể không có OrderAddress. |
| consentRef | String | R | internal | Căn cứ khách xác nhận đúng nội dung/bản. |
| capturedAt | Date | R | internal | Mốc ghi snapshot; khác thời điểm giao thực. |

<a id="shape-media"></a>
### Media

Ảnh đơn giản của product, không media workflow đầy đủ.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| assetKey | String | R | public | ID asset ổn định trong mẫu. |
| path | String | R | public | File tĩnh demo đã kiểm; không public ảnh bằng chứng/PII. |
| alt | String | R | public | Nhãn mô tả đúng mẫu. |
| credit | String | R | public | Nguồn/credit chính xác, không mạo nhận ảnh hãng. |
| rightsRef | String | R | internal | Căn cứ quyền sử dụng trước publish. |
| state | Enum&lt;draft,published,retired&gt; | R | internal | Public chỉ published và đủ nguồn/quyền. |

<a id="shape-measurement"></a>
### Measurement

Một số đo theo size và mẫu.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| sizeCode | String | R | public | Size thực bán theo normalization policy, không mặc định M mọi mẫu. |
| label | String | R | public | Tên thông số đo. |
| valueText | String | R | public | Số thập phân chính xác dạng chuỗi; không MoneyVND; kiểm format/dải có nguồn. |
| unit | String | R | public | Ví dụ cm, phải nhất quán bảng đo. |

<a id="shape-sizeguide"></a>
### SizeGuide

Bảng đo giới hạn theo mẫu, không suy cross-product.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| rows | List&lt;Shape → [Measurement](#shape-measurement)&gt; | R | public | Các thông số phải có nguồn; không tự tạo tất cả size. |
| method | String | R | public | Phương pháp/ghi chú đo có nguồn. |
| creditRef | String | R | public | Nguồn và phiên bản số đo, giữ trace. |

<a id="shape-draftline"></a>
### DraftLine

Dòng giỏ/request chưa giữ tồn hoặc quota.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| lineId | String | R | internal | ID dòng duy nhất trong parent, không multikey unique thay validation. |
| skuId | Ref → [skus](#collection-skus) | R | internal | SKU thực bán; không phối màu/size từ hai SKU. |
| qty | Qty | R | internal | Số nguyên dương, kiểm lại tại commit. |

<a id="shape-pricesnapshot"></a>
### PriceSnapshot

Căn cứ giá chốt; chỉ thay bằng revision mới có consent.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| currency | Enum&lt;VND&gt; | R | internal | Core chỉ VND. |
| grossVnd | MoneyVND | R | internal | Tổng tiền hàng trước giảm. |
| productDiscountVnd | MoneyVND | R | internal | Giảm theo sản phẩm, không gộp với mã đơn. |
| couponDiscountVnd | MoneyVND | R | internal | Phần giảm mã đơn thực tế, không vượt basis/cap. |
| shippingFeeVnd | MoneyVND | R | internal | Phí giao đã được xác nhận. |
| otherFeeVnd | MoneyVND | R | internal | Phí khác đã có policy/consent; chưa biết không giả0. |
| payableVnd | MoneyVND | R | internal | gross − productDiscount − couponDiscount + shippingFee + otherFee; không âm. |
| policyIds | List&lt;Ref → [policies](#collection-policies)&gt; | R | internal | Các bản policy bất biến áp dụng, gồm rounding/basis/compatibility. |
| promotionIds | List&lt;Ref → [promotions](#collection-promotions)&gt; | R | internal | Chương trình thực tế áp dụng; core tối đa một order_coupon; không bật full stacking. |
| consentRef | String | R | internal | Bằng chứng đồng ý đúng tổng/bản. |
| decidedAt | Date | R | internal | Mốc quyết định có nguồn; quote khác confirmed snapshot. |

<a id="shape-orderline"></a>
### OrderLine

Snapshot dòng hàng, dòng cũ không purge khi SKU ngừng.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| lineId | String | R | internal | ID dòng ổn định trong order, dùng cùng orderId trong tham chiếu dòng. |
| skuId | Ref → [skus](#collection-skus) | R | internal | Tham chiếu SKU còn giữ lifecycle. |
| skuCode | String | R | internal | Copy mã tại chốt, không đổi theo catalogue. |
| productName | String | R | internal | Tên mẫu tại chốt. |
| sizeCode | String | R | internal | Snapshot size thực đã chọn. |
| colorCode | String | R | internal | Snapshot màu thực đã chọn. |
| qty | Qty | R | internal | Dương; trả/xuất/điều chỉnh không overwrite số gốc để giấu lịch sử. |
| unitPriceVnd | MoneyVND | R | internal | Đơn giá gốc mỗi đơn vị lúc chốt. |
| productDiscountVnd | MoneyVND | R | internal | Tổng giảm sản phẩm phân bổ của cả dòng. |
| couponDiscountVnd | MoneyVND | R | internal | Tổng giảm mã đơn phân bổ của cả dòng. |
| lineNetVnd | MoneyVND | R | internal | qty×unitPrice − hai giảm; không âm; tổng phân bổ khớp PriceSnapshot. |

<a id="shape-orderrevision"></a>
### OrderRevision

Snapshot gọn bất biến của từng bản thương mại đã consent.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| revision | Int64 | R | internal | Tăng và không trùng trong order. |
| lines | List&lt;Shape → [OrderLine](#shape-orderline)&gt; | R | internal | Không rỗng, lineId duy nhất trong revision. |
| address | Nullable Shape → [OrderAddress](#shape-orderaddress) | R | personal | Bắt buộc cho delivery; pickup/quầy có thể null theo hình thức nhận. |
| pricing | Shape → [PriceSnapshot](#shape-pricesnapshot) | R | internal | Đủ nguồn/rounding/consent trước commit. |
| reason | String | R | internal | Bản đầu hoặc lý do sửa được phép. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Intent tạo revision; không nhét lịch sử vô hạn. |

<a id="shape-approval"></a>
### Approval

Request/approve/execute tách bạch, deny/chờ nếu thiếu authority.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| requestedBy | Nullable Ref → [users](#collection-users) | R | internal | Account đề nghị khi có; Guest/System không user giả. |
| requesterContextRef | String | R | internal | Context đã xác minh của người đề nghị/nguồn; không tự grant bằng ID client. |
| approvedBy | Nullable Ref → [users](#collection-users) | R | internal | Có khi đã duyệt; không mặc nhiên Admin. |
| authorityRef | Nullable String | R | internal | Policy/hạn mức/ủy quyền có nguồn; chưa đủ giữ null. |
| decision | Enum&lt;pending,approved,rejected&gt; | R | internal | Không có proof/independent reviewer theo rule thì không approved. |
| reason | String | R | internal | Lý do đề nghị/quyết định. |
| decidedAt | Nullable Date | R | internal | Null khi chưa có kết luận. |

<a id="shape-policyrules"></a>
### PolicyRules

Điều kiện có kiểu cho khuyến mãi/trả hàng/quyền/mốc; trường áp dụng theo kind.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| eligibilityMode | Enum&lt;all_skus,selected_skus,not_applicable,unknown&gt; | R | internal | Chỉ all_skus rõ nghĩa mới cho tập eligibleSkuIds rỗng; unknown thì chờ. |
| discountMode | Enum&lt;fixed,rate,not_applicable,unknown&gt; | R | internal | Fixed/rate xác định field tiền/tỷ lệ nào cần có; không suy từ null. |
| quotaMode | Enum&lt;none,total,per_customer,both,not_applicable,unknown&gt; | R | internal | None là không giới hạn được quyết định, khác unknown; loại nào cần limit thì limit phải có. |
| eligibleSkuIds | List&lt;Ref → [skus](#collection-skus)&gt; | R | internal | Áp dụng promotion thì tập SKU có giới hạn; empty cần semantics explicit trong policy, không tự all. |
| minimumVnd | Nullable MoneyVND | R | internal | Ngưỡng basis nếu có policy, null không bằng0. |
| fixedDiscountVnd | Nullable MoneyVND | R | internal | Dùng khi giảm cố định; exclusive với rateBps. |
| rateBps | Nullable Int32 | R | internal | 0..10000, số nguyên;1000 =10%; exclusive với fixedDiscountVnd. |
| capVnd | Nullable MoneyVND | R | internal | Trần giảm theo rule; không tự cap vô hạn khi thiếu. |
| basisCode | Nullable String | R | internal | Mã basis đã định nghĩa; không dùng tổng gồm phí khi rule không cho. |
| compatibility | Enum&lt;allowed,forbidden,unknown&gt; | R | internal | unknown không áp tổ hợp. |
| totalUsageLimit | Nullable Int64 | R | internal | Giới hạn tổng nếu được chốt;null là chưa áp dụng/chưa rõ theo policy, không tự unlimited. |
| perCustomerLimit | Nullable Int64 | R | internal | Giới hạn theo danh tính đủ căn cứ; thiếu identity không giả GuestID. |
| identityPolicyRef | Nullable String | R | internal | Quy tắc eligibility/normalization có nguồn. |
| roundingPolicyRef | Nullable String | R | internal | Quy tắc làm tròn/phân bổ được duyệt cho ca áp dụng; thiếu thì chờ. |
| restorationPolicyRef | Nullable String | R | internal | Điều kiện trả lượt theo kết quả, không theo request hủy. |
| returnWindowDays | Nullable Int32 | R | internal | Chỉ có khi policy trả đã chốt; null không tự0 ngày hoặc miễn hạn. |
| parametersText | Nullable String | R | internal | Điều kiện còn lại viết rõ bằng văn bản phiên bản; không tự executable/freeform grant. |

<a id="shape-sourceidentity"></a>
### SourceIdentity

Tham chiếu đúng nguồn/lần phát sinh, không dedup chỉ theo tiền.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| sourceSystem | String | R | internal | Nguồn mock/nhập có authority, không lấy từ nhãn client để tự trusted. |
| eventType | String | R | internal | Loại sự kiện nguồn theo hợp đồng adapter. |
| eventRef | String | R | internal | ID lần phát sinh trong nguồn/loại. |
| effectRef | String | R | internal | Ref tác động gốc của nguồn (charge/refund/settlement/handoff); khác transport event ID, unknown thì chưa post. |
| sourcePayload | String | R | internal | Canonical allowlist dữ liệu mô phỏng đã che; so khác payload cùng ID thì conflict, không log secrets. |

<a id="shape-stockdocline"></a>
### StockDocLine

Một dòng chứng từ nhận/kiểm/đếm/đề nghị điều chỉnh.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| lineId | String | R | internal | ID duy nhất trong stockDocument. |
| skuId | Ref → [skus](#collection-skus) | R | internal | SKU của đúng hàng nhận/đếm. |
| expectedQty | Nullable Qty | R | internal | Có nguồn dự kiến; null khi không áp dụng. |
| receivedQty | Nullable Qty | R | internal | Thực nhận có nguồn; không tự bằng expected. |
| goodQty | Nullable Qty | R | internal | Đạt kiểm; không tự nhập Q trước kiểm. |
| quarantineQty | Nullable Qty | R | internal | Lỗi/chờ/cách ly ngoài Q. |
| countedQty | Nullable Qty | R | internal | Chỉ kiểm kê cùng mốc/định nghĩa; null nếu không đếm. |
| qAtCount | Nullable Qty | R | internal | Snapshot Q đối chiếu, không thời điểm khác. |
| comparisonVersion | Nullable Int64 | R | internal | Bản tồn khi đếm; áp adjustment cần xử lý drift. |
| deltaQ | Nullable SignedQty | R | internal | Chênh đề nghị/apply có duyệt, không direct-set. |
| inspectionRef | Nullable String | R | internal | Nguồn kiểm/định đoạt hàng; không ảnh minh họa thay nhận thực. |
| returnLineId | Nullable String | R | internal | Nếu receipt trả thì kiểm returnCaseId+lineId cùng order gốc. |

<a id="shape-returnline"></a>
### ReturnLine

Dòng trả gắn đúng dòng/revision đã bán.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| lineId | String | R | internal | ID dòng trong case. |
| orderLineId | String | R | internal | Tra trong orderId+orderRevision, không lineId trần. |
| skuId | Ref → [skus](#collection-skus) | R | internal | Khớp SKU snapshot dòng gốc. |
| requestedQty | Qty | R | internal | Dương, cộng các case/effect không vượt phần bán còn eligible. |
| receivedQty | Nullable Qty | R | internal | Null chưa biết; không mặc nhiên đã nhận. |
| disposition | Enum&lt;pending,saleable,quarantine,rejected&gt; | R | internal | saleable phải có receipt/inspection nguồn. |
| receiptId | Nullable Ref → [stockDocuments](#collection-stockdocuments) | R | internal | Chứng từ loại return_receipt, có dòng đúng case. |
| receiptLineId | Nullable String | R | internal | Bắt buộc cặp cùng receiptId khi có. |

<a id="shape-reconcileline"></a>
### ReconcileLine

Đối chiếu cụ thể không tự ghi tiền thành công.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| sourceEventId | Nullable Ref → [moneyEvents](#collection-moneyevents) | R | internal | Nguồn tiền nếu đã có, không ép event chưa có. |
| relatedPaymentId | Nullable Ref → [payments](#collection-payments) | R | internal | Khoản gốc xác định được thì ghi. |
| grossVnd | Nullable MoneyVND | R | internal | Tách gross; chưa biết không0. |
| feeVnd | Nullable MoneyVND | R | internal | Phí có nguồn, tách phần thu/hoàn. |
| netVnd | Nullable MoneyVND | R | internal | Đối chiếu350000−25000=325000, không gross+net. |
| result | Enum&lt;matched,mismatch,unknown&gt; | R | internal | Khác query lỗi; nguồn thiếu giữ unknown. |
| evidenceRef | String | R | internal | Chứng từ/bảng đối soát có nguồn/mốc. |

<a id="shape-change"></a>
### Change

Bản khác biệt audit đã lọc field, không lưu secret.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| fieldPath | String | R | internal | Đường dẫn trong allowlist của action. |
| beforeText | Nullable String | R | internal | Giá trị trước đã che theo field/purpose; không token/password. |
| afterText | Nullable String | R | internal | Giá trị sau đã che theo field/purpose; cho phép null khi không có. |

<a id="shape-stageevent"></a>
### StageEvent

Mốc đơn đã được chấp nhận, append-only trong order; nguồn chờ/mâu thuẫn giữ ở operations.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| state | Enum&lt;Pending,Confirmed,Processing,Shipping,Delivered,Completed,Cancelled,Returned&gt; | R | internal | Transition đủ guard nguồn, không chỉ newest timestamp. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Intent áp mốc. |
| policyId | Ref → [policies](#collection-policies) | R | internal | Quy tắc mốc của ca. |
| occurredAt | Nullable Date | R | internal | Giờ thực có nguồn, thiếu không dùng giờ nhập. |
| recordedAt | Date | R | internal | Giờ hệ thống biết/ghi mốc, dùng as-of. |
| sourceRef | String | R | internal | Nguồn có quyền, khác thời điểm hệ thống ghi. |

<a id="shape-commercialadjustment"></a>
### CommercialAdjustment

Điều chỉnh giá trị bán khác refund cash; append-only và kiểm ngân sách dòng gốc.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| adjustmentId | String | R | internal | ID trong order, duy nhất và semantic dedup theo operation+dòng+loại. |
| orderRevision | Int64 | R | internal | Revision đã ghi nhận bán, không bản live tùy ý. |
| orderLineId | String | R | internal | Dòng của revision gốc. |
| sourceEffectKey | String | R | internal | Key semantic nguồn/dòng/phần điều chỉnh do server xác minh; cùng nguồn không append lần hai dù operation ID khác. |
| qty | Nullable Qty | R | internal | Lượng đủ nguồn khi áp dụng; tổng phần đã điều chỉnh không vượt lượng gốc. |
| amountVnd | MoneyVND | R | internal | Giá trị giảm/hoàn lại điều chỉnh đã có nguồn, dương và không vượt net phân bổ còn lại. |
| direction | Enum&lt;reduce,reverse&gt; | R | internal | Reduce giảm giá trị bán; reverse phải trỏ adjustment bị đảo và không đảo trùng. |
| reversesId | Nullable String | R | internal | ID adjustment trong cùng order khi reverse. |
| operationId | Ref → [operations](#collection-operations) | R | internal | Cùng intent không thêm adjustment mới. |
| policyId | Ref → [policies](#collection-policies) | R | internal | Definition/recognition/rounding có nguồn. |
| sourceRef | String | R | internal | Nguồn hàng/điều chỉnh thương mại, không tự từ cash refund. |
| occurredAt | Nullable Date | R | internal | Mốc điều chỉnh thực, thiếu giữ null. |
| recordedAt | Date | R | internal | Mốc biết để báo cáo as-of không hồi viết. |

<a id="shape-policybinding"></a>
### PolicyBinding

Con trỏ rule hiện hành của shop, một key→một immutable version.

| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |
|---|---|---|---|---|
| policyKey | String | R | internal | Không trùng trong storeConfig; phải khớp policy.policyKey. |
| policyId | Ref → [policies](#collection-policies) | R | internal | Bản đã đủ guard áp dụng, không tự fallback policy đã ngừng. |

## Độ bao phủ và giới hạn

24 collection đề xuất +21 shape nhúng, 368 định nghĩa field (field chung chỉ đếm một lần; không tính thành chức năng/test). Mọi `Shape` và `Ref` được checker resolve; từng collection còn kế thừa8 field chung. Giới hạn array/text và ràng buộc liên field theo [Database Design](DATABASE_DESIGN.md); ví dụ/code nguồn không chứng minh schema validator hoặc MongoDB thực thi Passed.
