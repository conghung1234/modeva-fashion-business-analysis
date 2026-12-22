# MODEVA — Mua hàng, thanh toán mock và quản lý đơn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-115 |
| Phần / trạng thái | bước 07.03 / Designed-Draft-Proposed / MÔ PHỎNG học tập |
| Implementation / Product Test | Not Started / Not Run |

[Mở mockup HTML](../../designs/mockups/customer-purchase/index.html) · [Wireframe](../../designs/wireframes/customer-purchase/index.html) · [Screenshot/cách xem](../../designs/mockups/customer-purchase/README.md) · [Customer function coverage](CUSTOMER_FUNCTION_COVERAGE.md)

14 màn phía khách/shared hoàn thiện thiết kế cùng6 màn bước 07.02:20/44 Screen ID có low/high fidelity,24 màn vận hành còn Planned. Với SCR-015/016/017 chỉ customer view được thiết kế, staff views còn Planned. Không tạo ID theo viewport/modal. Stack/app/API/MongoDB chưa được dựng; đây là prototype HTML chỉnh sửa/offline, không bán hàng hoặc giao dịch thật.

## Các màn bước 07.03

| Screen / spec | Loại | Phạm vi |
|---|---|---|
| [SCR-004 — Giỏ hàng](screens/SCR-004.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-005 — Thông tin & xác nhận](screens/SCR-005.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-006 — Thanh toán MOCK](screens/SCR-006.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-007 — Kết quả & tra yêu cầu](screens/SCR-007.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-011 — Đơn mua của tôi](screens/SCR-011.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-012 — Chi tiết đơn](screens/SCR-012.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-013 — Yêu cầu hủy](screens/SCR-013.md) | dialog | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-014 — Yêu cầu trả hàng](screens/SCR-014.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-015 — Theo dõi hồ sơ trả](screens/SCR-015.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-016 — Đề nghị hoàn tiền](screens/SCR-016.md) | dialog | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-017 — Phản ánh giao nhận](screens/SCR-017.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-042 — Phiên & quyền truy cập](screens/SCR-042.md) | state_page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-043 — Chính sách & MODEVA](screens/SCR-043.md) | page | Customer/Guest hoặc shared recovery; Designed-Draft |
| [SCR-044 — Thoát phiên hiện tại](screens/SCR-044.md) | dialog | Customer/Guest hoặc shared recovery; Designed-Draft |

## Luồng và ngoại lệ

- Giỏ → checkout → MOCK/tra kết quả: quantity đích, bỏ dòng, một mã, price/min/cap, phí chưa biết, SKU hết/quota đổi, consent reset khi thông tin/tổng đổi. Chỉ draft/preview, không order/R/quota/payment write.
- Thanh toán: NotStarted/Pending/Unknown, nguồn failed/verified, return-success chưa đủ, late capture sau hủy, source rõ nhưng posting chưa rõ. Tra giữ cùng intent, không tự thu lại/hoàn/hồi SKU.
- Own order: lọc/phân trang/search trong tập own, snapshot cũ không theo catalogue/profile mới, timeline nguồn/mốc thực/mốc ghi riêng. COD350k Delivered vẫn chưa xác nhận thu hoặc shop settled.
- Hủy/trả/hoàn/phản ánh: request-only, không thành Cancelled/nhận thực/đủ bán/đã hoàn; ảnh/carrier chưa thay kiểm nhận. Refund fixture450k−0−100k=350k còn xét, pending giữ riêng. Claim chưa nhận giữ cùng nguồn carrier, chưa tự bác khách hoặc sửa tiền.
- Shared: logout current-session concept không giả server revoke; permission recovery không lộ đối tượng; chính sách/giới thiệu/liên hệ công bố mô phỏng, không hotline/fee/window/SLA bịa.

## Fixture và nguồn

Cart riêng: sơ mi459k +thun249k =708k; phí25k →733k. Mã mẫu15% cap50k/min300k →683k gồm phí. Chọn nhận tại shop phí0 chỉ trong fixture, không chính sách thực. Price-changed sơ mi479k; fees unknown không0. Các số nguyên dùng BigInt, không float money/rounding tự chọn.

3 order snapshots khác cart hiện hành: A450k (unit425k +phí25k, Delivered/nguồn MOCK450k); B274k (thun249k +phí25k, Pending/COD chưa thu); COD350k (unit325k lịch sử +phí25k, Delivered/thu chưa rõ). Giá lịch sử cố ý khác catalogue; không trộn các ca để suy doanh thu/seed. Return case A chờ kiểm nhận, pending refund100k. Mốc thực chưa biết giữ null, giờ ghi minh họa không thay giờ giao.

Asset AI/font/logo kế thừa [bước 07.02 credits](../../designs/mockups/customer-discovery/README.md) và [Design System](../../designs/design-system/ASSET_CREDITS.md); không asset bên ngoài mới. Input thông tin giả ở DOM; link chỉ mang Screen/scenario/order fixture, không credential/PII/giá để tin. Navigation nội bộ giữ cart draft trong cùng trang; reload/đổi fidelity đặt lại fixture, không cam kết persistence.

## Trace và kiểm tra

[Exact presentation trace](customer-purchase-trace.csv):59 Screen–AC links/44 AC duy nhất, 56 Partial-UI +3 Deferred-server. Cộng bước 07.02 có60/60 customer AC của20 stories với lý do/giới hạn; đây là coverage thiết kế, không60 AC Passed, không xóa downstream Planned trong RTM.

[Chrome evidence](../../designs/mockups/customer-purchase/qa-evidence.json):140 layout (2 fidelity×14×5 widths),224 common state render (2×14×8), toàn bộ declared domain scenarios cho2 fidelity;84 normal screenshot ở390/768/1440 +các trạng thái có trong evidence. Source/asset/screenshot hashes chống stale; checks hành vi thực nằm trong QA script. Không full WCAG/screen-reader/real-user UX/UAT hoặc test server authz/idempotency/race.

Đối chiếu [Customer function coverage](CUSTOMER_FUNCTION_COVERAGE.md): auth/logout/profile/discovery/policy/cart/checkout/payment/order/hủy/trả/hoàn/claim core đã có điểm thiết kế; wishlist/media/full exchange/review/stacking và các phần full-scope vẫn hoãn, không vẽ nút giả. API bước 06.05/06 cần trước gate8/code; không tự bước 07.04.

## Cập nhật sau bước 07.04

Số lượng20 màn/24 Planned ở trên là snapshot phạm vi bước 07.03. [bước 07.04](ADMIN_DATA.md) đã thêm10 màn catalogue/kho/identity/grant/audit: hiện30/44 Screen ID có low/high design,14 màn còn Planned; staff-specific views SCR-015/016/017 vẫn cần phần vận hành. API/TC/implementation/Product Test không được nâng trạng thái bởi bản mẫu mới.

## Cập nhật bước 07.05

[Operations](ADMIN_OPERATIONS.md) hoàn tất14 screen IDs còn lại và3 staff views trong cùng spec. Tổng44/44 low/high Designed-Draft. Xem [UI Review](UI_REVIEW.md) để đọc trace120 AC có lý do thiết kế; không nghiệm thu sản phẩm.
