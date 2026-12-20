"""Render repository-owned architecture/DFD sources; no application or database IO."""
import argparse
from collections import Counter
from html import escape
import json
from pathlib import Path
import xml.etree.ElementTree as ET

from uml_canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
ARCH = ROOT / 'diagrams/architecture/core-design.json'
DFD = ROOT / 'diagrams/dfd/core-flows.json'


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(rows):
    ids = [r['id'] for r in rows]
    require(len(ids) == len(set(ids)), 'Duplicate IDs')
    return {r['id']: r for r in rows}


def validate(d):
    """Balance semantic ports, including payload items, not just arrow counts."""
    old = load(ROOT / 'diagrams/architecture/context-model.json')
    old_flows = unique(old['flows'])
    nodes = unique(d['nodes'])
    outer = unique(d['boundary'])
    flows = unique(d['level0'])
    require(set(outer) == set(old_flows), 'CTX-001 flow lost or invented')
    for fid, f in outer.items():
        require((f['source'], f['target']) == (old_flows[fid]['source'], old_flows[fid]['target']), 'Context direction changed')
        require(f['items'] and len(f['items']) == len(set(f['items'])), 'Empty/duplicate payload items')
        parts = [e for e in flows.values() if e.get('context') == fid]
        require(parts, 'Context flow not decomposed: ' + fid)
        actual = []
        for e in parts:
            source = 'MODEVA' if nodes[e['source']]['kind'] == 'process' else e['source']
            target = 'MODEVA' if nodes[e['target']]['kind'] == 'process' else e['target']
            require((source, target) == (f['source'], f['target']), 'External endpoint changed: ' + e['id'])
            actual.extend(e['items'])
        require(Counter(actual) == Counter(f['items']), 'Payload imbalance: ' + fid)
    for e in flows.values():
        require(e['source'] in nodes and e['target'] in nodes, 'Unknown endpoint')
        kinds = {nodes[e[k]]['kind'] for k in ('source', 'target')}
        require('process' in kinds, 'Entity/store direct connection')
        require(e['source'] != e['target'] and e['items'] and e['label'], 'Empty/self flow')
        is_external = 'external' in kinds
        require(bool(e.get('context')) == is_external, 'Missing/spurious context mapping')
    processes = [n['id'] for n in nodes.values() if n['kind'] == 'process']
    require(set(processes) == {'P1', 'P2', 'P3', 'P4', 'P5'}, 'Unexpected Level 0 processes')
    for pid in processes:
        require(any(f['target'] == pid for f in flows.values()) and any(f['source'] == pid for f in flows.values()), 'Black hole/miracle process')
    children = unique(d['level1']['nodes'])
    child_flows = unique(d['level1']['flows'])
    parent = d['level1']['parent']
    require(parent == 'P2', 'Unexpected parent')
    ports = [f for f in flows.values() if parent in (f['source'], f['target'])]
    for p in ports:
        expected = Counter((p['source'], p['target'], item) for item in p['items'])
        actual = Counter()
        for e in child_flows.values():
            if e.get('parent_flow') != p['id']:
                continue
            source = parent if e['source'] in children else e['source']
            target = parent if e['target'] in children else e['target']
            actual.update((source, target, item) for item in e['items'])
        require(actual == expected, 'Parent port imbalance: ' + p['id'])
    for e in child_flows.values():
        require(e['items'] and e['label'] and e['source'] != e['target'], 'Empty/self child flow')
        require(e['source'] in nodes or e['source'] in children, 'Unknown child source')
        require(e['target'] in nodes or e['target'] in children, 'Unknown child target')
        crossing = (e['source'] in children) != (e['target'] in children)
        require(bool(e.get('parent_flow')) == crossing, 'Unmapped child boundary flow')
        if crossing:
            require(e['parent_flow'] in {p['id'] for p in ports}, 'Invented child boundary port')
    for pid in children:
        require(any(e['source'] == pid for e in child_flows.values()) and any(e['target'] == pid for e in child_flows.values()), 'Child black hole/miracle')
    return nodes, flows, children, child_flows


