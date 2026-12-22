# Trước/sau, rollout và rollback

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-227 |
| Baseline trước | a20585c / QA source db40b70, xem Git và evidence Phase11 |

| Điều quan sát | Trước CR-001 | Sau CR-001 |
|---|---|---|
| Customer đã có sổ địa chỉ | Nhập lại name/phone/address trong giao hàng | Bấm tải own book, chọn explicit, review/edit bản sao |
| Mặc định | Chỉ có ý nghĩa ở sổ | Được ghi nhãn để chọn, không tự consent/quote |
| Phone sổ null | Chưa tiêu thụ tại quote UI | Ô rỗng, cần bổ sung theo contract delivery |
| Sổ rỗng/lỗi | Manual form | Manual form còn dùng; không selectable stale entries |
| Sửa địa chỉ lần mua | Không sửa sổ | Cùng invariant, có assertion profile trước/sau |
| Profile đổi trước/sau checkout | Snapshot tách nguồn master | Giữ invariant, case UI→API→raw revision kiểm A/B/C |
| Permission/API/schema | Current own/Guest; strict APIs;24/368 | Cùng policy/contract/schema, thêm consumer UI |
| Tiền/kho/dataset | SIM-COM-1, full demo lịch sử | Không backfill/migration/activate pricing hoặc sửa fingerprint |
| QA |137cases/127bindings/13journeys |143cases/133bindings/14journeys; actual dựa current report |

Nguồn trước đọc bằng `git show a20585c:src/components/cart-manager.tsx`; nguồn sau xem commit feature trong PROGRESS. Ảnh trước có ở phase11/cart; ảnh sau saved-address-390/1440 trong batch Phase12 sau test Passed. Không tạo ảnh “trước” giả hoặc dùng ảnh render lại gọi là baseline cũ.

Rollout mô phỏng: deploy build mới dùng endpoint/schema hiện có; không chạy seed/migrate hoặc sửa sổ người dùng. Hiện chỉ được kiểm tại môi trường test riêng; production rollout thuộc Phase13. User phải tự chọn địa chỉ và consent quote; lỗi upstream không buộc bỏ giỏ.

Rollback: revert commit feature bằng commit mới sau review, build/redeploy về manual form. Không rollback Mongo documents/operations/orders hoặc xóa địa chỉ; không force-push/reset history. Request đã commit vẫn tra đúng original key; quay UI không hủy order hoặc hoàn tiền.

Evidence Phase10/11 giữ nguyên byte. Release đang hoạt động xuất vào docs/12-change-management và docs/09-development/evidence/phase12; source/case hashes pin batch, không dùng receipt cũ thay kết quả mới. Chốt release chỉ khi `verify:qa-evidence` và CI source tương ứng Passed; full-scope/production UAT/load/restore vẫn chưa nghiệm thu.
