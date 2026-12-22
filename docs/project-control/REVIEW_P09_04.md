# Review bước 09.04 — Đọc tồn và nhập/kiểm nhận có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Record ID | CTRL-REVIEW-043 |
| Trạng thái | Hoàn thành core local / MÔ PHỎNG |
| Scope | API-032…037/041…043/047 theo receipt thường; core local MÔ PHỎNG |

## Đầu ra

- /van-hanh/kho nối MongoDB: projection Q/R/A/H, I từ nguồn dự kiến, sổ và phiếu nhập nhiều dòng; states loading/empty/denied/error/stale/pending_review.
- Receipt draft→physical count→accept, phân loại đạt/cáchly; qualify-held riêng theo phần H còn của đúng receipt/dòng. Journal append-only, version/idempotency/fence/operation/audit và projection cùng transaction; source event/key khác retry.
- Current grants/scope/authority tại server; Manager/Kho chỉ ordinary source, Sales assigned availability, Admin kỹ thuật deny; không business grant giả hoặc direct-set balance.
- Opening-zero local có explicit simulated evidence và confirmation, no-history/no-reset; đã có quan sát nhận/kiểm kê cũng từ chối. API không tự lấy0 làm baseline cho seed.
- Nhóm backend A[a41932a](https://github.com/conghung1234/modeva-fashion-commerce/commit/a41932a) đã kiểm và push riêng. Nhóm B UI/browser/runner/evidence và siết guard/DTO chốt sau kiểm.

[ADR173](../09-development/ADR-004-STOCK-RECEIVING.md) · [Guide174](../09-development/STOCK_GUIDE.md) · [Receipts](../09-development/evidence/p09-04/validation.json).

## Kiểm thực thi

pnpm verify:stock đã Passed:37unit/48Mongo integration/30browser (4foundation+10account+8catalogue+8stock), lint/typecheck/production build, peer check và audit prod. Receipt128source hashes/22ảnh runtime; document/UTF-8/limited secret/gate freshness checks Passed. CI code C8a2c913 đã success trên Ubuntu/Chromium từ checkout sạch; [receipt API thực](../09-development/evidence/p09-04/ci.json). Không dùng local hoặc CI baseline để thay kết quả code cuối. Không cộng các snapshot thành số test mới.

Coverage: input boundary/duplicate keys/CSRF/ETag/replay/changed intent; source physical duplicate, quantity sum/cumulative expected, Q8/H1/I1, multi-delivery, source H→Q, no reset/opening after observations, all-line rollback và concurrent deliveries giành phần expected cuối. Sales reassignment mất object, không rawbalance/movements. Browser test giữ password/cookies trong namespace riêng, screenshots chờ nội dung thật, viewport320/390/768/1440 và không overflow toàn trang.

Sau rà cuối, siết opening chống khai rỗng khi đã có physical observations, trả null thật cho trường appliedOperationId ở draft và kiểm action trước tra SKU private. Kiểm tách DBtest/receipt ownership giữa account và stock để không đụng tài khoản demo hoặc phá audit lịch sử.

## Giới hạn / tiếp tục

I dựa trên source expected có nguồn khai báo trong kịch bản mô phỏng; không xác minh NCC/kiểm kê doanh nghiệp thật. Baseline dương hoặc history chưa rõ phải chờ kiểm kê/điều chỉnh; không reset hoặc nhập số dư qua form catalogue. Pending receipts chưa vào projection và không chứng minh full reconciliation.

Chưa count/adjustment/return_receipt/duyệt ngoại lệ/tiền/đơn/POS/report/deploy/fullUAT/load/restore. API đa kind ghi partial theo guide; không nhận112API/120AC đầy đủ. Đề xuất tiếp bước 09.05 kiểm kê–đề nghị–duyệt–áp điều chỉnh theo maker-checker rồi luồng giỏ/checkout, chỉ thực hiện khi được giao; chưa tìm thấy bản prompt con nguyên văn.

Rà runtime contract đã chuẩn hóa phản hồi stock mutation/recovery thành OperationView, không thêm field result ngoài contract; UI dùng resultId và GET chứng từ hiện hành. Test HTTP kiểm tập field và nullable fields, bộ verify chạy lại sau thay đổi.


## Git / CI

A a41932a backend và B[f27fcd4](https://github.com/conghung1234/modeva-fashion-commerce/commit/f27fcd455d3916ae6230aa6fffcdc50dcc77da07) UI/guards/evidence đã push riêng. CI B [run50751121825](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50751121825) success trên Ubuntu/Chromium, giữ receipt baseline riêng. C[8a2c913](https://github.com/conghung1234/modeva-fashion-commerce/commit/8a2c9132515223987e93e4c5addb0d3961d0a020) chuẩn hóa OperationView đã kiểm lại toàn37/48/30 và push riêng; CI bản sửa [run50752217601](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50752217601) đã success trên Ubuntu/Chromium; receipt cuối xác minh đúng head_sha8a2c913, không dùng success B thay thế. Nhóm D chỉ README/tracking/CI receipt, không đổi nguồn app đã kiểm; hash cuối theo Git log.
