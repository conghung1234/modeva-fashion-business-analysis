"""Bootstrap P03-06 simulated BPMN documentation; never an application/engine."""
import argparse
from build_bpmn_p03_02 import ROOT
from build_bpmn_p03_03 import external_label
from build_bpmn_p03_05 import model as base_model, stage, advance


def model(number,variant,title,height,note,width=3200):
    m=base_model(number,variant,title,height,'Bên yêu cầu / cung cấp thông tin',note,width)
    m.defs.set('exporterVersion','P03-06 0.1')
    return m


def promotions(variant):
    manual=variant=='as-is';k='manualTask' if manual else 'userTask';s='manualTask' if manual else 'serviceTask'
    m=model(13,variant,'PROC-013 '+variant.upper()+' — Khuyến mãi / giá / lượt dùng',2450,
            'MÔ PHỎNG. Ba loại việc cùng nguồn: cấu hình, báo giá/chốt, xét khôi phục. Core một mã cấp đơn với tương thích giảm sản phẩm; stacking full scope cần bảng tổ hợp/thứ tự/cap/phân bổ. Báo giá không chiếm quota. Chốt cùng đơn/SKU; gửi lại hoặc hủy/hoàn không tự tăng lượt. Policy/rounding/TTL chưa chốt.')
    nodes=[('Start','startEvent','Có việc chương trình / mã / lượt dùng',160,430),('Load',k,'Tra quyền / bản / chương trình / việc gốc',400,430),('Type','exclusiveGateway','Loại việc đủ thông tin?',650,430),
           ('Config',k,'Owner / QL: rà điều kiện, tương thích, phạm vi',900,430),('ConfigOK','exclusiveGateway','Đủ quyền / bộ rule rõ?',1200,430),('Save',k if manual else 'serviceTask','Ghi phiên bản / hiệu lực, giữ lịch sử',1450,430),('Saved','exclusiveGateway','Kết quả ghi đã rõ?',1700,430),('ConfigReply',k,'Báo phiên bản và phạm vi dùng',1950,430),('ConfigEnd','endEvent','Chương trình có nguồn',2200,430),
           ('ConfigHold',k,'Owner / QL: bổ sung rule / quyền, chưa công bố',1200,650),('ConfigWait','endEvent','Chưa bật / sửa chương trình',1450,650),('SaveHold',k,'Tra phiên bản / ghi gốc, không ghi đè mù',1700,650),('SaveWait','endEvent','Ghi còn bất định',1950,650),
           ('Invalid',k,'Giữ lý do / kết quả cũ / việc cần kiểm',400,800),('InvalidEnd','endEvent','Chưa áp tác động mới',650,800),
           ('Check',k if manual else 'serviceTask','Rà SKU / khách / mốc / minimum / cap / quota',900,1000),('Eligible','exclusiveGateway','Đủ rule / điều kiện?',1200,1000),('Calculate',s,'Tính tiền hàng / giảm / phí theo bản',1450,1000),('Mode','exclusiveGateway','Báo giá hay chốt?',1700,1000),('Quote',k,'Giải thích tổng / mã bị từ chối cho khách',1950,1000),('QuoteEnd','endEvent','Chỉ báo giá, chưa dùng lượt',2200,1000),
           ('Reject',k,'Báo lý do, cho chọn mã khác / không mã',1200,1200),('RejectEnd','endEvent','Chưa cam kết mã bị từ chối',1450,1200),
           ('Commit',s,'Dò và ghi lượt theo phiếu chốt' if manual else 'Chốt đơn / SKU / quota / snapshot nhất quán',1700,1450),('Committed','exclusiveGateway','Chốt đủ điều kiện đã rõ?',1950,1450),('CommitReply',k,'Trả căn cứ giá và lượt đã chốt',2200,1450),('CommitEnd','endEvent','Cam kết có nguồn, tiền riêng',2450,1450),('CommitHold',k,'Tra chốt gốc / đổi bản / quota hết, hỏi lại',1950,1650),('CommitWait','endEvent','Chưa hứa lượt mới',2200,1650),
           ('RestoreCheck',k if manual else 'serviceTask','Tra hủy / hoàn / lượt gốc và policy khôi phục',900,1950),('RestoreOK','exclusiveGateway','Đủ căn cứ, chưa áp cùng việc?',1200,1950),('Restore',s,'Ghi tác động lượt đủ quyền, có nguồn',1450,1950),('Restored','exclusiveGateway','Kết quả lượt đã rõ?',1700,1950),('RestoreReply',k,'Báo quyết định / lượt theo policy',1950,1950),('RestoreEnd','endEvent','Đã xử lý lượt có căn cứ',2200,1950),('RestoreHold',k,'Giữ kết quả cũ / thiếu policy / tra nguồn',1200,2150),('RestoreWait','endEvent','Không tự cộng lượt',1450,2150),('RestorePending',k,'Tra tác động gốc, không khôi phục lặp',1700,2150),('RestorePendingEnd','endEvent','Còn việc xác minh',1950,2150)]
    for n in nodes:m.node(*n)
    external_label(m,'Type',[705,330,180,40])
    for a,b in [('Start','Load'),('Load','Type'),('Config','ConfigOK'),('Save','Saved'),('ConfigReply','ConfigEnd'),('ConfigHold','ConfigWait'),('SaveHold','SaveWait'),('Invalid','InvalidEnd'),('Check','Eligible'),('Calculate','Mode'),('Quote','QuoteEnd'),('Reject','RejectEnd'),('Commit','Committed'),('CommitReply','CommitEnd'),('CommitHold','CommitWait'),('RestoreCheck','RestoreOK'),('Restore','Restored'),('RestoreReply','RestoreEnd'),('RestoreHold','RestoreWait'),('RestorePending','RestorePendingEnd')]:m.flow(a,b)
    m.flow('Type','Config','Cấu hình')
    m.flow('Type','Check','Báo giá / chốt',side1='b',via=[(650,530),(780,530),(780,1000)],label=[795,890,170,35])
    m.flow('Type','RestoreCheck','Xét lượt sau hủy / hoàn',start_override=(638,443),via=[(550,443),(550,1950)],label=[565,1810,175,45])
    m.flow('Type','Invalid','Khác / cũ / thiếu',side1='t',via=[(650,320),(250,320),(250,800)],default=True,label=[265,685,175,35])
    m.flow('ConfigOK','Save','Đủ');m.flow('ConfigOK','ConfigHold','Chưa đủ',side1='b',side2='t',default=True,label=[1215,525,150,35])
    m.flow('Saved','ConfigReply','Đã rõ');m.flow('Saved','SaveHold','Chưa rõ / xung đột',side1='b',side2='t',default=True,label=[1715,525,170,35])
    m.flow('Eligible','Calculate','Đủ');m.flow('Eligible','Reject','Sai / thiếu / chưa rõ',side1='b',side2='t',default=True,label=[1215,1090,175,35])
    m.flow('Mode','Quote','Chỉ báo giá');m.flow('Mode','Commit','Chốt đã có consent / đủ bản',side1='b',side2='t',default=True,label=[1715,1260,180,45])
    m.flow('Committed','CommitReply','Đã rõ');m.flow('Committed','CommitHold','Bị chặn / chưa rõ',side1='b',side2='t',default=True,label=[1965,1540,170,35])
    m.flow('RestoreOK','Restore','Đủ');m.flow('RestoreOK','RestoreHold','Cũ / thiếu / chưa rõ',side1='b',side2='t',default=True,label=[1215,2040,180,35])
    m.flow('Restored','RestoreReply','Đã rõ');m.flow('Restored','RestorePending','Chưa rõ',side1='b',side2='t',default=True,label=[1715,2040,160,35])
    return m


