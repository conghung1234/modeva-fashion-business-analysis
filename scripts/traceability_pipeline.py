"""Build trace from existing sources; preserve missing downstream artifacts explicitly."""
import argparse
import json
from collections import Counter
from pathlib import Path
from requirements_pipeline import load_validate as requirements
from rules_pipeline import load_validate as rules
from story_pipeline import load_validate as stories

ROOT=Path(__file__).resolve().parents[1]
SPEC=ROOT/'docs/04-requirements-specification'
HEADERS=['BO','BR','FR','BRL','UC','US','AC (story-level)','Screen','API','TC','Implementation Status','Test Result','FR status','Release scope','Open questions','Trace gap','Source UC/Rn']


def make_data():
    reqs=requirements(); by={r['Requirement_ID']:r for r in reqs}
    brls,uc=rules(); model,_=stories(); ss=model['stories']
    def values(s):return [] if s in {'','None'} else s.split(';')
    def ancestors(rid):
        result=set()
        def walk(key):
            for parent in values(by[key]['Parent_Requirements']):
                if parent not in result:result.add(parent);walk(parent)
        walk(rid);return sorted(result)
    paths=[]
    for fr in [r for r in reqs if r['Classification']=='FR']:
        fid=fr['Requirement_ID']; related=[u for u in uc.values() if fid in u['requirements']]
        for u in related or [None]:
            related_ss=[s for s in ss if u and u['id'] in s['uc'] and fid in s['fr']]
            for s in related_ss or [None]:
                refs={f'{u["id"]}/R{i}' for i,r in enumerate(u['rules'],1) if fid in r['fr']} if u else set()
                if s:refs&={f'{r["uc"]}/R{r["number"]}' for r in s['local_rules']}
                actual=[r['id'] for r in brls['rules'] if set(r['refs'])&refs]
                gap=[]
                if not actual:gap.append('Chưa rule trực tiếp cho FR/UC/story này')
                if not u:gap.append('UC chi tiết hoãn ngoài core')
                if not s:gap.append('US/AC core chưa cấp cho nhánh này')
                paths.append([fr['Related_Business_Objective'].replace(';',', '),', '.join(x for x in ancestors(fid) if x.startswith('BR-')),fid,', '.join(actual) or 'Chưa xác định',u['id'] if u else 'Planned',s['id'] if s else 'Planned',', '.join(a['id'] for a in s['criteria']) if s else 'Planned','Planned','Planned','Planned','Not Started','Not Run',fr['Status'],fr['Release_Scope'],fr['Open_Questions'].replace(';',', '),'; '.join(gap) or 'Nguồn trace có thật; nội dung/AC chưa validation nghiệp vụ',', '.join(sorted(refs)) or 'Chưa xác định'])
    assert {r[2] for r in paths}=={r['Requirement_ID'] for r in reqs if r['Classification']=='FR'}
    assert {r[5] for r in paths if r[5]!='Planned'}=={s['id'] for s in ss}
    assert {a for r in paths if r[6]!='Planned' for a in r[6].split(', ')}=={a['id'] for s in ss for a in s['criteria']}
    assert all(r[7:12]==['Planned','Planned','Planned','Not Started','Not Run'] for r in paths)
    others=[]
    for r in reqs:
        if r['Classification']=='FR':continue
        rid=r['Requirement_ID']
        others.append([rid,r['Classification'],r['Related_Business_Objective'],r['Parent_Requirements'],r['Status'],r['Release_Scope'],r['Open_Questions'],', '.join(u['id'] for u in uc.values() if rid in u['requirements']) or 'Chưa có trace UC trực tiếp','Not Started','Not Run'])
    assert len(others)==39
    core={r['Requirement_ID'] for r in reqs if r['Classification']=='FR' and r['Release_Scope']=='Core'}
    assert {r[2] for r in paths if r[5]!='Planned'}==core
    sources=[['Business data','Mô phỏng / Draft-Proposed; chưa baseline'],['Grain','FR × UC × US. AC kế thừa qua story, không khẳng định từng AC kiểm mọi FR.'],['BRL join','Chỉ UC/Rn đúng FR và thuộc local_rules của story nếu có. Trống là gap thật.'],['BO / BR','BO trực tiếp từ catalogue. BR qua chuỗi Parent_Requirements (SHR trung gian giữ trong catalogue).'],['Downstream','Screen/API/TC Planned. Implementation Not Started. Product Test Not Run.'],['Non-core','Giữ FR và UC có thật, không tự tạo US/AC hoặc cấp ID giả.'],['Refresh','Chạy traceability_pipeline.py --write rồi build_requirements_workbooks.mjs theo hướng dẫn RTM.']]
    source_url='https://github.com/conghung1234/modeva-fashion-business-analysis/blob/main/'
    for label,path in [('Catalogue','docs/02-requirement-elicitation/requirements-catalogue.csv'),('Use cases','docs/04-requirements-specification/use-cases.json'),('Rules','docs/04-requirements-specification/business-rules.json'),('Stories and AC','docs/04-requirements-specification/web-core-stories.json')]:sources.append([label,source_url+path])
    return dict(trace_headers=HEADERS,trace=paths,other_headers=['Requirement','Type','BO','Parent requirements','Status','Release scope','Open questions','Direct UC','Implementation Status','Test Result'],others=others,catalogue_headers=list(reqs[0]),catalogue=[[r[k] for k in reqs[0]] for r in reqs],sources=sources),core


