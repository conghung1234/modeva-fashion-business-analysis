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


BUILDERS={'PROC-007':[manual_inventory,inventory]}


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--process',choices=BUILDERS);parser.add_argument('--force',action='store_true');args=parser.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected existing {pid}/{path.name}; edit or explicitly use --force to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes / {len(m.flows)} sequence flows; simulated/non-executable')


if __name__=='__main__':main()
