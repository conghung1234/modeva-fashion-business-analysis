# QR MoMo cá nhân và thông báo chuyển khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-287 |
| Quyết định | DEC-163 / MOMO-REPORT-1 / 2026-12-23 |
| Phạm vi | Prompt 6: ảnh gốc, hướng dẫn, own report và staff read; nhận tiền thật chưa triển khai |

Yêu cầu chủ website: dùng QR cá nhân do chủ cung cấp; không MoMo API; hiện mã đơn,
số tiền, nội dung dễ sao chép và câu “Chuyển khoản cần được cửa hàng xác nhận”.
“Tôi đã chuyển khoản” chỉ là thông báo, không paid/Completed. Nguồn hiện hành là
`D:\web\anh1.jpg`, JPG 113373 byte, SHA-256
`96073f12cab5833aa0dbb2e82e3a89f5f80ef50a85b85e90dea19a14bab3f2da`.
Đã đối chiếu ảnh: NGUYEN NGO CONG HUNG. Không suy số ví từ số liên hệ hay phần bị che.
`public/payments/momo-owner.jpg` được chép nguyên byte; Next Image unoptimized;
không tạo, vẽ lại hoặc biến đổi QR. Chủ website cho phép dùng ảnh trên website.
Sau chặn tự động ở bước upload, chủ website đã đồng ý rõ công khai ảnh trong
repository conghung1234/modeva-fashion-commerce và tiếp tục deploy Render.

## Biên nghiệp vụ hiện hành

Toàn bộ đơn checkout hiện có evidenceType=simulated, method online_mock/cash/cod;
quyền có điều kiện và chứng từ COD cũng chỉ áp dụng nguồn mô phỏng riêng. Không
đổi ý nghĩa enum hay migration0001 để biến đơn cũ thành giao dịch thật. QR thật
không chứng minh cửa hàng đã nhận tiền. Cảnh báo không chuyển tiền thật đặt trước QR.
Chỉ hiện QR khi đơn được phép gửi báo mới; ẩn toàn bộ panel với COD/đơn đã có
capture hoặc cancellation mà chưa có report. Sau khi báo chỉ hiện trạng thái chờ,
không tiếp tục trưng QR hoặc nội dung hướng dẫn tạo lần chuyển khác.

Đợt này triển khai phần trình bày/thông báo/đọc để kiểm tra của Prompt6. Phần xác
nhận nhận tiền thật **chưa triển khai**, không gọi Prompt6 hoàn tất toàn bộ yêu cầu
xác nhận. Trước khi mở phần này phải có hợp đồng nguồn chứng từ nhận tiền thật,
quyền tài chính MoMo hiện hành gắn danh tính/phạm vi, sổ tiền thật tách dữ liệu mô
phỏng, kiểm soát trùng giao dịch và backup/recovery tương ứng. Không lấy quyền Admin,
quyền đọc đơn hay delegation COD làm quyền xác nhận MoMo. Không có endpoint/UI
set paid, upload chứng từ hoặc source mock nào được biến thành biên nhận MoMo thật.

## Actor, API và dữ liệu

[OpenAPI bổ sung](../06-system-design/api/momo-transfer.openapi.yaml) là overlay
runtime của DEC-163, giữ nguyên 112 hợp đồng API lịch sử; dùng cùng cookie, origin,
intent header, payload limits, strict JSON và no-store. Không mở quyền khách vãng lai.

| Hành vi | Phạm vi và điều kiện | Kết quả |
|---|---|---|
| GET orders/id/momo-transfer | Current account, order.read_scope own, đúng owner và nguồn checkout | Số tiền revision hiện hành; memo MODEVA + orderCode; thông báo nếu có |
| POST cùng path, body {} | Own như trên; If-Match; Pending online_mock; chưa có capture/cancel operation | Một operation reconcile needs_review và audit cùng transaction |
| GET ops/orders/id/momo-transfer | readWorkOrder kiểm current identity, order scope, assignment và linked request | DTO thông báo, không nguồn tài chính/PII ngoài mục đích |
| POST ops path, field paid/amount/receipt/role | Không được hỗ trợ | 404 hoặc strict-input422, không nhận tiền |

Model chuẩn [mongo-data-model.json](../06-system-design/mongo-data-model.json)
không đổi field/enum/checksum. Overlay này định nghĩa use case của kind=reconcile:
sourceRef=SIM-P06:momo-customer-report; scopeKey=momo-report:orderId;
intentKey=customer-report-v1; state=needs_review; receiptConfirmed=false trong
inputSnapshot; order revision/version/code, server amount, memo và imageSha256 bất biến;
actorId/time là người báo và thời điểm ghi; evidenceRefs=[]; approval/resultRef=null.
Đây là metadata thông báo trên đơn mô phỏng, không phải chứng từ thanh toán thật.

Unique operation index hiện có cùng storeConfig fence serialize mọi key: một báo/đơn.
Client key chỉ là transport hint; body rỗng khiến các key đều cùng ý định server.
Authorization trước replay; replay trả thông báo ban đầu trước stale If-Match.
Thông báo không tăng version đơn, không viết payments/moneyEvents, không tác động
kho/giữ hàng/quota hay transition. Mock capture mới bị chặn sau report; report bị
chặn nếu đã có capture. Replay capture cũ vẫn theo nguồn cũ, không phải biên nhận MoMo.
Cả hai dùng chung fence. Nguồn cũ không bị đổi. Backup 24 collections hiện có bao
phủ operations/audit; ảnh nằm trong source, có SHA ở snapshot. Không thêm collection.

Mất ACK trả503/unknown cho client, không suy thất bại kinh tế. Reload GET own lấy
report đã commit; POST lặp cùng body vẫn một report/audit. Browser không cần lưu số
tiền hay trạng thái nhận tiền trong storage. Khi auth/assignment đổi phải kiểm lại
trước đọc/replay. GET không tạo dữ liệu. Nhân viên đọc report tại phần tiếp nhận đơn.

## Kiểm chứng và giới hạn

5 integration cases mới trong tests/integration/payments.test.ts kiểm actual Mongo
transaction: server amount/no effects; lost ACK + concurrent/reload/revocation;
mass assignment/foreign/guest/staff; stale/COD/existing capture; audit rollback.
3 browser cases mới kiểm QR byte hash,390/1440px, lost HTTP response/reload, strict
HTTP origin/version/owner và staff scope/no confirmation command. Gate yêu cầu17
payments browser cases và2 screenshot mới. Assertions được đọc trong self-review.

Local lint/typecheck/178unit và production build Passed; kiểm tài liệu đạt452MD/
339IDs/18025links. Browser discovery17, chưa phải runtime Passed. Docker local không có daemon nên DB/browser runtime chờ CI;
không dùng Atlas làm test DB. CI/Render phải gắn SHA mới, không tái sử dụng receipts
cũ. Self-review không phải QA độc lập hay phê duyệt mở bán. Giữ9 QA Blocked ngoài phạm vi.
