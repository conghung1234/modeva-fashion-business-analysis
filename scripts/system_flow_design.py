"""P06-04 State and navigation design views; no UI, API or database IO."""
import argparse
import json
from pathlib import Path
import textwrap
import xml.etree.ElementTree as ET

from interaction_pipeline import read, require
from uml_canvas import Canvas
from web_function_diagrams import validate as validate_functions

ROOT=Path(__file__).resolve().parents[1]
SOURCE='docs/06-system-design/system-navigation.json'


def validate(model):
    functions=read('docs/06-system-design/web-functions.json');uc,access=validate_functions(functions)
    require(model['evidence_type']=='Simulated','Simulation required')
    require({z['id'] for z in model['zones']}=={'public','account','operations','technical'},'Four navigation zones required')
    require({u for z in model['zones'] for u in z['uc']}==set(uc),'Sitemap must cover all27 UC')
    require({r for z in model['zones'] for r in z['roles']}=={'Guest','Customer','Sales Staff','Warehouse Staff','Store Manager','Admin'},'Missing app actor')
    require(set(next(z for z in model['zones'] if z['id']=='technical')['uc'])=={'UC-025','UC-003'},'Admin zone silently gains business actions')
    by={f['uc']:f for f in functions['functions']}
    for z in model['zones']:
        require(len(z['uc'])==len(set(z['uc'])),'Duplicate sitemap leaf')
        for uid in z['uc']:
            require(any(r in uc[uid]['primary'] and any(access[a]['grants'][r]!='D' for a in by[uid]['actions']) for r in z['roles']),'Unreachable sitemap function by permission')
    original=read('docs/05-business-rules/order-payment-model.json')['order']
    require(set(model['order_state']['positions'])==set(original['states']),'Order states changed')
    require(set(model['order_state']['routes'])=={t['id'] for t in original['transitions']},'Missing/invented Order transition')
    require(set(model['views'])=={'screen-flow','navigation-flow'},'Missing navigation view')
    for v in model['views'].values():
        nodes={n['id']:n for n in v['nodes']};require(len(nodes)==len(v['nodes']),'Duplicate navigation node')
        for n in nodes.values():
            require(n['uc'] is None or n['uc'] in uc,'Unknown UC navigation link')
            require(set(n.get('related_uc',[]))<=uc.keys(),'Unknown related UC navigation link')
        for e in v['edges']:require(e['source'] in nodes and e['target'] in nodes and e['source']!=e['target'],'Invalid navigation edge')
    return uc,by,access,original


def graph(view):
    w,h=view['size'];c=Canvas(w,h,view['title']);nodes={n['id']:n for n in view['nodes']}
    c.text(w/2,45,view['title'],30,True,width=w-50)
    c.text(w/2,90,'MÔ PHỎNG / Proposed · màn hình logic, chưa giao diện hoặc route đã triển khai',21,width=w-50)
    mermaid=['%% Design only: generated from system-navigation.json','flowchart TB']
    for e in view['edges']:
        s,t=nodes[e['source']],nodes[e['target']];x,y=s['at'];xx,yy=t['at']
        if e['points']:points=e['points']
        elif x==xx:
            sign=1 if yy>y else -1;points=[[x,y+sign*s['box'][1]/2],[xx,yy-sign*t['box'][1]/2]]
        else:
            sign=1 if xx>x else -1;points=[[x+sign*s['box'][0]/2,y],[xx-sign*t['box'][0]/2,yy]]
        c.path(points,True)
        if e['label']:
            at=e['label_at'] or [(points[0][0]+points[-1][0])/2,(points[0][1]+points[-1][1])/2-70]
            c.text(*at,e['label'],18,width=700,background=True)
        mermaid.append('  '+e['source']+' -->'+('|"'+e['label']+'"|' if e['label'] else '')+' '+e['target'])
    for n in view['nodes']:
        x,y=n['at'];bw,bh=n['box'];c.box(x,y,bw,bh,'#eef5ff',14)
        labels=textwrap.wrap(n['label'],width=34,break_long_words=False)
        if n['uc']:labels.append(' / '.join([n['uc']]+n.get('related_uc',[])))
        c.text(x,y,labels,19,width=bw-25)
        mermaid.append('  '+n['id']+'["'+n['label']+((' / '+n['uc']) if n['uc'] else '')+'"]')
    c.text(w/2,h-65,view['notes'],19,width=w-55)
    svg,png=c.result();return {'.svg':svg,'.png':png,'.mmd':('\n'.join(mermaid)+'\n').encode('utf-8')}


