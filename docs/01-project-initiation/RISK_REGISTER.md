# MODEVA — Risk Register

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-013 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Sổ rủi ro mô phỏng và vấn đề môi trường đã biết; biện pháp chủ yếu chưa thực hiện |
| Revision | 0.1: xếp mức định tính, owner đề xuất, trigger và phương án ứng phó; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Quy tắc đánh giá và trách nhiệm

Nguồn: [Business Case](BUSINESS_CASE.md), [Scope](PROJECT_SCOPE.md), [RACI](RACI_MATRIX.md), WBS và kiểm tra môi trường trước đây. Không phải xác suất thống kê hoặc lịch sử sự cố cửa hàng thật.

**P** là khả năng định tính: 1 = ít dấu hiệu/phụ thuộc hẹp; 2 = có tình huống hợp lý có thể xảy ra; 3 = nhiều yếu tố trong scope khiến rủi ro dễ phát sinh nếu không kiểm soát. **I** là tác động cao nhất: 1 = sửa cục bộ không ảnh hưởng gate; 2 = phải sửa nhiều đầu ra hoặc trì hoãn một phần; 3 = có thể làm sai tồn/tiền/quyền, mất dữ liệu, phá mục tiêu hoặc phải replan lớn. P không quy đổi thành %.

Điểm = P × I; 6–9 **Cao**, 3–4 **Vừa**, 1–2 **Thấp**. Không nhân điểm với chi phí để tạo expected monetary loss. Chưa kiểm chứng biện pháp thì không tự hạ điểm còn lại. Tất cả rủi ro trong bảng ở trạng thái **Open**; biện pháp là **Planned**, không mặc định đã triển khai.

Owner dưới đây là người/góc nhìn theo dõi và tổng hợp xử lý đề xuất, không nhất thiết là người trực tiếp sửa. PF là chủ portfolio chịu trách nhiệm dự án; BA/TECH là góc nhìn làm việc có hỗ trợ AI; SH là vai trò nghiệp vụ mô phỏng. Không tạo nhân sự hoặc cam kết đối tác thật. Chủ portfolio quyết định thay đổi phạm vi/công suất; trong công việc đã giao, AI có thể xử lý task hợp lý mà không cần hỏi lại từng bước.

## Danh mục rủi ro

