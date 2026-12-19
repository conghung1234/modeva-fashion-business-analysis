"""Bootstrap simulated P03-03 process documents; never execute a business workflow."""
import argparse
from build_bpmn_p03_02 import Model, ROOT, sub, tag


def model(number, variant, title, width, lanes, note):
    m = Model(number, variant, title, width, lanes, note)
    m.defs.set('exporterVersion', 'P03-03 0.1')
    return m


def external_label(m,key,bounds):
    shape=next(e for e in m.plane if e.attrib.get('bpmnElement')==m.id(key))
    rect=shape.find(tag('bpmndi:BPMNLabel')).find(tag('dc:Bounds'))
    rect.attrib.update({k:str(v) for k,v in zip(['x','y','width','height'],bounds)})


def manual_order():
    m = model(4,'as-is','PROC-004 AS-IS — Nhận đặt hàng thủ công',2700,
              [('Sales','Bán hàng / tư vấn — SH-003',250,400),('Ops','Xử lý đơn — SH-005',650,380),('Warehouse','Kho — SH-004',1030,340)],
              'MÔ PHỎNG: đối chiếu tin/phiếu trước ghi thêm. Kiểm kho thủ công rời thời điểm ghi đơn vẫn có rủi ro hai lời hứa; không gọi đây là khóa tồn an toàn. Địa chỉ phải xác minh cho lần mua này. Chưa thu tiền ở quy trình này.')
    for a in [('Start','startEvent','Khách muốn đặt mua',160,430,'Sales'),('Collect','manualTask','Gom mẫu / size / lượng / thông tin',400,430,'Sales'),('Lookup','manualTask','Đọc phiếu và tin gửi trước',650,430,'Sales'),('Repeat','exclusiveGateway','Đã có cùng việc?',900,430,'Sales'),('Existing','manualTask','Đối chiếu bản đã ghi',1150,430,'Sales'),('OldReply','sendTask','Trả kết quả đã có',1400,430,'Sales'),('OldEnd','endEvent','Không ghi thêm phiếu',1650,430,'Sales'),('Clarify','manualTask','Xác minh SKU và địa chỉ hiện tại',900,760,'Ops'),('Enough','exclusiveGateway','Đủ thông tin?',1150,760,'Ops'),('Quote','manualTask','Tra giá / phí, trình tổng dự kiến',1400,760,'Ops'),('Consent','exclusiveGateway','Khách đồng ý nội dung?',1650,760,'Ops'),('Sheet','manualTask','Ghi nội dung đã chốt vào phiếu',1900,760,'Ops'),('Reply','sendTask','Trả thông tin, bàn giao người xử lý',2150,760,'Ops'),('End','endEvent','Phiếu đã ghi, tiền tách riêng',2400,760,'Ops'),('Ask','sendTask','Hỏi bổ sung, ghi việc chờ',1150,940,'Ops'),('Wait','endEvent','Chưa đủ thông tin',900,940,'Ops'),('Stop','manualTask','Ghi khách chưa đồng ý / dừng',1650,940,'Ops'),('StopEnd','endEvent','Chưa chốt mua',1900,940,'Ops'),('Stock','manualTask','Hỏi kho đúng SKU / lượng',1150,1130,'Warehouse'),('StockOK','exclusiveGateway','Nguồn báo đủ hàng?',1400,1130,'Warehouse'),('NoStock','sendTask','Báo thiếu / chưa rõ, hỏi lựa chọn',1650,1130,'Warehouse'),('NoEnd','endEvent','Chưa hứa hàng',1900,1130,'Warehouse')]:m.node(*a)
    for s,t in [('Start','Collect'),('Collect','Lookup'),('Lookup','Repeat'),('Existing','OldReply'),('OldReply','OldEnd'),('Clarify','Enough'),('Quote','Consent'),('Sheet','Reply'),('Reply','End'),('Ask','Wait'),('Stop','StopEnd'),('Stock','StockOK'),('NoStock','NoEnd')]:m.flow(s,t,**({'side1':'l','side2':'r'} if (s,t)==('Ask','Wait') else {}))
    m.flow('Repeat','Existing','Đã đối chiếu cùng việc');m.flow('Repeat','Clarify','Mới / cần xác minh',side1='b',side2='t',default=True,label=[915,560,170,35])
    m.flow('Enough','Stock','Đủ',side1='r',side2='t',via=[(1260,760),(1260,1040),(1150,1040)],label=[1270,890,100,35])
    m.flow('Enough','Ask','Thiếu / chưa rõ',side1='b',side2='t',default=True,label=[990,840,145,35])
    m.flow('StockOK','Quote','Báo đủ',side1='t',side2='b',label=[1415,990,130,35]);m.flow('StockOK','NoStock','Thiếu / chưa rõ',default=True)
    m.flow('Consent','Sheet','Đồng ý');m.flow('Consent','Stop','Chưa đồng ý',side1='b',side2='t',default=True,label=[1670,840,145,35])
    return m


