# Review bước 09.05 — Kiểm kê và điều chỉnh có quyết định độc lập

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-044 |
| Trạng thái | Hoàn thành core local / MÔ PHỎNG |
| Scope | UC-021, US-034/035, AC-100…105; API-035/036/039…041/044…047 theo kind đã triển khai |

## Đầu ra và kiểm soát

/van-hanh/kiem-ke nối MongoDB: server chụp book/version/mốc, ghi quan sát bất biến, submit, lập đề nghị đúng delta, Manager độc lập duyệt/duyệt lại, chỉ người được giao áp. Giữ Q/R/H guards và chuỗi nguồn đủ version; không direct-set hoặc tự lấy0 thay unknown. Duyệt khác requester và counter theo personKey/evidence, authority hiện hành; đổi account cùng người không vượt guard. Thu hồi quyền/thay proof chặn cả replay.

Atomic document/Approval/journal/projection/registry/audit; apply race một tác động, multi-SKU rollback toàn lô. Known physical drift giữ delta gốc và cần reapproval khi tồn đổi sau duyệt; unknown/backdated/missing hoặc adjustment khác chặn count cũ. Audit giữ Approval trước/sau mỗi quyết định. OperationView đúng contract, assigned lookup theo purpose apply, không lộ private anchors/proof.

[ADR175](../09-development/ADR-005-INVENTORY-COUNTS.md) · [Guide176/demo/trace](../09-development/INVENTORY_GUIDE.md) · [Receipts](../09-development/evidence/p09-05/validation.json).

## Bằng chứng thực thi

`pnpm verify:inventory` Passed:40unit/64Mongo integration/38browser (4foundation+10account+8catalogue+8stock+8inventory), lint/typecheck/production build/peers/auditprod;138source hashes/26ảnh runtime riêng bước 09.05. Bao gồm actual UI Warehouse→Manager→assigned Warehouse và320/390/768/1440 không page overflow. Giữ ảnh/receipt bước 09.01…04 và316ảnh thiết kế, không đổi baseline/gate hoặc nhận đủ112API.

Test bổ sung input/CSRF/precondition/replay/DTO; unknown baseline; book10/count9+knownreceipt2→book12/projection11; self/same-person/counter approval; current proof/grant revocation; Q+delta≥R; reapproval/audit; missing/unknown/backdated chain; double-correction từ count cũ; race và fault-injection rollback. Reserved/fault fixtures chỉ trong DBtest có ownership, không chứng minh runtime order/reservation. DB test tách demo và dọn đúng namespace; không reset DB demo. Lần kiểm đầu Mongo chưa chạy đã thất bại và không được tính Passed; sau khi khởi động Docker, toàn bộ lệnh tổng hợp chạy lại thành công.

## Git / CI

Backend A[0ad3539](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ad353994d4b4ddab7fe3b9153edeed190ff2108) đã kiểm và push riêng. Nhóm B[a669297](https://github.com/conghung1234/modeva-fashion-commerce/commit/a669297f890b7ec84c1893fd47629ef2bb4ac442) gồm UI/browser/runner/evidence và bổ sung audit Approval trước/sau, đã kiểm tổng hợp và push riêng. [CI code B success trên Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50791755890), [receipt API thực](../09-development/evidence/p09-05/ci.json) xác minh đúng head_sha a669297; không dùng CI backend thay thế. Document/UTF-8/limited secret/gate và138source/26ảnh freshness checks Passed. Nhóm C chỉ README/tracking/receipt bàn giao; hash theo Git log.

## Giới hạn / tiếp tục

5route-method pairs mới, tổng54business+2health. Chưa opening dương/unknown reconciliation, reject/cancel adjustment ngoài contract, return_receipt, duyệt ngoại lệ nhập, giỏ/quote/checkout/đơn/POS/tiền/report/fullUAT/load/restore/deploy. Không có reviewer độc lập thì giữ chờ. API đa kind vẫn partial.

Đề xuất bước 09.06 giỏ/quote theo backlog và phụ thuộc nguồn tồn, chỉ làm khi được giao; chưa tìm thấy bộ prompt con gốc nên không gọi đề xuất là nguyên văn. Giữ sáu vai trò/24collections/368fields, Design System và stack đã chốt. ID tiếp DOC-SPEC-177/DEC-125/CTRL-REVIEW-045 khi có nội dung thật.
