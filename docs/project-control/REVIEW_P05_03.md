# Review bước 05.03 — Khuyến mãi và trả hàng core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-025 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core/review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | bước 05.03; chưa bước 05.04, workflow đổi/full stacking hoặc application code |

## Đầu ra

- [Promotion Rules](../05-business-rules/PROMOTION_RULES.md), DOC-SPEC-093:minimum/cap/căn cứ giảm/phí/rounding, một mã core/tương thích giảm sản phẩm, hiệu lực/quota tổng-theo khách và restoration có nguồn. Không tự reset usage hoặc bật lại campaign hết hạn.
- [Return Refund Rules](../05-business-rules/RETURN_REFUND_RULES.md), DOC-SPEC-094:scope/lượng/thời hạn/ngoại lệ, giữ case từ chối, nhận kiểm và eligibility khác saleability; hết size/chênh lệch có consent ở boundary ngoài core. Tái dùng inventory/payment/refund, không tự hoàn/nhập kho/khôi phục coupon.
- [Promotion Return Decision Tables](../05-business-rules/PROMOTION_RETURN_DECISION_TABLES.md), DOC-SPEC-095:3 bảng/21 dòng/81 tổ hợp;19 fixture/3 lịch sử quota kỳ vọng;6 trace story-FR-UC-AC có thật.
- [Catalogue BRL](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md):version0.4,38 definitions/ID/UC-Rn giữ nguyên; thêm7 refinement link bước 05.03. Lũy kế34 link trên23 BRL, không cấp ID trùng để đủ số.

Nguồn chỉnh sửa: Promotion Rules và Return Refund Rules viết trực tiếp, [promotion-return-model.json](../05-business-rules/promotion-return-model.json)/[pipeline](../../scripts/promotion_return_pipeline.py) sinh/kiểm decision view; [business-rules.json](../04-requirements-specification/business-rules.json)/[rules pipeline](../../scripts/rules_pipeline.py) sinh catalogue. Mã chỉ kiểm mô hình tài liệu, không commerce service hoặc application code.

## Kiểm đã thực hiện

| Kiểm | Kết quả thật / giới hạn |
|---|---|
| Decision coverage | Passed81 tổ hợp, mỗi tổ hợp khớp đúng1 dòng và kết quả guard kỳ vọng; gồm replay/key conflict/rule invalid/quota chưa rõ, restoration một lần và eligibility/proof/evidence |
| Giá và biên | Passed19 fixture tổng, trong đó11 ca giá:15% cap50k/400k→350k, thay mã30k→370k, đúng/thiếu minimum1 VND, hai mã bị chặn, phần giảm lẻ chờ rounding, phí chưa rõ không0, tương thích Allowed/Unknown/Forbidden, giảm quá tiền hàng bị chặn |
| Hiệu lực/return | Fixture riêng biên[start,end) mô phỏng; quá hạn không ngoại lệ khác ngoại lệ chưa rõ, H2 kiểm1 đạt/1 lỗi cho Q1/H1, lượng vượt phần còn, hết SKU giữ lựa chọn. Không chốt W/timezone hoặc tự refund từ số món |
| Restoration | Fixture xác nhận restore đúng usage/phần một lần rồi replay giữ nguyên; campaign vẫn Expired, usage gốc còn. Partial refund/policy Unknown giữ counter và việc chờ |
| Quota histories | Passed3 lịch sử kỳ vọng:hai thứ tự tranh lượt tổng cuối, cùng khách tranh lượt theo khách dù tổng còn. Chưa transaction cạnh tranh/database lock/rollback thật |
| Trace |6 cụm US-009/036/018/030/019/029 đối chiếu đúng FR/UC/AC trong source, không sửa40 stories/120 AC hoặc tính fixture là TC |
| Regression | Requirements/rules/story/UC/backlog/decision-state/trace/inventory/order-payment/promotion-return pipelines `--check` Passed |
| Preservation độc lập | So b52b6e5:13 nguồn/view CSV/OQ/UC/US-AC/backlog/quyền/FRD source/ASSUMPTIONS/RTM/inventory/fixture inventory/payment/order-payment model không đổi.38 BRL title/text/refs và các refinement cũ giữ nguyên |
| Diagram/Excel cũ | Git diff không đổi exports/diagrams/Phase1–3. RTM41 FR/103 paths/39 yêu cầu khác và giá trị xuất giữ nguyên; không claim mới chạy Excel/UML editor/PlantUML |
| Tài liệu | Passed194 Markdown/146 business Document ID duy nhất/11025 local links và explicit anchors; UTF-8/replacement-character/limited secret-pattern và staged diff check |

