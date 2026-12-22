# MODEVA — Stakeholder Interview Questions

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-002 |
| Version / ngày | 0.3 / 2026-12-19 |
| Phần | bước 02.01 |
| Trạng thái | Question bank 72 câu cho sáu vai trò đã soạn; kết quả mô phỏng ở các file INT, không có phỏng vấn người thật |
| Phân phối | Công bố theo chỉ dẫn mới nhất của chủ dự án; dữ liệu mô phỏng |
| Revision | 0.1: soạn riêng; 0.2: công bố; 0.3: cập nhật trạng thái tham chiếu sau bước 02.03, giữ nguyên câu hỏi |

Đọc cùng [Elicitation Plan](ELICITATION_PLAN.md). Các vai trò là mô phỏng của MODEVA, không phải người thật đã được tiếp xúc. Mỗi câu gắn PB/BO từ Phase 1; ASM là giả định cần kiểm chứng, không phải đáp án gợi ý. Bối cảnh chuẩn tại [Project Overview](../01-project-initiation/PROJECT_OVERVIEW.md).

## Cách dùng

- **Mở:** khai thác cách làm và trải nghiệm bằng ví dụ, tránh hỏi người dùng thích một giải pháp được đề xuất sẵn.
- **Xác minh:** làm rõ định nghĩa, nguồn, quyền và điều kiện bằng evidence; không đọc con số giả định rồi hỏi “đúng không”.
- **Ngoại lệ:** thử tình huống không thuận lợi; nếu chưa từng xảy ra phải ghi là scenario giả định, không dựng chuyện thật.
- Phần sau dấu “Hỏi sâu” là gợi ý trong cùng câu chính, **không tính thêm câu**. Mỗi vai trò có 12 câu: 5 Mở, 3 Xác minh, 4 Ngoại lệ.
- Cột “Cần ghi nhận” mô tả loại dữ liệu, không điền câu trả lời. Chưa có bằng chứng thì ghi chưa biết ở lượt thực hiện sau. Không tạo yêu cầu chỉ vì một câu đã được hỏi.
- Nếu phỏng vấn thật ở bối cảnh khác, chỉ sử dụng dữ liệu được phép và đã ẩn danh; không yêu cầu mật khẩu, thông tin thẻ hoặc hồ sơ khách thật cho portfolio.

## 1. Chủ cửa hàng — SH-001 / REP-OWN / INT-001 Planned

Tập trung giá trị, chính sách và quyền quyết định; không dùng ý owner thay cho trải nghiệm nhân viên/khách. SH-009 được khai thác như nhiệm vụ kiêm quản lý tài khoản, không giả owner là kỹ sư vận hành.

