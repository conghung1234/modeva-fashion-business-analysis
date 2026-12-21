"""Validate/render simulated P04-03/04 use cases; no application code."""
import argparse
import json
import os
from pathlib import Path
from requirements_pipeline import load_validate as catalogue_rows, values
from specification_pipeline import load_access, load_data, ROLES

ROOT = Path(__file__).resolve().parents[1]
SPEC = ROOT / 'docs/04-requirements-specification'
OUT = SPEC / 'use-cases'
SOURCE = SPEC / 'use-cases.json'
GOALS = [
    'Đăng ký tài khoản khách hàng', 'Đăng nhập vào phạm vi được cấp',
    'Đăng xuất phiên hiện tại', 'Quản lý hồ sơ và địa chỉ hiện hành',
    'Khám phá danh mục và thông tin công bố', 'Tìm kiếm và thu hẹp sản phẩm',
    'Xem chi tiết và chọn biến thể', 'Quản lý giỏ theo SKU',
    'Xem báo giá và xét mã ưu đãi core', 'Checkout và xác nhận tạo đơn',
    'Thanh toán online mô phỏng', 'Xem lịch sử đơn của tài khoản',
    'Theo dõi chi tiết và tiến độ đơn',
    'Quản lý sản phẩm và nội dung công bố',
    'Tiếp nhận, bàn giao việc và xử lý đơn',
    'Chuẩn bị và bàn giao hàng',
    'Yêu cầu hủy và xác minh kết quả',
    'Tiếp nhận và xử lý đổi trả',
    'Xét duyệt và hoàn tiền mô phỏng',
    'Nhận kho và kiểm nhận hàng',
    'Kiểm kê và điều chỉnh tồn có kiểm soát',
    'Quản lý khuyến mãi và quy tắc áp dụng',
    'Đối soát giao dịch tiền và COD',
    'Xem báo cáo, dashboard và xuất dữ liệu',
    'Quản trị nhân viên và tập quyền',
    'Bán hàng tại quầy dùng chung nguồn',
    'Xử lý phản ánh tranh lệch giao nhận',
]


def load_validate(model=None):
    rows = catalogue_rows()
    data, _ = load_data(rows)
    access = {a['code']: a for a in load_access(rows)['actions']}
    by_id = {r['Requirement_ID']: r for r in rows}
    model = json.loads(SOURCE.read_text(encoding='utf-8')) if model is None else model
    assert model['evidence_type'] == 'Simulated' and model['status'] == 'Draft/Proposed'
    items = model['use_cases']
    assert 13 <= len(items) <= 27
    assert [u['id'] for u in items] == [f'UC-{i:03}' for i in range(1, len(items)+1)]
    known_data = {e['name'] for e in data['entities']}
    for i, u in enumerate(items):
        assert u['name'] == GOALS[i], (u['id'], 'goal changed without reviewed allocation')
        assert all(u[k] for k in ['description', 'primary', 'trigger', 'preconditions', 'postconditions',
                                  'requirements', 'processes', 'actions', 'questions', 'main',
                                  'alternatives', 'exceptions', 'rules', 'acceptance', 'data', 'boundary'])
        assert set(u['primary']) <= set(ROLES) and len(u['primary']) == len(set(u['primary']))
        assert set(u['secondary']) <= {'Payment mock', 'Carrier mock'}, (u['id'], 'internal handler is not external actor')
        assert len(u['preconditions']) >= 2 and set(u['postconditions']) == {'success', 'minimal'}
        assert 4 <= len(u['main']) <= 10 and all(set(x) == {'actor', 'system'} and all(x.values()) for x in u['main'])
        assert len(u['alternatives']) >= 2 and len(u['exceptions']) >= 2
        for branch in u['alternatives'] + u['exceptions']:
            assert set(branch) == {'at', 'condition', 'steps', 'ends'} and all(branch.values())
            assert 1 <= branch['at'] <= len(u['main']) and len(branch['steps']) >= 2
        assert len(set(u['requirements'])) == len(u['requirements'])
        assert all(r in by_id and by_id[r]['Classification'] in {'FR', 'NFR'} for r in u['requirements'])
        assert any(by_id[r]['Classification'] == 'FR' for r in u['requirements'])
        for code in u['actions']:
            assert code in access and set(access[code]['fr']) & set(u['requirements']), (u['id'], code)
        for role in u['primary']:
            assert any(access[code]['execution'] == 'human' and access[code]['grants'][role] != 'D'
                       for code in u['actions']), (u['id'], role, 'no relevant candidate entry action')
        for pid in u['processes']:
            assert (ROOT / 'docs/03-business-process-analysis/processes' / (pid+'.md')).exists()
        for oq in u['questions']:
            assert f'id="{oq.lower()}"' in (ROOT/'docs/02-requirement-elicitation/OPEN_QUESTIONS_LOG.md').read_text(encoding='utf-8')
        assert set(u['data']) == {'read', 'write'} and set(u['data']['read'] + u['data']['write']) <= known_data
        if i < 9:
            assert not set(u['data']['write']) & {'StockBalance', 'StockReservation', 'VoucherUsage', 'Order', 'MoneyEvent'}
        assert len(u['rules']) >= 3
        for rule in u['rules']:
            assert rule['text'] and rule['fr'] and set(rule['fr']) <= set(u['requirements'])
        assert [a['kind'] for a in u['acceptance']] == ['positive', 'negative', 'boundary']
        assert all(set(a) == {'kind', 'given', 'when', 'then'} and all(a.values()) for a in u['acceptance'])
    deferred=model.get('deferred_uc_details',[])
    assert {d['fr'] for d in deferred}=={'FR-034','FR-035','FR-036','FR-038','FR-039'}
    assert all(d['reason'] and by_id[d['fr']]['Release_Scope']!='Core' for d in deferred)
    if len(items)==27:
        covered={r for u in items for r in u['requirements'] if r.startswith('FR-')}
        all_fr={r['Requirement_ID'] for r in rows if r['Classification']=='FR'}
        core_fr={r['Requirement_ID'] for r in rows if r['Classification']=='FR' and r['Release_Scope']=='Core'}
        assert core_fr<=covered and covered|{d['fr'] for d in deferred}==all_fr
        assert not covered & {d['fr'] for d in deferred}
    return rows, model


