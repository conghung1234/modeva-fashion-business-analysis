# MODEVA — Khám phá sản phẩm và tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-108 |
| Phần / trạng thái | bước 07.02 / Designed-Draft-Proposed / MÔ PHỎNG học tập |
| Implementation / Product Test | Not Started / Not Run |

Wireframe và mockup6 màn core xem được bằng HTML cục bộ, kế thừa [Design System](../../designs/design-system/DESIGN_SYSTEM.md). Ảnh AI riêng, fixture2 mẫu, giá/size/hồ sơ giả lập; chưa ứng dụng bán hàng, xác thực, MongoDB hoặc deploy.

[Mở mockup](../../designs/mockups/customer-discovery/index.html) · [Mở wireframe](../../designs/wireframes/customer-discovery/index.html) · [Cách sử dụng/nguồn ảnh](../../designs/mockups/customer-discovery/README.md) · [Preview trang chủ](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-001-1440.png)

Tải repository rồi mở index.html bằng Chrome/Edge. Thanh review đầu trang chọn Screen ID/state; không phải menu sản phẩm. Có3 viewport screenshot390/768/1440, layout kiểm thêm320/1024. API bước 06.05/06 thiếu được giữ dependency theo steering ưu tiên UI; thiết kế vẫn Draft, chưa đạt prerequisite/gate8 để code app.

## Màn đã thiết kế

| Screen / đặc tả | Wireframe / mockup | Trace |
|---|---|---|
| [SCR-001 — Trang chủ](screens/SCR-001.md) | Designed-Draft / Designed-Draft | AC-013, AC-014, AC-015 |
| [SCR-002 — Danh sách và tìm sản phẩm](screens/SCR-002.md) | Designed-Draft / Designed-Draft | AC-013, AC-014, AC-015, AC-016, AC-017, AC-018 |
| [SCR-003 — Chi tiết sản phẩm và SKU](screens/SCR-003.md) | Designed-Draft / Designed-Draft | AC-019, AC-020, AC-021 |
| [SCR-008 — Đăng ký Customer](screens/SCR-008.md) | Designed-Draft / Designed-Draft | AC-001, AC-002, AC-003 |
| [SCR-009 — Đăng nhập đúng phạm vi](screens/SCR-009.md) | Designed-Draft / Designed-Draft | AC-004, AC-005, AC-006 |
| [SCR-010 — Hồ sơ và địa chỉ hiện hành](screens/SCR-010.md) | Designed-Draft / Designed-Draft | AC-010, AC-011, AC-012 |

6 spec DOC-SPEC-109…114 đủ mục đích/actor/components/fields/validation/actions/navigation/rules/errors/states/permission/requirements. Reuse6 ID trong44 ID; không nhân màn theo viewport hoặc modal size.38 màn khác vẫn Planned.

## Trải nghiệm và ranh giới

- Public: trang chủ → danh sách → chi tiết; không ép đăng nhập. Từ khóa/danh mục/giá/size/màu, sort và pagination hoạt động trên fixture. Giá nguyên/BigInt, không float money. Bộ lọc size–màu cùng tổ hợp thực bán.
- SKU: khác không kinh doanh/hết/chưa rõ/còn; bảng đo riêng từng mẫu, dialog keyboard/Escape/focus return; query/preview chưa giữ hàng. Giỏ SCR-004 là handoff bước 07.03, không fake cart success.
- Account: đăng ký/đăng nhập là form concept email/password chưa chốt provider/proof, không role selector. Validation có summary/focus và inline, cho password manager/paste. Submit hợp lệ chỉ thông báo chưa gửi, không account/session success.
- Own profile/địa chỉ: xem fixture SIM-CUST-A, draft/reset/preview; không lưu hoặc sửa snapshot đơn cũ. Permission view không render PII, conflict yêu cầu đọc lại. Đây là design state, chưa server authz/CAS.
- Low fidelity dùng cùng bố cục/interaction nhưng ô ảnh wireframe và font/trang trí trung tính; high fidelity dùng token/logo/fonts và ảnh AI. Hai entry giữ một nguồn layout để tránh lệch fields/actions. Không gọi wireframe là app chạy.

Full wishlist FR-034, full collection/media quản trị theo phạm vi hoãn vẫn Planned; không thêm tim yêu thích giả. Danh mục công khai thuộc core đã có. Không xóa nội dung gốc hoặc đổi27 UC/31 FR/40 US/120 AC/38 BRL chỉ để thu scope.

## Trace và bằng chứng

[Exact presentation trace CSV](customer-discovery-trace.csv):21 liên kết Screen–AC cho18 AC duy nhất,19 Partial-UI +2 Deferred-server. Mỗi dòng lý do/giới hạn và FR giao đúng; không thay RTM hoặc biến candidate allocation thành AC Passed. FR-031 điểm vào thông tin ở home chưa hoàn tất AC chính sách. API/TC Planned, implementation Not Started, product Test Not Run.

[Chrome evidence](../../designs/mockups/customer-discovery/qa-evidence.json):60 kiểm layout (2 fidelity×6 screen×5 widths),96 render states (2×6×8),40 screenshot artifact (36 normal +4 trạng thái thực tương tác) và kiểm hành vi nêu trong evidence. Có hash nguồn/ảnh để phát hiện stale. Kiểm disabled/input/SKU/error/filter/focus và no storage/external requests chỉ thuộc prototype, không full WCAG hoặc kiểm quyền/DB/race thật. Chưa usability với người thật hoặc Simulated UAT sản phẩm.

Input maxlength/giới hạn giá/search/sort ở đây là đề xuất UI cho fixture, cần chốt lại contract/normalization/auth/address policy trước code. Không SLA/performance hoặc sign-off;24 OQ/15 nhánh RTM thiếu BRL trực tiếp/NFR010-011 Blocked giữ nguyên.

Nguồn: [customer-discovery.json](customer-discovery.json), [pipeline](../../scripts/customer_discovery_pipeline.py), [UX register](SCREEN_REGISTER.md), [source nguyên tắc](UX_FOUNDATION.md). Chỉ dừng bước 07.02, không tự bước 07.03.

## Cập nhật kết nối từ bước 07.03

[Mua hàng/đơn/shared](CUSTOMER_PURCHASE.md) đã có14 màn bổ sung và [customer function coverage](CUSTOMER_FUNCTION_COVERAGE.md). Header có link giỏ mẫu; sau chọn SKU có đường xem thiết kế giỏ, profile có link đơn mua, footer có chính sách. Các link chỉ mở fixture có sẵn, không truyền PII, tạo cart line hoặc chứng minh phiên. 6 spec ở phần này ghi scope bước 07.02; handoff Planned ở thời điểm đó nay có bản mẫu bước 07.03, không đổi API/implementation/Product Test còn Planned/Not Started/Not Run.

bước 07.04 thêm10 màn [catalogue/kho/nhân viên/quyền](ADMIN_DATA.md); tổng30 Screen ID có thiết kế,14 màn còn Planned. Counts và giới hạn6 spec bước 07.02 phía trên giữ nghĩa snapshot của phần đó, không tuyên bố backend đã chạy.
