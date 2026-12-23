"""P06-05 declarative OpenAPI design builder. No application routes or database connections."""
import argparse,json,os,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tmp/p06-05/python-deps'))
import yaml
from customer_discovery_pipeline import md_table

API='docs/06-system-design/api'
def read(p):return json.loads((ROOT/p).read_text(encoding='utf-8'))
def ref(s):return {'$ref':'#/components/schemas/'+s}
def text(n=120,minimum=1):return dict(type='string',minLength=minimum,maxLength=n)
def obj(props,required=None):return dict(type='object',additionalProperties=False,properties=props,required=list(props) if required is None else required)
def array(item,maximum=100,minimum=0):return dict(type='array',items=item,maxItems=maximum,minItems=minimum)
def enum(*values):return dict(type='string',enum=list(values))
def nullable(s):return {'anyOf':[s,{'type':'null'}]}
def schemas():
    s={};s['Id']=dict(type='string',pattern='^[0-9a-f]{24}$');s['Version']=dict(type='string',pattern='^[1-9][0-9]{0,18}$');s['MoneyVnd']=dict(type='string',pattern='^(0|[1-9][0-9]{0,11})$');s['Qty']=dict(type='integer',minimum=0,maximum=1000000);s['Time']=dict(type='string',format='date-time');s['Reason']=text(500);s['Key']=dict(type='string',minLength=3,maxLength=100,pattern='^[A-Za-z0-9_-]+$');s['Role']=enum('Admin','Store Manager','Sales Staff','Warehouse Staff','Customer');s['StaffRole']=enum('Admin','Store Manager','Sales Staff','Warehouse Staff');s['EvidenceType']=enum('simulated')
    s['Meta']=obj(dict(requestId=text(100),evidenceType=ref('EvidenceType')))
    s['FieldError']=obj(dict(field=text(120),code=text(60),message=text(300)))
    s['Error']=obj(dict(error=obj(dict(code=enum('BAD_REQUEST','UNAUTHENTICATED','EMAIL_ALREADY_REGISTERED','FORBIDDEN','ORIGIN_REJECTED','NOT_FOUND','IDEMPOTENCY_CONFLICT','STATE_CONFLICT','COVERAGE_REQUIRED','PRECONDITION_FAILED','PAYLOAD_TOO_LARGE','UNSUPPORTED_MEDIA_TYPE','VALIDATION_FAILED','PRECONDITION_REQUIRED','RATE_LIMITED','INTERNAL_ERROR','UNAVAILABLE'),message=text(300),requestId=text(100),fields=array(ref('FieldError'),50),operationId=ref('Id')),['code','message','requestId'])))
    s['Email']=dict(type='string',minLength=3,maxLength=254,pattern=r'^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,63}$')
    s['Password']={**text(128,15),'writeOnly':True,'description':'SIM-FND-02: do not normalize, truncate, return or persist in operation/audit input.'}
    s['RegistrationEmail']={**text(254,3),'pattern':r'^(?=[A-Za-z0-9.]{1,64}@)[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)*@(?:[A-Za-z0-9]{1,63}\.)+[A-Za-z]{2,63}$','description':'DEC-159: trim outer whitespace and lowercase before validation/storage. ASCII letters/digits/@/dot only; one @; no inner whitespace, accents, hyphen, plus or underscore. Any provider; not proof of email ownership.'}
    s['RegistrationPassword']={**text(128,15),'pattern':r'^(?=.*[A-Z])[A-Za-z0-9]+(?![\s\S])','writeOnly':True,'description':'DEC-159: exact input; at least one uppercase ASCII letter; no spaces, accents or special characters; no lowercase/digit requirement. Retain offline common-password rejection. Never normalize, truncate, log or persist plaintext.'}
    s['LoginPassword']={**text(128),'writeOnly':True,'description':'DEC-159: preserve legacy credentials, up to 128 Unicode code points exactly as entered; no new registration composition/minimum rule. Never trim or normalize.'}
    s['RegisterRequest']=obj(dict(loginEmail=ref('RegistrationEmail'),password=ref('RegistrationPassword'),confirmPassword={**ref('RegistrationPassword'),'description':'Required; must exactly equal password. Cross-field equality is enforced by server validation. Request-only; discarded before persistence.'},displayName=text(100)))
    s['LoginRequest']=obj(dict(loginEmail=ref('Email'),password=ref('LoginPassword')))
    s['EmptyRequest']=obj({});s['RegistrationAccepted']=obj(dict(status=enum('accepted'),next=enum('login')))
    s['AccountSelf']=obj(dict(id=ref('Id'),displayLogin=text(254),state=enum('active','locked','retired'),roles=array(ref('Role'),5),authVersion=ref('Version'),expiresAt=ref('Time')))
    s['ContactInput']=obj(dict(name=text(100),phone=nullable(text(30)),email=nullable(ref('Email'))))
    s['ContactView']=obj(dict(name=text(100),phone=nullable(text(30)),email=nullable(ref('Email')),verificationState=enum('unverified','verified','unknown')))
    s['AddressInput']=obj(dict(addressKey=ref('Key'),recipient=ref('ContactInput'),addressText=text(300),isDefault=dict(type='boolean')))
    s['ProfileView']=obj(dict(id=ref('Id'),version=ref('Version'),contact=ref('ContactView'),identityState=enum('unverified','linked','unknown'),addresses=array(ref('AddressInput'),10)))
    s['ProfilePatch']=obj(dict(contact=ref('ContactInput'),reason=ref('Reason')))
    s['CustomerWorkView']=obj(dict(id=ref('Id'),version=ref('Version'),contact=ref('ContactView'),identityState=enum('unverified','linked','unknown')))
    s['CustomerCreate']=obj(dict(requestId=ref('Id'),contact=ref('ContactInput'),reason=ref('Reason')))
    s['OwnProfilePatch']=obj(dict(contact=ref('ContactInput')))
    s['OwnAddressesReplace']=obj(dict(addresses=array(ref('AddressInput'),10)))
    s['CapabilityCode']=enum(*[a['code'] for a in read('docs/04-requirements-specification/access-policy.json')['actions']])
    s['AddressesReplace']=obj(dict(addresses=array(ref('AddressInput'),10),reason=ref('Reason')))
    s['CategoryView']=obj(dict(id=ref('Id'),version=ref('Version'),name=text(),slug={**text(100,2),'pattern':'^[a-z0-9]+(?:-[a-z0-9]+)*$'},parentId=nullable(ref('Id'))))
    s['CategoryAdmin']=obj(dict(id=ref('Id'),version=ref('Version'),name=text(),slug=text(100),parentId=nullable(ref('Id')),state=enum('draft','published','retired')))
    s['CategoryCreate']=obj(dict(name=text(),slug={**text(100,2),'pattern':'^[a-z0-9]+(?:-[a-z0-9]+)*$'},parentId=nullable(ref('Id')),reason=ref('Reason')))
    s['CategoryPatch']=obj(dict(name=text(),parentId=nullable(ref('Id')),state=enum('draft','published','retired'),reason=ref('Reason')))
    s['PublicMedia']=obj(dict(assetKey=text(160),path=text(250),alt=text(200),credit=text(300)))
    s['MediaInput']=obj(dict(assetKey=text(160),alt=text(200),rightsRef=text(120),credit=text(300),state=enum('draft','published','retired')))
    s['Measurement']=obj(dict(sizeCode={**text(20,1),'pattern':'^[A-Z0-9_-]+$'},label=text(80),valueText=dict(type='string',pattern=r'^(?:[1-9][0-9]?(?:\.[0-9]{1,2})?|[12][0-9]{2}(?:\.[0-9]{1,2})?|300(?:\.0{1,2})?)$'),unit=enum('cm')))
    s['SizeGuide']=obj(dict(rows=array(ref('Measurement'),200,1),method=text(300),creditRef=text(120)))
    s['PublicSku']=obj(dict(id=ref('Id'),code=text(40),sizeCode=text(20),colorCode=text(20),priceVnd=ref('MoneyVnd'),availability=enum('in_stock','out_of_stock','unknown')))
    s['PublicProduct']=obj(dict(id=ref('Id'),version=ref('Version'),name=text(),slug=text(100),description=text(4000,0),categoryIds=array(ref('Id'),8,1),media=array(ref('PublicMedia'),6,1),sizeGuide=nullable(ref('SizeGuide')),skus=array(ref('PublicSku'),100,1)))
    s['Availability']=obj(dict(skuId=ref('Id'),availability=enum('in_stock','out_of_stock','unknown'),asOf=ref('Time'),reservationCreated=enum('none')))
    s['IdentitySku']=obj(dict(id=ref('Id'),code=text(40),sizeCode=text(20),colorCode=text(20),state=enum('active','not_for_sale','retired'),version=ref('Version')))
    s['CatalogueIdentity']=obj(dict(view=enum('identity'),id=ref('Id'),version=ref('Version'),name=text(),slug=text(100),categoryIds=array(ref('Id'),8),state=enum('draft','published','retired'),skus=array(ref('IdentitySku'),100),sizeGuide=nullable(ref('SizeGuide'))))
    s['CatalogueMaster']=obj(dict(view=enum('master'),id=ref('Id'),version=ref('Version'),name=text(),slug=text(100),categoryIds=array(ref('Id'),8),description=text(4000,0),state=enum('draft','published','retired'),skus=array(obj(dict(identity=ref('IdentitySku'),currentPriceVnd=ref('MoneyVnd'))),100),media=array(ref('MediaInput'),6),sizeGuide=nullable(ref('SizeGuide'))))
    s['CatalogueView']={'oneOf':[ref('CatalogueIdentity'),ref('CatalogueMaster')],'discriminator':{'propertyName':'view'}}
    s['ProductCreate']=obj(dict(name=text(),slug={**text(100,2),'pattern':'^[a-z0-9]+(?:-[a-z0-9]+)*$'},categoryIds=array(ref('Id'),8,1),description=text(4000,0),reason=ref('Reason')))
    s['ProductPatch']=obj(dict(name=text(),categoryIds=array(ref('Id'),8,1),description=text(4000,0),reason=ref('Reason')))
    s['ReasonRequest']=obj(dict(reason=ref('Reason')))
    s['SkuCreate']=obj(dict(code={**text(40,3),'pattern':'^[A-Z0-9-]+$'},sizeCode={**text(20,1),'pattern':'^[A-Z0-9_-]+$'},colorCode={**text(20,1),'pattern':'^[A-Z0-9_-]+$'},currentPriceVnd=ref('MoneyVnd'),reason=ref('Reason')))
    s['SkuPatch']=obj(dict(currentPriceVnd=ref('MoneyVnd'),state=enum('active','not_for_sale','retired'),reason=ref('Reason')))
    s['MediaReplace']=obj(dict(media=array(ref('MediaInput'),6),reason=ref('Reason')))
    s['GuideReplace']=obj(dict(sizeGuide=ref('SizeGuide'),reason=ref('Reason')))
    s['IdentityProposal']=obj(dict(productId=nullable(ref('Id')),proposedName=text(),proposedSkuCode=nullable(text(40)),reason=ref('Reason')))
    s['StaffView']=obj(dict(id=ref('Id'),version=ref('Version'),loginKey=ref('Email'),state=enum('active','locked','retired'),roles=array(ref('StaffRole'),4),authVersion=ref('Version'),identityEvidencePresent=dict(type='boolean'),credentialReady=dict(type='boolean')))
    s['StaffCreate']=obj(dict(loginKey=ref('Email'),reason=ref('Reason')))
    s['StaffPatch']=obj(dict(state=enum('active','locked','retired'),reason=ref('Reason')))
    s['GrantInput']=obj(dict(role=enum('Admin','Store Manager','Sales Staff','Warehouse Staff'),capabilityCodes=array(ref('CapabilityCode'),86,1),scopeKeys=array(text(120),50,1),state=enum('active','revoked','pending'),authorityRef=text(120)))
    s['GrantsReplace']=obj(dict(grants=array(ref('GrantInput'),4),reason=ref('Reason')))
    s['MatrixRow']=obj(dict(action=text(100),grants=obj({r:enum('P','T','W','O','C','D') for r in ['Admin','Store Manager','Sales Staff','Warehouse Staff','Customer','Guest']}),condition=text(1000)))
    s['ScopedStock']=obj(dict(view=enum('assigned_availability'),skuId=ref('Id'),availability=enum('in_stock','out_of_stock','unknown'),asOf=ref('Time')))
    s['StockBalance']=obj(dict(view=enum('balance'),skuId=ref('Id'),version=ref('Version'),q=nullable(ref('Qty')),r=nullable(ref('Qty')),a=nullable(ref('Qty')),h=nullable(ref('Qty')),incoming=nullable(ref('Qty')),coverage=enum('known','incomplete','unknown'),asOf=ref('Time')))
    s['StockView']={'oneOf':[ref('ScopedStock'),ref('StockBalance')],'discriminator':{'propertyName':'view'}}
    s['MovementView']=obj(dict(id=ref('Id'),skuId=ref('Id'),operationId=ref('Id'),effectType=text(60),deltaQ=dict(type='integer',minimum=-1000000,maximum=1000000),deltaR=dict(type='integer',minimum=-1000000,maximum=1000000),deltaH=dict(type='integer',minimum=-1000000,maximum=1000000),qBefore=ref('Qty'),qAfter=ref('Qty'),rBefore=ref('Qty'),rAfter=ref('Qty'),hBefore=ref('Qty'),hAfter=ref('Qty'),occurredAt=nullable(ref('Time')),recordedAt=ref('Time'),sourceRef=text(120)))
    s['ExpectedLine']=obj(dict(lineId=ref('Key'),skuId=ref('Id'),expectedQty=nullable(ref('Qty'))))
    s['ReturnExpectedLine']=obj(dict(lineId=ref('Key'),skuId=ref('Id'),expectedQty=nullable(ref('Qty')),returnLineId=ref('Key')))
    s['ReceiptCreate']=obj(dict(reference=text(80),supplierEvidenceRef=text(120),sourceReceiptKey=text(120),lines=array(ref('ExpectedLine'),100,1),reason=ref('Reason')))
    s['ReturnReceiptCreate']=obj(dict(reference=text(80),returnCaseId=ref('Id'),sourceReceiptKey=text(120),lines=array(ref('ReturnExpectedLine'),100,1),reason=ref('Reason')))
    s['CountCreate']=obj(dict(reference=text(80),skuIds=array(ref('Id'),100,1),reason=ref('Reason')))
    s['AdjustmentLine']=obj(dict(lineId=ref('Key'),skuId=ref('Id'),comparisonVersion=ref('Version'),deltaQ=dict(type='integer',minimum=-1000000,maximum=1000000)))
    s['AdjustmentCreate']=obj(dict(reference=text(80),countDocumentId=ref('Id'),lines=array(ref('AdjustmentLine'),100,1),reason=ref('Reason')))
    s['ReceiptCount']=obj(dict(physicalReceiptRef=text(120),occurredAt=nullable(ref('Time')),lines=array(obj(dict(lineId=ref('Key'),receivedQty=ref('Qty'))),100,1),reason=ref('Reason')))
    s['InventoryCount']=obj(dict(countAt=ref('Time'),lines=array(obj(dict(lineId=ref('Key'),countedQty=ref('Qty'),comparisonVersion=ref('Version'))),100,1),reason=ref('Reason')))
    s['RecordCount']={'oneOf':[ref('ReceiptCount'),ref('InventoryCount')]}
    s['ReceiptAccept']=obj(dict(lines=array(obj(dict(lineId=ref('Key'),goodQty=ref('Qty'),quarantineQty=ref('Qty'),inspectionRef=text(120))),100,1),reason=ref('Reason')))
    s['QualifyHeld']=obj(dict(lines=array(obj(dict(lineId=ref('Key'),qualifiedQty={**ref('Qty')},inspectionRef=text(120))),100,1),reason=ref('Reason')))
    s['DocumentLineView']=obj(dict(lineId=ref('Key'),skuId=ref('Id'),expectedQty=nullable(ref('Qty')),receivedQty=nullable(ref('Qty')),goodQty=nullable(ref('Qty')),quarantineQty=nullable(ref('Qty')),countedQty=nullable(ref('Qty')),qAtCount=nullable(ref('Qty')),comparisonVersion=nullable(ref('Version')),deltaQ=nullable(dict(type='integer',minimum=-1000000,maximum=1000000))))
    s['StockDocumentView']=obj(dict(id=ref('Id'),version=ref('Version'),kind=enum('receipt','return_receipt','count','adjustment'),reference=text(80),state=enum('draft','received','inspected','approved','applied','rejected','pending_review'),lines=array(ref('DocumentLineView'),100),appliedOperationId=nullable(ref('Id')),physicalReceiptRef=nullable(text(120)),approvalDecision=enum('pending','approved','rejected','not_applicable')))
    s['OperationView']=obj(dict(id=ref('Id'),version=ref('Version'),kind=enum('profile','grant','catalogue','stock_document','stock_apply'),state=enum('requested','approved','executing','succeeded','rejected','unknown','needs_review'),resultType=nullable(enum('customer','user','product','sku','category','policy','stockDocument')),resultId=nullable(ref('Id')),nextAction=text(300,0)))
    s['PublicationView']=obj(dict(policyKey=text(80),version=ref('Version'),title=text(),contentText=text(10000),effectiveFrom=nullable(ref('Time')),evidenceType=ref('EvidenceType')))
    s['PublicationCreate']=obj(dict(policyKey=enum('shipping','returns','contact','about'),title=text(),contentText=text(10000),sourceRef=text(120),reason=ref('Reason')))
    for name in ['RegistrationAccepted','AccountSelf','ProfileView','PublicProduct','Availability','CatalogueView','StaffView','StockView','StockDocumentView','OperationView','PublicationView','IdentitySku','CategoryAdmin','CustomerWorkView']:
        s[name+'Response']=obj(dict(data=ref(name),meta=ref('Meta')))
    for name in ['CustomerWorkView','CategoryView','CategoryAdmin','PublicProduct','CatalogueView','StaffView','MatrixRow','StockView','MovementView','StockDocumentView','PublicationView']:
        s[name+'Page']=obj(dict(data=obj(dict(items=array(ref(name),50),nextCursor=nullable(text(2048)))),meta=ref('Meta')))
    s['PublicationViewPage']['properties']['data']['properties']['bindingVersion']=ref('Version')
    s['PublicationViewPage']['properties']['data']['required'].append('bindingVersion')
    return s

