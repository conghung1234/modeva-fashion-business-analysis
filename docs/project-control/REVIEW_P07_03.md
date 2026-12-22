# Review bước 07.03 — Mua hàng, thanh toán mock và quản lý đơn

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-033 |
| Ngày / trạng thái | 2026-12-21 / đủ đầu ra core/review nội bộ / Designed-Draft-Proposed |
| Bằng chứng | MÔ PHỎNG phục vụ học tập; không giao dịch, khách hàng hoặc hệ thống chạy thật |
| Phạm vi | Prompt34/bước 07.03 và steering core, không tự chuyển bước 07.04 |

## Đầu ra và phạm vi

[14 màn mua hàng/đơn/shared](../07-ui-ux-design/CUSTOMER_PURCHASE.md), [mockup và gallery](../../designs/mockups/customer-purchase/README.md), [wireframe](../../designs/wireframes/customer-purchase/README.md). Dùng lại SCR-004…007, SCR-011…017, SCR-042…044.14 Screen Specifications DOC-SPEC-116…129, overview DOC-SPEC-115 và customer coverage DOC-SPEC-130. Không tạo ID theo viewport/tabs hoặc đổi kind của3 dialog/state page.

Giỏ lượng đích/một mã/min/cap; checkout thông tin nhận/tổng/consent; MOCK nguồn failed/unknown/verified/late/posting; tra cùng intent kể cả chưa có Order ID; own history/filter/page, order snapshot/timeline; đề nghị hủy/trả/hoàn, case chờ kho kiểm và phản ánh giữ hai nguồn; policies/about/contact/session recovery/logout concept. File/source chỉnh sửa native HTML/CSS/JS/JSON, không Figma hoặc package ứng dụng cần cài để xem.

Cộng bước 07.02 có20/44 Screen ID Designed-Draft,24 màn vận hành Planned. SCR-015/016/017 ở lượt này chỉ Customer/Guest view; staff-specific DTO/fields/actions vẫn Planned, không suy mọi role của screen đã thiết kế xong. Wishlist/review/full collection-media/full exchange/stacking vẫn hoãn, giữ nguyên yêu cầu gốc và bảng đối chiếu.

[Trace](../07-ui-ux-design/customer-purchase-trace.csv) có59 Screen–AC links/44 AC duy nhất,56 Partial-UI +3 Deferred-server. Cộng21 link bước 07.02 thành80 link/60 customer AC cho20 stories, tất cả có lý do/giới hạn; **không60 AC Passed**, không120 AC hoặc40 stories đã có implementation. RTM/workbook downstream vẫn Planned/Not Started/Not Run. Screen↔UC/FR allocation register vẫn Proposed; không dùng candidate overlap làm exact acceptance evidence.

## Fixture và tính nhất quán

Cart:459k+249k=708k; phí mẫu25k →733k; mã15% cap50k/min300k →683k. Price-changed sơ mi479k; phí unknown không0; nhận tại cửa hàng phí0 chỉ riêng fixture, không chính sách thực. Dùng BigInt/chữ số nguyên, không float money hoặc tự rounding.

Order A450k/unit425k+25k/Delivered/MOCK450k, B274k/Pending/COD chưa thu, COD350k/unit325k lịch sử+25k/Delivered/thu chưa rõ. Snapshot khác giá catalogue hiện hành có chủ ý, không trộn các ca làm doanh thu hoặc seed. Case A chờ kho nhận/kiểm;450−0−100 pending=350k còn xét, không số chắc chắn được hoàn. Mốc thực null khác mốc ghi giờ minh họa, không bịa giờ giao.

Ảnh AI gốc/font/logo/OFL kế thừa bước 07.01/02, không external asset mới. Đã xem screenshot cart desktop, checkout mobile, history, refund dialog mobile và checkout preview thực. Đưa tổng vào trước consent/CTA ở mobile và chụp lại sau chỉnh; reset vị trí cuộn trước full-page capture để tránh vật thể fixed nằm sai chỗ trong ảnh.

## Kiểm tra thực chạy và bằng chứng

