"""ERD/Class previews from design sources; no external UML engine/database."""
import argparse
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET

import data_design_pipeline as data
from uml_canvas import Canvas

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'diagrams/erd/data-views.json'


def compact(t):
    nullable=t.startswith('Nullable'); t=data.type_base(t)
    if t.startswith('Enum<'):r='enum'
    elif t.startswith('List<'):r=compact(t[5:-1])+'[]'
    elif t.startswith('Ref<'):r='ObjectId'
    elif t.startswith('Shape<'):r=t[6:-1]
    else:r=t
    return r+('?' if nullable else '')


def fields_for(name,d):
    if name.startswith('@'):
        return data.named(next(s for s in d['shapes'] if s['name']==name[1:])['fields'])
    c=next(c for c in d['collections'] if c['name']==name)
    return {**data.named(d['common_fields']),**data.named(c['fields'])}


def check(v,d):
    data.require(v['evidence_type']=='Simulated','Simulation label required')
    collections={c['name'] for c in d['collections']}
    seen=set()
    for view in v['erd_views'].values():
        names=[n['name'] for n in view['nodes']]
        data.require(len(names)==len(set(names)),'Repeated node in same ERD view')
        seen.update(names)
        for n in view['nodes']:
            data.require(n['name'] in collections,'Unknown collection in ERD')
            data.require(set(n['fields'])<=fields_for(n['name'],d).keys(),'Unknown field in ERD')
        for e in view['relations']:
            data.require(e['source'] in names and e['target'] in names,'Unknown ERD endpoint')
            data.require(e['source_cardinality'] in {'1','0..1','0..*','1..*'} and e['target_cardinality'] in {'1','0..1','0..*','1..*'},'Missing cardinality')
    data.require(seen==collections,'ERD views must cover every core collection')
    names=[n['name'] for n in v['classes']['nodes']]
    data.require(len(names)==len(set(names)),'Duplicate class')
    for n in v['classes']['nodes']:
        if n['source']:
            data.require(set(n['fields'])<=fields_for(n['source'],d).keys(),'Class field drift')
        data.require(n['methods'] and n['stereotype'],'Missing class contract')
    for e in v['classes']['relations']:
        data.require(e['source'] in names and e['target'] in names,'Unknown class endpoint')


def relationships(d):
    """Complete Ref paths including nested shapes; diagrams show selected links."""
    shapes=data.named(d['shapes'])
    rows=[]
    def visit(collection,fields,prefix='',optional=False,in_array=False,stack=()):
        for f in fields:
            path=prefix+f['name']; t=f['type']; opt=optional or t.startswith('Nullable') or f['presence']!='R'
            t=data.type_base(t); many=in_array
            if t.startswith('List<'):t=t[5:-1];path+='[]';many=True
            if t.startswith('Shape<'):
                name=t[6:-1]; data.require(name not in stack,'Shape cycle')
                visit(collection,shapes[name]['fields'],path+'.',opt,many,stack+(name,))
            elif t.startswith('Ref<'):
                target=t[4:-1]
                rows.append(dict(collection=collection,path=path,target=target,forward='0..*' if many else '0..1' if opt else '1',inverse='0..1' if (collection,path) in {('customers','userId'),('orders','requestId'),('inventory','skuId'),('payments','operationId'),('refunds','operationId'),('shipments','orderId')} else '0..*'))
    for c in d['collections']:visit(c['name'],c['fields'])
    return rows