| ID | Loại | Câu hỏi chính và gợi ý hỏi sâu | Cần ghi nhận | PB | BO | ASM cần kiểm |
|---|---|---|---|---|---|---|
| ELQ-OWN-01 | Mở | Trong một tháng gần đây, vấn đề vận hành nào khiến anh/chị phải can thiệp nhiều nhất? Hỏi sâu: kể một trường hợp, người liên quan và hậu quả nhìn thấy được. | Mức ưu tiên theo tác động, ví dụ và nguồn kiểm, không tự gán số thiệt hại | PB-001, PB-005 | BO-001, BO-005 | ASM-B06, ASM-B09 |
| ELQ-OWN-02 | Mở | Anh/chị đang phân biệt doanh số từ quầy và từ tin nhắn thế nào? Hỏi sâu: lúc nào coi khách đã đặt mua, và yêu cầu chưa thành đơn được ghi ở đâu? | Ranh giới request/order, kênh và mẫu số có thể đối chiếu | PB-003, PB-005 | BO-003, BO-005 | ASM-B04 |
| ELQ-OWN-03 | Mở | Khi nhận một đơn rồi phải xin lỗi vì thiếu size, shop thường mất gì và còn cứu được giao dịch bằng cách nào? Hỏi sâu: giao dịch đó có thay cho một lần mua khác không? | Các loại tác động và khả năng phục hồi thực, tránh coi mọi hủy là mất toàn doanh thu | PB-001 | BO-001 | ASM-B05, ASM-B06, ASM-B13 |
| ELQ-OWN-04 | Xác minh | Khi xem báo cáo bán hàng, anh/chị muốn tổng nào gồm đơn hủy, hàng trả, giảm giá và phí giao? Hỏi sâu: so một đơn COD đã giao nhưng tiền chưa về với một đơn hoàn tiền. | Định nghĩa chỉ số, mốc ghi nhận và nguồn đối soát, chưa chốt công thức hộ owner | PB-004, PB-005 | BO-004, BO-005 | ASM-B09 |
| ELQ-OWN-05 | Ngoại lệ | Giả sử tại quầy và tin nhắn cùng muốn chiếc size M cuối, anh/chị muốn nhân viên căn cứ điều gì để hứa hàng? Hỏi sâu: có nhận chờ hàng không và ai quyết định? | Thứ tự cam kết, giới hạn hứa, người quyết định và phương án chờ | PB-001 | BO-001 | ASM-B01, ASM-B06 |
| ELQ-OWN-06 | Ngoại lệ | Nếu nhân viên muốn cộng hai ưu đãi để chốt đơn nhưng mức giảm khiến biên đóng góp thấp, anh/chị muốn xử lý thế nào? Hỏi sâu: điều kiện nào được ngoại lệ và ai cho phép? | Mục tiêu ưu đãi, giới hạn, thẩm quyền và lý do, không mặc định một voucher là policy có sẵn | PB-007 | BO-007 | ASM-B10 |
| ELQ-OWN-07 | Xác minh | Hiện ai được quyết định sửa giá, duyệt tiền hoàn và tăng quyền tài khoản? Hỏi sâu: nếu anh/chị vừa đề nghị vừa thao tác Admin, ai kiểm tra lại? | Quyền thực tế, người kiểm độc lập và khoảng trống kiêm nhiệm | PB-009 | BO-009 | ASM-B03, ASM-B15, ASM-B17 |
| ELQ-OWN-08 | Mở | Anh/chị sẽ so sánh dùng phần mềm sẵn có với tự xây theo những tiêu chí nào? Hỏi sâu: công sức học, chi phí duy trì, khả năng lấy lại dữ liệu và mức gián đoạn nào chấp nhận được? | Tiêu chí quyết định và nguồn chi phí; số tiền đưa ra là dự tính hay chi thật | PB-003, PB-005 | BO-003, BO-005 | ASM-B10, ASM-B11, ASM-B12 |
| ELQ-OWN-09 | Ngoại lệ | Nếu khách đề nghị hoàn tiền trước khi shop nhận và kiểm hàng trả, điều gì cần biết trước khi quyết định? Hỏi sâu: trường hợp hàng lỗi hoặc khách chưa gửi thì ai theo dõi? | Điều kiện quyết định, bằng chứng, thẩm quyền và việc chờ; không tự áp thời hạn đổi trả | PB-008, PB-009 | BO-008, BO-009 | ASM-B15 |
| ELQ-OWN-10 | Xác minh | Nguồn nào cho phép kiểm lại số yêu cầu mua, giá trị tiền hàng, lỗi và thời gian xử lý của shop? Hỏi sâu: khoản nào chỉ nhớ ước chừng, khoản nào có chứng từ hoặc quan sát? | Mức tin cậy của baseline/cost và dữ liệu còn thiếu, không dẫn số mẫu để xác nhận | PB-001, PB-002, PB-003, PB-005 | BO-001, BO-002, BO-003, BO-005 | ASM-B04, ASM-B05, ASM-B06, ASM-B07, ASM-B08, ASM-B09 |
| ELQ-OWN-11 | Ngoại lệ | Khi anh/chị vắng và có đơn cần quyết định vượt policy, shop có thể chờ hay cần ai thay? Hỏi sâu: nếu người thay là người lập yêu cầu thì có giới hạn nào khác? | Tình huống vắng người, phạm vi ủy quyền, điểm phải dừng | PB-008, PB-009 | BO-008, BO-009 | ASM-B03, ASM-B15 |
| ELQ-OWN-12 | Mở | Nếu đợt đầu chỉ giải quyết được một chuỗi nghiệp vụ hoàn chỉnh, anh/chị chọn chuỗi nào và vì sao? Hỏi sâu: tính năng nào có thể chờ, và bằng chứng nào khiến anh/chị đổi ưu tiên? | Ưu tiên có giá trị/đánh đổi, không coi danh sách tính năng yêu thích là Must Have | PB-001, PB-003, PB-005 | BO-001, BO-003, BO-005 | ASM-B11, ASM-B13 |

## 2. Quản lý cửa hàng — SH-002 / REP-E01 / INT-002 Planned

Tập trung ca làm, điểm bàn giao, dữ liệu và kiểm soát. Lấy một ca cụ thể thay vì chỉ tóm tắt quy trình lý tưởng.

