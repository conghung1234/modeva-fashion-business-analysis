"""Render/check proposed order-payment documentation; never execute payments or orders."""
import argparse
import itertools
import json
from pathlib import Path
from uml_canvas import Canvas

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/05-business-rules'
SPEC=ROOT/'docs/04-requirements-specification'


def load_model():
    model=json.loads((OUT/'order-payment-model.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['status']=='Draft/Proposed'
    original=json.loads((ROOT/'diagrams/uml/states.json').read_text(encoding='utf-8'))
    order=model['order'];assert order['states']==original['states'] and order['initial']=='Pending'
    transitions=order['transitions'];assert [t['id'] for t in transitions]==[f'T{i:02}' for i in range(1,13)]
    assert [{k:t[k] for k in ['id','source','target','guard']} for t in transitions[:11]]==original['transitions']
    actions={a['code']:a for a in json.loads((SPEC/'access-policy.json').read_text(encoding='utf-8'))['actions']}
    pairs=set()
    for t in transitions:
        pair=(t['source'],t['target']);assert pair not in pairs and t['source']!=t['target'];pairs.add(pair)
        assert set(pair)<=set(order['states']) and t['guard'] and t['actor']
        assert t['stock_effect'] in {'none','issue_once','release_remaining_once','return_receipt_separate'}
        assert all(a in actions for a in t['actions']) and type(t['conditional_policy']) is bool
        if t['target']=='Cancelled':assert t['source'] in {'Pending','Confirmed','Processing'} and t['stock_effect']=='release_remaining_once'
        if t['stock_effect']=='issue_once':assert t['id'] in {'T03','T12'}
    assert transitions[-1]['source']=='Processing' and transitions[-1]['target']=='Delivered' and transitions[-1]['conditional_policy']
    assert sum(t['conditional_policy'] for t in transitions)==5
    return model


def order_doc(model):
    order=model['order'];by_pair={(t['source'],t['target']):t for t in order['transitions']}
    text='''# MODEVA — Quy tắc trạng thái đơn cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-090 |
| Phần / phiên bản | P05-02 / 0.1 |
| Trạng thái | Draft/Proposed; toàn bộ mô hình và tình huống là mô phỏng |
| Trace | FR-006/011/014/015/020/022/025/028; UC-010/015…019/023/026; BRL-016/017/019/020/023…030 |

Nguồn sửa: [order-payment-model.json](order-payment-model.json), sinh/kiểm bằng [pipeline](../../scripts/order_payment_pipeline.py). Kế thừa đúng8 state và11 cạnh có guard của [mô hình P04-07](../../diagrams/uml/states.md), thêm T12 nhận trực tiếp/quầy dưới dạng đề xuất để thiết kế. Không đổi nguồn UC/FR/quyền hoặc đóng OQ; T05/T09/T10/T11/T12 còn điều kiện policy cần quyết định trước code.

<a id="order-state-contract"></a>
## Ý nghĩa8 trạng thái

| State | Ý nghĩa đề xuất cho core / giới hạn |
|---|---|
| Pending | Đơn đã được tiếp nhận ở mốc tạo hợp lệ, đang chờ xử lý; không đồng nghĩa đã thu. Đề xuất luồng demo order.create ghi đơn Pending cùng cam kết R khi đủ guard; PurchaseRequest thiếu dữ liệu vẫn là request, chưa ép thành Order |
| Confirmed | Nội dung/snapshot và điều kiện nhận xử lý đã được xác nhận theo quyền; không tự coi mọi phương thức đã paid |
| Processing | Đang chuẩn bị theo đơn/phần giữ đúng nguồn; soạn xong vẫn chưa là hàng ra shop |
| Shipping | Đã bàn giao thực theo luồng giao xa có nguồn, khác việc tạo nhãn/vận đơn |
| Delivered | Có nguồn giao/khách nhận hợp lệ; COD đã giao chưa chứng minh carrier đã thu hoặc shop đã nhận tiền |
| Completed | Hoàn tất theo điều kiện và authority cần chốt; không tự đạt chỉ vì Delivered/đã thu. Thiếu policy giữ việc chờ và state trước |
| Cancelled | Đủ kết quả hủy hợp lệ trước ra shop cho phần áp; tiền muộn/refund/quota có nghĩa vụ riêng, không xóa lịch sử |
| Returned | Projection trả ở cấp toàn đơn chỉ khi định nghĩa/policy và nguồn nhận/kiểm đủ; trả một phần theo dòng/case, chưa ép toàn đơn Returned. Không tự nói đã hoàn tiền/hàng đã đủ bán |

Mốc Pending/cam kết trên là refinement **đề xuất cho demo**, cần baseline cùng OQ-001/003 trước implementation. Tiền, giao, việc chờ/phê duyệt là các chiều riêng, không thêm state Order thứ9. Không coi state hiện tại là bằng chứng vật lý nếu nguồn bàn giao chưa rõ hoặc mâu thuẫn.

<a id="transition-matrix"></a>
## Ma trận chuyển đầy đủ8×8

Txx=chỉ được xét khi guard và action đủ; S=giữ state/tra kết quả, không tạo lại tác động; D=không có chuyển trực tiếp trong mô hình này. S không chặn một case/sự kiện khác hợp lệ có cùng state, chỉ không tạo lần chuyển đơn mới vì retry. Mọi API tương lai kiểm server, không cho client patch state tự do.

| Từ / sang | '''+' | '.join(order['states'])+' |\n|---|'+'---|'*8+'\n'
    for source in order['states']:
        cells=['S' if source==target else by_pair[(source,target)]['id'] if (source,target) in by_pair else 'D' for target in order['states']]
        text+=f'| {source} | '+' | '.join(cells)+' |\n'
    text+='''
64 ô gồm12 cạnh có guard,8 ô giữ state và44 ô không chuyển trực tiếp. Cạnh không được xét không bị thay bằng nhảy vòng qua state trung gian để lách guard.

## Actor, điều kiện và tác động

Người khởi phát khác System handler ghi state. Vai trò trong cột actor chỉ được dùng action/phần việc đã cấp ở [Role & Permission Matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); không vì xuất hiện ở cùng cạnh mà được mọi action. Admin kỹ thuật không tự authority; Customer/Guest chỉ gửi yêu cầu own/proven, không tự chuyển state. Ô C thiếu điều kiện phải chờ/từ chối.

| Cạnh | Từ → sang | Actor / action | Guard / tác động tồn |
|---|---|---|---|
'''
    effects={'none':'Không phát sinh biến động tồn chỉ vì đổi nhãn.','issue_once':'Xuất đúng phần một lần: Q−q/R−q, A không tăng; không xuất lại nếu nguồn đã áp.','release_remaining_once':'Nhả đúng R còn chưa xuất một lần: R−q, Q giữ nguyên; quota theo policy riêng.','return_receipt_separate':'Nhận/kiểm theo cùng nguồn receipt riêng, không tự cộng Q/H thêm lần nữa từ chuyển state; đủ bán mới H→Q.'}
    for t in order['transitions']:
        actions=', '.join(t['actions'])
        text+=f'| {t["id"]} | {t["source"]} → {t["target"]} | {t["actor"]}; {actions} | {t["guard"]} {effects[t["stock_effect"]]} |\n'
    text+='''
<a id="pos-and-evidence"></a>
## Quầy/nhận trực tiếp, retry và tranh lệch

T12 đề xuất Processing→Delivered cho hàng thực giao ngay tại quầy/khách đến nhận, theo FR-011/UC-026 và fulfillment.handoff. Không tạo carrier/Shipping giả. UI không buộc nhân viên bấm qua nhiều nút state: một action có thể ghi các mốc thực đủ guard trong cùng luồng, nhưng không bịa mốc chuẩn bị/giao hoặc bỏ guard. Nếu chưa đủ định nghĩa/authority/bằng chứng, giữ việc chờ, chưa coi nhánh POS đã baseline. Giao bất định không giao lại/nhả mù dù chưa ghi Delivered.

Nguồn carrier báo giao trái phản ánh khách: giữ cả hai, mở tranh lệch theo FR-032 và không tự sửa source để đóng case. Hủy request/ACK chặn giao chưa đủ chuyển Cancelled. Thu muộn sau Cancelled không có cạnh tự hồi Confirmed/SKU, thất bại payment không tự Cancelled/nhả. Rút yêu cầu hủy không phục hồi state hoặc xóa tác động đã có.

Tái kiểm quyền/bản/mốc và hủy–handoff tại ghi. Cùng source/ý định đã áp trả/tra kết quả cũ, key cũ khác nội dung giữ xung đột để xử lý; không ghi state/stock/money lặp. Snapshot/lịch sử giữ trước-sau, actor, nguồn, mốc xảy ra nếu biết và mốc ghi. Guard giao dịch cần kiểm bằng database thật sau gate8; tài liệu không chứng minh chống race.

## Đầu vào giao diện

Timeline ngắn dùng8 nhãn đơn, bên cạnh có trạng thái tiền/giao và việc còn. “Đã gửi yêu cầu hủy”, “Chờ xác minh giao” là thông tin case, không state đơn mới. Hiện rõ lý do thao tác chưa đủ điều kiện, giữ nội dung form khi lỗi và đường tra tham chiếu cũ khi kết quả chưa rõ. Nút nghiệp vụ theo capability/object/field/mốc; ẩn nút chưa thay kiểm server. Tái dùng [UI direction core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).

**Cần chốt trước code:** mốc Pending/Confirmed, điều kiện Completed, Returned toàn/phần/giao thất bại/sau Completed, mapping POS và authority từng mốc theo OQ-001/003/006/010. Không tự thêm thời hạn tự hoàn tất hoặc timeout giữ hàng. Xem [inventory core](INVENTORY_RULES.md) cho Q/R/A/H/I; chưa Screen/API/TC hoặc app chạy.
'''
    if 'payment' in model:
        text+='\n[Sơ đồ đơn/nguồn tiền/posting](../../diagrams/uml/order-payment-states.md) · [Payment Rules](PAYMENT_RULES.md) · [Decision Tables/fixture](ORDER_PAYMENT_DECISION_TABLES.md).\n'
    return text


def remaining(money):
    values=[money[k] for k in ['capture','refunded','pending']]
    if any(type(x) is not int or x<0 for x in values):return None
    c,r,p=values
    return c-r-p if r+p<=c else None


def check_money(model):
    payment=model['payment'];posting=model['posting']
    assert payment['states']==['NotStarted','Pending','Unknown','SourceConfirmed','FailedConfirmed','CancelledConfirmed']
    assert posting['states']==['NotPosted','PostingUnknown','Posted']
    assert [t['id'] for t in payment['transitions']]==[f'P{i:02}' for i in range(1,9)]
    assert [(t['source'],t['target']) for t in payment['transitions']]==[
        ('NotStarted','Pending'),('Pending','Unknown'),('Pending','SourceConfirmed'),
        ('Pending','FailedConfirmed'),('Pending','CancelledConfirmed'),
        ('Unknown','SourceConfirmed'),('Unknown','FailedConfirmed'),('Unknown','CancelledConfirmed')]
    pairs=set()
    for t in payment['transitions']:
        assert t['source'] in payment['states'] and t['target'] in payment['states'] and t['guard']
        pair=(t['source'],t['target']);assert pair not in pairs;pairs.add(pair)
    assert ('SourceConfirmed','FailedConfirmed') not in pairs
    assert {(t['source'],t['target']) for t in posting['transitions']}=={('NotPosted','PostingUnknown'),('NotPosted','Posted'),('PostingUnknown','Posted')}
    prose=(OUT/'PAYMENT_RULES.md').read_text(encoding='utf-8')
    assert all(f'| {s} |' in prose for s in payment['states']) and all(s in prose for s in posting['states'])
    tables=model['decision_tables'];assert [t['id'] for t in tables]==['OP-DT01','OP-DT02'];combinations=0
    for t in tables:
        assert len(t['conditions'])==len(t['domains'])==3
        for row in t['rows']:
            assert len(row['when'])==3 and row['outcome'] and row['result']
            assert all(v=='-' or v in d for v,d in zip(row['when'],t['domains']))
        for values in itertools.product(*t['domains']):
            matches=[r for r in t['rows'] if all(a=='-' or a==b for a,b in zip(r['when'],values))]
            assert len(matches)==1,(t['id'],values);combinations+=1
            if t['id']=='OP-DT01':
                source,identity,result=values
                expected='RejectSource' if source=='Invalid' else 'Reconcile' if source=='Unknown' or identity=='Conflict' else 'ReturnExisting' if identity=='Same' else 'ConfirmOnce' if result=='Success' else 'RecordFailure' if result=='Failure' else 'Reconcile'
            else:
                operation,result,post=values
                expected='Reconcile' if operation=='Unknown' else 'ReturnExisting' if operation=='Settled' else 'ConfirmOnce' if result=='Confirmed' and post=='Posted' else 'ReconcilePosting' if result=='Confirmed' else 'ReleasePendingOnce' if result=='FailedSafeToRelease' else 'HoldPending'
            assert matches[0]['outcome']==expected,(t['id'],values)
    assert [f['id'] for f in model['fixtures']]==[f'OP-F{i:02}' for i in range(1,19)]
    for f in model['fixtures']:
        kind=f['kind']
        if kind=='cash':
            assert f['received']>=0 and f['change']>=0
            assert f['applied']==(f['received']-f['change'] if f['received']>=f['change'] else None)
        elif kind=='cod':assert 0<=f['fee']<=f['gross'] and f['gross']-f['fee']==f['net']
        elif kind=='late_capture':
            assert f['capture_before']+f['amount']==f['capture_after'] and f['amount']>0
            assert f['order_before']==f['order_after']=='Cancelled' and f['stock_before']==f['stock_after']==[1,1,0,0]
        elif kind=='distinct_events':
            assert len(set(f['identities']))==len(f['amounts'])==2 and sum(f['amounts'])==f['total']
        else:
            before,after,q=f['before'],f['after'],f['q'];cap=remaining(before)
            assert type(q) is int and remaining(after)==f['remaining']
            if kind=='unavailable':assert cap is None and after==before;continue
            assert cap is not None and remaining(after) is not None and before['capture']==after['capture']
            if kind=='accept':
                assert 0<q<=cap and after['pending']==before['pending']+q and after['refunded']==before['refunded']
            elif kind=='success':
                assert 0<q<=before['pending'] and after['pending']==before['pending']-q and after['refunded']==before['refunded']+q
                assert remaining(after)==cap  # Success changes P into Rf, it does not reopen the cap.
            elif kind=='release':
                assert f['failed_safe_to_release'] and 0<q<=before['pending']
                assert after['pending']==before['pending']-q and after['refunded']==before['refunded']
            elif kind=='reject':assert (q<=0 or q>cap) and before==after
            elif kind in {'hold','replay'}:assert before==after
            else:raise AssertionError(kind)
    races=model['refund_races'];assert [h['id'] for h in races]==['OP-H01','OP-H02']
    for h in races:
        assert set(h['order'])=={'SIM-REFUND-A','SIM-REFUND-B'}
        money=h['before'].copy();observed=[remaining(money) for _ in h['order']];assert observed==[190000,190000]
        accepted=[]
        for actor in h['order']:
            if 0<h['q']<=remaining(money):money['pending']+=h['q'];accepted.append(actor)
        assert accepted==[h['winner']] and money==h['after'] and remaining(money)==40000
    return combinations


def money_decisions(model):
    text='''# MODEVA — Decision Tables đơn và thanh toán mock

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-092 |
| Phần / trạng thái | P05-02; Draft/Proposed, mọi số tiền/sự kiện mô phỏng |

Nguồn sửa: [order-payment-model.json](order-payment-model.json), sinh/kiểm bằng [pipeline](../../scripts/order_payment_pipeline.py). Tái dùng [ma trận8×8](ORDER_STATE_RULES.md#transition-matrix), [DT-02 xét hủy/DT-03 nhận thực hiện hoàn](../04-requirements-specification/DECISION_TABLES.md) và [bảng tồn kho](INVENTORY_DECISION_TABLES.md); không chép lại. Hai bảng dưới thêm nhận event tiền và kết thúc nghĩa vụ hoàn, không là test API/database hoặc payment thật.

Dấu `-` nghĩa điều kiện đó không đổi kết quả dòng. Valid bao gồm source/scope/đơn/intent/amount/event đúng và đủ quyền, không chỉ payload hợp lệ cú pháp. Same/Settled chỉ dùng khi cùng nguồn/nội dung/kết quả cũ; khác nội dung phải phân loại Conflict/Unknown. FailedSafeToRelease gồm xác nhận không hoàn chắc và policy/authority cho giải phóng đúng nghĩa vụ; ACK/timeout không đạt điều kiện này. Kiểm quyền trước khi tiết lộ dữ liệu riêng tư.

'''
    for t in model['decision_tables']:
        text+=f'<a id="{t["id"].lower()}"></a>\n## {t["id"]} — {t["title"]}\n\n'
        text+='| Dòng | '+' | '.join(t['conditions'])+' | Kết quả kỳ vọng |\n|---|---|---|---|---|\n'
        for i,row in enumerate(t['rows'],1):text+=f'| {i} | '+' | '.join(row['when'])+' | '+row['result']+' |\n'
        text+='\n'
    text+='''Hai bảng14 dòng bao phủ54 tổ hợp khớp duy nhất. Bảng kết thúc hoàn không thay guard nhận thực hiện: q dương, policy/capture/trần/authority đủ và tái kiểm tại lúc ghi. SourceConfirmed + PostingUnknown vẫn chiếm trần; nếu đã đưa vào Rf thì bỏ đúng P, nếu mapping chưa chắc thì giữ nghĩa vụ/coverage chờ, không trừ trùng hoặc bỏ cả hai.

<a id="money-fixtures"></a>
## 18 fixture kỳ vọng

C/Rf/P/L và các số dưới là VND nguyên mô phỏng, không chốt precision/rounding/phí thật. L=C−Rf−P khi đủ nguồn, không âm; thiếu nguồn/bất nhất là chưa xác định. Fixture không có quan hệ nối tiếp trừ khi mô tả cùng khoản/operation; không cộng toàn bộ thành hoạt động kinh doanh thật.

| Fixture | Tình huống | Kết quả kỳ vọng |
|---|---|---|
'''
    for f in model['fixtures']:
        fmt=lambda v:'?' if v is None else f'{v:,}'.replace(',','.')
        if f['kind']=='cash':result='Áp đơn '+(fmt(f['applied']) if f['applied'] is not None else 'bị chặn, không ghi thu hợp lệ')
        elif f['kind']=='cod':result=f"Gross{fmt(f['gross'])}−phí{fmt(f['fee'])}=net{fmt(f['net'])}; không cộng gross+net."
        elif f['kind']=='late_capture':result='Capture350.000 gắn nguồn cũ; Order vẫn Cancelled, Q1/R1 của cam kết khác giữ nguyên, không tự refund.'
        elif f['kind']=='distinct_events':result='Giữ2 nguồn độc lập tổng700.000 để đối soát; không suy toàn bộ tự đủ eligibility hoàn hoặc gộp thành1 event.'
        else:
            b=f['before'];a=f['after']
            result=f"C/Rf/P {fmt(b['capture'])}/{fmt(b['refunded'])}/{fmt(b['pending'])} → {fmt(a['capture'])}/{fmt(a['refunded'])}/{fmt(a['pending'])}; L="+fmt(f['remaining'])
        text+=f'| {f["id"]} | {f["title"]} | {result} |\n'
    text+='''
OP-F07 nguồn đã hoàn nhưng posting chưa rõ: fixture dùng projection kinh tế đã map được nên chuyển P→Rf, L vẫn250.000. Khi projection chưa đủ tin thì giữ nghĩa vụ/chờ đối soát, không mặc định đã ghi ledger thành công. OP-F16 phát hiện Rf+P>C, không clamp L về0 để che lệch.

## Hai đề nghị hoàn cùng trần — lịch sử mô phỏng

C350.000/Rf100.000/P60.000 cho L190.000. Cả A và B cùng nhìn L190.000, mỗi bên xin150.000. OP-H01 A nhận thực hiện trước: P210.000/L40.000, B bị chặn khi tái kiểm. OP-H02 thứ tự đảo, B thắng và A bị chặn. Không ưu tiên người/role ngầm; cả2 đề nghị có thể được lưu/duyệt trước nhưng không cùng được nhận thực hiện vượt trần.

Đây là hai thứ tự tuần tự hóa kỳ vọng, chưa chạy hai transaction/database thật. Bộ kiểm chỉ rà số học/guard/nguồn-view; OP-F/OP-H/OP-DT là nhãn cục bộ, không TC/AC/BRL mới hoặc test sản phẩm Passed. Payment thật, bank/carrier integration, race/rollback/recovery/permission/UX/UAT còn Not Run.

## Dùng khi thiết kế giao diện

Giữ3 vùng thông tin đơn/tiền/giao; sự cố vẫn có tham chiếu và đường tra, không báo “trả lại ngay” vì timeout. Form hoàn có capture/đã hoàn/đang xử lý/trần còn, preview q và lý do bị chặn theo quyền; số chưa rõ phải hiện rõ, không0 giả. Hiển thị mock và trạng thái posting riêng khi cần xử lý, không đưa raw journal cho khách. Xem [Payment Rules](PAYMENT_RULES.md), [sơ đồ](../../diagrams/uml/order-payment-states.md) và [UI direction](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).
'''
    return text


def diagrams(model):
    c=Canvas(1300,2250,'MODEVA — Order, mock payment and posting (Draft/Proposed)')
    c.text(650,38,'MODEVA — Đơn hàng và tiền mock',30,True)
    c.text(650,80,'Mô phỏng / Draft-Proposed | Guard và quyền chi tiết xem tài liệu rules',20)
    c.text(650,120,'1. Trạng thái đơn',24,True)
    states=model['order']['states'];pos={s:(320,220+i*170) for i,s in enumerate(states[:6])};pos.update(Cancelled=(950,390),Returned=(950,900))
    for name,(x,y) in pos.items():c.box(x,y,245,74,fill='#EEF5FF',radius=14);c.text(x,y,name,24,True,width=230)
    c.ellipse(320,164,12,12,fill='black');c.path([(320,170),(320,183)],arrow=True)
    for i in range(5):
        x,y=pos[states[i]];_,yy=pos[states[i+1]]
        c.path([(x,y+37),(x,yy-37)],arrow=True);c.text(x+48,(y+yy)/2,f'T{i+1:02}',19,background=True)
    for n,src,lane in [(6,'Pending',590),(7,'Confirmed',665),(8,'Processing',740)]:
        x,y=pos[src];ey=370 if n==6 else 390 if n==7 else 410
        c.path([(x+123,y),(lane,y),(lane,ey),(827,ey)],arrow=True);c.text(510,y+24,f'T{n:02}',19,background=True)
    for n,src,lane in [(9,'Delivered',585),(10,'Completed',680),(11,'Shipping',765)]:
        x,y=pos[src];ey=880 if n==11 else 900 if n==9 else 920
        c.path([(x+123,y),(lane,y),(lane,ey),(827,ey)],arrow=True,dashed=True);c.text(lane,y-24,f'T{n:02}',19,background=True)
    c.path([(197,560),(90,560),(90,900),(197,900)],arrow=True,dashed=True);c.text(90,735,'T12',20,True,background=True)
    c.text(950,485,['T06…T08: hủy trước ra shop','Chỉ nhả R còn chưa xuất'],20,width=400)
    c.text(950,1020,['Returned cần định nghĩa/policy','Nhận, kiểm, hoàn là tác vụ riêng'],20,width=440)
    c.text(650,1145,['T12: nhận trực tiếp/quầy, không carrier giả. T05/T09/T10/T11/T12 conditional.','Cạnh giữ nguyên8 trạng thái đơn; không tự hồi đơn vì thu muộn.'],20)
    c.path([(40,1210),(1260,1210)])
    c.text(650,1250,'2. Nguồn thanh toán mock — không là trạng thái Order',24,True)
    pp={'NotStarted':(190,1400),'Pending':(610,1400),'Unknown':(1030,1400),'SourceConfirmed':(190,1650),'FailedConfirmed':(610,1650),'CancelledConfirmed':(1030,1650)}
    for name,(x,y) in pp.items():c.box(x,y,260,76,fill='#F2F6F1',radius=13);c.text(x,y,name,22,True,width=245)
    paths=[
        ([(320,1400),(480,1400)],'P01',(400,1372)),
        ([(740,1400),(900,1400)],'P02',(820,1372)),
        ([(610,1438),(610,1510),(190,1510),(190,1612)],'P03',(360,1485)),
        ([(610,1438),(610,1612)],'P04',(655,1568)),
        ([(740,1400),(790,1400),(790,1535),(1030,1535),(1030,1612)],'P05',(915,1510)),
        ([(1160,1400),(1260,1400),(1260,1320),(30,1320),(30,1650),(60,1650)],'P06',(79,1590)),
        ([(1160,1400),(1230,1400),(1230,1770),(610,1770),(610,1688)],'P07',(925,1798)),
        ([(1160,1400),(1200,1400),(1200,1650),(1160,1650)],'P08',(1200,1570)),
    ]
    for points,label,(x,y) in paths:c.path(points,arrow=True);c.text(x,y,label,18,background=True)
    c.text(650,1840,'Nguồn muộn/trái nhau: giữ lịch sử và việc đối soát, không last-write-wins.',19)
    c.text(650,1900,'3. Posting cùng event nguồn — không gửi khoản thu/hoàn mới',23,True)
    for name,x in [('NotPosted',190),('PostingUnknown',610),('Posted',1030)]:c.box(x,1990,260,76,fill='#FFF6E9',radius=13);c.text(x,1990,name,22,True,width=245)
    c.path([(190,1688),(190,1952)],dashed=True);c.text(370,1880,'Cùng evidence',18,background=True)
    c.path([(320,1990),(480,1990)],arrow=True);c.text(400,1960,'chưa rõ',18,background=True)
    c.path([(740,1990),(900,1990)],arrow=True);c.text(820,1960,'đối soát',18,background=True)
    c.path([(190,2028),(190,2090),(1030,2090),(1030,2028)],arrow=True);c.text(610,2090,'ghi/tra kết quả gốc đủ căn cứ',19,background=True)
    c.text(650,2180,['Liên hệ evidence (nét đứt) không phải chuyển Order thành Payment/Posting.','Refund workflow/trần xem PAYMENT_RULES.md. Không tiền thật, không tự tăng tồn.'],19)
    svg,png=c.result()
    puml='@startuml\ntitle MODEVA — Order / mock source / posting (simulated, Draft-Proposed)\nskinparam backgroundColor white\n'
    for key,label,prefix in [('order','Order','O'),('payment','Payment source','P'),('posting','Internal posting','G')]:
        puml+=f'state "{label}" as {prefix} {{\n'
        puml+='\n'.join(f'  state "{s}" as {prefix}_{s}' for s in model[key]['states'])+'\n'
        for t in model[key]['transitions']:
            puml+=f'  {prefix}_{t["source"]} --> {prefix}_{t["target"]} : '+t.get('id','same event')+'\n'
        puml+='}\n'
    puml+='P_SourceConfirmed ..> G_NotPosted : evidence link, not a new charge\nnote right of O_Returned\nConditional policy; receipt and refund separate\nend note\n@enduml\n'
    notes='''# MODEVA — Sơ đồ đơn, nguồn tiền mock và posting

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-UML-004 |
| Phần / trạng thái | P05-02; Draft/Proposed, mô phỏng |

![Đơn và tiền mock](order-payment-states.svg)

[PNG](order-payment-states.png) · [PlantUML chỉnh sửa](order-payment-states.puml) · [Nguồn JSON](../../docs/05-business-rules/order-payment-model.json). Hình sinh trực tiếp từ JSON qua [pipeline](../../scripts/order_payment_pipeline.py), PlantUML engine Not Run.

Ba vùng là các chiều độc lập:8 state Order/12 cạnh,6 nhãn attempt/nguồn tiền/8 cạnh và3 nhãn posting/3 cạnh. Nét đứt trong vùng đơn nhấn các nhánh Returned/T12 còn policy; T05 cũng conditional theo tài liệu. Nét đứt từ nguồn tới posting là liên hệ evidence, không chuyển trạng thái qua hai đối tượng. Không vẽ final để giả mọi nghĩa vụ đã kết thúc.

T01…T11 giữ mô hình P04-07, T12 nhận trực tiếp/quầy là refinement đề xuất. P01…P08 là cạnh nguồn mock: khởi tạo, chờ/chưa rõ và kết quả có evidence; guard đọc tại [nguồn JSON](../../docs/05-business-rules/order-payment-model.json) và [Payment Rules](../../docs/05-business-rules/PAYMENT_RULES.md). Failed/Cancelled gặp nguồn muộn/trái mở việc đối soát giữ lịch sử, không tự xóa capture hoặc hồi đơn.

[Ma trận8×8/actor/guard/tồn](../../docs/05-business-rules/ORDER_STATE_RULES.md), [bảng quyết định/fixture](../../docs/05-business-rules/ORDER_PAYMENT_DECISION_TABLES.md). State/payment labels đều Proposed, chưa enum DB/permission enforcement hoặc mô hình được doanh nghiệp thật duyệt. Các mẫu Use Case/Activity/Sequence cũ không thay đổi; Activity final vẫn ở System và Sequence vẫn1 actor+4 object.
'''
    return svg,png,puml,notes


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    model=load_model();outputs={OUT/'ORDER_STATE_RULES.md':order_doc(model)}
    if 'payment' in model:
        combinations=check_money(model);outputs[OUT/'ORDER_PAYMENT_DECISION_TABLES.md']=money_decisions(model)
        svg,png,puml,notes=diagrams(model);uml=ROOT/'diagrams/uml'
        outputs.update({uml/'order-payment-states.svg':svg,uml/'order-payment-states.png':png,uml/'order-payment-states.puml':puml,uml/'order-payment-states.md':notes})
    for path,text in outputs.items():
        content=text if isinstance(text,bytes) else (text.rstrip()+'\n').encode('utf-8')
        if a.write:path.write_bytes(content)
        else:assert path.read_bytes()==content,str(path)
    print('Passed:8 order states/64 matrix cells/12 guarded transitions/known action codes;11 original edges preserved;matching views. Product tests Not Run.')
    if 'payment' in model:print(f'Passed:6 source states/3 posting states;2 tables/{combinations} combinations;18 money fixtures/2 expected refund histories;diagram source-view. No real payments or database tests.')


if __name__=='__main__':main()
