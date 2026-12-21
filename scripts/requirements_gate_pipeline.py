"""P08-01 evidence-based pre-code review. Source checks never imply a ready product."""
import argparse
from collections import Counter
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from traceability_pipeline import make_data
from customer_discovery_pipeline import md_table

ROOT=Path(__file__).resolve().parents[1]
FOLDER='docs/04-requirements-specification'
SOURCE=FOLDER+'/gate-review.json'
EVIDENCE=FOLDER+'/gate-check-evidence.json'
ACCEPTANCE=FOLDER+'/gate-must-have-review.json'
REPORT=FOLDER+'/REQUIREMENTS_REVIEW.md'

def read(path):return json.loads((ROOT/path).read_text(encoding='utf-8'))
def encoded(value):return (json.dumps(value,ensure_ascii=False,indent=2)+'\n').encode('utf-8')
def digest(path):
    raw=(ROOT/path).read_bytes()
    if Path(path).suffix in {'.py','.md','.json','.csv','.yaml','.txt','.svg','.mmd','.puml','.drawio','.html','.css','.js','.cjs','.bpmn'}:raw=raw.replace(b'\r\n',b'\n')
    return hashlib.sha256(raw).hexdigest()

def commands():
    groups=[('catalogue','requirements_pipeline.py',['--check','--include-moscow']),('brd','brd_pipeline.py',['--check']),('mvp','mvp_pipeline.py',['--check']),('process','process_pipeline.py',['--check']),('process-artifacts','check_process_artifacts.py',[]),('bpmn','check_bpmn_documents.py',['--structural-only']),('brl','rules_pipeline.py',['--check']),('uc','use_case_pipeline.py',['--check']),('stories','story_pipeline.py',['--check']),('backlog','backlog_pipeline.py',['--check']),('decisions','decision_state_pipeline.py',['--check']),('stock-rules','inventory_rules_pipeline.py',['--check']),('order-money','order_payment_pipeline.py',['--check']),('promotion-returns','promotion_return_pipeline.py',['--check']),('report-fixtures','reporting_pipeline.py',['--check']),('architecture-dfd','design_diagrams.py',['--check']),('mongo','data_design_pipeline.py',['--check']),('interaction5','interaction_pipeline.py',['--check']),('interaction5-operations','operations_interactions.py',['--check']),('state-navigation','system_flow_design.py',['--check']),('uml27','web_function_diagrams.py',['--check']),('design-system','design_system_pipeline.py',['--check']),('ux44','ux_foundation_pipeline.py',['--check']),('ui-discovery','customer_discovery_pipeline.py',['--check']),('ui-purchase','customer_purchase_pipeline.py',['--check']),('ui-admin','admin_data_pipeline.py',['--check']),('ui-operations','admin_operations_pipeline.py',['--check']),('hub','prototype_hub_pipeline.py',['--check']),('ui-review','ui_review_pipeline.py',['--check']),('rtm','traceability_pipeline.py',['--check']),('design-evidence','check_design_evidence.py',['--worktree']),('links','check_documents.py',[])]
    groups[3:3]=[(f'spec-{d}','specification_pipeline.py',['--document',d,'--check']) for d in ['srs','frd','data','crud','permissions']]
    groups += [('api-foundation','check_foundation_api.py',[]),('api-commerce','check_commerce_api.py',['--check-evidence']),('core-baseline','core_gate_baseline.py',['--check']),('system-review','system_design_review.py',['--check']),('data-views','render_data_design.py',['--check'])]
    return [(name,['python','-X','utf8','scripts/'+script,*args]) for name,script,args in groups]

