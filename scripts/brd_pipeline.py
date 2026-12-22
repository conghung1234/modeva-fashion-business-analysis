from change_overlay import append_change
"""Validate BRD refinements against the catalogue and render documentation only."""
import argparse
import json
from pathlib import Path
import os
from requirements_pipeline import load_validate as catalogue_rows, values

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/04-requirements-specification'
ELIC=ROOT/'docs/02-requirement-elicitation'
FIELDS={'id','owner','goal','boundary','scenarios','measurement','processes','questions','priority_reason'}


def load_validate():
    rows=catalogue_rows();by_id={r['Requirement_ID']:r for r in rows}
    source=json.loads((OUT/'business-requirements.json').read_text(encoding='utf-8'))
    assert source['evidence_type']=='Simulated' and source['version']=='0.1'
    items=source['requirements']
    assert [r['id'] for r in items]==[r['Requirement_ID'] for r in rows if r['Classification']=='BR']
    assert len(items)==10
    for item in items:
        rid=item['id'];base=by_id[rid]
        assert set(item)==FIELDS and all(item[k] for k in FIELDS),(rid,'empty/missing refinement')
        assert item['owner'] in values(base['Stakeholder']),(rid,'owner outside existing stakeholders')
        assert len(item['scenarios'])==3
        for case in item['scenarios']:
            assert set(case)=={'situation','expected'} and all(case.values())
        assert len(set(item['processes']))==len(item['processes'])
        for pid in item['processes']:
            assert pid.startswith('PROC-') and (ROOT/'docs/03-business-process-analysis/processes'/f'{pid}.md').exists()
        for oq in item['questions']:
            assert f'id="{oq.lower()}"' in (ELIC/'OPEN_QUESTIONS_LOG.md').read_text(encoding='utf-8'),(rid,'unknown OQ',oq)
    return rows,items


def req_links(ids):
    return ', '.join(f'[{rid}](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{rid.lower()})' for rid in ids) or 'None'


def source_links(cell):
    result=[]
    for ref in values(cell):
        filename,sep,anchor=ref.partition('#')
        rel=Path(os.path.relpath((ELIC/filename).resolve(),OUT)).as_posix()
        result.append(f'[{ref}]({rel+(sep+anchor if sep else "")})')
    return '; '.join(result)


def contributes(rid,target,by_id):
    return rid==target or any(contributes(p,target,by_id) for p in values(by_id[rid]['Parent_Requirements']))


