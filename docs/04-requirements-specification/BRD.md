# MODEVA — Business Requirements Document

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-002 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | bước 04.01 |
| Trạng thái | BRD Draft/Proposed từ nguồn mô phỏng, chưa baseline/phê duyệt hoặc triển khai |

## Tóm tắt và quyết định cần hỗ trợ

**Mô phỏng phục vụ học tập**, một cửa hàng thời trang giả định tại Việt Nam, chủ+5 nhân viên, một cửa hàng/khu chứa và tồn SKU chung. Các nguồn phỏng vấn/khảo sát/walkthrough/CFX đều do người soạn dựng, không xác nhận độc lập hoặc phê duyệt khách thật. Owner kiêm Admin cùng người, không reviewer độc lập. BA/TECH/QA là vai trò dự án, không thêm nhân viên vận hành.

MODEVA cần nối tiếp nhận đa kênh với cam kết đúng SKU/giá, nguồn giao–tiền và nghĩa vụ hậu mãi, số quản trị truy được, thay cho các phiếu/bảng/tin rời trong kịch bản. Đây là lý do kinh doanh để xét giải pháp, chưa kết luận phần mềm chắc giảm sai sót/chi phí. Ca quầy thuận lợi vẫn được giữ gọn; không mọi nhu cầu đều cần thêm phê duyệt hoặc tích hợp tự động.

BRD cụ thể hóa10 BR hiện có, nối9 BO/nguồn/SHR/FR/NFR/TR và15 quy trình; không tạo BR trùng để đạt chỉ tiêu. [CSV19 trường](../02-requirement-elicitation/requirements-catalogue.csv) là nguồn chuẩn tên/nội dung/giá trị/ưu tiên/trạng thái/quan hệ; [JSON refinement](business-requirements.json) bổ sung mục tiêu/bối cảnh/case/cách đo; [pipeline](../../scripts/brd_pipeline.py) sinh/kiểm bản này. Muốn sửa nội dung phải sửa đúng nguồn rồi sinh lại, không chỉnh riêng bản sinh.

## Bối cảnh, vấn đề và giá trị kỳ vọng

[Problem Statement](../01-project-initiation/PROBLEM_STATEMENT.md) có9 PB; [Business Objectives](../01-project-initiation/BUSINESS_OBJECTIVES.md) và [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md) là nguồn mục tiêu/mẫu số/điều kiện đo.60 mẫu/8 danh mục/~240 SKU,400 request/tháng (60% quầy/40% từ xa),450.000đ/request đều là ASM, không benchmark/actual.4%→1% sai cam kết,8%→2% lỗi nhập,12→8 phút thao tác và6→1 giờ báo cáo là giả thuyết, chưa lợi ích đo được; không cộng các nhóm lỗi trùng nhau hoặc dùng300 đơn demo thay tập request vận hành.

Đơn/quầy dùng một nguồn SKU/giá/quota, giữ snapshot nội dung đã xác nhận. Tiền hàng/gross COD/phí/tiền ròng là khái niệm khác nhau; thu/hoàn chỉ mock. Trang/ảnh chuyển tiền không tự là nguồn xác nhận. Khoản đến muộn, kết quả bất định và request gửi lại giữ tham chiếu/việc tra, không tạo tác động lần hai. Báo cáo là quản trị, không chứng nhận kế toán/thuế pháp định hoặc lời khuyên tài chính.

## Phạm vi và ranh giới

[Project Scope](../01-project-initiation/PROJECT_SCOPE.md) là nguồn ranh giới, [MoSCoW](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md) giữ core/full/conditional. Website tiếng Việt/VNĐ responsive và quản trị/POS phục vụ cửa hàng giả định; social là nguồn tư vấn do nhân viên ghi, chưa API social tự động. Carrier/payment chỉ mock, không tiền/giao thật, không tự đăng ký/trả phí dịch vụ hoặc thêm chi nhánh/kho riêng.

Core đề xuất cần khép tiếp nhận→tổng/consent→cam kết SKU/quota→nguồn thu/giao→hủy/hậu mãi→nhận/điều chỉnh kho→đối chiếu quản trị với quyền/audit/retry. FR-021 workflow đổi,033 media/collection,034 wishlist,035 NCC/PO,036 cảnh báo,037 dashboard,038 review,040 export,041 stacking vẫn thuộc full scope sau core; FR-039 conditional design. [MVP_SCOPE](MVP_SCOPE.md) giữ lý do/31 FR core/11 mục ngoài core-conditional và workaround/điều kiện quay lại; chưa scope Approved/fit400h. Hoãn không là bỏ yêu cầu gốc.

Chủ+5 nhân viên với Sales/Order Ops kiêm nhiệm theo ASM-B15/B17; permission theo vai trò×đối tượng×tác động×mốc cần đặc tả. Không cấp quyền hoàn/điều chỉnh cho toàn bộ Sales chỉ để luồng qua. [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md) và [RACI](../01-project-initiation/RACI_MATRIX.md) giữ trách nhiệm gốc.

## Nguồn, phương pháp và cách đọc trace

Nguồn trực tiếp trong từng BR trỏ Phase2; [Phase3](../03-business-process-analysis/PROCESS_REGISTER.md), [GAP](../03-business-process-analysis/GAP_ANALYSIS.md)/[12 BPI](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md) là phân tích dẫn xuất từ cùng nguồn, không bằng chứng độc lập xác nhận chính nó. BRD giữ loại nguồn rõ.30 BPMN/15 mô tả đã kiểm tài liệu, không workflow/app/UAT.

