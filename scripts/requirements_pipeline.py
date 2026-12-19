"""Validate the editable requirements CSV and render its document views. No app code."""

from __future__ import annotations

import argparse
import csv
from collections import Counter
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/02-requirement-elicitation'
FIELDS = ['Requirement_ID','Classification','Name','Description','Source','Stakeholder','Business_Value',
          'Priority','Status','Related_Business_Objective','Dependencies','Parent_Requirements','Candidate_IDs',
          'Open_Questions','Release_Scope','Priority_Rationale','Deferral_Impact','Validation_Approach','Evidence_Type']
CLASSES = ['BR','SHR','FR','NFR','TR']
PRIORITIES = ['Must Have','Should Have','Could Have',"Won't Have (core)"]


def values(value: str) -> list[str]:
    return [] if value == 'None' else value.split(';')


def load_validate() -> list[dict[str,str]]:
    with (OUT / 'requirements-catalogue.csv').open(encoding='utf-8',newline='') as file:
        reader = csv.DictReader(file)
        if reader.fieldnames != FIELDS:
            raise ValueError('CSV schema differs from the documented 19 fields')
        rows = list(reader)
    ids = [r['Requirement_ID'] for r in rows]
    assert len(ids) == len(set(ids)), 'Duplicate requirement ID'
    assert len({r['Name'] for r in rows}) == len(rows), 'Duplicate name requires review'
    assert len({r['Description'] for r in rows}) == len(rows), 'Duplicate description'
    by_id = {r['Requirement_ID']:r for r in rows}
    cnd_text = (OUT / 'CANDIDATE_SOURCE_MAP.md').read_text(encoding='utf-8')
    oq_text = (OUT / 'OPEN_QUESTIONS_LOG.md').read_text(encoding='utf-8')
    cnd_ids = {'CND-'+x for x in re.findall(r'<a id="cnd-(\d{3})"></a>',cnd_text)}
    oq_ids = {'OQ-'+x for x in re.findall(r'<a id="oq-(\d{3})"></a>',oq_text)}
    seen_cnd = set()
    for kind in CLASSES:
        group = [r['Requirement_ID'] for r in rows if r['Classification'] == kind]
        assert group and group == [f'{kind}-{n:03}' for n in range(1,len(group)+1)], kind
    for r in rows:
        rid = r['Requirement_ID']
        assert list(r) == FIELDS and all(isinstance(x,str) and x.strip() for x in r.values()), rid
        assert r['Classification'] in CLASSES and rid.startswith(r['Classification']+'-'), rid
        assert r['Priority'] in PRIORITIES and r['Status'] in {'Proposed','Needs clarification'}, rid
        assert r['Evidence_Type'] == 'Simulated', rid
        assert r['Release_Scope'] in {'Core','Full scope after core','Conditional design'}, rid
        assert all(re.fullmatch(r'SH-00[1-9]',x) for x in values(r['Stakeholder'])), rid
        assert all(re.fullmatch(r'BO-00[1-9]',x) for x in values(r['Related_Business_Objective'])), rid
        assert set(values(r['Open_Questions'])) <= oq_ids, (rid,'unknown OQ')
        assert set(values(r['Candidate_IDs'])) <= cnd_ids, (rid,'unknown CND')
        seen_cnd.update(values(r['Candidate_IDs']))
        if values(r['Open_Questions']):
            assert r['Status'] == 'Needs clarification', (rid,'OQ must remain visible')
        if r['Classification'] == 'BR':
            assert r['Parent_Requirements'] == 'None', rid
        else:
            assert values(r['Parent_Requirements']), (rid,'missing parent trace')
        for target in values(r['Parent_Requirements']):
            assert target in by_id and target != rid, (rid,target)
            parent_class = by_id[target]['Classification']
            allowed = {'SHR':{'BR'},'FR':{'SHR'},'NFR':{'BR','SHR'},'TR':{'BR','SHR'}}
            assert parent_class in allowed[r['Classification']], (rid,'parent layer')
        for target in values(r['Dependencies']):
            assert target in by_id and target != rid, (rid,'dependency',target)
            if r['Priority'] == 'Must Have':
                assert by_id[target]['Priority'] == 'Must Have', (rid,'Must depends on lower priority',target)
                assert by_id[target]['Release_Scope'] == 'Core', (rid,'Must depends on deferred item',target)
        if r['Priority'] == "Won't Have (core)":
            assert r['Release_Scope'] == 'Full scope after core', rid
        for source in values(r['Source']):
            filename, separator, anchor = source.partition('#')
            path = (OUT / filename).resolve()
            assert path.exists(), (rid,'missing source',source)
            if separator:
                assert f'id="{anchor}"' in path.read_text(encoding='utf-8'), (rid,'source anchor',source)
        assert any(x.startswith(('interviews/','../01-project-initiation/','../project-control/MASTER_PROMPT'))
                   for x in values(r['Source'])), (rid,'missing primary source')
    assert seen_cnd == cnd_ids, 'Unmapped candidate'
    assert {x for r in rows for x in values(r['Related_Business_Objective'])} == {f'BO-{n:03}' for n in range(1,10)}
    visited, active = set(),set()
    def visit(rid: str) -> None:
        assert rid not in active, ('dependency cycle',rid)
        if rid in visited:
            return
        active.add(rid)
        for target in values(by_id[rid]['Dependencies']):
            visit(target)
        active.remove(rid);visited.add(rid)
    for rid in ids:
        visit(rid)
    return rows


