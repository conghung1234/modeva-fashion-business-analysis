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


BUILDERS={'PROC-013':[lambda:promotions('as-is'),lambda:promotions('to-be')]}


def main():
    p=argparse.ArgumentParser();p.add_argument('--process',choices=BUILDERS);p.add_argument('--force',action='store_true');args=p.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected {pid}/{path.name}; use --force explicitly to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes / {len(m.flows)} flows; simulated/non-executable')


if __name__=='__main__':main()
