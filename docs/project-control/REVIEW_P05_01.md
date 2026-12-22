# Review bước 05.01 — SKU và tồn kho cần cho web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-023 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core và review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | bước 05.01; chưa bước 05.02, thiết kế màn hình chi tiết hoặc lập trình ứng dụng |

## Đầu ra

| Hiện vật | Nội dung / trace |
|---|---|
| [Product Variant Rules](../05-business-rules/PRODUCT_VARIANT_RULES.md), DOC-SPEC-087 | SKU đúng tổ hợp thực bán, duy nhất tại ghi, không merge mã khi normalization chưa chốt; giữ snapshot/lịch sử khi ngừng bán. Bảng size theo mẫu/đơn vị/nguồn, fixture do người soạn tạo và yêu cầu hiển thị màu/size rõ |
| [Inventory Rules](../05-business-rules/INVENTORY_RULES.md), DOC-SPEC-088 | Q/R/A/H/I, bảng9 loại sự kiện với actor/guard/tác động; cạnh tranh chiếc cuối/hủy–handoff, retry, nhận9/10/kiểm H→Q, journal và kiểm kê/điều chỉnh. Cảnh báo ngưỡng đầy đủ FR-036 vẫn ngoài core |
| [Inventory Decision Tables](../05-business-rules/INVENTORY_DECISION_TABLES.md), DOC-SPEC-089 | Hai bảng mới/14 dòng/54 tổ hợp; tái dùng DT-01/DT-04 của bước 04.07.20 fixture số học/guard và6 lịch sử kỳ vọng, có unknown/bản cũ/thiếu phần giữ/rollback mô phỏng |
| [Catalogue BRL](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md) | Giữ38 ID/text/UC-Rn, thêm11 liên kết refinement cho rules đã có, version0.2. Không cấp ID trùng, không mở rộng FR/UC/story bằng liên kết đọc thêm |

Nguồn chỉnh sửa là hai tài liệu rules viết trực tiếp, [business-rules.json](../04-requirements-specification/business-rules.json) và [inventory-fixtures.json](../05-business-rules/inventory-fixtures.json). Catalogue sinh/kiểm bằng [rules_pipeline.py](../../scripts/rules_pipeline.py); decision/fixture view qua [inventory_rules_pipeline.py](../../scripts/inventory_rules_pipeline.py). Mã kiểm chỉ rà mô hình tài liệu, không phải stock service hoặc application code.

## Kiểm đã chạy

| Kiểm | Kết quả / phạm vi thật |
|---|---|
| Số học và guard | Passed20 fixture: A=Q−R khi nguồn hợp lệ; mỗi delta khớp trước/sau; nhả chỉ R, xuất Q/R, nhận đạt/lỗi/đợt sau, H→Q, replay không thêm effect, điều chỉnh dưới R/bản cũ bị chặn. Hai fixture thiếu nguồn/bất nhất giữ A chưa rõ, không clamp về0 |
| Bảng quyết định | Passed54 tổ hợp được liệt kê; mỗi tổ hợp khớp đúng1 dòng và kết quả guard kỳ vọng, không gap/overlap |
| Lịch sử mô phỏng | Passed6 lịch sử kỳ vọng: cả hai thứ tự web/POS mua chiếc cuối, hai thứ tự hủy/handoff, một dòng giỏ thiếu và rollback mô phỏng. Không thực thi giao dịch database hoặc carrier |
| Rules/trace | Passed38 BRL/81 UC-Rn,11 refinement link file/anchor có thật, không thêm canonical BRL/AC/TC. RTM vẫn41 FR/103 paths và39 yêu cầu khác |
| Regression liên quan | Requirements/rules/story/UC/backlog/decision-state/trace/inventory pipelines `--check` Passed. Giữ80 yêu cầu,27 UC,40 stories/120 AC và dependency core |
| Preservation độc lập | So eb88634:8 nguồn/view CSV, UC JSON, US/AC JSON, backlog JSON, access-policy, functional-details, ASSUMPTIONS và RTM Markdown không đổi.38 BRL ID/title/text/refs giữ nguyên; chỉ version/refinement links thay đổi |
| Diagrams/Excel | Git diff không thay UML/BPMN hoặc exports. Không đổi ID/quan hệ/dữ liệu xuất nên workbook bước 04.07 còn đúng snapshot giá trị; không xuất lại hay tuyên bố mới chạy Excel/PlantUML/Modeler |
| Tài liệu | Passed185 Markdown/140 business Document ID duy nhất/10844 local links và explicit anchors; UTF-8/replacement-character/limited secret-pattern và staged diff check |

