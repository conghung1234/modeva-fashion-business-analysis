# Bàn giao kiểm thử trải nghiệm MODEVA — Prompt7

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-288 |
| Ngày | 2026-12-25 |
| Phạm vi | Kiểm thử tổng thể website và bàn giao theo Prompt7 |
| Website | https://modeva-demo.onrender.com |

## Chức năng đã có và phạm vi kiểm chứng

Giữ logo, trắng–xanh, hai ảnh nhân vật, màu quần áo và Atlas. Prompt7 không mở
nhận tiền thật, không cấp quyền tài chính và không chuyển sang phase tiếp theo.
Prompt6 đã có QR gốc và báo chờ kiểm tra; phần xác nhận tiền thật vẫn chưa triển
khai, chờ chỉ định tài khoản tài chính và hợp đồng nguồn/ledger tách mô phỏng.

| Nhóm yêu cầu Prompt7 | Consumer và assertions thực tế |
|---|---|
| Trang chủ, Nam/Nữ, xem toàn bộ, ảnh và responsive | tests/showcase-browser/showcase.spec.ts: featured4, nhóm4, đúng category, hero không đổi; catalogue/detail ở320/390/768/1440 |
| Menu, URL trực tiếp và quay lại sau đăng nhập | tests/accounts-browser/auth-navigation.spec.ts: Guest bị chặn, next đúng path/query/hash, desktop/mobile, ngăn external redirect/vòng lặp |
| Đăng ký, email/password, bàn phím | tests/accounts-browser/auth-policy.spec.ts và accounts.spec.ts: lỗi trường, không truncate, không gửi invalid, duplicate, password legacy, registration không tự login |
| Hết phiên, reload và giữ lựa chọn | auth-navigation.spec.ts: expire trong DB test, giữ SKU/qty3 và giỏ nháp4, không tự tạo order/cart mới, logout thu hồi session |
| Sản phẩm và giỏ/checkout | tests/accounts-browser/catalogue.spec.ts; tests/cart-browser/cart.spec.ts; tests/checkout-browser/checkout.spec.ts: lựa chọn thật, URL filter, server quote, own scope, replay/lost response |
| Chính sách và dữ liệu cá nhân | tests/accounts-browser/information.spec.ts:7 bài public/đổi size30ngày có điều kiện; accounts.spec.ts: own profile/address và phân quyền |
| QR MoMo không tự paid/Completed | tests/payments-browser/payments.spec.ts: QR hash gốc, COD không QR, report needs_review, reload/lặp1operation, Pending/not_confirmed/moneyEvents0, staff scope |
| Kiểm tra mã/build/DB/HTTP/UI/deploy | pnpm check, pnpm build; pnpm verify:release trên CI với DB localhost riêng, Docker HTTPS smoke và backup/recovery riêng |

Đã đọc assertions tại các file trên thay vì chỉ dựa vào tên test. Bộ test dùng
namespace ngẫu nhiên modeva_test_* với ownership receipt; destructive setup,
expire session và teardown chỉ áp dụng DB test. Không chạy bộ test lên Atlas.

## Bổ sung kiểm tra trong Prompt7

Ca MoMo được mở rộng320/390/768/1440px; scroll QR vào viewport, chờ ảnh giải mã
đúng1142x1249 trước screenshot. Kiểm hash của HTTP asset vẫn giữ nguyên. Như vậy
file tồn tại nhưng img bị hỏng hoặc chưa nạp không được coi là QR đã hiển thị.
Kiểm sao chép bằng bàn phím Enter và đọc clipboard thật trong browser context CI
được cấp clipboard permission riêng; không dùng stub để giả kết quả sao chép.
Giữ toàn bộ assertions lost response, quyền own/staff, không paid và chống lặp.
Số ca vẫn178unit/290integration/186browser (payments17); tăng độ sâu của ca có sẵn.

## Kết quả và cách đọc bằng chứng

Baseline0884514 có [CI51363541444](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51363541444)
Passed178unit/290integration/186browser, QA141Passed/9Blocked/0Failed/0NotRun;
Docker HTTPS6checks. Render dep-dclu5dbncjis73bijfv0 Live đúng source đó.
Đây là mốc trước Prompt7, không gắn kết quả đó cho phần assertions mới.

Local hiện không có Docker daemon, nên Mongo/DB-backed browser được chạy trên CI,
không dùng Atlas thay thế. Source Prompt7 cần pnpm check/build/check_documents,
push một nhóm thay đổi, kiểm CI đúng SHA và Render đúng SHA. Receipt thao tác và
kết quả cuối được lưu riêng tại .credentials/prompt7-verification.json (ignored,
không công khai credentials). GitHub Actions của commit là bằng chứng công khai;
source/screenshot receipts CI nằm trong artifact foundation-evidence của run.

Online được kiểm đọc UI công khai, điều hướng vào login, policy và ảnh QR; không
chạy checkout/thu tiền hay sửa tài khoản người dùng trên Atlas. Việc kiểm đăng ký,
đăng xuất, hết phiên, dữ liệu riêng và báo MoMo có DB chỉ được gọi Passed khi CI
của source tương ứng chạy thành công. Kiểm online không được suy từ CI hay push.

## Quyền truy cập và phần còn chờ

- Khách chưa login: trang chủ, đăng ký/đăng nhập,7 bài chính sách; thao tác mua sắm
  đưa về login với next nội bộ an toàn.
- Customer hiện hành: own profile/cart/order, gửi báo MoMo khi đúng điều kiện.
- Nhân viên: theo role, identity, assignment và purpose hiện hành; không công bố
  working credentials. Admin kỹ thuật không mặc nhiên là người xác nhận tiền.
- Báo MoMo không là receipt. Không có API MoMo, không có khoản tiền thật được
  xác nhận hoặc giao dịch thật trong đợt kiểm thử.
-9 QA Blocked/full-scope production No-Go giữ nguyên. Đây là bàn giao phần web
  thử nghiệm đã triển khai, không phải merchant sign-off, full UAT hoặc SLA.
- Không tự đặt email tài chính từ email liên hệ. Không cần mật khẩu người dùng
  để tiếp tục lập trình; phân quyền tiền thật cần quyết định riêng của chủ website.

Hợp đồng liên quan: [auth](AUTH_CREDENTIAL_POLICY.md), [đăng nhập trước mua](GATED_SHOPPING_GUIDE.md),
[nội dung](STOREFRONT_INFORMATION_GUIDE.md), [MoMo](MOMO_TRANSFER_GUIDE.md),
[implementation](IMPLEMENTATION_CONTRACT.md). Không đổi hợp đồng API/model/quyền trong Prompt7.