def sitemap(model,by):
    w,h=2400,2440;c=Canvas(w,h,'MODEVA — Sitemap web core')
    c.text(w/2,42,'MODEVA — Sitemap27 chức năng web core',30,True)
    c.text(w/2,87,'MÔ PHỎNG / Proposed · các vùng là navigation logic, chưa route/UI hoặc menu cấp quyền',21)
    c.box(w/2,185,730,80,'#f1f5f9',14);c.text(w/2,185,'MODEVA — Fashion Commerce & Store Operations',23,True)
    m=['%% Navigation design only','flowchart TB','  ROOT["MODEVA"]']
    for i,z in enumerate(model['zones']):
        left=25+i*590;cx=left+280;c.path([[1200,225],[1200,270],[cx,270],[cx,315]])
        c.box(cx,355,520,80,'#e0f2fe',14);c.text(cx,355,z['label'],24,True,width=490)
        m+=['  subgraph '+z['id']+'["'+z['label']+'"]']
        for j,uid in enumerate(z['uc']):
            y=500+j*130;labels=textwrap.wrap(by[uid]['title'],width=39,break_long_words=False)
            c.path([[cx,395],[left+10,395],[left+10,y],[left+40,y]])
            c.box(left+300,y,520,100,'white',10);c.text(left+300,y,[uid]+labels,19,width=490)
            key=z['id']+'_'+uid.replace('-','_');m.append('    '+key+'["'+uid+' / '+by[uid]['title']+'"]')
        m+=['  end','  ROOT --> '+z['id']]
    c.text(w/2,2280,['Cùng một UC có thể mở từ khách hoặc vận hành với action/DTO khác nhau; không gộp quyền vì dùng chung chức năng.','Đăng xuất là utility cho mọi phiên; public catalogue cho cả6 role. Khu kỹ thuật không có nút nghiệp vụ mặc định.'],21,width=w-70)
    c.text(w/2,2370,'Dashboard/export/full exchange/PO/media/stacking đã hoãn không xuất hiện như chức năng core đã có.',20,width=w-70)
    svg,png=c.result();return {'.svg':svg,'.png':png,'.mmd':('\n'.join(m)+'\n').encode('utf-8')}


def order_state(model,original):
    v=model['order_state'];w,h=v['size'];c=Canvas(w,h,'MODEVA — State đơn core')
    c.text(w/2,45,'MODEVA — State Machine đơn core:8 trạng thái /12 cạnh',30,True)
    c.text(w/2,90,'MÔ PHỎNG / Proposed · cạnh nét đứt cần policy · guard chi tiết trong STATE_DESIGN.md',21)
    for t in original['transitions']:
        route=v['routes'][t['id']];c.svg.append(f'<g data-transition="{t["id"]}" data-source="{t["source"]}" data-target="{t["target"]}">')
        c.path(route['points'],True,dashed=t['conditional_policy']);c.text(*route['at'],t['id'],23,True,background=True,width=150);c.svg.append('</g>')
    for name,at in v['positions'].items():c.box(*at,290,90,'#eef5ff',18);c.text(*at,name,25,True)
    c.text(w/2,1300,['Không initial/final mặc định: mốc tạo/hoàn tất/Returned còn policy; kết thúc lượt Activity khác trạng thái Order.','Payment/refund/source/posting là chiều riêng; Cancelled có thể còn nghĩa vụ tiền. Không tự revive đơn vì thu muộn.'],20,width=w-60)
    puml=['@startuml','title MODEVA — Order states / SIMULATED-Proposed','skinparam monochrome true']
    puml += ['state '+s for s in original['states']]
    puml += [t['source']+' --> '+t['target']+' : '+t['id']+' ['+('conditional; ' if t['conditional_policy'] else '')+'guard: STATE_DESIGN.md]' for t in original['transitions']]
    puml+=['note bottom','No initial/final Order assumed. Payment/source/posting are separate.','end note','@enduml','']
    svg,png=c.result();return {'.svg':svg,'.png':png,'.puml':'\n'.join(puml).encode('utf-8')}


