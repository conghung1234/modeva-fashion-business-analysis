from change_overlay import append_change
"""Render/check P04-02 analysis documents; no application or workflow execution."""
import argparse
import json
from pathlib import Path
from requirements_pipeline import load_validate as catalogue_rows, values
from brd_pipeline import req_links, source_links

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/04-requirements-specification'
ROLES=['Admin','Store Manager','Sales Staff','Warehouse Staff','Customer','Guest']


def load_system():
    rows=catalogue_rows();by_id={r['Requirement_ID']:r for r in rows}
    model=json.loads((OUT/'system-requirements.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['roles']==ROLES
    assert [x['id'] for x in model['quality']]==[f'NFR-{n:03}' for n in range(1,16)]
    for item in model['quality']:
        assert set(item)=={'id','applies','observable','measure','expected','method','unresolved'}
        assert all(item.values())
        assert item['applies'] and all(by_id[x]['Classification']=='FR' for x in item['applies'])
    return rows,model


def header(title,did):
    return f'''# MODEVA — {title}

| Thuộc tính | Giá trị |
|---|---|
| Document ID | {did} |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | P04-02 |
| Trạng thái | Draft/Proposed, mô phỏng phục vụ học tập; chưa baseline/phê duyệt/triển khai |

'''


def srs(rows,model):
    from phase5_handoff import append_handoff
    by_id={r['Requirement_ID']:r for r in rows}
    reading_map='''## Lịch sử sửa đổi SRS

| Phiên bản | Ngày | Nội dung | Nguồn thay đổi |
|---|---|---|---|
| 0.1 | 2026-12-20 | SRS P04 và các overlay quyết định thiết kế đã ghi trong lịch sử | Nguồn catalogue/BRD/MVP, Git history |
| 0.2 | 2026-12-21 | Bổ sung hướng dẫn đọc hiện hành, phân cấp nguồn và verification map; giữ IDs/basis của yêu cầu | Yêu cầu người dùng về4mục tiêu tham khảo; review188 |

Nguồn ràng buộc trong đúng phạm vi: catalogue/FRD cho yêu cầu, matrix cho quyền, SIM/DEC cho quyết định có version, OpenAPI cho giao thức, Mongo model cho shape/index; chỉ dẫn mới nhất của người dùng ưu tiên. Các template SRS/PRD, BMAD và portfolio tham khảo là **informative**, không tự cấp policy, business sign-off hoặc thay stack. Xung đột phải được ghi và xử lý theo [implementation contract](../09-development/IMPLEMENTATION_CONTRACT.md), không chọn nguồn tùy ý.

## Hướng dẫn đọc hiện hành — bổ sung 2026-12-21

SRS giữ nguyên yêu cầu/ID và snapshot phân tích P04; các câu “chưa code/Not Run” trong nội dung lịch sử là trạng thái tại mốc đó. Trạng thái triển khai hiện hành theo [README](../../README.vi.md), từng [guide/contract triển khai](../09-development/IMPLEMENTATION_CONTRACT.md) và receipts P09. Không coi một bộ runtime test là mọi FR/NFR đã Passed.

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

'''
    text=header('Software Requirements Specification','DOC-SPEC-004').replace('0.1 / 2026-12-20','0.2 / 2026-12-21')+reading_map+'''## Mục đích, nguồn và ranh giới

**Mô phỏng phục vụ học tập**, không khách hàng/đơn/tiền/nhân viên thật hoặc kết quả kiểm sản phẩm. [BRD](BRD.md), [MVP](MVP_SCOPE.md), [ID conventions](ID_CONVENTIONS.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) và15 quy trình Phase3 là đầu vào. CSV giữ tên/nội dung/nguồn/parent/priority/status/release; JSON system-requirements bổ sung cách đo NFR. Đây là phân tích dẫn xuất, không nghiên cứu độc lập xác nhận nguồn mô phỏng.

SRS mô tả điều hệ thống phải đáp ứng ở phạm vi core/full/conditional và điều kiện kiểm. FRD, Data Dictionary, CRUD Matrix và Role & Permission Matrix thuộc cùng P04-02, được bàn giao theo nhóm đã kiểm; chưa API specification/ERD/SQL/migration/UI/code hoặc UC/BRL/AC/TC canonical của các phần sau. Cách kiểm dưới đây là tiêu chí SRS, **không cấp AC/TC hoặc ghi test Passed**.

## Tổng quan sản phẩm và actor

Một cửa hàng/khu chứa, một nguồn SKU chung cho website/POS; tiếng Việt/VNĐ, responsive. Social/Excel/NCC là nguồn thông tin qua người, chưa integration tự động. Carrier/payment mock là nguồn bên ngoài, không app role. System handler là tác nhân thực hiện kiểm soát dưới quyền/yêu cầu có nguồn, không nhân viên hay role thứ bảy.

Sáu role gốc: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Role khác người: chủ kiêm Admin, E01 quản lý, E02/E03 bán, E04 kho, E05 ORD dùng tập nhiệm vụ giới hạn trên Sales Staff (ASM-B17). Không thêm Owner/ORD role hoặc coi hai account owner/Admin là reviewer độc lập. Admin kỹ thuật không mặc nhiên có quyền duyệt giá/tiền/kho; hành động nghiệp vụ còn cần capability/policy/phạm vi và người duyệt hợp lệ.

Customer chỉ dữ liệu mình sở hữu đã xác minh. Guest được xem nội dung công khai và giỏ trong phạm vi phiên hợp lệ; checkout/tra đơn Guest cần ranh giới định danh/chứng minh quyền chưa chốt, không suy quyền từ số đơn/số điện thoại đoán được. Quầy ẩn danh hợp lệ không bị ép account hoặc địa chỉ giao khi không cần; không bịa ID để né quota theo khách.

## Phạm vi và điều kiện vận hành

Giữ80 yêu cầu catalogue:10 BR/9 SHR/41 FR/15 NFR/5 TR,21 Proposed/59 Needs clarification. MVP đề xuất69 dòng Core gồm31 FR,10 after-core gồm9 FR+TR-001,1 conditional FR-039; không69 feature hoặc xác nhận fit400h. Full scope đổi021/media033/wishlist034/NCC035/cảnh báo036/dashboard037/review038/export040/stacking041 không bị bỏ vì chưa core. Không hứa notification/email/SMS thật khi FR-039 chưa chọn.

Master prompt ưu tiên Next.js/TypeScript/Tailwind/shadcn-ui/PostgreSQL/Prisma/Auth.js hoặc giải pháp phù hợp/Zod/React Hook Form/Recharts/Docker Compose/Vitest hoặc Jest/Playwright/GitHub Actions. Đây là định hướng nguồn cho phase thiết kế/triển khai, **chưa chọn phiên bản/cài đặt/khẳng định tương thích** ở P04-02. Khi thay công nghệ cần decision có lý do, chưa dựng stack hoặc dịch vụ trả phí.

**Cập nhật P06-01 / DEC-088:** theo gợi ý MongoDB và ưu tiên kiến trúc đơn giản của người dùng, hướng hiện hành là một ứng dụng Next.js/TypeScript, Node.js + MongoDB Node.js driver, dự kiến Vercel/Atlas; thay định hướng PostgreSQL/Prisma ở snapshot trên. [Kiến trúc hiện hành](../06-system-design/SYSTEM_ARCHITECTURE.md#architecture-decision) giữ nguyên yêu cầu nghiệp vụ/quyền/tính nhất quán; chưa cài stack, dựng UI, chạy DB/báo cáo hoặc qua gate8.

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

Danh mục normative lấy trực tiếp CSV; FRD phân rã hành vi/biên/kiểm dự kiến trong cùng P04-02, không tạo FR mới hoặc bỏ full scope. NFR toàn cục áp dụng cho các luồng liên quan dù bảng không lặp hết.

| ID | Năng lực bắt buộc ở mức catalogue | Priority / release | Status / OQ trực tiếp |
|---|---|---|---|
'''
    for r in rows:
        if r['Classification']=='FR':
            text+=f'| {req_links([r["Requirement_ID"]])} | {r["Description"]} | {r["Priority"]} / {r["Release_Scope"]} | {r["Status"]}; {r["Open_Questions"]} |\n'
    text+='\n##15 NFR và tiêu chí đo/xác minh dự kiến\n\n'.replace('##15','## 15')
    text+='Mỗi mục nêu đại lượng/đối chứng/kết quả mong đợi và điểm chưa đủ để kết luận đạt. Mức0 vi phạm dưới đây là invariant trực tiếp của yêu cầu, không SLA hiệu năng tự đặt. NFR-010/011 nay có target demo theo SIM-COM-12; các unresolved dưới đây ghi rõ overlay hiện hành. Chưa đo tải/restore hoặc có SLA production. Mọi phép kiểm sản phẩm Not Run.\n'
    for item in model['quality']:
        r=by_id[item['id']];text+=f'\n<a id="{item["id"].lower()}"></a>\n### {item["id"]} — {r["Name"]}\n\n'
        text+=f'**Yêu cầu nguồn:** {r["Description"]}\n\n**Source:** {source_links(r["Source"])}. **Parent/BO:** {r["Parent_Requirements"]} / {r["Related_Business_Objective"]}. **Priority/Status:** {r["Priority"]} / {r["Status"]}.\n\n'
        text+=f'**Áp dụng tối thiểu:** {req_links(item["applies"])}; không giới hạn chỉ các ID này.\n\n'
        for key,label in [('observable','Quan sát/đầu ra'),('measure','Đại lượng/mẫu số'),('expected','Kết quả mong đợi'),('method','Phương pháp/bằng chứng tương lai'),('unresolved','Tham số/chính sách chưa chốt')]:text+=f'**{label}:** {item[key]}\n\n'
        text+=f'**OQ trực tiếp:** {r["Open_Questions"]}. **Test Result:** Not Run; review tài liệu không là Passed sản phẩm.\n'
    text+='''
## Điều kiện chuyển tiếp, thay đổi và giới hạn

Giữ24 OQ (8 partial/16 Open/0 Closed), ưu tiên/release/status và ASM gốc. Có tiêu chí kiểm định tính/toàn vẹn không tự đóng OQ về quyền/policy/threshold. Cần người có trách nhiệm cùng nguồn chốt workload/threshold/permission/state/retention trước baseline/gate; không lấy400 giờ/48 triệu hoặc WBS làm bằng chứng fit.

TR-001 fullscope vẫn đủ60 sản phẩm/8 danh mục/200 SKU (kịch bản~240)/50 khách/5 nhân viên/300 đơn6 tháng/10 promotion/case biên/asset có quyền; core cần bootstrap đủ NFR-013, chưa seed ở P04-02. Chỉ kiểm tài liệu/script, chưa lập trình ứng dụng trước gate Phase8. SRS/FRD Proposed không khách hàng sign-off, không code/UI/API/DB/test/UAT hoặc production approval. Các phần rules/UC/stories/AC/RTM Excel/ERD/API chi tiết vẫn Planned đúng phần.
'''
    return append_handoff(text)


def load_functional(rows):
    model=json.loads((OUT/'functional-details.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated'
    assert [x['id'] for x in model['functions']]==[r['Requirement_ID'] for r in rows if r['Classification']=='FR']
    fields={'id','actors','processes','input','precondition','flow','output','exceptions','verification','data'}
    for item in model['functions']:
        assert set(item)==fields and all(item.values()),(item.get('id'),'incomplete FR detail')
        assert set(item['actors'])<=set(ROLES+['System','Payment mock','Carrier mock'])
        assert len(item['flow'])>=3 and len(item['exceptions'])>=2
        assert set(item['verification'])=={'positive','negative','boundary'} and all(item['verification'].values())
        assert set(item['data'])=={'C','R','U','D'} and any(item['data'].values())
        for ids in item['data'].values():assert len(ids)==len(set(ids))
        assert not set(item['data']['U']+item['data']['D'])&{'Audit','StockMovement','MoneyEvent'},'Append-only history modified'
        for pid in item['processes']:assert (ROOT/'docs/03-business-process-analysis/processes'/f'{pid}.md').exists(),(item['id'],pid)
    return model


def frd(rows,system):
    from phase5_handoff import append_handoff
    model=load_functional(rows);by_id={r['Requirement_ID']:r for r in rows}
    text=header('Functional Requirements Document','DOC-SPEC-005')+'''## Phương pháp, nguồn và giới hạn

**Mô phỏng phục vụ học tập**, chi tiết41 FR canonical từ [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [BRD](BRD.md), [MVP](MVP_SCOPE.md), [SRS](SRS.md) và15 quy trình. Tên/nội dung/priority/status/release/parent/source/OQ lấy CSV, không nhân FR cho đủ số. functional-details.json là phân tích dẫn xuất, pipeline sinh view; không stakeholder mới hoặc nguồn nghiên cứu độc lập.

Các actor dưới đây là người/tác nhân tham gia, **không là grant toàn bộ capability cho cả role**. Role & Permission Matrix của lượt này tách request/approve/execute/read/object-scope; Admin kỹ thuật không tự có quyền kinh doanh, System/payment/carrier mock không phải role thứ bảy. Policy/ủy quyền/ownership/version và phạm vi kênh phải được kiểm tại server. Guest xem/giỏ công khai không tự đọc đơn bằng ID; khi chưa có cơ chế chứng minh quyền/eligibility thì deny/chờ thiết kế.

Mỗi FR có input/precondition, luồng phân tích, output, ngoại lệ và tiêu chí positive/negative/boundary để thiết kế test sau này; **chưa cấp UC/US/AC/TC hoặc chạy test**. Dữ liệu C/R/U/D là hiệu ứng nghiệp vụ qua handler có kiểm soát, không cấp quyền SQL/sửa field tự do. C có thể ghi một intent/event/snapshot khi ca cần lưu, không buộc mọi lần xem tạo DB row. U thay đổi hiện hành qua đúng action/version, không đè lịch sử; D chỉ loại bỏ phần chưa giao dịch theo policy, không xóa lịch sử tiền/kho/đơn.

Data Dictionary/CRUD/permission chi tiết thuộc cùng P04-02, được bàn giao theo nhóm; đây là tên khái niệm logic, chưa physical table/API/schema enum. Toàn bộ41 FR gồm core31/after-core9/conditional1 vẫn giữ; source Status/24 OQ không tự thay bởi việc viết chi tiết. Mọi kiểm sản phẩm/UI/API/DB/UAT Not Run.

## Danh mục chức năng

| FR | Tên | Priority / release / Status |
|---|---|---|
'''
    for item in model['functions']:
        r=by_id[item['id']];text+=f'| [{item["id"]}](#{item["id"].lower()}) | {r["Name"]} | {r["Priority"]} / {r["Release_Scope"]} / {r["Status"]} |\n'
    for item in model['functions']:
        r=by_id[item['id']];text+=f'\n<a id="{item["id"].lower()}"></a>\n## {item["id"]} — {r["Name"]}\n\n'
        text+=f'**Yêu cầu nguồn:** {r["Description"]}\n\n**Source:** {source_links(r["Source"])}. **Parent/BO:** {r["Parent_Requirements"]} / {r["Related_Business_Objective"]}.\n\n'
        text+=f'**Priority / release / Status:** {r["Priority"]} / {r["Release_Scope"]} / {r["Status"]}. **OQ trực tiếp:** {r["Open_Questions"]}.\n\n'
        text+='**Actor tham gia:** '+', '.join(item['actors'])+'. **Process:** '+', '.join(f'[{p}](../03-business-process-analysis/processes/{p}.md)' for p in item['processes'])+'.\n\n'
        text+=f'**Input:** {item["input"]}\n\n**Preconditions:** {item["precondition"]}\n\n**Luồng xử lý phân tích:**\n\n'
        text+='\n'.join(f'{n}. {step}' for n,step in enumerate(item['flow'],1))+'\n\n'
        text+=f'**Output / postconditions:** {item["output"]}\n\n**Alternative / exception:**\n\n'+'\n'.join('- '+x for x in item['exceptions'])+'\n\n'
        text+='| Chiều kiểm dự kiến, chưa AC/TC | Expected quan sát được khi có sản phẩm |\n|---|---|\n'
        for key,label in [('positive','Positive'),('negative','Negative'),('boundary','Boundary / uncertain')]:text+=f'| {label} | {item["verification"][key]} |\n'
        text+='\n**Dữ liệu logic chịu tác động (không quyền sửa trực tiếp):** '+ '; '.join(k+': '+(', '.join(v) or '—') for k,v in item['data'].items())+'.\n'
    text+='''
## Quy tắc áp dụng chung và phần còn lại

Từng luồng chịu NFR-001…015 phù hợp trong SRS, nhất là quyền server/đối tượng, audit, nhất quán tại lúc chốt, không âm/vượt quota, nguồn/ý định/chống lặp, unknown có đường tra, validation và confidentiality. Những chiều kiểm trong từng FR không thay bộ negative/concurrency/recovery/UX/performance rộng hơn sau thiết kế; không coi3 expected/FR là đã đủ coverage sản phẩm.

Giữ8 state đơn gốc và snapshot, tác vụ/money/stock/carrier riêng; không tự chốt TTL/fees/permission/eligibility/refund/window/rounding/cut-off/quota restoration. Hủy trước giao khác sau giao/bất định, nhả R khác nhận/kiểm H→Q, source thành công/ghi nội bộ chưa rõ phải reconcile gốc. Điều kiện chưa rõ không tự dùng default cho thao tác nhạy cảm.

Full scope và conditional được đặc tả dù chưa MVP, workaround không thay chức năng yêu cầu. SRS/FRD hoàn thành đầu ra Draft/Proposed không là baseline/gate8 hoặc triển khai; BRL/UC/US/AC/TC/RTM/API/ERD chi tiết còn Planned đúng phần, chưa P04-03/code.
'''
    return append_handoff(text)


def load_data(rows):
    functional=load_functional(rows)
    model=json.loads((OUT/'analysis-data-model.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated'
    entities=model['entities'];names=[e['name'] for e in entities]
    expected={x for f in functional['functions'] for ids in f['data'].values() for x in ids}
    assert len(names)==len(set(names)) and set(names)==expected,'Data dictionary / FRD effect coverage differs'
    for entity in entities:
        assert set(entity)=={'name','kind','meaning','rule','fields'} and all(entity.values())
        assert entity['kind'] in {'master','operational','journal','projection','draft','artifact','policy'}
        assert len(entity['fields'])>=3
        fs=entity['fields'];assert len({f['name'] for f in fs})==len(fs)
        for field in fs+model['common_fields']:
            assert set(field)=={'name','type','presence','privacy','rule','example','reference'}
            assert field['presence'] in {'R','C','N'} and field['privacy'] in {'public','internal','personal','secret'}
            assert all(field[k] for k in ['name','type','rule','example'])
            assert not field['reference'] or field['reference'] in names
    for name in ['Audit','StockMovement','MoneyEvent']:assert next(e for e in entities if e['name']==name)['kind']=='journal'
    return model,functional


def data_links(names):
    return ', '.join(f'[{n}](DATA_DICTIONARY.md#data-{n.lower()})' for n in names) or '—'


def data_dictionary(rows,system):
    model,functional=load_data(rows)
    text=header('Data Dictionary mức phân tích','DOC-SPEC-006')+'''## Ranh giới và quy ước

**Mô phỏng phục vụ học tập.** Đây là từ điển khái niệm/field logic để thống nhất SRS/FRD/CRUD/quyền, không ERD/physical tables/SQL types/PK-index/API payload đã thiết kế.46 khái niệm bao phủ toàn bộ data effects của41 FR, gồm full scope/conditional, không46 bảng phải xây ngay. Một entity có thể thành nhiều bảng/view/value object hoặc được gộp ở Phase6 khi có lý do; không suy schema từ số mục.

Nguồn canonical [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [SRS](SRS.md)/[FRD](FRD.md), [MVP](MVP_SCOPE.md),15 process/CFX/ASM. analysis-data-model.json là diễn giải dẫn xuất, không dataset thật. Mỗi field có kiểu logic, điều kiện có mặt, phân loại, validation/ý nghĩa và ví dụ SIM. R=require khi đối tượng nghiệp vụ tồn tại trong ca áp dụng, C=phụ thuộc điều kiện được ghi, N=có thể chưa biết/không áp dụng. R không cho phép bịa dữ liệu để lấp; thiếu nguồn thì chưa nhận hoặc giữ việc xác minh. N khác0/chuỗi rỗng; rule chưa chốt giữ OQ, chưa chọn max length/money scale/timezone tùy ý.

Các kiểu Ref/List/Record là quan hệ logic, cardinality/phân rã vật lý phải chốt theo case thiết kế; không tự chọn join hoặc ownership từ việc cùng số điện thoại. MoneyVND tính chính xác theo rule, không dùng format hiển thị làm dữ liệu gốc; dấu/amount theo loại event, không một cột tổng trộn thu/hoàn/phí. Qty phải đúng SKU/đơn vị/loại tác động, không tự lượng cấp mẫu. Instant giữ occurred khác recorded, thời điểm/zone/cut-off theo định nghĩa; thiếu occurred không dùng recorded thay.

Phân loại public chỉ cho field/bản đã công bố; internal cần capability/object-scope; personal cần mục đích/ownership/che dữ liệu; secret không trả API/log/export. Customer/Guest không vì biết record_ref mà sở hữu đối tượng. Dữ liệu ví dụ không là PII/credential/seed thực. Chủ+5 nhân viên, sáu app role gốc; System/mock actor không thêm role/người.

## Field chung (áp dụng theo ca, không yêu cầu public response chứa tất cả)

| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM |
|---|---|---|---|---|---|
'''
    for field in model['common_fields']:
        text+=f'| {field["name"]} | {field["type"]} | {field["presence"]} | {field["privacy"]} | {field["rule"]} | {field["example"]} |\n'
    text+='''
Không mọi entity là persisted record: Report/StockBalance có thể là snapshot/projection, record_ref có thể là correlation/bản định nghĩa được chọn, chưa là DB primary key. Actor System ghi loại nguồn và context/capability, không giả user account thứ bảy. Retention/xóa/ẩn và phạm vi export còn OQ-006/018/022, không tự hứa thời gian giữ hoặc xóa lịch sử giao dịch.

## Khái niệm và field nghiệp vụ
'''
    for entity in model['entities']:
        name=entity['name'];text+=f'\n<a id="data-{name.lower()}"></a>\n### {name} — {entity["meaning"]}\n\n**Loại:** {entity["kind"]}. **Ràng buộc/lifecycle:** {entity["rule"]}\n\n'
        ids=[f['id'] for f in functional['functions'] if any(name in x for x in f['data'].values())]
        text+='**Trace FR:** '+req_links(ids)+'.\n\n'
        text+='| Field | Kiểu logic | Có mặt | Phân loại | Ý nghĩa/validation | Ví dụ SIM | Tham chiếu logic |\n|---|---|---|---|---|---|---|\n'
        for field in entity['fields']:
            text+=f'| {field["name"]} | {field["type"]} | {field["presence"]} | {field["privacy"]} | {field["rule"]} | {field["example"]} | {data_links([field["reference"]]) if field["reference"] else "—"} |\n'
    text+='''
## Cấu trúc lồng/nhóm quan hệ

Cart.items là danh sách CartItem logic: sku_ref bắt buộc tham chiếu SKU, requested_qty dương, quote_ref/bản nếu có; không reservation_ref tự tạo. Collection.members là quan hệ Product/SKU và thứ tự/hiệu lực có nguồn, không xóa đối tượng đích khi bỏ membership. PurchaseOrder.lines gồm sku_ref/ordered_qty/received_refs và phần còn theo nguồn; tiền/giá mua chỉ field đủ quyền, chưa schema mua hoàn chỉnh. Report.metrics/filters/source_lines và Reconciliation.lines phải có grain/loại khoản/mốc/coverage/reference, không join để nhân tổng.

Promotion/Coupon.conditions và PriceDecision.allocations là cấu trúc rule/version/basis/eligibility/minimum/cap/thời hạn/quota/tương thích/thứ tự/phân bổ được đặc tả theo OQ-004, chưa JSON schema hay engine tự chạy. Không coi thiếu một điều kiện là mọi tổ hợp được phép. WorkItem/Refund/Exchange có trạng thái tác vụ logic Proposed riêng, **không thêm enum state đơn thứ chín**. Bản state matrix chi tiết thuộc phần được giao sau.

## Ràng buộc liên đối tượng và chất lượng dữ liệu

- OrderLine giữ SKU/thuộc tính/giá/giảm/phí ở snapshot đã xác nhận, không query catalogue mới rồi ghi đè. CustomerProfile/AddressSnapshot khác nhau; order/customer link có thể không áp dụng cho khách quầy ẩn danh, không auto-merge theo tên/số liên hệ.
- StockBalance Q/R/H/I là projection có nguồn, A=Q−R khi các lượng đã xác minh;0≤R≤Q và không hứa H/I. Giao bất định giữ nguồn/việc tra, không dùng projection chưa đồng bộ để kết luận chưa xuất. StockReservation còn giữ khác phần đã xuất/kết thúc; StockMovement append-only theo loại/nguồn/tác động.
- Receipt/ReceiptLine nhận thực/đạt/lỗi/thiếu-thừa và chuyển loại kiểm sau dùng cùng nguồn, loại operation khác; cùng operation retry không tăng lại. Hàng chưa định danh ở vùng cách ly vật lý/ghi nhận chưa gán, không bịa SKU gần giống để có field bắt buộc.
- Payment/Refund là intent/nghĩa vụ/kết quả nội bộ, MoneyEvent là nguồn tiền bất biến. Trần hoàn dựa confirmed capture−confirmed refund−nghĩa vụ đang xử lý; hai người không cùng nhận hoàn vượt trần. Nguồn thành công/ghi nội bộ unknown giữ cả hai, không xóa event hoặc charge/refund mới mù.
- Audit/MoneyEvent/StockMovement không CRUD U/D lịch sử. Sai sót cần case/tác động đối ứng có quyền/lý do và tham chiếu gốc; không mặc định giữ vĩnh viễn theo pháp luật, retention là quyết định còn cần chốt và không xóa âm thầm để retry.
- Report/Export cùng definition_version/filter/cut-off/as-of/coverage/grain; missing/pending khác0, text xuất không thành công thức ngoài ý muốn. Không áp thông tin tương lai cho bản as-of cũ hoặc gọi dòng tiền gross/phí/net là doanh thu pháp định.

## Điểm còn mở và trạng thái

OQ-001/003/004/005/006/007/010/011/013/014/017/018/019/020/021/022/023/024 giữ theo nguồn; đặc biệt mã/normalization/cardinality/retention/Guest proof và field-level permission chưa baseline. Có từ điển không tự đóng OQ/chuẩn schema. [CRUD_MATRIX](CRUD_MATRIX.md) chỉ tác động nghiệp vụ, quyền hành động/field/object phải đọc cùng Role & Permission Matrix khi bàn giao nhóm tiếp. Chưa code/seed/migration/API hoặc test dữ liệu thật/UAT.
'''
    return text


def crud(rows,system):
    data,functional=load_data(rows)
    text=header('CRUD Matrix mức phân tích','DOC-SPEC-007')+'''## Cách đọc

**Mô phỏng phục vụ học tập.** Ma trận FR×khái niệm logic sinh cùng data effects của FRD, tham chiếu Data Dictionary. C=create intent/record/event theo ca, R=đọc dữ liệu trong phạm vi, U=đổi trạng thái hiện hành/projection qua action có quyền/version, D=loại bỏ phần chưa giao dịch theo policy. Không quyền SQL, không API endpoint, không physical table design và không grant vì actor tham gia FR. Một thao tác có thể gọi nhiều FR; mỗi effect phải có nguồn/loại/ý định, không nhân vì liệt kê ở nhiều FR.

C/R/U/D của handler có thể là tác động hệ thống dưới yêu cầu được ủy quyền. Người dùng không trực tiếp ghi StockBalance/ledger hoặc tự tạo MoneyEvent thành công; six-role permission tách action đọc/gửi/duyệt/thực hiện ở nhóm tiếp. Public read là field/bản đã công bố, không toàn entity. C không bắt mọi query tạo row, Report/Balance có thể là projection/snapshot logic. U của bản hiện hành không đồng nghĩa đè lịch sử immutable.

| FR | C | R | U | D | Điều kiện xuyên luồng |
|---|---|---|---|---|---|
'''
    for f in functional['functions']:
        text+=f'| {req_links([f["id"]])} | '+ ' | '.join(data_links(f['data'][k]) for k in ['C','R','U','D'])+' | Quyền/đối tượng/bản/policy, audit/nguồn; unknown tra gốc, không áp lại mù |\n'
    text+='''
## Kiểm soát đặc biệt

| Nhóm | Hạn chế cần giữ |
|---|---|
| Audit, StockMovement, MoneyEvent | Append-only: chỉ C/R của handler hợp lệ, không U/D lịch sử; correction qua tác động mới/case có tham chiếu, không xóa để replay |
| StockBalance / StockReservation / VoucherUsage | Projection/commit/release đúng action, cùng ranh giới đơn/SKU/quota khi cần. Không có capability set tồn/quota tự do, nhả R trước xuất không tăng Q |
| Order/OrderLine/PriceDecision/AddressSnapshot | Snapshot đã chốt giữ, thay đổi theo version/mốc/impact/quyền/consent, không đè bằng catalogue hiện hành. PriceDecision sửa bằng bản/căn cứ mới, không sửa ngầm |
| Payment/Refund/Reconciliation | Request khác approve/execute/source event; chỉ nguồn hợp lệ mới có kết quả tiền. Trần tính cả pending, cùng tiền/đơn không tự gộp distinct event |
| Product/SKU/Media/Policy/Review | Ngừng bán/ẩn là U hoặc bản nội dung mới theo action, không D mất quan hệ lịch sử hoặc xóa review xấu làm đẹp điểm |
| Cart/Wishlist D | Chỉ dòng giỏ/mục yêu thích riêng chưa thành lịch sử giao dịch; không cascade xóa đơn/giá/ledger/audit. D physical/retention chưa được quyết định ở ma trận này |
| Report/Export | Chỉ snapshot/artifact được phép, cùng grain/filter/definition/as-of/coverage và field scope, không sửa nguồn để khớp tổng |

Ma trận có đủ41 FR/46 khái niệm, phần fullscope/conditional vẫn được ghi chứ không đang triển khai. Ma trận không tự chứng minh có thao tác nào cho mọi người hoặc đủ recovery; phải đối chiếu FRD/các OQ và Role & Permission Matrix trước baseline. Implementation/test/UAT/gate8 Not Run.
'''
    if (ROOT/'docs/06-system-design/mongo-data-model.json').is_file():
        from data_design_pipeline import crud_appendix
        text+=crud_appendix()
    return text


def load_access(rows):
    data,functional=load_data(rows);fr={f['id']:f for f in functional['functions']}
    model=json.loads((OUT/'access-policy.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['roles']==ROLES
    actions=model['actions'];codes=[a['code'] for a in actions]
    assert len(codes)==len(set(codes))
    assert {rid for a in actions for rid in a['fr']}==set(fr),'Permission actions do not cover41 FR'
    names={e['name'] for e in data['entities']}
    for action in actions:
        assert set(action)=={'code','fr','execution','grants','resources','scope','condition'} and all(action.values())
        assert set(action['grants'])==set(ROLES) and set(action['grants'].values())<={'D','P','O','W','C','T'}
        if 'P' in action['grants'].values():assert action['code'] in {'auth.start','catalogue.read_public','stock.query_public','collection.read_public','review.read_public'},'Private action exposed as public entry'
        for role,grant in action['grants'].items():
            if grant=='T':assert role=='Admin' and action['code'] in {'account.inspect_scope','staff.manage_identity','role.manage_grant','audit.read_scope'},'Technical capability used as business authority'
        assert action['execution'] in {'human','system','external_mock'}
        assert set(action['fr'])<=set(fr) and set(action['resources'])<=names
        effects={e for rid in action['fr'] for refs in fr[rid]['data'].values() for e in refs}
        assert set(action['resources'])<=effects,(action['code'],'resource outside linked FR effects')
        actors={r for rid in action['fr'] for r in fr[rid]['actors']}
        for role,grant in action['grants'].items():
            if grant!='D':assert role in actors,(action['code'],'role outside participating actors',role)
        if action['execution']!='human':assert set(action['grants'].values())=={'D'},'System effect granted directly to app role'
        if action['code'] in {'refund.approve','refund.execute_mock','inventory.adjust_approve'}:
            assert all(action['grants'][r]=='D' for r in ['Sales Staff','Warehouse Staff','Customer','Guest'])
            assert all(action['grants'][r] in {'C','D'} for r in ['Admin','Store Manager'])
        if action['code'] in {'history.direct_edit','stock.direct_set'}:assert set(action['grants'].values())=={'D'}
    return model


def permissions(rows,system):
    model=load_access(rows)
    text=header('Role & Permission Matrix theo hành động/đối tượng','DOC-SPEC-008')+'''## Ý nghĩa và nguồn

**Mô phỏng phục vụ học tập, Proposed.** Sáu role giữ đúng master prompt: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Đây là đề xuất phân quyền mức phân tích, chưa cấp quyền production/khách hàng phê duyệt; OQ-006 về ủy quyền/hạn mức/maker-checker còn mở. Một người có thể nhiều vai trò nhưng không thành hai reviewer độc lập. E05 ORD dùng subset nhiệm vụ của Sales Staff, không thêm role hoặc mặc định mọi Sales được duyệt tiền/kho.

[SRS](SRS.md)/[FRD](FRD.md), [Data Dictionary](DATA_DICTIONARY.md), [CRUD](CRUD_MATRIX.md), catalogue và process là nguồn phân tích. access-policy.json chứa hành động logic, không endpoint/API/route đã có. Actor tham gia FR không có nghĩa được tất cả thao tác FR; CRUD C/U của handler không quyền user sửa trực tiếp field/ledger. Matrix không tự đổi grant của hệ thống chưa triển khai hoặc giải quyết policy còn thiếu.

## Ký hiệu (các ô khác D vẫn cần điều kiện)

| Mã | Phạm vi ý nghĩa |
|---|---|
| D | Deny/default: không có quyền trực tiếp; không được suy grant từ role khác hay UI |
| P | Entry công khai theo action: chỉ bản/field public hoặc bắt đầu flow xác thực; không mở raw entity/đơn/PII/secret |
| O | Own context đã xác minh (account/session/đơn được chứng minh đúng thiết kế), cùng action và field được phép; biết ID/số điện thoại chưa ownership |
| W | Tác vụ nhân viên trong phạm vi được giao/đơn vị/field/mốc đã được cấp, không cả kho/tiền/khách hàng theo tên role |
| C | Candidate conditional: chỉ thực hiện khi policy/capability/ủy quyền/eligibility/mốc/phạm vi và reviewer hợp lệ đã được thống nhất; chưa đủ thì **deny/chờ**, không grant tạm |
| T | Quản trị kỹ thuật theo capability/phạm vi security/identity được cấp, không tự quyền kinh doanh hoặc tự nâng quyền mình |

Cho phép chỉ khi đồng thời: danh tính/phiên hợp lệ (nếu cần) ∩ role/capability ∩ object/field scope ∩ version/mốc ∩ policy/eligibility/consent ∩ separation-of-duties nếu yêu cầu. Tái kiểm ở server lúc đọc/ghi/tạo-tải file, không chỉ frontend. Không tự chốt cơ chế RBAC/ABAC/package/session hoặc HTTP code ở matrix này.

**Admin kỹ thuật không mặc nhiên duyệt refund/adjustment/giá/export.** Ô C của Admin là ứng viên khi người đó có ủy quyền nghiệp vụ riêng đủ nguồn, không vì mang role Admin. Owner/Admin cùng người không thỏa điều kiện hai người; khi không có reviewer hợp lệ giữ việc/ghi giới hạn, không mượn account. Store Manager cũng không tự mọi hạn mức. Các ô O/W không bỏ kiểm bản/policy hoặc mở quyền toàn thể staff.

System handler/Payment mock/Carrier mock là tác nhân nguồn/thực hiện, không role app thứ bảy. D toàn hàng system nghĩa user không trực tiếp ghi effect; vẫn có thể yêu cầu action khác đủ quyền để handler xử lý. Nguồn mock phải được kiểm tin cậy/đơn/khoản/event theo thiết kế trước ghi, không endpoint public cho client tự gửi thành công.

## Ma trận hành động

Mỗi dòng có trace FR; fullscope/conditional chỉ áp khi chức năng được thực hiện và policy/thiết kế cho phép, không tự bật vì đã có dòng matrix. Chi tiết field/scope/điều kiện nằm sau bảng.

| Hành động logic | FR | Admin | Store Manager | Sales Staff | Warehouse Staff | Customer | Guest | Actor thực hiện |
|---|---|---|---|---|---|---|---|---|
'''
    for action in model['actions']:
        text+=f'| [{action["code"]}](#action-{action["code"].replace(".","-")}) | {req_links(action["fr"])} | '+' | '.join(action['grants'][r] for r in ROLES)+f' | {action["execution"]} |\n'
    text+='\n## Phạm vi đối tượng/field và điều kiện từng hành động\n'
    for action in model['actions']:
        text+=f'\n<a id="action-{action["code"].replace(".","-")}"></a>\n### {action["code"]}\n\n**Dữ liệu logic liên quan:** {data_links(action["resources"])}.\n\n**Object/field scope:** {action["scope"]}\n\n**Điều kiện/phân tách trách nhiệm:** {action["condition"]}\n'
    text+='''
## Kiểm quyền cần thiết khi có sản phẩm (chưa chạy)

- Mỗi action được chọn phải có positive/negative theo role, object của mình/người khác, field nhạy cảm, bản cũ/mốc khác/quyền vừa bị thu; giữ coverage kể cả D. Deny không lộ dữ liệu qua thông báo lỗi hoặc object ID đoán được.
- Customer/Guest đổi ID order/cart/case/profile/export không được nâng quyền; Guest proof/checkout/persistence chưa rule thì C vẫn deny/chờ thiết kế. Quầy ẩn danh không bịa account/ID để né quota hoặc đẹp KPI.
- Sales/ORD gửi case/đề nghị refund không approve/execute; Warehouse đếm/nhận/kiểm không tự approve adjustment/hoàn hoặc set tồn. Manager/Admin ô C phải có nguồn quyền và reviewer theo policy, không test bằng cùng người hai account rồi gọi independent.
- Hủy và giao cùng bản phải loại trừ tác động trái nhau; quyền được cấp lúc đọc không bảo đảm lúc ghi vẫn hợp lệ. Source/ACK/intent không được sửa thành kết quả chỉ để qua permission check.
- Report và export riêng action/field/mục đích: quyền xem không tự quyền tải; kiểm lại lúc tải, không link public PII. Credential verifier/token không ở response/log/export, audit chỉ dữ liệu cần thiết.
- Không action direct-edit Audit/MoneyEvent/StockMovement hoặc set balance. Reconcile/correction có operation mới/nguồn/lý do/ủy quyền, không xóa lịch sử để retry.

Đây là yêu cầu kiểm dự kiến/ma trận Draft, không Passed bảo mật/permission/transaction/UAT. Policy/quota/refund/hạn mức/retention/purpose/maker-checker còn OQ như nguồn. Gate8/code và các phần API/DB/UC/AC/TC chi tiết chưa thực hiện; không tự mở P04-03.
'''
    return text


RENDERERS={'srs':('SRS.md',srs),'frd':('FRD.md',frd),'data':('DATA_DICTIONARY.md',data_dictionary),'crud':('CRUD_MATRIX.md',crud),'permissions':('ROLE_PERMISSION_MATRIX.md',permissions)}


def main():
    p=argparse.ArgumentParser();p.add_argument('--document',choices=RENDERERS,required=True);p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');args=p.parse_args();assert args.write != args.check
    rows,model=load_system();filename,render=RENDERERS[args.document];expected=render(rows,model);path=OUT/filename;expected=append_change(expected,path,normalize=True)
    if args.write:path.write_text(expected,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==expected,(filename,'differs from source')
    print(f'Passed {filename}: source IDs/scope/roles/quality measurement controls and generated view match; documentation only, product tests Not Run.')


if __name__=='__main__':main()
