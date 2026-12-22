# MODEVA — Software Requirements Specification

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-004 |
| Version / ngày | 0.2 / 2026-12-21 |
| Phần | bước 04.02 |
| Trạng thái | Draft/Proposed, mô phỏng phục vụ học tập; chưa baseline/phê duyệt/triển khai |

## Lịch sử sửa đổi SRS

| Phiên bản | Ngày | Nội dung | Nguồn thay đổi |
|---|---|---|---|
| 0.1 | 2026-12-20 | SRS bước 04 và các overlay quyết định thiết kế đã ghi trong lịch sử | Nguồn catalogue/BRD/MVP, Git history |
| 0.2 | 2026-12-21 | Bổ sung hướng dẫn đọc hiện hành, phân cấp nguồn và verification map; giữ IDs/basis của yêu cầu | Yêu cầu người dùng về4mục tiêu tham khảo; review188 |

Nguồn ràng buộc trong đúng phạm vi: catalogue/FRD cho yêu cầu, matrix cho quyền, SIM/DEC cho quyết định có version, OpenAPI cho giao thức, Mongo model cho shape/index; chỉ dẫn mới nhất của người dùng ưu tiên. Các template SRS/PRD, BMAD và portfolio tham khảo là **informative**, không tự cấp policy, business sign-off hoặc thay stack. Xung đột phải được ghi và xử lý theo [implementation contract](../09-development/IMPLEMENTATION_CONTRACT.md), không chọn nguồn tùy ý.

## Hướng dẫn đọc hiện hành — bổ sung 2026-12-21

SRS giữ nguyên yêu cầu/ID và snapshot phân tích bước 04; các câu “chưa code/Not Run” trong nội dung lịch sử là trạng thái tại mốc đó. Trạng thái triển khai hiện hành theo [README](../../README.vi.md), từng [guide/contract triển khai](../09-development/IMPLEMENTATION_CONTRACT.md) và receipts bước 09. Không coi một bộ runtime test là mọi FR/NFR đã Passed.

| Mục cấu trúc theo mẫu SRS tham khảo | Nơi có nội dung MODEVA / cách dùng |
|---|---|
| Purpose, scope, references, revision | metadata; Mục đích/nguồn; BRD/MVP/ID conventions; DEC overlays và Git history |
| Product perspective/functions/users | Tổng quan/actor; 41FR; roles + permissions; system architecture |
| Constraints, assumptions, dependencies | Phạm vi/điều kiện vận hành; ASM/OQ; stack DEC-088; nguồn/mock và policy SIM |
| External interfaces | bảng biên trong SRS; OpenAPI cụ thể và implementation contract; không dùng SQL mẫu thay Mongo model |
| Functional behaviour | 41FR + UC/AC/decision tables/RTM; guard/effects/errors cụ thể ở API/guide |
| Quality attributes | 15NFR dưới đây: metric, denominator, threshold/source và phương pháp; workload chưa đo vẫn chưa đo |
| Reliability/availability/observability | NFR và runtime unknown/replay/audit; chưa có SLA production hoặc chứng minh restore |
| Compliance | dữ liệu mô phỏng, privacy/purpose/retention theo policy; chưa có legal/compliance certification |
| Install/build/delivery/maintainability | README, architecture, package scripts, migration0001 và CI receipts; deployment còn pending |
| Cost/deadline/change management | Business Case/WBS/risks/backlog/DEC; effort giả định không bảo đảm fit hoặc actual cost |
| Verification | bảng dưới; evidence cụ thể theo scope, không thay kết quả lịch sử trong NFR |
| AI/ML | Không có tính năng AI/ML trong sản phẩm đã chốt; AI hỗ trợ phát triển theo review protocol, không tự thêm model/data pipeline |

## Verification map hiện hành

| Đối tượng xác minh | Cách kiểm / nguồn evidence | Phạm vi kết luận |
|---|---|---|
| Requirement/ID/link/trace và gate | check_documents.py; requirements_gate_pipeline.py --check | Tài liệu/trace, historical Ready for Development |
| Shape/type/index/schema | Mongo validators sinh từ model, integration suite | Core schema và guard được test; không foreign key tự động |
| Quyền/source/transaction/replay | unit + Mongo + browser suite của phase hiện hành | Những ca thực chạy với dữ liệu mô phỏng |
| UI và recovery | Playwright/screenshot receipts | Luồng/viewport đã kiểm; không người dùng thật nghiệm thu |
| NFR hiệu năng/khả dụng/restore | NFR có kế hoạch và target demo theo SIM-COM | Chưa load test/restore drill hoặc production SLA |
| Business objectives | cần baseline/pilot/dataset có nguồn | Chưa chứng minh cải thiện kinh doanh; ASM không phải actual |

Khi Dev gặp phần chưa rõ, dùng [hợp đồng triển khai](../09-development/IMPLEMENTATION_CONTRACT.md) để tra dữ liệu/API/quyền/version/unknown; gap cần ghi vào review/decision có tác động cụ thể. [Rà soát tham khảo](../09-development/REFERENCE_IMPROVEMENT_REVIEW.md) và [protocol phản biện](../09-development/AI_REVIEW_PROTOCOL.md) ghi cách lựa chọn cải tiến.

## Mục đích, nguồn và ranh giới

**Mô phỏng phục vụ học tập**, không khách hàng/đơn/tiền/nhân viên thật hoặc kết quả kiểm sản phẩm. [BRD](BRD.md), [MVP](MVP_SCOPE.md), [ID conventions](ID_CONVENTIONS.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) và15 quy trình Phase3 là đầu vào. CSV giữ tên/nội dung/nguồn/parent/priority/status/release; JSON system-requirements bổ sung cách đo NFR. Đây là phân tích dẫn xuất, không nghiên cứu độc lập xác nhận nguồn mô phỏng.

SRS mô tả điều hệ thống phải đáp ứng ở phạm vi core/full/conditional và điều kiện kiểm. FRD, Data Dictionary, CRUD Matrix và Role & Permission Matrix thuộc cùng bước 04.02, được bàn giao theo nhóm đã kiểm; chưa API specification/ERD/SQL/migration/UI/code hoặc UC/BRL/AC/TC canonical của các phần sau. Cách kiểm dưới đây là tiêu chí SRS, **không cấp AC/TC hoặc ghi test Passed**.

## Tổng quan sản phẩm và actor

Một cửa hàng/khu chứa, một nguồn SKU chung cho website/POS; tiếng Việt/VNĐ, responsive. Social/Excel/NCC là nguồn thông tin qua người, chưa integration tự động. Carrier/payment mock là nguồn bên ngoài, không app role. System handler là tác nhân thực hiện kiểm soát dưới quyền/yêu cầu có nguồn, không nhân viên hay role thứ bảy.

