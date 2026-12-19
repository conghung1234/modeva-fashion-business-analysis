# Kế hoạch thực hiện MODEVA

Ngày cập nhật: 2026-12-19. Thực hiện theo bộ 76 phần đã chia; mỗi yêu cầu tiếp tục chỉ mở một phần. Phase 1 đủ hồ sơ/review nội bộ. [WBS](docs/01-project-initiation/WBS.md) và [Timeline](docs/01-project-initiation/PROJECT_TIMELINE.md): 976–1.580 giờ quy đổi trước dự phòng, cộng một lần 20%; không phải actual hoặc lịch người dùng đã cam kết. Ở công suất giả định 20 giờ hữu ích/tuần, toàn lịch tương đối 59–95 tuần gồm cả Phase 1; không coi đó là remaining kể từ hôm nay.

| Mốc | Phạm vi | Điều kiện chuyển |
|---|---|---|
| M1 | Phase 1: P01-01 bối cảnh/mục tiêu/phạm vi, P01-02 stakeholder, P01-03 kế hoạch/khả thi | Đủ hồ sơ khởi tạo và giả định có nhãn |
| M2 | Phase 2–5: elicitation, quy trình, đặc tả, business rules | Nguồn và ID xuyên suốt, mâu thuẫn được xử lý |
| M3 | Phase 6–8: thiết kế hệ thống, UI/UX, requirement gate | REQUIREMENTS_REVIEW xác nhận đủ điều kiện; chưa code trước gate |
| M4 | Phase 9–11: phát triển, demo data, kiểm thử | Chức năng thật, kết quả thực thi và thiếu sót có bằng chứng |
| M5 | Phase 12–15: CR, triển khai/bàn giao, portfolio và bộ xuất | Ít nhất một CR triển khai thật, tài liệu đồng bộ, file mở được |
| M6 | Phase 16–17: hiện vật portfolio được phép công bố và audit | Chỉ dùng số liệu xác minh, công bố tình trạng cuối thực tế |

P01-01 đã hoàn thành ba nhóm: (A) Overview, Problem Statement, Objectives và giả định; (B) Charter, Business Case, Scope; (C) review và tiến độ. P01-02 tiếp tục theo yêu cầu và đã hoàn thành: (A) Register/Analysis, (B) Power-Interest/RACI, (C) review và đồng bộ hồ sơ. Mỗi nhóm đã kiểm tra được commit/push ngay theo quyền người dùng cấp, không chờ hết lượt.

P01-03 đã hoàn thành nhóm A kế hoạch, nhóm B rủi ro/giả định-ràng buộc, nhóm C KPI/glossary/khả thi, nhóm D review hồ sơ Phase 1. Các kế hoạch theo dõi:

- [Risk Register](docs/01-project-initiation/RISK_REGISTER.md): 14 risk Open và issue Docker đã ghi trước đây; biện pháp Planned phải kiểm chứng đúng phase.
- [Assumptions & Constraints](docs/01-project-initiation/ASSUMPTIONS_CONSTRAINTS.md): cách kiểm 28 ASM, 10 ràng buộc, dependency; nguồn giá trị chuẩn tại ASSUMPTIONS.md.
- [Success Metrics](docs/01-project-initiation/SUCCESS_METRICS.md): 10 KPI/9 BO; chưa có actual kinh doanh, không điền target làm actual.
- [Feasibility](docs/01-project-initiation/FEASIBILITY_ANALYSIS.md): chỉ tiếp tục phân tích có điều kiện; chưa đủ code/đầu tư/production.
- [Review đóng hồ sơ Phase 1](docs/project-control/REVIEW_P01_03.md): ánh xạ 18 loại nội dung, không đòi 18 file khi Scope gộp In/Out.

Không có timesheet/công suất được xác nhận: chưa tính % effort burned. Khi mở phần tiếp theo, ghi checklist/remaining/output theo TASKS; vượt khoảng hoặc thiếu điều kiện thì replan và giữ lịch sử. M1 đủ hồ sơ không đồng nghĩa khách hàng thật sign-off hoặc tất cả rủi ro đã đóng.

P02-01 đã hoàn thành theo giới hạn mới của chủ dự án: repository chỉ giữ bản kế hoạch tổng quát và hiện vật nghiệp vụ được phép công bố. Chi tiết nguồn và tài liệu cá nhân đã hoàn thiện, được bảo toàn riêng ngoài Git; không công bố lại qua progress, review, ví dụ hoặc bản xuất. [Review công khai](docs/project-control/REVIEW_P02_01.md) không chứa nội dung riêng.

Các phần sau chưa bắt đầu; chỉ chuyển khi có yêu cầu. Việc giữ riêng tài liệu nguồn không được diễn giải thành dữ liệu đã được doanh nghiệp thật xác minh.