def order():
    m = model(4,'to-be','PROC-004 TO-BE — Đặt hàng và tra kết quả gửi lại',3350,
              [('Main','Ứng dụng MODEVA — Proposed; khách / SAL / ORD gửi yêu cầu',250,1180)],
              'MÔ PHỎNG Proposed: giỏ không giữ. Tạo đơn/snapshot/cam kết SKU và quota nếu có trong ranh giới nhất quán (PROC-007, FR-018); chưa thiết kế transaction/TTL. Kết quả chưa rõ phải tra, không tạo lại mù. Đơn ban đầu Pending đề xuất; chưa thu / chưa Confirmed.')
    for a in [('Start','startEvent','Nhận mới / gửi lại yêu cầu mua',160,430),('Receive','serviceTask','Ghi / liên kết request và tham chiếu',400,430),('Lookup','serviceTask','Tra kết quả cùng ý định mua',650,430),('Outcome','exclusiveGateway','Kết quả tra đã rõ?',900,430),('Existing','sendTask','Trả bản / kết quả đã có, không tạo lặp',1150,430),('OldEnd','endEvent','Dùng kết quả cùng việc',1400,430),('Pending','sendTask','Báo đang xác minh, giữ tham chiếu',1150,610),('PendingEnd','endEvent','Chưa xác định kết quả',1400,610),('Prepare','serviceTask','Kiểm SKU / khách / địa chỉ / giá / phí',900,820),('Ready','exclusiveGateway','Đủ dữ liệu có căn cứ?',1150,820),('Quote','sendTask','Trình bản mua / tổng / phương thức',1400,820),('Decision','receiveTask','Nhận lựa chọn theo bản đã trình',1650,820),('Accept','exclusiveGateway','Đồng ý bản còn hiệu lực?',1900,820),('Commit','serviceTask','Tạo đơn / snapshot + cam kết PROC-007',2150,820),('Result','exclusiveGateway','Kết quả tạo / cam kết?',2400,820),('Reply','sendTask','Trả mã đơn và nghĩa vụ tiếp theo',2650,820),('End','endEvent','Đã có đơn, tiền tách riêng',2900,820),('Fix','sendTask','Báo thiếu / giá đổi, yêu cầu xác nhận lại',1150,1030),('FixEnd','endEvent','Chưa tạo đơn mới',1400,1030),('Stop','serviceTask','Ghi không đồng ý / cần bản mới',1900,1030),('StopEnd','endEvent','Chưa cam kết',2150,1030),('Trace','serviceTask','Tra kết quả gốc, ghi việc xác minh',2400,1030),('TraceEnd','endEvent','Chưa rõ, chưa gửi lại tác động',2650,1030),('Reject','sendTask','Báo không cấp được / từ chối có căn cứ',2400,1220),('NoEnd','endEvent','Không chốt thành công',2650,1220)]:m.node(*a)
    for s,t in [('Start','Receive'),('Receive','Lookup'),('Lookup','Outcome'),('Existing','OldEnd'),('Pending','PendingEnd'),('Prepare','Ready'),('Quote','Decision'),('Decision','Accept'),('Commit','Result'),('Reply','End'),('Fix','FixEnd'),('Stop','StopEnd'),('Trace','TraceEnd'),('Reject','NoEnd')]:m.flow(s,t)
    m.flow('Outcome','Existing','Có kết quả cùng việc');m.flow('Outcome','Pending','Chưa rõ / xung đột',start_override=(912,443),side2='l',via=[(1010,443),(1010,610)],default=True,label=[1025,525,150,35])
    m.flow('Outcome','Prepare','Chắc chắn chưa xử lý',side1='b',side2='t',label=[710,680,180,35])
    m.flow('Ready','Quote','Đủ');m.flow('Ready','Fix','Thiếu / không chắc',side1='b',side2='t',default=True,label=[1165,910,155,35])
    m.flow('Accept','Commit','Đồng ý');m.flow('Accept','Stop','Chưa đồng ý / bản đổi',side1='b',side2='t',default=True,label=[1915,910,175,35])
    m.flow('Result','Reply','Hoàn tất đã xác nhận');m.flow('Result','Trace','Chưa rõ',side1='b',side2='t',default=True,label=[2415,925,130,35])
    m.flow('Result','Reject','Từ chối đã xác nhận',start_override=(2388,832),side2='l',via=[(2300,832),(2300,1220)],label=[2110,1110,175,35])
    return m


