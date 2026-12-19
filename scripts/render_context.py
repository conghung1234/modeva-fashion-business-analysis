"""Render a context diagram as editable Mermaid, SVG and PNG from one model."""
import argparse
import csv
from html import escape
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'diagrams/architecture'
FONT=Path('C:/Windows/Fonts/segoeui.ttf')
BOLD=Path('C:/Windows/Fonts/segoeuib.ttf')


def load_validate():
    data=json.loads((OUT/'context-model.json').read_text(encoding='utf-8'))
    assert data['id']=='CTX-001' and data['evidence_type']=='Simulated' and data['status']=='TO-BE Proposed'
    nodes={n['id']:n for n in data['nodes']}
    assert len(nodes)==7 and len(data['nodes'])==7 and nodes['MODEVA']['kind']=='system'
    assert [f['id'] for f in data['flows']]==[f'DF-{i:03}' for i in range(1,13)]
    assert {s for n in data['nodes'] for s in n['stakeholders']}=={f'SH-{i:03}' for i in range(1,10)}
    with (ROOT/'docs/02-requirement-elicitation/requirements-catalogue.csv').open(encoding='utf-8',newline='') as file:
        reqs={r['Requirement_ID'] for r in csv.DictReader(file)}
    for f in data['flows']:
        assert f['source'] in nodes and f['target'] in nodes and f['source']!=f['target']
        assert (f['source']=='MODEVA')!=(f['target']=='MODEVA'),f['id']
        assert set(f['requirements'])<=reqs and f['payload'].strip(),f['id']
        assert all(p in {f'PROC-{i:03}' for i in range(1,16)} for p in f['processes'])
        external=nodes[f['target'] if f['source']=='MODEVA' else f['source']]
        assert external['box'][1]<f['y']<external['box'][1]+external['box'][3],f['id']
    for n in nodes.values():
        x,y,w,h=n['box'];assert x>=0 and y>=0 and x+w<=data['canvas'][0] and y+h<=data['canvas'][1]
    return data


