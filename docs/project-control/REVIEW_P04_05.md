# Review bước 04.05 — User Stories và AC khách web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-020 |
| Ngày / trạng thái | 2026-12-20 / đủ đầu ra và review nội bộ; mô phỏng/Draft-Proposed |
| Phạm vi |20 stories khách/60 AC; chưa bước 04.06, code hoặc UI đã xây dựng |

## Kết quả

[Register20 stories](../04-requirements-specification/user-stories/README.md), DOC-SPEC-038 và US-001…020, DOC-SPEC-039…058 có câu English As a/I want/so that, diễn giải tiếng Việt, điều kiện, điểm chạm gợi ý, FR/UC, rule cục bộ UC/BRL Planned, action quyền, OQ và liên kết AC. Ba nhóm gồm7 tài khoản/tìm hàng,7 giỏ/checkout/tiền/chính sách,6 theo dõi/hậu mãi. Không tách add/change/remove giỏ thành3 stories để tăng số.

[ACCEPTANCE_CRITERIA](../04-requirements-specification/ACCEPTANCE_CRITERIA.md), DOC-SPEC-037 có AC-001…060 canonical duy nhất:20 positive/20 negative/20 boundary. Mỗi story dẫn3 AC nguồn chung, không chép Gherkin sang bản cạnh tranh. UC bổ sung link ngược US/AC;81 scenario cũ vẫn cục bộ, không cộng thành141 AC hoặc test Passed.

Nguồn chỉnh sửa: [web-core-stories.json](../04-requirements-specification/web-core-stories.json), [story_pipeline.py](../../scripts/story_pipeline.py) --write/--check. Sau đổi trace story, chạy [use_case_pipeline.py](../../scripts/use_case_pipeline.py) --write/--check để cập nhật UC views.27 định nghĩa UC JSON giữ nguyên; Markdown chỉ đổi trace/status prose. [ID conventions](../04-requirements-specification/ID_CONVENTIONS.md) ghi US-001…020/AC-001…060; bước 04.06 tiếp **US-021/AC-061**.

Trực tiếp nối19 FR core/17 UC, chỉ Customer/Guest. Không tuyên bố đủ31 FR vận hành,40 stories toàn Phase4 hoặc feature ngoài core đã hoãn. Profile hiện hành khác địa chỉ lần mua/snapshot; danh mục khác tìm có điều kiện; COD khác nguồn đã thu. Điểm chạm là gợi ý thiết kế, chưa Screen ID hoặc prototype.

## Quy tắc cần giữ

- BRL canonical chưa có: dẫn UC/Rn có thật và ghi Planned; không cấp BRL giả. Khi có catalogue phải nối lại đúng nguồn.
- Guest cần proof/policy cho action conditional; thiếu thì deny/chờ. Biết ID/số liên hệ không ownership, role client không quyền staff.
- US-019 chỉ gửi đề nghị hoàn qua case own UC-018; UC-019 là bước Manager nội bộ. Link UC không cấp quyền khách approve/execute/đọc raw finance. Request hủy/ACK chặn cũng khác Cancelled.
- Giỏ/quote chưa giữ/quota/thu; chốt chung SKU/quota/snapshot. Response mất phải tra ý định gốc, không tạo hiệu ứng lần hai. Tiền muộn sau hủy không tự hồi đơn/hoàn/giành SKU.
- Given thuận lợi không đóng OQ hoặc tự đặt OTP/TTL/window/phí/rounding/SLA. COD, giao, tiền về và việc chờ tách nhau.

## Kiểm đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| Story/source/view | **Passed**20 ordered US/60 global AC, đúng Customer/Guest/FR core; UC/rule/action/OQ có thật, views khớp JSON |
| Đối chiếu độc lập | **Passed**20 mục tiêu English khác nhau,60 bộ Given/When/Then không trùng,60 explicit anchors đúng thứ tự,20 file; đọc lại ngữ pháp và quyền đề nghị hoàn |
| UC/preservation | **Passed** so2d0655d: ASM/Phase1/2/3/diagrams/BRD/MVP/SRS/FRD/data/CRUD/permission/27 UC definitions/catalogue không đổi. UC views chỉ thêm trace/status và khớp renderer |
| Text/link/diff | **Passed**151 Markdown/109 business Document ID duy nhất/8838 local links và explicit anchors, UTF-8/limited secret patterns và staged diff. Không external URL validation hoặc bảo đảm mọi secret |
| Product/gate | **Not Run** UI/API/DB/auth/permission/transaction/race/retry/payment/exporter/restore/UAT/gate8.60 AC là expected behavior, không60 test Passed |

Không vẽ lại UML/BPMN, tạo test suite tài liệu hoặc chạy lại editor/XSD khi nguồn không đổi.24 OQ8 partial/16 Open/0 Closed, NFR010/011 quantitative acceptance Blocked giữ như nguồn. Chưa baseline thật, độc lập QA/sign-off hoặc thực hiện bước 04.06.

## Git và điểm tiếp

Đã kiểm/push từng nhóm, đối chiếu main: A [3cf8bb7](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/3cf8bb7576f3bc054eaaf98f4253bed959ed98ad), B [fdbdcaf](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/fdbdcafd1a97f69c9ddb491470789f418ec79939), C [b4ba947](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/b4ba9474927a78576946aabf943adf3a4175714d). D review/README/tracking/proofread renderer commit/push sau kiểm, mã tra Git log/remote tránh self-reference; không force/rewrite.

DEC-074 mở đúng phần,075 chốt kết quả. Dừng sau bước 04.05. bước 04.06 khi được giao: stories vận hành từUS-021/AC-061 và Product/Sprint Backlog gọn theo core để chuẩn bị thiết kế. Giữ Activity final ở System, Sequence1 actor+4 BCE và Admin technical tách quyền nghiệp vụ.
