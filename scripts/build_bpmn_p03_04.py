"""Bootstrap P03-04 simulated BPMN documents, not application or workflow code."""
import argparse
from build_bpmn_p03_02 import Model, ROOT, sub
from build_bpmn_p03_03 import external_label


def model(number,variant,title,width,lanes,note):
    m=Model(number,variant,title,width,lanes,note)
    m.defs.set('exporterVersion','P03-04 0.1')
    return m


def manual_inventory():
    m=model(7,'as-is','PROC-007 AS-IS — Tra / dành / nhả hàng thủ công',2700,
            [('Sales','Bán hàng / tư vấn — SH-003',250,510),('Warehouse','Kho — SH-004',760,410),('Ops','Kho / ORD đối chiếu — SH-004 / SH-005',1170,730)],
            'MÔ PHỎNG: bảng/phiếu và hỏi người, chưa khóa tồn số. Tra chưa giữ; ghi dành rời thời điểm đọc có rủi ro hai lời hứa. Nhả chỉ phần chưa xuất có căn cứ; hàng đã xuất cần nhận/kiểm riêng, không cộng lại vì tin hủy. Không chốt TTL hoặc ưu tiên quầy.')
    for a in [('Start','startEvent','Có yêu cầu SKU / giữ / nhả',160,430,'Sales'),('Read','manualTask','Đọc SKU / lượng / phiếu nguồn',400,430,'Sales'),('Lookup','manualTask','Đối chiếu phiếu và tác động đã ghi',650,430,'Sales'),('Action','exclusiveGateway','Loại việc đủ thông tin?',900,430,'Sales'),('Query','manualTask','Tra bảng / hỏi đúng loại lượng',1150,430,'Sales'),('Known','exclusiveGateway','Nguồn đã rõ?',1400,430,'Sales'),('View','sendTask','Báo lượng dự kiến, chưa hứa giữ',1650,430,'Sales'),('ViewEnd','endEvent','Chỉ tra thông tin',1900,430,'Sales'),('Ask','sendTask','Hỏi / kiểm thêm, chưa kết luận',1400,650,'Sales'),('AskEnd','endEvent','Chưa rõ lượng',1650,650,'Sales'),('Check','manualTask','Kiểm đúng SKU / phần đã dành',1150,870,'Warehouse'),('Enough','exclusiveGateway','Đủ và chưa ghi giữ cùng việc?',1400,870,'Warehouse'),('Mark','manualTask','Ghi phần dành theo phiếu / đơn',1650,870,'Warehouse'),('Reply','sendTask','Báo kết quả ghi thủ công',1900,870,'Warehouse'),('End','endEvent','Đã ghi phần dành',2150,870,'Warehouse'),('Short','sendTask','Báo kết quả cũ / thiếu / chưa rõ',1400,1070,'Warehouse'),('ShortEnd','endEvent','Không ghi giữ thêm',1650,1070,'Warehouse'),('Review','manualTask','Đối chiếu căn cứ nhả và vị trí hàng',1150,1290,'Ops'),('ReleaseOK','exclusiveGateway','Đúng phần chưa xuất, chưa nhả?',1400,1290,'Ops'),('Release','manualTask','Ghi nhả phần dành có căn cứ',1650,1290,'Ops'),('RelReply','sendTask','Báo nhả theo phiếu, không nhập hàng',1900,1290,'Ops'),('RelEnd','endEvent','Nhả giữ thủ công',2150,1290,'Ops'),('Hold','manualTask','Tra việc cũ / chờ kiểm nhận riêng',1400,1500,'Ops'),('HoldEnd','endEvent','Không cộng lượng tùy ý',1650,1500,'Ops'),('Bad','manualTask','Ghi thiếu thông tin / việc cần kiểm',900,1680,'Ops'),('BadEnd','endEvent','Chưa áp tác động',1150,1680,'Ops')]:m.node(*a)
    for s,t in [('Start','Read'),('Read','Lookup'),('Lookup','Action'),('Query','Known'),('View','ViewEnd'),('Ask','AskEnd'),('Check','Enough'),('Mark','Reply'),('Reply','End'),('Short','ShortEnd'),('Review','ReleaseOK'),('Release','RelReply'),('RelReply','RelEnd'),('Hold','HoldEnd'),('Bad','BadEnd')]:m.flow(s,t)
    m.flow('Action','Query','Tra');m.flow('Action','Check','Giữ',side1='b',via=[(900,870)],label=[915,650,110,35])
    m.flow('Action','Review','Nhả',start_override=(888,443),via=[(820,443),(820,1290)],label=[835,1130,110,35])
    m.flow('Action','Bad','Khác / thiếu',start_override=(887,417),side2='l',via=[(770,417),(770,1680)],default=True,label=[600,1550,150,35])
    m.flow('Known','View','Đã rõ');m.flow('Known','Ask','Chưa rõ',side1='b',side2='t',default=True,label=[1420,540,130,35])
    m.flow('Enough','Mark','Đủ căn cứ');m.flow('Enough','Short','Cũ / thiếu / chưa rõ',side1='b',side2='t',default=True,label=[1420,960,165,35])
    m.flow('ReleaseOK','Release','Đủ căn cứ');m.flow('ReleaseOK','Hold','Cũ / đã xuất / chưa rõ',side1='b',side2='t',default=True,label=[1420,1390,175,35])
    return m


