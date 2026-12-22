# Review bước 06.04 — Tương tác, điều hướng và cập nhật portfolio Dev +BA

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-030 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra core và review nội bộ / Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập; chưa ứng dụng hoặc giao dịch chạy thật** |
| Phạm vi | Prompt29/bước 06.04 và steering đổi tên/mục tiêu Dev +BA, database diagram, đủ Activity–Sequence cho mọi chức năng web core, mỗi Activity chỉ1 final trong System |

## Kết quả

- [5 Sequence vận hành mới](../../diagrams/uml/sequences/README.md): giữ tồn trong checkout, xét hủy/handoff, nhận kiểm hàng trả, duyệt/thực hiện hoàn mock và nhập kho.120 message mới, đủ10 Sequence chi tiết cùng127 message bước 06.03. Có lỗi quyền/nguồn/bản, known/rejected/unknown và tra cùng ý định; không coi timeout là rollback.
- [27 cặp Activity–Sequence mức chức năng](../../diagrams/uml/functions/README.md): mỗi UC-001…027 có cả hai hình, phủ31 core FR hiện hành. Thanh toán UC-011, đối soát/COD UC-023 và quầy UC-026; thống kê/báo cáo UC-024; nhập hàng UC-020 đều có đủ.27 Sequence mức chức năng +10 chi tiết =37 Sequence core, không tính ví dụ lịch sử nhập cũ. Hình coordinator lược gọn không thay guard nhiều bước trong bản chi tiết hoặc cấp thêm quyền.
- **Mỗi Activity đúng1 final ở System**. Toàn29 model gồm27 chức năng và2 bản checkout cũ đều đạt; các nhánh hội tụ qua merge. Final là kết thúc lượt tương tác, không đóng nghĩa vụ pending hoặc tự chuyển Order Completed. Mỗi Sequence đúng1 actor+2 Boundary+1 Control+1 Entity; actor minh họa không ôm mọi capability của UC.
- [DOC-SPEC-102 State Design](../06-system-design/STATE_DESIGN.md):8 state/12 cạnh lấy nguyên từ bước 05.02, guard/tác động kho/conditional có bảng; tiền/nguồn/posting/refund/case/chứng từ riêng. Không thêm Cancelled→Confirmed, không initial/final Order mặc định để đóng policy bằng hình.
- [DOC-SPEC-103 Navigation Design](../06-system-design/NAVIGATION_DESIGN.md): Sitemap/Screen Flow/Navigation Flow,27 UC/6 role/4 vùng và action/grant theo nguồn. Public không bị ép đăng nhập; own/proof/phân công/field/mốc được tái kiểm server, Admin kỹ thuật không tự business approval. Đây là màn hình logic/node ID cục bộ, chưa Screen ID, URL hoặc UI.
- [Database overview mới](../../diagrams/erd/database-overview.svg): chọn12 collection/10 quan hệ Ref từ schema, gắn PNG trong README Anh-Việt.4 view chi tiết cũ vẫn phủ24 collection/79 Ref path; Class/schema/index/field dictionary không đổi. Có Mermaid chỉnh sửa và SVG/PNG; không foreign key SQL tự động hoặc database đã provision.
- Tên hiện hành [MODEVA — Fashion Commerce & Store Operations](../../PROJECT_IDENTITY.md), repository [modeva-fashion-commerce](https://github.com/conghung1234/modeva-fashion-commerce), mục tiêu Developer Intern +Business Analyst Intern. GitHub đổi tên cùng repository ID, giữ visibility/default branch/lịch sử; origin mới đã kiểm. Local đã đổi thành `D:\web\modeva-fashion-commerce`. README, Project Overview, tiêu đề Use Case và header nhận diện hiện hành của master prompt đồng bộ; thân prompt/lời stakeholder/bằng chứng lịch sử giữ nguyên.

## Kiểm đã thực hiện

| Kiểm | Kết quả thực tế / giới hạn |
|---|---|
| Operations interactions | `operations_interactions.py --check`:5 luồng/120 message,16 output khớp; đúng actor/UC/story/action/collection/operation kind, fragment, transaction/provenance/recovery; đủ10 luồng chi tiết không trùng ID |
| Function diagrams | `web_function_diagrams.py --check`:27 UC/31 FR core,27 Activity/27 Sequence,190 source/view khớp. Human actions có grant thật, báo cáo core không tự bật export/dashboard;1 actor+4 BCE/fragment/own scope/recovery và guard transaction |
| Single final | Quét toàn29 Activity JSON: mỗi model chỉ1 final/lane System. Kiểm reachable/reverse completion, guard phân nhánh riêng, explicit merge và không cạnh đi ra final;13 node/15 cạnh mỗi model. Input đứng trước kiểm dữ liệu/consent, không quyết định giá trị chưa nhập |
| State/navigation | `system_flow_design.py --check`:14 output khớp;8 state/12 transition ID exact source;27 UC/6 role/4 vùng, không function hoặc actor bị mất. Khu technical chỉ UC-025/003, action/grant trong bảng không tự biến C thành quyền đã cấp |
| Negative design guards |10 mutant bị từ chối trong bộ nhớ: mất function pair, sai actor, action ngoài UC, bật export hoãn, thêm final thứ2, final ở actor lane, thêm lifeline thứ6, actor gọi Entity, bỏ guard trần refund, dispatch mock trong transaction. Không sửa nguồn để thử |
| Hình và nguồn chỉnh sửa | Mở5 Sequence vận hành qua contact sheets; database overview, State,3 view điều hướng, Sequence nhập hàng mức chức năng và Activity thanh toán/nhập/thống kê. Sửa nhãn fragment, thứ tự input-validation, nhãn decision Draw.io nằm ngoài diamond, lề sitemap và mũi tên T08.67 PNG mới/thay đổi decode/verify Passed; SVG XML/độ rộng nhãn được renderer kiểm. Chưa mở/import PlantUML/Mermaid/Draw.io engine hoặc chạy product |
| Regression phù hợp | `interaction_pipeline.py`, `interaction_support.py`, `render_activity.py`, `render_sequence.py`, `data_design_pipeline.py`, `render_data_design.py`, `design_diagrams.py`, `render_use_cases.py` với `--check` đều Passed. ERD/Class/register hiện19 output vì thêm overview, các view cũ nguyên bản. Không rerun workbook/BPMN editor khi nguồn tương ứng không đổi |
| Bảo toàn nguồn | Đối chiếu base3a9778f:475 file cũ, chỉ29 file được phép thay (tracking/nhận diện/renderer/Activity/overview register). Nguyên thân master prompt và4 ERD/Class definition cũ khớp.80 yêu cầu/27 UC/40 US/120 AC/38 BRL/quyền/RTM/Excel/ASM/Phase2–3/schema MongoDB/architecture/DFD/BPMN giữ nguyên; Project Overview chỉ đổi nhận diện/mục tiêu/revision |
| Tài liệu | Passed213 Markdown/154 business Document ID duy nhất/11775 local links và explicit anchors; UTF-8/replacement-character/limited secret patterns và diff check. Không kiểm URL ngoài hoặc sản phẩm |

Nguồn chỉnh sửa: [operations-interactions.json](../06-system-design/operations-interactions.json), [web-functions.json](../06-system-design/web-functions.json), [system-navigation.json](../06-system-design/system-navigation.json), [ERD layout](../../diagrams/erd/data-views.json). Chạy công cụ liên quan với `--write` rồi `--check`; không sửa riêng view sinh. PNG/SVG được vẽ trực tiếp từ nguồn qua Canvas/Pillow, không tuyên bố đã chạy engine UML hoặc app trace.

## Giới hạn và bàn giao

Đổi tên/mục tiêu portfolio không đổi scope hoặc biến thiết kế thành kinh nghiệm triển khai. Entity là facade phân tích aggregate/UoW; lời gọi coordinator có thể chọn một action/phase, không chạy mọi bước trong một transaction. Adapter mock trusted server ở self-call Control giữ mẫu4 đối tượng, không khách tự gửi success/callback. Hình mức chức năng cần đọc cùng Sequence chi tiết, schema và UC; không protocol tích hợp đầy đủ hoặc test bảo mật/idempotency/race đã đạt.

Nhận/kiểm/eligibility/refund tách quyền và nguồn. Hàng quay về không nhả reservation đã kết thúc rồi cộng kho lần nữa; H→Q khác nhận thực. Hủy/handoff phải phân xử cùng version/fence và nguồn hàng thực, không chỉ nhìn Shipping. Refund giữ trần C−Rf−P, source confirmed/posting unknown vẫn P; mock dispatch sau persist chắc chắn và ngoài retry transaction. Thống kê giữ grain/kỳ/as-of/coverage, missing/query lỗi khác0; chưa report chạy từ MongoDB. Dashboard/export/full exchange/PO/media/stacking đã hoãn không được ngầm bật để gọi đủ chức năng.

24 OQ8 partial/16 Open/0 Closed; NFR010/011 quantitative Blocked OQ-021/022;15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 cần refinement trước code vẫn mở. Không tự chốt identity/Guest proof/TTL/window/fees/rounding/authority/reviewer/timezone/cut-off/mốc Pending/Completed/Returned/POS. Điều kiện chưa đủ thì deny/chờ, không thêm account làm reviewer độc lập giả.

Đã push riêng và kiểm local/remote main sau từng nhóm: A [68d6319](https://github.com/conghung1234/modeva-fashion-commerce/commit/68d6319c102ef4d7dbb6a18eb150d356f913c363), B [81c1c26](https://github.com/conghung1234/modeva-fashion-commerce/commit/81c1c26312b8698ab8e97ad61ec31ea2ee490a95), C [7a101a1](https://github.com/conghung1234/modeva-fashion-commerce/commit/7a101a152e051148dc2c211dbe1eff4d39c65e45), D [0fba053](https://github.com/conghung1234/modeva-fashion-commerce/commit/0fba05360932b6ea58bb750fb866f40f5552f324). E README/review/ID/tracking sau kiểm, hash cuối tra Git log/remote để tránh tự tham chiếu. Thư mục local được đổi sau D, Git history không rewrite.

Ưu tiên bàn giao **bước 07.01 UI/UX foundation** theo yêu cầu sớm tới giao diện; bước 06.05/06 API contracts trong tiến trình gốc vẫn Planned và cần bổ sung trước gate8/code, không coi toàn Phase6 hoàn tất. Chưa tự tạo UI/UX trong lượt này. **App/UI/API/MongoDB/seed/migration/transaction/race/permission/recovery/query report/UX/UAT/gate8/deploy: Not Run.**