def reporting(variant):
    manual=variant=='as-is';k='manualTask' if manual else 'userTask';s='manualTask' if manual else 'serviceTask'
    m=model(14,variant,'PROC-014 '+variant.upper()+' — Báo cáo quản trị / đối chiếu nguồn',2750,
            'MÔ PHỎNG. Công thức/kỳ/cut-off/as-of có nguồn, chưa policy kế toán/thuế. Giá trị hàng, gross COD, phí và tiền ròng tách riêng. Missing/đang chờ khác0; dòng nguồn có grain/tham chiếu, không nhân do join/retry. Bản thiếu chưa là chốt cuối. Dashboard/export full scope dùng cùng định nghĩa, chưa chức năng chạy.',width=1850)
    m.node('Start','startEvent','Có nguồn / nhu cầu tổng hợp kỳ',250,430)
    stage(m,'Definition','QL: chọn định nghĩa / kỳ / phạm vi / as-of','Đủ quyền và định nghĩa rõ?','QL: ghi bản nháp / điểm cần chốt, chưa số cuối',430,manual=manual)
    m.flow('Start','Definition')
    stage(m,'Collect','QL / ORD: gom dòng nguồn và coverage' if manual else 'Ứng dụng: đọc dòng nguồn / mốc / coverage','Nguồn và coverage đủ rõ?','QL / ORD: báo thiếu / lỗi truy vấn, không điền0',730,manual=manual,kind=s)
    advance(m,'DefinitionOK','Collect')
    stage(m,'Reconcile','QL / ORD: đối chiếu bán / giao / thu / hoàn / phí','Lệch / chờ được giải thích rõ?','QL: giữ nguồn / việc tra, không sửa để khớp tổng',1030,manual=manual)
    advance(m,'CollectOK','Reconcile')
    stage(m,'Aggregate','Tổng hợp theo grain / bộ lọc / bản định nghĩa','Tổng và dòng nguồn đối chiếu được?','QL: tra lặp / join / khác kỳ, chưa chốt số',1330,manual=manual,kind=s)
    advance(m,'ReconcileOK','Aggregate')
    stage(m,'Publish','QL: rà quyền, coverage và nhãn nháp / cuối','Đủ điều kiện công bố bản này?','QL: giữ bản / việc thiếu, không giả đã đủ dữ liệu',1630,manual=manual)
    advance(m,'AggregateOK','Publish')
    m.node('View',k,'Owner / QL: xem số, mở dòng nguồn / phần chờ',500,1930)
    m.node('Mode','exclusiveGateway','Cần xuất, đúng quyền/phạm vi?',800,1930)
    m.node('ViewEnd','endEvent','Bản có nguồn và giới hạn',1150,1930)
    advance(m,'PublishOK','View');m.flow('View','Mode');m.flow('Mode','ViewEnd','Chỉ xem / không đủ quyền xuất',default=True,label=[845,1880,220,40])
    m.node('Export',s,'Xuất bản có quyền, cùng số/kỳ, văn bản an toàn',500,2230)
    m.node('ExportOK','exclusiveGateway','File đọc được / tổng đúng / quyền đủ?',800,2230)
    m.node('Deliver',k,'Bàn giao file / bộ lọc / bản / giới hạn',1150,2230)
    m.node('ExportEnd','endEvent','Bản xuất kiểm được, chưa số pháp định',1400,2230)
    m.node('ExportHold',k,'Giữ lỗi xuất / quyền, không công bố file sai',800,2450)
    m.node('ExportWait','endEvent','Cần xử lý bản xuất',1150,2450)
    advance(m,'Mode','Export','Xuất full scope đủ quyền');m.flow('Export','ExportOK');m.flow('ExportOK','Deliver','Đủ căn cứ',label=[845,2180,180,35]);m.flow('Deliver','ExportEnd')
    m.flow('ExportOK','ExportHold','Sai / thiếu / chưa rõ',side1='b',side2='t',default=True,label=[815,2330,180,35]);m.flow('ExportHold','ExportWait')
    return m


