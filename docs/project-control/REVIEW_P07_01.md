# Review bước 07.01 — Nền tảng UI/UX và Design System

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-031 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra/review nội bộ / Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập; không nghiên cứu người dùng thật hoặc app chạy** |
| Phạm vi | Prompt32/bước 07.01, theo steering ưu tiên UI/UX sau bước 06.04 và mục tiêu Developer Intern +BA Intern |

## Đầu ra và quyết định

- [UX Foundation](../07-ui-ux-design/UX_FOUNDATION.md), DOC-SPEC-104: refine6 persona/3 journey Phase3, nhu cầu→quyết định UI→tác vụ cần thử, IA4 vùng và utilities, ngôn ngữ khách/vận hành và nguyên tắc feedback. Admin là góc nhìn công việc kỹ thuật đã có, không persona/headcount mới. Không đổi ca quầy250k hoặc gộp dữ liệu gallery thành nghiên cứu nguồn.
- [Screen Register](../07-ui-ux-design/SCREEN_REGISTER.md), DOC-SPEC-105:44 ID SCR-001…044, gồm39 page/3 dialog/1 drawer/1 state page, phân bổ Proposed cho27 UC/31 core FR. Có purpose/actor/components/fields/validation/buttons/navigation/rules/states và grant từng action. Không44 route hoặc44 màn đã dựng. [CSV](../07-ui-ux-design/screen-trace.csv) chỉ US/AC candidates qua UC∩FR; chưa từng-AC→Screen validation hoặc detailed Screen Specification. BRL chỉ lấy UC/Rn có FR giao thật, không kéo mọi rule để lấp gap.
- [IA/Sitemap](../../diagrams/navigation/ui-sitemap.svg), [Screen Flow](../../diagrams/navigation/ui-screen-flow.svg), [Navigation Flow](../../diagrams/navigation/ui-navigation-flow.svg):3 view gắn Screen ID, SVG/PNG/Mermaid chỉnh sửa; giữ toàn bộ view bước 06.04. Mũi tên là điểm có thể điều hướng đủ quyền/ngữ cảnh, không nghiệp vụ chạy tự động hoặc state transition.
- [Design System](../../designs/design-system/DESIGN_SYSTEM.md), DOC-SPEC-106: trắng/đen/kem, typography Be Vietnam Pro cho UI/tiền và Lora display, spacing/grid/radius/breakpoint,44px control target theo lựa chọn MODEVA,14 cặp contrast và18 component contracts. Logo SVG gốc từ tọa độ M gấp nếp, wordmark outline từ Lora có OFL;4 biến thể ink/reverse/mark, không dùng logo thương hiệu khác.
- [Asset Credits](../../designs/design-system/ASSET_CREDITS.md), DOC-SPEC-107:4 font file self-host +2 OFL nguyên bản, manifest source/git blob/SHA-256. Kiểm glyph tiếng Việt mẫu; phát hiện Lora thiếu ₫ nên tiền dùng Be Vietnam Pro. Không stock photo/ảnh thương hiệu hoặc chân dung thật; motif gallery là SVG/CSS hình học gốc. Ảnh thời trang cho phần mockup tiếp chưa chọn/chưa sử dụng.
- [Gallery HTML](../../designs/design-system/index.html), [desktop preview](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/design-system/previews/overview-desktop.png), [mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/design-system/previews/style-guide-mobile.png): mẫu component mở offline, có form lỗi/khôi phục, select/SKU/quantity/pricing/table/pagination/status/tabs/timeline/dialog/drawer/navigation. JS chỉ thay mẫu cục bộ; không HTTP/API/storage/auth thật/đơn/kho/tiền. Giá299−20+25=304k và stock specimen ghi rõ mô phỏng, không policy/seed/report database.

bước 06.05/06 API prerequisite gốc chưa làm. Theo DEC-096/097 và yêu cầu hiện hành, chỉ thực hiện concept/Draft UI/UX; API vẫn Planned và cần bổ sung trước gate8/code, không gọi toàn Phase6 hoặc prerequisite đã đạt. Dùng tên MODEVA — Fashion Commerce & Store Operations và phạm vi core hiện hành, không mở full wishlist/media/NCC-PO/dashboard/export/exchange/stacking qua UI.

## Kiểm đã thực hiện

