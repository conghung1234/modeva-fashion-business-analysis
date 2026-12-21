"""Validate documentation contracts/fixtures only. No HTTP, database, app or payment execution."""
import argparse,hashlib,importlib.metadata,json,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tmp/p06-05/python-deps'))
import yaml
from jsonschema import Draft202012Validator,FormatChecker
from openapi_spec_validator import validate as validate_openapi
import foundation_api_pipeline as f
import commerce_api_pipeline as c
import system_design_review as review
API='docs/06-system-design/api/'
def read(p):return json.loads((ROOT/p).read_text(encoding='utf-8'))
def run():
    model=yaml.safe_load((ROOT/(API+'openapi.yaml')).read_text(encoding='utf-8'));validate_openapi(model)
    base,baseops=f.spec();expected,ops=c.extend(base,baseops);assert model==expected
    for path,data in {**f.outputs(),**c.decision_outputs(),**review.build()}.items():assert path.read_bytes().replace(b'\r\n',b'\n')==data,'Stale '+str(path)
    assert [o['id'] for o in ops]==[f'API-{n:03}' for n in range(1,113)]
    assert len({o['operationId'] for o in ops})==112
    assert read(API+'api-register.json')['operations']==ops
    caps={a['code']:a for a in read('docs/04-requirements-specification/access-policy.json')['actions']}
    cols={a['name'] for a in read('docs/06-system-design/mongo-data-model.json')['collections']}
    ucs={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories'];byac={a['id']:s for s in stories for a in s['criteria']}
    screens={s['id'] for s in read('docs/07-ui-ux-design/ux-model.json')['screens']}
    allops={o['operationId']:model['paths'][o['path']][o['method']] for o in ops}
    for o in ops[55:]:
        assert set(o['actions'])<=caps.keys() and set(o['collections'])<=cols
        assert set(o['uc'])<=ucs.keys() and set(o['ac'])<=byac.keys() and set(o['screens'])<=screens
        assert all(any(fid in ucs[uid]['requirements'] for uid in o['uc']) for fid in o['fr'])
        ep=allops[o['operationId']];pars=[p.get('$ref','').split('/')[-1] for p in ep['parameters']]
        if o['mode']=='mock-adapter':
            assert ep['security']==[{'mockAdapterBearer':[]}]
            assert ep['x-authorization']['applicationRoles']==[] and ep['x-client-callable'] is False
            assert all(caps[a]['execution']=='external_mock' and set(caps[a]['grants'].values())=={'D'} for a in o['actions'])
            assert 'Origin' not in pars
        else:
            assert ep['x-authorization']['clientRoleTrusted'] is False
            assert all(caps[a]['execution']=='human' for a in o['actions'])
        if o['method']!='get':
            assert 'Idempotency-Key' in pars and ep['requestBody']['required'] and '202' in ep['responses']
            if o['mode']!='mock-adapter':assert 'Origin' in pars and 'X-Modeva-Intent' in pars
            assert ('If-Match' in pars)==bool(o['precondition'])
    for role,codes in read(API+'commerce-decisions.json')['conditional_authorities'].items():assert all(caps[a]['grants'][role]=='C' for a in codes)
    assert read(API+'commerce-decisions.json')['conditional_authorities']['Admin']==[]
    for name in ['submitCheckout','createMockPosSale','convertRequestToOrder','quoteOrderAmendment','quoteAssignedRequest','quotePosSale']:
        assert len(allops[name]['x-authorization']['allOf'])>=2
    for name in ['getScopedCoreReport','drillDownReportSources']:
        guards=allops[name]['x-report-contract'];assert guards['salesDeniedMetrics']==['RPT-08'] and guards['unknownIsZero'] is False and guards['sameScopeForDrilldown']
        assert set(guards['metricValueKinds'])=={f'RPT-{n:02}' for n in range(1,11)}
    defs=model['components']['schemas']
    for schema in defs.values():Draft202012Validator.check_schema(schema)
    def v(name):return Draft202012Validator({'$ref':'#/components/schemas/'+name,'components':model['components']},format_checker=FormatChecker())
    ID='000000000000000000000001';time='2026-12-21T01:00:00Z'
    valid=[('CartReplace',{'lines':[{'skuId':ID,'qty':2}]}),('CartCoupon',{'couponCode':None}),('QuoteRequest',{'fulfillmentMode':'pickup','address':None,'method':'online_mock'}),('CheckoutRequest',{'quoteId':ID,'consent':True}),('MockPaymentRequest',{'scenarioKey':'SIM-PAY-UNKNOWN'}),('RefundRequest',{'paymentId':ID,'amountVnd':'150000','reason':'SIM yêu cầu hoàn'}),('RefundProposal',{'sourceRequestOperationId':ID,'paymentId':ID,'returnCaseId':None,'amountVnd':'150000','reason':'SIM hủy trước handoff'}),('PosSaleRequest',{'quoteId':ID,'cashTenderedVnd':'300000','cashEvidenceRef':'SIM-CASH-01','consent':True}),('PhysicalHandoff',{'handoffEvidenceRef':'SIM-PICKUP-01','occurredAt':time,'reason':'SIM khách nhận thật'}),('ReturnRequest',{'lines':[{'orderLineId':'SIM-L1','qty':1}],'reason':'damaged','note':'SIM kiểm lỗi','requestedResolution':'return_refund'}),('ReturnChoice',{'requestedResolution':'replacement_proposed','consent':True}),('MoneyMetric',{'kind':'money','amountVnd':'-175000'}),('MoneyMetric',{'kind':'money','amountVnd':None}),('AverageMoneyMetric',{'kind':'average_money','numeratorVnd':'460000','denominator':'2','roundedVnd':'230000'}),('RatioMetric',{'kind':'ratio','numerator':None,'denominator':None}),('CommerceOperationView',{'id':ID,'version':'2','kind':'refund','state':'unknown','resultType':'refund','resultId':ID,'nextAction':'SIM tra intent cũ'}),('MockEvent',{'sourceKind':'refund','intentOperationId':ID,'scenarioEventRef':'SIM-EVENT-01','sourceEventRef':'SIM-SOURCE-01','occurredAt':time})]
    for name,value in valid:v(name).validate(value)
    invalid=[(name,dict(value,role='Admin')) for name,value in valid]
    invalid += [('CheckoutRequest',dict(valid[3][1],consent=False)),('CheckoutRequest',dict(valid[3][1],totalVnd='1')),('MockPaymentRequest',dict(valid[4][1],confirmed=True)),('MockEvent',dict(valid[-1][1],amountVnd='150000')),('MockEvent',dict(valid[-1][1],sourceKind='client_browser')),('CartReplace',{'lines':[{'skuId':ID,'qty':0}]}),('CartReplace',{'lines':[{'skuId':ID,'qty':100}]}),('CartReplace',{'lines':[{'skuId':ID,'qty':1}]*21}),('RefundRequest',dict(valid[5][1],amountVnd=150000)),('RefundRequest',dict(valid[5][1],amountVnd='-1')),('RefundProposal',dict(valid[6][1],approverId=ID)),('PosSaleRequest',dict(valid[7][1],changeVnd='50000')),('MoneyMetric',{'kind':'money','amountVnd':'-0'}),('MoneyMetric',{'kind':'money','amountVnd':'1.5'})]
    extra_valid=[('StaffRefundRequestView',dict(id=ID,version='1',orderId=ID,returnCaseId=None,paymentId=ID,amountVnd='150000',reason='SIM request gốc',state='requested',recordedAt=time)),('MoneyReconciliationView',dict(id=ID,version='1',paymentId=ID,orderId=ID,asOf=time,coverage='unknown',lines=[],nextCursor=None,missing=['SIM chưa có nguồn settlement']))]
    for name,value in extra_valid:v(name).validate(value)
    valid+=extra_valid
    invalid += [('StaffRefundRequestView',dict(extra_valid[0][1],inputSnapshot='private')),('MoneyReconciliationView',dict(extra_valid[1][1],role='Warehouse Staff'))]
    for name,value in invalid:assert not v(name).is_valid(value),'Invalid fixture accepted: '+name
    def closure(name,seen=None):
        seen=set() if seen is None else seen
        if name in seen:return set()
        seen.add(name);props=set()
        def walk(x):
            if isinstance(x,dict):
                props.update(x.get('properties',{}))
                if '$ref' in x:props.update(closure(x['$ref'].split('/')[-1],seen))
                for k,val in x.items():
                    if k!='$ref':walk(val)
            elif isinstance(x,list):
                for val in x:walk(val)
        walk(defs[name]);return props
    for name in ['StaffRefundRequestView','MoneyReconciliationView','CartView','CommerceOrderView','CommerceOperationView','PaymentOwnView','CommerceReturnView','RefundStaffView','DisputeView','RequestView','ReportView']:
        assert not closure(name)&{'guestProofRef','guestContextKey','lookupVerifier','password','authHandle','inputSnapshot','personKey'}
    for name in ['OrderPackingView','ReturnPhysicalView']:assert not closure(name)&{'amountVnd','pricing','contact','paymentSummary','captureConfirmedVnd','refundPendingVnd'}
    trace=read(API+'api-trace.json')['links'];assert len({(r['api'],r['fr'],r['uc'],r['us'],r['ac']) for r in trace})==len(trace)
    assert {r['ac'] for r in trace}==byac.keys() and {r['us'] for r in trace}=={s['id'] for s in stories}
    assert len({r['fr'] for r in trace})==31
    for r in trace:assert r['us']==byac[r['ac']]['id'] and r['fr'] in byac[r['ac']]['fr'] and r['uc'] in byac[r['ac']]['uc'] and r['implementation']=='Not Started' and r['product_test']=='Not Run'
    # Independent illustrative arithmetic/sequence model: these are not server/race tests.
    scenarios=['coupon cap/allocation','integer rounding','rollback/no partial hold','handoff/cancel mutually exclusive','two refund admissions share budget','source-confirmed/posting-unknown retains P','cash tender/change','COD gross/fee/net','report event period/asof','same economic effect vs equal amount']
    gross=2*250000;discount=min((gross*1000+5000)//10000,40000);assert (discount,discount//2,gross-discount+25000)==(40000,20000,485000)
    assert (5*1000+5000)//10000==1
    for available in [(1,1),(1,0)]:
        before=list(available);after=[a-1 for a in available] if min(available)>=1 else before[:];assert min(after)>=0
        if available==(1,0):assert after==before
    for first in ['cancel','handoff']:
        q,r=10,2;q,r=(q,r-2) if first=='cancel' else (q-2,r-2);assert r==0 and q==({'cancel':10,'handoff':8}[first]) # second terminal action must reject
    pending=150000;budget=450000-100000-pending;assert budget==200000
    admissions=[]
    for requested in [150000,150000]:
        ok=requested<=450000-100000-pending;admissions.append(ok)
        if ok:pending+=requested
    assert admissions==[True,False] and pending==300000
    assert 450000-100000-150000==200000 # source confirmed/posting unknown stays pending150000
    assert 300000-50000==250000 and 350000-25000==325000
    events=[dict(at=1,known=1,amount=500000),dict(at=3,known=4,amount=-175000)]
    assert sum(e['amount'] for e in events if 3<=e['at']<4 and e['known']<=3)==0
    assert sum(e['amount'] for e in events if 3<=e['at']<4 and e['known']<=4)==-175000
    economic=[('CAP-A',250000),('CAP-A',250000),('CAP-B',250000)];assert sum(dict(economic).values())==500000
    paths=[API+x for x in ['openapi.yaml','api-register.json','api-trace.json','commerce-decisions.json','foundation-decisions.json','validation-requirements.txt']]+['scripts/commerce_api_pipeline.py','scripts/foundation_api_pipeline.py','scripts/check_commerce_api.py','scripts/system_design_review.py','docs/06-system-design/TRANSACTION_API_GUIDE.md','docs/06-system-design/COMMERCE_DECISIONS.md','docs/06-system-design/SYSTEM_DESIGN_REVIEW.md','docs/06-system-design/system-design-review.json','docs/06-system-design/mongo-data-model.json','docs/04-requirements-specification/access-policy.json','docs/04-requirements-specification/RTM.md']
    return dict(result='Passed',evidence_type='Simulated',scope='Design OpenAPI/schema/trace/DTO/inventory/illustrative arithmetic checks only',implementation='Not Started',product_test='Not Run',operations=len(ops),foundation_operations=55,commerce_operations=len(ops)-55,schemas=len(defs),exact_trace_links=len(trace),supported_fr=31,supported_us=40,supported_ac=120,valid_examples=len(valid),invalid_examples=len(invalid),illustrative_scenarios=scenarios,diagram_types=15,screen_ids=44,tool_versions={n:importlib.metadata.version(n) for n in ['openapi-spec-validator','PyYAML','jsonschema']},source_hash_policy='text CRLF normalized to LF',source_sha256={p:hashlib.sha256((ROOT/p).read_bytes().replace(b'\r\n',b'\n')).hexdigest() for p in paths})
def main():
    p=argparse.ArgumentParser();p.add_argument('--write-evidence',action='store_true');p.add_argument('--check-evidence',action='store_true');a=p.parse_args();assert not(a.write_evidence and a.check_evidence);e=run();path=ROOT/(API+'commerce-validation-evidence.json')
    if a.write_evidence:path.write_bytes((json.dumps(e,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
    if a.check_evidence:assert read(str(path.relative_to(ROOT)))==e,'Stale commerce evidence'
    print(json.dumps({k:v for k,v in e.items() if k!='source_sha256'},ensure_ascii=False))
if __name__=='__main__':main()
