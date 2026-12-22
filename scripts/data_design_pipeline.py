from change_overlay import append_change
"""Validate/generate P06-02 design documents only. Never connects to MongoDB."""
import argparse
import json
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/06-system-design'
SOURCE=OUT/'mongo-data-model.json'
START='<!-- data-design:start -->'
END='<!-- data-design:end -->'


def require(condition,message):
    if not condition:raise ValueError(message)


def load():
    return json.loads(SOURCE.read_text(encoding='utf-8'))


def named(rows):
    result={r['name']:r for r in rows}
    require(len(result)==len(rows),'Duplicate model name')
    return result


def type_base(t):
    return t[len('Nullable'):] if t.startswith('Nullable') else t


def validate(d):
    require(d['database']=='MongoDB' and d['evidence_type']=='Simulated','MongoDB/simulation required')
    shapes=named(d['shapes']); collections=named(d['collections']); common=named(d['common_fields'])
    primitives={'ObjectId','String','Int32','Int64','Bool','Date','MoneyVND','Qty','SignedQty'}
    def valid_type(t,stack=()):
        t=type_base(t)
        if t.startswith('List<') and t.endswith('>'):return valid_type(t[5:-1],stack)
        if t.startswith('Ref<') and t.endswith('>'):
            require(t[4:-1] in collections,'Unknown reference: '+t);return
        if t.startswith('Shape<') and t.endswith('>'):
            key=t[6:-1];require(key in shapes and key not in stack,'Unknown/cyclic shape: '+t)
            for f in shapes[key]['fields']:valid_type(f['type'],stack+(key,))
            return
        if t.startswith('Enum<') and t.endswith('>'):
            vals=t[5:-1].split(',');require(len(vals)==len(set(vals)) and all(vals),'Invalid enum');return
        require(t in primitives,'Unknown type: '+t)
    for block in [{'fields':d['common_fields']},*shapes.values(),*collections.values()]:
        fields=named(block['fields'])
        for f in fields.values():
            require(f['presence'] in {'R','C','N'} and f['privacy'] in {'public','internal','personal','secret'},'Invalid field metadata')
            require(bool(f['rule']),'Empty field rule'); valid_type(f['type'])
        if 'immutable' in block:require(not(set(fields)&set(common)),'Collection shadows common fields')
    def path_exists(c,path):
        parts=path.split('.'); fs={**common,**named(collections[c]['fields'])}
        for i,key in enumerate(parts):
            if key not in fs:return False
            t=type_base(fs[key]['type'])
            if i<len(parts)-1:
                if t.startswith('List<'):t=t[5:-1]
                if not t.startswith('Shape<'):return False
                fs=named(shapes[t[6:-1]]['fields'])
        return True
    for c in collections.values():
        ids=[i['name'] for i in c['indexes']]
        require(len(ids)==len(set(ids)),'Duplicate index name')
        for idx in c['indexes']:
            require(idx['keys'] and all(path_exists(c['name'],p) for p in idx['keys']),'Invalid index path')
            require(all(x in (-1,1) for x in idx['keys'].values()),'Invalid index order')
            if idx['partial']:require(all(path_exists(c['name'],p) for p in idx['partial']),'Invalid partial filter path')
    logical=json.loads((ROOT/'docs/04-requirements-specification/analysis-data-model.json').read_text(encoding='utf-8'))
    got=[r['concept'] for r in d['logical_mapping']]
    require(len(got)==len(set(got)) and set(got)=={x['name'] for x in logical['entities']},'Logical mapping missing/duplicate')
    prompt_expected='Users Roles Permissions Customers Addresses Categories Products ProductVariants ProductImages Sizes Colors Inventory InventoryTransactions Suppliers PurchaseOrders PurchaseOrderItems Carts CartItems Orders OrderItems Payments Shipments Promotions Coupons CouponUsages ReturnRequests ReturnItems Refunds Reviews Wishlists Notifications AuditLogs'.split()
    got=[r['entity'] for r in d['prompt_mapping']]
    require(len(got)==len(set(got)) and set(got)==set(prompt_expected),'Prompt entity coverage mismatch')
    rules=json.loads((ROOT/'docs/04-requirements-specification/business-rules.json').read_text(encoding='utf-8'))['rules']
    got=[r for group in d['rule_coverage'] for r in group['ids']]
    require(len(got)==len(set(got)) and set(got)=={r['id'] for r in rules},'Rule coverage mismatch')
    immutable={c['name'] for c in collections.values() if c['immutable']}
    for action in d['crud_actions']:
        for k in ['create','read','update','delete']:
            require(all(p.split('.')[0] in collections for p in action[k]),'CRUD unknown collection')
        require(not(immutable & set(action['update']+action['delete'])),'Immutable collection mutated')
    require({'stockMovements','moneyEvents','auditLogs','policies'}<=immutable,'Ledger/policy must be immutable')
    require(named(collections['inventory']['fields'])['q']['type']=='Qty','Invalid stock quantity')
    for c in collections.values():
        for f in c['fields']:
            require('double' not in f['type'].lower() and 'float' not in f['type'].lower(),'Binary floating-point not allowed')
    return shapes,collections


