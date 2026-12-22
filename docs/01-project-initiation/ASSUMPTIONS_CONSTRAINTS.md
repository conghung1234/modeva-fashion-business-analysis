# MODEVA — Assumptions & Constraints

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-INIT-014 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 01.03 |
| Trạng thái | Phân loại điều đã biết, giả định và ràng buộc; chưa có doanh nghiệp thật xác nhận |
| Revision | 0.1: trách nhiệm kiểm chứng, điều kiện đổi và ảnh hưởng; 0.2: điều chỉnh phạm vi công bố, giữ bản nguồn riêng; 0.3: khôi phục đầy đủ theo chỉ dẫn mới nhất |

## Nguồn chuẩn và cách đọc

[ASSUMPTIONS.md](../../ASSUMPTIONS.md) là sổ **định nghĩa giá trị giả định duy nhất**. Tài liệu này không tạo baseline số khác: bổ sung cách kiểm chứng, dependency và giới hạn. Input: prompt, Scope, Business Case, Stakeholder Register/RACI, WBS/Timeline và kiểm tra môi trường đã ghi nhận. Tất cả ASM-B/ASM-P là giả định của người soạn; không coi sự nhất quán giữa nhiều tài liệu là bằng chứng ngoài đời.

- **Fact của phiên làm việc:** file/Git hoặc chỉ dẫn người dùng đã quan sát, có thời điểm.
- **Assumption:** tạm dùng để phân tích, phải có cách kiểm; có thể sai.
- **Constraint:** giới hạn từ yêu cầu hiện hành hoặc lựa chọn phạm vi; chỉ thay bằng quyết định có căn cứ.
- **Dependency:** điều kiện đầu vào từ công cụ/quyền/nguồn khác, chưa đáp ứng thì Blocked ở đúng phần.

Fact hiện tại: Git local/remote đồng bộ đầu bước 01.03 tại `95ea860237043a13f7c5e6bd8fc4a2420278329a`; người dùng đã giao bước 01.03 và cho commit/push từng nhóm. Không suy ra từ đó ngân sách/công suất đã được xác nhận. Docker chưa sẵn sàng là quan sát lượt 0 tại ENVIRONMENT_CHECK, không phải kiểm tra lại trong lượt này.

## Kế hoạch kiểm chứng giả định

PF/BA/TECH là góc nhìn dự án; các SH là vai trò mô phỏng, không phải owner đã nhận việc ngoài đời. “Xác minh trong tình huống thật” dưới đây là cách làm nếu áp dụng thật; Phase 2 của portfolio vẫn phải ghi mô phỏng.

| Nhóm ASM | Điều đang dựa vào / owner theo dõi | Mốc và bằng chứng cần có | Nếu không đúng |
|---|---|---|---|
| ASM-001, ASM-002 | Tính mô phỏng và làm từng phần / PF, BA | Rà nhãn nguồn và scope mỗi lượt; chờ yêu cầu mở phần tiếp | Sửa cách trình bày/phạm vi, không tự tiếp phase hoặc nhận kinh nghiệm thật |
| ASM-003 | Tài khoản/remote có quyền làm việc / TECH | Kiểm remote và kết quả push thật mỗi nhóm; không ghi token | Giữ commit local, báo thiếu quyền hoặc lỗi mạng, không tuyên bố đã push |
| ASM-004, ASM-005 | Runtime dùng được, phần vừa một lượt / TECH, PF | Kiểm môi trường trước dev; so remaining task mỗi lượt | Lưu trạng thái và tiếp chính phần; không cắt đầu ra hoặc giả runtime PASS |
| ASM-006, ASM-008 | Deploy/công cụ export có thể dùng / TECH | Trước bước 13.02/bước 15 kiểm quyền, file mở/render và điều kiện dịch vụ | Dùng local/công cụ thay tương thích, ghi giới hạn và blocker; không tự trả phí |
| ASM-007 | Các chỉ tiêu là minimum coverage / BA | Đếm artifacts có nội dung thật, kiểm trùng ở gate | Bổ sung nội dung còn thiếu, không nhân bản để đạt số |
| ASM-B01, ASM-B02 | Một điểm tồn và cấu trúc catalogue / SH-002, SH-004 | Phase 2 hỏi sơ đồ kho, dòng sản phẩm; trước seed kiểm tổ hợp SKU và tồn mở đầu | Review tác động kho/schema/scope, re-estimate thay vì tự thêm đa kho |
| ASM-B03, ASM-B15, ASM-B17 | Số người, kiêm nhiệm và mapping quyền / SH-002, BA | Elicitation ca làm/người thay, Phase 4 permission, đối chiếu RACI | Chỉnh phân công/ủy quyền, không coi đổi account là reviewer độc lập |
| ASM-B04, ASM-B05 | Khối lượng và tiền hàng trung bình/yêu cầu / SH-002 | Nếu thật: sổ tiếp nhận đủ quầy/online, dòng tiền hàng trước hủy/hoàn; không chỉ lấy đơn thành công | Tính lại Business Case/target phù hợp; không gọi 400×450.000 là doanh thu thuần |
| ASM-B06, ASM-B07 | Lý do thiếu hàng và lỗi nhập / BA, SH-002 | Sổ lý do và mẫu kiểm đối chứng trước pilot; mỗi request tính một lần trong từng chỉ số | Giữ Chưa đo khi thiếu, không cộng tỷ lệ hai nhóm có giao nhau |
| ASM-B08, ASM-B09 | Thời gian tiếp nhận và báo cáo / BA | Quan sát thời gian chủ động, ghi bước/chờ/ngoại lệ riêng; cùng định nghĩa trước/sau | Tính lại năng lực giải phóng, không quy giờ chờ thành lao động tiết kiệm |
| ASM-B10, ASM-B11, ASM-B12, ASM-B13 | Chi phí/biên/lợi ích core và ramp-up / PF, SH-001 | Bottom-up core sau thiết kế; dữ liệu chi phí/giờ công và tỷ lệ giao dịch phục hồi nếu thật | Re-run sensitivity; full WBS không kế thừa hoàn vốn 48 triệu của core |
| ASM-B14 | Demo là tập tình huống / TECH, BA | Khi seed ghi phạm vi dữ liệu và kiểm đủ tình huống | Không dùng 300 đơn demo để ước lượng kinh doanh hoặc chứng minh target BO đạt |
| ASM-B16 | Power/interest, lo ngại và nhịp trao đổi / BA | Rà sau elicitation, đổi người/scope hoặc tích hợp thật | Chỉnh điểm/cách tương tác có revision; không gọi giả định cũ là feedback thực |
| ASM-bước 01, ASM-bước 02 | Công suất và effort toàn scope / PF | Khi có lịch cá nhân, baseline/backlog và số liệu remaining từng gate | Rebase theo công suất thật, giữ lịch sử; không trừ actual chưa được đo |
| ASM-bước 03 | Có dữ liệu độc lập để đo KPI / SH-002, BA | Trước pilot kiểm completeness, timestamp và cohort | Báo chưa đo được + mức thiếu, không đổi missing thành 0/Passed |

