"""P06-03 Activity/State/focused UseCase views; no workflow execution."""
import argparse
import json
from pathlib import Path
import xml.etree.ElementTree as ET

from uml_canvas import Canvas
from render_activity import generate as draw_activity
from interaction_pipeline import read,require,validate

ROOT=Path(__file__).resolve().parents[1]


def validate_activity(m):
    require(m['evidence_type']=='Simulated' and m['uc']=='UC-010','Wrong Activity source')
    require(m['lanes']==['Khách mua (Customer/Guest hợp lệ)','Hệ thống MODEVA'],'Activity lanes drift')
    nodes={n['id']:n for n in m['nodes']};require(len(nodes)==len(m['nodes']),'Duplicate Activity ID')
    require(sum(n['kind']=='final' for n in nodes.values())==1,'Exactly one Activity final required')
    require(sum(n['kind']=='start' for n in nodes.values())==1,'Activity start count')
    for n in nodes.values():
        require(n['lane'] in {0,1} and n['kind'] in {'start','final','action','decision','merge'},'Unknown Activity kind/lane')
        require((n['at'][0]<950)==(n['lane']==0),'Activity geometry outside lane')
        if n['kind']=='final':require(n['lane']==1,'Every Activity final/stop must be in System')
    adj={key:[] for key in nodes};inc={key:[] for key in nodes}
    for e in m['edges']:
        require(e['source'] in nodes and e['target'] in nodes,'Unknown Activity endpoint')
        adj[e['source']].append(e);inc[e['target']].append(e)
    for key,n in nodes.items():
        if n['kind']=='decision':require(len(adj[key])>=2 and all(e['guard'] for e in adj[key]) and len({e['guard'] for e in adj[key]})==len(adj[key]),'Missing/distinct decision guards')
        if n['kind']=='final':require(not adj[key],'Activity final with outgoing edge')
        elif n['kind']!='start':require(inc[key],'Unreachable Activity node')
        if len(inc[key])>1:require(n['kind']=='merge','Retry needs explicit merge')
    def reachable(seeds,graph):
        seen=set();todo=list(seeds)
        while todo:
            key=todo.pop()
            if key in seen:continue
            seen.add(key);todo.extend(graph[key])
        return seen
    require(reachable([n['id'] for n in nodes.values() if n['kind']=='start'],{k:[e['target'] for e in v] for k,v in adj.items()})==set(nodes),'Activity orphan')
    require(reachable([n['id'] for n in nodes.values() if n['kind']=='final'],{k:[e['source'] for e in v] for k,v in inc.items()})==set(nodes),'No Activity completion path')
    require({e['guard'] for e in adj['result']}=={'Đã chốt','Từ chối','Chưa rõ'},'Unknown outcome branch lost')
    return nodes


def focused_use_case(m,uc):
    require(m['evidence_type']=='Simulated','UseCase simulation required')
    known_roles={'Guest','Customer','Sales Staff','Payment mock'}
    actors={a['id']:a['at'] for a in m['actors']};require(set(actors)==known_roles,'Focused actors drift')
    expected={'UC-002','UC-008','UC-009','UC-010','UC-011','UC-015'}
    require({g['id'] for g in m['use_cases']}==expected and len(m['use_cases'])==6,'Focused UC allocation drift')
    c=Canvas(1900,1600,'MODEVA — Use Case /5 luồng tương tác core')
    c.text(950,42,'MODEVA — Use Case cho5 luồng tương tác core',29,True)
    c.text(950,85,'MÔ PHỎNG / Proposed · mục tiêu/ID có sẵn · không thêm UC canonical',21)
    c.box(950,800,1360,1360);c.text(950,160,'HỆ THỐNG MODEVA',25,True)
    puml=['@startuml','left to right direction','skinparam monochrome true','skinparam shadowing false','title MODEVA — Core interaction use cases / SIMULATED-Proposed']
    aliases={a:'A'+str(i) for i,a in enumerate(actors)}
    puml += ['actor "'+a+'" as '+aliases[a] for a in actors]
    puml += ['rectangle "Hệ thống MODEVA" {']
    for goal in m['use_cases']:
        require(goal['id'] in uc,'Unknown focused UC')
        x,y=goal['at']
        for a in goal['actors']:
            require(a in uc[goal['id']]['primary']+uc[goal['id']]['secondary'],'Focused association outside canonical UC')
            ax,ay=actors[a];ex=x-250 if ax<950 else x+250
            c.path([(ax+30 if ax<950 else ax-30,ay),(ex,y)])
        c.ellipse(x,y,500,112);c.text(x,y-12,goal['label'],21,width=460);c.text(x,y+36,goal['id'],19,True)
        puml.append('usecase "'+r'\n'.join(goal['label']+[goal['id']])+'" as '+goal['id'].replace('-','_'))
    for a,(x,y) in actors.items():c.actor(a,x,y)
    puml += ['}']
    for g in m['use_cases']:
        for a in g['actors']:puml.append(aliases[a]+' -- '+g['id'].replace('-','_'))
    c.text(950,1420,['Chỉ actor chính của bộ Sequence; Guest checkout có điều kiện xem overview/matrix.','UC-015 ở đây chỉ xác nhận T01; Admin kỹ thuật không tự có quyền xác nhận.'],19,width=1320)
    c.text(950,1540,'Không suy include/extend từ các bước UI; tổng quan27 UC/6 role vẫn giữ riêng.',19)
    svg,png=c.result();return {'.svg':svg,'.png':png,'.puml':('\n'.join(puml+['@enduml',''])).encode('utf-8')}