def req_link(rid):
    return f'[{rid}](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{rid.lower()})'


def ancestors(ids, by_id):
    found = set()
    def walk(rid):
        for parent in values(by_id[rid]['Parent_Requirements']):
            if parent not in found:
                found.add(parent)
                walk(parent)
    for rid in ids:
        walk(rid)
    return sorted(found)


def published_story_trace(uid):
    path=SPEC/'web-core-stories.json'
    if not path.exists():return [],[]
    related=[s for s in json.loads(path.read_text(encoding='utf-8'))['stories'] if uid in s['uc']]
    return [s['id'] for s in related],[a['id'] for s in related for a in s['criteria']]


def render_uc(u, rows):
    by_id = {r['Requirement_ID']: r for r in rows}
    fr = [r for r in u['requirements'] if r.startswith('FR-')]
    priority = sorted({by_id[r]['Priority'] for r in fr})
    text = f'''# {u['id']} — {u['name']}

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-{9+int(u['id'][3:]):03} |
| Use Case ID | {u['id']} |
| Use Case Name | {u['name']} |
| Version / ngày / phần | 0.1 / 2026-12-20 / {'P04-03' if int(u['id'][3:])<=13 else 'P04-04'} |
| Trạng thái | Draft/Proposed — mô phỏng phục vụ học tập, chưa baseline/phê duyệt/triển khai |
| Primary Actor | {', '.join(u['primary'])} |
| Secondary Actor | {', '.join(u['secondary']) or 'Không; handler nội bộ thuộc MODEVA, không external actor'} |
| Trigger | {u['trigger']} |
| Priority | {', '.join(priority)} theo FR nguồn; không phê duyệt effort hoặc scope mới |
| Implementation Status / Test Result | Not Started / Not Run |

## Description và ranh giới

{u['description']}

{u['boundary']}

Nguồn nghiệp vụ và toàn bộ tình huống dưới đây **mô phỏng**. Áp dụng [quy ước UC và phạm vi trace](README.md), [SRS](../SRS.md), [FRD](../FRD.md), [matrix quyền](../ROLE_PERMISSION_MATRIX.md). Actor tham gia không tự có mọi action; ô C thiếu policy/authority/reviewer thì deny/chờ. Không code hoặc kết quả test sản phẩm trong UC này.

## Preconditions

'''
    text += ''.join(f'{i}. {x}\n' for i, x in enumerate(u['preconditions'], 1))
    text += f"\n## Postconditions\n\n**Success guarantee:** {u['postconditions']['success']}\n\n**Minimal guarantee / chưa thành công:** {u['postconditions']['minimal']}\n"
    text += '\n## Main Success Scenario\n\nLuồng thuận lợi giả định các policy cần thiết đã được chốt trước vận hành; không hàm ý OQ đã đóng.\n\n| Bước | Actor | MODEVA |\n|---|---|---|\n'
    for i, step in enumerate(u['main'], 1):
        text += f"| {i} | {step['actor']} | {step['system']} |\n"
    for key, title, prefix in [('alternatives', 'Alternative Flows', 'A'), ('exceptions', 'Exception Flows', 'E')]:
        text += f'\n## {title}\n'
        for i, branch in enumerate(u[key], 1):
            text += f"\n### {prefix}{i} — tại bước {branch['at']}: {branch['condition']}\n\n"
            text += ''.join(f'{n}. {s}\n' for n, s in enumerate(branch['steps'], 1))
            text += f"\n**Điểm kết thúc/tiếp tục:** {branch['ends']}\n"
    from rules_pipeline import links_for_refs
    text += '\n## Business Rules và liên kết BRL\n\nBRL canonical đã cấp tại P04-07, dẫn theo từng mệnh đề dưới đây; nhãn R1… vẫn cục bộ. Nội dung nguồn giữ nguyên, rule Draft/Proposed không đóng OQ.\n'
    for i, rule in enumerate(u['rules'], 1):
        text += f"\n- R{i}: {rule['text']} Nguồn: {', '.join(req_link(r) for r in rule['fr'])}. Canonical: {links_for_refs([u['id']+'/R'+str(i)], '../')}.\n"
    text += '\n## Related Requirements, nguồn và dữ liệu\n\n'
    text += '**FR/NFR trực tiếp:** ' + ', '.join(req_link(r) for r in u['requirements']) + '.\n\n'
    text += '**SHR/BR suy theo Parent_Requirements:** ' + ', '.join(req_link(r) for r in ancestors(u['requirements'], by_id)) + '.\n\n'
    bos = sorted({bo for r in u['requirements'] for bo in values(by_id[r]['Related_Business_Objective'])})
    text += '**BO liên quan:** ' + ', '.join(f'[{bo}](../../01-project-initiation/BUSINESS_OBJECTIVES.md)' for bo in bos) + '.\n\n'
    sources = sorted({s for r in fr for s in values(by_id[r]['Source'])})
    links = []
    for source in sources:
        name, sep, anchor = source.partition('#')
        rel = Path(os.path.relpath((ROOT/'docs/02-requirement-elicitation'/name).resolve(), OUT)).as_posix()
        links.append(f'[{source}]({rel+sep+anchor})')
    text += '**Nguồn trực tiếp giữ từ CSV:** ' + '; '.join(links) + '. Phân tích UC dẫn xuất, không nghiên cứu độc lập xác nhận nguồn mô phỏng.\n\n'
    text += '**Process:** ' + ', '.join(f'[{p}](../../03-business-process-analysis/processes/{p}.md)' for p in u['processes']) + '.\n\n'
    text += '**Permission actions:** ' + ', '.join(f'[{a}](../ROLE_PERMISSION_MATRIX.md#action-{a.replace(".","-")})' for a in u['actions']) + '. Không tự grant mọi primary actor trên mọi action.\n\n'
    for key, label in [('read', 'Đọc trong phạm vi'), ('write', 'Tác động dự kiến có kiểm soát')]:
        text += f'**{label}:** ' + (', '.join(f'[{n}](../DATA_DICTIONARY.md#data-{n.lower()})' for n in u['data'][key]) or 'Không ghi nghiệp vụ') + '.\n\n'
    text += '**OQ trực tiếp/bối cảnh cần giữ:** ' + ', '.join(f'[{q}](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#{q.lower()})' for q in u['questions']) + '. Không đóng OQ bằng luồng giả định thuận lợi.\n'
    stories,criteria=published_story_trace(u['id'])
    text += '\n## Acceptance Criteria — Gherkin dự thảo\n\n'
    if criteria:
        text += '**AC canonical liên quan:** '+', '.join(f'[{aid}](../ACCEPTANCE_CRITERIA.md#{aid.lower()})' for aid in criteria)+'.\n\n'
        text += '**User Stories liên quan:** '+', '.join(f'[{sid}](../user-stories/{sid}.md)' for sid in stories)+'.\n\n'
        scope_note='AC đã cấp gồm phần khách/vận hành liên quan, chưa là toàn bộ thiết kế TC hoặc kết quả test.' if any(int(sid[3:])>20 for sid in stories) else 'AC ở P04-05 chỉ phần khách hàng liên quan, chưa thay toàn bộ tiêu chí vận hành.'
        text += 'Ba scenario cục bộ dưới đây giữ để đọc UC, không là AC mới hoặc kết quả test. '+scope_note+' Screen/API/TC/Implementation chi tiết còn Planned.\n\n'
    else:
        text += '**AC canonical cho phạm vi UC này: Planned.** Ba scenario dưới đây có expected behavior để review, không cấp AC-NNN/TC-NNN hoặc ghi test Passed. US/Screen/API/TC/Implementation chi tiết còn Planned.\n\n'
    for a in u['acceptance']:
        text += f"```gherkin\nScenario: {u['id']} {a['kind']} — mô phỏng, Not Run\n  Given {a['given']}\n  When {a['when']}\n  Then {a['then']}\n```\n\n"
    return text.rstrip() + '\n'


