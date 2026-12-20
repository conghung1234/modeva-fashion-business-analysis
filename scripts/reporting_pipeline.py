"""Reconcile simulated reporting examples; no reporting API, database or accounting engine."""
import argparse
import copy
import json
import re
from collections import Counter
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/05-business-rules'
START='<!-- reporting-fixtures:start -->'
END='<!-- reporting-fixtures:end -->'


def unique(records):
    by={}
    for row in records:
        key=row['id']
        if key in by:assert by[key]==row,('Source conflict',key)
        by[key]=row
    return list(by.values())


def ratio(a,b):return [a,b] if b else None


def calculate(data,case):
    assert case['definition_complete'],'DefinitionHold'
    assert case['query_ok'],'QueryError, not an empty report'
    d={k:unique(v) for k,v in data.items()};asof=case['as_of']
    assert case['stock_at']<=asof,'No future stock projection in this fixture'
    orders={o['id']:o for o in d['orders'] if o['known_at']<=asof and o['created_at']<=asof and o['channel'] in case['channels']}
    def known(rows):return [r for r in rows if r['known_at']<=asof and r['at']<=asof and r.get('order') in orders]
    def period(rows):return [r for r in known(rows) if case['start']<=r['at']<case['end']]
    all_sales=known(d['recognitions']);sales=period(d['recognitions']);sold={r['order'] for r in sales}
    assert len(sold)==len(sales),'Fixture uses one initial recognition per Order'
    all_sold={r['order'] for r in all_sales}
    lines={r['id']:r for r in d['lines'] if r['order'] in all_sold}
    sale_lines=[r for r in lines.values() if r['order'] in sold]
    gross=sum(r['qty']*r['unit_gross'] for r in sale_lines);discount=sum(r['discount'] for r in sale_lines)
    adjustments=period(d['adjustments'])
    by_line_value=Counter();by_line_qty=Counter()
    for a in known(d['adjustments']):
        assert a['line'] in lines and a['order']==lines[a['line']]['order'] and a['sku']==lines[a['line']]['sku']
        by_line_value[a['line']]+=a['net_reduction'];by_line_qty[a['line']]+=a['qty_reduction']
    for lid,value in by_line_value.items():
        line=lines[lid]
        assert 0<=value<=line['qty']*line['unit_gross']-line['discount'],'Overlapping sale adjustments'
        assert 0<=by_line_qty[lid]<=line['qty'],'Overlapping adjusted quantity'
    reduction=sum(a['net_reduction'] for a in adjustments)
    created={o['id'] for o in orders.values() if case['start']<=o['created_at']<case['end']}
    cancelled={r['order'] for r in known(d['cancellations']) if r['at']<=asof}&created
    delivered={r['order'] for r in period(d['deliveries'])}
    accepted={r['order'] for r in known(d['returns']) if r['status']=='Accepted' and r['at']<=asof}&delivered
    units=Counter()
    for r in sale_lines:units[r['sku']]+=r['qty']
    for a in adjustments:units[a['sku']]-=a['qty_reduction']
    stock={}
    for sku in sorted({r['sku'] for r in d['stock']}):
        eligible=[r for r in d['stock'] if r['sku']==sku and r['at']<=case['stock_at'] and r['known_at']<=asof]
        if not eligible:stock[sku]=dict(Q=None,R=None,A=None,H=None,I=None);continue
        row=max(eligible,key=lambda r:(r['at'],r['known_at']))
        q,r=row['Q'],row['R'];available=q-r if type(q) is int and type(r) is int and 0<=r<=q else None
        stock[sku]={k:row[k] for k in ['Q','R','H','I']};stock[sku]['A']=available
    identified={orders[oid]['customer'] for oid in sold if orders[oid]['customer'] is not None}
    returning=set()
    for current in sales:
        customer=orders[current['order']]['customer']
        if customer is not None and any(orders[prior['order']]['customer']==customer and prior['at']<current['at'] for prior in all_sales):returning.add(customer)
    promo_usage=[r for r in known(d['usages']) if r['order'] in sold]
    promo_orders={r['order'] for r in promo_usage}
    assert len(promo_usage)==len(promo_orders),'Core fixture has one coupon usage per sold Order'
    promo_net=sum(r['qty']*r['unit_gross']-r['discount'] for r in sale_lines if r['order'] in promo_orders)
    cohort_adjustments=[r for r in known(d['adjustments']) if r['at']<=asof and r['order'] in promo_orders]
    cash=period(d['cash']);receipts=sum(r['net_shop'] for r in cash if r['kind']=='Receipt');refunds=sum(r['net_shop'] for r in cash if r['kind']=='Refund')
    return dict(gross=gross,discount=discount,known_net=gross-discount-reduction,net=gross-discount-reduction if case['adjustments_complete'] else None,orders=len(created),cancelled=len(cancelled),cancel_ratio=ratio(len(cancelled),len(created)),delivered=len(delivered),accepted_returns_known=len(accepted),return_ratio=ratio(len(accepted),len(delivered)) if case['returns_complete'] else None,aov=ratio(gross-discount,len(sold)),net_units=dict(sorted(units.items())) if case['adjustments_complete'] else None,stock=stock,returning_customers=len(returning) if case['history_complete'] else None,identified_customers=len(identified),anonymous_orders=sum(orders[oid]['customer'] is None for oid in sold),repeat_ratio=ratio(len(returning),len(identified)) if case['history_complete'] else None,promo_orders=len(promo_orders),promo_discount=sum(r['discount'] for r in promo_usage),promo_before_returns=promo_net,promo_after_returns=promo_net-sum(a['net_reduction'] for a in cohort_adjustments) if case['adjustments_complete'] else None,promo_share=ratio(len(promo_orders),len(sold)),shop_receipts=receipts,shop_refunds=refunds,shop_net=receipts-refunds)


