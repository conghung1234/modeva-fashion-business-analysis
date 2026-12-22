> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Nguồn giao đến khách/T04 và phản ánh nhận hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-192 |
| Phần | bước 09.11 / nghiệp vụ và nguồn hoàn toàn mô phỏng |

[ADR191](ADR-011-CARRIER-DELIVERY.md) · [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md) · [case study](PORTFOLIO_CASE_STUDY.md). bước 09.11 nối đúng nguồn physical-handoff bước 09.10, không tạo lại shipment/order/stock. Toàn bộ dữ liệu và nguồn mô phỏng.

## Setup nhanh

1. Docker/Mongo replica set và setup đến bước 09.10; chạy `pnpm delivery:bootstrap`. Chỉ cài policy, không tạo đơn/tồn/grants/reset.
2. Đặt credential carrier riêng 48–200 ký tự URL-safe vào MODEVA_MOCK_SHIPMENT_BEARER trong .env.local ignored. Không NEXT_PUBLIC, không copy vào source/browser/log/ảnh; payment credential không thay thế carrier credential. Restart dev process nếu đổi env.
3. Tạo đơn web delivery theo guide cũ, xác nhận/soạn/pack, physical source và handoff hợp lệ. Đơn Shipping. Pickup T12 không dùng carrier/T04.
4. Local operator dùng `pnpm delivery:bootstrap --handoff-for <orderId>` để tra minimal intentOperationId gốc; không phải API công khai/quyền của khách.
5. Tạo file `tmp/carrier-event.json` ignored với ví dụ bên dưới, thay intent/source refs và occurredAt bằng mốc nguồn thật của mô phỏng. Chạy `pnpm delivery:bootstrap --source tmp/carrier-event.json --key SIM-carrier-transport-01`. Source adapter CLI có cùng service/guards với API105, không cần mở DevTools hoặc đưa bearer vào browser.
6. Owner vào `/don-hang/{orderId}` và Cập nhật nguồn và hồ sơ. Source delivered hợp lệ mới hiện Delivered/timeline; COD chưa thu/đối soát, chưa Completed hoặc recognition.

```json
{
  "sourceKind": "shipment",
  "intentOperationId": "aaaaaaaaaaaaaaaaaaaaaaaa",
  "scenarioEventRef": "delivered",
  "sourceEventRef": "SIM-CARRIER-EVENT-001",
  "occurredAt": "2026-12-22T01:00:00.000Z"
}
```

ID/time chỉ minh họa. Nguồn phải sau handoff, không mốc tương lai; không đổi timestamp để retry cùng sourceEventRef. `ack` chỉ nhận thông điệp; `unknown` chưa rõ; `delivery-failed` chưa có căn cứ nhận trả kho; `delivered`/`delivered-alias` cùng một delivery effect. occurredAt=null không đủ T04. Cùng payload/ID trả receipt cũ; cùng ID khác payload409; alias cùng effect không thêm mốc. Mốc delivered alias khác mốc gốc409, giữ mốc đã có.

## API trong phạm vi

| API | Runtime |
|---|---|
|105 POST /internal/mock-events | Thêm shipment mode, bearer/audience riêng, strict MockEvent, server-known scenario/physical intent; chưa refund mode |
|072 POST /orders/{id}/disputes | Customer own/Guest proven, strict DisputeRequest, If-Match order và Idempotency-Key, needs_review |
|073 GET /disputes/{id} | Own proof/current account hoặc Sales assigned original purpose; không Admin/Warehouse/Manager C chưa delegated |
|064/106/074 existing reads | Source timeline/pending work đúng scope; không raw source payload hoặc thêm quyền qua client |

Thêm2route-method pairs, tổng76non-health+2health trong scope.112design operations/120AC chưa nghiệm thu toàn bộ; multi-mode APIs còn partial. 200 response có thể là receipt needs_review, không tự coi Delivered. 202 unknown commit giữ ID/key/nội dung gốc; adapter replay cùng event; source receipt không có order ETag giả.

## Phản ánh chưa nhận

Owner chọn “Tôi chưa nhận được hàng” hoặc “Nguồn báo giao nhưng tôi chưa nhận”, gửi từ trang đơn. Chỉ ghi hồ sơ, không set trạng thái/hoàn tiền. Form giữ durable hint trước dispatch; mất phản hồi/reload dùng Tra lại cùng phản ánh, không key mới. Storage lỗi chưa gửi. Server vẫn nhận claim/evidenceRefs đúng contract qua API, giới hạn1open case/order; UI demo dùng mã lựa chọn để không lưu text tự do/PII vào storage.

