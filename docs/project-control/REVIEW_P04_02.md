# Review bước 04.02 — SRS, FRD, dữ liệu và quyền

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-016 |
| Ngày | 2026-12-20 |
| Trạng thái | Đủ đầu ra/review nội bộ bước 04.02; Draft/Proposed, chưa baseline hoặc phê duyệt |
| Phạm vi | Chỉ bước 04.02 theo prompt16; chưa bước 04.03 hoặc code ứng dụng |

**Toàn bộ nghiệp vụ, dữ liệu, actor và tình huống MODEVA là mô phỏng phục vụ học tập.** Không khách hàng thật, xác nhận stakeholder thật, tiền/giao hàng thật hoặc kết quả sản phẩm. Giữ đầy đủ nội dung/câu hỏi/transcript/nguồn theo prompt và DEC-027. Review cùng người soạn, không independent QA/sign-off.

## Đầu ra và nguồn chỉnh sửa

| Đầu ra | Nội dung đã đối chiếu | Nguồn chuẩn / giới hạn |
|---|---|---|
| [SRS](../04-requirements-specification/SRS.md), DOC-SPEC-004 |41 FR canonical;15 NFR có quan sát, cách đo, kỳ vọng, phương pháp và điểm chưa rõ; constraints, external interfaces, dữ liệu và xử lý lỗi | [Catalogue CSV](../02-requirement-elicitation/requirements-catalogue.csv) + [system-requirements.json](../04-requirements-specification/system-requirements.json); không tự đặt SLA/RPO/RTO |
| [FRD](../04-requirements-specification/FRD.md), DOC-SPEC-005 |41 hồ sơ: actors, input, precondition, flow, output, exceptions, C/R/U/D, trace và3 hướng kiểm mỗi FR | [functional-details.json](../04-requirements-specification/functional-details.json) bổ sung phân tích theo15 process;123 hướng kiểm kỳ vọng không123 TC hoặc test Passed |
| [Data Dictionary](../04-requirements-specification/DATA_DICTIONARY.md), DOC-SPEC-006 |46 khái niệm logic,214 field nghiệp vụ và6 định nghĩa field chung; type/presence/privacy/rule/example/reference | [analysis-data-model.json](../04-requirements-specification/analysis-data-model.json); logical types, chưa SQL/schema/index/ERD hoặc phê duyệt cardinality |
| [CRUD Matrix](../04-requirements-specification/CRUD_MATRIX.md), DOC-SPEC-007 |41 FR đối chiếu46 khái niệm, append-only/history/projection/draft effects | Sinh từ functional-details và data model; effect của handler khác quyền user hoặc quyền SQL trực tiếp |
| [Role & Permission Matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), DOC-SPEC-008 |86 action ×6 role =516 ô, phủ41 FR/46 data resource; public/own/assigned/conditional/technical/deny, scope/field/mốc/điều kiện | [access-policy.json](../04-requirements-specification/access-policy.json); candidate matrix chưa grant production hoặc kết quả kiểm bảo mật |

[specification_pipeline.py](../../scripts/specification_pipeline.py) kiểm nguồn/coverage và sinh5 view. Sửa đúng JSON nguồn và CSV nếu sau này có quyết định đổi canonical; chạy `--document srs|frd|data|crud|permissions --write` với **một lựa chọn** rồi `--check`. Dấu `|` chỉ danh sách lựa chọn, không lệnh shell. Không sửa riêng Markdown rồi bỏ nguồn. Script chỉ công cụ tài liệu, không code MODEVA.

## Rà tiêu chí và tính nhất quán