## Ràng buộc hiện hành

| ID | Ràng buộc | Nguồn / loại | Ảnh hưởng và điều kiện thay đổi |
|---|---|---|---|
| CON-001 | Mỗi lượt chỉ phần được giao; bước 01.03 kết thúc trước bước 02.01 | Chỉ dẫn người dùng và prompt phần / thực thi | Có thể cập nhật file liên quan để nhất quán, không làm phỏng vấn/FR/code sớm; chỉ mở phần mới theo yêu cầu |
| CON-002 | Không code ứng dụng trước khi đủ phân tích, thiết kế và gate Phase 8 | Prompt / chất lượng | Prototype/script tài liệu không phải app; muốn đổi gate phải có chỉ dẫn thay đổi rõ, không tự bỏ |
| CON-003 | Bối cảnh một điểm tồn, VNĐ, giao diện tiếng Việt responsive | Scope / baseline đề xuất | Đa kho/app native/đa tiền tệ ngoài scope; phát hiện mới phải phân tích tác động và ghi quyết định |
| CON-004 | Payment/refund/vận chuyển dùng mock/sandbox, không tiền thật | Prompt/Scope / thực thi | Không tuyên bố kết nối production/real-time; giao dịch ngoài đời cần dự án/quyền riêng |
| CON-005 | Không tự đăng ký dịch vụ trả phí, không tạo link demo giả | Prompt / quyền và chi phí | Deploy chỉ khi đủ điều kiện; hướng dẫn chính xác phần thiếu nếu Blocked |
| CON-006 | Không secret, PII thật hoặc asset thiếu quyền trong repo public | Prompt / dữ liệu và xuất bản | Giả lập dữ liệu, kiểm diff, ghi nguồn asset; không suy thành chứng nhận tuân thủ pháp lý |
| CON-007 | Có nhãn mô phỏng, không fake PASS/sign-off/lịch sử Git | Prompt / tính trung thực | Kết quả thật có evidence, UAT AI = Simulated UAT; công sức/cost chưa đo không điền actual |
| CON-008 | Giữ đủ coverage tối thiểu và artifacts toàn scope | Prompt/Scope / sản phẩm | Core chỉ là thứ tự phát hành; scope reduction phải được ghi riêng, không xóa đầu ra để giữ lịch |
| CON-009 | BO là định nghĩa target chuẩn; dữ liệu nguồn và ID phải truy xuất được | Objectives/Scope / quản lý yêu cầu | KPI không tự đặt target khác; liên kết chưa có ghi Planned/chưa xác định |
| CON-010 | Commit/push ngay sau nhóm hoàn thành đã kiểm tra, theo quyền hiện hành | Yêu cầu người dùng / Git | Không chờ hết lượt; không force-push/ghi đè remote. Nếu push lỗi giữ local và báo rõ |

## Dependencies và điều kiện dừng

| Dependency | Mốc cần có | Trạng thái hiện tại / xử lý |
|---|---|---|
| Đầu vào mỗi phase | Trước mở phần | bước 01.01/02 đã review nội bộ; các phase sau chưa có, không giả đã đủ |
| Docker/DB/runtime và package manager tương thích | bước 09.01 trước migration/build | Chưa kiểm lại readiness; ISS-001 theo dõi; không chặn tài liệu hiện tại |
| Nguồn và quyền dùng hình ảnh | Trước đưa asset vào sản phẩm/public | Chưa chọn bộ ảnh; phải ghi ASSET_CREDITS và kiểm quyền khi dùng |
| Tài khoản/quyền/quota deploy | Trước bước 13.02 | Chưa xác nhận; local demo là đường bàn giao dự phòng, không thay bằng URL giả |
| Công cụ xuất/mở DOCX/XLSX/PDF/PPTX | Trước Phase 15/16 | Chưa chạy kiểm; file tồn tại không đủ chứng minh nội dung/bố cục |
| Pilot và baseline thật | Trước claim đạt KPI kinh doanh | Không có cửa hàng thật; chỉ chứng minh công thức/test fixture trong portfolio |

Nếu dependency bắt buộc không đáp ứng, Blocked phần liên quan, lưu trạng thái và hướng xử lý. Không dừng toàn bộ phân tích chỉ vì chưa có quyền deploy ở phase sau. Rủi ro sai giả định theo dõi tại [Risk Register](RISK_REGISTER.md); không tự đóng rủi ro chỉ vì đã có bảng này.