def state_doc(original):
    rows=['# MODEVA — Thiết kế trạng thái web core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-102 |','| Phần / trạng thái | P06-04 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |','','[State SVG](../../diagrams/uml/core-order-states.svg) · [PNG](../../diagrams/uml/core-order-states.png) · [PlantUML](../../diagrams/uml/core-order-states.puml). Tái dùng nguyên8 state/12 cạnh từ [order-payment-model.json](../05-business-rules/order-payment-model.json); không tạo cạnh hoặc authority mới. Trường initial=Pending ở nguồn là candidate mô hình, không chốt mọi kênh phải bắt đầu Pending; mốc tạo vẫn theo policy. Hình bỏ initial/final Order để tránh hiểu Cancelled hoặc Completed là đã hết mọi nghĩa vụ.','','## Chuyển trạng thái có guard','','| ID | Từ → đến | Guard nguồn | Tác động kho | Policy conditional |','|---|---|---|---|---|']
    rows += [f"| {t['id']} | {t['source']} → {t['target']} | {t['guard']} | {t['stock_effect']} | {'Có' if t['conditional_policy'] else 'Không, vẫn cần quyền/nguồn'} |" for t in original['transitions']]
    rows+=['','Đây là handler theo action, không endpoint patch state tùy ý. Source/handoff/phiên/quyền/bản phải được tái kiểm tại critical write cùng fence P06-02. State/trạng thái queue/phân công/việc cần làm là các chiều khác nhau. T01 không giữ/thu lần hai; soạn/label không là T03; T12 chỉ direct handover có policy/bằng chứng, không tạo Shipping/carrier giả.','','## Tiền, trả hàng và chứng từ kho','','| Đối tượng | Nhãn thiết kế / dữ liệu | Guard cần giữ |','|---|---|---|','| Payment | Source state và internal posting riêng | Return browser không là đã thu; nguồn confirmed nhưng posting unknown chưa là hoàn tất ghi. Capture muộn sau hủy giữ nghĩa vụ, không revive Order/SKU |','| Refund | Source not_sent/pending/confirmed/failed/unknown; internal requested/reserved/posted/posting_unknown/released/rejected; budget none/pending/confirmed | Approval là cấu trúc/quyết định riêng, không thêm enum Approved tùy ý. Trần C−Rf−P tại nhận thực hiện; source confirmed +posting unknown vẫn P; posting đủ chuyển P→Rf một lần, không đếm hai bucket |','| Return case | requested/under_review/accepted/rejected/received/closed | Request, xét eligibility, thực nhận, kiểm và hoàn là việc riêng. Đã nhận một phần không ép toàn Order Returned; closed cần đủ điều kiện, không tự từ refund |','| Stock document | draft/received/inspected/approved/applied/rejected/pending_review | Nhãn document không tự là balance. Thực nhận/đạt/lỗi/chờ và nguồn áp phải rõ. Nhận H và H→Q là hai effect khác, không nhập vật lý lần hai |','| Stock allocation | Q gồm R; A=Q−R, H/I ngoài Q | Giữ R+q; nhả trước xuất R−q/Q giữ; xuất Q−q/R−q; hàng quay về có nhận/kiểm riêng. Không dùng Cancelled/Refunded/callback làm nguồn cộng kho |','','Các nhãn trên giữ đúng schema [MongoDB dictionary](DATA_DICTIONARY.md), không đặt thứ tự chuyển enum để thay rule nghiệp vụ. [Payment/refund rules](../05-business-rules/PAYMENT_RULES.md), [return rules](../05-business-rules/RETURN_REFUND_RULES.md), [inventory rules](../05-business-rules/INVENTORY_RULES.md) và [10 Sequence chi tiết](../../diagrams/uml/sequences/README.md) giải thích từng guard. Chưa runtime state engine hoặc test transaction.','','## Activity và kết quả trên giao diện','','[27 Activity và27 Sequence](../../diagrams/uml/functions/README.md) đủ27 UC/31 FR core; mỗi Activity đúng1 final trong System, các nhánh hợp nhất bằng merge. Hai bản checkout cũ cũng đã cập nhật theo yêu cầu mới. Final chỉ kết thúc lượt tương tác, không tự đóng pending/reconciliation/refund hoặc chuyển Order Completed.','','UI phải phân biệt đã biết/thực hiện xong, bị từ chối/xung đột và đang xác minh; giữ tham chiếu/input an toàn và đường tra cùng ý định khi không biết commit. Không dùng spinner vô hạn hoặc toast thành công giả. Không thu/hoàn/nhập lại vì timeout. Ô C thiếu authority/policy/reviewer độc lập giữ deny/chờ.24 OQ chưa đóng,15 nhánh RTM thiếu BRL trực tiếp/11 FR và quantitative NFR010/011 Blocked vẫn theo review.','','Chỉ thiết kế/mô phỏng; App/API/MongoDB/transaction/race/recovery/permission/UX/UAT/gate8/deploy Not Run.','']
    return '\n'.join(rows).encode('utf-8')


