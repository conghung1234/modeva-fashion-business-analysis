"""P06-06 declarative commerce contracts and design review. Not application implementation."""
import argparse,json,sys
from pathlib import Path
import foundation_api_pipeline as f
ROOT=f.ROOT;API=f.API
ref,text,obj,array,enum,nullable=f.ref,f.text,f.obj,f.array,f.enum,f.nullable

def decision_outputs():
    m=f.read(API+'/commerce-decisions.json');assert m['part']=='P06-06' and len(m['decisions'])==12 and m['product_test']=='Not Run'
    lines=['# MODEVA — Quyết định giao dịch cho web core','','| Thuộc tính | Giá trị |','|---|---|','| Document ID | DOC-SPEC-163 |','| Phần / phiên bản | P06-06 / SIM-COM-1 |','| Trạng thái | Quyết định thiết kế MÔ PHỎNG cho contract; không khách hàng phê duyệt hoặc kết quả sản phẩm |','',
           'Bổ sung [SIM-FND-1](FOUNDATION_DECISIONS.md), giữ Next.js/Node.js/MongoDB,6role/8orderstates/24collections. Source [commerce-decisions.json](api/commerce-decisions.json) giữ tham số để review/gate; không dựng app hoặc thực hiện giao dịch.','']
    for d in m['decisions']:lines += ['## '+d['id']+' — '+d['title'],'',d['decision'],'','FR: '+', '.join(d['requirements'])+'. OQ liên quan: '+', '.join(d['questions'])+'. Storage: '+d['storage']+'.','']
    lines+=['## Conditional authorities cho contract','',
            'Eligibility dưới đây không là grant active có sẵn. Staff vẫn cần action/scope/purpose/evidence trong grants; GuestC chỉ điều kiện context/consent tương ứng, không user/grant giả. Admin business C mặc định trống. Hợp với SIM-FND-1, không mở rộng ma trận canonical.','']
    lines += ['- '+role+': '+(', '.join(codes) or 'không cấp mặc định')+'.' for role,codes in m['conditional_authorities'].items()]
    lines+=['## Cách áp dụng với hồ sơ cũ','',
            'Đây là overlay quyết định cho contract demo, không sửa lịch sử Proposed/conditional của P04/P05/P06-01…04. T05/T09/T10/T11/T12 nay có guard cụ thể trong SIM-COM-04; vẫn đúng12cạnh nguồn, không thêmstate. Không tự gọi đã qua gateP08.','',
            'SIM-COM-10 chọn recognition tại Delivered có nguồn cho phiên bản demo mới. REP-S1/S2 của P05-04 có recognition events riêng để minh họa công thức/as-of, giữ nguyên như fixture định nghĩa lịch sử; không lấy timestamp của fixture đó làm sự kiện Delivered thật hoặc trộn hai definition versions. Cùng công thức nhưng khác phiên bản/mốc phải ghi nhãn, không hồi tính snapshot.','',
            'Targets NFR010/011 ở SIM-COM-12 là lựa chọn kiểm cho demo, có lý do giới hạn dataset/tài nguyên; không là SLA hoặc số đã đo. Chạy load/restore/SimulatedUAT chỉ sau implementation.24OQ vẫn chưa tự Closed: quyết định nội bộ mô phỏng là đầu vào gate mới, không xác nhận dữ liệu/merchant/provider thật. Các vấn đề scope/full/adoption/cost thật vẫn theo log.','',
            'Nguồn kỹ thuật cho backup (đã đọc2026-12-21):','']
    lines += ['- ['+s['title']+']('+s['url']+')' for s in m['sources']]
    lines+=['','Trong demo quiesce writes cho backup/restore đơn giản; full replica-set oplog/replay là lựa chọn khi cần giữ writes và phải tôn trọng giới hạn công cụ. Không chạy backup hoặc giả file đã restore ở phần thiết kế.','']
    return {ROOT/'docs/06-system-design/COMMERCE_DECISIONS.md':'\n'.join(lines).encode('utf-8')}