def operations():
    rows=[]
    def add(name,method,path,summary,actions,request,response,ucs,frs,acs,screens,models,mode='protected',concurrency=True,kind=None):
        rows.append(dict(id=f'API-{len(rows)+1:03}',operationId=name,method=method,path=path,summary=summary,actions=actions.split(','),request=request,response=response,uc=ucs.split(','),fr=frs.split(','),ac=acs.split(','),screens=screens.split(',') if screens else [],collections=models.split(','),mode=mode,concurrency=concurrency,kind=kind))
    add('registerCustomer','post','/auth/registrations','Đăng ký Customer mới: 202; email trùng: 409 với lỗi trường email (DEC-159)','auth.start','RegisterRequest','RegistrationAcceptedResponse','UC-001','FR-029','AC-001,AC-002,AC-003','SCR-008','users,customers,auditLogs,storeConfig','public',False)
    add('startSession','post','/auth/session','Đăng nhập và đặt cookie phiên8h','auth.start','LoginRequest','AccountSelfResponse','UC-002','FR-029','AC-004,AC-005,AC-006','SCR-009','users,sessions,auditLogs,storeConfig','public',False)
    add('endOwnSession','post','/auth/session/logout','Thu đúng phiên hiện tại, kể cả đã rỗng','auth.end_own_session','EmptyRequest',None,'UC-003','FR-029','AC-007,AC-008,AC-009','SCR-044','users,sessions,auditLogs','own-session-or-empty',False)
    add('getOwnAccount','get','/me/account','Thông tin phiên/account tối thiểu','account.inspect_scope',None,'AccountSelfResponse','UC-002,UC-025','FR-029,FR-030','AC-004,AC-118,AC-120','SCR-009,SCR-039,SCR-040','users,sessions')
    add('getOwnProfile','get','/me/profile','Profile/địa chỉ thuộc account','profile.read_scope',None,'ProfileViewResponse','UC-004','FR-005,FR-029','AC-010,AC-011,AC-012','SCR-010','customers')
    add('updateOwnProfile','patch','/me/profile','Cập nhật contact hiện hành, không sửa đơn cũ','profile.update_current','OwnProfilePatch','ProfileViewResponse','UC-004','FR-005,FR-029','AC-010,AC-011,AC-012','SCR-010','customers,operations,auditLogs,storeConfig',kind='profile')
    add('replaceOwnAddresses','put','/me/addresses','Thay danh sách địa chỉ, tối đa1default','profile.update_current','OwnAddressesReplace','ProfileViewResponse','UC-004','FR-005,FR-029','AC-010,AC-011,AC-012','SCR-010','customers,operations,auditLogs,storeConfig',kind='profile')
    add('listPublicCategories','get','/catalogue/categories','Danh mục đã công bố','catalogue.read_public',None,'CategoryViewPage','UC-005','FR-002','AC-013,AC-014,AC-015','SCR-001,SCR-002','categories','public')
    add('searchPublicProducts','get','/catalogue/products','Tìm/lọc/sắp xếp/phân trang catalogue','catalogue.read_public',None,'PublicProductPage','UC-005,UC-006','FR-002','AC-013,AC-014,AC-015,AC-016,AC-017,AC-018','SCR-001,SCR-002','categories,products,skus,inventory','public')
    add('getPublicProduct','get','/catalogue/products/{productId}','Chi tiết SKU/media/size guide đúng mẫu','catalogue.read_public,stock.query_public',None,'PublicProductResponse','UC-007','FR-002,FR-003','AC-019,AC-020,AC-021','SCR-003','products,skus,inventory','public')
    add('getPublicAvailability','get','/catalogue/skus/{skuId}/availability','Availability không rawQ/R/H/I, không giữ','stock.query_public',None,'AvailabilityResponse','UC-007','FR-003','AC-019,AC-020,AC-021','SCR-003','skus,products,inventory','public')
    add('getPublicPolicy','get','/catalogue/policies/{policyKey}','Nội dung publication hiện hành','catalogue.read_public',None,'PublicationViewResponse','UC-005','FR-031','AC-040,AC-041,AC-042','SCR-043','policies,storeConfig','public')
    ca='catalogue.propose_identity,catalogue.write_master'
    add('listWorkProducts','get','/ops/catalogue/products','IdentityDTO cho Kho; MasterDTO khi đủC',ca,None,'CatalogueViewPage','UC-014','FR-001','AC-061,AC-062,AC-063','SCR-038','products,skus')
    add('getWorkProduct','get','/ops/catalogue/products/{productId}','Chi tiết catalogue theo field scope',ca,None,'CatalogueViewResponse','UC-014','FR-001','AC-061,AC-062,AC-063','SCR-038','products,skus,categories')
    for name,method,path,title,req in [('createCategory','post','/ops/categories','Tạo danh mục draft','CategoryCreate'),('updateCategory','patch','/ops/categories/{categoryId}','Sửa/lifecycle danh mục, không cycle','CategoryPatch'),('createProduct','post','/ops/products','Tạo mẫu draft, chưa tự sinh SKU','ProductCreate'),('updateProduct','patch','/ops/products/{productId}','Sửa master đúng version','ProductPatch'),('publishProduct','post','/ops/products/{productId}/publish','Công bố khi đủ SKU/asset/guide/source','ReasonRequest')]:
        add(name,method,path,title,'catalogue.write_master',req,'OperationViewResponse','UC-014','FR-001','AC-061,AC-062,AC-063','SCR-038','categories,products,skus,operations,auditLogs,storeConfig',kind='catalogue')
    add('retireProduct','post','/ops/products/{productId}/retire','Ngừng bán mới, giữ nghĩa vụ/lịch sử','catalogue.archive','ReasonRequest','OperationViewResponse','UC-014','FR-001','AC-063','SCR-038','products,skus,operations,auditLogs,storeConfig',kind='catalogue')
    for name,method,path,title,req in [('createSku','post','/ops/products/{productId}/skus','Tạo tổ hợp thực bán, code unique bất biến','SkuCreate'),('updateSku','patch','/ops/skus/{skuId}','Sửa giá/state, không code hoặc stock','SkuPatch'),('replaceProductMedia','put','/ops/products/{productId}/media','Chọn asset có quyền từ registry, không upload','MediaReplace'),('replaceSizeGuide','put','/ops/products/{productId}/size-guide','Bảng đo đúng nguồn, đơn vịcm','GuideReplace')]:
        add(name,method,path,title,'catalogue.write_master',req,'OperationViewResponse','UC-014','FR-001','AC-061,AC-062,AC-063','SCR-038','products,skus,inventory,operations,auditLogs,storeConfig',kind='catalogue')
    add('proposeCatalogueIdentity','post','/ops/catalogue/proposals','Kho đề xuất định danh, không master/giá/tồn','catalogue.propose_identity','IdentityProposal','OperationViewResponse','UC-014','FR-001','AC-062','SCR-038','operations,auditLogs,storeConfig',kind='catalogue')
    for name,path,res in [('listStaff','/ops/staff','StaffViewPage'),('getStaff','/ops/staff/{userId}','StaffViewResponse')]:
        add(name,'get',path,'Đọc identity staff đúng quyền kỹ thuật','staff.manage_identity',None,res,'UC-025','FR-030','AC-118,AC-119,AC-120','SCR-039','users')
    add('createLockedStaff','post','/ops/staff','Tạo stafflocked/no credential/grant active','staff.manage_identity','StaffCreate','OperationViewResponse','UC-025','FR-030','AC-118,AC-119','SCR-039','users,operations,auditLogs,storeConfig',kind='grant')
    add('updateStaffState','patch','/ops/staff/{userId}','Đổi state/tăngauthVersion, khôngselflock','staff.manage_identity','StaffPatch','OperationViewResponse','UC-025','FR-030','AC-118,AC-119,AC-120','SCR-039','users,sessions,operations,auditLogs,storeConfig',kind='grant')
    add('readRoleMatrix','get','/ops/role-matrix','Ma trận canonical readonly, khôngbusinessgrant','role.manage_grant',None,'MatrixRowPage','UC-025','FR-030','AC-118,AC-119','SCR-040','users')
    add('replaceStaffGrants','put','/ops/staff/{userId}/grants','Diffquyền, scope bắt buộc, tăngauthVersion','role.manage_grant','GrantsReplace','OperationViewResponse','UC-025','FR-030','AC-118,AC-119,AC-120','SCR-040','users,sessions,operations,auditLogs,storeConfig',kind='grant')
    for name,path,res in [('listScopedStock','/ops/stock','StockViewPage'),('getScopedStock','/ops/stock/{skuId}','StockViewResponse'),('listStockMovements','/ops/stock/{skuId}/movements','MovementViewPage')]:
        add(name,'get',path,'Kho/ManagerQ/R/A/H/I; Salesassigned availability','stock.read_operational',None,res,'UC-007,UC-021','FR-003,FR-024,FR-025','AC-019,AC-100,AC-101,AC-102','SCR-025','skus,inventory,stockMovements')
    reads='purchase.read_receipts,return.read_scope,inventory.record_count,inventory.adjust_request,inventory.adjust_approve,inventory.adjust_apply'
    for name,path,res in [('listStockDocuments','/ops/stock-documents','StockDocumentViewPage'),('getStockDocument','/ops/stock-documents/{documentId}','StockDocumentViewResponse')]:
        add(name,'get',path,'Đọc phiếu đúngkind/scope, không unionmọiquyền',reads,None,res,'UC-018,UC-020,UC-021','FR-020,FR-023,FR-024,FR-025,FR-028','AC-088,AC-090,AC-097,AC-100,AC-103','SCR-026,SCR-028,SCR-029,SCR-030','stockDocuments,returnCases,inventory')
    for name,path,req,action,uc,fr,acs,screens in [('createReceiptDraft','receipts','ReceiptCreate','receipt.record_count','UC-020','FR-023,FR-025,FR-028','AC-097,AC-098,AC-099','SCR-026,SCR-027'),('createReturnReceiptDraft','return-receipts','ReturnReceiptCreate','return.inspect_goods,receipt.record_count','UC-018,UC-020','FR-020,FR-023,FR-025,FR-028','AC-088,AC-089,AC-090','SCR-028'),('createCountDraft','counts','CountCreate','inventory.record_count','UC-021','FR-024,FR-025','AC-100,AC-101,AC-102','SCR-029'),('requestStockAdjustment','adjustments','AdjustmentCreate','inventory.adjust_request','UC-021','FR-024,FR-025','AC-100,AC-101,AC-102','SCR-030')]:
        add(name,'post','/ops/stock-documents/'+path,'Lập phiếu core có nguồn, chưaapply',action,req,'OperationViewResponse',uc,fr,acs,screens,'stockDocuments,inventory,operations,auditLogs,storeConfig',kind='stock_document')
    for name,path,req,action,uc,fr,acs,screens,kind in [('recordPhysicalOrInventoryCount','record-count','RecordCount','receipt.record_count,inventory.record_count','UC-020,UC-021','FR-023,FR-024,FR-025,FR-028','AC-097,AC-098,AC-100,AC-102','SCR-027,SCR-029','stock_document'),('acceptReceipt','accept-receipt','ReceiptAccept','receipt.accept_qualified','UC-018,UC-020','FR-020,FR-023,FR-025,FR-028','AC-088,AC-090,AC-097,AC-098,AC-099','SCR-027,SCR-028','stock_apply'),('qualifyHeldGoods','qualify-held','QualifyHeld','receipt.accept_qualified','UC-018,UC-020','FR-020,FR-023,FR-025','AC-088,AC-090,AC-097','SCR-027,SCR-028','stock_apply'),('submitInventoryCount','submit-count','ReasonRequest','inventory.record_count','UC-021','FR-024,FR-025','AC-100,AC-101,AC-102','SCR-029','stock_document'),('approveStockAdjustment','approve-adjustment','ReasonRequest','inventory.adjust_approve','UC-021','FR-024,FR-025','AC-103,AC-104,AC-105','SCR-030','stock_document'),('applyStockAdjustment','apply-adjustment','ReasonRequest','inventory.adjust_apply','UC-021','FR-024,FR-025','AC-103,AC-104,AC-105','SCR-030','stock_apply')]:
        add(name,'post','/ops/stock-documents/{documentId}/'+path,'Action riêng theo nguồn/mốc/authority',action,req,'OperationViewResponse',uc,fr,acs,screens,'stockDocuments,inventory,stockMovements,operations,auditLogs,storeConfig',kind=kind)
    add('readFoundationOperation','get','/ops/operations/{operationId}','Tra cùng operationfoundation, reauthorize actiongốc','profile.read_scope,catalogue.propose_identity,catalogue.write_master,staff.manage_identity,role.manage_grant,receipt.record_count,receipt.accept_qualified,inventory.record_count,inventory.adjust_request,inventory.adjust_approve,inventory.adjust_apply',None,'OperationViewResponse','UC-004,UC-014,UC-020,UC-021,UC-025','FR-001,FR-005,FR-023,FR-024,FR-025,FR-029,FR-030','AC-012,AC-063,AC-099,AC-102,AC-105,AC-120','SCR-010,SCR-027,SCR-029,SCR-030,SCR-038,SCR-039,SCR-040','operations,users')
    add('listPolicyPublications','get','/ops/policies/publications','Đọc các bản publication theo quyền','policy.edit_publication',None,'PublicationViewPage','UC-014','FR-001,FR-031','AC-061,AC-062,AC-063','SCR-038','policies,storeConfig')
    add('publishPolicyText','post','/ops/policies/publications','Appendbản nội dung công bố, không tự rulewindow/phí','policy.edit_publication','PublicationCreate','OperationViewResponse','UC-014','FR-001,FR-031','AC-061,AC-062,AC-063','SCR-038','policies,operations,auditLogs,storeConfig',kind='catalogue')
    for name,path,res in [('listWorkCategories','/ops/categories','CategoryAdminPage'),('getWorkCategory','/ops/categories/{categoryId}','CategoryAdminResponse')]:
        add(name,'get',path,'Danh mục draft/ETag theo scope catalogue',ca,None,res,'UC-014','FR-001','AC-061,AC-062,AC-063','SCR-038','categories')
    for name,method,path,req,res,action in [('listAssignedCustomers','get','/ops/customers',None,'CustomerWorkViewPage','profile.read_scope'),('getAssignedCustomer','get','/ops/customers/{customerId}',None,'CustomerWorkViewResponse','profile.read_scope'),('createUnverifiedCustomer','post','/ops/customers','CustomerCreate','OperationViewResponse','profile.update_current,request.update_assigned'),('updateAssignedCustomer','patch','/ops/customers/{customerId}','ProfilePatch','CustomerWorkViewResponse','profile.update_current')]:
        add(name,method,path,'Customer contact chỉ phần việc đang assigned; không link account',action,req,res,'UC-015','FR-005','AC-067,AC-068,AC-069','','customers,purchaseRequests,operations,auditLogs,storeConfig',kind='profile' if method!='get' else None)
    return rows