| ID | Loại | Câu hỏi chính và gợi ý hỏi sâu | Cần ghi nhận | PB | BO | ASM cần kiểm |
|---|---|---|---|---|---|---|
| ELQ-MGR-01 | Mở | Anh/chị hãy đi qua một ca bán bình thường từ mở ca đến kết ca. Hỏi sâu: ai nhận quầy, tin nhắn, kho và việc đang dở, dựa vào danh sách nào? | Phân công theo thời điểm, kiêm nhiệm và đầu vào/kết quả bàn giao | PB-003, PB-009 | BO-003, BO-009 | ASM-B03, ASM-B15 |
| ELQ-MGR-02 | Mở | Với một đơn online cụ thể, anh/chị biết đơn đang do ai phụ trách và chờ việc gì bằng cách nào? Hỏi sâu: khi đổi ca, ai nhận và xác nhận đã nhận việc? | Chủ sở hữu công việc, dấu vết đổi ca và điểm có thể bỏ sót | PB-003, PB-004 | BO-003, BO-004 | ASM-B15 |
| ELQ-MGR-03 | Mở | Trong ca bận, quyết định nào thường phải chờ anh/chị lâu nhất? Hỏi sâu: vì sao cần duyệt, hệ quả nếu giao nhân viên làm và việc nào đang phải ghi ra ngoài? | Điểm nghẽn, nhu cầu kiểm soát và workaround, không mặc định thêm phê duyệt là tốt | PB-003, PB-009 | BO-003, BO-009 | ASM-B08, ASM-B15 |
| ELQ-MGR-04 | Xác minh | Shop đếm số yêu cầu mua và lỗi nhập từ nguồn nào? Hỏi sâu: khách nhắn lại cùng việc, yêu cầu thiếu hàng trước tạo đơn và khách tự đổi ý được phân loại ra sao? | Quy tắc đếm/dedup/lý do, coverage hai kênh và dữ liệu không thành đơn | PB-001, PB-002 | BO-001, BO-002 | ASM-B04, ASM-B06, ASM-B07 |
| ELQ-MGR-05 | Ngoại lệ | Nếu nhân viên muốn đổi SKU hoặc địa chỉ sau khi đơn đã được soạn, anh/chị xử lý thế nào? Hỏi sâu: việc gì phải dừng, ai cập nhật kho/phiếu và ai báo khách? | Quyền sửa theo mốc, tác động bàn giao và kiểm tra lại | PB-002, PB-009 | BO-002, BO-009 | ASM-B15, ASM-B17 |
| ELQ-MGR-06 | Ngoại lệ | Khi khách xin hủy sau lúc bàn giao kiện, anh/chị dựa vào đâu để phản hồi? Hỏi sâu: phân biệt đang yêu cầu chặn giao với đã hủy xong và hàng đã về kho thế nào? | Điều kiện/thẩm quyền, trạng thái trung gian, bằng chứng giao/hoàn và tác động kho/tiền | PB-004, PB-008 | BO-004, BO-008 | ASM-B15 |
| ELQ-MGR-07 | Xác minh | Những thao tác nào nhân viên tự làm được, thao tác nào cần người khác duyệt? Hỏi sâu: hiện cách kiểm tra người thực hiện và người duyệt có thực sự là hai người không? | Quyền theo nhiệm vụ, reviewer và giới hạn của kiểm tra bằng tài khoản | PB-009 | BO-009 | ASM-B03, ASM-B15, ASM-B17 |
| ELQ-MGR-08 | Mở | Anh/chị hãy mô tả lần tổng hợp báo cáo tháng gần nhất. Hỏi sâu: lấy file nào, sửa chênh lệch gì, ai làm từng bước và số nào owner cần dùng để quyết định? | Công thức, nguồn, bước đối soát và người sử dụng kết quả | PB-004, PB-005 | BO-004, BO-005 | ASM-B09 |
| ELQ-MGR-09 | Ngoại lệ | Nếu hàng trả đủ số lượng nhưng có một món bẩn hoặc mất nhãn, anh/chị muốn kho và xử lý đơn làm gì trước khi đổi/hoàn? Hỏi sâu: ai kết luận và khi nào hàng bán lại được? | Phân loại chờ kiểm/đạt/không đạt, quyền quyết định và bằng chứng | PB-001, PB-008 | BO-001, BO-008 | ASM-B01, ASM-B15 |
| ELQ-MGR-10 | Xác minh | Làm cách nào kiểm thời gian tiếp nhận và cập nhật trạng thái mà không tính thời gian chờ khách thành công nhân viên? Hỏi sâu: mốc sự kiện thật có nguồn nào đối chiếu với lúc ghi hệ thống? | Khả năng đo thời gian chủ động và sự kiện độc lập, phần không đo được | PB-003, PB-004 | BO-003, BO-004 | ASM-B08, ASM-bước 03 |
| ELQ-MGR-11 | Ngoại lệ | Nếu mất mạng hoặc cả quản lý lẫn người có quyền duyệt đều vắng, ca bán tiếp tục tới mức nào? Hỏi sâu: ghi tạm ở đâu và ai đối chiếu trước khi nhận thêm đơn SKU còn ít? | Điểm ngừng/thao tác tạm, người thay và rủi ro dữ liệu ngoài hệ thống | PB-001, PB-003, PB-009 | BO-001, BO-003, BO-009 | ASM-B01, ASM-B15 |
| ELQ-MGR-12 | Mở | Sau một tuần dùng thử, dấu hiệu nào khiến anh/chị thấy quy trình mới giúp việc hoặc gây khó hơn? Hỏi sâu: muốn xem bằng chứng gì trước khi bỏ cách ghi cũ? | Điều kiện adoption, tiêu chí chất lượng và nhu cầu hướng dẫn/chuyển đổi | PB-002, PB-003 | BO-002, BO-003 | ASM-B07, ASM-B08, ASM-B16 |

