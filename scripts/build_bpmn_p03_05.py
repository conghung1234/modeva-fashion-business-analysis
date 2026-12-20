"""Bootstrap P03-05 simulated, non-executable process documents; protect originals."""
import argparse
from build_bpmn_p03_02 import Model, ROOT, sub, tag
from build_bpmn_p03_03 import external_label


def model(number, variant, title, height, requester, note, width=3000):
    m = Model(number, variant, title, width,
              [('Main', 'Shop: trách nhiệm ghi trên tác vụ; ' + ('thủ công mô phỏng' if variant == 'as-is' else 'ứng dụng / người dùng Proposed'), 250, height-250)], note)
    m.defs.set('exporterVersion', 'P03-05 0.1')
    next(e for e in m.collab if e.attrib.get('id') == m.id('Pool_Customer')).set('name', requester + ' — black-box mô phỏng')
    return m


def stage(m, key, task, question, fallback, y, x=500, manual=False, kind=None):
    """Binary decision with a right-side unresolved/alternative terminal, not success."""
    kind = kind or ('manualTask' if manual else 'userTask')
    m.node(key, kind, task, x, y)
    m.node(key+'OK', 'exclusiveGateway', question, x+300, y)
    m.node(key+'Hold', 'manualTask' if manual else 'userTask', fallback, x+650, y)
    m.node(key+'Wait', 'endEvent', 'Giữ kết quả / việc tiếp', x+900, y)
    m.flow(key, key+'OK')
    m.flow(key+'OK', key+'Hold', 'Chưa đủ / cần xử lý', default=True,
           label=[x+345, y-48, 185, 35])
    m.flow(key+'Hold', key+'Wait')


def advance(m, gateway, target, name='Đủ căn cứ'):
    a=m.nodes[gateway]; b=m.nodes[target]
    m.flow(gateway, target, name, side1='b', side2='t',
           via=[(a['x'], a['y']+140), (b['x'], a['y']+140)],
           label=[a['x']+15, a['y']+68, 175, 40])


