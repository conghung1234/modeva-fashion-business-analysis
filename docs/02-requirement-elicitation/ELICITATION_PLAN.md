# MODEVA — Requirement Elicitation Plan

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-001 |
| Version / ngày | 0.6 / 2026-12-19 |
| Phần | bước 02.01 |
| Trạng thái | Kế hoạch mô phỏng, chưa phỏng vấn/quan sát/khảo sát hoặc liên hệ người thật |
| Revision | 0.1: kế hoạch đầy đủ; 0.2: tạm thu gọn; 0.3: khôi phục; 0.4: tracking bước 02.03; 0.5: bước 02.04; 0.6: bước 02.05, không đổi lịch gốc |

## Mục đích và ranh giới

Chuyển các vấn đề/giả định Phase 1 thành thông tin có thể kiểm tra để đặc tả nghiệp vụ. Cần biết công việc đang diễn ra thế nào, dữ liệu nào đủ tin, ai quyết định, những ngoại lệ nào thường bị bỏ sót và tại sao thay đổi có giá trị. Không bắt đầu bằng danh sách tính năng để người trả lời gật đầu.

Đầu vào là [Problem Statement](../01-project-initiation/PROBLEM_STATEMENT.md), [Objectives](../01-project-initiation/BUSINESS_OBJECTIVES.md), [Scope](../01-project-initiation/PROJECT_SCOPE.md), [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md), Analysis/Power-Interest/RACI và [Assumptions](../../ASSUMPTIONS.md). [Review Phase 1](../project-control/REVIEW_P01_03.md) xác nhận hồ sơ khởi tạo có đủ nội dung, không xác nhận các giả định đã đúng ngoài đời.

**bước 02.01 chỉ tạo kế hoạch này và bộ câu hỏi.** Toàn bộ cuộc phỏng vấn, biên bản, survey, observation/workshop, catalogue và kết quả nêu bên dưới đều là công việc **Planned ở các phần sau**. Không có transcript, câu trả lời, quyết định stakeholder hoặc requirement thu thập được trong phần này. Trong portfolio, nội dung về sau phải ghi Simulated Interview/Survey/Workshop; phỏng vấn mô phỏng không làm giả định thành bằng chứng thị trường thật.

## Mục tiêu khai thác

| ID | Điều cần làm rõ | Liên kết | Dấu hiệu đủ thông tin ở các lượt sau |
|---|---|---|---|
| EL-OBJ-01 | Cách nhận biết đúng mẫu–màu–size và thời điểm hứa/giữ/trừ/nhả hàng | PB-001; BO-001; ASM-B01, ASM-B02, ASM-B06 | Mô tả được một giao dịch quầy, một giao dịch tin nhắn và khi cả hai cùng cần SKU cuối; có điều kiện/actor/nguồn tồn |
| EL-OBJ-02 | Luồng tiếp nhận, nhập/sửa dữ liệu và nhận diện khách | PB-002, PB-003, PB-006; BO-002, BO-003, BO-006; ASM-B07, ASM-B08 | Biết bước nào tốn công, trường hay sai, trường được sửa theo trạng thái, cách ghi cả yêu cầu chưa tạo đơn |
| EL-OBJ-03 | Điểm bàn giao và ngữ nghĩa đơn–giao–thanh toán–đối soát | PB-004, PB-005; BO-004, BO-005; ASM-B09 | Phân biệt giao xong/khách trả COD/shop nhận tiền; xác định chứng từ, thời điểm sự kiện và xử lý lệch |
| EL-OBJ-04 | Điều kiện voucher và xử lý hủy/đổi/trả/hoàn trong ngoại lệ | PB-007, PB-008; BO-007, BO-008 | Có giới hạn, người quyết định, điều kiện không áp dụng, tác động tiền/kho và cách thông báo; chưa ép policy một voucher hoặc số ngày đổi |
| EL-OBJ-05 | Quyền, kiêm nhiệm, người thay và tính khả thi vận hành | PB-009; BO-009; ASM-B03, ASM-B15, ASM-B17 | Biết ai đề nghị/duyệt/thực hiện/rà, lúc thiếu người thì làm gì; không giả hai account là hai reviewer |
| EL-OBJ-06 | Kiểm tra cơ sở ưu tiên và cách đo giá trị | PB-003, PB-005; BO-003, BO-005; ASM-B04, ASM-B05, ASM-B10, ASM-B11, ASM-B12, ASM-B13, ASM-bước 03 | Có nguồn cần thu cho volume/tiền hàng/cost/thời gian, mức thiếu dữ liệu và trade-off; không hỏi dẫn để xác nhận con số mẫu |

