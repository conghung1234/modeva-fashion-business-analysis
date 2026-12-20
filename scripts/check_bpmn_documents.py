"""Check BPMN references, lanes, control/message flow and DI, not process execution."""
import argparse
import hashlib
import json
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
N={'b':'http://www.omg.org/spec/BPMN/20100524/MODEL','d':'http://www.omg.org/spec/BPMN/20100524/DI',
   'dc':'http://www.omg.org/spec/DD/20100524/DC','di':'http://www.omg.org/spec/DD/20100524/DI'}
FLOW={'startEvent','endEvent','manualTask','userTask','serviceTask','sendTask','receiveTask','exclusiveGateway'}
def local(el):return el.tag.split('}')[-1]
def reachable(start,graph):
    seen=set();pending=list(start)
    while pending:
        node=pending.pop()
        if node in seen:continue
        seen.add(node);pending.extend(graph.get(node,[]))
    return seen

def check(path,require_editor=True):
    tree=ET.parse(path);root=tree.getroot()
    ids=[el.attrib['id'] for el in root.iter() if 'id' in el.attrib];assert len(ids)==len(set(ids)),(path,'duplicate ID')
    by_id={el.attrib['id']:el for el in root.iter() if 'id' in el.attrib}
    processes=root.findall('b:process',N);assert len(processes)==1 and processes[0].attrib['isExecutable']=='false'
    process=processes[0];pid=process.attrib['id']
    nodes={el.attrib['id']:el for el in process if local(el) in FLOW}
    assert nodes and any(local(n)=='startEvent' for n in nodes.values())
    if path.stem=='as-is':assert all(local(n)!='serviceTask' for n in nodes.values()),'AS-IS falsely includes application service'
    lane_members={}
    for lane in process.findall('b:laneSet/b:lane',N):
        for ref in lane.findall('b:flowNodeRef',N):
            assert ref.text in nodes and ref.text not in lane_members,(path,'lane membership')
            lane_members[ref.text]=lane.attrib['id']
    assert set(lane_members)==set(nodes)
    graph={k:[] for k in nodes};reverse={k:[] for k in nodes}
    incoming={k:set() for k in nodes};outgoing={k:set() for k in nodes}
    for flow in process.findall('b:sequenceFlow',N):
        s,t=flow.attrib['sourceRef'],flow.attrib['targetRef'];assert s in nodes and t in nodes,(path,'sequence crosses process')
        graph[s].append(t);reverse[t].append(s);outgoing[s].add(flow.attrib['id']);incoming[t].add(flow.attrib['id'])
    starts={k for k,n in nodes.items() if local(n)=='startEvent'};ends={k for k,n in nodes.items() if local(n)=='endEvent'}
    assert len(starts)==1 and len(ends)>=2
    assert reachable(starts,graph)==set(nodes),(path,'unreachable node')
    assert reachable(ends,reverse)==set(nodes),(path,'node cannot reach end')
    for key,node in nodes.items():
        assert {e.text for e in node.findall('b:incoming',N)}==incoming[key],(path,key,'incoming')
        assert {e.text for e in node.findall('b:outgoing',N)}==outgoing[key],(path,key,'outgoing')
        if local(node)=='startEvent':assert not incoming[key] and outgoing[key]
        elif local(node)=='endEvent':assert incoming[key] and not outgoing[key]
        else:assert incoming[key] and outgoing[key]
        if local(node)=='exclusiveGateway' and len(outgoing[key])>1:
            assert node.attrib.get('default') in outgoing[key],(path,key,'missing default')
            for fid in outgoing[key]:
                f=by_id[fid];assert f.attrib.get('name'),(path,fid,'missing condition label')
                assert bool(f.find('b:conditionExpression',N) is not None)==(fid!=node.attrib['default'])
    participants=root.findall('b:collaboration/b:participant',N)
    assert len(participants)>=2 and sum('processRef' in p.attrib for p in participants)==1
    owners={p.attrib['id']:p.attrib['id'] for p in participants}
    shop=next(p.attrib['id'] for p in participants if p.attrib.get('processRef')==pid)
    owners.update({key:shop for key in nodes})
    for f in root.findall('b:collaboration/b:messageFlow',N):
        assert f.attrib['sourceRef'] in owners and f.attrib['targetRef'] in owners
        assert owners[f.attrib['sourceRef']]!=owners[f.attrib['targetRef']],(path,'message inside same pool')
    shapes=root.findall('d:BPMNDiagram/d:BPMNPlane/d:BPMNShape',N)
    edges=root.findall('d:BPMNDiagram/d:BPMNPlane/d:BPMNEdge',N)
    shape_map={s.attrib['bpmnElement']:s for s in shapes};edge_map={e.attrib['bpmnElement']:e for e in edges}
    assert len(shape_map)==len(shapes) and len(edge_map)==len(edges)
    expected_shapes=set(nodes)|set(lane_members.values())|{p.attrib['id'] for p in participants}|{e.attrib['id'] for e in root.iter() if local(e) in {'textAnnotation','dataObjectReference'}}
    expected_edges={e.attrib['id'] for e in root.iter() if local(e) in {'sequenceFlow','messageFlow','association'}}
    assert set(shape_map)==expected_shapes and set(edge_map)==expected_edges,(path,'DI coverage')
    rects={}
    for key,shape in shape_map.items():
        assert key in by_id
        rect=shape.find('dc:Bounds',N);assert rect is not None
        x,y,w,h=(float(rect.attrib[k]) for k in ['x','y','width','height'])
        assert x>=0 and y>=0 and w>0 and h>0
        rects[key]=(x,y,w,h)
    for key,lane in lane_members.items():
        x,y,w,h=rects[key];lx,ly,lw,lh=rects[lane]
        assert lx<=x and ly<=y and x+w<=lx+lw and y+h<=ly+lh,(path,key,'outside lane')
    for key,edge in edge_map.items():
        points=[(float(p.attrib['x']),float(p.attrib['y'])) for p in edge.findall('di:waypoint',N)]
        assert len(points)>=2 and all(x>=0 and y>=0 for x,y in points)
        origin=by_id[key];excluded={origin.attrib['sourceRef'],origin.attrib['targetRef']}
        for (x1,y1),(x2,y2) in zip(points,points[1:]):
            assert x1==x2 or y1==y2,(path,key,'non-orthogonal route')
            for node_id in set(nodes)-excluded:
                x,y,w,h=rects[node_id];pad=2
                if x1==x2:cross=x+pad<x1<x+w-pad and max(min(y1,y2),y+pad)<min(max(y1,y2),y+h-pad)
                else:cross=y+pad<y1<y+h-pad and max(min(x1,x2),x+pad)<min(max(x1,x2),x+w-pad)
                assert not cross,(path,key,'edge crosses unrelated node',node_id)
    evidence_path=path.parent/'editor-validation.json'
    if require_editor:assert evidence_path.exists(),(path,'missing editor evidence; run editor QA or use --structural-only')
    if evidence_path.exists():
        report=json.loads(evidence_path.read_text(encoding='utf-8'))
        record=next(r for r in report['diagrams'] if r['variant']==path.stem)
        assert record['status']=='Passed' and record['source_sha256']==hashlib.sha256(path.read_bytes()).hexdigest(),(path,'stale editor evidence')
        assert not record['import_warnings'] and not record['roundtrip_warnings'] and record['roundtrip_ids_preserved']
        assert all(record['edit_probe'][key] for key in ['label_saved_and_reimported','undo_restored','move_and_undo'])
        for suffix in ['.svg','.png']:assert path.with_suffix(suffix).exists(),(path,'missing preview',suffix)
    return {'file':path.relative_to(ROOT).as_posix(),'flow_nodes':len(nodes),'sequence_flows':len(process.findall('b:sequenceFlow',N)),
            'message_flows':len(root.findall('b:collaboration/b:messageFlow',N)),'status':'Passed'}

def main():
    allowed={f'PROC-{n:03}' for n in range(1,13)}
    parser=argparse.ArgumentParser();parser.add_argument('--process',choices=sorted(allowed));parser.add_argument('--structural-only',action='store_true');args=parser.parse_args()
    files=sorted(p for p in (ROOT/'diagrams/bpmn').glob((args.process or 'PROC-*')+'/*.bpmn') if p.parent.name in allowed)
    assert files,'No published BPMN documents'
    for directory in {p.parent for p in files}:
        assert {p.stem for p in files if p.parent==directory}=={'as-is','to-be'},'Expected exactly AS-IS/TO-BE per process'
    if args.process:assert len(files)==2,'Expected a complete requested process pair'
    for path in files:print(json.dumps(check(path,not args.structural_only),ensure_ascii=False))
    print('Passed BPMN document references/lanes/control flow/reachability/defaults/message pools/DI/node routing'+('/editor evidence/previews' if not args.structural_only else '; editor evidence not required in structural-only mode')+'; not workflow execution or product testing.')

if __name__=='__main__':main()
