> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — Kho và nhập/kiểm nhận core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-174 |
| Phần | bước 09.04 / dữ liệu MÔ PHỎNG, chưa mở bán |

## Chạy và quyền

Theo [local setup](../11-deployment/LOCAL_SETUP.md), giữ Mongo replica set và pnpm dev. Mở http://127.0.0.1:3000/van-hanh/kho. Mật khẩu demo riêng giữ trong .credentials local theo [account guide](ACCOUNT_GUIDE.md), không công bố lên GitHub.

Warehouse/Manager xem Q/R/A/H/I và sổ kho theo capability hiện hành; Warehouse ghi đếm và kiểm nhận lô thường, Manager cũng chỉ được áp phần có đủ nguồn. Admin kỹ thuật không tự có quyền kho. Sales chỉ availability của SKU thuộc request pending/đơn đang được giao, không raw balance hoặc sổ. Customer/Guest không vào phần vận hành kho.

## Chuẩn bị số dư đầu kỳ rỗng có căn cứ

Seed cũ chưa có tồn đã xác minh; màn kho giữ Chưa rõ, không tự tạo0. Với kịch bản mô phỏng đã kiểm SKU này thực sự rỗng và chưa có lịch sử, chạy duy nhất cho SKU cần demo:

```powershell
pnpm stock:initialize-zero --sku=300000000000000000000001 --evidence=SIM-OPENING-LIN-M-20261221 --confirm-empty-simulated=yes
```

Lệnh chỉ local demo/test, tạo Q0/R0/H0 và journal/audit/operation có evidence. Không sinh hàng bán dương. Lặp cùng evidence không reset số dư đã biến động. Evidence khác, balance có sẵn, journal/reservation/order hoặc chứng từ đã ghi thực nhận/kiểm kê đều bị chặn. Có thể có phiếu nháp dự kiến trước opening; đã ghi thực nhận thì phải đi quy trình đối soát, không xóa chứng từ để chạy lại opening. Baseline dương/lịch sử chưa rõ cần kiểm kê/điều chỉnh sau, chưa thuộc CLI này.

Không chạy lệnh cho SKU đang có hàng thực tế. Đây là bằng chứng khai báo có nguồn trong kịch bản học tập, không xác minh kiểm kê tại doanh nghiệp thật.

## Demo nhận9:8đạt+1chờ trên nguồn dự kiến10

1. Đăng nhập Warehouse, mở Kho & nhập hàng. Tạo phiếu nội bộ SIM-NHAP-001, nguồn dự kiến SIM-NCC-PHIEU-10, lần giao SIM-NCC-PHIEU-10-DOT1; chọn đúng SIM-LIN-CRM-M và tổng dự kiến10, lý do mô phỏng. Có thể thêm nhiều SKU, không trùng dòng/tổ hợp SKU.
2. Lưu phiếu nháp: chưa tăng Q/H/A. I là dự kiến có nguồn; không cộng I vào hàng sẵn bán.
3. Phiếu vừa tạo được chọn. Nhập chứng từ thực nhận SIM-NHAN-001, số nhận9; mốc xảy ra có nguồn thì ghi, chưa rõ để trống. Lưu thực nhận: vẫn chưa tăng Q/H.
4. Chọn Kiểm và xác nhận nhập kho; nhập8đạt,1cáchly/chờ, căn cứ SIM-KIEM-001 và lý do. Xác nhận. Kết quả Q8/R0/A8/H1/I1 nếu không có nguồn dự kiến khác của cùng SKU.
5. Tải lại/chọn phiếu: trạng thái Đã áp kho, operation nguồn giữ lại. Xem sổ ở dòng SKU: có opening0 và receipt Q0→8/H0→1, mốc chưa rõ không bị thay bằng giờ ghi.
6. Chọn Kiểm đạt hàng cách ly, nhập1 và căn cứ kiểm lại. Kết quả Q9/R0/A9/H0/I1. Dòng nhận gốc trong DB không sửa; DTO hiện hành cộng phần đã qualify từ journal. Không chuyển vượt phần H còn của chính dòng/phiếu.
7. Nhận đợt sau: phiếu và sourceReceiptKey/physicalReceiptRef mới; dùng lại nguồn dự kiến SIM-NCC-PHIEU-10 và tổng dự kiến10, nhận1đạt. Kết quả Q10/H0/I0. Phần lỗi/claim vẫn cần nguồn riêng, không tự tạo hàng thay.