Priority/Status của từng BR lấy từ catalogue. Mười BR đều Must Have/Proposed cấp nhu cầu kinh doanh; không đồng nghĩa mọi FR con Must/core hoặc10 BR đã đủ chi tiết để baseline. Các OQ bối cảnh bên dưới thuộc policy/yêu cầu con/thiết kế, không tự gán thành OQ trực tiếp mới của dòng BR hoặc đổi21 Proposed/59 Needs clarification. Tập FR/NFR/TR dưới mỗi BR suy qua Parent_Requirements (FR→SHR→BR; NFR/TR→BR/SHR), nhiều-nhiều, không đếm thành feature/effort trùng; giới hạn NFR toàn cục vẫn áp dụng dù không liệt kê lại hết.

## Chỉ mục10 Business Requirements

| BR | Tên | BO | Priority / Status | Owner đề xuất |
|---|---|---|---|---|
| [BR-001](#br-001) | Cam kết đúng biến thể | BO-001 | Must Have / Proposed | SH-001 |
| [BR-002](#br-002) | Thông tin mua được xác nhận | BO-002 | Must Have / Proposed | SH-002 |
| [BR-003](#br-003) | Tiếp nhận và bàn giao liên tục | BO-003 | Must Have / Proposed | SH-002 |
| [BR-004](#br-004) | Nghĩa vụ đơn giao tiền rõ ràng | BO-004 | Must Have / Proposed | SH-005 |
| [BR-005](#br-005) | Số quản trị đối chiếu được | BO-005 | Must Have / Proposed | SH-002 |
| [BR-006](#br-006) | Liên kết khách có căn cứ | BO-006 | Must Have / Proposed | SH-002 |
| [BR-007](#br-007) | Ưu đãi nhất quán với lời hứa giá | BO-007 | Must Have / Proposed | SH-001 |
| [BR-008](#br-008) | Hậu mãi có kiểm nhận và lựa chọn | BO-008 | Must Have / Proposed | SH-002 |
| [BR-009](#br-009) | Trách nhiệm và quyền rõ ràng | BO-009 | Must Have / Proposed | SH-001 |
| [BR-010](#br-010) | Bổ sung hàng theo chứng từ và nhu cầu | BO-001;BO-005;BO-009 | Must Have / Proposed | SH-004 |

<a id="br-001"></a>
## BR-001 — Cam kết đúng biến thể

**Yêu cầu kinh doanh:** Cửa hàng cần thống nhất lời hứa theo SKU giữa quầy và kênh từ xa để không nhận quá lượng có thể bán; không coi hàng đang về hoặc chờ kiểm là có sẵn.

**Mục tiêu / BO:** Giữ lời hứa đúng mẫu/màu/size và giảm request đã nhận rồi thất bại vì thiếu SKU. Liên kết BO-001.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-001.md#ans-001-05](../02-requirement-elicitation/interviews/INT-001.md#ans-001-05); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001); [PAIN_POINT_ANALYSIS.md#pp-001](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-001).

**Giá trị:** Bảo vệ lời hứa hàng, hỗ trợ BO-001; không cam kết tỷ lệ lỗi thực tế.

**Stakeholder / owner:** SH-001;SH-003;SH-004;SH-005;SH-006; owner đề xuất SH-001. **Priority / Status:** Must Have / Proposed. **Lý do:** Không thể khép bán hàng đáng tin nếu lời hứa vượt nguồn tồn; không bỏ kiểm soát này để fit lịch. FR con full scope vẫn giữ trình tự riêng.

**Ranh giới / điều kiện:** Một nguồn SKU cho quầy/từ xa; xem/giỏ chưa giữ, cam kết tại lúc tạo đơn và tái kiểm bản/quota; H/I không thành A. Không chốt TTL hoặc mặc định quầy thắng.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Quầy và social cùng chọn chiếc M cuối A1 | Chỉ cam kết hợp lệ được hứa; bên còn lại được báo thiếu/phương án, không âm hoặc hai lời hứa. |
| M có mặt nhưng đang kiểm H1, L chỉ đang về I1 | Không hứa chúng như A; giữ nguồn và thông tin đang chờ. |
| Chốt đã gửi nhưng mất kết quả, khách nhắn lại | Tra cùng ý định; chưa biết thì giữ việc kiểm, không tạo thêm đơn/R. |

**Cách đo / xác minh dự kiến:** KPI-001: request đã tiếp nhận rồi từ chối/hủy vì thiếu đúng SKU trên toàn valid request kỳ, mỗi request một lần;4%→1% còn giả định, cần coverage/lý do có nguồn. Rà PROC-004/007/015: cùng SKU cuối, hàng đang về/chờ kiểm không được hứa, kết quả chốt chưa rõ phải tra. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-001).

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036).

**Trace NFR:** [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014).

**Trace TR:** [TR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-001).

**Điểm cần làm rõ bối cảnh:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019). Không tự chốt từ ví dụ.

<a id="br-002"></a>
## BR-002 — Thông tin mua được xác nhận

**Yêu cầu kinh doanh:** Cửa hàng cần giữ đúng nội dung đã xác nhận và căn cứ thay đổi để hạn chế sai SKU, số lượng, địa chỉ và giá khi bàn giao.

**Mục tiêu / BO:** Giữ nội dung khách đã đồng ý và phân biệt sửa lỗi nhập với thay đổi ý định mua. Liên kết BO-002.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-003.md#ans-003-03](../02-requirement-elicitation/interviews/INT-003.md#ans-003-03); [PAIN_POINT_ANALYSIS.md#pp-002](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-002).

**Giá trị:** Giảm nguy cơ giao sai và công sửa; baseline 8% vẫn là giả định.

**Stakeholder / owner:** SH-002;SH-003;SH-005;SH-006; owner đề xuất SH-002. **Priority / Status:** Must Have / Proposed. **Lý do:** Nội dung mua sai lan sang soạn/giao/tiền và làm phép đo sai; cần ở core cùng validation/audit, không tự gộp thành ưu tiên của mọi tính năng con.

**Ranh giới / điều kiện:** Kiểm SKU/lượng/liên hệ/địa chỉ/tổng theo mốc và quyền. Giá/size catalogue hiện tại không ghi đè snapshot đơn cũ; không ép mọi sửa thường lệ qua owner.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Đơn chốt áo M450k, catalogue đổi470k | Giữ snapshot450k; sửa đơn riêng theo quyền/bản/lý do, không đổi tổng im lặng. |
| Khách đổi địa chỉ sau xác nhận | Rà mốc/impact/điều kiện giao, lấy xác nhận phù hợp và giữ trước-sau, chưa tự hứa sửa được ở mọi mốc. |
| Nhân viên gõ sai size rồi sửa, ca khác khách đổi ý | Ghi lý do khác nhau để rà KPI lỗi nhập, không gom mọi sửa thành lỗi nhân viên. |

**Cách đo / xác minh dự kiến:** KPI-002 tính request có ít nhất một lỗi nhập trên valid request, không cộng số lần sửa;8%→2% chưa actual. Rà theo nguồn bản/consent/lý do và dữ liệu mốc. Rà PROC-004/006/012: xác nhận bản/giá/SKU hiện hành và snapshot, không ghi đè lịch sử; tách lỗi gõ và đổi ý. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-012](../03-business-process-analysis/processes/PROC-012.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-002), [SHR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-009).

**Trace FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016).

**Trace NFR:** [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-008), [NFR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-010), [NFR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-012), [NFR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-013).

**Trace TR:** [TR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-001), [TR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-002), [TR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-003), [TR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-004), [TR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-005).

**Điểm cần làm rõ bối cảnh:** [OQ-002](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006). Không tự chốt từ ví dụ.

<a id="br-003"></a>
## BR-003 — Tiếp nhận và bàn giao liên tục

**Yêu cầu kinh doanh:** Cửa hàng cần theo dõi một ý định mua và trách nhiệm xử lý qua các kênh, kể cả chưa thành đơn, để không bỏ sót hoặc đếm lặp công việc.

**Mục tiêu / BO:** Giữ một ý định mua và trách nhiệm liên tục qua ca/kênh kể cả request chưa tạo đơn. Liên kết BO-003.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-001.md#ans-001-02](../02-requirement-elicitation/interviews/INT-001.md#ans-001-02); [OBSERVATION_NOTES.md#obs-002](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-002); [PAIN_POINT_ANALYSIS.md#pp-003](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-003); [meetings/MTG-001.md](../02-requirement-elicitation/meetings/MTG-001.md).

**Giá trị:** Giảm hỏi lại, cung cấp tập đầu vào đo công có coverage.

**Stakeholder / owner:** SH-001;SH-002;SH-003;SH-005; owner đề xuất SH-002. **Priority / Status:** Must Have / Proposed. **Lý do:** Bỏ tiếp nhận/nguồn việc khiến không biết giao dịch đang ở đâu hoặc mất mẫu đo; core giữ năng lực tối thiểu, hàng đợi nâng cao có workaround đã nêu.

**Ranh giới / điều kiện:** Valid request và nhận diện cùng ý định cần chốt; không gộp chỉ theo số liên hệ. FR-007 Should/Core có thể giản lược bằng sổ bàn giao kiểm soát, vẫn phải có người nhận việc.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Khách gửi lại yêu cầu vì chưa thấy kết quả | Liên kết/tra cùng ý định thay vì tạo bản bán mới hoặc đếm thêm công việc đã xử lý. |
| Đổi ca khi chờ kho/khách/duyệt | Người nhận biết nguồn, phần thiếu và bước tiếp; không lấy tên người tạo làm người đang xử lý. |
| Ca mua quầy thuận lợi250k đủ nguồn | Giữ luồng gọn, không tự thêm phê duyệt nhiều tầng hoặc gọi thời gian dựng cảnh là benchmark. |

**Cách đo / xác minh dự kiến:** KPI-003 đo phút thao tác chủ động trên mẫu valid request đầy đủ, tách wait/elapsed;12→8 phút chưa actual. Coverage cần cả request thất bại/chưa thành đơn. Rà PROC-004/006/015: một ý định/gửi lại, người nhận việc chờ; ca quầy thuận lợi không ép phê duyệt nhiều tầng. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-002), [SHR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-009).

**Trace FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016).

**Trace NFR:** [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-008), [NFR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-010), [NFR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-012), [NFR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-013).

**Trace TR:** [TR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-001), [TR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-002), [TR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-003), [TR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-004), [TR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-005).

**Điểm cần làm rõ bối cảnh:** [OQ-002](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-002), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-012](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-012), [OQ-015](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-015). Không tự chốt từ ví dụ.

<a id="br-004"></a>
## BR-004 — Nghĩa vụ đơn giao tiền rõ ràng

**Yêu cầu kinh doanh:** Cửa hàng cần phân biệt trạng thái đơn, giao nhận, yêu cầu hủy và nghĩa vụ thu/hoàn, dựa trên nguồn xác nhận và việc còn chờ.

**Mục tiêu / BO:** Thông tin đơn/giao/hủy/thu không gây hiểu nhầm mọi nghĩa vụ đã hoàn tất. Liên kết BO-004.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-005.md#ans-005-04](../02-requirement-elicitation/interviews/INT-005.md#ans-005-04); [meetings/MTG-002.md](../02-requirement-elicitation/meetings/MTG-002.md); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002); [PAIN_POINT_ANALYSIS.md#pp-004](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-004).

**Giá trị:** Tránh thông báo hoàn tất hoặc tiền về sai, hỗ trợ BO-004.

**Stakeholder / owner:** SH-001;SH-002;SH-005;SH-006; owner đề xuất SH-005. **Priority / Status:** Must Have / Proposed. **Lý do:** Tình trạng sai dẫn tới tác động kho/tiền và phản hồi sai; core phải phân biệt nghĩa vụ và đường tra, không chỉ thêm trạng thái.

**Ranh giới / điều kiện:** Giữ8 trạng thái đơn gốc, mapping còn Proposed; request/ACK/nguồn vận chuyển/nghĩa vụ tiền/việc chờ tách riêng. Carrier/payment mock, không tiền/giao thật.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Đã bàn giao, carrier chỉ ACK đề nghị chặn | Ghi request/việc kiểm, không tự Cancelled/nhả hàng đã xuất hoặc hoàn tiền. |
| Carrier báo giao nhưng khách chưa nhận | Giữ cả hai nguồn/người tra; không xóa bằng chứng hoặc refund tự động để đóng case. |
| Tiền mock đến muộn sau hủy/hết giữ | Giữ khoản thu và nghĩa vụ có nguồn, không phục hồi đơn/giành SKU hoặc thu/hoàn lặp. |

**Cách đo / xác minh dự kiến:** KPI-004 theo mốc nội bộ bắt buộc gồm occurred/recorded có nguồn và coverage; chưa xác minh mục tiêu95% trong15 phút từ log thật. Không hứa carrier real-time. Rà PROC-005/008/009: request/ACK khác kết quả; giao bất định/tiền muộn giữ nguồn, không tự thu/nhả/hoàn lại. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-005](../03-business-process-analysis/processes/PROC-005.md), [PROC-008](../03-business-process-analysis/processes/PROC-008.md), [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-003).

**Trace FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039).