def render_index(model):
    items = model['use_cases']
    text = f'''# MODEVA — Use Case Register và quy ước đặc tả

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-009 |
| Version / ngày | 0.2 / 2026-12-20 |
| Phần / trạng thái | P04-03/04 / Draft/Proposed, mô phỏng phục vụ học tập |
| Đã đặc tả | {len(items)}/27 UC theo phạm vi ưu tiên thiết kế core; không phải toàn Phase4 |

**Mô phỏng phục vụ học tập.** Đọc [ID conventions](../ID_CONVENTIONS.md), [SRS](../SRS.md), [FRD](../FRD.md), [quyền](../ROLE_PERMISSION_MATRIX.md), [data](../DATA_DICTIONARY.md) và process theo từng UC. Catalogue80 ID/priority/status/release/OQ không bị sửa để khớp UC. Nguồn chuẩn đặc tả là [use-cases.json](../use-cases.json); [pipeline](../../../scripts/use_case_pipeline.py) sinh/kiểm index và UC, không ứng dụng.

## Ranh giới và quy ước

- UC là mục tiêu actor, không một UC cho mỗi nút/API/bước kỹ thuật. Khám phá danh mục/chính sách (không cần truy vấn cụ thể) khác tìm kiếm/lọc có chủ đích; cả hai tái dùng FR-002, không cộng thành2 FR. Đăng xuất có mục tiêu chấm dứt quyền phiên, không thay thu hồi mọi phiên khi chưa có policy.
- Mỗi UC đủ16 trường Phase4, có main, alternative/exception gắn bước và điểm tiếp tục/kết thúc; postcondition tách success/minimal. Các nhánh giả định policy đã đủ không phải policy đã được duyệt.
- Business Rules và Gherkin được viết đầy đủ tại mỗi UC. BRL/AC toàn cục còn **Planned** ở phần sau; nhãn R cục bộ/scenario UC không được tính vào30 BRL/40 US/100 TC. Khi lập catalogue chính thức phải deduplicate/cấp ID và nối lại UC, không mất mệnh đề đang có.
- Priority lấy từ FR, không suy từ UC numbering; Parent_Requirements suy SHR/BR, BO theo CSV; giữ source gốc. US/Screen/API/TC/RTM Excel/Implementation chi tiết Planned; product Test Result Not Run.
-6 app role đúng nguồn, Owner/Admin cùng người; ORD subset Sales Staff, không thêm role hoặc reviewer. System handler ở trong boundary, Payment mock là external actor chứ không role thứ7. Guest khác Customer, không tự kế thừa quyền tài khoản; proof/checkout/quota/persistence/merge còn OQ, C chưa đủ điều kiện thì deny/chờ.
- Giỏ/xem/quote chưa giữ SKU/tiền/quota. Chốt đơn chung SKU/quota/snapshot; query cũ không bảo đảm thắng. Đơn/tiền/tồn/giao/việc chờ tách nhau, không tạo trạng thái đơn thứ9. Không ghi thành công khi kết quả chưa rõ hoặc dùng return page thay nguồn thu.

## Register hiện vật đã có

| ID / mục tiêu | Primary actor | FR trực tiếp | Trạng thái |
|---|---|---|---|
'''
    text = text.replace('\n-6 ', '\n- 6 ')
    if (SPEC/'web-core-stories.json').exists():
        text=text.replace('BRL/AC toàn cục còn **Planned** ở phần sau','BRL canonical còn **Planned**; AC đã cấp ở [P04-05/06](../ACCEPTANCE_CRITERIA.md), không tự thành test Passed')
        text=text.replace('US/Screen/API/TC/RTM Excel/Implementation chi tiết Planned','US khách/vận hành có ở [register P04-05/06](../user-stories/README.md); Screen/API/TC/RTM Excel/Implementation chi tiết Planned')
    for u in items:
        text += f"| [{u['id']} — {u['name']}]({u['id']}.md) | {', '.join(u['primary'])} | {', '.join(r for r in u['requirements'] if r.startswith('FR-'))} | Draft/Proposed; implementation Not Started; tests Not Run |\n"
    text += '\n## Phần để sau theo yêu cầu đẩy nhanh tới thiết kế web\n\nNgười dùng cho phép bỏ qua phần chưa cần ngay. Chỉ hoãn **UC chi tiết** của5 FR ngoài core dưới đây; catalogue/SRS/FRD/full scope vẫn giữ, không đổi release hoặc tuyên bố đã triển khai. Khi chọn phát hành những chức năng này phải bổ sung UC/AC/design tương ứng trước code.\n\n| FR | Lý do hoãn UC chi tiết |\n|---|---|\n'
    for deferred in model['deferred_uc_details']:
        text += f"| {req_link(deferred['fr'])} | {deferred['reason']} |\n"
    text += '\nUC-014…027 là nhóm vận hành P04-04. Các file chưa được ghi trong register vẫn chưa hoàn thành; chỉ chốt P04-04 khi đủ27. BRL/AC canonical và các phần tiếp theo vẫn Planned đúng phần. Không code trước gate Phase8.\n'
    if (SPEC/'web-core-stories.json').exists():
        text=text.replace('BRL/AC canonical và các phần tiếp theo vẫn Planned đúng phần.','BRL canonical vẫn Planned; AC khách đã cấp ở P04-05, AC khác giữ đúng phần.')
    if len(items) >= 13:
        text += '\n[Sơ đồ tổng quan MODEVA](../../../diagrams/uml/use-cases.svg), [bản chi tiết13 UC](../../../diagrams/uml/use-cases-details.svg), [nguồn UML chỉnh sửa](../../../diagrams/uml/use-cases.puml) và [hướng dẫn/phạm vi kiểm](../../../diagrams/uml/README.md). Bản tổng quan có mục tiêu Planned, không tăng số UC đã đặc tả. Bản chi tiết có hai view cùng hệ thống; lặp hình một UC không tạo thêm định nghĩa.\n'
    text=text.replace('BRL canonical còn **Planned**; AC đã cấp ở [P04-05/06](../ACCEPTANCE_CRITERIA.md), không tự thành test Passed', 'BRL canonical đã cấp ở [P04-07](../BUSINESS_RULES_CATALOGUE.md); AC đã cấp ở [P04-05/06](../ACCEPTANCE_CRITERIA.md), không tự thành test Passed')
    text=text.replace('Khi lập catalogue chính thức phải deduplicate/cấp ID và nối lại UC, không mất mệnh đề đang có.', 'P04-07 nhóm81 mệnh đề nguồn thành38 BRL; review P08 bổ sung UC-015/R4 và BRL-039 cho request, giữ mã nguồn cũ.')
    text=text.replace('BRL canonical vẫn Planned; AC khách đã cấp ở P04-05, AC khác giữ đúng phần.', 'BRL-001…039 và AC-001…120 đã cấp, xem liên kết từng UC; các phần thiết kế/TC còn Planned.')
    text=text.replace('Screen/API/TC/RTM Excel/Implementation chi tiết Planned', 'Screen/API/TC Planned; [RTM/Excel P04-07](../RTM.md) đã có; Implementation Not Started')
    return text


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--write', action='store_true')
    p.add_argument('--check', action='store_true')
    args = p.parse_args()
    assert args.write != args.check
    rows, model = load_validate()
    expected = {'README.md': render_index(model)}
    expected.update({u['id']+'.md': render_uc(u, rows) for u in model['use_cases']})
    OUT.mkdir(parents=True, exist_ok=True)
    assert not {p.name for p in OUT.glob('UC-*.md')} - set(expected)
    for name, content in expected.items():
        if args.write:
            (OUT/name).write_text(content, encoding='utf-8')
        else:
            assert (OUT/name).read_text(encoding='utf-8') == content, name+' differs from source'
    print(f"Passed: {len(model['use_cases'])} unique ordered UC with16 source fields, branch anchors, rules,3 Gherkin directions, known actors/requirements/data/permissions/process/OQ and matching views. Product tests Not Run.")


if __name__ == '__main__':
    main()