def inventory():
    m=model(7,'to-be','PROC-007 TO-BE — Cam kết / nhả SKU dùng chung',3200,
            [('Main','Ứng dụng MODEVA — Proposed; SAL / ORD / kho gửi yêu cầu theo quyền',250,1870)],
            'MÔ PHỎNG Proposed. Tra / giỏ chưa giữ. Cam kết ở PROC-004 với snapshot/quota nhất quán; kiểm tại lúc ghi, không âm/không ưu tiên kênh tùy ý. Nhả chỉ phần chưa xuất có căn cứ; bàn giao thật và nhận hàng về là loại biến động khác. Chưa rõ phải tra; TTL/OQ chưa chốt, không workflow execution.')
    for a in [('Start','startEvent','Yêu cầu mới / gửi lại tác động SKU',160,430),('Load','serviceTask','Kiểm quyền / SKU / lượng / tham chiếu',400,430),('Dedup','exclusiveGateway','Tra tác động cùng việc?',650,430),('Action','exclusiveGateway','Loại tác vụ hợp lệ?',900,430),('Old','sendTask','Trả kết quả gốc, không tác động lại',650,650),('OldEnd','endEvent','Dùng kết quả đã có',900,650),('Wait','serviceTask','Ghi việc tra nguồn / cùng tham chiếu',650,850),('WaitEnd','endEvent','Chưa đủ căn cứ tác động',900,850),('Query','serviceTask','Đọc lượng theo loại / nguồn hiện hành',1150,430),('QueryKnown','exclusiveGateway','Nguồn lượng đã rõ?',1400,430),('View','sendTask','Trả có thể hứa dự kiến, chưa giữ',1650,430),('ViewEnd','endEvent','Chỉ tra, không ghi giữ',1900,430),('QueryWait','serviceTask','Ghi nguồn thiếu / lệch cần kiểm',1400,650),('QueryEnd','endEvent','Chưa kết luận lượng',1650,650),('Check','serviceTask','Rà đơn / bản / mốc / SKU / quota',1150,1050),('Eligible','exclusiveGateway','Đủ điều kiện cam kết?',1400,1050),('Commit','serviceTask','Kiểm và dành SKU cùng tạo đơn / quota',1650,1050),('Result','exclusiveGateway','Kết quả cam kết?',1900,1050),('Reply','sendTask','Trả cam kết đã xác nhận',2150,1050),('End','endEvent','Giữ đúng lượng một lần',2400,1050),('Reject','sendTask','Báo không đủ căn cứ / lượng',1400,1250),('NoEnd','endEvent','Không giữ mới',1650,1250),('Pending','serviceTask','Tra kết quả cam kết / ghi việc kiểm',1900,1250),('PendingEnd','endEvent','Chưa rõ, chưa giữ lại',2150,1250),('Short','sendTask','Báo thua tranh chấp / từ chối đã rõ',1900,1440),('ShortEnd','endEvent','Không hứa SKU thiếu',2150,1440),('ReleaseCheck','serviceTask','Rà căn cứ nhả / bản / phần chưa xuất',1150,1660),('ReleaseOK','exclusiveGateway','Đủ điều kiện nhả phần còn giữ?',1400,1660),('Release','serviceTask','Nhả đúng phần giữ, ghi nguồn một lần',1650,1660),('Released','exclusiveGateway','Kết quả nhả đã rõ?',1900,1660),('RelReply','sendTask','Trả lượng nhả, không nhập hàng',2150,1660),('RelEnd','endEvent','Đã nhả giữ có căn cứ',2400,1660),('RelReject','sendTask','Báo cũ / không hợp lệ / qua kiểm nhận',1400,1870),('RelNoEnd','endEvent','Không cộng lượng mới',1650,1870),('RelPending','serviceTask','Tra nhả gốc / ghi việc chờ',1900,1870),('RelWait','endEvent','Chưa áp nhả mới, cần tra',2150,1870)]:m.node(*a)
    for s,t in [('Start','Load'),('Load','Dedup'),('Old','OldEnd'),('Wait','WaitEnd'),('Query','QueryKnown'),('View','ViewEnd'),('QueryWait','QueryEnd'),('Check','Eligible'),('Commit','Result'),('Reply','End'),('Reject','NoEnd'),('Pending','PendingEnd'),('Short','ShortEnd'),('ReleaseCheck','ReleaseOK'),('Release','Released'),('RelReply','RelEnd'),('RelReject','RelNoEnd'),('RelPending','RelWait')]:m.flow(s,t)
    m.flow('Dedup','Action','Chắc chắn chưa áp')
    m.flow('Dedup','Old','Có kết quả cùng việc',side1='b',side2='t',label=[665,540,175,35])
    m.flow('Dedup','Wait','Chưa rõ / đầu vào sai',start_override=(638,443),side2='l',via=[(550,443),(550,850)],default=True,label=[355,740,180,35])
    m.flow('Action','Query','Tra lượng');m.flow('Action','Check','Cam kết hợp lệ',side1='b',via=[(900,520),(1020,520),(1020,1050)],label=[1035,940,155,35])
    m.flow('Action','ReleaseCheck','Nhả / tác vụ cần kiểm',start_override=(888,443),via=[(820,443),(820,1660)],default=True,label=[630,1500,175,35])
    m.flow('QueryKnown','View','Rõ');m.flow('QueryKnown','QueryWait','Chưa rõ / lệch',side1='b',side2='t',default=True,label=[1420,540,140,35])
    m.flow('Eligible','Commit','Đủ căn cứ');m.flow('Eligible','Reject','Thiếu / không hợp lệ',side1='b',side2='t',default=True,label=[1420,1140,165,35])
    m.flow('Result','Reply','Hoàn tất đã rõ');m.flow('Result','Pending','Chưa rõ',side1='b',side2='t',default=True,label=[1920,1150,130,35])
    m.flow('Result','Short','Từ chối đã xác nhận',start_override=(1888,1063),side2='l',via=[(1800,1063),(1800,1440)],label=[1605,1380,180,35])
    m.flow('ReleaseOK','Release','Đủ căn cứ');m.flow('ReleaseOK','RelReject','Không đủ / đã xuất / cũ',side1='b',side2='t',default=True,label=[1420,1760,180,35])
    m.flow('Released','RelReply','Nhả đã xác nhận');m.flow('Released','RelPending','Chưa rõ / bị chặn',side1='b',side2='t',default=True,label=[1920,1760,155,35])
    return m


