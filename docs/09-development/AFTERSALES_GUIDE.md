> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Hướng dẫn bước 09.16 — Trả hàng/hoàn tiền có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-202 |
| Trạng thái | Lõi mô phỏng đã kiểm/CI; chưa production |

Đọc [ADR201](ADR-016-SOURCED-RETURNS-REFUNDS.md), [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md) và guide bước 09.01…15. Không reset/seed dữ liệu hiện có để tạo demo.

## Cài đặt additive

```powershell
pnpm aftersales:bootstrap
pnpm aftersales:bootstrap --configure-adapter
pnpm aftersales:bootstrap --delegate manager@modeva.test --version <currentVersion> --key SIM-AFTER-MANAGER-001 --reason "SIM explicit aftersales authority"
```

Bootstrap chỉ policy/binding/audit; configure-adapter thêm token ngẫu nhiên server-only vào ignored `.env.local`, giữ token cũ, không in credentials. Restart app để nhận env mới. Delegation riêng chỉ Manager verified active, tăng authVersion nên đăng nhập lại. Sales có W maker/assigned, Warehouse có W physical, không nhận C xét điều kiện/duyệt/thực hiện tiền. Không có reviewer khác personKey thì giữ chờ, không mượn Admin hoặc hai account cùng người.

## Nguồn thực nhận và kiểm

Chủ đơn gửi yêu cầu đúng orderLineId/qty/reason/lựa chọn. Staff mở hồ sơ trả, Warehouse chỉ nhận/kiểm vật lý. Fixture độc lập ngoài Git, ví dụ:

```json
{"caseId":"<caseId>","sourceReceiptKey":"SIM-RETURN-BATCH-001","physicalReceiptRef":"SIM-PHYSICAL-001","occurredAt":"<actualSourceTimeUTC>","finding":"merchant_fault","lines":[{"returnLineId":"<caseLineId>","skuId":"<skuId>","receivedQty":1,"goodQty":0,"quarantineQty":1,"inspectionRef":"SIM-INSPECTION-001"}]}
```

```powershell
pnpm aftersales:source --kind receipt --file <verified-return-receipt.json>
```

Finding consistent/merchant_fault/customer_damage/unknown là quan sát độc lập, không lấy flag client làm quyền. Nguồn phải đúng case/revision/dòng/time; sai hoặc chưa rõ thì không force nhập kho/eligible. API038 tạo phiếu, record-count ghi đúng thực nhận, accept-receipt áp good→Q/quarantine→H theo source. Cumulative quantities và source identities chống nhận hai lần. Manager xét API087 riêng; H không tự làm mất quyền hoàn. API071 chỉ ghi mong muốn đổi, chưa full exchange/giữ SKU/thu bù.

Tái kiểm H→Q cần fixture riêng:

```json
{"documentId":"<returnReceiptId>","lineId":"<receiptLineId>","qualifiedQty":1,"inspectionRef":"SIM-REINSPECT-001","occurredAt":"<actualSourceTimeUTC>"}
```

```powershell
pnpm aftersales:source --kind qualification --file <verified-reinspection.json>
```

## Đề nghị, duyệt và thực hiện hoàn

API070 chỉ tạo requestoperation từ case, chưa P; Sales/Manager lập proposal API088 dựa API112, đúng payment/case/amount. Paid cancellation dùng bước 15 cancellation root source và returnCaseId=null. Approver Manager C khác maker personKey, approve chưa reserve. Execute recheck live budget, current participants/decision/entitlement rồi giữ P trước adapter lookup. Nếu chưa có source, giữ unknown/P và original intent, không tạo lần hoàn mới.

Nguồn hoàn độc lập chỉ đăng ký khi có original executed intent/P:

```json
{"refundId":"<refundId>","evidenceRef":"SIM-REFUND-STATEMENT-001","economicRef":"SIM-REFUND-EFFECT-001","result":"confirmed","occurredAt":"<actualSourceTimeUTC>"}
```

```powershell
pnpm aftersales:source --kind refund --file <verified-refund-statement.json>
```

Fixture trả sourceId. API091 lookup tra source/intent gốc rồi post; hoặc gửi API105 đúng audience/bearer server (không browser token):

