# Hướng dẫn P09-15 — Hủy đơn có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-200 |
| Trạng thái | Lõi mô phỏng; đang chốt kiểm thử/CI |

Đọc [ADR199](ADR-015-SOURCED-CANCELLATION.md) và [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md). Giữ bootstrap P09-01…14 theo guide cũ; không reset/seed để tạo demo mới.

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

`pnpm check`, `pnpm test:integration`, `pnpm build`, `pnpm test:cancellations`; regression đầy đủ bằng `pnpm verify:cancellations`, freshness bằng `pnpm verify:cancellations-evidence`. Bằng chứng thực, số kiểm thử, CI đúng commit và review sẽ được cập nhật sau khi chạy. Lõi mô phỏng không bao gồm hoàn tiền/trả hàng, carrier/bank/POS thật hoặc nghiệm thu120 AC.
