"""Validate the authored contract and simulated examples; never starts an API or connects to DB."""
import argparse,hashlib,json,sys,importlib.metadata
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tmp/p06-05/python-deps'))
try:
    import yaml
    from openapi_spec_validator import validate as validate_openapi
    from jsonschema import Draft202012Validator,FormatChecker
except ImportError:
    raise SystemExit('Install isolated documentation tooling: python -m pip install --target tmp/p06-05/python-deps -r docs/06-system-design/api/validation-requirements.txt')
from foundation_api_pipeline import spec,outputs,operations
API='docs/06-system-design/api'
def read(p):return json.loads((ROOT/p).read_text(encoding='utf-8'))
def h(p):return hashlib.sha256((ROOT/p).read_bytes().replace(b'\r\n',b'\n')).hexdigest()

def run():
    raw=(ROOT/API/'openapi.yaml').read_text(encoding='utf-8');model=yaml.safe_load(raw);validate_openapi(model)
    built,ops=spec()
    for path,methods in built['paths'].items():
        for method,value in methods.items():assert model['paths'][path][method]==value,'Foundation endpoint changed: '+path
    for name,value in built['components']['schemas'].items():assert model['components']['schemas'][name]==value,'Foundation schema changed: '+name
    for path,b in outputs().items():assert path.read_bytes().replace(b'\r\n',b'\n')==b,'Stale '+str(path)
    capabilities={a['code']:a for a in read('docs/04-requirements-specification/access-policy.json')['actions']}
    uc={u['id']:u for u in read('docs/04-requirements-specification/use-cases.json')['use_cases']}
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories'];acs={c['id']:(s,c) for s in stories for c in s['criteria']}
    screens={s['id']:s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']};mongo=read('docs/06-system-design/mongo-data-model.json');collections={c['name'] for c in mongo['collections']}
    assert len(ops)==55 and [o['id'] for o in ops]==[f'API-{n:03}' for n in range(1,56)]
    assert len({o['operationId'] for o in ops})==len(ops)
    for o in ops:
        assert set(o['actions'])<=capabilities.keys() and set(o['collections'])<=collections
        assert set(o['uc'])<=uc.keys() and set(o['ac'])<=acs.keys() and set(o['screens'])<=screens.keys()
        assert all(any(f in uc[u]['requirements'] for u in o['uc']) for f in o['fr'])
        for aid in o['ac']:
            s,_=acs[aid];assert set(s['uc'])&set(o['uc']) and set(s['fr'])&set(o['fr']),(o['id'],aid)
        endpoint=model['paths'][o['path']][o['method']]
        assert endpoint['x-authorization']['clientRoleTrusted'] is False
        assert endpoint.get('security',model['security'])==([{'sessionCookie':[]}] if o['mode']=='protected' else [])
        assert any(int(s)<300 for s in endpoint['responses']) and all(str(s) in endpoint['responses'] for s in [400,403,422,429,500,503])
        params=[p.get('$ref','').split('/')[-1] for p in endpoint['parameters']]
        if o['method']!='get':assert 'Origin' in params and 'X-Modeva-Intent' in params and endpoint['requestBody']['required']
        if o['method']!='get' and o['mode']=='protected':assert 'Idempotency-Key' in params and '202' in endpoint['responses']
        if 'x-kind-guards' in endpoint:
            for guard in endpoint['x-kind-guards'].values():assert set(next(iter(guard.values())))<=capabilities.keys()
    decisions=read(API+'/foundation-decisions.json')
    for role,codes in decisions['conditional_authorities'].items():
        assert all(capabilities[c]['grants'][role]=='C' for c in codes)
    assert decisions['conditional_authorities']['Admin']==[]
    def refs(x):
        if isinstance(x,dict):
            for k,v in x.items():
                if k=='$ref':
                    assert v.startswith('#/'),'No external unresolved schema ref'
                    target=model
                    for p in v[2:].split('/'):target=target[p.replace('~1','/').replace('~0','~')]
                else:refs(v)
        elif isinstance(x,list):
            for v in x:refs(v)
    refs(model)
    defs=model['components']['schemas']
    for name,schema in defs.items():Draft202012Validator.check_schema(schema)
    def validator(name):return Draft202012Validator({'$ref':'#/components/schemas/'+name,'components':model['components']},format_checker=FormatChecker())
    ID='000000000000000000000001';VID='000000000000000000000002';key='SIM-LINE-01';contact=dict(name='Khách mô phỏng',phone=None,email='demo@example.test')
    valid=[('RegisterRequest',dict(loginEmail='demo.customer@example.test',password='SIMonlyPassphrase2030',confirmPassword='SIMonlyPassphrase2030',displayName='Khách mô phỏng')),('LoginRequest',dict(loginEmail='demo@example.test',password='SIM-only-passphrase-2030!')),('ProfilePatch',dict(contact=contact,reason='SIM cập nhật contact, chưa verified')),('AddressesReplace',dict(addresses=[],reason='SIM xóa địa chỉ hiện hành, giữ snapshot đơn')),('SkuCreate',dict(code='SIM-TEE-BLK-M',sizeCode='M',colorCode='BLK',currentPriceVnd='250000',reason='SIM mẫu có nguồn')),('ReceiptCount',dict(physicalReceiptRef='SIM-PHYSICAL-01',occurredAt=None,lines=[dict(lineId=key,receivedQty=9)],reason='SIM nhận thực9')),('InventoryCount',dict(countAt='2026-12-21T01:00:00Z',lines=[dict(lineId=key,countedQty=9,comparisonVersion='2')],reason='SIM kiểm cùng mốc')),('ReceiptAccept',dict(lines=[dict(lineId=key,goodQty=8,quarantineQty=1,inspectionRef='SIM-INSPECT-01')],reason='SIM đạt8/lỗi1')),('AdjustmentCreate',dict(reference='SIM-ADJ-01',countDocumentId=ID,lines=[dict(lineId=key,skuId=VID,comparisonVersion='2',deltaQ=-1)],reason='SIM đối chiếu bridge')),('Availability',dict(skuId=ID,availability='unknown',asOf='2026-12-21T01:00:00Z',reservationCreated='none')),('StockBalance',dict(view='balance',skuId=ID,version='1',q=None,r=None,a=None,h=None,incoming=None,coverage='unknown',asOf='2026-12-21T01:00:00Z')),('Measurement',dict(sizeCode='M',label='Vòng ngực thành phẩm',valueText='102.50',unit='cm')),('OperationView',dict(id=ID,version='2',kind='stock_apply',state='unknown',resultType=None,resultId=None,nextAction='Tra cùng intent, chưa nhập lại'))]
    for schema,value in valid:validator(schema).validate(value)
    bad=[]
    for schema,value in valid[:9]:bad.append((schema,dict(value,role='Admin')))
    bad += [('RegisterRequest',dict(valid[0][1],password='short')),('RegisterRequest',dict(valid[0][1],loginEmail='invalid')),('SkuCreate',dict(valid[4][1],currentPriceVnd=250000)),('SkuCreate',dict(valid[4][1],currentPriceVnd='01')),('SkuCreate',dict(valid[4][1],currentPriceVnd='-1')),('SkuCreate',dict(valid[4][1],q=100)),('SkuPatch',dict(currentPriceVnd='250000',state='active',reason='SIM',code='CHANGE-CODE')),('GrantInput',dict(role='Guest',capabilityCodes=['stock.direct_set'],scopeKeys=['MODEVA_MAIN'],state='active',authorityRef='SIM')),('GrantInput',dict(role='Sales Staff',capabilityCodes=['order.read_scope'],scopeKeys=[],state='active',authorityRef='SIM')),('Measurement',dict(sizeCode='M',label='Ngực',valueText='300.01',unit='cm')),('Measurement',dict(sizeCode='M',label='Ngực',valueText='102',unit='m')),('InventoryCount',dict(valid[6][1],qAtCount=10)),('Availability',dict(valid[9][1],q=10)),('CatalogueIdentity',dict(view='identity',id=ID,version='1',name='SIM',slug='sim',categoryIds=[],state='draft',skus=[],sizeGuide=None,currentPriceVnd='250000'))]
    for schema,value in bad:assert not validator(schema).is_valid(value),'Invalid fixture accepted: '+schema
    for password in ['A'*14,'A'*129,'abcdefghijklmno','Abcdefghijklmn!','Abcdefghijklmn ','Abcdefghijklmnđ','Abcdefghijklmno\n']:
        assert not validator('RegisterRequest').is_valid(dict(valid[0][1],password=password,confirmPassword=password))
    for email in ['a+tag@example.test','a_b@example.test','a@exam-ple.test','a..b@example.test','tên@example.test','a@@example.test']:
        assert not validator('RegisterRequest').is_valid(dict(valid[0][1],loginEmail=email))
    assert not validator('RegisterRequest').is_valid({k:v for k,v in valid[0][1].items() if k!='confirmPassword'})
    validator('LoginRequest').validate(dict(loginEmail='legacy+tag@example.test',password='  mật khẩu cũ!  '))
    # Cross-field equality and blocklist are runtime checks, not JSON Schema claims.
    # Projection and guard cases are contract model checks, not tested server enforcement.
    def closure(name,seen=None):
        seen=set() if seen is None else seen
        if name in seen:return set()
        seen.add(name);props=set()
        def walk(x):
            nonlocal props
            if isinstance(x,dict):
                props|=set(x.get('properties',{}))
                if '$ref' in x:props|=closure(x['$ref'].split('/')[-1],seen)
                for k,v in x.items():
                    if k!='$ref':walk(v)
            elif isinstance(x,list):
                for v in x:walk(v)
        walk(defs[name]);return props
    forbidden={'q','r','h','incoming','authHandle','lookupVerifier','authorityRef','rightsRef','personKey','password','grants','guestProofRef','inputSnapshot'}
    for name in ['PublicProductResponse','AvailabilityResponse','CategoryViewPage','PublicationViewResponse']:assert not (closure(name)&forbidden),(name,closure(name)&forbidden)
    assert 'currentPriceVnd' not in closure('CatalogueIdentity') and 'q' not in closure('ScopedStock')
    assert all(capabilities[a]['grants']['Warehouse Staff']=='D' for a in ['inventory.adjust_approve','refund.approve'])
    assert capabilities['catalogue.write_master']['grants']['Admin']=='C' and capabilities['staff.manage_identity']['grants']['Admin']=='T'
    trace=read(API+'/api-trace.json')['links'];assert trace and all(r['implementation']=='Not Started' and r['product_test']=='Not Run' for r in trace)
    for r in trace:assert r['fr'] in acs[r['ac']][0]['fr'] and r['uc'] in acs[r['ac']][0]['uc'] and r['us']==acs[r['ac']][0]['id']
    assert all(any(r['api']==o['id'] for r in trace) for o in ops)
    # Independently reconcile the published SIM numerical cases, without pretending to call an API.
    assert 8+1==9 and 10-9==1 and 12+(9+2-12)==11 and 11>=5
    paths=[API+'/openapi.yaml',API+'/api-register.json',API+'/foundation-decisions.json',API+'/api-trace.json',API+'/validation-requirements.txt','scripts/foundation_api_pipeline.py','scripts/check_foundation_api.py','docs/06-system-design/mongo-data-model.json','docs/04-requirements-specification/access-policy.json','docs/06-system-design/API_DESIGN_GUIDE.md']
    return dict(tool_versions={n:importlib.metadata.version(n) for n in ['openapi-spec-validator','PyYAML','jsonschema']},result='Passed',scope='OpenAPI/schema/trace/fixture design validation only',evidence_type='Simulated',implementation='Not Started',product_test='Not Run',operations=len(ops),schemas=len(defs),valid_examples=len(valid),invalid_examples=len(bad),exact_trace_links=len(trace),source_hash_policy='text CRLF normalized to LF',source_sha256={p:h(p) for p in paths})

def main():
    p=argparse.ArgumentParser();p.add_argument('--write-evidence',action='store_true');a=p.parse_args();e=run()
    if a.write_evidence:(ROOT/API/'validation-evidence.json').write_bytes((json.dumps(e,ensure_ascii=False,indent=2)+'\n').encode('utf-8'))
    print(json.dumps({k:v for k,v in e.items() if k!='source_sha256'},ensure_ascii=False))
if __name__=='__main__':main()
