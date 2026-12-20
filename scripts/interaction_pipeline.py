"""P06-03 diagram/document sources only; no application, HTTP gateway or DB IO."""
import argparse
import json
from pathlib import Path
import xml.etree.ElementTree as ET

from uml_canvas import Canvas

ROOT=Path(__file__).resolve().parents[1]
SPEC=ROOT/'docs/06-system-design'
SOURCE=SPEC/'interaction-model.json'
KINDS=['actor','boundary','boundary','control','entity']
IDS=['A','H','F','C','E']


def read(path):return json.loads((ROOT/path).read_text(encoding='utf-8'))
def require(ok,message):
    if not ok:raise ValueError(message)


def validate(m):
    require(m['evidence_type']=='Simulated','Simulation required')
    uc={x['id']:x for x in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    stories={x['id']:x for x in read('docs/04-requirements-specification/web-core-stories.json')['stories']}
    access={x['code']:x for x in read('docs/04-requirements-specification/access-policy.json')['actions']}
    data=read('docs/06-system-design/mongo-data-model.json')
    collections={x['name'] for x in data['collections']}
    operations=next(c for c in data['collections'] if c['name']=='operations')
    op_kinds=next(f['type'] for f in operations['fields'] if f['name']=='kind')[5:-1].split(',')
    required={'login':{'server_auth','session_commit'},'cart':{'draft_only'},'checkout':{'atomic_commit'},'payment':{'persist_intent','dispatch_after_commit','trusted_source','post_once','ignore_browser_success','late_capture','resume_after_proof'},'order-confirmation':{'confirm_t01','confirm_guard'}}
    require([f['id'] for f in m['flows']]==list(required),'Exactly five named core flows')
    for f in m['flows']:
        ps=f['participants']
        require([p['kind'] for p in ps]==KINDS and [p['id'] for p in ps]==IDS,'Exactly1 actor +2 Boundary +1 Control +1 Entity')
        require(f['uc'] and set(f['uc'])<=uc.keys(),'Unknown UC')
        require(all(uid in uc and f['role'] in uc[uid]['primary'] for uid in f['uc']),'Actor outside canonical UC')
        require(f['stories'] and set(f['stories'])<=stories.keys(),'Unknown story')
        for sid in f['stories']:require(set(stories[sid]['uc']) & set(f['uc']),'Story/UC trace drift')
        for code in f['actions']:
            require(code in access and access[code]['execution']=='human' and access[code]['grants'][f['role']]!='D','Invalid actor grant')
        for code in f.get('source_actions',[]):require(code in access and access[code]['execution']=='external_mock','Mock source action must remain external')
        require(set(f['collections'])<=collections,'Unknown collection mapping')
        require(f['operation_kind'] is None or f['operation_kind'] in op_kinds,'Operation kind not in data design')
        stack=[];tags=set();messages=[];tagpos={}
        for i,e in enumerate(f['events']):
            if e['kind']=='fragment':
                require(e['type'] in {'break','alt','opt','group'} and e['guard'],'Invalid fragment')
                stack.append(e['type'])
            elif e['kind']=='else':require(stack and stack[-1]=='alt' and e['guard'],'Else outside alt')
            elif e['kind']=='end':require(stack,'Unbalanced end');stack.pop()
            else:
                require(e['kind']=='message' and e['source'] in IDS and e['target'] in IDS and e['label'],'Bad message')
                s,t=e['source'],e['target']
                require(s!='A' or t in {'H','F'},'Actor bypasses Boundary')
                require(t!='E' or s=='C','Only Control calls Entity')
                require(s!='E' or (t=='C' and e['returning']),'Entity returns only to Control')
                require(t!='A' or (s in {'H','F'} and e['returning']),'Only Boundary displays actor result')
                require(s not in {'H','F'} or t not in {'E'},'Boundary cannot query Entity')
                if e.get('tag'):
                    tags.add(e['tag']);tagpos.setdefault(e['tag'],i)
                    if e['tag'] in {'dispatch_after_commit','resume_after_proof'}:require('group' not in stack,'Mock dispatch inside transaction')
                    if e['tag'] in {'atomic_commit','session_commit','persist_intent','post_once','confirm_t01','draft_only'}:require('group' in stack,'Missing transaction scope')
                messages.append(e)
        require(not stack and messages,'Unbalanced fragments')
        require(required[f['id']]|{'own_scope','recover_same'}<=tags,'Missing safety/recovery design step')
        if f['id']=='payment':require(tagpos['persist_intent']<tagpos['dispatch_after_commit']<tagpos['trusted_source']<tagpos['post_once'],'Payment provenance/order invalid')
    known=read('docs/05-business-rules/order-payment-model.json')['order']['transitions']
    require(set(m['confirmation_state_edges'])=={'T01','T02','T06','T07','T08'} and set(m['confirmation_state_edges'])<={t['id'] for t in known},'State slice drift')
    return uc,stories


def sequence(f):
    xs={'A':150,'H':530,'F':1080,'C':1690,'E':2290};w=2500
    y=310;events=[];frames=[];stack=[];number=0
    for original in f['events']:
        e={**original,'y':y}
        if e['kind']=='fragment':e['depth']=len(stack);stack.append(e);y+=112
        elif e['kind']=='end':start=stack.pop();frames.append((start,y));y+=40
        elif e['kind']=='else':y+=112
        else:number+=1;e['number']=number;y+=110 if e['source']==e['target'] else 91
        events.append(e)
    height=y+190;c=Canvas(w,height,'MODEVA / '+f['title'])
    c.text(w/2,44,'MODEVA — '+f['title'],30,True,width=w-60)
    c.text(w/2,88,'MÔ PHỎNG / Proposed · đúng1 actor +2 Boundary +1 Control +1 Entity · chưa code',22,width=w-60)
    for start,end_y in sorted(frames,key=lambda pair:pair[0]['depth']):
        left=60+20*start['depth'];right=w-60-20*start['depth']
        c.box((left+right)/2,(start['y']+end_y)/2,right-left,end_y-start['y'])
    for p in f['participants']:
        x=xs[p['id']]
        if p['kind']=='actor':c.actor(p['label'],x,180)
        else:
            if p['kind']=='boundary':c.path([(x-38,160),(x-38,200)]);c.path([(x-38,180),(x-18,180)]);c.ellipse(x,180,38,38)
            elif p['kind']=='control':c.ellipse(x,180,38,38);c.path([(x+2,160),(x-10,147),(x-10,161)],True)
            else:c.ellipse(x,180,38,38);c.path([(x-25,207),(x+25,207)])
            c.text(x,238,['«'+p['kind']+'»',p['label']],20,width=480)
        c.path([(x,280),(x,y+10)],dashed=True)
    for start,end_y in frames:
        left=60+20*start['depth'];right=w-60-20*start['depth']
        c.box(left+70,start['y']+18,140,36)
        c.text(left+70,start['y']+18,start['type'],20,True)
        c.text((left+190+right)/2,start['y']+27,'['+start['guard']+']',19,background=True,width=right-left-210)
    puml=['@startuml','hide footbox','skinparam monochrome true','skinparam shadowing false','title MODEVA — '+f['title']+' / SIMULATED-Proposed']
    for p in f['participants']:puml.append(p['kind']+' "'+p['label']+'" as '+p['id'])
    for e in events:
        if e['kind']=='fragment':puml.append(e['type']+' ['+e['guard']+']');continue
        if e['kind']=='end':puml.append('end');continue
        if e['kind']=='else':
            c.path([(60,e['y']),(w-60,e['y'])],dashed=True)
            c.text(w/2,e['y']+27,'['+e['guard']+']',19,background=True,width=w-160)
            puml.append('else ['+e['guard']+']');continue
        x1,x2=xs[e['source']],xs[e['target']];yy=e['y'];ret=e['returning']
        label=[str(e['number'])+'. '+e['label'][0]]+e['label'][1:]
        c.svg.append(f'<g data-message="{e["number"]}" data-source="{e["source"]}" data-target="{e["target"]}">')
        if x1==x2:
            c.path([(x1,yy),(x1+75,yy),(x1+75,yy+36),(x1,yy+36)],True)
            c.text(x1+295,yy+13,label,17,width=465,background=True)
        else:
            if not ret and e['target']!='A':c.box(x2+7,yy+15,14,30)
            c.path([(x1,yy),(x2,yy)],True,dashed=ret)
            c.text((x1+x2)/2,yy-(38 if len(label)>1 else 24),label,17,width=abs(x2-x1)-35,background=True)
        c.svg.append('</g>')
        puml.append(e['source']+(' --> ' if ret else ' -> ')+e['target']+': '+str(e['number'])+'. '+r'\n'.join(e['label']))
        if not ret and e['source']!=e['target'] and e['target']!='A':puml+=['activate '+e['target'],'deactivate '+e['target']]
    c.text(w/2,y+65,' / '.join(f['uc'])+' · '+f['role']+' · Entity là facade aggregate/UoW của mô hình phân tích.',20,width=w-60)
    c.text(w/2,y+110,'Phạm vi diagram lược gọn; MongoDB/mock adapter không thêm lifeline. Nguồn/quyền/transaction xem Interaction Design.',20,width=w-60)
    svg,png=c.result();root=ET.fromstring(svg)
    require(len([x for x in root.iter() if 'data-message' in x.attrib])==number,'Missing SVG messages')
    return {'.svg':svg,'.png':png,'.puml':('\n'.join(puml+['@enduml',''])).encode('utf-8')}


def trace_block(m,uc,stories):
    rows=['<!-- interaction-trace:start -->','','## Trace và hợp đồng5 luồng','', '| Luồng | UC / US / AC canonical | Quyền / Entity → dữ liệu chính | Kết quả và ngoại lệ |','|---|---|---|---|']
    for f in m['flows']:
        ucs=', '.join(f'[{u}](../04-requirements-specification/use-cases/{u}.md)' for u in f['uc'])
        ids=', '.join(f['stories']);acs=', '.join(c['id'] for s in f['stories'] for c in stories[s]['criteria'])
        rows.append(f"| [{f['title']}](../../diagrams/uml/sequences/{f['id']}.svg) | {ucs}; {ids}; {acs} | {f['role']}: {', '.join(f['actions'])}; {f['participants'][-1]['label']} → {', '.join(f['collections'])} | Thành công có nguồn, deny/conflict và unknown/recovery. {' '.join(f['notes'])} |")
    rows += ['','## Bảng bước Sequence (cùng nguồn với hình)','']
    for f in m['flows']:
        rows += [f'<a id="flow-{f["id"]}"></a>',f'### {f["title"]}','',f"[SVG](../../diagrams/uml/sequences/{f['id']}.svg) · [PNG](../../diagrams/uml/sequences/{f['id']}.png) · [PlantUML](../../diagrams/uml/sequences/{f['id']}.puml)",'','| Bước / fragment | Từ → đến | Nội dung |','|---|---|---|']
        i=0
        for e in f['events']:
            if e['kind']=='message':i+=1;rows.append(f"| {i} | {e['source']} → {e['target']} | {' / '.join(e['label'])} |")
            elif e['kind']=='fragment':rows.append(f"| {e['type']} | — | {e['guard']} |")
            elif e['kind']=='else':rows.append(f"| else | — | {e['guard']} |")
            else:rows.append('| end | — | Kết thúc fragment |')
        rows.append('')
    rows+=['<!-- interaction-trace:end -->']
    return '\n'.join(rows)


def outputs(m):
    uc,stories=validate(m);out={}
    folder=ROOT/'diagrams/uml/sequences'
    for f in m['flows']:
        for ext,content in sequence(f).items():out[folder/(f['id']+ext)]=content
    doc=SPEC/'INTERACTION_DESIGN.md'
    if doc.exists():
        text=doc.read_text(encoding='utf-8');start='<!-- interaction-trace:start -->';end='<!-- interaction-trace:end -->'
        require(text.count(start)==text.count(end)==1,'Missing trace markers')
        out[doc]=(text.split(start)[0]+trace_block(m,uc,stories)+text.split(end)[1]).encode('utf-8')
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');args=p.parse_args()
    m=json.loads(SOURCE.read_text(encoding='utf-8'));out=outputs(m)
    for path,content in out.items():
        if args.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale output: '+str(path))
    count=sum(e['kind']=='message' for f in m['flows'] for e in f['events'])
    print(f'Passed5 sequences / {count} messages / 1 actor+4 objects each; canonical trace/role/collection/fragment/provenance guards and {len(out)} matching views. Design only; product tests Not Run.')


if __name__=='__main__':main()