| ID | Nguyên nhân → sự kiện → hệ quả | P | I | Điểm / mức | Owner đề xuất | Trigger và mốc rà | Giảm thiểu dự kiến | Khi xảy ra / bằng chứng để xem xét đóng |
|---|---|---:|---:|---|---|---|---|---|
| RSK-001 | Scope rộng + một người → vượt effort/công suất → dang dở hoặc cắt chất lượng ngầm | 3 | 3 | 9 / Cao | PF | Vượt khoảng cao một gói hoặc dùng >50% dự phòng trước gate kế; rà mỗi phần | Dùng WBS khoảng, theo dõi remaining, giữ phần/điểm dừng; không đồng nhất core/full | Replan và nêu lựa chọn giảm phạm vi để quyết định riêng; đóng khi baseline mới và remaining đối chiếu được |
| RSK-002 | Số giả định giống dữ liệu thật → portfolio trình bày sai nguồn → không bảo vệ được khi phỏng vấn | 2 | 3 | 6 / Cao | BA | Số liệu không có ASM/nguồn hoặc câu “đã tăng/giảm” không có pilot; rà mỗi tài liệu và trước CV | Nhãn mô phỏng, nguồn chuẩn, target khác actual; có cách giải thích | Sửa claim và artifacts bị ảnh hưởng, lưu revision; đóng khi audit nguồn không còn claim chưa chứng minh |
| RSK-003 | Thiếu chuẩn SKU/kiểm kê → dữ liệu mở đầu sai → báo còn hàng nhưng không tìm thấy | 2 | 3 | 6 / Cao | SH-002 | SKU trùng, lượng sổ khác đếm, hàng lỗi lẫn bán được; rà trước seed/pilot | Chuẩn catalogue, kiểm nhận, nguồn tồn chung và khu cách ly; WH chuẩn bị/MGR kiểm | Tạm ngừng bán SKU lệch, kiểm kê/điều chỉnh có lý do; evidence dữ liệu sạch và đối soát |
| RSK-004 | Hai kênh cùng đọc chiếc cuối → giữ/bán quá tồn → hủy hoặc dữ liệu âm | 3 | 3 | 9 / Cao | TECH | Test hai yêu cầu đồng thời đều thành công khi chỉ còn một; rà thiết kế Phase 5/6 và test Phase 9/11 | Invariant, transaction và điều kiện giữ hàng nguyên tử theo thiết kế | Dừng phát hành luồng lỗi, đối soát giao dịch, sửa và chạy concurrency regression; chỉ đóng khi evidence đạt |
| RSK-005 | Retry/sự kiện lặp → đơn/payment/refund tác động nhiều lần → lệch tiền/kho | 2 | 3 | 6 / Cao | TECH | Cùng thao tác/tham chiếu sinh nhiều hiệu ứng; rà API và payment/QA | Idempotency, khóa duy nhất và quy tắc chuyển trạng thái; kiểm cả retry thất bại | Khoanh giao dịch, không tạo thêm refund để chữa sai tùy tiện; đối soát rồi sửa, có test gửi lặp |
| RSK-006 | Trộn giao hàng, COD và tiền về → tính sai chỉ số → owner ra quyết định sai | 2 | 3 | 6 / Cao | SH-002 | Tổng tiền không khớp đơn/hủy/hoàn hoặc đổi kỳ làm tổng thay bất thường; rà Phase 5/11 | Định nghĩa công thức/mốc thời gian, liên kết giao dịch, fixture đối chiếu độc lập | Ghi báo cáo chưa đáng tin, đối chiếu từng chênh lệch; đóng khi rule và tổng được xác minh |
| RSK-007 | Nhiều thao tác/duyệt → nhân viên ghi ngoài hoặc bỏ bước → KPI đẹp giả và mất tồn chung | 2 | 2 | 4 / Vừa | SH-002 | Đơn trên tin nhắn chưa vào sổ, backlog chờ duyệt hoặc không có log quầy; rà walkthrough/UAT | Thiết kế gọn theo ca, một người phụ trách mỗi yêu cầu, cơ chế thay thế; quan sát cả ngoại lệ | Đối chiếu sổ tiếp nhận, sửa bước nghẽn và hướng dẫn; chỉ đóng sau kiểm tra tác vụ, không tự báo adoption thật |
| RSK-008 | Owner/Admin hoặc MGR kiêm nhiệm → tự duyệt/thừa quyền → sửa dữ liệu không truy nguyên | 2 | 3 | 6 / Cao | SH-001 | Cùng người tạo/duyệt hoặc account bán hàng sửa kho/hoàn tiền; rà permission/gate | RACI, tập quyền tối thiểu, log, người kiểm tra khác và điểm dừng khi thiếu người | Thu hẹp quyền theo quy trình, bảo toàn log, rà giao dịch bị ảnh hưởng; test deny và review kiêm nhiệm trước đóng |
| RSK-009 | PII/secret/asset không rõ quyền → đưa lên repo public → lộ thông tin hoặc không dùng được ảnh | 2 | 3 | 6 / Cao | TECH | Diff có token/dữ liệu thật/ảnh thiếu nguồn; rà trước từng commit và release | Dữ liệu giả, .env.example, không commit secret; nguồn asset và kiểm tra diff | Ngừng xuất bản phần ảnh hưởng; thu hồi secret nếu có, xử lý phạm vi đã lộ và thay asset; không tự force-push để che sự cố |
| RSK-010 | Runtime/container/công cụ xuất chưa đủ → không chạy được DB hoặc bộ xuất → Blocked phase sau | 2 | 2 | 4 / Vừa | TECH | Docker daemon/công cụ báo lỗi, file không mở/render; rà trước phần dùng công cụ | Kiểm tra sớm ở đúng mốc, hướng dẫn setup, công cụ thay thế tương thích có ghi lý do | Ghi Blocked và bước còn thiếu, không giả build/export PASS; chỉ đóng khi mở/chạy thật được |
| RSK-011 | Thiếu tài khoản/quota/điều kiện deploy → không có demo online → link portfolio không đúng kỳ vọng | 2 | 2 | 4 / Vừa | PF | Không có quyền hoặc giới hạn dịch vụ không đáp ứng; rà trước bước 13.02 | Chuẩn bị local/Docker và cấu hình có thể bàn giao; kiểm điều kiện/chi phí ở thời điểm deploy | Công bố chưa deploy, giữ demo local và hướng dẫn; không tự mua dịch vụ hoặc tạo URL giả |
| RSK-012 | Sửa tay Markdown/Excel/Word nhiều nơi → nguồn không khớp → RTM/test/export mâu thuẫn | 3 | 2 | 6 / Cao | BA | ID không tìm thấy, version khác nhau, số TC/BRL giữa bản xuất lệch; rà mỗi gate/export | Nguồn dữ liệu chuẩn, script xuất và kiểm ID/link, revision rõ | Xác định bản chuẩn, tái sinh và đối chiếu bộ bị ảnh hưởng; đóng bằng manifest và audit nhất quán |
| RSK-013 | Cùng người làm và review → bỏ sót hoặc thiết kế test theo code → báo đạt sai | 2 | 3 | 6 / Cao | BA | TC chỉ happy-path hoặc expected lấy trực tiếp từ kết quả chương trình; rà test plan/summary | AC/decision table trước triển khai, negative/boundary/concurrency, fixture tính độc lập; công bố self-review | Mở lại review/test liên quan và sửa claim; không gọi independent QA hoặc khách hàng nghiệm thu |
| RSK-014 | Sổ tiếp nhận/mốc sự kiện không đầy đủ → mẫu số KPI thiếu → không đo được BO | 2 | 2 | 4 / Vừa | SH-002 | Chỉ đếm đơn tạo thành công, thiếu thời điểm thực xảy ra hoặc không có mẫu hợp lệ; rà Phase 2 và trước pilot | Data contract cho KPI, tách missing khỏi zero, lấy mẫu hai kênh | Báo chưa đo được và coverage, bổ sung cách ghi nhận; không thay bằng target/seed rồi gọi actual |

