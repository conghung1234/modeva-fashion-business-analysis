# Rà soát bước 03.01 — Quy trình tổng quan và ranh giới hệ thống

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-009 |
| Version / ngày soạn | 0.1 / 2026-12-19 |
| Phạm vi | 15 quy trình, RCA/GAP/BPI, persona/journey, boundary/context và quy ước BPMN |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ, checker Python và review PNG |
| Trạng thái | Đủ đầu ra/review nội bộ bước 03.01; chưa hoàn thành bộ BPMN Phase3 hoặc gate code |

## Đầu vào và phạm vi được giao

Git đầu phiên sạch, main local/remote cùng `26b0f8b55840fafc454e731ba77b28c8a52ddd4b`. Đã đọc prompt bước 03.01/Phase3 gốc, trạng thái root, Scope/BO/ASM, catalogue/MoSCoW, PP/OBS/CFX và OQ. Không có AGENTS.md áp dụng được tìm thấy ở các thư mục cha/repository/đầu ra đã kiểm. Người dùng cho phép công bố đầy đủ mô phỏng và commit/push từng nhóm đã kiểm.

bước 03.01 chỉ lập nền phân tích tổng quan và context xem được. Không mở bước 03.02, không tạo30 file BPMN rồi gọi đã hoàn thành phần sau, không code ứng dụng. **Mọi AS-IS/TO-BE, persona, journey và tình huống là mô phỏng học tập**, không có phỏng vấn/quan sát/giao dịch/người dùng thật hoặc sign-off.

## Đầu ra đã có

| Đầu ra yêu cầu | Nội dung và evidence | Giới hạn |
|---|---|---|
| [PROCESS_REGISTER.md](../03-business-process-analysis/PROCESS_REGISTER.md) | PROC-001…015 đúng thứ tự15 nghiệp vụ gốc, owner/actor/AS-IS/trigger/req, quan hệ và quy ước ID/BPMN | Owner đề xuất, BPMN chi tiết Planned |
| [PROCESS_ANALYSIS.md](../03-business-process-analysis/PROCESS_ANALYSIS.md) | Mỗi quy trình đủ14 nhóm mô tả, AS-IS tách TO-BE/alternative/exception, source/BO/PP/OQ;9 RCA và cải tiến ban đầu | Luồng tổng quan/rule notes Proposed, chưa BPMN/BRL baseline hoặc root cause thực địa |
| [GAP_ANALYSIS.md](../03-business-process-analysis/GAP_ANALYSIS.md) | 12 GAP/12 BPI có hiện trạng/đích/nguồn/giả thuyết/ảnh hưởng/điều kiện/kiểm tiếp | Không tự là bug/CR mới, không chứng minh lợi ích/KPI |
| [PERSONAS.md](../03-business-process-analysis/PERSONAS.md) | 6 proto-persona theo bối cảnh mua/nhiệm vụ nhân viên, mục tiêu/pain/source/trace/giả thuyết kiểm | Không tên/ảnh/PII thật, tuổi/thu nhập hoặc phân khúc được survey xác nhận |
| [CUSTOMER_JOURNEY.md](../03-business-process-analysis/CUSTOMER_JOURNEY.md) | 3 journey từ xa/quầy/đổi size, AS-IS/TO-BE riêng, nhu cầu/cảm xúc giả thuyết/frontstage/backstage/điểm gãy/nguồn | Ca riêng, không trộn đơn chưa nhận/hủy thành đã nhận/đổi; chưa funnel/usability test |
| [SYSTEM_BOUNDARY.md](../03-business-process-analysis/SYSTEM_BOUNDARY.md) | Bên trong/ngoài/conditional/core-full/trust, nhóm SH và12 luồng dữ liệu | Context không là kiến trúc triển khai, ERD/OpenAPI hoặc BPMN |
| [CTX-001 PNG](../../diagrams/architecture/context.png), [SVG](../../diagrams/architecture/context.svg), [Mermaid](../../diagrams/architecture/context.mmd) | Một hệ thống logic, sáu nhóm tương tác/đủ9 SH,12 luồng có hướng; PNG1650×1080 xem được | Chỉ dữ liệu; carrier/payment mock; không flow hàng/tiền thật hoặc API production |

