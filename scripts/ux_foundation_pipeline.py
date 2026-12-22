from change_overlay import append_change
"""P07-01 source-checked UX allocation and diagram/document views only."""
import argparse
import csv
import io
import json
from pathlib import Path
import re
import textwrap
import xml.etree.ElementTree as ET

from interaction_pipeline import read, require
from uml_canvas import Canvas

ROOT=Path(__file__).resolve().parents[1]
SOURCE='docs/07-ui-ux-design/ux-model.json'
AREA={'public':'Cửa hàng công khai','account':'Không gian khách','operations':'Vận hành theo nhiệm vụ','technical':'Quản trị kỹ thuật','shared':'Màn dùng chung'}
DESIGN_GROUPS={**{f'SCR-{n:03}':'customer-discovery' for n in [1,2,3,8,9,10]},
               **{f'SCR-{n:03}':'customer-purchase' for n in [4,5,6,7,11,12,13,14,15,16,17,42,43,44]},
               **{f'SCR-{n:03}':'admin-data' for n in [25,26,27,28,29,30,38,39,40,41]},
               **{f'SCR-{n:03}':'admin-operations' for n in [18,19,20,21,22,23,24,31,32,33,34,35,36,37]}}


def validate(model):
    uc={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    actions={a['code']:a for a in read('docs/04-requirements-specification/access-policy.json')['actions']}
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories']
    with (ROOT/'docs/02-requirement-elicitation/requirements-catalogue.csv').open(encoding='utf-8',newline='') as handle:
        core={r['Requirement_ID'] for r in csv.DictReader(handle) if r['Classification']=='FR' and r['Release_Scope']=='Core'}
    require(model['evidence_type']=='Simulated' and model['status']=='Draft-Proposed','Simulation and proposed status required')
    ss={s['id']:s for s in model['screens']}
    require(list(ss)==[f'SCR-{i:03}' for i in range(1,45)] and len(model['screens'])==44,'44 unique ordered Screen IDs required')
    require({u for s in ss.values() for u in s['uc']}==set(uc),'All27 UC require a Screen allocation')
    require({f for s in ss.values() for f in s['fr']}==core and len(core)==31,'Core FR allocation drift')
    for s in ss.values():
        require(s['area'] in AREA and s['kind'] in {'page','dialog','drawer','state_page'},'Invalid area/kind')
        require(s['uc'] and set(s['uc'])<=uc.keys(),'Unknown UC')
        require(set(s['fr'])<={r for u in s['uc'] for r in uc[u]['requirements']},'Screen FR outside canonical UC')
        eligible={r for u in s['uc'] for r in uc[u]['primary']+uc[u]['secondary']}
        require(set(s['roles'])<=eligible,'Screen actor outside canonical context')
        require(all(a in actions and actions[a]['execution']=='human' for a in s['actions']),'Unknown/system/mock Screen action')
        require(all(any(actions[a]['grants'][r]!='D' for r in s['roles']) for a in s['actions']),'No actor can access Screen action')
        require(all(any(actions[a]['grants'][r]!='D' for a in s['actions']) for r in s['roles']),'Screen role has no eligible action')
        require(set(s['next'])<=ss.keys(),'Unknown next Screen')
        require(set(s['states'])=={'loading','empty','error','permission','conflict','pending'} and all(s['states'].values()),'Missing state contract')
        require(all(s[k] for k in ['purpose','components_fields','validation','buttons']),'Missing register content')
        detailed=s['id'] in DESIGN_GROUPS
        expected=['Designed-Draft','Designed-Draft'] if detailed else ['Planned','Planned']
        require([s[k] for k in ['wireframe','mockup','implementation','product_test']]==expected+['Not Started','Not Run'],'Premature delivery claim')
        if detailed:
            require(s.get('specification')=='docs/07-ui-ux-design/screens/'+s['id']+'.md' and (ROOT/s['specification']).is_file(),'Designed screen requires actual specification')
            require(all((ROOT/f'designs/{f}/{DESIGN_GROUPS[s["id"]]}/previews/{s["id"]}-{width}.png').is_file() for f in ['wireframes','mockups'] for width in [390,768,1440]),'Missing actual low/high views')
            if s['id'] in {'SCR-015','SCR-016','SCR-017'}:require(s.get('design_view')=='Customer/Guest and scoped staff views Designed-Draft','Shared view scope drift')
        else:require('specification' not in s,'Unbuilt screen cannot claim detailed specification')
    require([p['id'] for p in model['personas']]==[f'PER-{i:03}' for i in range(1,7)],'Reuse6 personas; no new demographic research')
    require([j['id'] for j in model['journeys']]==['CJ-001','CJ-002','CJ-003'],'Reuse3 journeys')
    for item in model['personas']+model['journeys']+model['flows']:require(set(item['screens'])<=ss.keys(),'Unknown Screen in persona/journey/flow')
    for flow in model['flows']:
        for source,target in zip(flow['screens'],flow['screens'][1:]):
            require(target in ss[source]['next'] or target=='SCR-044','Example flow bypasses declared navigation')
    for key in ['SCR-032','SCR-033']:require(ss[key]['roles']==['Store Manager'],'No default Admin or Warehouse refund authority')
    require(ss['SCR-035']['actions']==['report.view_drilldown'],'Core report cannot silently enable export/dashboard')
    return ss,uc,actions,stories


def rule_ids(screen,uc):
    matches=[]
    for rule in read('docs/04-requirements-specification/business-rules.json')['rules']:
        for ref in rule['refs']:
            uid,number=ref.split('/R')
            if uid in screen['uc'] and set(uc[uid]['rules'][int(number)-1]['fr'])&set(screen['fr']):
                matches.append(rule['id']);break
    return matches


def candidates(screen,stories):
    return [s for s in stories if set(s['uc'])&set(screen['uc']) and set(s['fr'])&set(screen['fr'])]


def screen_link(sid,prefix=''):return f'[{sid}]({prefix}SCREEN_REGISTER.md#{sid.lower()})'


def register(model,ss,uc,actions,stories):
    rows=['# MODEVA — Screen Register web core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-105 |','| Phần / trạng thái | P07-01 / Registered-Draft-Proposed / MÔ PHỎNG học tập |','| Phạm vi |44 Screen ID cho page/dialog/drawer/state page;27 UC/31 core FR đề xuất. 44 low/high design; chưa44 route ứng dụng |','','[UX Foundation](UX_FOUNDATION.md) · [CSV phân bổ](screen-trace.csv) · [UX source](ux-model.json). Dùng Screen ID canonical `SCR-NNN`; số màn không bằng số chức năng, UC hoặc người dùng. Modal/drawer có ID khi là đích tương tác cần đặc tả; component size selector/alert/tabs không tự thêm Screen ID. Phần wishlist/media manager/NCC-PO/dashboard/export/full exchange/stacking đã hoãn chưa được ngầm mở.','','## Phạm vi trace và trạng thái','','Screen↔FR/UC là **phân bổ thiết kế Proposed**, không bằng chứng thực thi hoặc mỗi FR đã được kiểm. US/AC dưới mỗi screen chỉ candidate qua giao UC+FR nguồn, không khẳng định từng AC kiểm mọi screen hoặc ngược lại. BRL chỉ dẫn qua UC/Rn có FR giao đúng; không kéo mọi rule của UC vào để che15 nhánh RTM thiếu rule trực tiếp. RTM/Excel P07-05 có Screen IDs theo exact story/AC evidence, Proposed/Partial-UI; register giữ phân bổ tổng thể. P07-02…05 có44 Screen Specifications/low-high design, gồm3 staff views dùng chung; không validation nghiệp vụ hoặc product acceptance. Chưa API ID/TC hoặc implementation/result mới.','','## Hợp đồng dùng chung','','- Permission: mỗi action kiểm role/capability/object/field/mốc/version/policy ở server. Ô C là có điều kiện, thiếu thì deny/chờ; không đổi role client hoặc coi link/ẩn menu là guard. Roles của screen chỉ là actor có ít nhất một action; mỗi actor chỉ được nhóm action có grant của mình, không lấy hợp tất cả quyền trên màn. Admin technical không tự business approval; ORD là subset Sales Staff, không role thứ7.','- Data: DTO tối thiểu theo scope, đơn/giao/nguồn tiền/posting/việc chờ tách; snapshot cũ không bị profile/catalogue đổi. Queryfail/missing/unknown khác Empty/0.','- Responsive/accessibility: dùng [Design System](../../designs/design-system/DESIGN_SYSTEM.md); tiếng Việt/VNĐ, label/hint/error có liên kết, focus/keyboard/44px target theo thiết kế, reflow320px và bảng cuộn có tên. Đây là tiêu chí bàn giao, không full WCAG hoặc UX acceptance Passed.','- Loading/Empty/Error/Permission/Conflict/Pending đều được xét ở mức register. Trạng thái không áp dụng cho loại screen phải giải thích, không gắn Empty cho commit chưa rõ. Input an toàn được giữ khi hợp lý; credential không log/URL/export. Không toast thành công khi nguồn chưa đủ.','- Button labels là dự kiến. Action codes ở bảng là authority gate, không endpoint; nút tra kết quả chỉ đọc/đối soát intent gốc, không submit mutation mới. Next là điểm có thể điều hướng theo ngữ cảnh/quyền, không cascade tự động.','','## Danh mục44 Screen','']
    rows+=['','P07-02 có6 màn [khám phá/tài khoản](CUSTOMER_DISCOVERY.md), P07-03 có14 màn [mua hàng/đơn/shared](CUSTOMER_PURCHASE.md); P07-04 có10 màn [danh mục/kho/quyền](ADMIN_DATA.md); [P07-05](ADMIN_OPERATIONS.md) thêm14 màn và3 staff views, tổng44 low/high Designed-Draft. Designed-Draft là artifact thiết kế, không implementation hoặc product test Passed. Các US/AC candidates P07-01 dưới đây vẫn là phân bổ sơ bộ, xem spec cụ thể để đọc coverage/giới hạn.','']
    rows+=['| Screen / tên | Vùng / loại | UC / FR | Trạng thái |','|---|---|---|---|']
    for s in ss.values():rows.append(f"| {screen_link(s['id'])} — {s['name']} | {AREA[s['area']]} / {s['kind']} | {', '.join(s['uc'])}; {', '.join(s['fr'])} | Registered; wireframe {s['wireframe']}; mockup {s['mockup']}; implementation Not Started; product test Not Run |")
    rows+=['','## Chi tiết phân bổ và nội dung cần thiết kế','']
    for s in ss.values():
        story=candidates(s,stories);rules=rule_ids(s,uc)
        grants=[]
        for role in s['roles']:
            values=[a+':'+actions[a]['grants'][role] for a in s['actions'] if actions[a]['grants'][role]!='D']
            grants.append(role+' — '+', '.join(values))
        trace=', '.join(f"[{u}](../04-requirements-specification/use-cases/{u}.md)" for u in s['uc'])
        rows += [f'<a id="{s["id"].lower()}"></a>',f'### {s["id"]} — {s["name"]}','','| Thuộc tính | Đặc tả register / Proposed |','|---|---|',
          f"| Mục đích / actor | {s['purpose']} Actor: {', '.join(s['roles'])} |",f"| Thành phần / dữ liệu | {s['components_fields']} |",f"| Validation | {s['validation']} |",
          f"| Button action / navigation | {'; '.join(s['buttons'])}. Có thể tới: {', '.join(screen_link(k) for k in s['next'])} theo quyền/ngữ cảnh |",
          f"| Permission theo action | {'; '.join(grants)}. D không hiện action, C vẫn kiểm điều kiện từng lần |",
          f"| Rule / trace | {', '.join(rules) or 'Chưa BRL trực tiếp cho phân bổ này; giữ gap, xem UC/Rn'}. {trace}; {', '.join(s['fr'])}. US candidates: {', '.join(x['id'] for x in story) or 'Chưa xác định'}; không suy từng AC đã map/Passed |",
          f"| Loading / Empty | {s['states']['loading']} Empty: {s['states']['empty']} |",f"| Error / Permission | {s['states']['error']} Permission: {s['states']['permission']} |",
          f"| Conflict / Pending | {s['states']['conflict']} Pending: {s['states']['pending']} |",
          f"| Chi tiết thiết kế | [Screen Specification](screens/{s['id']}.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung P07-05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |" if s.get('specification') else '| Chưa thực hiện | Wireframe/Mockup/Screen Specification chi tiết: Planned. API/TC: Planned. App/UI–API–DB/UAT: Not Run |','']
    rows+=['Không tự chốt identity/OTP/Guest proof/TTL/windows/phí/rounding/authority/reviewer/timezone/cut-off hoặc mốc trạng thái qua màn hình minh họa.24 OQ và NFR010/011 quantitative Blocked vẫn mở; API P06-05/06 chưa làm.','']
    return '\n'.join(rows).encode('utf-8')


def foundation(model):
    rows=['# MODEVA — Nền tảng UI/UX và kiến trúc thông tin','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-104 |','| Phần / trạng thái | P07-01 / Draft-Proposed / MÔ PHỎNG phục vụ học tập |','','Mục tiêu: storefront thời trang thoáng/dễ mua và khu vận hành rõ việc, dùng cho portfolio Developer Intern +BA Intern. Kế thừa [27 chức năng](../../diagrams/uml/functions/README.md), [navigation P06-04](../06-system-design/NAVIGATION_DESIGN.md), [44 Screen ID Proposed](SCREEN_REGISTER.md) và [Design System](../../designs/design-system/DESIGN_SYSTEM.md). Đây là nền tảng P07-01. [P07-02](CUSTOMER_DISCOVERY.md) thêm6 và [P07-03](CUSTOMER_PURCHASE.md) thêm14 và [P07-04](ADMIN_DATA.md) thêm10 low/high-fidelity screens Draft; [P07-05](ADMIN_OPERATIONS.md) thêm14 view và3 staff refinements; tổng44/44 Screen IDs có design, chưa ứng dụng.','','Theo yêu cầu ưu tiên sớm tới UI/UX, thực hiện concept/Draft trước khi API contracts P06-05/06 hoàn thành; các API vẫn Planned và là dependency cần bổ sung trước gate8/code. Không gọi prerequisite gốc hoặc toàn Phase6 đã đạt. Không tự lấp policy bằng nội dung UI.','','## Cơ sở, mục tiêu trải nghiệm và giả thuyết','','Nguồn: [6 proto-persona Phase3](../03-business-process-analysis/PERSONAS.md), [3 journey AS-IS/TO-BE](../03-business-process-analysis/CUSTOMER_JOURNEY.md), yêu cầu/rules/quyền và các tình huống mô phỏng đã có. Không nghiên cứu người dùng mới, phỏng vấn thật, A/B test, funnel analytics hoặc số liệu thiết bị thật. Persona và cảm xúc vẫn giả thuyết; không thêm tuổi/thu nhập/ảnh chân dung hoặc headcount cho dễ kể chuyện.','','- Khách nhận biết đúng mẫu/size/màu, hiểu tổng và nhắc giỏ chưa giữ; xem nội dung công bố không ép login. Guest checkout/tra đơn chỉ khi proof/policy đủ; không giả OTP hay quyền từ biết số điện thoại.','- Kết quả đơn/tiền/giao/nhận tách rõ; request khác success, unknown có tham chiếu và cách tra, không đưa thuật ngữ database/callback cho khách.','- Nhân viên thường lệ thấy đúng việc/phần thông tin cần dùng; tác động nhạy cảm có preview/nguồn/quyền, không tăng duyệt mọi sửa nhỏ.','- Báo cáo nêu định nghĩa/grain/kỳ/as-of/coverage và mở dòng nguồn; thiếu/queryfail khác0. Quản trị kỹ thuật tách phê duyệt nghiệp vụ.','','## Refine6 persona hiện có','','Bảng dưới bổ sung quyết định UI/tác vụ cần thử cho persona gốc; không tạo nguồn nghiên cứu độc lập hoặc đổi lời phỏng vấn. Mọi tác vụ là đề xuất, chưa được chạy với người dùng.','','| Persona nguồn | Nhu cầu / quyết định UI | Screen liên quan | Cách kiểm sau này |','|---|---|---|']
    for p in model['personas']:rows.append(f"| [{p['id']}](../03-business-process-analysis/PERSONAS.md#{p['id'].lower()}) | {p['need']} {p['decision']} | {', '.join(screen_link(k) for k in p['screens'])} | {p['probe']} |")
    rows+=['','Admin/SH-009 là góc nhìn tác vụ kỹ thuật đã có, không persona thứ7 hoặc thêm nhân viên: xem/cập nhật identity/grant/audit tại SCR-039…041 theo scope. Owner/Admin có thể cùng người, hai account không thành hai reviewer độc lập. Mức kỹ năng/thiết bị/khả năng tiếp cận chưa được đo, không coi smartphone là đặc tính đã nghiên cứu.','','## Refine3 hành trình, giữ nguyên ca gốc','','| Journey / ca nguồn | Điểm thiết kế và Screens | Ngoại lệ / phản ví dụ |','|---|---|---|']
    for j in model['journeys']:rows.append(f"| [{j['id']}](../03-business-process-analysis/CUSTOMER_JOURNEY.md#{j['id'].lower()}) / {j['scenario']} | {j['refinement']} {', '.join(screen_link(k) for k in j['screens'])} | {j['counterexample']} |")
    rows+=['','Giữ ca quầy250.000đ/COD350−25=325k từ nguồn gốc, không trộn với dữ liệu component gallery299.000−20.000+25.000=304.000đ hoặc stock specimen khác. Không suy conversion, giảm thời gian/chi phí hoặc KPI actual từ các mẫu.','','## Information Architecture và hệ thuật ngữ','','| Vùng | Trách nhiệm / điều hướng | Ranh giới |','|---|---|---|','| Cửa hàng công khai | Trang chủ, danh sách/tìm/lọc, chi tiết SKU/size, chính sách/giới thiệu/liên hệ; đăng ký/đăng nhập là điểm vào theo ngữ cảnh | Không lộ bản nháp, PII hoặc Q/R/H/I; ảnh/policy có nguồn, không hứa miễn phí/thời hạn chưa chốt |','| Không gian khách | Giỏ/báo giá, checkout/consent, mock/tra kết quả, hồ sơ/địa chỉ, lịch sử/chi tiết đơn, hủy/trả/đề nghị hoàn/phản ánh | Own/Guest proof; giỏ không giữ/quota; biết Order ID chưa là quyền; không nút staff approval cho khách |','| Vận hành theo nhiệm vụ | Queue/request/đơn/sửa/soạn/POS/hủy, tồn/nhận/kiểm/điều chỉnh, trả/hoàn, đối soát/báo cáo, mã/catalogue | Sales/ORD/Kho/Manager action và field khác nhau; C chưa đủ giữ deny/chờ; Kho không tự approve refund |','| Quản trị kỹ thuật | Nhân viên/identity, grant/thu phiên và audit | Admin technical khác authority kinh doanh; Manager conditional, không tự cấp mọi capability |','| Utilities dùng chung | Thoát phiên; denied/expired recovery an toàn | Không role thứ7 hoặc workspace tự nâng quyền; deep link vẫn recheck server |','','Ngôn ngữ khách: “Còn hàng / Hết size / Đang xác minh”, “Tổng dự kiến / Xem lại tổng”, “Yêu cầu đã tiếp nhận / Kết quả đang xác minh”. Ngôn ngữ vận hành dùng định nghĩa đúng nhiệm vụ: “Đủ bán Q / Đã dành R / Khả dụng A / Cách ly H / Đang về I”, nhắc Q đã gồm R. Không dùng một badge xanh để gộp đơn/thu/giao; không nhãn “thành công” cho approve hoặc trả hàng đang chờ.','','## Sitemap, Screen Flow và Navigation Flow','','| View | Bản xem / nguồn |','|---|---|','| IA/Sitemap gắn44 Screen ID | [SVG](../../diagrams/navigation/ui-sitemap.svg) · [PNG](../../diagrams/navigation/ui-sitemap.png) · [Mermaid](../../diagrams/navigation/ui-sitemap.mmd) |','| Screen Flow:6 đường tác vụ mẫu | [SVG](../../diagrams/navigation/ui-screen-flow.svg) · [PNG](../../diagrams/navigation/ui-screen-flow.png) · [Mermaid](../../diagrams/navigation/ui-screen-flow.mmd) |','| Navigation/proof/quyền tới Screen ID | [SVG](../../diagrams/navigation/ui-navigation-flow.svg) · [PNG](../../diagrams/navigation/ui-navigation-flow.png) · [Mermaid](../../diagrams/navigation/ui-navigation-flow.mmd) |','','P06-04 views giữ nguyên; các view P07-01 là refinement thêm Screen ID, không thay Use Case/Activity/Sequence hoặc coi Screen Flow là state machine. Mũi tên là có thể mở khi đúng ngữ cảnh/quyền, không tự chạy hành động nghiệp vụ ở màn sau. COD/unknown dùng SCR-007 để tra intent; online có nghĩa vụ đủ điều kiện tới SCR-006. Không biết Order ID không được tạo ID/đơn giả để có trang kết quả.','','## Quy tắc thiết kế cần giữ','','Dùng [18 nhóm component và tokens](../../designs/design-system/DESIGN_SYSTEM.md): trắng/đen/kem, Be Vietnam Pro cho UI/tiền và Lora display, dữ liệu VNĐ chính xác, viewport responsive/keyboard/focus/status/validation. Loading/Empty/Error/Denied/Conflict/Pending được mô tả trong register; Empty chỉ sau đọc đủ nguồn, pending giữ tham chiếu và không tự thu/hoàn/nhập lại. Card/row/bảng chỉ trả field theo scope; disabled có lý do và đường xử lý, không cơ chế authz.','','Không dùng dark pattern ép đăng ký, tick consent sẵn, đếm ngược TTL tự chọn, nhãn khan hiếm bịa hoặc ẩn phí chưa đủ nguồn. Có thể giới thiệu mẫu/minh họa nhưng phải ghi mô phỏng; không hiển thị số lượng/đánh giá/doanh số giả như social proof thật. Thời gian/quyền/fees/rounding/window/independent reviewer còn OQ thì giữ Proposed/deny/chờ.','','## Kiểm thiết kế và bàn giao','','Gallery là mẫu thành phần có Chrome/contrast/glyph/keyboard evidence riêng, không usability test trên44 Screen IDs. P07-02/03 có20 màn phía khách/shared, P07-04 thêm10 màn [dữ liệu/kho/quyền](ADMIN_DATA.md): wireframe/mockup, Screen Specification và partial trace cho60 customer AC; P07-05 bổ sung14 màn và3staff views, hợp120AC có điểm thiết kế/giới hạn tại [UI Review](UI_REVIEW.md); xem [discovery](CUSTOMER_DISCOVERY.md), [purchase](CUSTOMER_PURCHASE.md) và [function coverage](CUSTOMER_FUNCTION_COVERAGE.md) để đọc lý do/giới hạn, không AC Passed. Full wishlist/collections/media theo phạm vi đã hoãn phải giữ Planned, không bật bằng cách vẽ nút giả. API contracts quay lại hoàn thành trước requirement/code gate.','','24 OQ và15 nhánh RTM thiếu BRL trực tiếp/11 FR vẫn mở, quantitative NFR010/011 Blocked. Chưa chọn provider/OTP/TTL/fees/window/reviewer/timezone/cut-off hoặc ký baseline. Product/UI–API–MongoDB/UX với người dùng thật/UAT/gate8/deploy Not Run. [Nguồn ux-model.json](ux-model.json), [pipeline](../../scripts/ux_foundation_pipeline.py); sửa nguồn rồi `--write`/`--check`, không sửa riêng view sinh.','']
    return '\n'.join(rows).encode('utf-8')


def sitemap(model):
    w,h=2800,2580;c=Canvas(w,h,'MODEVA — UI Information Architecture')
    c.text(w/2,45,'MODEVA — Information Architecture /44 Screen ID Proposed',31,True)
    c.text(w/2,90,'MÔ PHỎNG ·4 vùng chức năng +utilities · chưa44 màn dựng hoặc route triển khai',21)
    c.box(w/2,185,720,80,'#ede5d8',8);c.text(w/2,185,'MODEVA — Fashion Commerce & Store Operations',24,True)
    m=['%% P07-01 proposed Screen allocation; not application routes','flowchart TB','  ROOT["MODEVA"]']
    for i,area in enumerate(['public','account','operations','technical']):
        cx=350+i*700;c.path([[1400,225],[1400,270],[cx,270],[cx,315]])
        c.box(cx,355,620,80,'#ede5d8',8);c.text(cx,355,AREA[area],25,True)
        m+=['  subgraph '+area+'["'+AREA[area]+'"]']
        entries=[s for s in model['screens'] if s['area']==area]
        for j,s in enumerate(entries):
            y=475+j*88;c.path([[cx,395],[cx-322,395],[cx-322,y],[cx-300,y]])
            c.box(cx+10,y,620,74,'#ffffff',5);c.text(cx+10,y,[s['id']+' / '+s['kind']]+textwrap.wrap(s['name'],width=51),18,width=595)
            m.append('    '+s['id'].replace('-','_')+'["'+s['id']+' / '+s['name']+'"]')
        m+=['  end','  ROOT --> '+area]
        if area=='technical':
            c.text(cx,900,'Utilities dùng chung',24,True)
            for j,s in enumerate(s for s in model['screens'] if s['area']=='shared'):
                y=1020+j*180;c.box(cx,y,620,100,'#f7f5f0',5);c.text(cx,y,[s['id']+' / '+s['kind']]+textwrap.wrap(s['name'],width=46),18,width=595)
                m.append('  '+s['id'].replace('-','_')+'["'+s['id']+' / '+s['name']+'"]')
                m.append('  ROOT --> '+s['id'].replace('-','_'))
    c.text(w/2,2420,['Một screen chỉ cung cấp action/field đúng actor; các role của screen không được hợp thành mọi quyền.','P07-02…05:44 low/high Designed-Draft; scoped staff views bổ sung; implementation Not Started.'],21,width=w-60)
    c.text(w/2,2510,'Nguồn ux-model.json · xem Screen Register để đọc fields/validation/states/permission/trace.',20,width=w-60)
    svg,png=c.result();return {'.svg':svg,'.png':png,'.mmd':('\n'.join(m)+'\n').encode('utf-8')}


def screen_flow(model,ss):
    w,h=2800,1860;c=Canvas(w,h,'MODEVA — UI Screen Flows')
    c.text(w/2,45,'MODEVA — Screen Flow /6 đường tác vụ minh họa',31,True)
    c.text(w/2,90,'MÔ PHỎNG · mũi tên là có thể điều hướng theo quyền/ngữ cảnh, không cascade nghiệp vụ',21)
    m=['%% Proposed example Screen paths, not state transitions','flowchart LR']
    for row,f in enumerate(model['flows']):
        y=285+row*250;c.text(350,y-95,f['title'],22,True,width=500);m+=['  subgraph '+f['id']+'["'+f['title']+'"]']
        for i,sid in enumerate(f['screens']):
            x=245+i*450;s=ss[sid]
            if i:c.path([[x-450+185,y],[x-185,y]],True)
            c.box(x,y,370,115,'#f7f5f0',8);c.text(x,y,[sid]+textwrap.wrap(s['name'],width=29),18,width=345)
            alias=f['id']+'_'+str(i);m.append('    '+alias+'["'+sid+' / '+s['name']+'"]')
            if i:m.append('    '+f['id']+'_'+str(i-1)+' --> '+alias)
        m+=['  end']
    c.text(w/2,1740,['Ví dụ mua online; COD/kết quả chưa rõ đi trang tra SCR-007, không thu hoặc tạo đơn lại.','Hậu mãi/thu/hoàn/kho là action riêng đủ authority; chuyển màn không tự kết luận đã thực hiện.'],21,width=w-65)
    svg,png=c.result();return {'.svg':svg,'.png':png,'.mmd':('\n'.join(m)+'\n').encode('utf-8')}


def navigation(model):
    # Reuse the checked system-level decision topology, annotate its logical
    # nodes with the newly allocated Screen IDs without changing P06-04 views.
    from system_flow_design import graph
    v=json.loads(json.dumps(read('docs/06-system-design/system-navigation.json')['views']['navigation-flow']))
    v['title']='MODEVA — UI Navigation /proof, scope và Screen ID'
    labels={'entry':'URL/menu theo Screen Register','classify':'Public: SCR-001…003/043','identity':'Phiên/proof: SCR-009/005',
            'public':'Cửa hàng: SCR-001…003/043','guard':'Tái kiểm action/object/field/mốc',
            'denied':'Deny/phiên hết: SCR-042','workspace':'Khách / vận hành / kỹ thuật','known':'Kết quả có nguồn và đúng scope','pending':'Pending tại màn có quyền / intent cũ'}
    for n in v['nodes']:n['label']=labels[n['id']];n['uc']=None
    v['notes']=['Logout SCR-044; Admin kỹ thuật không tự được quyền nghiệp vụ. Đổi URL/ID vẫn kiểm server.',
                'Utilities không là role mới; pending không phải Empty/0 hoặc thất bại. Chưa UI/API/DB chạy.']
    return graph(v)


def appendix(path,marker,heading,lines):
    text=(ROOT/path).read_text(encoding='utf-8');start=f'<!-- {marker}:start -->';end=f'<!-- {marker}:end -->'
    section='\n\n'+start+'\n\n'+heading+'\n\n'+'\n'.join(lines)+'\n\n'+end+'\n'
    if start in text:
        require(text.count(start)==text.count(end)==1,'Appendix marker mismatch')
        text=text.split(start)[0].rstrip()+section+text.split(end)[1].lstrip('\n')
    else:text=text.rstrip()+section
    return text.encode('utf-8')


def outputs(model):
    ss,uc,actions,stories=validate(model)
    out={ROOT/'docs/07-ui-ux-design/UX_FOUNDATION.md':foundation(model),ROOT/'docs/07-ui-ux-design/SCREEN_REGISTER.md':register(model,ss,uc,actions,stories)}
    for name,views in [('ui-sitemap',sitemap(model)),('ui-screen-flow',screen_flow(model,ss)),('ui-navigation-flow',navigation(model))]:
        for ext,content in views.items():out[ROOT/('diagrams/navigation/'+name+ext)]=content
    buffer=io.StringIO(newline='');writer=csv.writer(buffer,lineterminator='\n')
    writer.writerow(['Screen','Name','Kind','Area','UC','Core_FR','Direct_BRL_via_UC_Rn','US_candidates','AC_candidates_not_validated_per_screen','Design_status','Wireframe','Mockup','API','TC','Implementation','Product_test'])
    for s in ss.values():
        cs=candidates(s,stories)
        writer.writerow([s['id'],s['name'],s['kind'],s['area'],';'.join(s['uc']),';'.join(s['fr']),';'.join(rule_ids(s,uc)) or 'Unmapped-direct-rule-gap',';'.join(x['id'] for x in cs),';'.join(c['id'] for x in cs for c in x['criteria']),'Proposed allocation',s['wireframe'],s['mockup'],'Planned','Planned','Not Started','Not Run'])
    out[ROOT/'docs/07-ui-ux-design/screen-trace.csv']=buffer.getvalue().encode('utf-8')
    for name,marker,key,title in [('PERSONAS.md','p07-persona-refinement','personas','## P07-01 — Refine cho UI/UX (mô phỏng)'),('CUSTOMER_JOURNEY.md','p07-journey-refinement','journeys','## P07-01 — Journey sang Screen ID (mô phỏng)')]:
        lines=['Giữ nguyên nội dung/nguồn Phase3 phía trên. Đây là refinement thiết kế Proposed, chưa nghiên cứu hoặc đo tác vụ thật; không đổi headcount/policy hoặc coi gallery là sản phẩm. [UX Foundation](../07-ui-ux-design/UX_FOUNDATION.md), [Screen Register](../07-ui-ux-design/SCREEN_REGISTER.md).','']
        for item in model[key]:
            text=(item['need']+' '+item['decision']) if key=='personas' else item['refinement']
            links=', '.join(screen_link(s,'../07-ui-ux-design/') for s in item['screens'])
            lines.append('- '+item['id']+': '+text+' '+links+'.')
        out[ROOT/'docs/03-business-process-analysis'/name]=appendix('docs/03-business-process-analysis/'+name,marker,title,lines)
    return out


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');a=p.parse_args()
    out=outputs(read(SOURCE))
    for path,content in out.items():
        if path.suffix=='.md':content=append_change(content.decode('utf-8'),path,normalize=True).encode('utf-8')
        if path.suffix=='.svg':ET.fromstring(content)
        if a.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(content)
        else:require(path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==content.replace(b'\r\n',b'\n'),'Stale UX source/view: '+str(path))
    print(f'Passed44 Screen IDs/27 UC/31 core FR/6 roles;44 low/high Designed-Draft with3 staff refinements;6 persona +3 journey refinements; permissions/trace and{len(out)} source/document/diagram views. Product/UX tests Not Run.')


if __name__=='__main__':main()