def draw(view):
    w, h = view['size']
    c = Canvas(w, h, view['title'])
    c.text(w/2, 45, view['title'], 28, True, width=w-60)
    c.text(w/2, 88, view.get('subtitle', 'MÔ PHỎNG · Proposed · Chưa triển khai'), 20, width=w-60)
    for n in view.get('groups', []):
        c.box(*n['box'], fill='#f8fafc', radius=18)
        c.text(n['box'][0], n['box'][1]-n['box'][3]/2+25, n['lines'], 21, True, width=n['box'][2]-20)
    for e in view['edges']:
        c.path(e['points'], arrow=True, dashed=e.get('dashed', False))
    for n in view['nodes']:
        x, y, bw, bh = n['box']
        kind = n.get('kind', 'component')
        if kind == 'process':
            c.box(x, y, bw, bh, '#e0f2fe', radius=45)
        else:
            c.box(x, y, bw, bh, '#f0fdf4' if kind == 'store' else 'white', radius=10 if kind != 'external' else 0)
            if kind == 'store':
                c.path([(x-bw/2+26,y-bh/2),(x-bw/2+26,y+bh/2)])
        c.text(x, y, n['lines'], n.get('font', 22), width=bw-45)
    for e in view['edges']:
        if e.get('label'):
            c.text(*e['at'], e['label'], e.get('font', 18), background=True, width=e.get('label_width', 700))
    for note in view.get('notes', []):
        c.text(*note['at'], note['lines'], note.get('font', 19), width=w-60)
    return c.result()


def mermaid(view):
    rows = ['%% Generated from JSON; preview renderer uses JSON coordinates, not Mermaid.', 'flowchart TB']
    for n in view['nodes']:
        label = '<br/>'.join(escape(s, quote=True) for s in n['lines'])
        rows.append(f'  {n["id"]}["{label}"]')
    for e in view['edges']:
        if 'source' in e:
            label = ' / '.join(e.get('label', [])) if isinstance(e.get('label'), list) else e.get('label', '')
            rows.append(f'  {e["source"]} -->|"{escape(label, quote=True)}"| {e["target"]}')
    return ('\n'.join(rows)+'\n').encode('utf-8')


def fan_view(title, subtitle, process_rows, nodes, flows, internal=False):
    """Repeated external/store symbols keep each directed data port readable."""
    view = {'title': title, 'subtitle': subtitle, 'size': [2400, 1], 'nodes': [], 'edges': [], 'notes': []}
    y = 160
    p_boxes = {}
    for pid in process_rows:
        ins = [f for f in flows if f['target'] == pid and f['source'] not in process_rows]
        outs = [f for f in flows if f['source'] == pid and f['target'] not in process_rows]
        count = max(len(ins), len(outs), 1)
        height = count*106 + 90
        cy = y+height/2
        p_boxes[pid] = [1200,cy,400,height-40]
        view['nodes'].append({'id':pid,'kind':'process','box':p_boxes[pid],'lines':nodes[pid]['lines']})
        for side, items in [('in',ins),('out',outs)]:
            for i, e in enumerate(items):
                yy = y+85+i*106
                other = e['source'] if side == 'in' else e['target']
                oid = other+'_'+e['id'].replace('.','_').replace('-','_')+'_'+side
                xx = 280 if side == 'in' else 2120
                node = nodes[other]
                view['nodes'].append({'id':oid,'kind':node['kind'],'box':[xx,yy,480,84],'lines':node['lines'],'font':19})
                points = [[520,yy],[1000,yy]] if side == 'in' else [[1400,yy],[1880,yy]]
                view['edges'].append({'flow_id':e['id'],'source':oid if side=='in' else pid,'target':pid if side=='in' else oid,'points':points,'label':[e['id'],e['label']],'at':[760 if side=='in' else 1640,yy-24],'font':18,'label_width':460})
        y += height+70
    if internal:
        for e in flows:
            if e['source'] in p_boxes and e['target'] in p_boxes:
                a, b = p_boxes[e['source']], p_boxes[e['target']]
                require(a[1] < b[1], 'Fan internal flow must point down')
                points = [[1200,a[1]+a[3]/2],[1200,b[1]-b[3]/2]]
                view['edges'].append({'flow_id':e['id'],'source':e['source'],'target':e['target'],'points':points,'label':[e['id'],e['label']],'at':[1510,(points[0][1]+points[1][1])/2],'font':17,'label_width':580})
    view['size'][1] = y+60
    view['notes'] = [{'at':[1200,y+12],'lines':['Ký hiệu ngoài/kho dữ liệu được lặp theo ID để đọc rõ; không phải đối tượng mới.','MÔ PHỎNG · Proposed · Chưa triển khai hoặc chạy database.']}]
    return view


