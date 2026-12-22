# MODEVA — Design System v0.1

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-106 |
| Phần / trạng thái | bước 07.01 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |

[Mở component gallery](index.html) · [Token source](tokens.json) · [Component contracts](components.json) · [Logo source](logo-source.json) · [Asset credits](ASSET_CREDITS.md). Đây là tài liệu thiết kế HTML/CSS và mẫu tương tác cục bộ, chưa ứng dụng MODEVA hoặc demo UI–API–database.

## Hướng nhận diện

Trắng/đen/kem, nhiều khoảng thở, đường nét gọn. Lora cho tiêu đề mang sắc thái thời trang; Be Vietnam Pro cho nội dung, số và thao tác tiếng Việt. Không dùng toàn chữ hoa ở nội dung dài. Icon chỉ bổ trợ nhãn; trạng thái nghiệp vụ rõ bằng chữ, không chỉ màu hoặc chuyển động. Khu khách ưu tiên khám phá/chọn SKU/tổng; vận hành ưu tiên queue, bảng, nguồn/mốc và action đúng quyền. Không sao chép bố cục/logo thương hiệu khác.

Logo là cấu trúc M gấp nếp tự vẽ từ tọa độ, wordmark MODEVA được xuất đường nét từ Lora500 có license. [Logo ink](assets/logo-ink.svg) · [Logo reverse](assets/logo-reverse.svg) · [Mark](assets/mark-ink.svg) · [Mark reverse](assets/mark-reverse.svg). SVG giữ nền trong suốt; không kéo méo/đổi nét/thêm bóng hoặc đặt trên ảnh thiếu nền đỡ. Clear space20 đơn vị trên lưới80; min mark24px/lockup144px là lựa chọn thiết kế cần thử ở UI thực. Tên truy cập MODEVA; icon trang trí cạnh chữ phải aria-hidden.

## Tokens và tương phản

Màu trung tính làm nền; xanh/lục/vàng/đỏ chỉ phản hồi ngữ nghĩa. Border nhạt chỉ chia vùng trang trí, input boundary dùng border-strong. Disabled không được dùng làm text thông tin hoạt động. Focus xanh3px, offset3px, không bị header/footer che.

| Token | Hex |
|---|---|
| `canvas` | `#F7F5F0` |
| `surface` | `#FFFFFF` |
| `ink` | `#20221F` |
| `muted` | `#65685F` |
| `border` | `#DADCD4` |
| `border_strong` | `#787E72` |
| `sand` | `#EDE5D8` |
| `sand_ink` | `#5B4731` |
| `primary` | `#20221F` |
| `primary_hover` | `#383C34` |
| `on_primary` | `#FFFFFF` |
| `focus` | `#245D8F` |
| `success` | `#1E6048` |
| `success_bg` | `#E9F4EC` |
| `warning` | `#765019` |
| `warning_bg` | `#FFF3DC` |
| `danger` | `#A03032` |
| `danger_bg` | `#FDEDEE` |
| `info` | `#2E5277` |
| `info_bg` | `#EDF3FA` |
| `disabled` | `#E7E9E3` |
| `disabled_ink` | `#777C70` |

| Cặp sử dụng | Contrast tính từ sRGB | Ngưỡng kiểm |
|---|---|---|
| Body/canvas | 14.713:1 | 4.5:1 |
| Body/surface | 16.03:1 | 4.5:1 |
| Secondary text | 5.678:1 | 4.5:1 |
| Secondary text/canvas | 5.211:1 | 4.5:1 |
| Primary button | 16.03:1 | 4.5:1 |
| Primary hover | 11.266:1 | 4.5:1 |
| Warm badge | 7.028:1 | 4.5:1 |
| Success text | 6.597:1 | 4.5:1 |
| Pending text | 6.517:1 | 4.5:1 |
| Error text | 6.251:1 | 4.5:1 |
| Information text | 7.261:1 | 4.5:1 |
| Focus ring / white | 6.914:1 | 3:1 |
| Focus ring / cream | 6.346:1 | 3:1 |
| Input boundary | 4.178:1 | 3:1 |

