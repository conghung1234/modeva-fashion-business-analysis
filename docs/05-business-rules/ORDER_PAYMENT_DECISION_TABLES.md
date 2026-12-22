# MODEVA — Decision Tables đơn và thanh toán mock

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-092 |
| Phần / trạng thái | bước 05.02; Draft/Proposed, mọi số tiền/sự kiện mô phỏng |

Nguồn sửa: [order-payment-model.json](order-payment-model.json), sinh/kiểm bằng [pipeline](../../scripts/order_payment_pipeline.py). Tái dùng [ma trận8×8](ORDER_STATE_RULES.md#transition-matrix), [DT-02 xét hủy/DT-03 nhận thực hiện hoàn](../04-requirements-specification/DECISION_TABLES.md) và [bảng tồn kho](INVENTORY_DECISION_TABLES.md); không chép lại. Hai bảng dưới thêm nhận event tiền và kết thúc nghĩa vụ hoàn, không là test API/database hoặc payment thật.

Dấu `-` nghĩa điều kiện đó không đổi kết quả dòng. Valid bao gồm source/scope/đơn/intent/amount/event đúng và đủ quyền, không chỉ payload hợp lệ cú pháp. Same/Settled chỉ dùng khi cùng nguồn/nội dung/kết quả cũ; khác nội dung phải phân loại Conflict/Unknown. FailedSafeToRelease gồm xác nhận không hoàn chắc và policy/authority cho giải phóng đúng nghĩa vụ; ACK/timeout không đạt điều kiện này. Kiểm quyền trước khi tiết lộ dữ liệu riêng tư.

<a id="op-dt01"></a>
## OP-DT01 — Nhận nguồn tiền mock và event lặp

| Dòng | Nguồn/scope/intent/amount đủ tin? | Event identity/nội dung | Kết quả nguồn | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Invalid | - | - | Không xác nhận thu/hoàn từ nguồn không hợp lệ; không ghi effect tiền hoặc đổi đơn/tồn. |
| 2 | Unknown | - | - | Giữ evidence/việc tra, không gán chưa rõ thành0 hoặc success. |
| 3 | Valid | Conflict | - | Giữ cả nguồn/nội dung xung đột, không overwrite hoặc event đến cuối thắng. |
| 4 | Valid | Same | - | Tra kết quả cũ/hoàn tất posting cùng event, không gửi thu/hoàn hoặc thêm effect mới. |
| 5 | Valid | New | Success | Ghi nguồn xác nhận đúng khoản một lần; thu muộn vẫn giữ nghĩa vụ, không hồi đơn/SKU hoặc tự refund. |
| 6 | Valid | New | Failure | Ghi kết luận attempt có nguồn, không xóa capture hợp lệ hoặc tự nhả kho. |
| 7 | Valid | New | Unknown | Tra cùng intent/source, giữ nghĩa vụ đang xử lý và mức chưa rõ. |

<a id="op-dt02"></a>
## OP-DT02 — Kết thúc nghĩa vụ hoàn đã nhận thực hiện

| Dòng | Operation gốc | Kết quả hoàn có nguồn | Posting kết quả | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Unknown | - | - | Tra định danh/khoản gốc/nội dung; chưa phân bổ hoặc giải phóng trần từ event chưa map chắc. |
| 2 | Settled | - | - | Cùng nguồn/kết quả đã xử lý trả trạng thái cũ, không hoàn/giải phóng nghĩa vụ lần nữa. |
| 3 | Pending | Confirmed | Posted | Chuyển đúng nghĩa vụ P sang Rf một lần; không giải phóng trần để hoàn lại. |
| 4 | Pending | Confirmed | NotPosted | Nguồn đã hoàn: vẫn chiếm trần, tra/hoàn tất posting cũ; không gửi khoản hoàn mới. |
| 5 | Pending | Confirmed | Unknown | Giữ nguồn và nghĩa vụ/trần an toàn, không trừ trùng Rf/P hoặc gửi lại vì mất phản hồi. |
| 6 | Pending | FailedSafeToRelease | - | Chỉ giải phóng đúng nghĩa vụ khi nguồn không hoàn chắc và policy cho phép; không tạo khoản thu mới. |
| 7 | Pending | Unknown | - | Giữ P/việc tra, ACK/timeout không đủ giải phóng nghĩa vụ. |

Hai bảng14 dòng bao phủ54 tổ hợp khớp duy nhất. Bảng kết thúc hoàn không thay guard nhận thực hiện: q dương, policy/capture/trần/authority đủ và tái kiểm tại lúc ghi. SourceConfirmed + PostingUnknown vẫn chiếm trần; nếu đã đưa vào Rf thì bỏ đúng P, nếu mapping chưa chắc thì giữ nghĩa vụ/coverage chờ, không trừ trùng hoặc bỏ cả hai.

<a id="money-fixtures"></a>
## 18 fixture kỳ vọng

C/Rf/P/L và các số dưới là VND nguyên mô phỏng, không chốt precision/rounding/phí thật. L=C−Rf−P khi đủ nguồn, không âm; thiếu nguồn/bất nhất là chưa xác định. Fixture không có quan hệ nối tiếp trừ khi mô tả cùng khoản/operation; không cộng toàn bộ thành hoạt động kinh doanh thật.

| Fixture | Tình huống | Kết quả kỳ vọng |
|---|---|---|
| OP-F01 | Cash nhận300k/trả50k áp250k | Áp đơn 250.000 |
| OP-F02 | Tiền trả lớn hơn tiền nhận bị chặn | Áp đơn bị chặn, không ghi thu hợp lệ |
| OP-F03 | COD gross350k/phí25k/net325k | Gross350.000−phí25.000=net325.000; không cộng gross+net. |
| OP-F04 | Nhận hoàn toàn phần350k | C/Rf/P 350.000/0/0 → 350.000/0/350.000; L=0 |
| OP-F05 | Nguồn hoàn toàn phần xác nhận | C/Rf/P 350.000/0/350.000 → 350.000/350.000/0; L=0 |
| OP-F06 | Nhận hoàn một phần100k | C/Rf/P 350.000/0/0 → 350.000/0/100.000; L=250.000 |
| OP-F07 | Nguồn hoàn100k thành công/posting chưa rõ | C/Rf/P 350.000/0/100.000 → 350.000/100.000/0; L=250.000 |
| OP-F08 | Đúng biên trần190k được xét | C/Rf/P 350.000/100.000/60.000 → 350.000/100.000/250.000; L=0 |
| OP-F09 | Vượt trần1 VND bị chặn | C/Rf/P 350.000/100.000/60.000 → 350.000/100.000/60.000; L=190.000 |
| OP-F10 | Đề nghị0 VND bị chặn | C/Rf/P 350.000/0/0 → 350.000/0/0; L=350.000 |
| OP-F11 | COD xác minh chưa thu không có capture để hoàn | C/Rf/P 0/0/0 → 0/0/0; L=0 |
| OP-F12 | Chưa rõ capture không tự coi0 | C/Rf/P ?/0/0 → ?/0/0; L=? |
| OP-F13 | Timeout hoàn vẫn giữ pending100k | C/Rf/P 350.000/0/100.000 → 350.000/0/100.000; L=250.000 |
| OP-F14 | Thất bại chắc/policy đủ mới giải phóng100k | C/Rf/P 350.000/0/100.000 → 350.000/0/0; L=350.000 |
| OP-F15 | Replay khoản đã hoàn100k không hoàn lần hai | C/Rf/P 350.000/100.000/0 → 350.000/100.000/0; L=250.000 |
| OP-F16 | Rf+P vượt capture phải đối soát | C/Rf/P 100.000/80.000/30.000 → 100.000/80.000/30.000; L=? |
| OP-F17 | Thu350k muộn sau hủy không hồi đơn/tồn | Capture350.000 gắn nguồn cũ; Order vẫn Cancelled, Q1/R1 của cam kết khác giữ nguyên, không tự refund. |
| OP-F18 | Hai khoản có nguồn khác nhau cùng350k không auto-merge | Giữ2 nguồn độc lập tổng700.000 để đối soát; không suy toàn bộ tự đủ eligibility hoàn hoặc gộp thành1 event. |

OP-F07 nguồn đã hoàn nhưng posting chưa rõ: fixture dùng projection kinh tế đã map được nên chuyển P→Rf, L vẫn250.000. Khi projection chưa đủ tin thì giữ nghĩa vụ/chờ đối soát, không mặc định đã ghi ledger thành công. OP-F16 phát hiện Rf+P>C, không clamp L về0 để che lệch.

## Hai đề nghị hoàn cùng trần — lịch sử mô phỏng

C350.000/Rf100.000/bước 60.000 cho L190.000. Cả A và B cùng nhìn L190.000, mỗi bên xin150.000. OP-H01 A nhận thực hiện trước: P210.000/L40.000, B bị chặn khi tái kiểm. OP-H02 thứ tự đảo, B thắng và A bị chặn. Không ưu tiên người/role ngầm; cả2 đề nghị có thể được lưu/duyệt trước nhưng không cùng được nhận thực hiện vượt trần.

Đây là hai thứ tự tuần tự hóa kỳ vọng, chưa chạy hai transaction/database thật. Bộ kiểm chỉ rà số học/guard/nguồn-view; OP-F/OP-H/OP-DT là nhãn cục bộ, không TC/AC/BRL mới hoặc test sản phẩm Passed. Payment thật, bank/carrier integration, race/rollback/recovery/permission/UX/UAT còn Not Run.

## Dùng khi thiết kế giao diện

Giữ3 vùng thông tin đơn/tiền/giao; sự cố vẫn có tham chiếu và đường tra, không báo “trả lại ngay” vì timeout. Form hoàn có capture/đã hoàn/đang xử lý/trần còn, preview q và lý do bị chặn theo quyền; số chưa rõ phải hiện rõ, không0 giả. Hiển thị mock và trạng thái posting riêng khi cần xử lý, không đưa raw journal cho khách. Xem [Payment Rules](PAYMENT_RULES.md), [sơ đồ](../../diagrams/uml/order-payment-states.md) và [UI direction](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).