def payment_source(m, bottom):
    pool=m.id('Pool_PaymentSource')
    sub(m.collab,'bpmn:participant',{'id':pool,'name':'Nguồn thanh toán / thu hộ — SH-008 / SH-007, chỉ mô phỏng'})
    m.shape(pool,[40,bottom+140,m.width-80,80],horizontal=True)
    for suffix,source,target,x,name in [('Query','Pool_Shop','Pool_PaymentSource',m.width-700,'Tra / yêu cầu mock; không tiền thật'),('Result','Pool_PaymentSource','Pool_Shop',m.width-350,'Nguồn / kết quả thu mô phỏng')]:
        fid=m.id('MessageFlow_Source_'+suffix)
        sub(m.collab,'bpmn:messageFlow',{'id':fid,'name':name,'sourceRef':m.id(source),'targetRef':m.id(target)})
        points=[(x,bottom),(x,bottom+140)] if suffix=='Query' else [(x,bottom+140),(x,bottom)]
        m.edge(fid,points,[x+12,bottom+45,190,50])


def manual_payment():
    m=model(5,'as-is','PROC-005 AS-IS — Theo dõi thu / COD thủ công',2700,
            [('Sales','Bán hàng / thu quầy — SH-003',250,370),('Ops','ORD / quản lý đối chiếu — SH-005 / SH-002',620,800)],
            'MÔ PHỎNG giấy, không tiền thật/gateway hiện tại. Đối chiếu mã đơn / giao dịch / số tiền / khoản đã ghi. Ảnh khách gửi hoặc đã giao không là shop đã nhận COD. Thông tin muộn/lặp/chưa rõ có việc kiểm; không tự yêu cầu trả thêm.')
    payment_source(m,1420)
    for a in [('Start','startEvent','Có nghĩa vụ / thông tin thu',160,430,'Sales'),('Receive','manualTask','Đọc đơn, phương thức và tham chiếu',400,430,'Sales'),('Method','exclusiveGateway','Nguồn / phương thức?',650,430,'Sales'),('Cash','manualTask','Kiểm tiền quầy trong kịch bản giấy',900,430,'Sales'),('Online','manualTask','Thu thập phản ánh / nguồn online',900,760,'Ops'),('COD','manualTask','Ghi nghĩa vụ COD, tra bảng đối soát',900,1120,'Ops'),('CODSource','exclusiveGateway','Có nguồn tiền về?',1150,1120,'Ops'),('Pending','manualTask','Ghi khoản COD còn chờ',1400,1120,'Ops'),('PendingEnd','endEvent','Chưa xác nhận shop nhận tiền',1650,1120,'Ops'),('Verify','manualTask','Đối chiếu nguồn / đơn / số / lặp',1400,760,'Ops'),('Result','exclusiveGateway','Kết quả đối chiếu?',1650,760,'Ops'),('Record','manualTask','Ghi khoản thu mới có căn cứ',1900,760,'Ops'),('Reply','sendTask','Thông tin kết quả và người xử lý',2150,760,'Ops'),('End','endEvent','Khoản thu đã ghi thủ công',2400,760,'Ops'),('Old','manualTask','Tra khoản đã ghi, không ghi thêm',1900,940,'Ops'),('OldEnd','endEvent','Dùng khoản đã có',2150,940,'Ops'),('Fail','sendTask','Báo thất bại được xác nhận',1900,430,'Sales'),('FailEnd','endEvent','Chưa có thu mới',2150,430,'Sales'),('Hold','manualTask','Ghi chưa rõ / lệch và nhờ đối chiếu',1900,1120,'Ops'),('HoldEnd','endEvent','Chờ có căn cứ',2150,1120,'Ops')]:m.node(*a)
    for s,t in [('Start','Receive'),('Receive','Method'),('COD','CODSource'),('Pending','PendingEnd'),('Verify','Result'),('Record','Reply'),('Reply','End'),('Old','OldEnd'),('Fail','FailEnd'),('Hold','HoldEnd'),('Online','Verify')]:m.flow(s,t)
    m.flow('Method','Cash','Quầy');m.flow('Method','Online','Online',side1='b',via=[(650,760)],label=[665,650,130,35])
    m.flow('Method','COD','COD / cần tra',start_override=(638,443),via=[(575,443),(575,1120)],default=True,label=[400,960,150,35])
    m.flow('Cash','Verify',side1='b',side2='t',via=[(900,570),(1400,570)])
    m.flow('CODSource','Verify','Có',side1='t',side2='b',via=[(1150,1020),(1400,1020)],label=[1225,1025,110,35]);m.flow('CODSource','Pending','Chưa có',default=True)
    m.flow('Result','Record','Thu mới có căn cứ');m.flow('Result','Fail','Thất bại đã rõ',side1='t',via=[(1650,430)],label=[1670,570,145,35])
    m.flow('Result','Old','Cùng khoản đã ghi',side1='b',via=[(1650,940)],label=[1450,865,180,35])
    m.flow('Result','Hold','Chưa rõ / lệch',start_override=(1662,773),side2='l',via=[(1760,773),(1760,1120)],default=True,label=[1780,1040,150,35])
    return m


