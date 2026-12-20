"""27 function-level Activity/Sequence pairs from canonical UC + concise core contracts."""
import argparse
import csv
import json
from pathlib import Path
import textwrap

from activity_canvas import generate as draw_activity, validate as validate_activity
from interaction_pipeline import read, require, sequence

ROOT=Path(__file__).resolve().parents[1]
SOURCE='docs/06-system-design/web-functions.json'
LABELS={'Guest':'Khách vãng lai','Customer':'Khách hàng','Admin':'Quản trị kỹ thuật','Store Manager':'Quản lý','Sales Staff':'Nhân viên bán hàng','Warehouse Staff':'Nhân viên kho'}


def wrap(text,width=44):return textwrap.wrap(text,width=width,break_long_words=False,break_on_hyphens=False)


def validate(model):
    uc={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    actions={a['code']:a for a in read('docs/04-requirements-specification/access-policy.json')['actions']}
    require(model['evidence_type']=='Simulated','Simulation required')
    require(len(model['functions'])==27 and {f['uc'] for f in model['functions']}==set(uc),'All 27 UC require a pair')
    with (ROOT/'docs/02-requirement-elicitation/requirements-catalogue.csv').open(encoding='utf-8',newline='') as handle:
        core={r['Requirement_ID'] for r in csv.DictReader(handle) if r['Classification']=='FR' and r['Release_Scope']=='Core'}
    require(len(core)==31 and core<={r for u in uc.values() for r in u['requirements']},'Core FR coverage drift')
    for f in model['functions']:
        require(f['role'] in uc[f['uc']]['primary'],'Actor outside canonical UC')
        require(f['mode'] in {'read','write'},'Unknown contract mode')
        require(f['actions'] and set(f['actions'])<=set(uc[f['uc']]['actions']),'Action outside UC')
        require(all(a in actions and actions[a]['execution']=='human' and actions[a]['grants'][f['role']]!='D' for a in f['actions']),'Actor action denied')
        require(all(f[k] for k in ['title','entity','method','guard','effect','known','scope_notes']),'Missing core contract')
        if f['uc']=='UC-024':require(f['mode']=='read' and f['actions']==['report.view_drilldown'],'Reporting core cannot silently enable export/dashboard')
    return uc,actions


def activity(f,uc):
    def n(key,kind,lane,xy,label=''):
        return dict(id=key,kind=kind,lane=lane,at=xy,label=wrap(label))
    nodes=[n('start','start',0,[500,250]),n('open','action',0,[500,350],'Chọn '+f['title']),
           n('check','action',1,[1400,350],'Đọc đúng nguồn/quyền/scope; '+f['guard']),
           n('allowed','decision',1,[1400,530],'Đủ điều kiện?'),n('input','action',0,[500,750],'Nhập/chọn và xác nhận đúng nội dung; dữ liệu mô phỏng'),
           n('apply','action',1,[1400,750],f['effect']),n('result','decision',1,[1400,950],'Kết quả thao tác?'),
           n('reject_merge','merge',1,[1040,1200]),n('rejected','action',1,[1400,1200],'Trả lý do từ chối/cần bổ sung; không tác động mới khi chưa đủ căn cứ'),
           n('known','action',1,[1400,1450],f['known']),n('pending','action',1,[1400,1700],'Giữ tham chiếu; tra cùng phạm vi/ý định. Chưa rõ khác thất bại hoặc0'),
           n('finish_merge','merge',1,[1740,1970]),n('finish','final',1,[1740,2090])]
    for node in nodes:
        if node['kind']=='action':node['box']=[600,max(112,32*len(node['label'])+20)]
    def e(s,t,points,guard='',at=None):return dict(source=s,target=t,points=points,guard=guard,label_at=at or [0,0])
    # User input exists before validation; a pre-input decision must not claim
    # that consent/quantity/coupon values have already passed their guards.
    positions={'input':[500,530],'check':[1400,530],'allowed':[1400,710],'apply':[1400,890],
               'result':[1400,1090],'reject_merge':[1040,1310],'rejected':[1400,1310],
               'known':[1400,1530],'pending':[1400,1750],'finish_merge':[1740,1980]}
    for node in nodes:
        if node['id'] in positions:node['at']=positions[node['id']]
    edges=[e('start','open',[[500,263],[500,294]]),e('open','input',[[500,420],[500,474]]),
       e('input','check',[[800,530],[1100,530]]),e('check','allowed',[[1400,600],[1400,666]]),
       e('allowed','apply',[[1400,754],[1400,834]],'Có',[1530,795]),
       e('allowed','reject_merge',[[1356,710],[1020,710],[1020,1310],[1022,1310]],'Không / thiếu policy',[1140,675]),
       e('apply','result',[[1400,960],[1400,1046]]),
       e('result','known',[[1444,1090],[1760,1090],[1760,1530],[1700,1530]],'Đã biết' if f['mode']=='read' else 'Đã chốt',[1640,1050]),
       e('result','reject_merge',[[1400,1134],[1400,1200],[1040,1200],[1040,1292]],'Từ chối',[1230,1170]),
       e('result','pending',[[1356,1090],[1080,1090],[1080,1750],[1100,1750]],'Chưa rõ',[1150,1055]),
       e('reject_merge','rejected',[[1058,1310],[1100,1310]]),
       e('rejected','finish_merge',[[1700,1310],[1820,1310],[1820,1980],[1758,1980]]),
       e('known','finish_merge',[[1700,1530],[1780,1530],[1780,1980],[1758,1980]]),
       e('pending','finish_merge',[[1700,1750],[1740,1750],[1740,1962]]),
       e('finish_merge','finish',[[1740,1998],[1740,2073]])]
    model=dict(evidence_type='Simulated',status='Draft-Proposed',uc=f['uc'],fr=[r for r in uc['requirements'] if r.startswith('FR-')],
               title='MODEVA — Activity '+f['uc']+': '+f['title'],lanes=[LABELS[f['role']],'Hệ thống MODEVA'],size=[1900,2200],nodes=nodes,edges=edges)
    validate_activity(model);return model


def sequence_model(f):
    def m(s,t,text,tag=None):
        d=dict(kind='message',source=s,target=t,label=wrap(text,48),returning=s=='E' or t=='A')
        if tag:d['tag']=tag
        return d
    def frag(t,guard):return dict(kind='fragment',type=t,guard=guard)
    def end():return dict(kind='end')
    events=[m('A','H','Chọn chức năng '+f['uc']),m('H','C','openAuthorizedContext()'),
      m('C','E','readContextWithinCurrentScope()','own_scope'),m('E','C','context/version / denied / source_error'),
      frag('break','Không đọc được nguồn hoặc không có quyền đối tượng'),m('C','F','showSafeReadError()'),m('F','A','Chưa tiếp tục bằng dữ liệu giả'),end(),
      m('C','F','showScopedFunctionForm()'),m('F','A','Nội dung và phạm vi được cấp'),m('A','F','Nhập/chọn, xác nhận nội dung thao tác'),m('F','C','submitActionOrRead(context, version)'),
      m('C','C','checkActionPolicyAndCurrentScope()'),frag('break','Không thỏa guard: '+f['guard']+'; hoặc input sai'),m('C','F','denyOrRequestEvidence()'),m('F','A','Giữ input an toàn; không nâng quyền'),end()]
    if f['mode']=='write':events.append(frag('group','Transaction ngắn + fence khi critical: tái kiểm quyền/bản/intent và effect; không gọi adapter ở đây'))
    events += [m('C','E',f['method']+'()','commit_contract' if f['mode']=='write' else 'read_contract'),m('E','C','knownResult / rejected / unknown')]
    if f['mode']=='write':events.append(end())
    events += [frag('alt','Kết quả cụ thể đã có nguồn và còn quyền đọc'),m('C','F','showVerifiedResultAndNextWork()'),m('F','A',f['known']),
      dict(kind='else',guard='Chắc chắn từ chối / bản hoặc nội dung xung đột'),m('C','F','showReasonAndCurrentVersion()'),m('F','A','Xem lại; không ghi đè hoặc tác động mù'),
      dict(kind='else',guard='Nguồn/commit chưa rõ hoặc phản hồi bị mất'),m('C','E','lookupOriginalOrReadAgainInScope()','recover_same'),m('E','C','knownOriginal / stillUnknown / denied'),m('C','F','showKnownOrPendingWithoutNewEffect()'),m('F','A','Tra nguồn cũ, chưa rõ khác0/rollback'),end()]
    model=dict(id=f['uc'].lower(),title=f['title'],role=f['role'],uc=[f['uc']],participants=[dict(id=i,kind=k,label=l) for i,k,l in zip('AHFCE',['actor','boundary','boundary','control','entity'],[LABELS[f['role']],'TrangChuView',f['entity']+'View',f['entity']+'Control',f['entity']])],events=events)
    # The detailed diagrams implement the payment/refund dispatch and multi-stage
    # workflows; these function-level calls are bounded coordinator contracts.
    return model


def validate_sequence(model,mode):
    require([p['kind'] for p in model['participants']]==['actor','boundary','boundary','control','entity'],'One actor/four BCE required')
    stack=[];tags=set()
    for e in model['events']:
        if e['kind']=='fragment':stack.append(e['type'])
        elif e['kind']=='end':require(stack,'Unbalanced fragment');stack.pop()
        elif e['kind']=='else':require(stack and stack[-1]=='alt','Else outside alt')
        else:
            s,t=e['source'],e['target'];require(s!='A' or t in {'H','F'},'Actor bypasses boundary')
            require(t!='E' or s=='C','Only Control calls Entity');require(s!='E' or (t=='C' and e['returning']),'Entity return violation')
            require(t!='A' or (s in {'H','F'} and e['returning']),'Boundary display violation')
            if e.get('tag'):
                tags.add(e['tag'])
                if e['tag']=='commit_contract':require('group' in stack,'Write contract requires transaction boundary')
    require(not stack and {'own_scope','recover_same',('commit_contract' if mode=='write' else 'read_contract')}<=tags,'Missing contract or recovery')


def register(model,uc):
    lines=['# MODEVA — Activity và Sequence cho27 chức năng web core','','**MÔ PHỎNG / Draft-Proposed; chưa web/API/database chạy thật.** Mỗi UC hiện hành có1 Activity +1 Sequence ở mức chức năng. Mỗi Activity đúng1 final trong System, các nhánh hội tụ bằng merge. Mỗi Sequence đúng1 actor+2 Boundary+1 Control+1 Entity; actor khác của cùng UC xem đặc tả/quyền, không tự gộp quyền vào actor minh họa.','','Bộ này bao phủ27 UC và31 FR core liên quan. Không gọi các phần dashboard/export/full exchange/PO/media/stacking đã hoãn là có trong core. Hình mức chức năng thể hiện coordinator contract và các nhánh known/denied/unknown; [10 Sequence chi tiết](../sequences/README.md) giải thích payment dispatch, refund budget, giữ/hủy/nhận và các guard nhiều bước. Một lời gọi facade ở đây không có nghĩa mọi nghiệp vụ chạy trong cùng một transaction hoặc một collection.','','| UC / chức năng core | Actor minh họa | Activity | Sequence |','|---|---|---|---|']
    for f in model['functions']:
        key=f['uc'].lower();lines.append(f"| [{f['uc']}](../../../docs/04-requirements-specification/use-cases/{f['uc']}.md) — {f['title']} | {f['role']} | [SVG](activities/{key}.svg) · [PNG](activities/{key}.png) · [Draw.io](activities/{key}.drawio) · [JSON](activities/{key}.json) | [SVG](sequences/{key}.svg) · [PNG](sequences/{key}.png) · [PlantUML](sequences/{key}.puml) |")
    lines+=['','## Hợp đồng và phần không gộp quyền','','| UC | Action core được chọn | Guard / effect | Giới hạn |','|---|---|---|---|']
    for f in model['functions']:lines.append(f"| {f['uc']} | {', '.join(f['actions'])} | {f['guard']}. {f['effect']}. | {f['scope_notes']} |")
    lines+=['','Đăng ký/phiên dùng thư viện xác thực được chọn, không tự xây protocol hoặc tự verified. Đơn/soạn/hủy/nhận/hoàn là nhiều action có quyền và mốc riêng: lời gọi facade chọn một action đang được yêu cầu; không chạy tất cả vì mở chức năng. Refund request/approve/execute và nghiệp vụ kho vẫn tách, reviewer đủ độc lập theo policy. Thiếu điều kiện thì deny/chờ.','','Thanh toán UC-011 +đối soát UC-023/quầy UC-026; thống kê/báo cáo UC-024; nhập hàng UC-020 đều có đủ hai sơ đồ trong bảng. Reporting chỉ thiết kế đọc số theo định nghĩa, không chạy query database. Kết thúc Activity là kết thúc lượt xử lý, không đóng mọi nghĩa vụ hoặc coi unknown là thành công.','','Nguồn [web-functions.json](../../../docs/06-system-design/web-functions.json) +UC/quyền canonical; [generator](../../../scripts/web_function_diagrams.py) với `--write` rồi `--check`. JSON/Draw.io/PlantUML chỉnh sửa được; preview vẽ trực tiếp từ nguồn, chưa engine UML/Draw.io hoặc test sản phẩm. Không sửa riêng view sinh.','']
    return '\n'.join(lines).encode('utf-8')


def outputs(model):
    uc,_=validate(model);out={};folder=ROOT/'diagrams/uml/functions'
    for f in model['functions']:
        key=f['uc'].lower();a=activity(f,uc[f['uc']]);s=sequence_model(f);validate_sequence(s,f['mode'])
        for name,content in draw_activity(a).items():out[folder/'activities'/(key+Path(name).suffix)]=content
        out[folder/'activities'/(key+'.json')]=(json.dumps(a,ensure_ascii=False,indent=2)+'\n').encode('utf-8')
        for ext,content in sequence(s).items():out[folder/'sequences'/(key+ext)]=content
    out[folder/'README.md']=register(model,uc)
    return out


def main():
    parser=argparse.ArgumentParser();flags=parser.add_mutually_exclusive_group(required=True);flags.add_argument('--write',action='store_true');flags.add_argument('--check',action='store_true');args=parser.parse_args()
    model=read(SOURCE);out=outputs(model)
    for path,content in out.items():
        if args.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale function view: '+str(path))
    print(f'Passed27 UC function pairs:27 Activity with exactly1 System final +27 BCE Sequence; {len(out)} matching source/views. Product/DB tests Not Run.')


if __name__=='__main__':main()
