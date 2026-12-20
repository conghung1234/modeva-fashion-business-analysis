"""P06-04 interaction documentation only. No application or database execution."""
import argparse
import json
from pathlib import Path

from interaction_pipeline import IDS, KINDS, read, require, sequence, validate as validate_previous

ROOT=Path(__file__).resolve().parents[1]
SOURCE='docs/06-system-design/operations-interactions.json'
REQUIRED={
    'reservation':{'atomic_commit','no_double_reserve'},
    'cancellation':{'handoff_guard','release_only'},
    'returns':{'physical_receipt','reclassify_once','no_auto_refund'},
    'refunds':{'separation','pending_cap','dispatch_after_commit','trusted_source','post_once','retain_pending','resume_after_proof'},
    'receiving':{'receipt_once','source_i'},
}


def validate(model):
    previous=read('docs/06-system-design/interaction-model.json')
    uc,stories=validate_previous(previous)
    access={x['code']:x for x in read('docs/04-requirements-specification/access-policy.json')['actions']}
    data=read('docs/06-system-design/mongo-data-model.json')
    names={c['name'] for c in data['collections']}
    kinds=next(f['type'] for c in data['collections'] if c['name']=='operations' for f in c['fields'] if f['name']=='kind')[5:-1].split(',')
    require(model['evidence_type']=='Simulated','Simulation required')
    require([f['id'] for f in model['flows']]==list(REQUIRED),'Exactly five remaining core flows required')
    require(len({f['id'] for f in previous['flows']+model['flows']})==10,'Ten distinct core sequences required')
    for f in model['flows']:
        require(f['evidence_type']=='Simulated','Flow simulation required')
        require([p['kind'] for p in f['participants']]==KINDS and [p['id'] for p in f['participants']]==IDS,'Exactly one actor + four BCE objects')
        require(f['uc'] and all(u in uc and f['role'] in uc[u]['primary'] for u in f['uc']),'Actor/UC trace mismatch')
        require(f['stories'] and all(s in stories and set(stories[s]['uc']) & set(f['uc']) for s in f['stories']),'Story/UC mismatch')
        require(f['actions'] and all(a in access and access[a]['execution']=='human' and access[a]['grants'][f['role']]!='D' for a in f['actions']),'Denied human action')
        for field,execution in [('source_actions','external_mock'),('system_actions','system')]:
            require(all(a in access and access[a]['execution']==execution for a in f.get(field,[])),'System/mock action misclassified')
        require(f['collections'] and set(f['collections'])<=names,'Unknown collection')
        require(f['operation_kind'] in kinds,'Unknown operation kind')
        stack=[];tags={};messages=0
        for i,e in enumerate(f['events']):
            kind=e['kind']
            if kind=='fragment':
                require(e['type'] in {'group','break','opt','alt'} and e['guard'],'Invalid fragment')
                stack.append(e['type'])
            elif kind=='else':require(stack and stack[-1]=='alt' and e['guard'],'Else outside alt')
            elif kind=='end':require(stack,'Unbalanced end');stack.pop()
            else:
                require(kind=='message' and e['source'] in IDS and e['target'] in IDS and e['label'],'Invalid message')
                s,t=e['source'],e['target'];messages+=1
                require(s!='A' or t in {'H','F'},'Actor bypasses Boundary')
                require(t!='E' or s=='C','Only Control calls Entity')
                require(s!='E' or (t=='C' and e['returning']),'Entity returns only to Control')
                require(t!='A' or (s in {'H','F'} and e['returning']),'Only Boundary displays result')
                tag=e.get('tag')
                if tag:
                    require(tag not in tags,'Duplicate safety tag');tags[tag]=i
                    if tag in {'atomic_commit','release_only','physical_receipt','reclassify_once','pending_cap','post_once','receipt_once'}:
                        require('group' in stack,'Missing transaction scope')
                    if tag in {'dispatch_after_commit','resume_after_proof'}:require('group' not in stack,'Dispatch inside transaction')
        require(not stack and messages,'Unclosed fragments')
        require(REQUIRED[f['id']]|{'own_scope','recover_same'}<=tags.keys(),'Missing safety/recovery step')
        if f['id']=='refunds':
            require(tags['pending_cap']<tags['dispatch_after_commit']<tags['trusted_source']<tags['post_once']<tags['retain_pending'],'Refund provenance/budget order drift')
    return uc,stories


