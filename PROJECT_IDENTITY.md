# MODEVA — Fashion Commerce & Store Operations

**Hiện hành: P09-11 hoàn thành core local, chưa deploy.** Nguồn carrier riêng trên API105 áp Shipping→Delivered/T04 sau chuỗi physical handoff/issue có nguồn. Duplicate transport/effect chỉ một T04; ACK/unknown/thiếu giờ/failure giữ đúng review, callback muộn không hồi sinh/lùi đơn. API072/073 lưu và đọc phản ánh own/Sales assigned, giữ lời khách và nguồn carrier riêng, chưa tự kết luận/hoàn tiền.

[Guide P09-11](docs/09-development/DELIVERY_SOURCE_GUIDE.md) · [ADR191](docs/09-development/ADR-011-CARRIER-DELIVERY.md) · [Review050](docs/project-control/REVIEW_P09_11.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md).

`pnpm verify:delivery` Passed **54 unit / 169 Mongo / 106 browser**, lint/typecheck/build/peers/auditprod. [Receipt](docs/09-development/evidence/p09-11/validation.json) có 218 source hashes / 54 runtime screenshots; [CI exact code 4914b4b success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50936627714), [receipt CI](docs/09-development/evidence/p09-11/ci.json). `pnpm verify:delivery-evidence` kiểm freshness. A80151ff backend và B4914b4b UI/HTTP/recovery/runner đã kiểm/push riêng; C chỉ tài liệu và receipts, không thay app source đã kiểm.

Local đã cài policy bằng `pnpm delivery:bootstrap`, credential carrier riêng server-only trong .env.local ignored; không đơn/tồn/grants/reset hoặc source demo mới. Xem guide để tra handoff intent và nhập MockEvent qua CLI hoặc API105 đúng bearer/audience. Q/R/H/quota/money và recognition* không đổi ở T04. COD Delivered khác thu/settled; chưa Completed.76non-health+2health route-method pairs scoped,112API/120AC chưa nghiệm thu toàn bộ.6roles/24collections/368fields/migration0001/stack/Design System giữ nguyên.

Chưa carrier production, case queue/investigation103/conclusion104/Manager C delegation, COD settlement, recognition/reporting, completion, cancel/return/refund/POS/social/fullUAT/load/restore/deploy. Các cải tiến tham khảo P09-10 giữ nguyên; P09-11 tiếp tục trace yêu cầu→guard→named tests→receipt và phản biện source/claim. Dừng sau P09-11; P09-12 chỉ đề xuất phần điều tra/kết luận phản ánh theo hợp đồng, chưa thực hiện.

## Lịch sử đến P09-10 / earlier snapshot

**Hiện hành: P09-10 hoàn thành core local, chưa deploy.** Đã rà từ P01 đến runtime theo4mục tiêu tham khảo; giữ phần đã đủ, bổ sung SRS/implementation contract/portfolio/review protocol. Đã có đóng gói và bàn giao vật lý có nguồn: prepared vẫn Processing; T03 delivery→Shipping, T12 pickup→Delivered; Q/R giảm đúng phần một lần, A giữ nguyên, COD chưa thu và chưa recognition. Warehouse chỉ fulfillment projection đúng assignment; Manager actions cần delegation riêng.

