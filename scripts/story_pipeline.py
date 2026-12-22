from change_overlay import append_change
"""Validate/render core customer and operational stories; documentation only."""
import argparse
import json
from pathlib import Path
from requirements_pipeline import load_validate as requirements
from specification_pipeline import load_access
from rules_pipeline import links_for_refs

ROOT=Path(__file__).resolve().parents[1]
SPEC=ROOT/'docs/04-requirements-specification'
OUT=SPEC/'user-stories'
SOURCE=SPEC/'web-core-stories.json'
GOALS=['Đăng ký tài khoản khách','Đăng nhập đúng phạm vi','Đăng xuất phiên hiện tại',
       'Cập nhật hồ sơ và địa chỉ hiện hành','Khám phá danh mục công khai','Tìm kiếm và lọc sản phẩm',
       'Xem chi tiết và chọn đúng biến thể','Quản lý giỏ theo SKU','Xem giá và xét một mã ưu đãi',
       'Xác nhận thông tin cho lần mua','Đặt hàng với kết quả có thể tra','Chọn COD và hiểu nghĩa vụ tiền',
       'Thanh toán online mô phỏng','Đọc chính sách và liên hệ','Xem lịch sử đơn của mình',
       'Theo dõi một đơn đã chứng minh quyền','Gửi yêu cầu hủy và biết kết quả','Gửi và theo dõi yêu cầu trả hàng',
       'Gửi đề nghị hoàn tiền từ case của mình','Phản ánh tranh lệch giao nhận',
       'Quản lý catalogue thực bán','Kiểm tra phản ánh giao nhận','Tiếp nhận yêu cầu mua đa kênh',
       'Bàn giao việc và người phụ trách','Xác nhận và xử lý đơn được giao','Sửa đơn theo field và mốc',
       'Soạn hàng theo đúng SKU','Bàn giao và ghi xuất một lần','Xét hủy và theo dõi chặn giao',
       'Kiểm nhận và xét điều kiện trả','Duyệt đề nghị hoàn mô phỏng','Thực hiện và tra hoàn mô phỏng',
       'Nhận kho và phân loại hàng','Kiểm kê và đề nghị điều chỉnh','Duyệt và áp điều chỉnh có căn cứ',
       'Quản lý khuyến mãi và quota core','Ghi thu quầy và đối soát COD','Bán tại quầy bằng nguồn chung',
       'Xem báo cáo và tra dòng nguồn','Quản trị nhân viên và tập quyền']


