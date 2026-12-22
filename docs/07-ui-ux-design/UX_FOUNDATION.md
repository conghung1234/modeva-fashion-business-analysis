# MODEVA — Nền tảng UI/UX và kiến trúc thông tin

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-104 |
| Phần / trạng thái | bước 07.01 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |

Mục tiêu: storefront thời trang thoáng/dễ mua và khu vận hành rõ việc, dùng cho portfolio Developer Intern +BA Intern. Kế thừa [27 chức năng](../../diagrams/uml/functions/README.md), [navigation bước 06.04](../06-system-design/NAVIGATION_DESIGN.md), [44 Screen ID Proposed](SCREEN_REGISTER.md) và [Design System](../../designs/design-system/DESIGN_SYSTEM.md). Đây là nền tảng bước 07.01. [bước 07.02](CUSTOMER_DISCOVERY.md) thêm6 và [bước 07.03](CUSTOMER_PURCHASE.md) thêm14 và [bước 07.04](ADMIN_DATA.md) thêm10 low/high-fidelity screens Draft; [bước 07.05](ADMIN_OPERATIONS.md) thêm14 view và3 staff refinements; tổng44/44 Screen IDs có design, chưa ứng dụng.

Theo yêu cầu ưu tiên sớm tới UI/UX, thực hiện concept/Draft trước khi API contracts bước 06.05/06 hoàn thành; các API vẫn Planned và là dependency cần bổ sung trước gate8/code. Không gọi prerequisite gốc hoặc toàn Phase6 đã đạt. Không tự lấp policy bằng nội dung UI.

## Cơ sở, mục tiêu trải nghiệm và giả thuyết

Nguồn: [6 proto-persona Phase3](../03-business-process-analysis/PERSONAS.md), [3 journey AS-IS/TO-BE](../03-business-process-analysis/CUSTOMER_JOURNEY.md), yêu cầu/rules/quyền và các tình huống mô phỏng đã có. Không nghiên cứu người dùng mới, phỏng vấn thật, A/B test, funnel analytics hoặc số liệu thiết bị thật. Persona và cảm xúc vẫn giả thuyết; không thêm tuổi/thu nhập/ảnh chân dung hoặc headcount cho dễ kể chuyện.

- Khách nhận biết đúng mẫu/size/màu, hiểu tổng và nhắc giỏ chưa giữ; xem nội dung công bố không ép login. Guest checkout/tra đơn chỉ khi proof/policy đủ; không giả OTP hay quyền từ biết số điện thoại.
- Kết quả đơn/tiền/giao/nhận tách rõ; request khác success, unknown có tham chiếu và cách tra, không đưa thuật ngữ database/callback cho khách.
- Nhân viên thường lệ thấy đúng việc/phần thông tin cần dùng; tác động nhạy cảm có preview/nguồn/quyền, không tăng duyệt mọi sửa nhỏ.
- Báo cáo nêu định nghĩa/grain/kỳ/as-of/coverage và mở dòng nguồn; thiếu/queryfail khác0. Quản trị kỹ thuật tách phê duyệt nghiệp vụ.

## Refine6 persona hiện có

Bảng dưới bổ sung quyết định UI/tác vụ cần thử cho persona gốc; không tạo nguồn nghiên cứu độc lập hoặc đổi lời phỏng vấn. Mọi tác vụ là đề xuất, chưa được chạy với người dùng.

