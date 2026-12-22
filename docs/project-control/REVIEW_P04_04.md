# Review bước 04.04 — Use Case vận hành cho phạm vi thiết kế core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-019 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra nội bộ theo phạm vi ưu tiên người dùng đã điều chỉnh |
| Giới hạn | Mô phỏng / Draft-Proposed; chưa bước 04.05, code, web deploy hoặc phê duyệt nghiệp vụ |

## Đầu ra và phạm vi

[Register27 UC](../04-requirements-specification/use-cases/README.md) có UC-014…027 mới, DOC-SPEC-023…036: sản phẩm/nội dung, nhận và xử lý đơn/việc bàn giao, soạn-giao, hủy, đổi trả, hoàn mock, nhận kho, kiểm kê/điều chỉnh, promotion, đối soát, report/dashboard/export, staff/quyền, POS và tranh lệch giao nhận. Giữ nguyên13 UC cũ. Mỗi UC mới đủ16 trường gốc,4 bước chính,2 alternative/2 exception gắn bước/điểm kết thúc,3 rule cục bộ và3 scenario Gherkin positive/negative/boundary.

Mới14 UC/56 bước chính/28 alternative/28 exception/42 rule cục bộ/42 Gherkin dự thảo; tổng27 UC/120 bước/54 alternative/54 exception/81 rule cục bộ/81 Gherkin. Không phải số feature/effort/test Passed.27 vượt tối thiểu25 vì POS và tranh lệch giao nhận là mục tiêu riêng, không tách mỗi nút giỏ/tác vụ kỹ thuật để tăng số.

**Theo yêu cầu mới “cái nào không cần thiết thì bỏ qua, để đến quá trình thiết kế web” (DEC-072):** ưu tiên toàn bộ31 FR core, tổng36/41 FR được nối tới UC. Hoãn **chỉ UC chi tiết** cho5 FR ngoài core034 wishlist/035 NCC-PO/036 cảnh báo/038 review/039 notification; có lý do trong register/JSON và nhãn sơ đồ. Không xóa FR, sửa release, nhận làm xong phần hoãn hoặc bỏ nghĩa vụ full scope. Trước khi thiết kế/code các feature được hoãn phải bổ sung UC/AC/design tương ứng. BRL/AC canonical/US chi tiết vẫn Planned ở phần tương ứng; rule/Gherkin trong UC có nội dung, không cấp ID catalogue giả.

[Sơ đồ tổng quan](../../diagrams/uml/use-cases.svg) giữ mẫu một boundary/actor hai bên,6 app role/1 mock/48 primary association/26 mục tiêu; thêm mapping tới đủ27 UC và phần hoãn. [Nguồn mapping](../../diagrams/uml/use-case-overview.json), [nguồn đặc tả](../04-requirements-specification/use-cases.json), [pipeline](../../scripts/use_case_pipeline.py) là điểm chỉnh sửa. Bản chi tiết13 UC khách chỉ sửa chú thích điều hướng vận hành; không thay ý nghĩa/association. Carrier mock là secondary source trong vài UC vận hành, không app role mới; tổng quan chỉ vẽ actor chính/nguồn Payment mock, không đầy đủ mọi secondary interaction.

## Nội dung cần cho thiết kế

