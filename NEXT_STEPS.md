# Điểm tiếp tục

Phase 1, Phase 2 và P03-01 đã đủ đầu ra/review nội bộ. P03-02 chưa bắt đầu, chờ yêu cầu mới. Giữ công bố đầy đủ câu hỏi/transcript/biên bản/tình huống theo prompt, ghi rõ mô phỏng; không rewrite lịch sử hoặc gọi mô hình là quan sát doanh nghiệp thật.

Đọc PROGRESS/TASKS/DECISION_LOG/ASSUMPTIONS/PROJECT_PLAN, Scope/BO, catalogue/MoSCoW/OQ, PP/OBS/CFX và bộ P03-01: PROCESS_REGISTER.md, PROCESS_ANALYSIS.md, GAP_ANALYSIS.md, PERSONAS.md, CUSTOMER_JOURNEY.md, SYSTEM_BOUNDARY.md, process-model.json cùng context-model/SVG/PNG/Mermaid và REVIEW_P03_01. Kiểm Git để không làm lại phần đã xong. JSON process là nguồn chỉnh sửa register/analysis; JSON context là nguồn sơ đồ, không phải dữ liệu ứng dụng.

Có 15 Process ID canonical PROC-001…015 đúng danh mục gốc; PR-001…015 trong tên file gợi ý các prompt tiếp theo là alias 1:1 cùng phần số (DEC-043). Không tạo bộ ID thứ hai hoặc renumber. Quy ước đường dẫn tương đương: diagrams/bpmn/PROC-001/as-is.bpmn, to-be.bpmn và preview cùng gốc; mô tả tại docs/03-business-process-analysis/processes/PROC-001.md. Các file này chưa tồn tại/Planned, không link tới chúng như đầu ra đã hoàn thành.

P03-01 có đủ14 nhóm mô tả mỗi quy trình ở mức tổng quan, 9 RCA, 12 GAP/12 BPI Proposed, 6 proto-persona, 3 journey và CTX-001 (1 hệ thống/6 nhóm/12 luồng dữ liệu, đủ9 SH). AS-IS là nhu cầu xử lý thủ công mô phỏng; riêng đăng nhập/giỏ số chưa có, không bịa website MODEVA hiện tại. TO-BE và cảm xúc/persona là giả thuyết. Context/Mermaid không phải BPMN; PNG đã review, chưa có BPMN editor validation.

Catalogue giữ80 yêu cầu (10 BR/9 SHR/41 FR/15 NFR/5 TR),21 Proposed/59 Needs clarification. MoSCoW core68 Must/9 Should/1 Could/2 Won't core không là effort/capacity được duyệt. Wishlist/review/stacking sau core vẫn phải giữ; notification Conditional design. 24 OQ giữ8 Partially clarified — Proposed (001/003/004/006/007/010/013/016),16 Open/0 Closed. Không tự chốt TTL, quyền/hạn mức, giá/đổi trả, định danh, công thức/cut-off/nguồn đo, performance/restore hoặc SLA từ luồng mới. Baseline/BO vẫn chưa xác thực; chưa qua gate Phase8/code.

Nhóm A P03-01 đã push4b5c593, nhóm B fd08bdd và từng lần đã đối chiếu local/remote. Nhóm review/trạng thái được commit sau đó, tra HEAD/remote để biết mã cuối. Phase3 còn15 AS-IS+15 TO-BE BPMN/XML/BPMNDI/preview và mô tả chi tiết; chưa làm ở P03-01.

Lệnh phần kế tiếp khi người dùng muốn tiếp tục:

> Tiếp tục làm P03-02 theo bộ prompt MODEVA, chỉ ba quy trình đầu: PROC-001 đăng ký/đăng nhập, PROC-002 tìm kiếm/lựa chọn sản phẩm, PROC-003 quản lý giỏ (tương đương PR-001…003 gợi ý). Tạo cho mỗi quy trình AS-IS/TO-BE chuẩn BPMN2.0 XML có BPMNDI và preview SVG/PNG dưới diagrams/bpmn/PROC-xxx/, mô tả đủ trường/source/BO/requirement/OQ tại docs/03-business-process-analysis/processes/PROC-xxx.md. Giữ mô phỏng và AS-IS thủ công khi luồng số chưa có, pool/lane/sequence/message/gateway/ngoại lệ đúng nghĩa; không gọi flowchart/context/Mermaid là BPMN. Kiểm XML/reference/BPMNDI, mở/chỉnh sửa bằng công cụ BPMN tương thích và review preview; chỉ ghi Passed cho kiểm đã chạy, thiếu công cụ ghi đúng giới hạn. Không chốt policy/OQ chưa đủ nguồn, không giả sign-off/test sản phẩm; giữ đủ nội dung prompt, commit/push từng nhóm hoàn thành đã kiểm tra, dừng trước P03-03 và chưa code ứng dụng.
