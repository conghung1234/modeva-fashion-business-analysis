# Nhật ký quyết định

Sổ gồm quyết định quản lý thực thi và đề xuất nghiệp vụ mô phỏng. Không có phê duyệt khách hàng thật. Quyết định cũ được giữ để lưu lịch sử; chỉ dẫn mới nhất của người dùng được ưu tiên.

| ID | Ngày | Quyết định | Cơ sở và hệ quả |
|---|---|---|---|
| DEC-001 | 2026-12-19 | Lượt 0 chỉ khởi tạo, chia prompt và lập kế hoạch. | Theo prompt đã chỉnh và yêu cầu hiện tại; chưa thực hiện Phase 1. |
| DEC-002 | 2026-12-19 | Tạo repository trong thư mục `modeva-fashion-business-analysis` thuộc workspace. | Workspace ban đầu trống, chưa có Git repository; không ghi đè dự án hiện có. |
| DEC-003 | 2026-12-19 | Dùng Git và Git Credential Manager hiện có để kết nối GitHub. | API xác minh tài khoản `conghung1234`; credential có quyền `repo` và `workflow`. Không cần cài thêm plugin hay CLI để push. |
| DEC-004 | 2026-12-19 | Tạo repository public sau kiểm tra nội dung, commit/push từng nhóm đầu ra hoàn thành. | Prompt ưu tiên portfolio public và người dùng đã yêu cầu push; không chờ Phase 14. Không force-push. |
| DEC-005 | 2026-12-19 | Dùng địa chỉ GitHub noreply cho email commit ở phạm vi repository. | Tránh đưa email cá nhân vào lịch sử public; không sửa cấu hình Git toàn máy. |
| DEC-006 | 2026-12-19 | Giữ nguyên toàn bộ prompt nguồn; chia lượt bằng các ID ổn định. | Không mất yêu cầu khi tóm tắt; mọi phần phải có phụ thuộc, đầu ra, kiểm tra và điểm dừng. |
| DEC-007 | 2026-12-19 | Chưa chốt phiên bản framework hoặc khởi tạo ứng dụng. | Lựa chọn kỹ thuật cần kết quả phân tích và thiết kế; chỉ bắt đầu triển khai sau Phase 8. |
| DEC-008 | 2026-12-19 | Sau bước khởi tạo, người dùng giới hạn chỉ chia prompt và chưa push; đã tạo bộ 76 phần riêng ngoài repository. | Ghi lại điều chỉnh phạm vi; bộ prompt không phải sản phẩm nghiệp vụ hoàn thành. |
| DEC-009 | 2026-12-19 | Người dùng cho phép thực thi P01-01 bằng dữ liệu mô phỏng sát tình huống cửa hàng nhỏ. | Phải giải thích căn cứ giả định và tránh trình bày dữ liệu mô phỏng như dữ liệu thu thập thật. |
| DEC-010 | 2026-12-19 | Người dùng cho phép lại commit và push từng nhóm đầu ra đã kiểm tra, không chờ hết lượt. | Thay thế giới hạn Git ở DEC-008 cho các công việc được giao tiếp theo; không mở rộng phạm vi sang P01-02. |
| DEC-011 | 2026-12-19 | Dùng một điểm tồn, khoảng 240 SKU và 400 yêu cầu mua/tháng làm kịch bản cơ sở. | Đơn giản hóa để phân tích sâu; đây là giả định, cần kiểm chứng trước áp dụng thật. |
| DEC-012 | 2026-12-19 | Chọn phát triển tăng dần cho portfolio; nếu là cửa hàng thật ưu tiên khảo sát giải pháp sẵn có trước. | Business Case chưa chứng minh xây riêng vượt trội về kinh tế; mục đích học tập không thay thế business value. |
| DEC-013 | 2026-12-19 | Ước lượng chi phí ban đầu chỉ cho core pilot, phần mở rộng chưa có tổng dự toán. | Tránh gán 400 giờ/48 triệu quy đổi cho toàn bộ hệ thống và hồ sơ có phạm vi lớn hơn. |
| DEC-014 | 2026-12-19 | Người dùng yêu cầu P01-02 và tiếp tục commit/push từng nhóm tài liệu hoàn thành. | Chỉ làm stakeholder, power-interest và RACI; chưa làm P01-03 hoặc elicitation Phase 2. |
| DEC-015 | 2026-12-19 | Giữ chín nhóm stakeholder nhưng mô hình hóa chủ shop + năm nhân viên bằng đại diện không có tên/PII thật. | Thể hiện kiêm nhiệm và tránh nhầm stakeholder với số người; phân quyền thực tế sẽ đặc tả sau. |
| DEC-016 | 2026-12-19 | Power/interest dùng thang 1–5, cao từ 4; điểm chỉ phản ánh phạm vi hiện tại và cần rà khi tích hợp thật. | Không coi ma trận là dữ liệu khảo sát; nhóm ít power vẫn được tham vấn sâu theo nghiệp vụ. |
| DEC-017 | 2026-12-19 | Tách RACI vận hành mô phỏng và trách nhiệm portfolio; nêu rõ trường hợp owner kiêm Admin không độc lập. | Mỗi dòng một A và ít nhất một R; không giả independent QA hoặc khách hàng sign-off. Permission và ủy quyền chi tiết cần refine ở Phase 2/4/5. |
| DEC-018 | 2026-12-19 | Thực hiện P01-03 theo yêu cầu, push từng nhóm đã kiểm tra; dừng trước P02-01. | Hoàn thiện bảy tài liệu khởi tạo, rà đủ 18 loại nội dung Phase 1, không elicitation hoặc code. |
| DEC-019 | 2026-12-19 | WBS toàn scope dùng khoảng 976–1.580 giờ, dự phòng 20% và lịch theo công suất giả định. | Phạm vi BA/portfolio đầy đủ lớn hơn core pilot 400 giờ; không cộng hai ước lượng, không hứa ngày lịch hoặc trừ actual chưa đo. |
| DEC-020 | 2026-12-19 | Risk dùng P/I định tính 1–3, không xác suất %; tách issue Docker cũ khỏi risk tương lai. | Tất cả risk Open, biện pháp Planned cho đến khi có bằng chứng; không ghi residual score thấp hơn chỉ vì đã viết kế hoạch. |
| DEC-021 | 2026-12-19 | KPI dùng mẫu số nguồn đầy đủ, missing khác zero/N/A; BO-009 có hai chỉ số quyền và audit đều phải đạt. | Không loại Not Run hoặc hồ sơ pending để đạt 100%; dữ liệu demo không là actual kinh doanh. |
| DEC-022 | 2026-12-19 | Feasibility chỉ đề xuất tiếp tục phân tích portfolio có điều kiện, chưa duyệt code/đầu tư/production. | WBS full scope quy đổi 117,12–189,6 triệu gồm dự phòng chỉ minh họa cơ hội công sức, không cộng core 48 triệu hoặc coi là giá thuê ngoài. |
| DEC-023 | 2026-12-19 | Thực hiện P02-01 theo yêu cầu, commit/push đầu ra được phép công bố. | Kế hoạch thu thập yêu cầu; không tự chuyển P02-02. |
| DEC-024 | 2026-12-19 | Chi tiết một số hoạt động nguồn được quản lý riêng ngoài repository. | Bản công khai chỉ phản ánh phạm vi và trạng thái được phép công bố. |

