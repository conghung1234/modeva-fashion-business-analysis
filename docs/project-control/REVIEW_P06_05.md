# Review bước 06.05 — API nền tảng core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-037 |
| Ngày / trạng thái |2026-12-21 / đủ contract foundation core / Draft-Simulated |
| Phạm vi | Prompt30/bước 06.05 theo core, không tự bước 06.06 hoặc code ứng dụng |
| Bằng chứng | MÔ PHỎNG phục vụ học tập; không khách hàng/phê duyệt/vận hành thật |
| Implementation / product test | Not Started / Not Run |

## Đầu ra

[OpenAPI3.1.1](../06-system-design/api/openapi.yaml), [guide DOC-SPEC-161](../06-system-design/API_DESIGN_GUIDE.md), [10quyết định DOC-SPEC-160](../06-system-design/FOUNDATION_DECISIONS.md), [registry/trace DOC-SPEC-162](../06-system-design/API_TRACEABILITY.md), [exact API links](../06-system-design/api/api-trace.json), [validation evidence](../06-system-design/api/validation-evidence.json).55operations API001…055/106schemas/281exactlinks, đủauth/authz/request/response/status/error. Generator/source/tooling riêng, không thư mục app/API handlers hoặc package ứng dụng.

Foundation: auth/session/account/profile/address/assignedcontacts, staff/grants, public/operational catalogue/SKU/category/media-guide, search/availability/tồn/movements, typedstockdocs/nhận/kiểm/điều chỉnh/nhận trả vật lý và lookup đúngoperation. Không supplier/PO/fullmediaupload, không order/payment/promo/refund/reporting endpoints hoặc feature aftercore. Guestproof24h chỉ chốt identity boundary choP06-06, chưa cấp endpoint hoặc giả OTP/email.

SIM-FND-1 có chuẩn body/query/error/ID/decimalmoney/qty/UTC/version/cursor/IfMatch/Idempotency-Key, origin/header CSRF và session kiểmserver. iron-session/argon2 là lựa chọn thư viện, chưa cài app hoặc kiểm binary/deploy compatibility; nguồn official có trong decisiondoc, khóa phiên bản khi tớiP09. AuthorityC giữ conditional, scope rỗngdeny; AdminT khôngbusiness, requester/approver khácpersonKey cóevidence. Không tự thêm role/headcount.

24collections/21shapes/368fields giữ nguyên; chỉ operations.kind thêmprofile/stock_document để không gán nhầm actionhồsơ/chứngtừ thànhedit_order. Data Dictionary đồng bộ; ERD/class views kiểmsource vẫn khớp, không tự tạo collection từ DTO. Mappingderivedfields/bindingVersion và money có trongguide. Stafftạo locked/noauthHandle/grantactive, bootstrapcreds/proof trướcactive; không gửi mật khẩu qua staffDTO.

## Kiểm tra thật và giới hạn

| Kiểm | Kết quả |
|---|---|
| OAS3.1.1 / JSON Schema | Passed bằngopenapi-spec-validator0.9.0/PyYAML6.0.5/jsonschema4.26.0,55ops/106schemas,localrefs/operationIDs/traceknown source; không SDK/server interoperability |
| Fixtures |13valid/23invalid Passed: schema chặn unknown role/fields, money number/negative/leadingzero, SKUcode mutation, Guestgrant/emptyscope, sai measurement/unit, inputqAtCount, publicrawQ, warehouseprice DTO. Không gọi API thật |
| Guard/schema/projection | Protected/public/own-session-or-empty đúngsecurity; unsafeorigin/customheader/JSON, key vàunknown202; per-kind guards/fieldmasks/collections/capabilities/ACrefs, conditionalAuthorities là C theo matrix, Admindefaultbusinessdeny |
| RTM |23/103FR×UC×US paths có API support qua exactFR+UC+US+AC,12FR.80API paths Planned; TCPlanned/NotStarted/NotRun giữ.15BRLgap/13coreScreen-gap không bị lấpgiả |
| Excel | Artifact Tool export/recalculate/save/reopen:103FRpaths/39nonFR/16Read_merows, mọi cell/formula/filter được so,render đọc API column. Chỉ RTMworkbook đổi, catalogueworkbook giữnguyên |
| Regression |27source/document/design groups Passed; sau chỉnh contract/capability chạy lại các kiểm affected. SRS/FRD/logicaldata/CRUD/quyền/UC/BRL/stories/Mongo/ERD/DFD/interaction/state/navigation/DesignSystem/4UIgroups/RTM/docs kiểmkhớp |
| Integrity | Contractsource hashes đốichiếu normalizedGitindex; UI4manifests/54source refs/316ảnh giữbytes/hash. Không sửa nativeUI/assets hoặc rerun browser khi nguồn khôngđổi |

Các fixtures/guard checks là kiểm mô hình contract, không chứng minh server authorization, cookie lifecycle, CSRF enforcement, throttle, race, transaction rollback, idempotency hoặc phục hồi đã chạy. Không DB connection/schema migration/seed, load/restore, UAT hoặc deploy; kết quả sản phẩm NotRun. Các thư viện validator chỉ ởtmp, dependencies pinnedtrongvalidation-requirements.txt; không app dependencies.

## Gate / phần còn lại

bước 08.01 được giữ như snapshotBlocked trước API foundation; inputs/checksum/APIpresence hiệnđãđổi. Không rerun/fixcờ trong gatecũ để gọiReady. bước 06.05 chỉ cải thiện một phầnGATE001/002/003/004/006/007; không đóng toànnhóm hoặc24OQ. NFR010/011 thiếutargets, TTLgiữSKU, promotionrounding/window, refundauthority/window, orderstage/recognitioncutoff cònphầnsau. Các quyết định chỉ chốt subsetmôphỏng cần cho foundation, không sửa sourcepriority hoặc fakeapproval.

Helper assigned-customer cóexactFR/UC/AC nhưng không tự nhận Screen/action allocation đã được UItest; cần nốiUI/API ởreviewP06-06. P07prototype làsnapshot: cần dùng contract mới về password15, ownprofile/address, version/masks khiimplement; chưa sửaUIảnh/tạoUXtest giả trong phần API.

## Git / bàn giao

A [3489b96](https://github.com/conghung1234/modeva-fashion-commerce/commit/3489b96c2353e579e4d8eb948897d0e17e93924c): quyếtđịnh/model đãpushriêng. B [caf58a6](https://github.com/conghung1234/modeva-fashion-commerce/commit/caf58a619220c3b6c43b7c3547911c9c401d4194):OpenAPI/guide/trace/RTM+Excel đãpushriêng. Sau mỗi push HEAD/remote main khớp. CREADME/tiếnđộ/assumptions/review pushsaukiểm, hashcuối theoGitlog; khôngforce/rewrite.

Tiếp **bước 06.06** khi được giao: API giao dịchcore vàSystemDesignReview, sauđóreviewgateP08 mới. Giữ API001…055, cấp API056; chưa cấp TC/BUG/CR giả. Tiếp DOC-SPEC-163/DEC-111/CTRL-REVIEW-038/SCR-045 khi có nội dung thật. Chưa bắt đầuP06-06/bước 09 hoặc code app.
