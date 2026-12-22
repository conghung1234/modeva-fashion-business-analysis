# MODEVA — Mười chỉ số báo cáo cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-096 |
| Phần / phiên bản | bước 05.04 / 0.1 |
| Trạng thái | Draft/Proposed; định nghĩa và số liệu minh họa mô phỏng, chưa baseline/actual kinh doanh |
| Trace | FR-027/028, UC-024/023, US-039/AC-115…117, BRL-021/034/035/036 |

Đây là10 chỉ số báo cáo Phase5 trong [prompt gốc](../project-control/MASTER_PROMPT.txt), khác10 KPI đo mục tiêu tại [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md). FR-027 core cần số và dòng nguồn; dashboard mở rộng FR-037 và export nghiệp vụ FR-040 vẫn ngoài core. Chưa xây dashboard/report API hoặc chọn chính sách kế toán/thuế.

<a id="reporting-contract"></a>
## Hợp đồng chung: phạm vi, thời gian và nguồn

- Mỗi báo cáo cần phiên bản định nghĩa, phạm vi được cấp, kênh, bộ lọc SKU/campaign/khách khi áp dụng, kỳ, mốc sự kiện, timezone/cut-off, as-of và coverage từng nguồn. Tử/mẫu phải cùng cohort/bộ lọc; không áp filter SKU vào tiền cả đơn chưa có phân bổ.
- Kỳ sự kiện khác thời điểm biết được: chỉ dùng nguồn đủ căn cứ, sự kiện thuộc kỳ và đã được biết tới as-of. Nguồn đến muộn tạo bản cập nhật có trace; bản as-of cũ không chứa kiến thức tương lai hoặc bị ghi đè âm thầm. Chưa tự chọn timezone/cut-off cho shop.
- “Ghi nhận bán” dưới đây là **mốc nghiệp vụ đề xuất cần phê duyệt**, có nguồn riêng; không tự lấy Created/Delivered/thu COD/giờ nhập làm doanh thu. Hủy trước mốc này chưa tạo khoản bán; đảo khoản đã ghi nhận phải có adjustment riêng.
- Grain trước join:đơn, dòng hàng, khoản tiền, usage, case hoặc SKU snapshot. Aggregate từng nguồn trước nối, không SUM(DISTINCT amount) để xóa hai khoản thật trùng tiền. Replay cùng nguồn/nội dung không thêm effect; key khác nội dung giữ xung đột.
- Query lỗi/nguồn thiếu khác tập rỗng đã xác minh đầy đủ. Thiếu nguồn cần cho chỉ số thì số cuối chưa xác định; phần đã biết được trình bày riêng với coverage/việc chờ nếu đủ quyền. Mẫu số0 cho tỷ lệ/AOV là không áp dụng, không0% giả.
- Gộp tỷ lệ/AOV từ tử và mẫu đúng grain, không trung bình đơn giản tỷ lệ/AOV ngày. Khách distinct, snapshot tồn và bản cohort/as-of không cộng như dòng tiền hay dòng bán theo kỳ sự kiện.

<a id="rpt-01"></a>
## RPT-01 — Doanh thu tiền hàng trước giảm/điều chỉnh

**Công thức đề xuất:** G=Σ(qty×giá gốc snapshot) của các khoản bán lần đầu được ghi nhận trong kỳ. **Grain/nguồn:** dòng OrderLine thuộc nguồn ghi nhận bán, liên kết PriceDecision/Order; không join khoản thu để nhân dòng. **Filter/mốc:** mốc ghi nhận bán theo policy, kênh/scope, snapshot và as-of. Không gồm phí giao/thuế/phí khác chưa định nghĩa.

**Hủy/hoàn/đổi:** hủy trước ghi nhận không có G; hủy/đảo sau ghi nhận và trả hàng đi qua adjustment RPT-02, không xóa khoản bán ban đầu. Hàng thay thuộc workflow ngoài core phải có nguồn và rule ghi nhận riêng, không cộng toàn giá trị đơn thay lẫn phần đối trừ. **Coverage:** thiếu qty/giá/mốc/nguồn hoặc phạm vi điều chỉnh bộ lọc thì chưa có số cuối.

<a id="rpt-02"></a>
## RPT-02 — Doanh thu thuần quản trị

**Công thức đề xuất:** N=G−D−J, D là giảm giá snapshot của cùng tập khoản bán mới, J là điều chỉnh giảm tiền hàng đã đủ căn cứ trong kỳ (trả/đảo bán); correction tăng trở lại dùng dấu ngược có nguồn. **Grain/nguồn:** giá đã chốt/PriceDecision và từng adjustment tham chiếu khoản/dòng gốc, trước aggregate. Không trừ phí carrier hoặc refund tiền lần nữa vào N.