def payment():
    m=model(5,'to-be','PROC-005 TO-BE — Thu mô phỏng, lặp / muộn / chưa rõ',3800,
            [('Main','Ứng dụng MODEVA / adapter mock — Proposed',250,1450),('Ops','Nhân viên thu quầy / ORD / quản lý kiểm việc chờ — SH-003 / SH-005 / SH-002',1700,350)],
            'MÔ PHỎNG, không giao dịch thật. Trạng thái tiền tách đơn/giao/tồn. Chỉ ghi thu từ nguồn xác nhận đủ căn cứ, khớp tham chiếu/đơn/số/loại kết quả; nhận lặp không thêm thu. Đến muộn sau nhả: giữ dấu vết tiền, tái kiểm cấp hàng, không tự giao/hoàn. TTL/OQ-019 chưa chốt.')
    payment_source(m,2050)
    for a in [('Start','startEvent','Yêu cầu / gửi lại / nguồn kết quả thu',160,430,'Main'),('Load','serviceTask','Tra đơn / phương thức / tham chiếu gốc',400,430,'Main'),('Method','exclusiveGateway','Nguồn / phương thức hợp lệ?',650,430,'Main'),('COD','serviceTask','Tra nghĩa vụ và nguồn COD',900,430,'Main'),('CODSource','exclusiveGateway','Có nguồn xác nhận tiền về?',1150,430,'Main'),('Obligation','serviceTask','Ghi / đọc nghĩa vụ COD, giữ thu đã có',1150,650,'Main'),('ObReply','sendTask','Trả nghĩa vụ / việc cần đối chiếu',1400,650,'Main'),('ObEnd','endEvent','COD chưa kết luận mới, không đổi đơn',1650,650,'Main'),('Lookup','serviceTask','Tra lần thu theo tham chiếu gốc',900,1050,'Main'),('Attempt','exclusiveGateway','Kết quả tra / điều kiện gửi?',1150,1050,'Main'),('Send','sendTask','Gửi mock khi chưa có lần thu, đủ điều kiện',1150,1280,'Main'),('Receive','receiveTask','Nhận / tra kết quả mock',1400,1280,'Main'),('Unclear','sendTask','Báo đang kiểm, không yêu cầu trả thêm',900,1490,'Main'),('Wait','endEvent','Chưa rõ lần thu',1150,1490,'Main'),('Cash','userTask','Kiểm chứng từ thu quầy mô phỏng',900,1790,'Ops'),('Ingest','serviceTask','Đối chiếu nguồn / đơn / số tiền / lặp',1650,1050,'Main'),('Classify','exclusiveGateway','Loại kết quả đủ căn cứ?',1900,1050,'Main'),('Persist','serviceTask','Ghi khoản thu / tham chiếu một lần',2150,1050,'Main'),('Saved','exclusiveGateway','Ghi nhận nội bộ đã rõ?',2400,1050,'Main'),('Eligibility','serviceTask','Tra bản đơn và cam kết SKU hiện hành',2650,1050,'Main'),('Ready','exclusiveGateway','Đủ điều kiện cấp hàng tiếp?',2900,1050,'Main'),('Notify','sendTask','Trả kết quả tiền và handoff PROC-006',3150,1050,'Main'),('End','endEvent','Đã ghi thu, chưa tự giao hàng',3400,1050,'Main'),('Decline','sendTask','Trả thất bại xác nhận, không tự hủy đơn',2150,650,'Main'),('FailEnd','endEvent','Không ghi thu mới',2400,650,'Main'),('Existing','sendTask','Trả khoản đã ghi, không nhân hiệu ứng',2150,1280,'Main'),('OldEnd','endEvent','Dùng kết quả cùng khoản',2150,1440,'Main'),('SavedUnclear','serviceTask','Giữ nguồn thu, tra việc ghi còn chưa rõ',2400,1490,'Main'),('SavedEnd','endEvent','Chưa xác nhận ghi nội bộ',2650,1490,'Main'),('Investigate','userTask','Kiểm nguồn / sai số / lệch thứ tự',1900,1790,'Ops'),('InvestigateEnd','endEvent','Có việc kiểm, không ghi thu giả',2150,1790,'Ops'),('Review','userTask','Xử lý muộn / hết giữ theo OQ-019',2900,1790,'Ops'),('ReviewEnd','endEvent','Giữ khoản thu, chờ xử lý cấp / hoàn',3150,1790,'Ops')]:m.node(*a)
    for s,t in [('Start','Load'),('Load','Method'),('COD','CODSource'),('Obligation','ObReply'),('ObReply','ObEnd'),('Lookup','Attempt'),('Send','Receive'),('Unclear','Wait'),('Ingest','Classify'),('Persist','Saved'),('Eligibility','Ready'),('Notify','End'),('Decline','FailEnd'),('SavedUnclear','SavedEnd'),('Investigate','InvestigateEnd'),('Review','ReviewEnd')]:m.flow(s,t)
    m.flow('Existing','OldEnd',side1='b',side2='t')
    m.flow('Method','COD','COD');m.flow('Method','Lookup','Online mock',side1='b',via=[(650,1050)],label=[665,850,140,35])
    m.flow('Method','Cash','Quầy / nguồn khác cần kiểm',start_override=(638,443),via=[(575,443),(575,1790)],default=True,label=[375,1520,190,40])
    m.flow('CODSource','Ingest','Có nguồn tiền về',side1='r',side2='l',via=[(1520,430),(1520,1050)],label=[1535,835,150,35])
    m.flow('CODSource','Obligation','Chưa có / chưa rõ',side1='b',side2='t',default=True,label=[1165,530,150,35])
    m.flow('Attempt','Ingest','Có kết quả để kiểm')
    m.flow('Attempt','Send','Chắc chắn chưa có, đủ điều kiện',side1='b',side2='t',label=[1170,1150,190,40])
    m.flow('Attempt','Unclear','Chưa rõ / không đủ điều kiện',start_override=(1138,1063),side2='t',via=[(1040,1063),(1040,1420),(900,1420)],default=True,label=[850,1360,185,40])
    m.flow('Receive','Ingest',side1='r',side2='b',via=[(1650,1280)])
    m.flow('Cash','Ingest',side1='r',side2='l',via=[(1550,1790),(1550,1050)])
    m.flow('Classify','Persist','Thu mới đã xác nhận')
    m.flow('Classify','Decline','Thất bại đã rõ',side1='t',via=[(1900,650)],label=[1920,850,150,35])
    m.flow('Classify','Existing','Cùng khoản đã ghi',side1='b',via=[(1900,1280)],label=[1710,1175,180,35])
    m.flow('Classify','Investigate','Khác / chưa rõ / lệch',start_override=(1912,1063),side2='t',via=[(2000,1063),(2000,1700),(1900,1700)],default=True,label=[1810,1580,180,40])
    m.flow('Saved','Eligibility','Đã ghi');m.flow('Saved','SavedUnclear','Chưa rõ',side1='b',side2='t',default=True,label=[2415,1390,130,35])
    m.flow('Ready','Notify','Đủ');m.flow('Ready','Review','Không đủ / hết giữ / chưa rõ',side1='b',side2='t',default=True,label=[2920,1600,190,40])
    return m