## 3. Nhân viên bán hàng — SH-003 / REP-E02, bổ sung REP-E03 / INT-003 Planned

Tách thao tác quầy với tư vấn tin nhắn. Không dùng số điện thoại hoặc đơn thật chưa được ẩn danh làm ví dụ trong portfolio.

| ID | Loại | Câu hỏi chính và gợi ý hỏi sâu | Cần ghi nhận | PB | BO | ASM cần kiểm |
|---|---|---|---|---|---|---|
| ELQ-SAL-01 | Mở | Bạn kể lại một lần tư vấn từ khi khách hỏi tới lúc khách quyết định mua hoặc thôi mua. Hỏi sâu: ở quầy và qua tin nhắn, bước nào khác nhau? | Luồng theo kênh, lý do chưa thành đơn và việc phát sinh | PB-003 | BO-003 | ASM-B04, ASM-B08 |
| ELQ-SAL-02 | Mở | Khi khách gửi ảnh hoặc tên áo kèm size/màu, bạn tìm đúng món và tư vấn size bằng cách nào? Hỏi sâu: lúc thông tin khách không đủ hoặc cùng mẫu có nhiều đợt hàng thì xử lý ra sao? | Cách nhận biết SKU, size guide, dữ liệu thiếu và nguồn xác minh | PB-001, PB-002 | BO-001, BO-002 | ASM-B02 |
| ELQ-SAL-03 | Mở | Bạn phải nhập hoặc chép lại những thông tin nào cho một yêu cầu mua? Hỏi sâu: dữ liệu đi qua tin nhắn, giấy và Excel ở những bước nào, trường nào dễ phải sửa? | Field, nguồn và thao tác lặp; phân biệt nhập sai với khách đổi ý | PB-002, PB-003 | BO-002, BO-003 | ASM-B07, ASM-B08 |
| ELQ-SAL-04 | Xác minh | Trước khi nói với khách “shop đã nhận đơn”, bạn cần có thông tin gì và đã kiểm từ đâu? Hỏi sâu: thông tin nào có thể bổ sung sau, và thiếu thì bạn ghi nhận yêu cầu thế nào? | Điều kiện tiếp nhận, required/optional và request chưa thành order | PB-001, PB-002 | BO-001, BO-002 | ASM-B04, ASM-B06 |
| ELQ-SAL-05 | Ngoại lệ | Giả sử bạn vừa hứa chiếc size M cuối thì đồng nghiệp báo đã bán ở quầy, bạn làm gì tiếp? Hỏi sâu: căn cứ nào biết lời hứa trước và ai có quyền đưa phương án cho khách? | Điểm cam kết, cạnh tranh hai kênh, quyền xử lý và cách báo khách | PB-001 | BO-001 | ASM-B01, ASM-B06 |
| ELQ-SAL-06 | Ngoại lệ | Nếu khách đưa hai mã ưu đãi hoặc thấy mức giảm khác bài đăng, bạn giải thích và kiểm điều kiện ở đâu? Hỏi sâu: khi chưa rõ có được giảm ngay không, ai quyết định? | Nguồn policy, điều kiện xung đột, hành động tạm và người duyệt | PB-007 | BO-007 | ASM-B16 |
| ELQ-SAL-07 | Xác minh | Sau khi đã nhận yêu cầu, bạn được tự sửa thông tin gì ở từng bước xử lý? Hỏi sâu: nếu nhờ người khác sửa thì biết đã sửa đúng và không mất dấu giá/size ban đầu bằng cách nào? | Quyền sửa, điểm khóa theo tiến độ và nhu cầu lịch sử | PB-002, PB-009 | BO-002, BO-009 | ASM-B15, ASM-B17 |
| ELQ-SAL-08 | Mở | Khi khách cũ quay lại nhưng dùng tên khác hoặc số người thân, bạn tra lịch sử mua ra sao? Hỏi sâu: thông tin nào không đủ chắc để gộp hai hồ sơ? | Nhận diện khách, dữ liệu được phép dùng và nguy cơ gộp nhầm | PB-006 | BO-006 | ASM-B15 |
| ELQ-SAL-09 | Ngoại lệ | Nếu giá trên bảng hoặc tin nhắn khác giá đang bán lúc chốt, bạn xử lý như thế nào? Hỏi sâu: bằng chứng nào cần giữ và trường hợp đơn đã xác nhận khác gì đơn chưa xác nhận? | Nguồn giá, thẩm quyền và nhu cầu giữ thông tin tại thời điểm mua | PB-002, PB-007 | BO-002, BO-007 | ASM-B05 |
| ELQ-SAL-10 | Xác minh | Một yêu cầu mất thời gian chủ yếu ở thao tác nào, còn đoạn nào là chờ khách hoặc chờ kho? Hỏi sâu: có thể quan sát theo bước mà không làm chậm ca bán không? | Cách đo và cách chọn mẫu, không suy thời gian theo cảm giác thành actual | PB-003 | BO-003 | ASM-B08, ASM-bước 03 |
| ELQ-SAL-11 | Ngoại lệ | Khi màn hình treo hoặc chưa rõ thao tác lưu đơn đã thành công, bạn thường làm gì để không bỏ khách? Hỏi sâu: làm sao biết bấm lại có tạo thêm đơn hoặc hứa thêm hàng? | Hành vi retry, cách nhận kết quả không rõ, nhu cầu hỗ trợ khi gián đoạn | PB-001, PB-003 | BO-001, BO-003 | ASM-B15 |
| ELQ-SAL-12 | Mở | Nếu được giảm một thao tác lặp trong ca bán, bạn chọn thao tác nào? Hỏi sâu: điều gì vẫn cần nhìn/kiểm trước khi chốt để nhanh hơn mà không dễ sai? | Ưu tiên thao tác, thông tin quyết định và guardrail chất lượng | PB-002, PB-003 | BO-002, BO-003 | ASM-B07, ASM-B08 |

