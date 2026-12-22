# MODEVA — API foundation core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-161 |
| Phần / trạng thái | bước 06.05 / Contract-Draft-Simulated / SIM-FND-1 |
| Implementation / product test | Not Started / Not Run |

[OpenAPI 3.1.1](api/openapi.yaml) · [Quyết định mô phỏng](FOUNDATION_DECISIONS.md) · [API register/trace](API_TRACEABILITY.md) · [MongoDB](DATABASE_DESIGN.md).

Đây là contract thiết kế, chưa có endpoint chạy hoặc kết nối MongoDB. Chỉ foundation: auth/account/profile/address, quyền, catalogue/SKU/media core, tìm kiếm, đọc tồn và chứng từ nhập/kiểm/điều chỉnh/nhận trả vật lý. Đơn/giỏ/checkout/payment/refund/promotion/reporting và review tích hợp thuộc bước 06.06. NCC/PO, upload/media manager, wishlist/review/export/dashboard/full exchange/notification không được mở từ prompt đầy đủ.

## Giao thức chung

- Base `/api/v1`, URL tương đối; không URL deploy giả. HTTPS khi deploy. JSON UTF-8; unknown body/query fields, duplicate JSON keys, filter dạng object/operator Mongo, sai kiểu hoặc media type phải bị từ chối trước truy vấn. Không nhận field path/sort expression/pipeline từ client.
- Body tối đa 64 KiB, auth 16 KiB. Chỉ allowlist trường từ request schema; tuyệt đối không bind nguyên payload vào document. Có cả server validation và phản hồi field lỗi dễ hiểu; giới hạn là lựa chọn demo SIM-FND-1.
- ID 24hex lowercase, version decimal string; tiền VNĐ decimal string0…999999999999, parse BigInt/BSONlong và không float. Qty nguyên0…1.000.000; quantity tác động phải dương, adjustment delta khác0. Giá catalogue chỉ thay hiện hành; không sửa snapshot đơn.
- Text NFC/trim theo field; mật khẩu không normalize/truncate. Size M là hợp lệ, size/color1…20 uppercase; SKU code3…40 bất biến. Measurement là `valueText` decimal string và `unit=cm`, không money hoặc số đo chung cho mọi mẫu.
- Timestamps RFC3339 UTC; display Asia/Ho_Chi_Minh. `occurredAt=null` khi nguồn chưa rõ, không giả bằng `recordedAt`. Sorting ổn định có tie-break ID; list dùng cursor, default20/max50. Cursor gắn filter/scope, không ownership proof hoặc snapshot. Đổi filter/scope thì cursor400; query key lặp/array ngoài allowlist bị400, minPrice lớn hơnmaxPrice bị422; query lỗi503 khác items rỗng200. Search literal, không regex do client cấp.
- Response `{data,meta:{requestId,evidenceType:simulated}}`; list `data.items/nextCursor`, không full-store total ngoài scope. Errors `{error:{code,message,requestId,fields?}}`; không stack/secret/credential hoặc thông tin giúp dò object. Private responses no-store, public cũng no-store cho core để tránh trộn availability cũ với cam kết.

## Auth / identity / CSRF

SIM-FND-01…04 là quyết định cho demo, không xác minh email/người thật. Register chỉ Customer/profile mới, generic202 kể cả loginKey đã tồn tại, không tự login hoặc merge. Account đăng ký không thành staff. Login generic401 cho sai/không có/locked account; generic429 theo bucket áp dụng cả loginKey chưa có. Chính sách dài password15…128 codepoints và blocklist local có nguồn; chưa email/reset-password/OTP/MFA service.

Chọn `iron-session` cho cookie envelope và `argon2` cho hash/verify, dùng API/defaults thư viện, không thuật toán tự viết. Thư viện và Node cần khóa phiên bản tương thích tại phần triển khai; native binary/deploy compatibility chưa thử. Cookie chứa sessionRef opaque; sessions.lookupVerifier lưu ref bên trong envelope, không raw bearer cookie. Mỗi request cần kiểm row session, expiry/revoked, user active/authVersion; không tin role trong cookie. Login session tuyệt đối8h, không rolling. Logout thu phiên ở DB trước xóa cookie; retry/missing cookie204 không ảnh hưởng phiên người khác, không suy Guest có quyền logout user.

