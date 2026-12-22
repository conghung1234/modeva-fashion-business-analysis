# Review bước 05.04 — Chỉ số báo cáo và review rules core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-026 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core/review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | bước 05.04; chưa bước 06.01, app/report API/dashboard hoặc deploy |

## Đầu ra và thay đổi

- [Reporting Metrics](../05-business-rules/REPORTING_METRICS.md), DOC-SPEC-096:đúng10 chỉ số Phase5, có công thức/grain/nguồn/filter/mốc/coverage và hủy/hoàn/đổi. Phân biệt mốc ghi nhận bán Proposed, adjustment, tiền thực nhận và cohort; không tự chọn Delivered làm doanh thu.
- [Business Rules Review](../05-business-rules/BUSINESS_RULES_REVIEW.md), DOC-SPEC-097:9 nhóm rà đủ38 rule, đối chiếu BRD/SRS/FRD/MVP/BPMN/UC/US/AC/RTM; ghi cách xử lý từng mâu thuẫn/gap và điều kiện trước thiết kế/code. Không tự đổi OQ thành Closed hoặc coi full scope đã làm xong.
- [Fixture nguồn](../05-business-rules/reporting-fixtures.json) và [pipeline](../../scripts/reporting_pipeline.py):2 snapshot cùng kỳ khác as-of, chống replay/join nhân dòng, late/unknown/empty/filter/time/cohort và đối chiếu số.
- [BRD](../04-requirements-specification/BRD.md), [MVP](../04-requirements-specification/MVP_SCOPE.md), [SRS](../04-requirements-specification/SRS.md), [FRD](../04-requirements-specification/FRD.md) thêm appendix bước 05.04 từ renderer/[helper](../../scripts/phase5_handoff.py) để làm rõ Planned trong snapshot cũ. Thân gốc và nguồn requirement giữ nguyên. [PROC-014](../03-business-process-analysis/processes/PROC-014.md) chỉ thêm link refinement, không đổi BPMN XML.
- [Catalogue BRL](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md) version0.5 thêm4 refinement link reporting. Giữ38 ID/title/text/UC-Rn, lũy kế38 link trên25 rule; số link không là số rule hoặc tính năng mới.

Reporting Metrics viết trực tiếp phần định nghĩa; riêng vùng reporting-fixtures:start/end do pipeline sinh từ JSON. Sửa định nghĩa không bị generator ghi đè, sửa snapshot phải đi từ nguồn JSON. RPT/REP là nhãn mô hình cục bộ, không FR/KPI/TC canonical;10 KPI Phase1 vẫn là bộ đo mục tiêu riêng.

## Kiểm đã thực hiện