def returns(variant):
    manual=variant=='as-is'
    m=model(10, variant, 'PROC-010 '+variant.upper()+' — Đổi trả / hoàn tiền có căn cứ', 2700,
            'Khách / bên gửi hồ sơ',
            'MÔ PHỎNG. Mỗi lượt nhận hoặc tiếp tục cùng hồ sơ. Hàng về không tự sẵn bán; từ chối vẫn giữ yêu cầu. Đổi cần consent và cam kết SKU; hoàn cần khoản thu, hạn mức còn lại, quyền và kết quả mock. End chờ không là case hoàn tất. Policy/TTL/phí chưa chốt.')
    k='manualTask' if manual else 'userTask'
    m.node('Start','startEvent','Nhận / tiếp tục hồ sơ đổi trả',250,430)
    stage(m,'Intake','ORD: ghi đơn / dòng / lý do, tra việc cũ','Đúng quyền / đủ điều kiện?','ORD: giữ lý do từ chối / thiếu, báo khách',430,manual=manual)
    m.flow('Start','Intake')
    stage(m,'Receipt','Kho: đối chiếu nhận vật lý theo nguồn','Đủ bằng chứng nhận cần thiết?','Kho / ORD: chờ nhận / tra nguồn, chưa nhập bán',730,manual=manual)
    advance(m,'IntakeOK','Receipt')
    stage(m,'Inspect','Kho: kiểm đạt / lỗi / thiếu, liên kết PROC-011','Đủ căn cứ quyết định hàng?','Kho: giữ cách ly / kiểm thêm, không tăng A',1030,manual=manual)
    advance(m,'ReceiptOK','Inspect')
    m.node('Choose',k,'QL / ORD: xét quyền, policy và lựa chọn khách',500,1330)
    m.node('Choice','exclusiveGateway','Phương án đủ căn cứ?',800,1330)
    external_label(m,'Choice',[570,1245,180,40])
    advance(m,'InspectOK','Choose');m.flow('Choose','Choice')
    m.node('Pending',k,'ORD: hỏi phương án / giữ việc chờ có người nhận',1400,1150)
    m.node('PendingEnd','endEvent','Chưa hứa đổi / hoàn',1650,1150)
    m.flow('Choice','Pending','Chưa chọn / không hợp lệ',side1='t',side2='b',via=[(800,1230),(1400,1230)],default=True,label=[960,1180,210,35]);m.flow('Pending','PendingEnd')
    stage(m,'Exchange','Kho / ORD: hỏi size và ghi dành theo phiếu' if manual else 'Kho / ORD: kiểm và dành SKU thay tại điểm chung','Đã ghi phần thay có căn cứ?' if manual else 'Cam kết thay thế đã rõ?','ORD: báo hết / chưa rõ, hỏi chờ / mẫu khác / hoàn',1630,manual=manual)
    advance(m,'Choice','Exchange','Đổi có consent')
    stage(m,'Difference','ORD / QL: xét chênh lệch, nguồn tiền và bản','Đủ điều kiện giao thay?','ORD: giữ cam kết / tiền cần tra, không gửi lặp',1930,manual=manual)
    advance(m,'ExchangeOK','Difference')
    m.node('Handoff',k,'ORD: liên kết cũ / mới, giao theo PROC-008',500,2230)
    m.node('ExchangeEnd','endEvent','Đổi đủ căn cứ; nghĩa vụ còn lại riêng',800,2230)
    advance(m,'DifferenceOK','Handoff');m.flow('Handoff','ExchangeEnd')
    stage(m,'Refund','QL: rà khoản thu, đã hoàn và hoàn đang xử lý','Đúng quyền / số còn được hoàn?','QL: tra nguồn / chờ duyệt hợp lệ, không coi tiền mờ là 0',1330,x=1900,manual=manual)
    m.flow('Choice','Refund','Hoàn đủ điều kiện / ý khách',label=[1080,1280,210,35])
    stage(m,'Execute','Người có quyền: tra phiếu / ghi hoàn giả lập' if manual else 'Người có quyền: tra ý định, thực hiện hoàn mock','Kết quả nguồn và ghi nội bộ rõ?','ORD / QL: tra cùng ý định, giữ thất bại / bất định',1630,x=1900,manual=manual)
    advance(m,'RefundOK','Execute')
    m.node('RefundDone',k,'ORD: ghi khoản hoàn / nguồn, báo nghĩa vụ còn lại',1900,1930)
    m.node('RefundEnd','endEvent','Khoản hoàn đã xác nhận mô phỏng',2200,1930)
    advance(m,'ExecuteOK','RefundDone');m.flow('RefundDone','RefundEnd')
    sub(m.collab,'bpmn:participant',{'id':m.id('Pool_Payment'),'name':'Nguồn thanh toán SH-008 — chỉ mock'})
    m.shape(m.id('Pool_Payment'),[40,2840,2920,80],horizontal=True)
    for key,src,dst,x in [('Ask','Pool_Shop','Pool_Payment',2100),('Result','Pool_Payment','Pool_Shop',2600)]:
        fid=m.id('MessageFlow_Payment_'+key)
        sub(m.collab,'bpmn:messageFlow',{'id':fid,'name':'Tra / kết quả hoàn mô phỏng','sourceRef':m.id(src),'targetRef':m.id(dst)})
        m.edge(fid,[(x,2700),(x,2840)] if key=='Ask' else [(x,2840),(x,2700)],[x+15,2740,220,40])
    return m


def receiving(variant):
    manual=variant=='as-is'
    m=model(11,variant,'PROC-011 '+variant.upper()+' — Nhập kho / kiểm nhận theo nguồn',2100,
            'NCC / bên bàn giao chứng từ, không API production',
            'MÔ PHỎNG. Đơn mua/đang về không là hàng bán. Đếm thực nhận, tách đạt/cách ly/thiếu; chỉ phần đủ căn cứ vào Q/A. Gửi lại không nhập thêm, nhận đợt mới khác retry. Kiểm sau nhận là chuyển loại có nguồn, không cộng Q hai lần. End chờ không đóng phiếu/PO. Quyền/over-delivery còn mở.',width=1850)
    m.node('Start','startEvent','Lô về / kết quả kiểm tiếp theo',250,430)
    stage(m,'Source','Kho: tra phiếu / lần nhận / SKU / tác động cũ','Nguồn rõ, chưa áp cùng tác động?','Kho: trả kết quả cũ / cách ly chưa rõ mã / tra',430,manual=manual)
    m.flow('Start','Source')
    stage(m,'Count','Kho: đếm thật, ghi đạt / lỗi / thiếu / thừa','Số đếm / phân loại có căn cứ?','Kho: ghi thực tế, giữ phần chưa rõ ngoài bán',730,manual=manual)
    advance(m,'SourceOK','Count')
    stage(m,'Review','QL / kho: xét phần đủ nhận và chênh lệch','Đủ quyền cho phần tiếp nhận?','QL: chờ duyệt / xử lý lệch, không sửa phiếu gốc',1030,manual=manual)
    advance(m,'CountOK','Review')
    stage(m,'Post','Kho: ghi sổ tăng / cách ly theo phiếu' if manual else 'Ứng dụng: ghi biến động theo nguồn một lần','Tác động ghi nhận đã rõ?','Kho / QL: tra biến động gốc, không nhập lại mù',1330,manual=manual,kind='manualTask' if manual else 'serviceTask')
    advance(m,'ReviewOK','Post')
    m.node('Balance','manualTask' if manual else 'userTask','Kho: báo đạt / cách ly / thiếu, giữ đợt và việc còn',500,1630)
    m.node('End','endEvent','Lần nhận rõ; PO / chênh lệch còn riêng',800,1630)
    advance(m,'PostOK','Balance');m.flow('Balance','End')
    return m