**Trace NFR:** [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009).

**Trace TR:** None.

**Điểm cần làm rõ bối cảnh:** [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-013](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-013), [OQ-014](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-014), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019), [OQ-020](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-020). Không tự chốt từ ví dụ.

<a id="br-005"></a>
## BR-005 — Số quản trị đối chiếu được

**Yêu cầu kinh doanh:** Owner và quản lý cần giải thích số bán, hủy, hoàn, giảm và tiền thực nhận theo nguồn/kỳ thống nhất trước khi ra quyết định.

**Mục tiêu / BO:** Giúp owner/quản lý quyết định từ số quản trị giải thích được theo nguồn/công thức/kỳ. Liên kết BO-005.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-001.md#ans-001-04](../02-requirement-elicitation/interviews/INT-001.md#ans-001-04); [interviews/INT-005.md#ans-005-08](../02-requirement-elicitation/interviews/INT-005.md#ans-005-08); [OBSERVATION_NOTES.md#obs-007](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-007); [PAIN_POINT_ANALYSIS.md#pp-005](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-005).

**Giá trị:** Báo cáo có thể kiểm lại, không nhầm dòng tiền với doanh thu quản trị.

**Stakeholder / owner:** SH-001;SH-002;SH-004;SH-005; owner đề xuất SH-002. **Priority / Status:** Must Have / Proposed. **Lý do:** Thiếu số nguồn đáng tin khiến quyết định không kiểm lại được; core cần định nghĩa/đối chiếu trước khi thêm chart/export nâng cao.

