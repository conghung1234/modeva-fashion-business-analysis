"""Render the user-requested two-lane checkout activity example, not workflow code."""
import argparse
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from uml_canvas import Canvas

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'diagrams/uml/activity'


def load_validate():
    m=json.loads((OUT/'checkout.json').read_text(encoding='utf-8'))
    assert m['evidence_type']=='Simulated' and m['uc']=='UC-010'
    assert m['lanes']==['Khách mua (Customer/Guest hợp lệ)','Hệ thống MODEVA']
    nodes={n['id']:n for n in m['nodes']};assert len(nodes)==len(m['nodes'])
    assert sum(n['kind']=='start' for n in nodes.values())==1
    assert sum(n['kind']=='final' for n in nodes.values())==1,'Exactly one Activity final required'
    assert all(n['lane']==1 for n in nodes.values() if n['kind']=='final'),'All final/stop nodes must be in System per user correction'
    for n in nodes.values():
        assert n['lane'] in {0,1} and n['kind'] in {'start','final','action','decision','merge'}
        assert (n['at'][0]<950)==(n['lane']==0),'Node geometry must match its lane'
    adjacency={nid:[] for nid in nodes};incoming={nid:[] for nid in nodes}
    for e in m['edges']:
        assert e['source'] in nodes and e['target'] in nodes and len(e['points'])>=2
        adjacency[e['source']].append(e);incoming[e['target']].append(e)
    for nid,n in nodes.items():
        if n['kind']=='decision':assert len(adjacency[nid])>=2 and all(e['guard'] for e in adjacency[nid]) and len({e['guard'] for e in adjacency[nid]})==len(adjacency[nid])
        if n['kind']=='final':assert not adjacency[nid]
        elif n['kind']!='start':assert incoming[nid]
        if len(incoming[nid])>1:assert n['kind']=='merge','Retry re-entry requires explicit merge'
    visited=set();todo=['start']
    while todo:
        n=todo.pop()
        if n in visited:continue
        visited.add(n);todo.extend(e['target'] for e in adjacency[n])
    assert visited==set(nodes)
    assert {e['guard'] for e in adjacency['result']}=={'Đã chốt','Từ chối','Chưa rõ'}
    assert set(m['fr'])=={'FR-006','FR-009','FR-010','FR-012','FR-013','FR-017','FR-018'}
    return m


