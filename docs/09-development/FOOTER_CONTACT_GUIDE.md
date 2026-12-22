# Liên hệ và giờ mở cửa ở footer

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-207 |
| Nguồn | Địa chỉ, điện thoại, email do người dùng cung cấp trực tiếp; icon và giờ theo screenshot tham khảo |
| Consumer | SiteFooter trong root layout, dùng chung cho storefront, tài khoản và vận hành |

## Nội dung hiển thị

- Địa chỉ: 33B Tân Trụ, phường Tân Sơn, Thành phố Hồ Chí Minh.
- Điện thoại: 0989413460, link `tel:+84989413460`.
- Email: anhhung202008@gmail.com, link `mailto:anhhung202008@gmail.com`.
- Thứ 2 – Thứ 6: 7:00 – 22:00.
- Thứ 7 – CN: 6:30 – 23:00.

MapPin/Phone/Mail/Clock là icon outline từ thư viện lucide-react đã có, cùng loại hình với screenshot. Giữ nhận diện MODEVA trắng/xanh; không sao chép tên, địa chỉ hoặc màu thương hiệu café trong ảnh. Desktop ba cột, tablet hai cột phần liên hệ/giờ, mobile xếp dọc. Địa chỉ dùng address, nội dung đọc được không phụ thuộc icon; icon aria-hidden. Điện thoại/email mở ứng dụng của người xem, không tự gửi thư hoặc gọi điện.

Đây là nội dung liên hệ công khai được người dùng chủ động yêu cầu hiển thị, khác dữ liệu khách hàng giả lập/credential riêng. Chỉ thay footer dùng chung, không ghi policy/user/customer/store/database. Giờ là lịch hiển thị theo mẫu, không có chức năng tính “đang mở cửa”. Mục nổi bật, Nam/Nữ, ảnh hero và catalogue không đổi.

## Kiểm chứng và giới hạn

Kiểm trình duyệt local trên /, /san-pham, /dang-nhap ở 320/390/768/1024/1440: đủ nội dung, hai href chính xác, năm icon và không tràn ngang. [Receipt UI](evidence/footer/ui-check.json), [desktop](evidence/footer/footer-1440.png), [mobile](evidence/footer/footer-390.png). Không thực hiện cuộc gọi hoặc gửi email.

Full local regression: **75 unit / 273 Mongo / 164 browser Passed**, lint/typecheck/build/peers/audit; [receipt](evidence/footer/validation.json), 342 source hashes/101 ảnh runtime, cộng hai ảnh footer kiểm riêng. Không cộng 15 lần xem UI thành 15 test suite mới.

Receipt local được tạo trên working tree trước commit gom thay đổi. `baseCommit` là commit nền `503ff3f`; `sourceSha256` xác định chính xác mã đã chạy. Không gán run local thành CI của commit nền. `pnpm verify:aftersales-evidence` đối chiếu nguồn/ảnh với bản local. [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml) chạy lại full chain sau push; kết quả CI gắn trực tiếp với commit trên GitHub. Evidence collections trước đó được giữ riêng theo lịch sử.

Self-review: thử email dài/mobile, kiểm cả text lẫn href để tránh số hiển thị đúng nhưng gọi sai; đọc footer ở nhiều route để xác nhận shared layout. Đây là cập nhật UI/nội dung, không mở thêm quyền hoặc integration. Quy ước Git mới được lưu trong AGENTS: gom code/tài liệu/test thành mốc có ý nghĩa, push ngay phần hoàn thành; không rewrite history.