def schemas():
    s={};s['UnsignedCount']=dict(type='string',pattern='^(0|[1-9][0-9]{0,18})$')
    s['BuyQty']=dict(type='integer',minimum=1,maximum=99)
    s['SignedMoneyVnd']=dict(type='string',pattern='^(0|[1-9][0-9]{0,11}|-[1-9][0-9]{0,11})$')
    s['CartLineInput']=obj(dict(skuId=ref('Id'),qty=ref('BuyQty')))
    s['CartReplace']=obj(dict(lines=array(ref('CartLineInput'),20)))
    s['CartCoupon']=obj(dict(couponCode=nullable({**text(40,3),'pattern':'^[A-Z0-9_-]+$'})))
    s['CartView']=obj(dict(id=ref('Id'),version=ref('Version'),state=enum('active','closed'),lines=array(ref('CartLineInput'),20),requestedCouponCode=nullable(text(40)),reservationCreated=enum('none')))
    s['CheckoutAddress']=obj(dict(recipient=ref('ContactInput'),addressText=text(300)))
    s['QuoteRequest']=obj(dict(fulfillmentMode=enum('delivery','pickup'),address=nullable(ref('CheckoutAddress')),method=enum('online_mock','cod','cash')))
    s['PriceLine']=obj(dict(lineId=ref('Key'),skuId=ref('Id'),skuCode=text(40),productName=text(),sizeCode=text(20),colorCode=text(20),qty=ref('BuyQty'),unitPriceVnd=ref('MoneyVnd'),productDiscountVnd=ref('MoneyVnd'),couponDiscountVnd=ref('MoneyVnd'),lineNetVnd=ref('MoneyVnd')))
    s['PriceSnapshot']=obj(dict(itemGrossVnd=ref('MoneyVnd'),productDiscountVnd=ref('MoneyVnd'),couponDiscountVnd=ref('MoneyVnd'),shippingVnd=ref('MoneyVnd'),totalVnd=ref('MoneyVnd'),pricingPolicyVersion=text(80)))
    s['QuoteView']=obj(dict(id=ref('Id'),contextType=enum('cart','request','order','pos'),contextId=ref('Id'),contextVersion=ref('Version'),validUntil=ref('Time'),lines=array(ref('PriceLine'),20,1),pricing=ref('PriceSnapshot'),fulfillmentMode=enum('delivery','pickup'),address=nullable(ref('CheckoutAddress')),method=enum('online_mock','cod','cash'),couponOutcome=enum('none','eligible','rejected','identity_required','incompatible'),stockHeld=enum('none'),quotaHeld=enum('none')))
    s['StaffQuoteRequest']=obj(dict(lines=array(ref('CartLineInput'),20,1),couponCode=nullable(text(40)),fulfillment=ref('QuoteRequest'),reason=ref('Reason')))
    s['CheckoutRequest']=obj(dict(quoteId=ref('Id'),consent=dict(type='boolean',const=True)))
    s['OrderState']=enum('Pending','Confirmed','Processing','Shipping','Delivered','Completed','Cancelled','Returned')
    s['TimelineEvent']=obj(dict(eventType=text(80),occurredAt=nullable(ref('Time')),recordedAt=ref('Time'),sourceKnown=dict(type='boolean'),label=text(300)))
    s['OrderOwnView']=obj(dict(view=enum('own'),id=ref('Id'),version=ref('Version'),orderCode=text(80),state=ref('OrderState'),currentRevision=ref('Version'),lines=array(ref('PriceLine'),20,1),pricing=ref('PriceSnapshot'),address=nullable(ref('CheckoutAddress')),paymentSummary=enum('not_confirmed','confirmed','unknown','refund_pending','partially_refunded','refunded'),fulfillmentSummary=text(120),timeline=array(ref('TimelineEvent'),100),pendingWork=array(text(200),30)))
    s['PackLine']=obj(dict(lineId=ref('Key'),skuId=ref('Id'),skuCode=text(40),sizeCode=text(20),colorCode=text(20),qty=ref('BuyQty')))
    s['OrderPackingView']=obj(dict(view=enum('fulfillment'),id=ref('Id'),version=ref('Version'),orderCode=text(80),state=ref('OrderState'),orderRevision=ref('Version'),lines=array(ref('PackLine'),20,1),deliveryLabelRef=nullable(text(120)),handoffState=enum('before_handoff','may_have_left','after_handoff','unknown'),pendingWork=array(text(200),30)))
    s['OrderWorkView']=obj(dict(view=enum('work'),order=ref('OrderOwnView'),assignedTo=nullable(ref('Id')),creatorId=nullable(ref('Id')),nextAction=text(300),stagePolicyVersion=text(80)))
    s['CommerceOrderView']={'oneOf':[ref('OrderOwnView'),ref('OrderPackingView'),ref('OrderWorkView')],'discriminator':{'propertyName':'view'}}
    s['CommerceOperationView']=obj(dict(id=ref('Id'),version=ref('Version'),kind=enum('cart','checkout','purchase_request','edit_order','handoff','cancel_order','capture','return_request','refund','promotion','reconcile','delivery_dispute'),state=enum('requested','approved','executing','succeeded','rejected','unknown','needs_review'),resultType=nullable(enum('cart','quote','request','order','payment','returnCase','refund','promotion','dispute')),resultId=nullable(ref('Id')),nextAction=text(300,0)))
    s['MockPaymentRequest']=obj(dict(scenarioKey=enum('SIM-PAY-SUCCESS','SIM-PAY-FAIL','SIM-PAY-UNKNOWN','SIM-PAY-LATE')))
    s['PaymentOwnView']=obj(dict(id=ref('Id'),version=ref('Version'),orderId=ref('Id'),method=enum('online_mock','cash','cod'),requestedVnd=ref('MoneyVnd'),status=enum('pending','confirmed','failed','unknown','reconciliation_required'),capturedVnd=nullable(ref('MoneyVnd')),refundedVnd=nullable(ref('MoneyVnd')),refundPending=dict(type='boolean'),nextAction=text(300)))
    s['CancelRequest']=obj(dict(reason=ref('Reason')))
    s['ReturnRequest']=obj(dict(lines=array(obj(dict(orderLineId=ref('Key'),qty=ref('BuyQty'))),20,1),reason=enum('change_of_mind','damaged','wrong_item','undelivered'),note=ref('Reason'),requestedResolution=enum('return_refund','replacement_proposed','undecided')))
    s['ReturnChoice']=obj(dict(requestedResolution=enum('return_refund','replacement_proposed','undecided'),consent=dict(type='boolean',const=True)))
    s['ReturnOwnView']=obj(dict(view=enum('own'),id=ref('Id'),version=ref('Version'),orderId=ref('Id'),state=enum('requested','under_review','accepted','rejected','received','closed'),eligibility=enum('pending','eligible','ineligible','unknown'),requestedResolution=enum('return_refund','replacement_proposed','undecided'),lines=array(obj(dict(orderLineId=ref('Key'),skuId=ref('Id'),requestedQty=ref('BuyQty'),receivedQty=nullable(ref('Qty')),disposition=enum('pending','saleable','quarantine','rejected'))),20),refundStatus=enum('not_requested','requested','under_review','pending','confirmed','unknown','not_applicable'),publicReason=text(500,0)))
    s['ReturnPhysicalView']=obj(dict(view=enum('physical'),id=ref('Id'),version=ref('Version'),orderId=ref('Id'),state=text(80),lines=array(obj(dict(lineId=ref('Key'),skuId=ref('Id'),requestedQty=ref('BuyQty'),receivedQty=nullable(ref('Qty')),disposition=enum('pending','saleable','quarantine','rejected'))),20),physicalReceiptRefs=array(ref('Id'),30)))
    s['ReturnAssessmentView']=obj(dict(view=enum('assessment'),case=ref('ReturnOwnView'),policyVersion=text(80),orderRevision=ref('Version'),sourceCoverage=enum('known','incomplete','unknown'),evidenceRefs=array(text(120),30),inspectionRefs=array(ref('Id'),30),missing=array(text(200),20)))
    s['CommerceReturnView']={'oneOf':[ref('ReturnOwnView'),ref('ReturnPhysicalView'),ref('ReturnAssessmentView')],'discriminator':{'propertyName':'view'}}
    s['RefundRequest']=obj(dict(paymentId=ref('Id'),amountVnd=ref('MoneyVnd'),reason=ref('Reason')))
    s['RefundProposal']=obj(dict(sourceRequestOperationId=ref('Id'),paymentId=ref('Id'),returnCaseId=nullable(ref('Id')),amountVnd=ref('MoneyVnd'),reason=ref('Reason')))
    s['RefundStaffView']=obj(dict(id=ref('Id'),version=ref('Version'),paymentId=ref('Id'),amountVnd=ref('MoneyVnd'),captureConfirmedVnd=nullable(ref('MoneyVnd')),refundConfirmedVnd=nullable(ref('MoneyVnd')),refundPendingVnd=nullable(ref('MoneyVnd')),remainingVnd=nullable(ref('MoneyVnd')),coverage=enum('known','incomplete','unknown'),decision=enum('pending','approved','rejected'),makerUserId=ref('Id'),approverUserId=nullable(ref('Id')),independence=enum('verified','not_verified','unknown'),sourceState=enum('not_sent','pending','confirmed','failed','unknown'),internalState=enum('requested','reserved','posted','posting_unknown','released','rejected'),budgetBucket=enum('none','pending','confirmed'),economicIntentRef=nullable(ref('Id'))))
    s['RefundDecisionRequest']=obj(dict(decision=enum('approved','rejected'),reason=ref('Reason')))
    s['StaffRefundRequestView']=obj(dict(id=ref('Id'),version=ref('Version'),orderId=ref('Id'),returnCaseId=nullable(ref('Id')),paymentId=ref('Id'),amountVnd=ref('MoneyVnd'),reason=ref('Reason'),state=enum('requested','approved','executing','succeeded','rejected','unknown','needs_review'),recordedAt=ref('Time')))
    s['ReconciliationLine']=obj(dict(sourceEventId=ref('Id'),economicRef=text(120),kind=enum('capture','refund','cod_collected','cod_settled','fee'),grossVnd=nullable(ref('MoneyVnd')),feeVnd=nullable(ref('MoneyVnd')),netVnd=nullable(ref('SignedMoneyVnd')),sourceState=enum('confirmed','failed','unknown'),postingState=enum('pending','posted','posting_unknown','reconciliation_required'),occurredAt=nullable(ref('Time')),recordedAt=ref('Time')))
    s['MoneyReconciliationView']=obj(dict(id=ref('Id'),version=ref('Version'),paymentId=ref('Id'),orderId=ref('Id'),asOf=ref('Time'),coverage=enum('known','incomplete','unknown'),lines=array(ref('ReconciliationLine'),50),nextCursor=nullable(text(2048)),missing=array(text(200),20)))
    s['DisputeRequest']=obj(dict(claim=ref('Reason'),evidenceRefs=array(text(120),10)))
    s['DisputeView']=obj(dict(id=ref('Id'),version=ref('Version'),orderId=ref('Id'),claim=text(500),carrierClaim=nullable(text(500)),state=enum('requested','executing','needs_review','succeeded','unknown'),publicConclusion=nullable(text(500)),occurredAt=nullable(ref('Time')),recordedAt=ref('Time')))
    s['InvestigationRequest']=obj(dict(finding=ref('Reason'),evidenceRefs=array(text(120),10,1)))
    s['ConclusionRequest']=obj(dict(conclusion=ref('Reason'),evidenceRefs=array(text(120),10,1)))
    s['WorkItem']=obj(dict(id=ref('Id'),kind=enum('request','order','stock','return','refund','dispute'),referenceId=ref('Id'),creatorId=nullable(ref('Id')),assignedTo=nullable(ref('Id')),missing=array(text(200),20),nextAction=text(300)))
    s['RequestCreate']=obj(dict(channel=enum('pos','social_manual'),contact=nullable(ref('ContactInput')),lines=array(ref('CartLineInput'),20),need=ref('Reason'),sourceRef=text(120)))
    s['RequestPatch']=obj(dict(contact=nullable(ref('ContactInput')),lines=array(ref('CartLineInput'),20),outcome=enum('pending','not_converted'),outcomeReason=ref('Reason')))
    s['RequestView']=obj(dict(id=ref('Id'),version=ref('Version'),channel=enum('web','pos','social_manual'),contact=nullable(ref('ContactView')),lines=array(ref('CartLineInput'),20),outcome=enum('pending','converted','not_converted','unknown'),outcomeReason=text(500,0),assignedTo=nullable(ref('Id')),creatorId=nullable(ref('Id')),orderId=nullable(ref('Id'))))
    s['HandoffWorkRequest']=obj(dict(receiverUserId=ref('Id'),nextAction=ref('Reason'),reason=ref('Reason')))
    s['StaffOrderCreate']=obj(dict(quoteId=ref('Id'),consent=dict(type='boolean',const=True),customerConsentRef=text(120)))
    s['RoutineAmend']=obj(dict(kind=enum('routine_note'),note=ref('Reason'),reason=ref('Reason')))
    s['SensitiveAmend']=obj(dict(kind=enum('commercial'),quoteId=ref('Id'),customerConsentRef=text(120),reason=ref('Reason')))
    s['AmendRequest']={'oneOf':[ref('RoutineAmend'),ref('SensitiveAmend')],'discriminator':{'propertyName':'kind'}}
    s['PackRequest']=obj(dict(lines=array(obj(dict(lineId=ref('Key'),skuId=ref('Id'),qty=ref('BuyQty'))),20,1),evidenceRef=text(120),occurredAt=nullable(ref('Time')),reason=ref('Reason')))
    s['PhysicalHandoff']=obj(dict(handoffEvidenceRef=text(120),occurredAt=ref('Time'),reason=ref('Reason')))
    s['CancellationAssessment']=obj(dict(reason=ref('Reason'),handoffEvidenceRefs=array(text(120),10,1)))
    s['ReturnAssessment']=obj(dict(decision=enum('eligible','ineligible','unknown'),policyVersion=text(80),evidenceRefs=array(text(120),10,1),reason=ref('Reason')))
    s['PromotionConfig']=obj(dict(name=text(),kind=enum('product_discount','order_coupon'),couponCode=nullable({**text(40,3),'pattern':'^[A-Z0-9_-]+$'}),eligibleSkuIds=array(ref('Id'),100),discountMode=enum('fixed','rate'),fixedDiscountVnd=nullable(ref('MoneyVnd')),rateBps=nullable(dict(type='integer',minimum=0,maximum=10000)),minimumVnd=ref('MoneyVnd'),capVnd=ref('MoneyVnd'),quotaMode=enum('none','total','per_customer','both'),totalUsageLimit=nullable(ref('UnsignedCount')),perCustomerLimit=nullable(ref('UnsignedCount')),effectiveFrom=ref('Time'),effectiveTo=ref('Time'),state=enum('draft','active','stopped'),reason=ref('Reason')))
    s['PromotionView']=obj(dict(id=ref('Id'),version=ref('Version'),policyVersion=text(80),config=ref('PromotionConfig'),committedUses=ref('UnsignedCount'),quotaRevision=ref('Version')))
    s['QuotaRestoreRequest']=obj(dict(cancellationOperationId=ref('Id'),reason=ref('Reason')))
    s['CodEvidence']=obj(dict(paymentId=ref('Id'),sourceReceiptRef=text(120),grossVnd=nullable(ref('MoneyVnd')),feeVnd=nullable(ref('MoneyVnd')),netVnd=nullable(ref('MoneyVnd')),occurredAt=nullable(ref('Time')),reason=ref('Reason')))
    s['MoneyReconcileRequest']=obj(dict(paymentId=ref('Id'),sourceEventIds=array(ref('Id'),50,1),reason=ref('Reason')))
    s['PosSaleRequest']=obj(dict(quoteId=ref('Id'),cashTenderedVnd=ref('MoneyVnd'),cashEvidenceRef=text(120),consent=dict(type='boolean',const=True)))
    s['FactRequest']=obj(dict(eventKind=enum('note','source_timestamp_correction'),sourceEventRef=text(120),occurredAt=nullable(ref('Time')),reason=ref('Reason')))
    s['MockEvent']=obj(dict(sourceKind=enum('payment','refund','shipment'),intentOperationId=ref('Id'),scenarioEventRef=text(120),sourceEventRef=text(120),occurredAt=nullable(ref('Time'))))
    s['MoneyMetric']=obj(dict(kind=enum('money'),amountVnd=nullable(ref('SignedMoneyVnd'))))
    s['CountMetric']=obj(dict(kind=enum('count'),count=nullable(ref('UnsignedCount'))))
    s['RatioMetric']=obj(dict(kind=enum('ratio'),numerator=nullable(ref('UnsignedCount')),denominator=nullable(ref('UnsignedCount'))))
    s['SkuMetric']=obj(dict(kind=enum('sku_quantities'),rows=array(obj(dict(skuId=ref('Id'),netQty=nullable(dict(type='string',pattern='^-?(0|[1-9][0-9]*)$')))),50),nextCursor=nullable(text(2048))))
    s['StockMetric']=obj(dict(kind=enum('stock'),rows=array(ref('StockBalance'),50),nextCursor=nullable(text(2048))))
    s['AverageMoneyMetric']=obj(dict(kind=enum('average_money'),numeratorVnd=nullable(ref('SignedMoneyVnd')),denominator=nullable(ref('UnsignedCount')),roundedVnd=nullable(ref('SignedMoneyVnd'))))
    s['CampaignMetric']=obj(dict(kind=enum('campaign'),orders=nullable(ref('UnsignedCount')),discountVnd=nullable(ref('MoneyVnd')),netBeforeReturnVnd=nullable(ref('SignedMoneyVnd')),netAfterKnownAdjustVnd=nullable(ref('SignedMoneyVnd')),shareNumerator=nullable(ref('UnsignedCount')),shareDenominator=nullable(ref('UnsignedCount'))))
    s['ReportValue']={'oneOf':[ref(n) for n in ['MoneyMetric','CountMetric','RatioMetric','SkuMetric','StockMetric','AverageMoneyMetric','CampaignMetric']],'discriminator':{'propertyName':'kind'}}
    s['ReportView']=obj(dict(metric=enum(*[f'RPT-{n:02}' for n in range(1,11)]),definitionVersion=enum('SIM-COM-1'),start=ref('Time'),end=ref('Time'),asOf=ref('Time'),stockAt=nullable(ref('Time')),channel=enum('all','web','pos','social_manual'),grain=text(120),coverage=enum('complete','incomplete','unknown'),notApplicable=dict(type='boolean'),value=ref('ReportValue')))
    s['ReportSourceView']=obj(dict(sourceId=ref('Id'),orderId=nullable(ref('Id')),sourceType=enum('recognition','commercial_adjustment','capture_posting','refund_posting','cod_settlement','stock_projection','order_created','delivery','return_case','cancellation'),amountVnd=nullable(ref('SignedMoneyVnd')),qty=nullable(ref('Qty')),occurredAt=nullable(ref('Time')),recordedAt=ref('Time'),definitionVersion=enum('SIM-COM-1')))
    s['AuditView']=obj(dict(id=ref('Id'),actorId=nullable(ref('Id')),action=text(100),subjectType=text(80),subjectKey=text(120),result=enum('allowed','denied','applied','failed','unknown'),reason=text(500),recordedAt=ref('Time'),changes=array(obj(dict(field=text(100),before=nullable(text(300)),after=nullable(text(300)))),30)))
    for name in ['CartView','QuoteView','CommerceOrderView','CommerceOperationView','PaymentOwnView','CommerceReturnView','RefundStaffView','DisputeView','RequestView','PromotionView','ReportView']:
        s[name+'Response']=obj(dict(data=ref(name),meta=ref('Meta')))
    for name in ['CommerceOrderView','WorkItem','RequestView','PromotionView','ReportSourceView','AuditView']:
        s[name+'Page']=obj(dict(data=obj(dict(items=array(ref(name),50),nextCursor=nullable(text(2048)))),meta=ref('Meta')))
    for name in ['StaffRefundRequestView','MoneyReconciliationView']:s[name+'Response']=obj(dict(data=ref(name),meta=ref('Meta')))
    return s