def link_type(t):
    def rep_shape(m):return 'Shape → ['+m[1]+'](#shape-'+m[1].lower()+')'
    def rep_ref(m):return 'Ref → ['+m[1]+'](#collection-'+m[1].lower()+')'
    result=re.sub(r'Shape<([^>]+)>',rep_shape,re.sub(r'Ref<([^>]+)>',rep_ref,t))
    return result.replace('Nullable','Nullable ').replace('<','&lt;').replace('>','&gt;').replace('|',' / ')


def dictionary(d):
    rows=['# MODEVA — Data Dictionary thiết kế MongoDB','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-100 |',f"| Phần / phiên bản | P06-02 / {d['version']} |",'| Ngày / trạng thái | 2026-12-20 / Draft-Proposed |','| Bằng chứng | **MÔ PHỎNG phục vụ học tập; chưa tạo collection, validator, index hoặc dữ liệu trên database** |','','Nguồn sửa [mongo-data-model.json](mongo-data-model.json), sinh/kiểm qua [pipeline](../../scripts/data_design_pipeline.py). [Thiết kế và transaction](DATABASE_DESIGN.md). Tài liệu này cụ thể hóa [từ điển logic P04](../04-requirements-specification/DATA_DICTIONARY.md), không ghi đè nguồn phân tích.','','## Quy ước kiểu và có mặt','','R: key bắt buộc; C: chỉ bắt buộc khi điều kiện ghi trong rule áp dụng; N: tùy chọn. `NullableX` cho phép giá trị null có ý nghĩa, không tự biến thành0/rỗng. Các key trong shape có R vẫn phải có (có thể null nếu Nullable); điều kiện liên field/kind được kiểm ở server và schema validator phù hợp. Không nhận field thừa ngoài allowlist, không dùng `Record` không định nghĩa cho dữ liệu nghiệp vụ.','','| Kiểu | Lưu / quy tắc |','|---|---|','| ObjectId / Ref | BSON objectId; Ref trỏ `_id` của collection được dẫn. Không có FK/cascade tự động; server kiểm cùng transaction khi cần |','| String | BSON string Unicode; key/slug/code chuẩn hóa theo policy chưa baseline. Mặc định tối đa2000 ký tự đề xuất kỹ thuật |','| Int32 / Int64 | BSON int / long, số nguyên đúng miền kiểu; version/counter không âm. Không ép Long sang JS Number làm mất chính xác |','| MoneyVND | BSON long, đơn vị1 VNĐ; server tính BigInt/64-bit có kiểm tràn, DTO chuỗi số thập phân, không Number/double để tính tiền. Giá trị không âm; yêu cầu hoàn/thu thực dương theo loại |','| Qty / SignedQty | BSON long; Qty nguyên không âm (line yêu cầu/chốt >0 theo rule); SignedQty dùng delta có dấu. Cộng/trừ cũng kiểm tràn |','| Date / Bool | BSON date UTC / bool; occurredAt khác recordedAt. Timezone/cut-off nghiệp vụ chưa được tự chốt |','| Enum / Shape / List | Giá trị enum chính xác / object theo shape / array bounded. Tính duy nhất các entry trong một array do server kiểm, không nhờ unique multikey index |','','Ví dụ tiền nguồn là mô phỏng250000 VNĐ, khi truyền qua DTO dự kiến `"250000"`; không phải dữ liệu đã insert. ID BSON minh họa có thể dùng24 hex `000000000000000000000001`; ví dụ `SIM-*` là business/source key. Không có secret/PII thật trong source.','','## Field chung — kế thừa vào từng collection','','Mỗi collection bên dưới có đầy đủ các field chung này; các shape nhúng không tự có chúng. Với append-only, version cố định lúc tạo; với projection/current state, version dùng guard tăng khi ghi. `_id` duy nhất mặc định; sourceRef/actor/occurredAt vẫn cần bằng chứng hợp lệ theo loại.','']
    def fields_table(fields):
        rows.extend(['| Field | Kiểu / tham chiếu | Có mặt | Phân loại | Validation / ý nghĩa |','|---|---|---|---|---|'])
        for f in fields:
            rows.append('| '+ ' | '.join([f['name'],link_type(f['type']),f['presence'],f['privacy'],f['rule'].replace('|',' / ')])+' |')
        rows.append('')
    fields_table(d['common_fields'])
    rows+=['## Collection và field cấp gốc','']
    for c in d['collections']:
        rows += [f'<a id="collection-{c["name"].lower()}"></a>',f'### {c["name"]}', '',c['meaning']+(' **Append-only.**' if c['immutable'] else ' Ghi qua use case có quyền/bản/nguồn.')+' Kế thừa toàn bộ field chung.','']
        fields_table(c['fields'])
    rows+=['## Shape nhúng — field lồng nhau dùng lại','']
    for s in d['shapes']:
        rows += [f'<a id="shape-{s["name"].lower()}"></a>',f'### {s["name"]}','',s['meaning'],'']
        fields_table(s['fields'])
    fields=sum(len(c['fields']) for c in d['collections'])+sum(len(s['fields']) for s in d['shapes'])+len(d['common_fields'])
    rows += ['## Độ bao phủ và giới hạn','',f"{len(d['collections'])} collection đề xuất +{len(d['shapes'])} shape nhúng, {fields} định nghĩa field (field chung chỉ đếm một lần; không tính thành chức năng/test). Mọi `Shape` và `Ref` được checker resolve; từng collection còn kế thừa8 field chung. Giới hạn array/text và ràng buộc liên field theo [Database Design](DATABASE_DESIGN.md); ví dụ/code nguồn không chứng minh schema validator hoặc MongoDB thực thi Passed.",'']
    return '\n'.join(rows)