def source_files():
    # Review inputs and checker code only. Generated gate views/receipt and later tracking are excluded.
    files=set()
    for folder in ['docs/03-business-process-analysis','docs/04-requirements-specification','docs/05-business-rules','docs/06-system-design','docs/07-ui-ux-design','diagrams/architecture','diagrams/dfd','diagrams/navigation','designs/design-system']:
        files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/folder).glob('*.json'))
    files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/'scripts').glob('*.py'))
    files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/'designs/mockups').glob('*/qa-evidence.json'))
    files.update(['docs/02-requirement-elicitation/requirements-catalogue.csv','docs/02-requirement-elicitation/OPEN_QUESTIONS_LOG.md',FOLDER+'/REQUIREMENT_VALIDATION.md',FOLDER+'/BRD.md',FOLDER+'/SRS.md',FOLDER+'/FRD.md',FOLDER+'/RTM.md','docs/06-system-design/DATABASE_DESIGN.md','docs/07-ui-ux-design/UI_REVIEW.md','exports/excel/Requirements_Traceability_Matrix.xlsx'])
    api='docs/06-system-design/api'
    files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/api).glob('*.json'))
    files.update([api+'/openapi.yaml',api+'/validation-requirements.txt',FOLDER+'/CORE_GATE_BASELINE.md','docs/06-system-design/FOUNDATION_DECISIONS.md','docs/06-system-design/COMMERCE_DECISIONS.md','docs/06-system-design/API_DESIGN_GUIDE.md','docs/06-system-design/TRANSACTION_API_GUIDE.md','docs/06-system-design/SYSTEM_DESIGN_REVIEW.md'])
    for g in read('docs/06-system-design/system-design-review.json')['diagram_types']:files.update(g['sources']+g['files'])
    for manifest in (ROOT/'designs/mockups').glob('*/qa-evidence.json'):
        qa=json.loads(manifest.read_text(encoding='utf-8'));files.update(qa['source_sha256']);files.update(x['path'] for x in qa['screenshots'])
    files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/'diagrams/bpmn').rglob('*') if p.is_file() and p.suffix in {'.bpmn','.svg','.png','.json'})
    for folder in ['docs/03-business-process-analysis','docs/04-requirements-specification','docs/05-business-rules','docs/06-system-design','docs/07-ui-ux-design']:
        files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/folder).rglob('*.md'))
    files.difference_update([EVIDENCE,ACCEPTANCE,REPORT])
    return sorted(files)

