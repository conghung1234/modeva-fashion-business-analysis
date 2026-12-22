# Test cases có truy vết

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-266 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Nguồn thiết kế máy đọc: [cases.json](cases.json). Bản CSV đầy đủ: [test-cases.csv](test-cases.csv). Dữ liệu/steps của từng case dẫn đúng full suite; nhiều bài có fixture theo thứ tự nên không coi grep một case là setup độc lập.

| TC thiết kế | Có binding | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|---|
| 150 | 141 | 141 | 0 | 9 | 0 |

Nguồn thực thi: commit/base `30e225d8b19ee568bb03577b36fc2e797f74330f`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase13/validation.json).

<a id="tc-qa-001"></a>

## TC-QA-001 — Guest is redirected and unsafe/malformed requests are rejected before side effects

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, NFR-007 |
| AC liên quan (supporting example) | AC-002 |
| Module / scenario | accounts / Guest is redirected and unsafe/malformed requests are rejected before side effects |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest; Origin khác site; JSON trùng field; role=Admin |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở trang tài khoản khi chưa đăng nhập<br>3. gửi đăng ký thiếu/sai Origin và payload thừa role |
| Test Data | Guest; Origin khác site; JSON trùng field; role=Admin; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Redirect đăng nhập; HTTP401/403/400/422/415/413 theo loại lỗi; không cấp phiên/quyền |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Role-based Access Testing, Equivalence Partitioning |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-002"></a>

## TC-QA-002 — registration is generic, has no automatic session, and the form works with keyboard

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029 |
| AC liên quan (supporting example) | AC-001 |
| Module / scenario | accounts / registration is generic, has no automatic session, and the form works with keyboard |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest mới và email Customer có sẵn; mật khẩu giả lập sinh tại runtime |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Điền form đăng ký và gửi<br>3. đăng ký lại email có sẵn<br>4. dùng Tab vào liên kết bỏ qua |
| Test Data | Guest mới và email Customer có sẵn; mật khẩu giả lập sinh tại runtime; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Phản hồi accepted chung; không auto-login; không lộ email tồn tại; focus bàn phím dùng được |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, Negative Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-003"></a>

## TC-QA-003 — Customer edits own contact and addresses; logout revokes captured session

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-029 |
| AC liên quan (supporting example) | AC-007 |
| Module / scenario | accounts / Customer edits own contact and addresses; logout revokes captured session |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Customer; phiên đã chụp; contact và địa chỉ mô phỏng |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đăng nhập qua UI<br>3. lưu hồ sơ và địa chỉ<br>4. tải lại rồi đăng xuất<br>5. gọi API bằng phiên cũ |
| Test Data | Customer; phiên đã chụp; contact và địa chỉ mô phỏng; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Dữ liệu riêng được lưu; địa chỉ còn sau reload; phiên cũ trả401 sau logout |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, State Transition Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-004"></a>

## TC-QA-004 — all five authenticated roles enforce server routes; Guest remains without a role grant

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, FR-030, NFR-001 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | accounts / all five authenticated roles enforce server routes; Guest remains without a role grant |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Admin, Manager, Sales, Warehouse, Customer và Guest |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đăng nhập từng vai trò<br>3. gọi các route tài khoản/quản trị<br>4. so DTO |
| Test Data | Admin, Manager, Sales, Warehouse, Customer và Guest; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ server scope được phép; Guest không có grant; không lộ field nội bộ |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Equivalence Partitioning |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-005"></a>

## TC-QA-005 — profile HTTP preconditions, duplicate intent replay, address validation and object isolation

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-029, NFR-004 |
| AC liên quan (supporting example) | AC-011, AC-012 |
| Module / scenario | accounts / profile HTTP preconditions, duplicate intent replay, address validation and object isolation |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; If-Match thiếu/cũ; cùng Idempotency-Key; địa chỉ sai; ID chủ khác |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi lệnh profile thiếu/cũ version<br>3. replay cùng payload<br>4. đổi payload hoặc đối tượng |
| Test Data | If-Match thiếu/cũ; cùng Idempotency-Key; địa chỉ sai; ID chủ khác; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chặn precondition và input sai; replay không ghi lần hai; không đọc/sửa hồ sơ người khác |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Boundary Value Analysis |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-006"></a>

## TC-QA-006 — Sales sees only assigned contacts; reassignment revokes object access and replay

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-007, NFR-001 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | accounts / Sales sees only assigned contacts; reassignment revokes object access and replay |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sales được phân công contact; reassignment sang người khác |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc contact khi còn scope<br>3. chuyển phân công<br>4. thử đọc và replay bằng Sales cũ |
| Test Data | Sales được phân công contact; reassignment sang người khác; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ contact được giao được thấy; mất quyền có hiệu lực ngay cả với replay |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, State Transition Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-007"></a>

## TC-QA-007 — Admin creates locked staff, cannot activate missing identity, and cannot self-lock

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-030 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | accounts / Admin creates locked staff, cannot activate missing identity, and cannot self-lock |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Admin; staff mới locked chưa đủ identity |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tạo staff locked<br>3. yêu cầu activate khi thiếu identity<br>4. thử tự khóa Admin |
| Test Data | Admin; staff mới locked chưa đủ identity; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không activate thiếu căn cứ; không tự khóa; không tạo quyền nghiệp vụ mặc định |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-008"></a>

## TC-QA-008 — grant editor changes a role and immediately revokes target's open session

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-030, NFR-001 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | accounts / grant editor changes a role and immediately revokes target's open session |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Admin và tài khoản đích có phiên đang mở |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Sửa role trong grant editor<br>3. gửi lại yêu cầu từ phiên cũ của đích |
| Test Data | Admin và tài khoản đích có phiên đang mở; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Grant lưu đúng; phiên cũ bị thu hồi theo authVersion ngay |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, State Transition Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-009"></a>

## TC-QA-009 — durable login limits return 429 Retry-After without leaking unknown accounts

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, NFR-007 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | accounts / durable login limits return 429 Retry-After without leaking unknown accounts |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Email không tồn tại; bucket giới hạn đăng nhập |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi đủ lần đăng nhập sai<br>3. gửi thêm một lần vượt giới hạn |
| Test Data | Email không tồn tại; bucket giới hạn đăng nhập; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | HTTP429 và Retry-After; thông báo không tiết lộ tài khoản có tồn tại |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Negative Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-010"></a>

## TC-QA-010 — responsive login, profile and workspace keep readable layouts and real screenshots

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | accounts / responsive login, profile and workspace keep readable layouts and real screenshots |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Các viewport320/390/768/1440; tài khoản fixture |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở đăng nhập/hồ sơ/workspace<br>3. kiểm reflow và chụp ảnh |
| Test Data | Các viewport320/390/768/1440; tài khoản fixture; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tràn trang; biểu mẫu đọc được; có ảnh runtime thực |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/accounts-browser/accounts.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-011"></a>

## TC-QA-011 — catalogue public HTTP validates filters, binds opaque cursors and masks private fields

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-002, NFR-006 |
| AC liên quan (supporting example) | AC-014, AC-017 |
| Module / scenario | catalogue / catalogue public HTTP validates filters, binds opaque cursors and masks private fields |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Filter sai; cursor của query khác; public catalogue |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi danh sách với filter/cursor sai<br>3. đối chiếu fields bản public |
| Test Data | Filter sai; cursor của query khác; public catalogue; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Từ chối query không hợp lệ; cursor gắn đúng filter; không lộ private fields |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Boundary Value Analysis, Equivalence Partitioning |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-012"></a>

## TC-QA-012 — Guest searches and filters from the UI with persistent URL and honest empty state

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-002 |
| AC liên quan (supporting example) | AC-015, AC-016 |
| Module / scenario | catalogue / Guest searches and filters from the UI with persistent URL and honest empty state |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest; từ khóa có/không khớp sản phẩm công bố |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tìm kiếm qua UI<br>3. áp lọc<br>4. dùng từ khóa không có kết quả |
| Test Data | Guest; từ khóa có/không khớp sản phẩm công bố; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | URL giữ query; đúng sản phẩm; empty thật có hướng đổi tìm kiếm |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, Negative Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-013"></a>

## TC-QA-013 — detail selects only real SKU and rechecks availability without fake stock or cart

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-002, FR-003 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | catalogue / detail selects only real SKU and rechecks availability without fake stock or cart |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Product có SKU thực; tổ hợp không kinh doanh; tồn có nguồn |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở chi tiết<br>3. chọn tổ hợp thực và tổ hợp sai<br>4. kiểm lại availability |
| Test Data | Product có SKU thực; tổ hợp không kinh doanh; tồn có nguồn; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ SKU thật được chọn; không bịa stock hoặc thay SKU gần giống |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, Negative Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-014"></a>

## TC-QA-014 — six-role catalogue routes and field projections are enforced on the server

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-001, FR-002, NFR-001 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | catalogue / six-role catalogue routes and field projections are enforced on the server |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sáu vai trò; catalogue public và workspace |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi route catalogue theo từng role<br>3. kiểm field projection |
| Test Data | Sáu vai trò; catalogue public và workspace; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Server áp đúng quyền đọc/ghi; không lấy việc ẩn nút làm quyền |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-015"></a>

## TC-QA-015 — catalogue writes reject CSRF, missing precondition and changed intent; operation lookup recovers

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-001, NFR-004, NFR-007 |
| AC liên quan (supporting example) | AC-062 |
| Module / scenario | catalogue / catalogue writes reject CSRF, missing precondition and changed intent; operation lookup recovers |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Origin sai; If-Match thiếu; key cũ với payload khác |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi lệnh catalogue sai header<br>3. replay đúng và đổi payload<br>4. tra operation |
| Test Data | Origin sai; If-Match thiếu; key cũ với payload khác; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chặn unsafe/precondition/conflict; operation lookup khôi phục đúng kết quả |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-016"></a>

## TC-QA-016 — Manager creates a draft through the workspace and Warehouse submits a proposal

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-001 |
| AC liên quan (supporting example) | AC-062 |
| Module / scenario | catalogue / Manager creates a draft through the workspace and Warehouse submits a proposal |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Manager và Warehouse; draft/proposal fixture |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Manager tạo draft trong workspace<br>3. Warehouse gửi đề xuất |
| Test Data | Manager và Warehouse; draft/proposal fixture; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Draft chưa public; proposal giữ chờ đúng quyền, không tự publish |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, End-to-End Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-017"></a>

## TC-QA-017 — Manager prepares SKU, media and size guide then publishes and archives through the UI

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-001, FR-031 |
| AC liên quan (supporting example) | AC-061 |
| Module / scenario | catalogue / Manager prepares SKU, media and size guide then publishes and archives through the UI |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Manager; draft từ suite; media/size guide có nguồn |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tạo SKU thật<br>3. gắn ảnh/bảng size<br>4. publish rồi archive qua UI |
| Test Data | Manager; draft từ suite; media/size guide có nguồn; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ bản đủ điều kiện public; archive giữ lịch sử và không mất nguồn ảnh |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, State Transition Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-018"></a>

## TC-QA-018 — catalogue, detail and Manager workspace render on mobile and desktop without overflow

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-002, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | catalogue / catalogue, detail and Manager workspace render on mobile and desktop without overflow |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Catalogue, detail và workspace; nhiều viewport |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở ba bề mặt<br>3. kiểm width và chụp ảnh |
| Test Data | Catalogue, detail và workspace; nhiều viewport; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không overflow; bảng đo/ảnh/control đọc được trên mobile và desktop |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/accounts-browser/catalogue.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-019"></a>

