# MODEVA — Fashion & Everyday

Phạm vi kiểm thử Prompt7, quyền truy cập và phần tài chính còn chờ được ghi trong [bàn giao website](docs/09-development/STOREFRONT_HANDOVER.md).

Đã thêm QR MoMo gốc của chủ cửa hàng, nội dung dễ sao chép và thông báo chuyển khoản một lần/đơn có audit. Đơn vẫn là thử nghiệm: không chuyển tiền thật. Phần xác nhận nhận tiền thật chưa triển khai; xem [hợp đồng và phần Prompt6 còn thiếu](docs/09-development/MOMO_TRANSFER_GUIDE.md).

![MODEVA logo](designs/brand/logo-selected.png)

[English](README.md) · [Tiếng Việt](README.vi.md) · [Documentation hub](docs/14-github-portfolio/README.md) · [Live website](https://modeva-demo.onrender.com)

<a id="overview"></a>

## Tổng quan dự án

Dự án thương mại thời trang và vận hành cửa hàng, nối phân tích nghiệp vụ với ứng dụng Next.js/MongoDB hoạt động thực tế. Có thể tra từ yêu cầu đến quy tắc, API, giao dịch và kiểm thử. Đây là dự án cá nhân với nghiên cứu và dữ liệu giao dịch mô phỏng, không phải kinh nghiệm làm việc cho khách hàng doanh nghiệp.

<a id="live"></a>

## Website online

[Mở MODEVA](https://modeva-demo.onrender.com). Render Docker + Atlas; chủ tài khoản đã cung cấp ảnh triển khai Live thành công. Đã sửa cấu hình origin và kiểm tra đăng ký/đăng nhập khách hàng online. Bổ sung thống kê tài khoản cho quản trị kỹ thuật; xem [phạm vi, kiểm chứng và giới hạn còn lại](docs/09-development/CUSTOMER_AUTH_GUIDE.md). Có thể bắt đầu bằng xem sản phẩm; không công bố tài khoản nhân viên hoặc tuyên bố đã tích hợp thanh toán thật.

Trang mua sắm và giỏ/checkout yêu cầu đăng nhập; đăng nhập xong trở lại trang nội bộ vừa chọn và giữ lựa chọn khi có thể. Xem [contract và giới hạn kiểm chứng](docs/09-development/GATED_SHOPPING_GUIDE.md).

Trang chủ hiển thị tối đa4 sản phẩm nổi bật và4 gợi ý theo lựa chọn Nam/Nữ, giữ nút xem toàn bộ. Lời văn khách hàng được làm gọn, vẫn công bố thanh toán thử nghiệm và chưa mở bán; xem [contract hiển thị và giới hạn kiểm chứng](docs/09-development/STOREFRONT_PRESENTATION_GUIDE.md).

Mục Thông tin & chính sách có7 bài công khai, giữ bản đã công bố và bổ sung điều kiện đổi size30 ngày chủ website đã duyệt khi chưa có publication. Nội dung mô tả đúng giới hạn mua hàng, thanh toán thử nghiệm và dữ liệu cá nhân; xem [contract](docs/09-development/STOREFRONT_INFORMATION_GUIDE.md) và [phạm vi tham khảo](docs/09-development/STOREFRONT_INFORMATION_SOURCES.md).

<a id="business-problem"></a>

Đăng ký mới kiểm email/mật khẩu theo quy tắc chủ website đã chốt, có xác nhận
và lỗi tiếng Việt tại trường; giữ khả năng đăng nhập tài khoản cũ. Xem
[contract hiện hành và giới hạn kiểm chứng](docs/09-development/AUTH_CREDENTIAL_POLICY.md).

## Bài toán nghiệp vụ

Tin nhắn và bảng tính thủ công dễ làm lệch biến thể sản phẩm, cam kết tồn, xử lý đơn và ghi nhận tiền. Bài toán là tránh cam kết mâu thuẫn và giải thích từng biến động hàng/tiền. Đây là [bài toán giả định có nguồn](docs/01-project-initiation/PROBLEM_STATEMENT.md), chưa phải tổn thất đo tại cửa hàng thật.

<a id="solution"></a>

## Giải pháp đề xuất

Catalogue theo SKU, checkout nguyên tử, công việc theo quyền và biến động kho/tiền có nguồn. Giao hàng, thu tiền, đối soát và hoàn tất đơn là những quyết định riêng; thiếu nguồn được giữ chưa xác định.

<a id="ba-role"></a>

## Vai trò phân tích nghiệp vụ

Vai trò BA trong dự án cá nhân: xác định phạm vi/stakeholder; mô hình AS-IS/TO-BE; viết BRD/SRS, rules, stories và acceptance criteria; nối thiết kế với test; phân tích thay đổi và ghi nhận thiếu sót. Có AI hỗ trợ viết tài liệu và triển khai. Không nhận đã phỏng vấn stakeholder độc lập hoặc được doanh nghiệp nghiệm thu.

<a id="scope"></a>

## Phạm vi dự án

Sáu vai trò; catalogue/tài khoản, kho/kiểm kê, giỏ/báo giá/checkout, xử lý đơn, phản ánh giao hàng, COD, hủy, trả/hoàn và mười định nghĩa báo cáo có nguồn. Thiết kế có112 API; triển khai99 cặp route-method nghiệp vụ và2health endpoint. Đổi hàng trực tiếp, kiểm duyệt đánh giá, POS và các thiếu sót được [ghi rõ](docs/13-deployment-handover/KNOWN_ISSUES.md).

<a id="approach"></a>

## Cách tiếp cận BA

Thu thập mô phỏng → nối vấn đề/mục tiêu → MoSCoW/MVP → luồng thay thế và bảng quyết định → hợp đồng dữ liệu/API/quyền → triển khai và kiểm thử phản ví dụ. [Ví dụ xuyên suốt](docs/14-github-portfolio/CASE_STUDY.md).

<a id="sdlc"></a>

## Quy trình SDLC

Khởi tạo → thu thập → phân tích quy trình → yêu cầu/rules → thiết kế hệ thống/UI → review gate → phát triển từng phần → dữ liệu demo → QA → quản lý thay đổi → triển khai/bàn giao → trình bày repository. [Kế hoạch](PROJECT_PLAN.md) · [tiến độ](PROGRESS.md).

<a id="stakeholders"></a>

## Các bên liên quan

Customer/Guest chọn và mua; Sales xử lý đơn được giao; Warehouse kiểm soát hàng thực; Store Manager phê duyệt có điều kiện và xem báo cáo; Admin quản trị kỹ thuật. Xem [phân tích stakeholder](docs/01-project-initiation/STAKEHOLDER_ANALYSIS.md) và [ma trận quyền](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md).

<a id="requirements"></a>

## Yêu cầu nghiệp vụ chính

Định danh size/màu theo SKU; kiểm tồn khả dụng Q−R trước cam kết; giữ snapshot giá/địa chỉ đã chốt; tách vai trò/mục đích/phân công; đối soát COD gross/phí/net; truy nguyên báo cáo theo nguồn và mốc chốt. [BRD](docs/04-requirements-specification/BRD.md) · [SRS](docs/04-requirements-specification/SRS.md).

<a id="as-is-to-be"></a>

## Xem AS-IS & TO-BE

AS-IS: nhân viên tổng hợp lựa chọn của khách thủ công. TO-BE: khách lưu giỏ và xem báo giá trước checkout nguyên tử. Báo giá chưa giữ hàng. [Phân tích quy trình](docs/03-business-process-analysis/processes/PROC-003.md).

<a id="bpmn"></a>

## Xem BPMN

[BPMN AS-IS chỉnh sửa được](diagrams/bpmn/PROC-003/as-is.bpmn) · [BPMN TO-BE chỉnh sửa được](diagrams/bpmn/PROC-003/to-be.bpmn) · [danh mục quy trình](docs/03-business-process-analysis/PROCESS_REGISTER.md).

<details><summary>AS-IS / TO-BE</summary>


![AS-IS process](diagrams/bpmn/PROC-003/as-is.svg)

![TO-BE process](diagrams/bpmn/PROC-003/to-be.svg)


</details>

<a id="use-cases"></a>

## Sơ đồ Use Case

[UML chỉnh sửa được](diagrams/uml/use-cases.puml) · [đặc tả use case](docs/04-requirements-specification/use-cases.json).

<details><summary>Use cases</summary>


![Use case design](diagrams/uml/use-cases.svg)


</details>

<a id="erd"></a>

## Xem ERD

ERD là góc nhìn khái niệm; MongoDB dùng [model chuẩn24collections](docs/06-system-design/mongo-data-model.json), không phải foreign key SQL. [Sơ đồ chỉnh sửa được](diagrams/erd/database-overview.mmd).

<details><summary>Data model</summary>


![Database design](diagrams/erd/database-overview.svg)


</details>

<a id="ui-ux"></a>

## Xem UI/UX

Nhận diện trắng/xanh, giữ màu quần áo, lựa chọn bộ sưu tập responsive. [Wireframes](designs/wireframes/customer-purchase/README.md) · [nguồn prototype tương tác](designs/prototypes/README.md) · [ảnh tham chiếu đã chọn](designs/brand/interface-selected.png).

<a id="website-screenshots"></a>

## Ảnh website

Ảnh chạy HTTPS container thực, dữ liệu mô phỏng; không phải mockup hoặc ảnh chụp website online. [Mobile](docs/09-development/evidence/phase13/container-home-390.png) · [bộ sưu tập](docs/09-development/evidence/phase13/showcase/women-1440.png).

<details open><summary>Storefront / Trang chủ</summary>


![Actual MODEVA runtime](docs/09-development/evidence/phase13/container-home-1440.png)


</details>

<a id="dashboard"></a>

## Ảnh báo cáo vận hành

Báo cáo Manager chạy thực trên300đơn mô phỏng, có truy nguyên nguồn. Đây là kết quả fixture, không phải doanh thu kinh doanh hoặc pilot thực.

<details><summary>Manager report / Báo cáo</summary>


![Manager report runtime](docs/09-development/evidence/phase13/demo/report-1440.png)


</details>

<a id="features"></a>

## Chức năng tiêu biểu

Giữ tồn và tạo đơn nguyên tử; phục hồi lần gửi mất phản hồi; đơn/phản ánh/COD/hoàn tiền theo nguồn; chọn địa chỉ sở hữu cho từng lần mua; báo cáo công khai phần thiếu coverage. [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

<a id="stack"></a>

## Công nghệ

Next.js App Router, React, TypeScript, MongoDB replica set/native driver, Argon2, iron-session, Vitest, Playwright, Docker, GitHub Actions, Render và Atlas. Phiên bản ghim tại [package.json](package.json) và [lockfile](pnpm-lock.yaml).

<a id="documentation"></a>

## Mục lục tài liệu

Mở trực tiếp tài liệu; [bản đồ repository](docs/14-github-portfolio/REPOSITORY_MAP.md) giải thích cấu trúc đang dùng.

[BRD](docs/04-requirements-specification/BRD.md) | [SRS](docs/04-requirements-specification/SRS.md) | [BPMN](docs/03-business-process-analysis/PROCESS_REGISTER.md) | [Use Cases](docs/04-requirements-specification/use-cases.json) | [User Stories](docs/04-requirements-specification/web-core-stories.json) | [Business Rules](docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md) | [RTM](docs/04-requirements-specification/RTM.md) | [Wireframes](designs/wireframes/customer-purchase/README.md) | [ERD](diagrams/erd/README.md) | [Test Cases](docs/13-deployment-handover/TEST_CASES.md) | [UAT](docs/13-deployment-handover/UAT_PLAN.md) | [Change Requests](docs/12-change-management/CHANGE_REQUESTS.md)


[Website demo](https://modeva-demo.onrender.com) · [Evidence guide](docs/14-github-portfolio/EVIDENCE_GUIDE.md) · [Asset credits](ASSET_CREDITS.md)

<a id="testing"></a>

## Tóm tắt kiểm thử

Bằng chứng release đầy đủ gần nhất: **92unit /284integration /170browser**, sáu nhómHTTPS container;141TC Passed/9Blocked và14/15luồng UAT mô phỏng Passed. [CI đúng source30e225d](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331). CI auto-deploy e8ce730 sau đó đạt QA ứng dụng nhưng lỗi gate container smoke; không phải release xanh. [CI hiện hành](https://github.com/conghung1234/modeva-fashion-commerce/actions).

<a id="installation"></a>

## Hướng dẫn cài đặt

Dùng Node/pnpm đã ghim và Docker Desktop. Làm theo [cài đặt](docs/13-deployment-handover/INSTALLATION_GUIDE.md) và [môi trường](docs/13-deployment-handover/ENVIRONMENT_SETUP_GUIDE.md). Chạy `pnpm install --frozen-lockfile`; giữ secrets trong file riêng được Git bỏ qua. Không seed/reset database Atlas đang có dữ liệu.

<a id="demo"></a>

## Hướng dẫn demo

Khách có thể xem catalogue online. Môi trường local mới thuộc quyền sở hữu dùng [hướng dẫn catalogue](docs/10-demo-data/SHOWCASE_GUIDE.md) hoặc [bộ dữ liệu giao dịch](docs/10-demo-data/TRANSACTION_DATA_SPEC.md); tài khoản sinh riêng, không đăng mật khẩu trong README. Bộ đầy đủ:160sản phẩm/638SKU/300đơn mô phỏng. [Hướng dẫn khách](docs/13-deployment-handover/USER_MANUAL_CUSTOMER.md).

<a id="lessons"></a>

## Bài học

Trạng thái hiển thị không chứng minh tác động kinh tế. Tiền chưa rõ phải giữ chưa rõ; test cần dữ liệu có ý nghĩa thay query rỗng; bằng chứng kỹ thuật phải gắn đúng source commit. [Bài học](docs/13-deployment-handover/LESSONS_LEARNED.md).

<a id="roadmap"></a>

## Hướng phát triển

Phase14 trình bày công việc đã có. Phase15 xuất tài liệu, Phase16 CV/phỏng vấn chờ chủ dự án; Phase17 tổng kiểm vẫn chưa làm. Các yêu cầu cải tiến trang chủ/tài khoản/chính sách/QR MoMo chưa triển khai và đang tạm hoãn. Đổi hàng trực tiếp, load và khôi phục offsite còn mở. [Bước tiếp](NEXT_STEPS.md).

<a id="ai"></a>

## Công khai hỗ trợ AI

Chủ dự án quyết định hướng nghiệp vụ và nhận diện; AI hỗ trợ bản thảo phân tích, sơ đồ, code và kiểm chứng. Bằng chứng lấy từ file, lệnh thực thi và CI; không phải nghiệm thu doanh nghiệp độc lập. Phỏng vấn/dữ liệu mô phỏng và ảnh thời trang AI được ghi nguồn. Không tạo số tăng trưởng kinh doanh hoặc kinh nghiệm doanh nghiệp giả.