def catalogue(variant):
    manual=variant=='as-is'
    m=model(12,variant,'PROC-012 '+variant.upper()+' — Catalogue / SKU / nguồn nội dung',2400,
            'Bên gửi thông tin mẫu / nội dung có nguồn',
            'MÔ PHỎNG. Chỉ tổ hợp thực kinh doanh, SKU không trùng; chưa chốt chuẩn mã/case/alias. Giá/size hiện hành không đè snapshot cũ. Ngừng bán vẫn giữ lịch sử/nghĩa vụ. Form sản phẩm không ghi số tồn. Media/size guide có nguồn/quyền; review/wishlist/full scope giữ, chưa có CMS/asset hãng thật.',width=1850)
    m.node('Start','startEvent','Thêm / sửa / ngừng bán dữ liệu mẫu',250,430)
    stage(m,'Request','QL / Admin: ghi thao tác, quyền / bản / nguồn','Đúng quyền / rõ việc cần đổi?','QL: giữ yêu cầu / tra bản hoặc kết quả cũ',430,manual=manual)
    m.flow('Start','Request')
    stage(m,'Identity','QL / kho: đối chiếu mã mẫu / màu / size','Định danh và tổ hợp hợp lệ?','QL / kho: giữ trùng / thiếu, không tự gộp SKU',730,manual=manual)
    advance(m,'RequestOK','Identity')
    stage(m,'Content','QL: rà giá, bảng đo và nguồn / quyền ảnh','Đủ nội dung cho thao tác?','QL: bổ sung / sửa nguồn, chưa công bố thiếu',1030,manual=manual)
    advance(m,'IdentityOK','Content')
    stage(m,'History','QL: rà đơn / tồn / cam kết và phạm vi hiệu lực','Đổi lifecycle không mất nghĩa vụ?','QL: giữ tham chiếu, chọn ngừng bán / việc tiếp hợp lệ',1330,manual=manual)
    advance(m,'ContentOK','History')
    stage(m,'Save','QL: sửa bảng / nhãn, ghi lý do theo phiếu' if manual else 'Ứng dụng: tái kiểm bản / trùng, lưu audit nhất quán','Ghi thay đổi hợp lệ đã rõ?','QL: tra bản / xung đột / ghi gốc, không ghi đè mù',1630,manual=manual,kind='manualTask' if manual else 'serviceTask')
    advance(m,'HistoryOK','Save')
    m.node('Publish','manualTask' if manual else 'userTask','QL / bán hàng: kiểm hiển thị, báo dữ liệu hiện hành',500,1930)
    m.node('End','endEvent','Dữ liệu có lịch sử, tồn / đơn cũ giữ nguồn',800,1930)
    advance(m,'SaveOK','Publish');m.flow('Publish','End')
    return m


BUILDERS={'PROC-010': [lambda: returns('as-is'), lambda: returns('to-be')],
          'PROC-011': [lambda: receiving('as-is'), lambda: receiving('to-be')],
          'PROC-012': [lambda: catalogue('as-is'), lambda: catalogue('to-be')]}


def main():
    p=argparse.ArgumentParser();p.add_argument('--process',choices=BUILDERS);p.add_argument('--force',action='store_true');args=p.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected {pid}/{path.name}; --force required to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} nodes / {len(m.flows)} flows; simulated/non-executable')


if __name__=='__main__':main()