**Ranh giới / điều kiện:** Không lấy tiền COD về làm doanh thu mặc định; grain/filter/cut-off/as-of và coverage phải rõ. Core có đối chiếu/drill-down nền, dashboard đầy đủ/export full scope vẫn giữ.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Giao D1, COD gross350k/phí25k/net325k về D3 | Giữ khái niệm/kỳ riêng, không cộng gross+net thành675k thu hoặc dời ngày giao. |
| Đơn2 dòng hàng/2 khoản thu, thêm refund khác kỳ | Aggregate đúng grain/nguồn, không nhân tổng; refund/thu/case pending tách theo định nghĩa. |
| Query lỗi hoặc online450k chưa rõ ở as-of D3 | Giữ missing/pending/coverage, không hiện0 như số xác nhận hoặc dùng nguồn tương lai. |

**Cách đo / xác minh dự kiến:** KPI-005 đo tổng công chủ động tổng hợp và đối chiếu đúng theo kỳ, gồm nhiều người;6h→1h còn giả định. Không báo KPI đạt/ROI từ fixture hoặc chart đẹp. Rà PROC-014: grain/kỳ/as-of/coverage, COD gross-phí-net khác giá trị bán; pending/missing khác0, không nhân tổng do join. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-005](../03-business-process-analysis/processes/PROC-005.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-004), [SHR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-009).

