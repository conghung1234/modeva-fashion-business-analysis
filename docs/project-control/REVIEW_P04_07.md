# Review bước 04.07 — Quy tắc, quyết định và trace cho thiết kế web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-022 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core và review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | bước 04.07, không tự thực hiện bước 05.01 hoặc lập trình ứng dụng |

## Đầu ra và quyết định

- [38 BRL](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), DOC-SPEC-081, nhóm81 mệnh đề UC/Rn. Có trace ngược từng UC/story, giữ nguyên nguồn/40 stories/120 AC. BRL là refinement đề xuất, không xác nhận policy thật.
- [4 Decision Tables](../04-requirements-specification/DECISION_TABLES.md), DOC-SPEC-082: chốt/retry, hủy, hoàn mock, nhận kho. 28 dòng/108 tổ hợp bao phủ duy nhất, có unknown/deny/chờ.
- [State model](../../diagrams/uml/states.md), DOC-SPEC-083:8 trạng thái nguồn/11 cạnh candidate, PNG/SVG/PlantUML/JSON. Điều kiện Completed/Returned/Pending-Confirmed và POS cần quyết định trước triển khai; chưa state machine cuối cùng mọi kênh.
- [Change Request Log](../04-requirements-specification/CHANGE_REQUEST_LOG.md), DOC-SPEC-084: revision D1/D2 có nguồn,0 CR chính thức; không gắn Approved giả khi chưa baseline.
- [Validation và UI handoff](../04-requirements-specification/REQUIREMENT_VALIDATION.md), DOC-SPEC-085: checklist và ánh xạ18 loại đầu ra Phase4. UI direction core gọn, rõ SKU/tổng tiền/việc chờ, mobile/keyboard/error states; ba đường trình bày mô phỏng tương lai. Chưa thiết kế màn hình chi tiết/prototype hoặc kiểm UX thực tế.
- [RTM](../04-requirements-specification/RTM.md), DOC-SPEC-086 và hai workbook ở exports/excel:41 FR/103 đường FR×UC×US;39 yêu cầu khác giữ riêng; catalogue80 dòng/19 trường nguồn. Không gán Screen/API/TC giả, AC mapping ở mức story cần rà từng criterion khi viết TC.

DEC-078 mở phần này theo yêu cầu ưu tiên core/đẹp/dễ dùng/dễ trình bày. Không đổi giả định kinh doanh, nguồn, release, role hoặc 24 OQ. Có đủ18 loại tài liệu theo cấu trúc, chưa đồng nghĩa toàn phạm vi đầy đủ/baselined:5 UC ngoài core hoãn chi tiết,10 FR ngoài core chưa stories,100 TC còn phần sau. Lần cấp mới BRL-039/US-041/AC-121/DOC-SPEC-087.

## Kiểm đã thực hiện

| Kiểm | Kết quả thật / phạm vi |
|---|---|
| Rules pipeline | Passed38 ID/text duy nhất,81/81 mệnh đề nguồn có mapping, catalogue source-view khớp |
| Story/UC pipelines | Passed40 US/120 AC,27 UC; role/FR/action/rule/OQ/anchor có thật, view khớp nguồn |
| Decision/state pipeline | Passed108 tổ hợp đầu vào, không gap/overlap;8 state/11 cạnh có guard/known ID, không cạnh sau giao→Cancelled tự động; source-view khớp |
| Trace pipeline | Passed41 FR/103 paths,39 yêu cầu khác;31 core FR/40 US/120 AC có nguồn; downstream Planned/Not Started/Not Run |
| Source preservation độc lập | Passed so HEAD đầu lượt2c49c66: CSV80 yêu cầu, UC JSON, US/AC JSON, backlog JSON, access-policy, functional-details và ASSUMPTIONS không đổi |
| Excel Artifact Tool | Đã xuất/reopen2 XLSX; đối chiếu mọi giá trị/formula với JSON/CSV,5 tables/filter được giữ; không formula error trong authored ranges; giữ literal text và HYPERLINK nguồn |
| XLSX package độc lập | Passed XML parse, mỗi sheet1 pane/1 tablePart, mỗi table autoFilter, không cached error cell; không vá file export bằng thư viện khác |
| Microsoft Excel thực tế | COM mở chỉ đọc2 file thành công, không lưu thay đổi. RTM:FR_trace104×17, Other_requirements40×10, Read_me13×2; Catalogue:Requirements81×19, Read_me8×2 (gồm header). Tất cả5 sheet có table/filter/FreezePanes; split1 hàng/3 cột cho FR_trace,1/1 cho các sheet còn lại |
| Xem hình | Đã xem state PNG và preview5 sheet qua các khối cột, cả notes/nguồn. Sửa vị trí nhãn T06…T08 cho rõ; header/body đọc được, đường dẫn nguồn có nhãn |
| Regression liên quan | Requirements/story/UC/backlog/rules/decision-state/trace pipelines và check_documents theo lệnh cuối lượt; không rerun Modeler/XSD/PlantUML vì các nguồn BPMN/Activity/Sequence không đổi |