def load_validate():
    m=json.loads((OUT/'reporting-fixtures.json').read_text(encoding='utf-8'))
    assert m['evidence_type']=='Simulated' and m['status']=='Draft/Proposed'
    prose=(OUT/'REPORTING_METRICS.md').read_text(encoding='utf-8')
    assert re.findall(r'<a id="rpt-(\d{2})"></a>',prose)==[f'{i:02}' for i in range(1,11)]
    d=m['data'];assert [c['id'] for c in m['cases']]==['REP-S1','REP-S2']
    for line in d['lines']:assert 0<=line['discount']<=line['qty']*line['unit_gross'] and line['qty']>0
    for c in m['cases']:assert calculate(d,c)==c['expected'],c['id']
    case=m['cases'][1];base=calculate(d,case)
    duplicate={k:v+copy.deepcopy(v) for k,v in d.items()};assert calculate(duplicate,case)==base
    # Conflicting data with the same identity must stop, not choose the last payload.
    conflict=copy.deepcopy(d);bad=copy.deepcopy(conflict['cash'][0]);bad['net_shop']+=1;conflict['cash'].append(bad)
    try:calculate(conflict,case)
    except AssertionError as e:assert 'Source conflict' in str(e)
    else:raise AssertionError('Conflicting source accepted')
    overlap=copy.deepcopy(d);bad=copy.deepcopy(overlap['adjustments'][0]);bad['id']='SIM-REP-OVERLAP';overlap['adjustments'].append(bad)
    try:calculate(overlap,case)
    except AssertionError as e:assert 'Overlapping' in str(e)
    else:raise AssertionError('Same merchandise portion adjusted twice')
    distinct=copy.deepcopy(d);other=copy.deepcopy(distinct['cash'][1]);other['id']='SIM-REP-EXTRA-CASH';distinct['cash'].append(other)
    extra=calculate(distinct,case);assert extra['shop_net']==base['shop_net']+250000 and extra['gross']==base['gross'] and extra['net']==base['net']
    future=copy.deepcopy(d);future['cash'].append(dict(id='SIM-REP-FUTURE',order='SIM-REP-O1',kind='Receipt',net_shop=999999,gross=999999,fee=0,at=2,known_at=9))
    assert calculate(future,case)==base
    pos=dict(case,channels=['POS']);pos_result=calculate(d,pos)
    assert pos_result['gross']==250000 and pos_result['net']==250000 and pos_result['orders']==1 and pos_result['returning_customers']==0
    first=calculate(d,dict(case,start=1,end=2));second=calculate(d,dict(case,start=2,end=4))
    assert first['net']+second['net']==base['net'] and first['gross']+second['gross']==base['gross']
    assert sum(x['aov'][0] for x in [first,second])//sum(x['aov'][1] for x in [first,second])==260000
    assert (first['aov'][0]//first['aov'][1]+second['aov'][0]//second['aov'][1])//2!=260000
    empty=calculate(d,dict(case,start=8,end=9,as_of=9))
    assert empty['gross']==empty['net']==empty['orders']==0 and empty['aov'] is None and empty['cancel_ratio'] is None
    history=calculate(d,dict(case,history_complete=False));assert history['repeat_ratio'] is None
    for key in ['query_ok','definition_complete']:
        try:calculate(d,dict(case,**{key:False}))
        except AssertionError:pass
        else:raise AssertionError('Missing definition/query error became report0')
    stock=copy.deepcopy(d);stock['stock'][0]['I']=None
    assert calculate(stock,case)['stock']['SIM-REP-SKU-A']['A']==2
    # Two lines times two genuine equal payments: naive join and SUM(DISTINCT amount) are both wrong.
    amounts=[175000,175000];assert sum(a for _ in range(2) for a in amounts)==700000 and sum(amounts)==350000 and sum(set(amounts))==175000
    extended=calculate(d,dict(case,end=6));assert extended['shop_net']==580000 and extended['net']==605000
    negative=calculate(d,dict(case,start=3,end=4));assert negative['gross']==0 and negative['net']==-175000
    no_delivery=copy.deepcopy(d);no_delivery['deliveries']=[]
    independent=calculate(no_delivery,case);assert independent['gross']==base['gross'] and independent['aov']==base['aov']
    older=copy.deepcopy(d);older['stock'].append(dict(id='SIM-REP-OLD-ST',sku='SIM-REP-SKU-A',at=2,known_at=2,Q=9,R=2,H=0,I=0))
    assert calculate(older,case)['stock']==base['stock']
    return m


def amount(v):return '?' if v is None else f'{v:,}'.replace(',','.')
def fraction(pair):return 'Chưa rõ / không áp dụng' if pair is None else f'{amount(pair[0])}/{amount(pair[1])}'


def render(m):
    text='''<!-- reporting-fixtures:start -->
<a id="reporting-fixtures"></a>
## Bộ số đối chiếu mô phỏng và kiểm nguồn

Nguồn sửa: [reporting-fixtures.json](reporting-fixtures.json), sinh/kiểm phần này bằng [reporting_pipeline.py](../../scripts/reporting_pipeline.py). Các phần định nghĩa phía trên viết trực tiếp. D1…D5 là mốc số trừu tượng, không là ngày/timezone/cut-off shop. Giả định kỳ[D1,D4), nguồn ghi nhận bán riêng; các số đo không là KPI actual.

4 đơn tạo gồm1 hủy trước ghi nhận và3 đơn bán. Đơn SIM-REP-O1 có2 dòng200.000, mỗi dòng giảm25.000; đơn O3 có250.000 không giảm; O4 có200.000 giảm20.000. Coupon áp trên O1/O4. Hai khách dùng ID mô phỏng đã có căn cứ trong riêng fixture; C1 mua ở D1 và D2, C2 mua một lần. Không tên/số điện thoại/PII thật.

O1 có điều chỉnh tiền hàng175.000/qty1 ở D3 nhưng tới D4 mới biết, gắn case Accepted; case bị từ chối khác vẫn giữ nguồn. Thu hồi/nhận kho chưa được suy từ case; stock là projection độc lập có nguồn, không được tính từ bộ dữ liệu bán thiếu đầu kỳ/nhập kho này. Nguồn refund175.000 xảy ra D4, biết D5 nên nằm ngoài kỳ[D1,D4).

Bản S1 as-ofD3 chưa đủ coverage nguồn trả/adjustment:không xuất N/tỷ lệ đổi trả/ranking ròng cuối thành0 hoặc G−D giả. Bản S2 cùng kỳ as-ofD5 biết nguồn bổ sung và đủ coverage giả định của fixture. Chỉ coverage lịch sử trong thế giới mô phỏng được coi đầy đủ, không khẳng định lịch sử khách thật.

| Chỉ số | REP-S1 as-ofD3 | REP-S2 as-ofD5 |
|---|---|---|
'''
    a,b=[c['expected'] for c in m['cases']]
    rows=[('RPT-01 G',amount(a['gross']),amount(b['gross'])),('RPT-02 N',amount(a['net'])+'; phần biết='+amount(a['known_net']),amount(b['net'])),('RPT-03 đơn tạo',str(a['orders']),str(b['orders'])),('RPT-04 hủy/cohort',fraction(a['cancel_ratio']),fraction(b['cancel_ratio'])),('RPT-05 case chấp nhận/cohort giao',fraction(a['return_ratio']),fraction(b['return_ratio'])),('RPT-06 AOV ban đầu',fraction(a['aov'])+'=260.000 VND',fraction(b['aov'])+'=260.000 VND'),('RPT-07 lượng ròng theo SKU','Chưa đủ nguồn trả','SKU-A3/SKU-B0, A đứng đầu theo lượng ròng'),('RPT-08 Q/R/A/H/I','SKU-A3/1/2/1/2; SKU-B1/1/0/0/0','Giữ projection stock_atD3, không tự cộng hàng từ case'),('RPT-09 khách quay lại/nhận diện',fraction(a['repeat_ratio']),fraction(b['repeat_ratio'])),('RPT-10 đơn mã/giảm/giá trị sau điều chỉnh','2 đơn, giảm70.000; trước trả530.000, sau trả chưa rõ','2 đơn, giảm70.000; trước trả530.000, sau trả355.000')]
    for label,x,y in rows:text+=f'| {label} | {x} | {y} |\n'
    text+='''
Đối soát riêng:shop nhận net COD325.000+cash250.000+online180.000=755.000 trong kỳ, không phải N605.000. Mở kỳ đếnD5 để gồm refund175.000 cho tiền net580.000; không trừ khoản refund đó vào N lần hai. Khoản phí carrier25.000 không tự là giảm tiền hàng. Mã có ảnh hưởng trên2/3 đơn bán là tỷ trọng mô tả, không conversion/ROI/uplift.

Các probe kiểm mô hình đã chạy:replay toàn nguồn giữ tổng; cùng ID khác nội dung dừng để tra; điều chỉnh trùng phần vượt giá trị/qty gốc dù khác ID bị chặn; hai khoản thật cùng tiền vẫn cộng đủ; nguồn biếtD9 không lọt as-ofD5; filter POS không lấy adjustment/khách trước từ Web ngoài scope; tách kỳ cộng được G/N theo kỳ sự kiện; AOV gộp tử/mẫu, không trung bình AOV ngày; tập rỗng đã xác minh cho0 nhưng mẫu0 là không áp dụng; thiếu lịch sử không khẳng định khách mới; query/definition lỗi dừng; I chưa rõ riêng không ép A0; snapshot cũ không bị cộng vào tồn hiện tại. Chỉ riêng kỳ[D3,D4) có N−175.000 hợp lệ từ điều chỉnh đơn kỳ trước; bỏ nguồn giao không làm thay nguồn ghi nhận bán.

Phản ví dụ join:2 dòng×2 khoản thật175.000 tạo4 dòng và SUM ngây thơ700.000, trong khi tiền đúng350.000; SUM(DISTINCT amount) lại còn175.000 sai. Cần grain/identity nguồn, không chỉ DISTINCT tiền.

Chạy `python -X utf8 scripts/reporting_pipeline.py --write` để cập nhật riêng phần sinh này, `--check` để đối chiếu fixture/probe/anchors. Cả hai snapshot là dự thảo theo giả định, không report database/export/permission/UX test hoặc chuẩn doanh thu đã baseline. REP-S/RPT chỉ nhãn mô hình cục bộ, không TC/FR/KPI canonical.
<!-- reporting-fixtures:end -->
'''
    return text


def output(m):
    path=OUT/'REPORTING_METRICS.md';text=path.read_text(encoding='utf-8')
    assert (START in text)==(END in text)
    if START in text:text=text[:text.index(START)].rstrip()+'\n\n'+render(m)+text[text.index(END)+len(END):]
    else:text=text.rstrip()+'\n\n'+render(m)
    return text.rstrip()+'\n'


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    m=load_validate();text=output(m);path=OUT/'REPORTING_METRICS.md'
    if a.write:path.write_text(text,encoding='utf-8')
    else:assert path.read_text(encoding='utf-8')==text
    print('Passed:10 metric anchors;2 reconciled simulated snapshots;replay/conflict/equal-payment/as-of/filter/period/cohort/empty/missing/stock probes;matching generated section. Product/database tests Not Run.')


if __name__=='__main__':main()