[Case study portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [SRS](docs/04-requirements-specification/SRS.md) · [Hợp đồng triển khai](docs/09-development/IMPLEMENTATION_CONTRACT.md) · [Rà soát tham khảo](docs/09-development/REFERENCE_IMPROVEMENT_REVIEW.md) · [Guide P09-10](docs/09-development/FULFILLMENT_GUIDE.md) · [Review049](docs/project-control/REVIEW_P09_10.md).

`pnpm verify:fulfillment` Passed **52 unit / 157 Mongo / 98 browser**, lint/typecheck/build/peers/auditprod; [receipt](docs/09-development/evidence/p09-10/validation.json) có 208 source hashes / 50 runtime screenshots. [CI code cuối success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50827896819), [receipt exact SHA](docs/09-development/evidence/p09-10/ci.json), code 4a7fc4e. A7471255 tài liệu/B8fd4bf8 backend/C022e08b UI/recovery/runner/evidence; D4a7fc4e sửa replay nguồn đã kiểm/push từng nhóm. `pnpm verify:fulfillment-evidence` kiểm freshness.42checks thiết kế/tài liệu Passed; gate lịch sử vẫn Ready for Development, product Not Run trong review thiết kế.

Local đã cài policy bằng `pnpm fulfillment:bootstrap`: không đơn/tồn/grants/reset. Manager muốn tự pack/handoff cần delegation riêng theo guide; Sales/Warehouse W chỉ được giao.74non-health+2health route-method pairs, đa mode vẫn partial; không112API/120AC/fullUAT đã xong. Chưa carrier delivery/COD settlement/Completed/cancel/returns/refunds/POS/social/report/load/restore/deploy. Mọi nguồn/người/tiền mô phỏng. Dừng ở P09-10; P09-11 chỉ đề xuất nguồn giao đến khách/T04 sau rà hợp đồng, chưa thực hiện.

## Snapshot trước P09-10

**Trạng thái runtime hiện hành: P09-09 core local, chưa deploy.** Có hàng đợi, phân công và T01/T02 theo quyền/nguồn sau checkout/online mock. Chưa physical fulfillment/recognition. Xem [tiến độ](PROGRESS.md), [guide184](docs/09-development/ORDER_WORK_GUIDE.md). Các mô tả thiết kế bên dưới là lịch sử.

Tên hiện hành được người dùng chọn ở P06-04: **MODEVA — Fashion Commerce & Store Operations**. Repository: [modeva-fashion-commerce](https://github.com/conghung1234/modeva-fashion-commerce). Định hướng: portfolio **Developer Intern và Business Analyst Intern**.

MODEVA mô phỏng một shop thời trang bán web/quầy với nguồn tồn SKU chung; mọi stakeholder, khảo sát, cuộc phỏng vấn và tình huống kinh doanh đều phục vụ học tập. Không có khách hàng, giao dịch tiền hoặc số liệu kinh doanh thật.

| Góc nhìn | Bằng chứng hiện có | Mốc tiếp theo |
|---|---|---|
| Business Analyst | Bối cảnh, elicitation mô phỏng, BPMN, UC/stories/AC/rules/quyền/trace; UX Foundation và44 Screen ID Proposed | Wireframe/mockup, exact AC→Screen validation và quản lý thay đổi theo tiến trình |
| Developer | Kiến trúc/schema/transaction contracts; Sequence/State; Design System/token/logo và component gallery HTML có browser QA | API contracts, UI nghiệp vụ, ứng dụng UI–API–MongoDB sau gate, kiểm thử và deploy |

[Database diagram và4 view chi tiết](diagrams/erd/README.md), [10 Sequence](diagrams/uml/sequences/README.md) và [tiến độ thực tế](PROGRESS.md) giúp người xem phân biệt thiết kế với phần đã thực thi. Ở snapshot đổi tên P06-04 chưa có ứng dụng chạy; hiện đã có runtime local theo trạng thái đầu file, chưa website deploy hoặc kinh nghiệm vận hành doanh nghiệp thật.

Đổi tên trên cùng repository GitHub, giữ lịch sử commit, nhánh và quyền công bố. `origin` được cập nhật URL mới. Tên repository, đường dẫn và mục tiêu BA trong tài liệu/prompt/biên bản lịch sử mô tả thời điểm cũ; các quyết định hiện hành ở đây và DEC-094 ưu tiên áp dụng. Không sửa lời stakeholder hoặc viết lại lịch sử để đổi nhận diện.

Thư mục làm việc hiện hành: `D:\web\modeva-fashion-commerce`; các công cụ tài liệu dùng đường dẫn tương đối theo repository. Nhận diện này không đổi80 yêu cầu, phạm vi core/hoãn, quyền hoặc trạng thái test.