## 4. Nhân viên kho — SH-004 / REP-E04 / INT-004 Planned

Theo một SKU từ nhận tới soạn/trả để làm rõ vật lý và dữ liệu; tránh hỏi bằng tên trường database.

| ID | Loại | Câu hỏi chính và gợi ý hỏi sâu | Cần ghi nhận | PB | BO | ASM cần kiểm |
|---|---|---|---|---|---|---|
| ELQ-WH-01 | Mở | Bạn hãy mô tả một lần nhận hàng từ nhà cung cấp tới lúc nhân viên bán biết có thể bán. Hỏi sâu: ai đếm, kiểm size/màu, đặt mã và ghi nhận? | Đầu vào, kiểm nhận, actor và thời điểm đưa hàng vào sẵn bán | PB-001, PB-009 | BO-001, BO-009 | ASM-B01, ASM-B02 |
| ELQ-WH-02 | Mở | Bạn phân biệt hai biến thể cùng mẫu và tìm đúng hàng trong khu chứa như thế nào? Hỏi sâu: mã, nhãn, vị trí nào dễ nhầm và cách kiểm lại khi soạn? | Cách nhận diện SKU/vị trí, rủi ro nhầm và dữ liệu hỗ trợ | PB-001, PB-002 | BO-001, BO-002 | ASM-B02 |
| ELQ-WH-03 | Mở | Một yêu cầu soạn hàng đến kho bằng kênh nào và được xử lý tới đâu thì bạn báo lại? Hỏi sâu: hàng đang cầm chờ đóng gói được người khác nhìn nhận thế nào? | Điểm bàn giao, lượng cam kết và nguồn cập nhật | PB-001, PB-004 | BO-001, BO-004 | ASM-B01, ASM-B15 |
| ELQ-WH-04 | Xác minh | Khi người bán hỏi “còn hàng không”, số bạn trả lời đang gồm những loại hàng nào? Hỏi sâu: hàng đã hứa, đang về, lỗi hoặc chờ kiểm được tách ở đâu? | Nghĩa on-hand/reserved/available/unavailable theo thực tế, chỗ dữ liệu chưa tách | PB-001 | BO-001 | ASM-B01, ASM-B02 |
| ELQ-WH-05 | Ngoại lệ | Nếu hai phiếu cùng yêu cầu chiếc cuối mà bạn chỉ cầm được một chiếc, bạn quyết định dựa vào đâu? Hỏi sâu: ai có quyền đổi ưu tiên và cập nhật người bán còn lại? | Nguồn ưu tiên và trách nhiệm, không mặc định kho tự chọn khách | PB-001 | BO-001 | ASM-B06, ASM-B15 |
| ELQ-WH-06 | Ngoại lệ | Khi kiểm kê thấy thiếu một chiếc hoặc nhận sai size so với phiếu, bạn làm gì trước khi sửa sổ? Hỏi sâu: cần bằng chứng nào, ai duyệt và khi chưa duyệt có bán tiếp được không? | Chênh lệch, lý do, maker/checker và trạng thái hàng | PB-001, PB-009 | BO-001, BO-009 | ASM-B15 |
| ELQ-WH-07 | Xác minh | Bạn được tự ghi nhận biến động nào, việc nào chỉ được đề nghị? Hỏi sâu: lúc quản lý kiêm kiểm hàng, ai duyệt điều chỉnh do chính quản lý đề nghị? | Phân quyền/thẩm quyền thay thế và kiểm soát cùng người | PB-009 | BO-009 | ASM-B03, ASM-B15, ASM-B17 |
| ELQ-WH-08 | Mở | Bạn xác định SKU sắp hết hoặc cần nhập thêm bằng dữ liệu nào? Hỏi sâu: chủ shop cần biết tồn vật lý, sẵn bán hay hàng đang chờ về để quyết định? | Nhu cầu cảnh báo/nguồn, không tự đặt ngưỡng nhập lại | PB-001, PB-005 | BO-001, BO-005 | ASM-B02, ASM-B04 |
| ELQ-WH-09 | Ngoại lệ | Nếu hàng khách trả đã về nhưng chưa kiểm hoặc có vết bẩn, bạn để ở đâu và báo tình trạng thế nào? Hỏi sâu: khi nào ai cho đưa lại sẵn bán và nếu không đạt thì lưu dấu ra sao? | Khu/tình trạng cách ly, kết quả kiểm, thẩm quyền và tác động đổi/hoàn | PB-001, PB-008 | BO-001, BO-008 | ASM-B01, ASM-B15 |
| ELQ-WH-10 | Xác minh | Muốn lần lại vì sao tồn một SKU thay đổi trong ngày, bạn có thể cung cấp những phiếu hoặc mốc nào? Hỏi sâu: thời điểm thực làm và thời điểm ghi có khác nhau không? | Lịch sử biến động/nguồn sự kiện, khoảng trống đối soát và KPI | PB-004, PB-009 | BO-004, BO-009 | ASM-bước 03 |
| ELQ-WH-11 | Ngoại lệ | Nếu phiếu hủy đến sau khi hàng đã soạn hoặc kiện đã bàn giao, bạn làm gì với lượng hàng đó? Hỏi sâu: ai xác minh hàng thực sự còn tại shop hoặc đã quay về trước khi cộng lại? | Phân biệt nhả giữ với nhập hàng trả, trình tự và nguồn xác nhận | PB-001, PB-008 | BO-001, BO-008 | ASM-B01, ASM-B15 |
| ELQ-WH-12 | Mở | Bước nào hiện khiến bạn phải ghi hai lần hoặc đi hỏi nhiều nhất? Hỏi sâu: thông tin tối thiểu nào giúp làm đúng mà không tăng việc giấy tờ? | Ưu tiên cải tiến kho và dữ liệu bắt buộc theo công việc | PB-003, PB-009 | BO-003, BO-009 | ASM-B15 |