def store_sales(variant):
    manual=variant=='as-is';k='manualTask' if manual else 'userTask';s='manualTask' if manual else 'serviceTask'
    m=model(15,variant,'PROC-015 '+variant.upper()+' — Bán quầy, cùng nguồn đơn / tồn / giá',2650,
            'MÔ PHỎNG. Ca quầy thường lệ ngắn, không bắt duyệt mọi đơn/account khách. Cùng điểm chốt004/007/013, không kho/quota ưu tiên riêng. Thu mock có nguồn, trước giao rà bản/hủy/quyền. Giao bất định có thể hàng đã ra shop, không nhả/giao/thu lại mù. Không hứa offline hoặc tạo chuyến carrier cho giao quầy.',width=1850)
    m.node('Start','startEvent','Khách chọn mua tại quầy',250,430)
    stage(m,'Select','SAL: đúng SKU / lượng, dữ liệu tối thiểu, báo tổng','Khách xác nhận và đủ quyền?','SAL: ghi chưa mua / cần hỏi lại, chưa chốt',430,manual=manual)
    m.flow('Start','Select')
    stage(m,'Commit','SAL: dò / ghi đơn và phần dành theo phiếu' if manual else 'Ứng dụng: chốt đơn / SKU / quota / snapshot chung','Chốt đủ tác động đã rõ?','SAL: báo thiếu / tra chốt gốc, chưa hứa hàng',730,manual=manual,kind=s)
    advance(m,'SelectOK','Commit')
    stage(m,'Payment','SAL: ghi phương thức / nguồn thu mô phỏng','Đủ căn cứ điều kiện tiền?','SAL / QL: tra tiền / nghĩa vụ, không thu lại mù',1030,manual=manual)
    advance(m,'CommitOK','Payment')
    stage(m,'Ready','SAL: rà bản / hủy / phần dành / tiền' if manual else 'Ứng dụng: rà lại bản / hủy, chốt quyền giao','Được bàn giao quầy lúc này?','SAL / QL: dừng giao mới, giải quyết xung đột',1330,manual=manual,kind=s)
    advance(m,'PaymentOK','Ready')
    stage(m,'Handoff','SAL: đối chiếu đúng món / lượng, giao quầy','Giao thực có nguồn đủ rõ?','SAL / QL: tra giao gốc, có thể hàng đã ra shop',1630,manual=manual)
    advance(m,'ReadyOK','Handoff')
    stage(m,'Record','SAL: ghi phiếu giao / xuất theo nguồn' if manual else 'Ứng dụng: ghi giao / xuất / kết thúc giữ một lần','Tác động ghi nhận đã rõ?','SAL / QL: tra ghi gốc, không xuất / nhả lần nữa',1930,manual=manual,kind=s)
    advance(m,'HandoffOK','Record')
    m.node('Close',k,'SAL: báo kết quả / phiếu mô phỏng / việc còn',500,2230)
    m.node('End','endEvent','Giao quầy có căn cứ, còn việc theo nguồn',800,2230)
    advance(m,'RecordOK','Close');m.flow('Close','End')
    return m


BUILDERS={'PROC-013':[lambda:promotions('as-is'),lambda:promotions('to-be')],
          'PROC-014':[lambda:reporting('as-is'),lambda:reporting('to-be')],
          'PROC-015':[lambda:store_sales('as-is'),lambda:store_sales('to-be')]}


def main():
    p=argparse.ArgumentParser();p.add_argument('--process',choices=BUILDERS);p.add_argument('--force',action='store_true');args=p.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected {pid}/{path.name}; use --force explicitly to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes / {len(m.flows)} flows; simulated/non-executable')


if __name__=='__main__':main()
