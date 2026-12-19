"""Bootstrap simulated P03-03 process documents; never execute a business workflow."""
import argparse
from build_bpmn_p03_02 import Model, ROOT, sub, tag


def model(number, variant, title, width, lanes, note):
    m = Model(number, variant, title, width, lanes, note)
    m.defs.set('exporterVersion', 'P03-03 0.1')
    return m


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


BUILDERS={'PROC-004':[manual_order,order]}


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--process',choices=BUILDERS);parser.add_argument('--force',action='store_true');args=parser.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected existing {pid}/{path.name}; edit in modeler or explicitly use --force to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes, {len(m.flows)} sequence flows; simulated/non-executable')


if __name__=='__main__':main()