## TC-QA-019 — reports enforce current six-role scope for summary and drilldown

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, NFR-001 |
| AC liên quan (supporting example) | AC-116 |
| Module / scenario | reporting / reports enforce current six-role scope for summary and drilldown |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest và năm vai trò đăng nhập; summary và sources |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi report và drilldown với từng role |
| Test Data | Guest và năm vai trò đăng nhập; summary và sources; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ Manager có report scope được xem; các vai trò khác401/403; private no-store |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing |
| Evidence | [source](../../tests/accounts-browser/reporting.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-020"></a>

## TC-QA-020 — report filters reject unknown authority, duplicate, future and invalid cursor inputs

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, NFR-007 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | reporting / report filters reject unknown authority, duplicate, future and invalid cursor inputs |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Query trùng/field lạ; cursor sai; asOf tương lai |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi từng filter sai vào report/source endpoint |
| Test Data | Query trùng/field lạ; cursor sai; asOf tương lai; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | HTTP4xx có căn cứ; không tự bỏ filter hoặc nhận cờ quyền client |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Boundary Value Analysis |
| Evidence | [source](../../tests/accounts-browser/reporting.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-021"></a>

## TC-QA-021 — all ten report modes expose coverage and typed values without fabricating missing data

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, FR-028 |
| AC liên quan (supporting example) | AC-117 |
| Module / scenario | reporting / all ten report modes expose coverage and typed values without fabricating missing data |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Mười metric; stockAt/campaignId khi bắt buộc |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi lần lượt RPT01..10<br>3. kiểm typed value và coverage |
| Test Data | Mười metric; stockAt/campaignId khi bắt buộc; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đúng loại dữ liệu; missing coverage giữ null/incomplete thay vì0 |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Decision Table Testing, Negative Testing |
| Evidence | [source](../../tests/accounts-browser/reporting.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-022"></a>

## TC-QA-022 — report UI preserves the selected identity and fits mobile and desktop

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | reporting / report UI preserves the selected identity and fits mobile and desktop |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Manager; viewport320/390/768/1440 |
| Test Steps | 1. Chạy đầy đủ pnpm test:accounts; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở báo cáo và vùng truy nguyên<br>3. kiểm reflow<br>4. chụp390/1440 |
| Test Data | Manager; viewport320/390/768/1440; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ MODEVA; không tràn ngang; nguồn và bộ lọc đọc được |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/accounts-browser/reporting.spec.ts) · pnpm test:accounts · test-results/accounts-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-023"></a>

## TC-QA-023 — strict return/refund HTTP rejects force flags, wrong resource version, role and unowned source

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, FR-022, NFR-001 |
| AC liên quan (supporting example) | AC-053, AC-056 |
| Module / scenario | aftersales / strict return/refund HTTP rejects force flags, wrong resource version, role and unowned source |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Return/refund input thừa force; target/version sai |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. POST các lệnh sai contract, vai trò và source |
| Test Data | Return/refund input thừa force; target/version sai; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Bị từ chối trước effects; không nâng request thành eligibility hoặc refund |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Role-based Access Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-024"></a>

## TC-QA-024 — owner return UI keeps a request separate, responsive and private

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, FR-029 |
| AC liên quan (supporting example) | AC-052, AC-054 |
| Module / scenario | aftersales / owner return UI keeps a request separate, responsive and private |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Customer sở hữu đơn đã giao; case chưa quyết định |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi return request bằng UI<br>3. xem case trên mobile/desktop |
| Test Data | Customer sở hữu đơn đã giao; case chưa quyết định; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ là tiếp nhận; chưa nhận hàng/hoàn tiền; private theo chủ đơn |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, End-to-End Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-025"></a>

## TC-QA-025 — Warehouse receives into H through real UI and Manager eligibility permits damaged return without refund

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, FR-023, FR-022 |
| AC liên quan (supporting example) | AC-088 |
| Module / scenario | aftersales / Warehouse receives into H through real UI and Manager eligibility permits damaged return without refund |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Warehouse nhận hàng lỗi; Manager có eligibility C; nguồn inspection |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Nhận qua UI vào H<br>3. Manager xét eligible<br>4. đọc kho/case/refund |
| Test Data | Warehouse nhận hàng lỗi; Manager có eligibility C; nguồn inspection; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | H có nguồn; hàng lỗi vẫn có thể eligible; chưa có refund chỉ do xét điều kiện |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-026"></a>

## TC-QA-026 — maker/checker UI reserves P then resolves the original execution through sourced refund

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-022, NFR-003, NFR-004 |
| AC liên quan (supporting example) | AC-094, AC-096 |
| Module / scenario | aftersales / maker/checker UI reserves P then resolves the original execution through sourced refund |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sales maker và Manager checker khác person; confirmed refund source |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi đề nghị<br>3. duyệt<br>4. execute giữ P<br>5. nhập nguồn và tra lại |
| Test Data | Sales maker và Manager checker khác person; confirmed refund source; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | P chuyển Rf một lần theo nguồn; không cộng hàng hoặc capture lần hai |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-027"></a>

## TC-QA-027 — lost return response keeps machine-only intent even after all remaining qty was requested

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, NFR-004, NFR-009 |
| AC liên quan (supporting example) | AC-052 |
| Module / scenario | aftersales / lost return response keeps machine-only intent even after all remaining qty was requested |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Mất response return sau server effect; cùng durable key |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Chặn response<br>3. reload<br>4. khôi phục request gốc |
| Test Data | Mất response return sau server effect; cùng durable key; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Một case, không yêu cầu trả vượt lượng; recovery giữ đúng key/context |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-028"></a>

## TC-QA-028 — lost receipt apply response reloads and recovers without receiving twice

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-023, FR-020, NFR-004 |
| AC liên quan (supporting example) | AC-090 |
| Module / scenario | aftersales / lost receipt apply response reloads and recovers without receiving twice |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Receipt đã apply nhưng response mất |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Apply nhận hàng<br>3. làm mất response<br>4. reload và phục hồi |
| Test Data | Receipt đã apply nhưng response mất; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không cộng Q/H lần hai; cùng operation/receipt được trả lại |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-029"></a>

## TC-QA-029 — lost approval response remains recoverable after the decision changes

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-022, NFR-004 |
| AC liên quan (supporting example) | AC-096 |
| Module / scenario | aftersales / lost approval response remains recoverable after the decision changes |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Approval đã commit; response không tới UI |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Duyệt refund<br>3. mất response<br>4. reload/tra cùng ý định |
| Test Data | Approval đã commit; response không tới UI; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Khôi phục quyết định gốc; không duyệt hoặc giữ nghĩa vụ lần hai |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-030"></a>

## TC-QA-030 — disabled browser storage prevents return dispatch

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, NFR-009 |
| AC liên quan (supporting example) | AC-054 |
| Module / scenario | aftersales / disabled browser storage prevents return dispatch |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Browser storage bị vô hiệu hóa |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử gửi return request khi không lưu được recovery hint |
| Test Data | Browser storage bị vô hiệu hóa; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không dispatch thao tác nhạy cảm; giữ cảnh báo và dữ liệu nhập |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-031"></a>

## TC-QA-031 — refund mock ingress requires its own audience and forbids caller amount/result

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-022, NFR-001 |
| AC liên quan (supporting example) | AC-095 |
| Module / scenario | aftersales / refund mock ingress requires its own audience and forbids caller amount/result |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Refund callback; sai audience; client gửi amount/result |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi mock ingress với credential hoặc payload sai |
| Test Data | Refund callback; sai audience; client gửi amount/result; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không nhận cookie staff thay source credential; không nhận client outcome/amount |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Role-based Access Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-032"></a>

## TC-QA-032 — Manager cannot approve their own proposal and unrelated Sales cannot read its budget

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-022, NFR-001 |
| AC liên quan (supporting example) | AC-092 |
| Module / scenario | aftersales / Manager cannot approve their own proposal and unrelated Sales cannot read its budget |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Maker và approver cùng người; Sales không được phân công |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử tự duyệt đề nghị<br>3. đọc budget từ Sales ngoài scope |
| Test Data | Maker và approver cùng người; Sales không được phân công; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Deny independent reviewer; không lộ C/Rf/P hoặc proposal riêng |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Decision Table Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-033"></a>

## TC-QA-033 — Shipping failure does not become Returned or restore stock through a carrier callback

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, FR-014 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | aftersales / Shipping failure does not become Returned or restore stock through a carrier callback |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Đơn Shipping; callback carrier thất bại |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Nhập callback thất bại<br>3. đọc order và kho |
| Test Data | Đơn Shipping; callback carrier thất bại; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tự Returned, nhận lại hàng hoặc hoàn tồn chỉ từ callback |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-034"></a>

## TC-QA-034 — work queue is scoped and responsive

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, FR-022, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | aftersales / work queue is scoped and responsive |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Queue hậu mãi; scope và viewport mobile |
| Test Steps | 1. Chạy đầy đủ pnpm test:aftersales; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc hàng đợi bằng các vai trò<br>3. kiểm reflow |
| Test Data | Queue hậu mãi; scope và viewport mobile; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đúng case được giao; không lộ case khác; UI không tràn |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Role-based Access Testing, Responsive / keyboard inspection |
| Evidence | [source](../../tests/aftersales-browser/aftersales.spec.ts) · pnpm test:aftersales · test-results/aftersales-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-035"></a>

## TC-QA-035 — strict HTTP uses order/root/promotion versions and current roles without force flags

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, FR-018, NFR-001 |
| AC liên quan (supporting example) | AC-086 |
| Module / scenario | cancellations / strict HTTP uses order/root/promotion versions and current roles without force flags |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Các ETag order/root/promotion; cờ force và role sai |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi request/assessment/restore quota với version và role sai |
| Test Data | Các ETag order/root/promotion; cờ force và role sai; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Server dùng đúng target version; không nhận cờ ép kết quả |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Role-based Access Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-036"></a>

## TC-QA-036 — owner request UI and C assessment release R only; desktop and mobile remain usable

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, FR-010 |
| AC liên quan (supporting example) | AC-049, AC-085 |
| Module / scenario | cancellations / owner request UI and C assessment release R only; desktop and mobile remain usable |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Unpaid trước bàn giao; custody source độc lập; Manager C |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Khách gửi request<br>3. Manager xét nguồn<br>4. xem order và kho |
| Test Data | Unpaid trước bàn giao; custody source độc lập; Manager C; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Request chưa Cancelled; quyết định hợp lệ nhả R, Q không tăng; UI responsive |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-037"></a>

## TC-QA-037 — lost request response keeps codes-only original intent across reload

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, NFR-004, NFR-009 |
| AC liên quan (supporting example) | AC-049 |
| Module / scenario | cancellations / lost request response keeps codes-only original intent across reload |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Mất response request hủy; durable key gốc |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi request<br>3. mất response<br>4. reload/tra lại |
| Test Data | Mất response request hủy; durable key gốc; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tạo request thứ hai; giữ context/key đã lưu |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-038"></a>

## TC-QA-038 — lost assessment response recovers original source refs without a second release

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, FR-010, NFR-004 |
| AC liên quan (supporting example) | AC-085 |
| Module / scenario | cancellations / lost assessment response recovers original source refs without a second release |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Assessment đã commit; response mất |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Xét hủy theo source<br>3. reload và phục hồi |
| Test Data | Assessment đã commit; response mất; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Một lần nhả R; refs nguồn/operation gốc còn nguyên |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-039"></a>

## TC-QA-039 — disabled storage prevents a cancellation request dispatch

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, NFR-009 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cancellations / disabled storage prevents a cancellation request dispatch |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Storage không dùng được |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử gửi cancellation request |
| Test Data | Storage không dùng được; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không dispatch; không tạo nghĩa vụ hủy không thể phục hồi |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-040"></a>

## TC-QA-040 — stop callback requires independent audience and durable intent; ACK cannot cancel

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, FR-028 |
| AC liên quan (supporting example) | AC-051, AC-087 |
| Module / scenario | cancellations / stop callback requires independent audience and durable intent; ACK cannot cancel |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Stop intent bền vững; ACK khác confirmed stop |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi callback sai audience hoặc chưa có intent<br>3. gửi ACK |
| Test Data | Stop intent bền vững; ACK khác confirmed stop; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | ACK chưa Cancelled; không release R khi thiếu positive custody |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-041"></a>

## TC-QA-041 — paid cancellation retains captured money and a visible separate liability

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, FR-022, FR-013 |
| AC liên quan (supporting example) | AC-051 |
| Module / scenario | cancellations / paid cancellation retains captured money and a visible separate liability |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Đơn đã thu online; cancellation đủ nguồn |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Hủy hợp lệ<br>3. xem khoản thu và pending refund work |
| Test Data | Đơn đã thu online; cancellation đủ nguồn; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Capture gốc giữ nguyên; liability hoàn riêng; không auto-refund |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-042"></a>

## TC-QA-042 — Manager restores an unpaid coupon once while Sales has no restore control

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-018, FR-015, NFR-001 |
| AC liên quan (supporting example) | AC-108 |
| Module / scenario | cancellations / Manager restores an unpaid coupon once while Sales has no restore control |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Unpaid cancellation; usage đang giữ quota; Sales và Manager |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử restore bằng Sales<br>3. Manager restore rồi replay |
| Test Data | Unpaid cancellation; usage đang giữ quota; Sales và Manager; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Sales bị cấm; quota được trả một lần theo đúng cancellation source |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, State Transition Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-043"></a>

## TC-QA-043 — Shipping stop evidence does not reverse issued stock or force Cancelled

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-015, FR-025 |
| AC liên quan (supporting example) | AC-087 |
| Module / scenario | cancellations / Shipping stop evidence does not reverse issued stock or force Cancelled |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Đơn đã issue/Shipping; stop evidence sau đó |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Xét hủy với nguồn stop<br>3. đọc order/journal |
| Test Data | Đơn đã issue/Shipping; stop evidence sau đó; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không ép Cancelled hoặc tăng Q của hàng đã xuất |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-044"></a>

## TC-QA-044 — queue and operation lookup remain scoped after assignment changes

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-007, FR-015, NFR-001 |
| AC liên quan (supporting example) | AC-071 |
| Module / scenario | cancellations / queue and operation lookup remain scoped after assignment changes |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Case hủy đã đổi người phụ trách |
| Test Steps | 1. Chạy đầy đủ pnpm test:cancellations; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc queue và tra operation bằng người cũ |
| Test Data | Case hủy đã đổi người phụ trách; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Scope và original purpose được tái kiểm cả replay/lookup |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing |
| Evidence | [source](../../tests/cancellations-browser/cancellations.spec.ts) · pnpm test:cancellations · test-results/cancellations-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-045"></a>

## TC-QA-045 — Guest cart cookie is scoped and private; unsafe, malformed and mass-assignment requests have no effects

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, NFR-006, NFR-007 |
| AC liên quan (supporting example) | AC-023 |
| Module / scenario | cart / Guest cart cookie is scoped and private; unsafe, malformed and mass-assignment requests have no effects |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest cookie; Origin/query/JSON sai; mass assignment |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tạo giỏ<br>3. gửi lệnh unsafe và dữ liệu thừa giá/quyền |
| Test Data | Guest cookie; Origin/query/JSON sai; mass assignment; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Cookie private; input sai không tạo effects; không nhận giá client |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Equivalence Partitioning |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-046"></a>

## TC-QA-046 — six-role server scope permits Customer/Guest and denies staff even with a valid Guest cookie

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, NFR-001 |
| AC liên quan (supporting example) | AC-023 |
| Module / scenario | cart / six-role server scope permits Customer/Guest and denies staff even with a valid Guest cookie |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest/Customer và bốn vai trò staff; cookie Guest hợp lệ |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi cart routes bằng từng danh tính kể cả staff có Guest cookie |
| Test Data | Guest/Customer và bốn vai trò staff; cookie Guest hợp lệ; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Guest/Customer đúng chủ được dùng; staff không fallback Guest |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Equivalence Partitioning |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-047"></a>

## TC-QA-047 — line edits enforce versions, exact intent, boundaries and atomic concurrent replacement

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, NFR-004 |
| AC liên quan (supporting example) | AC-023 |
| Module / scenario | cart / line edits enforce versions, exact intent, boundaries and atomic concurrent replacement |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Qty0/100/phân số; duplicate SKU; ETag/key conflict |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thay lines bằng payload biên<br>3. replay và chạy hai replacement đồng thời |
| Test Data | Qty0/100/phân số; duplicate SKU; ETag/key conflict; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Server chặn sai; không ghi dở; một version thắng và replay đúng |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Negative Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-048"></a>

## TC-QA-048 — quote HTTP returns exact immutable DTO and a scoped recovery operation without stock or quota holds

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-017, FR-018 |
| AC liên quan (supporting example) | AC-025 |
| Module / scenario | cart / quote HTTP returns exact immutable DTO and a scoped recovery operation without stock or quota holds |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote pickup/delivery; cart current; known stock |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Yêu cầu quote<br>3. kiểm exact DTO và operation recovery |
| Test Data | Quote pickup/delivery; cart current; known stock; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giá/phí từ server; quote chưa giữ SKU/quota hoặc thu tiền |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, Decision Table Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-049"></a>

## TC-QA-049 — unknown stock prevents a quote while preserving the draft; invalid source lines cannot partially replace it

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-003 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / unknown stock prevents a quote while preserving the draft; invalid source lines cannot partially replace it |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Unknown stock; dòng SKU nguồn không hợp lệ |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Quote giỏ chưa có coverage<br>3. thay nhiều dòng có một dòng sai |
| Test Data | Unknown stock; dòng SKU nguồn không hợp lệ; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giỏ cũ còn sửa được; không quote bịa hoặc partial replacement |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-050"></a>

## TC-QA-050 — actual UI adds the selected SKU, saves quantity/coupon and previews delivery totals

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-017, FR-009 |
| AC liên quan (supporting example) | AC-022 |
| Module / scenario | cart / actual UI adds the selected SKU, saves quantity/coupon and previews delivery totals |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; SKU được chọn; qty và coupon; giao hàng |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thêm đúng SKU<br>3. lưu lượng/mã<br>4. xem quote delivery qua UI |
| Test Data | SKU được chọn; qty và coupon; giao hàng; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đúng SKU/lượng; discount và shipping có nguồn; không tự checkout |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, End-to-End Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-051"></a>

## TC-QA-051 — invalid coupon is explicit in the UI, removal re-quotes and draft line deletion persists

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-017 |
| AC liên quan (supporting example) | AC-026 |
| Module / scenario | cart / invalid coupon is explicit in the UI, removal re-quotes and draft line deletion persists |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Mã không hợp lệ; coupon removal; dòng cần xóa |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Nhập mã sai<br>3. xem lý do<br>4. bỏ mã và quote lại<br>5. xóa dòng |
| Test Data | Mã không hợp lệ; coupon removal; dòng cần xóa; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Thông báo rõ; tính lại không giảm sai; xóa dòng tồn tại sau reload |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-052"></a>

## TC-QA-052 — Customer login and reload preserve its own cart and leave the Guest cart separate

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-029 |
| AC liên quan (supporting example) | AC-006 |
| Module / scenario | cart / Customer login and reload preserve its own cart and leave the Guest cart separate |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Giỏ Guest khác giỏ account; Customer đăng nhập |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tạo giỏ Guest<br>3. login Customer<br>4. reload và đọc lại |
| Test Data | Giỏ Guest khác giỏ account; Customer đăng nhập; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Cart riêng theo owner; không auto-merge hoặc mở giỏ Guest cho account |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-053"></a>

## TC-QA-053 — DB expiry overrides a still-present Guest cookie before lookup or same-key replay

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, NFR-001 |
| AC liên quan (supporting example) | AC-023 |
| Module / scenario | cart / DB expiry overrides a still-present Guest cookie before lookup or same-key replay |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Cookie Guest còn nhưng DB expiry đã qua |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc/ghi/tra và replay cùng key sau DB expiry |
| Test Data | Cookie Guest còn nhưng DB expiry đã qua; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | DB expiry là căn cứ; không mở context chỉ vì cookie còn |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Boundary Value Analysis |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-054"></a>

## TC-QA-054 — the UI marks a quote expired after five minutes and never presents it as a reservation

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-009, NFR-009 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / the UI marks a quote expired after five minutes and never presents it as a reservation |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote có hạn5 phút |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Cho đồng hồ UI vượt validUntil<br>3. quan sát nút và nhãn |
| Test Data | Quote có hạn5 phút; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Hiện expired; không trình quote là reservation hoặc tự gia hạn |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Boundary Value Analysis, Responsive / keyboard inspection |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-055"></a>

## TC-QA-055 — a lost quote response retries the original key once and recovers without another quote operation

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, NFR-004, NFR-009 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / a lost quote response retries the original key once and recovers without another quote operation |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote response mất sau server effect |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Giữ key<br>3. retry một lần và tra operation gốc |
| Test Data | Quote response mất sau server effect; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tạo quote operation thứ hai hoặc giữ SKU/quota |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-056"></a>

## TC-QA-056 — cart and quote render without errors or horizontal page overflow at 320/390/768/1440

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / cart and quote render without errors or horizontal page overflow at 320/390/768/1440 |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Giỏ và quote ở320/390/768/1440 |
| Test Steps | 1. Chạy đầy đủ pnpm test:cart; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở/sửa giỏ và quote<br>3. theo dõi lỗi JS và width |
| Test Data | Giỏ và quote ở320/390/768/1440; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không lỗi render/tràn ngang; controls dùng được |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-057"></a>

## TC-QA-057 — checkout rejects unsafe, duplicate-query/JSON, missing consent and client outcome/price overrides

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009, FR-006, NFR-007 |
| AC liên quan (supporting example) | AC-032 |
| Module / scenario | checkout / checkout rejects unsafe, duplicate-query/JSON, missing consent and client outcome/price overrides |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; consent thiếu; query/JSON trùng; client paid/price |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi các payload checkout sai qua HTTP |
| Test Data | consent thiếu; query/JSON trùng; client paid/price; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tạo order/hold; server không tin giá hoặc outcome client |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-058"></a>

## TC-QA-058 — Guest checkout returns exact operation DTO, separate private order cookie and atomic Pending effects

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-006, FR-009, FR-010 |
| AC liên quan (supporting example) | AC-031, AC-034 |
| Module / scenario | checkout / Guest checkout returns exact operation DTO, separate private order cookie and atomic Pending effects |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest có quote đúng consent; chưa có order |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Submit checkout<br>3. kiểm DTO/proof cookie và dữ liệu liên kết |
| Test Data | Guest có quote đúng consent; chưa có order; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Một Pending; request/order/hold/quota/cart close nguyên tử; chưa paid |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, State Transition Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-059"></a>

## TC-QA-059 — cart proof cannot read order PII; order proof cannot read carts; six-role object scope is enforced

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, FR-009, NFR-006 |
| AC liên quan (supporting example) | AC-029, AC-047 |
| Module / scenario | checkout / cart proof cannot read order PII; order proof cannot read carts; six-role object scope is enforced |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Cart proof và order proof riêng; owner khác; sáu role |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Dùng từng proof sai mục đích để đọc carts/orders và PII |
| Test Data | Cart proof và order proof riêng; owner khác; sáu role; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không hoán đổi proof; không lộ đơn người khác; staff không dùng own route |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Negative Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-060"></a>

## TC-QA-060 — expired/stale quotes and POS-only cash fail without creating orders or holds

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009, FR-010 |
| AC liên quan (supporting example) | AC-032 |
| Module / scenario | checkout / expired/stale quotes and POS-only cash fail without creating orders or holds |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote hết hạn/cũ; phương thức cash chỉ POS |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Checkout các quote/phương thức sai |
| Test Data | Quote hết hạn/cũ; phương thức cash chỉ POS; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tạo order hoặc giữ hàng/quota; web không tự nhận POS cash |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Negative Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-061"></a>

## TC-QA-061 — same-key recovery survives closed cart; changed payload and concurrent new keys cannot make duplicate orders

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-006, FR-009, NFR-004 |
| AC liên quan (supporting example) | AC-033 |
| Module / scenario | checkout / same-key recovery survives closed cart; changed payload and concurrent new keys cannot make duplicate orders |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Cart đã closed; same key khác payload; key mới cạnh tranh |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Replay đúng<br>3. đổi nội dung<br>4. gọi hai key khác cùng quote |
| Test Data | Cart đã closed; same key khác payload; key mới cạnh tranh; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Một order; payload khác conflict; không tạo duplicate bởi đổi key |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-062"></a>

## TC-QA-062 — two Guest checkouts racing for the last SKU get one Pending order and no oversell

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-010, NFR-005 |
| AC liên quan (supporting example) | AC-033 |
| Module / scenario | checkout / two Guest checkouts racing for the last SKU get one Pending order and no oversell |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Hai Guest có quote hợp lệ cho SKU cuối cùng |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi checkout đồng thời<br>3. kiểm orders và tồn khả dụng |
| Test Data | Hai Guest có quote hợp lệ cho SKU cuối cùng; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ một Pending thắng; không oversell hoặc A âm |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Decision Table Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-063"></a>

## TC-QA-063 — actual UI requires explicit consent to reviewed address/totals and opens a truthful Pending receipt

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009, FR-006 |
| AC liên quan (supporting example) | AC-028 |
| Module / scenario | checkout / actual UI requires explicit consent to reviewed address/totals and opens a truthful Pending receipt |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote/address/totals hiện hành; consent chưa bật |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở UI checkout<br>3. xem nội dung<br>4. xác nhận rõ rồi submit |
| Test Data | Quote/address/totals hiện hành; consent chưa bật; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ submit sau consent; receipt Pending đúng snapshot, chưa báo paid |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, End-to-End Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-064"></a>

## TC-QA-064 — lost checkout response locks the draft and recovers after reload using the same durable key once

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009, NFR-004, NFR-009 |
| AC liên quan (supporting example) | AC-033 |
| Module / scenario | checkout / lost checkout response locks the draft and recovers after reload using the same durable key once |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Commit checkout nhưng mất response |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Submit<br>3. mất response<br>4. reload và phục hồi cùng durable key |
| Test Data | Commit checkout nhưng mất response; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giỏ bị khóa khi chưa rõ; một order/hold, đúng kết quả gốc |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-065"></a>

## TC-QA-065 — a no-effect transport failure with an expired quote unlocks only after same-intent resolution and requires consent again

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009, NFR-009 |
| AC liên quan (supporting example) | AC-030 |
| Module / scenario | checkout / a no-effect transport failure with an expired quote unlocks only after same-intent resolution and requires consent again |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Transport no-effect; quote sau đó hết hạn |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Khôi phục ý định cũ để xác định no-effect<br>3. mở lại draft |
| Test Data | Transport no-effect; quote sau đó hết hạn; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ unlock khi đã rõ; báo giá/consent mới, không âm thầm đặt lại |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-066"></a>

## TC-QA-066 — Customer checkout creates account-owned history without a Guest order cookie or login merge

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, FR-009 |
| AC liên quan (supporting example) | AC-043 |
| Module / scenario | checkout / Customer checkout creates account-owned history without a Guest order cookie or login merge |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Customer sở hữu cart |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Checkout và đọc history<br>3. kiểm cookie trả về |
| Test Data | Customer sở hữu cart; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Order gắn account; không Guest-order cookie; không merge ownership |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, Role-based Access Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-067"></a>

## TC-QA-067 — DB expiry denies a still-present order cookie for detail, history and order-purpose operation lookup

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, NFR-001 |
| AC liên quan (supporting example) | AC-047 |
| Module / scenario | checkout / DB expiry denies a still-present order cookie for detail, history and order-purpose operation lookup |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Order cookie còn nhưng proof DB hết hạn |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi detail/history/operation lookup |
| Test Data | Order cookie còn nhưng proof DB hết hạn; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đều bị từ chối theo nguồn DB; không dùng envelope làm quyền |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Negative Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-068"></a>

## TC-QA-068 — owned history cursors bind the proof and reject unknown/duplicate filters while skipping expired orders

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, NFR-006 |
| AC liên quan (supporting example) | AC-044 |
| Module / scenario | checkout / owned history cursors bind the proof and reject unknown/duplicate filters while skipping expired orders |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; History cursor khác proof; filter trùng/lạ; order expired |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Phân trang và thử cursor/filter sai |
| Test Data | History cursor khác proof; filter trùng/lạ; order expired; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không lộ history/total ngoài owner; bỏ order hết proof đúng scope |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Boundary Value Analysis |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-069"></a>

## TC-QA-069 — GET after a hold deadline displays review work without releasing R/quota or changing Pending

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-010, FR-014, NFR-009 |
| AC liên quan (supporting example) | AC-048 |
| Module / scenario | checkout / GET after a hold deadline displays review work without releasing R/quota or changing Pending |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Hold deadline đã tới; đơn vẫn Pending |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. GET lại order/history sau deadline |
| Test Data | Hold deadline đã tới; đơn vẫn Pending; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ hiện việc review; GET không release R/quota hoặc tự hủy |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, State Transition Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-070"></a>

## TC-QA-070 — checkout consent and Pending detail stay usable at 320/390/768/1440 without page overflow

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | checkout / checkout consent and Pending detail stay usable at 320/390/768/1440 without page overflow |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Checkout consent và Pending receipt ở4 viewport |
| Test Steps | 1. Chạy đầy đủ pnpm test:checkout; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thao tác và xem receipt<br>3. kiểm reflow |
| Test Data | Checkout consent và Pending receipt ở4 viewport; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tràn ngang; thông tin consent/tổng và Pending đọc được |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-071"></a>

## TC-QA-071 — six-role inventory access and wrong-kind/unsafe commands are checked on the server

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, NFR-001 |
| AC liên quan (supporting example) | AC-101 |
| Module / scenario | inventory / six-role inventory access and wrong-kind/unsafe commands are checked on the server |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sáu role; stock document kind=count/adjustment |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi route kiểm kê và lệnh sai kind/unsafe |
| Test Data | Sáu role; stock document kind=count/adjustment; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đúng role/kind được phép; server chặn hành vi vượt quyền |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Negative Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-072"></a>

## TC-QA-072 — HTTP count captures book, retains observations and rejects stale, future and repeated-input conflicts

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, FR-028 |
| AC liên quan (supporting example) | AC-100, AC-102 |
| Module / scenario | inventory / HTTP count captures book, retains observations and rejects stale, future and repeated-input conflicts |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Book snapshot; countAt cũ/tương lai; ETag/key conflict |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Ghi số kiểm<br>3. gửi mốc/version sai và lặp payload khác |
| Test Data | Book snapshot; countAt cũ/tương lai; ETag/key conflict; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ observation gốc; không ép khớp sổ hoặc nhận tương lai |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Negative Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-073"></a>

## TC-QA-073 — only an independent approver approves and only the assigned person may apply

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, NFR-001 |
| AC liên quan (supporting example) | AC-104 |
| Module / scenario | inventory / only an independent approver approves and only the assigned person may apply |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Requester; approver khác person; executor được giao |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử tự duyệt và apply ngoài assignment<br>3. duyệt/apply hợp lệ |
| Test Data | Requester; approver khác person; executor được giao; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Reviewer độc lập; chỉ assigned executor được áp đúng quyết định |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Decision Table Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-074"></a>

## TC-QA-074 — known drift requires reapproval, preserves delta-1 and applies one journal on replay

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, FR-025, NFR-004 |
| AC liên quan (supporting example) | AC-105 |
| Module / scenario | inventory / known drift requires reapproval, preserves delta-1 and applies one journal on replay |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Book có movement sau count; delta=-1 |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Submit/approve<br>3. thêm drift<br>4. apply rồi reapprove/replay đúng nguồn |
| Test Data | Book có movement sau count; delta=-1; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Phải xét lại; giữ delta-1 gốc; chỉ một journal effect |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-075"></a>

## TC-QA-075 — Warehouse to Manager to assigned Warehouse completes the actual UI workflow

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, FR-025 |
| AC liên quan (supporting example) | AC-103 |
| Module / scenario | inventory / Warehouse to Manager to assigned Warehouse completes the actual UI workflow |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Warehouse→Manager→Warehouse assigned |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đếm/đề nghị trên UI<br>3. Manager duyệt<br>4. Warehouse apply |
| Test Data | Warehouse→Manager→Warehouse assigned; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Nguồn/count/lý do theo quy trình; Q thay đúng delta có journal |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, End-to-End Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-076"></a>

## TC-QA-076 — a second account sharing the requester person is denied approval without effects

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, NFR-001 |
| AC liên quan (supporting example) | AC-104 |
| Module / scenario | inventory / a second account sharing the requester person is denied approval without effects |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Hai account cùng personKey của requester |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Dùng account thứ hai cố duyệt adjustment |
| Test Data | Hai account cùng personKey của requester; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Bị từ chối; hai account không thành reviewer độc lập; không effects |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Role-based Access Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-077"></a>

## TC-QA-077 — unknown timing/baseline blocks reconciliation instead of forcing observed totals

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, FR-028 |
| AC liên quan (supporting example) | AC-102 |
| Module / scenario | inventory / unknown timing/baseline blocks reconciliation instead of forcing observed totals |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Thiếu timing/baseline hoặc coverage |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Yêu cầu reconcile khi chưa biết mốc/chuyển động |
| Test Data | Thiếu timing/baseline hoặc coverage; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Blocked có lý do nghiệp vụ; không ép Q theo tổng quan sát |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Decision Table Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-078"></a>

## TC-QA-078 — inventory controls retain the MODEVA layout at 320/390/768/1440 with real screenshots

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-024, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | inventory / inventory controls retain the MODEVA layout at 320/390/768/1440 with real screenshots |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Workspace kiểm kê ở320/390/768/1440 |
| Test Steps | 1. Chạy đầy đủ pnpm test:inventory; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở và dùng controls<br>3. kiểm reflow và chụp ảnh |
| Test Data | Workspace kiểm kê ở320/390/768/1440; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ nhận diện MODEVA; không overflow trên mobile/tablet/desktop |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/inventory-browser/inventory.spec.ts) · pnpm test:inventory · test-results/inventory-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-079"></a>

## TC-QA-079 — strict start API rejects CSRF/query/JSON/mass assignment and missing/stale order version

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-007 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | payments / strict start API rejects CSRF/query/JSON/mass assignment and missing/stale order version |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Origin/query/JSON sai; price/paid mass assignment; ETag thiếu/cũ |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi payment-start bằng từng payload/header sai |
| Test Data | Origin/query/JSON sai; price/paid mass assignment; ETag thiếu/cũ; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chặn input/precondition trước tạo payment/capture |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-080"></a>

## TC-QA-080 — success uses scoped DTO and target ETag, leaves Pending and stock unchanged, and replays stale version safely

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, FR-014, NFR-004 |
| AC liên quan (supporting example) | AC-037 |
| Module / scenario | payments / success uses scoped DTO and target ETag, leaves Pending and stock unchanged, and replays stale version safely |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Pending online đã có đúng total; scenario success |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Start mock<br>3. đọc DTO/ETag<br>4. replay bằng version cũ |
| Test Data | Pending online đã có đúng total; scenario success; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Một capture; order còn Pending; stock không đổi; replay an toàn |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, State Transition Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-081"></a>

## TC-QA-081 — requires order proof/current role; other owner, cart-only, all staff and stale account cannot read/replay

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, FR-029, NFR-001 |
| AC liên quan (supporting example) | AC-047 |
| Module / scenario | payments / requires order proof/current role; other owner, cart-only, all staff and stale account cannot read/replay |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Owner khác; cart-only proof; staff; session stale |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc/start/replay payment từ context sai |
| Test Data | Owner khác; cart-only proof; staff; session stale; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đều bị cấm; không lộ payment/PII hoặc fallback proof |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Negative Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-082"></a>

## TC-QA-082 — concurrent different keys against one due produce one payment/capture

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-005 |
| AC liên quan (supporting example) | AC-037 |
| Module / scenario | payments / concurrent different keys against one due produce one payment/capture |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Một order còn due; hai key start khác nhau |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi hai payment command đồng thời |
| Test Data | Một order còn due; hai key start khác nhau; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ một payment/capture cho due; không thu hai lần |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Decision Table Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-083"></a>

## TC-QA-083 — definitive no-effect allows retry only after fetching current order; COD is not converted to online

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, FR-012 |
| AC liên quan (supporting example) | AC-038 |
| Module / scenario | payments / definitive no-effect allows retry only after fetching current order; COD is not converted to online |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Nguồn xác nhận no-effect; COD order |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Start fail rồi thử lại sau fetch current order<br>3. thử đổi COD sang online |
| Test Data | Nguồn xác nhận no-effect; COD order; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ no-effect rõ mới mở attempt mới; không tự đổi phương thức COD |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, Negative Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-084"></a>

## TC-QA-084 — unknown is 202 with intent refs, read-only GET and changed key cannot retry as a new capture

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-009 |
| AC liên quan (supporting example) | AC-038 |
| Module / scenario | payments / unknown is 202 with intent refs, read-only GET and changed key cannot retry as a new capture |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Nguồn unknown; response202 |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. GET và thử key mới sau unknown |
| Test Data | Nguồn unknown; response202; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ original intent; GET chỉ đọc; không capture mới hoặc paid giả |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-085"></a>

## TC-QA-085 — trusted ingress rejects cookie-only/wrong audience/unknown fixture/caller amount and deduplicates semantic source

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-001 |
| AC liên quan (supporting example) | AC-038 |
| Module / scenario | payments / trusted ingress rejects cookie-only/wrong audience/unknown fixture/caller amount and deduplicates semantic source |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Cookie-only/wrong audience; fixture sai; amount client; source aliases |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi mock ingress sai rồi replay nguồn cùng effect |
| Test Data | Cookie-only/wrong audience; fixture sai; amount client; source aliases; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không tin caller outcome; đúng source mới post; một economic effect |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Decision Table Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-086"></a>

## TC-QA-086 — late capture after changed order records reconciliation without resurrection or stock/refund effects

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, FR-015 |
| AC liên quan (supporting example) | AC-039 |
| Module / scenario | payments / late capture after changed order records reconciliation without resurrection or stock/refund effects |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Capture đến muộn khi order đã đổi/hủy |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Nhập late source<br>3. đọc order/kho/refund |
| Test Data | Capture đến muộn khi order đã đổi/hủy; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ liability/reconciliation; không hồi order, giữ hàng hoặc auto-refund |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, Negative Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-087"></a>

## TC-QA-087 — UI success and payment panel are responsive, use immutable order total and no browser adapter secret

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-008, NFR-006 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | payments / UI success and payment panel are responsive, use immutable order total and no browser adapter secret |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Payment panel success; total immutable;390/1440 |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thực hiện UI mock success và kiểm payload/ảnh |
| Test Data | Payment panel success; total immutable;390/1440; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Hiện đúng khoản thu; responsive; không lộ adapter secret tới browser |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-088"></a>

## TC-QA-088 — UI lost response after server commit recovers same key across reload with one capture

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-004, NFR-009 |
| AC liên quan (supporting example) | AC-037 |
| Module / scenario | payments / UI lost response after server commit recovers same key across reload with one capture |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Server commit payment; response bị mất |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Reload và khôi phục same key |
| Test Data | Server commit payment; response bị mất; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Một capture; không cho tạo ý định kinh tế mới vì timeout |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-089"></a>

## TC-QA-089 — UI lost request before dispatch preserves same hint across reload then succeeds

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-009 |
| AC liên quan (supporting example) | AC-039 |
| Module / scenario | payments / UI lost request before dispatch preserves same hint across reload then succeeds |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Request mất trước dispatch |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Lưu hint<br>3. reload<br>4. gửi lại cùng ý định |
| Test Data | Request mất trước dispatch; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không bỏ key/context; cùng intent tiếp tục được an toàn |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-090"></a>

## TC-QA-090 — UI unknown retains same intent and hides new scenario/payment even after reload

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-009 |
| AC liên quan (supporting example) | AC-038 |
| Module / scenario | payments / UI unknown retains same intent and hides new scenario/payment even after reload |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Payment unknown sau reload |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Xem panel và recovery controls |
| Test Data | Payment unknown sau reload; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ cùng intent; không hiển thị lựa chọn capture mới |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-091"></a>

## TC-QA-091 — UI LATE explicitly looks up same intent and shows known posting after second POST

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-004 |
| AC liên quan (supporting example) | AC-039 |
| Module / scenario | payments / UI LATE explicitly looks up same intent and shows known posting after second POST |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Scenario LATE; intent gốc chưa có posting |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Dùng lookup lại cùng intent theo UI |
| Test Data | Scenario LATE; intent gốc chưa có posting; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Known posting hiện sau tra; không tạo khoản thu thứ hai |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-092"></a>

## TC-QA-092 — UI definitive fail unlocks a new attempt, while disabled storage prevents dispatch

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, NFR-009 |
| AC liên quan (supporting example) | AC-038 |
| Module / scenario | payments / UI definitive fail unlocks a new attempt, while disabled storage prevents dispatch |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Definitive failed hoặc storage disabled |
| Test Steps | 1. Chạy đầy đủ pnpm test:payments; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử lại sau fail rõ<br>3. thử dispatch khi không lưu hint |
| Test Data | Definitive failed hoặc storage disabled; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Fail rõ mới mở attempt; thiếu durable hint thì không dispatch |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, Negative Testing |
| Evidence | [source](../../tests/payments-browser/payments.spec.ts) · pnpm test:payments · test-results/payments-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-093"></a>

## TC-QA-093 — Guest and six-role stock routes enforce current server scope and receipt kind

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-023, FR-025, NFR-001 |
| AC liên quan (supporting example) | AC-098 |
| Module / scenario | stock / Guest and six-role stock routes enforce current server scope and receipt kind |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Guest và5 role; stock routes/document kind |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gọi stock/receipt endpoints từng scope |
| Test Data | Guest và5 role; stock routes/document kind; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đúng role/kind; không tự có quyền kho từ Admin/Customer |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, Negative Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-094"></a>

## TC-QA-094 — HTTP keeps unknown balances, binds cursors and rejects duplicate queries or direct-set

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-003, FR-025 |
| AC liên quan (supporting example) | AC-019 |
| Module / scenario | stock / HTTP keeps unknown balances, binds cursors and rejects duplicate queries or direct-set |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Unknown balance; cursor khác query; duplicate fields; direct-set |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc tồn và thử cursor/query/set tổng không hợp lệ |
| Test Data | Unknown balance; cursor khác query; duplicate fields; direct-set; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Unknown giữ unknown; cursor đúng scope; không sửa trực tiếp số tổng |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Boundary Value Analysis |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-095"></a>

## TC-QA-095 — receipt HTTP validates CSRF/preconditions, replay and physical evidence without partial effects

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-023, NFR-003, NFR-004 |
| AC liên quan (supporting example) | AC-099 |
| Module / scenario | stock / receipt HTTP validates CSRF/preconditions, replay and physical evidence without partial effects |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Receipt source; Origin/version sai; repeated intent |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi count/accept thiếu proof/version<br>3. replay và multi-line invalid |
| Test Data | Receipt source; Origin/version sai; repeated intent; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không ghi dở; chỉ nguồn vật lý hợp lệ được áp; không cộng lần hai |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-096"></a>

## TC-QA-096 — Warehouse creates, counts and accepts a sourced receipt through the UI

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-023, FR-025 |
| AC liên quan (supporting example) | AC-097 |
| Module / scenario | stock / Warehouse creates, counts and accepts a sourced receipt through the UI |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Warehouse; supplier/physical/inspection refs cùng receipt |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tạo phiếu<br>3. ghi count<br>4. accept qua UI |
| Test Data | Warehouse; supplier/physical/inspection refs cùng receipt; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Q/H theo thực nhận có nguồn; có journal, không giả từ expected |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive Testing, End-to-End Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-097"></a>

## TC-QA-097 — held inspection moves only remaining source H to Q and updates public availability

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-023, FR-003 |
| AC liên quan (supporting example) | AC-090 |
| Module / scenario | stock / held inspection moves only remaining source H to Q and updates public availability |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Phần H còn lại có source inspection |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Qualify một phần rồi kiểm lại/replay |
| Test Data | Phần H còn lại có source inspection; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ H còn lại sang Q; public availability cập nhật đúng |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-098"></a>

## TC-QA-098 — Sales assignment exposes availability only and revocation removes the object immediately

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-003, NFR-001 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | stock / Sales assignment exposes availability only and revocation removes the object immediately |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sales có assignment rồi bị thu |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc operational availability trước/sau reassignment |
| Test Data | Sales có assignment rồi bị thu; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ A trong scope; không thấy Q/R/H/PII; mất quyền ngay |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Role-based Access Testing, State Transition Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-099"></a>

## TC-QA-099 — unknown expected source remains pending and multi-line physical evidence cannot be applied as totals

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-023, FR-028 |
| AC liên quan (supporting example) | AC-098 |
| Module / scenario | stock / unknown expected source remains pending and multi-line physical evidence cannot be applied as totals |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Expected source unknown; multi-line physical totals |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Count và accept dữ liệu chưa đủ hoặc gán tổng cho từng dòng |
| Test Data | Expected source unknown; multi-line physical totals; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ pending review; không cộng Q từ số không có căn cứ |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Decision Table Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-100"></a>

## TC-QA-100 — stockroom and sourced ledger stay readable on mobile/tablet/desktop with runtime screenshots

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-025, NFR-008 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | stock / stockroom and sourced ledger stay readable on mobile/tablet/desktop with runtime screenshots |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Stockroom và sourced ledger ở4 viewport |
| Test Steps | 1. Chạy đầy đủ pnpm test:stock; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở kho/journal<br>3. kiểm layout và ảnh |
| Test Data | Stockroom và sourced ledger ở4 viewport; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không overflow; dữ liệu nguồn đọc được trên desktop/tablet/mobile |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, End-to-End Testing |
| Evidence | [source](../../tests/stock-browser/stock.spec.ts) · pnpm test:stock · test-results/stock-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-101"></a>

## TC-QA-101 — real UI records collection and shop net separately with responsive evidence

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-012, FR-026, FR-028 |
| AC liên quan (supporting example) | AC-109 |
| Module / scenario | cod / real UI records collection and shop net separately with responsive evidence |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Nguồn COD collected gross và settled net/fee độc lập |
| Test Steps | 1. Chạy đầy đủ pnpm test:cod; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Ghi collection<br>3. đối soát<br>4. nhập settlement qua UI |
| Test Data | Nguồn COD collected gross và settled net/fee độc lập; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Tách gross/fee/net; không cộng gross+net hoặc coi giao là tiền về |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/cod-browser/cod.spec.ts) · pnpm test:cod · test-results/cod-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-102"></a>