Các mục tiêu EL chỉ quản lý hoạt động elicitation, không thay BO và chưa phải BR/FR.

## Người tham gia đề xuất và tránh lệch góc nhìn

| Phiên dự kiến | SH / đại diện mô phỏng | Phạm vi hỏi | Cách giảm lệch và đối chiếu |
|---|---|---|---|
| INT-001 (Planned) | SH-001 / REP-OWN — chủ shop | Giá trị, phương án, policy, giới hạn đầu tư và quyền quyết định | Không coi ý owner là trải nghiệm khách/nhân viên; đối chiếu quản lý và ví dụ giao dịch |
| INT-002 (Planned) | SH-002 / REP-E01 — quản lý | Ca làm, chờ duyệt, bàn giao, đối soát, đo KPI | Tách cách mong muốn với cách thật sự làm; đối chiếu bán hàng/kho/xử lý đơn |
| INT-003 (Planned) | SH-003 / REP-E02 — bán hàng; REP-E03 bổ sung góc ca khác | Tư vấn/quầy, tìm hàng, giỏ/giá, lỗi nhập và phản hồi | Một transcript chính của vai trò, ghi rõ phần bổ sung của E03 nếu có; không dựng thêm headcount hoặc chỉ lấy người giỏi nhất |
| INT-004 (Planned) | SH-004 / REP-E04 — kho | Nhận hàng, kiểm kê, giữ/soạn, chênh lệch và hàng trả | Đi từ một SKU/chứng từ tới chuỗi biến động, không chỉ hỏi tổng tồn |
| INT-005 (Planned) | SH-005 / REP-E05 — xử lý đơn | Xác nhận, sửa/hủy, giao/hoàn, tiền và thông báo khách | Xem cả ca đơn không thành công; không coi màn hình “đã giao” là tiền đã về |
| INT-006 (Planned) | SH-006 / REP-CUS — khách đại diện kịch bản | Hành vi mua từ xa/quầy, size, giá, trạng thái và đổi/trả | Một đại diện không bao quát thị trường; ghi kiểu mua và trải nghiệm chưa có, không ép bịa chuyện đã gặp |

Giữ owner + năm nhân viên: một quản lý, hai bán hàng, một kho, một xử lý đơn. Chín SH vẫn được theo dõi: SH-007 carrier và SH-008 payment được tham khảo qua dữ liệu/tài liệu/mock khi thiết kế; chưa gọi/đặt lịch với vendor thật. SH-009 do owner kiêm đầu mối tài khoản, khai thác phần quản trị ở câu hỏi owner/quản lý rồi chuyển kỹ thuật thẩm định khi cần. Supplier là đầu mối có thể cần bổ sung ở bước nhập hàng, chưa tạo nhà cung cấp thật hoặc phỏng vấn thứ bảy giả.

## Phương pháp và nguồn thông tin

| Phương pháp | Dùng khi nào / thông tin cần lấy | Nguồn dự kiến và trạng thái | Giới hạn |
|---|---|---|---|
| Document analysis | Trước mỗi phiên: đọc PB/BO/ASM, soi chỗ chưa có căn cứ; sau phiên đối chiếu policy/biểu mẫu | Phase 1 có thật dưới dạng tài liệu mô phỏng; sổ/policy doanh nghiệp thật chưa có | Nhiều file cùng lặp một ASM không tạo nhiều nguồn độc lập |
| Semi-structured interview | Sáu vai trò, từ case gần nhất tới quy tắc và ngoại lệ | Bộ câu hỏi thuộc bước 02.01; transcript sẽ tạo bước 02.02/03, Planned | Chủ động hỏi tiếp nhưng giữ câu hỏi gốc/ID; không suy “có thể” thành yêu cầu bắt buộc |
| Observation / walkthrough | Tiếp nhận quầy/tin nhắn, tìm SKU, nhận/soạn/kiểm hàng và chốt báo cáo | Phiếu thao tác/dữ liệu mẫu sẽ chuẩn bị cho bước 02.04; chưa quan sát thật | Tách thao tác chủ động, chờ, đóng gói và ngoại lệ; không gọi đóng vai là time study thật |
| Survey | Bổ sung mức độ rõ size/giá/trạng thái và ưu tiên trải nghiệm khách | Questionnaire và sample mô phỏng ở bước 02.04, chưa có cỡ mẫu hoặc kết quả | Không dùng nhóm quen biết/fixture để ước lượng tỷ lệ toàn thị trường |
| Workshop / scenario review | Sau khi đã có quan điểm khác nhau: rà năm xung đột, state/decision và phạm vi | Phiên mô phỏng/biên bản sẽ làm ở bước 02.03/04; chưa diễn ra | Phải ghi phương án/ý kiến còn khác, không biến im lặng thành đồng ý |
| Triangulation | So lời kể với dòng dữ liệu/chứng từ và vai trò khác | Danh mục nguồn bên dưới, thu ở lượt tương ứng | Ở mô phỏng chỉ chứng minh nhất quán nội bộ; không xác nhận nghiệp vụ thật |