**Filter/mốc:** G/D theo mốc ghi nhận bán; J theo mốc ghi nhận điều chỉnh và as-of. J có thể thuộc đơn bán kỳ trước nên N của kỳ có thể âm hợp lệ, không clamp0. **Hủy/hoàn/đổi:** hủy sau ghi nhận chỉ đảo phần giá trị chưa bị điều chỉnh, không vừa return vừa đảo toàn khoản lần nữa. Refund chỉ là dòng tiền; thiếu phân bổ/eligibility/nguồn J thì giữ chưa rõ, không dùng số tiền refund làm adjustment mặc định. **Coverage:** thiếu nguồn adjustments thì chỉ hiển thị phần đã biết, không gọi G−D là N cuối.

<a id="rpt-03"></a>
## RPT-03 — Số lượng đơn hàng

**Công thức:** số Order canonical khác nhau được tạo hợp lệ trong kỳ; dùng quan hệ ý định/nguồn đã đối chiếu để phát hiện đơn nghi trùng, không đếm cart/request/tin nhắn hoặc đếm mỗi OrderLine. **Nguồn/filter/mốc:** Order/intent đã tiếp nhận, created_at đúng nghĩa, kênh/scope/as-of. Bộ lọc SKU nếu có dùng tập Order có dòng khớp, mỗi đơn một lần, không nhân lượng đơn theo số dòng.

**Hủy/hoàn/đổi:** đơn đã tạo vẫn ở cohort dù sau đó Cancelled/Returned; hiển thị trạng thái/phân nhóm riêng. Đơn thay có nguồn phải phân biệt nhóm đổi ngoài core, không gộp hai ý định thật hoặc tính cùng đơn nhiều lần. **Coverage:** intent chưa đối chiếu/thiếu nguồn tạo thì số cuối chưa xác định, không merge chỉ vì cùng số điện thoại.

<a id="rpt-04"></a>
## RPT-04 — Tỷ lệ hủy đơn

**Công thức đề xuất:** số Order trong cohort RPT-03 đã xác nhận hủy hợp lệ tính tới as-of / số Order cohort đó. **Grain/nguồn:** Order + kết quả Cancellation, distinct order trước đếm. **Mốc/filter:** cohort theo ngày tạo đơn; hủy có thể xảy ra sau kỳ nhưng phải đã biết tới as-of, lưu phiên bản cohort khi cập nhật.

**Hủy/hoàn/đổi:** request/ACK chặn/timeout không là hủy xong, trả sau giao không tự Cancelled. Không lấy “số hủy xảy ra trong tháng / số đơn tạo cùng tháng” từ hai tập khác nhau rồi gọi cùng tỷ lệ. **Coverage:** thiếu kết quả hủy thì chưa có tỷ lệ cuối; mẫu0 là không áp dụng. Số hủy theo ngày xảy ra là số đếm sự kiện riêng, không thay tử số cohort.

<a id="rpt-05"></a>
## RPT-05 — Tỷ lệ đổi trả hậu giao

**Công thức đề xuất:** số Order trong cohort đã giao có ít nhất1 case trả/đổi được xác nhận đủ điều kiện tính tới as-of / số Order có nguồn giao thành công trong kỳ. **Grain/nguồn:** distinct order từ nguồn giao và ReturnCase/Exchange đủ căn cứ; snapshot theo cohort giao, scope/as-of.

**Hủy/hoàn/đổi:** trả một phần vẫn tính1 đơn, nhiều case/dòng không nhân tử số; giữ case bị từ chối nhưng không tính là đã đủ điều kiện. Hàng giao thất bại quay về trước giao khách là nhóm riêng. Workflow đổi đầy đủ còn ngoài core; không tạo case Exchange giả. **Coverage:** thiếu rule/nguồn eligibility hoặc feed case thì tỷ lệ cuối chưa rõ, không tự0%; mẫu0 không áp dụng. Chỉ số này đo case được chấp nhận hậu giao, khác số lượng hàng đã nhận vật lý hoặc số tiền hoàn.

<a id="rpt-06"></a>
## RPT-06 — Giá trị đơn hàng trung bình

**Công thức đề xuất:** AOV=(G−D của các khoản bán lần đầu trong kỳ) / số Order bán lần đầu trong cùng tập. Đây là AOV **lúc ghi nhận bán ban đầu, trước điều chỉnh trả/đảo về sau**; tên/nhãn phải giữ rõ. **Grain/nguồn:** aggregate dòng về Order trước đếm, snapshot giá/nguồn ghi nhận bán; cùng bộ lọc/as-of. Đơn0 tiền hợp lệ vẫn là đơn nếu đủ policy, không loại chỉ để tăng AOV.