| Kiểm | Kết quả thật / giới hạn |
|---|---|
| Định nghĩa và số học |10 anchors RPT-01…10 theo thứ tự; worked example850k−70k=780k,AOV780k/3=260k,adjustment175k cho N605k. Canceled trước bán không có doanh số,4 đơn tạo/1 hủy cho25% |
| Hai snapshot | REP-S1 as-ofD3 thiếu nguồn trả/adjustment nên N/tỷ lệ trả/ranking ròng chưa xác định; phần biết780k có nhãn. REP-S2 cùng kỳ as-ofD5 đủ coverage giả định cho N605k,1/3 case hậu giao,SKU-A3/B0,1/2 khách nhận diện quay lại; không cập nhật ngược S1 |
| Tiền khác giá trị bán | Shop nhận325k COD+250k cash+180k online=755k trong kỳ; refund175k ở kỳ sau mở rộng cho580k. Không cộng gross+net hoặc trừ refund lần hai vào doanh thu thuần |
| Identity/grain | Replay toàn nguồn giữ tổng; cùng ID khác payload dừng; adjustment trùng phần vượt budget/qty gốc dù khác ID bị chặn. Hai khoản thật cùng tiền vẫn cộng đủ;2lines×2payments naive700k hoặc DISTINCT amount175k đều sai so350k đúng |
| Thời gian/filter/cohort | Source biếtD9 không vào as-ofD5; POS filter không dùng Web ngoài scope. Tách kỳ cộng được G/N; AOV gộp tử/mẫu, không trung bình ngày. Riêng kỳ điều chỉnh có N−175k hợp lệ, bỏ source giao không đổi source ghi nhận bán |
| Missing/empty/stock | Empty đã xác minh cho0, mẫu0 không áp dụng; history thiếu không tự khách mới; query/definition lỗi dừng. I chưa rõ riêng không làm A0, snapshot stock cũ không được cộng vào snapshot mới |
| Review38 BRL | Kiểm độc lập table9 nhóm chứa đúng38 rule duy nhất từ JSON, không thiếu/trùng. Gap RTM vẫn15 đường/11 FR, có cách xử lý, không gán BRL giả |
| Source-view/regression | BRD/MVP và5 view specification Passed; requirements/rules/story/UC/backlog/decision-state/trace/inventory/order-payment/promotion-return/reporting Passed. Process pipeline/check_process_artifacts Passed về source/trace/presence, không thay XSD/editor evidence |
| Preservation độc lập | Soe60b0a0:13 nguồn/view CSV/OQ/UC/US-AC/backlog/quyền/functional/business/MVP/system/data model/ASSUMPTIONS/RTM không đổi.4 thân BRD/MVP/SRS/FRD giữ nguyên trước appendix, PROC-014 chỉ note liên kết;38 BRL definitions/UC refs và refinement cũ giữ nguyên |
| Diagrams/Excel | Git diff không đổi diagrams/exports. Giá trị RTM/requirement catalogue không đổi nên không sinh workbook lại hoặc claim mới mở Excel/Modeler/PlantUML |
| Tài liệu | Passed197 Markdown/148 business Document ID duy nhất/11097 local links và explicit anchors; UTF-8/replacement-character/limited secret-pattern và staged diff check |

Probe bảo toàn ban đầu dùng cách loại note PROC-014 để lại thêm dòng trắng; đã sửa phép đối chiếu để loại đúng toàn paragraph note, không sửa thân nghiệp vụ để làm kiểm đạt. Các kiểm cuối xác nhận phần cũ nguyên văn sau chuẩn hóa CRLF.

## Giới hạn và kết luận bàn giao

10 chỉ số là định nghĩa Proposed, số là thế giới mô phỏng với coverage giả định. Nhãn revenue/recognition/AOV/cohort cần baseline OQ-005 và policy liên quan trước implementation, không chuẩn kế toán/thuế hoặc số đo kinh doanh thật. Các probe chỉ kiểm ví dụ/logic authoring, chưa SQL/API/permission enforcement, mọi bộ lọc UI hay transaction/database test.

38 rule vẫn có ý nghĩa, không thêm để đủ30.24 OQ giữ8 partial Proposed/16 Open/0 Closed; NFR-010/011 định lượng Blocked. Gap FR-004/trace trực tiếp, semantics Pending/Completed/Returned/POS, identity/rounding/TTL/window/authority/reviewer và định nghĩa thời gian còn được nêu rõ với cách xử lý trong Business Rules Review. Không tự xóa hoặc giả Resolved trước gate8.

Đủ hồ sơ phân tích Phase5 core để tiếp tục thiết kế có điều kiện; chưa Requirement Review Gate8, code, Screen/API/TC, DB/migration/seed, UX/E2E/UAT hoặc deploy. FR-021/041 và dashboard/export FR-037/040 đầy đủ vẫn ngoài core. Giữ phân quyền Admin kỹ thuật và các mẫu UML người dùng đã chốt, mock/unknown/error/empty và nguồn tra trong thiết kế.

## Git và tiếp tục

A `b253be9` định nghĩa10 chỉ số; B `1686ebb` fixture/snapshot/probe; C `696b82c` review rules/đồng bộ requirement views đã commit/push và đối chiếu local HEAD=remote main từng nhóm. D README/review/tracking sau kiểm, hash cuối tra Git log/remote; không force/rewrite.

Lần cấp mới DOC-SPEC-098/BRL-039/US-041/AC-121; CR chính thức chưa cấp. Tiếp bước 06.01 chỉ khi người dùng giao:context/architecture/component/deployment/DFD0–1 cho core, tận dụng nguồn và ràng buộc hiện có. Chưa khởi tạo ứng dụng hoặc tự bước sang UI implementation.
