"""Validate/render the simulated pre-code acceptance/disposition baseline, never product results."""
import argparse,csv,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
FOLDER='docs/04-requirements-specification/'
def read(path):return json.loads((ROOT/path).read_text(encoding='utf-8'))
def load_validate():
    m=read(FOLDER+'core-gate-baseline.json');assert m['evidence_type']=='Simulated' and m['product_test']=='Not Run'
    with (ROOT/'docs/02-requirement-elicitation/requirements-catalogue.csv').open(encoding='utf-8',newline='') as handle:rows=list(csv.DictReader(handle))
    core={r['Requirement_ID'] for r in rows if r['Classification']=='FR' and r['Release_Scope']=='Core'}
    stories=read(FOLDER+'web-core-stories.json')['stories'];ss={s['id']:s for s in stories};acs={a['id']:s for s in stories for a in s['criteria']}
    frd={f['id']:f for f in read(FOLDER+'functional-details.json')['functions']}
    policies={d['id'] for name in ['foundation','commerce'] for d in read('docs/06-system-design/api/'+name+'-decisions.json')['decisions']}
    assert len(m['fr_acceptance'])==31 and {x['fr'] for x in m['fr_acceptance']}==core
    for f in m['fr_acceptance']:
        assert f['required_verification']==frd[f['fr']]['verification'] and set(f['required_verification'])=={'positive','negative','boundary'}
        assert f['selected_ac'] and len(f['selected_ac'])==len(set(f['selected_ac'])) and f['selection_reason']
        assert all(a in acs and f['fr'] in acs[a]['fr'] for a in f['selected_ac']),(f['fr'],'Unjustified FR/AC link')
        assert set(f['policy_refs'])<=policies and f['product_test']=='Not Run'
    assert {d['shr'] for d in m['stakeholder_acceptance']}=={f'SHR-{n:03}' for n in range(1,10)}
    assert {d['tr'] for d in m['transition_acceptance']}=={f'TR-{n:03}' for n in range(2,6)}
    for d in m['stakeholder_acceptance']:assert d['input'] and d['expected'] and d['negative'] and d['product_test']=='Not Run'
    for d in m['transition_acceptance']:assert d['deliverable'] and d['expected'] and d['execution_phase'] and d['product_test']=='Not Run'
    from traceability_pipeline import make_data
    data,_=make_data();paths={(r[2],r[4],r[5]):r for r in data['trace']}
    decisions={(d['fr'],d['uc'],d['us']):d for d in m['path_dispositions']}
    assert len(decisions)==len(m['path_dispositions'])==17
    for key,d in decisions.items():
        assert key in paths and d['reason'] and d['decision']=='Resolved-for-core-design' and not d['create_duplicate_story_or_screen']
        assert d['primary_story'] in ss and d['fr'] in ss[d['primary_story']]['fr'] and d['primary_uc'] in ss[d['primary_story']]['uc'],key
    for key,row in paths.items():
        if row[13]=='Core' and (row[3]=='Chưa xác định' or row[7]=='Planned' or row[8]=='Planned'):assert key in decisions,'Unreviewed core trace gap '+str(key)
    assert len(m['question_dispositions'])==24 and {d['oq'] for d in m['question_dispositions']}=={f'OQ-{n:03}' for n in range(1,25)}
    for d in m['question_dispositions']:
        assert d['note'] and not d['blocks_core_design'] and not d['source_oq_status_changed'] and set(d['decision_refs'])<=policies
    assert len(m['state_guard_baseline'])==12 and {d['transition'] for d in m['state_guard_baseline']}=={f'T{n:02}' for n in range(1,13)}
    for d in m['state_guard_baseline']:assert set(d['decision_refs'])<=policies and len(d['guard'])>50
    assert all(d['ac'] in acs and d['rule'] for d in m['criterion_clarifications'])
    return m
