# MODEVA — Vận hành, POS, hậu mãi và báo cáo core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-143 |
| Phần / trạng thái | bước 07.05 / Designed-Draft-Proposed / MÔ PHỎNG |
| Implementation / Product Test | Not Started / Not Run |

[Prototype chung](../../designs/prototypes/index.html) · [Mockup/gallery](../../designs/mockups/admin-operations/README.md) · [Wireframe](../../designs/wireframes/admin-operations/index.html) · [UI Review](UI_REVIEW.md)

14 Screen ID còn lại +3 staff views SCR-015/016/017, dùng cùng tokens/logo/font/ảnh AI đã có. Tổng44/44 Screen ID có low/high và spec; không44 routes ứng dụng hoặc chức năng đã implement. Các view khách cũ giữ nguyên;17staff views mới không đổi8orderstates hoặc6roles.

| Screen / spec | Actor review | Mục đích |
|---|---|---|
| [SCR-015 — Hồ sơ trả & việc còn](screens/SCR-015.md) | Warehouse Staff | Tách hồ sơ, nhận thực tế, điều kiện trả và tiền; Kho chỉ phần nhận/kiểm, Sales việc được giao, Manager xét theo quyền. |
| [SCR-016 — Đề nghị hoàn / nhân viên](screens/SCR-016.md) | Sales Staff | Nhân viên lập đề nghị có nguồn và lý do; request chưa là duyệt hoặc chuyển tiền. |
| [SCR-017 — Xử lý phản ánh giao nhận](screens/SCR-017.md) | Sales Staff | Giữ lời khách và nguồn hãng song song; investigation khác kết luận có thẩm quyền. |
| [SCR-018 — Hàng đợi công việc](screens/SCR-018.md) | Sales Staff | Một nơi bắt đầu ca: người tạo, người đang xử lý, thiếu gì, bước tiếp rõ ràng. |
| [SCR-019 — Tiếp nhận yêu cầu mua](screens/SCR-019.md) | Sales Staff | Giữ yêu cầu chưa đủ địa chỉ, gom cùng ý định có nguồn, link khách chỉ khi có proof. |
| [SCR-020 — Chi tiết đơn vận hành](screens/SCR-020.md) | Sales Staff | Đọc snapshot đúng bản và phần việc được giao; xác nhận không tự Paid hoặc tái giữ SKU. |
| [SCR-021 — Sửa đơn có kiểm soát](screens/SCR-021.md) | Sales Staff | Drawer so sánh trước/sau và tác động; Sales chỉ note thường lệ được giao, nhạy cảm giữ đề nghị. |
| [SCR-022 — Soạn & bàn giao](screens/SCR-022.md) | Warehouse Staff | Đúng SKU và lượng; soạn xong, nhãn, ACK và bàn giao vật lý là các mốc khác nhau. |
| [SCR-023 — Bán tại quầy](screens/SCR-023.md) | Sales Staff | Quầy bán dùng chung SKU/tồn/quota, không ép tài khoản; tách khách đưa, thối lại và tiền áp đơn. |
| [SCR-024 — Xét yêu cầu hủy](screens/SCR-024.md) | Sales Staff | Xét trước/sau/có thể đã handoff với authority C, không tự refund khi hủy. |
| [SCR-031 — Xét điều kiện trả](screens/SCR-031.md) | Store Manager | Đối chiếu snapshot chính sách cũ và chứng cứ; eligible chưa là nhận kho, restock hoặc refund. |
| [SCR-032 — Xét đề nghị hoàn](screens/SCR-032.md) | Store Manager | C−Rf−P là trần khả dụng; authority/reviewer/version/source phải đủ, duyệt khác thực hiện. |
| [SCR-033 — Thực hiện & tra hoàn MOCK](screens/SCR-033.md) | Store Manager | Giữ cùng intent/P khi sourceconfirmed nhưng posting/ACK unknown; không hoàn mới khi timeout. |
| [SCR-034 — Đối soát tiền & COD](screens/SCR-034.md) | Store Manager | Đối chiếu thu gộp, phí, thực về và posting; một nguồn chỉ một tác động, nguồn thật khác không gộp vì cùng tiền. |
| [SCR-035 — Thống kê core](screens/SCR-035.md) | Store Manager | Chọn metric/kỳ/as-of/coverage rồi mở dòng nguồn; tính từ fixture bước 05.04, chưa query database. |
| [SCR-036 — Dòng nguồn báo cáo](screens/SCR-036.md) | Store Manager | Giữ metric/kênh/kỳ/as-of từ báo cáo; đúng grain nguồn tiền, không nhân theo dòng hàng. |
| [SCR-037 — Khuyến mãi & mã core](screens/SCR-037.md) | Store Manager | Preview điều kiện/phiên bản/quota; xem không dùng quota, restore cần xét nguồn, full stacking hoãn. |

## Dữ liệu và đường trình bày

- SIM-OPS là ca vận hành độc lập: request thiếu địa chỉ → đơn snapshot v2 → soạn/handoff hoặc hủy có căn cứ. Không tự chuyển state/cộng kho/thu tiền bằng navigation.
- POS250.000đ, tender300.000đ, change50.000đ, applied250.000đ. SKU/quota cùng online, giỏ/quote không giữ. ACK unknown tra cùng intent, không submit lại.
- Refund:450.000−100.000−150.000=200.000đ; request/approve/execute/lookup tách. Nguồnconfirmed/postingunknown giữ P; hai account cùng người không reviewer độc lập.
- Báo cáo dùng nguyên reporting-fixtures bước 05.04/10metric, kỳ[D1,D4),as-ofD3/D5, stockAtD3, kênh. Chỉ VNĐ giả/mốc trừu tượng. REP-S1 thiếu adjustment/return coverage không hiển thị net hoặc tỷ lệ trả thành0; REP-S2net605.000đ, receipts755.000đ là hai đại lượng. Không chạy DB.
- Mã400.000đ×15% trần50.000đ cho350.000đ trước phí; quota preview không commit/restore, version ngừng không xóa nghĩa vụ cũ. Full stacking/full exchange/dashboard/review/export/PO/alerts/notification vẫn ngoài core/chưa làm.

[Trace cụ thể](admin-operations-trace.csv) bổ sung42 AC chưa có điểm UI và nhắc lại các AC dùng chung; hợp4 model đạt120/120 AC có lý do thiết kế, không120 AC Passed. [RTM](../04-requirements-specification/RTM.md) giữ API/TC Planned, implementation Not Started/product Not Run, mapping Screen cần FR+UC+story+AC trực tiếp.

Source [admin-operations.json](admin-operations.json); [pipeline](../../scripts/admin_operations_pipeline.py) kiểm known IDs/actor/field/rule/collections/AC/reportarithmetic. [Chrome QA](../../scripts/admin_operations_qa.cjs) kiểm DOM role/field/form/keyboard/reflow/native dialog; manifest/source/ảnh kiểm hash qua check_design_evidence.py. Chưa serverauthz/race/UAT/fullWCAG. Assets reused từ [credits](../../designs/design-system/ASSET_CREDITS.md). API contracts và gate8 phải xong trước code; phần tiếp theo chỉ khi giao bước 08.01.