| Kiểm | Kết quả thực tế / giới hạn |
|---|---|
| Tokens/logo/guide | `design_system_pipeline.py --check`:14 cặp contrast sRGB đạt ngưỡng khai báo,18 component contracts,4 font/glyph sample/license digest và8 output deterministic. Contrast token không là full WCAG conformance |
| Browser gallery | Chrome headless thật, phiên bản và source hashes trong [qa-evidence.json](../../designs/design-system/qa-evidence.json).320/390/768/1024/1440 CSS px không tràn ngang body, control chính44px; font local/VNĐ, invalid field+linked error+recovery, quantity bounds, Arrow/Home/End tabs Passed |
| Keyboard/modal | Tab/Shift+Tab giữ focus trong dialog/drawer, Escape đóng và trả focus trigger; reduced-motion, skip link, outline và32 keyboard stops không bị che hoàn toàn Passed. Đã sửa vòng focus ở modal sau kiểm ban đầu; không gắn kết quả này cho các màn chưa dựng |
| Offline/feedback | Không pageerror/request failed/HTTP request ngoài khi mở và thử gallery. Unknown giữ tham chiếu, empty khác lỗi/nguồn thiếu; chỉ phản hồi component, không giả giao dịch thành công. Source hashes được kiểm lại sau bổ sung link UX/register |
| UX source-view | `ux_foundation_pipeline.py --check`:44 ID đúng thứ tự/duy nhất,27 UC/31 core FR, role/action có nguồn, nav targets/6 paths hợp lệ, states và Planned status;14 output khớp gồm2 tài liệu/CSV/3 view và2 appendix Phase3 |
| Negative design guards |10 mutant trong bộ nhớ bị từ chối: text contrast thấp, thiếu component, thiếu/duplicate Screen ID, Admin mặc định duyệt refund, callback mock thành human action, bật export hoãn, wireframe Done giả, target Screen không có, thêm persona. Không sửa nguồn để thử |
| Xem hình | Đã mở desktop overview, phần component/pricing/table/status và mobile top; mở3 PNG sơ đồ UI.6 PNG gallery/diagram decode/verify Passed; SVG XML/label width được renderer kiểm. Các diagram preview vẽ trực tiếp từ JSON, chưa Mermaid/Draw.io engine |
| Regression phù hợp | `check_process_artifacts.py`, `system_flow_design.py --check`, `traceability_pipeline.py --check` Passed;24 OQ giữ8 partial/16 Open,103 RTM paths/41 FR/39 yêu cầu loại khác và lớp detailed Screen/API/TC còn Planned. Không rerun workbook/BPMN editor khi nguồn tương ứng không đổi |
| Bảo toàn | Đối chiếu base9749a43:707 file cũ, chỉ12 file cho phép thay (tracking/identity/ID/.gitattributes và2 appendix). Nguyên thân6 persona/3 journey cũ khớp.80 yêu cầu/27 UC/40 US/120 AC/38 BRL/quyền/RTM/Excel/MongoDB và mọi sơ đồ trước lượt không đổi; Activity vẫn1 final System, Sequence vẫn1 actor+4 BCE |
| Tài liệu | Passed219 Markdown/158 business Document ID duy nhất/12283 local links và explicit anchors; UTF-8/replacement-character/limited secret patterns và diff check. Không kiểm URL ngoài hoặc sản phẩm |

Hai pipeline và Chrome QA là công cụ tài liệu/thiết kế, chưa MODEVA app. `.gitattributes` thêm LF cho HTML/CSS/JS thiết kế và binary font; chỉ font-license giữ byte nguồn/trailing space qua exception scoped, không tắt whitespace check toàn repository. Font/OFL không sửa để làm kiểm Git sạch.

## Giới hạn và bàn giao

Chưa wireframe/mockup/Screen Specification chi tiết của44 screen, exact AC→Screen validation hoặc baseline RTM. Screen layer trong workbook hiện hành giữ Planned ở mức detailed validation; register có ID/phân bổ sơ bộ thật và được ghi rõ Proposed. Không gọi kiểm candidate overlap là mọi AC đã được thực hiện.15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 cần refinement đúng nguồn trước code vẫn mở.

24 OQ, quantitative NFR010/011 Blocked OQ-021/022 và identity/Guest proof/OTP/provider/TTL/windows/fees/rounding/authority/reviewer/timezone/cut-off/mốc trạng thái vẫn có điều kiện. Không tự chốt số phút/ngày, miễn phí, reviewer độc lập từ hai account cùng người hoặc quyền nghiệp vụ cho Admin technical. Thiếu điều kiện thì deny/chờ, không dùng thành phần đẹp để che gap.

Chưa test screen reader, full WCAG conformance,200% browser zoom, Safari/Firefox hoặc người dùng thật. Target44px là quyết định thiết kế, không gọi44px là ngưỡng WCAG AA bắt buộc. Browser QA chỉ trên gallery và các viewport/case đã ghi. **Application/API/MongoDB/transaction/permission/race/user UX/UAT/gate8/deploy: Not Run.**

Đã push riêng và kiểm HEAD/remote main sau mỗi nhóm: A [bb9e5f6](https://github.com/conghung1234/modeva-fashion-commerce/commit/bb9e5f687ae6584da90895a1d1a1558204e7922b) Design System/gallery; B [30436ef](https://github.com/conghung1234/modeva-fashion-commerce/commit/30436ef5ab6759fa822ff2d220ec28988762504a) UX/register/flows. C README/review/tracking commit sau kiểm; mã cuối tra Git log/remote để tránh tự tham chiếu.

Bước tiếp khi được giao: **bước 07.02** wireframe/mockup nhóm khám phá sản phẩm và tài khoản theo core, dùng lại SCR-001/002/003/008/009/010 và Design System, đủ viewport/states, nguồn asset và Screen Specification/exact AC mapping có căn cứ. Phần ngoài core vẫn hoãn nếu chưa có quyết định chọn. Tiếp DOC-SPEC-108/SCR-045 khi có nội dung thật; chưa tự bước 07.02 hoặc API.
