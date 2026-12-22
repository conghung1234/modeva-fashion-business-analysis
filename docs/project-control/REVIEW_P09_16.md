# Review bước 09.16 — Trả hàng và hoàn tiền có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-055 |
| Trạng thái | Self-review hoàn thành trong scope; người/nguồn/nghiệp vụ mô phỏng |

[ADR201](../09-development/ADR-016-SOURCED-RETURNS-REFUNDS.md)/[guide202](../09-development/AFTERSALES_GUIDE.md) trace API038/068…071/087…092/105/112/062, SIM-COM-04/08/09/10/11 và permission matrix tới consumer/guards/assertions. Đọc tài liệu SRS có hướng dẫn và hợp đồng triển khai hiện hành; áp dụng schema/API discipline bằng BSON/reference/nullable/transaction và strict resource versions. AGENTS/skills của donor là tham khảo, không thay repo policy hoặc bắt buộc subagents. Không sửa phần thiết kế đã đủ; self-review không là independent QA/merchant approval.

## Bằng chứng

Full `pnpm verify:aftersales` CI Ubuntu/Chromium Passed **59 unit / 264 Mongo / 154 browser**, lint/typecheck/build/peers/auditprod; [runtime receipt](../09-development/evidence/p09-16/validation.json) chứa 292 source hashes / 89 runtime screenshots.154 browser =142 prior +12 bước 16;264 Mongo gồm26 bước 16. [Exact application 57d77ae CI success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005)/[CI receipt](../09-development/evidence/p09-16/ci.json), head_sha 57d77ae946c643dc59881a01a81d5161597ae944, mọi job success. Bằng chứng/ảnh từ artifact đúng SHA, không cộng reruns, ảnh, docs/gate vào tổng tests. Source/screenshot freshness kiểm riêng sau docs-only changes.

Local59 unit/lint/typecheck/build Passed,262 full Mongo trước2 case bổ sung,26 bước 16 targeted Passed/116 skipped,12 bước 16 browser bản cuối Passed. Namespace owned generated/teardown, orphan check sạch; policy/adapter setup additive không grants/order/source/tiền/tồn/quota reset. Credential nằm ignored env/receipt files, không log hoặc đưa vào artifact. Historical evidence/prompts/design assets giữ nguyên.

## Findings và disposition

| Challenge/finding | Named runtime assertion và consumer/disposition |
|---|---|
| Request thành received/eligible/refunded? | `request retains the customer claim...`; own proof/current order version, cumulative qty, stock/money snapshot unchanged, NULL receivedQty giữ chưa rõ |
| Warehouse dùng ảnh/callback hoặc body count để tự nhập Q? | `only a verified received/inspection source...`; immutable fixture match case/hash/SKU/quantity/time, cumulative case/order/issued guards; request/count chưa Q, accept mới Q/H |
| Hàng lỗi ở H không được hoàn? | `damaged goods can be eligible in H...`; Manager C căn cứ merchant_fault, H không phải điều kiện phủ nhận quyền lợi; qualifier H→Q có independent inspection không refund |
| Partial/all return hoặc Shipping callback? | Partial giữ Delivered; Completed→Returned giữ recognition; T11 cần actual handoff/issue + carrier failure + received/eligible. Callback đơn lẻ không Returned/Q |
| Cửa sổ7ngày bị thay bằng lúc nhập? | `the seven-day change-of-mind window uses the sourced delivery...`; case outside window lưu refusal, không xóa claim; source missing/unknown không ép eligible |
| Commercial amount trôi theo live price hoặc bị sửa? | Original lineNet allocation/cumulative qty/value/semantic key, immutable command snapshot; `unknown coverage or a tampered commercial amount...` chặn money. No recognition rewrite, commercial reduce khác cash period |
| Người lập tự duyệt hoặc hai accounts cùng người? | `approval checks person identity...`; current maker/checker personKey/evidence/authVersion, default Admin/Sales C deny. Approve không P; stale participant/assignment chặn execute |
| Hai approved proposals/split source claim? | `two approved refunds race...`, `two proposals borrowing one customer request...`; live C−Rf−P + line/case + source-request caps, one excessive competitor admitted. Không giả fixed cap để split bypass |
| Source success là đã hoàn? | `confirmed source survives a posting failure as P...`; source commit riêng, posting fault giữ confirmed/posting_unknown/P, lookup original intent hồi phục. Unknown không release; actual no_effect mới release |
| Alias hoặc hai refunds cùng amount? | Economic/source identity, one posting/effect; `separate real refunds with equal amounts...` giữ hai effect thật, không dedup amount, không mượn source identity của refund khác |
| COD gross+net hoặc fee bị đếm lại? | `sourced COD refunds keep gross, fee and shop net separate after Returned`; C là sourced collected gross, fee+net=settled gross; refund out riêng, original COD posts/capture/history giữ nguyên |
| Rollback/lost commit? | Audit fault rollback enclosing stock, eligibility/commercial, approval và P; original request/execution IDs qua lost acknowledgement, same-key snapshot/current auth, no duplicate case/Q/P |
| Sales bị gửi financial fields qua SSR dù DOM không hiện? | Review tìm case workspace từng dùng PaymentOwn cho mọi staff. Đã sửa actual C/Rf→null vì role unavailable và label metadata rõ; `Warehouse sees physical fields only...` kiểm cả Sales/owner/Warehouse workspace data. Private claim/finding context chỉ Manager assess C |
| Recovery mất nút sau state đổi? | Controls giữ mounted, khi có hint vẫn tra original action dù remaining qty=0, receipt applied hoặc decision approved. Browser lost return/receipt/approval responses reload một effect; execute202 giữ P và original intent đến sourced completion |
| Storage lỗi hoặc source flag từ client? | Browser storage-disabled zero return dispatch; strict HTTP denies role/force/amount/result flags, source audience/bearer riêng; Customer/Guest không ops budget/source authority |

Các lượt lỗi ban đầu được giữ phân biệt: Mongo validator bắt thiếu CommercialAdjustment.occurredAt, đã thêm đúng source time; whitelist unit cũ cố ý chưa nhận return_receipt được mở kèm positive/unknown negatives. Fixture race đầu giả định giá250k trong khi SKU thực459k nên hai150k hợp lệ; đổi amount theo2/3 C để thật sự vượt budget, không sửa rule để làm test qua. Production build phát hiện cycle checkout→workspace→returns schemas, đã tách pure aftersales-status module. UI selector không có accessible name exact được sửa aria-label, không bỏ assertion hoặc tăng timeout để che lỗi.

Đã đọc actual assertions trong tests/integration/order-work.test.ts và tests/aftersales-browser/aftersales.spec.ts, xem ảnh1440/390 và overflow320/390/768/1440. Snapshot helper scroll về0 để tránh fixed skip-link xuất hiện sai trong full-page capture; không CSS-hide source/data. Controls đã hết hành động được thu gọn khi không có pending hint, vẫn phục hồi khi có hint. Trạng thái Returned/owner financial text và role-specific data cùng được rà tại consumer.

## Giới hạn

97business+2health,112design operations/120AC vẫn partial. Chỉ web revision1/source-known core; không full exchange, general commercial amendment/reversal, report10metrics, real bank/carrier/POS/social/full UAT/load/restore/deploy. Không tự reverse lịch sử khi source mới trái: giữ source/unknown/work và chặn new execution. Approve không reserve; execute reserve chưa refunded; Returned không hứa đã hoàn. Không tạo merchant sign-off hoặc số KPI kinh doanh đo thật. Next203/147/056; bước 09.17 mới đề xuất sau instruction và contract/dependency review.