## 5. Nhân viên xử lý đơn — SH-005 / REP-E05 / INT-005 Planned

Tập trung điều phối và cách xác nhận kết quả chưa rõ, không yêu cầu người dùng mô tả kỹ thuật API hoặc idempotency.

| ID | Loại | Câu hỏi chính và gợi ý hỏi sâu | Cần ghi nhận | PB | BO | ASM cần kiểm |
|---|---|---|---|---|---|---|
| ELQ-ORD-01 | Mở | Bạn kể lại một đơn online từ lúc nhận tới khi shop coi việc xử lý đã xong. Hỏi sâu: mỗi bước dùng nguồn nào và còn việc gì sau khi khách nhận hàng? | Vòng đời, điểm bàn giao và tiêu chí hoàn tất, không ép dùng trạng thái hệ thống tương lai | PB-003, PB-004 | BO-003, BO-004 | ASM-B15 |
| ELQ-ORD-02 | Mở | Bạn biết hôm nay cần xác nhận, bàn giao, gọi khách hay xử lý hàng hoàn cho đơn nào bằng cách nào? Hỏi sâu: khi chuyển ca, việc chờ ai được ghi ở đâu? | Danh sách công việc, ưu tiên và người chịu trách nhiệm hiện hành | PB-003, PB-004 | BO-003, BO-004 | ASM-B15 |
| ELQ-ORD-03 | Mở | Khi có thông tin khách thiếu hoặc khác giữa tin nhắn và phiếu, bạn xác minh và cập nhật thế nào? Hỏi sâu: trường hợp không liên hệ được thì ghi lý do gì và giữ việc bao lâu theo cách hiện tại? | Điều kiện xác nhận, sửa dữ liệu, thông tin lịch sử và việc chưa thành đơn | PB-002, PB-006 | BO-002, BO-006 | ASM-B07 |
| ELQ-ORD-04 | Xác minh | Bạn dựa bằng chứng nào để nói đơn đã bàn giao, đã giao khách, đã thu COD và tiền đã về shop? Hỏi sâu: ai cập nhật từng mốc và dùng tham chiếu gì để đối chiếu? | Ngữ nghĩa trạng thái, nguồn xác nhận, mốc và trách nhiệm | PB-004, PB-005 | BO-004, BO-005 | ASM-B09, ASM-bước 03 |
| ELQ-ORD-05 | Ngoại lệ | Nếu khách gửi ảnh báo đã trả tiền nhưng phía shop chưa có kết quả rõ, bạn làm gì trước khi xác nhận hoặc yêu cầu trả lại? Hỏi sâu: cần người/nguồn nào kiểm và thông báo khách ra sao? | Xử lý payment chưa rõ, bằng chứng cần kiểm, tránh xác nhận hoặc thu hai lần | PB-004, PB-009 | BO-004, BO-009 | ASM-B15 |
| ELQ-ORD-06 | Ngoại lệ | Khi khách xin hủy lúc kiện đang ở đơn vị giao hàng, bạn theo dõi yêu cầu đó tới đâu mới báo hoàn tất? Hỏi sâu: hủy không được hoặc hàng quay về thiếu món thì chuyển ai? | Trạng thái chờ, người quyết định, giao/hoàn và tác động kho/tiền | PB-004, PB-008 | BO-004, BO-008 | ASM-B15 |
| ELQ-ORD-07 | Xác minh | Bạn được sửa, hủy hoặc đề nghị hoàn những gì ở từng mốc đơn? Hỏi sâu: phần nào cần quản lý/owner duyệt và bạn nhìn thấy bằng chứng cho phép ở đâu? | Tập quyền ORD và trình tự duyệt, không mặc định mọi Sales Staff có cùng quyền | PB-009 | BO-009 | ASM-B15, ASM-B17 |
| ELQ-ORD-08 | Mở | Khi đối soát một kỳ có đơn giao, đơn hoàn và tiền hoàn, bạn ghép dữ liệu bằng mã nào? Hỏi sâu: chỗ nào thường phải kiểm thủ công và ai kết luận lệch? | Tham chiếu, nguồn số liệu, vai trò chuẩn bị/kiểm/quyết định | PB-004, PB-005 | BO-004, BO-005 | ASM-B09 |
| ELQ-ORD-09 | Ngoại lệ | Nếu khách đổi size nhưng size thay thế hết hoặc có chênh lệch giá, bạn đưa ra lựa chọn bằng căn cứ nào? Hỏi sâu: khi khách không đồng ý lựa chọn hiện có thì chuyển ai? | Điều kiện đổi, kho thay thế, giá và thẩm quyền ngoại lệ | PB-001, PB-008 | BO-001, BO-008 | ASM-B01, ASM-B15 |
| ELQ-ORD-10 | Xác minh | Một lần gửi lại thông tin hoặc nhận lặp thông báo giao/tiền được bạn nhận biết là cùng việc hay việc mới như thế nào? Hỏi sâu: có mã đối chiếu và bước kiểm nào trước thao tác tiếp? | Tham chiếu nghiệp vụ, thói quen retry và nguy cơ hiệu ứng lặp | PB-004, PB-009 | BO-004, BO-009 | ASM-B15 |
| ELQ-ORD-11 | Ngoại lệ | Nếu khách báo chưa nhận nhưng nguồn giao báo đã giao, bạn làm gì trước khi đổi trạng thái hoặc hứa hoàn tiền? Hỏi sâu: cần bằng chứng nào, ai theo dõi và ai quyết định? | Tranh lệch giao nhận, nguồn kiểm tra, trạng thái chưa rõ và quyền quyết định | PB-004, PB-008 | BO-004, BO-008 | ASM-B15 |
| ELQ-ORD-12 | Mở | Thông tin hoặc cảnh báo nào giúp bạn bớt bỏ sót việc chờ mà không phải xem quá nhiều màn hình? Hỏi sâu: trường hợp nào bạn không muốn hệ thống tự quyết định thay? | Ưu tiên hỗ trợ, giới hạn tự động và nhu cầu thao tác theo hàng đợi | PB-003, PB-004 | BO-003, BO-004 | ASM-B08, ASM-B15 |

