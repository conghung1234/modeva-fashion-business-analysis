# Retrospective dự án tới bước bàn giao

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-260 |
| Nguồn | Git/PROGRESS/CI và self-review; không phỏng vấn hoặc retrospective team thật |

MODEVA đã tiến từ phân tích nguồn mô phỏng, rules/process/SRS/contracts/model/UI sang web commerce và vận hành có nguồn, dataset300đơn, QA case evidence và CR sau MVP. Các con số test chỉ chứng minh scope thực thi, không chứng minh lợi ích kinh doanh hoặc production readiness. Không dựng velocity, budget saving hoặc testimony khách hàng giả.

Điều giữ được: permission/purpose/source phân tách, transaction và durable intent cho các mốc hàng/tiền; schema/OpenAPI làm nguồn canonical; snapshot/money/stock/report không được thay bằng success toast. Brand mới, Nam/Nữ/onesie, footer và dataset người dùng được bảo toàn qua các release. Grouped commits/push giảm lịch sử vụn theo yêu cầu người dùng; historical receipts không overwrite khi nguồn mới thay đổi.

Khó khăn có bằng chứng: generator cũ còn display labels khác file đã đổi; archived preview gate thiếu ảnh cũ; CI provenance cần gắn đúng source/ảnh; môi trường hosting kết nối không tương thích raw Mongo/Node; owner chưa có online accounts. Phase13 Docker build còn lộ dependency public JSON chưa nằm trong allowlist đầu tiên; sửa đúng allowlist, không copy secrets để build qua.

Một bài học verification cụ thể: so hai truy vấn rỗng ở collection logical không chứng minh raw revision snapshot. Cần đọc orders.revisions thật và assert tồn tại trước so trước/sau. Bài cũ vẫn có DTO assertion hữu ích, nhưng claim raw storage phải sửa; giữ review và history thay vì nói full proof đã luôn đúng.

Các quyết định tốt cần tiếp tục: hoãn loyalty/freeship khi policy/activation/reversal chưa chốt; không đổi Mongo sang D1 để lấy URL nhanh; không gọi local HTTPS là online. Backup dùng standard tools đúng quiesced policy, restore DB mới có guards và semantic report checks; vẫn nêu offsite/infra/production gaps.

Hành động tiếp: owner tạo/cấp quyền hosting/Atlas, chạy deployment checklist; thực hiện business UAT/pilot thật; bổ sung workload/load và DR failure-domain; xử lý gap bằng CR có dependency. Phase14 portfolio trình bày nguồn→decision→consumer→test/evidence cùng limitations, không dùng số dòng/commit/test count làm giá trị kinh doanh đo được.
