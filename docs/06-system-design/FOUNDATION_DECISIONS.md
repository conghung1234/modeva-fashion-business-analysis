# MODEVA — Quyết định foundation cho API core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-160 |
| Phần / phiên bản | bước 06.05 / SIM-FND-1 |
| Trạng thái | Quyết định thiết kế mô phỏng dùng cho contract, không khách hàng phê duyệt hoặc hệ thống đã chạy |

Chốt ranh giới foundation để sớm dựng web. Giữ Next.js/Node.js/MongoDB,24 collections/368fields/6role; chỉ thêm2kind registry `profile` và `stock_document` để không lạm dụngkindđơn/tiền. Không tự chuyển bước 06.06/gate/bước 09. [Nguồn chi tiết](api/foundation-decisions.json).

## Các quyết định áp dụng

### SIM-FND-01 — Định danh đăng nhập và hồ sơ

Email ASCII subset 3…254 ký tự, trim/lowercase thành users.loginKey; không normalization mật khẩu. Public register chỉ tạo Customer và profile mới unverified, không auto-login/link profile/đơn/giỏ cũ. Liên hệ/email tự khai không proof người hoặc quyền đối tượng. Profile link với record cũ giữ deny trong foundation, không có endpoint merge; own profile dùng userId đã đăng nhập. Bổ sung hiện hành: DEC-159 / Prompt 2 (2026-12-23): đăng ký mới chỉ ASCII chữ/số/@/dấu chấm; đúng một @, local<=64 và domain labels<=63 hợp lệ; email trim/lowercase, không giới hạn nhà cung cấp. Đăng nhập giữ tập email legacy; contact/staff giữ contract cũ.

Storage: users.loginKey/authHandle/grants; customers.userId/identityState/contact. FR: FR-005, FR-029. Liên quan: OQ-018, OQ-002.

### SIM-FND-02 — Phiên đăng nhập / mật khẩu

Chọn iron-session làm cookie envelope, argon2 (node-argon2) hash/verify Argon2id theo defaults thư viện; khóa phiên bản tương thích trước bước 09, chưa cài app. Cookie chỉ chứa opaque sessionRef, không tin role/grants client. sessions.lookupVerifier là ref bên trong cookie được thư viện bảo vệ, không raw bearer cookie; users.authHandle giữ verifier do argon2 quản lý. Server đối chiếu sessions.userId/authVersion/expiresAt/revokedAt và users.state/authVersion mỗi request; critical write còn cùng fence. Phiên tuyệt đối8h, không sliding/remember-me; logout thu đúng phiên trong DB rồi xóa cookie. Password15…128 Unicode codepoints, không trim/truncate/complexity rule, đối chiếu blocklist local có nguồn khi bootstrap. Không chọn/viết thuật toán mật mã mới. Bổ sung hiện hành: DEC-159 / Prompt 2 (2026-12-23) thay riêng quy tắc đăng ký mới: 15–128 ASCII chữ/số, ít nhất một A–Z, không dấu/space/special, không bắt buộc số/chữ thường; giữ blocklist hiện có. confirmPassword bắt buộc khớp tuyệt đối, bỏ trước persistence. Đăng nhập không áp dụng composition/minimum mới, giữ mật khẩu legacy tới128 Unicode codepoints và khoảng trắng nguyên vẹn. Không đổi hash/session hoặc mật khẩu cũ.

Storage: users,sessions,auditLogs,storeConfig. FR: FR-029, FR-030. Liên quan: OQ-006, OQ-018.

### SIM-FND-03 — Bảo vệ browser API / throttle / dữ liệu

Same-origin JSON API. Unsafe requests kể cả login/register cần Origin khớp server allowlist và X-Modeva-Intent:web; từ chối cross-site Fetch-Metadata, CORS không wildcard. Cookie production __Host-modeva_session:Secure,HttpOnly,SameSite=Lax,Path=/,khôngDomain; localhost HTTP tên modeva_session_dev tách biệt. CSRF defense là Origin+custom header+JSON, không chỉ SameSite. Login generic401 kể cả accountlocked/unknown; register202 generic kể cả loginKey đã có, response next=login, không userId/session. Throttle bền vững dùng auditLogs subjectType/subjectKey opaque bucket và recordedAt, cùng storeConfig fence để count+append nguyên tử: login30attempt/IP/15phút và10/loginKey/15phút, registration10/IP/giờ;429Retry-After. Rate keys tạo bằng primitive thư viện chuẩn, không log IP/email/password/rawcookie; không bộ đếm RAM đa instance. Auth audit giữ7ngày, xóa theo job được phép sau kỳ, không TTL xóa stock/money/audit nghiệp vụ; retention nghiệp vụ cònP06-06. Bổ sung hiện hành: DEC-159 / Prompt 2 (2026-12-23) thay riêng phản hồi đăng ký trùng theo yêu cầu chủ website: 409 EMAIL_ALREADY_REGISTERED, fields.loginEmail/DUPLICATE, thông báo tiếng Việt; không thay mật khẩu/profile/grant/phiên đã có. Việc cho biết email tồn tại là thay đổi được yêu cầu, không còn generic202 cho duplicate. Đăng nhập sai vẫn generic401 Email hoặc mật khẩu không đúng. Giữ origin, throttle, audit và quyền.