## TC-QA-102 — sourced Delivered recognizes unpaid COD, then complete UI waits for actual settlement

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-014, FR-012, FR-026 |
| AC liên quan (supporting example) | AC-036 |
| Module / scenario | completion / sourced Delivered recognizes unpaid COD, then complete UI waits for actual settlement |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Delivered COD đã recognition nhưng chưa settled |
| Test Steps | 1. Chạy đầy đủ pnpm test:completion; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử complete trước đủ tiền<br>3. đối soát settlement rồi complete |
| Test Data | Delivered COD đã recognition nhưng chưa settled; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Unpaid vẫn recognition; T05 chỉ sau đủ nguồn net; không issue/thu lại |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/completion-browser/completion.spec.ts) · pnpm test:completion · test-results/completion-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-103"></a>

## TC-QA-103 — real own order UI shows sourced Delivered and COD outstanding on desktop and mobile

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-014, FR-012, FR-028 |
| AC liên quan (supporting example) | AC-046, AC-048 |
| Module / scenario | delivery / real own order UI shows sourced Delivered and COD outstanding on desktop and mobile |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Own order có carrier delivered source; COD chưa thu |
| Test Steps | 1. Chạy đầy đủ pnpm test:delivery; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Mở timeline và payment progress trên desktop/mobile |
| Test Data | Own order có carrier delivered source; COD chưa thu; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Hiện Delivered theo nguồn; COD outstanding riêng, chưa shop nhận tiền |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/delivery-browser/delivery.spec.ts) · pnpm test:delivery · test-results/delivery-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-104"></a>