def design_tables(d):
    rows=[START,'','## Danh mục collection / khóa / đường đọc','', '| Collection | Vai trò / vòng đời | Index bổ sung ngoài `_id` (đề xuất, chưa tạo) |','|---|---|---|']
    for c in d['collections']:
        indexes=[]
        for ix in c['indexes']:
            detail=f"{ix['name']}: "+', '.join(f'{p}:{v}' for p,v in ix['keys'].items())+(' UNIQUE' if ix['unique'] else '')
            if ix['partial']:detail+='; partial '+json.dumps(ix['partial'],ensure_ascii=False,separators=(',',':'))
            indexes.append(detail+' — '+ix['purpose'])
        rows.append(f"| [{c['name']}](DATA_DICTIONARY.md#collection-{c['name'].lower()}) | {c['meaning']} {'Append-only.' if c['immutable'] else 'Current state/projection có version.'} | {'<br/>'.join(indexes)} |")
    rows += ['','## Toàn bộ thực thể gợi ý Phase6','', '| Thực thể nguồn prompt | Xử lý trong MongoDB/core |','|---|---|']
    rows += [f"| {x['entity']} | {x['decision']} |" for x in d['prompt_mapping']]
    rows += ['','## Bridge46 khái niệm phân tích','', '| Khái niệm nguồn | Mức | Lưu / suy ra | Lý do |','|---|---|---|---|']
    rows += [f"| {x['concept']} | {x['status']} | {x['storage']} | {x['reason']} |" for x in d['logical_mapping']]
    rows += ['','## Rà BRL canonical theo thiết kế','', 'Đây là coverage thiết kế, không nối thêm BRL vào RTM để che gap hoặc tuyên bố policy đã Approved. Rule ngoài core được bảo toàn/đánh dấu hoãn, chưa triển khai chỉ vì có field liên quan.','', '| BRL | Thành phần / dữ liệu | Guard / giới hạn |','|---|---|---|']
    rows += [f"| {', '.join(x['ids'])} | {x['design']} | {x['guard']} |" for x in d['rule_coverage']]
    limits=d['technical_limits']
    rows += ['','## Giới hạn kỹ thuật đề xuất cho demo','',f"Document ứng dụng tối đa{limits['documentBytes']} byte đề xuất, nhỏ hơn trần BSON; mặc định array tối đa{limits['defaultArrayItems']} mục/string{limits['defaultStringChars']} ký tự. Đây là guard kỹ thuật Proposed, không dữ liệu khảo sát hoặc policy thương mại được duyệt. Không cắt bỏ lịch sử khi chạm giới hạn: từ chối thay đổi với việc cần xử lý/thiết kế lưu trữ mở rộng; không báo success giả.",'','| Override | Tối đa |','|---|---|']
    rows += [f'| {p} | {v} |' for p,v in {**limits['arrayOverrides'],**limits['textOverrides']}.items()]
    rows += ['',END]
    return '\n'.join(rows)