Unsafe JSON requests cần `Origin` khớp allowlist server và `X-Modeva-Intent:web`, từ chối cross-site Fetch Metadata; không wildcard CORS. Đây là kiểm CSRF theo browser API, không chứng minh identity. SameSite=Lax chỉ thêm lớp bảo vệ. Production cookie `__Host-modeva_session`, Secure/HttpOnly/Path=/, khôngDomain; local HTTP dùng tên dev riêng. Không gửi cookie/sessionRef/proof trong URL hoặc JSON response. Guest cookie riêng24h chỉ thiết kế cho bước 06.06, không được dùng thay Customer session ở `/me`.

Throttle bền vững dùng auditLogs index có sẵn `(subjectType,subjectKey,recordedAt)`: opaque bucket theo IP/loginKey, không log email/IP/password thô. Count window và append attempt trong transaction có storeConfig fence; không dùng RAM theo instance. Login30/IP/15phút và10/loginKey/15phút; registration10/IP/giờ. Auth audit7ngày; không áp retention này lên ledger/audit nghiệp vụ. Chi tiết nguồn/khôi phục cấu hình ở SIM-FND-03, chưa benchmark hoặc runtime test.

## Quyền và field scope

Canonical [access-policy](../04-requirements-specification/access-policy.json) giữ nguyên6role/P/T/W/O/C/D. Một operation liệt kê nhiều capability không có nghĩa actor được hợp tất cả quyền. Server chọn nhánh theo nguồn action/kind, kiểm grant active, capability subset, scope, object/assignment, field, authority/version tại thời điểm ghi. Scope rỗng=deny. Body role/authorityRef hoặc biết ID không tự tạo grant. Sai object404, sai action/CSRF403; chưa session401.

| Nhánh | Guard bắt buộc / DTO |
|---|---|
| Public catalogue | Chỉ published và active SKU của published product. Không draft, rawQ/R/H/I/reservation, rightsRef nội bộ hoặc PII. Availability unknown khác out_of_stock. Xem không reserve/quota |
| Own profile/address | Resolve customers.userId từ session, không nhận ownerId. Đổi contact không đổi loginKey hoặc verified identity; address mới không sửa snapshot cũ. Địa chỉ tối đa10, key duy nhất, tối đa1default; own form không cần nhập lý do kỹ thuật, server ghi own_profile_update/own_addresses_update |
| Staff contact theo việc | Sales/ORD chỉ profile cần cho request/đơn đang assigned và fields phục vụ việc; Manager scope shop đúng purpose; Admin technical mặc định không businessC. Không auto-link/merge bằng contact |
| Catalogue | Kho/Manager chưa đủ masterC chỉ CatalogueIdentity, không giá/rights/source nhạy cảm. MasterC mới có CatalogueMaster và mutation. Proposal ghi operation, không đổi master/giá/tồn |
| Staff / grants | AdminT đúng identity/security; Manager phải có delegationC theo ref. Không grant Guest, không cấp capability cóD, không tự đổi quyền/người cùng personKey hoặc scope rỗng. Active staff cần credential+identity evidence đã bootstrap; create mới locked/no grant |
| Tồn kho | Sales chỉ assigned availability, không balance/movements. Kho/Manager thấy Q/R/A/H/I và sổ đúng scope. AdminC mặc định deny nếu chưa business authority. Không PATCH balance hoặc append/edit ledger trực tiếp |
| Receipt / return_receipt | Read receipt qua purchase.read_receipts; return thêm case scope/return.read_scope. Count source có receipt.record_count, return thêm return.inspect_goods. Apply/qualify cần receipt.accept_qualifiedC; Kho chỉ lô thường đúng source/qty, ngoại lệ giữ chờ |
| Count / adjustment | Count qua inventory.record_count; đề nghị qua adjust_request; duyệt qua adjust_approveC; apply qua adjust_applyC. Requester/approver phải khác personKey có evidence; executor chỉ áp quyết định còn hiệu lực. Hai account owner không independent |
| Lookup operation | Chỉ kind profile/grant/catalogue/stock_document/stock_apply, actor gốc hoặc người nhận được giao có purpose, đồng thời tái kiểm capability/action gốc. Không union quyền trong x-capabilities, không đọc inputSnapshot/PII hoặc operation tiền. `/ops` không tự là cơ chế phân quyền |

GET stock-documents list phải chỉ định `kind`; server chỉ truy vấn kind có quyền, không đọc cả bộ rồi lọc client. Detail resolve kind từ document trước khi chọn guard. `record-count` chọn ReceiptCount hoặc InventoryCount đúng kind; schema hợp lệ chưa đủ để đổi receipt thành count. `accept-receipt` không áp cho count/adjustment; `approve/apply-adjustment` không áp cho receipt. Không sửa state enum bằng payload generic.

