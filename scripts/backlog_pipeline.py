from change_overlay import append_change
"""Build/check proposed core product and sprint backlogs; no application execution."""
import argparse
import json
from collections import Counter
from pathlib import Path
from requirements_pipeline import load_validate as requirements
from story_pipeline import load_validate as stories

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/08-product-backlog'


def load_validate():
    source=json.loads((OUT/'core-backlog.json').read_text(encoding='utf-8'))
    assert source['evidence_type']=='Simulated' and source['status']=='Proposed'
    model,_=stories();items={s['id']:s for s in model['stories']};assert len(items)==40
    req={r['Requirement_ID']:r for r in requirements()}
    priority={sid:req[s['fr'][0]]['Priority'] for sid,s in items.items()}
    deps=source['dependencies'];assert set(deps)==set(items)
    assert set(source['dependency_notes'])==set(items) and all(source['dependency_notes'].values())
    for sid,parents in deps.items():
        assert len(parents)==len(set(parents)) and sid not in parents and set(parents)<=set(items)
        if priority[sid]=='Must Have':assert all(priority[p]=='Must Have' for p in parents),(sid,'hard dependency on lower priority')
    for sid,parents in source['optional_dependencies'].items():
        assert sid in items and sid not in parents and set(parents)<=set(items)
        assert not set(parents)&set(deps[sid])
    order=[];todo=set(items)
    while todo:
        ready=sorted(s for s in todo if set(deps[s])<=set(order))
        assert ready,'Cycle in hard dependencies'
        sid=ready[0];todo.remove(sid);order.append(sid)
    sprint=source['sprint'];selected=sprint['stories']
    assert len(selected)==len(set(selected))==7 and set(selected)<=set(items)
    assert all(set(deps[s])<=set(selected) for s in selected),'Candidate sprint must include hard prerequisites'
    assert set(sprint['cut_if_capacity_short'])<=set(selected)
    remain=set(selected)-set(sprint['cut_if_capacity_short'])
    assert all(set(deps[s])<=remain for s in remain),'Cut must not leave dependent scope behind'
    assert sprint['goal'] and sprint['capacity']=='Not estimated' and sprint['status']=='Candidate — not committed'
    work=sprint['work'];assert [w['id'] for w in work]==[f'SB1-{i:02}' for i in range(1,len(work)+1)]
    assert {s for w in work for s in w['stories']}==set(selected)
    for w in work:assert w['status']=='Planned' and w['task'] and w['expected'] and set(w['stories'])<=set(selected)
    assert len(sprint['blockers'])>=3 and all(sprint['blockers'])
    return source,items,req,priority,order


def us(sid):return f'[{sid}](../04-requirements-specification/user-stories/{sid}.md)'
def ac(aid):return f'[{aid}](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#{aid.lower()})'


