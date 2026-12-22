> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — Giỏ hàng và quote giá

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-178 |
| Phần | bước 09.06 / MÔ PHỎNG, chưa mở bán |

> Snapshot bước 09.06 được giữ làm lịch sử. Runtime bước 09.07 có [checkout guide](CHECKOUT_GUIDE.md): cash chỉ POS theo contract, web pickup nay dùng online_mock; các mô tả/ảnh preview cash cũ không là quyền checkout cash trên web. Lệnh kiểm hiện hành là pnpm verify:checkout.

## Chạy và chuẩn bị dữ liệu có căn cứ

Theo [local setup](../11-deployment/LOCAL_SETUP.md), giữ Docker/Mongo replica set hoạt động, tài khoản theo [account guide](ACCOUNT_GUIDE.md), chạy:

```powershell
pnpm commerce:bootstrap
pnpm dev
```

Bootstrap commerce đã chạy local: thêm pricing policy SIM-COM-1 được binding và coupon SIM-MODEVA10 mô phỏng; không thêm hàng, người, quyền hoặc reset dữ liệu. Lặp không reset counter/quotaRevision, không bật lại promotion stopped; policy bất biến đã đổi thì409 chờ review. Hiệu lực demo UTC2026-01-01 đến trước2030-01-01, không tự kéo dài. Không cần chạy lại seed cũ hoặc migration mới cho bước 09.06.

Muốn demo quote thành công cần SKU published/active và balance known đủ A. Chuẩn bị nguồn nhập qua [stock guide](STOCK_GUIDE.md) nếu cần; opening0 chỉ cho SKU mô phỏng thực sự rỗng/chưa có lịch sử. Không xóa/reset kho hoặc lấy0 thay Chưa rõ. Nếu còn thiếu nguồn, vẫn lưu giỏ nháp nhưng quote trả lỗi có giải thích, không tự sinh hàng để chạy demo. Hàng/khách/giá/địa chỉ và mọi kết quả demo đều mô phỏng, không giao dịch thật.

## Demo Guest và Customer

