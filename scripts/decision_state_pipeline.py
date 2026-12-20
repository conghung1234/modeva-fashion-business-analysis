"""Review decision-table coverage and render proposed order-state model."""
import argparse
import itertools
import json
from pathlib import Path
from uml_canvas import Canvas
from rules_pipeline import load_validate as rules

ROOT=Path(__file__).resolve().parents[1]
SPEC=ROOT/'docs/04-requirements-specification'
UML=ROOT/'diagrams/uml'


def load_validate():
    model=json.loads((SPEC/'decision-tables.json').read_text(encoding='utf-8'))
    known={r['id'] for r in rules()[0]['rules']}; count=0
    assert model['evidence_type']=='Simulated' and model['status']=='Draft/Proposed'
    assert [t['id'] for t in model['tables']]==['DT-01','DT-02','DT-03','DT-04']
    for t in model['tables']:
        assert len(t['conditions'])==len(t['domains'])==3
        assert {f'BRL-{n:03}' for n in t['brl']}<=known
        for row in t['rows']:
            assert len(row['when'])==3 and row['then']
            assert all(v=='-' or v in domain for v,domain in zip(row['when'],t['domains']))
        for values in itertools.product(*t['domains']):
            matches=[r for r in t['rows'] if all(v=='-' or v==x for v,x in zip(r['when'],values))]
            assert len(matches)==1,(t['id'],values,'gap or overlap')
            count+=1
    state=json.loads((UML/'states.json').read_text(encoding='utf-8'))
    assert state['evidence_type']=='Simulated' and state['status']=='Draft/Proposed'
    assert state['states']==['Pending','Confirmed','Processing','Shipping','Delivered','Completed','Cancelled','Returned']
    assert state['initial']=='Pending' and len(state['transitions'])==11
    pairs=set()
    for i,t in enumerate(state['transitions'],1):
        assert t['id']==f'T{i:02}' and t['guard']
        assert t['source'] in state['states'] and t['target'] in state['states']
        assert (t['source'],t['target']) not in pairs
        pairs.add((t['source'],t['target']))
    assert not any(a in {'Shipping','Delivered','Completed','Returned'} and b=='Cancelled' for a,b in pairs)
    return model,state,count


def decision_doc(model):
    text='''# MODEVA — Decision Tables core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-082 |
| Phần / trạng thái | P04-07; Draft/Proposed, mô phỏng |

Y=đủ/đúng, N=không đủ/sai, U=chưa xác định, dấu `-`=không ảnh hưởng kết quả dòng đó. Điều kiện đánh giá theo thứ tự cột, không đọc thông tin riêng tư trước kiểm quyền. Mỗi tổ hợp khớp đúng một dòng; thiếu dữ liệu không chuyển thành N/0. Đây là quyết định kỳ vọng để thiết kế, chưa test ứng dụng.

Nguồn: [decision-tables.json](decision-tables.json), [BRL](BUSINESS_RULES_CATALOGUE.md), [quyền](ROLE_PERMISSION_MATRIX.md), [OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md). Kiểm liệt kê đủ108 tổ hợp đầu vào bằng [pipeline](../../scripts/decision_state_pipeline.py), không chứng minh policy đã được duyệt.

'''
    for t in model['tables']:
        text+=f'<a id="{t["id"].lower()}"></a>\n## {t["id"]} — {t["title"]}\n\n'
        text+='**BRL:** '+', '.join(f'[BRL-{n:03}](BUSINESS_RULES_CATALOGUE.md#brl-{n:03})' for n in t['brl'])+'.\n\n'+t['note']+'\n\n'
        text+='| Dòng | '+' | '.join(t['conditions'])+' | Kết quả kỳ vọng |\n|---|---|---|---|---|\n'
        for i,row in enumerate(t['rows'],1):text+=f'| {i} | '+' | '.join(row['when'])+' | '+row['then']+' |\n'
        text+='\n'
    return text.rstrip()+'\n'


