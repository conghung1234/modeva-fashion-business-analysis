# Báo cáo và mười chỉ số có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-204 |
| Trạng thái | Runtime mô phỏng; coverage từng chỉ số, không phải số liệu kinh doanh thật |
| Trace | FR-027/028, UC-023/024, AC-115…117, API-100/101; DOC-SPEC-096 |

[Định nghĩa gốc](../05-business-rules/REPORTING_METRICS.md) · [Hợp đồng API](../06-system-design/api/openapi.yaml) · [Quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md). Định nghĩa báo cáo SIM-COM-1 được chốt cho phần mô phỏng theo yêu cầu người dùng; không phải quyết định kế toán/thuế hoặc business sign-off. Giữ giao diện MODEVA trắng/xanh. Không thêm collection/field hoặc tự cấp grants.

## Công thức và thời gian

Mỗi query bắt buộc start/end/asOf có offset hoặc Z, channel và definitionVersion=SIM-COM-1. Chuẩn hiển thị UTC, kỳ [start,end), dài tối đa366ngày; asOf không vượt hiện tại. Sự kiện phải occurredAt≤asOf và recordedAt≤asOf. End có thể sau asOf: chỉ phản ánh những gì đã biết tại asOf, không dự báo. Handler đọc Mongo snapshot transaction, không sửa nguồn hoặc backfill khi GET. Giới hạn5000đơn/20000operation/50SKU; vượt trả413, không trả số bị cắt cụt.

| Chỉ số | Công thức / grain | Nguồn và mốc |
|---|---|---|
| Tiền hàng gộp | Σqty×unitPrice snapshot | recognition lần đầu, dòng snapshot, occurredAt của recognition |
| Thuần quản trị | G−D−J; có thể âm | D cùng tập recognition; J commercial adjustment trong kỳ, không cash refund/phí COD |
| Đơn tạo | distinct canonical order | checkout succeeded và order.occurredAt, không đếm request/cart |
| Tỷ lệ hủy | đơn hủy có nguồn trong cohort tạo / cohort tạo | stage Cancelled + operation succeeded đã biết tới asOf; không request/ACK |
| Tỷ lệ hậu giao | distinct đơn cohort giao có eligibility hợp lệ / cohort giao | Delivered và quyết định assess đã biết; không chỉ hàng về hoặc tiền hoàn |
| AOV ban đầu | (G−D)/số đơn bán lần đầu | cùng cohort bán; làm tròn VND half-up, giữ tử/mẫu chính xác |
| SKU bán ròng | qty bán−qty adjustment | dòng/SKU, cho âm; bằng qty là đồng hạng, SKU ID chỉ ổn định thứ tự hiển thị |
| Tồn SKU | Q/R/H tại projection; A=Q−R | phiên bản stockMovement cuối đã ghi sổ không sau stockAt/asOf; không cộng snapshot; I giữ null |
| Khách quay lại | khách có lần mua trước được chứng minh / khách nhận diện có bán trong kỳ | lịch sử recognition trong cùng scope; không gộp theo tên/điện thoại |
| Khuyến mãi | đơn bán có mã, giảm mã, tiền trước trả và sau J đã biết; tỷ trọng cohort bán | couponUsage canonical/promotionId và recognition snapshot; J của cohort đến asOf kể cả khác kỳ |

Tính bằng BigInt và DTO decimal string; không cộng theo join tiền×dòng hoặc SUM DISTINCT amount. Mẫu0 của tỷ lệ/AOV là không áp dụng khi coverage đầy đủ. Thiếu nguồn khác0: amount/count/tử/mẫu giữ null, coverage incomplete. Không lấy tiền thu, COD gross+net hoặc refund làm doanh thu.

## Phạm vi nguồn hiện hành

Web từ checkout/recognition/aftersales core hiện có. Nhận biết nguồn theo producer sourceRef và operation succeeded, không suy bán từ current state/tiền. Order/recognition snapshot và commercialAdjustments gốc được giữ; thời điểm tạo dùng order.occurredAt, schema không có createdAt. Bản report cũ không lấy metadata tương lai hoặc tự ghi nhận đơn Delivered cũ. Legacy web không có producer hỗ trợ làm coverage incomplete.

Không coi DB chưa cài producer là tập rỗng đầy đủ. Coverage số cuối cần binding và policy complete đúng ID/SIM-COM-1, đã được ghi nhận và có hiệu lực tới asOf: checkout cho cohort tạo; completion cho bán; aftersales cho điều chỉnh; cancellation cho tỷ lệ hủy. Thiếu một feed liên quan giữ null/incomplete. Dùng bootstrap hiện có của từng tính năng nếu cần theo guide tương ứng; GET báo cáo không tự cài policy hay cấp quyền.

