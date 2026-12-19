"""Bootstrap six non-executable BPMN documents with BPMNDI; not application code.

Existing BPMN files are protected unless --force is explicitly supplied. After
manual modeling, the .bpmn files are the editable artifacts; QA never rebuilds them.
"""
import argparse
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
NS={'bpmn':'http://www.omg.org/spec/BPMN/20100524/MODEL','bpmndi':'http://www.omg.org/spec/BPMN/20100524/DI',
    'dc':'http://www.omg.org/spec/DD/20100524/DC','di':'http://www.omg.org/spec/DD/20100524/DI',
    'xsi':'http://www.w3.org/2001/XMLSchema-instance'}
for key,url in NS.items():ET.register_namespace(key,url)
def tag(name):
    prefix,local=name.split(':');return '{'+NS[prefix]+'}'+local
def sub(parent,name,attrs=None,text=None):
    el=ET.SubElement(parent,tag(name),{k:str(v) for k,v in (attrs or {}).items()})
    if text is not None:el.text=text
    return el

class Model:
    def __init__(self,number,variant,title,width=2000,lanes=None,note=''):
        self.pid=f'PROC-{number:03}';self.variant=variant;self.prefix=f'PROC{number:03}_{variant.upper().replace("-","")}'
        self.nodes={};self.flows=[];self.lanes={};self.width=width
        self.defs=ET.Element(tag('bpmn:definitions'),{'id':self.prefix+'_Definitions','targetNamespace':'urn:modeva:simulated:processes',
                            'exporter':'MODEVA document bootstrap','exporterVersion':'P03-02 0.1'})
        self.request=sub(self.defs,'bpmn:message',{'id':self.id('Message_Request'),'name':'Yêu cầu / thông tin bổ sung mô phỏng'})
        self.reply=sub(self.defs,'bpmn:message',{'id':self.id('Message_Reply'),'name':'Thông tin / kết quả phù hợp'})
        self.process=sub(self.defs,'bpmn:process',{'id':self.id('Process'),'name':title,'isExecutable':'false'})
        sub(self.process,'bpmn:documentation',text='MÔ PHỎNG HỌC TẬP. '+title+'. '+note+' Không phải ứng dụng hoặc quy trình thực thi; chưa baseline policy/OQ.')
        lane_set=sub(self.process,'bpmn:laneSet',{'id':self.id('LaneSet')})
        self.collab=sub(self.defs,'bpmn:collaboration',{'id':self.id('Collaboration'),'name':'MODEVA — mô phỏng'})
        sub(self.collab,'bpmn:participant',{'id':self.id('Pool_Customer'),'name':'Khách / bên gửi yêu cầu — black-box mô phỏng' if variant=='as-is' else 'Người yêu cầu — khách hoặc nhân viên (mô phỏng)'})
        sub(self.collab,'bpmn:participant',{'id':self.id('Pool_Shop'),'name':'Shop thủ công — mô phỏng' if variant=='as-is' else 'MODEVA TO-BE — Proposed','processRef':self.id('Process')})
        diagram=sub(self.defs,'bpmndi:BPMNDiagram',{'id':self.id('Diagram')})
        self.plane=sub(diagram,'bpmndi:BPMNPlane',{'id':self.id('Plane'),'bpmnElement':self.id('Collaboration')})
        lanes=lanes or [('Main','Ứng dụng MODEVA — đề xuất',250,760)]
        bottom=max(y+h for _,_,y,h in lanes)
        self.shape(self.id('Pool_Customer'),[40,100,width-80,80],horizontal=True)
        self.shape(self.id('Pool_Shop'),[40,250,width-80,bottom-250],horizontal=True)
        for key,name,y,h in lanes:
            lane=sub(lane_set,'bpmn:lane',{'id':self.id('Lane_'+key),'name':name});self.lanes[key]=lane
            self.shape(self.id('Lane_'+key),[70,y,width-110,h],horizontal=True)
        self.annotation('Title',title+'\nMÔ PHỎNG HỌC TẬP · '+('Chưa có luồng số; cách đáp ứng thủ công' if variant=='as-is' and number in [1,3] else 'AS-IS dựng từ nguồn, không thực địa' if variant=='as-is' else 'TO-BE Proposed · chưa có ứng dụng'),[45,5,width-100,70],collaboration=True)
        self.annotation('ScopeNote',note,[180,bottom-100,width-400,75])
        # Participant-level exchange summarizes request/reply; it is not sequence flow.
        for suffix,source,target,message,x,label in [
            ('Request','Pool_Customer','Pool_Shop','Message_Request',300,'Yêu cầu / dữ liệu bổ sung'),
            ('Reply','Pool_Shop','Pool_Customer','Message_Reply',width-300,'Thông tin / kết quả phù hợp')]:
            mid=self.id('MessageFlow_'+suffix)
            sub(self.collab,'bpmn:messageFlow',{'id':mid,'name':label,'sourceRef':self.id(source),'targetRef':self.id(target)})
            points=[(x,180),(x,250)] if suffix=='Request' else [(x,250),(x,180)]
            self.edge(mid,points,[x+12,197,170,36])
    def id(self,name):return self.prefix+'_'+name
    def shape(self,bpmn_id,bounds,horizontal=False,label=None):
        el=sub(self.plane,'bpmndi:BPMNShape',{'id':bpmn_id+'_di','bpmnElement':bpmn_id,**({'isHorizontal':'true'} if horizontal else {})})
        sub(el,'dc:Bounds',dict(zip(['x','y','width','height'],bounds)))
        if label:
            lab=sub(el,'bpmndi:BPMNLabel');sub(lab,'dc:Bounds',dict(zip(['x','y','width','height'],label)))
        return el
    def edge(self,bpmn_id,points,label=None):
        el=sub(self.plane,'bpmndi:BPMNEdge',{'id':bpmn_id+'_di','bpmnElement':bpmn_id})
        for x,y in points:sub(el,'di:waypoint',{'x':x,'y':y})
        if label:
            lab=sub(el,'bpmndi:BPMNLabel');sub(lab,'dc:Bounds',dict(zip(['x','y','width','height'],label)))
    def annotation(self,key,text,bounds,collaboration=False):
        el=sub(self.collab if collaboration else self.process,'bpmn:textAnnotation',{'id':self.id('Note_'+key)})
        sub(el,'bpmn:text',text=text);self.shape(el.attrib['id'],bounds)
    def node(self,key,kind,name,x,y,lane='Main'):
        w,h=(36,36) if kind.endswith('Event') else (50,50) if kind=='exclusiveGateway' else (170,84)
        el=sub(self.process,'bpmn:'+kind,{'id':self.id(key),'name':name})
        sub(el,'bpmn:documentation',text=f'{self.pid} {self.variant}; mô phỏng. Tác vụ/điều kiện nghiệp vụ Proposed khi TO-BE, không phải bằng chứng thực thi.')
        if kind=='startEvent':sub(el,'bpmn:messageEventDefinition',{'id':self.id(key+'_Message'),'messageRef':self.id('Message_Request')})
        sub(self.lanes[lane],'bpmn:flowNodeRef',text=self.id(key))
        bounds=[x-w/2,y-h/2,w,h]
        label=[x-92,y+25,184,42] if kind.endswith('Event') else [x-92,y-65,184,35] if kind=='exclusiveGateway' else None
        self.shape(self.id(key),bounds,label=label)
        self.nodes[key]={'element':el,'kind':kind,'x':x,'y':y,'w':w,'h':h,'lane':lane}
        return key
    def port(self,key,side):
        n=self.nodes[key];x,y=n['x'],n['y'];w,h=n['w']/2,n['h']/2
        return {'r':(x+w,y),'l':(x-w,y),'t':(x,y-h),'b':(x,y+h)}[side]
    def move(self,key,x,y):
        node=self.nodes[key];dx,dy=x-node['x'],y-node['y'];node['x']=x;node['y']=y
        shape=next(el for el in self.plane if el.attrib.get('bpmnElement')==self.id(key))
        for bounds in shape.iter(tag('dc:Bounds')):
            bounds.set('x',str(float(bounds.attrib['x'])+dx));bounds.set('y',str(float(bounds.attrib['y'])+dy))
    def flow(self,source,target,name='',*,side1='r',side2='l',via=None,default=False,label=None,start_override=None):
        fid=self.id(f'Flow_{len(self.flows)+1:02}')
        el=sub(self.process,'bpmn:sequenceFlow',{'id':fid,'sourceRef':self.id(source),'targetRef':self.id(target),**({'name':name} if name else {})})
        if self.nodes[source]['kind']=='exclusiveGateway':
            if default:self.nodes[source]['element'].set('default',fid)
            else:sub(el,'bpmn:conditionExpression',{'{'+NS['xsi']+'}type':'bpmn:tFormalExpression','language':'urn:modeva:proposed-business-condition'},name)
        sub(self.nodes[source]['element'],'bpmn:outgoing',text=fid)
        sub(self.nodes[target]['element'],'bpmn:incoming',text=fid)
        start,end=start_override or self.port(source,side1),self.port(target,side2)
        points=[start]+(via or [])+[end]
        if via is None and start[0]!=end[0] and start[1]!=end[1]:
            mid=(start[0]+end[0])/2;points=[start,(mid,start[1]),(mid,end[1]),end]
        if name and label is None:
            a,b=points[len(points)//2-1:len(points)//2+1]
            label=[(a[0]+b[0])/2-65,(a[1]+b[1])/2-25,130,38]
        self.edge(fid,points,label)
        self.flows.append((source,target))
    def data(self,key,name,x,y,source):
        sub(self.process,'bpmn:dataObject',{'id':self.id('Data_'+key)})
        ref=sub(self.process,'bpmn:dataObjectReference',{'id':self.id('DataRef_'+key),'name':name,'dataObjectRef':self.id('Data_'+key)})
        self.shape(ref.attrib['id'],[x,y,40,55],label=[x+50,y+5,200,45])
        aid=self.id('Association_'+key)
        sub(self.process,'bpmn:association',{'id':aid,'sourceRef':self.id(source),'targetRef':ref.attrib['id'],'associationDirection':'None'})
        if y+55<self.nodes[source]['y']-self.nodes[source]['h']/2:
            self.edge(aid,[self.port(source,'t'),(x+20,y+55)])
        else:self.edge(aid,[self.port(source,'b'),(self.nodes[source]['x'],y-15),(x+20,y-15),(x+20,y)])
    def xml(self):
        # XSD extension sequences require flow elements before artifacts and
        # incoming/outgoing before event definitions, irrespective of author order.
        self.process[:]=sorted(self.process,key=lambda el:0 if el.tag==tag('bpmn:documentation') else 1 if el.tag==tag('bpmn:laneSet') else 3 if el.tag in {tag('bpmn:textAnnotation'),tag('bpmn:association')} else 2)
        self.collab[:]=sorted(self.collab,key=lambda el:0 if el.tag==tag('bpmn:participant') else 1 if el.tag==tag('bpmn:messageFlow') else 2)
        for key,n in self.nodes.items():
            n['element'][:]=sorted(n['element'],key=lambda el:0 if el.tag==tag('bpmn:documentation') else 1 if el.tag==tag('bpmn:incoming') else 2 if el.tag==tag('bpmn:outgoing') else 3)
            if n['kind']=='exclusiveGateway':
                inc=sum(t==key for s,t in self.flows);out=sum(s==key for s,t in self.flows)
                n['element'].set('gatewayDirection','Mixed' if inc>1 and out>1 else 'Diverging' if out>1 else 'Converging')
        ET.indent(self.defs,space='  ')
        return ET.tostring(self.defs,encoding='utf-8',xml_declaration=True)+b'\n'


def manual_identity():
    m=Model(1,'as-is','PROC-001 AS-IS — Nhận diện khách thủ công',2000,
            [('Sales','Bán hàng / tư vấn — SH-003',250,440),('Manager','Quản lý / đối chiếu bổ sung — SH-002',690,300)],
            'Chưa có tài khoản/đăng nhập MODEVA. Phiếu/Excel và nhận diện theo trao đổi chỉ là cách đáp ứng nhu cầu dựng từ nguồn; không coi tên/số dùng chung là định danh chắc chắn. OQ-006/018 còn mở theo trạng thái hiện hành.')
    for args in [('Start','startEvent','Có nhu cầu liên hệ',160,430,'Sales'),('Receive','manualTask','Nhận thông tin khách cung cấp',400,430,'Sales'),('Lookup','manualTask','Đọc trao đổi / tra phiếu cũ',650,430,'Sales'),('Enough','exclusiveGateway','Đủ căn cứ nhận diện?',880,430,'Sales'),('Record','manualTask','Ghi thông tin theo phiếu / Excel',1130,430,'Sales'),('Reply','sendTask','Trao đổi tiếp với khách',1380,430,'Sales'),('End','endEvent','Thông tin đã ghi',1600,430,'Sales'),('Ask','manualTask','Hỏi thêm / đối chiếu cùng quản lý',880,760,'Manager'),('Known','exclusiveGateway','Đã rõ thông tin?',1130,760,'Manager'),('Unclear','sendTask','Báo chưa rõ, cần bổ sung',1380,760,'Manager'),('Wait','endEvent','Chưa đủ căn cứ',1600,760,'Manager')]:m.node(*args)
    for s,t in [('Start','Receive'),('Receive','Lookup'),('Lookup','Enough'),('Record','Reply'),('Reply','End'),('Ask','Known'),('Unclear','Wait')]:m.flow(s,t)
    m.flow('Enough','Record','Đủ');m.flow('Enough','Ask','Chưa đủ',side1='b',side2='t',default=True,label=[895,555,145,35])
    m.flow('Known','Record','Đã rõ',side1='t',side2='b',label=[1145,585,120,35]);m.flow('Known','Unclear','Vẫn chưa rõ',default=True)
    m.data('CustomerNote','Phiếu / Excel mô phỏng',1110,290,'Record')
    return m


def account():
    m=Model(1,'to-be','PROC-001 TO-BE — Tài khoản và truy cập',2250,
            [('Main','Ứng dụng MODEVA — Proposed',250,1130)],
            'Mô hình tác vụ tài khoản, chưa chọn cơ chế session hoặc policy mới. Không tự gộp khách theo tên/số; đăng ký không tự cấp quyền nhân viên. Khách quầy không bị bắt tạo tài khoản. OQ-006/018 chưa được đóng.')
    for args in [('Start','startEvent','Nhận yêu cầu tài khoản',160,710),('Input','serviceTask','Kiểm dữ liệu và loại tác vụ',400,710),('Action','exclusiveGateway','Tác vụ yêu cầu?',650,710),('RegCheck','serviceTask','Kiểm điều kiện đăng ký / trùng',900,420),('RegOK','exclusiveGateway','Đủ điều kiện tạo?',1150,420),('Create','serviceTask','Tạo tài khoản, không tự gộp hồ sơ',1400,420),('RegReply','sendTask','Báo kết quả đăng ký',1650,420),('RegEnd','endEvent','Đã đăng ký phù hợp',1900,420),('RegFail','sendTask','Báo cần sửa / chưa tạo tài khoản',1400,580),('RegStop','endEvent','Chưa đăng ký',1650,580),('Auth','serviceTask','Xác thực và kiểm trạng thái',900,710),('AuthOK','exclusiveGateway','Truy cập hợp lệ?',1150,710),('Session','serviceTask','Tạo phiên / nạp quyền phù hợp',1400,710),('AuthReply','sendTask','Trả phạm vi truy cập được phép',1650,710),('AuthEnd','endEvent','Có phiên phù hợp',1900,710),('Deny','sendTask','Từ chối phù hợp, không lộ dữ liệu',1400,870),('DenyEnd','endEvent','Chưa cấp quyền',1650,870),('Logout','serviceTask','Kết thúc phiên theo yêu cầu',900,1010),('OutReply','sendTask','Trả kết quả đăng xuất',1150,1010),('OutEnd','endEvent','Đã kết thúc phiên',1400,1010),('Bad','sendTask','Báo yêu cầu chưa hợp lệ',900,1190),('BadEnd','endEvent','Cần gửi lại đúng dữ liệu',1150,1190)]:m.node(*args)
    for key,x,y in [('RegReply',1850,420),('RegEnd',2070,420),('AuthReply',1850,710),('AuthEnd',2070,710),('OutReply',1400,1010),('OutEnd',1650,1010)]:m.move(key,x,y)
    m.nodes['RegFail']['element'].set('name','Báo cần sửa / chờ xác minh')
    m.nodes['RegStop']['element'].set('name','Chưa xác nhận đăng ký')
    m.nodes['Deny']['element'].set('name','Từ chối hoặc báo cần kiểm phù hợp')
    m.nodes['Bad']['element'].set('name','Báo chưa hợp lệ / kết quả chưa rõ')
    m.nodes['BadEnd']['element'].set('name','Chưa xác nhận thay đổi')
    m.node('Persisted','exclusiveGateway','Lưu đã được xác nhận?',1620,420)
    m.node('SessionKnown','exclusiveGateway','Phiên đã được xác nhận?',1620,710)
    m.node('LogoutKnown','exclusiveGateway','Kết quả phiên đã rõ?',1150,1010)
    m.flow('Start','Input');m.flow('Input','Action')
    m.flow('Action','RegCheck','Đăng ký',side1='t',via=[(650,420)],label=[660,520,140,35])
    m.flow('Action','Auth','Đăng nhập')
    m.flow('Action','Logout','Đăng xuất',side1='b',via=[(650,1010)],label=[660,925,140,35])
    m.flow('Action','Bad','Khác / thiếu',start_override=(638,723),via=[(575,723),(575,1190)],default=True,label=[420,1060,145,35])
    for s,t in [('RegCheck','RegOK'),('Create','Persisted'),('RegReply','RegEnd'),('RegFail','RegStop'),('Auth','AuthOK'),('Session','SessionKnown'),('AuthReply','AuthEnd'),('Deny','DenyEnd'),('Logout','LogoutKnown'),('OutReply','OutEnd'),('Bad','BadEnd')]:m.flow(s,t)
    m.flow('RegOK','Create','Đủ');m.flow('RegOK','RegFail','Chưa đủ',side1='b',via=[(1150,580)],default=True,label=[1170,520,130,35])
    m.flow('AuthOK','Session','Hợp lệ');m.flow('AuthOK','Deny','Không hợp lệ',side1='b',via=[(1150,870)],default=True,label=[1168,810,145,35])
    m.flow('Persisted','RegReply','Đã rõ');m.flow('Persisted','RegFail','Chưa rõ',side1='b',side2='t',via=[(1620,500),(1400,500)],default=True,label=[1640,485,130,35])
    m.flow('SessionKnown','AuthReply','Đã rõ');m.flow('SessionKnown','Deny','Chưa rõ',side1='b',side2='t',via=[(1620,790),(1400,790)],default=True,label=[1640,775,130,35])
    m.flow('LogoutKnown','OutReply','Đã rõ');m.flow('LogoutKnown','Bad','Chưa rõ',side1='b',side2='t',via=[(1150,1100),(900,1100)],default=True,label=[1170,1080,130,35])
    return m


def manual_selection():
    m=Model(2,'as-is','PROC-002 AS-IS — Tư vấn và chọn hàng thủ công',2000,
            [('Sales','Bán hàng / tư vấn — SH-003',250,440),('Warehouse','Kho kiểm thông tin — SH-004',690,300)],
            'Không có website tìm/lọc MODEVA hiện tại. Ảnh, nhãn và bảng thủ công là nguồn mô phỏng; mẫu gần giống hoặc size chưa rõ cần hỏi thêm. Việc xem/tra lượng chưa là giữ hay hứa chiếc cuối. OQ-017 còn Open.')
    for args in [('Start','startEvent','Khách hỏi / xem hàng',160,430,'Sales'),('Clarify','manualTask','Hỏi mẫu / màu / size cần tìm',400,430,'Sales'),('Search','manualTask','Tra ảnh / nhãn / bảng ghi',650,430,'Sales'),('Enough','exclusiveGateway','Đủ thông tin tư vấn?',880,430,'Sales'),('Explain','manualTask','Giải thích mẫu, size, giá dự kiến',1130,430,'Sales'),('Record','manualTask','Ghi lựa chọn hoặc yêu cầu hỏi tiếp',1380,430,'Sales'),('End','endEvent','Kết quả tư vấn / lựa chọn',1600,430,'Sales'),('Check','manualTask','Kiểm mẫu / size / lượng theo nguồn',880,760,'Warehouse'),('Known','exclusiveGateway','Có căn cứ bổ sung?',1130,760,'Warehouse'),('Unknown','sendTask','Báo chưa rõ / không có phù hợp',1380,760,'Warehouse'),('Stop','endEvent','Chưa chọn được',1600,760,'Warehouse')]:m.node(*args)
    for s,t in [('Start','Clarify'),('Clarify','Search'),('Search','Enough'),('Explain','Record'),('Record','End'),('Check','Known'),('Unknown','Stop')]:m.flow(s,t)
    m.flow('Enough','Explain','Đủ');m.flow('Enough','Check','Chưa đủ',side1='b',side2='t',default=True,label=[895,555,145,35])
    m.flow('Known','Explain','Có',side1='t',side2='b',label=[1145,585,120,35]);m.flow('Known','Unknown','Chưa có',default=True)
    return m


def selection():
    m=Model(2,'to-be','PROC-002 TO-BE — Tra cứu và chọn đúng biến thể',3400,
            [('Main','Ứng dụng MODEVA — Proposed',250,1100)],
            'Xem/tra/chọn chưa giữ tồn hoặc tạo đơn. Hàng đang về, đã dành, chờ kiểm không được hứa như sẵn bán; kiểm lại tại cam kết PROC-007 sau này. Size guide/ảnh cần nguồn; OQ-017 chưa đóng. Bộ sưu tập/wishlist/review full scope là bổ trợ, không bắt mọi lần chọn phải đi qua.')
    for args in [('Start','startEvent','Có yêu cầu tìm / xem',160,430),('Input','serviceTask','Kiểm tiêu chí tìm / lọc / sắp xếp',400,430),('Valid','exclusiveGateway','Tiêu chí hợp lệ?',650,430),('Query','serviceTask','Tra dữ liệu mẫu / SKU hiện hành',880,430),('Found','exclusiveGateway','Có kết quả phù hợp?',1130,430),('Present','serviceTask','Hiển thị chi tiết / size / giá / lượng',1380,430),('Receive','receiveTask','Nhận lựa chọn tiếp theo',1630,430),('Action','exclusiveGateway','Khách muốn gì?',1880,430),('Check','serviceTask','Kiểm lại SKU lựa chọn',2130,430),('ChoiceOK','exclusiveGateway','SKU còn hợp lệ?',2380,430),('Selected','sendTask','Trả lựa chọn SKU, chưa giữ',2630,430),('End','endEvent','Có lựa chọn hợp lệ',2860,430),('Bad','sendTask','Nêu tiêu chí cần sửa',650,760),('BadEnd','endEvent','Chưa có kết quả tìm',880,760),('NoMatch','sendTask','Nêu không có / gợi ý đổi tiêu chí',1130,760),('NoEnd','endEvent','Chưa chọn được',1380,760),('Leave','endEvent','Dừng xem, chưa cam kết',2130,760),('Unavailable','sendTask','Báo cần chọn lại, không hứa hàng',2630,760),('Stop','endEvent','Chưa có lựa chọn hợp lệ',2860,760)]:m.node(*args)
    for key in ['Found','Present','Receive','Action','Check','ChoiceOK','Selected','End','NoMatch','NoEnd','Leave','Unavailable','Stop']:
        m.move(key,m.nodes[key]['x']+240,m.nodes[key]['y'])
    m.node('QueryKnown','exclusiveGateway','Nguồn tra đã rõ?',1130,430)
    m.node('QueryUnclear','sendTask','Báo chưa lấy được nguồn / cần kiểm',1130,1100)
    m.node('QueryWait','endEvent','Chưa kết luận có / hết hàng',1380,1100)
    m.nodes['Unavailable']['element'].set('name','Báo cần chọn lại / chờ kiểm, chưa hứa')
    for s,t in [('Start','Input'),('Input','Valid'),('Query','QueryKnown'),('Present','Receive'),('Receive','Action'),('Check','ChoiceOK'),('Selected','End'),('Bad','BadEnd'),('NoMatch','NoEnd'),('Unavailable','Stop'),('QueryUnclear','QueryWait')]:m.flow(s,t)
    m.flow('QueryKnown','Found','Đã rõ');m.flow('QueryKnown','QueryUnclear','Chưa rõ',side1='b',side2='t',default=True,label=[1145,930,140,35])
    m.flow('Valid','Query','Hợp lệ');m.flow('Valid','Bad','Cần sửa',side1='b',side2='t',default=True,label=[665,575,140,35])
    m.flow('Found','Present','Có');m.flow('Found','NoMatch','Không có',side1='b',side2='t',default=True,label=[1385,575,140,35])
    m.flow('Action','Check','Chọn SKU');m.flow('Action','Query','Xem tiếp',side1='b',side2='b',via=[(2120,610),(880,610)],label=[1580,615,130,35])
    m.flow('Action','Leave','Dừng',start_override=(2132,443),side2='t',via=[(2240,443),(2240,690),(2370,690)],default=True,label=[2250,600,130,35])
    m.flow('ChoiceOK','Selected','Còn hợp lệ');m.flow('ChoiceOK','Unavailable','Không còn / chưa rõ',side1='b',via=[(2620,760)],default=True,label=[2640,600,160,35])
    return m


def manual_cart():
    m=Model(3,'as-is','PROC-003 AS-IS — Ghi nháp các món đang hỏi',2250,
            [('Sales','Bán hàng / tư vấn — SH-003',250,770)],
            'Chưa có giỏ hàng số. Danh sách món trên phiếu/tin nhắn chỉ là cách đáp ứng nhu cầu; chưa có quy tắc giữ tồn MODEVA được xác nhận. Kết thúc nháp không tự thành đơn/thu/giữ. Giá tổng minh họa chưa là snapshot đã chốt; OQ-001/004/014 vẫn cần làm rõ.')
    for args in [('Start','startEvent','Khách gom / thay món',160,430,'Sales'),('Collect','manualTask','Gom SKU / số lượng từ trao đổi',400,430,'Sales'),('Update','manualTask','Sửa nháp theo yêu cầu hiện tại',650,430,'Sales'),('Clear','exclusiveGateway','Món / lượng đã rõ?',880,430,'Sales'),('Total','manualTask','Tính / báo lại tổng dự kiến',1130,430,'Sales'),('Decision','exclusiveGateway','Khách quyết định?',1380,430,'Sales'),('Handoff','manualTask','Chuyển nháp để xác nhận mua',1630,430,'Sales'),('End','endEvent','Bàn giao sang PROC-004',1870,430,'Sales'),('Ask','sendTask','Hỏi bổ sung thông tin thiếu',1130,760,'Sales'),('Wait','endEvent','Nháp còn chờ bổ sung',1380,760,'Sales'),('Leave','manualTask','Ghi dừng / bỏ nháp phù hợp',1630,760,'Sales'),('Stop','endEvent','Chưa xác nhận mua',1870,760,'Sales')]:m.node(*args)
    for s,t in [('Start','Collect'),('Collect','Update'),('Update','Clear'),('Total','Decision'),('Handoff','End'),('Ask','Wait'),('Leave','Stop')]:m.flow(s,t)
    m.flow('Clear','Total','Đã rõ');m.flow('Clear','Ask','Chưa rõ',side1='b',via=[(880,760)],default=True,label=[895,650,140,35])
    m.flow('Decision','Handoff','Muốn chốt');m.flow('Decision','Collect','Sửa / thêm',side1='b',side2='b',via=[(1380,610),(400,610)],label=[520,615,130,35])
    m.flow('Decision','Leave','Dừng mua',start_override=(1392,443),side2='t',via=[(1500,443),(1500,690),(1630,690)],default=True,label=[1510,600,130,35])
    return m


def cart():
    m=Model(3,'to-be','PROC-003 TO-BE — Giỏ và tổng dự kiến',3400,
            [('Main','Ứng dụng MODEVA — Proposed',250,1350)],
            'Thêm/sửa/xóa giỏ không giữ/nhả tồn, không tạo đơn/thu hoặc chiếm quota voucher. Tổng chỉ dự kiến; checkout PROC-004/007 kiểm lại. Kết quả chưa rõ: giữ tham chiếu/tra lại, không tự thêm lần nữa. Không tự đặt TTL giỏ, chi tiết còn OQ-001/004/014.')
    for args in [('Start','startEvent','Mở giỏ / có thao tác',160,430),('Load','serviceTask','Tra giỏ / tham chiếu hiện hành',400,430),('Known','exclusiveGateway','Nguồn / kết quả rõ?',650,430),('Action','receiveTask','Nhận thêm / sửa / xóa / tiếp tục',880,430),('Type','exclusiveGateway','Loại hành động?',1130,430),('Validate','serviceTask','Kiểm SKU / lượng / thao tác',1380,430),('Valid','exclusiveGateway','Đủ điều kiện cập nhật?',1630,430),('Apply','serviceTask','Cập nhật đúng ý định giỏ',1880,430),('Price','serviceTask','Tính lại giá / ưu đãi dự kiến',2130,430),('Reply','sendTask','Trả giỏ / tổng và thay đổi rõ',2380,430),('Next','exclusiveGateway','Tiếp tục thế nào?',2630,430),('Checkout','sendTask','Chuyển lựa chọn sang checkout',2860,760),('End','endEvent','Sang PROC-004, chưa giữ',2860,970),('Unclear','sendTask','Báo chưa rõ / tra tham chiếu',650,1100),('UnclearEnd','endEvent','Chưa cập nhật chắc chắn',880,1100),('Bad','sendTask','Nêu dữ liệu cần sửa / SKU đổi',1880,1100),('BadEnd','endEvent','Giỏ cũ / kết quả bị từ chối',2130,1100),('Leave','endEvent','Dừng, không tạo cam kết',1380,760)]:m.node(*args)
    for key,x,y in [('Reply',2630,430),('Next',2880,430),('Checkout',3110,760),('End',2630,970)]:m.move(key,x,y)
    m.nodes['Checkout']['element'].tag=tag('bpmn:serviceTask');m.nodes['Checkout']['kind']='serviceTask'
    m.nodes['Checkout']['element'].set('name','Kiểm điều kiện chuyển giỏ')
    m.nodes['Price']['element'].set('name','Tra kết quả / tính tổng khi đủ nguồn')
    m.node('ResultKnown','exclusiveGateway','Cập nhật / tổng đã rõ?',2380,430)
    m.node('MutationUnclear','sendTask','Báo chưa rõ; tra lại, không thêm mù',2380,1100)
    m.node('MutationWait','endEvent','Giữ tham chiếu để xác minh',2630,1100)
    m.node('LeaveAfterUpdate','endEvent','Dừng với giỏ, chưa cam kết',2880,1100)
    m.node('CheckoutReady','exclusiveGateway','Giỏ đủ điều kiện chuyển?',3110,970)
    m.node('Handoff','sendTask','Chuyển lựa chọn để checkout kiểm lại',2860,970)
    m.node('CheckoutBad','sendTask','Báo giỏ rỗng / cần kiểm trước chuyển',3110,1380)
    m.node('CheckoutWait','endEvent','Chưa chuyển mua, chưa giữ',2860,1380)
    for s,t in [('Start','Load'),('Load','Known'),('Action','Type'),('Validate','Valid'),('Apply','Price'),('Price','ResultKnown'),('Reply','Next'),('Unclear','UnclearEnd'),('Bad','BadEnd'),('MutationUnclear','MutationWait')]:m.flow(s,t)
    m.flow('ResultKnown','Reply','Đã rõ');m.flow('ResultKnown','MutationUnclear','Chưa rõ',side1='b',side2='t',default=True,label=[2395,930,140,35])
    m.flow('Known','Action','Rõ');m.flow('Known','Unclear','Chưa rõ',side1='b',side2='t',default=True,label=[665,930,140,35])
    m.flow('Type','Validate','Thêm / sửa / xóa');m.flow('Type','Leave','Dừng',side1='b',via=[(1130,760)],default=True,label=[1145,660,130,35])
    m.flow('Type','Checkout','Tiếp tục mua',side1='t',side2='t',via=[(1130,300),(3110,300)],label=[1930,305,150,35])
    m.flow('Valid','Apply','Hợp lệ');m.flow('Valid','Bad','Không hợp lệ',side1='b',via=[(1630,1100)],default=True,label=[1645,930,150,35])
    m.flow('Next','Action','Sửa tiếp',side1='b',side2='b',via=[(2880,610),(880,610)],label=[2560,615,130,35])
    m.flow('Next','Checkout','Checkout',side1='r',side2='l',via=[(2990,430),(2990,760)],label=[2950,630,130,35])
    m.flow('Next','LeaveAfterUpdate','Dừng',start_override=(2892,443),side2='t',via=[(2960,443),(2960,1030),(2880,1030)],default=True,label=[2800,1000,130,35])
    m.flow('Checkout','CheckoutReady',side1='b',side2='t')
    m.flow('CheckoutReady','Handoff','Đủ',side1='l',side2='r',label=[2930,935,130,35]);m.flow('Handoff','End',side1='l',side2='r')
    m.flow('CheckoutReady','CheckoutBad','Chưa đủ',side1='b',side2='t',default=True,label=[3125,1190,130,35]);m.flow('CheckoutBad','CheckoutWait',side1='l',side2='r')
    return m

BUILDERS={'PROC-001':[manual_identity,account],'PROC-002':[manual_selection,selection],'PROC-003':[manual_cart,cart]}
def main():
    parser=argparse.ArgumentParser();parser.add_argument('--process',choices=BUILDERS);parser.add_argument('--force',action='store_true');args=parser.parse_args()
    for pid,builders in BUILDERS.items():
        if args.process and args.process!=pid:continue
        for build in builders:
            m=build();path=ROOT/'diagrams/bpmn'/pid/(m.variant+'.bpmn');path.parent.mkdir(parents=True,exist_ok=True)
            if path.exists() and not args.force:raise SystemExit(f'Protected existing {pid}/{path.name}; edit in modeler or explicitly use --force to rebuild')
            path.write_bytes(m.xml());print(f'Created {pid}/{path.name}: {len(m.nodes)} flow nodes, {len(m.flows)} sequence flows; simulated/non-executable')

if __name__=='__main__':main()
