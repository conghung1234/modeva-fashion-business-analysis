# MODEVA — Quy tắc thanh toán và hoàn tiền mock cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-091 |
| Phần / phiên bản | bước 05.02 / 0.1 |
| Trạng thái | Draft/Proposed; tiền/sự kiện/chứng từ đều mô phỏng, không giao dịch thật |
| Trace | FR-011/012/013/022/026/028; UC-011/019/023/026; US-012/013/019/031/032/037/038 |

Nguồn: [FRD](../04-requirements-specification/FRD.md), [Payment/Refund/MoneyEvent](../04-requirements-specification/DATA_DICTIONARY.md), [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [BRL-017/018/019/021/028/029/030/034](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md). Dùng Payment/Carrier mock, không cấu hình gateway thật, nhập thẻ/tài khoản thật hoặc tạo giao dịch ngân hàng. Nhà cung cấp sandbox cụ thể chỉ chọn khi được giao phần tích hợp; không giả đã kết nối.

<a id="collection-and-cod"></a>
## Phương thức và nguồn thu

| Phương thức | Cần phân biệt / điều kiện |
|---|---|
| Tiền mặt quầy mock | Sales đúng scope qua cash.record_mock, Manager theo authority. Nhận300.000−trả50.000=áp đơn250.000 VND, không350.000 hoặc doanh số300.000. Số nhận/trả/áp phải có nguồn, không tin giá trị client tự gắn success |
| COD | Đơn giao thành công, carrier xác nhận thu khách, settlement và shop nhận tiền là các mốc khác nhau. cod.record_evidence/money.reconcile chỉ theo scope được giao, không mọi Sales được xác nhận tiền |
| Online mock | Người có quyền đơn/intent qua payment.start_online_mock; chỉ khởi tạo/tra. payment.ingest_mock kiểm nguồn/đơn/intent/amount/event mới đủ căn cứ thu, return page hoặc ảnh khách gửi không chứng minh paid |

Ví dụ COD mô phỏng: D1 giao hàng, D3 có nguồn settlement gross350.000−phí25.000=net325.000 VND. Không cộng gross+net thành675.000 thu. D1 chưa có nguồn thu không tự ghi đã thu; “chưa rõ” khác “đã xác minh chưa thu”. Nguồn carrier đã thu khách nhưng shop chưa nhận settlement vẫn là hai chiều cần đối soát. Không tự giảm nghĩa vụ hoàn từ350.000 xuống325.000 theo phí carrier; eligibility/phí hoàn cần policy riêng. Đây là số quản trị mô phỏng, không tuyên bố chuẩn kế toán pháp định.

<a id="source-and-posting"></a>
## Nguồn xác nhận khác ghi nội bộ

| Tình huống | Hành vi kỳ vọng |
|---|---|
| Cùng source event + cùng nội dung gửi lại | Tra/trả kết quả gốc, không thêm capture/refund/fee/settlement hoặc thu lại |
| Cùng key nhưng khác nội dung/amount/đơn | Giữ xung đột để tra, không overwrite, không event đến cuối mặc định đúng |
| Hai khoản có nguồn khác nhau cùng số tiền | Giữ riêng để xác minh, không tự gộp; có thể là khoản thu thừa cần xử lý, chưa tự refund |
| Mất phản hồi/timeout/ACK | Kết quả chưa rõ, tra intent/source cũ; không suy thất bại để charge/refund mới hoặc tự nhả kho |
| Nguồn thu/hoàn đã xác nhận, posting chưa rõ | Giữ evidence và nghĩa vụ/việc đối soát, hoàn tất ghi nội bộ theo operation gốc; không tạo khoản gửi mới vì thiếu dòng nội bộ |
| Failed/Cancelled của attempt | Chỉ kết luận không có tác động khi có nguồn đủ căn cứ; hủy intent/return page/ACK chưa đủ. Giữ lịch sử, không tự Cancelled đơn/nhả R |
| Capture đến muộn sau hủy/hết giữ | Ghi nhận nguồn thu/nghĩa vụ đúng đơn/intent cũ, không hồi Order hoặc SKU, không tự refund. Nguồn trái nhau phải đối soát có evidence |

Danh tính event theo nguồn + intent/tham chiếu + loại tác động, đối chiếu nội dung và khoản gốc; format/key/TTL do thiết kế sau quyết định. Lưu mốc xảy ra nếu biết, mốc ghi, actor/nguồn và before/after. MoneyEvent append-only, correction có nguồn/authority và liên kết bản gốc, không sửa/xóa lịch sử để cân số. System handler money.apply_event ghi từ action/nguồn hợp lệ, không app role thứ7.

<a id="payment-projections"></a>
## Nhãn trạng thái tiền đề xuất cho thiết kế

Các nhãn dưới là trạng thái **của một attempt/nguồn**, không enum database đã baseline hoặc trạng thái tổng tiền cả đơn:

| Nhãn mô hình | Ý nghĩa / UI gợi ý |
|---|---|
| NotStarted | Chưa gửi attempt mock; không tự paid |
| Pending | Đã khởi tạo, còn chờ nguồn kết quả |
| Unknown | Chưa xác định hoặc có nguồn mâu thuẫn, đang tra |
| SourceConfirmed | Có nguồn xác nhận đúng khoản/amount/event; không mặc định mọi nghĩa vụ/settlement đã xong |
| FailedConfirmed | Attempt được xác nhận thất bại theo nguồn đủ căn cứ; không xóa nguồn hoặc tác động khác đã có |
| CancelledConfirmed | Hủy attempt được xác nhận theo nguồn/policy; không đồng nghĩa hủy đơn hoặc không thể có nguồn đến muộn cần xử lý |

Posting là chiều riêng: NotPosted/PostingUnknown/Posted. Refund là workflow riêng: Requested → Approved → ExecutionPending → SourceConfirmed, hoặc Rejected/FailedConfirmed; approve/request chưa là đã hoàn. Nhãn để thiết kế, quyền/guard quan trọng hơn tên. Nếu Failed/Cancelled xuất hiện nguồn mới trái kết luận trước thì chuyển việc đối soát, giữ cả lịch sử; chỉ xác nhận kết quả mới khi đủ evidence, không dùng last-write-wins. Nguồn đã thu hợp lệ không bị xóa/downgrade bởi callback thất bại/return page đến sau.

<a id="refund-cap"></a>
## Trần hoàn và toàn phần/một phần

Với đúng khoản thu gốc và phạm vi tiền đã đối chiếu:

**L = C − Rf − P**, trong đó C là capture hợp lệ có nguồn và đủ điều kiện xét hoàn, Rf là hoàn đã được nguồn xác nhận, P là nghĩa vụ hoàn đã nhận thực hiện nhưng chưa có kết quả kết thúc chắc chắn. Ba tập khoản phải đúng scope, không cộng cùng một nghĩa vụ vào cả Rf và P. Thiếu nguồn/coverage hoặc Rf+P>C thì L chưa đủ tin để nhận yêu cầu mới; không clamp về0 để giấu lệch.

Số đề nghị q phải dương, đúng khoản/case/policy/authority, không vượt L. Duyệt là một bước kiểm; **tái kiểm và nhận nghĩa vụ q vào P nhất quán tại lúc nhận thực hiện** để hai đề nghị không dùng chung trần. Request/Approved chưa tự là capture hoặc hoàn thành. Các số tiền dưới chỉ là VND nguyên mô phỏng, không chốt quy tắc precision/rounding/phí/phân bổ của nghiệp vụ thật.

| Ví dụ mô phỏng | Kết quả kỳ vọng khi mọi guard khác đủ |
|---|---|
| C350.000, Rf0, P0; q350.000 toàn phần | Có thể nhận thực hiện, P350.000/L0; sau nguồn hoàn xác nhận chuyển nghĩa vụ đó sang Rf350.000/P0, không giải phóng trần để hoàn thêm |
| C350.000, Rf0, P0; q100.000 một phần | P100.000/L250.000; nguồn thành công cho Rf100.000/P0/L250.000 |
| C350.000, Rf100.000, bước 60.000 | L190.000; q190.000 đúng biên được xét, q190.001 vượt trần. Hoàn toàn phần C350.000 không được bỏ qua khoản đã hoàn/đang xử lý |
| COD đã xác minh chưa thu | Không có khoản capture để hoàn. Nếu chưa rõ có thu không thì chờ đối soát, không tự gán C0 |

Nguồn đã hoàn nhưng posting chưa rõ vẫn chiếm trần: hoặc đã chuyển đúng nghĩa vụ sang Rf theo nguồn, hoặc giữ nghĩa vụ đang tra ở P/đánh dấu coverage chưa rõ cho đến khi đối soát. Không trừ hai lần cùng nghĩa vụ và không giải phóng P chỉ vì ACK/timeout. Source xác nhận thất bại chắc không có hoàn mới xét giải phóng nghĩa vụ theo policy và version gốc; retry tra lại trước, không dùng nguồn thất bại của attempt khác để giải phóng.

<a id="refund-workflow"></a>
## Quyền, hoàn và tồn kho

1. Khách own/Guest đủ proof hoặc staff đúng scope gửi refund.request; lưu cả từ chối/lý do/căn cứ. Sales không được approve/execute chỉ vì ghi case.
2. Người có authority qua refund.approve xét eligibility/capture/trần/policy và reviewer khi cần. Admin technical không tự được duyệt; owner hai account chưa là hai người độc lập. Ô C thiếu điều kiện thì chờ/từ chối.
3. refund.execute_mock tái kiểm quyền/bản/trần/intent tại nhận thực hiện, ghi nghĩa vụ một lần; kết quả nguồn qua refund.ingest_mock. Khởi tạo/approve không tự ghi success.
4. Tra nguồn/kết quả cũ khi chưa rõ; đối soát và ghi nhận nội bộ cùng operation. Partial refund theo amount/case được duyệt; phân bổ dòng/phí/khuyến mãi chưa chốt phải chờ, không suy amount từ số món hoặc tự rounding.

Refund không tự Cancelled/Returned, không nhả R hoặc tăng Q/H/A. Hàng trả có thực nhận/kiểm và journal riêng theo [inventory rules](INVENTORY_RULES.md); hàng lỗi có thể đủ điều kiện hoàn nhưng vẫn cách ly. Đơn Cancelled vẫn có thể còn nghĩa vụ tiền; đơn Delivered/Completed chưa bảo đảm đủ điều kiện hoàn. Không dùng state Order làm nguồn xác nhận tiền.

<a id="payment-ui"></a>
## Đầu vào giao diện và điểm mở

Hiện riêng “Đơn hàng”, “Thanh toán/hoàn”, “Giao nhận” và việc còn. Với mock hiển thị nhãn “Thanh toán mô phỏng”. Khi Unknown/PostingUnknown, ưu tiên “Đang xác minh” và “Tra giao dịch”, giữ tham chiếu; không báo chắc thất bại/thành công hoặc khuyến khích bấm trả/hoàn lại. Nhân viên thấy capture/đã hoàn/đang xử lý/trần còn, lý do bị chặn và preview số tiền; khách chỉ xem phạm vi own/proven, không raw journal/quyền duyệt. Tái dùng [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).

OQ-001/006/007/010/019/020 còn điều kiện TTL/authority/refund policy/nguồn mock/xử lý muộn. Chưa chọn provider, hạn mức, thời hạn hoàn, phí hoặc quy tắc phân bổ; nhãn trạng thái và ví dụ thuận lợi không đóng OQ. Giao dịch nhất quán/chống lặp/trần đồng thời cần kiểm thực tế ở phase triển khai sau gate8. Đây chưa API/TC, kết quả test ứng dụng hoặc tiền thật.