- 41 FR và15 NFR dùng ID có sẵn, không tạo dòng để đạt số. Giữ đủ core/fullscope/conditional:31 FR core,9 FR after-core và FR-039 conditional. Catalogue vẫn80 dòng/19 trường,21 Proposed/59 Needs clarification;69 Core/10 after-core/1 conditional ở mọi cấp, không69 tính năng.24 OQ vẫn8 partially clarified—Proposed/16 Open/0 Closed.
- Đủ6 app role gốc: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Owner/Admin cùng người; E05 ORD dùng tập quyền giới hạn Sales Staff theo ASM-B17, không thêm role/headcount hoặc reviewer. Warehouse Staff tham gia auth FR-029 đã được bổ sung trong refinement, không đổi catalogue. Guest context không ép tạo UserAccount/RoleGrant.
- Actor tham gia FR không đồng nghĩa mọi action của FR được cấp; CRUD không đồng nghĩa role có quyền sửa bảng. System/Payment mock/Carrier mock là tác nhân, không role thứ7. Hàng system/external effect không cấp quyền ghi trực tiếp cho user; một request hợp lệ có thể kích hoạt handler qua kiểm soát.
- Admin kỹ thuật không tự business approval. Ô C còn thiếu policy/capability/eligibility/ủy quyền/reviewer thì deny/chờ; O/W vẫn kiểm object/field/mốc/bản ở server. Sales/ORD đề nghị không duyệt/chạy refund; Warehouse nhận/đếm không tự duyệt adjustment/set balance. Owner dùng2 account không thành2 reviewer.
- Guest chỉ dữ liệu public và own context hợp lệ; biết số đơn/số điện thoại không là proof. Checkout/tra đơn/persistence cần thiết kế/policy, không tự chốt hoặc mở private order. Report-read khác export/tải file; giảm field theo mục đích, không public PII hoặc secret.

## Các tình huống và dữ liệu đã rà

1. Giỏ/xem/báo giá/wishlist chưa giữ tồn/tiền/quota. Chốt004/007/013 kiểm cùng SKU/giá/quota/snapshot tại lúc ghi; retry cùng ý định không thêm effect, hai khoản thật không gộp chỉ vì cùng tiền. Không mặc định quầy thắng SKU cuối.
2. Q gồm hàng đủ điều kiện còn shop, R phần dành, A=Q−R; H/I ngoài Q. Nhả trước xuất chỉ giảm R; xuất giảm Q/R một lần. Hàng quay về cần nhận/kiểm, không nhả R đã kết thúc rồi nhập hai lần. StockBalance là projection, không direct-edit; Audit/StockMovement/MoneyEvent append-only. D chỉ bỏ draft item Cart/Wishlist, không purge lịch sử.
3. Soạn/intent/ACK chưa là bàn giao/hủy xong; handoff bất định có thể hàng đã ra shop dù Shipping chưa ghi. Hủy và giao phải loại trừ tác động trái nhau, không tự nhả/giao lại mù. Callback hàng quay về khác nhận thực tế/đạt để bán/hoàn tiền.
4. Nguồn thu khác posting nội bộ; ảnh/return page không chứng minh paid. COD xác minh chưa thu không có capture để hoàn; unknown khác0. Thu muộn sau hủy giữ nghĩa vụ, không tự hồi đơn/hoàn/giành SKU. Trần hoàn dùng capture−đã hoàn−nghĩa vụ pending, kiểm nhất quán khi nhận thực hiện; thiếu quyền/policy thì chờ.
5. Snapshot lịch sử không bị đổi bởi giá hiện hành. Core400k giảm15% cap50k→350k hoặc mã30k→370k, không tự320k; full stacking giữ riêng để đặc tả thứ tự/basis/cap/phân bổ. Đổi size cần SKU/consent; hàng lỗi có thể đủ hoàn nhưng chưa saleable.
6. Fixture nhập kho độc lập: Q/R/H0,I10; nhận9=8 đạt1 lỗi, thiếu1→Q/A8,H1,I1; retry không đổi, đợt mới1 đạt→Q/A9,H1,I0. Ca riêng Q0/H2 kiểm1 đạt1 chờ→Q1/H1. Không coi PO/biên bản thiếu/claim là hàng thực nhập.
7. D1 giao/D3 COD gross350k−phí25k=net325k khác kỳ, không thu675k. Report/export phải đúng grain/filter/kỳ/as-of/coverage, không nhân tiền do join và không missing→0. Không tuyên bố chuẩn kế toán/thuế. Giữ8 trạng thái đơn, tách tiền/tồn/giao/việc chờ, không thêm trạng thái đơn thứ9 để che pending.

Các ví dụ là expected behavior để review, không kết quả chạy ứng dụng. Data types/reference là phân tích; maxlength, normalization, cutoff/timezone, retention, TTL, quyền/hạn mức, cửa sổ đổi trả/phí/phân bổ/rounding/stacking chưa tự chọn bằng ví dụ.