def spec():
    sc=schemas();ops=operations();result={'openapi':'3.1.1','info':{'title':'MODEVA core foundation API','version':'0.1.0-P06-05','description':'MÔ PHỎNG / design contract only. No running API, auth or MongoDB. Foundation scope only; transactional commerce endpoints remain P06-06.'},'servers':[{'url':'/api/v1','description':'Relative design base, no deployment URL'}],'security':[{'sessionCookie':[]}],'paths':{},'components':{'securitySchemes':{'sessionCookie':{'type':'apiKey','in':'cookie','name':'__Host-modeva_session','description':'iron-session envelope + mandatory server sessions/users checks; localhost-only name modeva_session_dev.'}},'schemas':sc,'parameters':{},'responses':{}},'x-evidence-type':'simulated','x-part':'P06-05','x-implementation':'Not Started','x-product-test':'Not Run'}
    parameters=result['components']['parameters']
    for name,location,required,schema in [('Idempotency-Key','header',True,{**text(100,8),'pattern':'^[A-Za-z0-9_-]+$'}),('If-Match','header',True,dict(type='string',pattern='^"v[1-9][0-9]*"$')),('Origin','header',True,dict(type='string',format='uri')),('X-Modeva-Intent','header',True,enum('web')),('limit','query',False,dict(type='integer',minimum=1,maximum=50,default=20)),('cursor','query',False,text(2048))]:parameters[name]={'name':name,'in':location,'required':required,'schema':schema,'description':'SIM-FND-1; server validation and scope are mandatory.'}
    statuses={400:'BAD_REQUEST',401:'UNAUTHENTICATED',403:'FORBIDDEN / ORIGIN_REJECTED',404:'NOT_FOUND (also object outside scope)',409:'IDEMPOTENCY_CONFLICT / STATE_CONFLICT',412:'PRECONDITION_FAILED',413:'PAYLOAD_TOO_LARGE',415:'UNSUPPORTED_MEDIA_TYPE',422:'VALIDATION_FAILED / COVERAGE_REQUIRED',428:'PRECONDITION_REQUIRED',429:'RATE_LIMITED',500:'INTERNAL_ERROR',503:'UNAVAILABLE'}
    for status,label in statuses.items():
        result['components']['responses']['E'+str(status)]={'description':label,'headers':{'Cache-Control':{'schema':enum('no-store')},**({'Retry-After':{'schema':dict(type='integer',minimum=1)}} if status==429 else {})},'content':{'application/json':{'schema':ref('Error')}}}
    for o in ops:
        pathparams=[{'name':n,'in':'path','required':True,'schema':ref('Key') if n in ['policyKey'] else ref('Id')} for n in __import__('re').findall(r'\{([^}]+)\}',o['path'])]
        params=pathparams[:];write=o['method']!='get'
        if write:params += [{'$ref':'#/components/parameters/'+p} for p in ['Origin','X-Modeva-Intent']]
        if write and o['mode']=='protected':params.append({'$ref':'#/components/parameters/Idempotency-Key'})
        if write and o['concurrency'] and (pathparams or o['path'] in ['/me/profile','/me/addresses','/ops/policies/publications']):params.append({'$ref':'#/components/parameters/If-Match'})
        if o['response'] and o['response'].endswith('Page'):params += [{'$ref':'#/components/parameters/'+p} for p in ['limit','cursor']]
        if o['operationId']=='searchPublicProducts':
            for n,sch in [('q',text(80)),('categoryId',ref('Id')),('sizeCode',text(20)),('colorCode',text(20)),('minPriceVnd',ref('MoneyVnd')),('maxPriceVnd',ref('MoneyVnd')),('sort',enum('name_asc','price_asc','price_desc','newest'))]:params.append(dict(name=n,location='query',schema=sch,required=False))
            for p in params:
                if 'location' in p:p['in']=p.pop('location')
        if o['operationId']=='listStockDocuments':params.append(dict(name='kind',**{'in':'query'},required=True,schema=enum('receipt','return_receipt','count','adjustment')))
        success='204' if o['response'] is None else '202' if o['operationId']=='registerCustomer' else '201' if write and '/{' not in o['path'] and o['kind'] else '200'
        responses={str(s):{'$ref':'#/components/responses/E'+str(s)} for s in ([400,403,404,413,415,422,429,500,503] if o['mode']=='public' else [400,401,403,404,409,412,413,415,422,428,429,500,503])}
        if o['operationId']=='startSession':responses['401']={'$ref':'#/components/responses/E401'}
        if o['operationId']=='registerCustomer':responses['409']={'description':'EMAIL_ALREADY_REGISTERED; fields[].field=loginEmail, code=DUPLICATE; no account/session identifier or credential replacement. Owner-approved duplicate disclosure, DEC-159.','content':{'application/json':{'schema':ref('Error')}}}
        headers={'Cache-Control':{'schema':enum('no-store')},'X-Request-Id':{'schema':text(100)}}
        if not o['response'] or not o['response'].endswith('Page'):headers['ETag']={'schema':text(40),'description':'Present only for a returned versioned resource, not login/public registration/logout.'}
        responses[success]={'description':'Design outcome only. No live endpoint.','headers':headers,**({'content':{'application/json':{'schema':ref(o['response'])}}} if o['response'] else {})}
        if write and o['mode']=='protected':responses['202']={'description':'Operation persisted or outcome unknown; poll same operation with current authorization. Not business success.','headers':headers,'content':{'application/json':{'schema':ref('OperationViewResponse')}}}
        if o['operationId']=='startSession':responses[success]['headers']['Set-Cookie']={'schema':text(4096),'description':'Cookie envelope generated by iron-session; never JSON/sessionRef/rawtoken in logs.'}
        operation={'operationId':o['operationId'],'summary':o['summary'],'description':'SIM-FND-1. Reject unknown fields/query, enforce server action/object/field scope; controls in API_DESIGN_GUIDE.md. No client role/authority override.','tags':['Auth' if o['path'].startswith('/auth') else 'Own account' if o['path'].startswith('/me') else 'Public catalogue' if o['path'].startswith('/catalogue') else 'Operations'],'parameters':params,'responses':responses,'x-api-id':o['id'],'x-capabilities':o['actions'],'x-access-mode':o['mode'],'x-trace':{k:o[k] for k in ['uc','fr','ac','screens']},'x-mongo-collections':o['collections'],'x-design-status':'Draft-Simulated','x-operation-kind':o['kind']}
        operation['x-authorization']={'policy':'SIM-FND-05','mode':'server action AND object AND field AND assignment AND current version; C requires authority','clientRoleTrusted':False,'emptyScope':'deny'}
        if o['operationId']=='createUnverifiedCustomer':operation['x-authorization']['allOf']=['profile.update_current','request.update_assigned']
        operation['x-idempotency']={'required':write and o['mode']=='protected','registryKind':o['kind'],'replayAfterCurrentAuthorization':True,'sameKeyDifferentInput':'409'}
        if not o['screens']:operation['x-ui-allocation']='Technical helper for assigned customer context; no dedicated Screen/action allocation claimed.'
        if o['operationId'] in ['listStockDocuments','getStockDocument','recordPhysicalOrInventoryCount','acceptReceipt','qualifyHeldGoods']:
            readmode=o['method']=='get'
            operation['x-kind-guards']=({'receipt':{'allOf':['purchase.read_receipts']},'return_receipt':{'allOf':['purchase.read_receipts','return.read_scope']},'count':{'allOf':['inventory.record_count']},'adjustment':{'anyOf':['inventory.adjust_request','inventory.adjust_approve','inventory.adjust_apply']}} if readmode else {'receipt':{'allOf':['receipt.accept_qualified' if o['operationId']!='recordPhysicalOrInventoryCount' else 'receipt.record_count']},'return_receipt':{'allOf':['receipt.accept_qualified' if o['operationId']!='recordPhysicalOrInventoryCount' else 'receipt.record_count','return.inspect_goods']},**({'count':{'allOf':['inventory.record_count']}} if o['operationId']=='recordPhysicalOrInventoryCount' else {})})
        if o['mode']!='protected':operation['security']=[]
        if o['request']:operation['requestBody']={'required':True,'content':{'application/json':{'schema':ref(o['request'])}}}
        if o['path'].startswith('/ops/stock-documents'):
            operation['description']+=' Per-kind server guard: receipt requires receipt/purchase action; return_receipt additionally return.inspect_goods and matching case scope; count inventory.record_count; adjustment assigned request/approve/apply action. Alternatives are NOT a union granting every document kind.'
        if o['operationId']=='listStockMovements':operation['description']+=' Sales availability grant does not expose ledger: Sales ledger read403; Warehouse/Manager scoped projection only.'
        if o['operationId']=='readFoundationOperation':operation['description']+=' Resolve only profile/grant/catalogue/stock_document/stock_apply; same actor or explicit assigned purpose AND reauthorize original action. Other kinds404. No inputSnapshot/PII/secret.'
        result['paths'].setdefault(o['path'],{})[o['method']]=operation
    return result,ops

