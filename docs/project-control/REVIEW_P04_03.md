# Review bước 04.03 — Use Case Diagram và13 đặc tả đầu

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-017 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra và review nội bộ, Draft/Proposed |
| Giới hạn | Chỉ bước 04.03; chưa bước 04.04, code ứng dụng hoặc deploy |

**Mô phỏng phục vụ học tập.** Không doanh nghiệp/người dùng/phê duyệt thật hoặc test sản phẩm. Giữ đầy đủ nguồn theo DEC-027. Người dùng yêu cầu đẩy nhanh, push từng nhóm và viết README để người xem hiểu dự án; không suy thành cho phép bỏ phạm vi/giả chức năng chạy.

## Đầu ra và tiêu chí

- [Register](../04-requirements-specification/use-cases/README.md), DOC-SPEC-009 và13 file UC-001…013, DOC-SPEC-010…022: tài khoản, hồ sơ, khám phá/tìm/chọn SKU/giỏ, báo giá, checkout, online mock, lịch sử và theo dõi đơn.
- [JSON nguồn](../04-requirements-specification/use-cases.json) và [pipeline](../../scripts/use_case_pipeline.py) sinh/kiểm register và từng UC, không code ứng dụng.
- [UML SVG](../../diagrams/uml/use-cases.svg), [PNG](../../diagrams/uml/use-cases.png), [PlantUML source](../../diagrams/uml/use-cases.puml), [hướng dẫn](../../diagrams/uml/README.md) và [renderer](../../scripts/render_use_cases.py):13 UC duy nhất,6 app role,1 external Payment mock,43 association. Hai view của cùng MODEVA;5 UC lặp hình ở view staff không thành5 định nghĩa mới.
- [README tiếng Anh](../../README.md)/[tiếng Việt](../../README.vi.md) viết lại theo yêu cầu: bài toán, trạng thái thật, đường đọc,6 vai trò khác nhau, công nghệ/hosting dự kiến và phần tiếp. Vercel/Next.js/Node.js/PostgreSQL/Prisma là định hướng, chưa có app/deploy; NestJS riêng chưa dự kiến.

Mỗi UC đủ16 trường gốc: ID, Name, Description, Primary Actor, Secondary Actor, Trigger, Preconditions, Postconditions, Main Success Scenario, Alternative Flows, Exception Flows, Business Rules, Priority, Related Requirements, Acceptance Criteria. Main gồm64 bước lũy kế;26 alternative và26 exception có bước phát sinh/điểm kết thúc hoặc quay lại;39 mệnh đề rule cục bộ và39 scenario Gherkin (positive/negative/boundary). Số bước/nhánh không là feature/effort/test Passed.

**BRL và AC canonical vẫn Planned** cho phần được giao sau. Nội dung rule và Given/When/Then đã viết trong UC, không chỉ để trống liên kết; nhãn R/scenario cục bộ không tự là BRL-NNN/AC-NNN hoặc cộng vào chỉ tiêu catalogue. Cần deduplicate/cấp ID/nối lại khi làm catalogue chính thức. US/Screen/API/TC/RTM/Implementation chi tiết còn Planned. UC-014 trở đi chưa tạo.

Trực tiếp tham chiếu15 FR hiện có:002/003/005/006/008/009/010/012/013/014/017/018/028/029/031, cùng NFR liên quan; không tuyên bố phủ toàn bộ41 FR hoặc25 UC. Parent suy SHR/BR theo CSV, BO/source/process/OQ có thật. Ranh giới Customer self-service khác thao tác staff/POS ở bước 04.04. Khám phá không truy vấn cụ thể khác tìm kiếm có điều kiện nhưng cùng FR-002; giỏ add/change/remove là một UC để tránh chia theo nút.

## Rà nghiệp vụ/quyền

