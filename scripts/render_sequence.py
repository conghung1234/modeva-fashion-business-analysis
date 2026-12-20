"""Render a single-actor, two-boundary, control, entity analysis sequence."""
import argparse
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from uml_canvas import Canvas
from requirements_pipeline import load_validate as requirements
from specification_pipeline import load_access

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'diagrams/uml/sequence'
KINDS=['actor','boundary','boundary','control','entity']


def load_validate():
    m=json.loads((OUT/'receipt-history.json').read_text(encoding='utf-8'))
    assert m['evidence_type']=='Simulated'
    assert [p['kind'] for p in m['participants']]==KINDS,'Exactly1 actor and4 object lifelines required'
    assert m['participants'][0]['role']=='Store Manager'
    ids=[p['id'] for p in m['participants']];assert len(ids)==len(set(ids))==5
    stack=[];messages=[]
    for e in m['events']:
        if e['kind']=='message':
            assert e['source'] in ids and e['target'] in ids and e['label']
            if 'Receipt' in {e['source'],e['target']}:
                assert (e['source']=='Receipt')==(e['return'] and e['target']=='Control')
            assert e['source']!='Manager' or e['target'] in {'Home','History'},'No actor access to Control/Entity'
            assert e['target']!='Receipt' or e['source']=='Control','Only Control queries Entity'
            messages.append(e)
        elif e['kind']=='fragment':assert e['type'] in {'break','alt'} and e['guard'];stack.append(e['type'])
        elif e['kind']=='else':assert stack and stack[-1]=='alt' and e['guard']
        elif e['kind']=='end':assert stack;stack.pop()
        else:raise AssertionError('Unknown interaction event')
    assert not stack and len(messages)==25
    assert any('authorize' in ' '.join(e['label']) for e in messages)
    assert len([e for e in messages if e['target']=='Receipt'])==2
    assert set(m['actions'])=={'purchase.read_receipts','stock.read_operational'}
    rows=requirements();by_id={r['Requirement_ID']:r for r in rows}
    assert all(r in by_id for r in m['requirements'])
    access={a['code']:a for a in load_access(rows)['actions']}
    assert all(access[code]['grants']['Store Manager']!='D' for code in m['actions'])
    return m


def generate(m):
    y=300;events=[];stack=[];frames=[];number=0
    for e in m['events']:
        e=dict(e);e['y']=y
        if e['kind']=='fragment':
            e['depth']=len(stack);stack.append(e);y+=85
        elif e['kind']=='end':
            start=stack.pop();frames.append((start,y));y+=35
        elif e['kind']=='else':y+=85
        else:
            number+=1;e['number']=number;y+=100 if e['source']==e['target'] else 78
        events.append(e)
    height=y+180;c=Canvas(2200,height,'MODEVA Sequence - quản lý xem lịch sử nhập hàng - mô phỏng')
    c.text(1100,42,'MODEVA — Sequence: Quản lý xem lịch sử nhập hàng',30,True)
    c.text(1100,88,'Mô phỏng / Draft-Proposed · 1 actor + 2 Boundary + 1 Controller + 1 Entity',23)
    xs={'Manager':170,'Home':520,'History':970,'Control':1470,'Receipt':1970}
    for p in m['participants']:
        x=xs[p['id']]
        if p['kind']=='actor':c.actor('Quản lý',x,180)
        else:
            if p['kind']=='boundary':
                c.path([(x-38,160),(x-38,200)]);c.path([(x-38,180),(x-18,180)]);c.ellipse(x,180,38,38)
            elif p['kind']=='control':
                c.ellipse(x,180,38,38);c.path([(x+2,160),(x-10,147),(x-10,161)],True)
            else:c.ellipse(x,180,38,38);c.path([(x-25,207),(x+25,207)])
            c.text(x,238,[f'«{p["kind"]}»',p['label']],20,width=440)
        c.path([(x,280),(x,y+10)],dashed=True)
    for start,end_y in sorted(frames,key=lambda item:item[0]['depth']):
        left=75+25*start['depth'];right=2120-25*start['depth']
        c.box((left+right)/2,(start['y']+end_y)/2,right-left,end_y-start['y'])
        # Frames must not hide the lifelines; redraw their dashed portions inside the box.
        for x in xs.values():
            if left<x<right:c.path([(x,start['y']),(x,end_y)],dashed=True)
        c.box(left+65,start['y']+17,130,34)
        c.text(left+65,start['y']+17,start['type'],21,True)
        c.text((left+200+right)/2,start['y']+23,'['+start['guard']+']',19,width=right-left-220,background=True)
    puml=['@startuml','hide footbox','skinparam monochrome true','skinparam shadowing false','title MODEVA — Xem lịch sử nhập hàng / mô phỏng Draft-Proposed']
    for p in m['participants']:puml.append(f'{p["kind"]} "{p["label"] if p["kind"]!="actor" else "Quản lý"}" as {p["id"]}')
    for e in events:
        if e['kind']=='fragment':puml.append(e['type']+' ['+e['guard']+']');continue
        if e['kind']=='end':puml.append('end');continue
        if e['kind']=='else':
            c.path([(75,e['y']),(2120,e['y'])],dashed=True)
            c.text(1100,e['y']+23,'['+e['guard']+']',19,width=1960,background=True)
            puml.append('else ['+e['guard']+']');continue
        x1,x2=xs[e['source']],xs[e['target']];yy=e['y'];ret=e['return']
        label=[str(e['number'])+'. '+e['label'][0]]+e['label'][1:]
        c.svg.append(f'<g data-message="{e["number"]}" data-source="{e["source"]}" data-target="{e["target"]}">')
        if x1==x2:
            c.path([(x1,yy),(x1+75,yy),(x1+75,yy+36),(x1,yy+36)],True)
            c.text(x1+250,yy+16,label,18,width=340,background=True)
        else:
            if not ret and e['target']!='Manager':c.box(x2+7,yy+16,14,32)
            c.path([(x1,yy),(x2,yy)],True,dashed=ret)
            c.text((x1+x2)/2,yy-(36 if len(label)>1 else 23),label,18,width=abs(x2-x1)-30,background=True)
        c.svg.append('</g>')
        puml.append(f'{e["source"]} '+('-->' if ret else '->')+f' {e["target"]}: '+str(e['number'])+'. '+r'\n'.join(e['label']))
        if not ret and e['source']!=e['target'] and e['target']!='Manager':
            puml.extend(['activate '+e['target'],'deactivate '+e['target']])
    c.text(1100,y+70,'Actor: Store Manager · Boundary:2 màn hình · Control: NhapHangController · Entity: Receipt (phiếu nhập).',22)
    c.text(1100,y+111,'Read-only: không tăng tồn, sửa phiếu hoặc biến PO dự kiến thành hàng đã nhận. C chưa đủ quyền thì deny/chờ.',20)
    svg,png=c.result();tree=ET.fromstring(svg)
    assert len([e for e in tree.iter() if 'data-message' in e.attrib])==25
    puml+=['@enduml','']
    return {'receipt-history.svg':svg,'receipt-history.png':png,'receipt-history.puml':'\n'.join(puml).encode('utf-8')}


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    m=load_validate()
    for name,value in generate(m).items():
        if a.write:(OUT/name).write_bytes(value)
        else:assert (OUT/name).read_bytes()==value,name
    print('Passed sequence:1 Manager/2 Boundary/1 Control/1 Entity,25 messages, guarded break/alt fragments, controlled Entity access,3 output matches. PlantUML engine/product tests Not Run.')


if __name__=='__main__':main()