def state_doc(s):
    text='''# MODEVA — Trạng thái đơn core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-083 |
| Phần / trạng thái | P04-07; Draft/Proposed, mô phỏng |

![Trạng thái đơn đề xuất](states.svg)

[PNG](states.png) · [PlantUML chỉnh sửa](states.puml) · [Nguồn JSON](states.json). Hình trực tiếp từ JSON qua [pipeline](../../scripts/decision_state_pipeline.py); PlantUML engine chưa chạy. T01…T11 là nhãn cạnh cục bộ, không TC hoặc requirement ID.

Giữ8 trạng thái nguồn; mũi tên là candidate có guard dưới đây, không chuyển chỉ vì click UI/callback. Không thêm state “Chờ duyệt/Chờ tiền” vào Order: đó là các chiều việc/tiền/giao riêng. Không vẽ final UML vì Cancelled/Returned/Completed vẫn có thể còn nghĩa vụ tiền hoặc hậu mãi.

| Cạnh | Từ | Sang | Guard / ý nghĩa |
|---|---|---|---|
'''
    for t in s['transitions']:text+=f'| {t["id"]} | {t["source"]} | {t["target"]} | {t["guard"]} |\n'
    text+='''
Mọi cạnh kiểm action/object/field/mốc/bản/authority và lưu nguồn/audit. Chưa đủ điều kiện thì giữ trạng thái trước và tạo/giữ việc chờ đúng scope. Sự kiện đã xử lý chỉ trả kết quả cũ. Cạnh không liệt kê bị chặn trong mô hình nháp này, cần review thay đổi trước triển khai.

**Cần quyết định trước code:** mốc tạo Pending/Confirmed, điều kiện Completed, Returned cho trả toàn/phần/giao thất bại và hậu mãi sau Completed. T05/T09/T10/T11 đặc biệt conditional, chưa đủ policy để triển khai. Trả một phần giữ cấp dòng/case, chưa ép cả đơn Returned. POS có thể không có carrier: projection trạng thái giao tại quầy phải chốt theo bằng chứng bàn giao trực tiếp, không tạo chuyến Shipping giả hoặc ép qua carrier; mô hình này ưu tiên luồng giao xa, chưa là state machine đầy đủ mọi kênh.

**Luồng bị chặn:** Processing→Shipping khi handoff chưa rõ; Shipping→Cancelled chỉ vì ACK; Delivered→Completed chỉ vì COD được báo giao; Cancelled→Confirmed vì thu muộn; Returned→tăng A chỉ từ refund. Không bỏ qua bằng chứng nhận/kiểm hoặc hồi đơn tự động.

**Nguồn:** [UC xử lý](../../docs/04-requirements-specification/use-cases/UC-015.md), [bàn giao](../../docs/04-requirements-specification/use-cases/UC-016.md), [hủy](../../docs/04-requirements-specification/use-cases/UC-017.md), [trả](../../docs/04-requirements-specification/use-cases/UC-018.md), [BRL-020/023…030](../../docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [Decision Tables](../../docs/04-requirements-specification/DECISION_TABLES.md). Không đổi mẫu Use Case/Activity/Sequence đã chốt; quy định Activity final ở System vẫn giữ.
'''
    return text


def visuals(s):
    c=Canvas(1250,1240,'MODEVA — Order lifecycle (Draft/Proposed, simulated)')
    c.text(625,40,'MODEVA — Trạng thái đơn đề xuất',30,True)
    c.text(625,82,'Mô phỏng | Guard chi tiết xem states.md | Tiền, giao, việc chờ theo dõi riêng',20)
    pos={name:(310,170+i*175) for i,name in enumerate(s['states'][:6])}
    pos.update(Cancelled=(920,345),Returned=(920,870))
    for name,(x,y) in pos.items():
        c.box(x,y,245,78,fill='#EEF5FF',radius=15);c.text(x,y,name,25,True,width=225)
    c.ellipse(310,110,12,12,fill='black');c.path([(310,116),(310,131)],arrow=True)
    for i in range(5):
        a=s['states'][i];b=s['states'][i+1];x,y=pos[a];_,yy=pos[b]
        c.path([(x,y+39),(x,yy-39)],arrow=True);c.text(x+48,(y+yy)/2,f'T{i+1:02}',19,background=True)
    # Distinct orthogonal lanes make every labelled edge legible.
    for n,src,lane in [(6,'Pending',570),(7,'Confirmed',655),(8,'Processing',740)]:
        x,y=pos[src];tx,ty=pos['Cancelled'];ey=ty-20 if n==6 else ty if n==7 else ty+20
        c.path([(x+123,y),(lane,y),(lane,ey),(tx-123,ey)],arrow=True)
        c.text(510,y+24,f'T{n:02}',19,background=True)
    for n,src,lane in [(9,'Delivered',565),(10,'Completed',665),(11,'Shipping',755)]:
        x,y=pos[src];tx,ty=pos['Returned'];ey=ty-20 if n==11 else ty if n==9 else ty+20
        c.path([(x+123,y),(lane,y),(lane,ey),(tx-123,ey)],arrow=True,dashed=True)
        c.text(lane,y-24,f'T{n:02}',19,background=True)
    c.text(920,430,['T06…T08: hủy trước ra shop','Tái kiểm bản/handoff','Nhả R đúng phần, Q không tăng'],20,width=420)
    c.text(920,1000,['T09…T11: conditional','Returned cấp toàn đơn cần chốt','Callback/refund chưa đủ nhận trả'],20,width=450)
    c.text(625,1165,['T05: điều kiện Completed còn mở. Cạnh đứt: định nghĩa/policy Returned chưa chốt.','POS trực tiếp cần mapping riêng, không tạo carrier giả. Không có cạnh tự hồi đơn.'],20)
    svg,png=c.result()
    puml='@startuml\ntitle MODEVA — Order states (simulated, Draft/Proposed)\nskinparam backgroundColor white\n'
    puml+='\n'.join(f'state {name}' for name in s['states'])+'\n'
    puml+='[*] --> Pending\n'
    puml+='\n'.join(f'{t["source"]} --> {t["target"]} : {t["id"]} [guard: states.md]' for t in s['transitions'])+'\n'
    puml+='note right of Returned\nConditional policy; no automatic stock/refund effect\nend note\n@enduml\n'
    return svg,png,puml


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    model,state,count=load_validate();svg,png,puml=visuals(state)
    outputs={SPEC/'DECISION_TABLES.md':decision_doc(model).encode(),UML/'states.md':state_doc(state).encode(),UML/'states.svg':svg,UML/'states.png':png,UML/'states.puml':puml.encode()}
    for path,data in outputs.items():
        if a.write:path.write_bytes(data)
        else:assert path.read_bytes()==data,str(path)
    print(f'Passed:4 decision tables/28 exclusive rows/{count} exhaustive combinations;8 order states/11 guarded candidate transitions;5 matching views. Product tests Not Run.')


if __name__=='__main__':main()
