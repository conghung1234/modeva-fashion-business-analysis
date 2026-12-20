# MODEVA — Use Case Diagram P04-03

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-001 |
| Ngày / trạng thái | 2026-12-20 / Draft/Proposed, mô phỏng phục vụ học tập |
| Phạm vi | UC-001…013 đã đặc tả; chưa toàn hệ thống hoặc25 UC Phase4 |

![Use Case Diagram — mô phỏng](use-cases.svg)

[Xem PNG](use-cases.png) · [Nguồn PlantUML](use-cases.puml) · [13 đặc tả UC](../../docs/04-requirements-specification/use-cases/README.md).

Hai view biểu diễn cùng boundary MODEVA. View A: Guest/Customer và Payment mock với13 UC; View B lặp5 UC tương ứng để nhìn rõ bốn role nhân viên. Tổng vẫn13 UC duy nhất,6 app role và một external actor Payment mock,43 association. Staff tham gia đăng nhập/đăng xuất/đọc public ở phạm vi hiện tại; kho, POS, quản trị và vận hành đơn còn P04-04, không bị loại khỏi full scope. System handler nằm trong MODEVA; không vẽ như role thứ7.

Association nét liền chỉ sự tham gia, không thứ tự chạy, dữ liệu, grant hoặc bảo đảm mọi nhánh đều được phép. Không dùng include/extend chỉ để nối các bước UI; các mục tiêu có thể tái dùng FR/handler mà không cần biến quan hệ điều hướng thành quan hệ UML. Guest không kế thừa Customer; UC-009/010/011/013 của Guest cần proof/policy đủ nguồn, ô C thiếu thì deny/chờ. Permission chi tiết theo matrix, không cấp quyền từ đường nối.

Nguồn ký pháp: [OMG UML2.5.1](https://www.omg.org/spec/UML/2.5.1/About-UML), tra trong phiên P04-03; actor/use case/system boundary/association được dùng ở mức tài liệu phân tích. Đây không phải XMI, chứng nhận UML conformance hoặc mô hình thực thi.

Nguồn chỉnh sửa là [use-cases.json](../../docs/04-requirements-specification/use-cases.json); [render_use_cases.py](../../scripts/render_use_cases.py) sinh đồng thời PlantUML text, SVG và PNG từ cùng actor/UC/association. Chạy `python -X utf8 scripts/render_use_cases.py --write` rồi `--check`. Render cần Pillow và font Segoe UI của Windows như tooling sơ đồ đã có; không chọn runtime/package version cho ứng dụng.

Đã chạy: coverage13 ID/6 role/1 mock/43 association, XML/ID duy nhất, độ rộng nhãn, source-output byte match cho cả3 file. Đã mở PNG để rà nhãn/boundary/đường nối: chữ đọc được, đường không xuyên oval/nhãn, đường association giao nhau trong vùng trống không là junction. Hình do script dự án tạo từ nguồn mô phỏng, không asset khách hàng hoặc ảnh bên thứ ba. Font được tham chiếu khi render, không phân phối font file.

**PlantUML engine: Not Run.** File .puml là nguồn văn bản chỉnh sửa; SVG/PNG do renderer tài liệu tạo trực tiếp từ JSON, không tuyên bố được PlantUML server/engine biên dịch. Product tests/UAT/gate8 Not Run; chưa code app hoặc deploy.
