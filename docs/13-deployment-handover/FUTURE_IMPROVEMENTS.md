# Hướng cải tiến tiếp theo

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-259 |
| Phân loại | Đề xuất có dependency, chưa feature được hứa/đã triển khai |

| Thứ tự đề xuất | Giá trị / dependency | Acceptance trước khi gọi Done |
|---|---|---|
|1 — Hosting demo thật | Owner Render/Atlas accounts, DB/network/secrets và hạn mức phù hợp | Literal URL + đúng source/image + live smoke/role/privacy/recovery, không localhost/tunnel tạm gọi production |
|2 — Offsite/restore runbook thực | Storage encryption/access/lịch/quyền và asset/config recovery | Job backup thật, restore khác failure domain, measured end-to-end RPO/RTO và người nhận xác minh |
|3 — Load/ingress | Workload/hardware/targets SIM-COM-12 và trusted proxy design | Report thực, p95/5xx/throughput tách expected4xx; không scale claim từ phân trang |
|4 — Native exchange/POS/amendments | Contract/stock/money/revision/consent model được review | Competing commands, source/rollback/unknown và UI case thật; không giả bằng return+purchase |
|5 — Review/purchase/wishlist/promotion full | Producer/API/permission/schema + source policies cần quyết định | Owning purpose/current authority/audit/replay/tests; không CRUD chèn tắt vào DB |
|6 — Report history hoàn chỉnh | Identity/incoming/exchange events đủ observed/occurred time | Coverage đúng kỳ/asOf/source, không hồi tính current projection vào quá khứ |
|7 — Loyalty/freeship | CR-002/003 đang Deferred, cần economics/authority/basis/version | CR revision được quyết định, activation/backfill/reversal/snapshot/test rõ trước code |
|8 — Business UAT/pilot | Người dùng cửa hàng, tập request đủ và baseline | Kịch bản thực/decision/limitations/approval có người thật; không dùng300đơn seed làm ROI |

Phase14 trong prompt là GitHub Portfolio: tổ chức/điểm vào/case study/evidence, giữ claims đúng phạm vi. Không lợi dụng chỉnh README để coi blocker đã hoàn tất. Các thay đổi thương mại phải theo CR/impact và canonical model/OpenAPI/matrix; giữ UI MODEVA đang chọn trừ khi người dùng đổi yêu cầu.

Không tự mở dịch vụ có phí hoặc đăng ký tài khoản/alert người khác khi chưa được cho phép. Triển khai thêm chức năng chỉ khi người dùng giao tiếp; proposal/backlog không là authorization tự chạy vô hạn các phase.
