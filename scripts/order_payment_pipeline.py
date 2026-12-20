"""Render/check proposed order-payment documentation; never execute payments or orders."""
import argparse
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/05-business-rules'
SPEC=ROOT/'docs/04-requirements-specification'


def load_model():
    model=json.loads((OUT/'order-payment-model.json').read_text(encoding='utf-8'))
    assert model['evidence_type']=='Simulated' and model['status']=='Draft/Proposed'
    original=json.loads((ROOT/'diagrams/uml/states.json').read_text(encoding='utf-8'))
    order=model['order'];assert order['states']==original['states'] and order['initial']=='Pending'
    transitions=order['transitions'];assert [t['id'] for t in transitions]==[f'T{i:02}' for i in range(1,13)]
    assert [{k:t[k] for k in ['id','source','target','guard']} for t in transitions[:11]]==original['transitions']
    actions={a['code']:a for a in json.loads((SPEC/'access-policy.json').read_text(encoding='utf-8'))['actions']}
    pairs=set()
    for t in transitions:
        pair=(t['source'],t['target']);assert pair not in pairs and t['source']!=t['target'];pairs.add(pair)
        assert set(pair)<=set(order['states']) and t['guard'] and t['actor']
        assert t['stock_effect'] in {'none','issue_once','release_remaining_once','return_receipt_separate'}
        assert all(a in actions for a in t['actions']) and type(t['conditional_policy']) is bool
        if t['target']=='Cancelled':assert t['source'] in {'Pending','Confirmed','Processing'} and t['stock_effect']=='release_remaining_once'
        if t['stock_effect']=='issue_once':assert t['id'] in {'T03','T12'}
    assert transitions[-1]['source']=='Processing' and transitions[-1]['target']=='Delivered' and transitions[-1]['conditional_policy']
    assert sum(t['conditional_policy'] for t in transitions)==5
    return model


