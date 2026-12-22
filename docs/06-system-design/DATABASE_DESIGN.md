# MODEVA — Thiết kế dữ liệu MongoDB web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-099 |
| Phần / phiên bản | bước 06.02 / 0.1 |
| Ngày / trạng thái | 2026-12-20 / Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập; chưa chạy MongoDB, migration, seed, index hoặc query báo cáo** |

<a id="data-decision"></a>
## Phương án gọn và phạm vi

Dùng MongoDB + Node.js driver theo DEC-088, trong [một ứng dụng Next.js](SYSTEM_ARCHITECTURE.md). Thiết kế theo document đọc cùng nhau, không chuyển mỗi bảng gợi ý thành một collection. Nhúng dòng giỏ, dòng/revision đơn, snapshot nhận/giá, dòng trả và dòng chứng từ; tách tài khoản/phiên, SKU/tồn, allocation, sổ kho/tiền, ý định và policy phiên bản. Các collection là dữ liệu trong cùng một database, không dịch vụ triển khai riêng.

[Nguồn chỉnh sửa](mongo-data-model.json) sinh [Data Dictionary từng field](DATA_DICTIONARY.md), danh mục index, bridge46 khái niệm/32 thực thể gợi ý và coverage38 BRL bên dưới. [CRUD mức phân tích +refinement MongoDB](../04-requirements-specification/CRUD_MATRIX.md) giữ41 FR và bổ sung tác động collection/entry/query cho core. D1…D5 ở DFD là kho logic: D1 → users/sessions/customers/categories/products/skus/policies/promotions/couponUsages/storeConfig; D2 → carts/purchaseRequests/orders/operations; D3 → inventory/reservations/movements/stockDocuments/returnCases; D4 → payments/refunds/moneyEvents/shipments và phần operations liên quan; D5 → auditLogs. Một collection có thể phục vụ nhiều kho logic, không năm database.

Phạm vi31 core FR không đổi. Giữ toàn bộ full scope, nhưng chưa thiết kế vật lý field cho NCC/PO/wishlist/review/alert/export/full exchange/full stacking/conditional notification chưa được chọn. Mapping ghi rõ phần nhúng/đọc dẫn xuất/hoãn và lý do, không giả tính năng đã có. Chưa OpenAPI hoặc interaction diagrams bước 06.03, chưa UI/app trước gate8.

<a id="keys-and-relations"></a>
## Khóa, quan hệ và chuẩn hóa phù hợp MongoDB

- **PK:** `_id` BSON ObjectId bất biến từng document. `orderCode`, SKU code, coupon code hoặc số chứng từ là business key riêng; không suy quyền từ biết ID. Reference phải cùng BSON ObjectId, không trộn string24 hex với ObjectId khi lưu.
- **FK tương đương:** các `Ref<collection>` là tham chiếu do ứng dụng kiểm, không FK SQL/cascade MongoDB tự cưỡng chế. Trước ghi phải kiểm tồn tại/lifecycle/đúng quan hệ/scope; lúc critical commit dùng transaction/guard. Retire catalogue giữ các ref và snapshot cũ; không hard-delete đối tượng đã có giao dịch.
- **1:N:** product → SKU; order → payments/returnCases/allocations; payment → refunds/moneyEvents; SKU → movements. Document ở phía con giữ parentId. MongoDB không tự tạo join từ tên field.
- **0..1:** users ↔ customers có liên kết chứng minh qua customers.userId, partial unique chỉ khi ObjectId; khách ẩn danh không user/profile giả. Order → shipment core tối đa một, chưa split shipment. Request → order core tối đa một, unique orders.requestId.
- **Nhúng:** order có1..N revision đã consent, mỗi revision có1..N line và0..1 address tùy delivery/pickup. Ref dòng luôn là `(orderId, revision, lineId)`, không lineId trần. Return/receipt kiểm dòng thuộc đúng parent/SKU. Cùng array không trùng lineId/policyKey/role/assetKey do server kiểm.
- **Chuẩn hóa:** tên/SKU hiện hành tham chiếu master để sửa một nơi; snapshot tên/size/màu/đơn giá/giảm/địa chỉ được copy có chủ đích để giữ giao dịch. History kho/tiền tách collection vì lớn dần; A=q−r tính khi đọc, không thêm cột A dễ lệch.

