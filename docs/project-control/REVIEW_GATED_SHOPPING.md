# Review đăng nhập trước mua sắm

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-067 |
| Nguồn | Prompt 3 / DEC-160 / 2026-12-23 |

| Phản ví dụ | Consumer và assertion | Disposition |
|---|---|---|
| Chặn click nhưng URL trực tiếp/RSC vẫn trả trang | 33 page gọi requirePageAccount trước body; browser mở route và query trực tiếp | Guard máy chủ tại page; proxy chỉ chuyển target thật, không auth bằng cookie presence |
| Header next do client giả mạo | Proxy ghi đè header, safeReturnTo kiểm target lần nữa | Không dùng header làm danh tính/quyền |
| next trỏ site khác hoặc auth loop | 25 unit cases, browser login với external/protocol-relative/auth next | Chỉ nhóm route nội bộ; role fallback khi không hợp lệ |
| Khách mất query/fragment hoặc đi qua đăng ký mất đích | Browser detour và login target/query/fragment | Truyền target đã kiểm qua hai form, không auto-login sau đăng ký |
| Mất phiên sau chọn màu/size/qty | Browser expiry ở DB, bấm thêm, login lại thấy SKU/qty cũ; đếm cart/order trước–sau | URL giữ lựa chọn, không tự thêm hoặc đặt đơn |
| Mất phiên giữa lúc sửa giỏ | Browser expiry rồi save401, kiểm draft field allowlist, restore và server lines vẫn cũ | Draft sessionStorage theo cartId/TTL, cần xem và lưu lại |
| Account B nhận draft A | Chỉ restore khi cartId trùng cart đã được server authorize; nội dung không là bằng chứng quyền | Không merge Guest/account, không chuyển cart owner |
| Bỏ trang nhưng gọi API vẫn mua Guest | Browser test anonymous POST carts/checkouts/payment intent401, không cookie/DB effects | Gate phiên tại HTTP, service tiếp tục Customer own scope; callback có bearer riêng giữ nguyên |
| Auth gate làm che lỗi phân quyền staff | Hồi quy six-role vẫn kiểm403, hai Customer kiểm404 chéo cart/order/operation | Không coi đăng nhập là quyền mua hoặc quyền nhân viên |
| Lỗi login401 thành vòng lặp | accountFetch chỉ auto-resume ngoài auth path; test wrong login cũ vẫn giữ | Thông báo generic, không bounce khi nhập sai mật khẩu |
| Guest contract cũ bị xóa cùng dữ liệu | Model/service Guest compatibility integration giữ nguyên; HTTP/browser cases cập nhật theo owner override | Không reset/migrate Atlas, không gắn account vào Guest data cũ |
| Test mới nhưng gate đếm cũ | Playwright discovery32 và gate32/auth20 | Giữ unexpected/skipped/flaky checks |
| Thiếu Mongo local bị gọi Passed | Docker daemon unavailable; chỉ unit/build/manual anonymous local | CI/online phải kiểm riêng theo SHA, không fallback Atlas |
| Foundation thiếu cấu hình phiên hoặc vẫn kỳ vọng trang trạng thái public | CI51229640389:165unit/285integration Passed, foundation1Passed/3Failed | Fixture riêng localhost/receipt/session/origin3100; kiểm redirect trước login thật rồi kiểm refresh status; Guest/outage guard giữ nguyên; chờ CI bản sửa |
| Điền hai form có cùng label khi App Router còn đang chuyển trang | CI51256390277: foundation4Passed, accounts31Passed/1Failed ở login sau detour; online thao tác sau khi form hiện đã đạt | Helper chờ URL/heading login trước điền, kiểm response login200 và giữ nguyên target/query/fragment assertions; không tăng timeout hoặc bỏ ca |
| Expiry giỏ account nhưng setup vẫn tìm nguồn tạo Guest | CI51257887866 attempt2: accounts32Passed/cart16Passed1Failed, query trả null trước expiry | Đọc database/cart.ts: source SIM-P09-06:operation và scope account; query exact intent/cart, assert create + GET200 trước expiry, giữ read/replay/lookup401 sau expiry; review binding TC-QA-053 mới |
| Request tạo đơn đã là Customer nhưng ops test còn gọi Guest401 | CI51260386291: cart17/checkout15/payment14/order12/fulfillment8/delivery8 Passed, disputes7Passed/1Failed do403 đúng quyền | Rà disputes/COD/completion: giữ Customer403 và tạo context cookies rỗng Guest401 riêng; dispose; giữ mọi negative assertion cũ, không đổi runtime guard hoặc lịch sử receipts |
| Runtime QA Passed nhưng Docker smoke chưa đạt | CI51262509647:165unit/285integration/180browser và QA141Passed9Blocked, Docker build Passed/smoke Failed | Không nhận full release Passed; thêm diagnostic allowlist chỉ mã/file-line/số hoặc chuỗi cố định, giữ lỗi/assertions, không in raw message/request/cookie/secret; chờ vị trí lỗi thật |
| API response.url vẫn /gio-hang dù browser redirect đúng | Production local anonymous GET200/no Location/meta __next-page-redirect/login next=/gio-hang reason=required/no cart body; Next.js local guide xác nhận streaming meta redirect | Smoke restart dùng page.goto + wait login URL, exact origin/path/next/reason, login heading và no cart heading; giữ Mongo readiness và mọi nhóm khác; không đổi runtime guard |

Đã đọc và điều chỉnh các ca QA001/003/045/053/058/059/067/068/071/141/142 bị
ảnh hưởng bởi query redirect và HTTP Customer-only. Các đổi tên scope khác giữ
assertion gốc khi hành vi không đổi. Fixture chuẩn bị account riêng không bỏ
guard hoặc thay response mock. Đây là tự review, không phải independent QA,
pentest, nghiệm thu nghiệp vụ hoặc xác nhận sẵn sàng kinh doanh.

CI51269694823 xác định failure ở smoke page.goto trang chủ (36:93), trước restart. Giữ finding streaming redirect là ca riêng đã tái hiện, không nhận là root cause của lỗi goto. Smoke chờ DOMContentLoaded, assert đúng URL/hero và giữ ảnh/footer/reflow; lỗi navigation xuất enum an toàn, không retry hoặc bỏ qua. Chờ CI source mới.

ERR_NETWORK_CHANGED ở CI51329923648 được xử lý riêng trong read-only home navigation: tối đa một recovery có log/receipt, lỗi lặp hoặc mã khác fail và giữ cause. Unit quan sát số lần gọi, response và failure; không bỏ assertion, không retry command nghiệp vụ hoặc nới TLS.