- Quyền request khác approve/execute; Warehouse đếm/nhận/đề nghị không tự duyệt adjustment, Sales/khách không tự hoàn. Admin technical khác Manager authority; ORD subset Sales, owner hai account không là hai reviewer. C thiếu policy/ủy quyền/reviewer thì deny/chờ.
- Chốt/giữ chung SKU/quota/snapshot; giỏ/quote chưa giữ, quầy không mặc định thắng. Hủy/bàn giao loại trừ tác động trái nhau; nguồn bất định không nhả/giao/thu thêm.8 state đơn tách tiền/giao/việc chờ.
- Nhả trước xuất giảm R, không tăng Q; nhận thực/đạt/lỗi/thiếu/H/I khác nhau. Retry nhận9=8 đạt1 lỗi không cộng lại; đợt mới1 đạt khác retry; H→Q không nhận vật lý hai lần.
- Trần hoàn450k−100k−150k=200k; nguồn mock khác posting, unknown khác0; COD chưa thu không có capture để hoàn. POS nhận300k/trả50k áp250k, không tự quy định doanh thu pháp định. D1/D3 COD350k−25k=325k khác kỳ, không cộng gross+net thành675k.
- Report/export đúng grain/filter/kỳ/as-of/coverage/quyền tạo-tải/field; lỗi nguồn khác rỗng thật, text xuất không thực thi công thức. Tranh lệch giữ hai phía thay sửa Delivered/hoàn tự động.

## Kiểm đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| Source/view UC | **Passed**27 ordered IDs/16 trường/branch anchors/rule/Gherkin/known actors-actions-data/FR-NFR/parent/source/process/OQ;14 file mới +register khớp JSON |
| Coverage độc lập | **Passed**31/31 core FR,36/41 FR tổng;5 deferred đúng ngoài core, tổng covered+deferred=41.13 record đầu và13 file UC cũ giữ nguyên so0d92e2f |
| UML | **Passed**27 UC mappings tới26 mục tiêu có thật,48 primary association/6 role, guard Admin technical; SVG/PNG/PlantUML text khớp nguồn, mở PNG mới rà label/layout. Activity/Sequence giữ nguyên nguồn/hình và quy ước4 final System/1 actor+4 BCE |
| Preservation | **Passed** ASM/Phase1/2/3/master/catalogue80 dòng/24 OQ/BPMN/context/Activity/Sequence và BRD/MVP/SRS/FRD/data/CRUD/permission/JSON cũ không đổi. ID_CONVENTIONS chỉ cập nhật phân bổ UC |
| Text/link/diff | **Passed** Markdown/local links/explicit anchors/UTF-8/unique business Document ID/limited secret patterns và staged diff; 128 Markdown/87 business Document ID duy nhất/7994 local links và explicit anchors. Không external URL validation hoặc bảo đảm mọi secret |
| Sản phẩm/editor | **Not Run** UI/API/DB/transaction/race/idempotency/permission/exporter/restore/UAT/gate8, PlantUML compile/Draw.io import. Gherkin là expected behavior, không test đã chạy |

Để giữ tiến độ, không tạo thêm Activity/Sequence, test suite tài liệu hoặc chạy lại Modeler/XSD/BPMN khi nguồn không thay đổi. Bộ kiểm nguồn/view/link hiện có và kiểm mapping/coverage là đủ cho thay đổi tài liệu này. Không tự chọn TTL/phí/rounding/cutoff/proof/RPO/RTO; OQ vẫn8 partial/16 Open/0 Closed, NFR010/011 quantitative acceptance còn Blocked như nguồn. Review cùng người soạn, không independent QA/sign-off.

## Git và điểm dừng

Đã kiểm/push từng nhóm và đối chiếu main: A [66a1689](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/66a1689fa2ffeb66df1d0d7c82bbb616ee5a591c), B [61def60](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/61def6079d68aa95bd7978be9e2d34d6763bb89b), C [b5107ac](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/b5107ac1a47e940f9117c6e1188d1945a2ddd5ce). Nhóm cuối diagram/README/review/tracking commit/push riêng sau kiểm; mã tra Git log/remote, không self-reference/force/rewrite.

DEC-072 mở phạm vi ưu tiên,073 chốt kết quả và phần hoãn. Dừng sau bước 04.04 theo phạm vi điều chỉnh, chưa toàn Phase4 hoặc thiết kế web hoàn tất. Phần tiếp bước 04.05 khi được giao:20 User Stories khách +AC Gherkin theo core để chuẩn bị màn hình/luồng, giữ phần ngoài core rõ trạng thái. Không bắt đầu phần đó trong lượt này.
