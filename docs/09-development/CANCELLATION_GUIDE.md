> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Hướng dẫn bước 09.15 — Hủy đơn có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-200 |
| Trạng thái | Lõi mô phỏng đã kiểm/CI; chưa production |

Đọc [ADR199](ADR-015-SOURCED-CANCELLATION.md) và [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md). Giữ bootstrap bước 09.01…14 theo guide cũ; không reset/seed để tạo demo mới.

## Cài policy và cấp C riêng

```powershell
pnpm cancellations:bootstrap
pnpm cancellations:bootstrap --configure-adapter
pnpm cancellations:bootstrap --delegate manager@modeva.test --version <currentVersion> --key SIM-CANCEL-MANAGER-001 --reason "SIM explicit cancellation delegation"
pnpm cancellations:bootstrap --delegate sales@modeva.test --version <currentVersion> --key SIM-CANCEL-SALES-001 --reason "SIM explicit assigned cancellation delegation"
```

Bootstrap chỉ policy/binding/audit; không order/source/grants/counters reset. configure-adapter chỉ bổ sung bearer ngẫu nhiên vào `.env.local` bị ignore, giữ token cũ, không in secret; khởi động lại server sau cấu hình. Delegation là bước explicit riêng, cần người active verified và version hiện hành; tăng authVersion nên đăng nhập lại. Manager nhận assess+restore C, Sales assess assigned; không tự cấp Admin hoặc tăng scope Sales. C mô phỏng không thay phê duyệt nghiệp vụ production.

## Thao tác

Chủ đơn mở `/don-hang/<orderId>` → Yêu cầu hủy. Sales/Manager có W dùng chi tiết tiếp nhận đơn. Request chỉ ghi nguyện vọng; giữ hàng/tiền. Người đủ C vào `/van-hanh/huy-don` → hồ sơ, rà nguồn độc lập, tiền và chặn giao, chọn refs hiện hành rồi đánh giá. Sau hủy unpaid, Manager xét hoàn lượt mã tại phần riêng nếu usage đủ điều kiện. Không coi nút hủy là hoàn tiền.

Nguồn lưu ký phải được xác minh ngoài quyết định nhân viên rồi nhập qua local adapter. JSON fixture riêng ngoài Git, ví dụ:

```json
{"cancellationOperationId":"<rootId>","expectedOrderVersion":"<currentOrderVersion>","evidenceRef":"SIM-CUSTODY-001","assessment":"before_handoff","stopResult":"not_applicable","occurredAt":"<actualSourceTimeUTC>"}
```

```powershell
pnpm cancellations:source --file <verified-custody.json>
```

Nhận sourceId và evidenceRef `custody:<sourceId>`; GET không tạo nguồn. Source phải cùng root/order, version hiện hành và thời điểm thật sau request/không tương lai. Nguồn mới trái hoặc chuyển bàn giao làm nguồn cũ không đủ căn cứ. `occurredAt:null` giữ chưa rõ, không thay bằng lúc nhập.

Khi may_have_left/after_handoff, đánh giá ghi stop intent trước. ACK vẫn giữ hàng và việc đối soát. Nguồn dừng giao thực có thể dùng fixture stopResult ack_only/confirmed_stopped/failed/unknown; callback trỏ đúng sourceId và time:

```json
{"sourceKind":"shipment","intentOperationId":"<rootId>","scenarioEventRef":"<sourceId>","sourceEventRef":"SIM-STOP-001","occurredAt":"<sameSourceTimeUTC>"}
```

```powershell
pnpm cancellations:source --stop --file <verified-stop-event.json> --key SIM-STOP-KEY-001
```

HTTP API105 cần bearer server và audience riêng `modeva.mock-cancellations`; không gửi token qua web UI, ảnh, issue hay log. Registration confirmed_stopped chưa thay callback. Đã issue hoặc actual physical source thì không dùng before_handoff để đảo kho; chặn giao/đối soát/hậu mãi tiếp tục riêng. Mô phỏng chưa tự gửi lệnh tới carrier thật.

## Kết quả chưa rõ

Giữ cùng hint/key/nội dung/version sau mất mạng hoặc202; tải lại trang và dùng “Tra lại cùng thao tác”. Không xóa hint rồi tạo ý định mới để bỏ qua lỗi. Sai quyền/assignment/identity cần phiên hợp lệ và scope hiện hành để tra; token/browser binding không cấp lại quyền. Request dùng order version, assess root version, restore promotion version. Cùng key khác nội dung409; stale412. Không lưu được sessionStorage thì chưa gửi mutation.

## Kiểm chứng và giới hạn

`pnpm check`, `pnpm test:integration`, `pnpm build`, `pnpm test:cancellations`; regression đầy đủ bằng `pnpm verify:cancellations`, freshness bằng `pnpm verify:cancellations-evidence`. Bằng chứng thực, CI đúng commit và review được chốt bên dưới. Lõi mô phỏng không bao gồm hoàn tiền/trả hàng, carrier/bank/POS thật hoặc nghiệm thu120 AC.

## Kết quả chốt

Full `pnpm verify:cancellations` trên CI Ubuntu/Chromium Passed **59 unit / 238 Mongo / 142 browser**, lint/typecheck/build/peers/auditprod; 270 source hashes / 79 runtime screenshots. [Receipt](evidence/p09-15/validation.json), [CI exact application bbd3dfb success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765), [CI receipt](evidence/p09-15/ci.json), [review054](../project-control/REVIEW_P09_15.md). `pnpm verify:cancellations-evidence` kiểm freshness riêng.142 browser =132 prior +10 bước 15;238 Mongo gồm20 bước 15, không cộng targeted reruns/ảnh thành tests mới.

Local lint/types/59 unit/build Passed;234 Mongo full trước bổ sung4 counterexamples,20 bước 15 targeted Passed/96 skipped,10 browser bước 15 Passed trên bản cuối. Lần đầu3 assertions fixture dùng sai return/scenario/coupon đã sửa; browser selector trùng nội dung được thu hẹp đúng status, không bỏ assertion. Full CI cuối không skipped/flaky/retries. Test DB owned generated/teardown, orphan check sạch. Policy và adapter local đã cài additive; không grants/order/source/reset và credential không in. Khởi động lại app local để đọc env mới; Manager/Sales cần explicit delegation/login riêng theo phần trên.

Backend ced5857/UI d21b85e/late-source bbd3dfb kiểm/push riêng; commit chốt docs/receipts không thay application source. Giữ prompts/design assets/evidence bước 09.01…14. Next IDs DOC-SPEC-201 / DEC-145 / CTRL-REVIEW-055. bước 09.16 mới đề xuất trả hàng/hoàn tiền có nguồn sau rà contract/phụ thuộc khi được giao; chưa thực hiện.

## Nối tiếp bước 09.16

Scope hiện hành/bằng chứng ở [hướng dẫn trả hàng và hoàn tiền](AFTERSALES_GUIDE.md). Physical return/eligibility/commercial reduce/cash refund có nguồn và quyền riêng; H không đồng nghĩa mất quyền hoàn, source unknown không cho lặp effect. Paid cancellation giữ nguồn bước 15, refund proposal không tạo case nhận hàng giả; Returned giữ recognition/COD history, cash refund không tự tăng Q hoặc hoàn quota. Các kết quả/giới hạn phía trên là historical snapshot từng phase.