```json
{"sourceKind":"refund","intentOperationId":"<originalExecutionOperationId>","scenarioEventRef":"<sourceId>","sourceEventRef":"SIM-REFUND-EVENT-001","occurredAt":"<sameSourceTimeUTC>"}
```

```powershell
pnpm aftersales:source --kind refund-event --file <verified-refund-event.json> --key SIM-REFUND-INGRESS-001
```

Unknown giữ P; no_effect chỉ có proof độc lập mới release P. Source confirmed/posting unknown vẫn P, lookup tiếp original intent; posting known mới chuyển Rf một lần. Không gộp hai effect thật chỉ vì cùng amount; alias cùng economic identity không hoàn thêm. Kho/quota/recognition/giá đơn gốc không đổi khi refund.

## Kiểm thử và giới hạn

`pnpm check`, `pnpm test:integration`, `pnpm build`, `pnpm test:aftersales`; full regression `pnpm verify:aftersales`, freshness `pnpm verify:aftersales-evidence`. Số thực/CI và review chốt bên dưới. Chỉ mô phỏng nguồn/identity; chưa production bank/carrier, POS/social, full exchange/general amendments/reversal/report10metrics/full UAT/load/restore/deploy. Giữ master prompt, tài liệu tham khảo, design/evidence cũ.

## Màn hình và recovery

Chủ đơn mở `/don-hang/<orderId>` → chọn dòng/qty/reason/lựa chọn → `/tra-hang/<caseId>`. Staff dùng `/van-hanh/tra-hoan` và chi tiết case. Warehouse lập phiếu từ source, ghi count rồi áp inspection; Manager C xem claim/finding gốc và xét điều kiện. Người có W ghi refund request theo khoản, Sales maker mở nguồn request và lập proposal; Manager C độc lập duyệt tại `/van-hanh/hoan-tien/<refundId>`, nhận thực hiện rồi tra original intent khi có fixture. Sales không nhận C/Rf/P qua cả API/SSR; null do field unavailable không có nghĩa nguồn mất. Customer/Warehouse không nhận private assessment context.

Hint chỉ machine codes/IDs/enum/qty/decimal amount/source refs, không free text/PII/bearer; persist trước POST. Network/202/401/403/404 giữ key/body/version và opaque actor binding. Sau reload, dù order hết remaining qty, receipt applied hoặc approval đã đổi, nút tra cùng action vẫn mount khi có hint. Storage/corrupt context khóa dispatch. Kết quả known mới đóng hint; stale/no-effect guard rõ yêu cầu rà lại, không tạo ý định mới để bỏ qua unknown. Áp inspection không cần eligibility, eligibility không refund, approve không reserve, execute reserve chưa refunded.

## Kết quả chốt

Full `pnpm verify:aftersales` CI Ubuntu/Chromium Passed **59 unit / 264 Mongo / 154 browser**, lint/typecheck/build/peers/auditprod; 292 source hashes / 89 runtime screenshots. [Receipt](evidence/p09-16/validation.json), [exact app57d77ae CI success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005), [CI receipt](evidence/p09-16/ci.json), [review055](../project-control/REVIEW_P09_16.md). `pnpm verify:aftersales-evidence` kiểm freshness riêng.154 browser =142 prior +12 bước 16;264 Mongo gồm26 bước 16.

Local59 unit/lint/typecheck/build,262 full Mongo trước2 counterexamples bổ sung,26 bước 16 targeted Passed/116 skipped và12 bước 16 browser bản cuối Passed. Những lượt đầu có schema missing occurredAt, fixture race amount giả định sai, build cycle và selector/aria-label đã được sửa, không gọi các lượt lỗi Passed. Full CI cuối không skipped/flaky/retries. Policy/adapter local cài additive, không grants/order/source/tiền/tồn/quota reset, credential không in; restart app nhận env, delegation/login riêng theo phần trên. Test namespaces owned generated/teardown, orphan check sạch.

Backend5a9a1ca/UI-runner57d77ae kiểm/push riêng; commit chốt docs/receipts không đổi application source. Giữ prompts/design/reference/evidence bước 09.01…15. Chưa full exchange/general amendments/reversal, report10metrics, production/full UAT/load/restore/deploy. Next DOC-SPEC-203 / DEC-147 / CTRL-REVIEW-056; bước 09.17 mới là đề xuất sau instruction/contract review, chưa làm.
