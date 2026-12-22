# Review bước 06.01 — Kiến trúc và DFD web core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-027 |
| Ngày / trạng thái | 2026-12-20; đủ đầu ra core/review nội bộ, mô phỏng/Draft-Proposed |
| Phạm vi | bước 06.01 theo prompt26 và steering MongoDB/đơn giản/đẩy nhanh; chưa bước 06.02, UI, app, database hoặc deploy |

## Đầu ra và lựa chọn

[System Architecture](../06-system-design/SYSTEM_ARCHITECTURE.md), DOC-SPEC-098: một ứng dụng Next.js/TypeScript, logic Node.js, MongoDB Node.js driver; Vercel/Atlas đề xuất. Hướng này thay PostgreSQL/Prisma trong snapshot cũ theo gợi ý MongoDB của người dùng và yêu cầu giữ đơn giản. Không tách NestJS/microservices/queue riêng. Quyết định công nghệ không là duyệt policy nghiệp vụ, cài đặt hoặc chứng nhận tương thích phiên bản.

Bốn view context/architecture/component/deployment từ [nguồn JSON](../../diagrams/architecture/core-design.json); bốn view DFD từ [nguồn luồng](../../diagrams/dfd/core-flows.json). Tám view có8 Mermaid/8 SVG/8 PNG. [Renderer/checker](../../scripts/design_diagrams.py) vẽ trực tiếp từ JSON, không chạy engine Mermaid hoặc giả có app. Nguồn quyền6 role/31 FR core, bộ rules/snapshot/unknown/replay/transaction được đưa vào ranh giới và trách nhiệm; không bỏ yêu cầu để làm kiến trúc nhẹ.

DFD theo [quy ước/từ điển](../../diagrams/dfd/README.md): Context riêng, Level0 phân rã năm tiến trình; ba trang là cổng ngoài/kho logic/giữa tiến trình của cùng một đồ thị. Level1 chỉ mở2.0 thành2.1…2.3, chưa phân rã toàn hệ thống. Ký hiệu ngoài/kho lặp theo ID để đọc rõ, không tạo thực thể mới. D1…D5 chưa là collection vật lý. Phần tiêu chí quản lý ở DF-007 được refinement theo FR-027/PROC-014; bản CTX-001 lịch sử không sửa. DF-001/002 không đưa full exchange vào core; DF-008 không đưa cảnh báo/dashboard/export ngoài core vào.

## Kiểm đã thực hiện