def render_brd(rows,items):
    from phase5_handoff import append_handoff
    by_id={r['Requirement_ID']:r for r in rows}
    text='''# MODEVA — Business Requirements Document

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-002 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | P04-01 |
| Trạng thái | BRD Draft/Proposed từ nguồn mô phỏng, chưa baseline/phê duyệt hoặc triển khai |

## Tóm tắt và quyết định cần hỗ trợ

**Mô phỏng phục vụ học tập**, một cửa hàng thời trang giả định tại Việt Nam, chủ+5 nhân viên, một cửa hàng/khu chứa và tồn SKU chung. Các nguồn phỏng vấn/khảo sát/walkthrough/CFX đều do người soạn dựng, không xác nhận độc lập hoặc phê duyệt khách thật. Owner kiêm Admin cùng người, không reviewer độc lập. BA/TECH/QA là vai trò dự án, không thêm nhân viên vận hành.

MODEVA cần nối tiếp nhận đa kênh với cam kết đúng SKU/giá, nguồn giao–tiền và nghĩa vụ hậu mãi, số quản trị truy được, thay cho các phiếu/bảng/tin rời trong kịch bản. Đây là lý do kinh doanh để xét giải pháp, chưa kết luận phần mềm chắc giảm sai sót/chi phí. Ca quầy thuận lợi vẫn được giữ gọn; không mọi nhu cầu đều cần thêm phê duyệt hoặc tích hợp tự động.

BRD cụ thể hóa10 BR hiện có, nối9 BO/nguồn/SHR/FR/NFR/TR và15 quy trình; không tạo BR trùng để đạt chỉ tiêu. [CSV19 trường](../02-requirement-elicitation/requirements-catalogue.csv) là nguồn chuẩn tên/nội dung/giá trị/ưu tiên/trạng thái/quan hệ; [JSON refinement](business-requirements.json) bổ sung mục tiêu/bối cảnh/case/cách đo; [pipeline](../../scripts/brd_pipeline.py) sinh/kiểm bản này. Muốn sửa nội dung phải sửa đúng nguồn rồi sinh lại, không chỉnh riêng bản sinh.

## Bối cảnh, vấn đề và giá trị kỳ vọng

[Problem Statement](../01-project-initiation/PROBLEM_STATEMENT.md) có9 PB; [Business Objectives](../01-project-initiation/BUSINESS_OBJECTIVES.md) và [Success Metrics](../01-project-initiation/SUCCESS_METRICS.md) là nguồn mục tiêu/mẫu số/điều kiện đo.60 mẫu/8 danh mục/~240 SKU,400 request/tháng (60% quầy/40% từ xa),450.000đ/request đều là ASM, không benchmark/actual.4%→1% sai cam kết,8%→2% lỗi nhập,12→8 phút thao tác và6→1 giờ báo cáo là giả thuyết, chưa lợi ích đo được; không cộng các nhóm lỗi trùng nhau hoặc dùng300 đơn demo thay tập request vận hành.

Đơn/quầy dùng một nguồn SKU/giá/quota, giữ snapshot nội dung đã xác nhận. Tiền hàng/gross COD/phí/tiền ròng là khái niệm khác nhau; thu/hoàn chỉ mock. Trang/ảnh chuyển tiền không tự là nguồn xác nhận. Khoản đến muộn, kết quả bất định và request gửi lại giữ tham chiếu/việc tra, không tạo tác động lần hai. Báo cáo là quản trị, không chứng nhận kế toán/thuế pháp định hoặc lời khuyên tài chính.

## Phạm vi và ranh giới

[Project Scope](../01-project-initiation/PROJECT_SCOPE.md) là nguồn ranh giới, [MoSCoW](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md) giữ core/full/conditional. Website tiếng Việt/VNĐ responsive và quản trị/POS phục vụ cửa hàng giả định; social là nguồn tư vấn do nhân viên ghi, chưa API social tự động. Carrier/payment chỉ mock, không tiền/giao thật, không tự đăng ký/trả phí dịch vụ hoặc thêm chi nhánh/kho riêng.

Core đề xuất cần khép tiếp nhận→tổng/consent→cam kết SKU/quota→nguồn thu/giao→hủy/hậu mãi→nhận/điều chỉnh kho→đối chiếu quản trị với quyền/audit/retry. FR-021 workflow đổi,033 media/collection,034 wishlist,035 NCC/PO,036 cảnh báo,037 dashboard,038 review,040 export,041 stacking vẫn thuộc full scope sau core; FR-039 conditional design. [MVP_SCOPE](MVP_SCOPE.md) giữ lý do/31 FR core/11 mục ngoài core-conditional và workaround/điều kiện quay lại; chưa scope Approved/fit400h. Hoãn không là bỏ yêu cầu gốc.

Chủ+5 nhân viên với Sales/Order Ops kiêm nhiệm theo ASM-B15/B17; permission theo vai trò×đối tượng×tác động×mốc cần đặc tả. Không cấp quyền hoàn/điều chỉnh cho toàn bộ Sales chỉ để luồng qua. [Stakeholder Register](../01-project-initiation/STAKEHOLDER_REGISTER.md) và [RACI](../01-project-initiation/RACI_MATRIX.md) giữ trách nhiệm gốc.

## Nguồn, phương pháp và cách đọc trace

Nguồn trực tiếp trong từng BR trỏ Phase2; [Phase3](../03-business-process-analysis/PROCESS_REGISTER.md), [GAP](../03-business-process-analysis/GAP_ANALYSIS.md)/[12 BPI](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md) là phân tích dẫn xuất từ cùng nguồn, không bằng chứng độc lập xác nhận chính nó. BRD giữ loại nguồn rõ.30 BPMN/15 mô tả đã kiểm tài liệu, không workflow/app/UAT.

Priority/Status của từng BR lấy từ catalogue. Mười BR đều Must Have/Proposed cấp nhu cầu kinh doanh; không đồng nghĩa mọi FR con Must/core hoặc10 BR đã đủ chi tiết để baseline. Các OQ bối cảnh bên dưới thuộc policy/yêu cầu con/thiết kế, không tự gán thành OQ trực tiếp mới của dòng BR hoặc đổi21 Proposed/59 Needs clarification. Tập FR/NFR/TR dưới mỗi BR suy qua Parent_Requirements (FR→SHR→BR; NFR/TR→BR/SHR), nhiều-nhiều, không đếm thành feature/effort trùng; giới hạn NFR toàn cục vẫn áp dụng dù không liệt kê lại hết.

## Chỉ mục10 Business Requirements

| BR | Tên | BO | Priority / Status | Owner đề xuất |
|---|---|---|---|---|
'''
    for item in items:
        r=by_id[item['id']];text+=f'| [{r["Requirement_ID"]}](#{r["Requirement_ID"].lower()}) | {r["Name"]} | {r["Related_Business_Objective"]} | {r["Priority"]} / {r["Status"]} | {item["owner"]} |\n'
    for item in items:
        r=by_id[item['id']];rid=r['Requirement_ID']
        children={kind:[row['Requirement_ID'] for row in rows if row['Classification']==kind and contributes(row['Requirement_ID'],rid,by_id)] for kind in ['SHR','FR','NFR','TR']}
        text+=f'\n<a id="{rid.lower()}"></a>\n## {rid} — {r["Name"]}\n\n'
        text+=f'**Yêu cầu kinh doanh:** {r["Description"]}\n\n**Mục tiêu / BO:** {item["goal"]} Liên kết {r["Related_Business_Objective"]}.\n\n'
        text+=f'**Nguồn trực tiếp mô phỏng:** {source_links(r["Source"])}.\n\n**Giá trị:** {r["Business_Value"]}\n\n'
        text+=f'**Stakeholder / owner:** {r["Stakeholder"]}; owner đề xuất {item["owner"]}. **Priority / Status:** {r["Priority"]} / {r["Status"]}. **Lý do:** {item["priority_reason"]}\n\n'
        text+=f'**Ranh giới / điều kiện:** {item["boundary"]}\n\n'
        text+='| Tình huống mô phỏng cục bộ, chưa AC/TC | Kết quả kinh doanh cần giữ |\n|---|---|\n'
        for case in item['scenarios']:text+=f'| {case["situation"]} | {case["expected"]} |\n'
        text+=f'\n**Cách đo / xác minh dự kiến:** {item["measurement"]} {r["Validation_Approach"]}\n\n'
        text+='**Quy trình dẫn xuất:** '+', '.join(f'[{pid}](../03-business-process-analysis/processes/{pid}.md)' for pid in item['processes'])+'.\n\n'
        for kind,ids in children.items():text+=f'**Trace {kind}:** {req_links(ids)}.\n\n'
        text+='**Điểm cần làm rõ bối cảnh:** '+', '.join(f'[{oq}](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#{oq.lower()})' for oq in item['questions'])+'. Không tự chốt từ ví dụ.\n'
    text+='''
## Giả định, ràng buộc, rủi ro và dependency

- [ASSUMPTIONS](../../ASSUMPTIONS.md) giữ giả định gốc, không biến nguồn mô phỏng thành actual. Core400h×100k+20%=48 triệu khác WBS976–1580h trước dự phòng toàn scope; chưa timesheet/capacity/fit được xác nhận, cần ước lượng bottom-up sau thiết kế/gate.
- Điểm cam kết SKU/quota/snapshot phải nhất quán tại lúc ghi; nhìn trước không bảo đảm thắng tranh chấp. Nhả R chưa xuất khác xuất/nhận kiểm H→Q; hủy/giao không được áp tác động trái nhau. Cơ chế transaction/API/schema còn phase sau.
- Tám trạng thái đơn gốc giữ nguyên; pending work/payment/inventory tách khỏi state đơn, mapping còn Proposed. TTL, quyền/hạn mức, policy hủy/đổi/hoàn, compatibility/phí/rounding, định nghĩa kỳ/grain và workload/RPO/RTO chưa tự chốt.
- Dữ liệu/asset phải có nguồn/quyền, không PII/secret/tiền thật. Website/POS mới có rủi ro tải vận hành, dữ liệu chuẩn sai, nguồn bất định, quyền kiêm nhiệm, scope vượt công suất; giữ [Risk Register](../01-project-initiation/RISK_REGISTER.md) và [12 BPI Proposed](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md), chưa hạ risk vì đủ tài liệu.
- Dependency catalogue là năng lực trực tiếp, không call graph; không ép luồng tiền trước mọi loại đơn hoặc carrier cho giao quầy. Chính sách chưa rõ có người/đường xử lý chờ, không thành công giả hoặc làm thêm thao tác nhạy cảm khi retry.

## Điều kiện chuyển tiếp và tình trạng thực hiện

P04-01 chỉ BRD/ID/MVP/catalogue, chưa SRS/FRD/rules/UC/stories/AC/RTM Excel/thiết kế/API/DB. [ID_CONVENTIONS](ID_CONVENTIONS.md) giữ chuỗi BO→BR→FR→BRL→UC→US→AC→Screen→API→TC→Implementation/Test; phần sau Planned, chưa cấp ID giả. Ít nhất10 BR ở đây là10 ID hiện hữu, không thêm bản sao.

Điều kiện review BRD: đúng nguồn/BO/giá trị/priority, scope đầy đủ và điểm thiếu rõ, không dùng test pass tài liệu làm business approval.24 OQ giữ8 partial/16 Open/0 Closed. Product implementation chưa bắt đầu; app/workflow/permission/race/idempotency/UAT/pilot/gate Phase8 **Not Run**. Khi được giao phần sau mới refine SRS/FRD/tiêu chí, không tự mở P04-02 trong tài liệu này.
'''
    return append_handoff(text)


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');args=p.parse_args()
    assert args.write != args.check,'Choose --write or --check'
    rows,items=load_validate();expected=render_brd(rows,items);path=OUT/'BRD.md';expected=append_change(expected,path,normalize=True)
    if args.write:path.write_text(expected,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==expected,'BRD differs from catalogue/refinement source'
    print('Passed:10 existing BR with owner/source/BO/value/priority,30 expected business scenarios, known process/OQ and derived parent traces; BRD matches sources. Documentation only, no approval/product tests.')


if __name__=='__main__':main()
