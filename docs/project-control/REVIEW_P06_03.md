# Review bước 06.03 — Tương tác cho5 luồng web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-029 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra core, review nội bộ, Draft-Proposed |
| Bằng chứng | **MÔ PHỎNG phục vụ học tập; chưa là ứng dụng hoặc giao dịch chạy thật** |
| Phạm vi | Prompt28/bước 06.03; không tự bước 06.04, dựng UI hoặc chạy database |

## Đầu ra

[DOC-SPEC-101 Interaction Design](../06-system-design/INTERACTION_DESIGN.md) giữ bảng trace UC/US/AC/quyền/collection và bước cùng nguồn với5 Sequence: đăng nhập, thêm/sửa giỏ, đặt hàng, thanh toán online mock và nhân viên xác nhận đơn được phân công. Tổng127 message, mỗi hình đúng1 actor+2 Boundary+1 Control+1 Entity, có thành công/lỗi/kết quả chưa rõ. Entity là facade phân tích aggregate/UoW; tên method là contract dự kiến, không API đã lập trình.

[Register và hình bổ trợ](../../diagrams/uml/README.md#p06-03--tương-tác-web-core): Activity checkout22 node/22 cạnh/4 final đều ở System; State lát cắt4 node/5 cạnh T01/T02/T06/T07/T08 đúng mô hình8 state/12 cạnh bước 05.02; Use Case focused6 UC/7 liên kết có thật, không thay toàn bộ27 UC. Tổng8 sơ đồ,16 SVG/PNG,7 PlantUML và1 Draw.io. Preview vẽ trực tiếp từ JSON; chưa chạy PlantUML hoặc Draw.io engine.

Checkout quote lỗi/thiếu phí-rounding-policy dừng trước consent, không điền tổng giả. Critical commit cùng order/snapshot/SKU/quota/intent/audit theo fence bước 06.02; không giữ dở. Payment persist intent chắc chắn trước dispatch ngoài transaction; nguồn mock trusted server/effect/amount khác return browser; nguồn receipt khác posting. Intent cũ chỉ resume khi đã tra và chứng minh chưa dispatch, có policy/quyền/dedup; unknown giữ chờ, không tự thu mới. Thu muộn không revive đơn/tự refund. Xác nhận chỉ T01 có guard, không tự giữ SKU/thu lần hai hoặc chuyển Shipping/Completed; Admin kỹ thuật không mặc nhiên có quyền nghiệp vụ.

## Kiểm đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| Sequence source-view | `interaction_pipeline.py --check`:5 luồng/127 message,1 actor+4 đối tượng mỗi hình; trace ID/quyền/action/collection/operation kind, hướng gọi/return và fragment cân bằng;16 view khớp gồm15 file hình/PlantUML và phần sinh trong tài liệu |
| Support source-view | `interaction_support.py --check`: Activity22/22/4 final System; State4/5 cạnh exact canonical; focused6 UC/7 liên kết;10 output khớp, XML/độ rộng nhãn |
| Negative guards |8 mutant trong bộ nhớ bị từ chối: thêm lifeline, actor gọi Entity, cấp callback mock cho khách, bỏ same-intent recovery, dispatch mock trong transaction, fragment chưa đóng, final Activity sang actor lane, cạnh State T99 tự tạo. Không sửa file nguồn để thử |
| Xem hình | Mở8 PNG mới; sửa khoảng cách header fragment và nhãn thông điệp2 dòng, rà lại checkout/payment sau tinh chỉnh.8 PNG decode/verify; không kiểm bằng chứng app hoặc đo UX |
| Regression phù hợp | `render_use_cases.py`, `render_activity.py`, `render_sequence.py`, `data_design_pipeline.py`, `render_data_design.py`, `design_diagrams.py` đều `--check` Passed. Không rerun workbook/BPMN editor khi nguồn không đổi |
| Bảo toàn nguồn | Đối chiếu base3128391: file cũ chỉ thay README/tracking/ID/decision và append UML README.80 yêu cầu/31 core FR/27 UC/40 US/120 AC/38 BRL/quyền/RTM/Excel/ASM/Phase1–3, MongoDB source/CRUD và kiến trúc/context/DFD/BPMN/UML cũ giữ nguyên; thân UML README cũ là prefix nguyên vẹn |
| Tài liệu | Passed207 Markdown/152 business Document ID duy nhất/11439 local links và explicit anchors; UTF-8/replacement-character/limited secret patterns và diff check. Không kiểm URL ngoài hoặc sản phẩm |

Nguồn [interaction-model.json](../06-system-design/interaction-model.json), [interaction-support.json](../06-system-design/interaction-support.json), [checkout-core.json](../../diagrams/uml/activities/checkout-core.json); công cụ [Sequence](../../scripts/interaction_pipeline.py) và [support](../../scripts/interaction_support.py). Sửa nguồn rồi chạy `--write`, sau đó `--check`; không sửa riêng bảng/hình sinh. Đây là công cụ tài liệu, chưa MODEVA application.

## Giới hạn và bàn giao

24 OQ giữ8 partial/16 Open/0 Closed, NFR010/011 quantitative Blocked OQ-021/022.15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 cần refinement đúng nguồn trước code vẫn mở; không thêm mapping giả. Guest proof/identity/TTL/window/fees/rounding/authority/reviewer/timezone/cut-off/mốc trạng thái còn điều kiện. Không có policy thì deny/chờ, không gọi review nội bộ là khách duyệt/baseline/gate8.

A [0772c41](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/0772c41161d41d828db16caed4ce64d2fe4cecf0)5 Sequence và B [4687f0c](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/4687f0c86fa05009b2eb084030172be435b27cb6) Activity/State/Use Case và refinement đã push riêng, HEAD/remote main khớp sau từng nhóm. C README/review/tracking commit sau kiểm, hash cuối tra Git log/remote để tránh tự tham chiếu.

**App/UI/API/MongoDB/seed/migration/transaction/race/permission/recovery/report query/UX/UAT/deploy: Not Run.** Giới hạn4 đối tượng giữ mẫu người dùng, mock adapter được chú thích trong self-call Control, không protocol tích hợp đầy đủ hoặc nguồn do browser xác nhận. Bước tiếp khi được giao là bước 06.04:5 Sequence giữ tồn/hủy/trả/hoàn/nhập, Activity/State và navigation/screen flow hệ thống để bàn giao UI/UX. Chưa tự thực hiện phần đó.
