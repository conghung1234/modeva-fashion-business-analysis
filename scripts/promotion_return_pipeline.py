"""Validate simulated promotion/return document fixtures, not a commerce service."""
import argparse
import itertools
import json
from fractions import Fraction
from pathlib import Path
from requirements_pipeline import load_validate as requirements

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/05-business-rules'
SPEC=ROOT/'docs/04-requirements-specification'


def price_expectation(f):
    if f['coupons']!=1:return 'TooManyCoupons',None,None
    if f['product_discount'] and f['compatibility']=='Forbidden':return 'Incompatible',None,None
    if f['product_discount'] and f['compatibility']=='Unknown':return 'NeedsCompatibility',None,None
    if f['basis_min']<f['minimum']:return 'BelowMinimum',None,None
    raw=Fraction(f['basis_discount']*f['value'],100) if f['discount_type']=='percent' else Fraction(f['value'])
    discount=min(raw,f['cap']) if f['cap'] is not None else raw
    if discount<0 or discount>f['basis_discount'] or f['basis_discount']>f['items']:return 'InvalidDiscount',None,None
    if discount.denominator!=1:return 'NeedsRounding',None,None
    d=int(discount)
    return ('NeedsFees',d,None) if f['fees'] is None else ('QuoteOnly',d,f['items']-d+f['fees'])


def load_validate():
    m=json.loads((OUT/'promotion-return-model.json').read_text(encoding='utf-8'))
    assert m['evidence_type']=='Simulated' and m['status']=='Draft/Proposed'
    assert m['outside_core_implementation'] is False and m['deferred']==['FR-021','FR-041']
    req={r['Requirement_ID']:r for r in requirements()}
    assert all(req[r]['Release_Scope']!='Core' for r in m['deferred'])
    stories={s['id']:s for s in json.loads((SPEC/'web-core-stories.json').read_text(encoding='utf-8'))['stories']}
    assert len(m['trace'])==6
    for t in m['trace']:
        source=stories[t['story']]
        assert t['fr']==source['fr'] and t['uc']==source['uc'] and t['ac']==[a['id'] for a in source['criteria']]
        assert all(req[r]['Release_Scope']=='Core' for r in t['fr'])
    tables=m['tables'];assert [t['id'] for t in tables]==['PR-DT01','PR-DT02','PR-DT03'];combinations=0
    for t in tables:
        assert len(t['conditions'])==len(t['domains'])==3
        for row in t['rows']:
            assert len(row['when'])==3 and row['outcome'] and row['result']
            assert all(v=='-' or v in d for v,d in zip(row['when'],t['domains']))
        for values in itertools.product(*t['domains']):
            matches=[r for r in t['rows'] if all(a=='-' or a==b for a,b in zip(r['when'],values))]
            assert len(matches)==1,(t['id'],values);combinations+=1
            a,b,c=values
            if t['id']=='PR-DT01':expected='ReturnExisting' if a=='Replay' else 'Reconcile' if a=='Conflict' else 'Deny' if b=='Invalid' or b=='Valid' and c=='Exhausted' else 'Wait' if b=='Unknown' else 'Reconcile' if c=='Unknown' else 'CommitOnce'
            elif t['id']=='PR-DT02':expected='ReturnExisting' if a=='Replay' else 'Reconcile' if a=='Conflict' else 'ReturnExisting' if b=='Restored' else 'Reconcile' if b=='Unknown' else 'NoRestore' if c=='Deny' else 'Wait' if c=='Unknown' else 'RestoreOnce'
            else:expected='DenyAccess' if a=='Denied' else 'WaitProof' if a=='Unknown' else 'RejectWithReason' if b=='Ineligible' else 'WaitPolicy' if b=='Unknown' else 'WaitEvidence' if c=='Missing' else 'Reconcile' if c=='Unknown' else 'ReadyToAssess'
            assert matches[0]['outcome']==expected,(t['id'],values)
    assert [f['id'] for f in m['fixtures']]==[f'PR-F{i:02}' for i in range(1,20)]
    for f in m['fixtures']:
        k=f['kind']
        if k=='price':
            assert f['discount_type'] in {'percent','fixed'}
            assert f['compatibility'] in {'Allowed','Forbidden','Unknown'}
            assert all(type(f[x]) is int and f[x]>=0 for x in ['items','basis_min','basis_discount','minimum','value'])
            assert f['cap'] is None or type(f['cap']) is int and f['cap']>=0
            assert f['fees'] is None or type(f['fees']) is int and f['fees']>=0
            assert price_expectation(f)==(f['expected_status'],f['discount'],f['total']),f['id']
        elif k=='validity':
            assert f['start']<f['end']
            assert all((f['start']<=p['at']<f['end'])==p['eligible'] for p in f['points'])
        elif k=='window':
            assert f['window']=='OverKnownWindow' and f['keep_case']
            assert f['eligibility']==('Ineligible' if f['exception']=='NoApplicableException' else 'Unknown')
        elif k=='inspection':
            q,r,h,i=f['before'];g=f['good'];assert g+f['fault_or_wait']==h and 0<=g<=h
            assert f['after']==[q+g,r,h-g,i] and f['refund_eligible_parts']==2 and f['refund_sent']==0
        elif k=='quantity':
            assert f['remaining']==f['delivered']-f['received']-f['pending_other']>=0
            assert f['requested']>f['remaining'] and f['eligibility']=='Ineligible' and f['keep_case']
        elif k=='replacement':
            assert f['before'][0]-f['before'][1]==0 and f['after']==f['before']
            assert f['choice']=='Pending' and f['outcome']=='WaitChoice' and not f['exchange_implemented'] and f['refund_sent']==0
        elif k=='restoration':
            assert f['policy']=='Allow' and f['units']==1
            assert f['after']=={key:v-f['units'] for key,v in f['before'].items()}
            assert min(f['after'].values())>=0 and f['replay_after']==f['after']
            assert f['campaign_before']==f['campaign_after']=='Expired' and f['keep_original_usage']
        elif k=='partial_refund':assert f['restoration_policy']=='Unknown' and f['before']==f['after'] and f['outcome']=='WaitPolicy'
        else:raise AssertionError(k)
    races=m['races'];assert [h['id'] for h in races]==['PR-H01','PR-H02','PR-H03']
    for h in races:
        total=h['global_used'];used=h['customer_used'].copy();accepted=[]
        # Every order's prior quote sees eligibility; only the simulated commit check consumes usage.
        assert all(total<h['global_limit'] and used[h['customer_by_order'][oid]]<h['customer_limit'] for oid in h['order'])
        for oid in h['order']:
            customer=h['customer_by_order'][oid]
            if total<h['global_limit'] and used[customer]<h['customer_limit']:
                total+=1;used[customer]+=1;accepted.append(oid)
        assert accepted==[h['winner']] and total==h['after_global'] and used==h['after_customer']
        assert total<=h['global_limit'] and all(v<=h['customer_limit'] for v in used.values())
    return m,combinations