| Persona nguồn | Nhu cầu / quyết định UI | Screen liên quan | Cách kiểm sau này |
|---|---|---|
| [PER-001](../03-business-process-analysis/PERSONAS.md#per-001) | Chọn đúng SKU, hiểu tổng và biết phần chắc/chưa rõ; không phải học thuật ngữ kỹ thuật. Size/màu có tên, guide theo mẫu; breakdown/consent, giỏ chưa giữ và trang tra own intent khi ACK mất. | [SCR-001](SCREEN_REGISTER.md#scr-001), [SCR-002](SCREEN_REGISTER.md#scr-002), [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-004](SCREEN_REGISTER.md#scr-004), [SCR-005](SCREEN_REGISTER.md#scr-005), [SCR-006](SCREEN_REGISTER.md#scr-006), [SCR-007](SCREEN_REGISTER.md#scr-007), [SCR-008](SCREEN_REGISTER.md#scr-008), [SCR-009](SCREEN_REGISTER.md#scr-009), [SCR-043](SCREEN_REGISTER.md#scr-043) | Thử một size hết và một intent chưa rõ; chưa có task run/người dùng thật. |
| [PER-002](../03-business-process-analysis/PERSONAS.md#per-002) | Tìm đúng đơn/dữ liệu lần mua, gửi hậu mãi và đọc nhận/kiểm/quyết định/tiền riêng. Own/proof và snapshot rõ; partial qty/case, lựa chọn đổi chỉ ghi nhu cầu trong core, không full exchange giả. | [SCR-010](SCREEN_REGISTER.md#scr-010), [SCR-011](SCREEN_REGISTER.md#scr-011), [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-013](SCREEN_REGISTER.md#scr-013), [SCR-014](SCREEN_REGISTER.md#scr-014), [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-016](SCREEN_REGISTER.md#scr-016), [SCR-017](SCREEN_REGISTER.md#scr-017) | Thử số liên hệ dùng chung, địa chỉ hiện tại khác snapshot, hàng trả còn chờ kiểm. |
| [PER-003](../03-business-process-analysis/PERSONAS.md#per-003) | Ca quầy/social thường lệ nhanh gọn, ghi đủ nguồn và bàn giao được việc dở. Queue theo người phụ trách, form tối thiểu có phần thiếu, POS không ép account; preview sửa đúng field/mốc. | [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-019](SCREEN_REGISTER.md#scr-019), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-021](SCREEN_REGISTER.md#scr-021), [SCR-023](SCREEN_REGISTER.md#scr-023), [SCR-025](SCREEN_REGISTER.md#scr-025) | Ca đơn giản250k và ca chiếc cuối là hai biến thể mô phỏng riêng, không đo tốc độ từ gallery. |
| [PER-004](../03-business-process-analysis/PERSONAS.md#per-004) | Đúng SKU/lần thực nhận/mốc kiểm; tách đạt/H/I/phần đã dành và authority. Bảng kiểm theo phần, nguồn/effect không lặp; Kho không có nút duyệt/chạy hoàn, approval tồn riêng capability. | [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-022](SCREEN_REGISTER.md#scr-022), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-026](SCREEN_REGISTER.md#scr-026), [SCR-027](SCREEN_REGISTER.md#scr-027), [SCR-028](SCREEN_REGISTER.md#scr-028), [SCR-029](SCREEN_REGISTER.md#scr-029), [SCR-030](SCREEN_REGISTER.md#scr-030) | Nhận9=8 đạt+1 lỗi từ I10; kiểmH→Q không nhận vật lý lại, chưa mặc định có barcode/hardware. |
| [PER-005](../03-business-process-analysis/PERSONAS.md#per-005) | Biết việc thuộc ai, đơn/giao/tiền/claim khác nhau và nguồn nào còn chờ. Timeline nhiều chiều, hủy cần evidence handoff, deny/pending có lý do và đường tra cùng tham chiếu. | [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-019](SCREEN_REGISTER.md#scr-019), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-021](SCREEN_REGISTER.md#scr-021), [SCR-024](SCREEN_REGISTER.md#scr-024), [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-017](SCREEN_REGISTER.md#scr-017), [SCR-034](SCREEN_REGISTER.md#scr-034) | Đã ra shop nhưng Shipping chưa ghi; COD gross350/fee25/net325 ở kỳ sau, không tự chốt số. |
| [PER-006](../03-business-process-analysis/PERSONAS.md#per-006) | Xét ngoại lệ đúng thẩm quyền và đối chiếu số có grain/kỳ/as-of/coverage. Request/approve/execute tách; kiểm độc lập theo người thật; báo cáo mở dòng nguồn, thiếu khác0. | [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-024](SCREEN_REGISTER.md#scr-024), [SCR-030](SCREEN_REGISTER.md#scr-030), [SCR-031](SCREEN_REGISTER.md#scr-031), [SCR-032](SCREEN_REGISTER.md#scr-032), [SCR-033](SCREEN_REGISTER.md#scr-033), [SCR-034](SCREEN_REGISTER.md#scr-034), [SCR-035](SCREEN_REGISTER.md#scr-035), [SCR-036](SCREEN_REGISTER.md#scr-036), [SCR-037](SCREEN_REGISTER.md#scr-037), [SCR-038](SCREEN_REGISTER.md#scr-038) | Nguồn tiền chưa rõ, reviewer không độc lập, report query fail. Không gán owner/Admin vào persona Manager. |

Admin/SH-009 là góc nhìn tác vụ kỹ thuật đã có, không persona thứ7 hoặc thêm nhân viên: xem/cập nhật identity/grant/audit tại SCR-039…041 theo scope. Owner/Admin có thể cùng người, hai account không thành hai reviewer độc lập. Mức kỹ năng/thiết bị/khả năng tiếp cận chưa được đo, không coi smartphone là đặc tính đã nghiên cứu.

## Refine3 hành trình, giữ nguyên ca gốc

| Journey / ca nguồn | Điểm thiết kế và Screens | Ngoại lệ / phản ví dụ |
|---|---|---|
| [CJ-001](../03-business-process-analysis/CUSTOMER_JOURNEY.md#cj-001) / SIM-CJ-01 | Chọn SKU→xem tổng/consent→mock→tra kết quả. Mất phản hồi vẫn tra own intent khi chưa biết Order ID, không thu/tạo đơn mới. [SCR-002](SCREEN_REGISTER.md#scr-002), [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-004](SCREEN_REGISTER.md#scr-004), [SCR-005](SCREEN_REGISTER.md#scr-005), [SCR-006](SCREEN_REGISTER.md#scr-006), [SCR-007](SCREEN_REGISTER.md#scr-007), [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-017](SCREEN_REGISTER.md#scr-017), [SCR-043](SCREEN_REGISTER.md#scr-043) | Nếu đã xác minh thành công thì hiển thị kết quả gốc; lỗi query/unknown không dùng empty hoặc paid giả. |
| [CJ-002](../03-business-process-analysis/CUSTOMER_JOURNEY.md#cj-002) / SIM-CJ-02A / SIM-CJ-02B | Quầy250.000đ trong caA không ép account hoặc duyệt mọi sửa nhỏ. CaB tranh chiếc cuối dùng cùng nguồn cam kết, không ưu tiên quầy. [SCR-023](SCREEN_REGISTER.md#scr-023), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-022](SCREEN_REGISTER.md#scr-022), [SCR-034](SCREEN_REGISTER.md#scr-034) | Thu và handoff có nguồn/mốc riêng; không promise offline hoặc giả chuyến carrier. |
| [CJ-003](../03-business-process-analysis/CUSTOMER_JOURNEY.md#cj-003) / SIM-CJ-03 | M→L hết: ghi nhu cầu/lựa chọn, nhận/kiểm và xét theo policy. Core không có workflow đổi đầy đủ hoặc thu chênh tự động. [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-014](SCREEN_REGISTER.md#scr-014), [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-028](SCREEN_REGISTER.md#scr-028), [SCR-031](SCREEN_REGISTER.md#scr-031), [SCR-016](SCREEN_REGISTER.md#scr-016), [SCR-032](SCREEN_REGISTER.md#scr-032), [SCR-033](SCREEN_REGISTER.md#scr-033) | Có thể reject/chờ/bổ sung, hàng lỗi có thể đủ điều kiện hoàn nhưng vẫnH; refund không tự nhập kho. |

Giữ ca quầy250.000đ/COD350−25=325k từ nguồn gốc, không trộn với dữ liệu component gallery299.000−20.000+25.000=304.000đ hoặc stock specimen khác. Không suy conversion, giảm thời gian/chi phí hoặc KPI actual từ các mẫu.

## Information Architecture và hệ thuật ngữ

| Vùng | Trách nhiệm / điều hướng | Ranh giới |
|---|---|---|
| Cửa hàng công khai | Trang chủ, danh sách/tìm/lọc, chi tiết SKU/size, chính sách/giới thiệu/liên hệ; đăng ký/đăng nhập là điểm vào theo ngữ cảnh | Không lộ bản nháp, PII hoặc Q/R/H/I; ảnh/policy có nguồn, không hứa miễn phí/thời hạn chưa chốt |
| Không gian khách | Giỏ/báo giá, checkout/consent, mock/tra kết quả, hồ sơ/địa chỉ, lịch sử/chi tiết đơn, hủy/trả/đề nghị hoàn/phản ánh | Own/Guest proof; giỏ không giữ/quota; biết Order ID chưa là quyền; không nút staff approval cho khách |
| Vận hành theo nhiệm vụ | Queue/request/đơn/sửa/soạn/POS/hủy, tồn/nhận/kiểm/điều chỉnh, trả/hoàn, đối soát/báo cáo, mã/catalogue | Sales/ORD/Kho/Manager action và field khác nhau; C chưa đủ giữ deny/chờ; Kho không tự approve refund |
| Quản trị kỹ thuật | Nhân viên/identity, grant/thu phiên và audit | Admin technical khác authority kinh doanh; Manager conditional, không tự cấp mọi capability |
| Utilities dùng chung | Thoát phiên; denied/expired recovery an toàn | Không role thứ7 hoặc workspace tự nâng quyền; deep link vẫn recheck server |

Ngôn ngữ khách: “Còn hàng / Hết size / Đang xác minh”, “Tổng dự kiến / Xem lại tổng”, “Yêu cầu đã tiếp nhận / Kết quả đang xác minh”. Ngôn ngữ vận hành dùng định nghĩa đúng nhiệm vụ: “Đủ bán Q / Đã dành R / Khả dụng A / Cách ly H / Đang về I”, nhắc Q đã gồm R. Không dùng một badge xanh để gộp đơn/thu/giao; không nhãn “thành công” cho approve hoặc trả hàng đang chờ.

## Sitemap, Screen Flow và Navigation Flow

| View | Bản xem / nguồn |
|---|---|
| IA/Sitemap gắn44 Screen ID | [SVG](../../diagrams/navigation/ui-sitemap.svg) · [PNG](../../diagrams/navigation/ui-sitemap.png) · [Mermaid](../../diagrams/navigation/ui-sitemap.mmd) |
| Screen Flow:6 đường tác vụ mẫu | [SVG](../../diagrams/navigation/ui-screen-flow.svg) · [PNG](../../diagrams/navigation/ui-screen-flow.png) · [Mermaid](../../diagrams/navigation/ui-screen-flow.mmd) |
| Navigation/proof/quyền tới Screen ID | [SVG](../../diagrams/navigation/ui-navigation-flow.svg) · [PNG](../../diagrams/navigation/ui-navigation-flow.png) · [Mermaid](../../diagrams/navigation/ui-navigation-flow.mmd) |

bước 06.04 views giữ nguyên; các view bước 07.01 là refinement thêm Screen ID, không thay Use Case/Activity/Sequence hoặc coi Screen Flow là state machine. Mũi tên là có thể mở khi đúng ngữ cảnh/quyền, không tự chạy hành động nghiệp vụ ở màn sau. COD/unknown dùng SCR-007 để tra intent; online có nghĩa vụ đủ điều kiện tới SCR-006. Không biết Order ID không được tạo ID/đơn giả để có trang kết quả.

## Quy tắc thiết kế cần giữ

Dùng [18 nhóm component và tokens](../../designs/design-system/DESIGN_SYSTEM.md): trắng/đen/kem, Be Vietnam Pro cho UI/tiền và Lora display, dữ liệu VNĐ chính xác, viewport responsive/keyboard/focus/status/validation. Loading/Empty/Error/Denied/Conflict/Pending được mô tả trong register; Empty chỉ sau đọc đủ nguồn, pending giữ tham chiếu và không tự thu/hoàn/nhập lại. Card/row/bảng chỉ trả field theo scope; disabled có lý do và đường xử lý, không cơ chế authz.

Không dùng dark pattern ép đăng ký, tick consent sẵn, đếm ngược TTL tự chọn, nhãn khan hiếm bịa hoặc ẩn phí chưa đủ nguồn. Có thể giới thiệu mẫu/minh họa nhưng phải ghi mô phỏng; không hiển thị số lượng/đánh giá/doanh số giả như social proof thật. Thời gian/quyền/fees/rounding/window/independent reviewer còn OQ thì giữ Proposed/deny/chờ.

## Kiểm thiết kế và bàn giao

Gallery là mẫu thành phần có Chrome/contrast/glyph/keyboard evidence riêng, không usability test trên44 Screen IDs. bước 07.02/03 có20 màn phía khách/shared, bước 07.04 thêm10 màn [dữ liệu/kho/quyền](ADMIN_DATA.md): wireframe/mockup, Screen Specification và partial trace cho60 customer AC; bước 07.05 bổ sung14 màn và3staff views, hợp120AC có điểm thiết kế/giới hạn tại [UI Review](UI_REVIEW.md); xem [discovery](CUSTOMER_DISCOVERY.md), [purchase](CUSTOMER_PURCHASE.md) và [function coverage](CUSTOMER_FUNCTION_COVERAGE.md) để đọc lý do/giới hạn, không AC Passed. Full wishlist/collections/media theo phạm vi đã hoãn phải giữ Planned, không bật bằng cách vẽ nút giả. API contracts quay lại hoàn thành trước requirement/code gate.

24 OQ và15 nhánh RTM thiếu BRL trực tiếp/11 FR vẫn mở, quantitative NFR010/011 Blocked. Chưa chọn provider/OTP/TTL/fees/window/reviewer/timezone/cut-off hoặc ký baseline. Product/UI–API–MongoDB/UX với người dùng thật/UAT/gate8/deploy Not Run. [Nguồn ux-model.json](ux-model.json), [pipeline](../../scripts/ux_foundation_pipeline.py); sửa nguồn rồi `--write`/`--check`, không sửa riêng view sinh.
