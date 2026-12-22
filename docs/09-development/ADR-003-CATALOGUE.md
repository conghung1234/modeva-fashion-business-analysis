# ADR — Catalogue và khám phá sản phẩm core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-171 |
| Phần | bước 09.03 / MÔ PHỎNG |
| Cơ sở | SIM-FND-1, US-021/005/006/007, API-008…025/047…051 |

Người dùng giao tiếp bước 09.03 sau bước 09.02. Không tìm thấy prompt con nguyên bản; phạm vi được xác lập từ master prompt, backlog và contract đã có, không nhận là khôi phục nguyên văn bộ chia cũ.

Giữ Next.js/TypeScript/Node.js/MongoDB, không đổi dependency hoặc migration0001. Đã đọc tài liệu Next cài tại node_modules/next/dist/docs/app trước khi code. Server Components đọc DB; Client Components xử lý form và chọn SKU. Dữ liệu tiền dùng BSON Long và chuỗi VNĐ; không float.

## Quyền và ghi dữ liệu

SIM-FND-1 hiện hành cùng current grants/scope/capability/person evidence là nguồn quyền. Manager đủ catalogue.write_master được ghi; catalogue.archive được kiểm riêng khi retire. Kho catalogue.propose_identity chỉ gửi đề xuất và đọc identity DTO; không giá master/media/description. Admin kỹ thuật, Sales, Customer và Guest không quyền quản trị catalogue mặc định.

Mở rộng common mutation transaction hiện có cho kind catalogue. Mỗi write: strict allowlist, reason, same-origin/header/JSON/body bounds, opaque session kiểm DB, common store fence, current authority trước replay, If-Match kể cả POST tạo SKU/publish/retire trên mẫu có sẵn, stable Idempotency-Key; commit effect+registry+audit atomically. SKU code/tổ hợp bất biến, không sửa tồn qua form. Proposal là registry requested, không tạo master hoặc tăng tồn. Duplicate code/slug/combination trả409. Không xóa cascade; retire giữ references.

Category parent phải tồn tại và không cycle; publish sản phẩm cần category published, ít nhất một SKU active, ảnh allowlist có quyền/credit/alt và guide có nguồn. SKU mới not_for_sale, kích hoạt riêng bằng version SKU. Thay đổi SKU/ảnh/guide dưới fence; SKU create tăng version mẫu. Snapshot đơn cũ không bị cập nhật.

## Đọc công khai

API-008…011 và trang /san-pham chỉ đọc mẫu published, SKU active và ảnh published đã có quyền. Filter size/màu/giá cùng một SKU. Search plain text NFC, escape regex; sort name_asc/price_asc/price_desc/newest có ID tie-break. Keyset cursor opaque có thời hạn15phút, gắn query và limit; work cursor còn gắn account/authVersion. Cursor không hứa snapshot giữa các lần thay đổi catalogue.

Availability chỉ in_stock/out_of_stock/unknown; thiếu balance hoặc coverage chưa known luôn unknown. Hàng cách ly/đang về không cộng vào lượng bán. Xem không giữ kho, quota hoặc giá. Chưa thêm tồn cho seed hoặc giả nhập kho. Public DTO che nguồn nội bộ và raw Q/R/H/I.

Ảnh dùng registry hai crop AI có sẵn, credit/rights phải khớp nguồn đã lưu; người công bố chịu trách nhiệm chọn ảnh đúng mẫu. Không URL/upload tùy ý. Editor core thay một ảnh đã duyệt, API tối đa6ảnh; chưa full media manager. Guide tối đa200dòng,20size,10thông số, đơn vịcm; size phải thuộc SKU mẫu.

## Ranh giới

Nội dung shipping/returns/contact/about được append thành immutable storefront policy revision, bindingVersion từ storeConfig, current policy.edit_publication, không thay đổi identity authority hoặc rule engine. Public chỉ đọc bản đang được storeConfig bind; thiếu bản trả404. API-012/048/049 và các trang /thong-tin đã nối DB.

bước 09.03 không triển khai workflow nhận/duyệt đề xuất catalogue mới, full collections/media FR-033, kho nhập/kiểm nhận, giỏ/đơn/tiền/POS/báo cáo/deploy. Kho có thể lưu đề xuất và tra own operation; Manager hiện ghi master bằng quy trình thủ công theo nguồn, chưa có hàng đợi xét đề xuất riêng. Đầu ra ảnh và số đo minh họa cần ghi đúng nguồn mô phỏng. Phase10 dữ liệu đầy đủ và full UAT vẫn chưa hoàn thành.
