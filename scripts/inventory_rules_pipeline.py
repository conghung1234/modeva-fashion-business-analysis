"""Check simulated document arithmetic and decision coverage, never a stock service."""
import argparse
import itertools
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/05-business-rules'


def available(state):
    # A depends on verified Q/R; missing I alone does not mean Q/R are missing.
    if any(type(v) is not int or v<0 for v in state[:2]) or state[1]>state[0]:return None
    return state[0]-state[1]


def table_match(table,values):
    matches=[r for r in table['rows'] if all(a=='-' or a==b for a,b in zip(r['when'],values))]
    assert len(matches)==1,(table['id'],values)
    return matches[0]['outcome']


def load_validate():
    model=json.loads((OUT/'inventory-fixtures.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['status']=='Draft/Proposed'
    assert model['vector_order']==['Q','R','H','I']
    fixtures=model['fixtures'];assert [f['id'] for f in fixtures]==[f'INV-F{i:02}' for i in range(1,21)]
    by={f['id']:f for f in fixtures};zero=[0,0,0,0]
    for f in fixtures:
        before,delta,after=f['before'],f['delta'],f['after'];assert len(before)==len(delta)==len(after)==4
        assert f['available']==available(after)
        kind=f['kind'];q=f.get('q')
        if kind=='unavailable':
            assert delta==zero and before==after and available(before) is None
            assert f['coverage'] in {'Unknown','Inconsistent'}
            continue
        assert available(before) is not None and available(after) is not None
        assert all(type(v) is int and v>=0 for v in before+after)
        assert all(type(x) is int for x in delta)
        assert after==[a+b for a,b in zip(before,delta)],f['id']
        if kind in {'reserve','release','issue','inspect'}:assert type(q) is int and q>0
        if kind=='reserve':assert q<=available(before) and delta==[0,q,0,0]
        elif kind=='blocked_reserve':assert delta==zero and (q<=0 or q>available(before))
        elif kind=='release':
            assert q<=f['remaining']<=before[1] and f['handoff']=='NotLeft' and delta==[0,-q,0,0]
        elif kind=='blocked_release':
            assert delta==zero and (f['handoff']!='NotLeft' or q>f['remaining'])
        elif kind=='issue':
            assert q<=f['remaining']<=before[1] and f['handoff']=='Left' and delta==[-q,-q,0,0]
        elif kind=='receive':
            g,h,u=f['good'],f['quarantine'],f['incoming_received']
            assert all(type(x) is int and x>=0 for x in [g,h,u]) and g+h>0
            assert u<=g+h and u<=before[3] and delta==[g,0,h,-u]
        elif kind=='inspect':assert q<=before[2] and delta==[q,0,-q,0]
        elif kind=='replay':assert delta==zero and before==by[f['original']]['after']
        elif kind=='adjust':
            assert f['authority']=='Allowed' and f['version']=='Current'
            assert before[0]+f['change']>=before[1] and delta==[f['change'],0,0,0]
        elif kind=='blocked_adjust':
            assert delta==zero and (f['version']!='Current' or before[0]+f['change']<before[1])
        else:raise AssertionError(kind)
    tables=model['tables'];assert [t['id'] for t in tables]==['INV-DT01','INV-DT02'];combos=0
    for table in tables:
        assert len(table['conditions'])==len(table['domains'])==3
        for row in table['rows']:
            assert len(row['when'])==3 and row['outcome'] and row['result']
            assert all(v=='-' or v in d for v,d in zip(row['when'],table['domains']))
        for values in itertools.product(*table['domains']):
            outcome=table_match(table,values);combos+=1
            # Independent expected decision branches, including every unknown/denied guard.
            if table['id']=='INV-DT01':
                a,h,g=values
                expected='Deny' if a=='Denied' else 'Wait' if a=='Unknown' else 'Aftercare' if h=='Left' else 'Reconcile' if h=='Unknown' else 'Deny' if g=='Invalid' else 'Reconcile' if g=='Unknown' else 'ReleaseOnce'
            else:
                a,v,g=values
                expected='Deny' if a=='Denied' else 'Wait' if a=='Unknown' else 'ReviewAgain' if v=='Stale' else 'Reconcile' if v=='Unknown' else 'ResolveCommitments' if g=='Invalid' else 'Reconcile' if g=='Unknown' else 'ApplyOnce'
            assert outcome==expected,(table['id'],values,outcome,expected)
    histories=model['histories'];assert [h['id'] for h in histories]==[f'INV-H{i:02}' for i in range(1,7)]
    for h in histories:
        if h['kind']=='last_unit':
            assert sorted(h['order'])==['POS','Web']
            state=[1,0,0,0];observations={a:available(state) for a in h['order']};accepted=[]
            assert set(observations.values())=={1}
            for actor in h['order']:
                if available(state)>=1:state[1]+=1;accepted.append(actor)
            assert accepted==[h['expected_winner']] and state==[1,1,0,0]
        elif h['kind']=='cancel_handoff':
            assert sorted(h['order'])==['Issue','Release']
            # Only the first valid effect consumes this held portion; the other uses a stale intent.
            first=h['order'][0];expected=by['INV-F04' if first=='Release' else 'INV-F05']['after']
            assert h['after']==expected
            if first=='Issue':assert by['INV-F06']['before']==expected and by['INV-F06']['delta']==zero
            else:assert expected[1]==0  # No held portion remains for a later issue using the old version.
        elif h['kind']=='basket':
            eligible=all(available(s) is not None and q>0 and q<=available(s) for s,q in zip(h['stock'],h['quantities']))
            assert not eligible or h['abort']
            assert h['after']==h['stock']
        else:raise AssertionError(h['kind'])
    assert {h['expected_winner'] for h in histories if h['kind']=='last_unit'}=={'Web','POS'}
    return model,combos


def vector(s):return '/'.join('?' if v is None else str(v) for v in s)


def render(model):
    text='''# MODEVA — Decision Tables và ví dụ biên tồn kho core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-089 |
| Phần / phiên bản | P05-01 / 0.1 |
| Trạng thái | Draft/Proposed; toàn bộ dữ liệu và lịch sử là mô phỏng |

Nguồn sửa: [inventory-fixtures.json](inventory-fixtures.json). [Pipeline](../../scripts/inventory_rules_pipeline.py) kiểm số học, guard, bảng quyết định và tính nhất quán của lịch sử kỳ vọng. Đây là kiểm mô hình tài liệu; không là stock service, TC canonical, test database đồng thời/rollback/recovery/permission hoặc proof triển khai đúng.

Tái dùng [DT-01 chốt/retry và DT-04 nhận kho](../04-requirements-specification/DECISION_TABLES.md), không chép lại. Hai bảng dưới bổ sung nhả phần giữ và điều chỉnh theo [hợp đồng tồn kho](INVENTORY_RULES.md). Dấu `-` nghĩa điều kiện đó không đổi kết quả. Allowed/Valid giả định đã đủ policy/authority/proof/bản/nguồn; Unknown luôn chờ/tra, không tự chốt OQ. Xét quyền trước đọc nguồn riêng tư. Các action đã áp phải tra kết quả cũ trước xét ghi tác động mới.

'''
    for t in model['tables']:
        text+=f'<a id="{t["id"].lower()}"></a>\n## {t["id"]} — {t["title"]}\n\n'
        text+='**BRL:** '+', '.join(f'[{b}](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#{b.lower()})' for b in t['brl'])+'.\n\n'
        text+='| Dòng | '+' | '.join(t['conditions'])+' | Kết quả kỳ vọng |\n|---|---|---|---|---|\n'
        for i,row in enumerate(t['rows'],1):text+=f'| {i} | '+' | '.join(row['when'])+' | '+row['result']+' |\n'
        text+='\n'
    text+='''Valid ở bảng nhả bao gồm q dương, không vượt phần R còn lại của **đúng dòng**, eligibility đã có quyết định và loại trừ handoff cạnh tranh tại ghi. Valid ở bảng điều chỉnh bao gồm d đúng phần đã duyệt, Q/R rõ và Q+d≥R≥0; chưa có phép duyệt không được gọi handler chỉ vì số học hợp lệ. Hai bảng gồm14 dòng, bao phủ54 tổ hợp điều kiện không gap/overlap.

<a id="numeric-fixtures"></a>
## 20 fixture số học kỳ vọng

Vector theo thứ tự **Q/R/H/I**; A tách riêng. `?` là chưa rõ, không phải0. Dòng chặn/replay không ghi thêm effect. Các fixture độc lập trừ khi nhãn nêu retry/đợt sau; không cộng tất cả thành một lịch sử kho thật. Fixture INV-F07…09 giữ claim hàng lỗi riêng dù I về0.

| Fixture | Tình huống | Trước Q/R/H/I | ΔQ/R/H/I | Sau Q/R/H/I | A sau |
|---|---|---|---|---|---|
'''
    for f in model['fixtures']:
        text+=f'| {f["id"]} | {f["title"]} | {vector(f["before"])} | {vector(f["delta"])} | {vector(f["after"])} | '+('Chưa rõ' if f['available'] is None else str(f['available']))+' |\n'
    text+='''
INV-F16: q=2 vượt phần giữ own1 dù tổng R2; không lấy reservation của đơn khác. INV-F18: q=0 không tạo reservation. INV-F20 giữ thông tin bất nhất để đối soát, không trả A=0 giả hoặc coi R>Q là trạng thái hợp lệ đã xác minh.

<a id="concurrent-histories"></a>
## Lịch sử cạnh tranh và giao dịch mô phỏng

| Lịch sử | Trình tự kỳ vọng / kết luận |
|---|---|
'''
    for h in model['histories']:
        if h['kind']=='last_unit':detail='Cả hai đọc A1; '+h['order'][0]+' commit hợp lệ trước → Q1/R1/A0; '+h['order'][1]+' bị chặn tại ghi. Không ưu tiên kênh.'
        elif h['kind']=='cancel_handoff':detail=' → '.join(h['order'])+': chỉ effect đầu đủ guard được áp, effect sau không được dùng bản/phần giữ cũ; sau Q/R/H/I='+vector(h['after'])+'.'
        else:detail=h['title']+'; mọi SKU giữ vector ban đầu, không phần giữ mồ côi hoặc đơn thành công giả.'
        text+=f'| {h["id"]} | {detail} |\n'
    text+='''
Hai lịch sử chiếc cuối là hai thứ tự tuần tự hóa hợp lệ, không thực sự chạy hai giao dịch cạnh tranh. Hai lịch sử hủy/handoff giả định guard mốc/bản và nguồn thực được phân xử đúng; chưa kiểm tích hợp carrier. Hai fixture giỏ nhiều dòng là expected all-or-nothing/rollback, không bằng chứng database đã rollback. Các kiểm đó còn phải chạy trên ứng dụng/database sau gate8.

## Đưa vào thiết kế và trình bày

Khách gặp SKU cuối vừa được người khác đặt: giữ giỏ, báo rõ dòng không còn khả dụng và cho chọn lại; không giả đặt thành công. Staff thấy nhả R chỉ làm A tăng, Q không tăng. Nhận9/10 hiển thị8 đạt/1 cách ly/1 chưa nhận và claim riêng; retry hiển thị kết quả cũ. Điều chỉnh bị chặn phải nêu thiếu authority/bản cũ/cam kết còn, không hiện nút ép sửa tổng. Thiết kế loading/error/pending/success theo [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).

Chạy `python -X utf8 scripts/inventory_rules_pipeline.py --write` để sinh view, `--check` để rà nguồn/view/số học và bảng. INV-F/INV-H/INV-DT là nhãn cục bộ cho tài liệu, không TC/AC/BRL mới. Catalogue vẫn38 BRL, 40 stories/120 AC giữ nguyên; chưa đóng OQ hoặc mở FR-036 cảnh báo ngoài core.
'''
    return text


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    model,combos=load_validate();text=render(model);path=OUT/'INVENTORY_DECISION_TABLES.md'
    if a.write:path.write_text(text,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==text
    print(f'Passed:20 simulated arithmetic/guard fixtures;2 decision tables/14 rows/{combos} unique input combinations;6 expected histories;matching view. Application/database tests Not Run.')


if __name__=='__main__':main()