Đã rà ngữ nghĩa:rule hiệu lực/basis/rounding đầy đủ mới gọi Valid; quote chưa chiếm lượt, commit cần cùng SKU/đơn/quota/snapshot. Partial return không tự hồi tố giá đơn cũ khi phần còn dưới minimum. Nhận hàng, đủ bán, đủ điều kiện hoàn, tiền và quota là tác động riêng. Mẫu giảm sản phẩm320k+1 mã30k được phép không phải lách2 mã A/B của ví dụ400k. Thiếu phí khác phí0; cap làm phần giảm nguyên không tự cần thêm rounding, phần còn lẻ chưa chọn cách làm tròn.

## Giới hạn và bàn giao UI

FR-021 workflow đổi đầy đủ và FR-041 full stacking giữ outside core; có phân tích boundary/phương án/chênh lệch để không mất nguồn, không nút đổi/stacking giả hoặc story/implementation mới. Core vẫn FR-020/022 để tiếp nhận/trả/xét hoàn. Các ví dụ minimum/cap/giới hạn/lượt/biên hiệu lực là fixture mô phỏng, không campaign hoặc policy shop đã duyệt.

24 OQ vẫn8 partial Proposed/16 Open/0 Closed; chưa tự đặt thời hạn/ngoại lệ/phí/rounding/identity/authority/reviewer/timezone. Các Given Allow/Eligible/Valid chưa xác nhận điều kiện thật đủ; thiếu thì chờ/từ chối có nguồn. NFR-010/011 định lượng vẫn Blocked. Giữ các gap RTM/state cũ, không tự tuyên bố FR-004/Completed/Returned/POS đã baseline.

UI cần một mã đang chọn, giải thích minimum/cap/giảm/phí/tổng và lý do bị chặn sát field; thay đổi tại commit giữ giỏ và xin chọn lại. Case trả tách yêu cầu/nhận kiểm/quyết định/tiền, giữ lý do từ chối và cách bổ sung, quyền kho khác duyệt hoàn. Đây là đầu vào [UI direction core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff), chưa Screen/API/prototype hoặc web chạy.

Product/API/database/concurrency/rollback/recovery/permission/UX/E2E/UAT/gate8 **Not Run**. Không tiền thật, khách hàng thật hoặc kết quả cải thiện kinh doanh đo được. PR-F/PR-H/PR-DT là nhãn cục bộ, không canonical TC/AC/BRL hoặc19 test sản phẩm Passed.

## Git và tiếp tục

A `3abe386` promotion/refinement; B `29b5458` return/refund boundary; C `8802eb1` decision/fixture/trace đã commit/push và đối chiếu local HEAD=remote main từng nhóm. D README/review/tracking/làm rõ câu rounding sau kiểm, hash cuối tra Git log/remote; không force/rewrite.

Lần cấp mới DOC-SPEC-096/BRL-039/US-041/AC-121; CR chính thức chưa cấp. Tiếp bước 05.04 khi người dùng giao:10 chỉ số báo cáo và review rules/nguồn/RTM liên quan theo core, dùng lại định nghĩa số để viết gọn. Không tự thực hiện phần tiếp hoặc code trước gate8.