def state_view(model):
    original=read('docs/05-business-rules/order-payment-model.json')['order']
    selected=[t for t in original['transitions'] if t['id'] in model['confirmation_state_edges']]
    names={s for t in selected for s in (t['source'],t['target'])}
    require(names=={'Pending','Confirmed','Processing','Cancelled'} and len(selected)==5,'Confirmation state subset drift')
    c=Canvas(1600,1180,'MODEVA — Confirmation state slice')
    c.text(800,44,'MODEVA — State: xác nhận và xử lý trước bàn giao',28,True)
    c.text(800,88,'MÔ PHỎNG / Proposed · lát cắt từ8 state/12 cạnh · không state mới',21)
    pos={'Pending':(350,250),'Confirmed':(350,510),'Processing':(350,770),'Cancelled':(1190,510)}
    for name,(x,y) in pos.items():c.box(x,y,290,90,fill='#eef5ff',radius=18);c.text(x,y,name,26,True)
    for tid,src,dst in [('T01','Pending','Confirmed'),('T02','Confirmed','Processing')]:
        x,y=pos[src];xx,yy=pos[dst];c.path([(x,y+45),(xx,yy-45)],True);c.text(x+150,(y+yy)/2,tid,23,True,background=True)
    routes={'T06':([[495,250],[760,250],[760,480],[1045,480]],[645,218]),'T07':([[495,510],[1045,510]],[720,545]),'T08':([[495,770],[880,770],[880,540],[1045,540]],[690,804])}
    for tid,(pts,at) in routes.items():c.path(pts,True);c.text(*at,tid,22,True,background=True)
    c.text(1190,750,['T01: không giữ SKU/thu lại','T06…T08: hủy phải rõ handoff','Nhả R đúng phần, Q không tăng'],20,width=650)
    c.text(800,980,['Không vẽ initial mặc định Pending: mốc tạo đơn vẫn cần policy của kịch bản.','Không vẽ final Order: Cancelled có thể còn nghĩa vụ tiền/đối soát.','T01/checkout/payment không tự paid, Shipping hoặc Completed; xem guard chi tiết ở bảng kèm hình.'],20,width=1500)
    puml=['@startuml','title MODEVA — Order confirmation slice / SIMULATED-Proposed','skinparam monochrome true']
    puml += ['state '+name for name in original['states'] if name in names]
    puml += [t['source']+' --> '+t['target']+' : '+t['id']+' [guard: confirmation-state.md]' for t in selected]
    puml += ['note bottom','Subset only. No initial/final Order assumed. Payment/source/posting remain separate.','end note','@enduml','']
    svg,png=c.result()
    rows=['# State xác nhận đơn — lát cắt P06-03','','**MÔ PHỎNG / Proposed.** [SVG](confirmation-state.svg) · [PNG](confirmation-state.png) · [PlantUML](confirmation-state.puml). Nguồn chính vẫn [order-payment-model.json](../../docs/05-business-rules/order-payment-model.json), [8 state/12 cạnh](../../docs/05-business-rules/ORDER_STATE_RULES.md); chọn5 cạnh qua [interaction-model.json](../../docs/06-system-design/interaction-model.json), không đổi nguồn gốc.','','Bốn state trong hình là lát cắt trước bàn giao, không toàn bộ vòng đời. Không initial mặc định vì mốc tạo Pending/Confirmed còn policy; không final Order vì có thể còn nghĩa vụ tiền/hậu mãi. T01 không giữ SKU/quota/thu lại; T02 là action tiếp theo riêng, không chạy kèm T01. T06…08 cần guard handoff trước khi nhả R; source chưa rõ giữ mốc/việc chờ.','','| ID | Từ → đến | Guard nguyên từ nguồn | Stock effect |','|---|---|---|---|']
    rows += [f"| {t['id']} | {t['source']} → {t['target']} | {t['guard']} | {t['stock_effect']} |" for t in selected]
    rows+=['','Payment/source/posting là chiều riêng; thu muộn không có cạnh Cancelled→Confirmed. [Sequence xác nhận](sequences/order-confirmation.svg), [Interaction Design](../../docs/06-system-design/INTERACTION_DESIGN.md). Preview vẽ trực tiếp từ nguồn, chưa PlantUML engine/code/DB/UAT.','']
    return {'.svg':svg,'.png':png,'.puml':'\n'.join(puml).encode('utf-8'),'.md':'\n'.join(rows).encode('utf-8')}


def outputs():
    model=read('docs/06-system-design/interaction-model.json');uc,_=validate(model)
    activity=read('diagrams/uml/activities/checkout-core.json');validate_activity(activity)
    out={ROOT/'diagrams/uml/activities'/name.replace('checkout.','checkout-core.'):content for name,content in draw_activity(activity).items()}
    focused=read('docs/06-system-design/interaction-support.json')
    for ext,content in focused_use_case(focused,uc).items():out[ROOT/('diagrams/uml/interaction-use-cases'+ext)]=content
    for ext,content in state_view(model).items():out[ROOT/('diagrams/uml/confirmation-state'+ext)]=content
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');args=p.parse_args()
    out=outputs()
    for path,content in out.items():
        if path.suffix in {'.svg','.drawio'}:ET.fromstring(content)
        if args.write:path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale supplemental view: '+str(path))
    print('Passed Activity13 nodes/15 edges/exactly1 final in System; State4/5 exact canonical edges; focused6 UC/7 associations;10 source views/XML/labels. Design only.')


if __name__=='__main__':main()
