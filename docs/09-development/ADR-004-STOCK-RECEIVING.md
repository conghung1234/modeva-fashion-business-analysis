# ADR — Đọc tồn và nhận/kiểm hàng core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-173 |
| Phần | bước 09.04 / dữ liệu MÔ PHỎNG |
| Basis | SIM-FND-1, API-032…037/041…043/047, UC-020; không mở toàn bộ nhánh các API đa kind |

Người dùng giao triển khai bước 09.04 đầy đủ theo phạm vi đọc tồn, nhập và kiểm nhận có nguồn. Giữ Next.js/TypeScript/Node.js/MongoDB, sáu role,24collections/migration0001 và Design System. Đã đọc Next docs cài trước code. Không đổi canonical contract/rules/UML hoặc reset DB.

## Quyền và giao dịch

Manager/Kho có stock.read_operational đúng scope xem balance/sổ; purchase.read_receipts xem receipt. Sales chỉ availability của SKU thuộc request pending hoặc revision hiện hành của đơn đang được giao; reassignment mất scope ngay, không đọc raw balance/ledger. Admin kỹ thuật không có business authority. Mỗi write kiểm current session/grants/capability/scope/authority trong common store fence trước replay.

Receipt create/count dùng kind stock_document; accept/qualify dùng stock_apply. Giữ If-Match trên chứng từ có sẵn, stable Idempotency-Key, allowlist/duplicate JSON/body bounds/CSRF. Cùng input trả kết quả gốc sau reauthorization; khác input409, stale412, thiếuversion428. Truyền operationId đã cấp vào transaction callback để journal, projection, document, registry và audit cùng commit. Unknown202 không tạo ý định mới. Registry needs_review được ghi nhận là quyết định chờ, không báo đã áp kho.

## Nguồn nhận và lượng

Mỗi lần giao có sourceReceiptKey duy nhất và mã phiếu nội bộ; physicalReceiptRef không tái sử dụng trên phiếu khác. Một chứng từ thực nhận nên chứa toàn bộ các dòng SKU của lần nhận đó. supplierEvidenceRef + SKU là nhóm nguồn dự kiến: expectedQty là tổng dự kiến của nguồn, giữ cùng tổng ở các đợt, không nhập số còn lại làm tổng mới. Cumulative lượng đã apply không vượt tổng nguồn; mâu thuẫn/thiếu expected hoặc vượt nguồn đưa pending_review/needs_review, cả Manager cũng không tự duyệt ngoại lệ bằng quyền nhận thường.

I được tính từ các nhóm nguồn receipt có expected rõ, trừ lượng thực nhận đã apply; null nếu chưa có nguồn/expected không rõ hoặc mâu thuẫn. Dự kiến trong phiếu nháp là thông tin nguồn, không tạo Q/R/H hoặc làm tăng A. inventory.incoming được cập nhật projection tại apply; API đọc I từ chứng từ nguồn để không bỏ thông tin dự kiến mới. Không coi supplier contact/PO management đã triển khai.

Physical count không copy expected, bắt buộc ghi riêng nguồn thực nhận. occurredAt có thể null; không giả bằng thời gian nhập và không nhận mốc tương lai. Accept đòi good+quarantine=received, đúng dòng, ít nhất một lượng nhận dương, baseline known và sức chứa lượng hợp lệ. Chỉ phần đạt tăng Q, phần chờ/lỗi tăng H; R không đổi và A=Q−R. Kiểm sau H→Q là effect khác, giới hạn theo đúng phần H còn của receipt/dòng và tổng H balance. Dòng nhận gốc giữ nguyên; DTO hiện hành cộng/trừ các qualification journal. Một dòng lỗi rollback toàn bộ lô.

## Số dư đầu kỳ

SKU mẫu chưa có baseline đáng tin phải giữ unknown. Không tự suy chưa có journal nghĩa là tồn0, không auto-bootstrap khi accept. CLI stock:initialize-zero chỉ local demo/test, yêu cầu --confirm-empty-simulated=yes và --evidence=SIM-..., xác nhận rõ kịch bản đã kiểm rỗng. Chỉ tạo Q0/R0/H0 nếu không có inventory/journal/reservation/order hoặc chứng từ đã quan sát thực nhận/kiểm kê cho SKU, kể cả chưa apply. Ghi operation, journal0→0 và audit; actor null là local operator, không tạo fake Admin. Lặp cùng evidence không reset số dư đã thay đổi, evidence khác bị409. Không hỗ trợ lấy baseline dương hoặc sửa balance hiện hữu bằng CLI này; lịch sử có sẵn cần quy trình kiểm kê/điều chỉnh sau.

## Phạm vi và kiểm

bước 09.04 chỉ receipt thường, stock reads và qualify-held từ receipt đó. API035/036/041/043/047 được triển khai theo kind/action nêu trên; không nhận đã hoàn thành mọi kind return/count/adjustment. Chưa kiểm kê/duyệt điều chỉnh, nhận trả từ returnCase, cart/order/reserve/issue/POS/tiền/report/deploy. Giữ ô C thiếu authority thì deny/chờ; không tạo người duyệt giả.

Nhóm backend:37unit/48Mongo integration, lint/typecheck/build đã kiểm trước nhóm UI. Luồng Q8/H1/I1, replay, trùng physical source, vượt cumulative source, H→Q, six-role scope, thu quyền trước replay, rollback lô, opening no-reset và race hai lần nhận cùng phần dự kiến cuối có test DB thực. Kết quả full browser/CI theo receipt bước 09.04 sau khi hoàn thành UI; không lấy backend test làm full UAT.

Vòng UI cuối:37unit/48Mongo/30browser, lint/typecheck/build/peer/auditprod Passed;128source hashes/22ảnh runtime trong receipt bước 09.04. Version DTO khi chưa có balance dùng version SKU chỉ đọc; quantity/coverage vẫn unknown, không tạo balance giả.

Phản hồi mutation/recovery kho chỉ trả OperationView chuẩn (resultType/resultId/nextAction), không gộp snapshot phiếu vào DTO operation. UI đọc lại chứng từ hiện hành qua API036 sau kết quả đã biết; unknown202 vẫn giữ cùng ý định. Browser kiểm tập field operation theo contract và null của phiếu nháp.