## TC-QA-104 — real workspace records investigation and delegated conclusion, publishes only public result

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-032, FR-028 |
| AC liên quan (supporting example) | AC-064 |
| Module / scenario | disputes / real workspace records investigation and delegated conclusion, publishes only public result |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sales điều tra; Manager được delegate conclusion; evidence đúng case |
| Test Steps | 1. Chạy đầy đủ pnpm test:disputes; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Ghi investigation<br>3. xét conclusion<br>4. xem own view |
| Test Data | Sales điều tra; Manager được delegate conclusion; evidence đúng case; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Giữ claim/carrier; chỉ public result được công bố; không economic effects |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/disputes-browser/disputes.spec.ts) · pnpm test:disputes · test-results/disputes-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-105"></a>

## TC-QA-105 — actual responsive UI packs then sources T03 without COD collection

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-014, FR-025, FR-028 |
| AC liên quan (supporting example) | AC-079, AC-082 |
| Module / scenario | fulfillment / actual responsive UI packs then sources T03 without COD collection |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Assigned order Processing; packed lines; physical source |
| Test Steps | 1. Chạy đầy đủ pnpm test:fulfillment; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đóng gói rồi ghi bàn giao nguồn T03 qua UI |
| Test Data | Assigned order Processing; packed lines; physical source; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Issue Q/R đúng một lần; Shipping; không coi là đã thu COD |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/fulfillment-browser/fulfillment.spec.ts) · pnpm test:fulfillment · test-results/fulfillment-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-106"></a>

