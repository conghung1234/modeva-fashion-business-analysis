"""Build a compact design inventory/bridge; never implements or exercises the web application."""
import argparse,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
BASE='docs/06-system-design/'
def read(p):return json.loads((ROOT/p).read_text(encoding='utf-8'))
def build():
    groups=[]
    def add(kind,bases,sources,note,ext='mmd'):
        files=[b+'.'+e for b in bases for e in [ext,'svg','png']]
        assert all((ROOT/p).is_file() for p in files+sources),(kind,files)
        groups.append(dict(type=kind,sources=sources,files=files,review=note,result='Reviewed-Simulated',execution='Design only'))
    arc='diagrams/architecture/';core=[arc+'core-design.json'];nav=['docs/06-system-design/system-navigation.json','docs/07-ui-ux-design/ux-model.json']
    add('System Context',[arc+'core-context'],core,'Một MODEVA; actors/mock providers ngoài boundary; không dịch vụ thật.')
    add('System Architecture',[arc+'system-architecture'],core,'Browser → Node server → use case → DAL/adapter; một Next.js app, không NestJS riêng.')
    add('Use Case',['diagrams/uml/use-cases'],['docs/04-requirements-specification/use-cases.json','diagrams/uml/use-case-overview.json'],'Giữ27 UC chi tiết/31core FR; full goals Planned không thành API core.',ext='puml')
    # Activity has editable JSON/draw.io, not PlantUML; all27 pairs are inspected.
    bases=[f'diagrams/uml/functions/activities/uc-{n:03}' for n in range(1,28)]
    add('Activity',bases,['docs/06-system-design/web-functions.json'],'27 chức năng gồm thanh toán/thống kê/nhập hàng; đúng một final trong System.',ext='json')
    for b in bases:
        m=read(b+'.json');final=[n for n in m['nodes'] if n['kind']=='final'];assert len(final)==1 and final[0]['lane']==1 and 'thống' in m['lanes'][1].lower()
        assert (ROOT/(b+'.drawio')).exists()
    seq=sorted(str(p.relative_to(ROOT).with_suffix('')).replace('\\','/') for folder in ['diagrams/uml/functions/sequences','diagrams/uml/sequences'] for p in (ROOT/folder).glob('*.puml'))
    assert len(seq)==37
    add('Sequence',seq,['docs/06-system-design/web-functions.json','docs/06-system-design/interaction-model.json','docs/06-system-design/operations-interactions.json'],'27 function +10 chi tiết; một actor, hai Boundary, một Control, một Entity.',ext='puml')
    add('Class',['diagrams/uml/classes'],[BASE+'mongo-data-model.json'],'Logical domain classes, collection/embedded references; không runtime ORM.',ext='puml')
    add('ERD',['diagrams/erd/'+s for s in ['database-overview','identity-catalogue','orders','inventory','money-returns']],[BASE+'mongo-data-model.json','diagrams/erd/data-views.json'],'24collections/4detailviews; Mongo references không là SQL FK constraint.')
    add('DFD Level 0',['diagrams/dfd/level0-'+s for s in ['external','stores','internal']],['diagrams/dfd/core-flows.json'],'External/store/internal projections cân bằng, không gán ý nghĩa physical DB transaction cho flow.')
    add('DFD Level 1',['diagrams/dfd/level1-orders'],['diagrams/dfd/core-flows.json'],'Decompose order flow; source/quyền/transaction guards nằm contract, không chỉ mũi tên.')
    add('State Machine',['diagrams/uml/core-order-states'],[BASE+'system-navigation.json','docs/05-business-rules/order-payment-model.json'],'Đúng8states/12edges; SIM-COM-04 chốt guard conditional, không coi Completed hết nghĩa vụ.',ext='puml')
    add('Component',[arc+'components'],core,'Auth/scope/common guard trước use case, immutable ledger qua DAL; adapter server-only.')
    add('Deployment',[arc+'deployment'],core,'Vercel/Atlas là dự kiến; Mongo replica set prerequisite, không URL/deployment thật.')
    for kind,stem in [('Sitemap','sitemap'),('Screen Flow','screen-flow'),('Navigation Flow','navigation-flow')]:
        add(kind,['diagrams/navigation/ui-'+stem],nav,'44Screen IDs/6roles; khu kỹ thuật tách nghiệp vụ; error/unknown/conflict không đẩy sang success.')
    assert len(groups)==15
    ops=read(BASE+'api/api-register.json')['operations'];ux=read('docs/07-ui-ux-design/ux-model.json')['screens']
    screens=[]
    for s in ux:
        bound=[o for o in ops if s['id'] in o['screens']]
        assert bound or s['id']=='SCR-042'
        screens.append(dict(screen=s['id'],name=s['name'],api_ids=[o['id'] for o in bound],role='Endpoint support, not full criterion acceptance' if bound else 'Shared HTTP401/403/404/error state; no dedicated business endpoint',implementation='Not Started',product_test='Not Run'))
    model=dict(part='P06-06',evidence_type='Simulated',status='Design reviewed; ready for gate re-review, not development approval',implementation='Not Started',product_test='Not Run',diagram_types=groups,screen_bridge=screens)
    lines=['# MODEVA — System Design Review core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-165 |','| Phần / trạng thái | P06-06 / Reviewed-Simulated; chờ review gate mới |','',
           '**Đủ gói thiết kế giao dịch core để review lại P08-01; chưa Ready for Development.** Không code ứng dụng, kết nối MongoDB, gọi HTTP API, chạy báo cáo DB/UAT/load/restore hoặc deploy. Dữ liệu/vai trò/policy đều mô phỏng, không merchant sign-off. [Decision pack](COMMERCE_DECISIONS.md) · [OpenAPI](api/openapi.yaml) · [Guide](TRANSACTION_API_GUIDE.md) · [Review source](system-design-review.json).','',
           '## Review15loại sơ đồ','',
           'Giữ source/editable/SVG/PNG hiện có, không vẽ lại chỉ để tăng số lượng. Review semantics theo các nhận xét dưới, kiểm source-view bằng các pipeline chuyên trách. Đây không là chứng nhận từ PlantUML/Mermaid engine hoặc kiểm thử ứng dụng. UML layout giữ đúng mẫu đã chốt.','',
           '| Loại | Source / hình đại diện | Kết luận trong core |','|---|---|---|']
    for g in groups:lines+=['| '+g['type']+' | [source](../../'+g['files'][0]+') · [SVG](../../'+g['files'][1]+') · [PNG](../../'+g['files'][2]+') | '+g['review']+' |']
    lines+=['','Mọi file và source trong15nhóm được liệt kê ở JSON (không chỉ hình đại diện). Activity có thêm draw.io;37Sequence giữ2Boundary/1Control/1Entity và một actor. Hai activity ví dụ lịch sử không thay mẫu. Sơ đồ mức khái quát không in mọi tham số policy: SIM-COM-1 là overlay guard có version cho handler khi code.','',
            '## Kiến trúc ↔ dữ liệu ↔ giao diện','',
            '| Mối nối | Kết luận / việc phải giữ khi code |','|---|---|',
            '| API ↔ Mongo | 24collections/368fields giữ nguyên, operations.kind thêm purchase_request/promotion. Quote/snapshot/typedRef dùng fields có sẵn; money string DTO↔BSON integer; source receipt/posting/ledger tách, fence chống oversell/refund/handoff-cancel cần thực thi và test sau |',
            '| Quyền ↔ DTO | Admin T không tự có businessC; Manager C có authority/scope; Sales assigned, Warehouse physical; mask server cho order/return/report/payment. UI role picker không là bằng chứng authz |',
            '| UI ↔ API | 43Screen IDs có endpoint support, SCR-042 dùng error contract; bảng44IDs dưới là handoff, không tự lấp13coreScreen trace-gap paths hoặc nghiệm thu120AC |',
            '| Đồng bộ field khi code | P07 snapshot có text cũ: password15…128, own profile/address không reason, staff reason có, version/If-Match/bindingVersion, Guest cookie/proof riêng, money string/unknown nullable và source/posting tách. Dùng hai API guide làm contract hiện hành; chưa đổi prototype/316ảnh bằng chứng lịch sử |',
            '| Flow đặc biệt | Request quote và POS quote riêng tránh staff cần cart Customer; amendment quote gắn order/revision; POS cash chưa handoff; hủy/hoàn không nhập kho; Returned không đồng nghĩa đã trả tiền |',
            '| Report ↔ nghiệp vụ | SIM-COM-10 chốt recognition tại Delivered có nguồn; P05 fixture là historical definition. Cohort/grain/asOf/coverage/masks phải khớp drilldown, không fake query database |',
            '| NFR ↔ kiểm về sau | SIM-COM-12 đã đặt dataset/load/RPO/RTO/retention cụ thể cho demo. Chưa đo; backup quiesced và restore isolated phải được kiểm thật sau implementation |','',
            '## Handoff44Screen IDs','',
            'Danh sách là hỗ trợ endpoint ở mức Screen ID. API phụ assigned-customer052…055 chưa có allocation màn hình riêng; nối hành động thực theo request drawer/field scope khi code và kiểm lại AC, không nhận là UI evidence mới. Error state là dùng chung, không tạo endpoint giả.','',
            '| Screen | Tên | API support |','|---|---|---|']
    lines += ['| '+s['screen']+' | '+s['name']+' | '+(', '.join(s['api_ids']) or 'Shared error contract')+' |' for s in screens]
    lines+=['','## Các mục còn mở trước code','',
            '- API/RTM là hỗ trợ thiết kế Draft-Simulated, TC Planned, implementation Not Started/product Not Run.Tại snapshot P06-06 có15direct-BRL gap paths/13coreScreen gaps; P08 review bổ sung BRL-039 và [disposition core](../04-requirements-specification/CORE_GATE_BASELINE.md), hiện raw6BRL gaps gồm1core dependency/5noncore.13coreScreen/10coreAPI path hỗ trợ giữ exact link thật, không tự tạo ID để xóa Planned.',
            '- P08 đã promote FR-004 valid request thành BRL-039/UC015-R4 từ SIM-COM-01.24OQ chưa Closed; làm rõ mô phỏng chỉ phần contract, policy/adoption/full-scope/owner approval vẫn cần disposition. Không nhận mọi FR của một story đã được từng AC nghiệm thu.',
            '- Review lại68Must/acceptance roll-up và7nhóm finding của P08 theo inputs mới; target NFR là mục tiêu chưa đo. Snapshot/checker gate cũ có assumption API chưa tồn tại, cần cập nhật rồi review thực, không chạy nguyên checker cũ hoặc chỉ đổi cờ Ready.',
            '- Trước P09: khóa runtime/library versions, bootstrap grants/person identity, cấu hình secret/adapter/fixture, Mongo replica set, phương án single shared fence và backup trên môi trường demo. Đây là điều kiện triển khai, không cài dịch vụ trong P06-06. Sau code mới kiểm API/schema binding/authz/concurrency/replay/load/restore/SimulatedUAT.',
            '', 'Kết luận: reviewed trong phạm vi thiết kế core,15loại có source và previews; hợp đồng giao dịch đủ để review gate mới. Giữ Design System/prototype hiện có; không tự chạy gate hoặc bắt đầu code ứng dụng trong lượt này.','']
    return {ROOT/(BASE+'system-design-review.json'):(json.dumps(model,ensure_ascii=False,indent=2)+'\n').encode('utf-8'),ROOT/(BASE+'SYSTEM_DESIGN_REVIEW.md'):'\n'.join(lines).encode('utf-8')}
def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');a=p.parse_args()
    for path,data in build().items():
        if a.check:assert path.read_bytes().replace(b'\r\n',b'\n')==data,'Stale '+str(path)
        else:path.write_bytes(data)
    print('Passed15 diagram type inventories /44 Screen bridges /27 single-System-final activities; design only, not product tests.')
if __name__=='__main__':main()
