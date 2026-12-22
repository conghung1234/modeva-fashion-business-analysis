# Review bước 09.13 — Thu và đối soát COD theo nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-052 |
| Trạng thái | Self-review hoàn thành trong scope; nguồn/người/tiền mô phỏng |

[ADR195](../09-development/ADR-013-SOURCED-COD.md)/[guide196](../09-development/COD_GUIDE.md) nối FR012/026/028, UC023/026, AC109…111, API097/098/111, SIM-COM-06/10 và actual guards/tests. Áp dụng tham khảo phù hợp qua preconditions, source authority, ledger grain và counterexamples; giữ stack/schema, phần tài liệu đã đầy đủ. Không kích hoạt AGENTS của repo tham khảo thành quy trình/branch policy của MODEVA.

## Kết quả và bằng chứng

- Full `pnpm verify:cod` trên Ubuntu/Chromium CI: **59 unit / 200 Mongo / 123 browser** Passed, lint/typecheck/build/peers/auditprod; [receipt](../09-development/evidence/p09-13/validation.json) có 245 source hashes / 65 runtime screenshots.123 browser =114 prior +9 COD; không tính ảnh hoặc targeted reruns thành tests mới.
- [CI exact source4c3b397 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50949624552), [receipt](../09-development/evidence/p09-13/ci.json), head_sha 4c3b397c40893b88b6290e04c3480aba1d9ac7cb, mọi job success. Backend 29fb961/UI4c3b397 push riêng; commit chốt docs/receipts không thay app source. Receipt full và ảnh cuối lấy artifact CI đúng SHA, freshness kiểm lại tại working tree.
- Local check59 unit/lint/types Passed, build Passed; targeted Mongo77/77 Passed, sau thêm negative pending-money guard:19 selected Passed/59 skipped (không gọi78/78 hoặc cộng vào CI). Browser9/9 Passed; owner check bổ sung tiền trướcT04 Passed. Không chạy lại full local chỉ để cộng số với full CI.
- Policy local additive, không grants/source/order/tiền/reset. DB fixtures chỉ namespace generated có ownership/teardown; orphan check sạch. Original prompts và design/evidence cũ giữ nguyên. Document/gate checks riêng, không full product/UAT acceptance.

## Counterexamples và disposition

| Challenge | Test/quan sát và xử lý |
|---|---|
| Browser nhập gross có trở thành money authority? | Exact source match; fake/cross-payment/authority flags rejected;097 chỉ receipt,098 actual source IDs/physical proof và explicit C mới post |
| Nghĩa vụ COD làm luồng giao cũ tắc hoặc bị coi đã trả? | Ban đầu root reconcile gây WORK_REVIEW_REQUIRED; chuyển về capture obligation và mở đúng unpaid/consent-bound guard thay vì bỏ kiểm tiền. Negative capture/coverage/source/refund pending đều chặn; legacy zero-payment giữ nguyên |
| Tiền thập phân có khiến API lỗi chuyển số? | Unit input1.5 phát hiện BigInt refinement chạy sau regex fail; thêm guard cú pháp trước conversion. Unsafe/negative/decimal amounts nay bị strict validation |
|350−25=325 hay675/300? | Thu khách gross memo/C, shop net cash-in, fee chỉ component. DB/UI kiểm đúng net và không effect kho/quota/order stage/recognition |
| Alias và hai khoản thật cùng amount? | Canonical economic identity cho duplicate transport; equal partial collections khác identity đều được giữ, overcollection là liability needs_review |
| Unknown bị0 hóa hoặc sửa source để khớp? | DTO/source giữ null; unknown memo placeholder0 không post. Statement mới chỉ fill null cùng identity, confirmed fields immutable, original receipt retained |
| Rollback, race và mất ACK? | Competing keys một posting; audit fault rollback command/payment/order/receipt/post; original operation ID và same-key replay, changed input409 |
| Current scope có được kiểm trước replay/read? | Revocation/identity drift/reassignment/role union tests; Admin/Warehouse/owner không staff COD authority, Sales assigned only |
| Source đến muộn hoặc thời gian không khớp? | Original issue/handoff/time guards, future/conflict rejected; late collection records liability without resurrecting order/stock. Historical Delivered label không khẳng định chưa thu nếu tiền đã đến trướcT04 |
| asOf/cursor có lộ tương lai hoặc gọi GET để ghi? | recordedAt cutoff cho receipt/posting, current projection không thay lịch sử; canonical effect paging, cursor bound actor/authVersion/purpose/operation/asOf, role/query privacy checks |
| Reload/storage có tạo ý định mới? | Persist before dispatch; lost-response reload one posting/one command; no-storage zero dispatch; revoked403 retains hint. Input hint chỉ machine refs/amounts/template, không free text/PII/bearer |

Code assertions được đọc ở tests/integration/order-work.test.ts, tests/unit/cod.test.ts và tests/cod-browser/cod.spec.ts. Layout rà ảnh thật1440/390 và browser overflow checks320/390/768/1440; không sửa Design System hoặc ẩn dữ liệu để có ảnh đẹp.

## Giới hạn và bước sau

Giữ6roles/24collections/368fields/migration0001/stack.81 business route-method pairs +2 health,112design operations/120AC còn partial. Chưa production carrier/bank, cash/POS, general online/refund reconcile hoặc report modes, cancellation/refund execution, Completed/recognition/reporting/full UAT/load/restore/deploy. Fee dùng net posting grain có source, không tuyên bố đây là sổ kế toán production. Không tự thêm maker/checker không có trong matrix; self-review không là independent QA hoặc merchant approval.

ID tiếp197/DEC141/CTRL053. bước 09.14 chỉ đề xuất hoàn tất/ghi nhận sau rà contracts và được người dùng giao; chưa thực hiện.
