# Bài học có thể áp dụng lại

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-261 |
| Loại | Bài học từ tự review và các lượt kiểm thực tế của dự án mô phỏng |

| Bài học | Tình huống MODEVA | Thực hành áp dụng |
|---|---|---|
| Chọn source đúng trách nhiệm | Logical OrderRevision không là collection Mongo | Đọc canonical field/model, assert fixture tồn tại rồi mới so invariant |
| Chính sách phải đến trước producer | Loyalty/freeship đổi budget/snapshot/activation | Impact/alternatives/decision/version rõ; Deferred không đổi thành feature làm xong |
| Hiển thị không cấp authority | Nút/source label/claim không bằng physical/money proof | Server recheck current role/assignment/source tại critical write |
| Lỗi mạng không là no-effect | Checkout/payment/refund có response loss/unknown | Lưu intent trước dispatch, same-key recovery, không replay bằng key mới tùy ý |
| Restore không phải seed | Dataset có300đơn/movement/money/source/policies | Dùng archive typed BSON, fresh DB/replica set và compare reports/ledger; không cấy lại totals |
| Chạy local khác hosting | Worker HTTP không chạy native Node/Mongo TCP hiện tại | Container-compatible plan, xác nhận account/config; không tạo static mock để báo online |
| Packaging là input contract | Docker ignore thiếu access-policy/foundation JSON ở lần đầu | Allowlist đầy đủ public build inputs; tests ảnh/font/native login/ready của image thật |
| Secret là runtime data | Next standalone có thể copy env defaults nếu đưa vào build | Không đưa env/credentials/backups vào context; startup secret checks, private operator files |
| Evidence phải cùng release | Thay code/renderer/callback làm receipt cũ stale | Versioned folders, LF/body/source/screenshot hashes và CI đúng SHA; giữ history |
| Đo phải ghi phạm vi | Restore drill nhanh không là production RPO/RTO | Ghi measured timings/hardware/data và phần chưa diễn tập; không SLA/ROI từ fixture |
| Bàn giao cần bước vận hành |20tệp tồn tại không nghĩa người nhận dùng được | Commands/ownership/errors/recovery/role labs/sign-off chưa ký và exact blockers |

Các bài học không tự chứng minh compliance/security audit hoặc business acceptance. Tài liệu tham khảo SRS hướng dẫn, schema/API, BA case-study và AI counterexample được chuyển thành contract/test/disposition cụ thể; không chạy framework hay thêm authority chỉ vì có trong nguồn tham khảo.

Khi dùng lại ở dự án khác, giữ cách hỏi “nguồn nào, consumer nào, phản ví dụ nào, assertion nào” và rà context thay vì sao chép thresholds, stack hoặc permission. Điều chưa rõ phải thành câu hỏi/điều kiện, không điền giả để đủ checklist.