| DEC-025 | 2026-12-19 | Chủ dự án yêu cầu giữ riêng cả tài liệu khai thác trực tiếp và tài liệu chuẩn bị cá nhân. | Bản đầy đủ lưu ngoài repository; gỡ nội dung nguồn và hướng dẫn cá nhân khỏi HEAD công khai bằng commit thông thường, không sửa lịch sử remote. |
| DEC-026 | 2026-12-19 | Thực hiện P02-02; tiếp tục áp dụng chỉ dẫn công bố mới nhất về giữ riêng toàn bộ nhóm tài liệu nguồn trực tiếp. | Chỉ push bản ghi tiến độ/review được phép, không đưa nội dung riêng qua ví dụ, dẫn nguồn chi tiết hoặc bản xuất; chưa làm phần sau. |

| DEC-027 | 2026-12-19 | Chủ dự án yêu cầu trở lại prompt ban đầu: khôi phục và công bố đầy đủ câu hỏi, bản ghi mô phỏng và tài liệu nghiệp vụ liên quan. | Thay thế giới hạn giữ riêng ở DEC-025/026; khôi phục bằng commit mới, không sửa lịch sử. Chỉ thực hiện đến P02-02 trong lượt này. |
| DEC-028 | 2026-12-19 | Thực hiện P02-03 theo yêu cầu mới: ba nguồn còn lại, hai biên bản và đủ năm conflict, công bố/commit/push từng nhóm đã kiểm tra. | Chưa làm P02-04; nguồn vẫn mô phỏng, không thay ASM thành actual hoặc ghi sign-off của khách hàng thật. |
| DEC-029 | 2026-12-19 | Đề xuất CFX-001…005: cam kết SKU chung; tác vụ hủy sau bàn giao; sửa theo tác động/mốc/quyền; core một mã cấp đơn có điều kiện; đổi size qua kiểm nhận và lựa chọn có consent. | Phương án mô phỏng có trade-off và điểm còn phải đặc tả, không phải BRL/FR baseline, chính sách pháp lý hay chức năng đã chạy. |
| DEC-030 | 2026-12-19 | Bảy OQ chuyển Partially clarified — Proposed, còn 13 Open; 21 CND giữ Draft/Unprioritized. | Không đóng hàng loạt khi TTL/hạn mức/permission/đổi-trả/công thức và nguồn đo còn thiếu; không sửa lời nguồn để giả phê duyệt quyết định sau. |
| DEC-031 | 2026-12-19 | Thực hiện P02-04, giữ đầy đủ nguồn mô phỏng và commit/push từng nhóm đã kiểm tra theo yêu cầu. | Chỉ questionnaire/dữ liệu/kết quả/observation/workshop/pain point và hồ sơ kiểm soát liên quan; dừng trước P02-05. |
| DEC-032 | 2026-12-19 | SURVEY-001 dùng 80 dòng tổng hợp, 72 đủ điều kiện với quota 24 STORE/24 SOCIAL/24 EXTERNAL_SITE, seed 20261219, generator v1. | Trọng số thiết kế bài tập công khai trong script, không lấy từ thị trường; website/sàn là bối cảnh mua bên ngoài, không phải AS-IS MODEVA. Tách missing/skip/N/A và mẫu số điều kiện; không xác nhận baseline hoặc hiệu quả. |
| DEC-033 | 2026-12-19 | Bảy OBS là walkthrough giấy, ba WKS/sáu WSD là role-play/kết luận Proposed; chín PP nối PB/BO và nguồn. | Không có quan sát/workshop người thật hoặc triangulation độc lập; giữ phản ví dụ. Thêm nguồn cho 21 CND/20 OQ, không đổi trạng thái, không tự chốt TTL/hạn mức/policy hoặc làm catalogue P02-05. |
| DEC-034 | 2026-12-19 | Đóng đầu ra/review nội bộ P02-04, đề xuất P02-05 khi được giao. | Sáu đầu ra đủ và kiểm được, lũy kế 11/12 loại hồ sơ Phase 2; catalogue/phân loại/MoSCoW còn thiếu. Không đồng nghĩa đóng Phase 2, khách hàng phê duyệt, đạt KPI hoặc qua gate code. |
| DEC-035 | 2026-12-19 | Thực hiện P02-05 theo yêu cầu, công bố đầy đủ mô phỏng và commit/push từng nhóm đã kiểm. | Hợp nhất catalogue, phân loại/MoSCoW, OQ và review; không mở P03-01 hoặc code. |
| DEC-036 | 2026-12-19 | Dùng CSV 19 trường làm nguồn chỉnh sửa catalogue; phân biệt parent trace với dependencies và sinh Markdown bằng script tài liệu. | 80 dòng cấp catalogue gồm 10 BR/9 SHR/41 FR/15 NFR/5 TR, 21 Proposed/59 Needs clarification; không phê duyệt/triển khai. CND nguồn giữ ID, không đếm trùng cha/con như tính năng. |
| DEC-037 | 2026-12-19 | Thêm OQ-021…024 về tải/hiệu năng, backup/restore, notification có điều kiện và review đã mua/kiểm duyệt. | Suy luận BA từ prompt/scope, không mạo nhận lời stakeholder; chưa đặt ngưỡng hoặc policy tùy ý để giả đủ tiêu chí. |