def decision_outputs():
    m=read(API+'/foundation-decisions.json');assert len(m['decisions'])==10 and m['evidence_type']=='Simulated'
    rows=['# MODEVA — Quyết định foundation cho API core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-160 |','| Phần / phiên bản | P06-05 / SIM-FND-1 |','| Trạng thái | Quyết định thiết kế mô phỏng dùng cho contract, không khách hàng phê duyệt hoặc hệ thống đã chạy |','',
          'Chốt ranh giới foundation để sớm dựng web. Giữ Next.js/Node.js/MongoDB,24 collections/368fields/6role; chỉ thêm2kind registry `profile` và `stock_document` để không lạm dụngkindđơn/tiền. Không tự chuyển P06-06/gate/P09. [Nguồn chi tiết](api/foundation-decisions.json).','',
          '## Các quyết định áp dụng','']
    for d in m['decisions']:rows += ['### '+d['id']+' — '+d['title'],'',d['decision'].replace('\u200b',''),'','Storage: '+d['storage']+'. FR: '+', '.join(d['requirements'])+'. Liên quan: '+', '.join(d['questions'])+'.','']
    rows+=['## Nguồn kỹ thuật đã đối chiếu','',
           'Nguồn dưới kiểm ngày2026-12-21. Lựa chọn thư viện là hướng thiết kế, chưa cài app hoặc xác minh deploy/binary/runtime. Khóa phiên bản và kiểm tương thích tại P09. Không tự viết cơ chế mật mã.','']
    rows += ['- ['+x['title']+']('+x['url']+')' for x in m['sources']]
    rows+=['','Các OQ chỉ được làm rõ phần foundation bằng quyết định mô phỏng có version. Không đóng toàn bộ24OQ, không đổi priority/release, không giả merchant/carrier/identity provider thật. NFR010/011 và luật đơn/tiền/promo/report cònP06-06/decisionpack tương ứng. GateP08 đã review vẫn Blocked và cần review lại sau khi đủ inputs.','']
    return {ROOT/'docs/06-system-design/FOUNDATION_DECISIONS.md':'\n'.join(rows).encode('utf-8')}

