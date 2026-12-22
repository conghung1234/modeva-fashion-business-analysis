# Review — UML theo ba mẫu người dùng

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-018 |
| Ngày / trạng thái | 2026-12-20 / đủ thay đổi và review nội bộ |
| Phạm vi | Chỉnh Use Case; một Activity checkout; một Sequence lịch sử nhập. Mô phỏng/Draft-Proposed |

## Yêu cầu và đầu ra

- [Use Case tổng quan](../../diagrams/uml/use-cases.svg): một khung MODEVA, actor hai bên, oval nền trắng/viền đen theo hình mẫu.26 mục tiêu tham chiếu41 FR,6 app role/1 Payment mock,48 primary association. Admin chỉ nối quản trị kỹ thuật/tập quyền và audit; các quyền public/hỗ trợ dùng chung xem matrix/bản chi tiết. Mỗi mục tiêu chỉ cấp action theo role/field/mốc, không trọn quyền vì có đường nối.
- [Chi tiết13 UC](../../diagrams/uml/use-cases-details.svg) và nguồn tương ứng được giữ byte-identical từ bản trước; không tạo thêm UC-014 hoặc gọi26 mục tiêu là26 đặc tả. Planned/Conditional/Mixed ghi trên từng oval tổng quan. Các mục tiêu vận hành chưa có hồ sơ vẫn Planned.
- [Activity checkout](../../diagrams/uml/activity/checkout.svg): theo phong cách PDF mẫu, hai swimlane/action xanh bo góc/decision guard/initial-final.22 node/22 edge reachable. Theo chỉnh sửa mới nhất, **toàn bộ4 final/stop nằm ở System** (dừng, từ chối, thành công, chờ xác minh). Có guard và merge rõ cho vòng sửa.
- [Sequence lịch sử nhập](../../diagrams/uml/sequence/receipt-history.svg): đúng **1 actor +4 object lifeline**: Quản lý, TrangChuView boundary, LichSuNhapHangView boundary, NhapHangController control, Receipt entity.25 message; break/alt phân biệt quyền, dữ liệu có/rỗng/lỗi và detail có kết quả hoặc lý do chưa đọc được.

[Hướng dẫn Use Case](../../diagrams/uml/README.md), [Activity](../../diagrams/uml/activity/README.md), [Sequence](../../diagrams/uml/sequence/README.md) có JSON nguồn/renderer và PlantUML hoặc Draw.io chỉnh sửa. Có12 output trong4 bộ SVG/PNG/editable-source: overview,13UC detail, activity,sequence. Chỉ dùng bố cục/ký hiệu của mẫu; không sao chép nghiệp vụ/logos/watermark/file mẫu lên GitHub. PDF một trang được render bằng Poppler và xem trực quan trong phiên; ảnh mẫu đã mở/xem.

## Kiểm và giới hạn

| Kiểm | Kết quả thật |
|---|---|
| Use Case pipeline | **Passed** nguồn41 FR/26 mục tiêu, actor/action đối chiếu permission, guard Admin chỉ technical, source-output cho6 file;13 UC/43 association của bản chi tiết giữ nguyên |
| Activity | **Passed**2 lanes/22 node/22 edge, graph reachability, decision guards, explicit retry merge,4 final nằm System cả metadata và tọa độ, XML/source-output3 file |
| Sequence | **Passed** đúng kinds actor/boundary/boundary/control/entity;25 message/fragment stack; actor không gọi Entity, chỉ Control truy Entity; source quyền/FR có thật và3 output khớp |
| Negative guard trong bộ nhớ | **Passed**3 ca: final sang lane khách, thêm actor thứ hai, actor gọi Entity trực tiếp đều bị từ chối. Không sửa nguồn hoặc gọi product tests |
| Rà hình | **Passed** đã mở PNG mới nhất của cả3 loại; sửa đường overview thành đường riêng tới actor chính, lệch nhãn activity khỏi mũi tên, che lifeline phía sau nhãn sequence;4 final System đã xem lại |
| Bảo toàn nguồn | **Passed** so36f6f1b: ASM/Phase1/2/3/BPMN/context/master,80 yêu cầu/các bước 04.01/02 JSON/view và13 UC definitions không đổi. Bản diagram cũ giữ đúng byte tại details.*; UC register chỉ đổi navigation tới tổng quan/chi tiết |
| Text/link/staged diff | **Passed** UTF-8/local links/anchor/unique business ID/limited secret-pattern checker và diff trước commit bàn giao; 113 Markdown/73 business Document ID duy nhất/6816 local links và explicit anchors. Không external URL validation/toàn diện secret scan |
| Editor/ứng dụng | **Not Run** PlantUML engine compile, Draw.io import/edit, UI/API/DB/transaction/permission/UAT/gate8. SVG/PNG do renderer tài liệu sinh trực tiếp từ JSON, không giả engine hoặc sản phẩm chạy |

Sequence Receipt là read-only, không tăng tồn từ PO hoặc số dự kiến. Activity chưa rõ không tự rollback/tạo lại đơn/R/lượt; COD không paid. Guest proof/quota/TTL/authority/fees/rounding và NFR010/011 thresholds còn nguồn/OQ, không chốt bằng sơ đồ. Owner/Admin cùng người không thành hai reviewer. C chưa đủ điều kiện vẫn deny/chờ, dù oval hoặc luồng thuận lợi đã được vẽ.

Đây là yêu cầu bổ sung có phạm vi rõ sau bước 04.03, không hoàn tất Phase6, không tự thực hiện bước 04.04 hoặc tạo class/API/DB implementation.13 UC vẫn Draft/Proposed,80 catalogue/24 OQ8 partial/16 Open/0 Closed giữ nguyên. Review cùng người soạn không independent QA/approval.

## Git và bàn giao

Đã kiểm/push từng nhóm và đối chiếu main: Use Case [4ce6258](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/4ce6258a54df89667d185b8d0ffd83c9856ad588), Activity [338b9ac](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/338b9ac515cbd8f329d51ab447edeabdf3f58e91), sửa final System [5201b1a](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/5201b1a529d76839ba6abd40a188084a477c59f1), Sequence [49fb850](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/49fb8501b0f94f204131ed16c9b28499ec7551ab). Nhóm review/README/tracking cuối commit/push riêng sau kiểm, mã tra Git log/remote, không self-reference hoặc force/rewrite.

DEC-070 ghi phạm vi;071 giữ quy ước mẫu và4 final System cho các lần sửa tiếp. Phần kế hoạch kế tiếp vẫn bước 04.04 khi được giao, không bỏ qua các gate để có code/deploy giả.
