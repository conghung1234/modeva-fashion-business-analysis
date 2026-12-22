# MODEVA — API giao dịch core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-164 |
| Phần / quyết định | bước 06.06 / SIM-COM-1, bổ sung SIM-FND-1 |
| Trạng thái | Contract-Draft-Simulated; chưa code ứng dụng, API/DB/product tests Not Run |

[OpenAPI](api/openapi.yaml) là view từ hai generator foundation/commerce. API-001…055 giữ nguyên; API-056…110 bổ sung giao dịch; review gate thêm API-111/112 cho hai read DTO còn thiếu. [Registry/trace](API_TRACEABILITY.md), [12 quyết định](COMMERCE_DECISIONS.md), [review thiết kế](SYSTEM_DESIGN_REVIEW.md). Giữ core một shop, Next.js/Node/MongoDB; không thêm service hoặc workflow full ngoài scope.

## Hợp đồng chung

- Base `/api/v1`; JSON strict, unknown field/query bị từ chối. Money VND là chuỗi số nguyên, tính bằng số nguyên; input tối đa64KiB, tối đa20 SKU phân biệt/đơn và qty1…99/dòng. Duplicate SKU/lineId phải422, không âm thầm cộng. Delivery cần address; pickup không nhận address. Cash chỉ POS, không cho web/Guest/social delivery. Giá, lineId, policy/version và số tiền thực thu do server xác định.
- Dùng lại [foundation guide](API_DESIGN_GUIDE.md): session/CSRF/Origin/limits/errors/pagination20-max50. Guest cart cookie riêng24h chỉ cart/checkout đã sở hữu, order cookie24h chỉ đơn/case thuộc proof sau checkout; không query theo contact/ID là đủ quyền. Không trả raw proof trong body/URL/log. Cookie có Secure/HttpOnly/SameSite=Lax/Path=/; local dev dùng tên riêng. Bản hết hạn phải từ chối từ DB, không chỉ tin envelope.
- Mọi write commerce có `Idempotency-Key`; update tài nguyên có `If-Match: "vN"`. Reauthorize action/scope hiện tại trước replay; cùng key/canonical input trả intent cũ trước kiểm version stale. Đổi input cùng key409; key mới/version cũ412; thiếu version428. Target ETag theo `x-if-match-resource`, không lấy operation ETag thay order/refund ETag. Key scope do server suy từ actor/context+action+subject.
- 200 có DTO/action result xác định;202 là intent đã nhận hoặc chưa đủ kết quả, không là đã thu/giao/hoàn. Error dùng envelope foundation; unknown đã có intent trả202/tham chiếu, không biến thành “failed, thử mới”. GET không thực hiện nghiệp vụ, expiry hoặc source posting. `/commerce/operations/{id}` tra đúng kind/action/subject và quyền gốc, không union capabilities; foundation lookup vẫn chỉ các kind cũ.
- Một command có nhiều capability trong `allOf` cần đủ tất cả. Read có alternatives chỉ cho mode/field tương ứng; không hợp quyền. Scope rỗng deny; Admin kỹ thuật mặc định không có business C. Authority mô phỏng nằm trong hai decision JSON, phải cấp grant có scope/purpose/version trước thao tác. Adapter bearer server-only không phải role trên UI. Trong screen bridge, internal event là hỗ trợ cập nhật kết quả, không là API để browser gọi.

## Luồng và ranh giới ghi