| Kiểm | Kết quả thật / giới hạn |
|---|---|
| Kiến trúc | Đọc lại MVP/SRS/quyền/data/rules/CTX; phân biệt browser/server/DB/mock, module logic với deployment và authority nghiệp vụ. Các nguồn chính thức Next.js/MongoDB/Vercel được tra và dẫn ngay tại lựa chọn |
| Context → Level0 | Passed12 cổng/chiều gốc,23 phần luồng ngoài có phân hoạch payload; endpoint ngoài và multiset payload từng cổng khớp core projection khai báo. Nội dung payload vẫn là refinement thiết kế, không sự kiện kinh doanh thật |
| Level0 | Passed5 tiến trình/5 kho logic/6 nhóm ngoài;51 luồng =23 ngoài+7 giữa tiến trình+21 kho; không nối entity-store/store-store trực tiếp, không tiến trình thiếu toàn bộ input/output |
| Level0 → Level1 | Passed15 cổng cha của2.0;16 luồng qua ranh giới con giữ endpoint ngoài/chiều/từng payload. S04 được tách quyền vào2.1 và rule SKU/giá-quota vào2.2; thêm2 luồng con nội bộ L01/L02 cho18 tổng |
| View coverage/source-view | Passed25 output:8 Mermaid/8 SVG/8 PNG +từ điển README; mỗi luồng Level0 có mặt đúng một lần trên bộ3 trang, mỗi luồng con đúng một lần trên hình Level1. SVG parse XML/độ rộng nhãn và tái sinh khớp byte sau chuẩn hóa CRLF |
| Negative source guards | Passed6 ca trong bộ nhớ bị từ chối: sai payload core, đổi tác nhân ngoài, lệch payload con, nối store-store, tạo cổng cha giả, trùng ID luồng. Không sửa file nguồn để thử |
| Xem hình | Đã mở8 PNG; sửa hai nhãn I02/I04 chồng nhau, điểm bám luồng vào2.0 và thêm nhãn mô phỏng. Mở lại ảnh liên quan sau sửa. Hình dài dùng để đọc phóng to, không coi mỗi trang là một mức |
| Đồng bộ | SRS renderer thêm note MongoDB sau đoạn master-stack bước 04 giữ nguyên; source-view SRS được sinh/kiểm lại. README Anh-Việt sửa stack/trạng thái/bước tiếp bị cũ bước 04.07; ID/PROGRESS/TASKS/NEXT_STEPS/PROJECT_PLAN/DEC-088/089 nhất quán |
| Bảo toàn nguồn | Passed đối chiếu Git với2220cdc: file cũ chỉ thay tracking/README/ID/SRS-note/renderer SRS đúng whitelist; bỏ đúng paragraph note mới thì toàn thân SRS khớp bản cũ. CTX/UML/BPMN/Excel/ASM/Phase1/2/3/requirement/OQ/BRL/UC/US-AC/RTM không đổi |
| Kiểm file | Passed8 PNG mới decode/verify, kích thước4 hình kiến trúc khớp JSON; source-view SRS và25 output design Passed. Passed200 Markdown/149 business Document ID duy nhất/11168 local links và explicit anchors; UTF-8/replacement-character/limited secret patterns và diff check. Không kiểm URL ngoài hoặc sản phẩm |

Kiểm source-view/coverage/guard là **kiểm công cụ/tài liệu**. Không chứng minh transaction MongoDB, cạnh tranh SKU/quota, idempotency, quyền, pool, backup/restore hoặc deploy đã hoạt động. Đơn và tồn/quota/intent/audit nhiều document dự kiến trong transaction hỗ trợ; không HTTP ngoài DB trong callback retry; mất ACK/unknown cần tra intent/source, không tự ghi thành công hoặc chạy lại tác động.

## Giữ phạm vi và bàn giao

Nguồn nghiệp vụ/trace, CTX-001/BPMN/UML/Excel cũ giữ nguyên. SRS chỉ thêm note định hướng công nghệ có decision; không sửa15 NFR/41 FR, rule hoặc release để hợp stack. Phase5 reporting fixtures không chạy query database. Các chỉ số vẫn Proposed, cần source/grain/kỳ/as-of/coverage; Delivered không tự thành tiền thu hoặc revenue.

24 OQ vẫn8 partial/16 Open/0 Closed; NFR010/011 quantitative Blocked OQ-021/022.15 nhánh RTM thiếu BRL trực tiếp/11 FR và FR-004 có hướng xử lý trước code theo review rules. Guest proof/TTL/quyền/mốc/rounding/phí/timezone/cut-off chưa tự chốt. Mẫu Use Case/Activity/Sequence người dùng giữ nguyên; không chạy lại Modeler/XSD vì không đổi nguồn loại đó.

A [4853aa5](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/4853aa52a9f1ac1d32cadfb7d5deb1ad6ab123fd) kiến trúc và B [5539a65](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/5539a65fa52848f31d8b5bac7edba09dfaf9513d) DFD đã push riêng, HEAD/remote main khớp sau từng nhóm. C review/README/SRS/tracking commit sau kiểm, mã cuối tra Git log/remote để tránh tự tham chiếu.

Đủ đầu ra bước 06.01 core/review nội bộ, không toàn Phase6 hoặc baseline/gate8. Bước tiếp khi được giao: **bước 06.02 — mô hình document/quan hệ MongoDB, Class Diagram, từ điển từng field và CRUD**. Chưa tự thực hiện, dựng UI, cài stack, chạy DB, UAT hoặc deploy.