MongoDB hỗ trợ nhúng hoặc tham chiếu tùy cách đọc/lifecycle; dữ liệu tăng không giới hạn là lý do tách reference. Không nhúng mọi payment/movement/event vào một order hoặc SKU. [Nguồn MongoDB data modeling](https://www.mongodb.com/docs/manual/data-modeling/best-practices/).

Unique index bảo vệ tổ hợp giữa document; partial index tránh các giá trị null của field optional đụng nhau. Unique multikey **không bảo đảm các entry trong cùng một array không trùng**; các key dòng trong parent phải được validate riêng. Index SKU là scalar `(productId,sizeCode,colorCode)` theo normalization policy được chốt, không tự casefold hoặc merge alias lịch sử. [Nguồn unique indexes](https://www.mongodb.com/docs/manual/core/index-unique/).

<a id="money-and-snapshots"></a>
## Tiền, snapshot và lịch sử nguồn

MoneyVND dùng **BSON long,1 đơn vị =1 VNĐ**, xử lý số nguyên chính xác/BigInt ở server và chuỗi số thập phân ở DTO dự kiến. Không dùng JS Number/double để tính tiền, không ép Long sang Number mất chính xác; kiểm tràn từng phép nhân/cộng/tổng và miền signed64-bit. Phần trăm dùng basis point nguyên0..10000, tính tử/mẫu nguyên và chỉ làm tròn/phân bổ theo policy có phiên bản; thiếu rounding/fees thì giữ chờ, không đoán. Đây là lựa chọn integer scale cho VND; MongoDB cũng có decimal, nhưng core chưa cần. [Nguồn monetary modeling](https://www.mongodb.com/docs/manual/tutorial/model-monetary-data/).

`orders.revisions[]` giữ dòng/giá/giảm/phí/nhận hàng/consent và refs policy bất biến. `currentRevision` chỉ bản đang dùng, không overwrite bản cũ. `recognitionRevision` +recognitionAt/policy/source cố định căn cứ bán; sửa catalogue/profile hoặc revision sau đó không hồi tính số bán cũ. `stageEvents[]` có cả occurredAt và recordedAt; nguồn đến muộn/không rõ giữ trace và việc chờ, không ghi giờ nhập thành giờ thực.

`commercialAdjustments[]` là điều chỉnh giá trị bán theo dòng gốc, có qty/amount/budget/reversal nguồn và mốc. Chúng **khác refund cash**; không ép có Payment giả để ghi giảm giá trị bán khi chưa thu tiền. SourceEffectKey đã xác minh duy nhất trong order chặn lặp một phần điều chỉnh dù đổi operation ID, ngoài việc kiểm tổng không vượt phần gốc. MoneyEvent tách `source_receipt` và `posting/correction`: báo cáo không cộng receipt +posting hai lần, không DISTINCT amount vì hai khoản thật cùng tiền vẫn là hai khoản. Unique nguồn delivery ID còn khác unique economicKey cho posting; cùng khoản gốc nhận qua event khác không được post lại. Mốc Delivered không tự thành capture/COD settled/revenue. Kỳ/as-of/coverage dựa record nguồn và definition, không dựa duy nhất state hiện tại. Chưa có query/report chạy từ DB.

Quy ước cash posting dự kiến: quầy tendered300k/change50k ghi capture250k; COD gross350k/fee25k/settled325k ghi cash in325k, fee25k là memo khi đã chọn net posting. Không đồng thời post gross350k và net325k vào cash; receipt nguồn/gross/phí vẫn giữ để đối chiếu. Đây là biểu diễn đề xuất theo fixture Phase5, không chuẩn kế toán/phí/thuế được phê duyệt. Shipment giữ orderRevision giao để đọc đúng snapshot; chứng từ nhận có sourceReceiptKey theo nguồn/lần nhận thực, không dùng riêng số hóa đơn NCC để gộp hai đợt hàng khác nhau.

<a id="transactions"></a>
## Transaction và guard cho shop core

MongoDB một document atomic, nhiều document cần transaction được deployment hỗ trợ; standalone không đáp ứng phần này. Dự kiến replica set phù hợp/Atlas, transaction ngắn cùng session, read concern snapshot/write concern majority khi triển khai kiểm tương thích. Snapshot isolation không tự thay guard khi nhiều lệnh đọc cùng budget rồi ghi các document khác nhau. [Điều kiện deployment](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/), [driver transactions/retry](https://www.mongodb.com/docs/drivers/node/current/crud/transactions/).

Để core một shop dễ kiểm đúng, `storeConfig` có đúng một document. Mọi critical mutation bên dưới, kể cả thay giá/policy/quyền hoặc thu phiên liên quan, **đọc rồi thực sự tăng version của cùng document trong transaction**. Đây là điểm tranh ghi bảo thủ: hai critical transaction không lặng lẽ đi qua snapshot cũ của policy/giá/quyền/budget; conflict phải retry cả use case và đọc/kiểm lại. Cart draft/query không chiếm giữ kho. Đây là trade-off giản lược cho demo một shop, có thể gây contention, chưa có tải/SLA đo; chỉ tách fence theo aggregate sau khi có test/nhu cầu hiệu năng. Điều kiện qty/budget/order version và unique keys vẫn được giữ, không dựa mỗi fence hoặc nút UI.

| Use case | Ghi trong transaction ngắn / điều kiện phải giữ |
|---|---|
| Cam kết web/POS | Kiểm session/capability/owner/field, proof Guest, giá/publication/policy, consent, mọi SKU/q−r và quota. Ghi storeConfig.version, order/revision, giữ kho/movement, usage/counter, request linkage, operation result và audit cùng nhau. Thiếu một SKU thì rollback toàn bộ, không giữ dở |
| Quota tổng/theo khách | Mỗi claim/restore ghi promotion.quotaRevision/committedUses; per-customer count các usage `holdsQuota=true` của identity đủ proof trong cùng transaction. Usage unique campaign/order. Đổi policy không reset counter; restore unknown giữ lượt, không xóa usage để cấp lại |
| Sửa/hủy/xuất | Kiểm order.version/currentRevision/nguồn giao dưới fence; allocation giữ=committed−released−issued, inventory q>=r>=0. Nhả trước xuất chỉ R giảm; xuất có nguồn giảm Q/R. Prepared/label/stop ACK hoặc may_have_left không đủ nhả. Amend append revision/consent và bù kho/quota có nguồn; không giữ allocation cũ lẫn mới sai lượng |
| Nhận/kiểm kho/trả | Kiểm document/line/source/inspection và cumulative qty/order; nhận vào H khi chưa đạt, kiểm đạt H→Q đúng phần; không vừa nhả allocation đã xuất vừa cộng Q. Intake và inspection dùng effectKey/operation riêng đúng lần phát sinh, không nhân vì retry |
| Chênh kiểm kê | So cùng thời điểm/định nghĩa/balance version; count → proposal → approve → apply; drift phải đối chiếu lại. Ghi delta có nguồn/authority vào stockMovements và projection, không direct-set q từ form |
| Nhận thực hiện hoàn | Recheck thẩm quyền/reviewer người thực/capture coverage và C−Rf−P trên payments. Tạo refund/bucket pending và tăng P cùng transaction. Cùng payment tranh ghi kể cả hai case khác ID; không chỉ query sum refunds rồi insert độc lập |
| Receipt/posting tiền | Intent trước side effect, gọi mock sau commit, lưu source receipt có unique identity. Source-confirmed/refund posting unknown vẫn nằm P; khi posting confirmed chuyển đúng một lần P→Rf. Failure/unknown không tự giải phóng P; cần proof không phát sinh effect. Correction tạo event mới, không sửa/xóa sổ |
| Thu muộn/tranh giao/báo cáo | Tiền muộn giữ nguồn/nghĩa vụ, không revive đơn/tự giành SKU/hoàn. Claim khác conclusion, giữ cả carrier/khách. Adjustment thương mại serialize cùng order guard, không vượt qty/net chưa điều chỉnh dù khác ID; read report không mutate nguồn |

`operations` unique `(scopeKey,kind,intentKey)` do server xác định; inputSnapshot canonical đủ phần liên quan để đối chiếu, không secret; PII tối thiểu có scope. Cùng key/payload tra kết quả cũ, key trùng payload khác trả conflict. Unknown commit tra operation/nguồn gốc; không chạy side effect mới với intent mới. Không HTTP/mock callback hoặc side effect ngoài DB trong transaction có thể retry; chạy lần lượt các write trong session theo driver. Không TTL-delete reservation, usage, pending refund hoặc ledger để “tự hết hạn”. Việc expiry phải là action có policy/nguồn và bù đúng trạng thái. Chưa worker/cron hoặc queue riêng.

StockMovement giữ cả lượng Q/R/H before-after và version ngay trong cùng transaction: after=before+delta,0<=R<=Q,H>=0. Không chỉ lưu version rồi trông chờ balance hiện tại còn giữ giá trị lịch sử; correction không sửa bản before/after đã ghi.

<a id="validation-and-access"></a>
## Validation, privacy và triển khai sau này

Schema contract là field/type/presence/enum ở JSON và từ điển: dùng BSON validation cho kiểu/key bắt buộc/range/discriminator phù hợp; server còn kiểm tham chiếu/ownership/arrays/tiền/quan hệ liên document. Chưa tạo `$jsonSchema` hoặc index thật; database validation không tự cấp quyền hoặc hiểu điều kiện nghiệp vụ. [Nguồn schema validation](https://www.mongodb.com/docs/manual/core/schema-validation/).

Field public chỉ đưa vào DTO allowlist khi đúng bản published/đủ nguồn, parent public không công khai toàn bộ field con (ví dụ media.rightsRef vẫn internal). Field secret không vào DTO/log/export; credential/session verifier giao thư viện auth được duy trì quản lý. Guest không account giả; role/auth scope theo ma trận6 role, Admin kỹ thuật không tự business approval. `personKey` chỉ khi có proof về người thực, hai account cùng người không reviewer độc lập; thiếu thì deny/chờ. Snapshot địa chỉ/contact/payload tối thiểu là personal, không public catalogue. Audit before/after theo allowlist đã che; ứng dụng không có action sửa/xóa ledger/audit. Quyền vận hành DB/retention/backup cần thiết kế và restore thử ở phần triển khai, không gọi append-only là chống được DBA sửa dữ liệu.

Khởi tạo sau gate8 mới tạo collection/validator/index, seed mô phỏng và kiểm compatibility Node/driver/Mongo; index build chỉ sau rà duplicate/null/normalization, không xóa dữ liệu để build thành công. Migrate schemaVersion từng bước có backup/rollback/đối chiếu, không rewrite policy/snapshot cũ. Chưa có SLA/TTL/retention/RPO/RTO được chọn thay NFR010/011/OQ-021/022.24 OQ và15 nhánh RTM thiếu BRL trực tiếp/11 FR giữ theo review rules; thiết kế có điều kiện chưa baseline.

<!-- data-design:start -->

## Danh mục collection / khóa / đường đọc

| Collection | Vai trò / vòng đời | Index bổ sung ngoài `_id` (đề xuất, chưa tạo) |
|---|---|---|
| [users](DATA_DICTIONARY.md#collection-users) | Tài khoản và grants hiện hành, không đại diện headcount. Current state/projection có version. | login_key_uq: loginKey:1 UNIQUE — Đăng nhập, uniqueness theo normalization policy. |
| [sessions](DATA_DICTIONARY.md#collection-sessions) | Phiên theo thư viện auth; raw session token không được lưu công khai. Current state/projection có version. | session_lookup_uq: lookupVerifier:1 UNIQUE — Tra phiên.<br/>session_owner: userId:1, revokedAt:1 — Tra/thu phiên theo scope; không TTL index xóa lịch sử tự động. |
| [customers](DATA_DICTIONARY.md#collection-customers) | Hồ sơ có căn cứ, không tạo profile cho khách ẩn danh để đẹp KPI. Current state/projection có version. | customer_user_uq: userId:1 UNIQUE; partial {"userId":{"$type":"objectId"}} — 1:0..1 khi đã liên kết. |
| [categories](DATA_DICTIONARY.md#collection-categories) | Danh mục đơn giản, taxonomy vẫn Proposed. Current state/projection có version. | category_slug_uq: slug:1 UNIQUE — Đường đọc danh mục. |
| [products](DATA_DICTIONARY.md#collection-products) | Mẫu sản phẩm, nhúng ảnh và bảng đo nhỏ theo mẫu. Current state/projection có version. | product_slug_uq: slug:1 UNIQUE — Trang mẫu.<br/>product_browse: state:1, categoryIds:1, _id:1 — Lọc/pagination core, một array trong index. |
| [skus](DATA_DICTIONARY.md#collection-skus) | Biến thể thực bán tách product để giữ nguồn tồn chung. Current state/projection có version. | sku_code_uq: code:1 UNIQUE — Mã SKU không trùng.<br/>sku_combination_uq: productId:1, sizeCode:1, colorCode:1 UNIQUE — Tổ hợp thực bán không trùng theo normalization policy. |
| [carts](DATA_DICTIONARY.md#collection-carts) | Giỏ nháp theo đúng chủ, không giữ tồn/quota. Current state/projection có version. | cart_account: userId:1, state:1 — Tra giỏ theo owner, nhiều giỏ xử lý policy không tự merge.<br/>cart_guest: guestContextKey:1, state:1 — Tra context server; không TTL cho stock hold. |
| [purchaseRequests](DATA_DICTIONARY.md#collection-purchaserequests) | Request web/quầy/social trước khi thành đơn. Current state/projection có version. | request_queue: outcome:1, assignedTo:1, recordedAt:1 — Hàng đợi vận hành. |
| [orders](DATA_DICTIONARY.md#collection-orders) | Aggregate thương mại: chọn revision bất biến, trạng thái riêng với tiền/giao. Current state/projection có version. | order_code_uq: orderCode:1 UNIQUE — Tra đơn theo scope.<br/>order_request_uq: requestId:1 UNIQUE — Core một request→0..1 đơn; retry không tạo đơn mới.<br/>order_owner: ownerUserId:1, recordedAt:-1, _id:-1 — Lịch sử own.<br/>order_queue: state:1, assignedTo:1, recordedAt:1 — Vận hành theo trạng thái/phân công. |
| [inventory](DATA_DICTIONARY.md#collection-inventory) | Một balance mỗi SKU tại shop duy nhất; projection có version. Current state/projection có version. | inventory_sku_uq: skuId:1 UNIQUE — Điểm tranh ghi serialize SKU. |
| [stockReservations](DATA_DICTIONARY.md#collection-stockreservations) | Phân bổ theo dòng/revision/ý định, không từ giỏ. Current state/projection có version. | reservation_allocation_uq: operationId:1, lineId:1, skuId:1 UNIQUE — Dedup đúng allocation, distinct allocation vẫn riêng.<br/>reservation_order: orderId:1, orderRevision:1, lineId:1 — Tra tác động dòng/order khi sửa-hủy/xuất. |
| [stockMovements](DATA_DICTIONARY.md#collection-stockmovements) | Sổ tác động kho append-only, không set tổng cho khớp. Append-only. | stock_effect_uq: operationId:1, skuId:1, effectKey:1 UNIQUE — Một tác động ngữ nghĩa một lần.<br/>stock_history: skuId:1, recordedAt:1, _id:1 — Đối chiếu stock ledger. |
| [policies](DATA_DICTIONARY.md#collection-policies) | Document phiên bản bất biến: nội dung và rule/definition được tham chiếu. Append-only. | policy_revision_uq: policyKey:1, revision:1 UNIQUE — Giữ mọi phiên bản được đơn tham chiếu. |
| [promotions](DATA_DICTIONARY.md#collection-promotions) | Một chương trình core, tối đa một mã; rule bất biến tách policies. Current state/projection có version. | coupon_code_uq: couponCode:1 UNIQUE; partial {"couponCode":{"$type":"string"}} — Null không đụng nhau cho product discount.<br/>promotion_active: kind:1, state:1 — Tra chương trình core. |
| [couponUsages](DATA_DICTIONARY.md#collection-couponusages) | Usage và khôi phục có nguồn; không quote. Current state/projection có version. | usage_order_uq: promotionId:1, orderId:1 UNIQUE — Không cấp hai usage cùng mã/đơn.<br/>usage_customer: promotionId:1, customerId:1, state:1 — Kiểm quota khách trong transaction đã serialize doc promotion. |
| [payments](DATA_DICTIONARY.md#collection-payments) | Một nghĩa vụ thu cụ thể có nguồn; nhiều payment được phép trên một đơn. Current state/projection có version. | payment_intent_uq: operationId:1 UNIQUE — Không tạo payment mới từ retry.<br/>payment_order: orderId:1, recordedAt:1 — Không unique orderId vì nhiều khoản thật có thể cùng tiền. |
| [refunds](DATA_DICTIONARY.md#collection-refunds) | Một yêu cầu/nghĩa vụ hoàn; separate request, approve, execute. Current state/projection có version. | refund_intent_uq: operationId:1 UNIQUE — Dedup thực hiện hoàn.<br/>refund_payment: paymentId:1, budgetBucket:1 — Đối chiếu budget, cùng transaction ghi payments. |
| [moneyEvents](DATA_DICTIONARY.md#collection-moneyevents) | Sổ receipt/posting/correction append-only; không cộng hai loại thành tiền gấp đôi. Append-only. | money_source_uq: source.sourceSystem:1, source.eventType:1, source.eventRef:1 UNIQUE — Receipt nguồn lặp không ghi lại; posting dùng sourceSystem nội bộ và eventRef semantic riêng.<br/>money_posting_uq: economicKey:1, effectType:1 UNIQUE; partial {"recordType":"posting"} — Một tác động nguồn không post hai lần dù transport ID/operation khác; partial chỉ posting.<br/>money_history: paymentId:1, recordedAt:1, _id:1 — Grain/coverage theo nguồn; không DISTINCT amount. |
| [shipments](DATA_DICTIONARY.md#collection-shipments) | Một hồ sơ giao/pickup core mỗi đơn, nhiều event giữ ở audit/operations. Current state/projection có version. | shipment_order_uq: orderId:1 UNIQUE — Giới hạn core một hồ sơ giao, không ngầm hứa split.<br/>shipment_ref_uq: reference:1 UNIQUE — Tra tham chiếu mock. |
| [returnCases](DATA_DICTIONARY.md#collection-returncases) | Hồ sơ trả core, giữ từ chối/lý do; đổi đầy đủ ngoài core. Current state/projection có version. | return_order: orderId:1, recordedAt:1 — Tra case cùng dòng, kiểm cumulative qty dưới lock order. |
| [stockDocuments](DATA_DICTIONARY.md#collection-stockdocuments) | Chứng từ nhận/kiểm kê/điều chỉnh theo loại; không sửa sổ đã apply. Current state/projection có version. | stock_doc_ref_uq: kind:1, reference:1 UNIQUE — Mã chứng từ nội bộ duy nhất theo loại.<br/>receipt_source_uq: kind:1, sourceReceiptKey:1 UNIQUE; partial {"sourceReceiptKey":{"$type":"string"}} — Một lần nhận thực không tạo hai chứng từ; partial loại key có mặt.<br/>stock_doc_queue: state:1, recordedAt:1 — Queue kho. |
| [operations](DATA_DICTIONARY.md#collection-operations) | Registry ý định/recovery/việc chờ, thay queue riêng cho core. Current state/projection có version. | operation_intent_uq: scopeKey:1, kind:1, intentKey:1 UNIQUE — Chống retry trùng trong đúng scope.<br/>operation_work: state:1, assignedTo:1, recordedAt:1 — Queue và phục hồi unknown. |
| [auditLogs](DATA_DICTIONARY.md#collection-auditlogs) | Dấu vết actor/action/subject/before-after/result append-only. Append-only. | audit_subject: subjectType:1, subjectKey:1, recordedAt:-1 — Tra audit có scope.<br/>audit_operation: operationId:1, recordedAt:1 — Đối chiếu action/effect. |
| [storeConfig](DATA_DICTIONARY.md#collection-storeconfig) | Một document cấu hình shop + điểm tranh ghi đơn giản cho critical use cases. Current state/projection có version. | store_code_uq: storeCode:1 UNIQUE — Đúng một cấu hình shop core. |

## Toàn bộ thực thể gợi ý Phase6

| Thực thể nguồn prompt | Xử lý trong MongoDB/core |
|---|---|
| Users | users |
| Roles | config6 role + users.grants[] |
| Permissions | access-policy.json canonical action + scope trong grant, không collection quyền tùy ý |
| Customers | customers |
| Addresses | customers.addresses[] / orders.revisions[].address |
| Categories | categories |
| Products | products |
| ProductVariants | skus |
| ProductImages | products.media[] (core-limited) |
| Sizes | skus.sizeCode + products.sizeGuide |
| Colors | skus.colorCode; không collection taxonomy chưa cần |
| Inventory | inventory |
| InventoryTransactions | stockMovements |
| Suppliers | Deferred FR-035; receipt giữ supplierEvidenceRef |
| PurchaseOrders | Deferred FR-035 |
| PurchaseOrderItems | Deferred cùng PurchaseOrder; không tạo field giả |
| Carts | carts |
| CartItems | carts.lines[] |
| Orders | orders |
| OrderItems | orders.revisions[].lines[] |
| Payments | payments + moneyEvents |
| Shipments | shipments |
| Promotions | promotions + policies |
| Coupons | promotions.couponCode, core một code/campaign |
| CouponUsages | couponUsages |
| ReturnRequests | returnCases |
| ReturnItems | returnCases.lines[] |
| Refunds | refunds |
| Reviews | Deferred FR-038 |
| Wishlists | Deferred FR-034 |
| Notifications | Conditional FR-039 |
| AuditLogs | auditLogs |

## Bridge46 khái niệm phân tích

| Khái niệm nguồn | Mức | Lưu / suy ra | Lý do |
|---|---|---|---|
| Category | core | categories | Danh mục có lifecycle, parent Proposed. |
| Product | core | products | Mẫu; ảnh/bảng đo đơn giản nhúng. |
| SKU | core | skus | ProductVariants tách vì tồn/giá theo biến thể. |
| MediaAsset | core-limited | products.media[] | Ảnh core; full media lifecycle FR-033 deferred. |
| SizeGuide | core | products.sizeGuide | Nhúng đúng mẫu, đo có nguồn. |
| Collection | deferred | — | Full media/collection; không giả đã có collection quản trị. |
| UserAccount | core | users + sessions | Tách session để thu hiệu lực server. |
| RoleGrant | core | users.grants[] + auditLogs | Bản hiện hành bounded; lịch sử audit. |
| CustomerProfile | core | customers | Không unique contact/khách ẩn danh không profile giả. |
| AddressSnapshot | core | orders.revisions[].address; customers.addresses[] (hiện hành) | Copy có consent, không reference địa chỉ live. |
| PurchaseRequest | core | purchaseRequests | Nguồn trước đơn và outcome. |
| WorkItem | core | operations | State/assignee/nextAction là việc chờ, không authority. |
| Cart | core | carts.lines[] | Giỏ riêng context, không giữ kho. |
| Order | core | orders | State và revision snapshot. |
| OrderLine | core | orders.revisions[].lines[] | Giữ lineId trong order+revision. |
| PriceDecision | core | orders.revisions[].pricing; quote tính từ dữ liệu hiện hành | Quote không cam kết, confirmed snapshot giữ căn cứ. |
| Promotion | core | promotions + policies | Stable campaign/counter; immutable rule version. |
| Coupon | core | promotions.couponCode | Core tối đa một code mỗi campaign; code khác tạo campaign khác, không đổi quota cùng chiến dịch bằng clone. |
| VoucherUsage | core | couponUsages | Claim/restore theo nguồn, serialize promotion. |
| StockReservation | core | stockReservations | Đúng allocation/order revision, không TTL delete. |
| StockBalance | core | inventory | A=q−r tính khi đọc, không lưu A drift. |
| StockMovement | core | stockMovements | Append-only; correction mới. |
| Receipt | core | stockDocuments (receipt/return_receipt) | Nguồn nhận vật lý tách kiểm và apply. |
| ReceiptLine | core | stockDocuments.lines[] | Dòng tách expected/received/good/quarantine. |
| StockCount | core | stockDocuments (count) | Cùng mốc/định nghĩa, bản đối chiếu. |
| Adjustment | core | stockDocuments (adjustment) + operations | Proposal/approve/apply tách bạch. |
| Payment | core | payments | Một nghĩa vụ/khoản thật, không unique orderId. |
| MoneyEvent | core | moneyEvents | Source receipt khác posting. |
| Refund | core | refunds | Budget bucket/approval/source/internal tách. |
| Reconciliation | core | operations.reconcileLines[] | Chứng từ/source/unknown và việc chờ. |
| Shipment | core | shipments + operations.evidenceRefs[] | Snapshot hiện hành; nguồn mâu thuẫn/handoff có trace. |
| Cancellation | core | operations (cancel_order) | Handoff assessment/stop result riêng order state. |
| ReturnCase | core | returnCases | Giữ cả rejected. |
| ReturnLine | core | returnCases.lines[] | Order revision + line có kiểm qty cộng dồn. |
| Exchange | deferred | — | FR-021 full exchange deferred; core chỉ ghi requestedResolution và consent, không giả giữ SKU thay. |
| DeliveryDispute | core | operations (delivery_dispute) | Giữ claim + nguồn carrier, kết luận đủ authority. |
| Supplier | deferred | — | FR-035 master NCC/PO ngoài core; receipt giữ supplierEvidenceRef tay. |
| PurchaseOrder | deferred | — | FR-035; không tạo PO giả cho core receipt. |
| StockAlert | deferred | — | FR-036 alert ngoài core; đọc tồn không coi đã có alert engine. |
| Wishlist | deferred | — | FR-034, giữ nguồn yêu cầu. |
| Review | deferred | — | FR-038, giữ nguồn yêu cầu. |
| Notification | conditional | — | FR-039 conditional, chưa chọn channel/provider. |
| Report | core-derived | policies (report) + truy vấn nguồn có scope | Không collection report totals; kết quả phải có grain/filter/kỳ/as-of/coverage. |
| Export | deferred | — | FR-040; quyền tải khác đọc, không file public tự có. |
| Audit | core | auditLogs | Append-only, lọc field. |
| Policy | core | policies + storeConfig.policyBindings[] | Immutable version để giữ snapshot/history. |

## Rà BRL canonical theo thiết kế

Đây là coverage thiết kế, không nối thêm BRL vào RTM để che gap hoặc tuyên bố policy đã Approved. Rule ngoài core được bảo toàn/đánh dấu hoãn, chưa triển khai chỉ vì có field liên quan.

| BRL | Thành phần / dữ liệu | Guard / giới hạn |
|---|---|---|
| BRL-001, BRL-002, BRL-003, BRL-004, BRL-005, BRL-006, BRL-022, BRL-029 | users/sessions/customers/carts + Approval + operations/auditLogs | Registration chỉ Customer; không merge contact/giỏ tự động; server scope/authVersion/personKey proof, thiếu authority thì deny/chờ. |
| BRL-007, BRL-008, BRL-009, BRL-010, BRL-011, BRL-013, BRL-038 | products/skus/policies/carts + OrderRevision/Media/SizeGuide | Publish có nguồn, snapshot immutable, quote không giữ; SKU code/tổ hợp unique + server kiểm array; full media/collection còn deferred. |
| BRL-012, BRL-016, BRL-017, BRL-023, BRL-024, BRL-025, BRL-031, BRL-032 | inventory/stockReservations/stockMovements/stockDocuments + orders/operations | q>=r, A=q−r; commit multi-SKU/quota/order atomic; common guard order version cho hủy/xuất; ledger dedup/effect key. |
| BRL-014, BRL-015, BRL-033 | promotions/policies/couponUsages + OrderRevision.pricing | Một mã core; compatibility unknown chờ; mọi quota claim/restore ghi cùng doc promotion; full stacking deferred không bật bằng field. |
| BRL-018, BRL-019, BRL-020, BRL-021, BRL-028, BRL-030, BRL-034 | payments/refunds/moneyEvents/shipments/operations | ID nguồn + semantic budget/effect guard; source/internal khác, C−Rf−P, source-confirmed/posting unknown vẫn giữ P; late capture không revive. |
| BRL-026, BRL-027, BRL-037 | returnCases/stockDocuments/operations + refunds | Nguồn qty/nhận/kiểm/decision tách; reject giữ lý do; full exchange deferred; claim không tự refund/restock. |
| BRL-035, BRL-036 | policies(report) + nguồn có scope; không stored total/export core | Grain/kỳ/as-of/coverage; posted/source không cộng hai lần; export outside core giữ điều kiện quyền và an toàn file. |
| BRL-039 | purchaseRequests + orders.requestId + operations/auditLogs | Một ý định/nguồn; incomplete vẫn pending; request–order link nguyên tử; assignment/creator/outcome/mốc giữ lịch sử, không merge contact. |

## Giới hạn kỹ thuật đề xuất cho demo

Document ứng dụng tối đa1048576 byte đề xuất, nhỏ hơn trần BSON; mặc định array tối đa100 mục/string2000 ký tự. Đây là guard kỹ thuật Proposed, không dữ liệu khảo sát hoặc policy thương mại được duyệt. Không cắt bỏ lịch sử khi chạm giới hạn: từ chối thay đổi với việc cần xử lý/thiết kế lưu trữ mở rộng; không báo success giả.

| Override | Tối đa |
|---|---|
| customers.addresses | 10 |
| users.grants | 5 |
| products.media | 12 |
| products.sizeGuide.rows | 200 |
| orders.revisions | 20 |
| orders.stageEvents | 100 |
| orders.commercialAdjustments | 100 |
| policies.rules.eligibleSkuIds | 500 |
| policies.contentText | 32000 |
| policies.rules.parametersText | 16000 |
| operations.inputSnapshot | 32000 |
| moneyEvents.source.sourcePayload | 16000 |

<!-- data-design:end -->

## Cách sửa và kiểm

Sửa [mongo-data-model.json](mongo-data-model.json), chạy `python -X utf8 scripts/data_design_pipeline.py --write` rồi `--check`. Phần field dictionary và vùng marker phía trên sinh từ nguồn; phần diễn giải ngoài marker viết trực tiếp. CRUD appendix dùng cùng nguồn qua `scripts/specification_pipeline.py --document crud --write/--check`. Kiểm chỉ là kiểu/refs/index path/coverage/CRUD bất biến/source-view, không test MongoDB.

## ERD và Class Diagram

| Góc nhìn | Hình / nguồn |
|---|---|
| Danh tính/danh mục/policy | [SVG](../../diagrams/erd/identity-catalogue.svg) · [PNG](../../diagrams/erd/identity-catalogue.png) |
| Giỏ/đơn/quota | [SVG](../../diagrams/erd/orders.svg) · [PNG](../../diagrams/erd/orders.png) |
| Kho/allocation/chứng từ | [SVG](../../diagrams/erd/inventory.svg) · [PNG](../../diagrams/erd/inventory.png) |
| Tiền/giao/trả/audit | [SVG](../../diagrams/erd/money-returns.svg) · [PNG](../../diagrams/erd/money-returns.png) |
| Class Diagram core | [SVG](../../diagrams/uml/classes.svg) · [PNG](../../diagrams/uml/classes.png) · [PlantUML](../../diagrams/uml/classes.puml) |
| Source/layout/register | [JSON](../../diagrams/erd/data-views.json) · [hướng dẫn và mọi Ref path](../../diagrams/erd/README.md) |

ERD4 view cùng mô hình, phủ24 collection; hình chọn liên kết chính, register tự liệt kê cả các Ref path nhúng/self-reference. Class Diagram12 lớp tiêu biểu phân biệt service/aggregate/entity/value object, association và composition/multiplicity, method chỉ là hợp đồng dự kiến. Phần Size/Color/OrderLine nhúng không bị biến thành collection chỉ để vẽ bảng. Không đổi mẫu Use Case/Activity/Sequence, chưa bước 06.03.

Sửa layout/class contract trong JSON rồi chạy `python -X utf8 scripts/render_data_design.py --write` / `--check`; field hiển thị lấy từ schema source để không gõ hai bản khác nhau. SVG/PNG vẽ trực tiếp qua Canvas của repo, không claim đã chạy engine Mermaid/PlantUML. Đây là nguồn/sơ đồ thiết kế, không code ứng dụng.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

CR-001 review: profiles.addresses đọc qua own projection, quote/đơn lưu bản sao giá trị theo các field hiện có. Không addressKey/profile pointer mới trên order, không schema/index/migration;24collections/368fields và dữ liệu demo cũ giữ nguyên.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
