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
| Version / ngày | 0.2 / 2026-12-20 |
| Phần | P02-05, chuẩn hóa sau P04-01 |
| Trạng thái | Catalogue elicitation Proposed/Needs clarification; chưa baseline, phê duyệt hoặc triển khai |
| Revision | 0.1: hợp nhất nguồn;0.2: chuẩn hóa ID/trace, bổ sung cách rà10 BR theo chi tiết Phase3, giữ80 ID/19 trường/priority/status/scope |

## Nguồn và quy ước

Đây là **mô phỏng phục vụ học tập**, không thu yêu cầu doanh nghiệp thật. [CSV chuẩn](requirements-catalogue.csv) chứa đầy đủ từng trường; [script](../../scripts/requirements_pipeline.py) đọc/kiểm và sinh bản này, không tạo ứng dụng. CSV là nguồn chỉnh sửa, không sửa riêng Markdown rồi để hai bản lệch nhau.

Nguồn từ sáu transcript/ba biên bản, năm CFX, survey tổng hợp, OBS/WKS/PP và Project Scope/prompt. Mục có nguồn Prompt/Scope là yêu cầu sản phẩm hoặc suy luận BA từ phạm vi, không được gọi là phát biểu khách hàng. CND giữ dấu vết nhu cầu nguồn; một CND có thể tách nhiều loại yêu cầu, nhiều CND có thể hợp nhất vào một yêu cầu. Không lấy số lần nhắc, 72 câu hỏi hay 72 dòng survey làm số requirement độc lập.

BR là nhu cầu/kết quả ở cấp kinh doanh; BO là mục tiêu đo, không phải cùng một ID. SHR diễn đạt nhu cầu vai trò. FR mô tả năng lực hành vi ở mức catalogue; còn phân rã ở Phase 4, không giả đã là đặc tả hoàn chỉnh. NFR đặt giới hạn chất lượng/kiểm soát; tham số chưa đủ phải giữ Needs clarification. TR là chuẩn bị/chuyển tiếp, không phải tính năng tồn tại mãi trong sản phẩm.

Priority là MoSCoW **đề xuất cho ranh giới core**; Must không nghĩa đã Approved, đủ chi tiết hoặc có thể fit 400 giờ. Should/Could và Won't Have (core) không bị xóa khỏi full scope. FR-039 là ứng viên có điều kiện thiết kế, chưa được chọn để hứa gửi thật. Trạng thái mọi dòng chỉ Proposed hoặc Needs clarification; Implementation/Test/UAT toàn bộ Not Run, không suy từ trạng thái tài liệu.

Parent Requirements là quan hệ phân rã/đóng góp, không tính như tính năng trùng hoặc thứ tự thực hiện. Dependencies là điều kiện năng lực/chuẩn bị trực tiếp, không phải call graph hoặc thứ tự transaction; OQ nằm cột riêng. None nghĩa không có dependency ID trực tiếp ở mức catalogue, không nghĩa bỏ điều kiện quyền/chất lượng áp dụng toàn cục. NFR-001…015 là giới hạn chất lượng của các luồng liên quan dù không lặp trên mọi dòng FR.

Các trường CSV: Requirement_ID, Classification, Name, Description, Source, Stakeholder, Business_Value, Priority, Status, Related_Business_Objective, Dependencies, Parent_Requirements, Candidate_IDs, Open_Questions, Release_Scope, Priority_Rationale, Deferral_Impact, Validation_Approach, Evidence_Type. Mười trường bắt buộc theo prompt được giữ đủ; các trường bổ sung giúp phân loại, truy xuất và quyết định. None là không có ID trực tiếp; không dùng ô trống. Validation Approach là cách kiểm dự kiến, **không phải AC/TC hoặc kết quả đã chạy**.

[Quy ước ID P04-01](../04-requirements-specification/ID_CONVENTIONS.md) phân biệt nguồn/parent/dependency, trạng thái requirement/implementation/test và Planned.0.2 chỉ làm rõ cách rà10 BR theo Phase3; không thêm/xóa/re-ID hoặc tự phê duyệt80 yêu cầu. [BRD](../04-requirements-specification/BRD.md) đặc tả10 BR hiện có, [MVP_SCOPE](../04-requirements-specification/MVP_SCOPE.md) giải thích phạm vi/hoãn mà không đổi priority/release.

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


