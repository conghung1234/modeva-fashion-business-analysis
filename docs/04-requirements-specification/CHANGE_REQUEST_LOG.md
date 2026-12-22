# MODEVA — Change Request Log

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-084 |
| Phần / trạng thái | bước 04.07; Draft/Proposed, mô phỏng |
| CR sau MVP | 3 hồ sơ mô phỏng Phase12; không business approval thật |

Các lần sửa nháp dưới đây có nguồn quyết định thật trong phiên làm việc, không mạo nhận khách hàng thật hoặc CR được phê duyệt. Đây là ghi chú lịch sử trước MVP. Sau baseline a20585c, Phase12 đã cấp CR-001…003 với impact và simulated decisions ở register hiện hành.

| Revision cục bộ | Nguồn yêu cầu | Thay đổi / lý do | Tác động / quyết định | Xác minh |
|---|---|---|---|---|
| D1 | Người dùng, DEC-072 | Ưu tiên web core, lược phần chưa cần để tiến tới thiết kế | Hoãn UC chi tiết5 FR ngoài core, giữ đủ80 yêu cầu/source/release; 10 FR ngoài core vẫn trong backlog | [Register UC](use-cases/README.md), [Product Backlog](../08-product-backlog/PRODUCT_BACKLOG.md) |
| D2 | Người dùng, DEC-078 | Tiếp bước 04.07 ngắn gọn, giao diện đẹp/dễ sử dụng và dễ trình bày | Cấp BRL, quyết định/trạng thái/RTM; bàn giao hướng UI core, chưa dựng web hoặc bỏ gate | [Checklist/handoff UI](REQUIREMENT_VALIDATION.md), [rules](BUSINESS_RULES_CATALOGUE.md) |

Nguồn lịch sử: [Decision Log](../../DECISION_LOG.md), Git log và các review từng phần. Đây là revision tài liệu đang Proposed, chưa tác động dữ liệu/app hoặc rollout thật.

## Khi có CR chính thức

Hồ sơ cần: CR ID tăng dần; người yêu cầu và ngày; baseline/version bị đổi; vấn đề/lý do; before/after; BO/BR/FR/BRL/UC/US/AC/Screen/API/TC bị ảnh hưởng; tác động scope/data/quyền/phụ thuộc/công sức/lịch/rủi ro; phương án và tiêu chí chấp nhận; người có authority quyết định; quyết định/lý do; người thực hiện; commit/build; kiểm thực thi/evidence và kết quả.

Luồng đề xuất: ghi nhận → phân tích → chờ quyết định → chấp nhận/từ chối/hoãn → thực hiện khi được phép → xác minh → đóng với bằng chứng. Không tự đặt Approved/Implemented/Verified vì đã viết impact hoặc push tài liệu. Với sửa yêu cầu đã có, giữ ID và revision/trace; tách/gộp phải giữ quan hệ thay thế, không tái dùng ID. Quyền thay đổi nghiệp vụ không mặc định thuộc Admin kỹ thuật.

## Sau MVP — Phase12

[3 CR và quyết định mô phỏng](../12-change-management/CHANGE_REQUESTS.md): CR-001 chọn địa chỉ được chọn để triển khai; CR-002 tích điểm và CR-003 freeship Deferred. [Impact/RTM](../12-change-management/IMPACT_AND_TRACE.md), [trước/sau](../12-change-management/BEFORE_AFTER.md), kết quả thực thi/CI trong PROGRESS. Các revision D1/D2 phía trên không bị đổi thành CR đã được khách hàng thật phê duyệt.