supplierEvidenceRef + SKU là nhóm nguồn dự kiến. Khi giao nhiều đợt, expectedQty luôn là tổng có nguồn, không thay bằng số còn lại; mâu thuẫn hoặc nhận cộng dồn vượt tổng đưa chờ đối soát. Mỗi lần giao thật phải có sourceReceiptKey riêng, physicalReceiptRef không tái dùng trên phiếu khác. Nhiều SKU của cùng lần nhận dùng một phiếu nhiều dòng.

## Gửi lại, chờ và lỗi

- Mỗi thao tác có reason, version và ý định ổn định. Lỗi mạng/chưa rõ giữ nguyên nội dung để tra/gửi lại cùng ý định; không dùng key mới để cộng lại. Thiếuversion428, stale412, đổi nội dung cùng key409; UI cho tải lại khi stale.
- good+quarantine phải bằng received; thiếu SKU/nguồn/mốc tương lai/số lẻ/âm/vượt giới hạn bị từ chối. Một dòng lỗi rollback cả lô, không ghi nửa kho.
- Thiếu baseline/expected hoặc vượt nguồn: operation needs_review và phiếu pending_review, chưa có journal/projection effect. Manager không tự vượt điều kiện bằng quyền nhập thường. UI ghi rõ chưa áp kho.
- Nếu chỉ thiếu opening nhưng đã ghi thực nhận, CLI cũng từ chối mở bằng0. Giữ hồ sơ chờ đối soát; workflow kiểm kê/điều chỉnh tiếp theo cần xử lý baseline có căn cứ. Không dùng tạo phiếu khác hoặc sửa DB để vượt guard. Expected chưa rõ chưa có endpoint sửa nguồn/duyệt ngoại lệ trong phần này.
- Số dư Q/R/H chỉ là projection của các tác động đã apply. Phiếu thực nhận đang chờ chưa nằm trong projection; không dùng màn này để tuyên bố toàn bộ kho đã đối soát khi còn pending.

## Công thức và dữ liệu

Q gồm R; A=Q−R; H ngoài Q; I ngoài hàng vật lý. I suy từ các nhóm receipt/source expected nhất quán, trừ thực nhận đã apply; chưa có nguồn/unknown/mâu thuẫn thì null, không ép0. inventory.incoming được đồng bộ lúc apply; đọc I đối chiếu nguồn chứng từ để thấy dự kiến mới. Query/xem không giữ hàng. Mọi dữ liệu, nguồn và số đo demo đều mô phỏng.

## Runtime/trace theo phạm vi

| Luồng | Nguồn thiết kế | Thực thi bước 09.04 |
|---|---|---|
| Đọc tồn và sổ | FR-003/025, SCR-025, API-032…034 | Balance Manager/Kho, assigned availability Sales, opaque cursor và ledger |
| Phiếu nhận | UC-020, US-033/AC-097…099, SCR-026/027, API-035…037 | List/detail chỉ kind receipt; tạo phiếu dự kiến có source |
| Đếm/áp/kiểm lại | FR-023/025/028, API-041…043 | Chỉ receipt thường và H→Q từ receipt đó |
| Recovery | API-047 | stock_document/stock_apply theo actor gốc, current action, OperationView chuẩn/resultId, không inputSnapshot hoặc opening CLI giả staff |

Thêm9route-method pairs trong scope, tổng49business route-method pairs cùng2health; các route đa kind vẫn partial. Không gọi toàn112API đã chạy. Chưa return_receipt/count/adjustment, duyệt ngoại lệ receipt, cart/checkout/reservation/order/POS/tiền/report/deploy. Chưa full UAT hoặc100business test cases nghiệm thu.

## Kiểm tra

```powershell
pnpm check
pnpm test:integration
pnpm build
pnpm test:stock
pnpm verify:stock
pnpm verify:stock-evidence
```

verify:stock chạy cả4foundation+10account+8catalogue+8stock browser, lint/typecheck/unit/Mongo/build/peer/audit. test:stock riêng ở port3300 với DBtest/receipt ownership riêng; không reset demo. Port3100/3200 dành cho regression nền tảng/tài khoản. Ca foundation tắt/bật Mongo thật nên chạy khi không có tác vụ demo ghi. Traces auth tắt; không công bố cookie/password.

[ADR173](ADR-004-STOCK-RECEIVING.md) · [Review](../project-control/REVIEW_P09_04.md) · [Bằng chứng bước 09.04](evidence/p09-04/validation.json).