1. Mở [bộ sưu tập](http://127.0.0.1:3000/san-pham), chọn một sản phẩm, chọn đúng size/màu. Nút Thêm vào giỏ chỉ bật khi có SKU thật. Thêm vào giỏ, rồi Xem giỏ hàng; chưa giữ hàng.
2. Tại [giỏ](http://127.0.0.1:3000/gio-hang), sửa số lượng nguyên1…99 hoặc xóa dòng, bấm Lưu giỏ hàng và chờ thông báo thành công. Tối đa20SKU khác nhau; thêm cùng SKU tăng qty, không tách dòng để vượt giới hạn. Xóa chỉ giỏ nháp, không xóa đơn/lịch sử kho.
3. Nhập SIM-MODEVA10 rồi Lưu hoặc bỏ mã. Mã mô phỏng giảm10%,cap40.000đ trên tiền hàng eligible trước ship, minimum100.000đ,tổng100lượt. Đây mới là đề nghị dùng mã; chưa giữ lượt. Có thể để trống để bỏ mã, không tự sửa lowercase thành code khác.
4. Chọn nhận tại cửa hàng/phí0 hoặc giao hàng/phí25.000đ. Giao cần tên/điện thoại/địa chỉ; pickup không địa chỉ/COD, delivery không cash. Phương thức chỉ dự kiến, không ghi tiền.
5. Bấm Xem báo giá5phút. UI hiển thị từng SKU/qty/giá/giảm sản phẩm/giảm mã/net và gross/ship/total. Ví dụ seed linen459.000×2, mã cap40.000, ship25.000 → tổng903.000đ. Với pickup cùng2áo →878.000đ. Quote không giữ SKU hoặc quota; chưa có nút đặt đơn/thu tiền.
6. Đổi qty/mã/cách nhận/thông tin nhận làm ẩn bản xem cũ; lưu thay đổi giỏ/mã trước khi quote lại. Đến validUntil, UI ghi hết hạn và yêu cầu quote mới. Giá/tồn vẫn cần kiểm lại khi triển khai checkout tiếp theo, không hứa còn hàng bởi quote.
7. Đăng nhập Customer: giỏ thuộc riêng account hiện hành, không gộp giỏ Guest hoặc merge contact. Đăng xuất có thể trở lại giỏ Guest còn proof/hạn của browser đó; đây vẫn là giỏ riêng. Reload giữ giỏ DB, quote trong trang cần lập lại nếu đã rời trang.

Guest không cần user/profile. Cookie context riêng HttpOnly/SameSite=Lax/Path=/, Secure với HTTPS và tên __Host; local có tên dev. Hạn24h được lưu/kiểm ở DB, đọc/retry không gia hạn. Biết cartId/operationId không đủ quyền. Customer cần current grants và profile ownership cho mã giới hạn mỗi khách; staff4role không dùng cart route, Admin kỹ thuật không có quyền business mặc định.

## Trạng thái cần xử lý

| Kết quả | Hành động |
|---|---|
| Giỏ/mã chưa lưu | Lưu và chờ kết quả; không quote nội dung chưa lưu |
| Cart stale412 / thiếu phiên bản428 | Tải lại giỏ hiện hành, đối chiếu rồi sửa; không overwrite bản cũ |
| SKU ngừng/không công bố | Xóa dòng khỏi giỏ hoặc chọn SKU đang công bố, không sửa giá client |
| Tồn Chưa rõ / chính sách thiếu nguồn | Giữ giỏ; đối soát nguồn. Không dùng direct-set/0 hoặc phiếu khác để vượt guard |
| A không đủ | Giảm qty hoặc chọn SKU khác; giỏ/quote không giữ phần còn lại |
| coupon rejected | Mã không có, stopped, ngoài hiệu lực, dưới ngưỡng hoặc hết quota; bỏ/chọn lại |
| identity_required | Cần Customer account/profile owned; không dùng Guest/contact giả làm một khách |
| incompatible | Không stacking order coupon với product discount; bỏ/chọn lại, không âm thầm áp cả hai |
| Policy unknown / counter khác usage | Chờ nguồn chính sách/quota rõ; không suy unlimited/0 |
| Quote hết5phút | Lập quote mới, không kéo hạn snapshot cũ bằng retry |
| Mạng/chưa rõ202 | Giữ trang và nội dung, gửi lại cùng ý định; UI giữ key qua lỗi mạng/503. Không đổi payload/key để né unknown |

Giá dùng số nguyên VND, half-up1đ; cap rồi clamp không vượt basis. Largest remainder theo eligible lines/tie-break lineId giữ tổng phân bổ chính xác. Một mã không hợp lệ có outcome rõ, tổng không áp mã và chưa đủ điều kiện checkout; không coi việc trả quote là đã duyệt mã cuối cùng. Các product discounts cùng SKU chồng nhau hoặc rule còn thiếu semantics thì giữ chờ.

Mất response mở Guest đầu tiên trước khi cookie được nhận: browser chưa có proof để lấy lại context đó, key không là credential. Mở context mới chỉ có giỏ nháp rỗng, không tác động kinh tế. Recovery API trả CommerceOperationView tối thiểu; quote đầy đủ lấy qua retry cùng request/key khi còn context, không có endpoint public đọc raw snapshot hoặc proof. PII địa chỉ chỉ ở snapshot quote allowlist cần cho fulfillment, không log cookie/password.

## Runtime và trace theo phạm vi

| Contract / nguồn | Thực thi bước 09.06 |
|---|---|
| API-056, UC-008/FR-008/AC-022…024, SCR-004 | POST carts, chọn giỏ active của đúng owner, không merge |
| API-057/058/059 | GET owned cart, PUT replace lines và PUT coupon, strict DTO/If-Match/idempotency |
| API-060, UC-009/010/FR-006/009/017/018/AC-025…030 | Quote cart5phút, current catalogue/stock/policy/discount, không giữ hàng/quota; chỉ phần preview trước checkout |
| API-062 | GET commerce operation theo đúng cart owner/current capability/action allowlist; chỉ kind cart |

Thêm6business route-method pairs, tổng60business+2health trong scope. API-062 và SCR-005 vẫn partial; chưa checkout/reservation/order/payment/POS/request quotes/order amendments/promotion management/reports/fullUAT/load/restore/deploy, không112API hoặc120AC hoàn tất. Giữ6roles/24collections/368fields, thiết kế và316ảnh cũ.

## Kiểm thực thi

```powershell
pnpm verify:cart
pnpm verify:cart-evidence
```

`pnpm verify:cart` đã Passed44unit/81Mongo integration/50browser (4foundation+10account+8catalogue+8stock+8inventory+12cart), lint/typecheck/build/peers/auditprod. [Receipt tổng hợp](evidence/p09-06/validation.json) chốt154source hashes/29ảnh runtime; [review/CI](../project-control/REVIEW_P09_06.md) ghi code cuối. Không dùng unit/document checks thay kiểm DB/UI. `pnpm test:cart` riêng ở port3500, DBtest ownership và credentials riêng;3100…3400 dành regression trước. Foundation outage test tắt/bật Mongo thật nên tránh demo đang ghi. Test quota holds/fault injection là fixture future-domain chỉ trong DBtest, chưa là runtime checkout/order. Không reset DB demo, không lưu auth traces.

[ADR177](ADR-006-CART-QUOTES.md) · [Giỏ mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-06/cart-390.png) · [Quote giao hàng](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-06/quote-delivery-1440.png).