**Trace FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040).

**Trace NFR:** [NFR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-008), [NFR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-010), [NFR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-011), [NFR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-013), [NFR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-015).

**Trace TR:** [TR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-001), [TR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-002), [TR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-003), [TR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-004), [TR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-005).

**Điểm cần làm rõ bối cảnh:** [OQ-005](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-005), [OQ-008](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-008), [OQ-009](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-009), [OQ-011](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-011), [OQ-012](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-012), [OQ-021](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-021). Không tự chốt từ ví dụ.

<a id="br-006"></a>
## BR-006 — Liên kết khách có căn cứ

**Yêu cầu kinh doanh:** Cửa hàng cần liên kết đúng giao dịch với hồ sơ đủ định danh và tôn trọng dữ liệu lần mua hiện tại, không tự gộp chỉ vì tên hoặc số dùng chung.

**Mục tiêu / BO:** Dùng lại dữ liệu khách có căn cứ mà không gán nhầm lịch sử/địa chỉ. Liên kết BO-006.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-006.md#ans-006-03](../02-requirement-elicitation/interviews/INT-006.md#ans-006-03); [interviews/INT-006.md#ans-006-07](../02-requirement-elicitation/interviews/INT-006.md#ans-006-07); [PAIN_POINT_ANALYSIS.md#pp-006](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-006).

**Giá trị:** Giảm nhập lại và nhầm lịch sử/địa chỉ; chưa có tỷ lệ trùng actual.

**Stakeholder / owner:** SH-002;SH-003;SH-005;SH-006; owner đề xuất SH-002. **Priority / Status:** Must Have / Proposed. **Lý do:** Liên kết sai gây giao sai/tiết lộ dữ liệu và phép đo sai; core cần xác nhận/dữ liệu tối thiểu, không ép account cho mọi khách.

**Ranh giới / điều kiện:** Đơn mua hiện tại có xác nhận riêng; tên hoặc số liên hệ chung không đủ để tự merge. Khách quầy ẩn danh hợp lệ không bị ép định danh và vẫn có tổng kiểm soát.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Hai người dùng chung số liên hệ hoặc tên gần giống | Không tự gộp hồ sơ; giữ việc xác minh/điều kiện liên kết được chốt. |
| Khách cũ mua với địa chỉ mới | Xác nhận dữ liệu lần này, snapshot đơn cũ giữ nguyên. |
| Khách quầy không tài khoản/không đủ định danh | Cho luồng ẩn danh hợp lệ; tách mẫu số BO-006, không bỏ đơn khỏi toàn bộ tổng bán hoặc bịa ID né voucher quota. |

**Cách đo / xác minh dự kiến:** BO-006 dùng đơn mới đủ định danh liên kết đúng trên tổng đơn mới đủ định danh theo policy, có rà mẫu;95% là target chưa đo, không chỉ đếm link tồn tại. Rà PROC-001/004/015: số liên hệ chung/ẩn danh, dữ liệu lần mua được xác nhận và mẫu số định danh đúng, không merge tùy ý. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-001](../03-business-process-analysis/processes/PROC-001.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-005).

**Trace FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038).

**Trace NFR:** [NFR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-006).

**Trace TR:** None.

**Điểm cần làm rõ bối cảnh:** [OQ-002](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-002), [OQ-015](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-015), [OQ-018](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-018). Không tự chốt từ ví dụ.

<a id="br-007"></a>
## BR-007 — Ưu đãi nhất quán với lời hứa giá

**Yêu cầu kinh doanh:** Cửa hàng cần áp dụng và giải thích cùng điều kiện giá/ưu đãi giữa các kênh, bảo toàn giá đã chốt và kiểm soát ngoại lệ giảm.

**Mục tiêu / BO:** Giữ quyết định giá/ưu đãi nhất quán giữa các kênh và giải thích được trước khách đồng ý. Liên kết BO-007.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-001.md#ans-001-06](../02-requirement-elicitation/interviews/INT-001.md#ans-001-06); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004); [meetings/MTG-003.md](../02-requirement-elicitation/meetings/MTG-003.md); [PAIN_POINT_ANALYSIS.md#pp-007](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-007).

**Giá trị:** Hạn chế hứa giảm ngoài thẩm quyền, hỗ trợ xác minh BO-007.

**Stakeholder / owner:** SH-001;SH-002;SH-003;SH-006; owner đề xuất SH-001. **Priority / Status:** Must Have / Proposed. **Lý do:** Một lời hứa giá không thể tùy người/kênh; core cần tập rule tối thiểu/giới hạn, phần tổ hợp đầy đủ có dependency/phân bổ giữ sau core.

**Ranh giới / điều kiện:** Core một mã cấp đơn có tương thích giảm sản phẩm; báo giá chưa quota. Full stacking FR-041 cần bảng tổ hợp/thứ tự/basis/cap/phân bổ, chưa có rule thì chưa áp, không xóa khỏi phạm vi.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Tiền hàng400k, A15% cap50k hoặc B30k đủ điều kiện | A cho350k hoặc B370k trước phí; core không tự cộng thành320k, khách chọn/xác nhận rõ. |
| Hai kênh tranh lượt cuối, retry hoặc bản giá đổi | Chốt đơn/SKU/quota/snapshot cùng ranh giới nhất quán; bên thua/chưa rõ có đường giải thích/tra. |
| Chỉ có yêu cầu hủy hoặc hoàn một phần | Không tự khôi phục đủ lượt; xét kết quả/nguồn/policy và chống lặp. |

