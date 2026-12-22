# Review bước 05.02 — Trạng thái đơn và tiền mock cho web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-024 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core/review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | bước 05.02; chưa bước 05.03, application code, giao dịch thật hoặc giao diện chạy |

## Đầu ra

- [Order State Rules](../05-business-rules/ORDER_STATE_RULES.md), DOC-SPEC-090:8 trạng thái/ma trận64 ô,12 cạnh có actor/action/guard/tác động kho.11 cạnh bước 04.07 giữ đúng source/target/guard; T12 giao quầy/nhận trực tiếp là refinement đề xuất không tạo carrier giả. Còn5 cạnh policy conditional và mốc Pending cần baseline trước code.
- [Payment Rules](../05-business-rules/PAYMENT_RULES.md), DOC-SPEC-091:cash/COD/online mock, evidence khác posting, retry/key xung đột/nguồn muộn; trần C−Rf−P, hoàn toàn/một phần, quyền request/approve/execute và tác động kho riêng.6 nhãn attempt/nguồn tiền,3 nhãn posting là proposal, chưa enum database đã duyệt.
- [Order Payment Decision Tables](../05-business-rules/ORDER_PAYMENT_DECISION_TABLES.md), DOC-SPEC-092:2 bảng mới14 dòng/54 tổ hợp, tái dùng hủy/nhận thực hiện hoàn bước 04.07;18 fixture tiền/2 lịch sử trần hoàn kỳ vọng. Không test payment/database thật.
- [Sơ đồ đơn/nguồn tiền/posting](../../diagrams/uml/order-payment-states.md), CTRL-UML-004:PNG/SVG/PlantUML, từ cùng nguồn JSON. Giữ3 chiều độc lập; liên hệ evidence nét đứt không phải chuyển Order thành Payment. Không vẽ final giả hết nghĩa vụ, không thay các mẫu Use Case/Activity/Sequence.
- [Catalogue BRL](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md):version0.3,38 ID/title/text/UC-Rn giữ nguyên, thêm16 refinement link của bước 05.02. Lũy kế27 refinement link trên19 BRL, không cấp BRL/UC/US/AC/TC trùng.

Nguồn sửa: [order-payment-model.json](../05-business-rules/order-payment-model.json), [pipeline](../../scripts/order_payment_pipeline.py); Payment Rules viết trực tiếp. Catalogue từ [business-rules.json](../04-requirements-specification/business-rules.json)/[rules pipeline](../../scripts/rules_pipeline.py). Script chỉ sinh/kiểm mô hình tài liệu, không stock/payment service hoặc application code.

## Kiểm đã chạy

| Kiểm | Kết quả thật / giới hạn |
|---|---|
| Ma trận đơn | Passed8 state/64 ô; kiểm độc lập Markdown có12 Txx/8 S/44 D, không thiếu ô.11 source edges giữ nguyên, T12 Processing→Delivered có guard; action code có thật |
| Payment/posting | Passed6 nhãn nguồn/8 cạnh và3 nhãn posting/3 cạnh; source labels khớp Payment Rules, không cạnh SourceConfirmed→FailedConfirmed để xóa thu hợp lệ |
| Decision coverage | Passed54 tổ hợp/14 dòng, mỗi tổ hợp khớp đúng1 dòng và kết quả guard kỳ vọng, gồm source không hợp lệ/chưa rõ/replay/conflict và refund pending/settled/posting |
| Money fixtures | Passed18 fixture:cash nhận−trả, COD gross−fee=net, full/partial refund, đúng biên/vượt1 VND/0 VND, COD chưa thu/capture chưa rõ, timeout giữ P, nguồn thành công chuyển P→Rf không mở lại trần, failed-safe release, replay, Rf+P>C, thu muộn không hồi đơn/tồn, hai nguồn khác ID cùng tiền |
| Refund histories | Passed2 thứ tự kỳ vọng A/B nhận thực hiện150.000 từ L190.000, chỉ1 nghĩa vụ được nhận, L còn40.000. Chưa chạy transaction đồng thời/database rollback |
| Diagram | SVG parse Passed, có đủ state/edge label theo nguồn; PNG đã mở xem3 vùng/nhãn/cạnh. Source-view bytes khớp. PlantUML engine Not Run |
| Regression | Requirements/rules/story/UC/backlog/decision-state/trace/inventory/order-payment pipelines `--check` Passed |
| Preservation độc lập | So84e86a7:11 nguồn/view CSV/UC/US-AC/backlog/quyền/functional-details/ASSUMPTIONS/RTM/variant/inventory/fixture inventory không đổi.38 BRL definitions/UC-Rn và link refinement bước 05.01 giữ nguyên |
| Diagrams/Excel cũ | Git diff không đổi exports, Phase1/2/3, BPMN/Activity/Sequence hoặc nguồn states.json cũ. RTM vẫn41 FR/103 paths/39 yêu cầu khác; không đổi dữ liệu xuất nên không cần sinh workbook lại, không claim mới chạy Excel/Modeler |
| Tài liệu | Passed190 Markdown/143 business Document ID duy nhất/10919 local links và explicit anchors; UTF-8/replacement-character/limited secret-pattern và staged diff check |