Sáu role gốc: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Role khác người: chủ kiêm Admin, E01 quản lý, E02/E03 bán, E04 kho, E05 ORD dùng tập nhiệm vụ giới hạn trên Sales Staff (ASM-B17). Không thêm Owner/ORD role hoặc coi hai account owner/Admin là reviewer độc lập. Admin kỹ thuật không mặc nhiên có quyền duyệt giá/tiền/kho; hành động nghiệp vụ còn cần capability/policy/phạm vi và người duyệt hợp lệ.

Customer chỉ dữ liệu mình sở hữu đã xác minh. Guest được xem nội dung công khai và giỏ trong phạm vi phiên hợp lệ; checkout/tra đơn Guest cần ranh giới định danh/chứng minh quyền chưa chốt, không suy quyền từ số đơn/số điện thoại đoán được. Quầy ẩn danh hợp lệ không bị ép account hoặc địa chỉ giao khi không cần; không bịa ID để né quota theo khách.

## Phạm vi và điều kiện vận hành

Giữ80 yêu cầu catalogue:10 BR/9 SHR/41 FR/15 NFR/5 TR,21 Proposed/59 Needs clarification. MVP đề xuất69 dòng Core gồm31 FR,10 after-core gồm9 FR+TR-001,1 conditional FR-039; không69 feature hoặc xác nhận fit400h. Full scope đổi021/media033/wishlist034/NCC035/cảnh báo036/dashboard037/review038/export040/stacking041 không bị bỏ vì chưa core. Không hứa notification/email/SMS thật khi FR-039 chưa chọn.

Master prompt ưu tiên Next.js/TypeScript/Tailwind/shadcn-ui/PostgreSQL/Prisma/Auth.js hoặc giải pháp phù hợp/Zod/React Hook Form/Recharts/Docker Compose/Vitest hoặc Jest/Playwright/GitHub Actions. Đây là định hướng nguồn cho phase thiết kế/triển khai, **chưa chọn phiên bản/cài đặt/khẳng định tương thích** ở bước 04.02. Khi thay công nghệ cần decision có lý do, chưa dựng stack hoặc dịch vụ trả phí.