## Vấn đề đã biết khác rủi ro

| Issue ID | Bằng chứng đã có | Ảnh hưởng hiện tại / người theo dõi | Bước tiếp theo |
|---|---|---|---|
| ISS-001 | [Kiểm tra môi trường lượt 0](../project-control/ENVIRONMENT_CHECK.md) ghi Docker client có nhưng daemon kết nối thất bại | Chưa xác nhận đã xử lý; không chặn tài liệu Phase 1; TECH theo dõi | Kiểm lại trước bước 09.01, xử lý nếu vẫn lỗi. Không gọi đây là lỗi mới vừa tái hiện ở bước 01.03 |

Chưa có timesheet, kết quả test sản phẩm hoặc dữ liệu pilot để xác nhận rủi ro nghiệp vụ đã xảy ra. ISS-001 là quan sát môi trường cũ, không tự gán P=100% cho mọi lỗi tương lai.

## Theo dõi và escalation

Rà ngắn cuối mỗi phần và review chính thức ở gate trước code, test, deploy, xuất tài liệu. Rủi ro Cao phải có đầu việc giảm thiểu trong gói liên quan trước khi mở gate chịu tác động; không yêu cầu mọi rủi ro phải đóng ở Phase 1. Khi thực sự xảy ra, ghi issue/defect, phạm vi ảnh hưởng, hành động và kiểm tra lại, giữ lịch sử của risk. PF quyết định replan; vấn đề nghiệp vụ hỏi đúng SH thay vì để Admin sửa dữ liệu tùy ý.

Khi phỏng vấn: “Tôi tách risk chưa xảy ra với issue Docker đã quan sát; điểm P×I chỉ giúp ưu tiên. Tôi không hạ risk sau khi mới viết biện pháp, và không dùng số phần trăm rủi ro giả để tính thiệt hại.”