def operations():
    rows=[]
    def add(name,method,path,summary,actions,request,response,us,screens,models,kind=None,mode='staff',precondition=None):
        stories=f.read('docs/04-requirements-specification/web-core-stories.json')['stories'];selected=[s for s in stories if s['id'] in us.split(',')]
        assert len(selected)==len(us.split(',')),name
        rows.append(dict(id=f'API-{56+len(rows):03}',part='P06-06',operationId=name,method=method,path=path,summary=summary,actions=actions.split(','),request=request,response=response,uc=sorted({u for s in selected for u in s['uc']}),fr=sorted({r for s in selected for r in s['fr']}),ac=[a['id'] for s in selected for a in s['criteria']],screens=screens.split(',') if screens else [],collections=models.split(','),mode=mode,concurrency=precondition is not None,precondition=precondition,kind=kind))
    add('createCart','post','/carts','Tạo cart account/guest, chưa giữ SKU','cart.edit_own','EmptyRequest','CartViewResponse','US-008','SCR-004','carts,operations',kind='cart',mode='cart-create')
    add('getOwnedCart','get','/carts/{cartId}','Cart thuộc đúng context','cart.edit_own',None,'CartViewResponse','US-008','SCR-004','carts',mode='cart')
    add('replaceCartLines','put','/carts/{cartId}/lines','Thay dòng SKU, không reserve/quota','cart.edit_own','CartReplace','CartViewResponse','US-008','SCR-004','carts,operations',kind='cart',mode='cart',precondition='cart')
    add('setCartCoupon','put','/carts/{cartId}/coupon','Chọn một mã, chưa claim','cart.edit_own','CartCoupon','CartViewResponse','US-009','SCR-004','carts,operations',kind='cart',mode='cart',precondition='cart')
    add('quoteCart','post','/carts/{cartId}/quotes','Quote5phút đúng context, không giữ','price.preview','QuoteRequest','QuoteViewResponse','US-009,US-010','SCR-004,SCR-005','carts,products,skus,promotions,policies,inventory,operations',kind='cart',mode='cart',precondition='cart')
    add('submitCheckout','post','/checkouts','Consent quote, cam kết toàn bộ một lần','checkout.submit,order.create','CheckoutRequest','CommerceOperationViewResponse','US-010,US-011,US-012','SCR-005,SCR-007','carts,purchaseRequests,orders,stockReservations,inventory,promotions,couponUsages,payments,operations,auditLogs,storeConfig',kind='checkout',mode='cart')
    add('readCommerceOperation','get','/commerce/operations/{operationId}','Tra intent gốc, không lặp effect','order.read_scope,cart.edit_own,refund.request',None,'CommerceOperationViewResponse','US-011,US-013,US-019,US-032,US-038','SCR-007,SCR-016,SCR-023,SCR-033','operations,orders,refunds,users',mode='commerce-context')
    add('listOwnOrders','get','/me/orders','Danh sách đơn thuộc context, có phân trang','order.read_scope',None,'CommerceOrderViewPage','US-015','SCR-011','orders',mode='order-actor')
    add('getScopedOrder','get','/orders/{orderId}','Own/work/packing DTO do server chọn','order.read_scope',None,'CommerceOrderViewResponse','US-016,US-025,US-027','SCR-012,SCR-020,SCR-022','orders,payments,shipments',mode='order-actor')
    add('startOnlineMockPayment','post','/orders/{orderId}/online-payments','Persist intent trước adapter, không nhận amount','payment.start_online_mock','MockPaymentRequest','CommerceOperationViewResponse','US-013','SCR-006','orders,payments,operations,auditLogs,storeConfig',kind='capture',mode='order-actor',precondition='order')
    add('getOwnedPaymentSummary','get','/payments/{paymentId}','Tóm tắt tiền own/assigned, không rawsource','order.read_scope',None,'PaymentOwnViewResponse','US-012,US-013,US-016','SCR-006,SCR-012','payments,orders',mode='order-actor')
    add('requestOrderCancellation','post','/orders/{orderId}/cancellations','Request khác quyết định hủy','cancel.request','CancelRequest','CommerceOperationViewResponse','US-017','SCR-013','orders,operations,auditLogs',kind='cancel_order',mode='order-actor',precondition='order')
    add('requestOrderReturn','post','/orders/{orderId}/returns','Giữ case kể cả chờ/từ chối, không nhập kho','return.request','ReturnRequest','CommerceReturnViewResponse','US-018','SCR-014','orders,returnCases,operations,auditLogs,storeConfig',kind='return_request',mode='order-actor',precondition='order')
    add('getScopedReturnCase','get','/return-cases/{caseId}','Own hoặc physical fields đúngscope','return.read_scope',None,'CommerceReturnViewResponse','US-018,US-030','SCR-015,SCR-028,SCR-031','returnCases,orders,refunds',mode='order-actor')
    add('requestReturnRefund','post','/return-cases/{caseId}/refund-requests','Đề nghị hoàn, chưa P/approve/execute','refund.request','RefundRequest','CommerceOperationViewResponse','US-019','SCR-016','returnCases,orders,payments,operations,auditLogs',kind='refund',mode='order-actor',precondition='case')
    add('recordReturnChoice','post','/return-cases/{caseId}/choices','Ghi lựa chọn, không full exchange','exchange.record_choice','ReturnChoice','CommerceReturnViewResponse','US-018','SCR-014,SCR-031','returnCases,orders,operations,auditLogs',kind='return_request',mode='order-actor',precondition='case')
    add('requestDeliveryDispute','post','/orders/{orderId}/disputes','Giữ claim và source hãng song song','dispute.request','DisputeRequest','DisputeViewResponse','US-020','SCR-017','orders,shipments,operations,auditLogs',kind='delivery_dispute',mode='order-actor',precondition='order')
    add('getScopedDispute','get','/disputes/{disputeId}','Claim/status trong scope, không xóa nguồn','order.read_scope,dispute.investigate',None,'DisputeViewResponse','US-020,US-022','SCR-017','orders,shipments,operations',mode='order-actor')
    add('listAssignedWork','get','/ops/work','Creator khác assignee, việc thiếu rõ','work.read_handoff',None,'WorkItemPage','US-024','SCR-018','purchaseRequests,orders,operations,stockDocuments')
    add('createPurchaseRequest','post','/ops/purchase-requests','Ghi request thiếu dữ liệu và nguồn','request.intake','RequestCreate','RequestViewResponse','US-023','SCR-019','purchaseRequests,operations,auditLogs,storeConfig',kind='purchase_request')
    add('getAssignedRequest','get','/ops/purchase-requests/{requestId}','Nội dung công việc được giao','work.read_handoff,request.intake',None,'RequestViewResponse','US-023,US-024','SCR-019','purchaseRequests,customers')
    add('updateAssignedRequest','patch','/ops/purchase-requests/{requestId}','Sửa phần thiếu/outcome, không merge người','request.update_assigned','RequestPatch','RequestViewResponse','US-023,US-024','SCR-019','purchaseRequests,operations,auditLogs,storeConfig',kind='purchase_request',precondition='request')
    add('handoverAssignedRequest','post','/ops/purchase-requests/{requestId}/handoffs','Người nhận active/grant đúng, không đóng việc mù','request.update_assigned','HandoffWorkRequest','RequestViewResponse','US-024','SCR-018,SCR-019','purchaseRequests,orders,users,operations,auditLogs,storeConfig',kind='purchase_request',precondition='request')
    add('convertRequestToOrder','post','/ops/purchase-requests/{requestId}/orders','Chốt request thành một order từ quote','order.create,checkout.submit','StaffOrderCreate','CommerceOperationViewResponse','US-011,US-023,US-025','SCR-019,SCR-020','purchaseRequests,orders,stockReservations,inventory,promotions,couponUsages,payments,operations,auditLogs,storeConfig',kind='checkout',precondition='request')
    for name,suffix,title in [('confirmAssignedOrder','confirm','T01'),('startOrderProcessing','start-processing','T02'),('completeAssignedOrder','complete','T05')]:
        add(name,'post','/ops/orders/{orderId}/'+suffix,title+' có guard, không reserve/charge lại','order.confirm_process','ReasonRequest','CommerceOrderViewResponse','US-025','SCR-020','orders,payments,shipments,operations,auditLogs,storeConfig',kind='edit_order',precondition='order')
    add('amendAssignedOrder','post','/ops/orders/{orderId}/amendments','Salesnote/ManagerC sensitive, version/consent','order.change_fields','AmendRequest','CommerceOrderViewResponse','US-026','SCR-021','orders,stockReservations,inventory,promotions,couponUsages,operations,auditLogs,storeConfig',kind='edit_order',precondition='order')
    add('recordPacking','post','/ops/orders/{orderId}/pack','Đúng SKU/lượng, chưa handoff','fulfillment.pack','PackRequest','CommerceOrderViewResponse','US-027','SCR-022','orders,shipments,operations,auditLogs,storeConfig',kind='handoff',precondition='order')
    add('recordPhysicalHandoff','post','/ops/orders/{orderId}/handoff','T03 delivery/T12 pickup, common cancel fence','fulfillment.handoff','PhysicalHandoff','CommerceOrderViewResponse','US-028,US-038','SCR-022,SCR-023','orders,shipments,inventory,stockReservations,stockMovements,operations,auditLogs,storeConfig',kind='handoff',precondition='order')
    add('assessCancellation','post','/ops/cancellations/{operationId}/assess','Chỉ nhảR trước handoff và đủ nguồn','cancel.assess_decide','CancellationAssessment','CommerceOperationViewResponse','US-029','SCR-024','orders,shipments,payments,inventory,stockReservations,promotions,couponUsages,operations,auditLogs,storeConfig',kind='cancel_order',precondition='operation')
    add('assessReturnEligibility','post','/ops/returns/{caseId}/assess','Policy snapshot/window/source, không restock/refund','return.assess_eligibility','ReturnAssessment','CommerceReturnViewResponse','US-030','SCR-031','returnCases,orders,policies,operations,auditLogs,storeConfig',kind='return_request',precondition='case')
    add('prepareStaffRefundProposal','post','/ops/refund-proposals','Maker staff giữ nguồn request, chưa reserveP','refund.request','RefundProposal','RefundStaffViewResponse','US-031','SCR-016,SCR-032','payments,refunds,orders,returnCases,operations,auditLogs,storeConfig',kind='refund')
    add('approveRefundProposal','post','/ops/refunds/{refundId}/approve','Duyệt/từ chối: approver khác maker person, chưa execute','refund.approve','RefundDecisionRequest','RefundStaffViewResponse','US-031','SCR-032','refunds,payments,users,operations,auditLogs,storeConfig',kind='refund',precondition='refund')
    add('executeApprovedMockRefund','post','/ops/refunds/{refundId}/execute','Recheck C−Rf−P, persistP trước dispatch','refund.execute_mock','ReasonRequest','CommerceOperationViewResponse','US-032','SCR-033','refunds,payments,operations,auditLogs,storeConfig',kind='refund',precondition='refund')
    add('lookupOriginalMockRefund','post','/ops/refunds/{refundId}/lookup','Tra intent cũ; không refund mới hoặc releaseP mù','refund.execute_mock','ReasonRequest','RefundStaffViewResponse','US-032','SCR-033','refunds,payments,moneyEvents,operations,auditLogs,storeConfig',kind='reconcile',precondition='refund')
    add('getScopedRefundWork','get','/ops/refunds/{refundId}','Budget/source tách; assigned maker chỉ metadata','refund.request,refund.approve,refund.execute_mock',None,'RefundStaffViewResponse','US-031,US-032','SCR-032,SCR-033','refunds,payments,orders')
    add('listPromotionPrograms','get','/ops/promotions','Đọc config/quota không reset lượt','promotion.configure',None,'PromotionViewPage','US-036','SCR-037','promotions,policies')
    add('createPromotionProgram','post','/ops/promotions','Config/version/nguồn cho core1coupon','promotion.configure','PromotionConfig','PromotionViewResponse','US-036','SCR-037','promotions,policies,operations,auditLogs,storeConfig',kind='promotion')
    add('updatePromotionProgram','patch','/ops/promotions/{promotionId}','Append policy version, không reset usage','promotion.configure','PromotionConfig','PromotionViewResponse','US-036','SCR-037','promotions,policies,operations,auditLogs,storeConfig',kind='promotion',precondition='promotion')
    add('assessCouponRestoration','post','/ops/promotions/{promotionId}/restore-assess','Chỉ đủcancel source, không return/timeout restore','promotion.restore_assess','QuotaRestoreRequest','CommerceOperationViewResponse','US-036','SCR-037','promotions,couponUsages,orders,payments,operations,auditLogs,storeConfig',kind='promotion',precondition='promotion')
    add('recordCodSourceEvidence','post','/ops/cod-evidence','Gross/fee/net và mốc không cộng trùng','cod.record_evidence','CodEvidence','CommerceOperationViewResponse','US-037','SCR-034','payments,orders,moneyEvents,operations,auditLogs,storeConfig',kind='reconcile')
    add('reconcileMoneySource','post','/ops/money-reconciliations','Đối chiếu source/economicKey không sửa ledger','money.reconcile','MoneyReconcileRequest','CommerceOperationViewResponse','US-037','SCR-034','payments,refunds,moneyEvents,orders,operations,auditLogs,storeConfig',kind='reconcile')
    add('createMockPosSale','post','/ops/pos/sales','Reserve và thu mock một lần; pickup bước riêng','order.create,cash.record_mock,checkout.submit','PosSaleRequest','CommerceOperationViewResponse','US-038','SCR-023','purchaseRequests,orders,payments,moneyEvents,inventory,stockReservations,promotions,couponUsages,operations,auditLogs,storeConfig',kind='checkout')
    add('getScopedCoreReport','get','/ops/reports/{metric}','Metric/definition/period/asof/coverage rõ','report.view_drilldown',None,'ReportViewResponse','US-039','SCR-035','orders,payments,moneyEvents,returnCases,inventory,couponUsages')
    add('drillDownReportSources','get','/ops/reports/{metric}/sources','Giữ filter/asof/grain; không nhân money theo lines','report.view_drilldown',None,'ReportSourceViewPage','US-039','SCR-036','orders,payments,moneyEvents,returnCases,inventory,couponUsages')
    add('listScopedAudit','get','/ops/audit','Adminsecurity/Managerbusiness purpose, redacted','audit.read_scope',None,'AuditViewPage','US-040','SCR-041','auditLogs,users')
    add('recordDisputeInvestigation','post','/ops/disputes/{disputeId}/investigations','Giữ finding và hai nguồn, chưa conclude','dispute.investigate','InvestigationRequest','DisputeViewResponse','US-022','SCR-017','orders,shipments,operations,auditLogs,storeConfig',kind='delivery_dispute',precondition='dispute')
    add('concludeDeliveryDispute','post','/ops/disputes/{disputeId}/conclusions','DelegatedC có chứng cứ, không tự tiền/kho','dispute.conclude','ConclusionRequest','DisputeViewResponse','US-022','SCR-017','orders,shipments,operations,auditLogs,storeConfig',kind='delivery_dispute',precondition='dispute')
    add('ingestTrustedMockSource','post','/internal/mock-events','Adapter-only, resolve outcome/amount từ fixture+intent','payment.ingest_mock,refund.ingest_mock,event.ingest_source','MockEvent','CommerceOperationViewResponse','US-013,US-028,US-032','SCR-006,SCR-022,SCR-033','orders,shipments,payments,refunds,moneyEvents,operations,auditLogs,storeConfig',mode='mock-adapter')
    add('listAssignedOrders','get','/ops/orders','Work/packing list, không đọc cả shop từSales','order.read_scope',None,'CommerceOrderViewPage','US-025,US-027','SCR-018,SCR-020','orders,shipments')
    add('appendOrderFact','post','/ops/orders/{orderId}/facts','Bổ sung mốc/nguồn, không overwrite/history/state','event.record_fact','FactRequest','CommerceOrderViewResponse','US-027,US-028','SCR-020,SCR-022','orders,operations,auditLogs,storeConfig',kind='edit_order',precondition='order')
    add('quoteAssignedRequest','post','/ops/purchase-requests/{requestId}/quotes','Quote từ request đã đủ SKU/contact; không reserve','price.preview,request.update_assigned','QuoteRequest','QuoteViewResponse','US-023,US-025','SCR-019','purchaseRequests,products,skus,promotions,inventory,policies,operations',kind='cart',precondition='request')
    add('quoteOrderAmendment','post','/ops/orders/{orderId}/amendment-quotes','ManagerC đề nghị revision, không sửa đơn gốc','price.preview,order.change_fields','StaffQuoteRequest','QuoteViewResponse','US-026','SCR-021','orders,products,skus,inventory,promotions,policies,operations',kind='cart',precondition='order')
    add('quotePosSale','post','/ops/pos/quotes','Quote POS pickup/cash, không cần cart Customer','price.preview,order.create','StaffQuoteRequest','QuoteViewResponse','US-038','SCR-023','products,skus,inventory,promotions,policies,operations',kind='cart')
    add('readMoneyReconciliation','get','/ops/money-reconciliations/{operationId}','Đọc chi tiết nguồn gross/fee/net theo asOf, không ghi ledger','money.reconcile,cod.record_evidence,report.view_drilldown',None,'MoneyReconciliationViewResponse','US-037,US-039','SCR-034,SCR-036','operations,moneyEvents,payments,orders')
    add('readStaffRefundRequest','get','/ops/refund-requests/{operationId}','Staff đọc số/lý do đề nghị gốc trước tạo proposal','refund.request',None,'StaffRefundRequestViewResponse','US-031','SCR-016,SCR-032','operations,returnCases,orders,payments')
    for o in rows[-2:]:o['part']='P08-01-r2'
    return rows