def carrier_pool(m,bottom):
    sub(m.collab,'bpmn:participant',{'id':m.id('Pool_Carrier'),'name':'Đơn vị vận chuyển — SH-007, chỉ mô phỏng black-box'})
    m.shape(m.id('Pool_Carrier'),[40,bottom+140,m.width-80,80],horizontal=True)
    for suffix,source,target,x,name in [('Request','Pool_Shop','Pool_Carrier',m.width-700,'Yêu cầu / dữ liệu kiện / tra cứu mô phỏng'),('Result','Pool_Carrier','Pool_Shop',m.width-350,'Nguồn / kết quả carrier mô phỏng')]:
        fid=m.id('MessageFlow_Carrier_'+suffix)
        sub(m.collab,'bpmn:messageFlow',{'id':fid,'name':name,'sourceRef':m.id(source),'targetRef':m.id(target)})
        points=[(x,bottom),(x,bottom+140)] if suffix=='Request' else [(x,bottom+140),(x,bottom)]
        m.edge(fid,points,[x+12,bottom+45,195,50])


def manual_delivery():
    m=model(8,'as-is','PROC-008 AS-IS — Soạn / bàn giao / tra giao thủ công',3000,
            [('Warehouse','Kho soạn theo phiếu — SH-004',250,510),('Ops','ORD / quản lý theo dõi nguồn — SH-005 / SH-002',760,1050)],
            'MÔ PHỎNG giấy, không carrier thật. Soạn nội bộ chưa xuất giao. Phiếu thay đổi cần kiểm lại; nguồn giao thiếu/trái khách cần người đối chiếu. Giao thất bại chưa có nghĩa hàng đã về/đạt để bán, đã giao chưa là tiền COD về.')
    carrier_pool(m,1810)
    for a in [('Start','startEvent','Có phiếu soạn / nguồn giao mới',160,430,'Warehouse'),('Read','manualTask','Đọc phiếu / bản / người phụ trách',400,430,'Warehouse'),('Type','exclusiveGateway','Việc soạn hay theo dõi?',650,430,'Warehouse'),('Check','manualTask','Kiểm bản / SKU / lượng / phần dành',900,430,'Warehouse'),('Ready','exclusiveGateway','Đúng và đủ căn cứ soạn?',1150,430,'Warehouse'),('Pick','manualTask','Soạn đúng SKU theo phiếu',1400,430,'Warehouse'),('Pack','manualTask','Đóng gói, đối chiếu phiếu hiện hành',1650,430,'Warehouse'),('Missing','manualTask','Dừng, hỏi lại bản / hàng / điều kiện',1150,650,'Warehouse'),('MissingEnd','endEvent','Chưa bàn giao',1400,650,'Warehouse'),('Handoff','manualTask','Đối chiếu và bàn giao trong kịch bản',1900,1000,'Ops'),('Record','manualTask','Ghi kiện / bản / nguồn / mốc bàn giao',2150,1000,'Ops'),('End','endEvent','Đã ghi bàn giao thủ công',2400,1000,'Ops'),('Source','manualTask','Tra nguồn giao / phản ánh khách',900,1000,'Ops'),('Result','exclusiveGateway','Kết quả đủ căn cứ?',1150,1000,'Ops'),('Delivered','manualTask','Ghi nguồn giao, giữ riêng tiền COD',1400,1000,'Ops'),('DeliveredEnd','endEvent','Kết quả giao đã ghi',1650,1000,'Ops'),('Failure','manualTask','Ghi lỗi / phương án / việc nhận kiểm',1150,1250,'Ops'),('FailureEnd','endEvent','Chưa tự hủy / tăng tồn / hoàn',1400,1250,'Ops'),('Wait','manualTask','Giữ các nguồn, giao người kiểm lệch',900,1500,'Ops'),('WaitEnd','endEvent','Chờ có căn cứ',1150,1500,'Ops')]:m.node(*a)
    for s,t in [('Start','Read'),('Read','Type'),('Check','Ready'),('Pick','Pack'),('Handoff','Record'),('Record','End'),('Missing','MissingEnd'),('Source','Result'),('Delivered','DeliveredEnd'),('Failure','FailureEnd'),('Wait','WaitEnd')]:m.flow(s,t)
    m.flow('Type','Check','Soạn');m.flow('Type','Source','Nguồn / cần kiểm',side1='b',via=[(650,1000)],default=True,label=[665,850,165,35])
    m.flow('Ready','Pick','Đủ');m.flow('Ready','Missing','Thiếu / bản khác',side1='b',side2='t',default=True,label=[1170,540,145,35])
    m.flow('Pack','Handoff',side1='b',side2='t',via=[(1650,780),(1900,780)])
    m.flow('Result','Delivered','Giao đã rõ');m.flow('Result','Failure','Thất bại / hàng về',side1='b',side2='t',label=[1170,1120,160,35])
    m.flow('Result','Wait','Chưa rõ / trái nguồn',start_override=(1138,1013),side2='t',via=[(1020,1013),(1020,1400),(900,1400)],default=True,label=[835,1360,175,35])
    external_label(m,'Start',[105,455,190,45])
    return m


