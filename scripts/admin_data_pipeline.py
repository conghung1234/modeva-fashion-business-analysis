"""P07-04 design artifacts and role/field contract from canonical sources. No backend writes."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path

from interaction_pipeline import read, require
from ux_foundation_pipeline import rule_ids
from customer_discovery_pipeline import md_table

ROOT=Path(__file__).resolve().parents[1]
SOURCE='docs/07-ui-ux-design/admin-data.json'
HIGH='designs/mockups/admin-data'
LOW='designs/wireframes/admin-data'
EXPECTED=[f'SCR-{n:03}' for n in [25,26,27,28,29,30,38,39,40,41]]


def sources():
    ux={s['id']:s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']}
    policy=read('docs/04-requirements-specification/access-policy.json')
    uc={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories']
    ac={c['id']:(s,c) for s in stories for c in s['criteria']}
    return ux,policy,uc,ac


def frontend(model):
    ux,policy,_,_=sources()
    codes={a for sid in EXPECTED for a in ux[sid]['actions']}|{'history.direct_edit'}|set(model['fixtures']['ordSubset'])
    actions={a['code']:a for a in policy['actions'] if a['code'] in codes}
    screens=[dict({k:s[k] for k in ['id','label','kind','default_role','scenarios']},roles=ux[s['id']]['roles'],capabilities=ux[s['id']]['actions']) for s in model['screens']]
    payload={'fixtures':model['fixtures'],'screens':screens,'policy':{'roles':policy['roles'],'actions':actions}}
    return ('/* Generated: simulated fixtures and canonical capability reference, never server authority. */\n'+
            'globalThis.MODEVA_ADMIN_DATA = Object.freeze('+json.dumps(payload,ensure_ascii=False,indent=2)+');\n').encode('utf-8')


def validate(model,browser=True):
    ux,policy,uc,ac=sources();actions={a['code']:a for a in policy['actions']}
    schema=read('docs/06-system-design/mongo-data-model.json');collections={c['name']:c for c in schema['collections']}
    require(model['part']=='P07-04' and model['simulation'] is True and model['status']=='Designed-Draft-Proposed','Scope/simulation drift')
    require(model['implementation']=='Not Started' and model['product_test']=='Not Run','No product delivery claim')
    require([s['id'] for s in model['screens']]==EXPECTED,'Reuse10 canonical core Screen IDs')
    require([s['document_id'] for s in model['screens']]==[f'DOC-SPEC-{n}' for n in range(132,142)],'Document ID namespace drift')
    require(model['overview_document']=='DOC-SPEC-131' and model['contract_document']=='DOC-SPEC-142','Overview/contract IDs drift')
    for spec in model['screens']:
        screen=ux[spec['id']]
        require(spec['kind']==screen['kind'] and spec['default_role'] in screen['roles'],'Screen kind/default actor drift')
        require(all(spec[k] for k in ['purpose','layout','fields','actions','collections','scenarios','states','ac','gaps']),'Incomplete Screen Specification')
        require(all(len(row)==5 and all(row) for row in spec['fields']),'Missing field/type/required/rule')
        require(set(spec['collections'])<=collections.keys(),'Invented MongoDB collection')
        require({row[2] for row in spec['actions']}<=set(screen['actions']),'UI action not in Screen capability allocation')
        require(set(spec['states'])<={'loading','empty','error','validation','permission','conflict','pending'},'Unknown state')
        for aid,status,reason in spec['ac']:
            require(aid in ac and status in {'Partial-UI','Deferred-server'} and reason,'Invented AC or product acceptance')
            story,_=ac[aid]
            require(set(story['uc'])&set(screen['uc']) and set(story['fr'])&set(screen['fr']),'AC outside Screen UC/FR')
    require(sum(len(s['ac']) for s in model['screens'])==30 and len({r[0] for s in model['screens'] for r in s['ac']})==18,'Trace count drift')
    f=model['fixtures'];stock=f['skus'];first=stock[0]
    require(len(stock)==5 and len(f['products'])==2,'No inflated catalogue/stock counts')
    require(all((s['q'] is None and s['r'] is None and s['coverage']=='unknown') or (isinstance(s['q'],int) and isinstance(s['r'],int) and s['q']>=s['r']>=0) for s in stock),'Q≥R or explicit unknown required')
    last=f['movements'][-1];require(all(last[k]==first[k] for k in ['q','r','h','incoming']),'Movement book does not reach stock snapshot')
    r=f['receipt'];require(r['evidenceReceivedQty']==9 and r['sampleGoodQty']==8 and r['sampleQuarantineQty']==1 and r['before']=={'q':0,'r':0,'h':0,'incoming':10},'Keep canonical097 simulation explicit')
    c=f['count'];require(c['sampleCountedQty']-c['qAtCount']==-1 and c['qAtCount']+c['movementQ']==first['q'],'Count bridge must align before discrepancy')
    require(f['returnReceipt']['receiveEffect']!=f['returnReceipt']['qualifyEffect'],'Physical receipt and H→Q cannot share effect')
    require(f['staff'][0]['personKey']==f['staff'][1]['personKey'] and len({s['personKey'] for s in f['staff']})==3,'Two owner accounts must not become independent people')
    require(all(actions[a]['grants']['Sales Staff']!='D' for a in f['ordSubset']),'ORD must remain subset Sales capabilities')
    require(all(v=='D' for v in actions['history.direct_edit']['grants'].values()),'No direct audit/stock/money history editing')
    if browser:
        e=read(HIGH+'/qa-evidence.json')
        require(e['result']=='Passed' and len(e['layout'])==100 and len(e['state_render'])==160,'Missing actual browser layout/state evidence')
        require(len(e['role_render'])==120 and len(e['scenario_render'])==2*sum(len(s['scenarios']) for s in model['screens']),'Missing role/scenario rendering')
        for p,digest in e['source_sha256'].items():require(hashlib.sha256((ROOT/p).read_bytes()).hexdigest()==digest,'Stale browser source '+p)
        for shot in e['screenshots']:require(hashlib.sha256((ROOT/shot['path']).read_bytes()).hexdigest()==shot['sha256'],'Stale screenshot '+shot['path'])
    return ux,policy,uc,ac,collections


def outputs(model):
    ux,policy,uc,ac,collections=validate(model);out={ROOT/HIGH/'admin-data.js':frontend(model)};trace=[]
    for spec in model['screens']:
        sid=spec['id'];screen=ux[sid]
        rows=[f'# {sid} — {screen["name"]}','','| Thuộc tính | Giá trị |','|---|---|',f'| Document ID | {spec["document_id"]} |','| Phần / trạng thái | P07-04 / Designed-Draft-Proposed / MÔ PHỎNG học tập |','| Implementation / Product Test | Not Started / Not Run |','',
              '[Tổng quan/cách xem](ADMIN_DATA.md) · [Contract field/action/quyền](ADMIN_DATA_CONTRACT.md) · [Nguồn](admin-data.json)','',
              '## Mục đích / actor','',spec['purpose'],'',
              'Actor canonical: '+', '.join(screen['roles'])+'. Default review: '+spec['default_role']+'. Role picker chỉ trong công cụ thiết kế, không login/grant. Actor ngoài danh sách hoặc C chưa đủ điều kiện bị safe-deny trước render data; từng field/action còn có gate riêng.','',
              '## Thành phần và bố cục','',spec['layout'],'',
              'Workspace có sidebar theo actor, tiêu đề/ngữ cảnh, filter, bảng/phiếu/form và preview/confirmation. Dark navigation dùng màu ink/white của Design System; canvas kem, font Be Vietnam Pro/Lora local. Table scroll được đặt tên/focusable khi hẹp;320/390/768/1024/1440px kiểm body không tràn. Dialog Tab/Shift+Tab/Escape/focus return; controls chính44px theo mục tiêu thiết kế, không full WCAG claim.','',
              '## Fields / validation','']
        rows+=md_table(['Key / field','Nhãn / ý nghĩa','Kiểu / giới hạn','Bắt buộc','Nguồn / quy tắc'],spec['fields'])
        rows+=['','Tên label/actor/source/mốc là fixture. Bounds số nguyên0…1.000.000/maxlength/code formatting chỉ đề xuất UI, không policy normalization/DB/benchmark đã chốt. Dữ liệu input chỉ DOM; không storage/cookie/network, credential hoặc write database. Chưa có API contract để gọi: API/TC Planned.','',
               '## Button Action / Navigation','']
        rows+=md_table(['Điểm tương tác','Hành vi / giới hạn','Capability canonical'],spec['actions'])
        rows+=['','Navigation dự kiến theo register: '+', '.join(screen['next'])+'. Chỉ mở screen/view có sẵn; các đích phần sau vẫn Planned, không fake chạy nghiệp vụ. Tất cả mutation trong prototype là proposal/preview, xác nhận chỉ “đã xem”, chưa nhận/thay đổi dữ liệu thật.','',
               '## Business Rules / Permission / Related Requirements','',
               'FR: '+', '.join(f'[{r}](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{r.lower()})' for r in screen['fr'])+'. UC: '+', '.join(f'[{u}](../../04-requirements-specification/use-cases/{u}.md)' for u in screen['uc'])+'.','',
               'BRL qua đúng UC/Rn∩FR: '+', '.join(f'[{r}](../../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#{r.lower()})' for r in rule_ids(screen,uc))+'. Giữ direct-rule gaps đã biết, không blanket map.','',
               '[Permission Matrix](../../04-requirements-specification/ROLE_PERMISSION_MATRIX.md) là nguồn grant T/W/O/C/D; frontend reference sinh từ access-policy.json và actor/capabilities của ux-model. C chỉ coi đủ trong tình huống authority giả lập rõ nhãn, chưa đóng OQ hoặc cấp quyền. Admin technical không tự nghiệp vụ; Warehouse không approve adjustment/refund, Sales chỉ assigned minimum fields, Guest/Customer không workspace kho/nhân viên.','',
               'Collections/shape có sẵn: '+', '.join(spec['collections'])+'. Xem [Mongo data model](../../06-system-design/mongo-data-model.json) và [contract map](../ADMIN_DATA_CONTRACT.md). Không tạo collection/API/enum mới từ component. `users.authHandle`/token/verifier không xuất ra prototype.','',
               '## Loading / Empty / Error / Validation / Permission / Conflict / Pending','']
        statecopy={
            'loading':'Đọc nguồn trong scope, aria-busy/skeleton; không kết luận empty/đã áp.',
            'empty':'Chỉ khi read đủ scope xác minh rỗng; không thiếu nguồn/unknown thành0.',
            'error':'Chưa đọc được kết quả, giữ ref/ý định cũ, không tự bù/nhập/cấp lại.',
            'validation':'Lỗi inline/aria-describedby/aria-invalid và summary focus/link; không bỏ điều kiện sai im lặng.',
            'permission':'Safe-deny, không render object data/PII ngoài scope, vai trò công cụ không quyền server.',
            'conflict':'Đọc lại/đối chiếu bản nguồn mới; không overwrite hoặc áp từ số đếm/mã cũ.',
            'pending':'Giữ operation/ref để tra, không báo ghi/duyệt/áp/thu phiên đã thành công.'}
        statecopy.update(spec['states']);rows+=md_table(['State','Nội dung / hành vi'],list(statecopy.items()))
        rows+=['','Domain scenarios (forced fixture, không đóng điều kiện thực):',''];rows+=md_table(['Key','Tình huống'],list(spec['scenarios'].items()))
        rows+=['','## Screen ↔ AC cụ thể','',
               'Mỗi dòng giải thích phần giao diện thực hiện được và server dependency. Partial-UI không AC Passed; Deferred-server chưa kết quả chính. Không lấy candidate overlap làm nghiệm thu.','']
        mapped=[]
        for aid,status,reason in spec['ac']:
            story,_=ac[aid];mapped.append([f'[{aid}](../../04-requirements-specification/ACCEPTANCE_CRITERIA.md#{aid.lower()}) / {story["id"]}',status,reason])
            trace.append([sid,aid,story['id'],';'.join(sorted(set(story['fr'])&set(screen['fr']))),status,reason,'Planned','Planned','Not Started','Not Run'])
        rows+=md_table(['AC / US','Coverage','Thể hiện / chưa chứng minh'],mapped)
        rows+=['','## Artifact và kiểm tra','',
               '[Mockup](../../../'+HIGH+'/index.html) · [Wireframe](../../../'+LOW+'/index.html) · [Gallery](../../../'+HIGH+'/README.md). Mở local chọn '+sid+' và vai trò/trạng thái; GitHub hiển thị source và screenshot, không website live. Mỗi fidelity có ảnh390/768/1440; QA kiểm thêm320/1024,6 actor và domain scenarios.','',
               '[Evidence](../../../'+HIGH+'/qa-evidence.json) và [QA script](../../../scripts/admin_data_qa.cjs) có actual browser/source/asset/screenshot hash. Không UI–API–DB, races, authority/authentication server, real-user usability/UAT hoặc full WCAG audit.','',spec['gaps'],'',
               'API P06-05/06 và gate8 vẫn dependency; thiết kế Draft theo steering ưu tiên UI.24 OQ/15 direct-BRL paths thiếu/11 FR/FR-004 refinement/NFR010-011 quantitative Blocked giữ nguyên. Không tự chốt provider/identity/TTL/fees/window/rounding/authority/reviewer/timezone/cut-off. Nguồn admin-data.json, sinh/kiểm bằng admin_data_pipeline.py.','']
        # Screen specs live one level below the two overview documents.
        rows=[r.replace('](ADMIN_DATA','](../ADMIN_DATA').replace('](admin-data.json)','](../admin-data.json)') for r in rows]
        out[ROOT/f'docs/07-ui-ux-design/screens/{sid}.md']='\n'.join(rows).encode('utf-8')
    buf=io.StringIO(newline='');writer=csv.writer(buf,lineterminator='\n');writer.writerow(['Screen','AC','US','FR_intersection','Design_coverage','Rationale_and_server_dependency','API','TC','Implementation','Product_test']);writer.writerows(trace)
    out[ROOT/'docs/07-ui-ux-design/admin-data-trace.csv']=buf.getvalue().encode('utf-8')
    rows=['# MODEVA — Danh mục, kho, nhân viên và phân quyền','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-131 |','| Phần / trạng thái | P07-04 / Designed-Draft-Proposed / MÔ PHỎNG học tập |','| Implementation / Product Test | Not Started / Not Run |','',
          '[Mở mockup](../../'+HIGH+'/index.html) · [Wireframe](../../'+LOW+'/index.html) · [Gallery/cách dùng](../../'+HIGH+'/README.md) · [Contract field/action/quyền](ADMIN_DATA_CONTRACT.md)','',
          '10 core screen có low/high fidelity trong workspace vận hành/kỹ thuật, kế thừa Design System. Cộng P07-02/03:30/44 Screen ID có design,14 màn còn Planned; staff-specific views P07-03 chưa làm vẫn Planned. Không gọi role picker của công cụ là RBAC đã chạy; không app/API/MongoDB/seed/transaction hoặc deploy.','',
          '## Màn hình','']
    rows+=md_table(['Screen / spec','Default review actor','Phạm vi'],[[f'[{s["id"]} — {s["label"]}](screens/{s["id"]}.md)',s['default_role'],s['purpose']] for s in model['screens']])
    rows+=['','## Tình huống để trình bày','',
           '- Kho: Q12/R5/A7/H2/I8; Sales chỉ2 SKU assigned/availability, không rawQ/R/H/I. Unknown SKU lượng giữ null, không0. Lịch sử có nguồn/mốc thực chưa rõ khác mốc ghi.','- Nhận core: expected10 nhưng căn cứ thực9,8đạt/1lỗi; preview Q8/R0/H1/I1 từ before0/0/0/I10. Tra cùng lần không nhập thêm; đợt mới1 có key riêng →viewQ9/H1/I0. Source đã áp là ca đọc giả lập, không nút ghi inventory.','- Trả: ca độc lập2 món; Q12/R5/H2 →nhậnH4, rồi1đạt chuyểnH→Q13/H3; R5 không nhả lần nữa, không tự hoàn tiền. Carrier-only chưa đủ physical receipt.','- Kiểm kê: T0 bookQ10, kiểm9; known movement+2 tớiT1Q12 →projection11/delta−1, không9−12=−3 hoặc épQ về9. Đề nghị/xét/áp vàQ+delta≥R/reviewer/version đều có giới hạn.','- Catalogue:5 tổ hợp thực trong fixture/2 mẫu; Kho proposal-only, Manager master/giá/publishC cần căn cứ, code có lịch sử readonly; duplicate/missingrights/conflict/retire giữ nguồn và nghĩa vụ cũ.','- Identity/grant/audit: Admin technical khác Manager;4 accounts là tập con3 người, owner2 accounts chung personKey không reviewer độc lập. ORD subset Sales; ma trận readonly, grant pending/empty scope không all. Audit Admin chỉsecurity, ManagerC chỉdomain đúng scope, không rawsecret/edit/delete/export.','',
           '## Trace, dữ liệu và kiểm','',
           '[Trace CSV](admin-data-trace.csv):30 Screen–AC links/18 AC duy nhất cho6 operations stories (US-021/030/033/034/035/040),28 Partial-UI +2 Deferred-server. Cộng phần khách có78/120 AC có điểm thiết kế có lý do; không78 AC Passed và không đủ toàn bộ40 stories. [Contract](ADMIN_DATA_CONTRACT.md) ghi scope còn lại thay vì giả hoàn tất.','',
           'Source: [admin-data.json](admin-data.json), frontend admin-data.js sinh từ fixtures +actors/actions của ux-model/access-policy.10 spec DOC-SPEC-132…141, contract DOC-SPEC-142. Field/collection đối chiếu Mongo P06-02; API contracts chưa có giữ Planned, không bịa API ID hoặc kết quả interoperability.','',
           '[Browser evidence](../../'+HIGH+'/qa-evidence.json):100 layout,160 common-state,120 role renders và toàn bộ declared domain scenarios cho2 fidelity.60 normal screenshots/3 viewport +các ảnh trạng thái trong evidence; controls/table/dialog/keyboard/validation/role-field/preview thực được kiểm trên Chrome. Không server authorization, dedup, concurrency/transaction, full WCAG hoặc UAT.','',
           'Ảnh/font/logo reused [credits P07-02](../../designs/mockups/customer-discovery/README.md) và [Design System](../../designs/design-system/ASSET_CREDITS.md), không asset bên ngoài mới. Native source chỉnh sửa/offline; dữ liệu giả, nhập sai cũng không có network/storage/business writes. Dừng P07-04; không tự P07-05 hoặc API.','']
    out[ROOT/'docs/07-ui-ux-design/ADMIN_DATA.md']='\n'.join(rows).encode('utf-8')
    rows=['# MODEVA — Contract thiết kế dữ liệu và quyền','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-142 |','| Phần / trạng thái | P07-04 / Design contract Draft-Proposed / MÔ PHỎNG |','| API / Implementation / Product Test | Planned / Not Started / Not Run |','',
          'Đối chiếu ở mức thiết kế với [Mongo data model](../06-system-design/mongo-data-model.json), [Permission Matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [UX register](SCREEN_REGISTER.md). API P06-05/06 chưa hoàn thành; cột API dưới đây cố ý Planned, chưa kiểm endpoint/DTO/authz thật. Không lấy collection hoặc capability code làm API ID.','',
          '## Field / collection / action / scope','']
    rows+=md_table(['Screen','Collection/shape gốc','Capabilities gốc','API'],[[s['id'],', '.join(s['collections']),', '.join(ux[s['id']]['actions']),'Planned'] for s in model['screens']])
    rows+=['','Các field trong spec khớp đường dẫn thiết kế: inventory.q/r/h/incoming/coverage; stockDocuments.sourceReceiptKey/physicalReceiptRef/lines.* với StockDocLine.expectedQty/receivedQty/goodQty/quarantineQty/countedQty/qAtCount/comparisonVersion/deltaQ; products.media/sizeGuide; skus.code/currentPriceVnd/state; users.state/personKey/identityEvidenceRef/grants/authVersion; auditLogs.action/result/changes/correlationRef. A được suyQ−R, không collection/fieldA riêng.','',
           'Label hiển thị account/giờT0-T1/nguồn ảnh/UIdraft là metadata prototype, không tự thêm schema field hoặc collection. Chuẩn identity/unique/qty/permissions cần contract và gate trước code. Guest là context, không RoleGrant trong users;5 role authenticated, editor staff chỉ4 staff roles. Không authHandle/token/verifier trong generated frontend.','',
           'Unknown-SKU chỉ giữ bản nháp/căn cứ cách ly vật lý, chưa ánh xạ thành StockDocLine.skuId bắt buộc hoặc ghi inventory. Cần resolve identity và contract trước chuyển dữ liệu thành dòng SKU; không đặt fake ID/gán gần giống để qua schema.','',
           '## Role/action reference và phần chờ','']
    codes=sorted({a for sid in EXPECTED for a in ux[sid]['actions']}|{'history.direct_edit'})
    bycode={a['code']:a for a in policy['actions']}
    rows+=md_table(['Action']+policy['roles'],[[code]+[bycode[code]['grants'][r] for r in policy['roles']] for code in codes])
    rows+=['','T technical scope, W work scope, O own scope, C condition, D deny. Actor list của screen còn giới hạn thêm; không cứ matrix cóC là Admin được vào workflow nghiệp vụ. C đủ trong scenario chỉ là Given mô phỏng; production còn OQ-006/010/011/017 và server check. Frontend uses allowlist/projection giả lập không security guarantee; dữ liệu JS public vì toànSIM, không triển khai guard này cho dữ liệu thật.','',
           '## Giữ phạm vi core và phần chuyển tiếp','']
    rows+=md_table(['Nội dung prompt gốc','Xử lý trong core'],[
        ['Danh mục/mẫu/SKU/ảnh/size guide','SCR-038 có draft/preview theo quyền; full media/collection management FR-033 vẫn hoãn.'],
        ['Kho/nhập/kiểm kê/điều chỉnh/lịch sử','SCR-025…030 đã thiết kế, request/approve/apply có điều kiện. Automatic low-stock alert FR-036 vẫn hoãn, không đặt ngưỡng bịa.'],
        ['Nhà cung cấp/PO','FR-035 full module hoãn. Core chỉ chứng từ giấy/ref/lần nhận; không supplier master, giá/contact hoặc mua hàng đầy đủ.'],
        ['Khách hàng','Own profile SCR-010 đã có P07-02; profile.confirm_link/assigned intake SCR-019 thuộc workflow P07-05 còn Planned. Không tạo CRUD toàn khách hoặc auto-merge bằng contact.'],
        ['Nhân viên/tập quyền/audit','SCR-039…041 đúng canonical roles.4 accounts mẫu/3 người không thêm headcount; ORD không role thứ7.'],
        ['Xét trả/tiền/báo cáo','SCR-031…037 và vận hành đơn/POS còn Planned ở phần phù hợp; không nhân quyền Kho thành refund approver hoặc biến Admin thành Manager.']])
    rows+=['','24 OQ và RTM direct-rule gaps/NFR quantitative Blocked giữ nguyên. Không sign-off/gate8 hoặc production conformance. [Tổng quan](ADMIN_DATA.md) · [nguồn](admin-data.json).','']
    out[ROOT/'docs/07-ui-ux-design/ADMIN_DATA_CONTRACT.md']='\n'.join(rows).encode('utf-8')
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--write-data',action='store_true');a=p.parse_args();model=read(SOURCE)
    if a.write_data:
        validate(model,browser=False);path=ROOT/HIGH/'admin-data.js';path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(frontend(model));print('Wrote simulated admin data/canonical role reference only; browser/spec review not claimed.');return
    out=outputs(model)
    for path,content in out.items():
        if a.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content,'Stale admin design view '+str(path))
    print(f'Passed10 Screen Specifications/30 partial AC links/18 AC/role-field-schema contract/{len(out)} generated views. API/auth/DB/product/UAT Not Run.')


if __name__=='__main__':main()
