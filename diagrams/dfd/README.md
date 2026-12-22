# DFD web core — nguồn và quy ước

**MÔ PHỎNG · Proposed · bước 06.01.** Đây là thiết kế dữ liệu logic; chưa có database hoặc kết quả chạy nghiệp vụ.

Quy ước: System Context CTX-001 là bức tranh ranh giới riêng; **Level 0** phân rã MODEVA thành 1.0…5.0. Ba trang Level 0 là ba lớp nhìn của cùng đồ thị, không phải ba mức. **Level 1** chỉ phân rã 2.0 thành 2.1…2.3; chưa mở chi tiết các tiến trình còn lại. D1…D5 không phải schema vật lý.

Hình chữ nhật = tác nhân ngoài; hình bo tròn xanh = xử lý; kho có vạch trái = dữ liệu lưu. Ký hiệu ngoài/kho được lặp theo ID để tránh dây chéo; số lượng thực lấy theo JSON. Mũi tên là dữ liệu (kể cả ý định có tham chiếu), không vận chuyển hàng/tiền thật hoặc là thứ tự thực thi.

## Xem sơ đồ

- [Level 0 / cổng ngoài](level0-external.svg) · [PNG](level0-external.png) · [Mermaid](level0-external.mmd)
- [Level 0 / kho logic](level0-stores.svg) · [PNG](level0-stores.png) · [Mermaid](level0-stores.mmd)
- [Level 0 / nội bộ](level0-internal.svg) · [PNG](level0-internal.png) · [Mermaid](level0-internal.mmd)
- [Level 1 / đơn hàng](level1-orders.svg) · [PNG](level1-orders.png) · [Mermaid](level1-orders.mmd)

Nguồn sửa: [core-flows.json](core-flows.json). Sinh/kiểm bằng `python -X utf8 scripts/design_diagrams.py --write` / `--check` từ root. SVG/PNG được vẽ trực tiếp từ cùng JSON, không tuyên bố đã chạy Mermaid engine. [Kiến trúc và giới hạn](../../docs/06-system-design/SYSTEM_ARCHITECTURE.md).

## Cân bằng Context → Level 0

Core projection giữ sáu nhóm ngoài và đủ12 cổng CTX-001/chiều, chia payload thành các mục có tên. `DF-007` thêm chi tiết tiêu chí xem báo cáo theo FR-027/PROC-014 (refinement của thao tác quản lý), không sửa nguồn CTX-001 lịch sử. `DF-001/002` chỉ trả hàng core, chưa full exchange FR-021; `DF-008` không đưa cảnh báo FR-036/dashboard FR-037/export FR-040 vào core. Chưa tự đóng policy hoặc đổi release.

| Cổng gốc | Chiều | Các phần core (phân hoạch, không nhân bản) |
|---|---|---|
| DF-001 | CUSTOMER → MODEVA | access-and-catalogue-query; customer-order-intent; customer-return-request |
| DF-002 | MODEVA → CUSTOMER | catalogue-policy-access-result; customer-order-result; customer-return-result |
| DF-003 | SALES_OPS → MODEVA | staff-order-intent; staff-source-evidence |
| DF-004 | MODEVA → SALES_OPS | staff-order-result; staff-source-result |
| DF-005 | WAREHOUSE → MODEVA | warehouse-source-evidence |
| DF-006 | MODEVA → WAREHOUSE | warehouse-work-result |
| DF-007 | MANAGEMENT → MODEVA | management-policy-and-view-intent; management-order-decision; management-stock-return-decision |
| DF-008 | MODEVA → MANAGEMENT | management-policy-work; management-order-work; management-stock-return-work; management-core-report-audit |
| DF-009 | MODEVA → CARRIER_MOCK | carrier-intent |
| DF-010 | CARRIER_MOCK → MODEVA | carrier-source-result |
| DF-011 | MODEVA → PAYMENT_MOCK | payment-intent |
| DF-012 | PAYMENT_MOCK → MODEVA | payment-source-result |

## Từ điển luồng Level 0