### Danh mục nguồn cần thu, chưa có dữ liệu thật

| Source ID | Hiện vật cần có | Đầu mối dự kiến | Trạng thái / cách bảo vệ nguồn |
|---|---|---|---|
| ELSRC-001 | Bộ Phase 1, prompt và quyết định phạm vi | BA/portfolio | Available — tài liệu mô phỏng đã có, giữ version; nguồn khởi tạo, không phải phỏng vấn |
| ELSRC-002 | Sổ tiếp nhận quầy/tin nhắn, gồm yêu cầu không thành đơn, phiếu sửa/hủy | SH-002, SH-003, SH-005 | Planned — nếu thật chỉ nhận bản đã che dữ liệu; portfolio tạo mẫu có nhãn ở phần được giao |
| ELSRC-003 | Catalogue size/màu/SKU, kiểm kê/nhập/giữ/soạn, kiểm nhận hàng trả | SH-004, SH-002 | Planned — cần dòng hàng và lý do chênh lệch; chưa có catalogue được khảo sát |
| ELSRC-004 | Policy giá/voucher, đổi/trả, ủy quyền và lịch phân công | SH-001, SH-002 | Planned — ghi bản đang dùng và ngày áp dụng nếu có; chưa có chữ ký hoặc policy chốt |
| ELSRC-005 | Đơn giao/hoàn, tham chiếu COD/payment/refund và bảng đối soát | SH-005, SH-002 | Planned — không lấy token/thông tin thẻ/tài khoản thật; dùng mock trong dự án |
| ELSRC-006 | Báo cáo tháng, công thức, thời gian công, mẫu quan sát, chi phí quy đổi | SH-002, SH-001 | Planned — phân biệt tiền hàng/yêu cầu, doanh thu, biên đóng góp và tiền về; không xin sổ kế toán thật trong lượt này |
| ELSRC-007 | Trải nghiệm và nhu cầu khách theo kiểu mua | SH-006 | Planned — không thu tên/số điện thoại thật vào repo public; kết quả sau có nhãn mô phỏng |
| ELSRC-008 | Tài liệu tham khảo đối tác và hợp đồng dữ liệu mock | SH-007, SH-008, SH-009 qua BA/TECH | Planned cho rà chi tiết; Overview có nguồn công khai về khái niệm; không có hợp đồng/đối tác đã xác nhận |

## Trình tự và thời lượng mô phỏng

Không có lịch hẹn, ngày phỏng vấn thật hoặc lời mời nào được gửi. S là **slot công việc tương đối**, không phải S0/T0 của Timeline/KPI. Nhịp đề xuất bước 01.02 được chi tiết hóa: 12 câu sâu có thể cần 45–60 phút, tách hai đợt 20–30 phút cho vai trò nội bộ nếu bận. Không bắt đọc toàn bộ câu hỏi với tốc độ cố định hoặc giả đã hỏi đủ khi mới hỏi vài câu.

