# MODEVA — Review business rules sau Phase5

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-097 |
| Phần / phiên bản | bước 05.04 / 0.1 |
| Trạng thái | Review nội bộ mô phỏng/Draft-Proposed; chưa sign-off hoặc gate8 |
| Kết luận | Có bộ rules/định nghĩa số làm đầu vào thiết kế core có điều kiện; policy/gap bên dưới chưa đủ để tự code |

<a id="rules-coverage"></a>
## Rà catalogue38 rules có ý nghĩa

Mỗi nhóm dưới được đối chiếu nội dung canonical với UC/Rn và refinement liên quan, không chỉ đếm ID. Không thêm bản sao để đạt30 rules. Tham chiếu gốc giữ tại [catalogue](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [nguồn JSON](../04-requirements-specification/business-rules.json); ví dụ/Given mô phỏng không đóng OQ.

| Nhóm | BRL được rà | Kết quả / căn cứ chính |
|---|---|---|
| Identity/scope/snapshot | 001,002,003,004,005,006,007,008,013,022,029 | Server capability/object/field/mốc, không gộp bằng tên/số, Guest proof có điều kiện;6 role, ORD subset Sales, Admin kỹ thuật khác authority |
| Catalogue/nội dung | 009,011,038 | [SKU/size guide](PRODUCT_VARIANT_RULES.md), tổ hợp thực bán/duy nhất tại ghi, nguồn ảnh/bảng đo và ngừng bán không xóa lịch sử |
| Inventory/nhất quán | 010,012,016,017,021,023,024,031,032 | [Q/R/A/H/I](INVENTORY_RULES.md), quote chưa giữ, chốt chung, nhả khác xuất/nhận, retry/ledger/kiểm kê; unknown không sửa tổng |
| Promotion | 014,015,033 | [Minimum/cap/quota](PROMOTION_RULES.md), core một mã, tương thích rõ; restore có nguồn không reset, full stacking ngoài core |
| Tiền | 018,019,028,030,034 | [Payment mock](PAYMENT_RULES.md), source khác posting, C−Rf−P, thu muộn không hồi đơn/tồn hoặc auto-refund, gross/phí/net khác nhau |
| Order/hủy | 020,025 | [8 state/64 ô](ORDER_STATE_RULES.md), request/ACK khác kết quả hủy, T12 nhận trực tiếp Proposed không carrier giả |
| Trả/đổi | 026,027 | [Eligibility/kiểm/phương án](RETURN_REFUND_RULES.md), đủ hoàn khác đủ bán, hết size có consent; workflow đổi đầy đủ ngoài core |
| Báo cáo/export | 035,036 | [10 chỉ số](REPORTING_METRICS.md), grain/filter/kỳ/as-of/coverage, chống nhân join; view không tự export, dashboard/export đầy đủ ngoài core |
| Tranh lệch | 037 | Giữ cả nguồn carrier và phản ánh khách theo UC-027, kết luận có authority/evidence; claim không tự tiền/kho/state |

Đủ38 rule duy nhất trong9 nhóm, vẫn là Proposed. Bộ kiểm kỳ vọng Phase5 gồm20 fixture kho,18 tiền,19 promotion/return và2 snapshot báo cáo; đó không là TC canonical hoặc57 test sản phẩm Passed. Bảng quyết định mới tái dùng rule cũ; không suy proof transaction/permission/recovery từ số tổ hợp đã rà.

<a id="cross-document-review"></a>
## Đối chiếu các tầng tài liệu

| Tầng | Nội dung đã rà / cách đồng bộ |
|---|---|
| [BRD](../04-requirements-specification/BRD.md), [MVP](../04-requirements-specification/MVP_SCOPE.md) | Giữ BO/BR/priority/release/ASM, không đổi mục tiêu thành actual. Thêm ghi chú refinement bước 05.04 để Planned ở snapshot bước 04.01 không bị hiểu là trạng thái hiện tại |
| [SRS](../04-requirements-specification/SRS.md), [FRD](../04-requirements-specification/FRD.md) | 41 FR/15 NFR không đổi; FR-027 vẫn cần definition/grain/coverage.10 metric là đề xuất refinement, không tự chọn Delivered làm doanh thu hoặc mở FR-037/040. Thêm ghi chú nguồn rules/report hiện có; API/TC/implementation còn phần sau |
| [PROC-014](../03-business-process-analysis/processes/PROC-014.md) / BPMN | Definition/Collect/Reconcile/Aggregate và Hold/Wait phù hợp công thức mới Proposed/nguồn thiếu. Bổ sung link refinement vào mô tả, không đổi node/flow/XML hoặc claim mới chạy Modeler/XSD; mốc bán chưa baseline không tự đi qua DefinitionOK |
| [UC](../04-requirements-specification/use-cases/README.md), [stories/AC](../04-requirements-specification/user-stories/README.md) |27 UC/40 US/120 AC giữ nguyên. US-039/AC-115…117 được minh họa bằng grain/join/as-of/coverage và quyền đọc riêng export, không đổi criterion hoặc gọi đã test API |
| [RTM](../04-requirements-specification/RTM.md) |41 FR/103 đường/39 yêu cầu khác,31 core FR có story; liên kết BRL theo mệnh đề có thật. Refinement/report IDs cục bộ không làm thay FR→UC→US→AC hoặc giá trị workbook; không tái xuất Excel khi không đổi dataset |
| UML theo mẫu | Use Case giữ boundary/actor; Activity mọi final ở System; Sequence1 actor+2 boundary+1 control+1 entity. Mô hình order mới có12 cạnh Proposed, bản states.* bước 04.07 có11 cạnh lịch sử; primary reference mới là ORDER_STATE_RULES/order-payment-states.* |
| Scope/quyền |6 role, Admin kỹ thuật không nghiệp vụ tự động; owner hai account vẫn một người. FR-021/041 đổi/stacking đầy đủ, FR-037/040 dashboard/export giữ ngoài core;10 định nghĩa không phải10 tính năng mới được bật |

<a id="issues-and-actions"></a>
## Mâu thuẫn/gap và cách xử lý cụ thể

Những điểm chưa đủ quyết định vẫn mở có điều kiện xử lý, không đổi nhãn thành Resolved chỉ vì đã ghi review. Owner BA/TECH/QA dưới đây là vai trò dự án, không thêm nhân viên/reviewer shop.

| Điểm | Cách xử lý / trạng thái | Owner / cần đạt trước bước nào |
|---|---|---|
| Snapshot Planned cũ so với tài liệu hiện đã có | Đã làm rõ bằng appendix bước 05.04 từ renderer BRD/MVP/SRS/FRD, giữ đoạn gốc làm lịch sử | BA; source-view checks ở lượt này |
| 11 cạnh order cũ so với12 cạnh mới | Có version/scope rõ:giữ11 nguồn, T12 nhận trực tiếp Proposed; không xem hai mô hình là baseline cạnh tranh | BA/TECH; dùng nguồn mới khi thiết kế, baseline mapping POS trước code |
| “Doanh thu” bị hiểu thành Delivered hoặc tiền về | Tách10 metric với nguồn ghi nhận bán Proposed, adjustment và cash khác kỳ; OQ-005 chưa Closed | SH-001/002 đề xuất cùng BA; chốt version/coverage/timezone/cut-off trước implementation báo cáo |
| RPT-02 theo kỳ sự kiện so với tỷ lệ/cohort/AOV | Nhãn/công thức riêng, AOV ban đầu trước trả, cohort cập nhật theo as-of; không trung bình ngày hoặc cộng bản cohort | BA/TECH; đưa metadata/nhãn vào screen/API contract, kiểm thật sau gate |
| 15 đường RTM thiếu BRL trực tiếp trong11 FR | Giữ gap đúng nguồn, không nối mọi rule cùng UC để lấp ô. FR-004 chưa có rule trực tiếp:refine từ FRD/UC-015 bước1/2, cấp/ánh xạ BRL có đủ nội dung và nối US-023/024 trước code; chỉ xuất lại RTM/Excel nếu dữ liệu trace đổi | BA/TECH; review chi tiết trước gate8, không chặn việc phác bố cục từ UC/US hiện có |
| Pending/Confirmed/Completed/Returned/POS còn conditional | Giữ mốc/guard và ô C, không tự timeout/hoàn tất. Chốt policy/state semantics đúng nguồn OQ-001/003/006/010 | SH-001/002 đề xuất, BA/TECH; trước thiết kế chi tiết action/triển khai tương ứng |
| Identity/normalization/thời hạn/phí/rounding/quota restoration | Giữ chờ/deny có lý do; fixture riêng không thành mặc định, không auto merge/refund/restore | SH-001/002 và người liên quan; đóng điều kiện đúng OQ trước code từng nghiệp vụ |
| Rf/P/money/stock hoặc coupon bị xử lý lặp | Rule đã tách source/ý định/loại tác động và điểm ghi; mô hình số học/unknown có ví dụ, nhưng transaction/recovery chưa thực thi | TECH/QA; thiết kế ràng buộc/giao dịch, chạy database/concurrency/recovery sau gate |
| Core và phần ngoài core dễ bị mở ngầm | Giữ source/release/parking lot; metric definitions không kích hoạt dashboard/export, phân tích đổi không có nút đổi giả | BA/TECH; rà scope mỗi thiết kế/sprint |
| NFR-010/011 thiếu ngưỡng/khôi phục | Blocked định lượng OQ-021/022, không bịa workload/SLA/RPO/RTO hoặc UAT Passed | BA/TECH/QA; trước gate/đo đúng phần |

24 OQ vẫn8 partial Proposed/16 Open/0 Closed. Rà tài liệu và phân loại xử lý khác business approval; không giả người duyệt thật. Tối thiểu30 BRL có ý nghĩa vẫn được duy trì, không cần thêm rule chỉ để đổi số.

<a id="design-handoff"></a>
## Bàn giao tới thiết kế core

Đủ đầu vào draft để tiếp tục phân tích/thiết kế:scope, actor/action, logical data, UC/US/AC, luật quyết định/ngoại lệ, trạng thái và định nghĩa số có nguồn. Thiết kế cần giữ nhãn mock/Proposed, phân quyền nghiệp vụ tách Admin, lỗi/chờ/empty/success và khả năng tra nguồn/ý định cũ. Báo cáo ưu tiên bảng số/drill-down với kỳ/as-of/coverage rõ; chưa cần mở dashboard nâng cao.

Khi dựng screen/API, nối ID thật trở lại RTM và kiểm đúng criterion; không cấp placeholder giả. Chưa code trước Requirement Review Gate Phase8. Quyền/constraint/transaction/source ingestion/filter phức tạp/SQL/export/UX/E2E/UAT vẫn Not Run; code kiểm fixture chỉ là authoring tài liệu.10 chỉ số Proposed, không doanh thu pháp định/KPI actual hoặc hiệu quả kinh doanh đã đo.
