# MODEVA — Business Rules Catalogue

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-081 |
| Phần / phiên bản | bước 04.07; refinement Phase5 / 0.6-GATE-1 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |

Quy tắc canonical cô đọng từ81 mệnh đề UC/Rn đã có. Mỗi nhóm có một trách nhiệm nghiệp vụ; cùng rule dùng lại giữa nhiều UC. Nguồn chi tiết vẫn giữ nguyên tại UC, không coi việc cấp ID là xác nhận policy hoặc đóng OQ. Các quyết định về proof/TTL/thời hạn/authority/phí còn mở phải chờ hoặc từ chối an toàn theo phạm vi liên quan.

Nguồn sửa: [business-rules.json](business-rules.json), [27 UC](use-cases/README.md), [quyền](ROLE_PERMISSION_MATRIX.md), [OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md). Sinh/kiểm và trace ngược bằng [rules_pipeline.py](../../scripts/rules_pipeline.py). FR dưới đây lấy đúng mệnh đề nguồn, không suy mọi FR của UC là rule áp dụng. Rule liên quan full scope giữ để không mất nguồn; chưa mở stories ngoài core.

<a id="brl-001"></a>
## BRL-001 — Đăng ký công khai

Đăng ký công khai chỉ tạo Customer theo policy, không tự cấp quyền nhân viên/Admin.

**FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **Nguồn:** [UC-001/R1](use-cases/UC-001.md).

<a id="brl-002"></a>
## BRL-002 — Liên kết danh tính

Tên hoặc số điện thoại trùng không chứng minh cùng người hay quyền với đơn cũ. Chỉ liên kết khi có căn cứ hợp lệ.

**FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **Nguồn:** [UC-001/R2](use-cases/UC-001.md), [UC-004/R1](use-cases/UC-004.md), [UC-012/R1](use-cases/UC-012.md).

<a id="brl-003"></a>
## BRL-003 — Xác minh còn mở

Chưa có policy nhận diện/xác minh thì không tự chọn OTP/email, TTL hoặc gắn nhãn đã xác minh.

**FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **Nguồn:** [UC-001/R3](use-cases/UC-001.md).

<a id="brl-004"></a>
## BRL-004 — Quyền phía server

Mọi action kiểm role/capability và object/field/mốc phía server. Login hoặc biết ID không cấp quyền mọi đơn, không cho client tự nâng quyền.

**FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030). **Nguồn:** [UC-002/R1](use-cases/UC-002.md), [UC-002/R2](use-cases/UC-002.md), [UC-012/R2](use-cases/UC-012.md), [UC-013/R1](use-cases/UC-013.md), [UC-025/R3](use-cases/UC-025.md).

<a id="brl-005"></a>
## BRL-005 — Giỏ và hồ sơ sau login

Không tự gộp giỏ Guest/hồ sơ khi login nếu chưa có policy merge và căn cứ sở hữu.

**FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **Nguồn:** [UC-002/R3](use-cases/UC-002.md).

<a id="brl-006"></a>
## BRL-006 — Hiệu lực đăng xuất

Đăng xuất kết thúc own session theo nguồn hiệu lực, không chỉ ẩn UI; thu hồi mọi thiết bị là policy riêng.

**FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **Nguồn:** [UC-003/R1](use-cases/UC-003.md), [UC-003/R3](use-cases/UC-003.md).

<a id="brl-007"></a>
## BRL-007 — Bảo toàn snapshot và lịch sử

Địa chỉ/giá hiện hành, logout và form profile không ghi đè snapshot hoặc xóa lịch sử đơn/tiền/kho. Sửa đơn phải theo field/mốc/bản, impact và consent.

**FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **Nguồn:** [UC-003/R2](use-cases/UC-003.md), [UC-004/R2](use-cases/UC-004.md), [UC-004/R3](use-cases/UC-004.md), [UC-009/R3](use-cases/UC-009.md), [UC-010/R2](use-cases/UC-010.md), [UC-015/R2](use-cases/UC-015.md).

