"""Render a proposed MVP boundary from unchanged catalogue release decisions."""
import argparse
import json
from collections import Counter
from pathlib import Path
from requirements_pipeline import load_validate as catalogue_rows, values
from brd_pipeline import req_links

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/04-requirements-specification'


def load_validate():
    rows=catalogue_rows();by_id={r['Requirement_ID']:r for r in rows}
    model=json.loads((OUT/'mvp-scope.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['version']=='0.1'
    groups=model['core_groups'];assert len(groups)==10
    assigned=[]
    for group in groups:
        assert set(group)=={'name','requirements','reason','minimum_outcome'} and all(group.values())
        assigned+=group['requirements']
    core={r['Requirement_ID'] for r in rows if r['Classification']=='FR' and r['Release_Scope']=='Core'}
    assert len(assigned)==len(set(assigned)) and set(assigned)==core,'Core FR group coverage differs from catalogue'
    deferred=model['deferred'];ids=[item['id'] for item in deferred]
    assert len(ids)==len(set(ids)) and set(ids)=={r['Requirement_ID'] for r in rows if r['Release_Scope']!='Core'},'Lost or duplicated deferred/conditional requirement'
    for item in deferred:
        assert set(item)=={'id','reason','workaround','return_condition','decision_owner'} and all(item.values())
        assert item['decision_owner'] in {f'SH-{n:03}' for n in range(1,10)}
        assert by_id[item['id']]['Deferral_Impact']!='None'
    for r in rows:
        if r['Release_Scope']=='Core':
            assert all(by_id[d]['Release_Scope']=='Core' for d in values(r['Dependencies'])),(r['Requirement_ID'],'hidden deferred prerequisite')
    return rows,model


def render(rows,model):
    from phase5_handoff import append_handoff
    by_id={r['Requirement_ID']:r for r in rows}
    text='''# MODEVA — Phạm vi MVP đề xuất và kế hoạch đầy đủ

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-003 |
| Version / ngày | 0.1 / 2026-12-20 |
| Phần | P04-01 |
| Trạng thái | Proposed MVP/core, chưa Approved/baseline/fit effort hoặc triển khai |

## Quyết định phạm vi và căn cứ

**Mô phỏng phục vụ học tập.** MVP đề xuất dùng ranh giới Core của catalogue hiện có, giữ luồng bán tại quầy và website với cùng nguồn SKU/giá/quota/tiền. Mục tiêu là một luồng bán–cam kết–giao–tiền–hậu mãi–đối chiếu có kiểm soát; không chỉ trang trưng bày hoặc nút thành công giả. Đây là đề xuất trình tự phát hành, không xác nhận mọi Must đủ chi tiết hoặc vừa400 giờ.

[CSV catalogue](../02-requirement-elicitation/requirements-catalogue.csv)/[MoSCoW](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md) vẫn là nguồn priority/release/dependencies, [BRD](BRD.md) giải thích10 BR/9 BO và [Scope](../01-project-initiation/PROJECT_SCOPE.md) giữ nghĩa vụ full scope. [JSON phạm vi](mvp-scope.json) bổ sung lý do/nhóm/workaround/điều kiện quay lại, [pipeline](../../scripts/mvp_pipeline.py) sinh bản này; không sửa riêng Markdown hoặc âm thầm đổi CSV để giảm số lượng. Owner refinement trong bảng là đề xuất điều phối, không phê duyệt shop thật hoặc thay Stakeholder nguồn.

Chưa có capacity/timesheet/ước lượng chi tiết đủ để hạ Must. Giữ nguyên68 Must/9 Should/1 Could/2 Won't core,21 Proposed/59 Needs clarification. Nếu sau thiết kế vượt công suất, phải replan hoặc đề nghị thay đổi scope/priority có lý do/impact/nguồn, giữ lịch sử và full scope; không bỏ quyền/toàn vẹn/đối soát để ép fit lịch. FR-007 là Should nhưng đang Core, có cách giản lược được nêu; Core không đồng nghĩa mọi dòng là Must.

## Số lượng và ý nghĩa

| Phân loại | Core | Full scope after core | Conditional design | Tổng |
|---|---:|---:|---:|---:|
'''
    for kind in ['BR','SHR','FR','NFR','TR']:
        c=Counter(r['Release_Scope'] for r in rows if r['Classification']==kind)
        text+=f'| {kind} | {c["Core"]} | {c["Full scope after core"]} | {c["Conditional design"]} | {sum(c.values())} |\n'
    total=Counter(r['Release_Scope'] for r in rows)
    text+=f'| Tổng dòng catalogue | {total["Core"]} | {total["Full scope after core"]} | {total["Conditional design"]} | {len(rows)} |\n'
    text+='''
69 dòng Core gồm10 BR/9 SHR/31 FR/15 NFR/4 TR; không69 feature/69 task hoặc % effort vì có quan hệ cha/con và kiểm soát xuyên luồng. Ngoài core có9 FR+TR-001 full scope và FR-039 conditional. Không lấy174 tình huống Phase3 hoặc30 case BRD làm TC Passed/coverage triển khai.

##10 nhóm năng lực core và kết quả tối thiểu cần có

Các kết quả dưới đây là phạm vi nghiệp vụ/định hướng refinement, chưa AC/TC/baseline hoặc chức năng đã chạy. Toàn bộ FR Core xuất hiện đúng một nhóm để quản lý phạm vi; luồng thực thi có thể dùng lại giữa các nhóm, không tạo engine/tồn/quyền riêng.

'''.replace('##10','## 10')
    for number,group in enumerate(model['core_groups'],1):
        text+=f'<a id="core-group-{number:02}"></a>\n### Nhóm {number} — {group["name"]}\n\n'
        text+=f'**Phạm vi:** {req_links(group["requirements"])}.\n\n**Lý do giữ trong MVP:** {group["reason"]}\n\n**Kết quả tối thiểu cần đặc tả/kiểm:** {group["minimum_outcome"]}\n\n'
    text+='''## Danh mục 31 FR Core — lấy trực tiếp từ catalogue

| ID | Năng lực | Priority | Dependencies trực tiếp | Status |
|---|---|---|---|---|
'''
    for r in rows:
        if r['Classification']=='FR' and r['Release_Scope']=='Core':
            text+=f'| {req_links([r["Requirement_ID"]])} | {r["Name"]} | {r["Priority"]} | {req_links(values(r["Dependencies"]))} | {r["Status"]} |\n'
    text+='''
## Kiểm soát/chuyển tiếp core không được hoãn ngầm

'''
    for kind in ['BR','SHR','NFR','TR']:
        ids=[r['Requirement_ID'] for r in rows if r['Classification']==kind and r['Release_Scope']=='Core']
        text+=f'**{kind} Core:** {req_links(ids)}.\n\n'
    text+='''NFR-001 quyền server/đối tượng,002 audit,003 nhất quán,004 chống lặp,005 không vượt SKU/quota và009 kết quả chưa rõ là điều kiện của giao dịch core, không giảm thành ẩn nút/log giả. Các NFR còn lại (validation/UX/hiệu năng/restore/deploy/asset/số báo cáo theo catalogue) giữ phạm vi và câu hỏi cần chốt, không tự đặt ngưỡng để giả đủ. TR Core giữ chuẩn bị/chuyển cách làm/đo/bàn giao theo nội dung nguồn, chưa training/restore hoặc dữ liệu thực.

Phụ thuộc core đã đối chiếu không yêu cầu ID deferred trực tiếp; điều này chỉ kiểm cấu trúc, chưa chứng minh policy/thiết kế/effort đã đủ. Mỗi nhóm còn chịu NFR phù hợp dù bảng FR không lặp hết. FR-007 có thể dùng sổ bàn giao có nguồn/người nhận khi giản lược queue, không bỏ FR-004/nguồn việc hoặc gọi sổ giấy là chức năng phần mềm đã triển khai.

## Phần ngoài core vẫn giữ trong kế hoạch đầy đủ

Không có ngày/effort cam kết mới. Điều kiện quay lại là điều kiện refinement/thực hiện sau core, không giấy phép bỏ khỏi prompt. Feature full scope chỉ được coi hoàn tất khi có triển khai/kiểm thật ở phase tương ứng. Conditional FR-039 phải có quyết định thiết kế có nguồn, chưa hứa email/SMS thật hoặc phí dịch vụ.

'''
    for item in model['deferred']:
        r=by_id[item['id']];text+=f'<a id="scope-{item["id"].lower()}"></a>\n### {item["id"]} — {r["Name"]}\n\n'
        text+=f'**Catalogue:** {req_links([item["id"]])}; {r["Priority"]} / {r["Release_Scope"]} / {r["Status"]}. **Dependencies:** {req_links(values(r["Dependencies"]))}.\n\n'
        text+=f'**Lý do chưa đưa vào core:** {item["reason"]}\n\n**Workaround và giới hạn:** {item["workaround"]}\n\n**Hệ quả hoãn theo nguồn:** {r["Deferral_Impact"]}\n\n**Điều kiện quay lại / owner refinement đề xuất:** {item["return_condition"]} / {item["decision_owner"]}.\n\n'
    text+='''## Luồng nghiệm chứng phạm vi dự kiến, chưa test run

| Hành trình cần kiểm sau đặc tả/thiết kế/gate | Kết quả/ranh giới cần giữ |
|---|---|
| Khách web hoặc nhân viên nhận ý định, chọn SKU/tổng và xác nhận | Nguồn request/bản/snapshot, không giỏ giữ hàng; policy định danh/guest cần chốt, không merge theo số dùng chung |
| Quầy và web cùng chọn chiếc/lượt cuối | Một điểm cam kết đơn/SKU/quota nhất quán, không ưu tiên quầy riêng, thua tranh chấp/unknown có đường tra |
| Thu cash/COD/online mock và giao quầy/carrier mock | Nguồn tiền/giao riêng, không dựa ảnh/return page hoặc tạo vận đơn cho quầy; giao bất định không đưa thêm hàng/thu lại |
| Hủy trước/sau/bàn giao đang bất định | Request khác kết quả; nhả R chưa xuất khác nhận/kiểm hàng về, quyền giao và hủy không áp tác động trái nhau |
| Đổi/trả/hoàn, hàng lỗi/size thay hết | Giữ mọi yêu cầu, consent/kiểm nhận/quyền/trần hoàn; core chưa workflow đổi021 tự động nhưng không bỏ nghĩa vụ hoặc auto-refund |
| Nhận kho/điều chỉnh/kiểm lại và báo cáo |10 dự kiến/9 nhận/8 đạt1 lỗi1 thiếu; H→Q không cộng hai lần, báo cáo đúng grain/kỳ/as-of, gross/phí/net/missing rõ |
| Quyền bị thu/owner kiêm Admin/thiếu reviewer | Kiểm server theo đối tượng/tác động, audit, việc chờ và giới hạn; không quyền rộng hoặc reviewer giả |
| Mất kết nối/retry/nguồn muộn | Tra cùng ý định, không đơn/giữ/thu/hoàn/quota/xuất lặp; không hứa bán offline hoặc thành công giả |

MVP khi đến triển khai phải có UI–API–database thật và xử lý nghiệp vụ thực trong môi trường demo; dữ liệu tổng hợp/nguồn thanh toán-vận chuyển mock được ghi đúng, không thay chức năng bằng thông báo thành công giả. Hiện chỉ tài liệu, chưa implementation hoặc test run.

## Demo data, effort và điều kiện phát hành

TR-001 full scope giữ nguyên tối thiểu60 sản phẩm/8 danh mục/200 SKU (kịch bản~240),50 khách/5 nhân viên/300 đơn trong6 tháng/10 promotion cùng nhận/xuất/hủy/đổi/case biên và asset có quyền. Chưa tạo seed ở P04-01. Core vẫn cần dữ liệu/khởi tạo đủ để kiểm luồng thực theo NFR-013, không trì hoãn toàn bộ data prerequisite vì TR-001 fullscope; một bộ fixture nhỏ không thay chỉ tiêu bộ demo đầy đủ khi tuyên bố xong toàn dự án.

Core400h×100k/h+20%=48 triệu là ASM-B11, không ngân sách toàn dự án hoặc chứng minh31 FR fit; WBS976–1580h trước dự phòng là ước lượng toàn phạm vi, không actual/remaining từ hôm nay. Cần breakdown/tiêu chí/thiết kế/capacity/độ rủi ro thật ở bước sau, thêm dự phòng một lần theo nguồn; không lấy số requirement làm giờ công. Nếu vượt phải báo trade-off/replan đúng scope, không âm thầm xóa phần full scope.

Điều kiện trước code vẫn gate Phase8 sau đặc tả/thiết kế/review, không mở bằng BRD/MVP này. Trước phát hành phải có phần được chọn rõ policy/quyền/nguồn/AC, phần kiểm sản phẩm positive/negative/concurrency/recovery/UX/data/export nếu thuộc scope và evidence thật, giới hạn được công bố. Thiếu điều kiện ghi Blocked/Not Run đúng phạm vi, không tự Approved/UAT Passed.24 OQ giữ8 partial/16 Open/0 Closed, chưa mục tiêu/KPI/ROI actual hoặc go-live thật.

## Liên kết và trạng thái bàn giao

[BRD](BRD.md), [quy ước ID](ID_CONVENTIONS.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md), [GAP/cải tiến](../03-business-process-analysis/PROCESS_IMPROVEMENTS.md) và15 quy trình vẫn cùng nguồn/mô phỏng. Chuỗi trace chi tiết BRL/UC/US/AC/Screen/API/TC/Implementation/Test Result còn Planned, không cấp ID hoặc tạo workbook RTM giả để tuyên bố hoàn thành cả phase. P04-01 chỉ chốt đầu ra nội bộ theo phạm vi, chưa P04-02 hoặc code.
'''
    return append_handoff(text)


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write != a.check
    rows,model=load_validate();expected=render(rows,model);path=OUT/'MVP_SCOPE.md'
    if a.write:path.write_text(expected,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==expected,'MVP differs from catalogue/scope decisions'
    print('Passed:31 core FR in10 groups; all80 catalogue release decisions preserved (69 core/10 after-core/1 conditional),11 non-core records have reasons/workarounds/return conditions/owners; core prerequisites retained. Proposed documentation, not scope approval or effort fit.')


if __name__=='__main__':main()
