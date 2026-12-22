# MODEVA — Thiết kế trạng thái web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-102 |
| Phần / trạng thái | bước 06.04 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |

[State SVG](../../diagrams/uml/core-order-states.svg) · [PNG](../../diagrams/uml/core-order-states.png) · [PlantUML](../../diagrams/uml/core-order-states.puml). Tái dùng nguyên8 state/12 cạnh từ [order-payment-model.json](../05-business-rules/order-payment-model.json); không tạo cạnh hoặc authority mới. Trường initial=Pending ở nguồn là candidate mô hình, không chốt mọi kênh phải bắt đầu Pending; mốc tạo vẫn theo policy. Hình bỏ initial/final Order để tránh hiểu Cancelled hoặc Completed là đã hết mọi nghĩa vụ.

## Chuyển trạng thái có guard

| ID | Từ → đến | Guard nguồn | Tác động kho | Policy conditional |
|---|---|---|---|---|
| T01 | Pending → Confirmed | Nội dung khách đồng ý, cam kết/nguồn/quyền hợp lệ; không đồng nghĩa đã thu. | none | Không, vẫn cần quyền/nguồn |
| T02 | Confirmed → Processing | Người xử lý đúng scope nhận xử lý; queue/owner riêng với trạng thái đơn. | none | Không, vẫn cần quyền/nguồn |
| T03 | Processing → Shipping | Bàn giao thực có nguồn, kiểm bản/hủy/tồn; ghi xuất đúng phần một lần. | issue_once | Không, vẫn cần quyền/nguồn |
| T04 | Shipping → Delivered | Có bằng chứng giao hợp lệ; claim trái nguồn giữ việc xác minh, COD theo dõi riêng. | none | Không, vẫn cần quyền/nguồn |
| T05 | Delivered → Completed | Điều kiện hoàn tất và authority được quyết định; thiếu policy giữ Delivered/việc chờ. | none | Có |
| T06 | Pending → Cancelled | Đủ điều kiện hủy trước ra shop, tái kiểm cạnh tranh handoff và bản; nhả R đúng phần. | release_remaining_once | Không, vẫn cần quyền/nguồn |
| T07 | Confirmed → Cancelled | Như T06, giữ snapshot/lịch sử và nghĩa vụ tiền nếu có. | release_remaining_once | Không, vẫn cần quyền/nguồn |
| T08 | Processing → Cancelled | Như T06; soạn xong chưa đồng nghĩa đã ra shop, bất định phải tra. | release_remaining_once | Không, vẫn cần quyền/nguồn |
| T09 | Delivered → Returned | Chỉ khi định nghĩa trả ở cấp toàn đơn, policy và bằng chứng nhận/kiểm đủ; chưa chốt thì chưa chuyển. | return_receipt_separate | Có |
| T10 | Completed → Returned | Chỉ nếu policy cho phép hậu mãi sau hoàn tất và đủ điều kiện cấp toàn đơn; chưa chốt thì chưa chuyển. | return_receipt_separate | Có |
| T11 | Shipping → Returned | Candidate cho hàng giao thất bại thực quay về: cần chốt định nghĩa Returned và nguồn nhận/kiểm; callback đơn lẻ không đủ. | return_receipt_separate | Có |
| T12 | Processing → Delivered | Nhận trực tiếp/quầy: có bằng chứng khách thực nhận đúng phần hàng, quyền/bản/tiền theo phương thức đủ; loại trừ hủy cạnh tranh. Không tạo carrier/Shipping giả. | issue_once | Có |

Đây là handler theo action, không endpoint patch state tùy ý. Source/handoff/phiên/quyền/bản phải được tái kiểm tại critical write cùng fence bước 06.02. State/trạng thái queue/phân công/việc cần làm là các chiều khác nhau. T01 không giữ/thu lần hai; soạn/label không là T03; T12 chỉ direct handover có policy/bằng chứng, không tạo Shipping/carrier giả.

## Tiền, trả hàng và chứng từ kho

| Đối tượng | Nhãn thiết kế / dữ liệu | Guard cần giữ |
|---|---|---|
| Payment | Source state và internal posting riêng | Return browser không là đã thu; nguồn confirmed nhưng posting unknown chưa là hoàn tất ghi. Capture muộn sau hủy giữ nghĩa vụ, không revive Order/SKU |
| Refund | Source not_sent/pending/confirmed/failed/unknown; internal requested/reserved/posted/posting_unknown/released/rejected; budget none/pending/confirmed | Approval là cấu trúc/quyết định riêng, không thêm enum Approved tùy ý. Trần C−Rf−P tại nhận thực hiện; source confirmed +posting unknown vẫn P; posting đủ chuyển P→Rf một lần, không đếm hai bucket |
| Return case | requested/under_review/accepted/rejected/received/closed | Request, xét eligibility, thực nhận, kiểm và hoàn là việc riêng. Đã nhận một phần không ép toàn Order Returned; closed cần đủ điều kiện, không tự từ refund |
| Stock document | draft/received/inspected/approved/applied/rejected/pending_review | Nhãn document không tự là balance. Thực nhận/đạt/lỗi/chờ và nguồn áp phải rõ. Nhận H và H→Q là hai effect khác, không nhập vật lý lần hai |
| Stock allocation | Q gồm R; A=Q−R, H/I ngoài Q | Giữ R+q; nhả trước xuất R−q/Q giữ; xuất Q−q/R−q; hàng quay về có nhận/kiểm riêng. Không dùng Cancelled/Refunded/callback làm nguồn cộng kho |

Các nhãn trên giữ đúng schema [MongoDB dictionary](DATA_DICTIONARY.md), không đặt thứ tự chuyển enum để thay rule nghiệp vụ. [Payment/refund rules](../05-business-rules/PAYMENT_RULES.md), [return rules](../05-business-rules/RETURN_REFUND_RULES.md), [inventory rules](../05-business-rules/INVENTORY_RULES.md) và [10 Sequence chi tiết](../../diagrams/uml/sequences/README.md) giải thích từng guard. Chưa runtime state engine hoặc test transaction.

## Activity và kết quả trên giao diện

[27 Activity và27 Sequence](../../diagrams/uml/functions/README.md) đủ27 UC/31 FR core; mỗi Activity đúng1 final trong System, các nhánh hợp nhất bằng merge. Hai bản checkout cũ cũng đã cập nhật theo yêu cầu mới. Final chỉ kết thúc lượt tương tác, không tự đóng pending/reconciliation/refund hoặc chuyển Order Completed.

UI phải phân biệt đã biết/thực hiện xong, bị từ chối/xung đột và đang xác minh; giữ tham chiếu/input an toàn và đường tra cùng ý định khi không biết commit. Không dùng spinner vô hạn hoặc toast thành công giả. Không thu/hoàn/nhập lại vì timeout. Ô C thiếu authority/policy/reviewer độc lập giữ deny/chờ.24 OQ chưa đóng,15 nhánh RTM thiếu BRL trực tiếp/11 FR và quantitative NFR010/011 Blocked vẫn theo review.

Chỉ thiết kế/mô phỏng; App/API/MongoDB/transaction/race/recovery/permission/UX/UAT/gate8/deploy Not Run.
