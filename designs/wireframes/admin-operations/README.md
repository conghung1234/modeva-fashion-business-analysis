# MODEVA — Wireframe vận hành core P07-05

**MÔ PHỎNG / Designed-Draft-Proposed.**14 màn còn lại +3 staff views dùng chung. Không app/API/database hoặc tác động thu/hoàn/kho thật.

[Mở HTML local](index.html) · [Prototype chung](../../prototypes/index.html) · [Screen specs](../../../docs/07-ui-ux-design/ADMIN_OPERATIONS.md) · [UI review](../../../docs/07-ui-ux-design/UI_REVIEW.md)

Clone repo rồi mở index.html trực tiếp, không cài dependencies, account hoặc server. GitHub chỉ xem source/ảnh, chưa website deploy. Chọn màn/actor/state/ca Given ở thanh review. C mặc định không đủ quyền; ca authorized ghi rõ Given, không cấp quyền server. Staff views15/16/17 ở đây, customer views vẫn tại module customer-purchase.

Có thể thử: lọc queue, nhập yêu cầu thiếu địa chỉ, xem drawer sửa note, soạn đúng SKU, POS và tiền thối, mở phiếu đề nghị hoàn, xem kế hoạch/tra hoàn MOCK, đổi snapshot/kênh/metric và drilldown. Mọi submit là preview, không thành công giả. Native dialog hỗ trợ Escape/Tab/focus return. Không nhập dữ liệu thật.

| Screen / tên |390px |768px |1440px |
|---|---|---|---|
|[SCR-015 — Hồ sơ trả & việc còn](../../../docs/07-ui-ux-design/screens/SCR-015.md)|[390](previews/SCR-015-390.png)|[768](previews/SCR-015-768.png)|[1440](previews/SCR-015-1440.png)|
|[SCR-016 — Đề nghị hoàn / nhân viên](../../../docs/07-ui-ux-design/screens/SCR-016.md)|[390](previews/SCR-016-390.png)|[768](previews/SCR-016-768.png)|[1440](previews/SCR-016-1440.png)|
|[SCR-017 — Xử lý phản ánh giao nhận](../../../docs/07-ui-ux-design/screens/SCR-017.md)|[390](previews/SCR-017-390.png)|[768](previews/SCR-017-768.png)|[1440](previews/SCR-017-1440.png)|
|[SCR-018 — Hàng đợi công việc](../../../docs/07-ui-ux-design/screens/SCR-018.md)|[390](previews/SCR-018-390.png)|[768](previews/SCR-018-768.png)|[1440](previews/SCR-018-1440.png)|
|[SCR-019 — Tiếp nhận yêu cầu mua](../../../docs/07-ui-ux-design/screens/SCR-019.md)|[390](previews/SCR-019-390.png)|[768](previews/SCR-019-768.png)|[1440](previews/SCR-019-1440.png)|
|[SCR-020 — Chi tiết đơn vận hành](../../../docs/07-ui-ux-design/screens/SCR-020.md)|[390](previews/SCR-020-390.png)|[768](previews/SCR-020-768.png)|[1440](previews/SCR-020-1440.png)|
|[SCR-021 — Sửa đơn có kiểm soát](../../../docs/07-ui-ux-design/screens/SCR-021.md)|[390](previews/SCR-021-390.png)|[768](previews/SCR-021-768.png)|[1440](previews/SCR-021-1440.png)|
|[SCR-022 — Soạn & bàn giao](../../../docs/07-ui-ux-design/screens/SCR-022.md)|[390](previews/SCR-022-390.png)|[768](previews/SCR-022-768.png)|[1440](previews/SCR-022-1440.png)|
|[SCR-023 — Bán tại quầy](../../../docs/07-ui-ux-design/screens/SCR-023.md)|[390](previews/SCR-023-390.png)|[768](previews/SCR-023-768.png)|[1440](previews/SCR-023-1440.png)|
|[SCR-024 — Xét yêu cầu hủy](../../../docs/07-ui-ux-design/screens/SCR-024.md)|[390](previews/SCR-024-390.png)|[768](previews/SCR-024-768.png)|[1440](previews/SCR-024-1440.png)|
|[SCR-031 — Xét điều kiện trả](../../../docs/07-ui-ux-design/screens/SCR-031.md)|[390](previews/SCR-031-390.png)|[768](previews/SCR-031-768.png)|[1440](previews/SCR-031-1440.png)|
|[SCR-032 — Xét đề nghị hoàn](../../../docs/07-ui-ux-design/screens/SCR-032.md)|[390](previews/SCR-032-390.png)|[768](previews/SCR-032-768.png)|[1440](previews/SCR-032-1440.png)|
|[SCR-033 — Thực hiện & tra hoàn MOCK](../../../docs/07-ui-ux-design/screens/SCR-033.md)|[390](previews/SCR-033-390.png)|[768](previews/SCR-033-768.png)|[1440](previews/SCR-033-1440.png)|
|[SCR-034 — Đối soát tiền & COD](../../../docs/07-ui-ux-design/screens/SCR-034.md)|[390](previews/SCR-034-390.png)|[768](previews/SCR-034-768.png)|[1440](previews/SCR-034-1440.png)|
|[SCR-035 — Thống kê core](../../../docs/07-ui-ux-design/screens/SCR-035.md)|[390](previews/SCR-035-390.png)|[768](previews/SCR-035-768.png)|[1440](previews/SCR-035-1440.png)|
|[SCR-036 — Dòng nguồn báo cáo](../../../docs/07-ui-ux-design/screens/SCR-036.md)|[390](previews/SCR-036-390.png)|[768](previews/SCR-036-768.png)|[1440](previews/SCR-036-1440.png)|
|[SCR-037 — Khuyến mãi & mã core](../../../docs/07-ui-ux-design/screens/SCR-037.md)|[390](previews/SCR-037-390.png)|[768](previews/SCR-037-768.png)|[1440](previews/SCR-037-1440.png)|

![MODEVA POS / mô phỏng](previews/SCR-023-1440.png)

Reuse Design System/font/logo và ảnh AI gốc P07-02, không tải asset ngoài. [Credits](../../design-system/ASSET_CREDITS.md) · [AI image source/prompt](../../mockups/customer-discovery/README.md). Ảnh sản phẩm không chứng nhận tồn, chất liệu hoặc nhà cung cấp thật.

[Chrome evidence](../../mockups/admin-operations/qa-evidence.json):170layout/272state/204role/114scenario,22functional groups,110screenshot gồm102normal của17×3×2 +6exception +2hub. Cùng316ảnh ở4manifest; kiểm raw-index hash bằng scripts/check_design_evidence.py. Không authzserver/concurrency/UAT/fullWCAG.

API P06-05/06 và gate8 chưa xong, app implementation Not Started/product Not Run.24 OQ/directrule gaps/NFR Blocked giữ nguyên; toàn bộ authority/policy/money/source là ca Given. [Nguồn](../../../docs/07-ui-ux-design/admin-operations.json), [pipeline](../../../scripts/admin_operations_pipeline.py), [QA](../../../scripts/admin_operations_qa.cjs).
