# Quy trình phản biện đặc tả và thay đổi bằng AI

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-190 |
| Trạng thái | Mô phỏng; cập nhật theo yêu cầu người dùng 2026-12-21 |

Áp dụng cho bước viết/review sau này theo yêu cầu người dùng. Đây là checklist làm việc MODEVA, không kích hoạt toàn bộ framework BMAD hoặc bắt buộc dùng subagents. Người làm và AI cùng kiểm không tạo reviewer/người phê duyệt độc lập.

## Trước khi triển khai

Với từng lát cắt, dẫn ID nguồn; ghi actor/purpose/object/field và pre/postconditions. Chỉ ra assumption, policy có version, source authority, null/unknown, conflict và boundary. Nêu tác động cố ý và invariant; thiết kế ví dụ đầu vào/đầu ra trước khi đọc kết quả test. Khi thiếu căn cứ, ghi gap và tác động thay vì tự tạo policy.

## Phiên phản biện có bằng chứng

| Challenge | Counterexample cần thử | Bằng chứng chấp nhận |
|---|---|---|
| Ai thực sự được làm? | ID đổi, role union, quyền/identity/assignment đổi giữa phiên | current-scope test; DTO không lộ field trái purpose |
| Nguồn chứng minh điều gì? | label/ACK được coi đã giao; source receipt thiếu; mốc/đơn khác | strict input + original-source guard + DB assertion không effects |
| Nếu hai lệnh cùng lúc? | key khác, stale version, cancel đối đầu issue | real Mongo transaction/fence, chỉ một economic effect |
| Nếu mất phản hồi? | commit thành công nhưng client nhận lỗi; reload | original operation ID, cùng input replay, storage recovery, không effect lặp |
| Test có thật sự bắt lỗi? | đọc assertion; đảo guard sẽ có ca fail nào? | named test quan sát output/effect ở consumer; không chỉ contains source text |
| Claim có quá bằng chứng? | thiết kế Ready bị gọi UAT; benchmark lấy số giả định | claim → artifact → command → receipt → exact CI SHA; ghi giới hạn |

Mỗi finding ghi: surface/caller, expected nguồn, counterexample, test đã đọc, tác động quan sát được, quyết định sửa/giữ/defer với lý do. Không nhận finding “best practice” thiếu tình huống cụ thể. Không viết test prose hoặc test chụp lại chính implementation nếu không bắt regression có ý nghĩa.

## Review thực tế bước 09.10

| Finding | Bằng chứng | Xử lý |
|---|---|---|
| T02 event label chưa đủ cho physical issue | test đổi succeeded process operation thành unknown ban đầu phát hiện command vẫn thành công | Thêm recheck operation T02 trong stageGuards; test nay phải reject trước effect |
| Snapshot own order còn pending text sau issue | checkout own projection trước bước 09.10 chỉ biết Pending/Confirmed/Processing | Thêm Shipping/Delivered text/timeline/pendingWork và kiểm DTO qua runtime |
| Warehouse không được commercial DTO | current role matrix + OrderPackingView trong OpenAPI | Page/API server-selected fulfillment DTO; assigned only; negative PII assertions |
| Mất ACK dễ tạo ý định xuất lần hai | lostCommitAcknowledgement helper commit thật rồi mất ACK | Giữ original operation; same-key replay; UI durable hint trước dispatch |

Review hoàn tất khi finding có disposition, checks phù hợp Passed và phần chưa làm được công bố. Không tự tạo business sign-off, không phải full security audit hoặc production readiness.

## Thực thi tiếp bước 09.11

Counterexamples được kiểm qua runtime: staff cookie/payment bearer không được thay credential carrier; request không set state/amount/verified; source có label/unknown hoặc thiếu giờ không phải T04; alias/race không thêm mốc; source delivery và customer claim giữ hai phía. Named evidence và disposition ở [review050](../project-control/REVIEW_P09_11.md). Một selector UI ban đầu thiếu nhãn in đậm đã được sửa để kiểm đúng cả nhãn/nội dung; không bỏ assertion hoặc gọi failed run là Passed.

## Thực thi tiếp bước 09.12

Counterexamples: investigate W không conclude C; role union/identity drift không được nâng domain; evidence ID tùy ý không thành nguồn; stale finding không đủ kết luận; material source sau closure phải giữ lịch sử/mở lại đúng case. Source-refresh message phải giữ việc khách đang phản ánh. Named DB/HTTP/UI assertions và findings ở [review051](../project-control/REVIEW_P09_12.md); tài liệu/gate không thay kết quả runtime/CI.

## Thực thi tiếp bước 09.13

Counterexamples: obligation không paid và không làm kẹt giao; staff annotation không trusted source; gross+net không là hai khoản thu; amount bằng nhau không là cùng economic effect; unknown không0 hóa; nguồn đến muộn không hồi đơn; current projection không thay asOf history. Unit decimal validation và legacy COD guard đã phát hiện lỗi thật, sửa tại consumer với negative checks. Named DB/HTTP/UI evidence và disposition ở [review052](../project-control/REVIEW_P09_13.md); CI/receipts là runtime mô phỏng, không merchant approval hoặc full UAT.

## Thực thi tiếp bước 09.14

Counterexamples: unpaid Delivered vẫn có recognition nhưng không T05; old Delivered không tự backfill; metadata không chứng minh tiền/work đã đủ; ghi recognition không được trả pickup version cũ; nguồn sau Completed không xóa claim hoặc lịch sử. Đọc cả private readiness và owner pending/timeline: text cũ “chưa ghi nhận” phải khớp metadata đã có. Sales W identity change kiểm session epoch như supported flow; Manager C có proof identity-bound riêng. [Review053](../project-control/REVIEW_P09_14.md) nối từng assertion/receipt và disposition, không biến self-review thành independent QA/business acceptance.

## Thực thi tiếp bước 09.15

Phản biện request≠decision≠source, “không có shipment”≠positive custody, registration/ACK≠stop confirmed, paid cancel≠refund/quota restore và version root/order/promotion không thay nhau. Đọc source/money/current-work guards cùng UI hint và lịch sử sau quyết định. Named transaction/HTTP/browser assertions,3 fixture corrections và selector trùng cùng disposition ở [review054](../project-control/REVIEW_P09_15.md); actual CI/receipts giữ riêng khỏi self-review và business acceptance.

## Thực thi tiếp bước 09.16

Phản biện bốn đường độc lập: hàng, eligibility, commercial return và cash refund. Đọc actual source budget/line snapshot và participant proofs trước giả định “approved đủ tiền”. Kiểm cả API lẫn SSR payload: DOM giấu số không đủ nếu Sales vẫn nhận C/Rf. Lost-response controls cần còn mounted khi request/receipt/approval đã đổi state. [Review055](../project-control/REVIEW_P09_16.md) ghi named assertions và disposition của schema occurredAt, fixture race amount, production module cycle, aria-label, field-scope và snapshot scroll; không gọi run lỗi là Passed, không coi tự phản biện là independent QA.
