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
    if Path(path).suffix in {'.py','.md','.json','.csv'}:raw=raw.replace(b'\r\n',b'\n')
    return hashlib.sha256(raw).hexdigest()

def commands():
    groups=[('catalogue','requirements_pipeline.py',['--check','--include-moscow']),('brd','brd_pipeline.py',['--check']),('mvp','mvp_pipeline.py',['--check']),('process','process_pipeline.py',['--check']),('process-artifacts','check_process_artifacts.py',[]),('bpmn','check_bpmn_documents.py',['--structural-only']),('brl','rules_pipeline.py',['--check']),('uc','use_case_pipeline.py',['--check']),('stories','story_pipeline.py',['--check']),('backlog','backlog_pipeline.py',['--check']),('decisions','decision_state_pipeline.py',['--check']),('stock-rules','inventory_rules_pipeline.py',['--check']),('order-money','order_payment_pipeline.py',['--check']),('promotion-returns','promotion_return_pipeline.py',['--check']),('report-fixtures','reporting_pipeline.py',['--check']),('architecture-dfd','design_diagrams.py',['--check']),('mongo','data_design_pipeline.py',['--check']),('interaction5','interaction_pipeline.py',['--check']),('interaction5-operations','operations_interactions.py',['--check']),('state-navigation','system_flow_design.py',['--check']),('uml27','web_function_diagrams.py',['--check']),('design-system','design_system_pipeline.py',['--check']),('ux44','ux_foundation_pipeline.py',['--check']),('ui-discovery','customer_discovery_pipeline.py',['--check']),('ui-purchase','customer_purchase_pipeline.py',['--check']),('ui-admin','admin_data_pipeline.py',['--check']),('ui-operations','admin_operations_pipeline.py',['--check']),('hub','prototype_hub_pipeline.py',['--check']),('ui-review','ui_review_pipeline.py',['--check']),('rtm','traceability_pipeline.py',['--check']),('design-evidence','check_design_evidence.py',['--worktree']),('links','check_documents.py',[])]
    groups[3:3]=[(f'spec-{d}','specification_pipeline.py',['--document',d,'--check']) for d in ['srs','frd','data','crud','permissions']]
    return [(name,['python','-X','utf8','scripts/'+script,*args]) for name,script,args in groups]

def source_files():
    # Review inputs and checker code only. Generated gate views/receipt and later tracking are excluded.
    files=set()
    for folder in ['docs/03-business-process-analysis','docs/04-requirements-specification','docs/05-business-rules','docs/06-system-design','docs/07-ui-ux-design','diagrams/architecture','diagrams/dfd','diagrams/navigation','designs/design-system']:
        files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/folder).glob('*.json'))
    files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/'scripts').glob('*.py'))
    files.update(p.relative_to(ROOT).as_posix() for p in (ROOT/'designs/mockups').glob('*/qa-evidence.json'))
    files.update(['docs/02-requirement-elicitation/requirements-catalogue.csv','docs/02-requirement-elicitation/OPEN_QUESTIONS_LOG.md',FOLDER+'/REQUIREMENT_VALIDATION.md',FOLDER+'/BRD.md',FOLDER+'/SRS.md',FOLDER+'/FRD.md',FOLDER+'/RTM.md','docs/06-system-design/DATABASE_DESIGN.md','docs/07-ui-ux-design/UI_REVIEW.md','exports/excel/Requirements_Traceability_Matrix.xlsx'])
    files.difference_update([EVIDENCE,ACCEPTANCE])
    return sorted(files)