def load_validate():
    model=json.loads(SOURCE.read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['status']=='Draft/Proposed'
    rows=requirements();by_id={r['Requirement_ID']:r for r in rows}
    uc={u['id']:u for u in json.loads((SPEC/'use-cases.json').read_text(encoding='utf-8'))['use_cases']}
    access={a['code']:a for a in load_access(rows)['actions']}
    items=model['stories'];assert 20<=len(items)<=40
    assert [s['id'] for s in items]==[f'US-{i:03}' for i in range(1,len(items)+1)]
    all_ac=[]
    for i,s in enumerate(items):
        assert s['title']==GOALS[i]
        assert all(s[k] for k in ['roles','story','vi','fr','uc','local_rules','actions','entry','ui_scope','questions','criteria'])
        allowed={'Customer','Guest'} if i<20 else {'Admin','Store Manager','Sales Staff','Warehouse Staff'}
        assert set(s['roles'])<=allowed and len(set(s['roles']))==len(s['roles'])
        assert set(s['story'])=={'as_a','want','so_that'} and all(s['story'].values())
        assert len(set(s['fr']))==len(s['fr'])
        assert all(by_id[r]['Classification']=='FR' and by_id[r]['Release_Scope']=='Core' for r in s['fr'])
        assert all(uid in uc for uid in s['uc'])
        assert set(s['fr']) <= {r for uid in s['uc'] for r in uc[uid]['requirements']}
        assert all(any(role in uc[uid]['primary'] for uid in s['uc']) for role in s['roles'])
        for code in s['actions']:
            assert code in access and access[code]['execution']=='human'
            assert set(access[code]['fr']) & set(s['fr'])
        for role in s['roles']:
            assert any(access[code]['grants'][role]!='D' for code in s['actions']),(s['id'],role)
        for rule in s['local_rules']:
            assert rule['uc'] in s['uc'] and 1<=rule['number']<=len(uc[rule['uc']]['rules'])
        for q in s['questions']:
            assert f'id="{q.lower()}"' in (ROOT/'docs/02-requirement-elicitation/OPEN_QUESTIONS_LOG.md').read_text(encoding='utf-8')
        assert [a['kind'] for a in s['criteria']]==['positive','negative','boundary']
        for a in s['criteria']:
            assert set(a)=={'id','kind','given','when','then'} and all(a.values())
            all_ac.append(a['id'])
    assert all_ac==[f'AC-{i:03}' for i in range(1,len(items)*3+1)]
    if len(items)==40:
        assert {r for s in items for r in s['fr']}=={r['Requirement_ID'] for r in rows if r['Classification']=='FR' and r['Release_Scope']=='Core'}
    return model,uc


def fr_links(ids,prefix):
    return ', '.join(f'[{r}]({prefix}02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{r.lower()})' for r in ids)


def rule_refs(s,uc,prefix):
    return '; '.join(f'[{r["uc"]}]({prefix}use-cases/{r["uc"]}.md) / R{r["number"]}: '+uc[r['uc']]['rules'][r['number']-1]['text'] for r in s['local_rules'])


def render_story(s,uc):
    n=int(s['id'][3:]);role=', '.join(s['roles']);statement=s['story']
    scope='Guest conditional theo policy' if n<=20 else 'scope và ô C theo capability/policy'
    permission_note='Chỉ own/public/đúng action; ô C thiếu điều kiện thì deny/chờ. Customer/Guest không tự quyền staff/Admin.' if n<=20 else 'Theo từng action/object/field/mốc; request khác approve/execute. Ô C thiếu authority/policy/reviewer thì deny/chờ; Admin technical không tự quyền nghiệp vụ.'
    return f'''# {s['id']} — {s['title']}

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-{38+n:03} |
| Phần / ngày | {'P04-05' if n<=20 else 'P04-06'} / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| Vai trò / release | {role} / Core theo FR; {scope} |
| Implementation / Product Test Result | Not Started / Not Run |

**As a** {statement['as_a'].removeprefix('a ')}, **I want** to {statement['want']}, **so that** I can {statement['so_that']}.

**Diễn giải:** {s['vi']}

**Điều kiện/phạm vi:** {s['entry']}

**Điểm chạm gợi ý cho thiết kế:** {s['ui_scope']}. Đây là gợi ý nhóm màn hình, chưa Screen ID hoặc giao diện đã xây dựng.

**FR:** {fr_links(s['fr'],'../../')}.

**UC:** {', '.join(f'[{uid}](../use-cases/{uid}.md)' for uid in s['uc'])}.

**BRL canonical:** {links_for_refs([f'{r["uc"]}/R{r["number"]}' for r in s['local_rules']], '../')}. Căn cứ chi tiết: {rule_refs(s,uc,'../')}

**Permission actions:** {', '.join(f'[{a}](../ROLE_PERMISSION_MATRIX.md#action-{a.replace(".","-")})' for a in s['actions'])}. {permission_note}

**AC canonical:** {', '.join(f'[{a["id"]} — {a["kind"]}](../ACCEPTANCE_CRITERIA.md#{a["id"].lower()})' for a in s['criteria'])}. Gherkin đặt ở nguồn chung để tránh hai bản cạnh tranh; chưa chạy test.

**Cần làm rõ:** {', '.join(f'[{q}](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#{q.lower()})' for q in s['questions'])}. Không đóng OQ bằng Given của luồng thuận lợi.
'''


def render_ac(model,uc):
    items=model['stories'];text=f'''# MODEVA — Acceptance Criteria cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-037 |
| Phần / ngày | P04-05/06 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| AC đã cấp | AC-001…{items[-1]['criteria'][-1]['id']}; {len(items)*3} tiêu chí cho {len(items)}/40 stories |
| Implementation / Product Test Result | Not Started / Not Run |

Nguồn chỉnh sửa: [web-core-stories.json](web-core-stories.json), sinh/kiểm bằng [story_pipeline.py](../../scripts/story_pipeline.py). Mỗi AC một ID duy nhất toàn dự án. Scenario UC là minh họa cục bộ, không tự thành AC khác hoặc cộng vào số AC ở đây. AC-001…060 thuộc P04-05; nhóm tiếp nối của P04-06 là061…120 khi đủ40 stories. AC mới tiếp sau ID cuối đã cấp, không reset từ001.

Đầu vào: [27 UC](use-cases/README.md), [SRS](SRS.md), [FRD](FRD.md), [quyền](ROLE_PERMISSION_MATRIX.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md). US-001…020 Customer/Guest, US-021…040 vận hành với role đúng matrix; chỉ FR core, không mở wishlist/review/NCC/cảnh báo/notification tự động hoặc workflow đổi size đầy đủ. Tiền/carrier mock, không giao dịch thật. AC-001…060 giữ nguyên từ P04-05; các ID tiếp theo nối liên tục.

Given có điều kiện policy/authority/proof đã chốt là điều kiện cho ca tương lai, chưa xác nhận OQ đã đóng. Thiếu điều kiện thì chờ/từ chối, không tự chọn OTP/provider/TTL/hạn mức/phí/rounding/thời hạn hoặc SLA. Các ca dưới đây là acceptance dự thảo, không kết quả test, sign-off hoặc baseline. BRL canonical và nguồn UC/Rn liên kết tại từng story, không đổi nội dung AC. Screen/API/TC còn Planned.

## Danh mục AC

| AC | Story | Loại | UC liên quan |
|---|---|---|---|
'''
    for s in items:
        for a in s['criteria']:
            text+=f'| [{a["id"]}](#{a["id"].lower()}) | [{s["id"]}](user-stories/{s["id"]}.md) | {a["kind"]} | '+', '.join(s['uc'])+' |\n'
    for s in items:
        for a in s['criteria']:
            text+=f'\n<a id="{a["id"].lower()}"></a>\n### {a["id"]} — {s["title"]} / {a["kind"]}\n\n'
            text+=f'**Story:** [{s["id"]}](user-stories/{s["id"]}.md). **FR:** {fr_links(s["fr"],"../")}. **UC:** '+', '.join(f'[{uid}](use-cases/{uid}.md)' for uid in s['uc'])+'. **Trạng thái:** Draft/Proposed, Not Run.\n\n'
            text+=f'```gherkin\nScenario: {a["id"]} — mô phỏng\n  Given {a["given"]}\n  When {a["when"]}\n  Then {a["then"]}\n```\n'
    text+='\n<a id="uc-trace"></a>\n## UC → US → AC đã cấp\n\nChỉ liệt kê liên kết có thật; chưa là RTM Excel hoặc claim bao phủ toàn bộ UC. Với UC nội bộ như duyệt hoàn, story khách chỉ gửi đề nghị; phần authority của Manager vẫn riêng.\n\n| UC | Stories | AC |\n|---|---|---|\n'
    for uid in sorted({uid for s in items for uid in s['uc']}):
        related=[s for s in items if uid in s['uc']]
        text+=f'| [{uid}](use-cases/{uid}.md) | '+', '.join(f'[{s["id"]}](user-stories/{s["id"]}.md)' for s in related)+' | '+', '.join(f'[{a["id"]}](#{a["id"].lower()})' for s in related for a in s['criteria'])+' |\n'
    return text


def render_index(model):
    items=model['stories'];text=f'''# MODEVA — User Stories web core: khách và vận hành

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-038 |
| Phần / ngày | P04-05/06 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| Hiện có | {len(items)}/40 stories, {len(items)*3} AC canonical dự thảo |

[AC Gherkin chung](../ACCEPTANCE_CRITERIA.md) · [UC](../use-cases/README.md) · [Nguồn JSON](../web-core-stories.json).

Tập trung web core:20 stories khách và20 stories vận hành/quản trị, FR được nối theo nhu cầu thật. Public/Guest chỉ own/public; staff theo scope, Admin technical tách quyền kinh doanh. Gợi ý điểm chạm là đầu vào thiết kế, chưa UI/code/Screen ID hoặc scope đã duyệt. Backlog và phụ thuộc được lập riêng tại P04-06; số story không là số feature/effort.

Từng story dẫn BRL canonical theo đúng rule UC/Rn trong [catalogue P04-07](../BUSINESS_RULES_CATALOGUE.md). AC là ID toàn cục, giữ60 AC đầu; scenario cũ UC không được đánh số lại thành AC. Chỉ cấp40 stories/120 AC khi đã đủ file; ID mới sau đó tiếp US-041/AC-121. Các FR ngoài core giữ ở nguồn, chưa triển khai trong lượt này.

| Story | Vai trò | FR | UC | Điểm chạm đề xuất |
|---|---|---|---|---|
'''
    for s in items:
        text+=f'| [{s["id"]} — {s["title"]}]({s["id"]}.md) | '+', '.join(s['roles'])+' | '+', '.join(s['fr'])+' | '+', '.join(s['uc'])+' | '+s['ui_scope']+' |\n'
    if (ROOT/'docs/08-product-backlog/core-backlog.json').exists():
        text+='\n[Product Backlog/DoR/DoD](../../08-product-backlog/PRODUCT_BACKLOG.md) · [Sprint candidate](../../08-product-backlog/SPRINT_BACKLOG.md). Đây là kế hoạch Proposed, chưa sprint cam kết hoặc actual implementation.\n'
    return text


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    model,uc=load_validate();OUT.mkdir(parents=True,exist_ok=True)
    views={SPEC/'ACCEPTANCE_CRITERIA.md':render_ac(model,uc),OUT/'README.md':render_index(model)}
    views.update({OUT/(s['id']+'.md'):render_story(s,uc) for s in model['stories']})
    assert not {p.name for p in OUT.glob('US-*.md')} - {p.name for p in views}
    for path,text in views.items():
        text=append_change(text.rstrip()+'\n',path,normalize=True)
        if a.write:path.write_text(text,encoding='utf-8')
        else:assert path.read_text(encoding='utf-8')==text,str(path)
    print(f"Passed: {len(model['stories'])} ordered core stories,{len(model['stories'])*3} unique global AC, scoped roles, FR/UC/rule/action/OQ and matching views. Product tests Not Run.")


if __name__=='__main__':main()
