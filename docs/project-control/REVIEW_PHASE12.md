# Review quản lý thay đổi sau MVP

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-062 |
| Nguồn | MASTER_PROMPT Phase12; AI_REVIEW_PROTOCOL; schema/API/SRS/case-study tham khảo |

Tự phản biện có hỗ trợ AI, không independent review hoặc business sign-off.3 CR đều mô phỏng; quyền triển khai phase đến từ yêu cầu người dùng. CR-001 được chọn,002/003 hoãn. Baseline a20585c và Phase11 receipts giữ nguyên.

| Finding / counterexample | Consumer / kiểm chứng | Disposition |
|---|---|---|
| Pickup đã có mà được mô tả là CR mới | Cart/checkout hiện có pickup0VND | Không dùng ví dụ prompt như feature chưa có; chọn saved-address consumer còn thiếu |
| Dùng mặc định có thể gửi nhầm địa chỉ | TC138 tải sổ có default nhưng input/select rỗng | Explicit selection trước review; không auto quote/consent |
| Copy cả email/ID hoặc ghi ngầm profile | TC138 payload allowlist và profile trước/sau | Chỉ giữ name/phone/addressText; email=null như cũ; không profile write từ form |
| Address null phone vẫn tự gửi quote | TC139 kiểm browser validity và request count0 | Bổ sung phone bắt buộc; server strict input là guard cuối |
| Chọn B vẫn đặt quote A đã consent | TC139 quote biến mất và consent mới unchecked | setQuote(null) khi chọn/edit/mode; quote-key remount consent |
| Lỗi book còn lựa chọn cũ; Guest bị fetch profile | TC140 reload/failure/empty, TC142 Guest request count0 | Xóa list khi tải, manual copy giữ; button chỉ account delivery |
| Logout ở tab khác mà UI cũ tiếp tục cấp dữ liệu | TC141 logout session thật rồi GET book/quote | Own/current-context APIs vẫn chặn; boolean SSR không authority |
| Profile B/C hồi tính địa chỉ A | TC143 UI quote→checkout và raw revision trước/sau | Quote/order copy không pointer profile; một đơn Pending |
| Wrapped select/textarea có tên truy cập lẫn option/value | Local browser run phát hiện exact label không giải được sau chọn | Thêm aria-label ổn định cho các field; chạy lại browser suite |
| Test lấy alert chung trúng Next announcer và gọi sai logout path | Local run có2alert và405 DELETE auth/session | Scope alert vào form; dùng đúng POST auth/session/logout, không sửa server để chiều fixture |
| Generator khôi phục nhãn cũ khi thêm addendum | --check BRD/SRS/data dictionary lệch nhãn với repo | Normalize display labels trong nguồn sinh, tách khỏi direct historical docs;7 source/view checks kiểm lại; không đổi model/API |
| Dùng receipt Phase11 cho code đã đổi | Active release/cases/runtime folders Phase12, old evidence không overwrite | Per-test JSON mới, body hashes cho6case mới được review; counts/outcomes từ runtime |
| Historical design gate cần preview cũ đã bỏ theo brand refresh | UX generator dừng Missing actual low/high views | Không tái tạo ảnh cũ để gọi Passed. Current product UI kiểm bằng runtime browser và screenshots; archival UX gate là giới hạn riêng, không full-design acceptance |
| Hứa freeship/loyalty mà chưa có policy/migration | CR002/003 có16 impact fields, status Deferred | Không code/UI/banner/priceRules giả; mở lại khi chốt source/activation/reversal |

Kết quả cuối và exact-source CI ghi ở [PROGRESS](../../PROGRESS.md), [QA summary](../12-change-management/TEST_SUMMARY_REPORT.md). Các test mới chỉ supporting examples theo FR/AC liên quan. Các scope blockers native exchange/POS/amendments/review/purchase/load/restore/wishlist/promotion/report history giữ công khai.

Chốt verification: [CI `b6f4732`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637) Success, 88 unit / 280 integration / 170 Playwright;133TC Passed/10Blocked,13/14SimulatedUAT Passed; 383 source hashes / 105 ảnh. Archive digest và `verify:qa-evidence` Passed sau import artifact đúng source trên Windows; source closure không đổi. Local focused32browser/88unit đạt, không claim full local. Dataset300đơn fingerprint nguyên; schema/OpenAPI/prompt và Phase11 artifacts không đổi.