def delivery():
    m=model(8,'to-be','PROC-008 TO-BE — Đúng bản / bàn giao / nguồn giao có căn cứ',3600,
            [('Main','Ứng dụng MODEVA — Proposed, nguồn carrier chỉ mock',250,1290),('Warehouse','Kho soạn / đóng gói — SH-004',1540,460),('Ops','ORD / quản lý xử lý bàn giao / giao lỗi / tranh lệch — SH-005 / SH-002',2000,700)],
            'MÔ PHỎNG: quyền bàn giao và hủy phải loại trừ tác động mâu thuẫn; đang bàn giao/chưa rõ là việc cần xác minh, không trạng thái đơn thứ chín. Xuất và kết thúc phần giữ một lần theo bằng chứng; không nhả rồi cộng hàng. Nguồn giao khác thu COD; giao lỗi/hàng về phải nhận kiểm riêng, không tự sẵn bán/hoàn.')
    carrier_pool(m,2700)
    for a in [('Start','startEvent','Việc soạn / gửi lại / sự kiện giao',160,430,'Main'),('Load','serviceTask','Tra quyền / đơn / bản / kiện / tham chiếu',400,430,'Main'),('Dedup','exclusiveGateway','Tra kết quả cùng việc?',650,430,'Main'),('Type','exclusiveGateway','Nhánh nghiệp vụ hợp lệ?',900,430,'Main'),('Old','sendTask','Trả kết quả / việc chờ đã có',650,650,'Main'),('OldEnd','endEvent','Không gửi / xuất / ghi lặp',900,650,'Main'),('Wait','serviceTask','Ghi việc tra nguồn / thao tác gốc',650,850,'Main'),('WaitEnd','endEvent','Chưa áp lại tác động',900,850,'Main'),('Check','serviceTask','Rà bản / cam kết / tiền / yêu cầu hủy',1150,430,'Main'),('Ready','exclusiveGateway','Đủ điều kiện soạn?',1400,430,'Main'),('Missing','serviceTask','Ghi thiếu / bản đổi / việc cần kiểm',1650,430,'Main'),('MissingEnd','endEvent','Chưa bàn giao mới',1900,430,'Main'),('POS','serviceTask','Chuyển giao quầy theo PROC-015',1150,650,'Main'),('POSEnd','endEvent','Không ép tạo chuyến carrier',1400,650,'Main'),('Pick','userTask','Soạn đúng SKU / lượng / bản',1150,1700,'Warehouse'),('Pack','userTask','Đóng gói và đối chiếu bản hiệu lực',1400,1700,'Warehouse'),('Claim','serviceTask','Rà lại / chốt quyền bàn giao theo bản',1400,1350,'Main'),('Allowed','exclusiveGateway','Đủ và không xung đột hủy?',1650,1350,'Main'),('Handoff','userTask','Xác nhận bàn giao trong kịch bản',1650,2200,'Ops'),('Record','serviceTask','Ghi nguồn bàn giao / xuất / Shipping',1900,1350,'Main'),('Saved','exclusiveGateway','Ghi tác động bàn giao đã rõ?',2150,1350,'Main'),('Reply','sendTask','Trả kiện / bản / trạng thái có căn cứ',2400,1350,'Main'),('End','endEvent','Bàn giao đã xác nhận, tiền riêng',2650,1350,'Main'),('Hold','serviceTask','Chặn bàn giao mới, ghi lý do / kiểm',1900,1480,'Main'),('HoldEnd','endEvent','Chưa giao thêm',2400,1480,'Main'),('Pending','userTask','Tra bàn giao / xuất gốc còn chưa rõ',2150,2200,'Ops'),('PendingEnd','endEvent','Có thể đã ra shop, không nhả mù',2400,2200,'Ops'),('Event','serviceTask','Đối chiếu nguồn / kiện / bản / thứ tự',1150,1050,'Main'),('Result','exclusiveGateway','Kết quả giao đủ căn cứ?',1400,1050,'Main'),('Write','serviceTask','Ghi nguồn giao / mốc, không thu COD',1650,1050,'Main'),('Written','exclusiveGateway','Ghi kết quả đã rõ?',1900,1050,'Main'),('Info','sendTask','Trả kết quả giao / nghĩa vụ còn lại',2150,1050,'Main'),('InfoEnd','endEvent','Giao có căn cứ, chưa Completed tự động',2400,1050,'Main'),('Unclear','serviceTask','Tra ghi kết quả / giữ việc chờ',1900,1200,'Main'),('UnclearEnd','endEvent','Chưa kết luận ghi nội bộ',2150,1200,'Main'),('Failure','userTask','Ghi lý do, chọn giao lại / chờ / nhận về',1400,2200,'Ops'),('FailureEnd','endEvent','Có việc tiếp, không tự hủy / nhập / hoàn',1400,2400,'Ops'),('Return','userTask','Chuyển nhận / kiểm về PROC-010 / 011',1150,2200,'Ops'),('ReturnEnd','endEvent','Chưa đưa hàng về sẵn bán',1150,2400,'Ops'),('Dispute','userTask','Giữ nguồn / ý khách, kiểm tranh lệch',900,2220,'Ops'),('DisputeEnd','endEvent','Có người kiểm, không xóa một phía',900,2420,'Ops')]:m.node(*a)
    for s,t in [('Start','Load'),('Load','Dedup'),('Old','OldEnd'),('Wait','WaitEnd'),('Check','Ready'),('Missing','MissingEnd'),('POS','POSEnd'),('Pick','Pack'),('Claim','Allowed'),('Record','Saved'),('Reply','End'),('Hold','HoldEnd'),('Pending','PendingEnd'),('Event','Result'),('Write','Written'),('Info','InfoEnd'),('Unclear','UnclearEnd')]:m.flow(s,t)
    for s,t in [('Pack','Claim'),('Failure','FailureEnd'),('Return','ReturnEnd'),('Dispute','DisputeEnd')]:m.flow(s,t,**({'side1':'t','side2':'b'} if s=='Pack' else {'side1':'b','side2':'t'}))
    m.flow('Dedup','Type','Chắc chắn chưa áp');m.flow('Dedup','Old','Đã có cùng kết quả',side1='b',side2='t',label=[665,540,165,35])
    m.flow('Dedup','Wait','Chưa rõ / sai / xung đột',start_override=(638,443),side2='l',via=[(550,443),(550,850)],default=True,label=[350,740,185,35])
    m.flow('Type','Check','Soạn giao carrier');m.flow('Type','Event','Nguồn giao / phản ánh',side1='b',via=[(900,520),(990,520),(990,1050)],label=[805,950,175,35])
    m.flow('Type','POS','Giao quầy',side1='t',via=[(900,320),(1030,320),(1030,650)],label=[1045,550,130,35])
    m.flow('Type','Wait','Khác / thiếu',start_override=(888,443),side2='b',via=[(800,443),(800,950),(650,950)],default=True,label=[815,780,140,35])
    m.flow('Ready','Pick','Đủ',side1='b',side2='l',via=[(1400,520),(1010,520),(1010,1700)],label=[1045,1560,100,35])
    m.flow('Ready','Missing','Chưa đủ',default=True)
    m.flow('Allowed','Handoff','Đủ quyền bàn giao',side1='b',side2='t',label=[1665,1830,100,45])
    m.flow('Allowed','Hold','Bị chặn / bản đổi / chưa rõ',start_override=(1662,1363),via=[(1770,1363),(1770,1480)],default=True,label=[1790,1420,190,35])
    m.flow('Handoff','Record',side1='r',side2='l',via=[(1780,2200),(1780,1350)])
    m.flow('Saved','Reply','Đã ghi nhận');m.flow('Saved','Pending','Chưa rõ / lỗi',side1='b',side2='t',default=True,label=[2170,2050,140,35])
    m.flow('Result','Write','Giao đã xác nhận')
    m.flow('Result','Failure','Giao thất bại',start_override=(1412,1063),side2='t',via=[(1530,1063),(1530,2110),(1400,2110)],label=[1340,1910,175,35])
    m.flow('Result','Return','Nguồn hàng quay về',start_override=(1388,1063),side2='t',via=[(1290,1063),(1290,2030),(1150,2030)],label=[1310,1880,175,35])
    m.flow('Result','Dispute','Chưa rõ / trái nguồn / muộn',start_override=(1388,1037),side2='t',via=[(1250,1037),(1250,2080),(900,2080)],default=True,label=[1060,1800,180,40])
    m.flow('Written','Info','Đã rõ');m.flow('Written','Unclear','Chưa rõ',side1='b',side2='t',default=True,label=[1920,1110,130,35])
    external_label(m,'Type',[760,280,180,35])
    return m


