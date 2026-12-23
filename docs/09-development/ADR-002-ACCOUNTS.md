# ADR-002 — Tài khoản và sáu vai trò

**Bổ sung hiện hành 2026-12-23:** DEC-159 / Prompt 2 thay riêng password/email
đăng ký mới, yêu cầu xác nhận và trả409 duplicate theo yêu cầu chủ website.
Login giữ legacy, hash/session/quyền giữ nguyên. Đọc
[chính sách hiện hành](AUTH_CREDENTIAL_POLICY.md); đoạn generic202/Unicode
đăng ký bên dưới là quyết định triển khai ban đầu, không còn là rule đăng ký mới.

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-169 |
| Phần / dữ liệu | bước 09.02 / MÔ PHỎNG |
| Contract | SIM-FND-1, MongoDB24collections hiện có; không đổi schema0001 |

## Quyết định triển khai

`iron-session9.1.1` bảo vệ cookie chỉ chứa sessionRef; `argon2 0.45.3` hash/verify theo defaults thư viện. Đã kiểm metadata/Node24, native binary Windows và production build. Chỉ bật build script argon2 trong allowBuilds. `jsonc-parser3.3.1` kiểm duplicate keys/comments/trailing commas trước JSON.parse và Zod strict validation. [iron-session](https://github.com/vvo/iron-session), [node-argon2](https://github.com/ranisalt/node-argon2), [JSON parser](https://github.com/microsoft/node-jsonc-parser), [OWASP password guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html).

Phiên tuyệt đối8h, không rolling. Mỗi API/private page đọc sessions + users.state/authVersion; mutation đọc lại dưới storeConfig fence cùng transaction. Khóa/thay quyền tăng authVersion và thu các phiên của target. Logout thu đúng phiên ở DB trước xóa cookie. Không trả verifier/ref/proof/personKey; account, profile, staff và customer-work DTO riêng.

Canonical sáu vai trò giữ nguyên: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Guest không tài khoản/grant giả. Admin chỉ technical T; không business C mặc định. Scope shop và assigned:self bắt buộc cho staff; own cho Customer. Authority phải resolve immutable policy identity.core-access đang được storeConfig binding, không tin authorityRef trong payload. Manager chưa có staff delegation nên mặc định deny quản trị quyền. Các quyền C chỉ eligible theo decision pack; dữ liệu định danh mô phỏng không chứng minh người thật hoặc reviewer độc lập ngoài demo.

Đăng ký chỉ Customer/profile unverified, generic202, không auto-login/merge. Mật khẩu15–128 codepoints không trim/truncate; blocklist offline nhỏ từ ví dụ phổ biến/context MODEVA, không tuyên bố là toàn bộ breached-password corpus. Contact mới không đổi loginKey hoặc snapshot đơn. Địa chỉ tối đa10, key duy nhất và tối đa1default.

Origin chính xác + X-Modeva-Intent:web + JSON, chặn cross-site; stream body có giới hạn16/64KiB. Throttle auditLogs bền vững được serialize bằng store fence, HMAC opaque buckets bằng primitive chuẩn. Local server chỉ bind loopback nên bucket mạng loopback, không tin forwarding headers. HTTPS deployment hiện dùng shared ingress bucket bảo thủ; cần adapter IP từ ingress tin cậy trước triển khai nhiều người dùng. Không khẳng định đã đo rate limit production. Auth audit cần dọn theo7ngày bằng tác vụ bảo trì có quyền, không TTL lên lịch sử nghiệp vụ.

Mutation dùng registry profile/grant, input digest canonical có secret, If-Match và Idempotency-Key. Quyền hiện hành kiểm trước replay; cùng input trả kết quả cũ, khác409, stale412, thiếu428. Registry chỉ lưu snapshot DTO cần cho replay, không credential/cookie. Lookup reauthorize action gốc và assignment hiện hành; không trả inputSnapshot. Common fence chủ động serialize critical writes cho demo một shop, chưa benchmark tải.

Staff mới luôn locked/no credential/no grant; API không nhận mật khẩu/person proof. Bootstrap local riêng có guard namespace/loopback, không reset password/quyền/profile đã có. Secret và mật khẩu ngẫu nhiên ở .env.local/.credentials (Git ignored), không dùng mật khẩu chia sẻ hoặc đưa lên README. Profile contact chỉ theo request/đơn còn được giao, không CRUD toàn bộ khách hàng.

## Nhóm A đã kiểm

Lint/typecheck/production build Passed;30unit và21Mongo integration Passed (gồm17/6 nền tảng). Đã gọi HTTP thật: unauthenticated401, loginCustomer200, thiếuOrigin403. Integration bao gồm đăng ký trùng song song, transaction/replay/version, current assignment, khóa/thu phiên, trước-sau quyền, cùng personKey, concurrency throttle. Đây là kiểm runtime theo scope, không toàn bộ120AC hoặc UAT/load/deploy. UI và browser regression được bàn giao trong nhóm tiếp theo của bước 09.02.