def requirement_links(cell: str) -> str:
    return ', '.join(f'[{rid}](#{rid.lower()})' for rid in values(cell)) or 'None'


def source_links(cell: str) -> str:
    return ', '.join(f'[{Path(src.partition("#")[0]).stem}{"/"+src.partition("#")[2] if "#" in src else ""}]({src})'
                     for src in values(cell))


def catalogue(rows: list[dict[str,str]]) -> str:
    text = '''# MODEVA — Requirements Catalogue (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-011 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | P02-05 |
| Trạng thái | Catalogue elicitation Proposed/Needs clarification; chưa baseline, phê duyệt hoặc triển khai |
| Revision | 0.1: hợp nhất nguồn P02-01…04 và phạm vi prompt, CSV là nguồn chỉnh sửa |

## Nguồn và quy ước

Đây là **mô phỏng phục vụ học tập**, không thu yêu cầu doanh nghiệp thật. [CSV chuẩn](requirements-catalogue.csv) chứa đầy đủ từng trường; [script](../../scripts/requirements_pipeline.py) đọc/kiểm và sinh bản này, không tạo ứng dụng. CSV là nguồn chỉnh sửa, không sửa riêng Markdown rồi để hai bản lệch nhau.

Nguồn từ sáu transcript/ba biên bản, năm CFX, survey tổng hợp, OBS/WKS/PP và Project Scope/prompt. Mục có nguồn Prompt/Scope là yêu cầu sản phẩm hoặc suy luận BA từ phạm vi, không được gọi là phát biểu khách hàng. CND giữ dấu vết nhu cầu nguồn; một CND có thể tách nhiều loại yêu cầu, nhiều CND có thể hợp nhất vào một yêu cầu. Không lấy số lần nhắc, 72 câu hỏi hay 72 dòng survey làm số requirement độc lập.

BR là nhu cầu/kết quả ở cấp kinh doanh; BO là mục tiêu đo, không phải cùng một ID. SHR diễn đạt nhu cầu vai trò. FR mô tả năng lực hành vi ở mức catalogue; còn phân rã ở Phase 4, không giả đã là đặc tả hoàn chỉnh. NFR đặt giới hạn chất lượng/kiểm soát; tham số chưa đủ phải giữ Needs clarification. TR là chuẩn bị/chuyển tiếp, không phải tính năng tồn tại mãi trong sản phẩm.

Priority là MoSCoW **đề xuất cho ranh giới core**; Must không nghĩa đã Approved, đủ chi tiết hoặc có thể fit 400 giờ. Should/Could và Won't Have (core) không bị xóa khỏi full scope. FR-039 là ứng viên có điều kiện thiết kế, chưa được chọn để hứa gửi thật. Trạng thái mọi dòng chỉ Proposed hoặc Needs clarification; Implementation/Test/UAT toàn bộ Not Run, không suy từ trạng thái tài liệu.

Parent Requirements là quan hệ phân rã/đóng góp, không tính như tính năng trùng hoặc thứ tự thực hiện. Dependencies là điều kiện năng lực/chuẩn bị trực tiếp, không phải call graph hoặc thứ tự transaction; OQ nằm cột riêng. None nghĩa không có dependency ID trực tiếp ở mức catalogue, không nghĩa bỏ điều kiện quyền/chất lượng áp dụng toàn cục. NFR-001…015 là giới hạn chất lượng của các luồng liên quan dù không lặp trên mọi dòng FR.

Các trường CSV: Requirement_ID, Classification, Name, Description, Source, Stakeholder, Business_Value, Priority, Status, Related_Business_Objective, Dependencies, Parent_Requirements, Candidate_IDs, Open_Questions, Release_Scope, Priority_Rationale, Deferral_Impact, Validation_Approach, Evidence_Type. Mười trường bắt buộc theo prompt được giữ đủ; các trường bổ sung giúp phân loại, truy xuất và quyết định. None là không có ID trực tiếp; không dùng ô trống. Validation Approach là cách kiểm dự kiến, **không phải AC/TC hoặc kết quả đã chạy**.

## Thống kê catalogue

'''
    text += f'Tổng **{len(rows)} yêu cầu cấp catalogue**, không gồm BO/CND/OQ/PP và không cộng số yêu cầu cha với con để tính % tính năng.\n\n| Phân loại | Số dòng |\n|---|---:|\n'
    for kind in CLASSES:
        text += f'| {kind} | {sum(r["Classification"] == kind for r in rows)} |\n'
    text += '\n| Priority đề xuất | Số dòng |\n|---|---:|\n'
    for priority in PRIORITIES:
        text += f'| {priority} | {sum(r["Priority"] == priority for r in rows)} |\n'
    text += '\n| Trạng thái | Số dòng |\n|---|---:|\n'
    for status,count in sorted(Counter(r['Status'] for r in rows).items()):
        text += f'| {status} | {count} |\n'
    text += '\n## Chỉ mục\n\n| ID | Tên | Priority | Trạng thái |\n|---|---|---|---|\n'
    for r in rows:
        text += f'| [{r["Requirement_ID"]}](#{r["Requirement_ID"].lower()}) | {r["Name"]} | {r["Priority"]} | {r["Status"]} |\n'
    for kind in CLASSES:
        text += f'\n## {kind} — Yêu cầu chi tiết ở mức catalogue\n'
        for r in rows:
            if r['Classification'] != kind:
                continue
            rid=r['Requirement_ID']
            text += f'\n<a id="{rid.lower()}"></a>\n### {rid} — {r["Name"]}\n\n'
            text += f'- **Classification / Status / Evidence:** {kind} / {r["Status"]} / Simulated.\n'
            text += f'- **Description:** {r["Description"]}\n'
            text += f'- **Source:** {source_links(r["Source"])}.\n'
            text += f'- **Stakeholder:** {r["Stakeholder"]}. **Business Value:** {r["Business_Value"]}\n'
            text += f'- **Related Business Objective:** {r["Related_Business_Objective"]}.\n'
            text += f'- **Priority / Release Scope:** {r["Priority"]} / {r["Release_Scope"]}.\n'
            text += f'- **Priority Rationale:** {r["Priority_Rationale"]}\n- **Deferral Impact:** {r["Deferral_Impact"]}\n'
            text += f'- **Dependencies:** {requirement_links(r["Dependencies"])}. **Parent Requirements:** {requirement_links(r["Parent_Requirements"])}.\n'
            cnd=', '.join(f'[{x}](CANDIDATE_SOURCE_MAP.md#{x.lower()})' for x in values(r['Candidate_IDs'])) or 'None'
            oq=', '.join(f'[{x}](OPEN_QUESTIONS_LOG.md#{x.lower()})' for x in values(r['Open_Questions'])) or 'None'
            text += f'- **Candidate IDs:** {cnd}. **Open Questions:** {oq}.\n'
            text += f'- **Validation Approach — Planned:** {r["Validation_Approach"]}\n'
    text += '\n## Ánh xạ ngược candidate → requirement\n\nBảng này chỉ truy xuất/phân rã, không khẳng định các yêu cầu đã Approved hoặc source độc lập.\n\n| Candidate nguồn | Requirement liên quan |\n|---|---|\n'
    candidates=sorted({x for r in rows for x in values(r['Candidate_IDs'])})
    for cnd in candidates:
        targets=';'.join(r['Requirement_ID'] for r in rows if cnd in values(r['Candidate_IDs']))
        text += f'| [{cnd}](CANDIDATE_SOURCE_MAP.md#{cnd.lower()}) | {requirement_links(targets)} |\n'
    text += '\n## Giới hạn và bước refine\n\nGiữ nguyên baseline/BO Phase 1 là giả định; fixture không chứng minh hiệu quả hoặc thống kê thị trường. TTL, permission/hạn mức, giá/đổi trả, nguồn đo và các tham số chất lượng còn OQ. Bộ catalogue không thay BRD/SRS/FRD, 30 BRL, 25 UC, 40 US/AC hoặc 100 TC ở các phần sau. Không tạo các ID đó trước khi có nội dung. Trước gate Phase 8 phải phân rã từng FR/NFR, xử lý mâu thuẫn/điểm thiếu và có tiêu chí kiểm được cho Must. Chưa triển khai/code ứng dụng.\n'
    return text


