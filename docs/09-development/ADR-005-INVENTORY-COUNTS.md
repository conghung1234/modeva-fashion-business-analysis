> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# ADR — Kiểm kê và điều chỉnh có quyết định độc lập

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-175 |
| Phần | bước 09.05 / MÔ PHỎNG |
| Basis | SIM-FND-1, UC-021, US-034/035, AC-100…105; API-035/036/039…041/044…047 |

Người dùng giao kiểm kê và đề nghị–duyệt–áp điều chỉnh. Giữ Next.js/TypeScript/Node.js/MongoDB,6role/24collections/migration0001 và Design System. Đọc Next docs cài trước code. Không đổi baseline nghiệp vụ, schema hoặc tạo reviewer giả để qua gate.

## Snapshot và mốc quan sát

CountCreate chụp q/r/h/version/lastOperationId và thời điểm ở server dưới common fence. Chỉ chụp balance known có journal hiện hành khớp và operation nguồn succeeded; thiếu nguồn không nhận0 hoặc suy baseline dương. Private anchors/actor evidence nằm trong operations.inputSnapshot, không thêm collection/field hoặc trả ra DTO công khai. StockDocLine.inspectionRef tham chiếu operation nguồn chụp/đếm; API không nhận client qAtCount/actor/approval.

CountRecord chỉ cho draft, countAt từ snapshot trở đi và không tương lai, qty nguyên. Q vật lý gồm hàng dành R và không gồm H/I. Nếu có movement từ snapshot tới countAt, server cần chuỗi version liên tục, q/r/h trước-sau/delta đúng, operation committed và occurredAt rõ/đúng thứ tự; server tính book tại mốc đếm, không sao giờ ghi thành giờ xảy ra. Sau ghi, anchors tại countAt và proof người đếm được lưu trong registry; observation gốc không sửa. Submit chốt count thành inspected, không thay inventory.

Bridge sau đếm phải đủ toàn chuỗi đến balance hiện hành, không chỉ cộng đại số bỏ qua khoảng trống. Event unknown/backdated/missing/op thiếu hoặc balance khác ledger thì409 chờ đối soát và đếm mới khi nguồn đã rõ. Adjustment/correction từ một kiểm kê khác làm count cũ mất điều kiện bridge, không coi sửa sổ là hàng vật lý mới để áp lệch lần nữa. Có drift physical đã rõ thì delta gốc giữ nguyên: T0Q10/count9, nhận+2 đúng nguồn→T1book12/projection11/delta−1; không9−12=−3. R/H vẫn đối chiếu đúng chuỗi.

## Request / approve / apply

Đề nghị chỉ từ count inspected, delta nonzero bằng kết quả quan sát, đúng lineId/SKU và current comparisonVersion. Một count-line chỉ đi vào một adjustment; không đổi reference/key để áp lại cùng lệch. Pending request chưa thay kho. Snapshot/authority/mốc thiếu thì deny/chờ, không tạo nguồn bù.

Manager đủ inventory.adjust_approve mới duyệt; phải khác requester VÀ counter theo personKey có identity evidence. Requester/counter snapshot được đối chiếu lại user active/authVersion/evidence/capability; hai account cùng người không độc lập. Không có reviewer phù hợp thì giữ chờ. Không đặt hạn mức mới hoặc tăng headcount mô phỏng.

Duyệt lưu Approval và proof approver/current authority, chốt delta/book/version; server giao executor cho requester còn inventory.adjust_apply, nếu requester không đủ thì cho người duyệt đủ apply. Assignment nằm context quyết định và approval operation.assignedTo, không nhận từ client. Chỉ executor có quyền hiện hành được áp. Apply tái kiểm requester/counter/approver identity, current authority, decision/version, Q+delta≥R và giới hạn Qty. Bản stock đổi sau duyệt phải duyệt lại; chỉ rebase quyết định khi bridge physical đủ nguồn. Self-approval/revocation/changed proof không được replay mutation.

Apply ghi journal adjustment bất biến, giữ R/H, cập nhật projection/count decision/registry/audit cùng transaction. Hai key cạnh tranh chỉ một effect; một dòng sai rollback toàn lô. Retry cùng key/input sau reauthorization trả operation gốc; khác input409/stale412/thiếuversion428, unknown202 giữ ý định. Phản hồi và lookup đều đúng OperationView; GET chứng từ theo kind mới lấy trạng thái hiện hành. Assigned executor được lookup approval operation theo purpose apply, không union quyền hoặc lộ inputSnapshot/proof.

## Phạm vi

Mở5route-method pairs mới: counts/adjustments create và submit/approve/apply. Mở nhánh count/adjustment cho list/detail, record-count và operation lookup; receipt thường bước 09.04 giữ regression. Tổng54business route-method pairs trong scope và2health, không112API hoàn tất. Chưa return_receipt, duyệt ngoại lệ nhập, rejection/cancel adjustment endpoint ngoài contract, baseline dương/unknown reconciliation, giỏ/đơn/tiền/POS/report/deploy/fullUAT/load/restore. Các thiếu sót này không được xử lý bằng direct-set hoặc xóa lịch sử.

Toàn bộ verify:inventory đã thực thi Passed sau tích hợp UI:40unit/64Mongo integration/38browser, lint/typecheck/build/peer/auditprod;138source hashes/26ảnh runtime. Có kiểm same-person/counter approval, nguồn/timestamp/bridge, R guard, revocation/evidence changes, rollback multi-SKU, apply race và audit trước/sau reapproval. [Guide176](INVENTORY_GUIDE.md), [receipt thực](evidence/p09-05/validation.json) và [review/CI](../project-control/REVIEW_P09_05.md) tách kết quả local với CI code cuối.