def dfd_views(d, nodes, flows, children, child_flows):
    pids = ['P1','P2','P3','P4','P5']
    external = [e for e in flows.values() if e.get('context')]
    stores = [e for e in flows.values() if 'store' in {nodes[e[k]]['kind'] for k in ('source','target')}]
    internal = [e for e in flows.values() if all(nodes[e[k]]['kind']=='process' for k in ('source','target'))]
    v1 = fan_view('DFD Level 0 · 1/3 · Cổng bên ngoài', 'Cùng một Level 0 với hai trang tiếp · DF-001…012 phân rã theo dữ liệu', pids, nodes, external)
    v2 = fan_view('DFD Level 0 · 2/3 · Kho dữ liệu logic', 'D1…D5 là kho logic, chưa phải collection/schema MongoDB · Xem trang 3 cho luồng nội bộ', pids, nodes, stores)
    v3 = {'title':'DFD Level 0 · 3/3 · Giữa các tiến trình','subtitle':'Mũi tên mang dữ liệu, không phải lời gọi mạng · Các module cùng một ứng dụng','size':[1800,1300],'nodes':[], 'edges':[]}
    positions={'P1':[380,250],'P5':[1420,250],'P2':[900,510],'P3':[380,880],'P4':[1420,880]}
    for pid in pids:
        v3['nodes'].append({'id':pid,'box':[*positions[pid],400,140],'kind':'process','lines':nodes[pid]['lines']})
    routes = {
        'I01':([[780,580],[780,600],[380,600],[380,810]],[420,640]),
        'I02':([[580,880],[680,880],[680,640],[820,640],[820,580]],[800,730]),
        'I03':([[1020,580],[1020,600],[1420,600],[1420,810]],[1380,640]),
        'I04':([[1220,880],[1120,880],[1120,640],[980,640],[980,580]],[1000,785]),
        'I05':([[580,250],[1220,250]],[900,218]),
        'I06':([[580,940],[1220,940]],[900,985]),
        'I07':([[1420,950],[1420,1110],[380,1110],[380,950]],[900,1150])}
    for e in internal:
        points, at = routes[e['id']]
        label = {'I02':['I02 · Kết quả kho','Nguồn / bản hiện hành'],'I04':['I04 · Nguồn thu-giao','Posting / việc chờ']}.get(e['id'],[e['id'],e['label']])
        v3['edges'].append({**e,'flow_id':e['id'],'points':points,'at':at,'label':label,'font':18,'label_width':620})
    v3['notes']=[{'at':[900,1240],'lines':['Đọc đủ ba trang + từ điển JSON/README để có toàn bộ Level 0.','MÔ PHỎNG · Proposed · Chưa triển khai hoặc chạy database.']}]
    all_nodes = {**nodes, **children}
    v4 = fan_view('DFD Level 1 · Phân rã 2.0 Đơn hàng', 'Chỉ mở tiến trình 2.0 · Cân bằng từng cổng + chiều + payload với cả ba trang Level 0', list(children), all_nodes, list(child_flows.values()), internal=True)
    require(Counter(e['flow_id'] for v in (v1,v2,v3) for e in v['edges']) == Counter(flows.keys()), 'Level 0 view lost/duplicated flow')
    require(Counter(e['flow_id'] for e in v4['edges']) == Counter(child_flows.keys()), 'Level 1 view lost/duplicated flow')
    return {'level0-external':v1,'level0-stores':v2,'level0-internal':v3,'level1-orders':v4}