## 6. Khách hàng — SH-006 / REP-CUS / INT-006 Planned

Hỏi bằng ngôn ngữ mua hàng, không dùng FR, SKU, RTM hay yêu cầu khách định nghĩa quy trình nội bộ. Người chưa gặp tình huống có thể trả lời chưa gặp; chuyển sang giả định có nhãn.

| ID | Loại | Câu hỏi chính và gợi ý hỏi sâu | Cần ghi nhận | PB | BO | ASM cần kiểm |
|---|---|---|---|---|---|---|
| ELQ-CUS-01 | Mở | Bạn nhớ một lần mua quần áo gần đây, bạn tìm món và chọn nơi mua như thế nào? Hỏi sâu: bạn mua tại quầy hay từ xa, bước nào làm bạn tiếp tục hoặc thôi mua? | Hành trình/kiểu mua và nhu cầu theo ngữ cảnh, không suy một người đại diện thị trường | PB-003 | BO-003 | ASM-B16 |
| ELQ-CUS-02 | Mở | Khi không thử trực tiếp, bạn dựa vào thông tin gì để chọn size và màu? Hỏi sâu: còn điều gì khiến bạn phải nhắn hỏi trước khi quyết định? | Dữ liệu size/hình ảnh/tư vấn cần có và điểm không chắc | PB-001, PB-002 | BO-001, BO-002 | — |
| ELQ-CUS-03 | Mở | Khi đặt mua, bạn đã phải cung cấp hoặc nhập lại thông tin gì? Hỏi sâu: bước nào khó hiểu hoặc có thông tin bạn không muốn cung cấp nếu không cần? | Field cần thiết theo khách, công sức nhập lại và kỳ vọng dữ liệu | PB-002, PB-003, PB-006 | BO-002, BO-003, BO-006 | — |
| ELQ-CUS-04 | Xác minh | Trước khi xác nhận mua, bạn cần nhìn thấy những khoản tiền và điều kiện nào để hiểu số phải trả? Hỏi sâu: giá hàng, giảm giá và phí giao thường được giải thích ở bước nào? | Cách hiểu tổng tiền, thời điểm công khai và điều kiện ưu đãi | PB-007 | BO-007 | — |
| ELQ-CUS-05 | Ngoại lệ | Giả sử shop đã nhận mua đúng size rồi báo hết hàng, bạn muốn được thông báo và có lựa chọn như thế nào? Hỏi sâu: điều gì khiến bạn chấp nhận chờ hoặc không mua nữa? | Mong muốn khi thiếu hàng, cách hỗ trợ, không tự gán xác suất mua lại | PB-001 | BO-001 | ASM-B13 |
| ELQ-CUS-06 | Ngoại lệ | Nếu bạn cần hủy hoặc đổi địa chỉ sau lúc shop báo đã gửi hàng, bạn cần biết điều gì trước? Hỏi sâu: bạn hiểu khác nhau thế nào giữa đã nhận yêu cầu và đã xử lý xong? | Kỳ vọng phản hồi/trạng thái, mức hiểu giới hạn sau bàn giao | PB-002, PB-004, PB-008 | BO-002, BO-004, BO-008 | — |
| ELQ-CUS-07 | Xác minh | Khi mua lại hoặc xem đơn cũ, bạn thường dùng thông tin gì để tìm và biết đúng đơn của mình? Hỏi sâu: nếu dùng số người thân, bạn muốn shop xác nhận thêm điều gì trước khi cung cấp lịch sử? | Kỳ vọng nhận diện và kiểm tra danh tính, không hỏi dữ liệu cá nhân cụ thể | PB-006, PB-009 | BO-006, BO-009 | — |
| ELQ-CUS-08 | Mở | Bạn thường muốn biết điều gì trong thời gian chờ nhận hàng, và thường kiểm ở đâu? Hỏi sâu: thông báo nào hữu ích, thông báo nào làm phiền hoặc vẫn khiến bạn phải hỏi lại? | Nhu cầu theo dõi/thông báo và ngôn ngữ trạng thái dễ hiểu | PB-003, PB-004 | BO-003, BO-004 | — |
| ELQ-CUS-09 | Ngoại lệ | Giả sử áo nhận không vừa nhưng size muốn đổi đã hết, bạn muốn shop giải thích và hỗ trợ theo những lựa chọn nào? Hỏi sâu: điều kiện/chênh lệch nào cần biết trước khi chọn? | Nhu cầu hậu mãi, độ rõ policy và đánh đổi, không tự hứa đổi/hoàn không điều kiện | PB-001, PB-008 | BO-001, BO-008 | — |
| ELQ-CUS-10 | Xác minh | Ở bước nào bạn cho rằng shop đã xác nhận đơn, và bạn mong nhận được thông tin gì làm căn cứ? Hỏi sâu: nếu chưa thấy xác nhận sau khi bấm, bạn kiểm bằng cách nào? | Cách hiểu xác nhận, hành vi chờ/kiểm lại và nguy cơ thao tác lặp; không coi hồi tưởng là đo thời gian | PB-003, PB-004 | BO-003, BO-004 | ASM-bước 03 |
| ELQ-CUS-11 | Ngoại lệ | Nếu màn hình báo chưa thành công nhưng bạn thấy thông báo trừ tiền, bạn sẽ làm gì? Hỏi sâu: shop cần hướng dẫn gì để bạn không trả thêm mà vẫn biết việc đang được kiểm tra? | Hành vi khi payment chưa rõ, thông tin hỗ trợ và kỳ vọng phản hồi, không thu thông tin thẻ thật | PB-004, PB-009 | BO-004, BO-009 | — |
| ELQ-CUS-12 | Mở | Trong những điều vừa nói, điều nào ảnh hưởng nhất đến việc bạn hoàn tất mua hàng? Hỏi sâu: nếu phải bớt một tiện ích để đặt nhanh và biết chắc đúng hàng/giá, bạn sẽ đánh đổi thế nào? | Ưu tiên theo giá trị và lý do, không dùng ý một khách làm MoSCoW cuối cùng | PB-001, PB-003, PB-007 | BO-001, BO-003, BO-007 | ASM-B16 |

## Điểm dừng và cách tiếp tục

Đây là bộ câu hỏi, không phải kết quả. Nhãn INT Planned ở các tiêu đề giữ lịch dự kiến lúc soạn bước 02.01. bước 02.02/03 đã tạo sáu bản ghi có câu trả lời mô phỏng ở thư mục interviews; trạng thái theo dõi trong Elicitation Plan/PROGRESS. Nội dung câu hỏi được giữ nguyên để truy xuất; không có người thật được phỏng vấn hoặc catalogue requirements baseline từ file này.

Nội dung chuẩn bị tuyển dụng thuộc Phase 16; bước 02.01 không tự triển khai thêm phần đó.
