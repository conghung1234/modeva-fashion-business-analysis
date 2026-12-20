"""Render editable two-lane Activity documents with a single System final."""
import xml.etree.ElementTree as ET
from uml_canvas import Canvas
from interaction_pipeline import require


def validate(model):
    nodes={n['id']:n for n in model['nodes']}
    require(len(nodes)==len(model['nodes']),'Duplicate Activity node')
    require(len(model['lanes'])==2,'Two swimlanes required')
    require(sum(n['kind']=='start' for n in nodes.values())==1,'One Activity start required')
    finals=[n for n in nodes.values() if n['kind']=='final']
    require(len(finals)==1 and finals[0]['lane']==1,'Exactly one Activity final in System required')
    adj={k:[] for k in nodes};inc={k:[] for k in nodes}
    for n in nodes.values():
        require(n['kind'] in {'start','final','action','decision','merge'} and n['lane'] in {0,1},'Invalid Activity node')
        require((n['at'][0]<950)==(n['lane']==0),'Activity node outside lane')
    for e in model['edges']:
        require(e['source'] in nodes and e['target'] in nodes and len(e['points'])>=2,'Invalid Activity edge')
        adj[e['source']].append(e);inc[e['target']].append(e)
    for key,n in nodes.items():
        if n['kind']=='decision':require(len(adj[key])>=2 and all(e['guard'] for e in adj[key]) and len({e['guard'] for e in adj[key]})==len(adj[key]),'Distinct decision guards required')
        if n['kind']=='final':require(not adj[key],'Final cannot have outgoing edge')
        if len(inc[key])>1:require(n['kind']=='merge','Explicit merge required')
    def reach(start,graph):
        seen=set();todo=list(start)
        while todo:
            key=todo.pop()
            if key in seen:continue
            seen.add(key);todo.extend(graph[key])
        return seen
    require(reach([n['id'] for n in nodes.values() if n['kind']=='start'],{k:[e['target'] for e in v] for k,v in adj.items()})==set(nodes),'Unreachable Activity node')
    require(reach([finals[0]['id']],{k:[e['source'] for e in v] for k,v in inc.items()})==set(nodes),'Activity path cannot reach final')
    return nodes


def generate(model):
    validate(model);w,h=model.get('size',[1900,2340]);c=Canvas(w,h,model['title'])
    c.text(950,40,model['title'],28,True,width=1800)
    c.text(950,85,model['uc']+' · MÔ PHỎNG / Proposed · đúng1 kết thúc ở System · chưa chạy web',21,width=1800)
    c.box(950,(h+100)/2,1800,h-180);c.path([(950,140),(950,h-40)]);c.path([(50,195),(1850,195)])
    for i,label in enumerate(model['lanes']):c.text(500+900*i,167,label,23,True,width=840)
    for e in model['edges']:
        c.path(e['points'],True)
    for n in model['nodes']:
        x,y=n['at'];kind=n['kind'];c.svg.append(f'<g data-node="{n["id"]}" data-kind="{kind}" data-lane="{n["lane"]}">')
        if kind=='start':c.ellipse(x,y,26,26,'black')
        elif kind=='final':c.ellipse(x,y,34,34);c.ellipse(x,y,21,21,'black')
        elif kind=='action':
            bw,bh=n.get('box',[600,112]);c.box(x,y,bw,bh,'#7dd3ee',22);c.text(x,y,n['label'],21,width=bw-36)
        else:
            s=44 if kind=='decision' else 18;c.polygon([(x,y-s),(x+s,y),(x,y+s),(x-s,y)],'#7dd3ee')
            if kind=='decision':c.text(x+192,y-76,n['label'],20,width=320,background=True)
        c.svg.append('</g>')
    for e in model['edges']:
        if e['guard']:c.text(*e['label_at'],'['+e['guard']+']',19,background=True,width=600)
    c.text(950,h-17,'Kết thúc lượt tương tác; việc chờ/nghĩa vụ nghiệp vụ có thể vẫn còn. Không tự nhận đã thành công.',19,width=1800)
    svg,png=c.result()
    mx=ET.Element('mxfile',host='app.diagrams.net');diagram=ET.SubElement(mx,'diagram',name=model['uc'])
    graph=ET.SubElement(diagram,'mxGraphModel',page='1',pageWidth=str(w),pageHeight=str(h))
    root=ET.SubElement(graph,'root');ET.SubElement(root,'mxCell',id='0');ET.SubElement(root,'mxCell',id='1',parent='0')
    for i,label in enumerate(model['lanes']):
        cell=ET.SubElement(root,'mxCell',id='lane'+str(i),value=label,style='swimlane;horizontal=1;startSize=55;fillColor=#ffffff;fontSize=22;',vertex='1',parent='1')
        ET.SubElement(cell,'mxGeometry',x=str(50+900*i),y='140',width='900',height=str(h-180),**{'as':'geometry'})
    for n in model['nodes']:
        x,y=n['at'];kind=n['kind'];bw,bh=n.get('box',[600,112]) if kind=='action' else ((88,88) if kind=='decision' else (36,36))
        style='rounded=1;whiteSpace=wrap;fillColor=#7dd3ee;fontSize=21;'
        if kind in {'decision','merge'}:style='rhombus;fillColor=#7dd3ee;fontSize=20;'
        if kind=='start':style='ellipse;fillColor=#000000;'
        if kind=='final':style='shape=doubleEllipse;fillColor=#000000;'
        cell=ET.SubElement(root,'mxCell',id=n['id'],value='' if kind=='decision' else '\n'.join(n['label']),style=style,vertex='1',parent='lane'+str(n['lane']))
        ET.SubElement(cell,'mxGeometry',x=str(x-bw/2-(50+900*n['lane'])),y=str(y-bh/2-140),width=str(bw),height=str(bh),**{'as':'geometry'})
        if kind=='decision':
            label=ET.SubElement(root,'mxCell',id=n['id']+'-label',value='\n'.join(n['label']),style='text;html=0;fontSize=20;align=center;verticalAlign=middle;',vertex='1',parent='1')
            ET.SubElement(label,'mxGeometry',x=str(x+40),y=str(y-105),width='320',height='60',**{'as':'geometry'})
    for i,e in enumerate(model['edges']):
        cell=ET.SubElement(root,'mxCell',id='e'+str(i),value=e['guard'],style='edgeStyle=none;endArrow=open;html=0;',edge='1',parent='1',source=e['source'],target=e['target'])
        geo=ET.SubElement(cell,'mxGeometry',relative='1',**{'as':'geometry'});points=ET.SubElement(geo,'Array',**{'as':'points'})
        for x,y in e['points'][1:-1]:ET.SubElement(points,'mxPoint',x=str(x),y=str(y))
    drawio=ET.tostring(mx,encoding='utf-8',xml_declaration=True)+b'\n';ET.fromstring(svg)
    return {'checkout.svg':svg,'checkout.png':png,'checkout.drawio':drawio}