def manual_cancellation():
    m=model(9,'as-is','PROC-009 AS-IS — Nhận hủy / hỏi kho / tra chặn thủ công',2700,
            [('Ops','ORD / quản lý tiếp nhận, liên hệ — SH-005 / SH-002',250,510),('Stock','Kho / ORD đối chiếu tác động — SH-004 / SH-005',760,940)],
            'MÔ PHỎNG giấy: tin xin hủy chưa là hủy xong. Hỏi đúng mốc/phiếu/nguồn; trước xuất chỉ nhả đúng phần giữ, sau xuất phải nhận/kiểm riêng. Nguồn chặn chưa rõ hoặc không chặn được phải báo đúng, chưa cộng tồn/hoàn COD chưa thu; ghi rời có rủi ro hiểu nhầm việc đã xong.')
    carrier_pool(m,1700)
    for a in [('Start','startEvent','Khách / vai trò hợp lệ đề nghị hủy',160,430,'Ops'),('Receive','manualTask','Ghi đơn / lý do / tham chiếu yêu cầu',400,430,'Ops'),('Check','manualTask','Tra phiếu / việc cũ / căn cứ cho phép',650,430,'Ops'),('Eligible','exclusiveGateway','Đủ căn cứ xem xét?',900,430,'Ops'),('Stage','exclusiveGateway','Mốc bàn giao đã rõ?',1150,430,'Ops'),('Refuse','sendTask','Báo không hợp lệ / cần bổ sung',900,650,'Ops'),('RefuseEnd','endEvent','Chưa hủy theo yêu cầu này',1150,650,'Ops'),('Contact','manualTask','Liên hệ / tra nguồn chặn giao giả lập',1400,430,'Ops'),('Result','exclusiveGateway','Kết quả chặn có căn cứ?',1650,430,'Ops'),('Review','manualTask','Đối chiếu và báo kết quả / việc tiếp',1900,430,'Ops'),('ReviewEnd','endEvent','Đã ghi, chưa hứa kho / tiền xong',2150,430,'Ops'),('Fail','sendTask','Báo không chặn được / hướng hậu mãi',1650,650,'Ops'),('FailEnd','endEvent','Không ép hủy thành công',1900,650,'Ops'),('Stock','manualTask','Hỏi kho đúng phần còn giữ / chưa xuất',1150,1000,'Stock'),('CancelOK','exclusiveGateway','Đủ căn cứ hủy trước giao?',1400,1000,'Stock'),('Cancel','manualTask','Ghi hủy / nhả giữ đúng phần theo phiếu',1650,1000,'Stock'),('Reply','sendTask','Báo kết quả và nghĩa vụ tiền còn lại',1900,1000,'Stock'),('End','endEvent','Đã ghi hủy thủ công',2150,1000,'Stock'),('Wait','manualTask','Giữ yêu cầu / nguồn / người kiểm',1400,1280,'Stock'),('WaitEnd','endEvent','Chưa rõ, chưa nhả / hoàn mù',1650,1280,'Stock')]:m.node(*a)
    for s,t in [('Start','Receive'),('Receive','Check'),('Check','Eligible'),('Contact','Result'),('Review','ReviewEnd'),('Refuse','RefuseEnd'),('Fail','FailEnd'),('Stock','CancelOK'),('Cancel','Reply'),('Reply','End'),('Wait','WaitEnd')]:m.flow(s,t)
    m.flow('Eligible','Stage','Đủ');m.flow('Eligible','Refuse','Không đủ / sai quyền',side1='b',side2='t',default=True,label=[920,555,100,50])
    m.flow('Stage','Contact','Đã bàn giao');m.flow('Stage','Stock','Chắc chắn chưa giao',side1='b',side2='t',via=[(1150,520),(1260,520),(1260,900),(1150,900)],label=[1275,830,175,35])
    m.flow('Stage','Wait','Chưa rõ',start_override=(1138,443),side2='l',via=[(1030,443),(1030,1280)],default=True,label=[850,1150,155,35])
    m.flow('Result','Review','Có nguồn để xét');m.flow('Result','Fail','Không chặn được',side1='b',side2='t',label=[1670,540,155,35])
    m.flow('Result','Wait','Chưa rõ / trái nguồn',start_override=(1638,443),side2='t',via=[(1550,443),(1550,1160),(1400,1160)],default=True,label=[1565,1140,175,35])
    m.flow('CancelOK','Cancel','Đủ');m.flow('CancelOK','Wait','Thiếu / đã giao / cũ',side1='b',side2='t',default=True,label=[1210,1080,175,35])
    external_label(m,'Start',[105,455,190,45])
    return m