Nguồn chỉnh sửa: [process-model.json](../03-business-process-analysis/process-model.json) và [context-model.json](../../diagrams/architecture/context-model.json). Script [process_pipeline](../../scripts/process_pipeline.py) sinh/kiểm register/analysis; [render_context](../../scripts/render_context.py) sinh/kiểm SVG/PNG/Mermaid; [check_process_artifacts](../../scripts/check_process_artifacts.py) kiểm chéo sáu tài liệu/boundary; [check_documents](../../scripts/check_documents.py) kiểm link/ID/encoding. Đây là công cụ tài liệu, không tính là tính năng sản phẩm.

## Kiểm tra thực hiện và kết quả

| Kiểm tra | Kết quả / bằng chứng |
|---|---|
| Danh mục/schema nguồn | Passed: `python -X utf8 scripts/process_pipeline.py --write` rồi `--check`;15 ID/tên đúng thứ tự, field bắt buộc/array không rỗng, owner thuộc actor, source/anchor/SH/BO/PP/OQ/requirement hợp lệ |
| Bản sinh | Passed: register/analysis khớp JSON; đúng một anchor/block cho từng PROC, không lặp nguyên catalogue giữa các nhóm. Main/alternative/exception và AS-IS tách rõ |
| Mô tả quy trình | Passed qua kiểm/review: Process ID, mục tiêu, actor, trigger, input, output, preconditions, main, alternative, exception, postconditions, rule notes, pain points, improvement opportunities đều có; thêm source/trace/OQ |
| Bao phủ nguồn | Passed: union mapping đủ41 FR,9 BO,9 PP; BR/SHR truy parent trong catalogue. NFR/TR xuyên luồng được ghi riêng, không ép thành bước khách hoặc tự thêm quy trình thứ16 |
| GAP/persona/journey | Passed: `python -X utf8 scripts/check_process_artifacts.py`;12 GAP/12 BPI/6 PER/3 CJ, ID liên tiếp/không trùng, references hiện hành; đủ sáu file có nội dung/nhãn mô phỏng |
| Ranh giới/context | Passed: `python -X utf8 scripts/render_context.py --write` rồi `--check`; một system/sáu nhóm/9 SH/12 DF đúng endpoint và model, SVG XML đọc được/ID duy nhất, chữ không vượt độ rộng hộp |
| Đồng bộ12 DF | Passed: bảng boundary và JSON có cùng hướng/Process ID cho mỗi DF; SVG/PNG/Mermaid sinh từ cùng model, các bản lưu khớp bản tái tạo |
| Review hình | Passed trong phạm vi PNG đã mở: nhãn tiếng Việt, mũi tên và chú thích rõ, không thấy cắt/chồng chữ, không cạnh nối nhầm hộp. SVG kiểm XML/nội dung, chưa thử mọi viewer; không gọi là đã mở BPMN editor |
| Số học ví dụ | Passed:8 đạt+1 lỗi+1 thiếu=10 dự kiến,9 thực có;400k−min(60k,50k)=350k, mã30k→370k;350k−25k=325k;155 giây active+180 chờ=335 trôi qua. Là input dựng, không baseline/KPI |
| Nhất quán state/quyền/scope | Review nội bộ: không thêm trạng thái thứ chín, kho/nhân viên hoặc policy tùy ý; giữ snapshot, đồng thời/retry, tác vụ hủy, kiểm nhận/consent, nguồn/mốc/đối soát khác kỳ và giới hạn owner/Admin |
| Giữ Phase1/2 | Passed: catalogue vẫn80 dòng/5 loại/21 Proposed/59 Needs clarification;24 OQ đúng8 partial/16 Open/0 Closed. Không đổi file ASM/BO/catalogue/MoSCoW/OQ hoặc lời transcript để giả xác nhận |
| File/link/encoding/public | Passed: `python -X utf8 scripts/check_documents.py` trên62 Markdown/35 business Document ID duy nhất; local link/anchor tồn tại, không anchor trùng/replacement character; pattern secret phổ biến và diff/staged check không phát hiện lỗi trong phạm vi kiểm |
| Product test/Phase8/BPMN | **Not Run**: chưa ứng dụng, BPMN XML/BPMNDI hoặc mở editor/tương thích; không gọi kiểm tài liệu/ảnh là product test/Simulated UAT |