def order_doc(model):
    order=model['order'];by_pair={(t['source'],t['target']):t for t in order['transitions']}
    text='''# MODEVA — Quy tắc trạng thái đơn cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-090 |
| Phần / phiên bản | P05-02 / 0.1 |
| Trạng thái | Draft/Proposed; toàn bộ mô hình và tình huống là mô phỏng |
| Trace | FR-006/011/014/015/020/022/025/028; UC-010/015…019/023/026; BRL-016/017/019/020/023…030 |

Nguồn sửa: [order-payment-model.json](order-payment-model.json), sinh/kiểm bằng [pipeline](../../scripts/order_payment_pipeline.py). Kế thừa đúng8 state và11 cạnh có guard của [mô hình P04-07](../../diagrams/uml/states.md), thêm T12 nhận trực tiếp/quầy dưới dạng đề xuất để thiết kế. Không đổi nguồn UC/FR/quyền hoặc đóng OQ; T05/T09/T10/T11/T12 còn điều kiện policy cần quyết định trước code.

<a id="order-state-contract"></a>
## Ý nghĩa8 trạng thái

| State | Ý nghĩa đề xuất cho core / giới hạn |
|---|---|
| Pending | Đơn đã được tiếp nhận ở mốc tạo hợp lệ, đang chờ xử lý; không đồng nghĩa đã thu. Đề xuất luồng demo order.create ghi đơn Pending cùng cam kết R khi đủ guard; PurchaseRequest thiếu dữ liệu vẫn là request, chưa ép thành Order |
| Confirmed | Nội dung/snapshot và điều kiện nhận xử lý đã được xác nhận theo quyền; không tự coi mọi phương thức đã paid |
| Processing | Đang chuẩn bị theo đơn/phần giữ đúng nguồn; soạn xong vẫn chưa là hàng ra shop |
| Shipping | Đã bàn giao thực theo luồng giao xa có nguồn, khác việc tạo nhãn/vận đơn |
| Delivered | Có nguồn giao/khách nhận hợp lệ; COD đã giao chưa chứng minh carrier đã thu hoặc shop đã nhận tiền |
| Completed | Hoàn tất theo điều kiện và authority cần chốt; không tự đạt chỉ vì Delivered/đã thu. Thiếu policy giữ việc chờ và state trước |
| Cancelled | Đủ kết quả hủy hợp lệ trước ra shop cho phần áp; tiền muộn/refund/quota có nghĩa vụ riêng, không xóa lịch sử |
| Returned | Projection trả ở cấp toàn đơn chỉ khi định nghĩa/policy và nguồn nhận/kiểm đủ; trả một phần theo dòng/case, chưa ép toàn đơn Returned. Không tự nói đã hoàn tiền/hàng đã đủ bán |

Mốc Pending/cam kết trên là refinement **đề xuất cho demo**, cần baseline cùng OQ-001/003 trước implementation. Tiền, giao, việc chờ/phê duyệt là các chiều riêng, không thêm state Order thứ9. Không coi state hiện tại là bằng chứng vật lý nếu nguồn bàn giao chưa rõ hoặc mâu thuẫn.

<a id="transition-matrix"></a>
## Ma trận chuyển đầy đủ8×8

Txx=chỉ được xét khi guard và action đủ; S=giữ state/tra kết quả, không tạo lại tác động; D=không có chuyển trực tiếp trong mô hình này. S không chặn một case/sự kiện khác hợp lệ có cùng state, chỉ không tạo lần chuyển đơn mới vì retry. Mọi API tương lai kiểm server, không cho client patch state tự do.

| Từ / sang | '''+' | '.join(order['states'])+' |\n|---|'+'---|'*8+'\n'
    for source in order['states']:
        cells=['S' if source==target else by_pair[(source,target)]['id'] if (source,target) in by_pair else 'D' for target in order['states']]
        text+=f'| {source} | '+' | '.join(cells)+' |\n'
    text+='''
64 ô gồm12 cạnh có guard,8 ô giữ state và44 ô không chuyển trực tiếp. Cạnh không được xét không bị thay bằng nhảy vòng qua state trung gian để lách guard.

## Actor, điều kiện và tác động

Người khởi phát khác System handler ghi state. Vai trò trong cột actor chỉ được dùng action/phần việc đã cấp ở [Role & Permission Matrix](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md); không vì xuất hiện ở cùng cạnh mà được mọi action. Admin kỹ thuật không tự authority; Customer/Guest chỉ gửi yêu cầu own/proven, không tự chuyển state. Ô C thiếu điều kiện phải chờ/từ chối.

| Cạnh | Từ → sang | Actor / action | Guard / tác động tồn |
|---|---|---|---|
'''
    effects={'none':'Không phát sinh biến động tồn chỉ vì đổi nhãn.','issue_once':'Xuất đúng phần một lần: Q−q/R−q, A không tăng; không xuất lại nếu nguồn đã áp.','release_remaining_once':'Nhả đúng R còn chưa xuất một lần: R−q, Q giữ nguyên; quota theo policy riêng.','return_receipt_separate':'Nhận/kiểm theo cùng nguồn receipt riêng, không tự cộng Q/H thêm lần nữa từ chuyển state; đủ bán mới H→Q.'}
    for t in order['transitions']:
        actions=', '.join(t['actions'])
        text+=f'| {t["id"]} | {t["source"]} → {t["target"]} | {t["actor"]}; {actions} | {t["guard"]} {effects[t["stock_effect"]]} |\n'
    text+='''
<a id="pos-and-evidence"></a>
## Quầy/nhận trực tiếp, retry và tranh lệch

T12 đề xuất Processing→Delivered cho hàng thực giao ngay tại quầy/khách đến nhận, theo FR-011/UC-026 và fulfillment.handoff. Không tạo carrier/Shipping giả. UI không buộc nhân viên bấm qua nhiều nút state: một action có thể ghi các mốc thực đủ guard trong cùng luồng, nhưng không bịa mốc chuẩn bị/giao hoặc bỏ guard. Nếu chưa đủ định nghĩa/authority/bằng chứng, giữ việc chờ, chưa coi nhánh POS đã baseline. Giao bất định không giao lại/nhả mù dù chưa ghi Delivered.

Nguồn carrier báo giao trái phản ánh khách: giữ cả hai, mở tranh lệch theo FR-032 và không tự sửa source để đóng case. Hủy request/ACK chặn giao chưa đủ chuyển Cancelled. Thu muộn sau Cancelled không có cạnh tự hồi Confirmed/SKU, thất bại payment không tự Cancelled/nhả. Rút yêu cầu hủy không phục hồi state hoặc xóa tác động đã có.

Tái kiểm quyền/bản/mốc và hủy–handoff tại ghi. Cùng source/ý định đã áp trả/tra kết quả cũ, key cũ khác nội dung giữ xung đột để xử lý; không ghi state/stock/money lặp. Snapshot/lịch sử giữ trước-sau, actor, nguồn, mốc xảy ra nếu biết và mốc ghi. Guard giao dịch cần kiểm bằng database thật sau gate8; tài liệu không chứng minh chống race.

## Đầu vào giao diện

Timeline ngắn dùng8 nhãn đơn, bên cạnh có trạng thái tiền/giao và việc còn. “Đã gửi yêu cầu hủy”, “Chờ xác minh giao” là thông tin case, không state đơn mới. Hiện rõ lý do thao tác chưa đủ điều kiện, giữ nội dung form khi lỗi và đường tra tham chiếu cũ khi kết quả chưa rõ. Nút nghiệp vụ theo capability/object/field/mốc; ẩn nút chưa thay kiểm server. Tái dùng [UI direction core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff).

**Cần chốt trước code:** mốc Pending/Confirmed, điều kiện Completed, Returned toàn/phần/giao thất bại/sau Completed, mapping POS và authority từng mốc theo OQ-001/003/006/010. Không tự thêm thời hạn tự hoàn tất hoặc timeout giữ hàng. Xem [inventory core](INVENTORY_RULES.md) cho Q/R/A/H/I; chưa Screen/API/TC hoặc app chạy.
'''
    return text


def main():
    p=argparse.ArgumentParser();p.add_argument('--write',action='store_true');p.add_argument('--check',action='store_true');a=p.parse_args();assert a.write!=a.check
    model=load_model();outputs={OUT/'ORDER_STATE_RULES.md':order_doc(model)}
    for path,text in outputs.items():
        text=text.rstrip()+'\n'
        if a.write:path.write_text(text,encoding='utf-8')
        else:assert path.read_text(encoding='utf-8')==text,str(path)
    print('Passed:8 order states/64 matrix cells/12 guarded transitions/known action codes;11 original edges preserved;matching views. Product tests Not Run.')


if __name__=='__main__':main()