def render(data,core):
    paths=data['trace']; gaps=Counter(r[2] for r in paths if r[3]=='Chưa xác định')
    text=f'''# MODEVA — Requirements Traceability Matrix

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-086 |
| Phần / trạng thái | P04-07; Draft/Proposed, mô phỏng |
| Phạm vi | 41 FR, {len(paths)} đường FR×UC×US; 39 BR/SHR/NFR/TR riêng; 80 yêu cầu nguồn |
| Core | {len(core)} FR có story; 40 US/120 AC nguồn không đổi |

## File Excel

- [Requirements Traceability Matrix](../../exports/excel/Requirements_Traceability_Matrix.xlsx): FR_trace, Other_requirements và Read_me.
- [Requirements Catalogue](../../exports/excel/Requirements_Catalogue.xlsx): 80 dòng/19 trường nguồn và Read_me.

Mỗi bảng dữ liệu có filter và freeze tiêu đề/cột nhận diện. Workbook là snapshot sinh từ nguồn, không tự refresh khi sửa Git. Không tạo TC/Screen/API giả để lấp cột. NFR-010/011 định lượng vẫn Blocked theo OQ-021/022, product Test Result là Not Run.

## Ý nghĩa trace

BO lấy đúng Related_Business_Objective của FR, BR truy ngược Parent_Requirements qua SHR. Mỗi dòng là một đường FR×UC×US có quan hệ trực tiếp từ nguồn, các ô danh sách không biểu thị mọi tổ hợp chéo. BRL chỉ nối khi UC/Rn nói đúng FR, đồng thời thuộc local_rules của story nếu có. AC liệt kê theo story cha, chưa là đánh giá độc lập từng AC đáp ứng mỗi FR trong story. Khi thiết kế TC cần rà nội dung criterion và bổ sung mapping chi tiết, không suy coverage/test Passed từ phép join.

FR ngoài core vẫn có dòng và UC đã viết nếu có; US/AC chưa cấp giữ Planned. 39 yêu cầu BR/SHR/NFR/TR được giữ ở sheet riêng để không ép thành FR hay chức năng. Một NFR có direct UC khác với đã đo/đạt NFR đó. Links nguồn ở Read_me dùng GitHub, ID và file/anchor thật ở bảng Markdown dưới đây.

| FR | UC | Stories | BRL có trace trực tiếp | Ghi chú |
|---|---|---|---|---|
'''
    for fid in sorted({r[2] for r in paths}):
        group=[r for r in paths if r[2]==fid]
        def ids(col):return sorted({v for r in group for v in r[col].split(', ') if v not in {'Planned','Chưa xác định'}})
        uids=ids(4);sids=ids(5);bids=ids(3)
        text+=f'| [{fid}](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{fid.lower()}) | '+(', '.join(f'[{u}](use-cases/{u}.md)' for u in uids) or 'Planned')+' | '+(', '.join(f'[{s}](user-stories/{s}.md)' for s in sids) or 'Planned')+' | '+(', '.join(f'[{b}](BUSINESS_RULES_CATALOGUE.md#{b.lower()})' for b in bids) or 'Chưa rule trực tiếp')+f' | {group[0][13]}; '+('có nhánh thiếu rule trực tiếp' if fid in gaps else 'có rule trực tiếp')+' |\n'
    text+='''
## Tái tạo và kiểm

Nguồn: [CSV](../02-requirement-elicitation/requirements-catalogue.csv), [UC JSON](use-cases.json), [BRL JSON](business-rules.json), [US/AC JSON](web-core-stories.json). [Pipeline trace](../../scripts/traceability_pipeline.py) kiểm ID, join và view; [builder Excel](../../scripts/build_requirements_workbooks.mjs) dùng Artifact Tool trong Node runtime hỗ trợ thư viện đó. Không cài application dependencies.

1. `python -X utf8 scripts/traceability_pipeline.py --write` tạo RTM và JSON trung gian trong tmp/p04-07.
2. Chạy Node với `scripts/build_requirements_workbooks.mjs` để tạo hai workbook ở exports/excel và reopen/kiểm dữ liệu, render xem trước trong tmp/p04-07. Cần package `@oai/artifact-tool` trong đường phân giải Node.
3. Chạy pipeline `--check`, `scripts/check_documents.py` và kiểm file XLSX đã lưu. Đối chiếu dữ liệu/filters/panes với source; không coi kiểm tài liệu là product tests hoặc sign-off.

Các khoảng trống được giữ rõ cho phần tiếp theo: rule trực tiếp cho một số đường FR–UC–story, semantics các state conditional, policy/proof/quota/authority, Screen/API/TC và AC→TC. [Checklist](REQUIREMENT_VALIDATION.md) là đầu vào thiết kế có điều kiện; chưa code trước gate8.
'''
    return text


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    data,core=make_data(); text=render(data,core);path=SPEC/'RTM.md'
    if a.write:
        path.write_text(text,encoding='utf-8');temp=ROOT/'tmp/p04-07';temp.mkdir(parents=True,exist_ok=True)
        (temp/'workbooks.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==text
    print(f'Passed:41 FR/{len(data["trace"])} paths;39 other requirements;31 core FR/40 US/120 AC;missing downstream remains Planned/Not Started/Not Run.')


if __name__=='__main__':main()