Storage: auditLogs.subjectType/subjectKey/recordedAt/correlationRef; storeConfig.version. FR: FR-029, FR-030. Liên quan: OQ-006, OQ-018.

### SIM-FND-04 — Proof Guest / quota identity cho phần giao dịch sau

Thiết kế chốt đểP06-06 dùng: cookie iron-session Guest riêng, hạn24h tuyệt đối, claim guestContextRef do server phát tại checkout đủ điều kiện và gắn orders.guestProofRef. Chỉ tra đúng đơn thuộc context, không từ sốđơn/contact/URL; hết proof chuyển hỗ trợ staff, không tự OTP/email hoặc hồi quyền theo phone. Guest không users/sessions row giả, không account grant. Mã giới hạn theo customer yêu cầu Customer authenticated đủ identity-policy; Guest vẫn mua không mã đó. Không merge context khi login. Chưa có API Guest/checkout trong bước 06.05.

Storage: orders.guestProofRef,policies(identity),couponUsages. FR: FR-009, FR-018, FR-029. Liên quan: OQ-018, OQ-014, OQ-019.

### SIM-FND-05 — Quyền foundation có điều kiện

Không sửa grants canonical T/W/O/C/D/P. Effective capabilities là giao rolegrant active +capabilityCodes+scopeKeys+authority policy hiện hành. Scope rỗng=deny; MODEVA_MAIN chỉ1shop, Sales/ORD theo assigned projection. AdminT chỉ identity/grant/security, mọi businessC mặc địnhdeny. ManagerC được catalogue write/archive/policy publication/profile update theo SIM authority có ref; KhoW count/propose, C nhận đạt chỉ lô thường không vượt expected và đủ source. Điều chỉnh phải requester/approver khác personKey đã có evidence; owner2account cùng người không reviewer. ManagerC duyệt, KhoC/ManagerC chỉ áp đúng quyết định, không tự sửa delta. Không có người đủ quyền thì chờ/deny, không tăng headcount. Grant admin/đổi quyền của chính mình hoặc self-lock bịdeny; current adminbootstrap phục hồi qua hướng dẫn riêng, không publicendpoint.

Storage: users.grants/identityEvidenceRef/personKey/authVersion; Approval; auditLogs. FR: FR-001, FR-005, FR-023, FR-024, FR-030. Liên quan: OQ-006.

### SIM-FND-06 — Chuẩn dữ liệu và money DTO

ObjectId24hex lowercase; version và tiền VNĐ là decimalstring, server BigInt/BSONlong; tiền0…999999999999, qty0…1000000 và số dương cho lượng tác động. Text UnicodeNFC,trim cho tên/note; password giữ nguyên. Tên1…120, ghi chú1…500, địa chỉ1…300, requestbody tối đa64KiB trừ auth16KiB; từ chối unknownfields, duplicateJSONkeys, unsupported media/query. SKUcode uppercase ASCII [A-Z0-9-]3…40 bất biến, size/color uppercase1…20, slug lowercaseASCIIhyphen2…100 do server xét uniqueness; không tự mọi tổ hợp. Money bound là lựa chọn demo, không benchmark hoặc policygiá/rounding đã chốt cho checkout.

Storage: MongoDB ObjectId/version/MoneyVND/Qty; products/skus/customers. FR: FR-001, FR-005, FR-023, FR-024. Liên quan: OQ-017, OQ-004.

### SIM-FND-07 — Đọc catalogue / availability / media

Public chỉpublished và SKUactive thuộc mẫu published. Public DTO có availability in_stock/out_of_stock/unknown, không Q/R/H/I/reservation/sourceprivate; unknown khôngout_of_stock. Xem không giữ hàng/quota/giá. Searchtext plain1…80, filtercategory/size/color/minmaxprice; sort stableprice/name/id, pagination keyset limit mặc định20/max50, cursor opaque gắnquery/scope, không snapshot hoặc ownershipproof. Assetkey relative từ asset registry có credit/rights/alt, không URLupload/remote arbitrary; max6ảnh/mẫu, mỗi ảnh đúngmẫu. Guide tối đa20size×10thôngsố,200measurementrows cóđơnvịcm vànguồn; publish thiếuasset-rights/guide-source bị422. Fullmedia manager/PO/cảnhbáo hoãn.