| ID | Từ → đến | Dữ liệu | Mục payload / cổng gốc |
|---|---|---|---|
| DF-001.a | CUSTOMER → P1 | Tiêu chí hàng / dữ liệu phiên | access-and-catalogue-query; DF-001 |
| DF-001.b | CUSTOMER → P2 | Giỏ / đặt / sửa / hủy / tra đơn | customer-order-intent; DF-001 |
| DF-001.c | CUSTOMER → P3 | Đề nghị trả / bằng chứng core | customer-return-request; DF-001 |
| DF-002.a | P1 → CUSTOMER | Hàng / giá / policy / phiên đúng scope | catalogue-policy-access-result; DF-002 |
| DF-002.b | P2 → CUSTOMER | Tổng / đơn / trạng thái của mình | customer-order-result; DF-002 |
| DF-002.c | P3 → CUSTOMER | Tình trạng / việc chờ hàng trả | customer-return-result; DF-002 |
| DF-003.a | SALES_OPS → P2 | Đơn quầy-social / sửa / bàn giao | staff-order-intent; DF-003 |
| DF-003.b | SALES_OPS → P4 | Nguồn thu-giao / yêu cầu đối soát | staff-source-evidence; DF-003 |
| DF-004.a | P2 → SALES_OPS | Đơn hiện hành / lượng / việc chờ | staff-order-result; DF-004 |
| DF-004.b | P4 → SALES_OPS | Thu-giao / posting / đối soát | staff-source-result; DF-004 |
| DF-005 | WAREHOUSE → P3 | Thực nhận / kiểm / đề nghị điều chỉnh | warehouse-source-evidence; DF-005 |
| DF-006 | P3 → WAREHOUSE | Phiếu soạn / lượng / chênh lệch | warehouse-work-result; DF-006 |
| DF-007.a | MANAGEMENT → P1 | Danh mục / quyền / tiêu chí quản lý | management-policy-and-view-intent; DF-007 |
| DF-007.b | MANAGEMENT → P2 | Quyết định sửa-hủy đơn có quyền | management-order-decision; DF-007 |
| DF-007.c | MANAGEMENT → P3 | Quyết định kho / trả / hoàn có quyền | management-stock-return-decision; DF-007 |
| DF-008.a | P1 → MANAGEMENT | Kết quả / việc chờ danh mục-policy | management-policy-work; DF-008 |
| DF-008.b | P2 → MANAGEMENT | Đơn / đề nghị chờ thẩm quyền | management-order-work; DF-008 |
| DF-008.c | P3 → MANAGEMENT | Kho / hàng trả / chênh lệch chờ xử lý | management-stock-return-work; DF-008 |
| DF-008.d | P5 → MANAGEMENT | Báo cáo core / nguồn / audit theo quyền | management-core-report-audit; DF-008 |
| DF-009 | P4 → CARRIER_MOCK | Dữ liệu giao / chặn / tra nguồn mock | carrier-intent; DF-009 |
| DF-010 | CARRIER_MOCK → P4 | Giao / chặn / COD có nguồn mock | carrier-source-result; DF-010 |
| DF-011 | P4 → PAYMENT_MOCK | Ý định thu / hoàn có ref mock | payment-intent; DF-011 |
| DF-012 | PAYMENT_MOCK → P4 | Kết quả thu / hoàn có nguồn mock | payment-source-result; DF-012 |
| I01 | P2 → P3 | Ý định giữ / nhả / xuất theo bản | stock-order-effect-intent; nội bộ |
| I02 | P3 → P2 | Kết quả kho / nguồn / bản hiện hành | stock-order-effect-result; nội bộ |
| I03 | P2 → P4 | Ý định thu-giao / đơn / snapshot | order-money-delivery-intent; nội bộ |
| I04 | P4 → P2 | Nguồn thu-giao / posting / việc chờ | order-money-delivery-result; nội bộ |
| I05 | P1 → P5 | Tiêu chí báo cáo / scope đã kiểm | scoped-report-audit-query; nội bộ |
| I06 | P3 → P4 | Hồ sơ trả / duyệt / đề nghị hoàn | approved-return-refund-evidence; nội bộ |
| I07 | P4 → P3 | Kết quả hoàn / posting / việc chờ | return-refund-result; nội bộ |
| S01 | D1 → P1 | Danh tính / hàng / giá / policy | Danh tính / hàng / giá / policy; nội bộ |
| S02 | P1 → D1 | Danh tính / danh mục / policy có bản | Danh tính / danh mục / policy có bản; nội bộ |
| S03 | P1 → D5 | Audit truy cập / danh mục / quyền | Audit truy cập / danh mục / quyền; nội bộ |
| S04 | D1 → P2 | Scope / SKU / rule giá-quota / bản | access-policy-context; sku-price-quota-rules; nội bộ |
| S05 | P2 → D1 | Quota cam kết / nhả theo nguồn | Quota cam kết / nhả theo nguồn; nội bộ |
| S06 | D2 → P2 | Giỏ / đơn / intent / bản hiện hành | Giỏ / đơn / intent / bản hiện hành; nội bộ |
| S07 | P2 → D2 | Giỏ / đơn snapshot / intent kết quả | Giỏ / đơn snapshot / intent kết quả; nội bộ |
| S08 | P2 → D5 | Audit đơn / quyết định / nguồn | Audit đơn / quyết định / nguồn; nội bộ |
| S09 | D1 → P3 | SKU / policy / thẩm quyền | SKU / policy / thẩm quyền; nội bộ |
| S10 | D3 → P3 | Tồn / giữ / chứng từ / hồ sơ trả | Tồn / giữ / chứng từ / hồ sơ trả; nội bộ |
| S11 | P3 → D3 | Tác động kho / hồ sơ trả có nguồn | Tác động kho / hồ sơ trả có nguồn; nội bộ |
| S12 | P3 → D5 | Audit kho / kiểm / duyệt trả | Audit kho / kiểm / duyệt trả; nội bộ |
| S13 | D1 → P4 | Policy tiền / quyền / scope | Policy tiền / quyền / scope; nội bộ |
| S14 | D4 → P4 | Intent / receipt / trần / việc chờ | Intent / receipt / trần / việc chờ; nội bộ |
| S15 | P4 → D4 | Nguồn / posting / intent kết quả | Nguồn / posting / intent kết quả; nội bộ |
| S16 | P4 → D5 | Audit tiền / giao / đối soát | Audit tiền / giao / đối soát; nội bộ |
| S17 | D1 → P5 | Định nghĩa / sản phẩm / scope | Định nghĩa / sản phẩm / scope; nội bộ |
| S18 | D2 → P5 | Đơn / snapshot / mốc có nguồn | Đơn / snapshot / mốc có nguồn; nội bộ |
| S19 | D3 → P5 | Tồn / chứng từ / nhận-kiểm trả | Tồn / chứng từ / nhận-kiểm trả; nội bộ |
| S20 | D4 → P5 | Thu / hoàn / giao / coverage | Thu / hoàn / giao / coverage; nội bộ |
| S21 | D5 → P5 | Audit đã lọc theo quyền | Audit đã lọc theo quyền; nội bộ |