## TC-QA-106 — handoff changes both links and immediately revokes former Sales scope

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-007, FR-004 |
| AC liên quan (supporting example) | AC-070 |
| Module / scenario | orders / handoff changes both links and immediately revokes former Sales scope |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Request/order cùng assigned SalesA; receiverSalesB |
| Test Steps | 1. Chạy đầy đủ pnpm test:orders; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thực hiện handoff<br>3. đọc lại hai link bằng A và B |
| Test Data | Request/order cùng assigned SalesA; receiverSalesB; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Assignment hai phía đồng bộ; A mất scope ngay, lịch sử vẫn giữ |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/orders-browser/orders.spec.ts) · pnpm test:orders · test-results/orders-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-107"></a>

## TC-QA-107 — same-key replay and concurrent keys cannot append duplicate T01/T02 or issue stock/money

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-014, NFR-004, NFR-005 |
| AC liên quan (supporting example) | AC-073 |
| Module / scenario | orders / same-key replay and concurrent keys cannot append duplicate T01/T02 or issue stock/money |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Cùng order/version; T01/T02 keys lặp hoặc cạnh tranh |
| Test Steps | 1. Chạy đầy đủ pnpm test:orders; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Replay và gửi đồng thời các key<br>3. kiểm events/kho/tiền |
| Test Data | Cùng order/version; T01/T02 keys lặp hoặc cạnh tranh; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không nhân T01/T02; stage command chưa issue hoặc capture |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, Decision Table Testing |
| Evidence | [source](../../tests/orders-browser/orders.spec.ts) · pnpm test:orders · test-results/orders-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-108"></a>

