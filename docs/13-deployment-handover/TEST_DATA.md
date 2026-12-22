# Dữ liệu và fixture kiểm thử

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-267 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

[Phase10 manifest](../10-demo-data/evidence/manifest.json) có160 sản phẩm/638SKU/11 danh mục/50 khách/5staff/300đơn/6tháng/10promotion. Dataset này là demo riêng; automated tests tạo DB mới, không chỉnh demo. [Đặc tả dữ liệu](../10-demo-data/TRANSACTION_DATA_SPEC.md) giải thích review fixture và replacement example, không phải native review/exchange.

| Nhóm | Dữ liệu có căn cứ | Nguyên tắc |
|---|---|---|
| Identity | Guest; Customer A/B; Admin/Manager/Sales/Warehouse; personKey cùng/khác | Credential ngẫu nhiên private .credentials; không xuất password/session verifier |
| Kho | Known opening0; receipt good/H; unknown; SKU cuối; reservation/issue/release | Chỉ source đủ điều kiện mới thay Q/R/H; cleanup đúng namespace |
| Giá/mã | Quote5phút; coupon expired/future; total/perCustomer quota1; cap40000; selected SKU | Chốt lại tại checkout; fixture nguồn giả lập không là production policy |
| Tiền | Success/fail/unknown/late; collected gross/settled net/fee; refund P/Rf | Receipt khác posting; economic identity chống lặp; không thu tiền thật |
| Trả/hoàn | Delivery source8ngày so policy7ngày; H lỗi; hai refund mỗi2/3 C | Không xóa case quá hạn; maker/checker và live budget |
| Báo cáo | Canonical reporting-fixtures và consumer Mongo; gross850000/net605000 trong unit fixture | Kỳ/asOf/grain riêng, không trừ refund/fee lần hai |


Mỗi case có Test Data cụ thể và binding source trong [catalogue](cases.json). Synthetic quota-hold fixture trong integration cart chỉ kiểm preview, không được mô tả như checkout runtime đã tạo order. Không thay expected bằng số quan sát sau test để ép Passed.
