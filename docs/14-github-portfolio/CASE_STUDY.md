# Từ bài toán đến bằng chứng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-279 |
| Bối cảnh | Dự án cá nhân có AI hỗ trợ, nghiệp vụ/dữ liệu mô phỏng |

## Bài toán và vai trò

MODEVA giả định một cửa hàng cần phối hợp catalogue theo SKU, tồn, đơn, giao và tiền. [Problem statement](../01-project-initiation/PROBLEM_STATEMENT.md) là nguồn giả định, không phải khảo sát doanh nghiệp thực. Vai trò BA là đặt biên quyết định, nêu ngoại lệ và chứng minh implementation theo những ví dụ có thể kiểm tra. Vai trò Dev/AI hỗ trợ không được diễn đạt thành lịch sử làm việc thuê hoặc hội đồng UAT độc lập.

## Quyết định 1: báo giá không giữ hàng

**Vấn đề:** hai khách cùng thấy một SKU còn hàng; một báo giá đẹp không ngăn hai cam kết bán.

**Phân tích:** tách giỏ, quote và checkout; chỉ checkout kiểm lại giá/tồn và tạo reservation/order trong cùng transaction. Snapshot địa chỉ và giá của lần chấp nhận không đổi khi hồ sơ/catalogue đổi sau đó.

**Đường tra:** [SRS](../04-requirements-specification/SRS.md) → [checkout guide](../09-development/CHECKOUT_GUIDE.md) → [producer](../../database/checkout.ts) → [integration assertions](../../tests/integration/checkout.test.ts) → [QA coverage](../13-deployment-handover/TEST_COVERAGE_MATRIX.md). Kiểm cạnh tranh và rollback mang ý nghĩa khác việc kiểm nút bấm hiển thị.

**Giới hạn:** đây là transaction trên fixture mô phỏng, chưa benchmark lưu lượng thương mại hoặc nghiệm thu toàn bộ120AC.

## Quyết định 2: đã giao không đồng nghĩa đã thu tiền

**Vấn đề:** dùng trạng thái giao hàng thay nguồn thanh toán có thể đếm trùng gross/net hoặc hoàn tất đơn khi nghĩa vụ tiền còn mở.

**Phân tích:** tách carrier collection, settlement fee/net, cash posting và completion. Unknown không tự chuyển thành0 hoặc paid. Quyền phê duyệt theo capability/purpose/personKey hiện hành.

**Đường tra:** [COD guide](../09-development/COD_GUIDE.md) → [reporting formulas/source limits](../10-demo-data/TRANSACTION_DATA_SPEC.md) → [order-work integration tests, gồm COD](../../tests/integration/order-work.test.ts) → [runtime report screenshot](../09-development/evidence/phase13/demo/report-1440.png). Số300đơn là kích thước dữ liệu demo đã tạo, không tăng trưởng doanh số.

## Quyết định 3: một thay đổi nhỏ cũng cần xét snapshot

**Trigger:** khách đã có địa chỉ trong hồ sơ nhưng phải nhập lại khi giao hàng.

**Phân tích:** [ba CR](../12-change-management/CHANGE_REQUESTS.md) được so sánh; CR-001 chọn địa chỉ sở hữu được thực hiện, loyalty/freeship hoãn vì cần chính sách/ledger. Chọn địa chỉ tạo bản sao cho lần mua, không tự ghi sổ địa chỉ, không hồi tính đơn cũ. Đổi input phải bỏ quote/consent cũ.

**Đường tra:** [CR-001](../12-change-management/CR-001.md) → [impact/trace](../12-change-management/IMPACT_AND_TRACE.md) → [before/after](../12-change-management/BEFORE_AFTER.md) → [checkout browser tests](../../tests/checkout-browser/checkout.spec.ts). Các test đổi địa chỉ trước/sau checkout thử phản ví dụ, không chỉ happy path.

## Kết quả và điều chưa chứng minh

Đã có model/schema/API/role contracts, full-stack web, dữ liệu160products/638SKU/300orders và bộ kiểm thử có nguồn SHA; [Evidence Guide](EVIDENCE_GUIDE.md) phân biệt CI xanh cũ và failure mới. Không có KPI giảm lỗi, tiết kiệm giờ hoặc ROI được đo tại doanh nghiệp. Native exchange, review moderation, load, offsiteDR, businessUAT và live auth fix vẫn chưa hoàn tất. [Case study lịch sử](../09-development/PORTFOLIO_CASE_STUDY.md) giữ chi tiết từng giai đoạn; không đọc dòng trạng thái cũ như hiện trạng.