| Luồng | Command/đọc kết quả | Transaction và căn cứ |
|---|---|---|
| Cart → quote | Create cart, replace lines/coupon, quote | Cart không giữ tồn/quota; quote5phút gắn context/version/actor, lấy catalogue/policy server; rejected/incompatible/identity_required chặn checkout đến khi bỏ mã hoặc chọn hợp lệ |
| Checkout | POST /checkouts, GET commerce operation/order | Consent đúng quote chưa hết hạn; nguyên tử link request–order Pending/revision, mọi R/usage/counter, operation/audit/fence; một dòng thiếu rollback toàn bộ. Checkout quote một lần, không tạo hai đơn bằng đổi key |
| Staff request | Intake/patch/handoff → request quotes → orders | Cho lưu request thiếu thông tin; conversion chỉ khi đủ SKU/contact/consent. Người nhận việc active và đủ quyền; giữ creator/history/outcome. Quote lấy lines/version của request, không cart Customer giả |
| POS | POS quotes → POS sales → order handoff | Quote pickup/cash; giá/discount server. Reserve + record cash mock một intent; xử lý T01/T02 có guard, chưa T12. Khi reserve/cash đã rõ mới nhận hàng vật lý T12; chưa rõ giữ cùng intent, không bán lại |
| Soạn/giao | Confirm/start-processing/pack/handoff | Pack chưa issue; T03 delivery hoặc T12 pickup chỉ physical source, cùng order/cancel/stock fence, Q−q/R−q một lần. May-have-left không tự nhả hoặc sửa đơn |
| Sửa đơn | Amendment quote → amendment hoặc routine note | Sales assigned chỉ note/contact evidence trước handoff. Commercial chỉ ManagerC với quote gắn order/revision/consent; trước recognition/handoff/may-left. Append revision/recheck R/quota/giá trong transaction, không sửa snapshot cũ; không sửa unitPrice trực tiếp |
| Hủy | Request → staff assess → lookup | Request khác quyết định. Đủ nguồn trước handoff mới T06/07/08, release R còn lại, Q giữ nguyên; nghĩa vụ tiền vẫn riêng. Adapter stop/lookup là xử lý nội bộ có nguồn của operation, không cấp cancel.stop_mock cho người dùng |
| Trả | Request/choice → assess → stock receipt/inspection | Eligibility/window/policy riêng physical receipt và disposition. Dùng API foundation nhận/kiểm trả, không nhận vật lý hai lần. Chỉ cả lượng đã giao quay về đủ eligibility mới Returned; partial giữ state cũ; choice replacement chỉ ghi nhu cầu |
| Hoàn | Request operation → staff proposal → approve → execute/lookup | Customer request chưa tạo Refund/P. Maker nội bộ giữ sourceRequestOperationId; approver khác personKey (khác account chưa đủ). Approve command nhận decision approved/rejected; rejected không execute. Approval chưa reserve. Execute recheck C−Rf−P và reserve P nguyên tử trước dispatch; chưa rõ giữ P |
| Báo cáo/audit | Scoped read + sources | Read snapshot/as-of/coverage không tác động tiền/kho; Admin security audit, Manager business audit đã mask; không secret/proof/raw inputSnapshot |

## Giá, nguồn tiền và kết quả không rõ

SIM-COM-02: phí delivery25.000đ/pickup0; một order coupon, không đi cùng product_discount. Basis eligible line net trước ship; minimum theo cùng basis. RateBps/10.000, half-up1VND, cap/clamp; phân bổ largest remainder với tie-break lineId. Fixed/rate phải đúng một giá trị; quotaMode phải có limit dương tương ứng, from<to. Empty eligibleSkuIds nghĩa mọi SKU active đủ scope. Không client sửa committedUses/holdsQuota. Hết hạn giữ là việc để operator xét với nguồn, không TTL xóa hoặc lý do tự nhả.

Ví dụ quote mô phỏng: hai áo250.000đ, mã giảm10% tối đa40.000đ → gross500.000, coupon40.000, ship25.000, total485.000; mỗi line phân bổ20.000. Request checkout chỉ `{ "quoteId": "000000000000000000000001", "consent": true }`, không nhận total/paid/role/customerId/holdQty do browser gửi. Quote mới khác giá/policy/version phải đồng ý lại.