def generate(m):
    if 'title' in m:
        from activity_canvas import generate as draw_single_final
        return draw_single_final(m)
    c=Canvas(1900,2240,'Activity MODEVA checkout - mô phỏng Draft/Proposed')
    c.text(950,40,'MODEVA — Activity: Checkout và xác nhận đặt hàng',29,True)
    c.text(950,87,'UC-010 · Mô phỏng / Draft-Proposed · sơ đồ theo mẫu swimlane người dùng gửi',22)
    c.box(950,1175,1800,2090);c.path([(950,130),(950,2220)]);c.path([(50,180),(1850,180)])
    for i,label in enumerate(m['lanes']):c.text(500+i*900,155,label,23,True)
    for e in m['edges']:
        c.svg.append(f'<g data-flow="{e["source"]}:{e["target"]}">');c.path([tuple(p) for p in e['points']],True);c.svg.append('</g>')
    for n in m['nodes']:
        x,y=n['at'];c.svg.append(f'<g id="activity-{n["id"]}" data-kind="{n["kind"]}">')
        if n['kind']=='start':c.ellipse(x,y,26,26,'black')
        elif n['kind']=='final':c.ellipse(x,y,32,32);c.ellipse(x,y,20,20,'black')
        elif n['kind']=='action':c.box(x,y,600,94,'#7dd3ee',25);c.text(x,y,n['label'],22,width=550)
        else:
            size=44 if n['kind']=='decision' else 18
            c.polygon([(x,y-size),(x+size,y),(x,y+size),(x-size,y)],'#7dd3ee')
            if n['kind']=='decision':c.text(x+190,y-76,n['label'],21,width=300)
        c.svg.append('</g>')
    for e in m['edges']:
        if e['guard']:c.text(*e['label_at'],'['+e['guard']+']',20)
    c.text(950,2160,'Chưa rõ ≠ thất bại/rollback; tra cùng ý định, không tạo đơn/giữ/lượt lần hai.',21)
    c.text(950,2193,'Guest chỉ checkout khi proof/policy đã đủ; COD không là đã thu. Chưa code hoặc chạy giao dịch.',19)
    svg,png=c.result()
    mx=ET.Element('mxfile',host='app.diagrams.net');diagram=ET.SubElement(mx,'diagram',name='MODEVA Checkout')
    graph=ET.SubElement(diagram,'mxGraphModel',dx='1900',dy='2240',grid='1',page='1',pageWidth='1900',pageHeight='2240')
    root=ET.SubElement(graph,'root');ET.SubElement(root,'mxCell',id='0');ET.SubElement(root,'mxCell',id='1',parent='0')
    for i,label in enumerate(m['lanes']):
        cell=ET.SubElement(root,'mxCell',id='lane'+str(i),value=label,style='swimlane;horizontal=1;startSize=50;fillColor=#ffffff;strokeColor=#000000;fontSize=22;',vertex='1',parent='1')
        ET.SubElement(cell,'mxGeometry',x=str(50+900*i),y='130',width='900',height='2090',**{'as':'geometry'})
    for n in m['nodes']:
        x,y=n['at'];kind=n['kind'];size=88 if kind=='decision' else 36
        w,h=(600,94) if kind=='action' else (size,size)
        style='rounded=1;arcSize=30;whiteSpace=wrap;html=0;fillColor=#7dd3ee;strokeColor=#000000;fontSize=22;'
        if kind in {'decision','merge'}:style='rhombus;fillColor=#7dd3ee;strokeColor=#000000;fontSize=20;'
        if kind in {'start','final'}:style='ellipse;fillColor=#000000;strokeColor=#000000;'
        if kind=='final':style='shape=doubleEllipse;fillColor=#000000;strokeColor=#000000;'
        cell=ET.SubElement(root,'mxCell',id=n['id'],value='' if kind=='decision' else '\n'.join(n['label']),style=style,vertex='1',parent='lane'+str(n['lane']))
        ET.SubElement(cell,'mxGeometry',x=str(x-w/2-(50+900*n['lane'])),y=str(y-h/2-130),width=str(w),height=str(h),**{'as':'geometry'})
        if kind=='decision':
            label=ET.SubElement(root,'mxCell',id=n['id']+'-label',value='\n'.join(n['label']),style='text;html=0;fontSize=21;align=center;verticalAlign=middle;',vertex='1',parent='1')
            ET.SubElement(label,'mxGeometry',x=str(x+40),y=str(y-96),width='300',height='40',**{'as':'geometry'})
    for i,e in enumerate(m['edges']):
        cell=ET.SubElement(root,'mxCell',id='edge'+str(i),value=e['guard'],style='edgeStyle=none;endArrow=open;html=0;strokeColor=#000000;',edge='1',parent='1',source=e['source'],target=e['target'])
        geo=ET.SubElement(cell,'mxGeometry',relative='1',**{'as':'geometry'})
        points=ET.SubElement(geo,'Array',**{'as':'points'})
        for x,y in e['points'][1:-1]:ET.SubElement(points,'mxPoint',x=str(x),y=str(y))
    drawio=ET.tostring(mx,encoding='utf-8',xml_declaration=True)+b'\n'
    ET.fromstring(svg);ET.fromstring(drawio)
    return {'checkout.svg':svg,'checkout.png':png,'checkout.drawio':drawio}


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    m=load_validate()
    for name,value in generate(m).items():
        if a.write:(OUT/name).write_bytes(value)
        else:assert (OUT/name).read_bytes()==value,name
    print(f"Passed activity:2 lanes/{len(m['nodes'])} reachable nodes/{len(m['edges'])} edges, guarded decisions/explicit retry merge,3 matching outputs. Draw.io engine/product tests Not Run.")


if __name__=='__main__':main()