## Kiểm đã thực hiện và giới hạn

| Kiểm | Kết quả thật |
|---|---|
|5 view/source pipeline | **Passed** từng tài liệu;41 FR/15 ordered NFR/6 roles, completeness của flows/exceptions/verification, data effects/reference/grants và source-view match |
| Coverage/đếm độc lập | **Passed**41 FR ×3 hướng kiểm=123;46 khái niệm/214 field+6 định nghĩa chung;86 action/516 ô; coverage FR/data khép kín, không cộng shared field46 lần để tăng số |
| Negative source guards | **Passed**12 ca trong bộ nhớ: thiếu NFR/role Owner/cách đo rỗng; FR trùng/Owner actor/sửa Audit; mất entity/reference sai/field trùng; Sales duyệt refund/user được ghi system effect/Guest public private order đều bị từ chối. Không sửa nguồn chuẩn; không product tests |
| Bảo toàn nguồn | **Passed** `git diff bd93055 --` các đường dẫn bảo vệ rỗng: ASSUMPTIONS, Phase1/2/3, diagrams/master prompt và5 file bước 04.01 (3 Markdown/2 JSON). CSV không đổi bất kỳ field nào trong lượt này |
| Regression | **Passed** requirements/BRD/MVP/process pipelines và check_process_artifacts;80 yêu cầu/24 OQ/15 quy trình/30 BPMN/60 preview/15 mô tả và hồ sơ phân tích còn đủ. Không chạy lại Modeler/XSD vì XML không đổi; evidence Phase3 giữ nguyên |
| Text/link/ID/diff | **Passed** checker Markdown/local link/explicit anchor/UTF-8/unique business Document ID/limited secret patterns và staged diff trước commit E. 94 Markdown/59 business Document ID duy nhất/6273 local links và explicit anchors; không kiểm external URL hoặc bảo đảm phát hiện mọi secret |
| Ngưỡng NFR-010/011 | **Blocked** cho quyết định acceptance định lượng: workload/response threshold OQ-021, RPO/RTO/retention OQ-022 chưa chốt. Đã có phương pháp/metric/cách kiểm, chưa đủ baseline để tuyên bố đáp ứng |
| Product/gate | **Not Run** UI/API/DB, positive/negative/race/retry/idempotency/permission/UX/performance/exporter/restore, workflow execution, Simulated UAT/pilot và gate Phase8; chưa code ứng dụng |

Hoàn thành draft bước 04.02 không đồng nghĩa mọi requirement/policy đã được duyệt, Phase4 hoàn tất, security tested hoặc fit400h. Không đóng OQ hay sửa priority/status/release. Kiểm structural/source không chứng minh nghiệp vụ thực tế đã được doanh nghiệp xác nhận.

## Git và điểm dừng

Đã kiểm và push riêng, local/remote khớp sau từng nhóm:

- A SRS: [c17491c](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/c17491c82c83270895b66c60aa6c0c67bb3e2e60).
- B FRD: [f91b9d1](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/f91b9d1fc888f91a620fd104c59225d0a1971702).
- C Data Dictionary/CRUD: [1ce3c4b](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/1ce3c4b770f30d2550f7d85b01704deb04c5af48).
- D Role/Permission và refinement auth/Guest: [5a66f07](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/5a66f07276918e246b853720d0de3a057f81ecba).
- E review/README/tiến độ/handoff được commit/push riêng sau kiểm; mã cuối tra Git log/remote để tránh tự tham chiếu. Không force/rewrite.

DEC-065 mở đúng phần,066 ghi nghĩa permission/refinement nhỏ,067 chốt đầu ra nội bộ. Không đổi assumptions/nhân sự/yêu cầu hoặc tạo approval. **Dừng sau bước 04.02. bước 04.03 chưa bắt đầu:** khi được giao mới tạo Use Case Diagram và13 UC-001…013 ưu tiên tài khoản, tìm/chọn hàng, giỏ, checkout, thanh toán, lịch sử/theo dõi đơn theo prompt17; đọc đầy đủ trường nguồn, giữ trace BRL/FR/AC đúng trạng thái, chưa có thì Planned/chưa xác định, không cấp kết quả giả. Chưa tự làm bước 04.04 hoặc code trước gate Phase8.