Nguồn phải đã được thiết lập/ghi nhận và có hiệu lực **không sau start**, đồng thời đã biết tới asOf. Một policy có effectiveFrom lùi ngày không tự chứng minh coverage của khoảng trước recordedAt. Kỳ vượt trước thời điểm nguồn được thiết lập giữ incomplete, kể cả query không tìm thấy dòng nào. Stock projection dùng version cụ thể; hai metric thiếu feed lịch sử vẫn giữ null như trên.

Kênh all có coverage incomplete vì POS/social chưa có feed. Các query pos/social không suy0 từ dữ liệu web. SKU filter chỉ áp dụng cho gross/net/count/SKU/stock; AOV, tỷ lệ và campaign từ chối SKU filter chưa đủ định nghĩa phân bổ cohort. Campaign filter chỉ RPT-10, bắt buộc ID; không suy causal ROI/uplift.

**Giới hạn được công bố:** tỷ lệ trả giữ null vì chưa bao phủ full exchange; khách quay lại giữ null vì chưa có chứng nhận coverage lịch sử nhận diện. Công thức của cả hai đã có và được kiểm trên fixture, không thay null bằng số từ tập thiếu nguồn. Kho trả Q/R/A/H nếu có movement phiên bản; incoming chưa có lịch sử đầy đủ nên null và coverage incomplete. SKU chưa có projection đủ căn cứ giữ các lượng null; không dùng balance hiện tại điền quá khứ. Kho là phạm vi chung MODEVA_MAIN, không phân chia tồn ảo theo kênh.

## Quyền, API và UI

`GET /api/v1/ops/reports/{metric}` và `.../{metric}/sources` (API-100/101). Manager cần grant W report.view_drilldown hiện hành trong store:MODEVA_MAIN, identity đầy đủ và SIM-FND-1 authority còn hiệu lực. Admin C không tự thành business authority; Sales C cần POS delegation chưa triển khai nên deny; Warehouse/Customer/Guest không được xem. Role union không nâng scope. Không export/CSV hoặc dashboard FR-037 mới.

Nguồn trả sourceId/orderId/type/amount/qty/mốc/definition; không raw inputSnapshot, địa chỉ/điện thoại hoặc proof. Source type cancellation được bổ sung vào ReportSourceView để không gọi chứng từ hủy là nguồn tạo đơn. Sources có cùng scope/filter/asOf, bao gồm nguồn lịch sử cần cho cohort; amount theo đóng góp (J giảm mang dấu âm). Phân trang tối đa50; cursor niêm phong ràng buộc actor/authVersion/metric/query/limit, TTL15phút; đổi scope/filter không tái sử dụng. Mỗi page kiểm lại quyền; query lỗi/DB lỗi không thành report0.

Vào Vận hành → Báo cáo có nguồn, chọn chỉ số/kỳ/asOf. Giao diện có công thức, coverage, giá trị có nhãn và danh sách nguồn phân trang. Form mới giữ toàn bộ nhận diện đã chọn. Không có thao tác reset/grant/sửa chứng từ trên màn hình báo cáo.

## Kiểm thử và tự phản biện

Unit đối chiếu fixture gốc G850000/N605000/AOV260000, cohort hủy1/4/trả1/3/khách1/2, SKU3/0, campaign530000→355000; kỳ chỉ có J cho N âm; nguồn biết muộn, empty/missing, exact money và query boundaries. Một expected ban đầu nhầm gross400000 thành net350000 đã được sửa sau đối chiếu từng dòng fixture, không đổi công thức để khớp test.

Mongo chạy producer checkout→handoff→carrier→recognition thật trong DB test được sở hữu, kiểm tăng gross đúng459000, một source recognition, asOf cũ không thay, deny các role khác và stock read không ghi. Test phát hiện field createdAt không có trong model; adapter đã sửa dùng occurredAt chuẩn.

Browser kiểm hai API/sáu role, strict query/cursor/method, cả10 mode và reflow320/390/768/1440, ảnh thật390/1440. Full CI dùng chuỗi account→stock→aftersales cùng report tests; receipts mới ở evidence/reporting, giữ bằng chứng nhận diện trước đó nguyên trạng. Xem PROGRESS cho kết quả cuối; self-review không phải QA độc lập/full UAT.

Bản chốt runtime: **70 unit / 268 Mongo / 158 browser**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474), [receipt](evidence/reporting/validation.json), [ảnh desktop](evidence/reporting/accounts/reports/report-1440.png) / [mobile](evidence/reporting/accounts/reports/report-390.png). [Review](../project-control/REVIEW_REPORTING.md).
