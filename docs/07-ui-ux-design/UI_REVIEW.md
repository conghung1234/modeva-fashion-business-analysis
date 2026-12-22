# MODEVA — Review UI/UX core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-158 |
| Phần / ngày / trạng thái | bước 07.05 /2026-12-21 / Designed-Draft-Proposed, review nội bộ |
| Evidence | MÔ PHỎNG học tập, không nghiên cứu người dùng hoặc phê duyệt doanh nghiệp |
| Implementation / Product Test | Not Started / Not Run |

[Prototype chung](../../designs/prototypes/index.html) · [Screen Register](SCREEN_REGISTER.md) · [RTM](../04-requirements-specification/RTM.md) · [Exact UI trace CSV](ui-review-trace.csv)

Đã có44 Screen IDs với low/high/spec, thêm3 staff views dùng chung SCR-015/016/017; không47 chức năng hoặc44 app routes. Cùng Design System trắng/đen/kem, typography Việt/font local/logo gốc. Gallery HTML chỉnh sửa/offline, chưa website deploy.14 màn vận hành cuối không thay Use Case/Activity/Sequence/state/schema hoặc grants canonical.

## Các luồng đã có điểm thiết kế

| Phần | Artifact / scope | Số Screen IDs |
|---|---|---|
| bước 07.02 | [bước 07.02 source](customer-discovery.json) | 6 |
| bước 07.03 | [bước 07.03 source](customer-purchase.json) | 14 |
| bước 07.04 | [bước 07.04 source](admin-data.json) | 10 |
| bước 07.05 | [bước 07.05 source](admin-operations.json) | 17 |

Hai module cùng có15/16/17: cùng Screen ID/spec, actor/field/action khác. Tổng6+14+10+17−3=44. [Operations overview](ADMIN_OPERATIONS.md) ghi request/queue/đơn/drawer/pack/handoff/POS/hủy/trả/hoàn/COD/10metrics/drilldown/promo. [Prototype hub](../../designs/prototypes/README.md) mở44 IDs và6actor, link low/high/viewkhách/staff có kiểm route thật. Rolepicker chỉ công cụ review; không phiên/grant.

## Truy xuất và khoảng trống còn thật

173 Screen–AC links /120 AC duy nhất thuộc40stories. Mỗi link ghi Partial-UI hoặc Deferred-server và giới hạn. Có điểm UI cho120 AC không nghĩa mọi hành vi criterion đã được thực hiện. Cột FR ở từng CSV là giao FR của Screen và story, không nghiệm thu độc lập mỗi FR bởi mọi AC. Không AC Passed, API/TC/implementation/test không nâng trạng thái.

