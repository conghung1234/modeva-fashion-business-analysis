"""Consolidated P07-05 design trace and review; never product acceptance."""
import argparse,csv,io,json
from collections import Counter
from pathlib import Path
from customer_discovery_pipeline import md_table
from traceability_pipeline import make_data
ROOT=Path(__file__).resolve().parents[1]
def read(p):return json.loads((ROOT/p).read_text(encoding='utf-8'))
def outputs():
    models=[read(f'docs/07-ui-ux-design/{name}.json') for name in ['customer-discovery','customer-purchase','admin-data','admin-operations']]
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories'];ux={s['id']:s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']}
    by={c['id']:[] for s in stories for c in s['criteria']};trace=[]
    for m in models:
        for s in m['screens']:
            for aid,status,reason in s['ac']:
                assert aid in by and status in {'Partial-UI','Deferred-server'} and reason
                by[aid].append((s['id'],status,reason));trace.append([m['part'],s['id'],aid,status,reason,'Planned','Planned','Not Started','Not Run'])
    assert len(by)==120 and all(by.values()) and set(ux)=={s['id'] for m in models for s in m['screens']}
    rtm,_=make_data();unmapped=[r for r in rtm['trace'] if r[7]=='Planned'];corepaths=[r for r in unmapped if r[13]=='Core']
    rows=['# MODEVA — Review UI/UX core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-158 |','| Phần / ngày / trạng thái | P07-05 /2026-12-21 / Designed-Draft-Proposed, review nội bộ |','| Evidence | MÔ PHỎNG học tập, không nghiên cứu người dùng hoặc phê duyệt doanh nghiệp |','| Implementation / Product Test | Not Started / Not Run |','',
          '[Prototype chung](../../designs/prototypes/index.html) · [Screen Register](SCREEN_REGISTER.md) · [RTM](../04-requirements-specification/RTM.md) · [Exact UI trace CSV](ui-review-trace.csv)','',
          'Đã có44 Screen IDs với low/high/spec, thêm3 staff views dùng chung SCR-015/016/017; không47 chức năng hoặc44 app routes. Cùng Design System trắng/đen/kem, typography Việt/font local/logo gốc. Gallery HTML chỉnh sửa/offline, chưa website deploy.14 màn vận hành cuối không thay Use Case/Activity/Sequence/state/schema hoặc grants canonical.','',
          '## Các luồng đã có điểm thiết kế','']
    rows+=md_table(['Phần','Artifact / scope','Số Screen IDs'],[[m['part'],f'[{m["part"]} source]({name}.json)',str(len(m['screens']))] for m,name in zip(models,['customer-discovery','customer-purchase','admin-data','admin-operations'])])
    rows+=['','Hai module cùng có15/16/17: cùng Screen ID/spec, actor/field/action khác. Tổng6+14+10+17−3=44. [Operations overview](ADMIN_OPERATIONS.md) ghi request/queue/đơn/drawer/pack/handoff/POS/hủy/trả/hoàn/COD/10metrics/drilldown/promo. [Prototype hub](../../designs/prototypes/README.md) mở44 IDs và6actor, link low/high/viewkhách/staff có kiểm route thật. Rolepicker chỉ công cụ review; không phiên/grant.','',
          '## Truy xuất và khoảng trống còn thật','',
          f'{len(trace)} Screen–AC links /120 AC duy nhất thuộc40stories. Mỗi link ghi Partial-UI hoặc Deferred-server và giới hạn. Có điểm UI cho120 AC không nghĩa mọi hành vi criterion đã được thực hiện. Cột FR ở từng CSV là giao FR của Screen và story, không nghiệm thu độc lập mỗi FR bởi mọi AC. Không AC Passed, API/TC/implementation/test không nâng trạng thái.','']
    storyrows=[]
    for s in stories:
        aids=[c['id'] for c in s['criteria']];mapped=sorted({x[0] for a in aids for x in by[a]})
        storyrows.append([f'[{s["id"]}](../04-requirements-specification/user-stories/{s["id"]}.md)',', '.join(aids),', '.join(mapped),'Partial-UI / có thể Deferred-server; xem exact trace'])
    rows+=md_table(['US','AC nguồn','Screen có lý do cụ thể','Giới hạn'],storyrows)
    rows+=['',f'RTM giữ103 đường FR×UC×US: {len(rtm["trace"])-len(unmapped)} đường có Screen support, {len(unmapped)} còn Planned ({len(corepaths)} đường core và10non-core). Mọi31 coreFR có ít nhất một Screen support; không kết luận mọi đường core đã đủ.13 core paths dưới đây giữ raw Planned vì không exact story/AC+UC+FR cùng screen; đã review dependency riêng tại [SIM-GATE-1](../04-requirements-specification/CORE_GATE_BASELINE.md), không lấy Screen cùng UC để che gap.','']
    rows+=md_table(['FR','UC','US','Screen / lý do'],[[r[2],r[4],r[5],'Planned — '+('nhánh chưa có US/AC cụ thể' if r[5]=='Planned' else 'chưa exact UI link cùng FR/UC/story; cần refine trước validation/code')] for r in corepaths])
    rows+=['','P08 refinement thêm BRL-039/UC015-R4 và chỉnh rule mappings; raw6BRL-gap paths gồm1core dependency đã review/5noncore.24OQ giữ8partial/16Open/0Closed, có disposition mô phỏng; NFR010/011 đã có demo targets SIM-COM-12, chưa đo.39yêu cầu BR/SHR/NFR/TR ở RTM riêng, không ép thành screen. Các NFR bảo mật/hiệu năng/khôi phục cần contract/thử nghiệm tương ứng, không thể chứng minh bằng mockup.','',
          '## Kết quả review và kiểm trên trình duyệt','',
          '[P07-05 evidence](../../designs/mockups/admin-operations/qa-evidence.json):170layout(17×2fidelity×5width320/390/768/1024/1440),272state(8×17×2),204role(6×17×2),114declaredscenario(57×2),22functional groups;110screenshots gồm102normal+6exception+2hub. Chạy trên Chrome headless actual; source/asset/script/screenshot hashes kiểm raw Git index bằng [evidence checker](../../scripts/check_design_evidence.py). 0page/console errors và0HTTP requests trong run, không API/database. Previous3manifest206screenshots giữ nguyên; tổng316ảnh.','',
          '- Luồng nhập liệu: lỗi inline/summary focus/aria-invalid, số tiền nguyên VNĐ/budget, SKU sai không tự thay size; preview chỉ phản hồi chưa gửi/lưu/thu/hoàn. Nhập script được hiển thị text, không tạo DOM script.','- Native drawer21/dialog16/confirmation:Tab/ShiftTab/Escape/focus return; bảng cuộn trong vùng đặt tên/focusable; body không tràn5width. Đã xem ảnh POSdesktop/reportmobile/drawer/hub. Chưa Safari/Firefox/screenreader/200%zoom hoặc full WCAG/usability audit;44px là mục tiêu, không tuyên bố fullWCAG AA.','- Actor/field projection: Warehouse không tiền/refundapproval, Sales theo assigned/ca Given, Admintechnical denied mặc định nghiệp vụ; C thiếu đủ giữ disabled/denied. NguồnSIM vẫn công khai trong source, chưa serverRBAC/proof/objectguards/revocation/races.','- POS250/tender300/change50/applied250; COD350−25=325; receipt khácposting; refund450−100−150=200khả dụng, sourceconfirmed/postingunknown giữP. Báo cáo fixture P05-04 khớp REP-S1/S2, channelPOS250k, kỳ/asof/coverage/drilldown; queryfail/unknown không0. SốSIM không actualKPIs.','',
          '## Phạm vi giữ hoãn và bàn giao','',
          'Full dashboard FR-037,review FR-038,export FR-040,full exchange FR-021,stacking FR-041,wishlist FR-034,NCC/PO FR-035,cảnh báo FR-036,media/collections FR-033 ngoài core giữ Deferred/Planned; notification FR-039 conditional chưa gửi. Không có màn “gửi thành công” cho các mục này. Audit core scoped đã có SCR-041, không audit/exporttoànshop.','',
          'P07-05 đủ artifact core để chuyển bước review/handoff theo thứ tự, không baseline hoặc gate8Passed. Đoạn P07 là snapshot thiết kế UI. API P06-05/06 và quyết định SIM-FND-1/SIM-COM-1 nay đã có; trạng thái gate theo [review hiện hành](../04-requirements-specification/REQUIREMENTS_REVIEW.md). Điều kiện provider/runtime được kiểm lúc implementation; không tự chốt bằng UI. Chưa app/API/auth/MongoDB/seed/reportquery/transaction/idempotencyserver/UAT/deploy.','']
    buf=io.StringIO(newline='');w=csv.writer(buf,lineterminator='\n');w.writerow(['Part','Screen','AC','Design_coverage','Reason_and_server_dependency','API','TC','Implementation','Product_test']);w.writerows(trace)
    return {ROOT/'docs/07-ui-ux-design/UI_REVIEW.md':'\n'.join(rows).encode('utf-8'),ROOT/'docs/07-ui-ux-design/ui-review-trace.csv':buf.getvalue().encode('utf-8')}
def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');a=p.parse_args()
    for path,b in outputs().items():
        if a.write:path.write_bytes(b)
        else:assert path.read_bytes()==b,'Stale '+str(path)
    print('Passed44 Screen IDs/40stories/120AC with reasons; RTM keeps uncovered paths, product Not Run.')
if __name__=='__main__':main()
