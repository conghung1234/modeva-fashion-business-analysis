# Rà soát bước 03.05 — Đổi trả/hoàn tiền, nhập kho và sản phẩm

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-013 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phạm vi | PROC-010/011/012, mỗi quy trình AS-IS/TO-BE, mô tả/preview/evidence và handoff |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ; kiểm XSD/checker/Modeler trong Chrome và xem hình |
| Trạng thái | Đủ đầu ra/review nội bộ bước 03.05; chưa toàn Phase3 hoặc gate code |

## Đầu vào và phạm vi

Đầu phiên main sạch, local/remote cùng `0192f95a91f111f5403b2d088a11520ce484000c`. Đọc prompt13/bước 03.05, trạng thái/kế hoạch/giả định, Scope/BO/catalogue/OQ, nguồn INT/OBS/CFX, overview và handoff các phần đã có. bước 03.04 đủ đầu ra; không có blocker tài liệu để thực hiện phần này. Không tìm thấy AGENTS.md qua kiểm workspace/tổ tiên. User cho phép giữ đầy đủ nội dung theo prompt và commit/push từng nhóm đã kiểm, DEC-027/055 hiện hành.

**Toàn bộ nguồn nghiệp vụ, actor và fixture là mô phỏng phục vụ học tập; TO-BE Proposed.** Không nhân viên/khách hàng thật, quyền ảnh thương hiệu đã xác nhận, giao hàng/thu/hoàn tiền thật, sign-off hoặc phần mềm đã chạy. PR gợi ý là alias1:1 của PROC canonical theo DEC-043. Shop vẫn một cửa hàng/khu chứa, chủ+5 nhân viên; owner/Admin cùng một người. Chưa chốt policy/TTL/quyền/fees/SLA hoặc bất kỳ OQ chỉ nhờ sơ đồ.

## Đầu ra và coverage

| Quy trình | Mô tả | AS-IS XML / xem | TO-BE XML / xem | Node / sequence / message |
|---|---|---|---|---|
| PROC-010 đổi trả/hoàn | [DOC-PROC-016](../03-business-process-analysis/processes/PROC-010.md),15 scenario | [BPMN](../../diagrams/bpmn/PROC-010/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-010/as-is.svg), [PNG](../../diagrams/bpmn/PROC-010/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-010/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-010/to-be.svg), [PNG](../../diagrams/bpmn/PROC-010/to-be.png) | Cả hai37/36/4 |
| PROC-011 nhập/kiểm nhận | [DOC-PROC-017](../03-business-process-analysis/processes/PROC-011.md),12 scenario | [BPMN](../../diagrams/bpmn/PROC-011/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-011/as-is.svg), [PNG](../../diagrams/bpmn/PROC-011/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-011/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-011/to-be.svg), [PNG](../../diagrams/bpmn/PROC-011/to-be.png) | Cả hai19/18/2 |
| PROC-012 sản phẩm | [DOC-PROC-018](../03-business-process-analysis/processes/PROC-012.md),12 scenario | [BPMN](../../diagrams/bpmn/PROC-012/as-is.bpmn), [SVG](../../diagrams/bpmn/PROC-012/as-is.svg), [PNG](../../diagrams/bpmn/PROC-012/as-is.png) | [BPMN](../../diagrams/bpmn/PROC-012/to-be.bpmn), [SVG](../../diagrams/bpmn/PROC-012/to-be.svg), [PNG](../../diagrams/bpmn/PROC-012/to-be.png) | Cả hai23/22/2 |

Đủ6 XML/BPMNDI,6 SVG+6 PNG,3 evidence và3 mô tả. Mỗi mô tả có14 nhóm: Process ID, mục tiêu, actor, trigger, input, output, preconditions, main/alternative/exception flow, postconditions, business rules, pain points, improvements; thêm source/BO/requirement/OQ và scenario ID duy nhất.39 tình huống kỳ vọng được rà; không phải39 TC sản phẩm Passed.

Pool ngoài black-box, shop một lane tổng hợp có trách nhiệm cụ thể trên task; không giả tách thành nhiều nhân viên/hệ thống độc lập. PROC-010 có thêm pool nguồn tiền mock. Message flow participant-level tóm tắt dữ liệu qua pool, không chuyển vật lý hoặc đồng bộ triển khai. AS-IS dùng manualTask/phiếu/trao đổi, TO-BE userTask và serviceTask cho ghi nhận ứng dụng nơi phù hợp. Số node/đường tương tự giữa hai biến thể không là chứng minh AS-IS đã có kiểm soát tự động; khác biệt nằm ở nguồn thủ công, việc rời và ranh giới kiểm tại lúc ghi của TO-BE. Mọi process `isExecutable=false`, điều kiện văn bản chưa là code.