def collect():
    evidence=dict(evidence_type='Simulated',scope='Actual source/document/design review; business examples simulated, no app tests',product_test='Not Run',source_hash_policy='SHA-256; UTF-8 text CRLF normalized to LF, binary files raw',base_commit=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),runs=[],source_sha256={})
    for name,command in commands():
        run=subprocess.run([sys.executable,*command[1:]],cwd=ROOT,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf-8')
        evidence['runs'].append(dict(id=name,command=command,exit_code=run.returncode,result='Passed' if run.returncode==0 else 'Failed',output=run.stdout.strip(),at_utc=datetime.datetime.now(datetime.timezone.utc).isoformat()))
        print(f'{name}: '+evidence['runs'][-1]['result'],flush=True)
    evidence['source_sha256']={p:digest(p) for p in source_files()}
    (ROOT/EVIDENCE).write_bytes(encoded(evidence))
    return evidence

def acceptance_review(rows):
    by={r['Requirement_ID']:r for r in rows}
    details={r['id']:r for r in read(FOLDER+'/functional-details.json')['functions']}
    quality={r['id']:r for r in read(FOLDER+'/system-requirements.json')['quality']}
    br={r['id']:r for r in read(FOLDER+'/business-requirements.json')['requirements']}
    stories=read(FOLDER+'/web-core-stories.json')['stories']
    def ancestors(rid):
        direct=[v for v in by[rid]['Parent_Requirements'].split(';') if v in by]
        return set(direct)|{v for p in direct for v in ancestors(p)}
    result=[]
    for row in rows:
        if row['Priority']!='Must Have':continue
        rid=row['Requirement_ID'];kind=row['Classification']
        descendants=sorted(r['Requirement_ID'] for r in rows if r['Classification']=='FR' and r['Release_Scope']=='Core' and rid in ancestors(r['Requirement_ID']))
        other_children=[r for r in rows if r['Classification'] in ['NFR','TR'] and r['Release_Scope']=='Core' and rid in ancestors(r['Requirement_ID'])]
        related=[s for s in stories if rid in s['fr']]
        item=dict(requirement=rid,name=row['Name'],classification=kind,release_scope=row['Release_Scope'],source_status=row['Status'],validation_approach=row['Validation_Approach'],questions=[] if row['Open_Questions']=='None' else row['Open_Questions'].split(';'),core_fr_children=descendants,core_non_fr_children=[r['Requirement_ID'] for r in other_children],story_ac_candidates_not_per_fr_acceptance=[dict(story=s['id'],ac=[c['id'] for c in s['criteria']]) for s in related],product_test='Not Run')
        if kind=='FR':
            item.update(criterion_source=FOLDER+'/functional-details.json',criterion=details[rid]['verification'],review='Draft criteria present; exact AC/FR relevance and policy still require baseline')
            assert len(item['criterion'])==3 and related
        elif kind=='NFR':
            item.update(criterion_source=FOLDER+'/system-requirements.json',criterion={k:quality[rid][k] for k in ['observable','measure','expected','method','unresolved']},review='Blocked quantitative acceptance' if rid in ['NFR-010','NFR-011'] else 'Draft quality criteria present; policy/contract dependencies remain')
        elif kind=='BR':
            item.update(criterion_source=FOLDER+'/business-requirements.json',criterion=dict(scenarios=br[rid]['scenarios'],measurement=br[rid]['measurement']),review='Business scenarios/measure present; validate core child roll-up, not new story AC IDs')
        elif kind=='SHR':
            item.update(criterion_source='docs/02-requirement-elicitation/requirements-catalogue.csv',criterion=dict(expected_need=row['Description'],validation=row['Validation_Approach'],core_child_verification={fid:details[fid]['verification'] for fid in descendants}),review='Needs acceptance roll-up review; generic walkthrough alone is insufficient')
            item['criterion']['non_fr_verification']={r['Requirement_ID']:(quality[r['Requirement_ID']]['expected'] if r['Classification']=='NFR' else r['Validation_Approach']) for r in other_children}
            assert descendants or other_children
        else:
            item.update(criterion_source='docs/02-requirement-elicitation/requirements-catalogue.csv',criterion=dict(expected_deliverable=row['Description'],validation=row['Validation_Approach']),review='Needs explicit verification-plan baseline; execution belongs after implementation')
        result.append(item)
    assert len(result)==68 and Counter(x['classification'] for x in result)=={'FR':30,'NFR':15,'BR':10,'SHR':9,'TR':4}
    return dict(evidence_type='Simulated',scope='68 Must Have requirements reviewed at their own abstraction level; criteria not product acceptance',product_test='Not Run',requirements=result)

def outputs(evidence_required=True):
    from requirements_pipeline import load_validate
    model=read(SOURCE);rows=load_validate();rtm,core=make_data()
    assert model['part']=='P08-01' and model['evidence_type']=='Simulated' and not model['development_authorized']
    assert [x['id'] for x in model['checklist']]==[f'G{i:02}' for i in range(1,13)]
    assert len(model['findings'])==7 and all(x['status']=='Open' and x['exit_criteria'] for x in model['findings'])
    assert {q for item in model['question_triage'] for q in item['ids']}=={f'OQ-{n:03}' for n in range(1,25)}
    assert sum(len(x['ids']) for x in model['question_triage'])==24
    for x in model['checklist']:
        for p in x['sources']:assert (ROOT/p).exists(),'Missing review evidence '+p
    gate='Blocked'
    api_paths=['docs/06-system-design/api/openapi.yaml','docs/06-system-design/API_DESIGN_GUIDE.md','docs/06-system-design/SYSTEM_DESIGN_REVIEW.md']
    api_presence={p:(ROOT/p).is_file() for p in api_paths}
    assert not any(api_presence.values()),'Prerequisite state changed; re-review findings rather than assume Ready'
    acceptance=acceptance_review(rows)
    gaps_brl=[r for r in rtm['trace'] if r[3]=='Chưa xác định'];gaps_screen=[r for r in rtm['trace'] if r[7]=='Planned']
    assert len(gaps_brl)==15 and len([r for r in gaps_brl if r[13]=='Core'])==10
    assert len(gaps_screen)==23 and len([r for r in gaps_screen if r[13]=='Core'])==13
    evidence=read(EVIDENCE) if evidence_required else None
    if evidence:
        assert evidence['product_test']=='Not Run' and [(r['id'],r['command']) for r in evidence['runs']]==commands()
        assert all(r['exit_code']==0 and r['result']=='Passed' for r in evidence['runs']),'Source check failed, cannot report review checks Passed'
        assert set(evidence['source_sha256'])==set(source_files())
        for p,h in evidence['source_sha256'].items():assert digest(p)==h,'Stale review evidence '+p
    text=['# MODEVA — Requirement Review Gate core','','| Thuộc tính | Kết quả |','|---|---|',f'| Document ID | {model["document_id"]} |',f'| Phần / ngày / phiên bản | P08-01 / {model["review_date"]} / {model["version"]} |','| Bằng chứng | MÔ PHỎNG phục vụ học tập; review nội bộ, không phê duyệt khách hàng thật |',f'| Gate | **{gate} — chưa Ready for Development, chưa cho phép P09-01/code ứng dụng** |','| Product / UI–API–DB / UAT / deploy | Not Run |','',
          'Đã thực hiện review P08-01; kết quả gate còn Blocked. Có thiết kế core để đối chiếu, nhưng thiếu contract và quyết định thực thi. [Nguồn review](gate-review.json) · [Rà từng Must Have](gate-must-have-review.json) · [Evidence các kiểm đã chạy](gate-check-evidence.json).','',
          '## Checklist Phase 8 theo core','',
          'Passed dưới đây chỉ nghĩa đủ hiện vật/nhất quán thiết kế trong tiêu chí được rà, không là tính năng hoặc test sản phẩm Passed. Các điều kiện chưa đủ vẫn Blocked.','']
    text+=md_table(['Mục','Kết quả','Bằng chứng / giới hạn'],[[c['item'],c['status'],c['evidence']] for c in model['checklist']])
    text+=['','## Việc cần đóng để mở gate','',
          'Owner là vai trò dự án trong mô phỏng, không người thật đã nhận việc/hạn chót. Không tự bù toàn bộ P06-05/06 hoặc bắt đầu Phase9 trong lượt review. Có thể chốt quyết định thiết kế cho portfolio bằng mô phỏng có lý do/version, không cần giả khách hàng thật ký duyệt.','']
    text+=md_table(['Finding / ưu tiên','Thiếu gì','Điều kiện đóng / owner'],[[f'{f["id"]} / {f["priority"]}',f['title'],f['exit_criteria']+' Owner: '+f['owner']+'.'] for f in model['findings']])
    text+=['','Thứ tự ngắn để sớm dựng web: **decision pack core + refine trace → P06-05 API nền tảng → P06-06 API giao dịch và review tích hợp → chạy lại P08-01**. Chỉ sau gate Ready mới chuyển P09-01. Không mở NCC/PO/dashboard/export/review/wishlist/notification chỉ để đủ full prompt.','',
          '## Must Have, trace và điều kiện chưa rõ','',
          '68 Must Have =30 FR +15 NFR +10 BR +9 SHR +4 TR. [Bản rà từng dòng](gate-must-have-review.json) giữ tiêu chí FRD thuận/âm/biên, chất lượng SRS, scenario/measurement BRD, SHR→FR/NFR/TR con core (SHR-009 là NFR/TR) và deliverable/validation TR. Mọi dòng có nguồn và trạng thái kiểm riêng; 120 AC là cấp story, danh sách candidate không khẳng định mỗi AC nghiệm thu mọi FR trong story. NFR010/011 thiếu target;9 SHR có walkthrough chung cần acceptance roll-up,4 TR cần verification plan rõ. Không cấp AC/TC giả hoặc đòi TR/UAT chạy trước app.','',
          'RTM hiện có103 đường FR×UC×US;31/31 core FR có story và Screen support ở ít nhất một đường.23 đường Screen Planned gồm13core/10non-core.15 đường thiếu BRL trực tiếp gồm10core trong6FR và5non-core. Dưới đây giữ đúng path, không cộng số gap thành số chức năng thiếu:','']
    text+=md_table(['Core BRL gap — FR / UC / US','Screen gap cùng path'],[[f'{r[2]} / {r[4]} / {r[5]}','Planned' if r[7]=='Planned' else 'Có Screen support'] for r in gaps_brl if r[13]=='Core'])
    text+=['','13 core Screen-gap paths (nguyên nhân chi tiết ở [UI Review](../07-ui-ux-design/UI_REVIEW.md)): '+ '; '.join('/'.join(r[i] for i in [2,4,5]) for r in gaps_screen if r[13]=='Core')+'. Mười path chưa US/AC cụ thể và ba path đã có story chưa exact UI match; phải adjudicate nhánh hỗ trợ/non-user-facing hoặc bổ sung mapping đúng nội dung, không tạo trùng chỉ để xóa Planned.','',
          '24 OQ giữ8 Partially clarified—Proposed/16 Open/0 Closed. Review triage không sửa trạng thái OQ hoặc coi prototype authorized là authority thật:','']
    text+=md_table(['Thời điểm xử lý','OQ','Cách xử lý'],[[x['stage'],', '.join(x['ids']),x['note']] for x in model['question_triage']])
    text+=['','## Mâu thuẫn / thiếu sót đã sửa trong lượt','']
    text+=md_table(['Sửa nhỏ','Trước','Sau'],[[x['id'],x['before'],x['after']] for x in model['fixes']])
    text+=['','Nguồn hiện hành: [MongoDB design](../06-system-design/DATABASE_DESIGN.md), [8states/12edges](../06-system-design/STATE_DESIGN.md), [Design System](../../designs/design-system/DESIGN_SYSTEM.md), [44ScreenIDs](../07-ui-ux-design/UI_REVIEW.md). SQL/PostgreSQL,11cạnh và màu UX sơ bộ ở snapshot cũ không là lựa chọn cạnh tranh. Chưa sửa CSV yêu cầu,38 BRL/27 UC/40 US/120 AC, ma trận quyền, Mongo schema, UML hoặc dataset RTM chỉ để đổi kết luận gate.','',
          '## Kiểm đã chạy / kiểm để sau code','',
          f'{len(commands())} nhóm source/document/design checks '+('Passed, exit0 thực và có output/hash trong evidence.' if evidence else 'sẽ được chạy và ghi receipt; bản bootstrap chưa khẳng định Passed.')+' Bao gồm catalogue/BRD/MVP/SRS/FRD/data/CRUD/quyền, process/BPMN, UC/BRL/story/backlog/rules/fixtures, architecture/DFD/Mongo, Activity–Sequence/state/navigation, DesignSystem/UI/register/RTM và links. XSD/editor BPMN không chạy lại: chỉ structural check; UI không thay nên kiểm source/evidence hash thay vì tạo lại316ảnh.','',
          '4 design manifests/54source refs/316screenshots P07 trước vẫn có evidence; đây không UI–API–MongoDB hoặc real-user usability. Run checks phản ánh khả năng tái tạo/nhất quán, không quyết định policy hoặc khách hàng sign-off. API files '+str(sum(api_presence.values()))+'/3 expected artifacts có trên repo trong snapshot review; API/TC Planned, implementation Not Started/product Not Run. Không đòi product tests Passed trước code.','',
          'Những kiểm đúng thời điểm sau implementation: '+ '; '.join(model['later_checks'])+'. Chỉ target/plan/contract cần trước gate; kết quả thực thi sẽ cập nhật khi chạy ở phần được giao.','',
          'Tái kiểm: `python -X utf8 scripts/requirements_gate_pipeline.py --run-checks` ghi37 actual receipts và input hashes (text chuẩnLF/binaryraw), rồi sinh report; `--check` kiểm freshness/known IDs/68Must/12checklist/24OQ/gaps và source-view. Checker cố ý giữ Blocked ở revision này; khi prerequisite thay đổi cần review lại nguồn, không flip cờ Ready.','',
          '## Điểm tiếp tục','',model['next_instruction'],'']
    return {ROOT/REPORT:'\n'.join(text).encode('utf-8'),ROOT/ACCEPTANCE:encoded(acceptance)}

def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--run-checks',action='store_true');g.add_argument('--bootstrap',action='store_true');a=p.parse_args()
    if a.run_checks:collect()
    out=outputs(not a.bootstrap)
    for path,b in out.items():
        if a.check:assert path.exists() and path.read_bytes()==b,'Stale gate view '+str(path)
        else:path.write_bytes(b)
    print('P08-01 review checked:12criteria/68Must Have/7open rework groups; Gate Blocked, development not authorized, product Not Run.')

if __name__=='__main__':main()