def collect():
    evidence=dict(evidence_type='Simulated',scope='Actual source/document/design review; business examples simulated, no app tests',product_test='Not Run',source_hash_policy='SHA-256; UTF-8 text CRLF normalized to LF, binary files raw',base_commit=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),runs=[],source_sha256={})
    def run_one(item):
        name,command=item
        run=subprocess.run([sys.executable,*command[1:]],cwd=ROOT,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf-8')
        receipt=dict(id=name,command=command,exit_code=run.returncode,result='Passed' if run.returncode==0 else 'Failed',output=run.stdout.strip(),at_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
        print(name+': '+receipt['result'],flush=True)
        return receipt
    with ThreadPoolExecutor(max_workers=4) as pool:evidence['runs']=list(pool.map(run_one,commands()))
    evidence['source_sha256']={p:digest(p) for p in source_files()}
    (ROOT/EVIDENCE).write_bytes(encoded(evidence))
    return evidence

def acceptance_review(rows):
    from core_gate_baseline import load_validate
    baseline=load_validate();frbase={r['fr']:r for r in baseline['fr_acceptance']}
    by={r['Requirement_ID']:r for r in rows};details={r['id']:r for r in read(FOLDER+'/functional-details.json')['functions']}
    quality={r['id']:r for r in read(FOLDER+'/system-requirements.json')['quality']};br={r['id']:r for r in read(FOLDER+'/business-requirements.json')['requirements']}
    acs={a['id']:(s,a) for s in read(FOLDER+'/web-core-stories.json')['stories'] for a in s['criteria']}
    shrs={r['shr']:r for r in baseline['stakeholder_acceptance']};trs={r['tr']:r for r in baseline['transition_acceptance']}
    def ancestors(rid):
        direct=[v for v in by[rid]['Parent_Requirements'].split(';') if v in by]
        return set(direct)|{v for p in direct for v in ancestors(p)}
    result=[]
    for row in rows:
        if row['Priority']!='Must Have':continue
        rid=row['Requirement_ID'];kind=row['Classification']
        descendants=sorted(r['Requirement_ID'] for r in rows if r['Classification']=='FR' and r['Release_Scope']=='Core' and rid in ancestors(r['Requirement_ID']))
        children=[r for r in rows if r['Classification'] in ['NFR','TR'] and r['Release_Scope']=='Core' and rid in ancestors(r['Requirement_ID'])]
        item=dict(requirement=rid,name=row['Name'],classification=kind,release_scope=row['Release_Scope'],source_status=row['Status'],validation_approach=row['Validation_Approach'],questions=[] if row['Open_Questions']=='None' else row['Open_Questions'].split(';'),core_fr_children=descendants,core_non_fr_children=[r['Requirement_ID'] for r in children],design_review='Design-baselined-Simulated',product_test='Not Run')
        if kind=='FR':
            b=frbase[rid];item.update(criterion_source=FOLDER+'/functional-details.json',criterion=b['required_verification'],policy_refs=b['policy_refs'],ac_relevance=[dict(story=acs[a][0]['id'],ac=a,given=acs[a][1]['given'],when=acs[a][1]['when'],then=acs[a][1]['then']) for a in b['selected_ac']],selection_reason=b['selection_reason'],verification_plan='After implementation: positive/negative/boundary independently per FRD, current role/object/field/version/source; selected AC is supporting content, not every criterion verified.')
        elif kind=='NFR':
            q=quality[rid];item.update(criterion_source=FOLDER+'/system-requirements.json',criterion={k:q[k] for k in ['observable','measure','expected','method','unresolved']},verification_plan='After relevant implementation: '+q['method']+' Demo target/policy refs are specified; runtime outcome remains Not Run.')
        elif kind=='BR':
            item.update(criterion_source=FOLDER+'/business-requirements.json',criterion=dict(scenarios=br[rid]['scenarios'],measurement=br[rid]['measurement']),verification_plan='Verify each core FR child positive/negative/boundary plus NFR/TR criteria; preserve BO/business measurement definitions as planned, not proof of realized benefits.')
        elif kind=='SHR':
            b=shrs[rid];assert descendants or children
            item.update(criterion_source=FOLDER+'/core-gate-baseline.json',criterion=dict(expected_need=row['Description'],input=b['input'],expected=b['expected'],negative=b['negative'],core_child_verification={fid:details[fid]['verification'] for fid in descendants},non_fr_verification={r['Requirement_ID']:(quality[r['Requirement_ID']]['expected'] if r['Classification']=='NFR' else trs[r['Requirement_ID']]['expected']) for r in children}),verification_plan=b['verification'])
        else:
            b=trs[rid];item.update(criterion_source=FOLDER+'/core-gate-baseline.json',criterion=dict(expected_deliverable=b['deliverable'],expected=b['expected'],source_description=row['Description']),verification_plan=b['execution_phase']+'; '+b['expected'])
        assert item['criterion'] and item['verification_plan'] and item['product_test']=='Not Run'
        result.append(item)
    assert len(result)==68 and Counter(x['classification'] for x in result)=={'FR':30,'NFR':15,'BR':10,'SHR':9,'TR':4}
    return dict(evidence_type='Simulated',version='SIM-GATE-1',scope='68 Must design acceptance basis by requirement level; not product acceptance',product_test='Not Run',requirements=result)


def outputs(evidence_required=True):
    from requirements_pipeline import load_validate
    from core_gate_baseline import load_validate as baseline_validate
    model=read(SOURCE);rows=load_validate();rtm,core=make_data();baseline=baseline_validate()
    assert model['part']=='P08-01' and model['evidence_type']=='Simulated' and not model['development_authorized']
    assert [x['id'] for x in model['checklist']]==[f'G{i:02}' for i in range(1,13)]
    assert [x['id'] for x in model['findings']]==[f'GATE-{i:03}' for i in range(1,8)]
    assert {q for item in model['question_triage'] for q in item['ids']}=={f'OQ-{n:03}' for n in range(1,25)}
    for x in model['checklist']:
        assert x['evidence']
        for p in x['sources']:assert (ROOT/p).exists(),'Missing checklist input '+p
    for f in model['findings']:
        assert f['resolution'] and f['resolution_sources'] and f['exit_criteria']
        for p in f['resolution_sources']:assert (ROOT/p).is_file(),'Missing resolution evidence '+p
    api=read('docs/06-system-design/api/api-register.json');assert len(api['operations'])==112
    api_receipt=read('docs/06-system-design/api/commerce-validation-evidence.json');assert api_receipt['product_test']=='Not Run' and api_receipt['operations']==112
    acceptance=acceptance_review(rows)
    gaps_brl=[r for r in rtm['trace'] if r[3]=='Chưa xác định'];gaps_screen=[r for r in rtm['trace'] if r[7]=='Planned'];gaps_api=[r for r in rtm['trace'] if r[8]=='Planned']
    decisions={(d['fr'],d['uc'],d['us']) for d in baseline['path_dispositions']}
    unresolved=[r for r in rtm['trace'] if r[13]=='Core' and (r[3]=='Chưa xác định' or r[7]=='Planned' or r[8]=='Planned') and (r[2],r[4],r[5]) not in decisions]
    assert not unresolved,'Core path without adjudication'
    evidence=read(EVIDENCE) if evidence_required else None
    if evidence:
        assert evidence['product_test']=='Not Run' and [(r['id'],r['command']) for r in evidence['runs']]==commands()
        assert set(evidence['source_sha256'])==set(source_files())
        for p,h in evidence['source_sha256'].items():assert digest(p)==h,'Stale gate input '+p
    checks_ok=bool(evidence) and all(r['exit_code']==0 and r['result']=='Passed' for r in evidence['runs'])
    design_ok=all(c['status']=='Passed' for c in model['checklist']) and all(f['status']=='Resolved-for-core-design' for f in model['findings']) and all(r['design_review']=='Design-baselined-Simulated' for r in acceptance['requirements']) and not unresolved
    gate='Ready for Development' if checks_ok and design_ok else 'Blocked'
    acceptance['gate']=gate
    text=['# MODEVA — Requirement Review Gate core','','| Thuộc tính | Kết quả |','|---|---|',f'| Document ID | {model["document_id"]} |',f'| Phần / ngày / phiên bản | P08-01 review lại / {model["review_date"]} / {model["version"]} |','| Bằng chứng | MÔ PHỎNG, review thiết kế nội bộ; không phê duyệt khách hàng thật |',f'| Gate | **{gate} — chỉ core portfolio mô phỏng** |','| Công việc ứng dụng trong lượt review | Chưa được giao; dừng trước P09-01/code |','| Product / UI–API–DB / UAT / deploy | Not Run |','',
          'Review lại sau P06-05/P06-06, thay kết luận snapshot Blocked trước API. Ready chỉ nghĩa đủ cơ sở phân tích/thiết kế để bắt đầu core ở lượt được giao, không sản phẩm chạy/production approval hoặc120AC Passed. [Review source](gate-review.json) · [Baseline/dispositions](CORE_GATE_BASELINE.md) · [68Must](gate-must-have-review.json) · [Check receipts](gate-check-evidence.json).','',
          '## Checklist12mục theo core','',
          'Passed là đủ hiện vật và basis thiết kế trong phạm vi đã review. Tests thực thi sau code vẫn Not Run; phiên bản library/secret/DB bootstrap phải kiểm khi triển khai, không là đã làm.','']
    text+=md_table(['Mục','Design review','Bằng chứng / giới hạn'],[[c['item'],c['status'],c['evidence']] for c in model['checklist']])
    text+=['','## Bảy finding trước đây','',
          'Đã đánh giá exit criteria theo inputs hiện hành; Resolved-for-core-design không là bug fixed trên ứng dụng hoặc business sign-off. Vai trò owner là mô phỏng.','']
    text+=md_table(['Finding ban đầu','Disposition','Bằng chứng đóng ở mức thiết kế'],[[f['id']+' / '+f['title'],f['status'],f['resolution']] for f in model['findings']])
    text+=['','## Acceptance và trace','',
          '68Must=30FR+15NFR+10BR+9SHR+4TR. Mỗi dòng có criterion nguồn/verification plan; FR có3hướng FRD và selected AC đúng nội dung, SHR có input/observable/negative riêng và child roll-up, BR giữ business scenarios/measurement plan, TR có deliverable/cách kiểm sau implementation. FR-031 Should trong31core cũng có criterion baseline riêng. Không dùng mọiAC của story nghiệm thu mọiFR.','',
          f'Giữ103FR×UC×US paths: {sum(r[8]!="Planned" for r in rtm["trace"])}có exact API support trên31FR và80có Screen support. Raw BRL gaps{len(gaps_brl)} gồm{sum(r[13]=="Core" for r in gaps_brl)}core dependency/5noncore; Screen Planned{len(gaps_screen)} gồm13core/10noncore; API Planned{len(gaps_api)} gồm10core/10noncore. [17path dispositions](CORE_GATE_BASELINE.md) giải trình từng nhánh core, không tạo trùng US/Screen/API để lấp Planned.','',
          'FR004 nay có BRL039/UC015-R4;9/10core BRL gaps được sửa đúng clause,1còn lại là FR016/US024 bàn giao khác sửa đơn. Nghiệm thu amendment ở US026/AC076…078; rawgap được giữ có giải trình.13Screen/10API core Planned là dependency paths đã có criterion chính tương ứng, không13chức năng thiếu.','',
          'NFR010/011 nay có target SIM-COM-12: dataset240SKU/300orders/50profiles/5staff,10clients/min1000requests, warmup60s/measure300s, p95 read800/checkout1500/report2000ms,5xx≤1%/group; RPO24h/RTO60phút/7dailycopies và scope restore. Chưa load/backup/restore; không SLA đã đạt.','',
          '24OQ nguồn giữ8partial/16Open/0Closed. Disposition từng OQ ở baseline: core đã quyết định mô phỏng có version,8/9/12 tiếp tục giả định có nhãn,23/24 ngoài core;15/16 là hướng dẫn/scope/verification plan, không giả adoption/budget thật. Chỉ nội dung core được baseline, fullscope/provider/real shop vẫn chưa được xác nhận.','',
          '## Sửa trong lượt này','',
          '- Thêm BRL039/request-link-assignment; bổ sung rule FR mappings cho giá trước commit, POSavailability và occurred/recorded. Giữ27UC/40US/120AC/6roles/8states/12edges, quyền canonical không đổi.',
          '- Đồng bộ SRS15NFR với quyết định foundation/commerce; thêm exact FR↔criterion selection/SHR-TR basis/state guards và disposition cho17path.',
          '- API111/112 bổ sung hai read DTO thiếu cho chi tiết đối soát và đề nghị hoàn; tổng112operations/199schemas/896exactlinks, giữ foundation API001…055. Không chức năng/màn mới, không field/collection mới;24Mongo collections/368fields giữ.',
          '- RTM/Excel giữ103paths/39nonFR và raw Planned; thêm disposition có căn cứ. UI Review/handoff đánh dấu snapshot và contract mới; không đổi nativeUI/316ảnh hoặc tạo bằng chứng browser mới.',
          '- Thay checker gate cũ buộc API vắng/Blocked bằng kiểm current inputs/acceptance/finding closure/receipts/hashes; kết luận không dựa một cờ Ready.','',
          '## Kiểm đã chạy và việc sau code','',
          f'{len(commands())} source/document/design commands '+('đã chạy; '+str(sum(r['result']=="Passed" for r in evidence['runs']))+'Passed/'+str(sum(r['result']!="Passed" for r in evidence['runs']))+'Failed, exit codes/output/timestamps lưu trong evidence.' if evidence else 'chưa có receipt hiện hành ở bản bootstrap, Gate Blocked.')+' Freshness bao gồm OpenAPI/decision packs/acceptance/RTM-XLSX/diagram sources/views và UI assets/screenshots; text chuẩn LF, binary raw. Check outputs không là product tests.','',
          'BPMN kiểm structural, không editor/XSD lần mới; UI không đổi nên kiểm4manifests/54sources/316ảnh thay vì chụp lại. Excel đã recalculated/saved/reopened và so cell/formula/filter. Trước code: khóa version tương thích, cấu hình môi trường/secrets/replica set và bootstrap grants theo bước triển khai. Khi có app mới chạy server authz/CSRF/cookie, UI–API–DB, races/rollback/replay, load/restore, clean setup, accessibility/usability/SimulatedUAT/deploy.','',
          'Tái kiểm: `python -X utf8 scripts/requirements_gate_pipeline.py --run-checks` chạy các kiểm read-only rồi cập nhật receipt/hash/report; `--check` kiểm freshness và source-view. Nếu input đổi hoặc checkfail, phải review/rerun và giữ Blocked đến khi đủ bằng chứng. Tracking/README lịch sử không nằm trong hash critical inputs để không tạo vòng tự tham chiếu.','',
          '## Điểm dừng / tiếp tục','',model['next_instruction'],'']
    return {ROOT/REPORT:'\n'.join(text).encode('utf-8'),ROOT/ACCEPTANCE:encoded(acceptance)}


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--run-checks',action='store_true');g.add_argument('--bootstrap',action='store_true');a=p.parse_args()
    if a.run_checks:collect()
    out=outputs(not a.bootstrap)
    for path,b in out.items():
        if a.check:assert path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==b,'Stale gate view '+str(path)
        else:path.write_bytes(b)
    acceptance=json.loads(out[ROOT/ACCEPTANCE]);print('P08-01 checked:12criteria/68Must/7finding dispositions; Gate '+acceptance['gate']+'; product Not Run, no application action in review.')
    if a.run_checks and acceptance['gate']!='Ready for Development':raise SystemExit(1)

if __name__=='__main__':main()