Review cùng người soạn không là independent QA. Kiểm semantic thực hiện bằng đối chiếu nguồn/ràng buộc, checker không tự hiểu hết ý nghĩa hoặc chứng minh đúng thực địa. Python3.14 và Pillow12.3.0 có sẵn khi render; font Segoe UI lấy từ môi trường Windows, không đóng gói font hoặc tải ảnh ngoài.

## Những điểm cần giữ khi tiếp tục

- PROC-001 đăng ký/đăng nhập và PROC-003 giỏ hàng số chưa có trong AS-IS; mô hình cách nhận diện khách/ghi món thủ công, không vẽ một website MODEVA đang hoạt động.
- Ca thường lệ quầy được giữ làm phản ví dụ; không thêm account/field/duyệt nhiều tầng chỉ để mô hình trông đầy đủ. Persona và cảm xúc là giả thuyết, không gán demographic/tỷ lệ/điểm hài lòng từ quota survey.
- Giỏ/xem không giữ; lượng vật lý/được bán/đã dành/đang về khác nhau. Thu/hoàn mock, event muộn/lặp và chặn giao chưa rõ phải có đường kiểm; giao không tự là thu COD.
- FR-033…038/040/041 full scope được gắn quy trình bổ trợ phù hợp; không bỏ wishlist/review/stacking vì sau core. FR-039 notification còn conditional, không hứa gửi SMS/email thật.
- Nhân viên ngoài hộp context vẫn trong tổ chức; kho/nhà cung cấp/social/Excel không tự thành nhiều kho hoặc API. Context/Mermaid không thay BPMN. Ký pháp tham khảo [OMG BPMN2.0.2](https://www.omg.org/spec/BPMN/2.0.2/About-BPMN/) và PDF được dẫn ở register, không suy nguồn này xác minh nghiệp vụ MODEVA.
- Tên gợi ý PR-001…015 trong prompt BPMN ánh xạ1:1 PROC-001…015 cùng phần số. Giữ canonical PROC, không renumber; dùng file tương đương theo register, nội dung/phạm vi vẫn đủ quy trình gốc. bước 03.02 chỉ mở ba quy trình đầu khi được giao.

## Coverage bước 03.01 và phần Phase3 còn lại

Chín nhóm nội dung Phase3 đã có ở mức tổng quan: AS-IS/TO-BE (analysis), GAP/BPI (gap), RCA (analysis), Journey, Persona, Context và System Boundary. Danh mục15/quy ước đầy đủ cho bước 03.01. Đây không phải hoàn thành Phase3: còn15 AS-IS+15 TO-BE BPMN2.0 XML/BPMNDI và mô tả chi tiết/preview/kiểm công cụ theo các lượt sau. Quy tắc/checklist cho phần đó không được báo như kết quả đã chạy.

Không tự đóng24 OQ hoặc coi core fit400 giờ, policy đã duyệt, persona được nghiên cứu hoặc BO đạt. Các assumption/chi phí/KPI của Phase1 vẫn chưa xác thực; không dùng kịch bản này thay dữ liệu thật. Gate trước code vẫn ở Phase8.

## Git và kết luận

Nhóm A đã push [4b5c593](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/4b5c593376c737df1cec3e08f348d624ab55e5f9), nhóm B đã push [fd08bdd](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/fd08bdd957a80ca4155c81c59b6f6f7fabc45d90); local/remote khớp sau từng nhóm. Nhóm C review/index/trạng thái commit riêng sau kiểm; mã cuối tra Git log/remote sau push, tránh tự tham chiếu.

Đủ đầu ra/review nội bộ bước 03.01, không có blocker tài liệu để đề xuất bước 03.02 khi người dùng giao. Chưa thực hiện bước 03.02 hoặc lập trình ứng dụng. Không có sign-off khách hàng hoặc kết quả vận hành thật.
