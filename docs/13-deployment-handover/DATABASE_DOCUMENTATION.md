# Tài liệu database và cấu trúc lưu trữ

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-250 |
| Canonical model | MongoDB replica set;24collections/368fields, migration0001 |

[Mongo model](../06-system-design/mongo-data-model.json), [schema compiler](../../database/schema.ts), [Database Design](../06-system-design/DATABASE_DESIGN.md) là nguồn field/type/nullable/index/reference. Không chuyển sang SQL/D1 hoặc tự thêm collection khi deploy. MongoDB không tự có FK; producer kiểm references và transaction.

| Nhóm | Collections thật |
|---|---|
| Identity/customer | users, sessions, customers |
| Catalogue | categories, products, skus |
| Buying/order | carts, purchaseRequests, orders |
| Stock | inventory, stockReservations, stockMovements, stockDocuments |
| Policy/promotion | policies, storeConfig, promotions, couponUsages |
| Money | payments, refunds, moneyEvents |
| Delivery/aftersales | shipments, returnCases |
| Control/evidence | operations, auditLogs |

**Revision đơn là mảng orders.revisions**, không có collection orderRevisions. Các tên logical OrderRevision trong tài liệu phân tích không cấp collection mới. Kiểm thử snapshot hiện hành phải đọc mảng thật, assert có revision rồi so trước/sau, không coi hai truy vấn rỗng là bảo toàn lịch sử.

Money dùng BSON Long, DTO decimal string; qty int theo schema; ObjectId và UTC Date phải giữ nguyên qua backup/restore, không serialize bằng JSON thông thường làm mất kiểu. Q≥R là validator DB; unique compound/partial indexes hỗ trợ intent/allocation/dedup. Version tăng và current source/authority vẫn kiểm trong transaction snapshot/majority; readiness receipt không thay business grants.

Migration CLI db:migrate chỉ cho local allowed setup. Hosting không auto-migrate từ web startup; restore vào namespace trống qua [Backup Guide](BACKUP_RECOVERY_GUIDE.md) giữ validators/indexes/receipt, rồi chạy deploy:preflight --database verify-only. Nếu schema version/checksum không khớp, dừng để đọc migration/release plan; không sửa receipt bằng tay.

Phân biệt namespace local foundation, showcase/demo có ownership, disposable tests và restore_* mới. Không dùng db:seed để sửa DB bị hỏng hoặc đổi fingerprint của300đơn. Receipt/credentials ở .credentials và private exports .demo-data không là collection nghiệp vụ. Snapshot data chứa verifier/session/PII giả lập: vẫn phải bảo vệ storage/access như dữ liệu private; không đưa backup vào GitHub/CI artifact.

Demo đầy đủ có160products/638SKU/50customers/5staff/300orders/10promotions; review56 là fixture,6replacement examples là return/refund+mua độc lập. Counts không chứng minh native review/exchange. [Đặc tả dữ liệu](../10-demo-data/TRANSACTION_DATA_SPEC.md) và manifest lịch sử giữ nguyên khi deploy.
