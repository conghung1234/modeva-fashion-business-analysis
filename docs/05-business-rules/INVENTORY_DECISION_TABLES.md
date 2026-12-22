# MODEVA — Decision Tables và ví dụ biên tồn kho core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-089 |
| Phần / phiên bản | bước 05.01 / 0.1 |
| Trạng thái | Draft/Proposed; toàn bộ dữ liệu và lịch sử là mô phỏng |

Nguồn sửa: [inventory-fixtures.json](inventory-fixtures.json). [Pipeline](../../scripts/inventory_rules_pipeline.py) kiểm số học, guard, bảng quyết định và tính nhất quán của lịch sử kỳ vọng. Đây là kiểm mô hình tài liệu; không là stock service, TC canonical, test database đồng thời/rollback/recovery/permission hoặc proof triển khai đúng.

Tái dùng [DT-01 chốt/retry và DT-04 nhận kho](../04-requirements-specification/DECISION_TABLES.md), không chép lại. Hai bảng dưới bổ sung nhả phần giữ và điều chỉnh theo [hợp đồng tồn kho](INVENTORY_RULES.md). Dấu `-` nghĩa điều kiện đó không đổi kết quả. Allowed/Valid giả định đã đủ policy/authority/proof/bản/nguồn; Unknown luôn chờ/tra, không tự chốt OQ. Xét quyền trước đọc nguồn riêng tư. Các action đã áp phải tra kết quả cũ trước xét ghi tác động mới.

<a id="inv-dt01"></a>
## INV-DT01 — Nhả phần giữ trước xuất

**BRL:** [BRL-017](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-023](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-023), [BRL-024](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-024), [BRL-029](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-029).

| Dòng | Quyền/authority/nguồn đủ? | Bàn giao của phần hàng đó | Bản/eligibility/phần R còn của dòng | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Denied | - | - | Không nhả; quyền request không tự thành quyền quyết định. |
| 2 | Unknown | - | - | Chờ đủ authority/policy/nguồn, chưa tác động Q/R. |
| 3 | Allowed | Left | - | Không nhả R đã xuất; theo chặn/thu hồi/hậu mãi và thực nhận. |
| 4 | Allowed | Unknown | - | Tra handoff gốc trước, không đoán từ trạng thái đơn. |
| 5 | Allowed | NotLeft | Invalid | Không nhả vượt phần giữ còn lại hoặc bằng bản/quyết định không hợp lệ. |
| 6 | Allowed | NotLeft | Unknown | Tra nguồn/bản/eligibility, chưa nhả. |
| 7 | Allowed | NotLeft | Valid | Nhả đúng q dương của phần R chưa xuất một lần; Q giữ nguyên, A tăng q. |

<a id="inv-dt02"></a>
## INV-DT02 — Áp điều chỉnh Q đã được xét