**Hủy/hoàn/đổi:** hủy trước bán không thuộc mẫu; trả/đảo sau được phân tích ở RPT-02/05, không lấy N gồm hoàn kỳ trước chia số đơn mới để giả AOV cùng cohort. Điều chỉnh sai dữ liệu gốc phải có revision/source và bản báo cáo mới. **Coverage:** thiếu giá/giảm/phân bổ để filter SKU thì chưa đủ căn cứ; mẫu0 không áp dụng. Đây là lựa chọn định nghĩa cần baseline, không AOV chuẩn duy nhất cho mọi báo cáo.

<a id="rpt-07"></a>
## RPT-07 — Sản phẩm bán chạy

**Công thức đề xuất:** xếp theo số lượng bán ròng trong kỳ cho từng SKU = qty ghi nhận bán − qty điều chỉnh giảm bán đã xác nhận trong kỳ. **Grain/nguồn:** SKU/dòng bán và adjustment có SKU/qty đối chiếu, group trước xếp hạng; Product tổng hợp từ SKU không gộp mẫu gần giống. Bằng số lượng thì đồng hạng, không tuyên bố một mã thắng chỉ do thứ tự hiển thị.

**Hủy/hoàn/đổi:** loại hủy trước ghi nhận, trừ đúng phần trả/đảo có nguồn một lần; đơn thay không nhân lượng bán để làm đẹp bảng. **Mốc/filter:** kỳ sự kiện bán/điều chỉnh, kênh/scope/as-of, có thể có lượng ròng âm nếu kỳ này chủ yếu nhận điều chỉnh từ kỳ trước. **Coverage:** thiếu nguồn trả/phân bổ qty thì chưa có bảng ròng cuối; có thể hiện lượng bán đã biết với nhãn riêng. Đây không là tồn kho hoặc ranking theo tiền; ranking theo tiền cần định nghĩa khác.

<a id="rpt-08"></a>
## RPT-08 — Tồn kho theo SKU