def generate(data):
    width,height=data['canvas']
    canvas=Image.new('RGB',(width,height),'#f5f4ef');draw=ImageDraw.Draw(canvas)
    svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
         '<title>CTX-001 MODEVA — Context Diagram, mô phỏng, TO-BE Proposed</title>',
         '<desc>Một hệ thống logic và sáu nhóm tương tác, 12 luồng dữ liệu. Carrier/payment chỉ mock. Không phải BPMN hoặc hệ thống đang chạy.</desc>',
         f'<rect width="{width}" height="{height}" fill="#f5f4ef"/>']
    def rect(x,y,w,h,fill,stroke='#c9d1d8',radius=14):
        draw.rounded_rectangle((x,y,x+w,y+h),radius=radius,fill=fill,outline=stroke,width=2)
        svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
    def text(x,y,label,size=20,bold=False,color='#263d50',anchor='middle',max_width=None):
        font=ImageFont.truetype(str(BOLD if bold else FONT),size)
        if max_width is not None:assert draw.textlength(label,font=font)<=max_width,(label,'text exceeds box')
        draw.text((x,y),label,font=font,fill=color,anchor='mm' if anchor=='middle' else 'lm')
        svg.append(f'<text x="{x}" y="{y}" font-family="Segoe UI, Arial, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}" text-anchor="{anchor}" dominant-baseline="central">{escape(label)}</text>')
    def line(x1,y,x2,flow_id,color):
        draw.line((x1,y,x2,y),fill=color,width=3)
        direction=1 if x2>x1 else -1
        points=[(x2,y),(x2-direction*11,y-6),(x2-direction*11,y+6)]
        draw.polygon(points,fill=color)
        svg.append(f'<g id="{flow_id}"><path d="M {x1} {y} L {x2} {y}" fill="none" stroke="{color}" stroke-width="3"/><polygon points="'+ ' '.join(f'{x},{py}' for x,py in points)+f'" fill="{color}"/></g>')
        text((x1+x2)/2,y-15,flow_id,17,True,color)
    text(40,55,'MODEVA / SYSTEM CONTEXT',34,True,anchor='start')
    text(40,104,'CTX-001 · Mô phỏng học tập · TO-BE Proposed · P03-01',22,anchor='start')
    text(40,153,'Đường nối chỉ trao đổi DỮ LIỆU. Payload theo mã DF trong SYSTEM_BOUNDARY.md.',20,anchor='start')
    nodes={n['id']:n for n in data['nodes']}
    for n in data['nodes']:
        if n['kind']=='system':continue
        x,y,w,h=n['box'];fill='#fff9e9' if n['kind']=='mock' else '#ffffff'
        rect(x,y,w,h,fill)
        for i,label in enumerate(n['lines']):
            text(x+w/2,y+36+i*38,label,21 if i==0 else 17,i==0,max_width=w-28)
    x,y,w,h=nodes['MODEVA']['box'];rect(x,y,w,h,'#e7eef3','#294e68',22)
    text(x+w/2,y+47,'MỘT RANH GIỚI PHẦN MỀM LOGIC',17,True,max_width=w-35)
    text(x+w/2,y+108,'MODEVA',43,True)
    text(x+w/2,y+155,'TO-BE · chưa có ứng dụng',22)
    for i,label in enumerate(['Website khách hàng','Quản trị / POS','Đơn · SKU/Tồn · Ưu đãi','Hậu mãi · Quyền/Audit · Báo cáo']):
        text(x+w/2,y+242+i*48,label,22,i<2,max_width=w-32)
    text(x+w/2,y+487,'1 nguồn tồn dùng chung',22,True)
    text(x+w/2,y+538,'Carrier / payment: chỉ MOCK',21,max_width=w-32)
    text(x+w/2,y+596,'Context diagram · Không phải BPMN',18,max_width=w-32)
    for f in data['flows']:
        source=nodes[f['source']];target=nodes[f['target']]
        sx,sy,sw,sh=source['box'];tx,ty,tw,th=target['box']
        if sx<tx:x1,x2=sx+sw,tx
        else:x1,x2=sx,tx+tw
        line(x1,f['y'],x2,f['id'],'#997538' if 'MOCK' in (f['source']+f['target']) else '#456a85')
    rect(40,940,1570,102,'#ffffff','#d5d8dc',10)
    text(64,972,'Social / Excel / nhà cung cấp: nguồn thủ công qua nhân viên; không có API production.',20,anchor='start',max_width=1515)
    text(64,1011,'Không biểu diễn luồng hàng / tiền thật. Nhân viên ở ngoài ranh giới phần mềm, vẫn thuộc tổ chức MODEVA.',20,anchor='start',max_width=1515)
    svg.append('</svg>')
    svg_text='\n'.join(svg)+'\n'
    mermaid=['flowchart LR','  %% CTX-001; Simulated; TO-BE Proposed; data exchange only; not BPMN']
    for n in data['nodes']:
        label='<br/>'.join(n['lines'])
        if n['id']=='MODEVA':label='MODEVA<br/>Website / Quản trị / POS<br/>TO-BE Proposed · Mô phỏng'
        mermaid.append(f'  {n["id"]}["{label}"]')
    for f in data['flows']:mermaid.append(f'  {f["source"]} -->|{f["id"]}| {f["target"]}')
    return svg_text,canvas,'\n'.join(mermaid)+'\n'


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--write',action='store_true');parser.add_argument('--check',action='store_true');args=parser.parse_args()
    if args.write==args.check:parser.error('Choose --write or --check')
    data=load_validate();svg,png,mmd=generate(data)
    xml=ET.fromstring(svg);ids=[el.attrib['id'] for el in xml.iter() if 'id' in el.attrib]
    assert ids==[f['id'] for f in data['flows']] and len(ids)==len(set(ids))
    if args.write:
        (OUT/'context.svg').write_text(svg,encoding='utf-8',newline='\n');png.save(OUT/'context.png')
        (OUT/'context.mmd').write_text(mmd,encoding='utf-8',newline='\n')
    else:
        assert (OUT/'context.svg').read_text(encoding='utf-8')==svg
        assert (OUT/'context.mmd').read_text(encoding='utf-8')==mmd
        with Image.open(OUT/'context.png') as image:assert image.size==tuple(data['canvas']) and image.convert('RGB').tobytes()==png.tobytes()
    print('Passed: CTX-001; one system/six external groups; 12 directed data flows/9 SH; endpoint/requirement references; SVG XML and font bounds; SVG/PNG/Mermaid match model. Not BPMN or app test.')

if __name__=='__main__':main()
