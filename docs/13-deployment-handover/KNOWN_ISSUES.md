# Giới hạn và việc chưa hoàn tất

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-258 |
| Phạm vi | Web thương mại/vận hành mô phỏng; không full-scope hoặc production acceptance |

| ID | Giới hạn / tác động | Trạng thái / điều kiện mở |
|---|---|---|
| DEP-001 | Chưa hosting/Atlas account/config, chưa public URL | Blocked, owner xác nhận; cần tài khoản/quyền/URI/secrets và deploy/smoke thật |
| DEP-002 | Sites Worker hiện có không raw TCP/native Node backend | Không dùng để thay MODEVA bằng trang static hoặc D1; chọn Docker-compatible hosting |
| OPS-001 | Quiesced DB dump bounded64MiB, chưa live-write/PITR/offsite scheduler | Drill có receipt không full disaster-recovery acceptance; cần provider/schedule/storage và diễn tập tài sản/config/network |
| OPS-002 | HTTPS limiter dùng shared-ingress vì chưa trusted IP adapter | Giữ conservative throttle; review ingress khi hosting, không trust forwarding header tùy ý |
| QA-001 | Load/latency targets chưa benchmark workload chính thức | Blocked TC-QA-133; UI/render/pagination không benchmark |
| SCOPE-001 | Native exchange/reserve delta/hết size chưa có | Blocked;6return/refund+mua độc lập không phải native đổi hàng |
| SCOPE-002 | POS-vs-web, amendments nhiều revision chưa producer hoàn chỉnh | Blocked; không lấy web race/handoff thay acceptance |
| SCOPE-003 | Review API/moderation, purchase/incoming, wishlist, promotion full CRUD chưa có | Blocked; fixtures/10promotions không chứng minh workflow quản trị |
| RPT-001 | RPT05/08/09 thiếu native exchange/identity/incoming history | Giữ incomplete/null/source reasons, không suy0 hoặc đủ lịch sử |
| DATA-001 | Demo policies có effective intervals/identity grants mô phỏng | Theo version/time; dataset fake không điều khoản thương mại thật hoặc số ROI |
| EVD-001 | Historical low/high preview gate thiếu ảnh cũ sau brand refresh | Không phục hồi ảnh cũ chỉ để xanh; runtime UI hiện hành có ảnh/test riêng |
| UAT-001 | Chưa business UAT/reviewer độc lập/production sign-off | Template chưa ký; SimulatedUAT không thay người nhận nghiệm thu |
| INT-001 | Tiền/carrier/refund/stop đều mock/offline-source adapter | Không thu/giao thật; tích hợp thật cần policy/security/contract/verification mới |

Case backup trước đây Blocked được mở trong Phase13 thành **executed supporting DB recovery drill**: nó không xóa OPS-001/production DR work.9scope blockers trong QA catalogue và các operational limitations ở đây là hai tập, không cộng để báo coverage. Kết quả hiện hành theo PROGRESS/CI receipt, không theo trạng thái snapshot cũ trong BRD/Excel.

Lỗi mới ghi requirement/trigger/expected/actual/severity/owner/evidence, phân biệt sản phẩm/tooling/fixture/config. Phase13 phát hiện assertion dùng collection orderRevisions không có trong model; đã sửa đọc orders.revisions có dữ liệu. Không thay đổi logic snapshot hoặc giả lỗi sản phẩm đã gây mất đơn.
