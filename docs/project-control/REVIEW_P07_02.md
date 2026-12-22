# Review bước 07.02 — Wireframe/mockup khám phá sản phẩm và tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-032 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra core và review nội bộ / Designed-Draft-Proposed |
| Bằng chứng | MÔ PHỎNG phục vụ học tập; chưa hệ thống bán hàng hoặc nghiên cứu người dùng thật |
| Phạm vi | Prompt33/bước 07.02, theo steering ưu tiên core/UI và các feature đã hoãn |

## Đầu ra được kiểm

[Mockup HTML và screenshot gallery](../../designs/mockups/customer-discovery/README.md), [wireframe](../../designs/wireframes/customer-discovery/README.md), [tổng quan DOC-SPEC-108](../07-ui-ux-design/CUSTOMER_DISCOVERY.md) và6 Screen Specifications DOC-SPEC-109…114. Dùng lại SCR-001/002/003/008/009/010, không cấp Screen ID theo viewport hoặc modal size.38 màn khác vẫn Planned;44 ID toàn register giữ nguyên. Cùng renderer/bố cục,2 entry fidelity, local assets/fonts, không cần Figma để xem/chỉnh.

Trang chủ có editorial/đường khám phá; danh sách có search/category/price/size/color/sort/pagination; chi tiết có SKU/bảng đo/quantity/availability; account có form validation/show-password/error summary; own profile có địa chỉ/draft/reset/preview. Tương tác chỉ fixture/DOM, không giả account/cart/save success. Public availability không raw Q/R/H/I; hết, không kinh doanh và unknown khác nhau; xem chưa giữ hàng.

Một PNG triptych AI tạo riêng bằng image_gen, có [prompt/mode/nguồn/usage](../../designs/mockups/customer-discovery/assets/generation.json) và nhãn trong prototype. Giữ nguyên PNG; CSS bố trí riêng từng panel, không lấy ảnh thương hiệu/khách thật. Đã xem ảnh gốc và screenshot desktop/mobile/tablet để kiểm bố cục/chữ/ảnh; sửa vùng hiển thị hero để không lẫn panel kế bên. Logo/fonts/OFL kế thừa Design System, không đổi asset nguồn cũ.

[Trace CSV](../07-ui-ux-design/customer-discovery-trace.csv) có21 Screen–AC links/18 AC duy nhất:19 Partial-UI +2 Deferred-server, giải thích từng giới hạn và FR giao đúng. Mỗi spec có mục đích, actor, components/layout, field/type/required/validation, button action, navigation, BRL/permission/requirements, errors và7 state. Candidate allocation bước 07.01 vẫn ghi candidate; không đổi RTM workbook thành AC Passed. FR-031 điểm vào thông tin ở home chưa hoàn tất màn chính sách.

## Kiểm tra thực chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| `node scripts/customer_discovery_qa.cjs --write`, rồi `--check` | Passed trong Chrome headless:60 tổ hợp layout (2 fidelity×6 màn×5 widths320/390/768/1024/1440), không tràn ngang body và controls chính44px;96 render states (2×6×8).36 normal screenshot ở390/768/1440 +4 trạng thái tương tác, hash nguồn/ảnh trong evidence |
| Search/filter/sort/pagination | Passed trên fixture: trang2 với1 mẫu/trang; sort giá, giữ filter; ngà-S không kinh doanh không match; đen-M match; giá500k→300k báo lỗi; filter mobile mở/đóng |
| SKU/guide/quantity | Passed trên fixture: SKU không bán/hết bị disable; unknown không bật preview; quantity0 không hợp lệ, chọn M/2 chỉ xem trước; size dialog Tab/Shift+Tab/Escape/focus return |
| Account/profile forms | Passed trong prototype: submit trống → summary focus + lỗi liên kết; dữ liệu giả hợp lệ phục hồi; password reveal; chưa gửi/chưa lưu; không localStorage/sessionStorage/cookie. Đây không proof/phiên/persistence thật |
| Local rendering | Passed: ảnh/font local load; không external HTTP/request failure/page error; skip là keyboard stop đầu, reduced-motion tắt transition. Không screen-reader/full WCAG audit |
| `customer_discovery_pipeline.py --check` | Passed6 spec/21 trace row/18 AC/8 view sinh; known UC/FR/AC, simulation/status, mandatory fields và source/screenshot hash thật |
| `ux_foundation_pipeline.py --check` | Passed44 ID/27 UC/31 FR/6 role,6 low/high Designed-Draft với file spec/previews có thật;38 Planned;14 source/views đồng bộ |
| Regression tài liệu | Passed `check_process_artifacts.py`, `system_flow_design.py --check`, `traceability_pipeline.py --check`, `design_system_pipeline.py --check`, `check_documents.py` và staged diff check.24 OQ không đổi;8 partial/16 Open, trace downstream chưa có giữ Planned |