Đã rà ngữ nghĩa: source đã hoàn nhưng posting Unknown vẫn chiếm trần, không cộng trùng Rf/P; COD giao/thu khách/shop nhận settlement khác nhau; phí carrier không tự giảm eligibility hoàn. Thiếu nguồn không biến0, Rf+P>C không clamp để giấu lệch. Đơn đã hủy nhận capture muộn vẫn giữ Cancelled và reservation của đơn khác, không hồi hàng hoặc tự refund. Quyền Admin kỹ thuật và owner hai account không thay authority/reviewer.

## Giới hạn và đầu vào UI

Mốc Pending/Confirmed, Completed, Returned toàn/phần/giao thất bại/sau Completed và mapping POS là proposal có guard; chưa sign-off hoặc đóng OQ.24 OQ vẫn8 partial Proposed/16 Open/0 Closed. Chưa tự đặt TTL, thời hạn hoàn/hoàn tất, authority/hạn mức/reviewer, phí/rounding/phân bổ hoặc provider. Các Given Valid/Allowed chưa xác nhận điều kiện thật đã đủ; không đủ thì deny/chờ. Giữ gap RTM cũ như FR-004, không mở full scope ngoài core.

UI cần3 nhóm đơn/tiền/giao, nhãn mock, case chờ riêng với state đơn, đường tra intent/source cũ khi Unknown/PostingUnknown. Form hoàn có capture/đã hoàn/đang xử lý/trần còn và preview q theo scope, khách không raw journal/quyền duyệt. Mô hình này cung cấp tình huống để thiết kế/trình bày, chưa prototype/Screen ID/website hoặc usability test.

NFR-010/011 định lượng vẫn Blocked. Payment thật/bank/carrier integration, API/database/concurrency/recovery/permission/UX/E2E/UAT/gate8 **Not Run**. Không tăng số TC từ OP-F/OP-H/OP-DT/Pxx/Txx; không gọi kiểm tài liệu là ứng dụng đã chống lặp hoặc hoạt động đúng trong thực tế.

## Git và tiếp tục

A `e494b4d` ma trận đơn/T12/refinement; B `b060d72` payment/refund/cash-COD; C `07676f4` decision/fixture/sơ đồ đã commit/push và đối chiếu local HEAD=remote main từng nhóm. D README/review/tracking sau kiểm, mã cuối tra Git log/remote; không force/rewrite.

Lần cấp mới DOC-SPEC-093/BRL-039/US-041/AC-121; CR chính thức chưa cấp. Tiếp bước 05.03 khi người dùng giao:promotion/return rules và bảng quyết định core, dùng lại refund/inventory đã có; không tự làm phần sau hoặc code trước gate8.