## TC-QA-108 — online unknown blocks T01; same late intent recovery enables it only after posting

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-013, FR-014 |
| AC liên quan (supporting example) | AC-074 |
| Module / scenario | orders / online unknown blocks T01; same late intent recovery enables it only after posting |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Online payment unknown; late source cùng original intent |
| Test Steps | 1. Chạy đầy đủ pnpm test:orders; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Thử confirm<br>3. bổ sung source/posting rồi confirm |
| Test Data | Online payment unknown; late source cùng original intent; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Unknown chặn T01; chỉ sau actual posting mới xử lý được |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [source](../../tests/orders-browser/orders.spec.ts) · pnpm test:orders · test-results/orders-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-109"></a>

## TC-QA-109 — UI chooses receiver, confirms and accepts preparation with truthful owner timeline

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-007, FR-014 |
| AC liên quan (supporting example) | AC-073 |
| Module / scenario | orders / UI chooses receiver, confirms and accepts preparation with truthful owner timeline |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Manager phân công; assigned Sales; owner view |
| Test Steps | 1. Chạy đầy đủ pnpm test:orders; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Chọn receiver<br>3. confirm và process<br>4. xem timeline khách |
| Test Data | Manager phân công; assigned Sales; owner view; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đúng actor và state; owner biết đang xử lý, không báo giao hoặc paid giả |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing, End-to-End Testing |
| Evidence | [source](../../tests/orders-browser/orders.spec.ts) · pnpm test:orders · test-results/orders-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-110"></a>

## TC-QA-110 — Nam and Nu select the matching collection without changing featured products or hero portraits

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-002, NFR-008 |
| AC liên quan (supporting example) | AC-016 |
| Module / scenario | showcase / Nam and Nu select the matching collection without changing featured products or hero portraits |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Danh mục Nam/Nữ; featured/hero hiện hành |
| Test Steps | 1. Chạy đầy đủ pnpm test:showcase; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Chọn Nam/Nữ<br>3. kiểm cards và href ảnh/nổi bật trước/sau |
| Test Data | Danh mục Nam/Nữ; featured/hero hiện hành; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Gợi ý đúng collection; không suy giới tính hồ sơ; hero/featured giữ nguyên |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Responsive / keyboard inspection, Positive Testing |
| Evidence | [source](../../tests/showcase-browser/showcase.spec.ts) · pnpm test:showcase · test-results/showcase-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-111"></a>

## TC-QA-111 — ten original costumes are connected onesies with real variants and shared collection membership

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-002, FR-001 |
| AC liên quan (supporting example) | AC-019 |
| Module / scenario | showcase / ten original costumes are connected onesies with real variants and shared collection membership |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; 10 bộ liền thân unisex; variants và media có nguồn |
| Test Steps | 1. Chạy đầy đủ pnpm test:showcase; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Lọc novelty<br>3. mở chi tiết và kiểm cả mobile/desktop |
| Test Data | 10 bộ liền thân unisex; variants và media có nguồn; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đủ10 bộ nối áo xuống quần;4SKU/mẫu; category membership đúng |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Positive Testing, Responsive / keyboard inspection |
| Evidence | [source](../../tests/showcase-browser/showcase.spec.ts) · pnpm test:showcase · test-results/showcase-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-112"></a>

## TC-QA-112 — all five staff and a generated customer can sign in while report rights stay separate

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-029, FR-030, FR-027 |
| AC liên quan (supporting example) | AC-116 |
| Module / scenario | showcase / all five staff and a generated customer can sign in while report rights stay separate |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; 5staff và1Customer trong showcase riêng |
| Test Steps | 1. Chạy đầy đủ pnpm test:showcase; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đăng nhập từng account<br>3. gọi report |
| Test Data | 5staff và1Customer trong showcase riêng; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đăng nhập được; chỉ Manager có report permission, không mở rộng role khác |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Role-based Access Testing |
| Evidence | [source](../../tests/showcase-browser/showcase.spec.ts) · pnpm test:showcase · test-results/showcase-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-113"></a>

