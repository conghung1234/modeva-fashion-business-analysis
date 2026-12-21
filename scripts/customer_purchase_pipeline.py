"""P07-03 source-checked design views and partial AC presentation trace; never an application."""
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
SOURCE='docs/07-ui-ux-design/customer-purchase.json'
HIGH='designs/mockups/customer-purchase'
LOW='designs/wireframes/customer-purchase'
EXPECTED=[f'SCR-{i:03}' for i in [4,5,6,7,11,12,13,14,15,16,17,42,43,44]]


def frontend(model):
    payload={'fixtures':model['fixtures'],'screens':[{k:s[k] for k in ['id','label','kind','scenarios']} for s in model['screens']]}
    return ('/* Generated from customer-purchase.json. Simulated fixtures, no server authority. */\n'+
            'globalThis.MODEVA_PURCHASE = Object.freeze('+json.dumps(payload,ensure_ascii=False,indent=2)+');\n').encode('utf-8')


def validate(model, browser=True):
    ux={s['id']:s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']}
    uc={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories']
    ac={c['id']:(s,c) for s in stories for c in s['criteria']}
    require(model['part']=='P07-03' and model['simulation'] is True and model['status']=='Designed-Draft-Proposed','Scope/simulation status drift')
    require(model['implementation']=='Not Started' and model['product_test']=='Not Run','No premature product claim')
    require([s['id'] for s in model['screens']]==EXPECTED,'Reuse14 canonical customer/shared Screen IDs')
    require([s['document_id'] for s in model['screens']]==[f'DOC-SPEC-{i}' for i in range(116,130)],'Document IDs must be unique and ordered')
    require(model['overview_document']=='DOC-SPEC-115' and model['coverage_document']=='DOC-SPEC-130','Document namespace drift')
    fixture=model['fixtures'];products={p['id']:p for p in fixture['products']}
    require(len(products)==2 and len(fixture['orders'])==3,'Design fixture scope drift')
    require(all(str(p['unit']).isdigit() and int(p['unit'])>0 for p in products.values()),'Integer VNĐ required')
    for o in fixture['orders']:
        require(o['product'] in products and int(o['unit'])*o['quantity']+int(o['shipping'])==int(o['total']),'Order snapshot arithmetic')
        require(o['occurred'] is None and o['recorded'] and o['source'],'Unknown actual timestamps must remain unknown')
    require(int(fixture['orders'][0]['captured'])-int(fixture['case']['refunded'])-int(fixture['case']['refund_pending'])==350000,'Pending refund cap must remain reserved')
    for spec in model['screens']:
        s=ux[spec['id']]
        require(s['kind']==spec['kind'],'Screen kind drift')
        require(all(spec[k] for k in ['purpose','components','layout','fields','actions','states','ac','gaps']),'Missing Screen Specification section')
        require(all(len(row)==5 and all(row) for row in spec['fields']),'Missing field/type/required/validation')
        require(len({row[0] for row in spec['ac']})==len(spec['ac']),'Duplicate Screen AC')
        for aid,status,reason in spec['ac']:
            require(aid in ac and status in {'Partial-UI','Deferred-server'} and reason,'No invented AC or acceptance result')
            story,_=ac[aid]
            require(set(story['uc'])&set(s['uc']) and set(story['fr'])&set(s['fr']),'AC outside canonical Screen UC/FR')
        require(set(spec['states'])<={'loading','empty','error','validation','permission','conflict','pending'},'Invalid state')
    current=read('docs/07-ui-ux-design/customer-discovery.json')['screens']
    all_ac={r[0] for s in current+model['screens'] for r in s['ac']}
    require(all_ac=={f'AC-{i:03}' for i in range(1,61)},'All60 customer AC need an explicit design coverage/limitation row')
    if browser:
        evidence=read(HIGH+'/qa-evidence.json')
        require(evidence['result']=='Passed' and len(evidence['layout'])==140 and len(evidence['state_render'])==224,'Missing real browser design evidence')
        require(len(evidence['scenario_render'])==sum(len(s['scenarios']) for s in model['screens'])*2,'Missing declared scenario render evidence')
        for file,digest in evidence['source_sha256'].items():require(hashlib.sha256((ROOT/file).read_bytes()).hexdigest()==digest,'Stale browser source '+file)
        for shot in evidence['screenshots']:require(hashlib.sha256((ROOT/shot['path']).read_bytes()).hexdigest()==shot['sha256'],'Stale screenshot evidence '+shot['path'])
    return ux,uc,ac,stories


def states(spec):
    result={
        'loading':'Đọc nguồn, có aria-busy/skeleton; không lộ payload chưa có quyền hoặc kết luận rỗng.',
        'empty':'Chỉ sau read đủ nguồn. Thiếu proof/object không dùng empty để tiết lộ tồn tại; request unknown không thay bằng0.',
        'error':'Không đọc được kết quả, giữ ý định/tham chiếu gốc. Có đường xem lại mẫu, không retry mutation tự động.',
        'validation':'Lỗi inline/aria-describedby/aria-invalid và summary focus/link field; input an toàn giữ trong trang.',
        'permission':'Thông điệp chung không xác nhận đối tượng tồn tại; không PII. Xác thực lại hoặc về public.',
        'conflict':'Nội dung/tổng/version đã đổi: đọc lại/so sánh/đồng ý bản mới, không silent overwrite hoặc consent cũ.',
        'pending':'Chưa rõ kết quả: tra cùng ref, không báo thành công hoặc tạo tác động mới.'
    }
    result.update(spec['states']);return result


def outputs(model):
    ux,uc,ac,stories=validate(model)
    out={ROOT/HIGH/'purchase-data.js':frontend(model)};trace=[]
    for spec in model['screens']:
        sid=spec['id'];s=ux[sid]
        rows=[f'# {sid} — {s["name"]}','','| Thuộc tính | Giá trị |','|---|---|',f'| Document ID | {spec["document_id"]} |','| Phần / trạng thái | P07-03 / Designed-Draft-Proposed / MÔ PHỎNG học tập |',f'| Loại / view | {s["kind"]} / phía khách; staff-specific fields nếu có vẫn Planned |','| Implementation / Product Test | Not Started / Not Run |','',
              '[Tổng quan/cách xem](../CUSTOMER_PURCHASE.md) · [Customer function coverage](../CUSTOMER_FUNCTION_COVERAGE.md) · [Nguồn](../customer-purchase.json) · [Screen Register](../SCREEN_REGISTER.md#'+sid.lower()+')','',
              '## Mục đích và actor','',spec['purpose'],'',
              'Actor canonical: '+', '.join(s['roles'])+'. Phần P07-03 chỉ view Customer/Guest và shared recovery theo ngữ cảnh; Guest cần proof/policy phù hợp, history SCR-011 chỉ Customer. Với SCR-015/016/017 có actor staff trong register, các DTO/action/field vận hành chưa thiết kế ở lượt này; không hợp quyền staff vào khách. SCR-042 shared6 roles chỉ safe recovery, SCR-044 current-session không Guest.','',
              '## Thành phần, dữ liệu và responsive','',spec['components'],'',spec['layout'],'',
              '320/390 mobile gutter16;768 tablet gutter24;1024/1440 desktop gutter48, max content1320. Token/font/logo MODEVA kế thừa P07-01. Ảnh AI riêng P07-02 chỉ minh họa. Product/price/order/case/policy/time/source là fixture Simulated, không hồ sơ khách thật hoặc database.','',
              '## Trường dữ liệu và validation','']
        rows+=md_table(['Key','Nhãn / mục đích','Kiểu','Bắt buộc','Validation / giới hạn'],spec['fields'])
        rows+=['','Field bounds/normalization trong prototype là đề xuất UI cho fixture, cần contract/policy trước production. Không client role/verified/eligible/approve/paid làm authority. DOM input không vào URL, log, storage hoặc network; reload đặt lại fixture. File evidence chỉ kiểm metadata, không đọc nội dung/render/upload.','',
               '## Button Action và Navigation','']
        rows+=md_table(['Tương tác','Hành vi / tác động','Đích đề xuất'],spec['actions'])
        rows+=['','Navigation nghiệp vụ canonical: '+', '.join(s['next'])+'. Prototype link nội bộ chỉ chuyển view; không là chạy action server. Click xem fixture đã biết không đồng nghĩa tạo order/case hoặc session. Các màn vận hành còn Planned.','',
               '## Business Rules, permission và yêu cầu liên quan','',
               'FR: '+', '.join(f'[{r}](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{r.lower()})' for r in s['fr'])+'. UC: '+', '.join(f'[{r}](../../04-requirements-specification/use-cases/{r}.md)' for r in s['uc'])+'.','',
               'BRL theo đúng UC/Rn∩FR: '+', '.join(f'[{r}](../../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#{r.lower()})' for r in rule_ids(s,uc))+'. Không lấp gap rule bằng join mọi BRL của UC.','',
               'Actions: '+', '.join(f'[{a}](../../04-requirements-specification/ROLE_PERMISSION_MATRIX.md#action-{a.replace(".","-")})' for a in s['actions'])+'. Server phải kiểm role/action/object/field/version/policy/proof; UI hide/disable hoặc allowlist fixture không là security boundary. Admin technical không business approval; request không approve/execute.','',
               'Giỏ/query không reserve/quota; Q gồm R, A=Q−R và H/I ngoàiQ. Giá/tổng/mã/phí/snapshot/consent cần tái kiểm đồng thời lúc chốt; source/posting/ACK tách. COD Delivered≠thu≠settled. Unknown giữ tham chiếu/P, không auto-retry thu/hoàn hoặc hồi đơn/SKU. Đây là contract bàn giao, không các guarantee đã được kiểm trong prototype.','',
               '## Error Message / Loading / Empty / Permission và ngoại lệ','']
        rows+=md_table(['State','Nội dung / hành vi'],list(states(spec).items()))
        if spec['scenarios']:
            rows+=['','Tình huống domain xem bằng bộ chọn riêng (ngoài normal/loading/empty/error/validation/permission/conflict/pending):','']
            rows+=md_table(['Key','Tình huống'],list(spec['scenarios'].items()))
        rows+=['','Các state/scenario là forced fixture của công cụ review. Lỗi nguồn không empty/hết hàng; unknown không thất bại chắc chắn. Dialog loading/error/permission có thể ở safe shell trước mở; normal dùng native dialog, nền inert/Tab trap/Shift+Tab/Escape/focus return. Không toast success từ submit demo.','',
               '## Screen ↔ AC có căn cứ','',
               'Partial-UI chỉ thể hiện presentation/interaction cục bộ; Deferred-server là kết quả chính chưa có. Mọi Product Test Not Run, API/TC Planned. Không gọi một AC Passed từ screen render hoặc candidate overlap.','']
        t=[]
        for aid,status,reason in spec['ac']:
            story,_=ac[aid];fr=sorted(set(story['fr'])&set(s['fr']))
            t.append([f'[{aid}](../../04-requirements-specification/ACCEPTANCE_CRITERIA.md#{aid.lower()}) / {story["id"]}',status,reason])
            trace.append([sid,aid,story['id'],';'.join(fr),status,reason,'Planned','Planned','Not Started','Not Run'])
        rows+=md_table(['AC / US','Coverage','Thể hiện / chưa chứng minh'],t)
        rows+=['','## Artifact / bằng chứng / dependency','',
               '[Mockup HTML](../../../'+HIGH+'/index.html) · [Wireframe HTML](../../../'+LOW+'/index.html). Mở local và chọn '+sid+'. GitHub chỉ hiển thị source, xem screenshot trong [gallery](../../../'+HIGH+'/README.md). Mỗi fidelity có3 viewport screenshot390/768/1440; QA thực thêm320/1024 và mọi common state/scenario.','',
               '[Browser evidence](../../../'+HIGH+'/qa-evidence.json) có source/screenshot hashes và danh sách case thực chạy; [QA script](../../../scripts/customer_purchase_qa.cjs). Không security/DB/transaction/race/usability/UAT/full WCAG audit.','',spec['gaps'],'',
               'P06-05/06 API contracts còn Planned, gate8 chưa chạy; UI Draft theo steering ưu tiên thiết kế.24 OQ và RTM direct-rule gaps/NFR Blocked giữ nguyên, không tự chốt identity/proof/OTP/TTL/fees/window/rounding/authority/reviewer/timezone/cut-off. Nguồn '+SOURCE+'; sinh/kiểm bằng customer_purchase_pipeline.py.','']
        out[ROOT/f'docs/07-ui-ux-design/screens/{sid}.md']='\n'.join(rows).encode('utf-8')
    buffer=io.StringIO(newline='');writer=csv.writer(buffer,lineterminator='\n');writer.writerow(['Screen','AC','US','FR_intersection','Design_coverage','Rationale_and_server_dependency','API','TC','Implementation','Product_test']);writer.writerows(trace)
    out[ROOT/'docs/07-ui-ux-design/customer-purchase-trace.csv']=buffer.getvalue().encode('utf-8')
    rows=['# MODEVA — Mua hàng, thanh toán mock và quản lý đơn','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-115 |','| Phần / trạng thái | P07-03 / Designed-Draft-Proposed / MÔ PHỎNG học tập |','| Implementation / Product Test | Not Started / Not Run |','',
          '[Mở mockup HTML](../../'+HIGH+'/index.html) · [Wireframe](../../'+LOW+'/index.html) · [Screenshot/cách xem](../../'+HIGH+'/README.md) · [Customer function coverage](CUSTOMER_FUNCTION_COVERAGE.md)','',
          '14 màn phía khách/shared hoàn thiện thiết kế cùng6 màn P07-02:20/44 Screen ID có low/high fidelity,24 màn vận hành còn Planned. Với SCR-015/016/017 chỉ customer view được thiết kế, staff views còn Planned. Không tạo ID theo viewport/modal. Stack/app/API/MongoDB chưa được dựng; đây là prototype HTML chỉnh sửa/offline, không bán hàng hoặc giao dịch thật.','',
          '## Các màn P07-03','']
    rows+=md_table(['Screen / spec','Loại','Phạm vi'],[[f'[{s["id"]} — {s["label"]}](screens/{s["id"]}.md)',s['kind'],'Customer/Guest hoặc shared recovery; Designed-Draft'] for s in model['screens']])
    unique=len({r[1] for r in trace});deferred=sum(r[4]=='Deferred-server' for r in trace)
    rows+=['','## Luồng và ngoại lệ','',
           '- Giỏ → checkout → MOCK/tra kết quả: quantity đích, bỏ dòng, một mã, price/min/cap, phí chưa biết, SKU hết/quota đổi, consent reset khi thông tin/tổng đổi. Chỉ draft/preview, không order/R/quota/payment write.','- Thanh toán: NotStarted/Pending/Unknown, nguồn failed/verified, return-success chưa đủ, late capture sau hủy, source rõ nhưng posting chưa rõ. Tra giữ cùng intent, không tự thu lại/hoàn/hồi SKU.','- Own order: lọc/phân trang/search trong tập own, snapshot cũ không theo catalogue/profile mới, timeline nguồn/mốc thực/mốc ghi riêng. COD350k Delivered vẫn chưa xác nhận thu hoặc shop settled.','- Hủy/trả/hoàn/phản ánh: request-only, không thành Cancelled/nhận thực/đủ bán/đã hoàn; ảnh/carrier chưa thay kiểm nhận. Refund fixture450k−0−100k=350k còn xét, pending giữ riêng. Claim chưa nhận giữ cùng nguồn carrier, chưa tự bác khách hoặc sửa tiền.','- Shared: logout current-session concept không giả server revoke; permission recovery không lộ đối tượng; chính sách/giới thiệu/liên hệ công bố mô phỏng, không hotline/fee/window/SLA bịa.','',
           '## Fixture và nguồn','',
           'Cart riêng: sơ mi459k +thun249k =708k; phí25k →733k. Mã mẫu15% cap50k/min300k →683k gồm phí. Chọn nhận tại shop phí0 chỉ trong fixture, không chính sách thực. Price-changed sơ mi479k; fees unknown không0. Các số nguyên dùng BigInt, không float money/rounding tự chọn.','',
           '3 order snapshots khác cart hiện hành: A450k (unit425k +phí25k, Delivered/nguồn MOCK450k); B274k (thun249k +phí25k, Pending/COD chưa thu); COD350k (unit325k lịch sử +phí25k, Delivered/thu chưa rõ). Giá lịch sử cố ý khác catalogue; không trộn các ca để suy doanh thu/seed. Return case A chờ kiểm nhận, pending refund100k. Mốc thực chưa biết giữ null, giờ ghi minh họa không thay giờ giao.','',
           'Asset AI/font/logo kế thừa [P07-02 credits](../../designs/mockups/customer-discovery/README.md) và [Design System](../../designs/design-system/ASSET_CREDITS.md); không asset bên ngoài mới. Input thông tin giả ở DOM; link chỉ mang Screen/scenario/order fixture, không credential/PII/giá để tin. Navigation nội bộ giữ cart draft trong cùng trang; reload/đổi fidelity đặt lại fixture, không cam kết persistence.','',
           '## Trace và kiểm tra','',
           f'[Exact presentation trace](customer-purchase-trace.csv):{len(trace)} Screen–AC links/{unique} AC duy nhất, {len(trace)-deferred} Partial-UI +{deferred} Deferred-server. Cộng P07-02 có60/60 customer AC của20 stories với lý do/giới hạn; đây là coverage thiết kế, không60 AC Passed, không xóa downstream Planned trong RTM.','',
           '[Chrome evidence](../../'+HIGH+'/qa-evidence.json):140 layout (2 fidelity×14×5 widths),224 common state render (2×14×8), toàn bộ declared domain scenarios cho2 fidelity;84 normal screenshot ở390/768/1440 +các trạng thái có trong evidence. Source/asset/screenshot hashes chống stale; checks hành vi thực nằm trong QA script. Không full WCAG/screen-reader/real-user UX/UAT hoặc test server authz/idempotency/race.','',
           'Đối chiếu [Customer function coverage](CUSTOMER_FUNCTION_COVERAGE.md): auth/logout/profile/discovery/policy/cart/checkout/payment/order/hủy/trả/hoàn/claim core đã có điểm thiết kế; wishlist/media/full exchange/review/stacking và các phần full-scope vẫn hoãn, không vẽ nút giả. API P06-05/06 cần trước gate8/code; không tự P07-04.','']
    out[ROOT/'docs/07-ui-ux-design/CUSTOMER_PURCHASE.md']='\n'.join(rows).encode('utf-8')
    previous=read('docs/07-ui-ux-design/customer-discovery.json')['screens'];all_specs=previous+model['screens']
    rows=['# MODEVA — Đối chiếu chức năng khách hàng với thiết kế','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-130 |','| Phần / trạng thái | P07-03 / Design coverage Draft-Proposed / MÔ PHỎNG |','| Implementation / Product Test | Not Started / Not Run |','',
          'Đối chiếu chức năng core phía khách dự kiến Phase9 theo20 customer stories/AC hiện hành, không tuyên bố Phase9 đã thực hiện. Dùng Screen ID P07-01 và partial AC trace P07-02/03. Một story có nhiều điểm chạm, một screen có nhiều story; không cộng screen thành số feature.','',
          '## Core phía khách / không thiếu điểm thiết kế','']
    coverage=[]
    for story in stories[:20]:
        ids=sorted({s['id'] for s in all_specs if any(ac[row[0]][0]['id']==story['id'] for row in s['ac'])})
        require(ids,'Customer story has no exact design allocation: '+story['id'])
        coverage.append([f'[{story["id"]} — {story["title"]}](../04-requirements-specification/user-stories/{story["id"]}.md)',', '.join(story['fr']),', '.join(f'[{sid}](screens/{sid}.md)' for sid in ids),'Partial design / API-TC Planned / Not Started / Not Run'])
    rows+=md_table(['Chức năng / US','FR','Screen thiết kế','Trạng thái'],coverage)
    rows+=['','SCR-042 bổ sung recovery và SCR-044 logout; SCR-043 có mua/giao/trả/thanh toán/giới thiệu/liên hệ, không tạo6 route hoặc6 features mới. SCR-015/016/017 staff-specific DTO/action views còn Planned ở lượt vận hành. Public actor khác quyền ghi; Guest proof không được thay bằng biết số điện thoại/Order ID.','',
           '## Phần prompt gốc còn hoãn theo core đã chọn','']
    rows+=md_table(['Nhóm','Theo dõi minh bạch'],[
        ['Wishlist FR-034','Planned/Deferred, không icon tim giả hoạt động.'],
        ['Bộ sưu tập/media đầy đủ FR-033','Public category/ảnh minh họa có ở core; media manager/collection workflows hoãn.'],
        ['Đánh giá/review FR-038','Planned/Deferred, không review/số sao giả hoặc màn gửi đánh giá giả thành công.'],
        ['Đổi hàng đầy đủ FR-021','Core chỉ ghi mong muốn đổi; không giữ SKU mới/tính bù/đổi giá/transaction đổi.'],
        ['Stacking FR-041 / notification FR-039','Full stacking hoãn; một mã core. Notification conditional, chưa gửi email/SMS/OTP hoặc chat.'],
        ['Guest proof/auth/password/address API','Concept Draft; cần policy/provider/contract và gate8, không chọn OTP/TTL/chuẩn hành chính bằng UI.']])
    rows+=['','[Customer purchase overview](CUSTOMER_PURCHASE.md) · [P07-02 discovery/account](CUSTOMER_DISCOVERY.md) · [RTM](../04-requirements-specification/RTM.md). Giữ nguyên80 requirements/27 UC/40 US/120 AC/38 BRL/24 OQ; bản này không thay RTM baseline hoặc đóng gap direct BRL.','']
    out[ROOT/'docs/07-ui-ux-design/CUSTOMER_FUNCTION_COVERAGE.md']='\n'.join(rows).encode('utf-8')
    overview=ROOT/'docs/07-ui-ux-design/CUSTOMER_PURCHASE.md'
    out[overview]+=('\n## Cập nhật sau P07-04\n\n'+
        'Số lượng20 màn/24 Planned ở trên là snapshot phạm vi P07-03. '+
        '[P07-04](ADMIN_DATA.md) đã thêm10 màn catalogue/kho/identity/grant/audit: hiện30/44 Screen ID có low/high design,14 màn còn Planned; '+
        'staff-specific views SCR-015/016/017 vẫn cần phần vận hành. API/TC/implementation/Product Test không được nâng trạng thái bởi bản mẫu mới.\n').encode('utf-8')
    from admin_operations_pipeline import staff_section
    for sid in ['SCR-015','SCR-016','SCR-017']:
        path=ROOT/f'docs/07-ui-ux-design/screens/{sid}.md'
        out[path]=out[path].replace(b'staff-specific fields',b'P07-03 snapshot: staff-specific fields')+staff_section(sid)
    out[overview]+=('\n## Cập nhật P07-05\n\n[Operations](ADMIN_OPERATIONS.md) hoàn tất14 screen IDs còn lại và3 staff views trong cùng spec. Tổng44/44 low/high Designed-Draft. Xem [UI Review](UI_REVIEW.md) để đọc trace120 AC có lý do thiết kế; không nghiệm thu sản phẩm.\n').encode('utf-8')
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--write-data',action='store_true');a=p.parse_args();model=read(SOURCE)
    if a.write_data:
        validate(model,browser=False);path=ROOT/HIGH/'purchase-data.js';path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(frontend(model));print('Wrote simulated frontend fixtures only; browser/spec review not yet claimed.');return
    out=outputs(model)
    for path,content in out.items():
        if a.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content,'Stale purchase design view '+str(path))
    print(f'Passed14 Screen Specifications/{sum(len(s["ac"]) for s in model["screens"])} partial links/20 customer-story allocations/{len(out)} generated views; product/API/DB/auth/UAT Not Run.')


if __name__=='__main__':main()