def main() -> None:
    parser=argparse.ArgumentParser()
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    if args.write == args.check:
        parser.error('Choose --write or --check')
    rows=load_validate()
    output=catalogue(rows)
    anchors=re.findall(r'<a id="((?:br|shr|fr|nfr|tr)-\d{3})"></a>',output)
    assert anchors == [r['Requirement_ID'].lower() for r in rows], 'Rendered IDs duplicated, missing or reordered'
    for kind in CLASSES:
        section=output.split(f'## {kind} — Yêu cầu chi tiết ở mức catalogue\n')[1].split('\n## ')[0]
        expected=[r['Requirement_ID'].lower() for r in rows if r['Classification']==kind]
        assert re.findall(r'<a id="([^"]+)"></a>',section)==expected, ('Wrong rendered classification',kind)
    path=OUT/'REQUIREMENTS_CATALOGUE.md'
    if args.write:
        path.write_text(output,encoding='utf-8',newline='\n')
    else:
        assert path.read_text(encoding='utf-8') == output, 'Markdown differs from canonical CSV'
    print(f'Passed: {len(rows)} requirements; classes={dict(Counter(r["Classification"] for r in rows))}; '
          f'priorities={dict(Counter(r["Priority"] for r in rows))}; statuses={dict(Counter(r["Status"] for r in rows))}; '
          '19 fields/source anchors/21 CND/BO coverage/parent layers/dependency DAG/Must prerequisites; documentation only.')


if __name__=='__main__':
    main()
