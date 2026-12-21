"""P07-02 design specifications and exact, partial AC presentation trace. No app writes."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path

from interaction_pipeline import read, require
from ux_foundation_pipeline import rule_ids

ROOT = Path(__file__).resolve().parents[1]
SOURCE = 'docs/07-ui-ux-design/customer-discovery.json'
EXPECTED = ['SCR-001', 'SCR-002', 'SCR-003', 'SCR-008', 'SCR-009', 'SCR-010']
HIGH = 'designs/mockups/customer-discovery'
LOW = 'designs/wireframes/customer-discovery'


def validate(model):
    ux = {s['id']: s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']}
    uc = {u['id']: u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    stories = read('docs/04-requirements-specification/web-core-stories.json')['stories']
    ac = {c['id']: (s, c) for s in stories for c in s['criteria']}
    require(model['part'] == 'P07-02' and model['simulation'] is True, 'Scope/simulation drift')
    require(model['status'] == 'Designed-Draft-Proposed' and model['implementation'] == 'Not Started' and model['product_test'] == 'Not Run', 'No product delivery claim')
    require([s['id'] for s in model['screens']] == EXPECTED, 'Reuse only six allocated core Screens')
    require([s['document_id'] for s in model['screens']] == [f'DOC-SPEC-{n}' for n in range(109,115)], 'Document ID drift')
    for spec in model['screens']:
        s = ux[spec['id']]
        require(all(spec[k] for k in ['purpose','layout','components','fields','validation','actions','states','ac','gaps']), 'Incomplete specification')
        require(all(len(row) == 4 and all(row) for row in spec['fields']), 'Incomplete field specification')
        require(len({r[0] for r in spec['ac']}) == len(spec['ac']), 'Duplicate AC row')
        for aid, status, reason in spec['ac']:
            require(aid in ac and status in {'Partial-UI','Deferred-server'} and reason, 'No fabricated AC or acceptance result')
            story, criterion = ac[aid]
            require(set(story['uc']) & set(s['uc']) and set(story['fr']) & set(s['fr']), 'AC outside Screen UC/FR')
        require(set(spec['states']) <= {'loading','empty','error','validation','permission','conflict','pending'}, 'Unknown state')
    require(sum(len(s['ac']) for s in model['screens']) == 21 and len({r[0] for s in model['screens'] for r in s['ac']}) == 18, 'Trace scope drift')
    for folder in [HIGH,LOW]:require((ROOT/folder/'index.html').is_file(),'Missing editable view')
    evidence = read(HIGH+'/qa-evidence.json')
    require(evidence['result'] == 'Passed' and len(evidence['layout']) == 60 and len(evidence['state_render']) == 96, 'Missing actual browser evidence')
    for p,digest in evidence['source_sha256'].items():require(hashlib.sha256((ROOT/p).read_bytes()).hexdigest() == digest, 'Stale browser source: '+p)
    for shot in evidence['screenshots']:require(hashlib.sha256((ROOT/shot['path']).read_bytes()).hexdigest() == shot['sha256'], 'Stale browser screenshot')
    return ux, uc, ac


def md_table(headers, rows):
    return ['| '+' | '.join(headers)+' |','|'+'---|'*len(headers)]+['| '+' | '.join(str(c).replace('|','/').replace('\n',' ') for c in row)+' |' for row in rows]


def outputs(model):
    ux, uc, ac = validate(model)
    out = {}
    all_rows = []
    for spec in model['screens']:
        sid=spec['id'];s=ux[sid]
        rows=[f'# {sid} — {s["name"]}','','| Thuộc tính | Giá trị |','|---|---|',f'| Document ID | {spec["document_id"]} |','| Phần / trạng thái | P07-02 / Designed-Draft-Proposed / MÔ PHỎNG học tập |','| Implementation / Product Test | Not Started / Not Run |','',
              '[Tổng quan và cách xem](../CUSTOMER_DISCOVERY.md) · [Nguồn đặc tả](../customer-discovery.json) · [Register](../SCREEN_REGISTER.md#'+sid.lower()+')','',
              '## Mục đích và actor','',spec['purpose'],'','Actor: '+', '.join(s['roles'])+'. Public không đồng nghĩa được ghi; quyền theo action/own object ở server. Thanh công cụ xem thiết kế được phép mở fixture để review, không tạo phiên hoặc vượt guard sản phẩm.','',
              '## Thành phần và bố cục responsive','',spec['components'],'',spec['layout'],'',
              '320/390px: gutter16, 768px: gutter24, 1024/1440px: gutter48; nội dung tối đa1320. Dùng token MODEVA, Be Vietnam Pro/Lora tự host; giá dùng font UI hỗ trợ ₫. Label luôn hiển thị, input/hint/error liên kết, primary controls tối thiểu44px theo mục tiêu thiết kế.','',
              '## Trường dữ liệu','']
        rows+=md_table(['Trường','Kiểu / định dạng','Bắt buộc','Nguồn / validation'],spec['fields'])
        rows+=['','Nguồn dữ liệu hiển thị: fixture trong prototype.js; người dùng/sản phẩm/giá/size/ý định đều giả lập. Form chỉ giữ input trong DOM của trang, reload bỏ bản nháp; không local/session storage, cookie, API hoặc MongoDB. Không nhập credential/PII thật.','',
               '## Validation và lỗi','',spec['validation'],'',
               'Form sai: summary có focus + link tới field, lỗi inline và aria-describedby/aria-invalid; giữ input an toàn. Read lỗi: “Chưa thể tải nội dung”, không báo hết hàng hoặc xác nhận thành công. Không credential trong URL/log/evidence.','',
               '## Button Action và Navigation','']
        rows+=md_table(['Điểm tương tác','Hành vi bản mẫu / handoff'],spec['actions'])
        rows+=['','Navigation nghiệp vụ dự kiến theo [register](../SCREEN_REGISTER.md#'+sid.lower()+'): '+', '.join(s['next'])+'. Chỉ các màn P07-02 đã có view; màn phần sau là handoff Planned, không được gọi là chức năng chạy.','',
               '## Business Rules và Permission','',
               'Related Requirements: '+', '.join(f'[{f}](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{f.lower()})' for f in s['fr'])+'. UC: '+', '.join(f'[{u}](../../04-requirements-specification/use-cases/{u}.md)' for u in s['uc'])+'.','',
               'BRL có căn cứ UC/Rn +FR giao đúng: '+', '.join(f'[{r}](../../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md#{r.lower()})' for r in rule_ids(s,uc))+'. Không suy tất cả BRL của UC đều kiểm màn này.','',
               'Capability: '+', '.join(f'[{a}](../../04-requirements-specification/ROLE_PERMISSION_MATRIX.md#action-{a.replace(".","-")})' for a in s['actions'])+'. Own/public/field/version/policy phải kiểm ở server; UI disable/hide không là authority. Admin kỹ thuật không tự business approval, không role switch trong UX khách.','',
               '## Loading / Empty / Error / Validation / Permission / Conflict / Pending','']
        statecopy={
            'loading':'Đang tải nội dung có aria-busy; không render card hoặc PII chưa đọc và không kết luận rỗng.',
            'empty':'Chỉ sau read thành công xác minh tập rỗng; khác form chưa nhập hoặc nguồn lỗi.',
            'error':'Chưa thể tải nội dung; đường xem lại dữ liệu mẫu chỉ là reset trạng thái mô phỏng, không retry ghi.',
            'validation':'Lỗi nhập liệu hiện cạnh field có liên kết; không tự sửa yêu cầu hoặc bỏ tiêu chí sai.',
            'permission':'Không đủ quyền/phiên: chỉ thông điệp chung, không payload PII hoặc nội dung nội bộ.',
            'conflict':'Nội dung đã đổi; yêu cầu đọc bản hiện hành. Không silent overwrite hoặc báo thành công.',
            'pending':'Chưa rõ kết quả. Không tự tạo tác động mới. Với public read-only: đây là trạng thái chờ nguồn, không có mutation/ý định thực.'
        }
        statecopy.update(spec['states'])
        rows+=md_table(['State','Đặc tả'],list(statecopy.items()))
        rows+=['','Chọn state bằng thanh review đầu trang. Đây là view cưỡng bức để đánh giá giao diện, không phải lỗi mạng/quyền thực đã được gây ra. Chế độ normal/validation/empty ở form chỉ đổi fixture, không xác nhận tài khoản hoặc dữ liệu server.','',
               '## Screen ↔ AC chính xác và giới hạn bằng chứng','',
               'Mỗi dòng dưới là liên kết có lý do trình bày cụ thể, **không** là AC Passed. Partial-UI = chỉ thể hiện phần giao diện; Deferred-server = kết quả chính phụ thuộc backend/policy chưa có. Product Test cho tất cả AC vẫn Not Run.','']
        tr=[]
        for aid,status,reason in spec['ac']:
            story,criterion=ac[aid]
            tr.append([f'[{aid}](../../04-requirements-specification/ACCEPTANCE_CRITERIA.md#{aid.lower()}) / {story["id"]}',status,reason])
            all_rows.append([sid,aid,story['id'],';'.join(sorted(set(s['fr'])&set(story['fr']))),status,reason,'Planned','Planned','Not Started','Not Run'])
        rows+=md_table(['AC / US','Mức thiết kế','Thể hiện / chưa chứng minh'],tr)
        rows+=['','## Artifact và kiểm tra','',
               '[Wireframe HTML](../../../'+LOW+'/index.html) · [Mockup HTML](../../../'+HIGH+'/index.html). Mở file local rồi chọn '+sid+'; GitHub xem source, không tự chạy HTML.','',
               'Bản normal có screenshot thật của cả2 fidelity ở390/768/1440px. QA thực chạy thêm320/1024px; xem [evidence](../../../'+HIGH+'/qa-evidence.json) và [script](../../../scripts/customer_discovery_qa.cjs). State checks là render/design interactions, không security/user usability/UAT hoặc API/DB.','',
               '## Dependency và phạm vi chưa làm','',spec['gaps'],'','API P06-05/06 còn Planned, gate8 chưa thực hiện. Không tự chốt proof/provider/TTL/phí/window/rounding/authority, không đóng OQ bằng fixture thuận lợi. Nguồn chỉnh sửa '+SOURCE+'; sinh/kiểm bằng customer_discovery_pipeline.py, không sửa riêng view sinh.','']
        out[ROOT/f'docs/07-ui-ux-design/screens/{sid}.md']='\n'.join(rows).encode('utf-8')
    buffer=io.StringIO(newline='');writer=csv.writer(buffer,lineterminator='\n')
    writer.writerow(['Screen','AC','US','FR_intersection','Design_coverage','Rationale_and_server_dependency','API','TC','Implementation','Product_test']);writer.writerows(all_rows)
    out[ROOT/'docs/07-ui-ux-design/customer-discovery-trace.csv']=buffer.getvalue().encode('utf-8')
    rows=['# MODEVA — Khám phá sản phẩm và tài khoản','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-108 |','| Phần / trạng thái | P07-02 / Designed-Draft-Proposed / MÔ PHỎNG học tập |','| Implementation / Product Test | Not Started / Not Run |','',
          'Wireframe và mockup6 màn core xem được bằng HTML cục bộ, kế thừa [Design System](../../designs/design-system/DESIGN_SYSTEM.md). Ảnh AI riêng, fixture2 mẫu, giá/size/hồ sơ giả lập; chưa ứng dụng bán hàng, xác thực, MongoDB hoặc deploy.','',
          '[Mở mockup](../../'+HIGH+'/index.html) · [Mở wireframe](../../'+LOW+'/index.html) · [Cách sử dụng/nguồn ảnh](../../'+HIGH+'/README.md) · [Preview trang chủ](../../'+HIGH+'/previews/SCR-001-1440.png)','',
          'Tải repository rồi mở index.html bằng Chrome/Edge. Thanh review đầu trang chọn Screen ID/state; không phải menu sản phẩm. Có3 viewport screenshot390/768/1440, layout kiểm thêm320/1024. API P06-05/06 thiếu được giữ dependency theo steering ưu tiên UI; thiết kế vẫn Draft, chưa đạt prerequisite/gate8 để code app.','',
          '## Màn đã thiết kế','']
    rows+=md_table(['Screen / đặc tả','Wireframe / mockup','Trace'],[[f'[{s["id"]} — {ux[s["id"]]["name"]}](screens/{s["id"]}.md)','Designed-Draft / Designed-Draft',', '.join(r[0] for r in s['ac'])] for s in model['screens']])
    rows+=['','6 spec DOC-SPEC-109…114 đủ mục đích/actor/components/fields/validation/actions/navigation/rules/errors/states/permission/requirements. Reuse6 ID trong44 ID; không nhân màn theo viewport hoặc modal size.38 màn khác vẫn Planned.','',
           '## Trải nghiệm và ranh giới','',
           '- Public: trang chủ → danh sách → chi tiết; không ép đăng nhập. Từ khóa/danh mục/giá/size/màu, sort và pagination hoạt động trên fixture. Giá nguyên/BigInt, không float money. Bộ lọc size–màu cùng tổ hợp thực bán.','- SKU: khác không kinh doanh/hết/chưa rõ/còn; bảng đo riêng từng mẫu, dialog keyboard/Escape/focus return; query/preview chưa giữ hàng. Giỏ SCR-004 là handoff P07-03, không fake cart success.','- Account: đăng ký/đăng nhập là form concept email/password chưa chốt provider/proof, không role selector. Validation có summary/focus và inline, cho password manager/paste. Submit hợp lệ chỉ thông báo chưa gửi, không account/session success.','- Own profile/địa chỉ: xem fixture SIM-CUST-A, draft/reset/preview; không lưu hoặc sửa snapshot đơn cũ. Permission view không render PII, conflict yêu cầu đọc lại. Đây là design state, chưa server authz/CAS.','- Low fidelity dùng cùng bố cục/interaction nhưng ô ảnh wireframe và font/trang trí trung tính; high fidelity dùng token/logo/fonts và ảnh AI. Hai entry giữ một nguồn layout để tránh lệch fields/actions. Không gọi wireframe là app chạy.','',
           'Full wishlist FR-034, full collection/media quản trị theo phạm vi hoãn vẫn Planned; không thêm tim yêu thích giả. Danh mục công khai thuộc core đã có. Không xóa nội dung gốc hoặc đổi27 UC/31 FR/40 US/120 AC/38 BRL chỉ để thu scope.','',
           '## Trace và bằng chứng','',
           '[Exact presentation trace CSV](customer-discovery-trace.csv):21 liên kết Screen–AC cho18 AC duy nhất,19 Partial-UI +2 Deferred-server. Mỗi dòng lý do/giới hạn và FR giao đúng; không thay RTM hoặc biến candidate allocation thành AC Passed. FR-031 điểm vào thông tin ở home chưa hoàn tất AC chính sách. API/TC Planned, implementation Not Started, product Test Not Run.','',
           '[Chrome evidence](../../'+HIGH+'/qa-evidence.json):60 kiểm layout (2 fidelity×6 screen×5 widths),96 render states (2×6×8),40 screenshot artifact (36 normal +4 trạng thái thực tương tác) và kiểm hành vi nêu trong evidence. Có hash nguồn/ảnh để phát hiện stale. Kiểm disabled/input/SKU/error/filter/focus và no storage/external requests chỉ thuộc prototype, không full WCAG hoặc kiểm quyền/DB/race thật. Chưa usability với người thật hoặc Simulated UAT sản phẩm.','',
           'Input maxlength/giới hạn giá/search/sort ở đây là đề xuất UI cho fixture, cần chốt lại contract/normalization/auth/address policy trước code. Không SLA/performance hoặc sign-off;24 OQ/15 nhánh RTM thiếu BRL trực tiếp/NFR010-011 Blocked giữ nguyên.','',
           'Nguồn: [customer-discovery.json](customer-discovery.json), [pipeline](../../scripts/customer_discovery_pipeline.py), [UX register](SCREEN_REGISTER.md), [source nguyên tắc](UX_FOUNDATION.md). Chỉ dừng P07-02, không tự P07-03.','']
    out[ROOT/'docs/07-ui-ux-design/CUSTOMER_DISCOVERY.md']='\n'.join(rows).encode('utf-8')
    overview=ROOT/'docs/07-ui-ux-design/CUSTOMER_DISCOVERY.md'
    out[overview]+=('\n## Cập nhật kết nối từ P07-03\n\n'+
        '[Mua hàng/đơn/shared](CUSTOMER_PURCHASE.md) đã có14 màn bổ sung và [customer function coverage](CUSTOMER_FUNCTION_COVERAGE.md). '+
        'Header có link giỏ mẫu; sau chọn SKU có đường xem thiết kế giỏ, profile có link đơn mua, footer có chính sách. '+
        'Các link chỉ mở fixture có sẵn, không truyền PII, tạo cart line hoặc chứng minh phiên. '+
        '6 spec ở phần này ghi scope P07-02; handoff Planned ở thời điểm đó nay có bản mẫu P07-03, không đổi API/implementation/Product Test còn Planned/Not Started/Not Run.\n').encode('utf-8')
    out[overview]+=('\nP07-04 thêm10 màn [catalogue/kho/nhân viên/quyền](ADMIN_DATA.md); tổng30 Screen ID có thiết kế,14 màn còn Planned. '+
        'Counts và giới hạn6 spec P07-02 phía trên giữ nghĩa snapshot của phần đó, không tuyên bố backend đã chạy.\n').encode('utf-8')
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');args=p.parse_args()
    out=outputs(read(SOURCE))
    for path,data in out.items():
        if args.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==data,'Stale discovery spec/view: '+str(path))
    print(f'Passed6 Screen Specifications/21 exact partial links to18 canonical AC/{len(out)} generated views; product/API/DB/auth/usability Not Run.')


if __name__=='__main__':main()
