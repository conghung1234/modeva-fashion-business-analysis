"""Validate the simulated process source and render register/overview documents."""
import argparse
import csv
import json
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/03-business-process-analysis'
ELIC=ROOT/'docs/02-requirement-elicitation'
FIELDS={'id','name','owner','actors','objective','trigger','inputs','outputs','preconditions','asis_state',
        'asis_steps','tobe_steps','alternative','exceptions','postconditions','rule_notes','pain_points',
        'improvements','requirements','objectives','open_questions','sources'}
NAMES=['Đăng ký và đăng nhập','Tìm kiếm và lựa chọn sản phẩm','Quản lý giỏ hàng','Đặt hàng','Thanh toán',
       'Xác nhận đơn hàng','Kiểm tra và giữ tồn kho','Đóng gói và giao hàng','Hủy đơn hàng','Đổi trả và hoàn tiền',
       'Nhập kho','Quản lý sản phẩm','Quản lý khuyến mãi','Báo cáo doanh thu quản trị','Bán hàng tại cửa hàng']


def load_validate():
    model=json.loads((OUT/'process-model.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated'
    rows=model['processes']
    assert [r['id'] for r in rows]==[f'PROC-{i:03}' for i in range(1,16)]
    assert [r['name'] for r in rows]==NAMES
    with (ELIC/'requirements-catalogue.csv').open(encoding='utf-8',newline='') as f:
        requirements={r['Requirement_ID'] for r in csv.DictReader(f)}
    oq=(ELIC/'OPEN_QUESTIONS_LOG.md').read_text(encoding='utf-8')
    oq_ids={'OQ-'+x for x in re.findall(r'<a id="oq-(\d{3})"></a>',oq)}
    pp=(ELIC/'PAIN_POINT_ANALYSIS.md').read_text(encoding='utf-8')
    pp_ids={'PP-'+x for x in re.findall(r'<a id="pp-(\d{3})"></a>',pp)}
    process_ids={r['id'] for r in rows}
    for r in rows:
        assert set(r)==FIELDS,(r['id'],'schema')
        assert all(isinstance(v,(str,list)) and v for v in r.values()),r['id']
        assert all(all(isinstance(v,str) and v.strip() for v in items) for items in r.values() if isinstance(items,list)),r['id']
        assert r['owner'] in r['actors'],(r['id'],'owner not involved')
        assert all(re.fullmatch('SH-00[1-9]',x) for x in r['actors']),r['id']
        assert set(r['requirements'])<=requirements and len(r['requirements'])==len(set(r['requirements'])),r['id']
        assert set(r['open_questions'])<=oq_ids and set(r['pain_points'])<=pp_ids,r['id']
        assert all(re.fullmatch('BO-00[1-9]',x) for x in r['objectives']),r['id']
        assert r['asis_state'] in {'Digital absent; manual analogue','Manual simulated'},r['id']
        for target in re.findall(r'PROC-\d{3}',json.dumps(r,ensure_ascii=False)):
            assert target in process_ids,(r['id'],target)
        for source in r['sources']:
            file,sep,anchor=source.partition('#');path=(OUT/file).resolve()
            assert path.exists(),(r['id'],source)
            if sep:assert f'id="{anchor}"' in path.read_text(encoding='utf-8'),(r['id'],source)
    assert {x for r in rows for x in r['requirements'] if x.startswith('FR-')}=={x for x in requirements if x.startswith('FR-')},'FR coverage missing'
    assert {x for r in rows for x in r['pain_points']}==pp_ids
    assert {x for r in rows for x in r['objectives']}=={f'BO-{i:03}' for i in range(1,10)}
    assert next(r for r in rows if r['id']=='PROC-001')['asis_state'].startswith('Digital absent')
    assert next(r for r in rows if r['id']=='PROC-003')['asis_state'].startswith('Digital absent')
    return rows


def reqs(ids):
    return ', '.join(f'[{x}](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{x.lower()})' for x in ids)


def oqlinks(ids):
    return ', '.join(f'[{x}](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#{x.lower()})' for x in ids)


def pplinks(ids):
    return ', '.join(f'[{x}](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md#{x.lower()})' for x in ids)


def sources(ids):
    return ', '.join(f'[{Path(x.partition("#")[0]).stem}{"/"+x.partition("#")[2] if "#" in x else ""}]({x})' for x in ids)


def register(rows):
    text='''# MODEVA — Process Register và quy ước mô hình (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-001 |
| Version / ngày | 0.6 / 2026-12-20 |
| Phần | P03-01, tracking sau P03-06 |
| Trạng thái | 15 tổng quan/15 mô tả,30 BPMN/60 preview đã kiểm tài liệu; Phase3 đủ hồ sơ nội bộ |

## Nguồn và ranh giới phần này

**Mô phỏng phục vụ học tập**, không khảo sát/quan sát doanh nghiệp thật. [JSON nguồn](process-model.json) là nguồn chỉnh sửa cho register và [phân tích](PROCESS_ANALYSIS.md); [pipeline](../../scripts/process_pipeline.py) kiểm và sinh hai bản. Nguồn đầu vào là Scope, catalogue/PP, transcript/OBS/WKS/CFX ở Phase 2. Đây là mô hình nghiệp vụ mức tổng quan; chưa 30 sơ đồ BPMN, chưa ứng dụng hoặc kiểm thử quy trình thực tế.

AS-IS mô tả cách đáp ứng nhu cầu **giả định** tại quầy/tin nhắn/Excel; không biến website, giỏ hay tài khoản MODEVA tương lai thành hệ thống đang có. Digital absent; manual analogue = quy trình số chưa tồn tại, có cách xử lý nhu cầu thủ công tương ứng. Manual simulated = luồng thủ công được dựng từ nguồn, chưa quan sát thật. Mọi owner là trách nhiệm đề xuất, không phải người đã nhận deadline/phê duyệt.

## Danh mục 15 quy trình

| Process ID / tên | Owner đề xuất | Actor | AS-IS | Trigger | Năng lực catalogue liên quan |
|---|---|---|---|---|---|
'''
    for r in rows:
        text+=f'| <a id="{r["id"].lower()}"></a>[{r["id"]} — {r["name"]}](PROCESS_ANALYSIS.md#{r["id"].lower()}) | {r["owner"]} | {", ".join(r["actors"])} | {r["asis_state"]} | {r["trigger"]} | {reqs(r["requirements"])} |\n'
    text+='''
## Điểm vào/ra và liên hệ giữa các quy trình

PROC-012 cung cấp dữ liệu sản phẩm; PROC-011/007 cung cấp nguồn lượng. PROC-002/003 đưa lựa chọn sang PROC-004; đặt hàng gọi kiểm cam kết PROC-007 và dùng giá PROC-013. Thanh toán PROC-005, xác nhận PROC-006 và giao PROC-008 có thứ tự phụ thuộc phương thức/điều kiện, **không** một chuỗi bắt thu online trước cho mọi đơn. Hủy PROC-009 và hậu mãi PROC-010 nhận ngoại lệ khi cần. PROC-014 đối chiếu nguồn, không tự thay đổi lịch sử để khớp tổng. PROC-015 là hành trình quầy dùng lại năng lực chung, không thêm kho hoặc engine giá riêng.

Quan hệ trên là tái sử dụng năng lực và bàn giao hiện vật, không là call graph hay flow đã thực thi; việc PROC-004 gọi PROC-007 rồi tiếp tục không phải dependency triển khai vòng. BPMN chi tiết chỉ diễn giải hướng Proposed; cần chốt tham số điểm cam kết/điều kiện nhả/quyền tại OQ trước BRL/thiết kế baseline. Dữ liệu/phiếu/tham chiếu khác với hàng vật lý và tiền thật.

## Phạm vi bổ trợ giữ đầy đủ

FR-033/034/038 được gắn PROC-002/012 như năng lực trưng bày/wishlist/review bổ trợ full scope; không coi chúng đã chạy hoặc ép thành bước bắt buộc của mọi lần tìm hàng. FR-035/036 hỗ trợ PROC-011/007; FR-037/040 hỗ trợ PROC-014. FR-041 stacking vẫn thuộc PROC-013 full scope; FR-039 notification ở PROC-008 còn Conditional design. Nhãn sau core không xóa khỏi prompt. Chi tiết các UC phụ trợ thuộc phần đặc tả, không tự tạo Process ID thứ16 để thay danh mục15 gốc.

NFR-001…015 là ràng buộc xuyên luồng phù hợp, dù không lặp mọi ID trong mỗi dòng; NFR-011/013 về khôi phục/môi trường là điều kiện nền, không phải bước khách mua hàng. TR-001/003 chuẩn bị dữ liệu/chuyển đổi, TR-002 hướng dẫn/thử tác vụ, TR-004 chuẩn bị phép đo, TR-005 bàn giao: Planned ở các phase được giao, không thêm headcount hoặc gọi là tính năng đã hoạt động. BR/SHR được truy ngược qua parent của FR trong catalogue.

## Quy ước ID và hiện vật cho các lượt BPMN sau

- Giữ PROC-001…015, không renumber theo thứ tự vẽ. PR-001…015 trong tên file gợi ý của các prompt BPMN ánh xạ1:1 sang PROC cùng phần số, không là15 quy trình khác. Dùng Process ID canonical PROC trong nội dung và trace; không nhân tài liệu để giữ hai bộ ID.
- Mỗi quy trình có ASIS và TOBE, version riêng; đường dẫn canonical `diagrams/bpmn/PROC-001/as-is.bpmn`, `to-be.bpmn` và preview cùng gốc; mô tả tại `docs/03-business-process-analysis/processes/PROC-001.md`. Khi kết thúc P03-01 các file còn Planned; trạng thái hiện hành theo bảng tracking bên dưới. Đây là tên tương đương theo quy tắc file gợi ý, không thay phạm vi từng lượt.
- ID phần tử dự kiến: `PROC001_ASIS_Task_01`, `PROC001_TOBE_Gateway_01`, `..._Flow_01`, `..._Pool_Shop`, `..._Lane_Warehouse`; duy nhất trong XML, nhãn tiếng Việt có động từ/đối tượng.
- Mỗi mô hình kèm mục tiêu/actor/trigger/input/output/preconditions/main/alternative/exception/postconditions/rule notes/pain points/improvements; source/BO/requirement/OQ phải truy được. Rule notes còn Proposed, không tạo BRL giả.
- Dùng một pool shop và lane theo trách nhiệm cho vận hành nội bộ; khách, carrier/payment mock là participant khác khi có tương tác. Chủ shop kiêm Admin không biến thành hai người độc lập. Không tạo lane cho Excel hoặc cho “phê duyệt độc lập” chưa có người.

### Ký pháp BPMN cần giữ

Pool biểu diễn participant; lane phân chia trách nhiệm. Sequence flow đi trong pool, có thể qua lane; message flow nối participant khác pool. Start/end biểu diễn điểm vào/ra; task là công việc. Gateway phải khớp ý nghĩa rẽ nhánh/đồng bộ, có điều kiện rõ. Data association liên hệ dữ liệu, không thay control flow. Tham khảo [OMG BPMN 2.0.2, phần 7/9/10](https://www.omg.org/spec/BPMN/2.0.2/PDF) và [bộ tài liệu/schema chính thức](https://www.omg.org/spec/BPMN/2.0.2/About-BPMN/).

Quy ước riêng của dự án: tên nhánh diễn đạt kết quả, có đường chưa đủ/chưa rõ khi nghiệp vụ cần; timer chỉ đặt giá trị sau khi OQ có kết luận. Không coi message đã gửi là phía nhận xử lý xong. Với luồng số chưa có trong AS-IS, ghi rõ mô hình nhu cầu thủ công thay vì bịa thao tác web. Không dùng flowchart/Mermaid/context diagram rồi gọi đó là BPMN 2.0.

### Checklist cho lượt tạo BPMN chi tiết

Kiểm XML/schema và reference; đúng pool/lane/sequence/message, gateway và đường ngoại lệ; có BPMNDI shape/edge/waypoint, ID duy nhất; mở bằng công cụ BPMN tương thích và xuất SVG/PNG để review chồng lấn/nhãn. Khi chưa mở/kiểm thì ghi Not Run, không báo Passed chỉ từ XML well-formed. Mỗi AS-IS/TO-BE phải đối chiếu hiện vật nguồn và OQ, không giả phê duyệt.

## Trạng thái handoff

Register có15 quy trình, mức phân tích tổng quan đủ P03-01. Tám trạng thái đơn gốc và ma trận quyền/TTL/policy/công thức chưa được chốt chỉ nhờ vẽ luồng. 24 OQ giữ8 Partially clarified — Proposed/16 Open/0 Closed. Catalogue vẫn80 dòng,21 Proposed/59 Needs clarification. Gate Phase8 và build/test/UAT/pilot sản phẩm Not Run.

## Tracking chi tiết sau P03-06

| Canonical / alias prompt | Mô tả và cặp BPMN | Kiểm tài liệu / giới hạn |
|---|---|---|
| PROC-001 / PR-001 | [Mô tả](processes/PROC-001.md), [AS-IS](../../diagrams/bpmn/PROC-001/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-001/to-be.bpmn) | XSD/reference/BPMNDI, Modeler import/edit/undo/roundtrip và preview đã kiểm; nghiệp vụ mô phỏng, chưa app |
| PROC-002 / PR-002 | [Mô tả](processes/PROC-002.md), [AS-IS](../../diagrams/bpmn/PROC-002/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-002/to-be.bpmn) | Như trên; tách nguồn chưa rõ với query rỗng, xem/chọn chưa giữ |
| PROC-003 / PR-003 | [Mô tả](processes/PROC-003.md), [AS-IS](../../diagrams/bpmn/PROC-003/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-003/to-be.bpmn) | Như trên; chưa giỏ số AS-IS, tổng dự kiến/chưa giữ và checkout kiểm lại |
| PROC-004 / PR-004 | [Mô tả](processes/PROC-004.md), [AS-IS](../../diagrams/bpmn/PROC-004/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-004/to-be.bpmn) | Như trên; request/gửi lại/consent theo bản, cam kết ở interface PROC-007, chưa thu |
| PROC-005 / PR-005 | [Mô tả](processes/PROC-005.md), [AS-IS](../../diagrams/bpmn/PROC-005/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-005/to-be.bpmn) | Như trên; ba pool, tách COD/online/quầy và thu/ghi nội bộ/muộn, không tiền thật |
| PROC-006 / PR-006 | [Mô tả](processes/PROC-006.md), [AS-IS](../../diagrams/bpmn/PROC-006/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-006/to-be.bpmn) | Như trên; bản/quyền/điều kiện tiền/tồn, sửa có căn cứ và chờ bàn giao |
| PROC-007 / PR-007 | [Mô tả](processes/PROC-007.md), [AS-IS](../../diagrams/bpmn/PROC-007/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-007/to-be.bpmn) | Như trên; tra/giữ/nhả, đúng phần chưa xuất, không âm/lặp hoặc hứa hàng chờ kiểm |
| PROC-008 / PR-008 | [Mô tả](processes/PROC-008.md), [AS-IS](../../diagrams/bpmn/PROC-008/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-008/to-be.bpmn) | Như trên; ba pool, bản/bàn giao/xuất/nguồn giao, thất bại và tranh lệch có việc theo dõi |
| PROC-009 / PR-009 | [Mô tả](processes/PROC-009.md), [AS-IS](../../diagrams/bpmn/PROC-009/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-009/to-be.bpmn) | Như trên; hủy trước/sau/bàn giao bất định, không tự nhả hàng đã xuất/hoàn tiền |
| PROC-010 / PR-010 | [Mô tả](processes/PROC-010.md), [AS-IS](../../diagrams/bpmn/PROC-010/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-010/to-be.bpmn) | Như trên; nhận/kiểm, consent và dành size thay, trần/kết quả hoàn mock, từ chối vẫn giữ hồ sơ |
| PROC-011 / PR-011 | [Mô tả](processes/PROC-011.md), [AS-IS](../../diagrams/bpmn/PROC-011/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-011/to-be.bpmn) | Như trên; dự kiến/thực nhận/đạt/cách ly/thiếu, nhận từng đợt và H→Q có nguồn, không nhập lặp |
| PROC-012 / PR-012 | [Mô tả](processes/PROC-012.md), [AS-IS](../../diagrams/bpmn/PROC-012/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-012/to-be.bpmn) | Như trên; SKU trùng, nguồn ảnh/bảng đo, giá/snapshot/lifecycle và nghĩa vụ lịch sử |
| PROC-013 / PR-013 | [Mô tả](processes/PROC-013.md), [AS-IS](../../diagrams/bpmn/PROC-013/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-013/to-be.bpmn) | Như trên; cấu hình/báo giá/chốt/khôi phục có nguồn, quota chung và core/full stacking |
| PROC-014 / PR-014 | [Mô tả](processes/PROC-014.md), [AS-IS](../../diagrams/bpmn/PROC-014/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-014/to-be.bpmn) | Như trên; grain/kỳ/as-of/coverage, gross/phí/net và export full scope cùng nguồn/quyền |
| PROC-015 / PR-015 | [Mô tả](processes/PROC-015.md), [AS-IS](../../diagrams/bpmn/PROC-015/as-is.bpmn), [TO-BE](../../diagrams/bpmn/PROC-015/to-be.bpmn) | Như trên; quầy cùng tồn/giá/quota, ca thường lệ gọn, tiền/giao bất định không áp lại mù |

Hiện30/30 file BPMN AS-IS/TO-BE chi tiết,15/15 mô tả và60 SVG/PNG; đây là số hiện vật, không % effort hoặc hiệu quả. Nguồn/giới hạn XSD/editor ở [BPMN Tooling](../project-control/BPMN_TOOLING.md), review tại [P03-02](../project-control/REVIEW_P03_02.md), [P03-03](../project-control/REVIEW_P03_03.md), [P03-04](../project-control/REVIEW_P03_04.md), [P03-05](../project-control/REVIEW_P03_05.md) và [P03-06](../project-control/REVIEW_P03_06.md). [GAP](GAP_ANALYSIS.md) đối chiếu đủ15 quy trình, [kế hoạch cải tiến](PROCESS_IMPROVEMENTS.md) giữ12 BPI có owner/điều kiện/evidence. Trace013…015 chỉ làm rõ ID/nguồn đã có, không thêm requirement/headcount hoặc đổi policy/OQ; owner/Admin vẫn cùng người. Đủ hồ sơ Phase3 nội bộ, chưa baseline/sign-off/gate Phase8 hoặc ứng dụng.
'''
    return text


def analysis(rows):
    text='''# MODEVA — Process Analysis: AS-IS/TO-BE tổng quan (mô phỏng)

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-002 |
| Version / ngày | 0.6 / 2026-12-20 |
| Phần | P03-01, nguồn/trace cập nhật sau P03-06 |
| Trạng thái | Tài liệu tổng quan Proposed; BPMN chi tiết theo tracking register, chưa BRL baseline hoặc quan sát thật |

## Cách đọc và giới hạn

**Mô phỏng phục vụ học tập.** Cùng người soạn dựng AS-IS từ transcript/OBS/Scope và đề xuất TO-BE theo catalogue/CFX; không có xác nhận độc lập. [JSON chuẩn](process-model.json), [register/quy ước](PROCESS_REGISTER.md) và [pipeline](../../scripts/process_pipeline.py) giữ ID/field nhất quán. Mỗi khối có đủ14 nhóm mô tả quy trình từ prompt và thêm source/trace/OQ; đây là mức tổng quan, không gọi là30 BPMN đã hoàn tất.

Actor là nhóm vai trò, không phải thêm người: một owner + E01 quản lý, E02/E03 bán hàng, E04 kho, E05 ORD. Owner kiêm Admin vẫn một người. Những ví dụ số dưới đây là hiện vật dựng; không phải log vận hành, thời gian đo hoặc bằng chứng đạt KPI. Main Flow dưới đây là TO-BE đề xuất; AS-IS, Alternative và Exception được tách riêng. Rule notes là hướng/điểm chưa rõ, chưa có BRL đã baseline.
'''
    for r in rows:
        text+=f'\n<a id="{r["id"].lower()}"></a>\n## {r["id"]} — {r["name"]}\n\n'
        text+=f'**Process ID:** {r["id"]}. **Mục tiêu:** {r["objective"]}\n\n**Actor:** {", ".join(r["actors"])}. **Owner đề xuất:** {r["owner"]}.\n\n**Trigger:** {r["trigger"]}\n'
        for heading,key in [('Input','inputs'),('Output','outputs'),('Preconditions','preconditions')]:
            text+=f'\n**{heading}:** '+ '; '.join(r[key])+'.\n'
        text+=f'\n### AS-IS — {r["asis_state"]}\n\n'
        text+='\n'.join(f'{i}. {step}' for i,step in enumerate(r['asis_steps'],1))+'\n'
        text+='\n### Main Flow — TO-BE Proposed\n\n'
        text+='\n'.join(f'{i}. {step}' for i,step in enumerate(r['tobe_steps'],1))+'\n'
        for heading,key in [('Alternative Flow','alternative'),('Exception Flow','exceptions'),('Postconditions','postconditions'),('Business Rules — ghi chú Proposed, chưa BRL','rule_notes'),('Improvement Opportunities','improvements')]:
            text+=f'\n**{heading}:**\n\n'+'\n'.join('- '+x for x in r[key])+'\n'
        text+=f'\n**Pain Points:** {pplinks(r["pain_points"])}. **BO:** {", ".join(r["objectives"])}.\n'
        text+=f'\n**Requirements:** {reqs(r["requirements"])}.\n\n**Open Questions:** {oqlinks(r["open_questions"])}.\n\n**Nguồn mô phỏng/Scope:** {sources(r["sources"])}.\n'
    text+='''
## Root Cause Analysis — giả thuyết cần kiểm

Chuỗi bên dưới là cách BA phân tích **tình huống được dựng**, không kết luận căn nguyên thực địa hoặc quy lỗi cá nhân. Mỗi mũi tên là một quan hệ cần kiểm bằng hiện vật/quan sát nếu áp dụng thật; có thể có nguyên nhân khác. Không coi mọi vấn đề chỉ do thiếu phần mềm.

| RCA / PP | Chuỗi vì sao ứng viên | Dấu hiệu cần đối chứng và hướng cải tiến |
|---|---|---|
| <a id="rca-001"></a>RCA-001 / PP-001 | Hai lời hứa → cùng đọc lượng cũ → chưa có điểm cam kết chung → nhầm có mặt/được bán/đã dành → thiếu định nghĩa và trách nhiệm cập nhật | So request/phiếu giữ/nhả và nguồn lượng ở PROC-004/007/011; mốc chung + kiểm đồng thời, không chỉ thêm màn hình tồn |
| <a id="rca-002"></a>RCA-002 / PP-002 | Người sau dùng bản cũ → sửa ở tin/phiếu khác → không thấy phiên bản/tác động → chưa định nghĩa trường/mốc được sửa → kiểm soát bàn giao thiếu | So bản trước/sau, ai nhận phiếu ở PROC-004/006/008; snapshot, field/mốc/quyền, xác nhận tác động |
| <a id="rca-003"></a>RCA-003 / PP-003 | Hỏi lại/chờ việc → không rõ ai xử lý/đang thiếu gì → thông tin phân tán → chưa có đơn vị request/bàn giao → thiếu quy ước tiếp nhận | So ca thuận lợi và ca đổi người ở PROC-004/006/015; chủ thể rõ, đo active/chờ riêng, không thêm duyệt mọi ca |
| <a id="rca-004"></a>RCA-004 / PP-004 | Báo đã xong sai → nhận yêu cầu bị hiểu là kết quả → đơn/giao/tiền gộp nhãn → thiếu nguồn/mốc/cách xác minh → chưa định nghĩa nghĩa vụ còn chờ | So nguồn thu/giao/hủy ở PROC-005/008/009; tách trạng thái/tác vụ và giữ nhánh chưa rõ |
| <a id="rca-005"></a>RCA-005 / PP-005 | Số giao khác tiền về → so gross với net/khác kỳ → phí/hoàn/cut-off chưa rõ → nguồn chỉ số rời → thiếu định nghĩa và đường truy dòng | So 350k/25k/325k và kỳ ở PROC-014; kiểm công thức/nguồn/coverage trước dashboard |
| <a id="rca-006"></a>RCA-006 / PP-006 | Đơn gắn sai người → dùng lại địa chỉ/định danh chưa xác minh → tên/số dùng chung bị coi duy nhất → thiếu tiêu chí gộp và quyền xem → ưu tiên nhập nhanh chưa kiểm hệ quả | So tình huống số dùng chung/đổi địa chỉ ở PROC-001/004; không ép account hoặc tự gộp |
| <a id="rca-007"></a>RCA-007 / PP-007 | Tổng ưu đãi khác nhau → hiểu khác tính/tương thích mã → ảnh chương trình cũ thành căn cứ → hiệu lực/cơ sở giảm/quyền chưa rõ → chưa có bảng quyết định chung | So bảng tổ hợp/giá đã chốt ở PROC-013; core một mã có kiểm, full stacking vẫn theo dõi |
| <a id="rca-008"></a>RCA-008 / PP-008 | Hứa đổi hết size/bán hàng chưa kiểm → gộp nhận vật lý với đủ điều kiện → thiếu điểm kiểm/giữ SKU thay và consent → chưa rõ điều kiện/quyền → hồ sơ hậu mãi chưa xuyên suốt | So đơn gốc/kiểm hàng/lựa chọn/hoàn ở PROC-010; cách ly và quyết định trước tác động |
| <a id="rca-009"></a>RCA-009 / PP-009 | Không biết ai sửa → quyền quá rộng/dùng chung account → thiếu audit/thẩm quyền theo tác động → nhầm kiêm nhiệm với reviewer độc lập → chưa chốt kiểm soát bù | So quyền/log/chứng từ ở PROC-001/006/010/011; giữ điểm dừng khi thiếu người hợp lệ |

Nguồn gốc PP/giả thuyết: [Pain Point Analysis](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md), [5 Whys Phase1](../01-project-initiation/PROBLEM_STATEMENT.md) và source từng quy trình. Các chuỗi được mở rộng để định hướng kiểm, không thêm số sự cố hoặc xác nhận baseline.

## Business Process Improvement ban đầu

Ưu tiên khép nghĩa vụ và kiểm soát nguồn: chuẩn SKU/size, một mốc cam kết, bản chốt có lịch sử, phân công/việc chờ, tách giao–thu–hủy, hậu mãi có kiểm, giá có điều kiện và báo cáo truy được. Cải tiến gồm cả quy ước/trách nhiệm/đo lường, không chỉ tự động hóa. Giữ ca quầy thuận lợi, không biến mọi sửa thông tin nhỏ thành chờ owner.

Lợi ích chỉ là kỳ vọng theo BO. Khi có điều kiện thật phải kiểm tập request đầy đủ, lý do lỗi, mốc đối chứng, thời gian active/chờ và số đối soát; không dùng survey/role-play thay actual. Scope core/full và priority vẫn theo catalogue/MoSCoW; quy trình không tự đổi priority hoặc chốt policy. Ở snapshot P03-01 chưa có BPMN/XML/BPMNDI; sau P03-06 đủ chi tiết PROC-001…015 theo [tracking register](PROCESS_REGISTER.md),30 BPMN đã kiểm tài liệu. GAP và kế hoạch12 BPI được rà đủ15 quy trình, không đồng nghĩa cải tiến đã triển khai hoặc được đo. Chưa test thực thi quy trình hoặc ứng dụng.
'''
    return text


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--write',action='store_true');parser.add_argument('--check',action='store_true');args=parser.parse_args()
    if args.write==args.check:parser.error('Choose --write or --check')
    rows=load_validate()
    for name,content in [('PROCESS_REGISTER.md',register(rows)),('PROCESS_ANALYSIS.md',analysis(rows))]:
        anchors=re.findall(r'<a id="(proc-\d{3})"></a>',content)
        assert anchors==[r['id'].lower() for r in rows],(name,'duplicate/missing/reordered process')
        if args.write:(OUT/name).write_text(content,encoding='utf-8',newline='\n')
        else:assert (OUT/name).read_text(encoding='utf-8')==content,(name,'differs from JSON')
    print('Passed: 15 ordered unique processes; required fields/source/SH/BO/PP/OQ/41 FR coverage; one block per process; register/analysis match JSON. Documentation only; workflow execution/app tests Not Run.')

if __name__=='__main__':main()