## Version / idempotency / transaction

Mỗi mutation ngoài auth có Idempotency-Key8…100 ASCII, scope do server xác định. Update/action trên object có If-Match từ ETag nguồn. Mới key/cũ version412, thiếu If-Match428, trùng key/khác normalized input409. Header `If-Match:"vN"` ở HTTP nghĩa giá trị ETag có dấu ngoặc kép. `createSku` dùng version product cha; cập nhật profile/addresses dùng customer version. Publish policy dùng bindingVersion của storeConfig từ protected publication list, không dùng version immutable policy.

Thứ tự: kiểm session/CSRF và quyền hiện hành → tra registry cùng scope/kind/key → so canonical allowlist body/action/target/If-Match → replay kết quả cũ nếu cùng input; chỉ lệnh mới kiểm precondition và ghi. Vì vậy replay hợp lệ có thể trả kết quả cũ sau khi resource tăng version; đổi If-Match với cùng key là input khác409. Không lưu password/rawcookie/CSRF/proof trong inputSnapshot.

Critical transaction cùng session ghi storeConfig.version, object/stock/quota liên quan, registry/journal/audit. Đọc lại user/grant/policy trong fence, không chỉ dùng quyền lúc mở form. Profile dùng kind `profile`; tạo/ghi/duyệt chứng từ `stock_document`; áp kho `stock_apply`; catalogue/grant dùng kind có sẵn. Registry thêm2enum, không thêmcollection/field. Chỉ handler đã xác thực ghi stock movements, mọi public stock.append/direct_set vẫnD.

Mutation thường trả resource hoặc OperationView. State requested/needs_review không là business applied; operation.succeeded chỉ nghĩa action gốc đã xong, tạo draft thành công chưa là nhập kho. Outcome unknown202 giữ cùngoperation; lookup kiểm lại quyền. Không retry side effect với key mới. Register dedup bằng loginKey unique, không registry chứa password; retry có thể vẫn generic202. Logout own idempotent204. Không cam kết exactly-once giữa DB và tiền/giao thật.

## Kiểm dữ liệu nghiệp vụ kho / catalogue

- Expected/physical/qualified là ba nguồn khác nhau; expectedQty=null được giữ draft, chưa đủ ordinary-accept authority thìneeds_review, không copy thành0. Nhận quantity vào document chưa là applied inventory; cần xem appliedOperationId. Accept kiểm good+quarantine=received và cumulative source receipt không vượt phần chưa nhận; retry giữ nguyên, đợt mới sourceReceiptKey khác. Nhận chưa kiểm có thể đưa toàn bộ vàoH, qualify-held là effect riêngH→Q.
- Return receipt gắn case/dòng/SKU/order revision và lượng chưa nhận; physical receipt không quyết định eligibility/refund. Không nhảR đã xuất. Nhu cầu đổi đầy đủ hoặc tiền thuộc bước 06.06, không scope của các route kho.
- CountCreate chụp book/version/mốc ở server; input countedQty là quan sát, không cho client đặt qAtCount. So cùng mốc; movement bridge đã biết mới xét drift. Ví dụ T0Q10/count9, movement+2→T1book12, projection11/delta−1. Thiếu bridge409, không9−12=−3. Apply phải Q+delta≥R, đúng decision/version, không force-set.
- Dòng trùng lineId/SKU, ref sai loại/đối tượng, qty0 cho effect, thiếu physical evidence, future/inconsistent event source, over-receive, self-approval hoặc policy không đủ phải reject/hold trước journal. Ghi note/đề nghị không tạo applied state để bật bước sau.
- ProductCreate draft, SKU chỉ tổ hợp thực bán, unique code/composite được kiểm lúc ghi. SKU mới chưa lịch sử được server khởi tạo ledgerQ/R/H/I0, không tạo lượng bán dương từ giá/form; physical source receipt mới làm tăng lượng. Migration/record có lịch sử mà baseline chưa rõ vẫn availabilityunknown, chờ đối chiếu opening có nguồn. Retire không cascade/delete nghĩa vụ/lịch sử.
- Media chỉ chọn registry key córights/alt/credit; server resolve path/không nhận remoteURL/path tùy ý. Bảng đo đúngmẫu/size, tối đa20size và10thôngsố/size (200rows), cặp(sizeCode,label) duy nhất; valueText1…300cm tối đa2số lẻ, unitcm; public chỉ bản được công bố. Policy text chỉ nội dung storefront có sourceRef, không tự chọn window/phí/recognition hoặc sửa policy của đơn cũ.