def draw(view,d,is_class=False):
    w,h=view['size']; c=Canvas(w,h,view['title'])
    c.text(w/2,42,view['title'],30,True,width=w-60)
    c.text(w/2,86,'MÔ PHỎNG · Proposed · Thiết kế, chưa code hoặc chạy database',21,width=w-60)
    for e in view['relations']:
        kind=e.get('kind','association')
        c.path(e['points'],arrow=kind=='dependency',dashed=kind=='dependency')
        if kind=='composition':
            (x,y),(xx,yy)=e['points'][:2];dx=0 if xx==x else (1 if xx>x else -1);dy=0 if yy==y else (1 if yy>y else -1)
            c.polygon([(x,y),(x+dx*13-dy*7,y+dy*13+dx*7),(x+dx*26,y+dy*26),(x+dx*13+dy*7,y+dy*13-dx*7)],fill='black')
    for n in view['nodes']:
        x,y,bw,bh=n['box'];left=x-bw/2;top=y-bh/2
        c.box(x,y,bw,bh,fill='#f8fafc' if is_class else '#eff6ff',radius=0)
        c.text(x,top+28,n['name'],25,True,width=bw-24)
        source=n.get('source') if is_class else n['name']
        fs=fields_for(source,d) if source else {}
        if is_class:
            c.text(x,top+59,'«'+n['stereotype']+'»',17,width=bw-25)
            c.path([(left,top+80),(left+bw,top+80)])
            for i,key in enumerate(n['fields']):c.text(x,top+106+i*28,key+': '+compact(fs[key]['type']),20,width=bw-25)
            c.path([(left,top+202),(left+bw,top+202)])
            for i,text in enumerate(n['methods']):c.text(x,top+230+i*29,text,19,width=bw-25)
        else:
            c.path([(left,top+52),(left+bw,top+52)])
            keys=['_id']+[key for key in n['fields'] if key!='_id']
            for i,key in enumerate(keys):
                c.text(x,top+79+i*30,key+': '+compact(fs[key]['type'])+(' [PK]' if key=='_id' else ''),19,width=bw-25)
    for e in view['relations']:
        c.text(*e['at'],e['label'],18,background=True,width=750)
        for points,key in [(e['points'],'source_cardinality'),(list(reversed(e['points'])),'target_cardinality')]:
            if not e.get(key):continue
            (x,y),(xx,yy)=points[:2]
            dx=0 if xx==x else (1 if xx>x else -1);dy=0 if yy==y else (1 if yy>y else -1)
            c.text(x+dx*52+(24 if dx==0 else 0),y+dy*40+(-15 if dy==0 else 0),e[key],18,background=True,width=90)
    notes=['Các thuộc tính/phương thức là hợp đồng thiết kế, chưa implementation; xem từ điển cho đầy đủ field.','Hình thoi tô: composition · nét đứt: dependency · association ghi multiplicity tại hai đầu.'] if is_class else ['ObjectId là PK; Ref là tham chiếu do ứng dụng kiểm, không FK/cascade tự động MongoDB.','Hình chọn quan hệ chính; register kèm nguồn liệt kê mọi Ref path, gồm path nhúng và self-reference.']
    c.text(w/2,h-65,notes,20,width=w-60)
    return c.result()


def mermaid(view,d):
    rows=['%% Generated selected ERD from JSON; PNG/SVG drawn by repository renderer.','erDiagram']
    for n in view['nodes']:
        rows.append('  '+n['name']+' {')
        fs=fields_for(n['name'],d)
        for key in ['_id']+[p for p in n['fields'] if p!='_id']:
            typ=re.sub(r'[^A-Za-z0-9_]','_',compact(fs[key]['type']))
            rows.append(f'    {typ} {key}'+(' PK' if key=='_id' else ''))
        rows.append('  }')
    left={'1':'||','0..1':'|o','0..*':'}o','1..*':'}|'}
    right={'1':'||','0..1':'o|','0..*':'o{','1..*':'|{'}
    for e in view['relations']:
        rows.append(f'  {e["source"]} {left[e["source_cardinality"]]}--{right[e["target_cardinality"]]} {e["target"]} : "{e["label"]}"')
    return '\n'.join(rows)+'\n'


def plantuml(view,d):
    rows=['@startuml','title MODEVA core classes — SIMULATED / Proposed','skinparam classAttributeIconSize 0']
    for n in view['nodes']:
        rows.append(f'class {n["name"]} <<{n["stereotype"]}>> {{')
        fs=fields_for(n['source'],d) if n['source'] else {}
        rows += ['  '+key+': '+compact(fs[key]['type']) for key in n['fields']]
        rows+=['  --']+['  '+m for m in n['methods']]+['}']
    symbols={'composition':'*--','association':'--','dependency':'..>'}
    for e in view['relations']:
        a=(' "'+e['source_cardinality']+'"') if e.get('source_cardinality') else ''
        b=('"'+e['target_cardinality']+'" ') if e.get('target_cardinality') else ''
        rows.append(f'{e["source"]}{a} {symbols[e["kind"]]} {b}{e["target"]} : {e["label"]}')
    return '\n'.join(rows+['@enduml',''])


