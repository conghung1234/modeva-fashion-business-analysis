"""P07-05 native design fixtures, specs, precise UI trace and review. No product writes."""
import argparse
import csv
import io
import json
from pathlib import Path
from interaction_pipeline import read, require
from customer_discovery_pipeline import md_table
from ux_foundation_pipeline import rule_ids
from reporting_pipeline import calculate

ROOT=Path(__file__).resolve().parents[1]
SOURCE='docs/07-ui-ux-design/admin-operations.json'
HIGH='designs/mockups/admin-operations'
LOW='designs/wireframes/admin-operations'
IDS=[f'SCR-{n:03}' for n in [15,16,17,18,19,20,21,22,23,24,31,32,33,34,35,36,37]]

def context():
    ux={s['id']:s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']}
    policy=read('docs/04-requirements-specification/access-policy.json')
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories']
    uc={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    return ux,policy,{c['id']:(s,c) for s in stories for c in s['criteria']},uc

def validate(m,browser=True):
    ux,policy,ac,uc=context()
    require(m['simulation'] is True and m['part']=='P07-05','Simulation/scope required')
    require(m['implementation']=='Not Started' and m['product_test']=='Not Run','Design is not implementation')
    require([s['id'] for s in m['screens']]==IDS,'Reuse14 remaining IDs and3 staff refinements')
    collections={c['name'] for c in read('docs/06-system-design/mongo-data-model.json')['collections']}
    for spec in m['screens']:
        s=ux[spec['id']]
        require(spec['kind']==s['kind'] and spec['default_role'] in s['roles'],'Actor/kind drift')
        require(set(spec['collections'])<=collections,'Invented collection')
        require({r[2] for r in spec['actions']}<=set(s['actions']),'Undeclared action')
        require(all(len(f)==5 and all(f) for f in spec['fields']),'Incomplete fields')
        for aid,status,reason in spec['ac']:
            story,_=ac[aid]
            require(status in {'Partial-UI','Deferred-server'} and reason,'No acceptance claims')
            require(set(story['uc'])&set(s['uc']) and set(story['fr'])&set(s['fr']),'AC outside UC/FR')
    r=m['fixtures']['refund'];require(r['capturedVnd']-r['refundedVnd']-r['pendingVnd']==r['requestedVnd']==200000,'Budget fixture drift')
    rp=m['fixtures']['report']
    for c in rp['cases']:require(calculate(rp['data'],c)==c['expected'],'Report source/result drift')
    if browser:
        e=read(HIGH+'/qa-evidence.json')
        require(e['result']=='Passed' and len(e['layout'])==170 and len(e['state_render'])==272 and len(e['role_render'])==204,'Missing actual render evidence')
        require(len(e['scenario_render'])==2*sum(len(s['scenarios']) for s in m['screens']),'Scenario evidence incomplete')
    return ux,policy,ac,uc

def frontend(m):
    ux,policy,_,_=validate(m,False)
    codes={a for s in m['screens'] for a in ux[s['id']]['actions']}
    screens=[dict(id=s['id'],label=s['label'],kind=s['kind'],default_role=s['default_role'],scenarios=s['scenarios'],roles=[r for r in ux[s['id']]['roles'] if r in ['Store Manager','Sales Staff','Warehouse Staff']],actions=ux[s['id']]['actions'],next=ux[s['id']]['next']) for s in m['screens']]
    report=m['fixtures']['report'];projections={}
    for c in report['cases']:
        for ch in ['all','Web','POS','Social']:
            projections[c['id']+'/'+ch]=calculate(report['data'],dict(c,channels=c['channels'] if ch=='all' else [ch]))
    data=dict(screens=screens,fixtures=m['fixtures'],reportProjections=projections,policy=dict(roles=policy['roles'],actions={a['code']:a for a in policy['actions'] if a['code'] in codes}))
    return ('/* Generated SIM design data; public source, never server authority. */\nglobalThis.MODEVA_OPERATIONS = '+json.dumps(data,ensure_ascii=False,indent=2)+';\n').encode('utf-8')

def section(spec):
    ux,policy,ac,uc=context();s=ux[spec['id']]
    lines=['## Vận hành P07-05 / staff view','',spec['purpose'],'',
           'MÔ PHỎNG / Designed-Draft-Proposed. '+spec['layout'],'',
           'Actor: '+', '.join(r for r in s['roles'] if r in ['Store Manager','Sales Staff','Warehouse Staff'])+'. Default review: '+spec['default_role']+'. Actor picker là công cụ thiết kế, không login/grant. C chưa đủ thì deny; Kho không money DTO, Admin technical không tự quyền nghiệp vụ.','',
           '### Field và validation','']
    lines+=md_table(['Key','Nhãn','Kiểu / UI bound','Bắt buộc','Nguồn / rule'],spec['fields'])
    lines+=['','UI bounds chỉ đề xuất, không policy/normalization đã chốt. Nguồn collection/shape P06-02: '+', '.join(spec['collections'])+'. DeliveryDispute/WorkItem lưu theo mapping operations/purchaseRequests/orders, không collection mới. UI label/assignee/ref/authority là metadata fixture. Không authHandle/token/PII thật.','',
            '### Action / navigation / permission','']
    lines+=md_table(['Điểm tương tác','Hành vi','Capability'],spec['actions'])
    lines+=['','Next trong register: '+', '.join(s['next'])+'. Prototype hub mở mọi đích có artifact; mở màn không chạy tác động, không mang quyền hoặc dữ liệu khách sang URL. Đích tái kiểm actor/scope.','',
            'FR: '+', '.join(s['fr'])+'. UC: '+', '.join(f'[{u}](../../04-requirements-specification/use-cases/{u}.md)' for u in s['uc'])+'. BRL theo UC/Rn∩FR: '+', '.join(rule_ids(s,uc))+'. Không blanket map để đóng direct-rule gaps.','',
            '[Permission Matrix](../../04-requirements-specification/ROLE_PERMISSION_MATRIX.md): grant canonical T/W/O/C/D sinh vào reference frontend. C chỉ đủ trong ca Given có nhãn; production cần server action/object/field/version/authority/proof. ORD là subset Sales. Không dùng ẩn menu làm RBAC.','',
            '### State và domain scenarios','']
    lines+=md_table(['State','Nội dung / giới hạn'],list(spec['states'].items()))
    lines+=[''];lines+=md_table(['Case key','Tình huống Given mô phỏng'],list(spec['scenarios'].items()))
    lines+=['','Loading không empty; nguồn unknown không0; pending giữ cùng intent. Form có summary focus/link, field aria-invalid, preview và confirmation chỉ “đã xem/chưa gửi”. Native dialog/drawer hỗ trợ Escape/focus return/keyboard, bảng cuộn có tên. Target44px là design goal, chưa full WCAG audit.','',
            '### AC trace cụ thể / chưa nghiệm thu','']
    lines+=md_table(['AC / US','UI coverage','Lý do / dependency'],[[f'[{aid}](../../04-requirements-specification/ACCEPTANCE_CRITERIA.md#{aid.lower()}) / {ac[aid][0]["id"]}',status,reason] for aid,status,reason in spec['ac']])
    lines+=['','### Artifact / giới hạn','',
            '[Mockup](../../../'+HIGH+'/index.html) · [Wireframe](../../../'+LOW+'/index.html) · [Gallery](../../../'+HIGH+'/README.md) · [Evidence](../../../'+HIGH+'/qa-evidence.json). Chọn '+spec['id']+'. Có390/768/1440px cả hai fidelity, QA thêm320/1024px và6 actors; một screen ID có thể có customer/staff views.','',
            spec['gaps']+' API P06-05/06 và gate8 còn trước code. Implementation Not Started; product/UI–API–MongoDB/UAT/deploy Not Run. Giữ24 OQ,15direct-BRL paths/11FR, FR-004 refinement và NFR010/011 quantitative Blocked. Không source tiền/stock real hoặc policy mới từ nút preview.','']
    return '\n'.join(lines)

def staff_section(sid):
    model=read(SOURCE);spec=next(s for s in model['screens'] if s['id']==sid)
    return ('\n'+section(spec)).encode('utf-8')

def outputs(m):
    ux,policy,ac,uc=validate(m);out={ROOT/HIGH/'operations-data.js':frontend(m)};trace=[]
    for spec in m['screens']:
        if spec['id'] not in IDS[:3]:
            text=f'# {spec["id"]} — {spec["label"]}\n\n| Thuộc tính | Giá trị |\n|---|---|\n| Document ID | {spec["document_id"]} |\n| Phần / trạng thái | P07-05 / Designed-Draft-Proposed / MÔ PHỎNG |\n| Implementation / Product Test | Not Started / Not Run |\n\n'+section(spec)
            out[ROOT/'docs/07-ui-ux-design/screens'/f'{spec["id"]}.md']=text.encode('utf-8')
        for aid,status,reason in spec['ac']:
            story,_=ac[aid];trace.append([spec['id'],aid,story['id'],';'.join(sorted(set(story['fr'])&set(ux[spec['id']]['fr']))),status,reason,'Planned','Planned','Not Started','Not Run'])
    buf=io.StringIO(newline='');w=csv.writer(buf,lineterminator='\n');w.writerow(['Screen','AC','US','FR_intersection','Design_coverage','Rationale_and_server_dependency','API','TC','Implementation','Product_test']);w.writerows(trace)
    out[ROOT/'docs/07-ui-ux-design/admin-operations-trace.csv']=buf.getvalue().encode('utf-8')
    rows=['# MODEVA — Vận hành, POS, hậu mãi và báo cáo core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-143 |','| Phần / trạng thái | P07-05 / Designed-Draft-Proposed / MÔ PHỎNG |','| Implementation / Product Test | Not Started / Not Run |','',
          '[Prototype chung](../../designs/prototypes/index.html) · [Mockup/gallery](../../'+HIGH+'/README.md) · [Wireframe](../../'+LOW+'/index.html) · [UI Review](UI_REVIEW.md)','',
          '14 Screen ID còn lại +3 staff views SCR-015/016/017, dùng cùng tokens/logo/font/ảnh AI đã có. Tổng44/44 Screen ID có low/high và spec; không44 routes ứng dụng hoặc chức năng đã implement. Các view khách cũ giữ nguyên;17staff views mới không đổi8orderstates hoặc6roles.','']
    rows+=md_table(['Screen / spec','Actor review','Mục đích'],[[f'[{s["id"]} — {s["label"]}](screens/{s["id"]}.md)',s['default_role'],s['purpose']] for s in m['screens']])
    rows+=['','## Dữ liệu và đường trình bày','',
           '- SIM-OPS là ca vận hành độc lập: request thiếu địa chỉ → đơn snapshot v2 → soạn/handoff hoặc hủy có căn cứ. Không tự chuyển state/cộng kho/thu tiền bằng navigation.','- POS250.000đ, tender300.000đ, change50.000đ, applied250.000đ. SKU/quota cùng online, giỏ/quote không giữ. ACK unknown tra cùng intent, không submit lại.','- Refund:450.000−100.000−150.000=200.000đ; request/approve/execute/lookup tách. Nguồnconfirmed/postingunknown giữ P; hai account cùng người không reviewer độc lập.','- Báo cáo dùng nguyên reporting-fixtures P05-04/10metric, kỳ[D1,D4),as-ofD3/D5, stockAtD3, kênh. Chỉ VNĐ giả/mốc trừu tượng. REP-S1 thiếu adjustment/return coverage không hiển thị net hoặc tỷ lệ trả thành0; REP-S2net605.000đ, receipts755.000đ là hai đại lượng. Không chạy DB.','- Mã400.000đ×15% trần50.000đ cho350.000đ trước phí; quota preview không commit/restore, version ngừng không xóa nghĩa vụ cũ. Full stacking/full exchange/dashboard/review/export/PO/alerts/notification vẫn ngoài core/chưa làm.','',
           '[Trace cụ thể](admin-operations-trace.csv) bổ sung42 AC chưa có điểm UI và nhắc lại các AC dùng chung; hợp4 model đạt120/120 AC có lý do thiết kế, không120 AC Passed. [RTM](../04-requirements-specification/RTM.md) giữ API/TC Planned, implementation Not Started/product Not Run, mapping Screen cần FR+UC+story+AC trực tiếp.','',
           'Source [admin-operations.json](admin-operations.json); [pipeline](../../scripts/admin_operations_pipeline.py) kiểm known IDs/actor/field/rule/collections/AC/reportarithmetic. [Chrome QA](../../scripts/admin_operations_qa.cjs) kiểm DOM role/field/form/keyboard/reflow/native dialog; manifest/source/ảnh kiểm hash qua check_design_evidence.py. Chưa serverauthz/race/UAT/fullWCAG. Assets reused từ [credits](../../designs/design-system/ASSET_CREDITS.md). API contracts và gate8 phải xong trước code; phần tiếp theo chỉ khi giao P08-01.','']
    out[ROOT/'docs/07-ui-ux-design/ADMIN_OPERATIONS.md']='\n'.join(rows).encode('utf-8')
    return out

def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--write-data',action='store_true');a=p.parse_args();m=read(SOURCE)
    if a.write_data:out={ROOT/HIGH/'operations-data.js':frontend(m)}
    else:out=outputs(m)
    for path,b in out.items():
        if a.write or a.write_data:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(b)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==b,'Stale '+str(path))
    print(f'Passed P07-05:17staff views /{len(out)} generated files; UI only, product Not Run.')

if __name__=='__main__':main()