def moscow(rows: list[dict[str,str]]) -> str:
    text='''# MODEVA — MoSCoW Prioritization (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-012 |
| Version / ngày | 0.2 / 2026-12-20 |
| Phần | P02-05, chuẩn hóa sau P04-01 |
| Trạng thái | Đề xuất BA từ nguồn mô phỏng; chưa duyệt core/budget/baseline |
| Revision | 0.1: ranh giới core;0.2: đồng bộ catalogue P04-01, giữ nguyên priority/release và các điểm chưa đủ |

<a id="priority-boundary"></a>
## Ranh giới và tiêu chí quyết định

Đây là **mô phỏng phục vụ học tập** do cùng người soạn tổng hợp, không phải workshop biểu quyết thật hoặc quyết định được owner thật phê duyệt. Priority áp dụng cho **core đề xuất** trong [Project Scope](../01-project-initiation/PROJECT_SCOPE.md), không xóa nghĩa vụ full scope. [CSV](requirements-catalogue.csv) là nguồn chỉnh sửa các priority/lý do, [catalogue](REQUIREMENTS_CATALOGUE.md) giữ nguồn, BO, parent, OQ, trạng thái và cách kiểm dự kiến. [Pipeline](../../scripts/requirements_pipeline.py) sinh các bảng, không tự tối ưu hoặc chọn priority bằng số phiếu.

| Nhóm | Quy tắc áp dụng | Cách đối xử với phần để sau |
|---|---|---|
| Must Have | Bỏ thì core không khép được bán–cam kết–giao–tiền–hậu mãi, hoặc vi phạm toàn vẹn/quyền/đối soát/điều kiện tối thiểu bàn giao | Không được bỏ kiểm soát để fit lịch; chốt OQ/tiêu chí trước gate |
| Should Have | Có giá trị rõ, có workaround core được mô tả và có kiểm soát | Giữ ở core nếu đủ capacity hoặc full scope sau core, theo Release Scope từng dòng |
| Could Have | Lợi ích bổ sung, đường core đã đáp ứng nhu cầu cơ bản; riêng FR-039 còn cần quyết định có chọn không | Không hứa thêm kênh gửi hay tiền dịch vụ khi chưa chốt thiết kế |
| Won't Have (core) | Chủ động không làm trong core, chưa nằm trên đường hoàn tất mua/đối soát cơ bản | FR-034/038 vẫn bắt buộc trong full scope, không đồng nghĩa Out of Scope |

Đánh giá theo hậu quả thiếu, BO liên quan, tính toàn vẹn kho/tiền, quyền, phụ thuộc và workaround; chưa có estimate đủ để tối ưu effort. SIZE_INFO 17/72, STOCK_RELIABILITY và TOTAL_PRICE cùng 15/72 ở [SVF-003](SURVEY_RESULTS.md#svf-003) là fixture, không đại diện thị trường và không tự quyết Must. Survey không hỏi kiểm quyền/báo cáo nội bộ, nhưng đó vẫn là điều kiện core từ prompt và nguồn vai trò. Không giả SLA, ROI hoặc số giờ tiết kiệm.

## Phân bố — số dòng không phải effort

| Loại | Must | Should | Could | Won't core | Tổng |
|---|---:|---:|---:|---:|---:|
'''
    for kind in CLASSES:
        group=[r for r in rows if r['Classification']==kind]
        counts=[sum(r['Priority']==p for r in group) for p in PRIORITIES]
        text+=f'| {kind} | '+ ' | '.join(str(x) for x in counts)+f' | {len(group)} |\n'
    totals=[sum(r['Priority']==p for r in rows) for p in PRIORITIES]
    text+='| Tổng | '+' | '.join(str(x) for x in totals)+f' | {len(rows)} |\n'
    text+='''
Các dòng BR/SHR là mục tiêu/nhu cầu, NFR là ràng buộc chất lượng và TR là chuyển tiếp; chúng không phải các feature bằng nhau. Vì vậy không diễn giải tỷ lệ Must trên tổng dòng thành % effort hoặc % sản phẩm xong. Riêng FR có __FR_DISTRIBUTION__; đây là phân bố cấp catalogue, chưa phải cam kết capacity.

**Chưa chứng minh fit core:** phạm vi đang khá rộng và nhiều Must còn Needs clarification. Không khẳng định __MUST_FR__ FR Must cùng NFR/TR tương đương gói core 400 giờ/48 triệu quy đổi của Business Case, hoặc toàn bộ WBS 976–1.580 giờ đã được refine. Phải phân rã/ước lượng sau Phase 3–7, đối chiếu capacity và replan rõ trước gate. Nếu vượt sức chứa, chủ dự án phải xem phương án lát cắt khác/điều chỉnh kế hoạch có dấu vết; không âm thầm bỏ permission, kho, hoàn hoặc gán tất cả là đã Approved.

## Chuỗi năng lực core và điều kiện chất lượng

Đường quầy: dữ liệu SKU → request/khách có căn cứ → giá và đơn snapshot → cam kết tồn chung → POS/thu mô phỏng → xử lý giao/tiền → đối soát/báo cáo. Đường website bổ sung tra hàng/giỏ/tài khoản/checkout và online mock; cả hai dùng chung nguồn hàng/giá, không có sổ tồn quầy riêng. Ca thất bại/hủy/đổi trả/hoàn và tranh lệch nằm trong ranh giới core, không bị bỏ để chỉ demo happy path.

CSV tách dependency năng lực khỏi parent trace và OQ. Pipeline kiểm mọi Must không phụ thuộc trực tiếp Should/Could/Won't hoặc phạm vi sau core, kiểm không vòng dependency; quan hệ bắc cầu cũng chỉ đi qua Must. NFR-001…015 áp dụng xuyên luồng thích hợp; không được xem không có NFR trong ô dependency FR là được bỏ quality. Order/stock/quota/payment cần ranh giới nhất quán ở thiết kế, đây không phải sơ đồ thứ tự transaction đã chốt.

Ví dụ checkout FR-009 và POS FR-011 đều phụ thuộc FR-018 để không vượt quota; cam kết SKU FR-010 cần sổ FR-025. Kiểm quyền FR-030/NFR-001 và audit NFR-002 không thể hoãn đến sau mọi màn hình. Với hoàn FR-022, việc lưu quyết định/quyền và không tạo hiệu ứng lặp là bắt buộc dù workflow đổi tự động FR-021 để sau.

<a id="decision-log"></a>
## Các đánh đổi chính — Proposed

| Quyết định | Căn cứ và hướng đề xuất | Hệ quả / điều kiện còn mở |
|---|---|---|
| CFX-001: ưu tiên đúng lời hứa hơn nhận mọi đơn | FR-003/010 và NFR-003/004/005 là Must; kiểm/giữ chung tại mốc hợp lệ, không giữ chỉ do giỏ và không ưu tiên kênh tùy tiện | Chưa có TTL/nhả/tiền đến muộn: OQ-001/014/019; chưa test concurrency |
| CFX-002: yêu cầu hủy khác kết quả hủy | FR-015/020/022 và thông tin trạng thái FR-014 là Must; không tự nhả hàng ngoài kho hoặc hoàn tiền khi kết quả chưa đủ | OQ-007/010/013; tám trạng thái gốc được giữ, task chờ không thành trạng thái thứ chín |
| CFX-003: sửa có quyền theo tác động | FR-016/030, NFR-001/002 Must; sửa thường lệ có đường phù hợp, tiền/kho nhạy cảm cần căn cứ | OQ-003/006/007, chưa đặt hạn mức/người thay ca; owner/Admin vẫn một người |
| CFX-004: core một mã cấp đơn, full scope có stacking rõ | FR-017/018/019 Must; FR-041 Should/full scope sau core, phải chốt bảng tương thích, thứ tự/cơ sở tính và hoàn | OQ-004 còn partial; 400k với15% cap50k ra350k, mã30k ra370k, không tự cộng thành320k trong core |
| CFX-005: không hứa size chưa sẵn hoặc tự đổi/hoàn | FR-020/022 Must; FR-021 Should sau core; core ghi hồ sơ/kiểm nhận/quyết định/lựa chọn có kiểm soát thủ công, dùng FR-010 khi cam kết hàng thay | OQ-007/010; không có nút đổi tự động giả, không lặng lẽ bỏ nghĩa vụ hoặc tự đặt7/30 ngày |
| Bàn giao nâng cao FR-007 Should/core | FR-004 đã có chủ thể và nguồn yêu cầu; tạm dùng sổ bàn giao có người chịu trách nhiệm/căn cứ trong core | Tăng công thủ công, phải theo dõi chờ/mất việc; chỉ nhận workaround khi được rà ở thiết kế |
| Wishlist/review không ở core | FR-034/038 Won't core, full scope vẫn bắt buộc; ưu tiên khép mua/hậu mãi trước | Review cần OQ-024, không coi hoãn là xóa khỏi dự án |
| Notification là Conditional design | FR-039 Could, core có tra trạng thái FR-014 | OQ-023 quyết định có chọn/kênh/consent/mock; chưa hứa SMS/email thật |

## Lý do và hệ quả hoãn cho từng yêu cầu

Các dòng dưới sinh từ CSV, không là __N_REQ__ quyết định stakeholder độc lập. Cùng một nhu cầu cha có thể chi phối nhiều con; xem catalogue để đọc trạng thái/nguồn/OQ trước dùng bảng này lập kế hoạch.

| Requirement | Priority / phạm vi | BO | Lý do | Nếu hoãn/bỏ | Dependency trực tiếp |
|---|---|---|---|---|---|
'''
    for r in rows:
        rid=r['Requirement_ID']
        deps=', '.join(f'[{x}](REQUIREMENTS_CATALOGUE.md#{x.lower()})' for x in values(r['Dependencies'])) or 'None'
        text+=f'| [{rid}](REQUIREMENTS_CATALOGUE.md#{rid.lower()}) | {r["Priority"]} / {r["Release_Scope"]} | {r["Related_Business_Objective"]} | {r["Priority_Rationale"]} | {r["Deferral_Impact"]} | {deps} |\n'
    text+='''
## Điều kiện xem lại trước baseline

[OQ-016](OPEN_QUESTIONS_LOG.md#oq-016) rõ thêm một phần vì đã có catalogue/priority/hệ quả/phụ thuộc, chưa có cam kết capacity hoặc duyệt scope. Các OQ khác giữ tiêu chí riêng; thêm 021…024 không làm các policy cũ biến mất. Proposed không là Approved; priority cao không tự đủ chi tiết. Không giảm risk hoặc đóng OQ chỉ vì có bảng này.

BA tiếp tục truy xuất/loại trùng/phân rã ở các phần sau; vai trò owner/quản lý trong mô phỏng cần xem giá trị/thẩm quyền, TECH/QA xem khả thi/cách kiểm; chủ portfolio quyết định nhịp/capacity học tập. Chưa có ai thật biểu quyết hoặc nhận deadline. Chỉ thay priority/phạm vi có lý do và cập nhật CSV → catalogue/MoSCoW → nguồn/OQ/tiến độ; giữ ID đã dùng, không renumber làm mất truy xuất.

Phase 8 còn phải có BRD/SRS, quy trình/BRL/UC/US/AC, thiết kế/RTM, xử lý mâu thuẫn và điều kiện kiểm được của từng Must. P02-05 không thay gate đó và không cho phép code. Build/test/UAT/pilot sản phẩm Not Run.
'''
    fr_counts=Counter(r['Priority'] for r in rows if r['Classification']=='FR')
    distribution=f'{fr_counts[PRIORITIES[0]]} Must, {fr_counts[PRIORITIES[1]]} Should, {fr_counts[PRIORITIES[2]]} Could và {fr_counts[PRIORITIES[3]]} Won\'t core'
    text=text.replace('__FR_DISTRIBUTION__',distribution).replace('__MUST_FR__',str(fr_counts['Must Have'])).replace('__N_REQ__',str(len(rows)))
    return text