## Cân bằng Level 0 → Level 1 của 2.0

| Cổng cha | Cổng con giữ cùng endpoint ngoài, chiều và payload |
|---|---|
| DF-001.b | C_DF-001.b: CUSTOMER → bước 21 [customer-order-intent] |
| DF-002.b | C_DF-002.b: bước 23 → CUSTOMER [customer-order-result] |
| DF-003.a | C_DF-003.a: SALES_OPS → bước 21 [staff-order-intent] |
| DF-004.a | C_DF-004.a: bước 23 → SALES_OPS [staff-order-result] |
| DF-007.b | C_DF-007.b: MANAGEMENT → bước 21 [management-order-decision] |
| DF-008.b | C_DF-008.b: bước 23 → MANAGEMENT [management-order-work] |
| I01 | C_I01: bước 22 → P3 [stock-order-effect-intent] |
| I02 | C_I02: P3 → bước 22 [stock-order-effect-result] |
| I03 | C_I03: bước 22 → P4 [order-money-delivery-intent] |
| I04 | C_I04: P4 → bước 22 [order-money-delivery-result] |
| S04 | C_S04.a: D1 → bước 21 [access-policy-context]; C_S04.b: D1 → bước 22 [sku-price-quota-rules] |
| S05 | C_S05: bước 22 → D1 [Quota cam kết / nhả theo nguồn] |
| S06 | C_S06: D2 → bước 22 [Giỏ / đơn / intent / bản hiện hành] |
| S07 | C_S07: bước 22 → D2 [Giỏ / đơn snapshot / intent kết quả] |
| S08 | C_S08: bước 22 → D5 [Audit đơn / quyết định / nguồn] |

Hai luồng con L01/L02 chỉ nằm trong 2.0, không được phát sinh cổng cha mới. Checker so khớp multiset `(endpoint ngoài, chiều, payload item)` cho từng cổng; kiểm không chứng minh nội dung nghiệp vụ đã chạy. Thực thi quyền dùng policy server dùng chung cho mọi tiến trình, không chỉ 1.0.
