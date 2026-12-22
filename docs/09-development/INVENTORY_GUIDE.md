> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — Kiểm kê và điều chỉnh tồn có căn cứ

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-176 |
| Phần | bước 09.05 / MÔ PHỎNG, chưa mở bán |

## Chạy và chuẩn bị

Giữ Mongo replica set theo [local setup](../11-deployment/LOCAL_SETUP.md), chạy `pnpm dev`, mở [Kiểm kê & điều chỉnh](http://127.0.0.1:3000/van-hanh/kiem-ke). Dùng tài khoản Warehouse và Manager riêng từ [account guide](ACCOUNT_GUIDE.md); mật khẩu chỉ ở .credentials local bị Git ignore. Admin kỹ thuật, Sales, Customer và Guest không có quyền kiểm kê/điều chỉnh mặc định.

Phải có balance được xác minh và journal nguồn khớp. Với SKU mô phỏng thực sự rỗng/chưa có lịch sử, làm opening có evidence rồi nhập đủ nguồn theo [stock guide](STOCK_GUIDE.md). Không chạy opening cho hàng đang có thực hoặc reset dữ liệu để demo. Nếu seed vẫn Chưa rõ, form vô hiệu SKU đó và server cũng từ chối; bước 09.05 chưa giải quyết baseline dương/lịch sử chưa rõ.

Đây là định danh, hàng và căn cứ mô phỏng, không phải xác nhận kiểm kê tại cửa hàng thật. Không chia sẻ mật khẩu để một người đóng vai hai người duyệt độc lập.

## Demo Warehouse → Manager → Warehouse được giao

1. Chuẩn bị một SKU có Q10/R0/H0 qua nguồn nhập đã áp. Không có giao nhận/di chuyển chen giữa khi chạy demo cơ bản. Warehouse chọn SKU, mã kiểm kê và căn cứ; bấm **Chụp sổ và mở kiểm kê**. Server chụp book/version/mốc, chưa đổi kho.
2. Chọn phiếu vừa tạo, ghi thời điểm quan sát thực tế sau mốc mở và trước hiện tại; nút giờ hiện tại điền giờ chính xác khi bắt đầu ghi. Đếm vật lý rồi nhập9 và lý do. Q bao gồm phần dành R, không bao gồm H/I; không sao chép số sổ làm số đếm. Lưu số đếm chỉ ghi quan sát.
3. Gửi kiểm kê: draft → received → inspected. Số đếm gốc được giữ nguyên; sai quan sát cần kiểm kê mới. Không tăng/giảm tồn ở bước này.
4. Lập đề nghị từ phiếu inspected. Delta−1 lấy từ quan sát, không tự sửa thành tổng tồn mong muốn. Nhập mã đề nghị/căn cứ và xác nhận; trạng thái pending_review, chưa đổi Q.
5. Đăng xuất Warehouse, đăng nhập Manager độc lập, chọn đề nghị. Đối chiếu source count, book đã chốt, delta và projection; ghi lý do, xác nhận duyệt. Người duyệt phải khác cả người đếm lẫn người đề nghị theo personKey và identity evidence, không chỉ khác account.
6. Server giao người áp: requester nếu vẫn đủ apply, nếu không thì approver đủ apply. Đăng nhập người được giao, chọn đề nghị approved, kiểm căn cứ đã chốt, ghi lý do và xác nhận áp. Q10→9, R/H giữ nguyên; chứng từ applied, có journal/operation/audit cùng transaction. Xem sổ tại màn Kho.
7. Tải lại, tra operation khi cần. Cùng ý định/key và nội dung sau kiểm quyền lại trả kết quả gốc; không tạo key mới để áp lần hai. Một count-line chỉ vào một đề nghị điều chỉnh, không dùng reference khác để sửa cùng lệch lần nữa.

Nếu Manager tự đếm hoặc tự lập đề nghị, Manager đó không thể tự duyệt. Khi chưa có người có authority độc lập, hồ sơ giữ chờ. Không tạo reviewer giả, thêm account cùng người hoặc bỏ guard để hoàn tất demo.

## Có biến động giữa lúc đếm và lúc áp

T0 sổ10, đếm9, delta−1. Nhận thêm2 có occurredAt rõ sau T0 và nguồn đã committed: T1 sổ12, điều chỉnh hợp lệ dự kiến11. Giữ delta−1, không tính9−12=−3. Nếu tồn đổi sau duyệt, apply trả412: tải lại, Manager duyệt lại trên snapshot mới, người được giao mới áp. Audit giữ cả quyết định trước và sau.

Bridge phải có đủ version liên tục, Q/R/H trước–sau và delta khớp, nguồn succeeded, mốc xảy ra rõ/đúng thứ tự và khớp balance hiện hành. Thiếu journal, unknown/backdated time, operation chưa rõ hoặc đã có adjustment/correction khác thì409 chờ đối soát; kiểm kê mới sau khi nguồn đã rõ. Không gán giờ ghi thành giờ xảy ra hoặc dùng correction như hàng vật lý để áp lại count cũ.

Apply còn kiểm Q+delta≥R, giới hạn số lượng, quyết định/version và quyền hiện hành của requester/counter/approver/executor. User bị khóa/đổi authVersion, identity evidence hoặc authority làm mất điều kiện kể cả retry cùng key. Một dòng sai rollback cả lô; cạnh tranh apply chỉ một tác động.

## HTTP, giao diện và phạm vi

Mọi mutation dùng reason, CSRF, Idempotency-Key và If-Match khi có tài nguyên hiện hữu. Thiếu version428, stale412, đổi input cùng key409; khi chưa rõ kết quả giữ ý định để lookup/retry, không sửa số liệu trực tiếp. Mutation/lookup trả đúng OperationView; UI lấy resultId rồi GET chứng từ hiện hành. Private anchors và actor proof không ra DTO. Forms có loading/empty/denied/error/stale/confirmation; list có cursor, không mất selection ngoài trang đầu.

| Trace | Thực thi |
|---|---|
| UC-021, US-034/035, AC-100…105; FR-024/025/028 | Kiểm kê theo mốc và điều chỉnh độc lập, theo core có đủ nguồn |
| SCR-029/030 | Hai vùng kiểm kê/đề nghị tại /van-hanh/kiem-ke; giữ thiết kế gốc như snapshot |
| API-039/040/044/045/046 | Tạo count/adjustment, submit-count, approve-adjustment, apply-adjustment |
| API-035/036/041/047 | Mở kind count/adjustment cho list/detail/record/operation recovery |

Thêm5 business route-method pairs, tổng54 và2health. Các API đa kind vẫn partial; không nhận112API/120AC hoàn tất. Chưa return_receipt, reject/cancel adjustment ngoài contract, duyệt ngoại lệ nhập, opening dương/unknown reconciliation, giỏ/quote/checkout/đơn/POS/tiền/report/fullUAT/load/restore/deploy.

## Kiểm thực thi

```powershell
pnpm verify:inventory
pnpm verify:inventory-evidence
```

Lệnh tổng hợp đã Passed:40unit/64Mongo/38browser (4foundation+10account+8catalogue+8stock+8inventory), lint/typecheck/build/peers/auditprod. [Receipt thực](evidence/p09-05/validation.json) chốt138source hashes và26ảnh runtime; không cộng snapshot cũ thành test mới. [Review](../project-control/REVIEW_P09_05.md) ghi Git/CI cuối.

`pnpm test:inventory` dùng port3400, DBtest ownership riêng và credential test riêng, không reset demo. Các regression dùng3100/3200/3300. Foundation outage test tắt/bật Mongo thật, nên tránh tác vụ demo ghi đồng thời. Traces auth tắt, không công bố session/password. Test reserved commitments và fault injection chỉ fixture thuộc namespace test, chưa là reservation/order runtime.

[ADR175](ADR-005-INVENTORY-COUNTS.md) · [Ảnh quyết định](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-05/approved-1440.png) · [Ảnh đã áp](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-05/applied-1440.png).