def main() -> None:
    parser=argparse.ArgumentParser()
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--check',action='store_true')
    parser.add_argument('--include-moscow',action='store_true',help=argparse.SUPPRESS)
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
    # Both views are mandatory now that the prioritization increment is complete.
    # The old --include-moscow flag remains accepted for recorded commands.
    output=moscow(rows)
    path=OUT/'MOSCOW_PRIORITIZATION.md'
    table=output.split('## Lý do và hệ quả hoãn cho từng yêu cầu')[1].split('## Điều kiện xem lại')[0]
    rendered=re.findall(r'^\| \[((?:BR|SHR|FR|NFR|TR)-\d{3})\]',table,re.M)
    assert rendered==[r['Requirement_ID'] for r in rows], 'MoSCoW rows missing, duplicated or reordered'
    if args.write:
        path.write_text(output,encoding='utf-8',newline='\n')
    else:
        assert path.read_text(encoding='utf-8')==output, 'MoSCoW differs from CSV'
    print(f'Passed: {len(rows)} requirements; classes={dict(Counter(r["Classification"] for r in rows))}; '
          f'priorities={dict(Counter(r["Priority"] for r in rows))}; statuses={dict(Counter(r["Status"] for r in rows))}; '
          '19 fields/source anchors/21 CND/BO coverage/parent layers/dependency DAG/Must prerequisites; documentation only.')


if __name__=='__main__':
    main()
