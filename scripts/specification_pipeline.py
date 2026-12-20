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
    by_id={r['Requirement_ID']:r for r in rows}
    text=header('Software Requirements Specification','DOC-SPEC-004')+'''## Mục đích, nguồn và ranh giới

**Mô phỏng phục vụ học tập**, không khách hàng/đơn/tiền/nhân viên thật hoặc kết quả kiểm sản phẩm. [BRD](BRD.md), [MVP](MVP_SCOPE.md), [ID conventions](ID_CONVENTIONS.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) và15 quy trình Phase3 là đầu vào. CSV giữ tên/nội dung/nguồn/parent/priority/status/release; JSON system-requirements bổ sung cách đo NFR. Đây là phân tích dẫn xuất, không nghiên cứu độc lập xác nhận nguồn mô phỏng.

SRS mô tả điều hệ thống phải đáp ứng ở phạm vi core/full/conditional và điều kiện kiểm. FRD, Data Dictionary, CRUD Matrix và Role & Permission Matrix thuộc cùng P04-02, được bàn giao theo nhóm đã kiểm; chưa API specification/ERD/SQL/migration/UI/code hoặc UC/BRL/AC/TC canonical của các phần sau. Cách kiểm dưới đây là tiêu chí SRS, **không cấp AC/TC hoặc ghi test Passed**.

## Tổng quan sản phẩm và actor

Một cửa hàng/khu chứa, một nguồn SKU chung cho website/POS; tiếng Việt/VNĐ, responsive. Social/Excel/NCC là nguồn thông tin qua người, chưa integration tự động. Carrier/payment mock là nguồn bên ngoài, không app role. System handler là tác nhân thực hiện kiểm soát dưới quyền/yêu cầu có nguồn, không nhân viên hay role thứ bảy.

Sáu role gốc: Admin, Store Manager, Sales Staff, Warehouse Staff, Customer, Guest. Role khác người: chủ kiêm Admin, E01 quản lý, E02/E03 bán, E04 kho, E05 ORD dùng tập nhiệm vụ giới hạn trên Sales Staff (ASM-B17). Không thêm Owner/ORD role hoặc coi hai account owner/Admin là reviewer độc lập. Admin kỹ thuật không mặc nhiên có quyền duyệt giá/tiền/kho; hành động nghiệp vụ còn cần capability/policy/phạm vi và người duyệt hợp lệ.

Customer chỉ dữ liệu mình sở hữu đã xác minh. Guest được xem nội dung công khai và giỏ trong phạm vi phiên hợp lệ; checkout/tra đơn Guest cần ranh giới định danh/chứng minh quyền chưa chốt, không suy quyền từ số đơn/số điện thoại đoán được. Quầy ẩn danh hợp lệ không bị ép account hoặc địa chỉ giao khi không cần; không bịa ID để né quota theo khách.

## Phạm vi và điều kiện vận hành

Giữ80 yêu cầu catalogue:10 BR/9 SHR/41 FR/15 NFR/5 TR,21 Proposed/59 Needs clarification. MVP đề xuất69 dòng Core gồm31 FR,10 after-core gồm9 FR+TR-001,1 conditional FR-039; không69 feature hoặc xác nhận fit400h. Full scope đổi021/media033/wishlist034/NCC035/cảnh báo036/dashboard037/review038/export040/stacking041 không bị bỏ vì chưa core. Không hứa notification/email/SMS thật khi FR-039 chưa chọn.

Master prompt ưu tiên Next.js/TypeScript/Tailwind/shadcn-ui/PostgreSQL/Prisma/Auth.js hoặc giải pháp phù hợp/Zod/React Hook Form/Recharts/Docker Compose/Vitest hoặc Jest/Playwright/GitHub Actions. Đây là định hướng nguồn cho phase thiết kế/triển khai, **chưa chọn phiên bản/cài đặt/khẳng định tương thích** ở P04-02. Khi thay công nghệ cần decision có lý do, chưa dựng stack hoặc dịch vụ trả phí.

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
    text+='Mỗi mục nêu đại lượng/đối chứng/kết quả mong đợi và điểm chưa đủ để kết luận đạt. Mức0 vi phạm dưới đây là invariant trực tiếp của yêu cầu, không SLA hiệu năng tự đặt. NFR-010/011 có phương pháp đo nhưng **ngưỡng nghiệm thu vẫn Blocked bởi OQ-021/022**, không giả đã test hoặc đủ baseline. Mọi phép kiểm sản phẩm Not Run.\n'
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
    return text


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
    return text


RENDERERS={'srs':('SRS.md',srs),'frd':('FRD.md',frd)}


def main():
    p=argparse.ArgumentParser();p.add_argument('--document',choices=RENDERERS,required=True);p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');args=p.parse_args();assert args.write != args.check
    rows,model=load_system();filename,render=RENDERERS[args.document];expected=render(rows,model);path=OUT/filename
    if args.write:path.write_text(expected,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==expected,(filename,'differs from source')
    print(f'Passed {filename}: source IDs/scope/roles/quality measurement controls and generated view match; documentation only, product tests Not Run.')


if __name__=='__main__':main()