Online mock persist payment/operation intent trước gọi adapter bên ngoài DB transaction. Browser chỉ chọn scenario cho intent thuộc scope; không xác nhận outcome/amount/source identity. `/internal/mock-events` nhận bearer đúng audience/sourceKind và scenarioEventRef/intent server đã biết; server tra fixture để lấy amount/currency/economic identity. Không ship bearer/fixture authority xuống browser. Cùng event khác payload409; nhiều event cho cùng economic effect chỉ posting một lần. Hai lần thu thật cùng số tiền vẫn là hai economic identities, không dedup bằng amount.

Source receipt confirmed khác internal posting. Refund confirmed-source nhưng posting unknown vẫn P; khi posting hoàn tất mới P→Rf một lần. Chỉ bằng chứng chắc chắn không có tác động mới release P, không theo timeout. Lookup giữ economic intent cũ; lookup key mới cũng không tạo intent hoàn mới. Late capture sau cancel giữ nghĩa vụ đối chiếu/hoàn, không hồi sinh đơn hoặc tự trừ tồn. Staff COD evidence là annotation cần đối chiếu nguồn tin cậy; không cho body gross tự trở thành capture/settlement.

SIM: C450.000−Rf100.000−P150.000=200.000 có thể hoàn; hai yêu cầu150.000 không cùng thắng. COD gross350.000−fee25.000=net325.000, không cộng gross+net. POS due250.000/tender300.000/change50.000, capture250.000. Cancel đã thu có thể dùng cancellation request làm source cho staff refund proposal với returnCaseId=null; không tạo case nhận trả vật lý giả. Nếu không có maker/checker độc lập, giữ chờ và lý do, không Admin bypass.

## DTO, lưu trữ và quyền theo trường

| Contract | Mongo source/mapping | Chặn lộ/giả quyền |
|---|---|---|
| Cart/Quote | carts; quote operations.kind=cart, inputSnapshot chuỗi JSON allowlist theo version; resultRef=quote:id | Quote context cart/request/order/pos, bound actor/scope và version; POS context dùng chính quote operation ID/version. Không tự tạo cart cho staff hoặc lấy cart cookie đọc đơn |
| OrderOwn/Work | orders.revisions/currentRevision/timeline, assignedTo; snapshot embedded | Customer/Guest chỉ own; Sales assigned; `/me/orders` chỉ ownership, `/ops/orders` mới work. Old revision không refresh theo master/profile |
| OrderPacking | orders + shipment label do server chọn, không pricing/payment DTO | Warehouse chỉ SKU/qty/nhãn được cấp; label cần lấy qua reference trong phạm vi, không đường dẫn public tùy ý; không thấy tiền/contact trên order DTO |
| ReturnOwn/Physical/Assessment | returnCases + stockDocuments refs | Kho chỉ physical fields, không amount/refund budget/eligibility authority; Customer không thấy approver/private notes; Manager đủ return.assess_eligibility C mới Assessment DTO có policyVersion/orderRevision/coverage và source refs allowlist |
| RefundStaff | refunds.Approval, payments C/Rf/P, moneyEvents, operations | Maker/checker personKey kiểm server, không client chọn; budget null nếu coverage thiếu; Sales assigned maker chỉ metadata đề nghị của mình, C/Rf/P/remaining=null vì không được cấp field (không suy source thiếu); Customer dùng own status, không staff DTO |
| Request/Dispute/Work | purchaseRequests và operations(kind purchase_request/delivery_dispute), assignedTo/evidenceRefs/resultRef | Request một ý định mua, không message count; chưa rõ không0. Dispute payload được mask, carrier claim và khách claim giữ song song |
| Promotion | promotions+policies+couponUsages+storeConfig | Config version mới, không reset usage. Restore chỉ cancel đủ nguồn chưa capture, không return/refund hoặc timeout |

Ngoài hai kind registry purchase_request/promotion, không thêm field/collection. `operations.inputSnapshot` vẫn String của dictionary; schema/version và bytes limit là trách nhiệm handler, không lưu password/proof/token. `resultRef` là chuỗi typed reference; quote/request/order/payment/returnCase/refund/promotion/dispute giải theo allowlist server, không URL/collection tùy ý. Atomic guard dùng storeConfig.version fence như Mongo design; immutable events chỉ append/correction. Bản thân contract chưa chứng minh transaction/authorization chạy đúng.