def extend(doc,foundation_ops):
    extra=operations();assert not (doc['components']['schemas'].keys() & schemas().keys())
    doc['components']['schemas'].update(schemas());doc['info']['version']='0.3.0-SIM-GATE-1';doc['info']['title']='MODEVA core API — foundation and commerce';doc['info']['description']='MÔ PHỎNG / design contract only; foundation API001…055 preserved, commerce from API056; gate review adds two missing scoped read contracts API111/112. No application, HTTP API or MongoDB execution.';doc['x-part']='P06-05/P06-06/P08-01-r2'
    schemes=doc['components']['securitySchemes'];schemes.update(guestCartCookie={'type':'apiKey','in':'cookie','name':'__Host-modeva_cart','description':'Cart-only context, not order proof; library envelope and DB context required.'},guestOrderCookie={'type':'apiKey','in':'cookie','name':'__Host-modeva_guest','description':'24h order context minted only after eligible checkout, not email/ID proof.'},mockAdapterBearer={'type':'http','scheme':'bearer','description':'Server-only demo adapter credential; not a user role, never shipped to browser or logged.'})
    for o in extra:
        write=o['method']!='get';params=[]
        for name in __import__('re').findall(r'\{([^}]+)\}',o['path']):params.append(dict(name=name,**{'in':'path'},required=True,schema=enum(*[f'RPT-{n:02}' for n in range(1,11)]) if name=='metric' else ref('Id')))
        if write:
            if o['mode']!='mock-adapter':params += [{'$ref':'#/components/parameters/'+p} for p in ['Origin','X-Modeva-Intent']]
            params.append({'$ref':'#/components/parameters/Idempotency-Key'})
            if o['precondition']:params.append({'$ref':'#/components/parameters/If-Match'})
        if o['response'].endswith('Page'):params += [{'$ref':'#/components/parameters/'+p} for p in ['limit','cursor']]
        if o['operationId']=='readMoneyReconciliation':params += [dict(name='asOf',**{'in':'query'},required=True,schema=ref('Time')),{'$ref':'#/components/parameters/limit'},{'$ref':'#/components/parameters/cursor'}]
        if o['operationId'] in ['getScopedCoreReport','drillDownReportSources']:
            for name,sch,required in [('start',ref('Time'),True),('end',ref('Time'),True),('asOf',ref('Time'),True),('stockAt',ref('Time'),False),('channel',enum('all','web','pos','social_manual'),True),('definitionVersion',enum('SIM-COM-1'),True),('skuId',ref('Id'),False),('campaignId',ref('Id'),False)]:params.append(dict(name=name,**{'in':'query'},required=required,schema=sch))
        security=[{'sessionCookie':[]}]
        if o['mode']=='cart-create':security=[]
        elif o['mode']=='cart':security=[{'sessionCookie':[]},{'guestCartCookie':[]}]
        elif o['mode']=='order-actor':security=[{'sessionCookie':[]},{'guestOrderCookie':[]}]
        elif o['mode']=='commerce-context':security=[{'sessionCookie':[]},{'guestCartCookie':[]},{'guestOrderCookie':[]}]
        elif o['mode']=='mock-adapter':security=[{'mockAdapterBearer':[]}]
        responses={str(n):{'$ref':'#/components/responses/E'+str(n)} for n in [400,401,403,404,409,412,413,415,422,428,429,500,503]}
        headers={'Cache-Control':{'schema':enum('no-store')},'X-Request-Id':{'schema':text(100)},'ETag':{'schema':text(40),'description':'Current resource version only; operation ETag is not target ETag.'}}
        responses['200']={'description':'Scoped design response; operation.succeeded is action-specific, not automatic paid/shipped/refunded.','headers':headers,'content':{'application/json':{'schema':ref(o['response'])}}}
        if write:responses['202']={'description':'Intent persisted or outcome/coverage unknown. Keep same economic intent, reauthorize lookup, no duplicate effect.','headers':headers,'content':{'application/json':{'schema':ref('CommerceOperationViewResponse')}}}
        if o['operationId'] in ['createCart','submitCheckout']:responses['200']['headers']['Set-Cookie']={'schema':text(4096),'description':'Library-generated scoped context envelope. No raw proof in JSON/URL.'}
        auth={'policy':'SIM-FND-1 + SIM-COM-1','clientRoleTrusted':False,'emptyScope':'deny','guard':'Current actor/grant AND object/owner/assignment AND field AND policy/version; per-source-mode below','capabilitySemantics':'all capabilities for action command; mode/source alternatives require corresponding original capability'}
        if o['operationId'] in ['submitCheckout','convertRequestToOrder','createMockPosSale']:auth['allOf']=o['actions']
        if o['operationId']=='readCommerceOperation':auth['guard']='Resolve stored kind/action/subject and current scope; cart context only cart/checkout operation, order proof only owned order/case, staff assignment/authority; list of capabilities is not union access.'
        if o['operationId']=='getOwnedPaymentSummary':auth['guard']='Current order ownership/assignment plus financial purpose; Warehouse denied money DTO even if order.read_scope W.'
        if o['operationId']=='getScopedReturnCase':auth['guard']='Customer/Guest own -> ReturnOwn; Warehouse matching physical work -> ReturnPhysical; Manager active return.assess_eligibility C -> Assessment with scoped policy/source refs. No client view selector.'
        if o['operationId']=='getAssignedRequest':auth['allOf']=o['actions']
        if o['operationId'] in ['prepareStaffRefundProposal','getScopedRefundWork']:auth['guard']='Staff-only. Manager with current refund.approve/execute C and scope gets budget; assigned Sales maker may create/read own proposal metadata only: C/Rf/P/remaining=null (not available to role), no other proposals; Customer/Guest denied this ops route.'
        if o['operationId']=='getScopedDispute':auth['guard']='Own customer/order proof or assigned Sales/authorized Manager dispute work only; Warehouse denied claim DTO; redact contact/private evidence in both claims.'
        if o['operationId']=='readStaffRefundRequest':auth['guard']='Staff-only: Sales assigned intake/maker or Manager scoped refund work; current refund.request and order/case assignment required. Customer/Guest denied ops route; amount/reason from allowlisted stored request, no raw inputSnapshot/proof.'
        if o['operationId']=='readMoneyReconciliation':auth['guard']='Same current source-specific COD/reconcile authority or report scope. Sales delegated COD only assigned evidence; Sales report C only assigned POS and never whole-shop/COD via report grant. Manager scoped shop. Admin default business C absent; Warehouse/Customer/Guest denied. recordedAt<=asOf, keep unknown; cursor bound to scope/asOf.'
        if o['operationId'] in ['quoteAssignedRequest','quoteOrderAmendment','quotePosSale']:auth['allOf']=o['actions']
        if o['operationId']=='quoteOrderAmendment':auth['guard']='Store Manager explicit C for commercial amendment only; before recognition/handoff/may-left; quote bound to current order/version. Admin C not provisioned by default.'
        if o['operationId'] in ['getScopedCoreReport','drillDownReportSources']:auth['guard']='Manager allowed shop scope; Sales only delegated assigned POS sources, channel=pos; RPT-08 raw stock denied Sales; Admin C absent by default. Identical filter and scope for report and drilldown.'
        if o['operationId']=='listOwnOrders':auth['guard']='Only current account-owned orders or current guest order proof; never staff work orders. Staff uses /ops/orders.'
        if o['mode']=='mock-adapter':auth={'policy':'SIM-COM-06','execution':'external_mock','applicationRoles':[],'guard':'Adapter bearer audience/sourceKind AND server-known scenario/intent/economic source, then source/posting/order fence. No actor chosen by body.'}
        op=dict(operationId=o['operationId'],summary=o['summary'],description='SIM-COM-1 design only. See TRANSACTION_API_GUIDE.md. Strict unknown-field/query rejection, source/policy guards and idempotency; no request flag grants authority.',tags=['Trusted mock adapter' if o['mode']=='mock-adapter' else 'Core commerce'],security=security,parameters=params,responses=responses)
        op.update({'x-api-id':o['id'],'x-part':o['part'],'x-capabilities':o['actions'],'x-authorization':auth,'x-access-mode':o['mode'],'x-trace':{k:o[k] for k in ['uc','fr','ac','screens']},'x-mongo-collections':o['collections'],'x-design-status':'Draft-Simulated','x-operation-kind':o['kind'],'x-if-match-resource':o['precondition'],'x-idempotency':{'required':write,'registryKind':o['kind'],'sameKeyDifferentInput':'409','replayAfterCurrentAuthorization':True}})
        if o['operationId'] in ['createCart','getOwnedCart','replaceCartLines','setCartCoupon','quoteCart','submitCheckout','startOnlineMockPayment']:
            op['security']=[{'sessionCookie':[]}]
            op['x-runtime-access']={'decision':'DEC-160','requiresCurrentAccount':True,'guestShoppingAllowed':False,'scope':'Public HTTP storefront; retain historical Guest database records and compatibility service tests. No migration or automatic merge.'}
            op['x-authorization']={**auth,'runtimeOverlay':'DEC-160: current authenticated account plus existing Customer own-scope capability; no Guest writes or cart reads through these HTTP routes.'}
            op['responses']['401']={'$ref':'#/components/responses/E401'}
            op['responses']['200'].get('headers',{}).pop('Set-Cookie',None)
        if o['mode']=='mock-adapter':op['x-demo-only']=True
        if o['mode']=='mock-adapter':op['x-client-callable']=False
        if o['operationId'] in ['getScopedCoreReport','drillDownReportSources']:
            op['x-report-contract']={'metricValueKinds':{'RPT-01':'money','RPT-02':'money','RPT-03':'count','RPT-04':'ratio','RPT-05':'ratio','RPT-06':'average_money','RPT-07':'sku_quantities','RPT-08':'stock','RPT-09':'ratio','RPT-10':'campaign'},'salesDeniedMetrics':['RPT-08'],'maximumDays':366,'stockAtRequiredFor':['RPT-08'],'campaignIdRequiredFor':['RPT-10'],'unknownIsZero':False,'sameScopeForDrilldown':True}
        if o['request']:op['requestBody']={'required':True,'content':{'application/json':{'schema':ref(o['request'])}}}
        assert o['method'] not in doc['paths'].get(o['path'],{}),'Foundation path collision'
        doc['paths'].setdefault(o['path'],{})[o['method']]=op
    return doc,foundation_ops+extra

def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');g.add_argument('--write-decisions',action='store_true');a=p.parse_args()
    out=decision_outputs() if a.write_decisions else {**f.outputs(),**decision_outputs()}
    out=f.present_outputs(out)
    for path,b in out.items():
        if a.check:assert path.exists() and path.read_bytes().replace(b'\r\n',b'\n')==b,'Stale commerce view '+str(path)
        else:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(b)
    print(f'Passed{len(out)} commerce/core design views; application/API/database tests Not Run.')
if __name__=='__main__':main()