QA `--check` chạy lại các tương tác, đồng thời đối chiếu hash nguồn với screenshot đã chụp; không chỉ đọc file rồi ghi Passed. [Evidence](../../designs/mockups/customer-discovery/qa-evidence.json) ghi phạm vi/browser/hash từng artifact. Public state forced bằng review selector là kiểm trình bày, không gây lỗi server/quyền thực. Validation home không áp dụng vì chỉ đọc; empty ở auth form là draft, không tập tài khoản rỗng. Các form/loading/permission không render PII khi state không cho phép; đây vẫn chưa là security guard thật.

## Bảo toàn và giới hạn

Đối chiếu baseline `f8c60b0`: nguồn nghiệp vụ/yêu cầu/quyền/80 requirements/27 UC/40 US/120 AC/38 BRL, MongoDB design, Activity/Sequence/ERD cũ giữ nguyên. Thay đổi file cũ trong nhóm A chỉ `.gitattributes`, UX register/foundation/source/CSV/pipeline và footer sitemap UI SVG/PNG. Activity vẫn1 final System; Sequence1 actor+2 Boundary+1 Control+1 Entity, không chỉnh UML để hợp bản mẫu.

Wishlist/full collection/media quản trị vẫn Planned theo core đã hoãn, giữ nội dung gốc. bước 07.03 chưa thực hiện. API bước 06.05/06, gate8, UI–API–MongoDB/auth/session/transaction/race/ownership/revocation/UAT/deploy Not Run. Chưa thử với người dùng thật, Safari/Firefox, screen reader hoặc200% zoom. Ngưỡng search/maxlength/giá và identity/password/address policy chỉ là concept, chưa business approval hoặc API contract.

24 OQ/15 nhánh RTM thiếu BRL trực tiếp/11 FR, FR-004 refinement và quantitative NFR010/011 Blocked giữ nguyên. Chưa chọn OTP/provider/TTL/fees/window/rounding/authority/reviewer/timezone/cut-off. Query/giỏ không reserve; profile không thay snapshot đơn; Admin technical không tự business approval.

## Git và bàn giao

A [ac87a5d](https://github.com/conghung1234/modeva-fashion-commerce/commit/ac87a5d525944a1754e1db4245e8fff6e09db353) prototype/spec/assets/QA/register đã push riêng `main` và HEAD khớp remote. B README/review/tracking được commit/push sau kiểm, hash cuối tra Git log/remote để tránh tự tham chiếu. Không force/rewrite hoặc ứng dụng/deploy ngoài phạm vi.

Tiếp **bước 07.03** chỉ khi được giao: wireframe/mockup nhóm mua hàng và đơn khách, giữ Screen ID/Design System, thanh toán mock, tình trạng đơn/tiền/giao riêng, policy chưa chốt không bịa; review/full exchange vẫn hoãn theo scope. Tiếp DOC-SPEC-115/SCR-045/DEC-101/CTRL-REVIEW-033 khi có nội dung thật, không tự cấp API/TC chưa thiết kế.