def product(source,items,req,priority,order):
    counts=Counter(priority.values())
    text=f'''# MODEVA — Product Backlog core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-079 |
| Phần / ngày | P04-06 / 2026-12-20 |
| Trạng thái | Proposed, mô phỏng phục vụ học tập; chưa release/scope được duyệt |
| Phạm vi |40 stories/120 AC;31 FR core, {counts['Must Have']} Must Have và {counts['Should Have']} Should Have theo FR chính |
| Readiness / implementation / test | Draft, chưa Ready for Build / Not Started / Not Run |
| Ước lượng / capacity / ngày sprint | Chưa ước lượng, chưa có capacity hoặc lịch cam kết; không suy từ số story |

Nguồn: [40 stories](../04-requirements-specification/user-stories/README.md), [AC](../04-requirements-specification/ACCEPTANCE_CRITERIA.md), [MVP](../04-requirements-specification/MVP_SCOPE.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md). Sửa [core-backlog.json](core-backlog.json), chạy [backlog_pipeline.py](../../scripts/backlog_pipeline.py) --write/--check. Đây là kế hoạch Proposed, không actual velocity/effort hoặc chức năng đã chạy.

## Cách đọc ưu tiên và phụ thuộc

Priority kế thừa **FR chính (FR đầu trong story)**; các FR khác giữ nguyên priority/kiểm soát tại nguồn. US-024 lấy FR-007 Should/Core, không kéo toàn bộ thao tác request/field xuống Should. Bàn giao thủ công kiểm soát vẫn cần khi UI queue chưa có. Không Must nào hard-depend vào Should; US-025 chỉ có US-024 là liên quan tùy chọn.

Rank là thứ tự topo hợp lệ để chuẩn bị thiết kế/xây dựng; ID US không đổi và không là thứ tự click. Dependency là năng lực phải có cho phạm vi dự kiến, không ép người dùng phải đi qua mọi màn hình. Fixture có kiểm soát có thể hỗ trợ thiết kế/test sớm nhưng không thay đầu ra story phụ thuộc. Shared identity/data/stock/payment contracts cần thiết kế như enabler, không tạo story trùng hoặc vòng phụ thuộc giữa hai UI.

## Backlog có thứ tự

Tất cả các dòng dưới còn Draft/Not Ready for Build, chưa ước lượng/triển khai/test. Cột AC là tiêu chí thiết kế nghiệm thu, không kết quả chạy. OQ/BRL/policy còn thiếu phải xử lý theo DoR.

| Rank | Story / mục tiêu | Priority từ FR chính | Hard prerequisites | AC | Căn cứ phụ thuộc |
|---|---|---|---|---|---|
'''
    for rank,sid in enumerate(order,1):
        s=items[sid];parents=', '.join(us(p) for p in source['dependencies'][sid]) or 'Enabler chung/nguồn hợp lệ'
        span=ac(s['criteria'][0]['id'])+'…'+ac(s['criteria'][-1]['id'])
        text+=f'| {rank} | {us(sid)} — {s["title"]} | {priority[sid]} / {s["fr"][0]} | {parents} | {span} | {source["dependency_notes"][sid]} |\n'
    text+='\n**Liên quan tùy chọn:** '+('; '.join(us(s)+' ← '+', '.join(us(p) for p in parents) for s,parents in source['optional_dependencies'].items()))+'. Không là hard gate cho Must.\n'
    text+='''
## Definition of Ready

**Cho thiết kế:** có mục tiêu/actor/FR/UC/AC/version và luồng lỗi; nhận diện OQ, dữ liệu/scope và phần mock; điểm chưa chốt phải được đánh dấu trên thiết kế. Chưa tự kết luận tất cả story Ready for Design chỉ vì đã có file.

**Cho implementation/sprint cam kết:** đủ điều kiện trên; dependency/enabler đã có phương án; policy liên quan được chốt hoặc có quyết định workaround kiểm soát được; role×action×object×field×stage/maker-checker rõ; thiết kế giao diện/API/data và cách kiểm được review; dữ liệu/asset hợp lệ, mock/secret/config rõ; Requirement Review Gate Phase8 có evidence; nhóm đã ước lượng, capacity và scope được xác nhận. Hiện chưa qua các điều kiện này.

[BRL canonical](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md) và [RTM/Excel](../04-requirements-specification/RTM.md) đã có tại P04-07; Screen/API/TC còn Planned, implementation Not Started, product test Not Run. Không gán ID giả hoặc nâng OQ thành Closed. User muốn nhanh được đáp ứng bằng core và lược phần lặp, không bỏ kiểm quyền/toàn vẹn hoặc tạo thành công giả.

## Definition of Done dự kiến

Sau khi được phép code: story chạy thật UI–API–database, role/object/field/mốc được kiểm ở server; positive/negative/boundary và retry/race liên quan có actual evidence; snapshot/stock/quota/money/source invariants đúng; mock ghi rõ; không nút thành công giả. Lỗi quan trọng đã xử lý, review code/CI và tài liệu cấu hình/demo/trace theo phiên bản đủ, không secret/PII thật. Product Owner/reviewer hợp lệ xác nhận theo gate của dự án. Phần chưa kiểm hoặc ngưỡng chưa chốt phải Not Run/Blocked, không Done giả. Done một story không tự là release/gate8 hoàn tất.

## Enabler và điều kiện chung

- Identity/session/role scopes, tài khoản Admin bootstrap có kiểm soát; public registration không tự tạo Admin.
- Catalogue/SKU và lượng đầu có nguồn; định nghĩa Q/R/A/H/I, snapshot/quota và idempotency contracts dùng chung cho web/POS. Chưa chọn locking/API/schema ở backlog.
- Nguồn/mock tiền/giao, mốc sự kiện/ghi nhận, audit và đường tra unknown; không return page/ACK thay kết quả.
- NFR áp dụng gồm validation/accessibility/quyền/nhất quán/recovery và dữ liệu chạy lại. Bootstrap core theo NFR-013 không đòi giả đã có bộ seed fullscope TR-001.
- NFR-010/011 acceptance định lượng vẫn Blocked bởi OQ-021/022; tải/SLA/RPO/RTO/retention chưa tự chốt. WBS/budget cũ là giả định toàn phạm vi, không remaining hay capacity sprint.

## Parking lot ngoài core — giữ yêu cầu gốc

Các FR dưới đây chưa có story trong40 dòng core, không bị xóa. UC chi tiết của034/035/036/038/039 đã được hoãn rõ ở P04-04; các mục khác có một phần trong UC nhưng không tự coi đã có story/UI/sản phẩm fullscope.

| FR | Năng lực giữ lại | Release nguồn |
|---|---|---|
'''
    for r in req.values():
        if r['Classification']=='FR' and r['Release_Scope']!='Core':
            text+=f'| [{r["Requirement_ID"]}](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{r["Requirement_ID"].lower()}) | {r["Name"]} | {r["Release_Scope"]} |\n'
    text+='\n[Sprint Backlog candidate](SPRINT_BACKLOG.md) chỉ là lựa chọn7 stories có đủ hard prerequisites trong tập, chưa sprint đã khởi động hoặc cam kết.\n'
    return text