def navigation_doc(model,uc,by,access):
    rows=['# MODEVA — Sitemap và điều hướng web core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-103 |','| Phần / trạng thái | P06-04 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |','','Thiết kế mức hệ thống cho [MODEVA — Fashion Commerce & Store Operations](../../PROJECT_IDENTITY.md), phục vụ portfolio Developer Intern +BA Intern. Chưa là bố cục UI, prototype, URL/route hoặc ứng dụng chạy. Dùng local node/zone ID, chưa cấp Screen/API ID.','','| Góc nhìn | Mở hình / nguồn |','|---|---|','| Sitemap:27 UC,6 role,4 vùng | [SVG](../../diagrams/navigation/sitemap.svg) · [PNG](../../diagrams/navigation/sitemap.png) · [Mermaid](../../diagrams/navigation/sitemap.mmd) |','| Screen Flow: mua và vận hành | [SVG](../../diagrams/navigation/screen-flow.svg) · [PNG](../../diagrams/navigation/screen-flow.png) · [Mermaid](../../diagrams/navigation/screen-flow.mmd) |','| Navigation Flow: public/proof/quyền/kết quả | [SVG](../../diagrams/navigation/navigation-flow.svg) · [PNG](../../diagrams/navigation/navigation-flow.png) · [Mermaid](../../diagrams/navigation/navigation-flow.mmd) |','','## Vùng chức năng và actor','','Menu chỉ hiển thị action có thể dùng trong scope đã xác minh. Mỗi action vẫn kiểm server theo role/capability/object/field/mốc/version/policy; truy URL trực tiếp hoặc đổi ID không bỏ guard. Ô P/O/W/C/T kế thừa [permission matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); C vẫn conditional, không quyền tự cấp. Admin kỹ thuật không mặc nhiên duyệt hoàn, tồn hoặc ngoại lệ nghiệp vụ.','','| Vùng / UC | Chức năng core | Actor ứng viên và action có grant (không gộp quyền) |','|---|---|---|']
    for z in model['zones']:
        for uid in z['uc']:
            grants=[]
            for role in z['roles']:
                if role not in uc[uid]['primary']:continue
                allowed=[a+':'+access[a]['grants'][role] for a in by[uid]['actions'] if access[a]['grants'][role]!='D']
                if allowed:grants.append(role+' — '+', '.join(allowed))
            rows.append(f"| {z['label']} / {uid} | {by[uid]['title']} | {'; '.join(grants)} |")
    rows+=['','Đăng xuất là utility của mọi phiên có hiệu lực, xuất hiện ở các workspace cần thiết dù chỉ vẽ lại một vài nhánh sitemap. Public catalogue cho cả6 role; Guest không bị ép login để xem hàng/giỏ own session. Guest checkout/payment/tra case cần policy/proof đủ; không dùng mã đơn/số điện thoại đơn thuần. Người có nhiều capability chọn workspace đang được phép, không chọn role client để đổi quyền. Payment/carrier mock là nguồn ngoài qua adapter server, không role thứ7 hoặc menu cho khách giả callback.','','## Điểm chuyển màn hình và trạng thái rỗng/lỗi','','| Luồng | Điều hướng và phản hồi |','|---|---|','| Mua hàng | Trang chủ/danh mục/tìm → chi tiết SKU → giỏ → báo giá → checkout consent. Giỏ/query không giữ SKU/quota. Giá/bản đổi thì về tổng mới có giải thích, giữ input an toàn và xin consent lại |','| Checkout/tiền | COD có đơn chưa là đã thu; online tới thanh toán mock của own order. Chỉ chuyển trang kết quả có nguồn; unknown tới trang chi tiết/việc chờ với cùng tham chiếu, không tạo đơn/charge mới |','| Sau mua | Lịch sử own → timeline riêng đơn/giao/tiền/việc → form hủy/trả/hoàn đề nghị hoặc phản ánh đúng case. Gửi yêu cầu không tự thành Cancelled/Returned/Refunded |','| Kho/vận hành | Hàng đợi theo phân công → đơn/soạn/bàn giao, nhập hàng, nhận hàng trả, kiểm kê; nút theo action/field/mốc. Kho không có approve/execute refund mặc định |','| Quản lý | Xét trả/hoàn/điều chỉnh theo authority/reviewer, khuyến mãi core, đối soát nguồn/fee/net, thống kê/báo cáo theo định nghĩa/grain/kỳ/as-of/coverage. Thiếu nguồn khác0; dashboard/export vẫn deferred |','| Quản trị kỹ thuật | Nhân viên/tập quyền/audit theo scope. Tác động quyền/thu phiên tham gia authVersion/fence; quay lịch sử/deep link vẫn tái kiểm server. Không tự cấp authority nghiệp vụ |','| Trống/lỗi/chờ | Empty chỉ khi đọc nguồn thành công xác minh tập rỗng. Query lỗi/thiếu policy/unknown có lời giải thích, việc tiếp/người phụ trách và đường tra phù hợp. Quyền thu thì chặn dữ liệu nhạy cảm và xác thực lại an toàn |','','## Bàn giao UI/UX','','Ưu tiên storefront sáng/thoáng, tìm/lọc dễ dùng, chọn size-màu rõ, giỏ có nhắc chưa giữ, checkout gọn có breakdown/consent; vận hành có queue/bộ lọc/tìm/mốc/việc chờ và nhãn hành động rõ. Tách trạng thái đơn/tiền/giao/nhận, tránh chỉ dựa màu. Loading/empty/error/denied/conflict/pending là trạng thái thiết kế bắt buộc; form giữ dữ liệu an toàn, báo lỗi sát trường, xác nhận tác động nhạy cảm. Responsive/keyboard/focus/contrast/đọc lỗi cần thiết kế/kiểm ở UI/UX, chưa đo usability.','','Ba hành trình đầu vào để dựng wireframe sau này: (1) khách chọn SKU→checkout→mock→timeline; (2) kho nhận9 gồm8 đạt/1 lỗi từ nguồn I10, theo dõi claim; (3) quản lý tra báo cáo rồi mở dòng nguồn/hoàn có authority. Các số là mô phỏng, không kết quả kinh doanh. [Bộ sơ đồ đủ27 chức năng](../../diagrams/uml/functions/README.md) và [database diagram](../../diagrams/erd/database-overview.svg) là đầu vào thiết kế, chưa demo tương tác.','','Nguồn [system-navigation.json](system-navigation.json) và [web-functions.json](web-functions.json), công cụ [system_flow_design.py](../../scripts/system_flow_design.py) với `--write` rồi `--check`. Preview vẽ trực tiếp từ JSON, chưa Mermaid/PlantUML engine. Bước này chưa dựng UI hoặc chạy database; phần API theo trình tự gốc chưa thực hiện, không coi toàn Phase6 hoặc gate8 đã xong.','']
    return '\n'.join(rows).encode('utf-8')