## Kiểm chéo nghiệp vụ và fixture

| Chủ đề | Kết quả rà / ranh giới còn mở |
|---|---|
| Đổi size hết | L A0 không được hứa/âm. Hỏi chờ có nguồn, món khác/chênh lệch hoặc đề nghị hoàn đủ điều kiện với consent; chưa chọn giữ việc. L cuối phải dành tại điểm chung004/007 trước hứa; TTL chưa chốt |
| Hàng lỗi / chưa nhận | Carrier báo quay về không chứng minh nhận. Hàng nhận2 đạt1/lỗi1 chỉ phần đạt1 đủ căn cứ vào Q; H1 không bán. Hàng lỗi vẫn có thể đủ điều kiện hoàn theo policy, không ép mọi hàng phải bán lại mới xét hoàn |
| Hoàn một phần / bất định | 450.000 thu−100.000 đã hoàn−150.000 nghĩa vụ đang xử lý=200.000 còn có thể xét mới. Hai yêu cầu150.000 không cùng được nhận vượt200.000; kiểm trần/quyền nhất quán tại lúc nhận thực hiện. Nguồn thành công/ghi nội bộ chưa rõ tra cùng ý định, không hoàn lại |
| COD / tiền muộn | COD xác minh chưa thu không có khoản để hoàn; nguồn chưa rõ không tự coi0. Thu muộn vẫn giữ lịch sử/nghĩa vụ, không auto-refund/phục hồi đơn hoặc giành SKU của đơn khác. Hủy trước giao có nguồn xác minh chưa xuất: nhận/kiểm ghi không áp dụng có căn cứ, không yêu cầu nhận một món chưa giao hoặc tạo hàng trả giả |
| Kiểm nhận | Dự kiến10, nhận9=8 đạt+1 lỗi, thiếu1: Q/A8,H1,I1 nếu đủ quyền ghi. Retry giữ nguyên. Đợt mới nhận nốt1 đạt: Q/A9,H1,I0; tranh lệch lỗi1 còn riêng, không tự tạo incoming bù |
| Nhận / kiểm tiếp | H2→kiểm1 đạt/1 chờ cho Q1/H1. Cùng tác động không tăng tiếp; tác động kiểm mới hợp lệ có nguồn riêng không bị chặn vì phiếu nhận đã tồn tại. Case010/phiếu011 dùng nguồn chung, không nhập lần nữa |
| Mã trùng / lifecycle | Chỉ3 tổ hợp thực trong fixture, không sinh tổ hợp không bán. Mã trùng/chưa rõ normalization phải giữ kiểm; kiểm unique lúc lưu, không chỉ lúc đọc. Form sản phẩm không sửa tồn; ngừng bán giữ đơn/R/hậu mãi/ledger |
| Giá / nội dung | Giá450.000→470.000 không đè snapshot đơn450.000. Size M96cm của mẫuA không đồng nghĩa M100cm của mẫuB; số giả định. Ảnh/size guide có nguồn/quyền đúng mẫu. Ngừng ẩn nội dung vi phạm không bị ép có ảnh mới trước mới được ẩn |
| Quyền / trạng thái / full scope | Owner và Admin không reviewer độc lập. End chờ kết thúc lượt, không case xong; Returned khác hàng sẵn bán/đã hoàn. Giữ8 trạng thái đơn. FR-021 sau core và FR-033/034/038 full scope vẫn giữ; notification FR-039 conditional, không workflow giả |

Q/R/A/H/I là ký hiệu minh họa kế thừa007, chưa schema. Nhả trước xuất khác xuất và nhận lại; các fixture là ca riêng/lịch sử thay thế, không ghép một chiếc vừa nhả vừa xuất. Không chốt thời hạn đổi/hoàn, công thức phí/phân bổ/rounding, mức thừa được nhận, normalization/alias hay quyền moderation. Các điểm cần đặc tả giữ OQ-001/003/004/006/007/010/013/017/019/024 như nguồn, không thêm hoặc đóng OQ.

## Kiểm tra đã thực hiện