def crud_appendix(d=None):
    d=d or load()
    rows=['','## Refinement P06-02 — tác động lên MongoDB core','','**MÔ PHỎNG / Proposed.** Bảng41 FR/46 khái niệm phía trên giữ nguyên nguồn phân tích. [Thiết kế MongoDB](../06-system-design/DATABASE_DESIGN.md) và [field dictionary](../06-system-design/DATA_DICTIONARY.md) phân biệt collection/entry nhúng/query dẫn xuất; không là collection permission hoặc DDL đã chạy. Mapping đầy đủ46 khái niệm được ghi tại thiết kế, không ép một khái niệm thành một collection.','','| Nhóm use case core | C | R | U | D (path cụ thể) | Guard / transaction |','|---|---|---|---|---|---|']
    for a in d['crud_actions']:
        rows.append('| '+ ' | '.join([a['action'],*(', '.join(a[k]) or '—' for k in ['create','read','update','delete']),a['guard']])+' |')
    rows+=['','C/U còn bao gồm audit/operation phù hợp, không bắt mọi truy vấn tạo event. Policies/stockMovements/moneyEvents/auditLogs append-only, không U/D lịch sử. U orders gồm append revision/stageEvents/commercialAdjustments có nguồn; không sửa snapshot đã consent. D carts.lines[] chỉ xóa entry nháp của own context; không delete transaction parent. Full exchange/stacking/NCC/PO/wishlist/review/alert/export và conditional notification giữ backlog gốc, không thêm storage giả để gọi đủ core.','']
    return '\n'.join(rows)


def outputs(d):
    result={OUT/'DATA_DICTIONARY.md':dictionary(d)}
    p=OUT/'DATABASE_DESIGN.md'
    if p.exists():
        text=p.read_text(encoding='utf-8')
        require(text.count(START)==1 and text.count(END)==1,'Database Design generated markers missing')
        result[p]=text.split(START)[0]+design_tables(d)+text.split(END)[1]
    return result


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');args=p.parse_args()
    d=load();validate(d)
    out=outputs(d)
    for path,text in out.items():
        text=append_change(text,path,normalize=True)
        if args.write:path.write_text(text,encoding='utf-8')
        else:require(path.exists() and path.read_text(encoding='utf-8')==text,'Stale design view: '+path.name)
    count=sum(len(x['fields']) for x in d['collections']+d['shapes'])+len(d['common_fields'])
    print(f"Passed: {len(d['collections'])} collections / {len(d['shapes'])} shapes / {count} field definitions / 46 logical and 32 prompt mappings / canonical BRL; references, indexes, immutable CRUD and {len(out)} document views. Design only; database Not Run.")


if __name__=='__main__':main()
