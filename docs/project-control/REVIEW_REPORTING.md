# Review báo cáo có nguồn

| Thuộc tính | Giá trị |
|---|---|
| Document ID | CTRL-REVIEW-057 |
| Trạng thái | Self-review; CI cuối ghi trong PROGRESS |

[Hợp đồng runtime](../09-development/REPORTING_GUIDE.md) · [Định nghĩa gốc](../05-business-rules/REPORTING_METRICS.md).

| Phản ví dụ ở consumer | Assertion / xử lý |
|---|---|
| Gross bị nhầm với net sau giảm | Fixture ngày1 là gross400000; sửa expected350000 sai, giữ G850000/N605000/AOV260000 từ toàn fixture |
| Lấy Created/Delivered/tiền thu làm doanh thu | Adapter chỉ đọc immutable recognition operation, riêng Order.occurredAt cho cohort tạo; Mongo flow thật quan sát tăng459000/một nguồn |
| Trừ refund tiền lần hai hoặc nhân dòng×khoản thu | Engine chỉ nhận commercial adjustments cho J, không join moneyEvents; fixture và unit âm kỳ J kiểm riêng |
| Lấy metadata mới điền quá khứ | Gate occurredAt/recordedAt≤asOf; Mongo đọc asOf cũ giữ giá trị; stock dùng movement version đã ghi sổ, không current balance |
| Tạo0% từ feed chưa đủ | Return/exchange và identified-history coverage chưa đủ → null/incomplete; unknown khác empty/NA; I kho null độc lập A |
| DB chưa bootstrap hoặc kỳ trước ngày thiết lập nguồn bị gọi là complete0 | Positive producer policy/binding phải đã biết và có hiệu lực từ đầu kỳ; browser kiểm fresh DB trả null, Mongo kiểm kỳ trước activation giữ incomplete |
| Admin/Sales dùng role union lấy tổng shop | reportActor chỉ Manager W có current grant, identity, authority và shopScope; sáu role kiểm cả summary/sources |
| Drilldown đổi bộ lọc hoặc người xem | Sealed cursor gắn actor/authVersion/metric/query/limit; kiểm lại quyền, strict query/cursor, max50 nguồn/page |
| Chọn SKU nhưng cộng tiền cả đơn | Chỉ các metric có định nghĩa phân bổ dòng nhận SKU; nguồn tiền/qty dùng đúng dòng; các cohort/AOV/campaign filter chưa đủ định nghĩa bị422 |
| UI lộ riêng tư hoặc bỏ nhận diện | DTO nguồn không raw snapshot/PII; browser negative fields và reflow320/390/768/1440, ảnh thật; giữ token/logo cũ đã chốt |
| Sinh lại hợp đồng đưa nhãn giai đoạn trở lại | Sửa formatter Markdown của generator, giữ IDs/URLs/code; foundation và commerce --check Passed |

Read-only reports không ghi đơn/tiền/tồn/grant, không backfill, không export và không là mục tiêu KPI đã đạt. Bộ fixture và counterexamples là mô phỏng; self-review không phải QA độc lập, full UAT/load hoặc production readiness. Full runtime/CI và giới hạn cuối được ghi riêng trong [PROGRESS](../../PROGRESS.md).

Kết quả cuối: **70 unit / 268 Mongo / 158 browser**, [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474) và [receipt](../09-development/evidence/reporting/validation.json); 302 source hashes / 91 ảnh thật. Source freshness Passed; self-review không thay UAT độc lập.
