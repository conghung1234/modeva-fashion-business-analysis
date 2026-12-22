# MODEVA — Glossary

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-016 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Thuật ngữ làm việc Phase 1; chi tiết rule sẽ refine sau elicitation |
| Revision | 0.1: thống nhất thuật ngữ nghiệp vụ, đo lường và quản lý; 0.2: giữ phần giải thích cá nhân ngoài bản công khai; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

Nguồn nghĩa trong dự án: Scope, Objectives, Business Case, Register/RACI và tài liệu tham khảo được ghi tại Overview. Bảng diễn giải bằng lời của người soạn cho MODEVA; không phải trích nguyên văn một tiêu chuẩn hoặc cam kết tuân thủ. Không bổ sung trạng thái, hạn mức hoặc chính sách đã được phê duyệt khi chưa có.

| ID | Thuật ngữ | Nghĩa dùng trong MODEVA / điều dễ nhầm |
|---|---|---|
| GLO-001 | Business Analyst (BA) | Góc nhìn phân tích vấn đề, khai thác/đặc tả, xác minh yêu cầu và tác động; không chỉ người viết tài liệu hoặc quyết định thay sponsor |
| GLO-002 | Stakeholder | Người/nhóm quyết định, tham gia hoặc chịu tác động; chín SH không đồng nghĩa chín nhân viên |
| GLO-003 | Business role / Application role | Trách nhiệm nghiệp vụ khác tập quyền phần mềm; ORD chưa tự động là role ứng dụng mới ngoài sáu role gốc |
| GLO-004 | Sponsor | Người bảo trợ/định hướng nguồn lực; trong kịch bản là owner giả định, khác chủ portfolio thật quyết định yêu cầu làm việc |
| GLO-005 | AS-IS / TO-BE | Cách nhu cầu được xử lý hiện tại / cách đề xuất; nếu hiện chưa có đăng nhập website phải ghi cách cũ thay thế, không giả hệ thống đã tồn tại |
| GLO-006 | GAP Analysis | So khác biệt hiện tại–đề xuất để xác định thay đổi cần có; không chỉ liệt kê màn hình |
| GLO-007 | Product / Variant / SKU | Mẫu hàng / tổ hợp thuộc tính bán được / mã quản lý tồn cho biến thể; còn cùng mẫu không đồng nghĩa còn size khách cần |
| GLO-008 | Catalogue / Category / Collection | Danh mục dữ liệu hàng / nhóm phân loại / bộ sưu tập trình bày; không mặc định ba khái niệm cùng một bảng |
| GLO-009 | On-hand stock | Lượng vật lý đang ở điểm lưu trữ theo quy ước; có thể gồm hàng đã giữ hoặc chưa đủ điều kiện bán |
| GLO-010 | Reserved stock | Phần đã cam kết/giữ cho luồng hợp lệ, chưa mặc định đã xuất kho; thời điểm giữ/nhả sẽ đặc tả Phase 5 |
| GLO-011 | Available stock | Lượng được phép hứa bán; phải trừ phần giữ và phần không bán được theo mô hình đã chốt, không tự áp công thức thiếu hàng cách ly |
| GLO-012 | Unavailable / Quarantine | Hàng lỗi/chờ kiểm/chưa đủ điều kiện bán dù đang có mặt; hàng trả không tự trở lại available |
| GLO-013 | Incoming stock | Hàng đang về/chưa kiểm nhận, không tự cộng sẵn bán trước khi nhận đúng quy trình |
| GLO-014 | Inventory transaction | Bản ghi biến động có nguyên nhân/tham chiếu/actor; khác số tồn hiện tại, cần để đối soát |
| GLO-015 | Reservation / Release | Giữ hàng / giải phóng phần giữ; hoàn phần giữ không luôn giống nhập lại hàng đã xuất |
| GLO-016 | Request ID / Order ID | Mã tiếp nhận ý định mua / mã đơn đã tạo; request thất bại trước tạo đơn vẫn cần cho mẫu số KPI |
| GLO-017 | Order status / Payment status / Shipment status | Vòng đời đơn / tình trạng giao dịch tiền / tình trạng vận chuyển; Delivered không tự nghĩa tiền đã về shop |
| GLO-018 | COD / COD reconciliation | Thu hộ khi giao / đối chiếu khoản thu hộ, phí và tiền chuyển; tách khỏi định nghĩa doanh thu quản trị |
| GLO-019 | Cancellation / Return / Exchange / Refund | Hủy đơn / trả hàng / đổi hàng / hoàn tiền; mỗi việc có điều kiện và tác động riêng, không luôn xảy ra cùng lúc |
| GLO-020 | Promotion / Coupon (voucher) | Chương trình ưu đãi / mã áp dụng điều kiện; quy tắc cộng dồn phải chốt, không suy từ UI cho phép nhập nhiều mã |
| GLO-021 | POS | Luồng bán tại cửa hàng, dùng chung tồn và policy với online; không phải kho riêng hoặc được bỏ kiểm tra quyền |
| GLO-022 | Gross / Net sales | Tổng tiền hàng và giá trị sau các điều chỉnh theo công thức đã định; trong dự án công thức chi tiết sẽ chốt Phase 5, không mặc định 400×450.000 là doanh thu thuần |
| GLO-023 | AOV | Giá trị đơn hàng trung bình theo định nghĩa chỉ số; 450.000/yêu cầu ở Phase 1 không tự là AOV của đơn hoàn tất |
| GLO-024 | Contribution margin | Phần tiền còn lại sau chi phí biến đổi liên quan, không phải lợi nhuận ròng; 40% là giả định Business Case |
| GLO-025 | Capacity released / Cash saving | Công sức có thể chuyển sang việc khác / chi tiền thực sự giảm; tiết kiệm phút thao tác chưa chứng minh tiết kiệm tiền lương |
| GLO-026 | Core MVP / Full scope | Lát cắt ưu tiên để thử nghiệp vụ / toàn phạm vi prompt; hoàn thành core không đủ tuyên bố toàn dự án hoàn tất |
| GLO-027 | Fit-gap / Build versus buy | Đánh giá giải pháp sẵn có đáp ứng/thiếu gì, so tự xây với mua/dùng giải pháp; chưa có vendor được chọn ở Phase 1 |
| GLO-028 | BO / BR / SHR / FR / NFR / TR | Mục tiêu / yêu cầu kinh doanh / stakeholder / chức năng / phi chức năng / chuyển đổi; có liên kết nhưng không cùng một loại hoặc cùng nội dung |
| GLO-029 | BRL / UC / US / AC / TC | Quy tắc nghiệp vụ / use case / user story / tiêu chí nghiệm thu / test case; cần ánh xạ để kiểm chứng, không dùng tên thay cho định nghĩa |
| GLO-030 | RTM | Ma trận truy xuất từ mục tiêu tới yêu cầu, thiết kế, triển khai và kết quả; ô chưa có ghi Planned/chưa xác định thay vì liên kết giả |
| GLO-031 | MoSCoW | Must/Should/Could/Won't trong baseline cụ thể; Won't của lần phát hành không tự xóa khỏi toàn scope |
| GLO-032 | RACI / A/R | Responsible, Accountable, Consulted, Informed; A/R mang cả hai trách nhiệm, mỗi dòng một A; cột khác tên nhưng cùng người không tạo tách biệt độc lập |
| GLO-033 | Power–Interest | Đánh giá ảnh hưởng/quyết định và mức quan tâm; trong MODEVA thang 1–5, cao từ 4, là giả định định tính |
| GLO-034 | Assumption / Constraint / Dependency | Điều tạm coi đúng / giới hạn phải tuân / đầu vào cần có; không thể đổi tên assumption thành fact vì lặp lại nhiều tài liệu |
| GLO-035 | Risk / Issue / Defect | Điều có thể xảy ra / vấn đề đã quan sát / lỗi sản phẩm so expected; issue Docker chưa phải defect nghiệp vụ |
| GLO-036 | WBS / Effort / Duration | Phân rã đầu ra / công sức / thời gian lịch; một người 20 giờ hữu ích/tuần không hoàn tất 100 giờ công trong 5 ngày lịch mặc định |
| GLO-037 | Contingency / Rebaseline | Dự phòng bất định / cập nhật baseline có lý do và lịch sử; không xóa ước lượng cũ để làm đẹp tiến độ |
| GLO-038 | Baseline / Target / Actual | Mức tham chiếu / mức mong muốn / số thực đo; baseline giả định cần nhãn, actual chưa đo không điền target |
| GLO-039 | KPI / Cohort / Cut-off | Chỉ số đo mục tiêu / nhóm đối tượng theo mốc vào mẫu / mốc chốt dữ liệu; phải giữ mẫu số và ghi restatement khi cập nhật muộn |
| GLO-040 | Percentage point / Relative change | Từ 4% xuống 1% giảm 3 điểm phần trăm, tương đương giảm tương đối 75%; không gọi hai cách tính là một |
| GLO-041 | N/A / Missing / Zero | Không áp dụng hoặc chưa có mẫu / dữ liệu thiếu / giá trị 0 thực; không thay lẫn để làm KPI đạt |
| GLO-042 | Passed / Failed / Blocked / Not Run | Đã chạy đạt / đã chạy sai expected / chưa thể chạy vì blocker / chưa chạy; đã viết test không có nghĩa Passed |
| GLO-043 | Simulated UAT / Sign-off | Đánh giá chấp nhận mô phỏng / chấp thuận của người có thẩm quyền thật; AI tự review không tạo chữ ký khách hàng |
| GLO-044 | BPMN / BPMNDI | Ký pháp mô hình quy trình / phần XML bố cục; phải có nguồn mở được và preview, flowchart thường không tự thành BPMN 2.0 |
| GLO-045 | ERD / Data dictionary / OpenAPI | Mô hình quan hệ dữ liệu / định nghĩa từng trường / hợp đồng API; thiết kế phải khớp yêu cầu và sau đó khớp triển khai |
| GLO-046 | Transaction / Concurrency | Nhóm thao tác dữ liệu được kiểm soát nhất quán / yêu cầu cùng tác động theo thời gian; UI báo còn hàng chưa đủ chống bán vượt tồn |
| GLO-047 | Idempotency | Gửi lại cùng ý định thao tác không tạo hiệu ứng nghiệp vụ lặp; cần cả đơn, thanh toán/hoàn và biến động liên quan |
| GLO-048 | RBAC / Permission / Audit log | Quyền theo role / khả năng thao tác cụ thể / dấu vết ai làm gì lúc nào vì sao; ẩn nút không thay kiểm tra server |
| GLO-049 | Seed / Fixture / Evidence | Dữ liệu nạp mẫu / bộ input–expected kiểm thử / bằng chứng thực thi; seed mô phỏng không phải quan sát hoạt động thị trường |
| GLO-050 | Mock / Sandbox / Production | Mô phỏng đối tác / môi trường thử của dịch vụ / vận hành thật; mock không chứng minh tích hợp hoặc thu/hoàn tiền thật |
| GLO-051 | CI / Migration / Backup–restore | Kiểm tra tự động khi thay đổi / quản lý thay đổi schema / sao lưu và phục hồi; cấu hình tồn tại chưa nghĩa đã chạy thành công |
| GLO-052 | Change Request (CR) | Đề xuất thay đổi sau baseline có lý do và phân tích tác động; không triển khai trước rồi dựng CR giả mô tả đã làm |

Khi giải thích dự án, nên dùng ví dụ “size M cuối”, “hàng trả chờ kiểm” và “COD chưa đối soát” để nối thuật ngữ với quyết định nghiệp vụ. Không cần học thuộc toàn bộ chữ viết tắt nhưng phải biết chúng làm thay đổi cách thu thập, đặc tả và kiểm chứng như thế nào.