Kiểm cuối Passed181 Markdown/137 business Document ID duy nhất/10776 local links và explicit anchors; UTF-8/replacement-character/limited secret-pattern và staged diff check Passed. Các nguồn Phase1/2/3/BPMN/Activity/Sequence không đổi theo Git diff. Script kiểm tài liệu ban đầu đi vào junction node_modules dùng cho builder; đã gỡ riêng junction tạm an toàn, giữ runtime gốc, chạy lại Passed. Không đổi nội dung dependency để né lỗi. WASM fallback của builder không chặn export/reopen.

## Giới hạn để phần thiết kế tiếp tục đúng

RTM giữ15 đường chưa có BRL trực tiếp theo join chặt, thuộc11 FR (6 core và5 ngoài core). Điều đó không có nghĩa cả11 FR thiếu rule ở mọi nhánh. Riêng FR-004 chưa có BRL trực tiếp ở các mệnh đề UC/Rn hiện tại; cần refinement từ luồng tiếp nhận trước code. Các nhánh core có UC nhưng chưa story riêng cũng hiển thị Planned, không tạo story cho đủ bảng. Không gọi source coverage là business validation hay AC→TC coverage.

OQ8 partial Proposed/16 Open/0 Closed giữ nguyên. NFR-010/011 định lượng Blocked OQ-021/022. Request/approve/execute, nguồn tiền/posting, Q/R/H/I, hủy–handoff, receipt retry, báo cáo gross/fee/net và Admin technical đều giữ ranh giới cũ. Mẫu Activity final ở System, Sequence1 actor+4 object và Use Case boundary/actor giữ nguyên; state model không thay ba mẫu đó.

Application/permission/transaction/race/recovery/accessibility/E2E/UAT/gate8 **Not Run**. Chưa có code, API, Screen ID, TC, build hoặc deploy. Không có CR Approved, reviewer/khách hàng thật hoặc hiệu quả vận hành được đo. Đây là điểm bàn giao để tiếp tục phân tích rule core còn cần rồi thiết kế, không tự tuyên bố Ready cho production.

## Git và bước tiếp theo

A `6a186ed` rules/trace; B `60b41e7` decision/state; C `7eb1d33` validation/UI handoff/RTM/Excel đã commit/push và đối chiếu local HEAD=remote main từng nhóm. D README/review/tracking/trace prose sau kiểm, hash cuối tra Git log/remote để tránh tự tham chiếu. Không force hoặc rewrite lịch sử.

Chỉ tiếp bước 05.01 khi người dùng giao: rule biến thể/SKU/tồn, hai khách mua SKU cuối, kiểm kê/điều chỉnh và decision tables theo core, tận dụng BRL đã có. Cảnh báo đầy đủ ngoài core vẫn giữ release gốc. Không tự mở phần tiếp hoặc code trước gate8.