Storage: products/categories/skus/inventory; Media/SizeGuide. FR: FR-001, FR-002, FR-003. Liên quan: OQ-001, OQ-017.

### SIM-FND-08 — Nguồn kho và maker-checker

Q gồmR,A=Q−R,H/I ngoàiQ. Receipt dự kiến10, physical9:8đạt1lỗi →Q8,H1,I1 từbaseline0/I10 khi nguồn vàauthority đủ. DòngthiếuSKU chưa tạo StockDocLine; lô draft giữnote/cáchly ngoàiprojection chờđịnhdanh. Phảigood+quarantine=received vàkhôngvượtphysicalsource; re-receiveđợtmới có sourceReceiptKey khác. Returnreceipt nhậnH, kiểmđạtH→Q là operation khác, không phát refund/eligible. Count so book cùngmốc/Qversion và movements; knownmovementbridge xử lýdrift, thiếubridge409, Q+delta≥R. Proposal/approve/applytách; await outcomeunknown giữcùngoperation, khôngdirectsetQ hoặc sửaledger. Ngoạilệthừa/âm/thiếupolicy giữneeds_review không tựapply.

Storage: inventory,stockDocuments,stockMovements,operations. FR: FR-020, FR-023, FR-024, FR-025, FR-028. Liên quan: OQ-006, OQ-010, OQ-017.

### SIM-FND-09 — Version / retry / errors

Write ngoàiauth cần Idempotency-Key8…100 ASCII +If-Match vN choresource cósẵn. Server scopedkey+kind+canonical allowlistinput(bodynormalized,IfMatch,action,target), khôngpassword/token. Cùngkey/cùnginput: sauauthz hiện hành trảcùngoperation/result dùversion đãtăng; khácinput409, mới key/cũETag412; thiếuIfMatch428. Criticalwrites kiểmactor/field/sourcepolicy dưới commonstorefence, commitregistry+effect+journal+auditcùngtransaction. Commitunknown202 đểtraoperationcũ, không giảfailcho retrynhạy cảm. Op result chỉscopeđúngaction vàkindfoundation, khôngendpoint tra arbitrarymoney. Registrationdedup unique loginKey/snapshotkhôngchứapassword; logoutown idempotent204, khôngthu mọiphiên.

Storage: operations(kind profile/stock_document mở rộngtypedregistry),storeConfig; allversionedresources. FR: FR-001, FR-005, FR-023, FR-024, FR-029, FR-030. Liên quan: OQ-014, OQ-019.

### SIM-FND-10 — Thời gian / lifecycle và ranh giới còn lại

TimestampsRFC3339UTC,nulloxoccurredAt chưa biết, không dùngrecordedAt đểgiảthờiđiểmthực; business display Asia/Ho_Chi_Minh. Auth/grant policybindingSIM-FND-1 cóversionđượcbootstrap trongdemogiả; không clientsetauthority hoặcpublishedpolicy. Staffcreatedlocked/noauthHandle/noactivegrant; credentials vàpersonproof cungcấpqua bootstrap cóquyền trướcactive, khônggửiemail/mật khẩuAPIstaff. Physicalretention vàliênkếtguestprofile ngoàiquyếtđịnhnàychờphầnsau. TTLgiữkho, windowreturn, refundlimits, recognitioncutoff, promotionrounding vàquantitativeNFR010/011 cònP06-06/decisionpack, khôngđóngtoànbộOQ.

Storage: policies/storeConfig.policyBindings; users; UTC dates. FR: FR-028, FR-030. Liên quan: OQ-011, OQ-021, OQ-022.

## Nguồn kỹ thuật đã đối chiếu

Nguồn dưới kiểm ngày2026-12-21. Lựa chọn thư viện là hướng thiết kế, chưa cài app hoặc xác minh deploy/binary/runtime. Khóa phiên bản và kiểm tương thích tại bước 09. Không tự viết cơ chế mật mã.

- [OpenAPI 3.1.1](https://spec.openapis.org/oas/v3.1.1.html)
- [iron-session official README](https://github.com/vvo/iron-session)
- [node-argon2 official README](https://github.com/ranisalt/node-argon2)
- [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

Các OQ chỉ được làm rõ phần foundation bằng quyết định mô phỏng có version. Không đóng toàn bộ24OQ, không đổi priority/release, không giả merchant/carrier/identity provider thật. NFR010/011 và luật đơn/tiền/promo/report cònP06-06/decisionpack tương ứng. GateP08 đã review vẫn Blocked và cần review lại sau khi đủ inputs.