## Trace và kiểm contract

API IDs ở x-api-id/register là thật trong bộ thiết kế, implementation Not Started. api-trace.json chỉ nối FR+UC+US chứa AC được chỉ rõ; mỗi link là hỗ trợ một phần contract, không toàn bộ story/AC Passed. Cột API RTM được bổ sung theo exact path, các nhóm bước 06.06 vẫn Planned. 15BRL-gap paths và13coreScreen-gap paths không bị che bởi API mới.

Schema/fixtures có kiểm bằng openapi-spec-validator và JSON Schema từ bộ công cụ tạm, không application dependencies. Re-run bằng scripts/check_foundation_api.py; versions ở api/validation-requirements.txt. Kiểm gồm spec/ref/schema/examples, ID/trace/canonical capabilities/collections, no forbidden fields và các fixture mô phỏng về retry/guards/qty. Đây là kiểm thiết kế, chưa HTTP requests, server authz, race, DB transaction hoặc integration/UAT.

Gate bước 08.01 trước đây là snapshot Blocked; inputs nay đã đổi nên freshness check cũ không chứng minh readiness mới. Sau bước 06.06 phải chạy review gate mới và cập nhật resolution có bằng chứng; không đổi cờ Ready ở lượt này. NFR010/011 và quyết định đơn/promo/hoàn/báo cáo vẫn còn việc. Không mở phần sau hoặc code ứng dụng.

Cài/chạy công cụ tài liệu ở root repo (không ứng dụng):

```powershell
python -m pip install --target tmp/p06-05/python-deps -r docs/06-system-design/api/validation-requirements.txt
python -X utf8 scripts/foundation_api_pipeline.py --check
python -X utf8 scripts/check_foundation_api.py --write-evidence
```

Tạo profile từ request phải đồng thời có profile.update_current và request.update_assigned, source request đang được giao; profile mới unverified không gộp account. Các helper assigned-customer có exactFR/UC/AC nhưng không tự khai Screen/action allocation mới; cần nối thao tác UI khi review tích hợp bước 06.06. Private catalogue categories có GET riêng để lấy draft/version; không dùng publicpublished list thay quản trị.

## Mapping DTO vào MongoDB hiện có

| DTO / input | Nguồn / quy tắc chuyển |
|---|---|
| AccountSelf.displayLogin/roles | users.loginKey và rolegrants hợp lệ; không trảauthHandle/personKey/secret |
| StaffView.credentialReady/identityEvidencePresent | Boolean suy từ authHandle/identityEvidenceRef, không trả giá trị raw |
| Profile/Address contact | customers.contact/addresses; evidenceRef/verificationState do server tạo từ nguồn, không nhận clientverified |
| PublicSku.priceVnd / CatalogueMaster.currentPriceVnd | skus.currentPriceVnd BSONlong →decimalstring, version độc lập snapshotđơn |
| PublicMedia.path / MediaInput.assetKey | Resolve asset registry đã duyệt vào products.media; không lấy path/URL từ payload |
| SizeGuide.rows | ShapeMeasurement(sizeCode,label,valueText,unit); max20size×10thôngsố, không fieldmới |
| StockView.a và các lượngnullable | A=Q−R chỉ khiQ/R đủtin cậy; null ởDTO khi nguồn lượng chưa rõ, không ghi null vào Qty bắt buộc ởDB |
| StockDocumentView.approvalDecision | Approval.decision hoặc not_applicable khi chưa áp dụng; không lộ nguồn tiền/personproof |
| OperationView.resultType/resultId | Parse operations.resultRef bằng allowlist typedrefs, kiểmscope, khôngevalhoặctrảinputSnapshot |
| PublicationView.version/title | version là policies.revision, title/body lưu dạng nội dung storefront trong contentText; publish cần If-Match bindingVersion của storeConfig, không lấy policyrevision thaybinding |

Profile/addresses own mutation có auditreason do server đặt; staff mutation giữreason được nhập vàscope nguồn. Product/SKU/category/publication mutations có registry/catalogue vàbefore-after tương ứng. Nguồn nhúng/Ref được đối chiếu trong review bước 06.06, không tự thêm collection từ tên DTO.