def manual_confirmation():
    m=model(6,'as-is','PROC-006 AS-IS — Xác nhận và bàn giao thủ công',2500,
            [('Ops','ORD / bán hàng / quản lý đối chiếu — SH-005 / SH-003 / SH-002',250,800),('Warehouse','Kho xác minh SKU — SH-004',1050,380)],
            'MÔ PHỎNG: đọc đúng bản phiếu / tin, hỏi kho và điều kiện tiền theo phương thức. Chưa có version guard hoặc trạng thái số MODEVA. Sửa / thông tin mâu thuẫn phải ghi việc kiểm; phiếu đã bàn giao không được sửa ngầm, gửi lại cần tra trước ghi thêm.')
    for a in [('Start','startEvent','Có việc xác nhận / thông tin gửi lại',160,430,'Ops'),('Read','manualTask','Đọc phiếu / tin và người phụ trách',400,430,'Ops'),('Lookup','manualTask','Tra bản đã gửi / việc đã ghi',650,430,'Ops'),('Repeat','exclusiveGateway','Đã đối chiếu cùng kết quả?',900,430,'Ops'),('Existing','manualTask','Đọc kết quả / việc chờ đã có',1150,430,'Ops'),('OldEnd','endEvent','Không ghi thêm xác nhận',1400,430,'Ops'),('Stock','manualTask','Kiểm lại SKU / lượng theo phiếu',900,1200,'Warehouse'),('Enough','exclusiveGateway','Kho báo đủ / đã rõ?',1150,1200,'Warehouse'),('Review','manualTask','Rà bản / khách / tiền theo phương thức',1150,840,'Ops'),('Ready','exclusiveGateway','Đủ căn cứ nhận xử lý?',1400,840,'Ops'),('Confirm','manualTask','Ghi xác nhận / bản / người xử lý',1650,840,'Ops'),('Notify','sendTask','Trao đổi bản chốt cho khách / kho',1900,840,'Ops'),('End','endEvent','Đã ghi / gửi thông tin thủ công',2150,840,'Ops'),('Hold','manualTask','Ghi thiếu / sửa / cần người kiểm',1400,1000,'Ops'),('HoldEnd','endEvent','Có việc chờ, chưa chốt thêm',1650,1000,'Ops'),('Short','sendTask','Báo thiếu / chưa rõ đúng SKU',1400,1200,'Warehouse'),('ShortEnd','endEvent','Chưa hứa tiếp',1650,1200,'Warehouse')]:m.node(*a)
    for s,t in [('Start','Read'),('Read','Lookup'),('Lookup','Repeat'),('Existing','OldEnd'),('Stock','Enough'),('Review','Ready'),('Confirm','Notify'),('Notify','End'),('Hold','HoldEnd'),('Short','ShortEnd')]:m.flow(s,t)
    m.flow('Repeat','Existing','Đã rõ cùng việc');m.flow('Repeat','Stock','Mới / cần kiểm',side1='b',side2='t',default=True,label=[720,800,160,35])
    m.flow('Enough','Review','Báo đủ',side1='t',side2='b',label=[1170,1080,130,35]);m.flow('Enough','Short','Thiếu / chưa rõ',default=True)
    m.flow('Ready','Confirm','Đủ');m.flow('Ready','Hold','Chưa đủ / có thay đổi',side1='b',side2='t',default=True,label=[1420,915,175,35])
    external_label(m,'Enough',[1190,1110,180,35])
    return m