def sprint_view(source,items,req,priority,order):
    s=source['sprint'];selected=set(s['stories']);ranked=[sid for sid in order if sid in selected]
    text=f'''# MODEVA — Sprint Backlog candidate1

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-080 |
| Phần / ngày | P04-06 / 2026-12-20 |
| Trạng thái | {s['status']}; mô phỏng phục vụ học tập |
| Sprint Goal đề xuất | {s['goal']} |
| Capacity / estimate / thời lượng | Not estimated / chưa ước lượng / chưa cam kết ngày hoặc duration |
| Execution / product tests | Not Started / Not Run |

[Product Backlog/DoR/DoD](PRODUCT_BACKLOG.md) là nguồn ưu tiên và điều kiện. Candidate dùng để chọn một lát cắt thiết kế/xây dựng sau khi đủ gate, không khởi chạy sprint hoặc code ở P04-06. Không coi7 stories là bằng chứng fit capacity. Cần nhóm ước lượng/đàm phán scope trước commitment.

## Stories đề xuất theo thứ tự phụ thuộc

| Thứ tự trong candidate | Story | Hard prerequisites | AC |
|---|---|---|---|
'''
    for i,sid in enumerate(ranked,1):
        row=items[sid]
        text+=f'| {i} | {us(sid)} — {row["title"]} | '+(', '.join(us(d) for d in source['dependencies'][sid]) or 'Identity bootstrap/enabler theo DoR')+' | '+', '.join(ac(a['id']) for a in row['criteria'])+' |\n'
    text+='\nChọn phạm vi này vì có thể thiết kế/kiểm một luồng quyền → catalogue công bố → tìm/chọn SKU → giỏ own-context. Checkout/payment/POS/hậu mãi ở lát cắt sau, không tạo nút đặt hàng thành công giả trong candidate này. Catalogue quản trị cần identity/grant nền; tài khoản bootstrap phải theo thiết kế, không phụ thuộc việc tự đăng ký Admin.\n'
    text+='\n## Công việc Planned, chưa ước lượng\n\nSB1-xx là nhãn công việc cục bộ sprint, không US/AC/TC mới. Mỗi task đều còn Planned; acceptance và phụ thuộc truy từ stories.\n\n| Task | Phạm vi | Stories | Đầu ra dự kiến | Status |\n|---|---|---|---|---|\n'
    for w in s['work']:
        text+=f'| {w["id"]} | {w["task"]} | '+', '.join(us(sid) for sid in w['stories'])+f' | {w["expected"]} | Planned / chưa estimate / Not Run |\n'
    text+='\n## Điều kiện còn thiếu trước commitment\n\n'+''.join('- '+b+'\n' for b in s['blockers'])
    text+='\n**Nếu capacity thiếu:** '+', '.join(us(sid) for sid in s['cut_if_capacity_short'])+' có thể chuyển sang candidate kế tiếp sau trao đổi scope; phần còn lại vẫn đóng hard dependencies. Must core chỉ bị đổi sprint, không mất yêu cầu trước release. Nếu vẫn không fit, chia lại lát cắt theo giá trị/permission/data và cập nhật phụ thuộc, không bỏ test hoặc bảo vệ dữ liệu.\n'
    text+='\n**Theo dõi khi bắt đầu thật:** ghi sprint dates/capacity/estimates sau quyết định có nguồn; cập nhật task actual/blocker/commit/evidence và AC run theo build. Hiện không velocity/burndown/actual effort/Passed hoặc Done. Dùng DoD Product Backlog, không lấy việc có Markdown làm Done sản phẩm.\n'
    return text


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    source,items,req,priority,order=load_validate()
    for name,text in {'PRODUCT_BACKLOG.md':product(source,items,req,priority,order),'SPRINT_BACKLOG.md':sprint_view(source,items,req,priority,order)}.items():
        path=OUT/name;text=append_change(text.rstrip()+'\n',path,normalize=True)
        if a.write:path.write_text(text,encoding='utf-8')
        else:assert path.read_text(encoding='utf-8')==text,name+' differs from source'
    print('Passed:40 core stories/120 AC, hard-dependency DAG, Must prerequisites,7-story candidate closure/capacity-cut closure, Planned tasks and matching product/sprint views. No sprint/product execution.')


if __name__=='__main__':main()