def dictionary(d, flows):
    rows = ['# DFD web core — nguồn và quy ước', '', '**MÔ PHỎNG · Proposed · P06-01.** Đây là thiết kế dữ liệu logic; chưa có database hoặc kết quả chạy nghiệp vụ.', '',
            'Quy ước: System Context CTX-001 là bức tranh ranh giới riêng; **Level 0** phân rã MODEVA thành 1.0…5.0. Ba trang Level 0 là ba lớp nhìn của cùng đồ thị, không phải ba mức. **Level 1** chỉ phân rã 2.0 thành 2.1…2.3; chưa mở chi tiết các tiến trình còn lại. D1…D5 không phải schema vật lý.', '',
            'Hình chữ nhật = tác nhân ngoài; hình bo tròn xanh = xử lý; kho có vạch trái = dữ liệu lưu. Ký hiệu ngoài/kho được lặp theo ID để tránh dây chéo; số lượng thực lấy theo JSON. Mũi tên là dữ liệu (kể cả ý định có tham chiếu), không vận chuyển hàng/tiền thật hoặc là thứ tự thực thi.', '',
            '## Xem sơ đồ', '']
    for name, label in [('level0-external','Level 0 / cổng ngoài'),('level0-stores','Level 0 / kho logic'),('level0-internal','Level 0 / nội bộ'),('level1-orders','Level 1 / đơn hàng')]:
        rows.append(f'- [{label}]({name}.svg) · [PNG]({name}.png) · [Mermaid]({name}.mmd)')
    rows += ['', 'Nguồn sửa: [core-flows.json](core-flows.json). Sinh/kiểm bằng `python -X utf8 scripts/design_diagrams.py --write` / `--check` từ root. SVG/PNG được vẽ trực tiếp từ cùng JSON, không tuyên bố đã chạy Mermaid engine. [Kiến trúc và giới hạn](../../docs/06-system-design/SYSTEM_ARCHITECTURE.md).', '',
             '## Cân bằng Context → Level 0', '',
             'Core projection giữ sáu nhóm ngoài và đủ12 cổng CTX-001/chiều, chia payload thành các mục có tên. `DF-007` thêm chi tiết tiêu chí xem báo cáo theo FR-027/PROC-014 (refinement của thao tác quản lý), không sửa nguồn CTX-001 lịch sử. `DF-001/002` chỉ trả hàng core, chưa full exchange FR-021; `DF-008` không đưa cảnh báo FR-036/dashboard FR-037/export FR-040 vào core. Chưa tự đóng policy hoặc đổi release.', '',
             '| Cổng gốc | Chiều | Các phần core (phân hoạch, không nhân bản) |', '|---|---|---|']
    for f in d['boundary']:
        rows.append(f"| {f['id']} | {f['source']} → {f['target']} | {'; '.join(f['items'])} |")
    rows += ['', '## Từ điển luồng Level 0', '', '| ID | Từ → đến | Dữ liệu | Mục payload / cổng gốc |', '|---|---|---|---|']
    for f in flows.values():
        rows.append(f"| {f['id']} | {f['source']} → {f['target']} | {f['label']} | {'; '.join(f['items'])}; {f.get('context','nội bộ')} |")
    rows += ['', '## Cân bằng Level 0 → Level 1 của 2.0', '', '| Cổng cha | Cổng con giữ cùng endpoint ngoài, chiều và payload |', '|---|---|']
    for f in flows.values():
        if 'P2' in (f['source'], f['target']):
            children = [c for c in d['level1']['flows'] if c.get('parent_flow') == f['id']]
            parts = '; '.join(c['id']+': '+c['source']+' → '+c['target']+' ['+', '.join(c['items'])+']' for c in children)
            rows.append(f"| {f['id']} | {parts} |")
    rows += ['', 'Hai luồng con L01/L02 chỉ nằm trong 2.0, không được phát sinh cổng cha mới. Checker so khớp multiset `(endpoint ngoài, chiều, payload item)` cho từng cổng; kiểm không chứng minh nội dung nghiệp vụ đã chạy. Thực thi quyền dùng policy server dùng chung cho mọi tiến trình, không chỉ 1.0.', '']
    return '\n'.join(rows).encode('utf-8')


def outputs():
    a = load(ARCH)
    require(a['database']=='MongoDB' and a['deployment_style']=='single-application', 'Stack must stay simple/MongoDB')
    out = {}
    for name, view in a['views'].items():
        svg, png = draw(view)
        for suffix, data in [('svg',svg),('png',png),('mmd',mermaid(view))]:
            out[ROOT/f'diagrams/architecture/{name}.{suffix}'] = data
    if DFD.exists():
        d=load(DFD)
        nodes, flows, children, child_flows=validate(d)
        for name, view in dfd_views(d,nodes,flows,children,child_flows).items():
            svg,png=draw(view)
            for suffix,data in [('svg',svg),('png',png),('mmd',mermaid(view))]:
                out[ROOT/f'diagrams/dfd/{name}.{suffix}']=data
        out[ROOT/'diagrams/dfd/README.md']=dictionary(d,flows)
    return out


def main():
    p=argparse.ArgumentParser()
    g=p.add_mutually_exclusive_group(required=True)
    g.add_argument('--write',action='store_true')
    g.add_argument('--check',action='store_true')
    args=p.parse_args()
    out=outputs()
    for path, data in out.items():
        if path.suffix=='.svg': ET.fromstring(data)
        if args.write:
            path.parent.mkdir(parents=True,exist_ok=True)
            path.write_bytes(data)
        else:
            require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==data.replace(b'\r\n',b'\n'), 'Stale/missing view: '+str(path))
    print(f'Passed: {len(out)} source views; SVG XML / label widths / deterministic source-view'+(' / DFD semantic balance' if DFD.exists() else ''))


if __name__=='__main__':
    main()