def outputs(model):
    uc,by,access,original=validate(model);out={}
    for name,view in model['views'].items():
        for ext,content in graph(view).items():out[ROOT/('diagrams/navigation/'+name+ext)]=content
    for ext,content in sitemap(model,by).items():out[ROOT/('diagrams/navigation/sitemap'+ext)]=content
    for ext,content in order_state(model,original).items():out[ROOT/('diagrams/uml/core-order-states'+ext)]=content
    out[ROOT/'docs/06-system-design/STATE_DESIGN.md']=state_doc(original)
    out[ROOT/'docs/06-system-design/NAVIGATION_DESIGN.md']=navigation_doc(model,uc,by,access)
    return out


def main():
    parser=argparse.ArgumentParser();flags=parser.add_mutually_exclusive_group(required=True);flags.add_argument('--write',action='store_true');flags.add_argument('--check',action='store_true');args=parser.parse_args()
    out=outputs(read(SOURCE))
    for path,content in out.items():
        if path.suffix=='.svg':ET.fromstring(content)
        if args.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale flow view: '+str(path))
    print(f'Passed8 Order states/12 canonical transitions,27 UC/6 roles/4 navigation zones, {len(out)} matching state/navigation documents and source/views. UI/DB tests Not Run.')


if __name__=='__main__':main()
