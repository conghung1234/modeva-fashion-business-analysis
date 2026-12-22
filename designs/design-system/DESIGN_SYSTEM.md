# MODEVA — Design System

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-106 |
| Trạng thái | Nhận diện được người dùng chọn; ứng dụng mô phỏng |

[Nguồn UI/logo và review](../../docs/09-development/BRAND_REFRESH.md) · [Token source](tokens.json) · [Component contracts](components.json) · [Token contrast](contrast-check.json).

## Nhận diện hiện hành

Nền trắng, xanh dương chủ đạo, chữ navy; Be Vietnam Pro cho tiêu đề/nội dung/số. Logo M đen với nét xanh và MODEVA — Fashion & Everyday, nguồn người dùng tại `../brand/logo-selected.png`. App hiển thị PNG nguyên bản qua crop CSS; SVG dẫn xuất dùng ở favicon và gallery. Không dùng logo serif cũ. Màu trang không làm đổi màu ảnh sản phẩm.

## Tokens

| Token | Hex |
|---|---|
| `canvas` | `#FFFFFF` |
| `surface` | `#FFFFFF` |
| `ink` | `#101A30` |
| `muted` | `#526176` |
| `border` | `#DCE4EF` |
| `border_strong` | `#718198` |
| `sand` | `#EFF5FF` |
| `sand_ink` | `#1949C7` |
| `primary` | `#245EF3` |
| `primary_hover` | `#1949C7` |
| `on_primary` | `#FFFFFF` |
| `focus` | `#245EF3` |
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

Bo góc 8/12/24px và pill999; target tối thiểu44px, focus3px/offset3px. Input có đường biên đủ rõ. Success/warning/danger giữ ý nghĩa riêng và có nhãn chữ. Reduced motion, keyboard skip link và table scroll giữ nguyên. Reflow kiểm ở320/390/768/1440. Token contrast là phép tính màu, không thay full accessibility audit.

## Quy tắc dữ liệu và tương tác

Giá/size lấy nguồn DB; chọn biến thể trước thêm giỏ, không giả số tồn hoặc cart count. Khung hero và thẻ dùng cùng hệ nút/panel với account/cart/order/workspace. Empty/error/loading/retry giữ hành vi hiện có. Trạng thái nghiệp vụ hiển thị bằng chữ, không chỉ màu. Không đổi quyền hay phá recovery hints vì mục đích trình bày.

## Bằng chứng và tài sản

Ảnh AI mới và hai nguồn người dùng ở [credits](ASSET_CREDITS.md). Render cũ đã gỡ khỏi cây hiện tại theo yêu cầu; lịch sử tại commit `b114d5f`. Các QA receipt cũ là lịch sử. Bằng chứng giao diện hiện hành được tạo bởi `pnpm verify:aftersales`, trong `docs/09-development/evidence/brand-refresh`; không tái sử dụng Passed cũ cho màu/bố cục mới.