def outputs():
    m=load_validate()
    lines=['# MODEVA — Baseline core cho review gate','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-166 |','| Phần / phiên bản | P08-01 review lại / SIM-GATE-1 |','| Bằng chứng | MÔ PHỎNG, baseline thiết kế nội bộ; chưa khách hàng duyệt hoặc sản phẩm được nghiệm thu |','',
           'Chốt basis để viết test/implement core, không tạo thêm chức năng hoặc AC/TC giả. [Nguồn chi tiết](core-gate-baseline.json) có31FR,17quyết định theo path,9SHR,4TR,24OQ và12guard chuyển trạng thái. [Gate hiện hành](REQUIREMENTS_REVIEW.md) quyết định Ready/Blocked sau kiểm; tài liệu này không tự cho phép code.','',
           '## Tiêu chí theo từng FR','',
           'Mỗi FR giữ đủ ca positive/negative/boundary từ FRD và policy refs cụ thể trong JSON. AC dưới là phần nội dung liên quan đã chọn, không tích chéo mọi FR với mọi AC của story. Phần FRD chưa có AC cùng scope vẫn là tiêu chí cần TC riêng; không vì thiếu canonical AC ID mà bỏ tiêu chí. Tất cả product tests Not Run.','',
           '| FR | AC có liên quan cụ thể | Lý do chọn / giới hạn |','|---|---|---|']
    lines += ['| '+f['fr']+' | '+', '.join(f['selected_ac'])+' | '+f['selection_reason']+' |' for f in m['fr_acceptance']]
    lines += ['','## Giải trình17path từng thiếu rule hoặc UI/API','',
              'Raw Screen/API Planned hoặc BRL trống vẫn giữ khi không có exact link. Resolved ở đây là đã xác định rõ nhánh phụ thuộc và tiêu chí chính, không tuyên bố Planned thành implemented hoặc dùng màn cùng UC để lấp gap.','',
              '| Path FR / UC / US | Quyết định và căn cứ | Acceptance chính |','|---|---|---|']
    lines += ['| '+' / '.join(d[k] for k in ['fr','uc','us'])+' | '+d['classification']+': '+d['reason']+' | '+d['primary_story']+' / '+d['primary_uc']+' |' for d in m['path_dispositions']]
    lines += ['','## Roll-up và quyết định còn mở','',
              '9SHR có input/observable/negative riêng, BR theo business scenarios +measurement plan +core child criteria,4TR có deliverable/expected/cách kiểm sau implementation. SHR-009 đi qua NFR/TR, không ép thành màn hoặc FR.68Must được sinh ở [acceptance review](gate-must-have-review.json), không lấy120AC thay mọi tầng.','',
              '24OQ gốc giữ lịch sử16Open/8partial/0Closed: JSON ghi disposition cho từng OQ. Core dùng SIM-FND-1/SIM-COM-1 có version; OQ008/009/012 tiếp tục giả định có nhãn, OQ023/024 ngoài core; OQ015/016 là task/scope plan, không đòi adoption/báo giá thật trước code. Không biến quyết định mô phỏng thành business approval.','',
              '12guard chốt theo SIM-COM-04/08; trạng thái và quyền canonical không đổi. Clarifications cho AC001/003/031/085/094/112 giữ đăng ký generic/unverified, total đã gồm phí theo quote, refund pending và POS sale khác physical handoff. Không sửa nội dung AC để tạo kết quả Passed.','',
              '## Điều kiện triển khai được giữ rõ','']
    lines += ['- '+s for s in m['implementation_prerequisites']]
    lines += ['','Dừng sau review gate. Chưa code app/seed/query DB/load/restore/UAT/deploy. Gate Ready cho core nghĩa đủ cơ sở thiết kế; chỉ bắt đầu P09-01 khi người dùng giao lượt đó.','']
    return {ROOT/(FOLDER+'CORE_GATE_BASELINE.md'):'\n'.join(lines).encode('utf-8')}
def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');a=p.parse_args()
    for path,data in outputs().items():
        if a.check:assert path.read_bytes().replace(b'\r\n',b'\n')==data,'Stale '+str(path)
        else:path.write_bytes(data)
    print('Passed SIM-GATE-1:31FR exact AC selections/17 path dispositions/9SHR/4TR/24OQ/12state guards; product Not Run.')
if __name__=='__main__':main()