| Slot | Hoạt động dự kiến | Thời lượng dự trù | Phụ thuộc / phần thực hiện | Đầu ra mong đợi, hiện Planned |
|---|---|---|---|---|
| S-00 | Rà nguồn/giả định, chuẩn bị bộ câu hỏi | 60–90 phút | bước 02.01, sau Phase 1 | Plan và question bank, không transcript |
| S-01 | Chủ shop — INT-001 | 45–60 phút | Sau S-00; bước 02.02 | Nguồn mong đợi/giá trị/policy, câu hỏi còn thiếu |
| S-02 | Quản lý — INT-002 | 45–60 phút | Sau S-01; bước 02.02 | Luồng/ca, đo lường và quyền vận hành |
| S-03 | Bán hàng — INT-003 | 45–60 phút, có thể hai đợt | Sau S-02; bước 02.02 | Ví dụ quầy/tin nhắn và lỗi thực thi; E03 góp ý cùng vai trò |
| S-04 | Kho — INT-004 | 45–60 phút | Sau S-03; bước 02.03 | Chuỗi SKU, tồn/giữ/kiểm nhận và ngoại lệ |
| S-05 | Xử lý đơn — INT-005 | 45–60 phút | Sau S-04; bước 02.03 | Trạng thái, vận chuyển, hủy/hoàn/đối soát |
| S-06 | Khách — INT-006 | 30–45 phút hoặc chia phiên | Sau S-05; bước 02.03 | Hành trình/cách hiểu policy, chỗ không đủ thông tin |
| S-07 | Rà mâu thuẫn và điều chưa chắc theo vai trò | 60–90 phút | bước 02.03, khi đã có transcript liên quan | Năm conflict có phương án/đề xuất, biên bản theo phần |
| S-08 | Survey/observation/workshop bổ sung | Ước lượng riêng theo mẫu, không đặt số người thật ở đây | bước 02.04 | Bộ khảo sát mô phỏng, notes/pain point analysis |
| S-09 | Hợp nhất, phân loại và ưu tiên yêu cầu | Ước lượng theo catalogue phát sinh | bước 02.05 | Catalogue có nguồn, MoSCoW và câu hỏi mở |

S-00 chỉ là dự trù chuẩn bị, không phải đo actual của cả lượt chat. Tổng sáu phỏng vấn S-01…06 là **255–345 phút**, chưa gồm ghi chép, tổng hợp, xác minh bổ sung và các slot khác; không dùng tổng đó thay WBS Phase 2 (40–64 giờ quy đổi). Thứ tự giúp kiểm tra chéo, không xem ý chủ shop là đáp án đúng phải ép các vai trò khác lặp lại.

## Cách điều phối một cuộc phỏng vấn ở lượt sau

1. Nêu mục đích, nhãn mô phỏng và vai trò; nếu thật phải thống nhất cách ghi chép/ghi âm trước khi ghi. Không yêu cầu thông tin cá nhân/secret không cần thiết.
2. Hỏi một trường hợp cụ thể, thời điểm, actor, bước và hiện vật; nếu người trả lời chưa gặp thì ghi chưa gặp và chuyển sang scenario giả định có nhãn.
3. Khai thác cách đang làm trước, rồi mới hỏi cách muốn làm. Không đọc 400 yêu cầu/4% lỗi/48 triệu như số đã được chứng minh để người trả lời xác nhận.
4. Hỏi tiếp bằng “điều gì xảy ra sau đó”, “dựa vào đâu”, “ai có quyền”, “nếu không có người đó”, “có trường hợp khác không”; tránh hỏi “hệ thống tự động làm vậy có tốt hơn không”.
5. Tóm tắt bằng lời trung lập, tách nhu cầu, giải pháp đề xuất, ràng buộc và phán đoán; mời nêu chỗ sai/thiếu. Chưa đủ căn cứ thì giữ Open/Needs clarification ở lượt sau.
6. Nếu hết thời gian, ghi câu hỏi chưa hỏi/chưa sâu và hẹn slot bổ sung dự kiến trong kế hoạch; không tự tạo câu trả lời để lấp trống.

## Ghi nhận nguồn và vòng đời yêu cầu dự kiến

Đây là **quy tắc ghi nhận**, chưa có một bản ghi yêu cầu điền sẵn. Ở phần sau, mỗi ý được ghi nguồn cụ thể theo chuỗi: `ELQ-<vai trò>-<số>` → `INT-xxx` + đoạn/câu trả lời → nhu cầu/candidate → Requirement ID sau phân loại → BO/PB/ASM liên quan. ID câu hỏi không phải ID yêu cầu; một câu có thể không tạo requirement hoặc tạo nhiều ý cần tách.

Khi thu được ý mới, ghi nội dung gốc hoặc diễn giải có nhãn; nguồn phiên/đoạn, stakeholder/đại diện, thời điểm/phiên bản, loại dữ liệu (mô phỏng/thật), điều kiện/ngoại lệ và chứng cứ. Không biến suy luận của BA thành lời stakeholder. Gắn nhãn ý kiến chưa kiểm chứng, phương án giải pháp hoặc câu hỏi mở riêng; tránh cùng một ý bị nhân bản thành nhiều FR chỉ vì nhiều người nhắc.