**BRL:** [BRL-017](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-017), [BRL-029](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-029), [BRL-031](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-031), [BRL-032](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#brl-032).

| Dòng | Authority/quyết định/reviewer đủ? | Bản/mốc lúc áp | Q sau áp và cam kết | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Denied | - | - | Không apply; người đếm/gửi đề nghị không tự quyền duyệt. |
| 2 | Unknown | - | - | Chờ authority/quyết định/reviewer hợp lệ. |
| 3 | Allowed | Stale | - | Rà movement/chênh lệch lại, không overwrite bằng số đếm cũ. |
| 4 | Allowed | Unknown | - | Tra mốc/bản, chưa áp. |
| 5 | Allowed | Current | Invalid | Ghi thiếu hàng/bằng chứng và xử lý cam kết; không tạo balance Q<R hoặc bỏ R để bù. |
| 6 | Allowed | Current | Unknown | Tra Q/R/phần chênh lệch có nguồn, không giả0. |
| 7 | Allowed | Current | Valid | Append adjustment đúng d đã duyệt một lần, Q+d≥R≥0; giữ trước/sau và nguồn. |

Valid ở bảng nhả bao gồm q dương, không vượt phần R còn lại của **đúng dòng**, eligibility đã có quyết định và loại trừ handoff cạnh tranh tại ghi. Valid ở bảng điều chỉnh bao gồm d đúng phần đã duyệt, Q/R rõ và Q+d≥R≥0; chưa có phép duyệt không được gọi handler chỉ vì số học hợp lệ. Hai bảng gồm14 dòng, bao phủ54 tổ hợp điều kiện không gap/overlap.

<a id="numeric-fixtures"></a>
## 20 fixture số học kỳ vọng

Vector theo thứ tự **Q/R/H/I**; A tách riêng. `?` là chưa rõ, không phải0. Dòng chặn/replay không ghi thêm effect. Các fixture độc lập trừ khi nhãn nêu retry/đợt sau; không cộng tất cả thành một lịch sử kho thật. Fixture INV-F07…09 giữ claim hàng lỗi riêng dù I về0.

| Fixture | Tình huống | Trước Q/R/H/I | ΔQ/R/H/I | Sau Q/R/H/I | A sau |
|---|---|---|---|---|---|
| INV-F01 | Dành chiếc cuối | 1/0/0/0 | 0/1/0/0 | 1/1/0/0 | 0 |
| INV-F02 | Retry dành đã áp | 1/1/0/0 | 0/0/0/0 | 1/1/0/0 | 0 |
| INV-F03 | Người thứ hai không còn A | 1/1/0/0 | 0/0/0/0 | 1/1/0/0 | 0 |
| INV-F04 | Nhả trước xuất | 1/1/0/0 | 0/-1/0/0 | 1/0/0/0 | 1 |
| INV-F05 | Xuất thực một lần | 1/1/0/0 | -1/-1/0/0 | 0/0/0/0 | 0 |
| INV-F06 | Đã xuất không nhả | 0/0/0/0 | 0/0/0/0 | 0/0/0/0 | 0 |
| INV-F07 | Nhận9 gồm8 đạt1 lỗi | 0/0/0/10 | 8/0/1/-9 | 8/0/1/1 | 8 |
| INV-F08 | Retry lần nhận9 | 8/0/1/1 | 0/0/0/0 | 8/0/1/1 | 8 |
| INV-F09 | Đợt sau nhận1 đạt | 8/0/1/1 | 1/0/0/-1 | 9/0/1/0 | 9 |
| INV-F10 | Kiểm1 đạt trong H2 | 0/0/2/0 | 1/0/-1/0 | 1/0/1/0 | 1 |
| INV-F11 | Retry phần kiểm đã áp | 1/0/1/0 | 0/0/0/0 | 1/0/1/0 | 1 |
| INV-F12 | Điều chỉnh giảm2 đã đủ quyền | 4/1/0/0 | -2/0/0/0 | 2/1/0/0 | 1 |
| INV-F13 | Giảm Q xuống dưới R bị chặn | 2/1/0/0 | 0/0/0/0 | 2/1/0/0 | 1 |
| INV-F14 | Đề nghị điều chỉnh bản cũ | 4/1/0/0 | 0/0/0/0 | 4/1/0/0 | 3 |
| INV-F15 | Handoff chưa rõ không nhả | 1/1/0/0 | 0/0/0/0 | 1/1/0/0 | 0 |
| INV-F16 | R tổng2 nhưng dòng own chỉ1 | 3/2/0/0 | 0/0/0/0 | 3/2/0/0 | 1 |
| INV-F17 | Chỉ có H/I vẫn không dành | 0/0/2/10 | 0/0/0/0 | 0/0/2/10 | 0 |
| INV-F18 | Lượng0 không tạo cam kết | 1/0/0/0 | 0/0/0/0 | 1/0/0/0 | 1 |
| INV-F19 | Q/R thiếu nguồn không suy A | ?/?/1/3 | 0/0/0/0 | ?/?/1/3 | Chưa rõ |
| INV-F20 | R lớn hơn Q không clamp A | 1/2/0/0 | 0/0/0/0 | 1/2/0/0 | Chưa rõ |

INV-F16: q=2 vượt phần giữ own1 dù tổng R2; không lấy reservation của đơn khác. INV-F18: q=0 không tạo reservation. INV-F20 giữ thông tin bất nhất để đối soát, không trả A=0 giả hoặc coi R>Q là trạng thái hợp lệ đã xác minh.

<a id="concurrent-histories"></a>
## Lịch sử cạnh tranh và giao dịch mô phỏng

| Lịch sử | Trình tự kỳ vọng / kết luận |
|---|---|
| INV-H01 | Cả hai đọc A1; Web commit hợp lệ trước → Q1/R1/A0; POS bị chặn tại ghi. Không ưu tiên kênh. |
| INV-H02 | Cả hai đọc A1; POS commit hợp lệ trước → Q1/R1/A0; Web bị chặn tại ghi. Không ưu tiên kênh. |
| INV-H03 | Release → Issue: chỉ effect đầu đủ guard được áp, effect sau không được dùng bản/phần giữ cũ; sau Q/R/H/I=1/0/0/0. |
| INV-H04 | Issue → Release: chỉ effect đầu đủ guard được áp, effect sau không được dùng bản/phần giữ cũ; sau Q/R/H/I=0/0/0/0. |
| INV-H05 | Một dòng thiếu, không dành nửa giỏ; mọi SKU giữ vector ban đầu, không phần giữ mồ côi hoặc đơn thành công giả. |
| INV-H06 | Rollback mô phỏng, không để lại phần giữ; mọi SKU giữ vector ban đầu, không phần giữ mồ côi hoặc đơn thành công giả. |

Hai lịch sử chiếc cuối là hai thứ tự tuần tự hóa hợp lệ, không thực sự chạy hai giao dịch cạnh tranh. Hai lịch sử hủy/handoff giả định guard mốc/bản và nguồn thực được phân xử đúng; chưa kiểm tích hợp carrier. Hai fixture giỏ nhiều dòng là expected all-or-nothing/rollback, không bằng chứng database đã rollback. Các kiểm đó còn phải chạy trên ứng dụng/database sau gate8.

## Đưa vào thiết kế và trình bày

Khách gặp SKU cuối vừa được người khác đặt: giữ giỏ, báo rõ dòng không còn khả dụng và cho chọn lại; không giả đặt thành công. Staff thấy nhả R chỉ làm A tăng, Q không tăng. Nhận9/10 hiển thị8 đạt/1 cách ly/1 chưa nhận và claim riêng; retry hiển thị kết quả cũ. Điều chỉnh bị chặn phải nêu thiếu authority/bản cũ/cam kết còn, không hiện nút ép sửa tổng. Thiết kế loading/error/pending/success theo [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).

Chạy `python -X utf8 scripts/inventory_rules_pipeline.py --write` để sinh view, `--check` để rà nguồn/view/số học và bảng. INV-F/INV-H/INV-DT là nhãn cục bộ cho tài liệu, không TC/AC/BRL mới. Catalogue vẫn38 BRL, 40 stories/120 AC giữ nguyên; chưa đóng OQ hoặc mở FR-036 cảnh báo ngoài core.