| Kiểm | Kết quả thật / giới hạn |
|---|---|
| Schema6 XML mới | **Passed** từng cặp bằng PowerShell/System.Xml.Schema với bộ XSD BPMN cache có provenance. Cặp011/012 tái chạy sau sửa task type |
| Modeler và evidence | **Passed** import/edit nhãn/save/reimport/undo/move/undo/roundtrip,0 warning/giữ ID; evidence SHA khớp XML. Đã chạy `bpmn_editor_qa.cjs --check` toàn24 file sau khi đủ ba cặp, không ghi lại source |
| Cấu trúc / BPMNDI | **Passed** checker toàn24 file: ID/ref/incoming/outgoing, reachability, XOR/default/condition, message khác pool, lane membership/bounds, DI coverage/đường orthogonal không xuyên node khác; SVG/PNG và evidence còn khớp |
| Xem hình / nguồn ảnh | Mở đủ6 PNG, rà nhãn/route/đầu-cuối và mở lại hình sau sửa. Dời nhãn Choice010 khỏi đường default; sửa PostHold011 thành userTask do kho/QL tra, tái export/kiểm. PNG từ Chrome render SVG của Modeler, không screenshot ứng dụng; file ảnh verify được |
| Sáu negative guard | **Passed** trong bộ nhớ, checker từ chối đúng: target flow không có, message cùng pool, thiếu DI shape, thiếu XOR default, lane membership lặp, evidence SHA cũ. Rải trên010/011/012; không sửa file chuẩn. Đây là kiểm checker, không attack/security/product test |
| Coverage / số học | **Passed** đủ14 nhóm trường,15+12+12 scenario duy nhất, ID requirement có trong CSV,6 XML/12 preview/3 evidence; tính độc lập trần hoàn/2 đề nghị tranh trần,8+1=9/thiếu1/đợt sau, H→Q và giá lịch sử |
| Nguồn nền | **Passed** so với0192f95: ASSUMPTIONS, Phase1/Phase2/master prompt và mô tả/BPMN001…009 không đổi.80 yêu cầu vẫn21 Proposed/59 Needs clarification;24 OQ giữ8 partial/16 Open/0 Closed |
| Overview / links | JSON0.5 sinh/kiểm register/analysis, trace010…012 dùng ID đã có; checker overview15 PROC/9 RCA/12 GAP/12 BPI/6 PER/3 CJ/12 DF và nguồn/41 FR. Passed79 Markdown/47 business Document ID duy nhất/3598 local links và anchors, UTF-8/limited secret patterns; staged diff trước commit D. Không kiểm URL ngoài |
| Ứng dụng / engine / UAT | **Not Run**: chưa UI/API/database, transaction/concurrency/permission/idempotency/recovery product tests, hoàn/nhập/giao thật, Simulated UAT/pilot/gate Phase8 |

Các negative guard/coverage/số học chạy bằng Python trực tiếp trong phiên, không là test suite sản phẩm được commit. Kiểm tài liệu không tự chứng minh mọi invariant nghiệp vụ; single-author review không độc lập hoặc nghiệm thu khách. [Tooling](BPMN_TOOLING.md) giữ bpmn-js Modeler18.33.1/Playwright1.62.1/Chrome hiện có; không chọn runtime ứng dụng. OMG XSD trực tiếp403 ở bước chuẩn bị trước, dùng bộ kèm bpmn-moddle10.4.0 có [provenance/hash](BPMN_TOOLCHAIN_PROVENANCE.json); **chưa so byte với normative tải trực tiếp**, không khẳng định mọi editor/engine đều tương thích.

## Thay đổi kiểm soát, Git và điểm dừng

DEC-055 mở đúng phần; DEC-056 làm rõ trace overview010…012, sửa tham chiếu: FR-031 là trang chính sách công bố, quyền theo NFR-001, audit NFR-002, nhất quán NFR-003; không dùng FR-031 thay permission. Giữ nội dung đầy đủ và nguồn phỏng vấn mô phỏng theo DEC-027. Không thay yêu cầu/ưu tiên/headcount/ASM hoặc chốt policy.

Đã push/đối chiếu local-remote từng nhóm: A [8fec7dc](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/8fec7dce8a06452821346f7a5708c9185e7c9a43) đổi trả/hoàn và mở rộng tooling; B [26e06f5](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/26e06f5d6de47303a684a8650a9789ffe276c4bf) nhập/kiểm nhận; C [f50f4e3](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/f50f4e3c36493b9ae9493b29132b4af0784d660c) sản phẩm và sửa ký hiệu PostHold011. D là review/tracking/trace/README/tiến độ sau kiểm, commit riêng; mã cuối tra Git log/remote sau push để tránh tự tham chiếu. Không force/rewrite.

**bước 03.05 đủ đầu ra/review nội bộ.** Lũy kế24/30 BPMN,48 SVG/PNG,12/15 mô tả và132 scenario qua bốn lượt chi tiết; không là % effort/TC Passed. PROC-013…015 còn Planned. Khi được giao bước 03.06: ba cặp khuyến mãi/báo cáo doanh thu/bán tại quầy và hoàn thiện GAP/cải tiến trên15 quy trình theo prompt14. Chưa thực hiện bước 03.06, chưa đóng toàn Phase3 hoặc code ứng dụng.