Catalogue bước 02.05 phải có Requirement ID, Name, Description, Source, Stakeholder, Business Value, Priority, Status, Related Business Objective, Dependencies; phân loại BR/SHR/FR/NFR/TR, MoSCoW theo giá trị/ảnh hưởng/phụ thuộc. Không gán Must Have chỉ vì owner nói “quan trọng” mà chưa làm rõ hệ quả nếu thiếu. Candidate chỉ thành baseline khi rõ, không trùng, kiểm tra được, nguồn đủ và mâu thuẫn đã xử lý hoặc công bố.

## Kiểm tra chéo và xử lý thông tin trái chiều

| Chủ đề | So ít nhất hai góc nhìn/nguồn | Điều chưa đủ thì làm gì |
|---|---|---|
| SKU cuối / thời điểm hứa hàng | Bán hàng + kho + luồng xử lý đơn, ELSRC-002/003 | Ghi rõ khác biệt giữa lượng vật lý/sẵn bán/đã giữ, chưa kết luận ai sai |
| Sửa đơn / thay ca / quyền duyệt | Nhân viên + quản lý + owner, ELSRC-004 và RACI đề xuất | Không coi RACI mô phỏng là policy có sẵn; ghi việc nào chưa có người duyệt hợp lệ |
| COD / giao hàng / refund | ORD + quản lý + tham chiếu ELSRC-005 | Không suy đã giao = đã nhận tiền; tham khảo mock không chứng minh production |
| Voucher cộng dồn / đổi size hết hàng | Owner/quản lý + bán hàng/kho + khách | Tách mong muốn/thực thi/khả năng chịu chi; phase sau ghi đủ phương án và trade-off |
| Volume / lỗi / phút công / báo cáo | Sổ request + ví dụ sửa/hủy + quan sát + báo cáo | Mẫu số thiếu hoặc chỉ nhớ ước chừng thì giữ assumption, không gọi actual; nêu nguồn cần bổ sung |

Không giải quyết đủ năm xung đột trong bước 02.01. Khi thực hiện sau, ghi quan điểm, điều kiện mâu thuẫn, phương án, ưu/nhược, ảnh hưởng BO, người có thẩm quyền theo mô phỏng và lý do đề xuất. Nếu không đủ thông tin, giữ Open Questions thay vì tạo sign-off.

## Tiêu chí hoàn thành bước 02.01

Plan có mục tiêu, vai trò, phương pháp, nguồn, lịch mô phỏng và quy tắc ghi/kiểm nguồn. Question bank có 12 câu chính/vai trò × sáu vai trò = 72 câu, phân biệt Mở/Xác minh/Ngoại lệ; mỗi câu gắn SH/PB/BO và dữ liệu cần thu, ASM khi có liên quan. Câu hỏi đào sâu là gợi ý trong cùng câu chính, không tính thêm để đạt số lượng.

Kiểm ID không trùng, link đúng, đủ coverage và không có câu trả lời/transcript/biên bản giả. Việc review kế hoạch/câu hỏi chỉ xác nhận đầu ra bước 02.01, không đánh dấu đã hoàn thành sáu phỏng vấn hoặc cả Phase 2. Commit/push nhóm hoàn thành theo quyền người dùng đã cấp; kết thúc phần rồi chờ yêu cầu bước 02.02.

## Cập nhật phạm vi công bố

Chủ dự án đã yêu cầu trở lại cách công bố đầy đủ theo prompt ban đầu. Bộ [câu hỏi](INTERVIEW_QUESTIONS.md), bản ghi mô phỏng và biên bản liên quan được đưa vào repository sau kiểm tra. Nội dung mô phỏng không phải dữ liệu người thật hoặc sign-off. Tiến độ actual từng phần theo PROGRESS.md, không suy từ lịch Planned bên trên.

## Theo dõi kế hoạch sau bước 02.03

Bảng slot/INT Planned ở trên là kế hoạch lúc lập bước 02.01, không phải lịch cuộc gặp thật. Đến bước 02.03 đã soạn sáu bản ghi mô phỏng và ba biên bản theo phần được giao; không gọi đây là hoạt động với người thật hoặc đo actual thời lượng.

