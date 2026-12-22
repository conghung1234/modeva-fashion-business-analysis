# Mẫu UAT sign-off — CHƯA KÝ

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-256 |
| Trạng thái | Template / Not Run cho UAT business độc lập; không approval được tạo sẵn |

Biên bản chỉ dùng khi người có authority thực sự kiểm và quyết định. SimulatedUAT/AI self-review và CI là supporting evidence, không chữ ký. Không điền tên người dùng, Approved hoặc ngày nghiệm thu chỉ vì đã xuất tài liệu.

| Nội dung phải ghi | Giá trị trong phiên nghiệm thu thật |
|---|---|
| Source commit/image/deployment ID/URL literal | Chưa điền; không dùng URL local cho public acceptance |
| Môi trường/config/dataset/date/timezone | Chưa điền; ghi reset/restore và phạm vi mock |
| Phạm vi/requirement/AC được xét | Chưa chọn; exact supporting case IDs, không blanket120AC |
| Business owner có thẩm quyền | Chưa chỉ định hoặc xác nhận quyền ký |
| Người kiểm / mức độc lập | Chưa tổ chức phiên; cùng implementer phải ghi self-review |
| Entry/exit criteria | Chốt trước khi chạy; scope source/money/stock/private access/recovery rõ |
| Kết quả case, actual/evidence/build | Chưa chạy; thiếu/bị chặn không ghi Passed |
| Defects/gaps/workarounds/risks | Ghi ID/severity/owner/target/compensating control, không xóa lịch sử fail |
| Điều kiện phải hoàn tất trước rollout | Chưa quyết định; hosting/config/offsite/load/production boundaries cần nêu |
| Decision | Chưa quyết định: Accept / Conditional / Reject / Defer do người có authority chọn |
| Ngoại lệ và thời hạn | Chưa được chấp nhận; nêu owner/risk và reopen trigger |
| Chữ ký/ngày/xác nhận của người nhận | Để trống cho phiên thật; không ký thay bằng AI |

Đính kèm danh sách test thực thi và unresolved cases, sources có version, logs đã lược secrets, train/readiness/rollback evidence cùng source. Nếu decision Conditional, ghi từng điều kiện có người chịu trách nhiệm và cách xác minh; không đổi toàn bộ system production readiness thành Go.