**Cách đo / xác minh dự kiến:** BO-007 là bộ tình huống ưu đãi ưu tiên có expected đã thống nhất trước pilot, không actual giảm thất thoát; chưa có product test Passed hoặc bảng stacking được duyệt. Rà PROC-013:400k giảm cap50k hoặc mã30k, core không tự cộng thành320k; chốt quota/snapshot chung và giữ stacking full scope. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-003](../03-business-process-analysis/processes/PROC-003.md), [PROC-004](../03-business-process-analysis/processes/PROC-004.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-012](../03-business-process-analysis/processes/PROC-012.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-006).

**Trace FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

**Trace NFR:** [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-012).

**Trace TR:** None.

**Điểm cần làm rõ bối cảnh:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019). Không tự chốt từ ví dụ.

<a id="br-008"></a>
## BR-008 — Hậu mãi có kiểm nhận và lựa chọn

**Yêu cầu kinh doanh:** Cửa hàng cần tiếp nhận cả yêu cầu đổi/trả bị từ chối, kiểm căn cứ hàng/đơn và lấy lựa chọn khách trước quyết định tác động kho/tiền.

**Mục tiêu / BO:** Hậu mãi có hồ sơ/căn cứ và lựa chọn thực hiện được, không tạo hàng hoặc tiền ảo. Liên kết BO-008.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-006.md#ans-006-09](../02-requirement-elicitation/interviews/INT-006.md#ans-006-09); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005); [PAIN_POINT_ANALYSIS.md#pp-008](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-008).

**Giá trị:** Tránh hứa đổi khi hết size hoặc bán phần hàng trả chưa kiểm.

**Stakeholder / owner:** SH-001;SH-002;SH-004;SH-005;SH-006; owner đề xuất SH-002. **Priority / Status:** Must Have / Proposed. **Lý do:** Bỏ tiếp nhận/kiểm/quyết định làm nghĩa vụ không kiểm soát được; giữ core tối thiểu và workaround đổi có người/quyền, không nút đổi giả.

**Ranh giới / điều kiện:** Giữ cả từ chối; hàng nhận/kiểm và tiền riêng, lỗi không mặc nhiên mất quyền hoàn hoặc được bán lại. Đổi cần consent/cam kết SKU; core020/022 kiểm soát, workflow đổi021 full scope sau core.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Trả M đổi L nhưng L A0, khách chưa chọn phương án | Giải thích chờ có nguồn/món khác-chênh lệch/đề nghị hoàn đủ điều kiện, không tự size gần nhất hoặc refund. |
| Nhận2, đạt1/lỗi1; ca hủy trước giao không có hàng phải trả | Chỉ phần đạt đủ căn cứ H→Q; ca chưa giao ghi nhận/kiểm không áp dụng có nguồn, không phiếu nhận giả. |
| Thu450k, đã hoàn100k, đang xử lý150k, hai đề nghị150k | Còn tối đa200k có thể xét mới nếu đủ điều kiện; hai người không cùng nhận vượt trần, kết quả mờ tra gốc. |

**Cách đo / xác minh dự kiến:** BO-008 rà tất cả yêu cầu đổi/trả đã tiếp nhận kể cả từ chối/chờ, liên kết đơn/kết quả kiểm/quyết định theo trường hợp trước tác động; target100% chưa actual. Rà PROC-010/011: hết size có consent/cam kết thay, lỗi khác eligibility hoàn; trần hoàn tính cả nghĩa vụ pending, không nhập hai lần. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-009](../03-business-process-analysis/processes/PROC-009.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md).

**Trace SHR:** [SHR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-007).

**Trace FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031), [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032).

**Trace NFR:** None.

**Trace TR:** None.

**Điểm cần làm rõ bối cảnh:** [OQ-001](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-019](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-019). Không tự chốt từ ví dụ.

<a id="br-009"></a>
## BR-009 — Trách nhiệm và quyền rõ ràng

**Yêu cầu kinh doanh:** Cửa hàng cần biết ai được đề nghị, duyệt và thực hiện thay đổi nhạy cảm, lưu căn cứ truy nguyên và công bố giới hạn khi kiêm nhiệm.

**Mục tiêu / BO:** Truy được người/quyền/nguồn và giới hạn kiêm nhiệm trên thao tác nhạy cảm. Liên kết BO-009.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-002.md#ans-002-07](../02-requirement-elicitation/interviews/INT-002.md#ans-002-07); [REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003); [PAIN_POINT_ANALYSIS.md#pp-009](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#pp-009).

**Giá trị:** Bảo vệ dữ liệu, tồn và tiền; owner kiêm Admin không là hai người độc lập.

**Stakeholder / owner:** SH-001;SH-002;SH-003;SH-004;SH-005; owner đề xuất SH-001. **Priority / Status:** Must Have / Proposed. **Lý do:** Quyền/toàn vẹn là điều kiện của core, không phải phần tùy chọn để giảm giờ; mức chi tiết/ủy quyền chưa đủ thì chưa baseline triển khai.