| US | AC nguồn | Screen có lý do cụ thể | Giới hạn |
|---|---|---|---|
| [US-001](../04-requirements-specification/user-stories/US-001.md) | AC-001, AC-002, AC-003 | SCR-008 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-002](../04-requirements-specification/user-stories/US-002.md) | AC-004, AC-005, AC-006 | SCR-009, SCR-042 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-003](../04-requirements-specification/user-stories/US-003.md) | AC-007, AC-008, AC-009 | SCR-044 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-004](../04-requirements-specification/user-stories/US-004.md) | AC-010, AC-011, AC-012 | SCR-010 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-005](../04-requirements-specification/user-stories/US-005.md) | AC-013, AC-014, AC-015 | SCR-001, SCR-002 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-006](../04-requirements-specification/user-stories/US-006.md) | AC-016, AC-017, AC-018 | SCR-002 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-007](../04-requirements-specification/user-stories/US-007.md) | AC-019, AC-020, AC-021 | SCR-003 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-008](../04-requirements-specification/user-stories/US-008.md) | AC-022, AC-023, AC-024 | SCR-004 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-009](../04-requirements-specification/user-stories/US-009.md) | AC-025, AC-026, AC-027 | SCR-004 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-010](../04-requirements-specification/user-stories/US-010.md) | AC-028, AC-029, AC-030 | SCR-005 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-011](../04-requirements-specification/user-stories/US-011.md) | AC-031, AC-032, AC-033 | SCR-005, SCR-007 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-012](../04-requirements-specification/user-stories/US-012.md) | AC-034, AC-035, AC-036 | SCR-005, SCR-007 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-013](../04-requirements-specification/user-stories/US-013.md) | AC-037, AC-038, AC-039 | SCR-006, SCR-007 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-014](../04-requirements-specification/user-stories/US-014.md) | AC-040, AC-041, AC-042 | SCR-043 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-015](../04-requirements-specification/user-stories/US-015.md) | AC-043, AC-044, AC-045 | SCR-011 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-016](../04-requirements-specification/user-stories/US-016.md) | AC-046, AC-047, AC-048 | SCR-007, SCR-012 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-017](../04-requirements-specification/user-stories/US-017.md) | AC-049, AC-050, AC-051 | SCR-013 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-018](../04-requirements-specification/user-stories/US-018.md) | AC-052, AC-053, AC-054 | SCR-014, SCR-015 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-019](../04-requirements-specification/user-stories/US-019.md) | AC-055, AC-056, AC-057 | SCR-016 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-020](../04-requirements-specification/user-stories/US-020.md) | AC-058, AC-059, AC-060 | SCR-017 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-021](../04-requirements-specification/user-stories/US-021.md) | AC-061, AC-062, AC-063 | SCR-038 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-022](../04-requirements-specification/user-stories/US-022.md) | AC-064, AC-065, AC-066 | SCR-017 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-023](../04-requirements-specification/user-stories/US-023.md) | AC-067, AC-068, AC-069 | SCR-018, SCR-019 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-024](../04-requirements-specification/user-stories/US-024.md) | AC-070, AC-071, AC-072 | SCR-018, SCR-019 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-025](../04-requirements-specification/user-stories/US-025.md) | AC-073, AC-074, AC-075 | SCR-020 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-026](../04-requirements-specification/user-stories/US-026.md) | AC-076, AC-077, AC-078 | SCR-021 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-027](../04-requirements-specification/user-stories/US-027.md) | AC-079, AC-080, AC-081 | SCR-022 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-028](../04-requirements-specification/user-stories/US-028.md) | AC-082, AC-083, AC-084 | SCR-022 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-029](../04-requirements-specification/user-stories/US-029.md) | AC-085, AC-086, AC-087 | SCR-024 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-030](../04-requirements-specification/user-stories/US-030.md) | AC-088, AC-089, AC-090 | SCR-015, SCR-028, SCR-031 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-031](../04-requirements-specification/user-stories/US-031.md) | AC-091, AC-092, AC-093 | SCR-016, SCR-032 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-032](../04-requirements-specification/user-stories/US-032.md) | AC-094, AC-095, AC-096 | SCR-033 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-033](../04-requirements-specification/user-stories/US-033.md) | AC-097, AC-098, AC-099 | SCR-026, SCR-027 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-034](../04-requirements-specification/user-stories/US-034.md) | AC-100, AC-101, AC-102 | SCR-025, SCR-029 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-035](../04-requirements-specification/user-stories/US-035.md) | AC-103, AC-104, AC-105 | SCR-030 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-036](../04-requirements-specification/user-stories/US-036.md) | AC-106, AC-107, AC-108 | SCR-037 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-037](../04-requirements-specification/user-stories/US-037.md) | AC-109, AC-110, AC-111 | SCR-034, SCR-036 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-038](../04-requirements-specification/user-stories/US-038.md) | AC-112, AC-113, AC-114 | SCR-023 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-039](../04-requirements-specification/user-stories/US-039.md) | AC-115, AC-116, AC-117 | SCR-035, SCR-036 | Partial-UI / có thể Deferred-server; xem exact trace |
| [US-040](../04-requirements-specification/user-stories/US-040.md) | AC-118, AC-119, AC-120 | SCR-039, SCR-040, SCR-041 | Partial-UI / có thể Deferred-server; xem exact trace |

RTM giữ103 đường FR×UC×US: 80 đường có Screen support, 23 còn Planned (13 đường core và10non-core). Mọi31 coreFR có ít nhất một Screen support; không kết luận mọi đường core đã đủ.13 core paths dưới đây giữ raw Planned vì không exact story/AC+UC+FR cùng screen; đã review dependency riêng tại [SIM-GATE-1](../04-requirements-specification/CORE_GATE_BASELINE.md), không lấy Screen cùng UC để che gap.