def money(value):return '?' if value is None else f'{value:,}'.replace(',','.')


def render(m):
    text='''# MODEVA — Decision Tables khuyến mãi và trả hàng core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-095 |
| Phần / trạng thái | P05-03; Draft/Proposed, mọi dữ liệu/tình huống mô phỏng |

Nguồn sửa: [promotion-return-model.json](promotion-return-model.json), sinh/kiểm bằng [pipeline](../../scripts/promotion_return_pipeline.py). Dùng [Promotion Rules](PROMOTION_RULES.md), [Return/Refund Rules](RETURN_REFUND_RULES.md), tái dùng [trần/hoàn tiền](PAYMENT_RULES.md#refund-cap) và [bảng kho](INVENTORY_DECISION_TABLES.md). Không test API/database thật, không rule shop đã được phê duyệt.

Dấu `-` nghĩa không ảnh hưởng kết quả dòng. PR-DT01/02 giả định đã kiểm quyền/proof/scope trước tra operation/usage riêng tư. Replay chỉ khi đúng ý định/nội dung gốc; key khác payload phải Conflict. Valid bao gồm một mã core, đầy đủ căn cứ/tổng/rounding/hiệu lực/tương thích/eligibility và version. Available phải đủ cả quota tổng và theo khách; identity chưa rõ là Unknown. Allow khôi phục bao gồm kết quả/policy/authority/phần usage chưa xử lý, không chỉ có request hủy.

'''
    for t in m['tables']:
        text+=f'<a id="{t["id"].lower()}"></a>\n## {t["id"]} — {t["title"]}\n\n'
        text+='| Dòng | '+' | '.join(t['conditions'])+' | Kết quả kỳ vọng |\n|---|---|---|---|---|\n'
        for i,row in enumerate(t['rows'],1):text+=f'| {i} | '+' | '.join(row['when'])+' | '+row['result']+' |\n'
        text+='\n'
    text+='''Ba bảng21 dòng bao phủ81 tổ hợp khớp duy nhất. Eligibility Ineligible cho ca quá hạn chỉ khi mốc/policy/ngoại lệ đã đủ căn cứ; nếu chưa rõ ngoại lệ thì Unknown. Căn cứ “Enough” theo phương án đã được policy cho phép, không ép mọi case phải nhận hàng trước khi xét hoặc coi hàng lỗi luôn bị từ chối. ReadyToAssess chưa là đã approve/hoàn/nhập kho; capability và guard thực thi còn riêng.

<a id="promotion-return-fixtures"></a>
## 19 fixture kỳ vọng

Giá trị VND nguyên ở kết quả, trừ ca cố ý có phần lẻ để chờ rounding. Mỗi fixture giá là quote, chưa usage/SKU/tiền; phí0 chỉ là giả định được nêu cho ca mẫu. Bộ dữ liệu không phải campaign, đơn hoặc bảng chính sách thật.

| Fixture | Tình huống | Kết quả kỳ vọng |
|---|---|---|
'''
    for f in m['fixtures']:
        k=f['kind']
        if k=='price':result=f"{f['expected_status']}; giảm={money(f['discount'])}, tổng={money(f['total'])} VND; chưa chiếm lượt"
        elif k=='validity':result='Theo riêng giả định[start,end):tại start được xét, trước end được xét, tại end hết hiệu lực; chưa chốt timezone/cut-off chung.'
        elif k=='window':result=f"{f['eligibility']}; giữ case, không tự refund/restock."
        elif k=='inspection':result='H2 kiểm1 đạt/1 lỗi hoặc chờ → Q1/R0/H1/I0/A1;2 phần có thể đủ xét hoàn theo giả định policy, chưa gửi tiền.'
        elif k=='quantity':result='Phần còn2, yêu cầu3 không đủ điều kiện xét toàn bộ; giữ case/lý do và phạm vi từng phần, không tự nhận hàng/hoàn.'
        elif k=='replacement':result='A0, giữ WaitChoice, không thay SKU/giữ hàng mới/hoàn tự động; FR-021 đầy đủ ngoài core.'
        elif k=='restoration':result='Used tổng100→99/theo khách2→1 một lần; replay giữ99/1, usage gốc còn và mã vẫn Expired.'
        else:result='Policy khôi phục chưa rõ:WaitPolicy, used tổng/theo khách giữ100/2, không tự trả cả lượt.'
        text+=f'| {f["id"]} | {f["title"]} | {result} |\n'
    text+='''
PR-F08 chỉ một giảm sản phẩm có nguồn và một mã tương thích, không lách hai mã A/B. PR-F11 dùng mốc số trừu tượng, không phải thời hạn/ngày/timezone đã được chọn cho shop. PR-F12/13 không tự chọn W hoặc quyền ngoại lệ. PR-F17 chỉ khôi phục khi Given kết quả/policy/authority cho phép, không mở lại hiệu lực mã.

## Ba lịch sử tranh quota mô phỏng

- PR-H01:used tổng99/limit100, mỗi khách đủ điều kiện riêng; A cam kết trước dùng lượt100, B bị chặn dù quote trước còn lượt.
- PR-H02:đảo thứ tự, B thắng/A bị chặn, không ưu tiên kênh.
- PR-H03:tổng còn nhiều nhưng cùng một khách có used1/limit2, hai đơn khác nhau cùng quote đủ; chỉ một được cam kết, used khách2 và tổng90→91.

Đơn vị một lượt/đơn là giả định riêng của fixture. Lịch sử là hai/ba thứ tự kiểm nhất quán kỳ vọng, chưa transaction đồng thời/database lock/rollback thật. Kho/đơn/quota/snapshot phải chốt nhất quán khi triển khai; timeout chưa đủ giải phóng hoặc khôi phục lượt. Không có account Guest giả hoặc reset usage để vượt giới hạn.

## Trace FR/UC/AC đã có

| Story | FR | UC | AC nguồn |
|---|---|---|---|
'''
    for t in m['trace']:
        text+=f'| [{t["story"]}](../04-requirements-specification/user-stories/{t["story"]}.md) | '+', '.join(t['fr'])+' | '+', '.join(t['uc'])+' | '+', '.join(f'[{a}](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#{a.lower()})' for a in t['ac'])+' |\n'
    text+='''
Trace ở mức story/cụm hành vi để đối chiếu refinement, không khẳng định mỗi fixture kiểm từng AC/FR hoặc đã có TC. FR-021/041 giữ boundary ngoài core, không cấp story mới hoặc nhận là đã triển khai. Model/source AC không đổi; PR-F/PR-H/PR-DT là nhãn cục bộ, không ID test canonical.

UI cần giữ giỏ/nội dung case khi lỗi, nêu rõ thay đổi tại commit/lý do mã bị chặn và phần điều kiện chờ; tách yêu cầu/nhận kiểm/quyết định/tiền. Xem [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff). Chưa prototype/Screen/API, UX/product/UAT/gate8 hoặc thanh toán thật; OQ/policy chưa đủ vẫn chờ/từ chối đúng phạm vi.
'''
    return text.rstrip()+'\n'


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    m,n=load_validate();text=render(m);path=OUT/'PROMOTION_RETURN_DECISION_TABLES.md'
    if a.write:path.write_text(text,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==text
    print(f'Passed:3 tables/21 rows/{n} exclusive combinations;19 simulated fixtures/3 expected quota histories;6 existing story-FR-UC-AC traces;matching view. Product/database tests Not Run.')


if __name__=='__main__':main()
