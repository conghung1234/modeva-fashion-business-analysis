# MODEVA — Activity Diagram: checkout

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-002 |
| Trạng thái | Mô phỏng / Draft-Proposed, chưa thực thi |
| Phạm vi | Một luồng checkout UC-010 theo yêu cầu mới, không toàn Phase6 |

![Activity checkout](checkout.svg)

[PNG](checkout.png) · [Nguồn chỉnh sửa Draw.io](checkout.drawio) · [JSON nguồn](checkout.json).

Áp dụng phong cách PDF mẫu người dùng: hai swimlane dọc, action bo góc màu xanh, initial/final, mũi tên control flow và diamond có guard. Thay toàn bộ nghiệp vụ gửi chỉ số bằng MODEVA; không sao chép logo/watermark hoặc công bố PDF mẫu.

Nguồn nghiệp vụ: [UC-010](../../../docs/04-requirements-specification/use-cases/UC-010.md), [PROC-004](../../../docs/03-business-process-analysis/processes/PROC-004.md), [FRD](../../../docs/04-requirements-specification/FRD.md). Tách khách và hệ thống; Guest chỉ đi checkout khi proof/policy đủ. Giỏ/quote chưa giữ; tái kiểm quyền/bản/SKU/quota tại chốt. COD khác đã thu, online chuyển mock. Ba kết quả chốt: đã rõ thành công, từ chối trước cam kết, chưa rõ cần tra cùng ý định. Nhánh chưa rõ không tự rollback/tạo đơn/giữ/lượt lần hai.

Vòng sửa dữ liệu quay về merge rõ trước bước nhập, tránh nhiều đầu vào bị hiểu thành implicit join. Khách có thể dừng. Theo chỉnh sửa trực tiếp của người dùng, toàn bộ4 final/stop đều nằm ở lane Hệ thống, gồm dừng, từ chối, thành công và chờ xác minh; initial vẫn ở lane khách. Final của activity chỉ kết thúc lượt tương tác, không có nghĩa Completed của đơn hoặc case nghiệp vụ xong. Nhánh từ chối cho phép bắt đầu lượt mới có lựa chọn; không tự retry cam kết.

[render_activity.py](../../../scripts/render_activity.py) --write/--check kiểm2 lanes/22 node reachable/22 edge/guards và retry merge, sinh SVG/PNG/Draw.io XML. Đã chạy và mở PNG để rà lane/nhãn/đường nối; nhãn decision đặt lệch đường. Draw.io engine import/edit: **Not Run**; chỉ XML/nguồn/render được kiểm, không giả mở bằng editor. Draw.io nguồn chỉnh sửa là mô hình tài liệu, không workflow executable.

App/transaction/idempotency/permission/UAT/gate8 Not Run. TTL/proof/fees/rounding chưa tự chốt. Giữ30 BPMN cũ làm nguồn quy trình riêng, không đổi BPMN thành UML bằng cách sửa nhãn. Các Activity khác còn Planned theo phần tương ứng, chưa làm toàn Phase6.