| Nguồn | Hoàn thành đầu ra mô phỏng | Phần soạn |
|---|---|---|
| INT-001/002/003 | [Chủ shop](interviews/INT-001.md), [quản lý](interviews/INT-002.md), [bán hàng](interviews/INT-003.md) | bước 02.02 |
| INT-004/005/006 | [Kho](interviews/INT-004.md), [xử lý đơn](interviews/INT-005.md), [khách](interviews/INT-006.md) | bước 02.03 |
| MTG-001/002/003 | [Biên bản 1](meetings/MTG-001.md), [2](meetings/MTG-002.md), [3](meetings/MTG-003.md) | bước 02.02/03 |
| Năm xung đột | [Phân tích và khuyến nghị CFX](REQUIREMENT_CONFLICT_RESOLUTION.md) | bước 02.03 |

Ở snapshot kết thúc bước 02.03, survey/observation/workshop bước 02.04 và catalogue bước 02.05 chưa thực hiện. Các OQ/candidate giữ trạng thái cụ thể trong sổ nguồn, không coi hoàn thành transcript là đã baseline yêu cầu hoặc đạt BO.

## Theo dõi kế hoạch sau bước 02.04

Slot S-08 đã đủ **đầu ra mô phỏng**, không phải đã tổ chức khảo sát/quan sát/workshop với người thật. [Review bước 02.04](../project-control/REVIEW_P02_04.md) kiểm sáu đầu ra và coverage lũy kế Phase 2.

| Nguồn | Đầu ra đã có | Giới hạn / bước tiếp |
|---|---|---|
| SURVEY-001 | [Questionnaire](SURVEY_QUESTIONNAIRE.md), [CSV](survey-data.csv), [Results](SURVEY_RESULTS.md), [JSON](survey-summary.json) | 80 dòng tổng hợp/72 đủ điều kiện, quota 24 mỗi kênh, seed 20261219; không xác nhận KPI |
| OBS-001…007 | [Observation Notes](OBSERVATION_NOTES.md) | Walkthrough giấy, gồm phản ví dụ; chưa time study hoặc test sản phẩm |
| WKS-001…003 | [Workshop Notes](WORKSHOP_NOTES.md) | Role-play, 6 WSD Proposed/5 ACT-W Planned; không sign-off |
| PP-001…009 | [Pain Point Analysis](PAIN_POINT_ANALYSIS.md) | Nối PB/BO/nguồn/candidate/OQ; chưa MoSCoW |

ELSRC trong kế hoạch là nhóm hiện vật cần thu/kiểm khi áp dụng thật, không được tự đổi thành đã thu chỉ vì đã tạo fixture. Nhất là ELSRC-006: minh họa 155 giây công không thay baseline đo. S-09/catalogue bước 02.05 chưa thực hiện; 21 CND vẫn Draft/Unprioritized, 20 OQ còn 7 Partially clarified — Proposed và 13 Open. Phase 2 chưa đóng.

## Theo dõi kế hoạch sau bước 02.05

S-09 hoàn thành **đầu ra hợp nhất/phân loại/ưu tiên mô phỏng**: [Catalogue](REQUIREMENTS_CATALOGUE.md), [CSV chuẩn](requirements-catalogue.csv), [MoSCoW](MOSCOW_PRIORITIZATION.md) và [OQ](OPEN_QUESTIONS_LOG.md). Có 80 yêu cầu cấp catalogue (10 BR/9 SHR/41 FR/15 NFR/5 TR), 21 Proposed/59 Needs clarification, truy xuất 21 CND và đủ BO-001…009. Parent, dependencies, source và OQ tách riêng; không coi candidate hoặc câu hỏi là requirement mới.

MoSCoW đề xuất core 68 Must/9 Should/1 Could/2 Won't core là số dòng nhiều tầng, không phải effort/capacity đã duyệt; wishlist/review/stacking đầy đủ vẫn giữ theo phạm vi. Hiện 24 OQ (8 Partially clarified — Proposed, 16 Open, 0 Closed); OQ-016 rõ thêm một phần, chưa chốt core fit 400 giờ. Các snapshot bước 02.03/04 bên trên không thay thế trạng thái hiện tại.

[Review bước 02.05](../project-control/REVIEW_P02_05.md) đối chiếu đủ 12 loại hồ sơ Phase 2, ghi lỗi xuất đã sửa và giới hạn. Hoàn thành hồ sơ/review nội bộ không là đã thu nguồn thật, sign-off, đạt BO hoặc qua gate Phase 8; còn đặc tả/thiết kế/validation đúng lượt. Chưa thực hiện bước 03.01. Toàn bộ câu hỏi/transcript/biên bản vẫn công bố đầy đủ theo chỉ dẫn hiện hành.