def present_outputs(out):
    # Keep stable IDs/URLs/code, but match the user-selected phase-free presentation.
    import re
    result={}
    for path,content in out.items():
        if path.suffix=='.md':
            parts=re.split(r'(https?://[^\s)]+|\]\([^)]*\)|`[^`]*`)',content.decode('utf-8'))
            for i in range(0,len(parts),2):
                parts[i]=re.sub(r'\bP(\d{2})[-_](\d{2})\b',r'bước \1.\2',parts[i])
                parts[i]=re.sub(r'\bP(\d{2})\b',r'bước \1',parts[i])
            content=''.join(parts).encode('utf-8')
        result[path]=content
    return result

def outputs():
    doc,ops=spec()
    from commerce_api_pipeline import extend
    doc,ops=extend(doc,ops)
    out=decision_outputs();out[ROOT/API/'openapi.yaml']=yaml.safe_dump(doc,allow_unicode=True,sort_keys=False,width=110).encode('utf-8')
    out[ROOT/API/'api-register.json']=(json.dumps(dict(part='P06-05/P06-06',evidence_type='Simulated',implementation='Not Started',product_test='Not Run',operations=ops),ensure_ascii=False,indent=2)+'\n').encode('utf-8')
    stories=read('docs/04-requirements-specification/web-core-stories.json')['stories'];byac={a['id']:s for s in stories for a in s['criteria']};ux={s['id']:s for s in read('docs/07-ui-ux-design/ux-model.json')['screens']};trace=[]
    for o in ops:
        for fid in o['fr']:
            for uid in o['uc']:
                for aid in o['ac']:
                    st=byac[aid]
                    if fid in st['fr'] and uid in st['uc']:
                        trace.append(dict(api=o['id'],operationId=o['operationId'],fr=fid,uc=uid,us=st['id'],ac=aid,screens=[sid for sid in o['screens'] if fid in ux[sid]['fr'] and uid in ux[sid]['uc']],status='Contract-Draft-Simulated',implementation='Not Started',product_test='Not Run'))
    out[ROOT/API/'api-trace.json']=(json.dumps(dict(part='P06-05/P06-06',evidence_type='Simulated',links=trace),ensure_ascii=False,indent=2)+'\n').encode('utf-8')
    rows=['# MODEVA — API core trace','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-162 |','| Phần / trạng thái | P06-05/P06-06 / Contract-Draft-Simulated, chưa implementation |','',
          '[OpenAPI](api/openapi.yaml) · [Foundation guide](API_DESIGN_GUIDE.md) · [Commerce guide](TRANSACTION_API_GUIDE.md) · [Exact path links](api/api-trace.json) · [Decisions](COMMERCE_DECISIONS.md)','',f'{len(ops)} operations /{len(trace)} exact API–FR–UC–US–AC links. Một link là hỗ trợ contract trong criterion được nêu, không nghiệm thu toàn bộ AC hoặc mọi FR của story. Auxiliary list/create/update routes cùng story dùng schema/field/action khác nhau, không tính thành story mới. API ID ổn định; API001…055 foundation giữ nguyên, API056 trở đi giao dịch core. Không lấy endpoint count làm completeness.','']
    rows+=md_table(['API / operation','HTTP / path','Capability','FR / UC / screen'],[[o['id']+' / '+o['operationId'],o['method'].upper()+' '+o['path'],', '.join(o['actions']),', '.join(o['fr'])+'; '+', '.join(o['uc'])+'; '+', '.join(o['screens'])] for o in ops])
    rows+=['','Xem hai guide để biết per-kind/per-field guards: không hợp quyền mọi hành động; returnreceipt có AND return.inspect_goods, lookupoperation kiểm lại action gốc; adapter không là human role. Có contract core cho đơn/tiền/return eligibility/report; không supplier/POCRUD, full exchange, wishlist/review/export/stacking ngoài core. Không bịa TC hoặc product result.','']
    out[ROOT/'docs/06-system-design/API_TRACEABILITY.md']='\n'.join(rows).encode('utf-8')
    return present_outputs(out)

def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--write-decisions',action='store_true');a=p.parse_args()
    out=decision_outputs() if a.write_decisions else outputs()
    out=present_outputs(out)
    for path,b in out.items():
        if a.check:assert path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==b,'Stale foundation artifact '+str(path)
        else:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(b)
    print(f'Passed{len(out)} foundation design views; no application/database or API execution.')
if __name__=='__main__':main()