Các ngưỡng text thường4.5:1, text lớn3:1 và non-text cần3:1 theo phạm vi áp dụng của WCAG. Đây là kiểm cặp token, chưa kết luận toàn ứng dụng đạt WCAG AA. [W3C contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). MODEVA chọn target44px mặc định; WCAG2.5.8 AA tối thiểu24px có ngoại lệ, không gọi44px là mức AA bắt buộc. [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## Typography, responsive và nội dung Việt

Body16px/line-height1.65; UI14px/1.5; caption12px chỉ thông tin phụ. H1 Lora64px desktop/36px mobile; body/title có thể phóng to, không chặn zoom. Be Vietnam Pro400/500/600 được self-host; Lora variable dùng display400/500. Đã kiểm glyph tiếng Việt mẫu; Lora thiếu U+20AB nên tiền và ký hiệu ₫ dùng Be Vietnam Pro, không để giá phụ thuộc display font. Không tuyên bố mọi tổ hợp Unicode đã được kiểm.

Spacing4/8/12/16/24/32/48/64/96px; radius2/6/12px, badge pill. Grid4/8/12 cột, mobile dưới640px, tablet640…1023px, desktop từ1024px, wide1440px; max content1320px. Gutter16/24/48px. Đây là quyết định responsive Proposed, không tỷ lệ thiết bị khảo sát. Bảng dài cuộn trong vùng có nhãn; trang không cuộn ngang tại320 CSS px. [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

Tiền nhận từ decimal string và định dạng vi-VN/VND bằng BigInt trong mẫu, ví dụ299.000 ₫; không float phép tính tiền. Quantity nguyên, zero khác thiếu nguồn; phí/rounding/window/TTL chưa chốt không tự điền0 hoặc số ngày. Địa chỉ tách thông tin hiện hành và snapshot, form không tự đổi địa giới/danh tính theo suy đoán. Thời gian hiển thị có nhãn nguồn/mốc, timezone chưa chốt giữ Proposed; không dùng giờ nhập thay giờ thực xảy ra. Nội dung action dùng tiếng Việt dễ hiểu: “Xem lại tổng”, “Tra kết quả”, “Gửi yêu cầu”; không lộ callback/transaction/collection trong luồng khách.

## Thành phần và hợp đồng

| Thành phần | States | Hành vi nghiệp vụ | Accessibility |
|---|---|---|---|
| Button / text link | default, hover, focus, busy, disabled, destructive | Một CTA chính theo vùng; tên nêu hành động. Busy chặn gửi mới nhưng không suy timeout là rollback. Disabled có lý do cạnh nút; link điều hướng khác button thực hiện. | Target thiết kế44px; focus3px/offset3px; native button/link có tên truy cập. |
| Text field / textarea | empty, populated, focus, invalid, readonly | Label luôn hiện; lỗi sát trường và liên kết summary; giữ input an toàn, không giữ credential. Placeholder không thay label. | label/for, autocomplete phù hợp; aria-invalid và aria-describedby khi lỗi; không chặn paste/password manager. |
| Select | unselected, selected, disabled | Danh sách thật có nguồn; option mặc định không tự là lựa chọn hợp lệ. Không tự đổi phương thức/màu/size hộ người dùng. | Native select có label; thao tác bàn phím, không chỉ drag/hover. |
| Checkbox / radio | checked, unchecked, disabled, focus | Radio chọn một phương án; checkbox xác nhận riêng. Consent gắn đúng nội dung/phiên bản, không tick sẵn thay người dùng. | fieldset/legend; toàn label là vùng bấm; trạng thái native, không chỉ màu. |
| SKU selector | available, selected, sold_out, unknown | Chọn size/màu đúng tổ hợp thực bán; hết khác chưa rõ. Không đổi SKU gần giống; xem/giỏ chưa giữ hàng. | Tên đọc gồm size/màu/tình trạng; radio group; hết có chữ và disabled khi không chọn được. |
| Quantity stepper | valid, minimum, limit, unavailable | Lượng nguyên đích; guard server tại commit. A từ nguồn chưa chắc không điền0 giả; không tăng lượng vì retry. | Input có label/min/step; hai nút tên Tăng/Giảm; bàn phím vẫn nhập được. |
| Price summary | estimate, exact_quote, changed, unavailable | VNĐ từ integer/decimal string; tiền hàng/giảm/phí/tổng riêng, phí thiếu không mặc định0. Giá đổi cần xem lại/consent. | Dùng dl hoặc bảng có nhãn; chữ/số tabular, không dùng Lora cho ký hiệu ₫. |
| Status badge | neutral, success, warning, danger, info | Tách nhãn đơn, giao, nguồn tiền/posting, việc chờ. Gửi yêu cầu/approve không là đã thu/hoàn. | Chữ + dấu hiệu ngoài màu; chỉ thông báo live khi thực sự đổi trạng thái. |
| Alert / inline feedback | info, validation_error, conflict, pending | Thông điệp nêu điều đã biết, phần chưa rõ và bước tiếp. Không hứa SLA/policy còn mở; lỗi gửi lại không tạo mutation mới. | role=alert cho lỗi cần chú ý; status/polite cho thông tin; có tiêu đề, không tự đóng lỗi quan trọng. |
| Loading / empty / error view | loading, verified_empty, read_error, permission_denied, pending | Empty chỉ sau đọc nguồn thành công; missing/queryfail khác0. Pending có tham chiếu và đường tra, không spinner vô hạn che kết quả. | aria-busy khi chờ; text thay skeleton; status có tên, không chỉ chuyển động. |
| Data table | populated, sorted, empty, partial, loading | Cột theo scope; đơn vị/mốc/nguồn rõ. Không raw PII hay Q/R/H/I cho khách; không cộng receipt với posting hoặc gross với net. | caption/th/scope; vùng cuộn có tên và focus trên mobile; ô và header vẫn đọc được. |
| Pagination | first, middle, last, unavailable | Giữ filter/sort/scope; số trang không tự chứng minh coverage. Lỗi trang giữ lỗi riêng, không coi cuối dữ liệu. | nav có tên; aria-current cho trang hiện tại; target44px. |
| Timeline | known, current, pending, disputed | Mốc thực xảy ra khác mốc ghi nhận; nguồn mâu thuẫn giữ claim/việc kiểm. Không dùng Delivered để suy đã thu tiền. | Danh sách thứ tự, nhãn thời gian/nguồn bằng chữ; không chỉ đường/màu. |
| Breadcrumb | root, nested, current | Tên điểm đến rõ, không đưa dữ liệu riêng hoặc credential vào URL. Giữ đường quay lại phù hợp quyền hiện hành. | nav có tên, ol, aria-current=page; không dùng ký tự phân cách làm nội dung đọc dư. |
| Tabs | selected, unselected, focus | Chỉ nhóm cùng ngữ cảnh, không dùng tabs để đổi quyền. Mỗi tab có trạng thái dữ liệu/permission riêng. | tablist/tab/tabpanel; roving tabindex, Arrow/Home/End, tên và liên kết id đúng. |
| Confirmation dialog | open, confirming, denied, closed | Preview tác động/căn cứ trước xác nhận; request/approve/execute riêng. Demo chỉ mẫu thành phần, không phát sinh đơn/tiền. | Native dialog/showModal; title/description; Escape đóng, focus ban đầu và trả lại đúng trigger. |
| Filter drawer | open, draft, applied, closed | Bộ lọc nháp khác áp dụng; badge filter có thể xóa. Đóng drawer không tự thay dữ liệu nghiệp vụ. | Modal dialog có tên; focus trap native; không để nội dung focus phía sau drawer. |
| Navigation shell | public, own, work_scope, technical, denied | 4 vùng đã thiết kế; menu theo action/object/field/mốc, Admin technical không tự business approval. Public không bị ép login. | Landmark/nav/skip link; focus không bị sticky header che; target44px, nhãn có chữ. |

## Tương tác và giới hạn kiểm

Gallery chỉ minh họa nhập lỗi, chọn size/lượng, tabs và mở/đóng dialog/drawer; không login, gửi đơn, ghi kho/tiền, gọi HTTP/API hoặc lưu PII. Nút mẫu có phản hồi cục bộ mô tả mẫu, không toast giả giao dịch thành công. Mọi màn thực tế phải giữ role/capability/object/field/mốc/version/policy ở server; ẩn menu/disabled chỉ là phản hồi UI. Admin technical không tự duyệt hoàn/điều chỉnh tồn.

Keyboard/native semantics, focus order/return, Escape và không trap ngoài modal; giảm chuyển động theo prefers-reduced-motion. Target44px cho control chính, form có label/hint/error và không chặn paste/auth assist. Loading có text, empty cần dữ liệu đọc thành công, denied/conflict/pending có lý do/bước tiếp phù hợp. [Focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), [Accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html). Đây là tiêu chí thiết kế; test screen reader/user thực và product UX/UAT vẫn Not Run.

Logo/token/CSS là hiện vật thiết kế có thể chỉnh sửa, không app bootstrap. Chưa chọn/cài framework, versions hoặc chuyển sang bước 07.02. Payment/carrier vẫn mock; API bước 06.05/06 Planned, cần bổ sung trước gate8/code.