def outputs():
    d=data.load();data.validate(d)
    v=json.loads(SOURCE.read_text(encoding='utf-8'));check(v,d)
    result={}
    for name,view in v['erd_views'].items():
        svg,png=draw(view,d)
        for suffix,content in [('svg',svg),('png',png),('mmd',mermaid(view,d).encode('utf-8'))]:result[ROOT/f'diagrams/erd/{name}.{suffix}']=content
    svg,png=draw(v['classes'],d,True)
    for suffix,content in [('svg',svg),('png',png),('puml',plantuml(v['classes'],d).encode('utf-8'))]:result[ROOT/f'diagrams/uml/classes.{suffix}']=content
    refs=relationships(d)
    rows=['# ERD MongoDB và Class Diagram — hướng dẫn nguồn','','**MÔ PHỎNG / Proposed; chưa schema hoặc ứng dụng chạy thật.** [Database Design](../../docs/06-system-design/DATABASE_DESIGN.md), [field dictionary](../../docs/06-system-design/DATA_DICTIONARY.md).','','## Xem sơ đồ','']
    for name in v['erd_views']:
        rows += [f'- [{name} SVG]({name}.svg) · [PNG]({name}.png) · [Mermaid]({name}.mmd)']
    rows += ['- [Class Diagram SVG](../uml/classes.svg) · [PNG](../uml/classes.png) · [PlantUML](../uml/classes.puml)','','[Layout/quan hệ/class contract chỉnh sửa](data-views.json) +[schema design nguồn](../../docs/06-system-design/mongo-data-model.json). Chạy `python -X utf8 scripts/render_data_design.py --write` / `--check`. Preview vẽ trực tiếp từ JSON qua Canvas của repo; không tuyên bố chạy Mermaid/PlantUML engine. Class methods là trách nhiệm dự kiến, chưa có code. Class Diagram chọn aggregate/value object/service tiêu biểu; field đầy đủ ở dictionary, không coi12 class là toàn bộ class của sản phẩm.','','## Cách đọc quan hệ','','ERD gồm1 tổng quan12 collection/10 quan hệ và4 view chi tiết phủ24 collection, cùng một database thiết kế; cùng collection xuất hiện lại theo ID để đọc rõ. Multiplicity nằm sát endpoint: `1`, `0..1`, `0..*`, `1..*`; quan hệ ghi đường ref/ý nghĩa. Một số đường nhấn quan hệ logic qua skuId hoặc quan hệ ngược, không phải mọi đường là field ObjectId trực tiếp tới `_id` của hộp bên cạnh. Hình chỉ chọn liên kết chính; register dưới đây resolve tất cả Ref path theo dictionary. Bản thân Ref/unique index không cấp quyền, tạo join hoặc bảo vệ snapshot.','','## Register mọi Ref path (không gồm actorId chung)','',f'{len(refs)} path khai báo, tự resolve qua Shape/List/Nullable; common actorId của mọi collection trỏ0..1 users, phía ngược0..*. Mỗi Ref item trỏ tối đa một document; cột số đích là tổng theo path của một parent, `0..*` có thể do array và vẫn bị giới hạn kỹ thuật. Min của array/điều kiện delivery/commit còn theo rule field. Unique quan hệ ngược ở đây chỉ suy từ các khóa đơn rõ; mọi quan hệ tham chiếu cần server kiểm cùng parent/scope/transaction.','','| Collection / path | Đích `_id` | Số đích theo path | Parent theo một đích |','|---|---|---|---|']
    rows += [f"| {r['collection']}.{r['path']} | {r['target']} | {r['forward']} | {r['inverse']} |" for r in refs]
    rows += ['','Các lineId/receiptLineId/orderRevision/reversesId trong document là khóa cục bộ, kiểm parent + revision + key; không phải Ref<ObjectId> nên không nằm trong register này. Ledger self-reference dùng correction/basedOn, không cascade. Fullscope đã hoãn được ghi ở bridge Database Design, không vẽ như collection đã có.','']
    result[ROOT/'diagrams/erd/README.md']='\n'.join(rows).encode('utf-8')
    return result


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');args=p.parse_args()
    out=outputs()
    for path,content in out.items():
        if path.suffix=='.svg':ET.fromstring(content)
        if args.write:path.write_bytes(content)
        else:data.require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale diagram: '+str(path))
    print(f'Passed: {len(out)} ERD/class/register views; all24 collections represented, selected fields resolve, XML/label width/source-view; no UML engine or database execution.')


if __name__=='__main__':main()
