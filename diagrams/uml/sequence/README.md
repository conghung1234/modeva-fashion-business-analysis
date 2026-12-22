# MODEVA — Sequence: quản lý xem lịch sử nhập hàng

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-003 |
| Trạng thái | Mô phỏng / Draft-Proposed; ví dụ phân tích theo yêu cầu mới |
| Phạm vi | Một sơ đồ đọc lịch sử/chi tiết phiếu nhập; chưa toàn Phase6 hoặc UC vận hành bước 04.04 |

![Sequence lịch sử nhập hàng](receipt-history.svg)

[PNG](receipt-history.png) · [Nguồn PlantUML chỉnh sửa](receipt-history.puml) · [JSON nguồn](receipt-history.json).

Đúng mẫu người dùng: **1 actor +4 cột đối tượng**, từ trái sang phải:

| Vị trí | Thành phần | Ý nghĩa |
|---|---|---|
| Actor | Quản lý — Store Manager | Người yêu cầu xem, không thay bằng Admin |
| Cột1 | TrangChuView — boundary | Điểm chọn chức năng |
| Cột2 | LichSuNhapHangView — boundary | Nhập tiêu chí, chọn phiếu và nhận kết quả |
| Cột3 | NhapHangController — control | Validation, quyền/phạm vi hiện hành và điều phối đọc |
| Cột4 | Receipt — entity | Phiếu nhập và chi tiết có nguồn ở mức phân tích |

Cột cuối là Entity, không thêm database, actor phụ hoặc controller thứ hai. Các tên đối tượng/method là đề xuất phân tích, chưa class/API/table hoặc implementation được chọn. Entity Receipt biểu diễn dữ liệu phiếu/ReceiptLine liên quan; không coi một entity vật lý chứa mọi bảng.

Nguồn: [FRD](../../../docs/04-requirements-specification/FRD.md) FR-023/025/035, [PROC-011](../../../docs/03-business-process-analysis/processes/PROC-011.md), [data dictionary](../../../docs/04-requirements-specification/DATA_DICTIONARY.md), [permission matrix](../../../docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md) purchase.read_receipts/stock.read_operational. Quản lý chỉ domain/field được cấp; quyền Customer hoặc technical Admin không tự suy từ flow này. FR-035 vẫn fullscope sau core, không bị đổi release vì đã vẽ ví dụ.

Có25 message được đánh số theo thứ tự trên giấy; các operand break/alt là nhánh thay thế, không chạy tuần tự tất cả25 message. Break chặn query khi sai quyền/tiêu chí hoặc điều kiện chưa đủ; trước chi tiết phải kiểm quyền đối tượng lại. Alt phân biệt có kết quả, rỗng đã xác minh và lỗi/nguồn chưa rõ; detail trả dữ liệu hoặc lý do notFound/error, không báo thành công giả. Actor không gọi thẳng Control/Entity; chỉ Control đọc Entity theo scope. Nét liền là request, nét đứt là response/lifeline; activation ngắn chỉ minh họa lần xử lý message, không session hoặc DB transaction.

Read-only: không sửa phiếu/tồn, không dùng số dự kiến thay thực nhận/đạt/lỗi/thiếu hoặc cộng hàng từ PO chưa nhận. Bộ lọc/kỳ/as-of/coverage giữ trạng thái có nguồn, không tự đặt cutoff/retention. Không gán UC-019 từ bài mẫu vì repository chưa đặc tả UC vận hành đó.

[render_sequence.py](../../../scripts/render_sequence.py) --write/--check đã kiểm số/kind participant, message endpoint, fragment stack/guard, quyền nguồn,25 message và3 output khớp. Đã mở PNG rà cột/stereotype/nhãn/fragment; text có nền trắng để lifeline không xuyên chữ. PlantUML engine compile/import: **Not Run**; .puml là nguồn văn bản, SVG/PNG dựng trực tiếp từ JSON. Chưa product/permission/query/performance/UAT hoặc gate8 tests. Không công bố ảnh mẫu người dùng trong Git.