## Báo cáo core

`start/end/asOf/channel/definitionVersion` bắt buộc, UTC và khoảng[start,end), group ngày Asia/Ho_Chi_Minh. `stockAt` bắt buộc RPT-08, campaignId bắt buộc RPT-10; skuId/campaignId chỉ filter metric hỗ trợ, trường hợp không có nghĩa422. start<end, tối đa366ngày; asOf không trước dữ liệu cần dùng. Cursor gắn actor/scope/filter/asOf/definition, đổi filter phải đọc lại; không lộ nguồn ngoài scope qua drilldown. Filters được giữ trong query và cursor, không nhận số tổng client.

| Metric | Kiểu value | Grain / điều kiện |
|---|---|---|
| RPT-01/02 | money | Gross/Net theo recognition/adjustment events; net kỳ có thể âm, SignedMoneyVnd; không nhân order money theo lines |
| RPT-03 | count | Distinct order tạo trong cohort, không message/request count |
| RPT-04/05/09 | ratio | Numerator/denominator cùng scope/cohort, mẫu0=N/A/null; RPT09 chỉ known linked customer, không merge email/contact |
| RPT-06 | average_money | Tiền hàng sau giảm trước trả trên cohort bán / số order bán; giữ numerator/denominator, roundedVnd half-up1đ; mẫu0=N/A |
| RPT-07 | sku_quantities | Net qty theo SKU/adjustment, có thể âm trong kỳ; phân trang không mất tổng |
| RPT-08 | stock | Q/R/A/H/I cùng stockAt/asOf/coverage; Sales403 kể cả được report.view_drilldown C |
| RPT-10 | campaign | Số order dùng mã, giảm mã, net trước/sau điều chỉnh đã biết cho cohort và share; không ROI/incremental uplift giả |

Manager W theo shop; Sales C chỉ POS được giao, channel=pos, không nguyên shop hoặc raw kho; Admin C mặc định trống. SIM-COM-10 chọn recognition lần đầu Delivered có nguồn trên revision đã chốt, độc lập tiền; trả hàng tạo commercial adjustment theo case/line budget riêng cash refund event. Fixture báo cáo bước 05 giữ định nghĩa lịch sử có recognition event riêng, không trộn timestamp/definition với SIM-COM-1. Coverage incomplete/unknown có null, không ép0; mọi success no-store, hiển thị mốc/scope/definition rõ trên UI.

## Bàn giao

Targets mô phỏng/backup/restore tại SIM-COM-12, chưa benchmark hoặc backup thực. [System Design Review](SYSTEM_DESIGN_REVIEW.md) nối15loại sơ đồ,44Screen IDs và các điểm cần áp dụng khi code. Dừng sau bước 06.06; tiếp review lại bước 08.01 với contract mới và trace gaps thật, rồi mới phần code được giao. Không xóa tài liệu hoặc TC giả để đổi trạng thái gate.

## Refinement bước 08.01 — hai read DTO cần cho màn đã có

API-111 đọc chi tiết đối soát: gross/fee/net và nguồn/posting/mốc, coverage, asOf và cursor theo cùng scope; không cộng cả gross+net như hai khoản thu. Lấy từ các moneyEvents/operations.reconcileLines có nguồn; cùng settlement chỉ một economicRef, phí là thành phần không cộng lặp ở capture/settlement. Chưa có source không tự lấy staff annotation làm confirmed. Dòng quá50 được phân trang; nguồn đến sau asOf không rò vào snapshot cũ.

API-112 cho staff đúng phần việc đọc amount/reason của refund-request operation trước lập proposal; không expose raw inputSnapshot hoặc proof. Customer/Guest không gọi route ops, vẫn xem status riêng. Hai contract này bổ sung thiếu sót đọc của SCR-016/032/034/036, không thêm chức năng hoặc màn hình. DTO derived; không thêm field/collection/grant. Chưa có API runtime.