def cancellation():
    m=model(9,'to-be','PROC-009 TO-BE — Yêu cầu hủy khác kết quả / kho / tiền',3950,
            [('Main','Ứng dụng MODEVA — Proposed, quyền / bản / tác động một lần',250,1710),('Ops','ORD / kho / người xét hợp lệ — SH-005 / SH-004 / SH-002',1960,650)],
            'MÔ PHỎNG: không Cancelled chỉ vì nhận đề nghị/chặn giao. Hủy trước bàn giao cần tái kiểm/loại trừ quyền giao, nhả đúng R chưa xuất/quota theo policy; sau bàn giao xét theo nguồn, nhận/kiểm/tiền là nghĩa vụ riêng. Chưa rõ không nhả/hoàn/gửi lại mù. Mapping state/quyền/TTL/refund chưa baseline.')
    carrier_pool(m,2610)
    for a in [('Start','startEvent','Đề nghị / gửi lại / nguồn kết quả hủy',160,430,'Main'),('Receive','serviceTask','Ghi yêu cầu / lý do / tham chiếu gốc',400,430,'Main'),('Lookup','serviceTask','Tra quyền / kết quả cùng việc / bản',650,430,'Main'),('Outcome','exclusiveGateway','Kết quả cùng việc đã rõ?',900,430,'Main'),('Old','sendTask','Trả kết quả / nghĩa vụ chờ đã có',1150,430,'Main'),('OldEnd','endEvent','Không hủy / nhả / hoàn lặp',1400,430,'Main'),('Wait','serviceTask','Ghi việc tra yêu cầu / nguồn gốc',1150,650,'Main'),('WaitEnd','endEvent','Chưa áp lại tác động',1400,650,'Main'),('Check','serviceTask','Rà quyền / bản / ý định / mốc / nguồn',900,1050,'Main'),('Eligible','exclusiveGateway','Đủ căn cứ xử lý yêu cầu?',1150,1050,'Main'),('Stage','exclusiveGateway','Mốc bàn giao có căn cứ?',1400,1050,'Main'),('Reject','sendTask','Báo từ chối / thiếu căn cứ, giữ yêu cầu',1150,1250,'Main'),('RejectEnd','endEvent','Không hủy ngoài điều kiện',1400,1250,'Main'),('Withdraw','serviceTask','Ghi việc rút đề nghị / rà tác động đã có',1150,850,'Main'),('WithdrawEnd','endEvent','Chưa tự đảo kết quả đơn',1400,850,'Main'),('CancelPre','serviceTask','Tái kiểm mốc / hủy / nhả R-quota nhất quán',1650,1050,'Main'),('PreResult','exclusiveGateway','Kết quả hủy trước giao?',1900,1050,'Main'),('Work','serviceTask','Giữ kết quả hủy / giao việc tiền nếu cần',2150,1050,'Main'),('Reply','sendTask','Trả hủy đã rõ, tiền / việc còn riêng',2400,1050,'Main'),('End','endEvent','Đã hủy có căn cứ, chưa hoàn tự động',2650,1050,'Main'),('Pending','serviceTask','Tra tác động gốc / ghi lý do bị chặn',1900,1250,'Main'),('PendingEnd','endEvent','Chưa hủy mới, không nhả lại',2150,1250,'Main'),('Await','serviceTask','Tra bàn giao bất định, chặn tác động trái',1400,1430,'Main'),('AwaitEnd','endEvent','Chưa kết luận trước / sau giao',1650,1430,'Main'),('StopLookup','serviceTask','Tra việc chặn giao / kết quả gốc',1400,1630,'Main'),('NeedSend','exclusiveGateway','Đã có nguồn / được gửi mới?',1650,1630,'Main'),('Send','sendTask','Gửi yêu cầu chặn mock một lần',1650,1830,'Main'),('Source','serviceTask','Đọc / tra kết quả khớp tham chiếu',1900,1630,'Main'),('CarrierResult','exclusiveGateway','Nguồn chặn / hoàn đủ căn cứ?',2150,1630,'Main'),('NoStop','sendTask','Báo không chặn được, hậu mãi theo điều kiện',2150,1830,'Main'),('NoStopEnd','endEvent','Không ép Cancelled',2400,1830,'Main'),('Follow','userTask','Kiểm nguồn / việc chưa rõ với các bên',2150,2230,'Ops'),('FollowEnd','endEvent','Có người theo dõi, chưa hứa hủy',2400,2230,'Ops'),('Assess','userTask','Xét kết quả / bản / hàng / nghĩa vụ tiền',2400,2230,'Ops'),('CloseOK','exclusiveGateway','Đủ căn cứ chuyển trạng thái hủy?',2650,1630,'Main'),('WriteAfter','serviceTask','Ghi hủy theo căn cứ, giữ việc nhận kiểm / tiền',2900,1630,'Main'),('AfterSaved','exclusiveGateway','Ghi kết quả hủy đã rõ?',3150,1630,'Main'),('AfterReply','sendTask','Trả kết quả và nghĩa vụ còn chờ',3400,1630,'Main'),('AfterEnd','endEvent','Đã ghi hủy, kho / tiền chưa tự xong',3650,1630,'Main'),('Conditions','serviceTask','Ghi điều thiếu / giao nhận kiểm hoặc hậu mãi',2650,1830,'Main'),('ConditionsEnd','endEvent','Chưa đủ để Cancelled',2900,1830,'Main'),('AfterPending','serviceTask','Tra ghi hủy gốc / giữ các nghĩa vụ',3150,1830,'Main'),('AfterPendingEnd','endEvent','Chưa rõ kết quả ghi',3400,1830,'Main')]:m.node(*a)
    # Keep follow-up result separate from the decision task on the same row.
    m.move('FollowEnd',2400,2440)
    for s,t in [('Start','Receive'),('Receive','Lookup'),('Lookup','Outcome'),('Old','OldEnd'),('Wait','WaitEnd'),('Check','Eligible'),('Reject','RejectEnd'),('Withdraw','WithdrawEnd'),('CancelPre','PreResult'),('Work','Reply'),('Reply','End'),('Pending','PendingEnd'),('Await','AwaitEnd'),('StopLookup','NeedSend'),('Source','CarrierResult'),('NoStop','NoStopEnd'),('WriteAfter','AfterSaved'),('AfterReply','AfterEnd'),('Conditions','ConditionsEnd'),('AfterPending','AfterPendingEnd')]:m.flow(s,t)
    m.flow('Follow','FollowEnd',side1='b',side2='l',via=[(2150,2440)])
    m.flow('Outcome','Old','Có kết quả cùng việc');m.flow('Outcome','Check','Chắc chắn chưa xử lý',side1='b',side2='t',label=[715,900,175,35])
    m.flow('Outcome','Wait','Chưa rõ / xung đột',start_override=(912,443),via=[(1020,443),(1020,650)],default=True,label=[1035,540,165,35])
    m.flow('Eligible','Stage','Đủ căn cứ hủy');m.flow('Eligible','Withdraw','Đề nghị rút',side1='t',side2='b',label=[1170,930,140,35])
    m.flow('Eligible','Reject','Không đủ / sai quyền',side1='b',side2='t',default=True,label=[1170,1140,100,50])
    m.flow('Stage','CancelPre','Chắc chắn chưa bàn giao')
    m.flow('Stage','StopLookup','Đã bàn giao',side1='b',side2='t',via=[(1400,1110),(1500,1110),(1500,1510),(1400,1510)],label=[1420,1520,150,35])
    m.flow('Stage','Await','Chưa rõ / đang bàn giao',start_override=(1388,1063),via=[(1280,1063),(1280,1430)],default=True,label=[1080,1360,185,35])
    m.flow('PreResult','Work','Đã hủy nhất quán');m.flow('PreResult','Pending','Chưa rõ / bị chặn',side1='b',side2='t',default=True,label=[1920,1140,155,35])
    m.flow('NeedSend','Source','Có kết quả để kiểm');m.flow('NeedSend','Send','Chưa gửi, đủ điều kiện',side1='b',side2='t',label=[1670,1720,170,35])
    m.flow('NeedSend','Follow','Chưa rõ / chưa đủ để gửi',start_override=(1638,1643),side2='l',via=[(1530,1643),(1530,2230)],default=True,label=[1330,2110,185,35])
    m.flow('Send','Source',side1='r',side2='b',via=[(1900,1830)])
    m.flow('CarrierResult','Assess','Có nguồn để xét',side1='r',side2='l',via=[(2280,1630),(2280,2230)],label=[2295,2100,150,35])
    m.flow('CarrierResult','NoStop','Không chặn được',side1='b',side2='t',label=[1960,1720,175,35])
    m.flow('CarrierResult','Follow','Chưa rõ / trái nguồn / muộn',start_override=(2162,1643),side2='t',via=[(2250,1643),(2250,2130),(2150,2130)],default=True,label=[1960,2010,175,45])
    m.flow('Assess','CloseOK',side1='r',side2='l',via=[(2530,2230),(2530,1630)])
    m.flow('CloseOK','WriteAfter','Đủ');m.flow('CloseOK','Conditions','Chưa đủ / cần hậu mãi',side1='b',side2='t',default=True,label=[2670,1720,175,35])
    m.flow('AfterSaved','AfterReply','Đã rõ');m.flow('AfterSaved','AfterPending','Chưa rõ / xung đột',side1='b',side2='t',default=True,label=[3170,1720,170,35])
    external_label(m,'Eligible',[960,970,170,35])
    return m


BUILDERS={'PROC-007':[manual_inventory,inventory],'PROC-008':[manual_delivery,delivery],'PROC-009':[manual_cancellation,cancellation]}


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--process',choices=BUILDERS);parser.add_argument('--force',action='store_true');args=parser.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected existing {pid}/{path.name}; edit or explicitly use --force to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes / {len(m.flows)} sequence flows; simulated/non-executable')


if __name__=='__main__':main()