**Công thức:** mỗi SKU có Q/R/A/H/I theo [inventory contract](INVENTORY_RULES.md#quantity-contract), A=Q−R khi Q/R đã xác minh cùng phạm vi. **Grain/nguồn:** một projection có nguồn tại stock_at và phiên bản được biết tới as-of; StockMovement/Reservation/Receipt/Adjustment làm căn cứ. Không cộng các snapshot ngày để thành “tồn tháng”.

**Hủy/hoàn/đổi:** hủy trước xuất chỉ nhả R, nhận hàng về/kiểm là tác động riêng; refund/case đủ eligibility không tự cộng Q. H/I ngoài A; I chưa rõ không biến A thành0 khi Q/R đã xác minh độc lập. **Filter/quyền:** SKU/phạm vi kho duy nhất theo quyền; không public raw Q/R/H/I. **Coverage:** lượng thiếu nguồn để ?, R>Q cần đối soát, không clamp và không tự sửa tổng. Bộ dữ liệu bán không đủ để suy tồn nếu thiếu đầu kỳ/nhập/điều chỉnh.

<a id="rpt-09"></a>
## RPT-09 — Khách hàng quay lại

**Công thức đề xuất:** đếm khách có identity được chứng minh, có lần bán hợp lệ trong kỳ mà trước lần đó đã có lần bán khác trong lịch sử được bao phủ; kèm tỷ trọng trên số khách được nhận diện có bán trong kỳ. Hai lần trong cùng kỳ có thể tạo một khách quay lại. **Grain/nguồn:** customer canonical và tập Order ghi nhận bán, dùng thời điểm/quan hệ lịch sử đã biết tới as-of, không gộp tên/số dùng chung.

**Hủy/hoàn/đổi:** đơn hủy trước bán không tạo lần mua, case trả/refund không tự tạo lần mua mới; đơn thay ngoài core không tự là lần mua độc lập. Theo định nghĩa này lần mua đã ghi nhận ban đầu vẫn có lịch sử khi trả sau đó, không xóa để sửa tỷ lệ. **Filter/coverage:** kênh/scope và phạm vi lịch sử phải rõ; lần mua trước dùng cùng phạm vi được phép, không lấy lịch sử Web ngoài scope để tính báo cáo POS. Ẩn danh/chưa chứng minh identity ghi số loại trừ, không ép tạo account. Thiếu coverage lịch sử/ordering cần thiết thì tỷ lệ chưa rõ, không khẳng định khách mới hoặc suy toàn shop từ tập nhận diện; mẫu0 không áp dụng.

<a id="rpt-10"></a>
## RPT-10 — Hiệu quả chương trình khuyến mãi (mô tả)

**Bộ số đề xuất:** số Order bán có mã, tổng giảm mã và giá trị bán sau giảm gắn campaign; phần trả/đảo được gán về usage/campaign gốc nếu đủ phân bổ. Có thể kèm tỷ trọng đơn bán có mã trên cùng cohort bán; không lấy số lần nhập mã làm số đơn dùng mã. **Grain/nguồn:** Order bán + PriceDecision + usage canonical, aggregate từng nguồn trước nối. Filter campaign/kênh/kỳ bán/as-of; hiển thị rõ phần trước trả và phần sau điều chỉnh đã biết của cohort. Phần sau điều chỉnh tính các adjustment gắn cohort đã biết tới as-of, kể cả khác kỳ bán; không cộng các bản cohort này thay N theo kỳ sự kiện ở RPT-02.

**Hủy/hoàn/đổi:** hủy trước ghi nhận không thành doanh số campaign; khôi phục lượt không xóa usage/giảm giá lịch sử. Đếm usage cam kết/khôi phục theo sự kiện là số khác với đơn bán có mã; trả một phần không tự phục hồi toàn lượt hoặc đổi campaign gốc. **Coverage:** thiếu nguồn phân bổ hoàn/usage thì phần liên quan chưa rõ. Không suy ROI/uplift/conversion hoặc hiệu quả nhân quả khi thiếu chi phí, exposure và nhóm đối chứng; full stacking/dashboard vẫn ngoài core.

<a id="cash-and-permissions"></a>
## Đối soát tiền và quyền trình bày

Tiền thu/hoàn/COD là dòng đối soát hỗ trợ, không thay một trong10 định nghĩa trên. COD gross350.000−phí25.000=shop nhận net325.000, không675.000; giao D1/settlement D3 giữ hai nguồn/mốc. Refund175.000 ở kỳ sau không tự trừ hai lần N hoặc viết lại bản as-of cũ. Xem [Payment Rules](PAYMENT_RULES.md#collection-and-cod) cho source khác posting/unknown và trần hoàn.

report.view_drilldown:Manager theo domain, Sales chỉ ô C đúng nguồn được cấp; Admin cần business authority, không mặc định thấy toàn shop. System report.calculate_snapshot tổng hợp theo scope người yêu cầu. Xem không tự quyền export; FR-037/040 giữ sau core, dữ liệu thô/PII không công bố chỉ vì có chart. Chưa đo KPI actual hoặc đạt mục tiêu6 giờ→1 giờ.

**Ví dụ số học mô phỏng:** ba đơn bán có tiền hàng trước giảm850.000, giảm70.000 thì trước điều chỉnh còn780.000 và AOV ban đầu260.000. Nếu có điều chỉnh tiền hàng175.000 đủ nguồn trong kỳ thì N605.000; tiền refund là dòng riêng. Bốn đơn tạo có một hủy hợp lệ cho tỷ lệ hủy cohort1/4=25%. Q3/R1/H1/I2 cho A2, không cộng H/I vào A.

Thiết kế báo cáo core ưu tiên số có định nghĩa/ngày-kỳ/as-of/coverage và nút mở nguồn đúng quyền. Không tô0 khi lỗi/thiếu, không biểu đồ cố định làm dữ liệu thật. OQ-005/006/011/018 và quy tắc phân bổ/ghi nhận còn cần quyết định trước code; đây là đầu vào thiết kế, chưa baseline/phê duyệt doanh nghiệp.

<!-- reporting-fixtures:start -->
<a id="reporting-fixtures"></a>
## Bộ số đối chiếu mô phỏng và kiểm nguồn

Nguồn sửa: [reporting-fixtures.json](reporting-fixtures.json), sinh/kiểm phần này bằng [reporting_pipeline.py](../../scripts/reporting_pipeline.py). Các phần định nghĩa phía trên viết trực tiếp. D1…D5 là mốc số trừu tượng, không là ngày/timezone/cut-off shop. Giả định kỳ[D1,D4), nguồn ghi nhận bán riêng; các số đo không là KPI actual.

4 đơn tạo gồm1 hủy trước ghi nhận và3 đơn bán. Đơn SIM-REP-O1 có2 dòng200.000, mỗi dòng giảm25.000; đơn O3 có250.000 không giảm; O4 có200.000 giảm20.000. Coupon áp trên O1/O4. Hai khách dùng ID mô phỏng đã có căn cứ trong riêng fixture; C1 mua ở D1 và D2, C2 mua một lần. Không tên/số điện thoại/PII thật.

O1 có điều chỉnh tiền hàng175.000/qty1 ở D3 nhưng tới D4 mới biết, gắn case Accepted; case bị từ chối khác vẫn giữ nguồn. Thu hồi/nhận kho chưa được suy từ case; stock là projection độc lập có nguồn, không được tính từ bộ dữ liệu bán thiếu đầu kỳ/nhập kho này. Nguồn refund175.000 xảy ra D4, biết D5 nên nằm ngoài kỳ[D1,D4).

Bản S1 as-ofD3 chưa đủ coverage nguồn trả/adjustment:không xuất N/tỷ lệ đổi trả/ranking ròng cuối thành0 hoặc G−D giả. Bản S2 cùng kỳ as-ofD5 biết nguồn bổ sung và đủ coverage giả định của fixture. Chỉ coverage lịch sử trong thế giới mô phỏng được coi đầy đủ, không khẳng định lịch sử khách thật.

| Chỉ số | REP-S1 as-ofD3 | REP-S2 as-ofD5 |
|---|---|---|
| RPT-01 G | 850.000 | 850.000 |
| RPT-02 N | ?; phần biết=780.000 | 605.000 |
| RPT-03 đơn tạo | 4 | 4 |
| RPT-04 hủy/cohort | 1/4 | 1/4 |
| RPT-05 case chấp nhận/cohort giao | Chưa rõ / không áp dụng | 1/3 |
| RPT-06 AOV ban đầu | 780.000/3=260.000 VND | 780.000/3=260.000 VND |
| RPT-07 lượng ròng theo SKU | Chưa đủ nguồn trả | SKU-A3/SKU-B0, A đứng đầu theo lượng ròng |
| RPT-08 Q/R/A/H/I | SKU-A3/1/2/1/2; SKU-B1/1/0/0/0 | Giữ projection stock_atD3, không tự cộng hàng từ case |
| RPT-09 khách quay lại/nhận diện | 1/2 | 1/2 |
| RPT-10 đơn mã/giảm/giá trị sau điều chỉnh | 2 đơn, giảm70.000; trước trả530.000, sau trả chưa rõ | 2 đơn, giảm70.000; trước trả530.000, sau trả355.000 |

Đối soát riêng:shop nhận net COD325.000+cash250.000+online180.000=755.000 trong kỳ, không phải N605.000. Mở kỳ đếnD5 để gồm refund175.000 cho tiền net580.000; không trừ khoản refund đó vào N lần hai. Khoản phí carrier25.000 không tự là giảm tiền hàng. Mã có ảnh hưởng trên2/3 đơn bán là tỷ trọng mô tả, không conversion/ROI/uplift.

Các probe kiểm mô hình đã chạy:replay toàn nguồn giữ tổng; cùng ID khác nội dung dừng để tra; điều chỉnh trùng phần vượt giá trị/qty gốc dù khác ID bị chặn; hai khoản thật cùng tiền vẫn cộng đủ; nguồn biếtD9 không lọt as-ofD5; filter POS không lấy adjustment/khách trước từ Web ngoài scope; tách kỳ cộng được G/N theo kỳ sự kiện; AOV gộp tử/mẫu, không trung bình AOV ngày; tập rỗng đã xác minh cho0 nhưng mẫu0 là không áp dụng; thiếu lịch sử không khẳng định khách mới; query/definition lỗi dừng; I chưa rõ riêng không ép A0; snapshot cũ không bị cộng vào tồn hiện tại. Chỉ riêng kỳ[D3,D4) có N−175.000 hợp lệ từ điều chỉnh đơn kỳ trước; bỏ nguồn giao không làm thay nguồn ghi nhận bán.

Phản ví dụ join:2 dòng×2 khoản thật175.000 tạo4 dòng và SUM ngây thơ700.000, trong khi tiền đúng350.000; SUM(DISTINCT amount) lại còn175.000 sai. Cần grain/identity nguồn, không chỉ DISTINCT tiền.

Chạy `python -X utf8 scripts/reporting_pipeline.py --write` để cập nhật riêng phần sinh này, `--check` để đối chiếu fixture/probe/anchors. Cả hai snapshot là dự thảo theo giả định, không report database/export/permission/UX test hoặc chuẩn doanh thu đã baseline. REP-S/RPT chỉ nhãn mô hình cục bộ, không TC/FR/KPI canonical.
<!-- reporting-fixtures:end -->