Case được giữ trước/sau T04. GET073 cập nhật carrierClaim hiện hành, claim khách nguyên vẹn/publicConclusion null. Sales được giao có thể tra cùng ID đúng capability; chưa case work queue, investigation103/conclusion104/delegation C. Không tự sửa giờ gốc, release stock, thu COD, refund hoặc chuyển Completed để đóng phản ánh.

## Truy vết và kiểm

| Nguồn | Kiểm chứng runtime |
|---|---|
|API105 / UC016 / FR014/028 / T04 | Original T03/issue proof; temporal bounds; ack/unknown/missing time; one-effect races/aliases; no stock/money/recognition effects |
|FR032 / UC027 / API072/073 | Hai claim giữ riêng; ownership/expiry/Sales purpose; version/replay/one open case; no conclusion/refund |
|NFR001/002, source decisions | Strict bearer/audience/DTO, atomic audit rollback, real lost-commit-ACK, durable reload/no-storage dispatch |
|Design System + reference review protocol | Actual UI at320/390/768/1440; named counterexamples và source-hashed receipts, không test prose |

`pnpm verify:delivery` chạy toàn bộ regression trước +8browser delivery; `pnpm verify:delivery-evidence` kiểm freshness. Evidence mới ở evidence/p09-11, các phase trước giữ nguyên. Chỉ owned generated test databases, không reset demo. Kết quả local/CI thực tế được chốt bên dưới; không suy rộng ngoài phạm vi kiểm.

## Giới hạn

Chưa carrier production, COD collection/settlement, commercial recognition/reports, completion, case investigation/conclusion, cancellation/returns/refunds/POS/social conversion/full UAT/load/restore/deploy. Source failure không Returned/stock receipt. Source policy hỗ trợ core original web revision/physical handoff hiện có; future amendments/return workflows phải rà lại nguồn, không tự mở bằng body flags. Manager C investigation/conclusion cần bước authority riêng.

## Kết quả chốt

`pnpm verify:delivery` Passed **54 unit / 169 Mongo / 106 browser**, lint/typecheck/build/peers/auditprod; 218 source hashes / 54 runtime screenshots. [Receipt](evidence/p09-11/validation.json), [CI exact B 4914b4b success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50936627714), [CI receipt](evidence/p09-11/ci.json). Source/screenshot freshness Passed. A80151ff backend/B4914b4b UI+runner đã kiểm/push từng nhóm; C chỉ docs/receipts.

Đã cài policy local và tạo credential carrier riêng trong .env.local ignored, không in/copy secret. Bootstrap ordersCreated/grantsChanged/countersReset false; không tạo source/order/stock hoặc đổi password/grants. Test DB có ownership/teardown; snapshots bước 09.01…10 và design assets giữ nguyên.

ID tiếp DOC-SPEC-193 / DEC-137 / CTRL-REVIEW-051. Dừng ở bước 09.11; bước 09.12 chỉ đề xuất case investigation/conclusion theo contract và authority trước khi code.

## Nối tiếp bước 09.14

Phạm vi/kết quả bước 09.14 ở [hướng dẫn hoàn tất và ghi nhận](COMPLETION_GUIDE.md). Khi policy bước 14 được cài, first Delivered mới ghi nhận theo nguồn cùng transaction, T05 vẫn là action riêng có đủ guards. Completed giữ COD/claim/hậu mãi theo nguồn; các giới hạn và receipts bước 09.10…13 phía trên là snapshot của từng bước, không thay runtime hiện hành bước 14.

## Nối tiếp bước 09.15

Phạm vi hiện hành và bằng chứng ở [hướng dẫn hủy có nguồn](CANCELLATION_GUIDE.md). Request hủy riêng với quyết định C/nguồn độc lập; active request giữ fence với chuyển bước/physical issue/new capture. T06/T07/T08 chỉ R-release/Qsame trước bàn giao và tiền đã rõ; actual handoff/unknown/ACK giữ stop/reconciliation work. Không tự đảo COD/recognition/refund hoặc quota; Manager restore quota là action riêng. Kết quả/giới hạn phía trên là snapshot từng phase, không thay receipt/runtime bước 15.

## Nối tiếp bước 09.16

Scope hiện hành/bằng chứng ở [hướng dẫn trả hàng và hoàn tiền](AFTERSALES_GUIDE.md). Physical return/eligibility/commercial reduce/cash refund có nguồn và quyền riêng; H không đồng nghĩa mất quyền hoàn, source unknown không cho lặp effect. Paid cancellation giữ nguồn bước 15, refund proposal không tạo case nhận hàng giả; Returned giữ recognition/COD history, cash refund không tự tăng Q hoặc hoàn quota. Các kết quả/giới hạn phía trên là historical snapshot từng phase.
