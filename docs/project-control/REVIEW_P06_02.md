# Review bước 06.02 — Dữ liệu MongoDB và Class Diagram core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-028 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core/review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | Prompt27/bước 06.02 và steering MongoDB/đơn giản/sớm tới UI đẹp/dễ dùng; chưa bước 06.03 hoặc triển khai |

## Đầu ra và quyết định

- [Database Design](../06-system-design/DATABASE_DESIGN.md), DOC-SPEC-099: nhúng/tham chiếu, khóa `_id`/business key/ref-integrity/cardinality,44 index bổ sung dự kiến (25 unique, chưa tính24 index `_id` mặc định), validation/transaction/retention có điều kiện. Tách mốc bán/điều chỉnh thương mại với tiền; snapshot giữ price/address/SKU/revision/consent.
- [Data Dictionary](../06-system-design/DATA_DICTIONARY.md), DOC-SPEC-100, từ [nguồn JSON](../06-system-design/mongo-data-model.json):24 collection/21 shape/368 định nghĩa field,8 field chung chỉ đếm một lần, mỗi collection kế thừa; kiểu BSON/required-nullable/privacy/validation/ref rõ. Không dùng MoneyVND floating point, không Record nghiệp vụ không định nghĩa.
- [ERD bốn góc nhìn và register](../../diagrams/erd/README.md): phủ24 collection,79 Ref path lồng/self-reference được resolve; hình chọn liên kết chính, multiplicity theo hai đầu. Mọi tham chiếu còn cần server kiểm, không FK/cascade tự động hoặc quyền từ biết ID.
- [Class Diagram](../../diagrams/uml/classes.svg) /[PlantUML](../../diagrams/uml/classes.puml):12 lớp tiêu biểu, aggregate/entity/value object/service, thuộc tính từ schema, association/composition/dependency và method contracts. Không12 UC mới hoặc class implementation có thật.
- [CRUD](../04-requirements-specification/CRUD_MATRIX.md): giữ nguyên thân41 FR/46 khái niệm, append13 nhóm use case MongoDB/guard từ schema source. D chỉ entry giỏ nháp, không purge giao dịch/ledger; U logic Policy tương ứng tạo version document mới, không sửa immutable policy.

MongoDB vẫn trong một ứng dụng/một shop, không24 service. StoreConfig một doc làm điểm tranh ghi critical transaction bảo thủ, gồm các mutation đổi giá/policy/quyền/thu phiên có liên quan; snapshot isolation đơn thuần không thay được guard. Cách này đơn giản để rà đúng core nhưng có thể contention; chưa test tải hoặc tuyên bố fit/SLA. Master/active policy pointer tách immutable rule version để catalogue/policy đổi không hồi sửa snapshot.

Bridge46 khái niệm/32 thực thể gợi ý Phase6 và7 nhóm coverage đủ38 BRL, phân biệt core/core-limited/core-derived/deferred/conditional. NCC/PO/wishlist/review/alert/export/full exchange/stacking và notification chưa chọn không có field vật lý giả để gọi đã xong; vẫn giữ source/release/backlog. Receipt nhập core dùng supplierEvidenceRef, full PO management ngoài core. Sizes/Colors/OrderItems/ReturnItems được nhúng/tham chiếu có lý do.

## Kiểm đã thực hiện