1. Admin kỹ thuật khác Store Manager/Sales/Warehouse/Customer/Guest. Customer own object, Guest proof/checkout conditional; biết số đơn/số liên hệ không là quyền. Actor trong UC/association không cấp mọi action. System handler nằm trong boundary, mock không role thứ7; owner/Admin cùng người không thành reviewer độc lập.
2. Giỏ/quote/xem không giữ SKU hoặc dùng quota; cam kết checkout kiểm chung SKU/quota/giá/snapshot tại ghi, không mặc định quầy thắng. Retry tra cùng ý định; response mất không chứng minh rollback. Giá450k đã chốt giữ450k khi catalogue470k.
3. Giá core400k giảm15% cap50k thành350k, không tự stacking320k. Báo giá không chiếm lượt; Guest thiếu policy quota không bịa account để né. Fullscope041 giữ ở nguồn, không bị bỏ.
4. COD là nghĩa vụ chưa thu; return page online không chứng minh paid. Mock event lặp không thêm thu; khác payload giữ xung đột; tiền muộn sau hủy giữ nghĩa vụ chứ không tự hồi đơn/giành SKU/hoàn.
5. Tám state đơn khác tiền/giao/việc chờ; Delivered không là COD về. Timeline không bịa mốc thực khi chỉ biết mốc nhập. Xem profile hiện hành không sửa AddressSnapshot đơn; giỏ cuối bị xóa không purge đơn cũ.
6. Không tự chọn TTL/proof/merge/retention/fees/rounding/ủy quyền/hạn mức/carrier SLA hoặc ngưỡng hiệu năng/RPO/RTO. Luồng thuận lợi giả định policy đủ trước chạy không đóng OQ trong hồ sơ hiện tại.

## Kiểm đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| UC source/view | **Passed**13 ID đúng thứ tự/mục tiêu,16 trường, branch step hợp lệ,3 Gherkin/UC, actor/permission action/data/source/process/OQ/FR/NFR/parent và view khớp nguồn |
| Diagram | **Passed**13 unique UC/6 role/1 mock/43 association; XML/ID duy nhất/label width, SVG/PNG/PlantUML text byte match. Đã mở PNG rà chữ/boundary/đường nối; giao đường trong vùng trống không là junction |
| Negative guards trong bộ nhớ | **Passed**4 ca bị từ chối: role Owner giả, branch trỏ bước99, FR-999 không có, giỏ ghi StockReservation. Không sửa nguồn hoặc gọi test sản phẩm |
| Regression | **Passed** catalogue pipeline80 dòng/19 trường,5 bước 04.02 view pipelines.24 OQ giữ8 partial/16 Open/0 Closed. Không chạy lại Modeler/XSD vì BPMN không đổi |
| Source preservation | **Passed** so36c59ce: ASSUMPTIONS/Phase1/2/3/master prompt/BPMN/context, catalogue, BRD/MVP/SRS/FRD/data/CRUD/permission và JSON cũ không đổi. ID_CONVENTIONS chỉ cập nhật phân bổ UC đã có và giải thích trạng thái snapshot |
| Markdown/diff | **Passed** local links/anchors/unique business Document ID/UTF-8/limited secret-pattern checker; 110 Markdown/73 business Document ID duy nhất/6767 local links và explicit anchors. Staged diff kiểm trước commit E; không external URL validation hoặc bảo đảm phát hiện mọi secret |
| Product/engine | **Not Run** PlantUML engine, UI/API/DB, transaction/race/idempotency/permission/performance/restore, Simulated UAT/pilot/gate8. PNG/SVG render từ JSON, không giả PlantUML engine đã chạy |

Review cùng người soạn không independent QA/sign-off; checks nguồn/cấu trúc không chứng minh đúng policy hoặc hiệu quả thực tế. NFR-010/011 acceptance định lượng vẫn Blocked OQ-021/022;80 yêu cầu/priority/status/release/24 OQ không tự baseline.

## Git và điểm dừng

Đã kiểm/push từng nhóm và đối chiếu main local/remote: A [129bb90](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/129bb909d7ef38d3610086982d18417ad878a7d6), B [933ac13](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/933ac13978a7ec92db1250dbbcb11752b160f3ec), C [8fc0e6c](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/8fc0e6c5d854243a0f5ecc26ebf75356594bfed2), D [c273fea](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/c273fea1e4650c79dcc39eb8d600bc644776c6a0). E review/README/tracking/handoff commit/push sau kiểm, mã cuối tra Git log/remote để tránh tự tham chiếu. Không force/rewrite. Thêm quy ước LF cho .puml trong .gitattributes để checkout Windows không làm sai kiểm byte-match của nguồn UML.

DEC-068 mở đúng phần,069 chốt đầu ra nội bộ và README/phân quyền theo yêu cầu. **Dừng sau bước 04.03**, chưa toàn Phase4/25 UC hoặc code. Phần tiếp khi được giao bước 04.04 theo prompt18: ít nhất12 UC vận hành tiếp theo, bổ sung nếu25 chưa đủ coverage, cập nhật diagram theo cùng nguồn; không lặp các UC đầu hoặc tự đổi policy.
