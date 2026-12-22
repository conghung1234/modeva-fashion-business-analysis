# MODEVA — Decision Tables core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-082 |
| Phần / trạng thái | bước 04.07; Draft/Proposed, mô phỏng |

Y=đủ/đúng, N=không đủ/sai, U=chưa xác định, dấu `-`=không ảnh hưởng kết quả dòng đó. Điều kiện đánh giá theo thứ tự cột, không đọc thông tin riêng tư trước kiểm quyền. Mỗi tổ hợp khớp đúng một dòng; thiếu dữ liệu không chuyển thành N/0. Đây là quyết định kỳ vọng để thiết kế, chưa test ứng dụng.

Nguồn: [decision-tables.json](decision-tables.json), [BRL](BUSINESS_RULES_CATALOGUE.md), [quyền](ROLE_PERMISSION_MATRIX.md), [OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md). Kiểm liệt kê đủ108 tổ hợp đầu vào bằng [pipeline](../../scripts/decision_state_pipeline.py), không chứng minh policy đã được duyệt.

<a id="dt-01"></a>
## DT-01 — Chốt đơn và retry

**BRL:** [BRL-004](BUSINESS_RULES_CATALOGUE.md#brl-004), [BRL-015](BUSINESS_RULES_CATALOGUE.md#brl-015), [BRL-016](BUSINESS_RULES_CATALOGUE.md#brl-016), [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017).

Valid bao gồm quyền, field/bản, SKU thực bán, giá đồng ý, quota và các kiểm nhất quán lúc ghi. Nhiều kênh dùng cùng kiểm, không chỉ query trước.

| Dòng | Quyền/proof/phạm vi đủ? | Ý định cũ | Kiểm SKU/giá/quota/snapshot tại commit | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | N | - | - | Từ chối truy cập/thao tác, không tiết lộ đơn cũ. |
| 2 | U | - | - | Chờ đủ proof/policy, chưa ghi cam kết. |
| 3 | Y | Found | - | Trả/tra kết quả gốc, không thêm đơn/R/quota/thu. |
| 4 | Y | Unknown | - | Giữ việc tra ý định gốc, chưa gửi lệnh mới. |
| 5 | Y | New | Invalid | Nêu thay đổi/thiếu SKU hoặc quota, lấy xác nhận mới khi cần. |
| 6 | Y | New | Unknown | Thông báo chưa xác định, tra trước retry; không hứa đã đặt/đã thất bại chắc. |
| 7 | Y | New | Valid | Ghi chung cam kết hợp lệ một lần, trả tham chiếu và snapshot được xác nhận. |

<a id="dt-02"></a>
## DT-02 — Xét hủy theo mốc giao

**BRL:** [BRL-023](BUSINESS_RULES_CATALOGUE.md#brl-023), [BRL-024](BUSINESS_RULES_CATALOGUE.md#brl-024), [BRL-025](BUSINESS_RULES_CATALOGUE.md#brl-025), [BRL-029](BUSINESS_RULES_CATALOGUE.md#brl-029).

Y ở kết quả cuối chỉ được dùng sau tái kiểm cạnh tranh hủy–bàn giao. Tiền và khôi phục quota vẫn theo nguồn/policy riêng, không tự refund.

| Dòng | Authority/phạm vi xét hủy đủ? | Bằng chứng hàng ra shop | Eligibility/policy hủy trước giao | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | N | - | - | Không quyết định hủy; giữ request hợp lệ nếu người gửi có quyền gửi. |
| 2 | U | - | - | Chờ authority/policy, không nhả tồn/quota. |
| 3 | Y | Left | - | Xử lý chặn/thu hồi/hậu mãi theo bằng chứng, chưa ép Cancelled/nhả R đã xuất. |
| 4 | Y | Unknown | - | Tra bàn giao gốc, giữ khả năng hàng đã ra shop dù Shipping chưa ghi. |
| 5 | Y | NotLeft | N | Ghi từ chối có lý do, giữ đơn và lịch sử request. |
| 6 | Y | NotLeft | U | Chờ eligibility, chưa Cancelled hoặc nhả. |
| 7 | Y | NotLeft | Y | Xác nhận hủy theo bản/mốc nhất quán với handoff; nhả đúng R chưa xuất một lần, Q không tăng. |

<a id="dt-03"></a>
## DT-03 — Xét nhận thực hiện hoàn mock

**BRL:** [BRL-028](BUSINESS_RULES_CATALOGUE.md#brl-028), [BRL-029](BUSINESS_RULES_CATALOGUE.md#brl-029), [BRL-030](BUSINESS_RULES_CATALOGUE.md#brl-030).

Số đề nghị phải dương, đúng đơn/nguồn tiền; bằng trần được xét nếu đủ mọi điều kiện. Capture−confirmed refund−pending obligations là số tối đa. Bảng không xác nhận tiền hoàn đã thành công.

| Dòng | Capability/authority/reviewer đủ? | Khoản thu gốc được xác nhận | Số đề nghị trong trần còn hoàn | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | N | - | - | Từ chối approve/execute; request vẫn có thể được lưu theo quyền khác. |
| 2 | U | - | - | Chờ đủ policy/reviewer; hai account cùng người chưa đủ phân tách. |
| 3 | Y | N | - | Không nhận hoàn từ khoản chưa thu. COD xác minh chưa thu không tạo capture. |
| 4 | Y | U | - | Đối soát nguồn thu, không coi chưa rõ là0 hoặc được hoàn. |
| 5 | Y | Y | N | Từ chối vượt trần/giá trị không hợp lệ, giữ lý do. |
| 6 | Y | Y | U | Tra capture/hoàn xác nhận/nghĩa vụ pending trước nhận thực hiện. |
| 7 | Y | Y | Y | Nhận nghĩa vụ đúng trần nhất quán một lần; thực hiện/tra Payment mock bằng tham chiếu gốc. |

<a id="dt-04"></a>
## DT-04 — Nhận kho và phân loại

**BRL:** [BRL-012](BUSINESS_RULES_CATALOGUE.md#brl-012), [BRL-017](BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-021](BUSINESS_RULES_CATALOGUE.md#brl-021), [BRL-031](BUSINESS_RULES_CATALOGUE.md#brl-031).

Bảng dùng cho từng phần phân loại của cùng receipt, không coi8 đạt+1 lỗi là hai lần nhận vật lý. Đối ứng I chỉ cho phần đúng nguồn hàng đang về, hàng trả có nguồn riêng.

| Dòng | Quyền/nguồn nhận/SKU/lượng hợp lệ? | Operation nhận | Kết quả kiểm nhận | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | N | - | - | Không ghi nhập hợp lệ; hàng chưa rõ SKU giữ cách ly theo nguồn, không gán SKU gần giống. |
| 2 | U | - | - | Giữ phần chờ xác minh, không tăng A. |
| 3 | Y | Old | - | Tra/trả lần nhận gốc, không cộng Q/H hoặc giảm I lần nữa. |
| 4 | Y | Unknown | - | Tra nguồn nhận cũ trước ghi lại, chưa tăng A. |
| 5 | Y | New | Good | Ghi nhận đúng lượng đạt vào Q; đối ứng I đúng phần giao từ nguồn, A theo Q−R. |
| 6 | Y | New | Bad | Ghi lượng lỗi vào H, không tăng A; ghi claim/phần thiếu riêng. |
| 7 | Y | New | Unknown | Giữ lượng chờ kiểm ở H, không tăng A; kiểm sau dùng H→Q, không nhập mới. |