## TC-QA-113 — an unexpired quote cannot commit a coupon that expired after the preview

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-006, FR-017, FR-018 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | checkout / an unexpired quote cannot commit a coupon that expired after the preview |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote còn hạn5 phút; coupon đổi effectiveTo thành quá khứ sau preview |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Submit quote cũ với consent<br>3. đọc snapshot toàn bộ collections trước/sau |
| Test Data | Quote còn hạn5 phút; coupon đổi effectiveTo thành quá khứ sau preview; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | HTTP409 COUPON_CHANGED; không order/R/usage/payment hoặc consume quote |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, State Transition Testing |
| Evidence | [source](../../tests/integration/checkout.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-114"></a>

## TC-QA-114 — catalogue repricing after checkout preserves the consented order while a new buyer sees the new price

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-006, FR-017 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | checkout / catalogue repricing after checkout preserves the consented order while a new buyer sees the new price |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Đơn đã chốt; currentPriceVnd tăng100000VND trong DB test |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đọc lại own order và raw revisions<br>3. buyer mới tạo quote |
| Test Data | Đơn đã chốt; currentPriceVnd tăng100000VND trong DB test; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Đơn/snapshot/tổng cũ giữ nguyên; quote mới tăng100000VND đúng nguồn |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | State Transition Testing |
| Evidence | [source](../../tests/integration/checkout.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-115"></a>

## TC-QA-115 — distinguishes expired/not-yet-active offers from missing time evidence and uses only the eligible threshold basis

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-017 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / distinguishes expired/not-yet-active offers from missing time evidence and uses only the eligible threshold basis |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Offer expired/not-yet-active/thiếu effectiveFrom; minimum500000 chỉ selected SKU |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Đổi từng nguồn thời hạn<br>3. quote<br>4. đặt ngưỡng theo eligible basis |
| Test Data | Offer expired/not-yet-active/thiếu effectiveFrom; minimum500000 chỉ selected SKU; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Expired và chưa hiệu lực rejected; thiếu thời gian409; không lấy dòng ngoài điều kiện bù minimum |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Decision Table Testing |
| Evidence | [source](../../tests/integration/cart.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-116"></a>

## TC-QA-116 — reads exhausted total/per-customer holds, including pending-review usage, without consuming or restoring a slot

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-018 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / reads exhausted total/per-customer holds, including pending-review usage, without consuming or restoring a slot |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; SIM-QUOTA total1/perCustomer1; usage pending_review holdsQuota=true |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Quote khi hết tổng<br>3. tăng tổng nhưng giữ per-customer<br>4. sau fixture restored thì quote |
| Test Data | SIM-QUOTA total1/perCustomer1; usage pending_review holdsQuota=true; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Reject cả hai giới hạn; quote không chiếm/trả lượt; restored đủ căn cứ mới eligible |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Decision Table Testing |
| Evidence | [source](../../tests/integration/cart.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-117"></a>

## TC-QA-117 — uses only eligible lines for threshold/allocation and refuses unknown policy and quota evidence

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-017, FR-018 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / uses only eligible lines for threshold/allocation and refuses unknown policy and quota evidence |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Một SKU eligible và một ineligible; cap hoặc counter thiếu coverage |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Quote selected_skus<br>3. bỏ cap<br>4. làm counter không khớp usage |
| Test Data | Một SKU eligible và một ineligible; cap hoặc counter thiếu coverage; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Phân bổ40000/0 cho đúng dòng; unknown rule/counter chặn409 thay suy0 |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Decision Table Testing, Negative Testing |
| Evidence | [source](../../tests/integration/cart.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-118"></a>

## TC-QA-118 — keeps product discount separate and rejects coupon stacking and unknown compatibility

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-017, FR-041 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / keeps product discount separate and rejects coupon stacking and unknown compatibility |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Product discount40000; coupon cùng đơn; compatibility forbidden/unknown |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Quote khi hai loại giảm cùng tồn tại<br>3. chuyển compatibility thành unknown |
| Test Data | Product discount40000; coupon cùng đơn; compatibility forbidden/unknown; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Product discount riêng; coupon incompatible; total419000; unknown409 |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Decision Table Testing, Negative Testing |
| Evidence | [source](../../tests/integration/cart.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-119"></a>

## TC-QA-119 — rounds half up using integer arithmetic, then caps and clamps

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-017, NFR-007 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / rounds half up using integer arithmetic, then caps and clamps |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Rate1000bps; cap40000; fixed100 trên basis20; tiền vượt trần |
| Test Steps | 1. Chạy đầy đủ pnpm test; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tính giảm cho basis500000/5/20<br>3. kiểm thiếu cap và tràn MoneyVND |
| Test Data | Rate1000bps; cap40000; fixed100 trên basis20; tiền vượt trần; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Kết quả40000/1/20; thiếu cap hoặc vượt giới hạn phải reject |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis |
| Evidence | [source](../../tests/unit/cart.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-120"></a>

## TC-QA-120 — the seven-day change-of-mind window uses the sourced delivery and records a refusal without erasing the case

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-020, FR-028 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | order-work / the seven-day change-of-mind window uses the sourced delivery and records a refusal without erasing the case |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Sourced delivery đã8ngày; policy change-of-mind7ngày |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Gửi request<br>3. nhận kiểm hàng<br>4. thử eligible rồi quyết định ineligible |
| Test Data | Sourced delivery đã8ngày; policy change-of-mind7ngày; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không eligible quá hạn; case rejected vẫn lưu; order giữ Delivered |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, State Transition Testing |
| Evidence | [source](../../tests/integration/order-work.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-121"></a>

## TC-QA-121 — reconciles gross/net without subtracting refund money or carrier fees

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, FR-026 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | reporting / reconciles gross/net without subtracting refund money or carrier fees |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Canonical reporting-fixtures; recognition và commercial reductions trong kỳ |
| Test Steps | 1. Chạy đầy đủ pnpm test; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tính RPT01 và RPT02 trên cùng grain |
| Test Data | Canonical reporting-fixtures; recognition và commercial reductions trong kỳ; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Gross850000; net605000; không trừ refund hoặc carrier fee lần hai |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Decision Table Testing |
| Evidence | [source](../../tests/unit/reporting.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-122"></a>

## TC-QA-122 — uses created cohort for cancellations and delivered cohort for eligible returns

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | reporting / uses created cohort for cancellations and delivered cohort for eligible returns |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; 4 đơn tạo;1hủy;3đơn giao;1return eligible trong fixture |
| Test Steps | 1. Chạy đầy đủ pnpm test; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tính count, cancellation và return ratios |
| Test Data | 4 đơn tạo;1hủy;3đơn giao;1return eligible trong fixture; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Count4; hủy1/4 theo created cohort; trả1/3 theo delivered cohort |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Decision Table Testing |
| Evidence | [source](../../tests/unit/reporting.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-123"></a>

## TC-QA-123 — excludes sources observed after asOf and keeps window end exclusive

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, FR-028 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | reporting / excludes sources observed after asOf and keeps window end exclusive |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Kỳ [start,end); source recordedAt sau asOf |
| Test Steps | 1. Chạy đầy đủ pnpm test; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Tính gross với end ngày2<br>3. đổi recordedAt của sales sang ngày9 |
| Test Data | Kỳ [start,end); source recordedAt sau asOf; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | End exclusive giữ400000; nguồn biết muộn bị loại khỏi asOf cũ |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis |
| Evidence | [source](../../tests/unit/reporting.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-124"></a>

## TC-QA-124 — rolls back the whole multi-SKU transaction when the second reservation fails

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-006, FR-010, FR-018, NFR-003 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | checkout / rolls back the whole multi-SKU transaction when the second reservation fails |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Quote2SKU + coupon; fault tại insert reservation thứ2 |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Snapshot collections<br>3. submit với fault injection<br>4. đối chiếu sau lỗi |
| Test Data | Quote2SKU + coupon; fault tại insert reservation thứ2; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Rollback toàn bộ order/request/holds/quota/cart; không partial commit |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, Decision Table Testing |
| Evidence | [source](../../tests/integration/checkout.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-125"></a>

## TC-QA-125 — two approved refunds race against the live C-Rf-P and entitlement budget

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-022, NFR-005 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | order-work / two approved refunds race against the live C-Rf-P and entitlement budget |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Hai đề nghị đã approved; mỗi đề nghị2/3 khoản đã thu |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Execute hai refund đồng thời trên live budget |
| Test Data | Hai đề nghị đã approved; mỗi đề nghị2/3 khoản đã thu; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Chỉ một execute thắng; P bằng đúng2/3 C; không vượt entitlement |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Decision Table Testing |
| Evidence | [source](../../tests/integration/order-work.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-126"></a>

## TC-QA-126 — matches the real Manager report consumer for the full period and preserves incomplete coverage

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027, FR-028, TR-001 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | demo-data / matches the real Manager report consumer for the full period and preserves incomplete coverage |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; DB300đơn;24Cancelled;12Returned/refund; Manager/Customer |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. So RPT01/02/03/04 thực với totals độc lập<br>3. gọi thiếu coverage và sai role |
| Test Data | DB300đơn;24Cancelled;12Returned/refund; Manager/Customer; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Gross/net/count/hủy khớp; return/history vẫn incomplete; Customer403 |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | End-to-End Testing, Decision Table Testing |
| Evidence | [source](../../tests/integration/demo-data.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-127"></a>

## TC-QA-127 — blocks empty, unknown stock and insufficient stock quotes while retaining the editable cart

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-008, FR-003, FR-010 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | cart / blocks empty, unknown stock and insufficient stock quotes while retaining the editable cart |
| Preconditions | Node/pnpm ghim; Mongo replica set local; chạy đầy đủ suite với owned generated DB và setup/teardown, không dùng DB demo của người dùng.; Giỏ rỗng; stock unknown; lượng yêu cầu vượt A |
| Test Steps | 1. Chạy đầy đủ pnpm test:integration; test có thể dùng trạng thái từ các ca trước trong cùng suite.<br>2. Yêu cầu quote từng trường hợp<br>3. đọc draft sau reject |
| Test Data | Giỏ rỗng; stock unknown; lượng yêu cầu vượt A; fixture/payload cụ thể nằm trong test và setup đã được source-hash kiểm cùng đợt chạy. |
| Expected Result | Không quote thành công giả; không giữ hàng; draft còn nguyên để sửa |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Negative Testing |
| Evidence | [source](../../tests/integration/cart.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-128"></a>

## TC-QA-128 — Đổi sang size đã hết hàng bằng native exchange

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-021 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | deferred-scope / Đổi sang size đã hết hàng bằng native exchange |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | Core chưa có native exchange reserve/replacement/delta flow; ví dụ Phase10 là return/refund và mua riêng. |
| Status | Blocked |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · Core chưa có native exchange reserve/replacement/delta flow; ví dụ Phase10 là return/refund và mua riêng. |

<a id="tc-qa-129"></a>

## TC-QA-129 — POS và web tranh SKU cuối bằng cùng nguồn

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-011 |
| AC liên quan (supporting example) | AC-112, AC-113, AC-114 |
| Module / scenario | deferred-scope / POS và web tranh SKU cuối bằng cùng nguồn |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | POS workflow/endpoints chưa triển khai; không dùng web-vs-web race thay cho POS-vs-web. |
| Status | Blocked |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../NEXT_STEPS.md) · POS workflow/endpoints chưa triển khai; không dùng web-vs-web race thay cho POS-vs-web. |

<a id="tc-qa-130"></a>

## TC-QA-130 — Sửa đơn nhiều revision và đồng bộ tồn/giá sau consent

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-016 |
| AC liên quan (supporting example) | AC-076, AC-077, AC-078 |
| Module / scenario | deferred-scope / Sửa đơn nhiều revision và đồng bộ tồn/giá sau consent |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | Amendments nhiều phiên bản chưa có producer đầy đủ; handoff không chứng minh amendment. |
| Status | Blocked |
| Priority / Severity | P1 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../NEXT_STEPS.md) · Amendments nhiều phiên bản chưa có producer đầy đủ; handoff không chứng minh amendment. |

<a id="tc-qa-131"></a>

## TC-QA-131 — Khách viết và quản trị kiểm duyệt đánh giá đã mua

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-038 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | deferred-scope / Khách viết và quản trị kiểm duyệt đánh giá đã mua |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | Phase10 chỉ review fixture có purchase proof; core review API/moderation chưa triển khai. |
| Status | Blocked |
| Priority / Severity | P2 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · Phase10 chỉ review fixture có purchase proof; core review API/moderation chưa triển khai. |

<a id="tc-qa-132"></a>

## TC-QA-132 — Đơn mua và incoming theo từng đợt nhận

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-035 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | deferred-scope / Đơn mua và incoming theo từng đợt nhận |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | Supplier/purchase order đầy đủ và lịch sử incoming chưa có. |
| Status | Blocked |
| Priority / Severity | P2 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../NEXT_STEPS.md) · Supplier/purchase order đầy đủ và lịch sử incoming chưa có. |

<a id="tc-qa-133"></a>

## TC-QA-133 — Đạt ngưỡng response dưới tải đã định nghĩa

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-010 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | deferred-scope / Đạt ngưỡng response dưới tải đã định nghĩa |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | Chưa có benchmark workload/config/targets được thực thi; test phân trang và render không là load test. |
| Status | Blocked |
| Priority / Severity | P2 / — |
| Techniques | Non-functional verification |
| Evidence | [scope](../../docs/04-requirements-specification/RTM.md) · Chưa có benchmark workload/config/targets được thực thi; test phân trang và render không là load test. |

<a id="tc-qa-134"></a>

## TC-QA-134 — Backup/restore drill300đơn trên replica set riêng; đo recovery point và thời gian, không production SLA

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-011 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | deferred-scope / Backup/restore drill300đơn trên replica set riêng; đo recovery point và thời gian, không production SLA |
| Preconditions | Full300-order owned fixture Passed; writers quiesced; isolated rs_recovery do verify:release tạo; MongoDB Database Tools và private backup directory; không user/demo DB writes |
| Test Steps | 1. Snapshot/fingerprint24collections; quiesced mongodump<br>2. mongorestore vào fresh namespace trên rs_recovery<br>3. So BSON/validators/indexes,300orders/638balances/12refunds; live Manager reports; đo thời gian/tuổi backup |
| Test Data | 300orders/6months; same schema, Mongo8; isolated recovery replica set |
| Expected Result | Full24collection fingerprint bằng nguồn và nguồn không đổi; RPT01/02/03 restored report đúng; timings thật trong recovery-drill.json; Đo drill đạt target mô phỏng24h/60phút, không coi là production RPO/RTO SLA hoặc full infrastructure/asset disaster recovery |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P2 / — |
| Techniques | Non-functional verification |
| Evidence | [source](../../tests/integration/demo-data.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-135"></a>

## TC-QA-135 — Wishlist persistence theo ownership

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-034 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | deferred-scope / Wishlist persistence theo ownership |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | Chưa có chức năng wishlist và hợp đồng đầy đủ trong scope hiện hành. |
| Status | Blocked |
| Priority / Severity | P2 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../docs/04-requirements-specification/RTM.md) · Chưa có chức năng wishlist và hợp đồng đầy đủ trong scope hiện hành. |

<a id="tc-qa-136"></a>

## TC-QA-136 — Quản trị vòng đời promotion qua UI có audit và quyền

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-019 |
| AC liên quan (supporting example) | AC-106, AC-107, AC-108 |
| Module / scenario | deferred-scope / Quản trị vòng đời promotion qua UI có audit và quyền |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | 10 promotion seed không chứng minh chức năng CRUD/approval promotion UI đầy đủ. |
| Status | Blocked |
| Priority / Severity | P2 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../docs/04-requirements-specification/RTM.md) · 10 promotion seed không chứng minh chức năng CRUD/approval promotion UI đầy đủ. |

<a id="tc-qa-137"></a>

## TC-QA-137 — Chốt tỷ lệ trả/khách quay lại/incoming đầy đủ lịch sử

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-027 |
| AC liên quan (supporting example) | AC-117 |
| Module / scenario | deferred-scope / Chốt tỷ lệ trả/khách quay lại/incoming đầy đủ lịch sử |
| Preconditions | Cần có producer, contract và dữ liệu nguồn của chức năng này trước khi chạy. |
| Test Steps | 1. Rà nguồn scope và implementation hiện hành.<br>2. Khi producer được triển khai, thiết kế fixture và thực thi tình huống theo requirement gốc; hiện chưa thực hiện thao tác giả. |
| Test Data | Not provisioned: thiếu producer/fixture đủ authority cho phép đo này. |
| Expected Result | Kết quả phải đáp ứng requirement; hiện không đủ cơ sở thực thi để xác nhận. |
| Actual Result | RPT05/08/09 giữ incomplete do native exchange/identity/incoming history thiếu; không gọi null đúng là KPI full đã đạt. |
| Status | Blocked |
| Priority / Severity | P2 / — |
| Techniques | Negative Testing, State Transition Testing |
| Evidence | [scope](../../docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · RPT05/08/09 giữ incomplete do native exchange/identity/incoming history thiếu; không gọi null đúng là KPI full đã đạt. |

<a id="tc-qa-138"></a>

## TC-QA-138 — CR-001: chọn địa chỉ tường minh và sửa bản sao cho lần mua

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-009 |
| AC liên quan (supporting example) | AC-028 |
| Module / scenario | Change management / saved delivery address / CR-001: chọn địa chỉ tường minh và sửa bản sao cho lần mua |
| Preconditions | DB test sinh mới có ownership; Customer fixture hoặc Guest theo test; sổ địa chỉ mô phỏng; Chạy đầy đủ browser suite để cài nguồn kho/policy đúng |
| Test Steps | 1. Customer lưu hai địa chỉ rồi mở giao hàng và tải sổ<br>2. Kiểm tra chưa tự chọn địa chỉ mặc định; chọn A rồi sửa địa chỉ<br>3. Xem báo giá; đối chiếu payload, profile trước/sau và bốn viewport |
| Test Data | A có email; địa chỉ sửa riêng;320/390/768/1440 |
| Expected Result | Không tự dùng địa chỉ mặc định; bản sao cho phép sửa; Quote chỉ nhận recipient name/phone/email=null và addressText; không addressKey/profile reference; Profile không đổi; không tràn trang tại320/390/768/1440 |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive / Negative Testing, State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-139"></a>

## TC-QA-139 — CR-001: thay địa chỉ phải báo giá và đồng ý lại

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009 |
| AC liên quan (supporting example) | AC-030 |
| Module / scenario | Change management / saved delivery address / CR-001: thay địa chỉ phải báo giá và đồng ý lại |
| Preconditions | DB test sinh mới có ownership; Customer fixture hoặc Guest theo test; sổ địa chỉ mô phỏng; Chạy đầy đủ browser suite để cài nguồn kho/policy đúng |
| Test Steps | 1. Chọn A, báo giá và tick consent<br>2. Chọn B thiếu phone, thử báo giá, bổ sung phone và báo giá lại<br>3. Chuyển pickup rồi delivery |
| Test Data | A đủ phone; B phone=null; pickup/delivery |
| Expected Result | Bỏ quote/consent cũ, chưa gửi quote nếu thiếu phone; Quote mới chưa được consent; pickup không có địa chỉ; Chuyển về delivery không khôi phục PII đã bỏ |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive / Negative Testing, State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-140"></a>

## TC-QA-140 — CR-001: sổ rỗng, lỗi mạng và tải lại

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-009 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Change management / saved delivery address / CR-001: sổ rỗng, lỗi mạng và tải lại |
| Preconditions | DB test sinh mới có ownership; Customer fixture hoặc Guest theo test; sổ địa chỉ mô phỏng; Chạy đầy đủ browser suite để cài nguồn kho/policy đúng |
| Test Steps | 1. Tải sổ rỗng, thêm hai địa chỉ qua own API và tải lại<br>2. Chọn A rồi chặn request profile bằng lỗi mạng<br>3. Kiểm lựa chọn cũ bị bỏ, sửa bản sao nhập tay và báo giá<br>4. Khôi phục mạng, xóa sổ và tải lại |
| Test Data | Sổ0/2/0 địa chỉ; connectionfailed |
| Expected Result | Sổ rỗng có thông báo và đường nhập tay; Lỗi mạng không giữ danh sách có thể chọn cũ; bản sao người mua vẫn sửa được; Quote nhập tay thành công; tải lại phản ánh sổ đã xóa |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive / Negative Testing, State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-141"></a>

## TC-QA-141 — CR-001: hết quyền phiên hiện hành sau khi tải sổ

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-009, FR-029 |
| AC liên quan (supporting example) | AC-029 |
| Module / scenario | Change management / saved delivery address / CR-001: hết quyền phiên hiện hành sau khi tải sổ |
| Preconditions | DB test sinh mới có ownership; Customer fixture hoặc Guest theo test; sổ địa chỉ mô phỏng; Chạy đầy đủ browser suite để cài nguồn kho/policy đúng |
| Test Steps | 1. Customer tải và chọn A<br>2. Kết thúc đúng phiên trên server, tải sổ lại<br>3. Thử quote từ form cũ |
| Test Data | Logout cùng session; old cart ID |
| Expected Result | Own profile bị từ chối, không còn saved choices; Quote cũ không được cấp lại bằng cookie/profile cache;401/404 và không kết quả quote |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive / Negative Testing, State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-142"></a>

## TC-QA-142 — CR-001: Guest nhập tay không đọc profile

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-009 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Change management / saved delivery address / CR-001: Guest nhập tay không đọc profile |
| Preconditions | DB test sinh mới có ownership; Customer fixture hoặc Guest theo test; sổ địa chỉ mô phỏng; Chạy đầy đủ browser suite để cài nguồn kho/policy đúng |
| Test Steps | 1. Guest chọn SKU và delivery<br>2. Kiểm không có nút sổ địa chỉ, nhập tay và báo giá |
| Test Data | Guest riêng; địa chỉ mô phỏng |
| Expected Result | Không request me/profile; báo giá nhập tay thành công |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive / Negative Testing, State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/cart-browser/cart.spec.ts) · pnpm test:cart · test-results/cart-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-143"></a>

## TC-QA-143 — CR-001: snapshot địa chỉ tách khỏi profile hiện hành

| Trường | Nội dung |
|---|---|
| Requirement ID | FR-005, FR-006, FR-009 |
| AC liên quan (supporting example) | AC-010, AC-028 |
| Module / scenario | Change management / saved delivery address / CR-001: snapshot địa chỉ tách khỏi profile hiện hành |
| Preconditions | DB test sinh mới có ownership; Customer fixture hoặc Guest theo test; sổ địa chỉ mô phỏng; Chạy đầy đủ browser suite để cài nguồn kho/policy đúng |
| Test Steps | 1. Customer lưu A, chọn A trong giao diện và báo giá COD<br>2. Đổi sổ thành B trước checkout rồi consent quote A<br>3. Lưu DTO/raw revision; đổi sổ thành C sau đặt đơn và reload |
| Test Data | A→B trước checkout→C sau checkout; own DTO và raw orderRevisions |
| Expected Result | Pending giữ địa chỉ A khách đã xác nhận, email không lấy từ sổ; Đổi sổ trước/sau không rewrite DTO/revision/địa chỉ lịch sử hoặc tạo đơn thứ hai |
| Actual Result | Single expected passing Playwright attempt |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Positive / Negative Testing, State Transition Testing, Role-based Access Testing |
| Evidence | [source](../../tests/checkout-browser/checkout.spec.ts) · pnpm test:checkout · test-results/checkout-e2e.json · [batch](evidence/execution.json) |

<a id="tc-qa-144"></a>

## TC-QA-144 — Runtime HTTPS configuration has no fabricated online acceptance

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-006, TR-005 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Runtime HTTPS configuration has no fabricated online acceptance |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | accepts runtime-only HTTPS configuration without claiming an online deployment |
| Expected Result | Configuration valid; externalDeploymentVerified=false |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/unit/deployment.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-145"></a>

## TC-QA-145 — Hosted origin boundaries

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-006, TR-005 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Hosted origin boundaries |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | rejects HTTP, path-bearing or credential-bearing origins before the server starts |
| Expected Result | HTTP/path/userinfo/trailing slash rejected |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/unit/deployment.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-146"></a>

## TC-QA-146 — Missing/public server secret guard

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-006, TR-005 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Missing/public server secret guard |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | rejects missing or placeholder secrets and accidentally public server credentials without echoing them |
| Expected Result | Invalid/missing secret rejected; diagnostics never echo test marker |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/unit/deployment.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-147"></a>

## TC-QA-147 — Startup setup/port/distinct-secret guard

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-006, TR-005 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Startup setup/port/distinct-secret guard |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | rejects demo setup, malformed ports and reused adapter credentials |
| Expected Result | Demo setup on hosting, invalid port, same adapter/session credential rejected |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/unit/deployment.test.ts) · pnpm check · test-results/qa-unit.json · [batch](evidence/execution.json) |

<a id="tc-qa-148"></a>

## TC-QA-148 — Native archive BSON/schema/index roundtrip

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-011 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Native archive BSON/schema/index roundtrip |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | backs up and restores real BSON, validators and indexes without reseeding or changing its source |
| Expected Result | 24collections restored; full fingerprint equal; source unchanged; not reseeding |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/integration/backup.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-149"></a>

## TC-QA-149 — Recovery rejects unsafe target or damaged archive

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-011 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Recovery rejects unsafe target or damaged archive |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | refuses non-quiesced dumps, corrupted archives and occupied or non-recovery targets before overwriting data |
| Expected Result | No overwrite; sentinel preserved, empty target unchanged on corrupted archive, unknown collection rejected |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/integration/backup.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |

<a id="tc-qa-150"></a>

## TC-QA-150 — Concurrent restore namespace claim

| Trường | Nội dung |
|---|---|
| Requirement ID | NFR-011 |
| AC liên quan (supporting example) | Chưa gán exact AC; không suy từ FR |
| Module / scenario | Deployment and recovery / Concurrent restore namespace claim |
| Preconditions | Owned test namespace/config; actual callback and fixtures as referenced; Full integration via verify:release for separate replica-set fixture |
| Test Steps | 1. Run bound test with given valid and invalid configurations or owned database fixtures<br>2. Observe actual result/effects against expected assertions |
| Test Data | allows one restore to claim a fresh namespace while a competing restore cannot append duplicates |
| Expected Result | Exactly one restore succeeds; correct fingerprint and count, no duplicate append |
| Actual Result | Assertions executed and passed |
| Status | Passed |
| Priority / Severity | P1 / — |
| Techniques | Boundary Value Analysis, Positive / Negative Testing |
| Evidence | [source](../../tests/integration/backup.test.ts) · pnpm test:integration · test-results/qa-integration.json · [batch](evidence/execution.json) |
