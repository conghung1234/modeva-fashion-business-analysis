"""Render editable UML text and deterministic SVG/PNG views from the UC register."""
import argparse
from html import escape
import io
from pathlib import Path
import xml.etree.ElementTree as ET
from PIL import Image, ImageDraw, ImageFont
from use_case_pipeline import load_validate

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT/'diagrams/uml'
ALIASES = {'Admin':'admin', 'Store Manager':'manager', 'Sales Staff':'sales',
           'Warehouse Staff':'warehouse', 'Customer':'customer', 'Guest':'guest', 'Payment mock':'payment_mock'}
FONT = 'C:/Windows/Fonts/segoeui.ttf'
BOLD = 'C:/Windows/Fonts/segoeuib.ttf'


def generate_details(model):
    items = model['use_cases']
    assert len(items) == 13, 'Diagram is published only with all13 specifications'
    links = {(a, u['id']) for u in items for a in u['primary']+u['secondary']}
    assert len(links) == 43 and {a for a, _ in links} == set(ALIASES)
    puml = ['@startuml', 'left to right direction', 'skinparam shadowing false',
            'title MODEVA — P04-03 / 13 UC / Mô phỏng Draft-Proposed']
    puml += [f'actor "{a}" as {code}' for a, code in ALIASES.items()]
    puml += ['rectangle "MODEVA — phạm vi UC-001…013" {']
    puml += [f'  usecase "{u["id"]}\\n{u["name"]}" as {u["id"].replace("-", "_")}' for u in items]
    puml += ['}']
    puml += [f'{ALIASES[a]} -- {uid.replace("-", "_")}' for a, uid in sorted(links)]
    puml += ['note bottom', 'Association là tham gia, không phải grant hoặc thứ tự.',
             'Guest checkout/quote/payment/tra đơn: conditional, thiếu policy thì deny/chờ.',
             'Payment mock không là app role. System handler nằm trong MODEVA.',
             'UC-014…027: đặc tả vận hành trong register;5 FR ngoài core hoãn UC chi tiết.',
             'end note', '@enduml', '']
    width, height = 1900, 2520
    image = Image.new('RGB', (width, height), '#ffffff')
    draw = ImageDraw.Draw(image)
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
           '<title>MODEVA P04-03 Use Case Diagram — mô phỏng Draft/Proposed</title>',
           '<desc>13 use cases, six application roles and one external Payment mock actor;43 associations in two views of the same system. No permission grants or execution order.</desc>',
           f'<rect width="{width}" height="{height}" fill="white"/>']
    def text(x,y,t,size=22,bold=False,color='#142d43',max_width=None):
        font=ImageFont.truetype(BOLD if bold else FONT,size)
        if max_width is not None: assert draw.textlength(t,font=font) <= max_width, (t, 'label overflow')
        draw.text((x,y),t,font=font,fill=color,anchor='mm')
        svg.append(f'<text x="{x}" y="{y}" font-family="Segoe UI, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" text-anchor="middle" dominant-baseline="central" fill="{color}">{escape(t)}</text>')
    def line(x1,y1,x2,y2,color='#64748b',stroke=2):
        draw.line((x1,y1,x2,y2),fill=color,width=stroke)
        svg.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{stroke}"/>')
    def ellipse(x,y,w,h,fill='white',stroke='#1e4060'):
        draw.ellipse((x-w/2,y-h/2,x+w/2,y+h/2),fill=fill,outline=stroke,width=2)
        svg.append(f'<ellipse cx="{x}" cy="{y}" rx="{w/2}" ry="{h/2}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
    def boundary(y,h,label):
        draw.rectangle((550,y,1550,y+h),outline='#1e4060',width=2)
        svg.append(f'<rect x="550" y="{y}" width="1000" height="{h}" fill="none" stroke="#1e4060" stroke-width="2"/>')
        text(1050,y+30,label,23,True,max_width=950)
    def actor(a,x,y):
        svg.append(f'<g data-actor="{escape(a)}">')
        ellipse(x,y-44,32,32)
        line(x,y-28,x,y+20,'#142d43')
        line(x-30,y-8,x+30,y-8,'#142d43')
        line(x,y+20,x-28,y+52,'#142d43')
        line(x,y+20,x+28,y+52,'#142d43')
        text(x,y+78,a,22,True,max_width=330)
        svg.append('</g>')
    def goal(u,x,y,view):
        svg.append(f'<g id="{view}-{u["id"]}" data-uc="{u["id"]}">')
        ellipse(x,y,740,76,'#f5f9fc')
        text(x,y-15,u['id'],18,True,max_width=680)
        text(x,y+14,u['name'],23,max_width=680)
        svg.append('</g>')
    def edge(a,uid,x1,y1,x2,y2):
        svg.append(f'<g id="assoc-{ALIASES[a]}-{uid}" data-association="{ALIASES[a]}:{uid}">')
        line(x1,y1,x2,y2,'#8a9aaa')
        svg.append('</g>')
    text(950,45,'MODEVA / USE CASE DIAGRAM',36,True)
    text(950,91,'P04-03 · Mô phỏng phục vụ học tập · Draft/Proposed · 13 UC, chưa toàn hệ thống',23)
    text(950,128,'Đường nối chỉ sự tham gia; không phải grant, luồng xử lý hoặc thứ tự gọi.',21)
    boundary(165,1500,'MODEVA — View A: khách mua hàng / UC-001…013')
    positions = {u['id']: 280+i*105 for i,u in enumerate(items)}
    for a, ay in [('Guest',590),('Customer',1195)]:
        for u in items:
            if a in u['primary']: edge(a,u['id'],225,ay-8,680,positions[u['id']])
    edge('Payment mock','UC-011',1675,1330-8,1420,positions['UC-011'])
    for u in items: goal(u,1050,positions[u['id']],'customer')
    actor('Guest',190,590);actor('Customer',190,1195);actor('Payment mock',1710,1330)
    text(190,760,'Guest ≠ Customer',20,True,max_width=340)
    text(190,795,'UC-009/010/011/013: C',19,max_width=340)
    text(190,828,'Thiếu proof/policy: deny/chờ',19,max_width=340)
    text(1710,1455,'Chỉ nguồn mock',20,max_width=340)
    text(1710,1488,'không tiền thật',20,max_width=340)
    text(950,1710,'View B lặp lại5 UC đã có để đọc rõ tác nhân nhân viên; không tạo thêm UC hoặc role.',22)
    boundary(1760,650,'MODEVA — View B: cùng hệ thống, phạm vi staff trong P04-03')
    staff = ['Admin','Store Manager','Sales Staff','Warehouse Staff']
    shown = [u for u in items if any(a in u['primary'] for a in staff)]
    assert [u['id'] for u in shown] == ['UC-002','UC-003','UC-005','UC-006','UC-007']
    ygoal = {u['id']:1850+i*115 for i,u in enumerate(shown)}
    for i,a in enumerate(staff):
        ay=1850+i*155
        for u in shown:
            if a in u['primary']:edge(a,u['id'],225,ay-8,680,ygoal[u['id']])
    for u in shown:goal(u,1050,ygoal[u['id']],'staff')
    for i,a in enumerate(staff):actor(a,190,1850+i*155)
    text(950,2450,'Quyền theo matrix6 role; UC-014…027 vận hành có trong register. Bản này chỉ chi tiết nhóm khách001…013.',21)
    text(950,2487,'System handler ở trong boundary. Không include/extend hoặc generalization được suy từ các bước tuần tự.',19)
    svg.append('</svg>')
    xml='\n'.join(svg)+'\n'
    tree=ET.fromstring(xml)
    ids=[e.attrib['id'] for e in tree.iter() if 'id' in e.attrib]
    assert len(ids)==len(set(ids))
    associations={e.attrib['data-association'] for e in tree.iter() if 'data-association' in e.attrib}
    assert associations == {ALIASES[a]+':'+uid for a,uid in links}
    assert {e.attrib['data-uc'] for e in tree.iter() if 'data-uc' in e.attrib} == {u['id'] for u in items}
    buf=io.BytesIO();image.save(buf,format='PNG')
    return {'use-cases.puml':'\n'.join(puml).encode('utf-8'), 'use-cases.svg':xml.encode('utf-8'), 'use-cases.png':buf.getvalue()}


def generate(model):
    from render_use_case_overview import generate_overview
    customer_model={**model,'use_cases':model['use_cases'][:13]}
    outputs={name.replace('use-cases.', 'use-cases-details.'):content for name,content in generate_details(customer_model).items()}
    outputs.update(generate_overview())
    return outputs


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args()
    assert a.write != a.check
    _,model=load_validate();outputs=generate(model);OUT.mkdir(parents=True,exist_ok=True)
    for name,content in outputs.items():
        if a.write:(OUT/name).write_bytes(content)
        else:assert (OUT/name).read_bytes()==content,(name,'differs from model/render')
    print('Passed: overview26 goals/41 FR/27 linked UC/6 app roles/1 mock, known permissions and explicit deferred scope; customer detail13 UC/43 associations. All6 outputs match. PlantUML engine/product tests Not Run.')


if __name__=='__main__':main()