**Ranh giới / điều kiện:** Permission ở server theo vai trò/đối tượng/tác động/mốc, ghi audit phù hợp cả từ chối; không coi ẩn nút là bảo vệ. Owner/Admin cùng người, thiếu reviewer hợp lệ giữ việc hoặc quyết định kiểm soát bù có căn cứ.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Sales thử duyệt hoàn/sửa tồn vượt tập quyền | Từ chối theo quyền/đối tượng, giữ lý do/evidence phù hợp, không cấp rộng để bỏ nghẽn. |
| Owner tự tạo account Admin thứ hai hoặc reviewer vắng | Không giả hai người độc lập, giữ giới hạn/người xử lý chờ; chưa chốt matrix/hạn mức bằng ví dụ. |
| Giá/đơn/biến động đã có lịch sử, quyền vừa bị thu | Rà quyền/bản tại lúc ghi, giữ trước-sau/nguồn/lý do, không overwrite hoặc xóa lịch sử. |

**Cách đo / xác minh dự kiến:** BO-009 cần đủ nhóm nhạy cảm có matrix/negative tests/log theo nguồn; chưa security/permission test Passed, không đưa password/token/PII thật vào log. Rà quyền theo đối tượng/tác động/mốc trên PROC-006/010/011/013/014; owner/Admin cùng người, thiếu reviewer không mượn account. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-001](../03-business-process-analysis/processes/PROC-001.md), [PROC-006](../03-business-process-analysis/processes/PROC-006.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-012](../03-business-process-analysis/processes/PROC-012.md), [PROC-013](../03-business-process-analysis/processes/PROC-013.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md), [PROC-015](../03-business-process-analysis/processes/PROC-015.md).

**Trace SHR:** [SHR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-008).

**Trace FR:** [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040), [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041).

**Trace NFR:** [NFR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-001), [NFR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-002), [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-004), [NFR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-006), [NFR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-007), [NFR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-011), [NFR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-013), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014), [NFR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-015).

**Trace TR:** [TR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-003), [TR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-005).

**Điểm cần làm rõ bối cảnh:** [OQ-003](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-003), [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-007](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-007). Không tự chốt từ ví dụ.

<a id="br-010"></a>
## BR-010 — Bổ sung hàng theo chứng từ và nhu cầu

**Yêu cầu kinh doanh:** Cửa hàng cần theo dõi nhận, lệch, kiểm kê và nhu cầu bổ sung theo SKU để quyết định nhập có căn cứ, phân biệt đang về với đã sẵn bán.

**Mục tiêu / BO:** Giữ nguồn hình thành và nhu cầu bổ sung tồn theo SKU để quyết định nhập có căn cứ. Liên kết BO-001;BO-005;BO-009.