| Kiểm | Kết quả thật / giới hạn |
|---|---|
| Model/schema design | Passed tên field/model duy nhất, type/Shape/Ref resolve, không chu trình shape, index/partial path đúng field, đủ46 concept/32 prompt entity/38 BRL, không CRUD U/D collection immutable. Chưa validate document trên MongoDB |
| Tiền và nguồn | Rà MoneyVND BSON long/BigInt/DTO string/range/rounding policy; C−Rf−P và bucket unknown không cộng trùng, semantic posting key khác transport event ID. Gross350k−fee25k=net325k, cash300k−change50k=250k là quy ước mô phỏng đã giải thích; không ledger query hoặc kế toán được duyệt |
| Snapshot/refs | OrderRevision/recognitionRevision/shipments.orderRevision giữ đúng bản, profile/catalogue không đè; sourceReceiptKey phân biệt lần nhận thật với số hóa đơn NCC; commercialAdjustment có semantic nguồn và ngân sách dòng riêng refund cash |
| Rà sổ kho cuối lượt | Bổ sung6 lượng Q/R/H before-after bên cạnh delta/version để giữ đúng nội dung lịch sử, không trông chờ balance hiện tại còn giá trị bản cũ. Field dictionary/schema view được sinh/kiểm lại cho368 định nghĩa cuối; không đổi hình vì các field được chọn hiển thị không đổi |
| Source-view | Passed data_design_pipeline --check (2 tài liệu), render_data_design --check (16 output:4 Mermaid/1 PlantUML/5 SVG/5 PNG/README register), specification_pipeline --document crud --check. Schema/diagram selected fields cùng nguồn |
| Xem sơ đồ | Đã mở5 PNG; sửa nhãn giỏ/quota bị gần nhau và signature available(): Qty/legend composition; hình liên quan được mở/kiểm lại. PNG decode/verify và SVG XML/độ rộng nhãn Passed. Không chạy Mermaid/PlantUML engine |
| Negative design guards | Passed8 mutant trong bộ nhớ bị từ chối: thiếu concept, thiếu thực thể prompt, thiếu BRL coverage, index path sai, target Ref sai, tiền double, U moneyEvents và class field không có trong schema. Không đổi file nguồn để thử |
| Regression phù hợp | bước 06.01 design_diagrams --check giữ25 output/context-DFD balance; SRS source-view --check Passed. Không rerun BPMN editor/XSD hoặc workbook khi nguồn tương ứng không đổi |
| Bảo toàn nguồn | Passed đối chiếu93f47e1: file cũ chỉ thay tracking/README/ID/CRUD-appendix/3 dòng renderer CRUD. Toàn thân41 FR CRUD trước appendix khớp bản cũ; renderer bỏ đúng3 dòng mới thì nguyên bản.80 yêu cầu/24 OQ/BRL/UC/US-AC/quyền/RTM/Excel/ASM/Phase1-3/context/BPMN/UML/architecture/DFD trước lượt không đổi |
| Kiểm tài liệu | Passed204 Markdown/151 business Document ID duy nhất/11364 local links và explicit anchors; UTF-8/replacement-character/limited secret patterns và diff check. Không kiểm URL ngoài hoặc sản phẩm |

[Pipeline tài liệu](../../scripts/data_design_pipeline.py) và [renderer](../../scripts/render_data_design.py) chỉ tạo/kiểm hiện vật thiết kế. Các result Passed phía trên không là transaction/idempotency/race/permission/backup/restore trên database Passed. Không cài runtime/package/app, mở kết nối MongoDB hoặc gọi query/report/seed/migration/DDL trong lượt này.

## Giới hạn và bàn giao

Thiếu identity/Guest proof/normalization/TTL/window/fees/rounding/authority/reviewer/timezone/cut-off/mốc thì deny/chờ hoặc giữ Proposed, không điền số/người để chạy demo giả. Giới hạn array/text/document là guard kỹ thuật Proposed, không kết quả khảo sát; chạm trần thì dừng/needs-review, không trim history. Quota/stock/money check cùng transaction ngắn/session, không HTTP/mock side effect trong callback retry. Replica set hỗ trợ transaction cần xác minh môi trường trước triển khai; chưa chọn tier/phiên bản/provider config hoặc hứa chi phí.

24 OQ giữ8 partial/16 Open/0 Closed; NFR010/011 quantitative Blocked OQ-021/022.15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 cần refinement đúng nguồn trước code vẫn theo review rules, không bịa mapping để che gap. Dataset/source nghiệp vụ, mô phỏng/phỏng vấn cũ giữ đầy đủ; không công bố dữ liệu thật hoặc thay lời stakeholder.

A [3dfa978](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/3dfa9784ad76be3ea97bb4e93adcff751f6ef037) dữ liệu/field và B [72877b8](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/72877b85c69b67f7869b7589159bebf52076d0dd) ERD/Class/CRUD đã push riêng, local/remote main khớp sau từng nhóm. C README/review/ID/tracking commit sau kiểm, hash cuối tra Git log/remote để tránh tự tham chiếu.

Đủ bước 06.02 core/review nội bộ, không toàn Phase6 hoặc baseline/gate8. **App/UI/API/DB/transaction/recovery/UX/UAT/deploy: Not Run.** Bước tiếp khi được giao là bước 06.03:5 sequence đăng nhập/giỏ/đặt/thanh toán/xác nhận, Activity/State liên quan và đồng bộ UseCase; giữ1 actor+2 Boundary+1 Control+1 Entity, mọi Activity final/stop ở System. Chưa tự thực hiện phần đó.
