# Hướng dẫn P09-16 — Trả hàng/hoàn tiền có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-202 |
| Trạng thái | Đang triển khai/kiểm thử mô phỏng |

Đọc [ADR201](ADR-016-SOURCED-RETURNS-REFUNDS.md), [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md) và guide P09-01…15. Không reset/seed dữ liệu hiện có để tạo demo.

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

API070 chỉ tạo requestoperation từ case, chưa P; Sales/Manager lập proposal API088 dựa API112, đúng payment/case/amount. Paid cancellation dùng P15 cancellation root source và returnCaseId=null. Approver Manager C khác maker personKey, approve chưa reserve. Execute recheck live budget, current participants/decision/entitlement rồi giữ P trước adapter lookup. Nếu chưa có source, giữ unknown/P và original intent, không tạo lần hoàn mới.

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

`pnpm check`, `pnpm test:integration`, `pnpm build`, `pnpm test:aftersales`; full regression `pnpm verify:aftersales`, freshness `pnpm verify:aftersales-evidence`. Số thực/CI và review cập nhật sau chạy. Chỉ mô phỏng nguồn/identity; chưa production bank/carrier, POS/social, full exchange/general amendments/reversal/report10metrics/full UAT/load/restore/deploy. Giữ master prompt, tài liệu tham khảo, design/evidence cũ.
