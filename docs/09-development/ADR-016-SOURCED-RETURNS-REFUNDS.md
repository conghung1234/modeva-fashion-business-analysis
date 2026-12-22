# bước 09.16 — Trả hàng và hoàn tiền có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-201 |
| Trạng thái | Lõi mô phỏng đã kiểm/CI; chưa production |

Nguồn chuẩn: OpenAPI API038/068…071/087…092/105/112/062, SIM-COM-04/08/09/10/11, permission matrix và mongo-data-model.json. Giữ6roles/24collections/368fields/migration0001/stack/Design System. Áp dụng tài liệu tham khảo vào BSON types/nullable/reference/transaction thay SQL mẫu, strict API resource versions và SRS preconditions/alternative flows/counterexamples. Không thay phần đã đủ.

## Hàng và điều kiện

API068 nhận đúng dòng/qty, reason enum, note và requestedResolution, If-Match order. Chỉ ghi case/claim và việc tiếp; không nhập kho hoặc giữ P. Customer/verified Guest own hoặc Sales assigned/Manager W; các case cộng dồn không vượt dòng gốc. Thiếu policy hoạt động vẫn giữ pending khi policy record đã cài; trước cài feature chưa bật. Case giữ cả unknown/từ chối; không biến phản ánh thành kết luận. API071 chỉ ghi lựa chọn/consent, chưa giữ SKU thay hoặc full exchange.

API038 lập phiếu return_receipt theo case/returnLineId, không apply. Các API nhận/kiểm/qualify hiện có mở đúng discriminator return_receipt. Offline fixture độc lập giữ actual quantity, source receipt identity, physical time, inspection và finding. Warehouse cần đúng inspect/count/accept purpose; count body không tự thành trusted source. Nhận và kiểm đúng chứng từ mới append stockMovement return_inspection: good→Q, quarantine→H, R giữ nguyên. Cumulative receive theo case/order/issued line ngăn nhận hai lần; tái kiểm cần fixture riêng và chỉ H→Q. Source/effect identity không dedup theo amount/SKU trần. Kho chỉ DTO physical, không eligibility/money/budget.

API087 Manager C riêng, If-Match case, kiểm policyVersion và evidenceRefs thật bao gồm nguồn mới nhất. Đổi ý:7×24h từ Delivered có nguồn, tính tại request, đúng dòng/qty và hàng saleable. Lỗi giữ case ngoài window; eligible cần finding merchant_fault có nguồn, hàng lỗi ở H vẫn có thể đủ điều kiện hoàn. Unknown/missing source không tự eligible. API069 chọn own/physical/assessment projection ở server; GET không tạo nguồn/receipt/adjustment.

Chỉ khi toàn bộ hàng đã giao được nhận trả và các case đủ điều kiện mới T09/T10; Shipping cần carrier delivery-failed + physical handoff/issue + nhận kho + assessment mới T11. Partial return giữ state cũ. Returned không hứa đã refund; recognition snapshot/time/revision và các nguồn thu gốc giữ nguyên. Commercial reduce tách cash refund, theo lineNet đã phân bổ, cumulative quantity/value budget và semantic key; không đợi goods resale. Chưa general commercial amendments/reversal/full exchange.

## Tiền và người chịu trách nhiệm

API070 Customer/Guest chỉ request operation, chưa Refund/P. API112 staff đọc đúng request amount/reason theo scope. API088 staff maker lập Refund chính thức, giữ nguồn yêu cầu; source cancellation bước 15 có thể returnCaseId=null, không tạo case vật lý giả. Sales chỉ đọc đề nghị mình lập trong assignment, C/Rf/P/remaining=null; không đọc budget toàn shop.

API089 Manager C khác maker personKey có identity evidence, không chỉ khác account. Lưu current maker/approver identity/authVersion/purpose và entitlement snapshot; approve kiểm ngân sách nhưng chưa reserve. API090 C recheck source/decision/current identities/assignment/version và min(C−Rf−P, phần quyền lợi dòng/case còn lại), rồi reserve P + original execution intent cùng transaction trước adapter lookup ngoài transaction. Không giả hạn mức cho phép split bypass. Nhiều approved proposals có thể cạnh tranh nhưng chỉ được nhận thực hiện trong ngân sách hiện hành.

API105 refund source có audience `modeva.mock-refunds`/bearer server độc lập, body MockEvent không chứa amount/confirmed/economicKey. Adapter tra immutable fixture đúng refund/intent/effect/time, lấy amount từ intent. Receipt commit riêng trước posting. Source confirmed/posting unknown vẫn pending bucket P; posting hợp lệ mới P→Rf một lần. Unknown/timeout không release; proof no_effect mới giải phóng P. Event alias không hoàn hai lần; các khoản thật khác economic identity cùng amount giữ riêng. API091 chỉ tra original intent, key lookup mới không tạo refund intent mới.

Capture, COD collected gross/settled net/fee và refund out giữ grain riêng; owner DTO có refunded amount/pending đúng nguồn. Không cộng receipt+posting, gross+net, hoặc trừ phí COD lần nữa. COD chưa settlement/coverage chưa đủ không cấp refund mới. Không ghi lại recognition, Q/R/quota, hồi state đơn hoặc tự đóng phản ánh khi hoàn tiền.

## Cạnh tranh, rollback và recovery

StoreConfig fence/snapshot/majority chung mọi critical write; source receipts/immutable movements/operations/audit trace cùng đối tượng. Same key khác canonical input409; reauthorize trước replay, original snapshot/ID trước stale version check. If-Match order/case/stockDocument/refund theo endpoint, không lấy child operation ETag thay target. Audit lỗi rollback enclosing effect; source confirmed đã commit không bị biến thành failed nếu post lỗi. Browser lưu machine intent trước POST, mất mạng/202/quyền đổi giữ cùng key/body/version; không storage thì không dispatch.

Counterexamples cần kiểm: request≠received≠eligible≠refunded; wrong source/line/cumulative qty; partial/all return; H eligible; ngoài window/missing time; same person hai accounts; stale participant/assignment; two execute keys; C−Rf−P/entitlement drift; receipt-post fault; unknown/no_effect/alias; lost response/reload; Warehouse/Sales field scope; late sources và commercial history. Kết quả thực/CI và disposition sẽ chốt tại guide/review, không coi self-review là QA độc lập hay merchant acceptance.

SSR private workspace cấp source finding/claim gốc chỉ cho Manager return.assess C; Sales/owner/Warehouse không nhận context xét đó. Case money panel không gửi actual C/Rf cho Sales dưới dạng PaymentOwn DTO; chỉ payment metadata, null vì field không được cấp. Recovery component vẫn mounted sau state transition, chỉ giấu controls khi không action/hint/error; không xóa hint chưa rõ để làm giao diện gọn.
