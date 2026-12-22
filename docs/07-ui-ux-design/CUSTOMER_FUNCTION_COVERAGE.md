# MODEVA — Đối chiếu chức năng khách hàng với thiết kế

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-130 |
| Phần / trạng thái | bước 07.03 / Design coverage Draft-Proposed / MÔ PHỎNG |
| Implementation / Product Test | Not Started / Not Run |

Đối chiếu chức năng core phía khách dự kiến Phase9 theo20 customer stories/AC hiện hành, không tuyên bố Phase9 đã thực hiện. Dùng Screen ID bước 07.01 và partial AC trace bước 07.02/03. Một story có nhiều điểm chạm, một screen có nhiều story; không cộng screen thành số feature.

## Core phía khách / không thiếu điểm thiết kế

| Chức năng / US | FR | Screen thiết kế | Trạng thái |
|---|---|---|---|
| [US-001 — Đăng ký tài khoản khách](../04-requirements-specification/user-stories/US-001.md) | FR-029 | [SCR-008](screens/SCR-008.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-002 — Đăng nhập đúng phạm vi](../04-requirements-specification/user-stories/US-002.md) | FR-029 | [SCR-009](screens/SCR-009.md), [SCR-042](screens/SCR-042.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-003 — Đăng xuất phiên hiện tại](../04-requirements-specification/user-stories/US-003.md) | FR-029 | [SCR-044](screens/SCR-044.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-004 — Cập nhật hồ sơ và địa chỉ hiện hành](../04-requirements-specification/user-stories/US-004.md) | FR-005, FR-029 | [SCR-010](screens/SCR-010.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-005 — Khám phá danh mục công khai](../04-requirements-specification/user-stories/US-005.md) | FR-002 | [SCR-001](screens/SCR-001.md), [SCR-002](screens/SCR-002.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-006 — Tìm kiếm và lọc sản phẩm](../04-requirements-specification/user-stories/US-006.md) | FR-002 | [SCR-002](screens/SCR-002.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-007 — Xem chi tiết và chọn đúng biến thể](../04-requirements-specification/user-stories/US-007.md) | FR-002, FR-003 | [SCR-003](screens/SCR-003.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-008 — Quản lý giỏ theo SKU](../04-requirements-specification/user-stories/US-008.md) | FR-008 | [SCR-004](screens/SCR-004.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-009 — Xem giá và xét một mã ưu đãi](../04-requirements-specification/user-stories/US-009.md) | FR-017, FR-018 | [SCR-004](screens/SCR-004.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-010 — Xác nhận thông tin cho lần mua](../04-requirements-specification/user-stories/US-010.md) | FR-009, FR-006 | [SCR-005](screens/SCR-005.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-011 — Đặt hàng với kết quả có thể tra](../04-requirements-specification/user-stories/US-011.md) | FR-006, FR-009, FR-010, FR-018 | [SCR-005](screens/SCR-005.md), [SCR-007](screens/SCR-007.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-012 — Chọn COD và hiểu nghĩa vụ tiền](../04-requirements-specification/user-stories/US-012.md) | FR-009, FR-012 | [SCR-005](screens/SCR-005.md), [SCR-007](screens/SCR-007.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-013 — Thanh toán online mô phỏng](../04-requirements-specification/user-stories/US-013.md) | FR-013 | [SCR-006](screens/SCR-006.md), [SCR-007](screens/SCR-007.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-014 — Đọc chính sách và liên hệ](../04-requirements-specification/user-stories/US-014.md) | FR-031 | [SCR-043](screens/SCR-043.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-015 — Xem lịch sử đơn của mình](../04-requirements-specification/user-stories/US-015.md) | FR-029, FR-014 | [SCR-011](screens/SCR-011.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-016 — Theo dõi một đơn đã chứng minh quyền](../04-requirements-specification/user-stories/US-016.md) | FR-014, FR-029, FR-028 | [SCR-007](screens/SCR-007.md), [SCR-012](screens/SCR-012.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-017 — Gửi yêu cầu hủy và biết kết quả](../04-requirements-specification/user-stories/US-017.md) | FR-015, FR-010, FR-018 | [SCR-013](screens/SCR-013.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-018 — Gửi và theo dõi yêu cầu trả hàng](../04-requirements-specification/user-stories/US-018.md) | FR-020 | [SCR-014](screens/SCR-014.md), [SCR-015](screens/SCR-015.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-019 — Gửi đề nghị hoàn tiền từ case của mình](../04-requirements-specification/user-stories/US-019.md) | FR-022 | [SCR-016](screens/SCR-016.md) | Partial design / API-TC Planned / Not Started / Not Run |
| [US-020 — Phản ánh tranh lệch giao nhận](../04-requirements-specification/user-stories/US-020.md) | FR-032, FR-028 | [SCR-017](screens/SCR-017.md) | Partial design / API-TC Planned / Not Started / Not Run |

SCR-042 bổ sung recovery và SCR-044 logout; SCR-043 có mua/giao/trả/thanh toán/giới thiệu/liên hệ, không tạo6 route hoặc6 features mới. SCR-015/016/017 staff-specific DTO/action views còn Planned ở lượt vận hành. Public actor khác quyền ghi; Guest proof không được thay bằng biết số điện thoại/Order ID.

## Phần prompt gốc còn hoãn theo core đã chọn

| Nhóm | Theo dõi minh bạch |
|---|---|
| Wishlist FR-034 | Planned/Deferred, không icon tim giả hoạt động. |
| Bộ sưu tập/media đầy đủ FR-033 | Public category/ảnh minh họa có ở core; media manager/collection workflows hoãn. |
| Đánh giá/review FR-038 | Planned/Deferred, không review/số sao giả hoặc màn gửi đánh giá giả thành công. |
| Đổi hàng đầy đủ FR-021 | Core chỉ ghi mong muốn đổi; không giữ SKU mới/tính bù/đổi giá/transaction đổi. |
| Stacking FR-041 / notification FR-039 | Full stacking hoãn; một mã core. Notification conditional, chưa gửi email/SMS/OTP hoặc chat. |
| Guest proof/auth/password/address API | Concept Draft; cần policy/provider/contract và gate8, không chọn OTP/TTL/chuẩn hành chính bằng UI. |

[Customer purchase overview](CUSTOMER_PURCHASE.md) · [bước 07.02 discovery/account](CUSTOMER_DISCOVERY.md) · [RTM](../04-requirements-specification/RTM.md). Giữ nguyên80 requirements/27 UC/40 US/120 AC/38 BRL/24 OQ; bản này không thay RTM baseline hoặc đóng gap direct BRL.
