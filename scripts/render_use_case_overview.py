"""Full-scope UML overview; does not allocate new canonical UC specifications."""
import json
import xml.etree.ElementTree as ET
from pathlib import Path
from requirements_pipeline import load_validate as requirements
from specification_pipeline import load_access
from uml_canvas import Canvas

ROOT=Path(__file__).resolve().parents[1]


def generate_overview():
    model=json.loads((ROOT/'diagrams/uml/use-case-overview.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated'
    rows=requirements();access={a['code']:a for a in load_access(rows)['actions']}
    goals=model['goals'];assert len(goals)==26 and len({g['id'] for g in goals})==26
    uc_model=json.loads((ROOT/'docs/04-requirements-specification/use-cases.json').read_text(encoding='utf-8'))
    known_uc={u['id']:u for u in uc_model['use_cases']}
    deferred={d['fr'] for d in uc_model['deferred_uc_details']}
    assert set(known_uc)=={u for g in goals for u in g['use_cases']},'All published UC must have a diagram mapping'
    for g in goals:
        assert all(uid in known_uc and set(known_uc[uid]['requirements']) & set(g['fr']) for uid in g['use_cases'])
        assert bool(g['use_cases']) == (g['status']!='Planned')
    def tag(g):
        if not g['use_cases']:return 'Hoãn UC chi tiết theo ưu tiên core'
        refs='UC-'+','.join(uid[3:] for uid in g['use_cases'])
        later=sorted(set(g['fr']) & deferred)
        return refs+(' · hoãn FR-'+','.join(r[3:] for r in later) if later else '')
    assert {g['id'] for g in goals if 'Admin' in g['actors']}=={'G23','G24'},'Technical Admin does not inherit business authority'
    assert {r for g in goals for r in g['fr']}=={r['Requirement_ID'] for r in rows if r['Classification']=='FR'}
    c=Canvas(1900,2700,'MODEVA - Use Case tổng quan, mô phỏng Draft/Proposed')
    c.text(950,45,'MODEVA — Fashion E-commerce & Store Management',30,True)
    c.text(950,94,'Use Case tổng quan · Mô phỏng / Draft-Proposed · một khung hệ thống',22)
    c.box(950,1390,1240,2500)
    c.text(950,180,'HỆ THỐNG MODEVA',27,True)
    actors={'Guest':(140,400),'Customer':(140,1040),'Sales Staff':(140,2100),'Warehouse Staff':(1760,800),
            'Store Manager':(1760,1530),'Admin':(1760,2310),'Payment mock':(140,1530)}
    positions={g['id']:(650 if i<13 else 1250,310+(i%13)*178) for i,g in enumerate(goals)}
    lines=['@startuml','left to right direction','skinparam monochrome true','skinparam shadowing false',
           'title MODEVA — Use Case tổng quan / mô phỏng Draft-Proposed']
    aliases={a:'a'+str(i) for i,a in enumerate(actors)}
    lines += [f'actor "{a}" as {code}' for a,code in aliases.items()]
    lines += ['rectangle "Hệ thống MODEVA" {']+[f'usecase "'+r'\n'.join(g['label']+[tag(g)])+f'" as {g["id"]}' for g in goals]+['}']
    connections=0
    for g in goals:
        assert g['status'] in {'Refined','Mixed','Planned','Conditional'}
        assert all(code in access for code in g['actions'])
        assert set(g['fr']) <= {r['Requirement_ID'] for r in rows}
        x,y=positions[g['id']]
        for a in g['actors']:
            assert a in actors
            if a!='Payment mock':
                assert any(access[code]['execution']=='human' and access[code]['grants'][a]!='D' for code in g['actions']),(g['id'],a)
            else:assert any(access[code]['execution']=='external_mock' for code in g['actions'])
            ax,ay=actors[a];left=ax<950;edge_x=x-240 if left else x+240
            assert (left and x<950) or (not left and x>950),'Keep overview primary actors near their goals; shared/support associations remain in details/matrix'
            points=[(ax+32 if left else ax-32,ay-6),(edge_x,y)]
            c.svg.append(f'<g data-association="{a}:{g["id"]}">');c.path(points);c.svg.append('</g>')
            lines.append(f'{aliases[a]} -- {g["id"]}');connections+=1
    for g in goals:
        x,y=positions[g['id']];c.svg.append(f'<g id="goal-{g["id"]}" data-goal="{g["id"]}">')
        c.ellipse(x,y,480,112);c.text(x,y-9,g['label'],21,width=420)
        c.text(x,y+36,tag(g),15,width=420);c.svg.append('</g>')
    for a,(x,y) in actors.items():c.actor(a,x,y)
    c.text(950,2555,'Admin: quyền kỹ thuật; Manager: quyền nghiệp vụ có điều kiện theo matrix.',21)
    c.text(950,2590,'Guest/Customer chỉ dữ liệu public/own; đường nối không cấp mọi action trong một mục tiêu.',20)
    c.text(950,2625,'27 UC đã đặc tả · bao phủ31 FR core · 5 FR ngoài core hoãn UC chi tiết theo yêu cầu.',20)
    c.text(950,2670,'Chỉ nối actor chính; quyền public/dùng chung và actor hỗ trợ xem bản chi tiết, matrix. Nét giao không là junction.',18)
    lines += ['note bottom','Planned/Conditional không là chức năng đã có hoặc UC đã đặc tả.',
              'Admin kỹ thuật không tự quyền nghiệp vụ. Guest proof chưa đủ thì deny/chờ.','end note','@enduml','']
    svg,png=c.result();tree=ET.fromstring(svg)
    assert len([e for e in tree.iter() if 'data-association' in e.attrib])==connections
    assert len([e for e in tree.iter() if 'data-goal' in e.attrib])==26
    return {'use-cases.svg':svg,'use-cases.png':png,'use-cases.puml':'\n'.join(lines).encode('utf-8')}
