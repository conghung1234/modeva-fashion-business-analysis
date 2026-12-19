# MODEVA — Requirement Elicitation Plan (bản công khai)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-001 |
| Version / ngày | 0.2 / 2026-12-19 |
| Phần | P02-01 |
| Trạng thái | Kế hoạch tổng quát; dữ liệu nghiệp vụ là mô phỏng, chưa có kết quả doanh nghiệp thật |
| Revision | 0.1: bản nguồn; 0.2: thu gọn theo giới hạn công bố của chủ dự án, bản đầy đủ giữ riêng |

## Mục tiêu và giới hạn công bố

Chuẩn bị cách phân tích và kiểm chứng nhu cầu từ bối cảnh Phase 1, giữ liên kết giữa vấn đề, mục tiêu và yêu cầu. Bản này chỉ mô tả phạm vi nghiệp vụ và nguyên tắc quản lý nguồn được phép công bố. Tài liệu nguồn chi tiết và ghi chú cá nhân do chủ dự án yêu cầu giữ riêng ngoài repository; không được sao chép lại qua README, progress, review hoặc bản xuất.

Đầu vào công khai: [Problem Statement](../01-project-initiation/PROBLEM_STATEMENT.md), [Business Objectives](../01-project-initiation/BUSINESS_OBJECTIVES.md), [Scope](../01-project-initiation/PROJECT_SCOPE.md), [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md) và [Assumptions](../../ASSUMPTIONS.md). Các giả định không trở thành dữ liệu thật chỉ vì xuất hiện nhất quán giữa nhiều file.

## Nhóm nghiệp vụ cần được xác minh

| Phạm vi | Mục tiêu liên quan | Loại căn cứ cần có khi thực hiện các phần sau |
|---|---|---|
| Sản phẩm/SKU, giữ và biến động tồn | BO-001 | Catalogue, chứng từ nhận/soạn/kiểm hàng, nguồn tồn và lịch sử cam kết |
| Tiếp nhận, sửa đơn và hồ sơ khách | BO-002, BO-003, BO-006 | Sổ tiếp nhận cả trường hợp không thành đơn, nguồn dữ liệu và lịch sử thay đổi |
| Trạng thái giao/đơn/tiền và báo cáo | BO-004, BO-005 | Tham chiếu giao dịch, mốc sự kiện, đối soát và công thức quản trị |
| Điều kiện giá/voucher, đổi/trả | BO-007, BO-008 | Policy có version, điều kiện áp dụng, kết quả kiểm nhận và tác động tiền/kho |
| Phân quyền và trách nhiệm | BO-009 | Phân công, phạm vi được phép, ủy quyền và dấu vết thao tác |

Bảng là định hướng phân tích, chưa phải yêu cầu đã thu được, không có giá trị baseline hoặc actual mới. Chủ shop + năm nhân viên và phạm vi mock/sandbox của Phase 1 giữ nguyên; không bổ sung tích hợp production, chính sách tiền hoặc nguồn xác minh giả.

## Phương pháp công khai và cách đối chiếu

- Phân tích tài liệu: kiểm nguồn, version, ràng buộc và chỗ còn là giả định trong hồ sơ hiện có.
- Đối chiếu dữ liệu/chứng từ khi được giao: phân biệt request với order, tồn vật lý với sẵn bán, giao hàng với đối soát tiền; không dùng số tổng thay cho dòng nguồn.
- Kiểm tính nhất quán giữa vai trò và điểm bàn giao: nhu cầu/giải pháp đề xuất/giới hạn phải được phân biệt; dữ liệu nguồn riêng không công bố lại.
- Phân tích kịch bản ở phần tương ứng: lưu điều kiện, ngoại lệ, tác động và lý do lựa chọn; nếu thiếu căn cứ giữ trạng thái chưa rõ.

Chưa thực hiện các hoạt động thu thập dữ liệu doanh nghiệp thật. Không coi kế hoạch đã được viết là bằng chứng stakeholder đồng ý hoặc mô hình đã được kiểm chứng.

## Quản lý yêu cầu và nguồn

Khi được giao hợp nhất catalogue, mỗi yêu cầu phải có ID, tên, mô tả, nguồn, stakeholder, giá trị kinh doanh, ưu tiên, trạng thái, BO và phụ thuộc; phân loại BR/SHR/FR/NFR/TR, ưu tiên MoSCoW có lý do. Tách thông tin gốc với suy luận của BA; không nhân bản yêu cầu để đạt số lượng.

Nguồn được giữ riêng chỉ được tham chiếu ở mức mã/tình trạng mà chủ dự án cho phép, không nhúng nội dung hoặc đường dẫn máy cá nhân vào artifact public. Liên kết không được người đọc public truy cập phải ghi rõ giới hạn thay vì giả link. Không trình bày nguồn mô phỏng là evidence ngoài đời.

## Trạng thái và điểm dừng

P02-01 là bước chuẩn bị, không có kết quả thực thi sản phẩm hoặc xác nhận KPI kinh doanh. Các phần sau chưa bắt đầu. Chỉ công bố đầu ra nghiệp vụ được phép sau khi kiểm tra, commit/push theo quyền hiện hành; việc giữ riêng nguồn không tự mở rộng phạm vi sang phần khác.