<a id="brl-008"></a>
## BRL-008 — Giới hạn dữ liệu công khai

Danh mục/search/availability chỉ trả field và bản được công bố, không draft, reservation hoặc raw hồ sơ nội bộ.

**FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **Nguồn:** [UC-005/R1](use-cases/UC-005.md), [UC-006/R2](use-cases/UC-006.md), [UC-007/R2](use-cases/UC-007.md).

<a id="brl-009"></a>
## BRL-009 — Công bố có căn cứ

Chính sách chưa được quyết định không được hứa thời hạn/miễn phí/SLA. Giá mới chỉ áp theo bản hợp lệ.

**FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **Nguồn:** [UC-005/R2](use-cases/UC-005.md), [UC-014/R3](use-cases/UC-014.md).

<a id="brl-010"></a>
## BRL-010 — Xem và giỏ chưa cam kết

Khám phá/search/giỏ không giữ SKU, chiếm quota hay thu tiền. Giá/availability phải kiểm lại tại checkout; query lỗi khác không có kết quả.

**FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008). **Nguồn:** [UC-005/R3](use-cases/UC-005.md), [UC-006/R3](use-cases/UC-006.md), [UC-008/R1](use-cases/UC-008.md), [UC-008/R3](use-cases/UC-008.md).

<a id="brl-011"></a>
## BRL-011 — Tổ hợp SKU thực bán

Tìm/chọn/tạo sản phẩm phải dùng đúng tổ hợp thực bán, mã SKU không trùng. Không ghép size của SKU này với màu của SKU khác hoặc sửa tồn từ form sản phẩm.

**FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **Nguồn:** [UC-006/R1](use-cases/UC-006.md), [UC-007/R1](use-cases/UC-007.md), [UC-014/R1](use-cases/UC-014.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PRODUCT_VARIANT_RULES.md#sku-identity). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-012"></a>
## BRL-012 — Lượng sẵn bán

Q là hàng đủ bán còn tại shop, bao gồm R đã dành; A=Q−R. H cách ly và I đang về ngoài Q, không hứa như A; xem còn hàng chưa bảo đảm chốt.

**FR:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023). **Nguồn:** [UC-007/R3](use-cases/UC-007.md), [UC-020/R1](use-cases/UC-020.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#quantity-contract). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-013"></a>
## BRL-013 — Giỏ đúng chủ

Giỏ thuộc own account/session. Xóa dòng giỏ chỉ sửa nháp, không purge đơn đã có.

**FR:** [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008). **Nguồn:** [UC-008/R2](use-cases/UC-008.md).

<a id="brl-014"></a>
## BRL-014 — Khuyến mãi core

Core một mã cấp đơn; tương thích với giảm sản phẩm phải có rule rõ. Full stacking giữ ngoài core.

**FR:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019). **Nguồn:** [UC-009/R1](use-cases/UC-009.md), [UC-022/R1](use-cases/UC-022.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PROMOTION_RULES.md#core-compatibility). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-015"></a>
## BRL-015 — Cam kết và khôi phục quota

Báo giá chưa chiếm lượt. Quota tổng/theo khách kiểm nhất quán cùng đơn; khôi phục theo kết quả/policy một lần, không vì hủy request hoặc retry. Ẩn danh không giả account để né quota.

**FR:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **Nguồn:** [UC-009/R2](use-cases/UC-009.md), [UC-017/R3](use-cases/UC-017.md), [UC-022/R2](use-cases/UC-022.md), [UC-026/R3](use-cases/UC-026.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PROMOTION_RULES.md#usage-restoration). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-016"></a>
## BRL-016 — Nguồn chung khi chốt

Web và POS chốt SKU/giá/quota/snapshot nhất quán trên cùng nguồn tại lúc ghi. Không mặc định quầy thắng, không hứa offline hoặc sổ tồn riêng.

**FR:** [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **Nguồn:** [UC-010/R1](use-cases/UC-010.md), [UC-026/R1](use-cases/UC-026.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#commit-concurrency), [Chi tiết 2](../05-business-rules/ORDER_STATE_RULES.md#order-state-contract). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-017"></a>
## BRL-017 — Retry và định danh tác động

Cùng ý định/event/lần nhận tra kết quả gốc, không tạo tác động lặp. Hai khoản thật hoặc hai đợt nhận khác nhau không gộp vì trùng tiền/SKU. COD chưa thu hoặc online chưa có nguồn không paid.

**FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-010/R3](use-cases/UC-010.md), [UC-011/R2](use-cases/UC-011.md), [UC-020/R3](use-cases/UC-020.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#effect-identity), [Chi tiết 2](../05-business-rules/PAYMENT_RULES.md#source-and-posting). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-018"></a>
## BRL-018 — Bằng chứng thu online

Payment mock đúng intent/amount/event và nguồn hợp lệ mới là căn cứ thu; ảnh/return page không chứng minh paid.

**FR:** [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-011/R1](use-cases/UC-011.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PAYMENT_RULES.md#source-and-posting). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-019"></a>
## BRL-019 — Thu muộn

Thu muộn sau hủy/hết giữ vẫn có lịch sử và nghĩa vụ xử lý; không tự phục hồi đơn, hoàn tiền hoặc giành lại SKU.

**FR:** [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013). **Nguồn:** [UC-011/R3](use-cases/UC-011.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/ORDER_STATE_RULES.md#pos-and-evidence), [Chi tiết 2](../05-business-rules/PAYMENT_RULES.md#source-and-posting). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-020"></a>
## BRL-020 — Tách các chiều trạng thái

Đơn dùng8 trạng thái nguồn; tiền, giao, owner công việc và việc chờ theo dõi riêng. Delivered không chứng minh COD đã về; hủy request chưa là Cancelled.

**FR:** [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **Nguồn:** [UC-012/R3](use-cases/UC-012.md), [UC-013/R2](use-cases/UC-013.md), [UC-015/R3](use-cases/UC-015.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/ORDER_STATE_RULES.md#order-state-contract). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-021"></a>
## BRL-021 — Mốc có nguồn

Giữ nguồn và thời điểm sự kiện khác thời điểm ghi nhận; mốc thiếu đánh dấu chưa rõ, bổ sung giữ dấu vết. Không lấy thời điểm nhập thay mốc thực.

**FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-013/R3](use-cases/UC-013.md), [UC-016/R3](use-cases/UC-016.md), [UC-020/R3](use-cases/UC-020.md), [UC-023/R3](use-cases/UC-023.md), [UC-027/R3](use-cases/UC-027.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PAYMENT_RULES.md#source-and-posting), [Chi tiết 2](../05-business-rules/REPORTING_METRICS.md#reporting-contract). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-022"></a>
## BRL-022 — Vai trò và phạm vi việc

Chỉ6 app role; ORD là subset Sales, role không là headcount hay toàn bộ capability. Quyền queue không tự cấp duyệt tiền/kho.

**FR:** [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030). **Nguồn:** [UC-015/R1](use-cases/UC-015.md), [UC-025/R1](use-cases/UC-025.md).

<a id="brl-023"></a>
## BRL-023 — Bàn giao thực tế

Soạn hàng hoặc shipping label chưa là bàn giao. Cần nguồn xác nhận hàng ra shop; bất định phải tra trước khi nhả hoặc giao lại.

**FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **Nguồn:** [UC-016/R1](use-cases/UC-016.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#commit-concurrency), [Chi tiết 2](../05-business-rules/ORDER_STATE_RULES.md#pos-and-evidence). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-024"></a>
## BRL-024 — Nhả và xuất tồn

Nhả trước xuất chỉ giảm R, không tăng Q. Xuất có nguồn giảm Q/R đúng phần một lần; hàng đã xuất về phải nhận/kiểm, không nhả R đã kết thúc rồi nhập trùng.

**FR:** [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **Nguồn:** [UC-016/R2](use-cases/UC-016.md), [UC-017/R2](use-cases/UC-017.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#release-issue), [Chi tiết 2](../05-business-rules/ORDER_STATE_RULES.md#transition-matrix). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-025"></a>
## BRL-025 — Yêu cầu hủy và kết quả

Quyền gửi đề nghị khác quyền quyết định/thực hiện hủy; ACK chặn giao chưa là hủy xong. Kết quả phải theo bằng chứng mốc giao.

**FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015). **Nguồn:** [UC-017/R1](use-cases/UC-017.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/ORDER_STATE_RULES.md#pos-and-evidence). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-026"></a>
## BRL-026 — Nhận trả và điều kiện

Giữ cả đề nghị bị từ chối và lý do. Nhận vật lý, kiểm, đủ bán và tiền là tác động riêng; đủ điều kiện hoàn không tự nghĩa hàng bán lại được.

**FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021). **Nguồn:** [UC-018/R1](use-cases/UC-018.md), [UC-018/R3](use-cases/UC-018.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#receipts), [Chi tiết 2](../05-business-rules/ORDER_STATE_RULES.md#order-state-contract), [Chi tiết 3](../05-business-rules/RETURN_REFUND_RULES.md#return-eligibility). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-027"></a>
## BRL-027 — Đổi SKU có nguồn

Đổi cần đúng SKU thay được cam kết trước khi hứa. Hết size phải ghi phương án và consent, không ép size gần hoặc tự refund. Workflow đổi đầy đủ giữ ngoài web core.

**FR:** [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021). **Nguồn:** [UC-018/R2](use-cases/UC-018.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/RETURN_REFUND_RULES.md#exchange-boundary). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-028"></a>
## BRL-028 — Trần hoàn tiền

Trần còn hoàn = capture hợp lệ − hoàn xác nhận − nghĩa vụ pending, kiểm nhất quán tại lúc nhận thực hiện. Chưa rõ nguồn thu không tự coi0 hoặc cho hoàn.

**FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **Nguồn:** [UC-019/R1](use-cases/UC-019.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PAYMENT_RULES.md#refund-cap), [Chi tiết 2](../05-business-rules/RETURN_REFUND_RULES.md#refund-link). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-029"></a>
## BRL-029 — Tách request, approve, execute

Capability và authority theo người/action/scope. Admin technical không tự duyệt hoàn/điều chỉnh; hai account cùng owner không thành reviewer độc lập. Thiếu điều kiện thì deny/chờ.

**FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030). **Nguồn:** [UC-019/R2](use-cases/UC-019.md), [UC-021/R1](use-cases/UC-021.md), [UC-025/R2](use-cases/UC-025.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#stock-count), [Chi tiết 2](../05-business-rules/ORDER_STATE_RULES.md#transition-matrix), [Chi tiết 3](../05-business-rules/PAYMENT_RULES.md#refund-workflow), [Chi tiết 4](../05-business-rules/RETURN_REFUND_RULES.md#refund-link). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-030"></a>
## BRL-030 — Nguồn tiền và ghi nội bộ

Nguồn xác nhận thu/hoàn khác internal posting. Pending không là hoàn chắc; bất định tra tác động cũ trước retry. Hoàn tiền không tự cộng hàng.

**FR:** [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **Nguồn:** [UC-019/R3](use-cases/UC-019.md), [UC-023/R2](use-cases/UC-023.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PAYMENT_RULES.md#source-and-posting). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-031"></a>
## BRL-031 — Sổ append-only

StockMovement/MoneyEvent/audit giữ lịch sử; correction có nguồn mới, không sửa/xóa sổ hoặc direct-set projection để ép khớp.

**FR:** [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-020/R2](use-cases/UC-020.md), [UC-021/R2](use-cases/UC-021.md), [UC-023/R3](use-cases/UC-023.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#ledger). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-032"></a>
## BRL-032 — Đối chiếu kiểm kê

So sánh cùng mốc và định nghĩa lượng, request khác apply; retry cùng operation không thêm adjustment.

**FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-021/R3](use-cases/UC-021.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/INVENTORY_RULES.md#stock-count). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-033"></a>
## BRL-033 — Stacking đầy đủ

Ngoài core: cần basis/thứ tự/cap/phân bổ đã quyết định trước áp nhiều ưu đãi. Field cấu hình không tự phê duyệt tổ hợp.

**FR:** [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041). **Nguồn:** [UC-022/R3](use-cases/UC-022.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PROMOTION_RULES.md#core-compatibility). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-034"></a>
## BRL-034 — Tiền gross, phí, net

Tách gross/phí/net và tiền nhận/trả. COD gross350k−phí25k=net325k, không675k; quầy nhận300k−trả50k=250k, không350k. Không suy thành doanh thu pháp định.

**FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-023/R1](use-cases/UC-023.md), [UC-026/R2](use-cases/UC-026.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PAYMENT_RULES.md#collection-and-cod), [Chi tiết 2](../05-business-rules/REPORTING_METRICS.md#cash-and-permissions). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-035"></a>
## BRL-035 — Grain báo cáo

Tổng theo grain/filter/kỳ/as-of/coverage, không nhân tiền do join. Dashboard ngoài core tái dùng định nghĩa số gốc. Thiếu dữ liệu/query lỗi không thành0.

**FR:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037). **Nguồn:** [UC-024/R1](use-cases/UC-024.md), [UC-024/R2](use-cases/UC-024.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/REPORTING_METRICS.md#reporting-contract). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-036"></a>
## BRL-036 — Xuất dữ liệu

Ngoài core: quyền đọc khác tạo/tải file. Export phải đối chiếu được cùng định nghĩa và văn bản không tự thực thi công thức.

**FR:** [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040). **Nguồn:** [UC-024/R3](use-cases/UC-024.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/REPORTING_METRICS.md#cash-and-permissions). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-037"></a>
## BRL-037 — Tranh lệch giao nhận

Giữ cả phản ánh khách và sự kiện carrier. Kết luận cần authority/bằng chứng, claim không tự tạo refund/hủy/nhập tồn.

**FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032). **Nguồn:** [UC-027/R1](use-cases/UC-027.md), [UC-027/R2](use-cases/UC-027.md).

<a id="brl-038"></a>
## BRL-038 — Ảnh và bảng đo

Ảnh/bảng đo/media phải đúng mẫu và có nguồn/quyền sử dụng. Collection không xóa lịch sử. Phần media/collection đầy đủ ngoài core giữ nguyên nguồn.

**FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033). **Nguồn:** [UC-007/R1](use-cases/UC-007.md), [UC-014/R2](use-cases/UC-014.md).

**Refinement thiết kế:** [Chi tiết 1](../05-business-rules/PRODUCT_VARIANT_RULES.md#size-guide). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<a id="brl-039"></a>
## BRL-039 — Yêu cầu mua, liên kết và bàn giao có nguồn

Một request là một ý định mua cụ thể có kênh/nguồn/người nhận/bước thiếu; thiếu địa chỉ vẫn lưu pending, hỏi giá chung chưa là valid request. Nhắn lại/cross-channel cần đối chiếu reference, không auto-merge theo contact. Chuyển đơn phải link một request–order và giữ outcome/lý do/assignee; bàn giao giữ creator, người nhận active đủ quyền và cả mốc thực/ghi, thiếu người nhận giữ chờ.

**FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **Nguồn:** [UC-015/R4](use-cases/UC-015.md).

**Refinement thiết kế:** [Chi tiết 1](../06-system-design/COMMERCE_DECISIONS.md). Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

BRL-007 được refine tại CR001-R1…R6: không dùng profile pointer thay snapshot, không tự chọn mặc định hoặc đồng ý checkout, không ghi sổ từ delivery form. Không thêm BRL trùng, không đổi giá/kho/quota SIM-COM-1.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
