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

Theo chỉnh sửa mới nhất ở bước 06.04, Activity được rút về13 node/15 cạnh và **đúng1 final ở System**. Nhánh không đủ điều kiện/từ chối/đã chốt/chưa rõ hội tụ qua merge trước final; initial vẫn ở lane khách. Final chỉ kết thúc lượt tương tác, không có nghĩa Completed của đơn hoặc case nghiệp vụ xong. Lượt sửa/tra tiếp là lượt mới theo đúng tham chiếu, không tự retry cam kết. Sequence checkout chi tiết vẫn giữ quote/consent/critical transaction và recovery.

[render_activity.py](../../../scripts/render_activity.py) --write/--check kiểm2 lanes/13 node reachable/15 cạnh/guards/explicit merge và đúng1 final System, sinh SVG/PNG/Draw.io XML qua [renderer một final](../../../scripts/activity_canvas.py). Draw.io engine import/edit: **Not Run**; chỉ XML/nguồn/render được kiểm, không giả mở bằng editor. [Bộ27 chức năng](../functions/README.md) dùng cùng quy ước; đây là mô hình tài liệu, không workflow executable.

App/transaction/idempotency/permission/UAT/gate8 Not Run. TTL/proof/fees/rounding chưa tự chốt. Giữ30 BPMN cũ làm nguồn quy trình riêng, không đổi BPMN thành UML bằng cách sửa nhãn. Các Activity khác còn Planned theo phần tương ứng, chưa làm toàn Phase6.
