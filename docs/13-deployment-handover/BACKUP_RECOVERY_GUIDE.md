# Sao lưu và phục hồi kiểm chứng được

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-251 |
| Method / authority | Quiesced mongodump/mongorestore theo SIM-COM-12; không custom export giả BSON |

Targets mô phỏng: backup hằng ngày và trước seed/migration, RPO24h/RTO60phút, retention7daily copies. Đây không SLA production đã nghiệm thu. Phase13 chạy restore thật sang replica set riêng rồi so BSON/validators/indexes/300orders/638balances/12refunds và live Manager reports; số đo hiện hành nằm trong recovery-drill.json ở evidence/phase13. DB restore không tự bao gồm provider, domain, secrets, ảnh ngoài Git hoặc outage detection.

## Sao lưu có kiểm soát

1. Operator xác nhận đúng source DB và quyền; dừng/maintenance toàn bộ app writers, worker seed và callbacks của namespace đó. Không chỉ khóa một tab trình duyệt. Phương án live-write/oplog/PITR chưa được adapter này hỗ trợ.
2. Dùng MongoDB Database Tools tương thích version. Có thể chạy native tools trên operator host hoặc đặt MODEVA_MONGO_TOOLS_CONTAINER là container có tools được cấp mạng đúng nguồn; tool URI được truyền qua private config, không qua argv/log. Với local Mongo hiện tại tools trong container mongo có cùng localhost:27018.
3. Đặt MONGODB_URI/MONGODB_DB riêng trong process/ignored config, MODEVA_BACKUP_QUIESCED phải bằng chính xác DB đã dừng writes. Chạy `pnpm backup:create`; output chỉ folder/fingerprint/count/time, không password.
4. Archive và manifest chỉ được tạo tại .backups/snapshot-<16hex>, private/ignored. Completion manifest ghi sau archive. Fingerprint24collection trước/sau phải bằng; nếu thay đổi thì không công bố backup complete. Guard này hỗ trợ quiescence, không biến việc giữ writes thành backup nhất quán.
5. `pnpm backup:verify --folder=.backups/snapshot-<id>` kiểm format/schema/scope/size/digest. Cất archive cùng manifest vào storage mã hóa/quyền riêng ngoài máy theo lịch; ghi external object version/retention/owner thật. Tool không tự đăng ký cloud bucket hoặc mã hóa bằng thuật toán tự chế. Chưa có scheduler/offsite upload thực khi chưa có tài khoản.

## Restore ra DB mới

Chuẩn bị replica set đích riêng, compatible Mongo/FCV và network. Operator restore có DDL/readWrite trên namespace mới, runtime app credential không mặc định có quyền này. MODEVA_RESTORE_URI tùy chọn tách source; MODEVA_MONGO_TOOLS_CONTAINER khi restore phải là tools container kết nối được URI đích.

```powershell
$env:MODEVA_RESTORE_CONFIRM='modeva_restore_<16hex>'
pnpm backup:restore --folder=.backups/snapshot-<id> --target=modeva_restore_<16hex>
```

Thay các <…> bằng giá trị sinh mới; CLI yêu cầu target/confirmation khớp và prefix an toàn. **Không restore lên DB đang có**. Archive/manifest phải hợp lệ trước khi tạo collection; target có collection bị từ chối kể cả rỗng. Atomic create storeConfig claim namespace để hai restore không cùng append. Lệnh dùng --stopOnError, exact source namespaces/nsFrom/nsTo và không --drop.

Restore lỗi để lại target partial riêng: giữ để điều tra, không rerun append hoặc xóa DB khác; chọn tên mới cho lần thử. Không tự đưa app sang target partial. Chỉ operator xác nhận ownership mới cleanup namespace thất bại. Sau restore, so toàn bộ typed BSON fingerprint và verify migration/indexes; chạy lại semantic references/Q−R/tiền/source/report, API/HTTPS và role tests trước switch.

## Cutover và rollback

Tách thời gian tạo backup, thời điểm recovery point, thời gian restore/verify/app-ready; RPO là phần dữ liệu mất so với sự cố, không chỉ tuổi file. Drill đo tuổi backup tại verification và elapsed của exercise; không tuyên bố đó là production RPO/RTO. Ghi phần downtime/detection/network/provider chưa diễn tập.

Chỉ đổi app MONGODB_DB/URI sang target verified khi writers vẫn dừng; giữ original DB read-only phục vụ đối soát. Runtime secrets phải lấy từ secret manager, cân nhắc rotate/session invalidation; không tự execute pending bank/carrier/refund intents sau restore. Deploy image/asset cùng release, kiểm source hash và hiện trạng công việc/unknown. Nếu rollback, trở lại DB/image phù hợp theo decision có nguồn; không “hợp nhất” hai DB phát sinh ghi bằng copy đè.

Tham khảo chính thức: [mongodump](https://www.mongodb.com/docs/database-tools/mongodump/), [mongorestore](https://www.mongodb.com/docs/database-tools/mongorestore/). Bounded archive hiện64MiB, không backup toàn bộ server/admin/local, không oplog/PITR, không auto adoption/import dữ liệu ngoài24collections. Dataset lớn hoặc yêu cầu live writes cần phương án provider backup/restore mới được kiểm chứng trước áp dụng.