def register(model,uc,stories):
    previous=read('docs/06-system-design/interaction-model.json')
    lines=['# MODEVA — Mười Sequence web core','','**MÔ PHỎNG / Draft-Proposed; chưa ứng dụng hoặc giao dịch chạy thật.** Mỗi hình đúng1 actor+2 Boundary+1 Control+1 Entity. Entity là facade aggregate/UoW; adapter mock trusted server chú thích trong Control, không thêm lifeline. Hình lược gọn không phải protocol tích hợp đầy đủ.','','| Phần | Luồng | Actor | Nguồn / bản xem |','|---|---|---|---|']
    for f in previous['flows']+model['flows']:
        phase='P06-03' if f in previous['flows'] else 'P06-04'
        lines.append(f"| {phase} | {f['title']} | {f['role']} | [SVG]({f['id']}.svg) · [PNG]({f['id']}.png) · [PlantUML]({f['id']}.puml) |")
    lines+=['','## Trace và giới hạn năm luồng vận hành','','| Luồng | UC / US / AC có sẵn | Quyền khởi phát / kind / collection | Phạm vi và guard |','|---|---|---|---|']
    for f in model['flows']:
        ucs=', '.join(f"[{u}](../../../docs/04-requirements-specification/use-cases/{u}.md)" for u in f['uc'])
        acs=', '.join(c['id'] for sid in f['stories'] for c in stories[sid]['criteria'])
        lines.append(f"| {f['id']} | {ucs}; {', '.join(f['stories'])}; {acs} | {', '.join(f['actions'])}; {f['operation_kind']}; {', '.join(f['collections'])} | {' '.join(f['notes'])} |")
    lines+=['','## Đọc và tái sinh','','[Interaction Design P06-03](../../../docs/06-system-design/INTERACTION_DESIGN.md) vẫn áp dụng. Nguồn mới [operations-interactions.json](../../../docs/06-system-design/operations-interactions.json), công cụ [operations_interactions.py](../../../scripts/operations_interactions.py) với `--write` rồi `--check`; nguồn5 hình đầu không đổi. Có thể đọc chi tiết message/guard trong PlantUML và JSON. Preview SVG/PNG vẽ trực tiếp từ nguồn, chưa PlantUML engine hoặc test ứng dụng.','','Conditional cần policy/authority/reviewer theo người thật; Admin kỹ thuật không mặc nhiên có quyền nghiệp vụ. Thiếu nguồn thì deny/chờ. Giữ24 OQ/gap/NFR Blocked đã nêu, không gọi10 hình là full27 UC hoặc gate8. Đổi đầy đủ/PO đầy đủ vẫn hoãn theo core; các sơ đồ không tăng quyền hay scope.','']
    return '\n'.join(lines).encode('utf-8')


def outputs(model):
    uc,stories=validate(model);out={};folder=ROOT/'diagrams/uml/sequences'
    for f in model['flows']:
        for ext,content in sequence(f).items():out[folder/(f['id']+ext)]=content
    out[folder/'README.md']=register(model,uc,stories)
    return out


def main():
    parser=argparse.ArgumentParser();flags=parser.add_mutually_exclusive_group(required=True)
    flags.add_argument('--write',action='store_true');flags.add_argument('--check',action='store_true');args=parser.parse_args()
    model=read(SOURCE);out=outputs(model)
    for path,content in out.items():
        if args.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale output: '+str(path))
    count=sum(e['kind']=='message' for f in model['flows'] for e in f['events'])
    print(f'Passed five operations sequences/{count} messages, ten total core flows; BCE/trace/role/collection/transaction/recovery guards; {len(out)} matching views. Product/DB tests Not Run.')


if __name__=='__main__':main()