**Nguồn trực tiếp mô phỏng:** [interviews/INT-004.md#ans-004-01](../02-requirement-elicitation/interviews/INT-004.md#ans-004-01); [interviews/INT-004.md#ans-004-08](../02-requirement-elicitation/interviews/INT-004.md#ans-004-08); [OBSERVATION_NOTES.md#obs-006](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-006).

**Giá trị:** Giữ nguồn hình thành tồn và hỗ trợ quyết định mua; không cam kết dự báo tối ưu.

**Stakeholder / owner:** SH-001;SH-002;SH-004; owner đề xuất SH-004. **Priority / Status:** Must Have / Proposed. **Lý do:** Không có nguồn nhận/điều chỉnh thì tồn không giải thích được; core giữ chứng từ/ledger, nhà cung cấp/đặt mua/cảnh báo đầy đủ có trình tự sau core.

**Ranh giới / điều kiện:** Dự kiến/thực nhận/đạt/cách ly/thiếu khác nhau; nhập phần đủ quyền, điều chỉnh có chứng cứ. NCC/PO/cảnh báo đầy đủ sau core, core không sửa tổng để khớp phiếu hoặc tự dự báo/mua. Fixture nhận kho giả sử trước nhận Q/R/H0,I10; case H2 kiểm sau là ca riêng.

| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |
|---|---|
| Dự kiến10, nhận9 gồm8 đạt1 lỗi, thiếu1 | Ghi Q/A8,H1,I1 nếu đủ căn cứ; nguồn chênh lệch còn riêng, không ghi A10 hoặc A9. |
| Cùng phiếu gửi lại so với đợt mới nhận nốt1 đạt | Retry không nhân nhập; đợt mới hợp lệ Q/A9,H1,I0, không tự đóng hồ sơ lỗi1. |
| Ca riêng Q0/H2 đã nhận, kiểm sau1 đạt1 chờ hoặc PO chưa nhận | Chuyển đúng H→Q1 cho Q1/H1; PO/cảnh báo chưa có hàng không tạo A, không nhận vật lý thêm lần nữa. |

**Cách đo / xác minh dự kiến:** Đối chiếu phiếu/lần nhận/loại tác động với ledger và việc lệch theo BO-001/005/009; đây là phép rà nguồn/độ đúng, không thêm KPI/target mới hoặc tuyên bố tối ưu mua. Rà PROC-011/007:10 dự kiến/9 nhận/8 đạt1 lỗi1 thiếu, đợt nhận mới khác retry; PO/cảnh báo full scope không tự tạo available. Đây là rà yêu cầu dự kiến, chưa AC/TC hoặc kết quả kiểm sản phẩm.

**Quy trình dẫn xuất:** [PROC-007](../03-business-process-analysis/processes/PROC-007.md), [PROC-010](../03-business-process-analysis/processes/PROC-010.md), [PROC-011](../03-business-process-analysis/processes/PROC-011.md), [PROC-014](../03-business-process-analysis/processes/PROC-014.md).

**Trace SHR:** [SHR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-001), [SHR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#shr-004).

**Trace FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034), [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035), [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040).

**Trace NFR:** [NFR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-003), [NFR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-005), [NFR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-010), [NFR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-011), [NFR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014), [NFR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-015).

**Trace TR:** [TR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-001), [TR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#tr-004).

**Điểm cần làm rõ bối cảnh:** [OQ-006](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-006), [OQ-010](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-010), [OQ-017](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017). Không tự chốt từ ví dụ.

## Giả định, ràng buộc, rủi ro và dependency

- [ASSUMPTIONS](../../ASSUMPTIONS.md) giữ giả định gốc, không biến nguồn mô phỏng thành actual. Core400h×100k+20%=48 triệu khác WBS976–1580h trước dự phòng toàn scope; chưa timesheet/capacity/fit được xác nhận, cần ước lượng bottom-up sau thiết kế/gate.
- Điểm cam kết SKU/quota/snapshot phải nhất quán tại lúc ghi; nhìn trước không bảo đảm thắng tranh chấp. Nhả R chưa xuất khác xuất/nhận kiểm H→Q; hủy/giao không được áp tác động trái nhau. Cơ chế transaction/API/schema còn phase sau.
- Tám trạng thái đơn gốc giữ nguyên; pending work/payment/inventory tách khỏi state đơn, mapping còn Proposed. TTL, quyền/hạn mức, policy hủy/đổi/hoàn, compatibility/phí/rounding, định nghĩa kỳ/grain và workload/RPO/RTO chưa tự chốt.
- Dữ liệu/asset phải có nguồn/quyền, không PII/secret/tiền thật. Website/POS mới có rủi ro tải vận hành, dữ liệu chuẩn sai, nguồn bất định, quyền kiêm nhiệm, scope vượt công suất; giữ [Risk Register](../01-project-initiation/RISK_REGISTER.md) và [12 BPI Proposed](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md), chưa hạ risk vì đủ tài liệu.
- Dependency catalogue là năng lực trực tiếp, không call graph; không ép luồng tiền trước mọi loại đơn hoặc carrier cho giao quầy. Chính sách chưa rõ có người/đường xử lý chờ, không thành công giả hoặc làm thêm thao tác nhạy cảm khi retry.

## Điều kiện chuyển tiếp và tình trạng thực hiện

bước 04.01 chỉ BRD/ID/MVP/catalogue, chưa SRS/FRD/rules/UC/stories/AC/RTM Excel/thiết kế/API/DB. [ID_CONVENTIONS](ID_CONVENTIONS.md) giữ chuỗi BO→BR→FR→BRL→UC→US→AC→Screen→API→TC→Implementation/Test; phần sau Planned, chưa cấp ID giả. Ít nhất10 BR ở đây là10 ID hiện hữu, không thêm bản sao.

Điều kiện review BRD: đúng nguồn/BO/giá trị/priority, scope đầy đủ và điểm thiếu rõ, không dùng test pass tài liệu làm business approval.24 OQ giữ8 partial/16 Open/0 Closed. Product implementation chưa bắt đầu; app/workflow/permission/race/idempotency/UAT/pilot/gate Phase8 **Not Run**. Khi được giao phần sau mới refine SRS/FRD/tiêu chí, không tự mở bước 04.02 trong tài liệu này.

## Refinement bước 05.04 — nguồn hiện có và điểm bàn giao

Các đoạn Planned/chưa thực hiện trong phạm vi bước 04.01/02 phía trên là **snapshot khi lập tài liệu**, không phủ nhận những phần được bổ sung sau đó. Đã có [catalogue BRL](BUSINESS_RULES_CATALOGUE.md), [27 UC](use-cases/README.md), [stories/AC](user-stories/README.md), [RTM/Excel](RTM.md) và [refinement/reporting Phase5](../05-business-rules/REPORTING_METRICS.md).

[Business Rules Review bước 05.04](../05-business-rules/BUSINESS_RULES_REVIEW.md) đối chiếu các tầng và ghi cách xử lý gap/policy còn mở. Định nghĩa số là Proposed có grain/kỳ/as-of/coverage, không tự chọn Delivered thành doanh thu hoặc đổi requirement/release. Đây là snapshot đầu vào thiết kế bước 05.04. Hiện đã có [SIM-FND-1](../06-system-design/FOUNDATION_DECISIONS.md), [SIM-COM-1](../06-system-design/COMMERCE_DECISIONS.md), [OpenAPI](../06-system-design/api/openapi.yaml) và [gate review hiện hành](REQUIREMENTS_REVIEW.md). Quyết định mới chốt demo recognition/targets có version, không hồi tính fixture lịch sử; trạng thái triển khai/gate theo báo cáo mới. Không coi tài liệu hay fixture là sản phẩm đã chạy.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

Refine giá trị FR-005/009: Customer dùng lại địa chỉ own để giảm nhập lặp, vẫn kiểm/xác nhận từng lần. Lợi ích mới là hypothesis, chưa đo actual hoặc thêm BR giả.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