| Kiểm | Kết quả / giới hạn |
|---|---|
| `customer_purchase_qa.cjs --write` và pipeline hash checks | Passed Chrome headless:140 layout (2 fidelity×14×320/390/768/1024/1440),224 common-state (2×14×8),64 declared domain-scenario render (2×32);94 screenshot =84 normal/3 viewport +10 trạng thái tương tác. Source/asset/QA script/screenshot hashes thực trong evidence |
| Giỏ/mã/quote | Passed trên fixture: quantity0 chặn; lượng2 cập nhật lặp vẫn lượng2; chưa áp dụng quantity không được đi checkout; min/cap15%/50k; mã sai/hai mã giữ applied code hợp lệ; bỏ dòng cuối empty; stock/price/quota/fees block/recovery và giữ draft khi chuyển checkout |
| Checkout | Passed summary focus/4 field errors, preview đúng tổng; đổi địa chỉ/phương thức/giao-nhận làm mất consent/preview; mobile tổng trước CTA; Guest proof thiếu không tự fill PII. Submit không tạo đơn/R/quota/thu tiền |
| Thanh toán/kết quả | Passed UI chuyển pending; lookup lặp cùng intent, unknown không bịa Order ID hoặc Empty; query success không paid; failed/late source có copy riêng, không hồi đơn/SKU hoặc auto-refund |
| Đơn/context | Passed3 own fixtures/filter/search/2 mỗi trang; snapshot450k giữ nguyên; COD350k Delivered/thu tách; actual time chưa xác minh; unknown order không fallback về PII/order A ở detail/cancel/return/case/refund/dispute. Đây là fixture allowlist, không server authz |
| Request/dialog | Passed native3 dialog:14 vòng Tab và14 Shift+Tab/Escape/focus return từng dialog, error summary; request-only hủy/hoàn/logout; refund350001 chặn,200000 preview; unknown nguồn chặn, ACK handoff không Cancelled; return vượt lượng/file metadata sai chặn; lựa chọn đổi không SKU mới; carrier return không warehouse receipt; dispute giữ hai nguồn |
| Policy/accessibility giới hạn | Passed tabs keyboard End/Home/Arrow theo orientation desktop/mobile, contact invalid, local font/images, skip/reduced-motion, controls chính44px/no body overflow; không screen-reader/full WCAG audit |
| Kết nối bước 07.02 | Chạy lại `customer_discovery_qa.cjs --write`/`--check`:60 layout/96 render states/40 ảnh và kiểm đường chọn SKU →giỏ bước 07.03 →home bước 07.02, link profile→history. Chỉ link xem fixture; không fake thêm giỏ/session |
| Pipeline | Passed `customer_purchase_pipeline.py --check`:14 spec/59 links/20 customer-story allocations/18 views; frontend data sinh từ nguồn JSON; arithmetic, known Screen kind/UC/FR/AC và hash thật. `customer_discovery_pipeline.py --check`, `ux_foundation_pipeline.py --check` đồng bộ6+14 spec/20 Designed/24 Planned |
| Regression/bảo toàn | Passed Design System/contrast/font/license, state/navigation, traceability/process/doc links và staged diff checks. Canonical requirements/quyền/BRL/SKU/payment/return/schema/Activity/Sequence/ERD giữ nguyên so với b598e4b |

[Evidence bước 07.03](../../designs/mockups/customer-purchase/qa-evidence.json) và [bước 07.02](../../designs/mockups/customer-discovery/qa-evidence.json) là kiểm artifact/interaction thực trên fixtures. Không external HTTP/request failures/page errors/storage/cookie/credential write. File evidence chỉ metadata, không upload. Cưỡng bức state ở review selector không gây lỗi mạng/quyền/transaction thật. Verified/failed là fixture đọc nguồn, không sự kiện tiền phát sinh bởi nút.

Đã chuẩn hóa2 JS nguồn về LF theo `.gitattributes`, chạy lại QA tạo evidence, rồi đối chiếu SHA-256 từng source/screenshot với byte thực trong Git index. Điều này tránh evidence khớp worktree CRLF nhưng lệch bản clone GitHub LF. Lượt `--check` đang chạy lúc chuẩn hóa đã phát hiện source thay đổi và báo cần `--write` lại; không lấy lượt đó làm Passed cho nguồn mới. Sau đó chạy lại/generate và pipeline thực kiểm source/evidence cuối. Các lệnh `--check` được cung cấp để tái lập.

## Giới hạn và bàn giao

API bước 06.05/06 còn Planned trước gate8/code. Chưa app/auth/session/MongoDB/seed/UI–API–DB/atomic commit/quota races/handoff-cancel fence/ownership/revocation/intent persist/dedup/posting hoặc deployment; Product Test/UAT Not Run. Chưa thử Safari/Firefox/screen reader/200% zoom/usability với người thật.44px là mục tiêu thiết kế, không tuyên bố full WCAG conformance.

24 OQ (8 partial/16 Open),15 nhánh RTM thiếu BRL trực tiếp/11 FR, FR-004 refinement, NFR010/011 quantitative Blocked giữ nguyên. Không chọn OTP/provider/TTL/window/fee/rounding/reviewer/timezone/cut-off bằng fixture. Giá/stock/phiên/nguồn cần kiểm server; UI hide/disabled không authority. Admin technical không business approval, kho không từ quyền đọc mà execute refund. Mỗi Activity vẫn1 final System; Sequence1 actor+2 Boundary+1 Control+1 Entity.

A [8979b60](https://github.com/conghung1234/modeva-fashion-commerce/commit/8979b60736277709c99b0af312653f3a47586530)14 prototype/spec/QA/register đã push riêng `main`, HEAD/remote khớp. B nối discovery/purchase, README/review/tracking sau kiểm; hash cuối tra Git log/remote, không tự tham chiếu hoặc force/rewrite.

Phần kế tiếp chỉ khi được giao: **bước 07.04** màn danh mục/kho/nhân viên/phân quyền theo core/role. Tái dùng SCR-025…030/SCR-038…041 và phần staff view tương ứng khi đúng phạm vi; NCC-PO/cảnh báo/media full đã hoãn không tự mở. Tiếp DOC-SPEC-131/SCR-045/DEC-103/CTRL-REVIEW-034 khi có nội dung thật. Không tự làm bước 07.04 hoặc API trong lượt này.