**Cập nhật bước 06.01 / DEC-088:** theo gợi ý MongoDB và ưu tiên kiến trúc đơn giản của người dùng, hướng hiện hành là một ứng dụng Next.js/TypeScript, Node.js + MongoDB Node.js driver, dự kiến Vercel/Atlas; thay định hướng PostgreSQL/Prisma ở snapshot trên. [Kiến trúc hiện hành](../06-system-design/SYSTEM_ARCHITECTURE.md#architecture-decision) giữ nguyên yêu cầu nghiệp vụ/quyền/tính nhất quán; chưa cài stack, dựng UI, chạy DB/báo cáo hoặc qua gate8.

Chưa có số concurrency/dataset/workload/ngưỡng response/RPO/RTO/retention được thống nhất.400 request/tháng,60 mẫu/~240 SKU và mục tiêu6h→1h là giả định, không benchmark hệ thống. Không chuyển ASM thành SLA. Không hứa bán offline, real-time carrier hoặc báo cáo pháp định.

## Giao diện ngoài và hợp đồng thông tin mức phân tích

| Biên | Input/output cần có | Lỗi/giới hạn và quyền |
|---|---|---|
| Web/POS ↔ dịch vụ ứng dụng | Actor/context, đối tượng/bản/ý định/tham chiếu nguồn; nội dung tổng/consent; kết quả rõ/thiếu/đang tra và tham chiếu | Server tái kiểm quyền/đối tượng/policy/phiên bản, không tin giá/quyền/owner ID từ client; không cấp endpoint cụ thể ở SRS |
| Mock thanh toán ↔ ứng dụng | Khoản/đơn/ý định gốc, event ID nguồn, số tiền/loại/mốc/kết quả; nguồn đáng tin theo cơ chế thiết kế sau | Lặp/ngoài thứ tự/trái nội dung/chậm/mất ACK phải tra; return page/ảnh không chứng minh thu; không thu/hoàn thật |
| Mock carrier ↔ ứng dụng | Kiện/đơn/bản/mốc bàn giao, event nguồn/trạng thái/lý do, kết quả chặn/đối soát liên quan | ACK yêu cầu khác kết quả, giao khác COD về; giữ phản ánh khách trái nguồn, hàng quay về chưa là nhận/đạt |
| Chứng từ nhập/NCC/bảng COD qua người | Nguồn chứng từ, dòng/SKU/lần nhận, dự kiến/thực/đạt/lỗi/thiếu; gross/phí/net và các mốc | Không đoán SKU gần giống hoặc sửa phiếu gốc để che lệch; nhiều đợt khác retry; chưa API NCC/bank production |
| File xuất full scope | Bản định nghĩa/filter/kỳ/as-of/coverage, dòng nguồn/tổng, actor/quyền và dữ liệu text | Cùng định nghĩa report; không lộ cột nhạy cảm/công thức text thực thi; file lỗi/quyền thu hồi không công bố thành công |
| Auth/config/data bootstrap | Tài khoản/role grant và trạng thái, cấu hình mẫu không secret, migration/seed có nguồn | Không log verifier/token/PII thật, không chọn giải pháp tự chế bảo vệ mật khẩu; dùng thư viện xác thực/băm đã được chọn ở thiết kế |

## Ràng buộc nghiệp vụ xuyên luồng

Xem/giỏ/báo giá chưa giữ SKU/chiếm quota. Chốt đơn/SKU/quota/snapshot chung tại lúc ghi; query trước không bảo đảm thắng tranh chấp. Q là hàng đủ điều kiện còn shop gồm R đã dành, A=Q−R; H cách ly/chờ kiểm và I đang về ngoài Q. Nhả trước xuất giảm R, không tăng Q; xuất giảm Q/R đúng phần một lần; hàng về phải nhận/kiểm H→Q có nguồn, không nhả R đã kết thúc rồi nhập hai lần. Đây là ký hiệu phân tích, chưa schema lưu trữ.

Giữ8 trạng thái đơn Pending/Confirmed/Processing/Shipping/Delivered/Completed/Cancelled/Returned, điều kiện/mapping còn Proposed. Việc chờ, payment, shipment và reservation là trục riêng, không thêm trạng thái đơn thứ chín. Request hủy/ACK chưa thành công; quyền giao và hủy không được tác động trái nhau. Bàn giao bất định có thể hàng đã ra shop dù Shipping chưa ghi, không nhả/giao lại mù.

Giá/chênh/phí/giảm/địa chỉ tại chốt là snapshot, không đè bởi catalogue hiện tại. Core một mã cấp đơn có tương thích giảm sản phẩm, full stacking cần rule/basis/thứ tự/cap/phân bổ riêng. Hoàn cần khoản thu có nguồn−đã hoàn−nghĩa vụ đang xử lý, quyền hợp lệ và kết quả mock; chưa rõ không hoàn lại/giả0 hoặc tự phục hồi đơn vì tiền muộn. Report giữ grain/kỳ/as-of/coverage, gross/phí/net tách riêng.

## Hành vi lỗi, trạng thái kết quả và dữ liệu

| Loại tình huống | Hành vi yêu cầu | Dữ liệu/bằng chứng phải giữ |
|---|---|---|
| Sai dữ liệu/thiếu policy | Chỉ rõ trường/điều kiện, không tác động nhạy cảm, giữ nội dung nhập phù hợp để sửa | Input hợp lệ để giữ, mã/lý do lỗi nghiệp vụ, phần policy chưa rõ; không phản hồi secret |
| Sai quyền/đối tượng/phiên hết hạn | Từ chối ở server, không tiết lộ dữ liệu người khác qua nội dung lỗi | Actor/context và loại hành động bị từ chối phù hợp, audit đã lọc; UI ẩn nút chưa đủ |
| Bản cũ/đồng thời thua | Không overwrite/tự retry tác động; trả điều biết được và đường tải/tra bản gốc | Version/ý định/nguồn, kết quả gốc hoặc chờ; chưa chốt HTTP code hay lock implementation |
| Kết quả đã rõ gửi lại | Trả/đối chiếu kết quả cùng ý định, không thêm effect | Tham chiếu gốc/kết quả, không gộp hai giao dịch thật chỉ vì cùng số tiền |
| Timeout/ghi dở/nguồn trái nhau | Không báo thành công hoặc rollback giả; giữ đường tra/reconcile/case có người nhận | Mốc xảy ra/ghi, nguồn đã biết, tác động từng phần và việc còn lại; không tạo mới để né unknown |
| Không có kết quả vs nguồn chưa đủ | Empty được xác minh khác query lỗi/missing/pending; không điền0 như actual | Bộ lọc/coverage/phần thiếu/as-of và trạng thái query |

Thông tin định danh đối tượng/nguồn/bản/ý định, MoneyVND chính xác, lượng SKU, occurred/recorded, ownership/actor/audit phải được mô tả thống nhất trong Data Dictionary của lượt này. Kiểu logic/retention/nullability theo nguồn, chưa chọn SQL type/index/API JSON enum. Dữ liệu ví dụ chỉ SIM, không seed toàn bộ demo hoặc PII thật.

## Danh mục41 FR trong SRS

Danh mục normative lấy trực tiếp CSV; FRD phân rã hành vi/biên/kiểm dự kiến trong cùng bước 04.02, không tạo FR mới hoặc bỏ full scope. NFR toàn cục áp dụng cho các luồng liên quan dù bảng không lặp hết.

| ID | Năng lực bắt buộc ở mức catalogue | Priority / release | Status / OQ trực tiếp |
|---|---|---|---|
| [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001) | Cho người đủ quyền quản lý danh mục, mẫu, SKU/màu/size, ảnh có nguồn và bảng đo gắn mẫu; không tự sinh tổ hợp không kinh doanh hoặc xóa dấu vết hàng đã phát sinh. | Must Have / Core | Needs clarification; OQ-017 |
| [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002) | Cung cấp trang chủ, danh mục, tìm kiếm, lọc giá/size/màu/danh mục, sắp xếp và chi tiết có ảnh/size guide để chọn đúng biến thể; kết quả rỗng không giả có hàng. | Must Have / Core | Needs clarification; OQ-017 |
| [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003) | Hiển thị lượng sẵn bán theo SKU cùng phân biệt đã dành/chờ kiểm/đang về cho vai trò phù hợp; kiểm lại tại cam kết thay vì coi màn hình tra cứu là đảm bảo giữ hàng. | Must Have / Core | Needs clarification; OQ-001;OQ-010 |
| [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004) | Cho nhân viên ghi yêu cầu quầy/social, thông tin đủ/thiếu, người phụ trách ban đầu, kết quả và liên kết ý định mua với đơn; giữ cả trường hợp không thành và tránh coi mỗi tin nhắn là một request. | Must Have / Core | Needs clarification; OQ-002 |
| [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005) | Cho người đủ quyền tra/tạo/cập nhật hồ sơ, liên kết đơn khi đủ căn cứ và xác nhận địa chỉ hiện tại; giữ ca ẩn danh/không chắc riêng, không tự gộp theo số dùng chung. | Must Have / Core | Needs clarification; OQ-018 |
| [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006) | Tạo đơn từ dữ liệu mua được kiểm tra, giữ SKU/số lượng/giá/giảm/phí/địa chỉ tại thời điểm xác nhận và nguồn yêu cầu; không cập nhật lịch sử theo giá catalogue mới. | Must Have / Core | Needs clarification; OQ-002;OQ-003;OQ-004 |
| [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007) | Có hàng đợi theo người phụ trách hiện hành, việc chờ/lý do và lịch sử giao/nhận; không đồng nhất người tạo với người đang xử lý. | Should Have / Core | Needs clarification; OQ-003;OQ-006 |
| [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008) | Cho thêm/xóa/đổi số lượng SKU trong giỏ và xem tổng dự kiến; kiểm điều kiện/số lượng, không giữ tồn chỉ do xem hoặc thêm giỏ. | Must Have / Core | Needs clarification; OQ-001;OQ-004 |
| [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009) | Thu thông tin giao/nhận và phương thức tiền phù hợp, hiển thị nội dung/tổng để xác nhận, trả tham chiếu đơn hoặc kết quả chưa rõ có thể tra; không tự tạo cam kết từ giỏ. | Must Have / Core | Needs clarification; OQ-001;OQ-004;OQ-014 |
| [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010) | Tại mốc xác nhận hợp lệ, kiểm và dành lượng dùng chung trước hứa; nhả theo kết quả/hết hạn được đặc tả, không âm và không hứa hàng đang về. | Must Have / Core | Needs clarification; OQ-001;OQ-014;OQ-019 |
| [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011) | Cho nhân viên tạo bán tại quầy, tra SKU, áp giá/ưu đãi, ghi thu mô phỏng và giao hàng bằng cùng nguồn tồn và kiểm soát core; không có sổ tồn riêng hoặc bán offline được hứa sẵn. | Must Have / Core | Needs clarification; OQ-001;OQ-014 |
| [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012) | Ghi phương thức/nghĩa vụ phải thu và tham chiếu xác nhận thu hợp lệ cho tiền mặt quầy hoặc COD; giao xong không tự thành shop đã nhận tiền, không thu tiền thật. | Must Have / Core | Needs clarification; OQ-005;OQ-019 |
| [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013) | Kết nối mock/sandbox được chọn để ghi kết quả thu, chờ xác minh, thất bại và đến muộn theo tham chiếu; tra kết quả trước gửi lại, không báo thành công chỉ dựa màn hình quay về. | Must Have / Core | Needs clarification; OQ-014;OQ-019 |
| [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014) | Cho vai trò hợp lệ xác nhận, xử lý, đóng gói/bàn giao và theo dõi lịch sử; đặc tả chuyển giữa Pending, Confirmed, Processing, Shipping, Delivered, Completed, Cancelled, Returned theo điều kiện và nguồn, tách giao/tiền/việc chờ. | Must Have / Core | Needs clarification; OQ-003;OQ-013;OQ-020 |
| [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015) | Nhận yêu cầu hủy gắn đơn, kiểm mốc; sau bàn giao theo dõi tác vụ chặn/xác minh với kết quả thành công/thất bại/chưa rõ; chỉ tác động đơn/kho/tiền khi đủ căn cứ. | Must Have / Core | Needs clarification; OQ-007;OQ-010;OQ-013 |
| [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016) | Áp điều kiện sửa theo trường/mốc/quyền, kiểm bản hiện hành và tác động giá/kho/phiếu bàn giao; giữ trước/sau/lý do, không đổi lịch sử ngầm. | Must Have / Core | Needs clarification; OQ-003;OQ-006 |
| [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017) | Tính tiền hàng/giảm/phí/tổng từ điều kiện có hiệu lực; core một mã cấp đơn với bảng tương thích giảm cấp sản phẩm, minimum/cap/thời hạn; giải thích mã bị từ chối và giữ căn cứ giá. | Must Have / Core | Needs clarification; OQ-004 |
| [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018) | Kiểm quota tổng/theo khách cùng cam kết sử dụng, tránh vượt quota khi đồng thời; khôi phục/không khôi phục theo kết quả hủy/hoàn đã đặc tả, tránh hiệu ứng lặp. | Must Have / Core | Needs clarification; OQ-004;OQ-019 |
| [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019) | Cho người đủ quyền tạo/cập nhật/hiệu lực/ngừng chương trình và mã theo loại được đặc tả, giữ thay đổi có lịch sử; core hỗ trợ bộ điều kiện tối thiểu, không sửa lịch sử đơn đã chốt. | Must Have / Core | Needs clarification; OQ-004;OQ-006 |
| [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020) | Ghi mọi yêu cầu kể cả bị từ chối, liên kết đơn/dòng/SKU, kiểm điều kiện và tình trạng hàng; phần hàng nhận về chưa đạt không tự sẵn bán; lưu quyết định và lựa chọn khách. | Must Have / Core | Needs clarification; OQ-007;OQ-010 |
| [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021) | Hỗ trợ workflow đổi theo quyết định đủ điều kiện: kiểm/giữ SKU thay thế trước hứa, ghi liên kết hàng cũ/mới, chênh lệch và lựa chọn chờ/mẫu khác/hoàn có consent khi hết hàng. | Should Have / Full scope after core | Needs clarification; OQ-007;OQ-010 |
| [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022) | Theo dõi đề nghị/duyệt/thực hiện/kết quả hoàn mock toàn phần hoặc một phần theo số còn được hoàn và nguồn giao dịch; nhánh chưa rõ không tự ghi hoàn tất, không tự cộng hàng. | Must Have / Core | Needs clarification; OQ-007;OQ-019 |
| [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023) | Ghi chứng từ dự kiến/thực nhận theo SKU, phần đạt/cách ly/thiếu và tham chiếu nguồn; chỉ đưa phần đủ điều kiện vào lượng bán, không copy số phiếu để che lệch. | Must Have / Core | Needs clarification; OQ-006;OQ-010;OQ-017 |
| [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024) | Cho ghi số kiểm theo SKU, đối chiếu sổ, đề nghị/duyệt/thực hiện điều chỉnh có lý do và chứng cứ; không sửa trực tiếp số tổng để khớp mong muốn. | Must Have / Core | Needs clarification; OQ-006;OQ-010 |
| [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025) | Ghi lịch sử tăng/giảm/dành/nhả/cách ly theo SKU với loại tác động, lượng, actor, nguồn chứng từ/tham chiếu; tra được trước/sau và không xóa dấu vết đã phát sinh. | Must Have / Core | Needs clarification; OQ-010;OQ-011 |
| [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026) | Gắn nguồn thu/hoàn mock và bảng COD với đơn, phí/khấu trừ, ngày sự kiện/ngày ghi, khoản chờ và kết quả kiểm lệch; không nhân khoản thu khi nhận lặp. | Must Have / Core | Needs clarification; OQ-005;OQ-019 |
| [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027) | Cung cấp số bán/hủy/hoàn và tiền theo công thức/kỳ được đặc tả, lọc kênh/thời gian và mở dòng nguồn; thể hiện phần thiếu/chờ, không gọi báo cáo kế toán pháp định. | Must Have / Core | Needs clarification; OQ-005;OQ-012 |
| [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028) | Ghi mốc thực xảy ra nếu có nguồn và mốc được hệ thống ghi nhận riêng, nguồn/actor và lịch sử bổ sung; mốc thiếu được đánh dấu, không tự dùng giờ nhập thay giờ thực tế. | Must Have / Core | Needs clarification; OQ-011 |
| [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029) | Cung cấp đăng ký/đăng nhập/đăng xuất, hồ sơ/địa chỉ, lịch sử/chi tiết đơn thuộc mình; hỗ trợ Guest theo ranh giới thiết kế, không bắt account cho nhân viên ghi khách quầy. | Must Have / Core | Needs clarification; OQ-018 |
| [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030) | Cho người đủ quyền quản lý hồ sơ/tài khoản nhân viên, trạng thái và tập quyền theo Admin/Store Manager/Sales Staff/Warehouse Staff/Customer/Guest; ORD dùng quyền nhiệm vụ phù hợp, không tự thêm role hoặc headcount. | Must Have / Core | Needs clarification; OQ-006 |
| [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031) | Có trang chính sách giao/đổi trả, liên hệ và giới thiệu MODEVA, công bố rõ thông tin mô phỏng và điều kiện đã chốt; chưa rõ thì không hứa thời hạn/miễn phí hoặc carrier SLA. | Must Have / Core | Needs clarification; OQ-010;OQ-013 |
| [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032) | Gắn phản ánh chưa nhận với nguồn báo đã giao, người kiểm, việc chờ và bằng chứng/kết luận đủ quyền; không tự sửa giao/hoàn để đóng hồ sơ. | Must Have / Core | Needs clarification; OQ-020 |
| [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033) | Cho tổ chức sản phẩm vào bộ sưu tập và quản trị thứ tự/hiển thị media theo quyền, giữ nguồn/quyền sử dụng và xử lý nội dung ngừng công bố; bổ sung ngoài ảnh SKU core. | Should Have / Full scope after core | Needs clarification; OQ-017 |
| [FR-034](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-034) | Cho khách lưu/bỏ SKU hoặc sản phẩm yêu thích theo mô hình sẽ chốt và xem lại; không giữ tồn hoặc hứa giá do đã lưu. | Won't Have (core) / Full scope after core | Proposed; None |
| [FR-035](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-035) | Quản lý nhà cung cấp/đơn mua, lượng đặt/đang về và liên kết các lần nhận; không cộng tồn sẵn bán từ đơn mua chưa nhận. | Should Have / Full scope after core | Needs clarification; OQ-017 |
| [FR-036](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-036) | Cho quản lý thiết lập ngưỡng theo SKU và xem cảnh báo dựa trên lượng đã định nghĩa, phân biệt đã dành/đang về; cảnh báo không tự tạo đơn mua hoặc dự báo AI. | Should Have / Full scope after core | Needs clarification; OQ-008;OQ-017 |
| [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037) | Bổ sung biểu đồ ngày/tháng/năm, sản phẩm bán chạy, tồn và đủ chỉ số quản trị Phase 5 sẽ đặc tả, tái dùng định nghĩa số gốc và cho truy dòng nguồn; không tạo công thức cạnh tranh báo cáo core. | Should Have / Full scope after core | Needs clarification; OQ-005;OQ-008 |
| [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038) | Cho khách đủ điều kiện đánh giá sản phẩm đã mua; quản trị kiểm duyệt có dấu vết/quyền, không tự xóa lịch sử để làm đẹp điểm. Điều kiện mua hợp lệ, sửa/ẩn và dữ liệu nhận dạng cần đặc tả. | Won't Have (core) / Full scope after core | Needs clarification; OQ-024 |
| [FR-039](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-039) | Nếu được chọn trong thiết kế, gửi hoặc mô phỏng thông báo theo sự kiện/kênh/consent đã chốt, có kết quả gửi/chờ/lỗi và chống gửi lặp; không coi gửi thông báo là đã đổi trạng thái đơn. | Could Have / Conditional design | Needs clarification; OQ-023 |
| [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040) | Xuất dữ liệu theo quyền, bộ lọc/kỳ và định nghĩa số nguồn; file đọc được, số tổng đối chiếu được và dữ liệu văn bản không được thực thi như công thức ngoài ý muốn. | Should Have / Full scope after core | Needs clarification; OQ-005;OQ-006 |
| [FR-041](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-041) | Bổ sung tổ hợp nhiều ưu đãi/mã trong full scope theo bảng tương thích, thứ tự áp dụng, cơ sở tính, trần/quota và phân bổ hoàn đã đặc tả; từ chối tổ hợp không cho phép, giữ căn cứ quyết định giá. Không mở cộng mọi mã hoặc bỏ mô hình một mã core ngầm. | Should Have / Full scope after core | Needs clarification; OQ-004 |

## 15 NFR và tiêu chí đo/xác minh dự kiến

Mỗi mục nêu đại lượng/đối chứng/kết quả mong đợi và điểm chưa đủ để kết luận đạt. Mức0 vi phạm dưới đây là invariant trực tiếp của yêu cầu, không SLA hiệu năng tự đặt. NFR-010/011 nay có target demo theo SIM-COM-12; các unresolved dưới đây ghi rõ overlay hiện hành. Chưa đo tải/restore hoặc có SLA production. Mọi phép kiểm sản phẩm Not Run.

<a id="nfr-001"></a>
### NFR-001 — Kiểm quyền server và sở hữu đối tượng

**Yêu cầu nguồn:** Mọi API/thao tác nhạy cảm phải kiểm vai trò/quyền và phạm vi đối tượng ở server, gồm hành động bị từ chối; khách chỉ truy cập dữ liệu được phép, không dựa vào ẩn nút.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [WORKSHOP_NOTES.md#wsd-005](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-005). **Parent/BO:** SHR-008 / BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Quyết định cho phép/từ chối theo role/capability, đối tượng, ownership/phân công và mốc ở server.

**Đại lượng/mẫu số:** Số thao tác trái quyền làm lộ/đổi dữ liệu; số ô role×action×object-scope đã kiểm trên toàn ô cần kiểm sau baseline matrix.

**Kết quả mong đợi:** 0 truy cập/tác động trái quyền trong tập kiểm; action chưa có grant/policy rõ mặc định từ chối. Customer đổi object ID không đọc đơn người khác; không chỉ ẩn nút.

**Phương pháp/bằng chứng tương lai:** Gửi yêu cầu trực tiếp bỏ qua UI, đổi object/role/version, quyền bị thu giữa phiên; đối chiếu audit và dữ liệu trước-sau, không dùng account kỹ thuật làm business approval.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-FND-05 + SIM-COM-11: C-authority/grants và scopes; role kỹ thuật không business. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-006. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-002"></a>
### NFR-002 — Audit thay đổi nhạy cảm

**Yêu cầu nguồn:** Nhóm thao tác sửa đơn/giá, kho, voucher, đổi/trả/hoàn và phân quyền phải có actor, nguồn, trước/sau phù hợp, lý do/kết quả và lịch sử tra được; không chứa mật khẩu/token.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [WORKSHOP_NOTES.md#wsd-005](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-005). **Parent/BO:** SHR-008 / BO-009;BO-002. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Audit cho nhóm sửa đơn/giá, kho, voucher, hậu mãi và phân quyền, kể cả từ chối phù hợp.

**Đại lượng/mẫu số:** Nhóm thao tác nhạy cảm có audit đủ actor/nguồn/trước-sau/lý do/kết quả trên toàn nhóm được liệt kê; số bản ghi chứa secret/PII thật.

**Kết quả mong đợi:** Từng tác động đã xác nhận truy được về nguồn/actor/mốc/bản; từ chối có dấu vết phù hợp;0 secret/verifier/token trong log. Không sửa/xóa audit để làm đẹp kết quả.

**Phương pháp/bằng chứng tương lai:** Thực hiện thao tác mẫu mỗi nhóm và thất bại/deny, kiểm log với nguồn và before-after; rà lọc dữ liệu thay vì dump nguyên request/credential.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-11: audit nghiệp vụ90ngày, auth7ngày; chưa purge nghĩa vụ pending. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-006. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-003"></a>
### NFR-003 — Toàn vẹn thay đổi nhiều thành phần

**Yêu cầu nguồn:** Thay đổi liên quan đơn, cam kết tồn, quota và tiền mock phải có ranh giới nhất quán: hoàn tất đủ tác động hoặc không để cập nhật dở; xác định cơ chế bù nếu vượt một giao dịch nội bộ.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [OBSERVATION_NOTES.md#obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003). **Parent/BO:** SHR-001;SHR-006;SHR-008 / BO-001;BO-007;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Trạng thái đơn/snapshot, phần dành SKU/quota, nghĩa vụ tiền và journal tác động có nguồn.

**Đại lượng/mẫu số:** Số cam kết bị ghi dở không có recovery/compensation được theo dõi; sai lệch giữa các phần của cùng operation/version.

**Kết quả mong đợi:** Không báo hoàn tất khi chưa đủ tác động; invariant đơn-SKU-quota giữ ở ranh giới nội bộ. Qua biên ngoài giữ ý định/nguồn và đường bù/đối soát, không giả atomic với giao vật lý.

**Phương pháp/bằng chứng tương lai:** Lập fault points trước/sau mỗi bước ghi, timeout/late source, đối chiếu từng component và tác động bù theo căn cứ; cơ chế transaction/outbox cụ thể ở thiết kế.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-03/06/09 + Mongo fence/atomic boundary. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-001;OQ-004;OQ-019. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-004"></a>
### NFR-004 — Hiệu ứng một lần khi nhận lại

**Yêu cầu nguồn:** Cùng một ý định thao tác/sự kiện có tham chiếu gốc không được tạo thêm đơn, giữ/nhả, thu/hoàn hoặc lượt dùng voucher khi gửi lại; kết quả chưa rõ phải có đường tra/xác minh.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [OBSERVATION_NOTES.md#obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003). **Parent/BO:** SHR-003;SHR-008 / BO-001;BO-004;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Cùng ý định/tham chiếu gốc và cùng event nguồn được nhận lại.

**Đại lượng/mẫu số:** Số hiệu ứng mới khi replay cùng việc đã rõ; số distinct operation/event bị gộp nhầm.

**Kết quả mong đợi:** 0 đơn/R/lượt/thu/hoàn/nhập/xuất mới do replay đã rõ; hai khoản thật khác ID dù bằng tiền vẫn giữ. Trùng key khác payload phải kiểm xung đột, không trả thành công giả.

**Phương pháp/bằng chứng tương lai:** Replay trước/sau ACK/mất ACK và cùng key khác nội dung, tách người dùng retry với hai ý định thực; so journal/ledger/counters trước-sau.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-FND-07/08 và SIM-COM-06/09: key/version/current authorization/lookup gốc; chưa rõ giữ intent/P. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-014;OQ-019. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-005"></a>
### NFR-005 — An toàn cam kết đồng thời

**Yêu cầu nguồn:** Các cam kết đồng thời không được vượt lượng SKU/quota được phép hoặc đưa lượng sẵn bán âm; phải từ chối/xác minh kết quả thua tranh chấp theo policy.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [OBSERVATION_NOTES.md#obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003). **Parent/BO:** SHR-001;SHR-006 / BO-001;BO-007. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-021](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-021); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Hai hay nhiều ca tranh cùng SKU/lượt hợp lệ tại thời điểm cam kết.

**Đại lượng/mẫu số:** Q/R/A, reserved/used quota trước-sau và số cam kết thành công so giới hạn nguồn; không dùng số lần request như lượng bán.

**Kết quả mong đợi:** Không A âm/không vượt quota hoặc hứa cùng chiếc cho hai ca; bên thua có kết quả từ chối/chưa rõ có nguồn, quầy không mặc định ưu tiên.

**Phương pháp/bằng chứng tương lai:** Dựng fixture chiếc/lượt cuối, đồng bộ điểm tranh chấp khi có sản phẩm; kiểm lịch sử và bất định, không lấy sequential walkthrough làm concurrency test.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-03/07 + Q≥R/quota guards, không ưu tiên quầy. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-001;OQ-004. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-006"></a>
### NFR-006 — Bảo vệ dữ liệu và thông tin đăng nhập

**Yêu cầu nguồn:** Giới hạn dữ liệu theo mục đích/quyền, không công bố PII/secret thật; mật khẩu dùng thư viện băm phù hợp, secret qua cấu hình và log được lọc; chốt lưu giữ/xóa dữ liệu ở thiết kế.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [WORKSHOP_NOTES.md#wsd-005](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-005). **Parent/BO:** SHR-005;SHR-008 / BO-006;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Phân loại field công khai/nội bộ/nhạy cảm, dữ liệu credential/secret trong cấu hình và log.

**Đại lượng/mẫu số:** Số exposure không được phép trong response/log/export/demo; coverage field nhạy cảm và đường truy cập đã rà.

**Kết quả mong đợi:** 0 PII/secret thật công bố; không trả/log credential verifier hoặc token. Mật khẩu qua thư viện băm/xác thực phù hợp đã được chọn ở thiết kế, không tự xây cơ chế bảo vệ.

**Phương pháp/bằng chứng tương lai:** Rà quyền field/object, cấu hình mẫu và log đã lọc, khởi tạo/đăng xuất/thu hồi quyền theo thiết kế; dùng dữ liệu SIM, không tấn công hay phân tích nền tảng mật mã.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-FND-01…05/09 và SIM-COM-01/11: identity/session/library/Guest proof/masks; không link theo contact. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-006;OQ-018. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-007"></a>
### NFR-007 — Validation và phản hồi dữ liệu

**Yêu cầu nguồn:** Các trường/điều kiện nghiệp vụ phải được kiểm ở server và phản hồi client có thể hiểu; không chấp nhận dữ liệu sai qua API dù UI đã chặn, giữ nội dung người dùng khi sửa lỗi phù hợp.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-002;SHR-008 / BO-002;BO-003;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Server từ chối lượng/tiền/đối tượng/bản/quan hệ sai và trả lỗi người dùng hiểu.

**Đại lượng/mẫu số:** Ca sai/biên có kết quả đúng trên tập field/constraint đã baseline; số dữ liệu sai lọt qua khi bỏ chặn client.

**Kết quả mong đợi:** Lượng giao dịch dương theo loại, số tiền không âm ngoài loại điều chỉnh có định nghĩa; mã/object sai không ghi effect. Từng lỗi gắn điều kiện/field phù hợp, không mất toàn bộ nội dung nhập an toàn.

**Phương pháp/bằng chứng tương lai:** Gửi dữ liệu thiếu/sai kiểu/boundary/quan hệ/bản, UI bypass và input tiếng Việt; kiểm dữ liệu gốc không bị đổi khi fail.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-FND-06 + SIM-COM-01/02 + BRL-039: bounds/valid request/rounding. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-002;OQ-003;OQ-004. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-008"></a>
### NFR-008 — Responsive và accessibility cơ bản

**Yêu cầu nguồn:** Luồng core dùng được trên desktop/tablet/mobile, có nhãn trường, focus/keyboard và lỗi/loading/empty rõ; không dùng màu làm tín hiệu duy nhất; tiêu chí chi tiết chốt Phase 7. Hành động quan trọng có bước xác nhận hiển thị tác động, không chỉ nút đồng ý chung chung.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-002;SHR-009 / BO-002;BO-003. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Luồng core ở desktop/tablet/mobile, focus/keyboard/nhãn trường và trạng thái loading/empty/error/unknown.

**Đại lượng/mẫu số:** Tác vụ dùng bàn phím/thiết bị trong tập thiết kế có thể hoàn tất và lỗi được hiểu; lỗi bị che/chỉ màu hoặc mất focus.

**Kết quả mong đợi:** Mỗi thao tác quan trọng thể hiện tác động/đối tượng/tổng trước xác nhận; không chỉ màu, không toast thành công khi unknown. Các viewport/tác vụ/bộ tiêu chí cần baseline trước kết luận.

**Phương pháp/bằng chứng tương lai:** Thử tác vụ và keyboard/focus/nhãn trên ma trận thiết bị/viewport sau thiết kế Phase7, ghi issue/evidence; không suy usability đạt từ persona/ảnh đẹp.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: Design System +44Screen IDs; viewport320/390/768/1024/1440, keyboard/validation/unknown/focus; không fullWCAG claim. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-015. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-009"></a>
### NFR-009 — Phục hồi thao tác chưa rõ

**Yêu cầu nguồn:** Khi mất kết nối hoặc nguồn mock chưa rõ, không báo thành công giả hay tự gửi lại tác động nhạy cảm; giữ tham chiếu và đường xác minh/tiếp tục an toàn, không cam kết bán offline.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [OBSERVATION_NOTES.md#obs-003](../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-003). **Parent/BO:** SHR-003 / BO-001;BO-003;BO-004. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013), [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Ý định/nguồn/kết quả biết được sau timeout, chưa rõ hoặc mất kết nối.

**Đại lượng/mẫu số:** Số thao tác bị gửi/áp lại mù hoặc báo thành công/rollback không có nguồn; coverage fault points/đường tiếp tục.

**Kết quả mong đợi:** 0 kết luận chắc chắn giả trong tập kiểm; giữ tham chiếu/việc tra, replay không lặp effect; không hứa tiếp tục bán offline.

**Phương pháp/bằng chứng tương lai:** Mất kết nối trước gửi/sau ghi/trước ACK, nguồn đến muộn/trái thứ tự; đối chiếu state từng phần và hướng reconcile, cùng operation gốc.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-03/06/09: unknown không coi failed/0; lookup cũ, không retry effect mù. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-014;OQ-019. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-010"></a>
### NFR-010 — Ngân sách hiệu năng theo tải

**Yêu cầu nguồn:** Danh sách dữ liệu phải phân trang thay vì tải toàn bộ cho một trang. Phải xác định và đo ngưỡng phản hồi cho tra cứu, checkout và báo cáo dưới bộ tải/dataset/cấu hình tái lập; chỉ kết luận đạt khi percentile, warm-up và ngưỡng OQ-021 đã chốt, không lấy thao tác nhanh bằng mắt làm bằng chứng.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [WORKSHOP_NOTES.md#wsd-006](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-006). **Parent/BO:** SHR-002;SHR-004 / BO-003;BO-005. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Thời gian phản hồi server/end-to-end, tỷ lệ lỗi, dữ liệu/trang và tài nguyên dưới tải tái lập.

**Đại lượng/mẫu số:** Latency từng tác vụ/percentile; số mẫu/lỗi/request/phiên, warm-up/cache và cấu hình/dataset/network được ghi; page size có giới hạn và không tải toàn bộ vào một trang.

**Kết quả mong đợi:** Target SIM-COM-12 cho240SKU/300orders/50profiles/5staff, profile4vCPU/8GB,10clients, ít nhất1000requests; warmup60s/measure300s. p95 successful read≤800ms/checkout≤1500ms/report≤2000ms,5xx≤1% từng nhóm; expected4xx riêng, không success=N/A/Blocked. Phân trang20/max50; ghi workload/versions/network/throughput thật; chưa đo.

**Phương pháp/bằng chứng tương lai:** Sau có sản phẩm, đo tra SKU/checkout/report bằng harness và dataset/cấu hình/policy đã duyệt, lưu raw samples/aggregation; không chạy benchmark giả trên Markdown.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-12: dataset/tài nguyên/window/p95/error budget demo đã chọn; chưa benchmark. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-021. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-011"></a>
### NFR-011 — Sao lưu và khôi phục kiểm chứng được

**Yêu cầu nguồn:** Dữ liệu/cấu hình cần có quy trình sao lưu và khôi phục được thử trên môi trường tách, kiểm số lượng/liên kết/invariant; RPO/RTO, retention và dữ liệu cần bảo vệ chốt tại OQ-022.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-004;SHR-008 / BO-001;BO-005;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Bộ sao lưu dữ liệu/config/asset có phạm vi/quyền và bản restore môi trường tách.

**Đại lượng/mẫu số:** RPO bằng độ lệch mốc dữ liệu phục hồi so điểm sự cố; RTO từ bắt đầu phục hồi đến đủ điều kiện dùng; số count/link/invariant sai sau restore.

**Kết quả mong đợi:** Target demo SIM-COM-12: backup daily và trước seed/migration, RPO24h/RTO60phút,7dailycopies. Restore isolated replica set, so counts/references/Q≥R/budget/ledger/source/policy/assets/config; secret backup có quyền riêng khôngGit. Ưu tiên quiesced dump/restore, ghi thời gian/kết quả thật sau code; chưa backup/restore.

**Phương pháp/bằng chứng tương lai:** Khi được giao triển khai, lập backup/runbook/quyền, restore isolated và kiểm balances/journals/order-money/quota, lưu timestamp/evidence không chứa secret.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-12: RPO24h/RTO60phút/7dailycopies và scope restore đã chọn; chưa backup/restore. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-022. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-012"></a>
### NFR-012 — Tiếng Việt và quy ước hiển thị

**Yêu cầu nguồn:** Hiển thị/nhập tiếng Việt Unicode, tiền VNĐ và ngày giờ theo quy ước được đặc tả; tính tiền không mất độ chính xác do biểu diễn, làm tròn/thuế/phí chờ policy.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-002;SHR-006 / BO-002;BO-005;BO-007. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Unicode tiếng Việt, tiền VNĐ và mốc thời gian có quy ước/bản định nghĩa.

**Đại lượng/mẫu số:** Ca roundtrip ký tự và tính tiền so phép tính độc lập; sai lệch hiển thị/tổng do representation/format/timezone.

**Kết quả mong đợi:** Không mất dấu hoặc sai tổng do biểu diễn tiền;450k lịch sử không bị đổi vì giá hiện hành. Thời điểm chưa biết giữ missing, timezone/rounding/thuế-phí phải dùng policy chốt.

**Phương pháp/bằng chứng tương lai:** Roundtrip input/lưu/đọc/xuất khi có ứng dụng, số tiền biên và khác kỳ/as-of; so dữ liệu logic với hiển thị, không tự chọn SQL type hoặc timezone tại SRS.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-02/10 và MoneyVnd/SignedMoneyVnd: integer, snapshot, UTC/Asia_Ho_Chi_Minh, kỳ half-open; không thuế/pháp định. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-004;OQ-011. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-013"></a>
### NFR-013 — Chạy lại môi trường và dữ liệu

**Yêu cầu nguồn:** Ứng dụng phải chạy được theo hướng dẫn Windows/Docker Compose với cấu hình mẫu .env.example không secret; migration/seed có thể chạy theo quy trình an toàn, dùng database thật, không hardcode thay dữ liệu.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-008;SHR-009 / BO-002;BO-009. **Priority/Status:** Must Have / Proposed.

**Áp dụng tối thiểu:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Hướng dẫn Windows/Docker Compose, cấu hình mẫu, migration và seed an toàn trên database thật.

**Đại lượng/mẫu số:** Số bước có thể chạy lại từ môi trường sạch theo README; lỗi/mất dữ liệu do migration/seed lặp và hardcode thay storage.

**Kết quả mong đợi:** Ứng dụng sau gate dựng lại được theo hướng dẫn với DB/migration thật, cấu hình mẫu không secret; seed có nguồn và không phá dữ liệu ngoài bộ demo. Không thành công giả khi DB chưa dùng được.

**Phương pháp/bằng chứng tương lai:** Khi đến phần dev/deploy, dựng clean environment và thực hiện theo hướng dẫn, chạy quy trình seed an toàn/kiểm liên kết; ghi build/version/log phù hợp.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: Một Next.js/Node/Mongo replica set; checklist setup/migration/runbook và test sau implementation. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** None. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-014"></a>
### NFR-014 — Nguồn và quyền sử dụng asset

**Yêu cầu nguồn:** Ảnh/media được đưa vào demo phải có nguồn và quyền sử dụng lưu trong credits, gắn đúng mặt hàng; không dùng ảnh không rõ quyền hoặc gán size guide như dữ liệu hãng đã xác nhận.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md). **Parent/BO:** SHR-001;SHR-008 / BO-001;BO-002;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-033](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-033), [FR-038](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-038); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Credits/source/quyền sử dụng, mapping asset/size guide đúng mẫu và lifecycle.

**Đại lượng/mẫu số:** Số asset có nguồn/quyền/credit và gắn đúng trên tổng asset công bố trong demo; ca thiếu quyền bị công bố.

**Kết quả mong đợi:** 0 asset không rõ quyền được công bố; placeholder/tự tạo ghi đúng loại, không gán dữ liệu hãng được xác nhận. Số đo gắn mẫu/nguồn/đơn vị, M không mặc định cùng kích thước.

**Phương pháp/bằng chứng tương lai:** Rà inventory asset/credits theo từng file/mẫu và luồng ngừng hiển thị khi nguồn không đạt, giữ lịch sử quan hệ nội bộ; không tải ảnh hãng thiếu quyền.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: Registry asset có quyền, size guide mẫu/đơn vị; placeholder/AI ghi nhãn; OQ017 không trở thành xác nhận hãng thật. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-017. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

<a id="nfr-015"></a>
### NFR-015 — Nhất quán báo cáo và xuất

**Yêu cầu nguồn:** Tổng báo cáo/export phải khớp dòng nguồn và cùng bộ lọc/cut-off theo định nghĩa; giữ dấu missing/pending thay zero, ngăn văn bản export bị chạy thành công thức ngoài ý muốn.

**Source:** [../project-control/MASTER_PROMPT.txt](../project-control/MASTER_PROMPT.txt); [../01-project-initiation/PROJECT_SCOPE.md](../01-project-initiation/PROJECT_SCOPE.md); [WORKSHOP_NOTES.md#wsd-006](../02-requirement-elicitation/WORKSHOP_NOTES.md#wsd-006). **Parent/BO:** SHR-004;SHR-008 / BO-005;BO-009. **Priority/Status:** Must Have / Needs clarification.

**Áp dụng tối thiểu:** [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-037](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-037), [FR-040](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-040); không giới hạn chỉ các ID này.

**Quan sát/đầu ra:** Tổng/dòng nguồn/filter/cut-off/as-of/coverage thống nhất trên report/chart/export.

**Đại lượng/mẫu số:** Chênh tổng so aggregate độc lập đúng grain; dòng/tiền lặp; số ô missing bị0 hóa và text bị diễn giải công thức ngoài ý muốn.

**Kết quả mong đợi:** 0 sai khác do nhân join/khác filter/duplicate trong tập kiểm; thiếu/pending hiện đúng. Xuất theo quyền/cùng bản định nghĩa, dữ liệu text không thực thi công thức; không gọi số mock là doanh thu pháp định.

**Phương pháp/bằng chứng tương lai:** Fixture gross350k/phí25k/net325k, hoàn khác kỳ,2 dòng×2 khoản thu, sự kiện muộn; mở exporter thực khi được giao, so file và report cùng filter và quyền.

**Tham số/chính sách chưa chốt:** Demo baseline mô phỏng: SIM-COM-10 +10metrics/bước 05 formulas: aggregate đúng grain/cùng scope/kỳ/asOf/definition; full export ngoài core. OQ nguồn giữ lịch sử/chưa có business sign-off; kết quả sản phẩm Not Run.

**OQ trực tiếp:** OQ-005. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.

## Điều kiện chuyển tiếp, thay đổi và giới hạn

Giữ24 OQ (8 partial/16 Open/0 Closed), ưu tiên/release/status và ASM gốc. Có tiêu chí kiểm định tính/toàn vẹn không tự đóng OQ về quyền/policy/threshold. Cần người có trách nhiệm cùng nguồn chốt workload/threshold/permission/state/retention trước baseline/gate; không lấy400 giờ/48 triệu hoặc WBS làm bằng chứng fit.

TR-001 fullscope vẫn đủ60 sản phẩm/8 danh mục/200 SKU (kịch bản~240)/50 khách/5 nhân viên/300 đơn6 tháng/10 promotion/case biên/asset có quyền; core cần bootstrap đủ NFR-013, chưa seed ở bước 04.02. Chỉ kiểm tài liệu/script, chưa lập trình ứng dụng trước gate Phase8. SRS/FRD Proposed không khách hàng sign-off, không code/UI/API/DB/test/UAT hoặc production approval. Các phần rules/UC/stories/AC/RTM Excel/ERD/API chi tiết vẫn Planned đúng phần.

## Refinement bước 05.04 — nguồn hiện có và điểm bàn giao

Các đoạn Planned/chưa thực hiện trong phạm vi bước 04.01/02 phía trên là **snapshot khi lập tài liệu**, không phủ nhận những phần được bổ sung sau đó. Đã có [catalogue BRL](BUSINESS_RULES_CATALOGUE.md), [27 UC](use-cases/README.md), [stories/AC](user-stories/README.md), [RTM/Excel](RTM.md) và [refinement/reporting Phase5](../05-business-rules/REPORTING_METRICS.md).

[Business Rules Review bước 05.04](../05-business-rules/BUSINESS_RULES_REVIEW.md) đối chiếu các tầng và ghi cách xử lý gap/policy còn mở. Định nghĩa số là Proposed có grain/kỳ/as-of/coverage, không tự chọn Delivered thành doanh thu hoặc đổi requirement/release. Đây là snapshot đầu vào thiết kế bước 05.04. Hiện đã có [SIM-FND-1](../06-system-design/FOUNDATION_DECISIONS.md), [SIM-COM-1](../06-system-design/COMMERCE_DECISIONS.md), [OpenAPI](../06-system-design/api/openapi.yaml) và [gate review hiện hành](REQUIREMENTS_REVIEW.md). Quyết định mới chốt demo recognition/targets có version, không hồi tính fixture lịch sử; trạng thái triển khai/gate theo báo cáo mới. Không coi tài liệu hay fixture là sản phẩm đã chạy.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

FR-005/006/009: chọn địa chỉ đã lưu là tùy chọn cho Customer; explicit read/selection, bản sao editable, phone bắt buộc cho delivery, đổi input làm mất quote/consent cũ, profile thay không hồi tính snapshot. Guest manual và current server authorization giữ nguyên.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
