# Kiến trúc web core MODEVA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-098 |
| Phần / phiên bản | bước 06.01 / 0.1 |
| Ngày hồ sơ / trạng thái | 2026-12-20 / Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập**; chưa lập trình ứng dụng, chạy database, báo cáo thật hoặc deploy |

<a id="architecture-decision"></a>
## Quyết định và phạm vi

Theo gợi ý MongoDB và yêu cầu giữ đơn giản, ưu tiên giao diện đẹp/đủ nghiệp vụ, chọn **một ứng dụng Next.js + TypeScript, logic server Node.js, MongoDB qua driver Node.js chính thức**. Chia module trong cùng codebase; dự kiến demo trên Vercel và MongoDB Atlas. Đây là hướng thiết kế thay cho PostgreSQL/Prisma ở các snapshot trước, chưa cài package/chọn phiên bản hoặc tạo dịch vụ. Chưa cần NestJS riêng, microservices, Redis hay message broker.

Đầu vào: [MVP31 FR core](../04-requirements-specification/MVP_SCOPE.md), [SRS/15 NFR](../04-requirements-specification/SRS.md), [quyền6 role](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [dữ liệu logic](../04-requirements-specification/DATA_DICTIONARY.md), [38 rules và gap](../05-business-rules/BUSINESS_RULES_REVIEW.md). Giữ27 UC/40 stories/120 AC và yêu cầu toàn phạm vi; đơn giản hóa hạ tầng không có nghĩa bỏ luồng core. FR-021 đổi hàng đầy đủ, FR-033 media đầy đủ, wishlist/NCC/cảnh báo/dashboard/review/export/stacking ngoài core vẫn giữ backlog; FR-039 conditional chưa thành cam kết phát hành.

<a id="views"></a>
## Các góc nhìn và nguồn chỉnh sửa

| Góc nhìn | Xem | Ý nghĩa |
|---|---|---|
| System Context | [SVG](../../diagrams/architecture/core-context.svg) · [PNG](../../diagrams/architecture/core-context.png) · [Mermaid](../../diagrams/architecture/core-context.mmd) | Core projection CTX-001, một MODEVA/sáu nhóm ngoài/12 cổng |
| System Architecture | [SVG](../../diagrams/architecture/system-architecture.svg) · [PNG](../../diagrams/architecture/system-architecture.png) · [Mermaid](../../diagrams/architecture/system-architecture.mmd) | Browser → server boundary → use case → DAL/adapter; dữ liệu bền vững ở MongoDB |
| Component | [SVG](../../diagrams/architecture/components.svg) · [PNG](../../diagrams/architecture/components.png) · [Mermaid](../../diagrams/architecture/components.mmd) | Năm nhóm trách nhiệm nghiệp vụ và các thành phần dùng chung |
| Deployment dự kiến | [SVG](../../diagrams/architecture/deployment.svg) · [PNG](../../diagrams/architecture/deployment.png) · [Mermaid](../../diagrams/architecture/deployment.mmd) | Local/GitHub/Vercel/MongoDB và ranh giới cấu hình server |

Nguồn sửa của bốn hình: [core-design.json](../../diagrams/architecture/core-design.json). [CTX-001 Phase3](../../diagrams/architecture/context.svg) và [nguồn đầy đủ](../../diagrams/architecture/context-model.json) giữ nguyên; bản core không đổi release hoặc xóa thông tin full scope. Sáu nhóm ngoài = Customer, Sales/Ops, Warehouse, Management và hai mock; không phải sáu người. Sáu role ứng dụng vẫn Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Chủ shop/Admin cùng người không tạo reviewer độc lập; mock/System không phải role mới.

<a id="technology"></a>
## Công nghệ và trade-off

| Thành phần | Chọn cho core / giới hạn |
|---|---|
| Web/server | Next.js App Router + TypeScript; Route Handlers cho API dự kiến. Server entry point cùng dùng use case/policy, không đặt nghiệp vụ riêng trong từng màn hình. Chọn Node.js runtime để dùng driver MongoDB; Next.js có Node.js runtime mặc định, Edge có tập API giới hạn. [Nguồn Next.js](https://nextjs.org/docs/app/api-reference/edge) |
| UI khi tới phần thiết kế | Tailwind CSS + shadcn/ui là định hướng; storefront sáng/thoáng, size/màu rõ, checkout ngắn; khu vận hành tập trung việc cần làm, tách Admin. Chưa chọn phiên bản hoặc dựng màn hình. [Bàn giao UX core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff) |
| Database | MongoDB; ưu tiên nhúng snapshot dòng hàng/giá/địa chỉ trong đơn, tham chiếu SKU/tài khoản/nguồn phát sinh. Schema/collection/index/validation chi tiết thuộc bước 06.02. Không thêm ORM/ODM ở lựa chọn ban đầu; đổi sang Mongoose chỉ khi có lợi ích cụ thể được ghi nhận |
| Kết nối | Driver MongoDB Node.js có connection pool; dự kiến tái sử dụng MongoClient theo instance runtime, không tạo/đóng client mỗi request. Pool/tổng instance/giới hạn kết nối phải đo ở môi trường triển khai, không giả một pool chung toàn deployment. [Nguồn driver](https://www.mongodb.com/docs/drivers/node/current/connect/connection-options/connection-pools/) |
| Demo hosting | Vercel dự kiến cho Next.js, MongoDB Atlas đề xuất cho DB hỗ trợ transaction; kiểm account/region/kết nối/quota/chi phí trước deploy. Function không lưu dữ liệu nghiệp vụ bằng RAM hoặc file: `/tmp` chỉ là vùng tạm theo instance. [Nguồn Vercel](https://vercel.com/docs/functions/runtimes) |
| Asset/auth | Ban đầu asset demo tĩnh có nguồn/quyền sử dụng trong repo; không công khai ảnh bằng chứng hoặc PII. Upload sau này cần storage bền vững và quyền truy cập. Auth dùng thư viện được duy trì, tương thích stack sẽ chọn ở phần triển khai; không tự viết cơ chế mật mã |

Các trang chính thức trên được tra trong lượt bước 06.01, chỉ dùng để xác minh khả năng nền tảng; không chứng minh cấu hình MODEVA đã chạy. Phiên bản Next/Node/driver/MongoDB và thư viện auth phải khóa tương thích trước cài đặt. Chưa đăng ký dịch vụ hoặc hứa free tier/hiệu năng.

<a id="modules"></a>
## Trách nhiệm và ranh giới

| Module / tiến trình DFD | Nhận và trả | Trách nhiệm / không được tự quyết |
|---|---|---|
| 1. AccessCatalogue / 1.0 | Phiên/hồ sơ, truy vấn hàng, sản phẩm/giá/policy/ưu đãi/quyền | Cấp DTO đúng public/own/staff scope, lọc nội dung công bố; giữ quota/rule version để kiểm lúc commit. Cấp quyền kỹ thuật khác duyệt nghiệp vụ |
| 2. Orders / 2.0 | Giỏ/báo giá, đơn web/quầy/social, hủy/sửa/bàn giao/tra đơn | Coordinator kiểm quyền + phiên bản + ý định; gọi module kho/tiền trong cùng use case, lưu snapshot/đơn/kết quả. Nút bấm/quote không tự có hiệu lực tồn hoặc tiền |
| 3. InventoryReturns / 3.0 | Nhập/kiểm/giữ/nhả/xuất, yêu cầu trả và chứng từ kiểm | Dùng chung SKU/tồn giữa kênh; điều chỉnh theo nguồn, duyệt đúng thẩm quyền. Trả hàng khác hoàn tiền; nhận/kiểm đạt trước nhập bán được |
| 4. PaymentsFulfillment / 4.0 | Intent/kết quả mock, nguồn thu/COD/giao, yêu cầu xác minh | Lưu nguồn, chống replay, tách source-confirmed/local-posting, trả kết quả cho Orders; không lấy browser return hoặc Delivered làm đã thu |
| 5. ReportingAudit / 5.0 | Tiêu chí có scope, các bản ghi nguồn/định nghĩa | Đọc theo kỳ/as-of/coverage, audit theo quyền; không ghi lại ledger để làm số tổng khớp. Định nghĩa báo cáo có sẵn, chưa chạy query từ DB |

AccessPolicy, server validation, repository/transaction session, audit writer và log đã che field nhạy cảm là thành phần dùng chung. Mọi entry point đều kiểm role/capability, object/ownership/phân công, field, mốc và bản; ẩn nút ở UI chỉ giúp dễ dùng. Quyền conditional thiếu policy/authority/reviewer thì deny/chờ. Guest tra đơn phải có proof hợp lệ theo policy sẽ chốt; không dùng riêng số đơn/điện thoại làm bằng chứng sở hữu.

<a id="consistency"></a>
## Nhất quán vừa đủ cho nghiệp vụ

MongoDB ghi nguyên tử trên **một document**; nhiều document không tự thành một thao tác nguyên tử. Dự kiến nhúng dữ liệu gắn chặt với đơn để đọc dễ, dùng transaction khi đơn nhiều SKU liên quan tồn/quota/intent/audit. Deployment phải hỗ trợ multi-document transaction; standalone không đáp ứng phần này. [Atomicity](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/), [điều kiện transaction](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/).

1. **Báo giá:** đọc bản giá/policy/tồn để hiển thị; chưa giữ SKU/quota hoặc thu tiền. UI nói rõ tồn có thể đổi trước khi chốt.
2. **Cam kết:** server xác minh scope, intent ổn định/payload tương ứng, consent và phiên bản; kiểm lại giá/quota/tất cả SKU. Trong một transaction cục bộ, điều kiện ghi chống cạnh tranh bảo vệ các bản tồn/quota dùng chung; lưu đơn/snapshot/giữ hàng/quota/journal và ý định liên quan cùng nhau. Thiếu một SKU thì không giữ dở đơn. Không dùng mô hình đọc A rồi ghi tuyệt đối từ browser.
3. **Thu/giao/hoàn mock:** lưu intent trước, gọi adapter sau khi commit; ghi kết quả có nguồn và tác động nội bộ trong transaction phù hợp. Không gọi HTTP hoặc side effect ngoài DB trong callback transaction có thể retry. Mất ACK không gửi ý định mới: đọc lại intent/source và đối soát. Source-confirmed nhưng posting chưa rõ giữ nghĩa vụ/chặn trần, không coi thất bại để chạy hoàn lần hai.
4. **Tra lại:** cùng intent + cùng payload trả trạng thái đã biết; intent trùng payload khác bị từ chối. Unique key dự kiến cho intent trong scope và `(source,eventRef,eventType)`; khác ID nhưng cùng khoản gốc vẫn cần kiểm budget/trần/ngữ nghĩa. Chiến lược retry/commit-unknown cụ thể theo driver ở bước 06.02/triển khai, chưa có chứng minh race/idempotency Passed.

Không cần queue riêng ở core: trạng thái intent, receipt nguồn và việc chờ được lưu MongoDB; người vận hành có thể tra/đối soát/retry có quyền. Nếu cần xử lý tự động bền vững, chọn cơ chế dispatch/cron sau và có kiểm chứng; không dựa tác vụ trong RAM tiếp tục chạy sau response. Mục tiêu là tác động kinh tế không lặp với tham chiếu ổn định, không tuyên bố exactly-once giữa mọi hệ thống.

Các invariant tiếp tục theo nguồn: [SKU/tồn](../05-business-rules/INVENTORY_RULES.md), [8 trạng thái/12 cạnh](../05-business-rules/ORDER_STATE_RULES.md), [tiền/mock](../05-business-rules/PAYMENT_RULES.md), [mã/giá](../05-business-rules/PROMOTION_RULES.md), [hậu mãi](../05-business-rules/RETURN_REFUND_RULES.md), [báo cáo](../05-business-rules/REPORTING_METRICS.md). Cụ thể Q gồm R, A=Q−R; H/I không là Q; nhả trước xuất chỉ giảm R, không tăng Q. Bàn giao thực giảm Q/R một lần; hàng trả nhận/kiểm trước H→Q. Hủy và xuất phải chống tác động trái nhau, kể cả bàn giao chưa rõ. Delivered/COD collected/shop settled là các mốc khác nhau; trần hoàn C−Rf−P, không cộng trùng Rf/P hoặc tự hoàn khoản thu muộn sau hủy.

<a id="nfr"></a>
## Ràng buộc NFR vào thiết kế

| NFR nguồn | Đáp ứng dự kiến / bằng chứng còn cần |
|---|---|
| 001/006/007 | Policy server + DTO allowlist/validation + DB credential server-only + log đã che dữ liệu; cần test quyền theo scope, malformed input và rò field khi có app |
| 002/003/004/005/009 | Journal/intent/receipt bền vững, unique guard + transaction/conditional write + đối soát unknown; cần test nhiều tab/kênh, rollback, replay, conflict và lost ACK trên MongoDB thật |
| 008 | Giao diện responsive, keyboard/focus/label; trạng thái loading/empty/error/unknown, lỗi gắn field và giữ input; cần prototype/usability/accessibility review ở phần UX |
| 010 | Pagination/query projection/index theo đường đọc và hạn chế pool dự kiến; ngưỡng/tải định lượng **Blocked OQ-021**, không tự đặt SLA hoặc gọi đo Passed |
| 011 | Tách dev/demo, backup có quyền và restore thử dữ liệu/config/asset theo phạm vi; RPO/RTO/retention **Blocked OQ-022**, không coi Atlas mặc nhiên có backup đáp ứng |
| 012 | Unicode VN, tiền VNĐ số nguyên trong miền an toàn được kiểm ở server; không dùng floating point tính tỷ lệ tiền. Rounding/fees/timezone/cut-off cần policy/version, chưa tự chốt |
| 013/014 | Sau gate8 có hướng dẫn Windows, cấu hình mẫu không secret, migration/index/validation + seed giả lập; asset có credits/lifecycle. Local MongoDB phải hỗ trợ transaction, không dùng standalone rồi bỏ kiểm tính nhất quán |
| 015 | Report đọc bản ghi theo grain/definition/kỳ/as-of/coverage; thiếu nguồn khác 0; cần đối chiếu query với fixture khi được phép triển khai |

<a id="dfd"></a>
## DFD và giới hạn bàn giao

**DFD Level 0** là phân rã MODEVA thành năm tiến trình, khác System Context. **Level 1** chỉ mở 2.0 Đơn hàng thành 2.1 tiếp nhận/kiểm quyền, 2.2 xử lý/cam kết và 2.3 trả kết quả. Cổng ngoài và payload phải cân bằng, kể cả kho logic/tiến trình khác đi qua ranh giới 2.0. Luồng lỗi tiếp nhận được chuyển như kết quả từ chối; 2.2 không tác động dữ liệu nghiệp vụ khi quyền/input không hợp lệ.

| Bộ DFD | Hình / nguồn |
|---|---|
| Level 0, cổng ngoài | [SVG](../../diagrams/dfd/level0-external.svg) · [PNG](../../diagrams/dfd/level0-external.png) |
| Level 0, kho logic | [SVG](../../diagrams/dfd/level0-stores.svg) · [PNG](../../diagrams/dfd/level0-stores.png) |
| Level 0, giữa tiến trình | [SVG](../../diagrams/dfd/level0-internal.svg) · [PNG](../../diagrams/dfd/level0-internal.png) |
| Level 1 của 2.0 | [SVG](../../diagrams/dfd/level1-orders.svg) · [PNG](../../diagrams/dfd/level1-orders.png) |
| Nguồn và cân bằng | [JSON](../../diagrams/dfd/core-flows.json) · [từ điển/ma trận cổng](../../diagrams/dfd/README.md) |

Ba trang Level 0 là ba lớp nhìn bổ sung của cùng đồ thị:23 luồng ngoài phân hoạch12 cổng,7 luồng giữa tiến trình,21 luồng kho logic. Nguồn có5 tiến trình/5 kho/6 nhóm ngoài; ký hiệu được lặp theo ID để đọc rõ. Level 1 có3 tiến trình con,16 luồng qua15 cổng cha (S04 tách quyền và rule giá/SKU) và2 luồng nội bộ. Đây là cân bằng dữ liệu thiết kế, không mô phỏng transaction đang chạy.

Sinh/kiểm mọi view: `python -X utf8 scripts/design_diagrams.py --write` / `--check`. SVG/PNG vẽ trực tiếp từ nguồn JSON bằng renderer của repo; Mermaid là nguồn trao đổi được sinh cùng nội dung, chưa tuyên bố chạy Mermaid engine. Checker đối chiếu chiều/endpoint/phân hoạch payload/cổng cha-con, mọi luồng có mặt đúng một lần trên bộ view từng mức, XML SVG, độ rộng nhãn và source-view.

bước 06.01 chưa thiết kế collection/field/index hoàn chỉnh (bước 06.02) hoặc OpenAPI (phần API sau đó), chưa thay đổi UML theo mẫu người dùng. Use Case giữ boundary/actor; Activity mọi final/stop ở System; Sequence giữ1 actor+2 Boundary+1 Control+1 Entity. Không áp ký pháp BCE/swimlane cho DFD.

24 OQ (8 partial/16 Open/0 Closed) và15 nhánh RTM thiếu BRL trực tiếp/11 FR vẫn theo [review rules](../05-business-rules/BUSINESS_RULES_REVIEW.md#issues-and-actions); FR-004 cần refinement đúng nguồn trước code. Pending/Confirmed/Completed/Returned/POS, Guest identity/TTL/window/phí/rounding/authority/reviewer còn Proposed/conditional. Có thể tiếp tục thiết kế có đánh dấu khoảng trống; chưa baseline hoặc qua gate8. **App/UI/API/DB/report query/concurrency/permission/restore/UAT/deploy: Not Run.**