def confirmation():
    m=model(6,'to-be','PROC-006 TO-BE — Xác nhận đúng bản, sửa có kiểm và bàn giao',3000,
            [('Main','Ứng dụng MODEVA — quyền / phiên bản / lịch sử, Proposed',250,1270),('Ops','ORD / bán hàng / người xét hợp lệ — SH-005 / SH-003 / SH-002',1520,480)],
            'MÔ PHỎNG Proposed: Confirmed chỉ khi bản/quyền/khách/điều kiện tiền và cam kết PROC-007 hợp lệ tại lúc ghi. Không giữ thêm vì xác nhận lại. Sửa cần căn cứ/đồng ý/duyệt đúng bản và tác động đồng bộ. Chưa rõ ghi xác nhận/bàn giao phải tra, không nhân hiệu ứng. Chưa TTL/quyền/state matrix baseline.')
    for a in [('Start','startEvent','Có việc xác nhận / gửi lại / sửa',160,430,'Main'),('Load','serviceTask','Tra bản / quyền / tham chiếu việc',400,430,'Main'),('Outcome','exclusiveGateway','Kết quả cùng việc đã rõ?',650,430,'Main'),('Existing','sendTask','Trả bản / kết quả / việc chờ đã có',900,430,'Main'),('OldEnd','endEvent','Không xác nhận hay giao lặp',1150,430,'Main'),('Wait','serviceTask','Ghi việc xác minh, không áp lại',900,650,'Main'),('WaitEnd','endEvent','Chưa rõ kết quả cũ',1150,650,'Main'),('Review','userTask','Rà nội dung / việc chờ với khách',650,1660,'Ops'),('Action','exclusiveGateway','Lựa chọn xử lý?',900,1660,'Ops'),('Propose','userTask','Đề nghị sửa trước / sau / lý do',1150,1660,'Ops'),('Permission','serviceTask','Kiểm quyền / mốc / bản / căn cứ sửa',1150,1240,'Main'),('Allowed','exclusiveGateway','Đủ điều kiện áp sửa?',1400,1240,'Main'),('Apply','serviceTask','Áp bản sửa / tác động đồng bộ có căn cứ',1650,1240,'Main'),('Applied','exclusiveGateway','Kết quả sửa đã rõ?',1900,1240,'Main'),('Pending','serviceTask','Ghi việc tra sửa theo tham chiếu',1900,1420,'Main'),('PendingEnd','endEvent','Chưa xác nhận bản sửa',2150,1420,'Main'),('Hold','userTask','Chờ người xét / xác minh đúng bản',1400,1780,'Ops'),('HoldEnd','endEvent','Không sửa ngoài quyền',1650,1780,'Ops'),('Stop','userTask','Ghi dừng / chuyển yêu cầu hủy riêng',900,1860,'Ops'),('StopEnd','endEvent','Không tự hủy / nhả / hoàn',1150,1860,'Ops'),('Check','serviceTask','Rà bản / quyền / khách / tiền / tồn',900,950,'Main'),('Ready','exclusiveGateway','Đủ điều kiện xác nhận?',1150,950,'Main'),('Confirm','serviceTask','Chốt Confirmed nếu bản còn hợp lệ',1400,950,'Main'),('Saved','exclusiveGateway','Kết quả xác nhận đã rõ?',1650,950,'Main'),('Handoff','serviceTask','Ghi việc soạn / bản hiệu lực PROC-008',1900,950,'Main'),('Sent','exclusiveGateway','Bàn giao đã được ghi nhận?',2150,950,'Main'),('Reply','sendTask','Trả bản xác nhận / người phụ trách',2400,950,'Main'),('End','endEvent','Đã xác nhận và ghi việc tiếp',2650,950,'Main'),('Missing','serviceTask','Ghi điều thiếu / người kiểm / tham chiếu',1150,1100,'Main'),('MissingEnd','endEvent','Chưa Confirmed mới',1400,1100,'Main'),('Recheck','serviceTask','Tra kết quả xác nhận gốc',1650,650,'Main'),('RecheckEnd','endEvent','Chưa rõ, không bàn giao mù',1900,650,'Main'),('HandoffPending','serviceTask','Tra bàn giao, giữ Confirmed đã biết',2150,1100,'Main'),('HandoffEnd','endEvent','Có việc chờ bàn giao',2400,1100,'Main')]:m.node(*a)
    for s,t in [('Start','Load'),('Load','Outcome'),('Existing','OldEnd'),('Wait','WaitEnd'),('Review','Action'),('Propose','Permission'),('Permission','Allowed'),('Apply','Applied'),('Pending','PendingEnd'),('Hold','HoldEnd'),('Stop','StopEnd'),('Check','Ready'),('Confirm','Saved'),('Handoff','Sent'),('Reply','End'),('Missing','MissingEnd'),('Recheck','RecheckEnd'),('HandoffPending','HandoffEnd')]:m.flow(s,t,**({'side1':'t','side2':'b'} if (s,t)==('Propose','Permission') else {}))
    m.flow('Outcome','Existing','Đã rõ cùng việc');m.flow('Outcome','Wait','Chưa rõ / xung đột',start_override=(662,443),via=[(770,443),(770,650)],default=True,label=[785,550,175,35])
    m.flow('Outcome','Review','Chưa xử lý, được xem xét',side1='b',side2='t',label=[450,1410,190,40])
    m.flow('Action','Check','Xem xét xác nhận',side1='t',side2='b',label=[920,1380,175,35]);m.flow('Action','Propose','Cần sửa')
    m.flow('Action','Stop','Dừng / yêu cầu khác',side1='b',side2='t',default=True,label=[715,1750,175,35])
    m.flow('Allowed','Apply','Đủ căn cứ');m.flow('Allowed','Hold','Chưa đủ / thiếu người xét',side1='b',side2='t',default=True,label=[1415,1600,180,35])
    m.flow('Applied','Check','Đã rõ, rà lại toàn bộ',start_override=(1888,1253),side2='l',via=[(1800,1253),(1800,1490),(760,1490),(760,950)],label=[1220,1445,170,35])
    m.flow('Applied','Pending','Chưa rõ / lỗi cần kiểm',start_override=(1912,1253),side2='t',via=[(2010,1253),(2010,1350),(1900,1350)],default=True,label=[2025,1290,175,35])
    m.flow('Ready','Confirm','Đủ');m.flow('Ready','Missing','Chưa đủ / không hợp lệ',side1='b',side2='t',default=True,label=[960,1010,175,35])
    m.flow('Saved','Handoff','Đã xác nhận');m.flow('Saved','Recheck','Chưa rõ / xung đột',side1='t',side2='b',default=True,label=[1665,800,175,35])
    m.flow('Sent','Reply','Đã ghi nhận');m.flow('Sent','HandoffPending','Chưa rõ / lỗi',side1='b',side2='t',default=True,label=[2165,1010,150,35])
    external_label(m,'Action',[950,1570,180,35])
    external_label(m,'Saved',[1430,870,190,35])
    return m


BUILDERS={'PROC-004':[manual_order,order],'PROC-005':[manual_payment,payment],'PROC-006':[manual_confirmation,confirmation]}


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--process',choices=BUILDERS);parser.add_argument('--force',action='store_true');args=parser.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected existing {pid}/{path.name}; edit in modeler or explicitly use --force to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes, {len(m.flows)} sequence flows; simulated/non-executable')


if __name__=='__main__':main()