| FR | UC | US | Screen / lý do |
|---|---|---|---|
| FR-003 | UC-026 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-006 | UC-013 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-011 | UC-016 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-012 | UC-026 | US-037 | Planned — chưa exact UI link cùng FR/UC/story; cần refine trước validation/code |
| FR-013 | UC-010 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-013 | UC-023 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-016 | UC-015 | US-024 | Planned — chưa exact UI link cùng FR/UC/story; cần refine trước validation/code |
| FR-017 | UC-010 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-022 | UC-023 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-028 | UC-011 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-028 | UC-015 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-028 | UC-021 | Planned | Planned — nhánh chưa có US/AC cụ thể |
| FR-028 | UC-026 | US-037 | Planned — chưa exact UI link cùng FR/UC/story; cần refine trước validation/code |

bước 08 refinement thêm BRL-039/UC015-R4 và chỉnh rule mappings; raw6BRL-gap paths gồm1core dependency đã review/5noncore.24OQ giữ8partial/16Open/0Closed, có disposition mô phỏng; NFR010/011 đã có demo targets SIM-COM-12, chưa đo.39yêu cầu BR/SHR/NFR/TR ở RTM riêng, không ép thành screen. Các NFR bảo mật/hiệu năng/khôi phục cần contract/thử nghiệm tương ứng, không thể chứng minh bằng mockup.

## Kết quả review và kiểm trên trình duyệt

[bước 07.05 evidence](../../designs/mockups/admin-operations/qa-evidence.json):170layout(17×2fidelity×5width320/390/768/1024/1440),272state(8×17×2),204role(6×17×2),114declaredscenario(57×2),22functional groups;110screenshots gồm102normal+6exception+2hub. Chạy trên Chrome headless actual; source/asset/script/screenshot hashes kiểm raw Git index bằng [evidence checker](../../scripts/check_design_evidence.py). 0page/console errors và0HTTP requests trong run, không API/database. Previous3manifest206screenshots giữ nguyên; tổng316ảnh.

- Luồng nhập liệu: lỗi inline/summary focus/aria-invalid, số tiền nguyên VNĐ/budget, SKU sai không tự thay size; preview chỉ phản hồi chưa gửi/lưu/thu/hoàn. Nhập script được hiển thị text, không tạo DOM script.
- Native drawer21/dialog16/confirmation:Tab/ShiftTab/Escape/focus return; bảng cuộn trong vùng đặt tên/focusable; body không tràn5width. Đã xem ảnh POSdesktop/reportmobile/drawer/hub. Chưa Safari/Firefox/screenreader/200%zoom hoặc full WCAG/usability audit;44px là mục tiêu, không tuyên bố fullWCAG AA.
- Actor/field projection: Warehouse không tiền/refundapproval, Sales theo assigned/ca Given, Admintechnical denied mặc định nghiệp vụ; C thiếu đủ giữ disabled/denied. NguồnSIM vẫn công khai trong source, chưa serverRBAC/proof/objectguards/revocation/races.
- POS250/tender300/change50/applied250; COD350−25=325; receipt khácposting; refund450−100−150=200khả dụng, sourceconfirmed/postingunknown giữP. Báo cáo fixture bước 05.04 khớp REP-S1/S2, channelPOS250k, kỳ/asof/coverage/drilldown; queryfail/unknown không0. SốSIM không actualKPIs.

## Phạm vi giữ hoãn và bàn giao

Full dashboard FR-037,review FR-038,export FR-040,full exchange FR-021,stacking FR-041,wishlist FR-034,NCC/PO FR-035,cảnh báo FR-036,media/collections FR-033 ngoài core giữ Deferred/Planned; notification FR-039 conditional chưa gửi. Không có màn “gửi thành công” cho các mục này. Audit core scoped đã có SCR-041, không audit/exporttoànshop.

bước 07.05 đủ artifact core để chuyển bước review/handoff theo thứ tự, không baseline hoặc gate8Passed. Đoạn bước 07 là snapshot thiết kế UI. API bước 06.05/06 và quyết định SIM-FND-1/SIM-COM-1 nay đã có; trạng thái gate theo [review hiện hành](../04-requirements-specification/REQUIREMENTS_REVIEW.md). Điều kiện provider/runtime được kiểm lúc implementation; không tự chốt bằng UI. Chưa app/API/auth/MongoDB/seed/reportquery/transaction/idempotencyserver/UAT/deploy.
