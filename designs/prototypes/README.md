# MODEVA — Prototype web core

[Mở prototype chung](index.html) · [UI review](../../docs/07-ui-ux-design/UI_REVIEW.md) · [Screen Register](../../docs/07-ui-ux-design/SCREEN_REGISTER.md)

Clone repo và mở index.html trong Chrome. Không cài app/dependencies hoặc login. Trang chung chọn44 Screen IDs,6actor và2fidelity, xem iframe hoặc mở riêng.15/16/17 chọn customer/staff view theo actor. Link không mang proof/quyền/PII; actor picker chỉ công cụ review, không auth. Một số quyền C mặc định deny; mở riêng chọn ca authorized có nhãn Given để xem phương án có điều kiện.

Luồng để mở lần lượt bằng danh sách:

1. Khách:001 →003 →004 →005 →007 →012 (online MOCK đủ điều kiện có006).
2. Sales:018 →019 →020 →021(drawer) →022; nhánh hủy024, quầy023.
3. Hậu mãi:015/028nhận-kiểm →031xét →016đề nghị →032duyệt →033MOCK;017giữ phản ánh khách/hãng.
4. Tiền/báo cáo:034 →035 →036; chọn REP-S1/S2/kênh/metric.037cấu hình mã core.
5. Kho/kỹ thuật:025…030/038 theo nhiệm vụ; Admin039/040/041, không mặc định phê duyệt nghiệp vụ.

Đây là bước mở screen tham khảo, không saga/transaction hoặc workflow tự thực thi. Dữ liệu các bộ SIM-OPS/SIM-REP và bước 07.02/03/04 độc lập, không truyền số dư hoặc nghĩa vụ qua URL. UI profile/contact/amount không thật. Không app/API/MongoDB/seed/thu-hoàn/vận chuyển/deploy. Full dashboard/review/export/exchange/stacking/PO/alerts/media vẫn hoãn theo core.

![Prototype index desktop](previews/index-1440.png)

[Mobile](previews/index-390.png). QA mở47 module destinations gồm44 IDs+3staff alternatives, hub4width và POSlow/high trong iframe. [Evidence](../mockups/admin-operations/qa-evidence.json) lưu source/screenshot hashes và kiểm route/localassets. Chưa usability/UAT/fullWCAG hoặc server guard.

Nguồn hub-data.js sinh từ4UI models +ux-model bằng [prototype_hub_pipeline.py](../../scripts/prototype_hub_pipeline.py). HTML/CSS/JS là prototype native, không cấu hình website deployment. Assets reused [Design System](../design-system/README.md).