Đã rà ngữ nghĩa riêng: Q đã gồm R, hàng vật lý đã phân loại Q+H; nhận1 lỗi vẫn giảm I đúng phần đã nhận; nguồn hàng trả không giảm I của mua hàng khác. Phân biệt số kiểm/mốc đếm với balance sau movement, không tự duyệt/đặt lại tổng. Admin kỹ thuật và owner hai account không lách authority/reviewer. Liên kết OQ-007 dùng cho hạn mức/reviewer, OQ-010 cho điều kiện hàng trả.

Kiểm riêng helper số học đã chạy: Q2/R1 với H/I chưa rõ vẫn tính A1 khi Q/R xác minh độc lập; Q thiếu hoặc R>Q cho A chưa rõ. Kiểm nonnegative H/I của fixture hợp lệ tách riêng, không dùng thiếu I để ép A về0. Đây là ba probe mô hình bổ sung, không thêm fixture canonical hoặc test ứng dụng.

## Bàn giao UI và các điểm còn mở

Gợi ý thiết kế bám [UI direction core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff): phân biệt tổ hợp không tồn tại/hết hàng/đang xác minh; chọn lại size rõ khi đổi màu; không ô sửa tồn trong form sản phẩm. Staff có nhãn Q/R/A/H/I và nguồn/mốc theo quyền, preview tác động khi hủy/nhận/điều chỉnh, giữ dữ liệu form khi lỗi và tra kết quả cũ khi chưa rõ. Các tình huống mô phỏng đủ để giải thích lựa chọn nghiệp vụ khi có prototype, không mạo nhận đã có web chạy hay dự án khách hàng thật.

OQ24 vẫn8 partial Proposed/16 Open/0 Closed. Chưa chốt normalization/alias/đơn vị-dung sai bảng size, TTL/hết giữ, authority/hạn mức/reviewer/ngưỡng cảnh báo. Các guard Valid/Allowed là điều kiện ca kỳ vọng tương lai; không tự đóng OQ hoặc duyệt policy. FR-036 đầy đủ ngoài core giữ nguyên, chưa mở chức năng cảnh báo/auto-PO.

Không giải quyết ngoài lượt các gap RTM cũ như rule trực tiếp FR-004 hoặc semantics Completed/Returned/POS; giữ rõ để phần phù hợp xử lý. NFR-010/011 định lượng vẫn Blocked. Actual unique constraint, khóa/giao dịch/rollback/recovery, permission/API/E2E/accessibility/UAT và gate8 **Not Run**. INV-F/INV-H/INV-DT chỉ nhãn cục bộ, không tăng số TC hoặc báo Passed sản phẩm.

## Git và tiếp tục

A `222b67e` SKU/size/UI; B `130e1df` inventory/refinement; C `d44f0a0` decision tables/fixtures đã commit/push và đối chiếu local HEAD=remote main từng nhóm. D review/README/tracking sau kiểm, mã cuối tra Git log/remote; không force/rewrite.

Lần cấp mới DOC-SPEC-090/BRL-039/US-041/AC-121; chưa CR chính thức. Tiếp bước 05.02 chỉ khi người dùng giao:8 trạng thái đơn, quyền/guard/tác động kho và trạng thái tiền riêng, COD/payment mock/refund/retry; tái dùng rules có sẵn, viết gọn theo core. Không tự thực hiện phần tiếp hoặc code trước gate8.
