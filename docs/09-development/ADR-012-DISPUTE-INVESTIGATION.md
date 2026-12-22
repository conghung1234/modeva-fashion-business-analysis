# ADR — Điều tra và kết luận phản ánh giao hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-193 |
| Phần | bước 09.12 / nghiệp vụ, người và nguồn mô phỏng |

## Nguồn và phạm vi

Người dùng giao bước 09.12, tiếp tục yêu cầu kiểm/CI/commit/push từng phần, giữ các phần đã hoàn chỉnh và đẩy nhanh tiến độ. Tái dùng [hợp đồng triển khai](IMPLEMENTATION_CONTRACT.md)/[review protocol](AI_REVIEW_PROTOCOL.md), policy/transaction/fixtures/evidence runner đã kiểm. Áp dụng cách trace yêu cầu→guard→counterexample→runtime evidence của tài liệu tham khảo, không thay stack hoặc cài framework ngoài.

Theo [OpenAPI](../06-system-design/api/openapi.yaml), dùng API103 InvestigationRequest(finding,evidenceRefs) và API104 ConclusionRequest(conclusion,evidenceRefs), If-Match **dispute**; mở mode case trên074/073 và lookup062 cho original action. Không thêm API/collection/field/state ngoài schema: giữ6roles/24collections/368fields/migration0001. Claim gốc bước 09.11 là root operation; finding/conclusion là child operations cùng kind delivery_dispute, source riêng và resultRef trỏ root.

## Authority

Policy commerce.dispute-work ID90000000000000000000000d, immutable SIM-COM-1 order_stage; bootstrap additive, không grant/reset/tạo case. Sales W điều tra chỉ assigned:self. Manager C điều tra cần delegation riêng; Manager và Sales C kết luận cần explicit offline simulated delegation. Một active grant phải đủ codes/store/purpose; proof gắn user/role/policy và identity binding. Không cộng Sales W với Manager domain read để thành domain authority. Admin/Warehouse/Customer/Guest không work actions; own Customer/Guest tiếp tục đọc public conclusion đúng proof.

CLI explicit target/version/key/reason, chỉ thêm codes hợp lệ cho grant Manager/Sales, ghi grant/audit và tăng authVersion. Role/codes trả minimal cho operator, không credential. Replay không regrant code đã thu; identity/grant/policy drift từ chối cả replay và operation lookup. Không gọi đây là business approval hoặc QA độc lập. Matrix không yêu cầu hai người khác nhau cho finding/conclusion; không tự thêm maker/checker như refund, cũng không coi hai tài khoản là hai reviewer độc lập.

## Evidence và state

Investigation cần claim gốc và các refs thuộc đúng case/order; có thể ghi finding khi nguồn chưa rõ, chưa được kết luận. Known refs claim:rootId, carrier:receiptId và investigation:latestId được server dựng từ records thật, không client verified flags. Bằng chứng khác order/giả/trùng/thiếu bị chặn. Findings riêng tư, append-only; public DisputeView không thêm finding/contextHash/raw source/grants.

Conclusion cần latest investigation, contextHash nguồn/claim/assignment/order revision còn khớp, selected refs đã được điều tra, claim gốc và nguồn carrier terminal có occurredAt đủ proof. Recheck original physical/issue proof, carrier policy/time và T04 khi có delivered; delivery-failed là nguồn chưa giao cần diễn giải bởi người đủ quyền, không Returned hoặc refund. Missing-time/unknown không thể tự đủ căn cứ. Conclusion là public text do actor có delegation chịu trách nhiệm, không parse chữ để đổi kho/tiền/state.

Transaction snapshot/majority + common store fence: root state/version/nextAction, child action/input snapshot/result, order version và audit cùng commit. Investigate→executing, conclude→succeeded trên case; order stages/claims/physical source/stock/money/quota/recognition giữ nguyên. Finding và public conclusion giữ actor ref/time/evidence trong private history; nguyên văn claim/creator inputSnapshot không đè.

Same key/input sau current authority trả saved DTO trước stale/state guards; changed input409, thiếu428/stale412, closed case không action mới. Unknown commit giữ original operation ID, source/scope tái kiểm khi lookup/replay. Stale snapshot không được hiểu là live case; GET lại để có version hiện hành. Client durable hint trước POST chỉ action/refs/codes/binding, no PII/free text/secret.

## Source drift và reopen

Material source mới trong carrier transaction bump case version và yêu cầu rà finding; snapshot đã điều tra mà đổi nguồn thì không kết luận bằng finding cũ. Context canonical theo original intent/scenario/occurredAt, không theo transport ID: ACK và duplicate aliases cùng effect không reopen. Nguồn mới sau conclusion mở lại **case mới nhất** needs_review, giữ public conclusion/history trước và ghi audit case liên kết source operation; không tạo nhiều case mở bằng cách reopen mọi case lịch sử.

Work queue074 merge request/dispute theo ObjectId và cursor chung trong scope hiện hành, WorkItem không PII/claim/finding. Staff case SSR có private history/evidence sau đúng purpose; API073 giữ DisputeView allowlist. Case assignment kế thừa bước 09.11 và phải khớp order; không có standalone case-handoff API trong contract hiện hành, không tự invent. Manager đủ delegation domain có thể xử lý case người phụ trách cũ thiếu quyền; Sales không self-claim hoặc mượn domain.

## Giới hạn

Không tự giao/thu/hoàn tiền, sửa source/T04, Completed, recognition/reporting hoặc hậu mãi. Không giải quyết mọi nghiệp vụ chỉ vì case succeeded. Chưa carrier production, separate case reassignment, COD/cancellation/returns/refunds/POS/fullUAT/load/restore/deploy. Store fence chưa benchmark tải; self-review và mock fixtures không business sign-off. Bằng chứng local/CI chốt theo guide/review, không suy từ tài liệu thành Passed sản phẩm.
