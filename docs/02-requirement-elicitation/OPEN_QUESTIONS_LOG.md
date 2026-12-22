# MODEVA — Open Questions Log

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-003 |
| Version / ngày | 0.6 / 2026-12-19 |
| Phần | bước 02.02 khởi tạo, bước 02.03…05 bổ sung |
| Trạng thái | 24 vấn đề: 16 Open, 8 Partially clarified — Proposed; chưa có xác nhận doanh nghiệp thật |
| Revision | 0.1: 18 vấn đề; 0.2: OQ-019/020; 0.3: hướng CFX; 0.4: nguồn bước 02.04; 0.5: OQ-021…024; 0.6: OQ-016 rõ một phần qua catalogue/MoSCoW Proposed |

## Quy tắc sử dụng

Đây là những quyết định/thông tin nghiệp vụ cần làm rõ, không phải danh sách lỗi sản phẩm hoặc câu hỏi đã có đáp án. Nguồn là sáu bản ghi mô phỏng có câu hỏi, câu trả lời và ghi chú BA tách biệt. Toàn bộ owner dưới đây là **vai trò đề xuất trong tình huống mô phỏng**, không phải người thật đã nhận deadline. Mốc là phần/gate phụ thuộc, chưa là ngày hẹn thật.

bước 02.02 khởi tạo OQ. bước 02.03 đã phân tích đủ năm conflict và ghi biên bản mô phỏng; bảy OQ rõ thêm về hướng đề xuất, chưa đủ chi tiết/validation để đóng. Chỉ đóng khi có kết luận có căn cứ, nguồn/decision, tác động và tài liệu được cập nhật. Nếu tiếp tục bằng mô phỏng, kết luận vẫn phải ghi mô phỏng, không xác nhận ASM thật. Target BO và các baseline Phase 1 giữ nguyên.

<a id="oq-001"></a>
## OQ-001 — Thời điểm cam kết tồn và hết hạn giữ

- **Nguồn:** [INT-001/01](interviews/INT-001.md#ans-001-01), [INT-001/05](interviews/INT-001.md#ans-001-05), [INT-003/04](interviews/INT-003.md#ans-003-04), [INT-003/05](interviews/INT-003.md#ans-003-05), [INT-004/03](interviews/INT-004.md#ans-004-03), [INT-004/04](interviews/INT-004.md#ans-004-04), [INT-004/05](interviews/INT-004.md#ans-004-05), [INT-004/11](interviews/INT-004.md#ans-004-11), [INT-005/03](interviews/INT-005.md#ans-005-03), [INT-005/05](interviews/INT-005.md#ans-005-05), [INT-005/09](interviews/INT-005.md#ans-005-09), [INT-006/05](interviews/INT-006.md#ans-006-05), [INT-006/09](interviews/INT-006.md#ans-006-09), [INT-006/10](interviews/INT-006.md#ans-006-10).
- **Cần làm rõ / ảnh hưởng:** mốc chuyển từ tư vấn sang hứa đúng SKU; điều kiện giữ/nhả, ưu tiên quầy-online và hàng chờ về. Chưa có TTL hoặc thứ tự ưu tiên được chốt; ảnh hưởng CND-002, BO-001.
- **Owner và bên cần tham vấn:** SH-002 tổng hợp; SH-001 quyết định đề xuất, SH-003/004/005 cung cấp luồng.
- **Mốc:** lấy thêm góc nhìn bước 02.03; kết luận cần trước đặc tả giữ kho Phase 4–5.
- **Tiêu chí đóng / trạng thái:** có điểm cam kết, điều kiện hết giữ và ngoại lệ nhất quán với kho/đơn/tiền, nguồn quyết định và tác động; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-001](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001) — Điểm cam kết/giữ chung, không giữ vô hạn từ tư vấn/giỏ; chưa chốt TTL theo payment/COD, hết giữ và kết quả tiền muộn. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-002"></a>
## OQ-002 — Định nghĩa request hợp lệ và không đếm lặp

- **Nguồn:** [INT-001/02](interviews/INT-001.md#ans-001-02), [INT-001/10](interviews/INT-001.md#ans-001-10), [INT-002/04](interviews/INT-002.md#ans-002-04), [INT-003/01](interviews/INT-003.md#ans-003-01), [INT-003/04](interviews/INT-003.md#ans-003-04), [INT-005/03](interviews/INT-005.md#ans-005-03), [INT-006/01](interviews/INT-006.md#ans-006-01), [INT-006/03](interviews/INT-006.md#ans-006-03).
- **Cần làm rõ / ảnh hưởng:** trường hợp hỏi giá, thiếu thông tin, nhắn lại, hết SKU trước tạo đơn và cùng ý định qua nhiều kênh; ảnh hưởng CND-001, KPI-001/002.
- **Owner và bên cần tham vấn:** SH-002 cùng SH-003/005; BA đối chiếu định nghĩa BO.
- **Mốc:** trước catalogue bước 02.05 và thiết kế dữ liệu đo.
- **Tiêu chí đóng / trạng thái:** có ví dụ tính/không tính, cách gắn request-order và cách sửa hợp nhất có dấu vết; không đếm riêng mỗi tin nhắn; **Open**.

<a id="oq-003"></a>
## OQ-003 — Trường được sửa theo mốc và điểm bàn giao

- **Nguồn:** [INT-002/02](interviews/INT-002.md#ans-002-02), [INT-002/03](interviews/INT-002.md#ans-002-03), [INT-002/05](interviews/INT-002.md#ans-002-05), [INT-003/01](interviews/INT-003.md#ans-003-01), [INT-003/03](interviews/INT-003.md#ans-003-03), [INT-003/07](interviews/INT-003.md#ans-003-07), [INT-003/09](interviews/INT-003.md#ans-003-09), [INT-004/03](interviews/INT-004.md#ans-004-03), [INT-004/12](interviews/INT-004.md#ans-004-12), [INT-005/02](interviews/INT-005.md#ans-005-02), [INT-005/03](interviews/INT-005.md#ans-005-03), [INT-005/07](interviews/INT-005.md#ans-005-07), [INT-005/12](interviews/INT-005.md#ans-005-12), [INT-006/06](interviews/INT-006.md#ans-006-06).
- **Cần làm rõ / ảnh hưởng:** sửa lỗi gõ khác đổi SKU/giá/địa chỉ; cập nhật phiếu đã soạn/gửi; ai đang phụ trách khi đổi ca; ảnh hưởng CND-003/004/006.
- **Owner và bên cần tham vấn:** SH-002; SH-003/004/005 và SH-001 với ngoại lệ giá/tiền.
- **Mốc:** bổ sung bước 02.03; chốt điều kiện trong UC/permission Phase 4.
- **Tiêu chí đóng / trạng thái:** có ma trận field–mốc–actor–duyệt–tác động và đường chuyển việc; không giao quyền toàn bộ chỉ để sửa nhanh; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003) — Chọn phân nhóm field × mốc × tác động; chưa chốt đầy đủ matrix, lock/version và điểm bàn giao từng field. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-004"></a>
## OQ-004 — Giá có hiệu lực, cộng dồn ưu đãi và ngoại lệ

- **Nguồn:** [INT-001/06](interviews/INT-001.md#ans-001-06), [INT-003/06](interviews/INT-003.md#ans-003-06), [INT-003/09](interviews/INT-003.md#ans-003-09), [INT-006/04](interviews/INT-006.md#ans-006-04).
- **Cần làm rõ / ảnh hưởng:** phân biệt giá chương trình với voucher, giới hạn giảm/quota/cộng dồn, giá bài đăng và giá đã chốt; ảnh hưởng CND-005/006, BO-007.
- **Owner và bên cần tham vấn:** SH-001 quyết định đề xuất, SH-002/003/005 phân tích cách áp dụng.
- **Mốc:** conflict review bước 02.03; decision table đầy đủ Phase 5.
- **Tiêu chí đóng / trạng thái:** có điều kiện hiệu lực, tổ hợp cho/không cho, thẩm quyền và ví dụ biên; chưa coi một voucher/core là policy được duyệt; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-004](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-004) — Core một mã cấp đơn và giải thích điều kiện; còn bảng tương thích với giá đã giảm, quota/cap/rounding và các tổ hợp full scope. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-005"></a>
## OQ-005 — Công thức báo cáo và kỳ ghi nhận

- **Nguồn:** [INT-001/04](interviews/INT-001.md#ans-001-04), [INT-002/08](interviews/INT-002.md#ans-002-08), [INT-005/01](interviews/INT-005.md#ans-005-01), [INT-005/04](interviews/INT-005.md#ans-005-04), [INT-005/08](interviews/INT-005.md#ans-005-08).
- **Cần làm rõ / ảnh hưởng:** mốc ghi nhận bán quản trị, hủy/hoàn/giảm/ship, hoàn tiền khác kỳ và đối soát COD; ảnh hưởng CND-008/013, BO-005.
- **Owner và bên cần tham vấn:** SH-002 chuẩn bị ví dụ, SH-001 quyết định nhu cầu quản trị; SH-005 bổ sung tham chiếu.
- **Mốc:** trước công thức chỉ số Phase 5 và thiết kế báo cáo.
- **Tiêu chí đóng / trạng thái:** mỗi chỉ số có công thức/nguồn/cut-off và ví dụ đối chiếu, không đồng nhất doanh thu với tiền COD về; **Open**.

<a id="oq-006"></a>
## OQ-006 — Phân quyền theo nhiệm vụ và người thay ca

- **Nguồn:** [INT-001/07](interviews/INT-001.md#ans-001-07), [INT-001/11](interviews/INT-001.md#ans-001-11), [INT-002/01](interviews/INT-002.md#ans-002-01), [INT-002/03](interviews/INT-002.md#ans-002-03), [INT-002/07](interviews/INT-002.md#ans-002-07), [INT-003/07](interviews/INT-003.md#ans-003-07), [INT-004/01](interviews/INT-004.md#ans-004-01), [INT-004/06](interviews/INT-004.md#ans-004-06), [INT-004/07](interviews/INT-004.md#ans-004-07), [INT-005/07](interviews/INT-005.md#ans-005-07).
- **Cần làm rõ / ảnh hưởng:** tập quyền ORD so với SAL, điều chỉnh tồn, giá, duyệt và thay quyền; người thay khi vắng; ảnh hưởng CND-004/010.
- **Owner và bên cần tham vấn:** SH-001/002; SH-009 kiểm khả năng quản trị, BA/TECH kiểm thiết kế sau.
- **Mốc:** permission matrix Phase 4 trước gate Phase 8.
- **Tiêu chí đóng / trạng thái:** có permission và ủy quyền đúng tình huống, người duyệt độc lập khi bắt buộc, điểm dừng khi thiếu người; không tăng headcount giả; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-003](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-003) — Có hướng quyền theo nhiệm vụ, không dùng account chung hoặc tự duyệt; tập quyền/ủy quyền/hạn mức cụ thể và ca vắng người vẫn cần đặc tả. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-007"></a>
## OQ-007 — Quyết định và thực hiện hoàn tiền

- **Nguồn:** [INT-001/07](interviews/INT-001.md#ans-001-07), [INT-001/09](interviews/INT-001.md#ans-001-09), [INT-001/11](interviews/INT-001.md#ans-001-11), [INT-002/07](interviews/INT-002.md#ans-002-07), [INT-004/07](interviews/INT-004.md#ans-004-07), [INT-004/09](interviews/INT-004.md#ans-004-09), [INT-005/06](interviews/INT-005.md#ans-005-06), [INT-005/07](interviews/INT-005.md#ans-005-07), [INT-005/09](interviews/INT-005.md#ans-005-09), [INT-006/09](interviews/INT-006.md#ans-006-09).
- **Cần làm rõ / ảnh hưởng:** hạn mức, ai đề nghị/duyệt/thực hiện, khi cùng người hoặc owner vắng, hoàn trước/sau kiểm; ảnh hưởng CND-009/010.
- **Owner và bên cần tham vấn:** SH-001/002/005; TECH đánh giá mock/refund ở phần thiết kế.
- **Mốc:** trước rule/payment/refund Phase 5–6.
- **Tiêu chí đóng / trạng thái:** có thẩm quyền/điều kiện, nguồn quyết định và xử lý thiếu reviewer; không tự đặt hạn mức tiền hoặc giao dịch thật; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005) — Tách đề nghị/duyệt/thực hiện và căn cứ hàng/tiền; chưa chốt hạn mức, trường hợp hoàn trước kiểm hoặc policy chênh lệch. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-008"></a>
## OQ-008 — Nguồn volume, lỗi và giao dịch phục hồi

- **Nguồn:** [INT-001/01](interviews/INT-001.md#ans-001-01), [INT-001/03](interviews/INT-001.md#ans-001-03), [INT-001/10](interviews/INT-001.md#ans-001-10), [INT-002/04](interviews/INT-002.md#ans-002-04), [INT-004/08](interviews/INT-004.md#ans-004-08), [INT-006/05](interviews/INT-006.md#ans-006-05).
- **Cần làm rõ / ảnh hưởng:** ASM-B04/05/06/07/13 chưa có sổ thật; yêu cầu không thành đơn và giao dịch thay thế phải được ghi; ảnh hưởng mô hình lợi ích và KPI.
- **Owner và bên cần tham vấn:** SH-002/BA, SH-001 cung cấp cơ sở nếu là dự án thật.
- **Mốc:** trước bất kỳ claim baseline/hiệu quả thực; portfolio giữ nhãn giả định.
- **Tiêu chí đóng / trạng thái:** dữ liệu đủ kỳ/nguồn/mẫu số hoặc quyết định tiếp tục giả định có nhãn; việc chọn giả định không đồng nghĩa xác minh thật; **Open**.

<a id="oq-009"></a>
## OQ-009 — Chi phí/công suất và build-versus-buy

- **Nguồn:** [INT-001/08](interviews/INT-001.md#ans-001-08).
- **Cần làm rõ / ảnh hưởng:** báo giá vendor, công vận hành, thời gian học và nguồn lực thật chưa có; 48 triệu core và WBS full vẫn là bài tính.
- **Owner và bên cần tham vấn:** chủ portfolio cho công suất học tập; SH-001/002 trong kịch bản thương mại.
- **Mốc:** re-estimate tại baseline/gate; trước quyết định đầu tư thật nếu có.
- **Tiêu chí đóng / trạng thái:** có mục tiêu quyết định, dữ liệu fit-gap/cost/capacity và scope đúng; không dùng mô phỏng làm báo giá/ngân sách duyệt; **Open**.

<a id="oq-010"></a>
## OQ-010 — Điều kiện đổi/trả và phân loại hàng về

- **Nguồn:** [INT-001/09](interviews/INT-001.md#ans-001-09), [INT-002/06](interviews/INT-002.md#ans-002-06), [INT-002/09](interviews/INT-002.md#ans-002-09), [INT-004/04](interviews/INT-004.md#ans-004-04), [INT-004/09](interviews/INT-004.md#ans-004-09), [INT-004/11](interviews/INT-004.md#ans-004-11), [INT-005/06](interviews/INT-005.md#ans-005-06), [INT-005/09](interviews/INT-005.md#ans-005-09), [INT-006/02](interviews/INT-006.md#ans-006-02), [INT-006/05](interviews/INT-006.md#ans-006-05), [INT-006/09](interviews/INT-006.md#ans-006-09).
- **Cần làm rõ / ảnh hưởng:** thời hạn, tình trạng, lỗi/nhãn, chờ kiểm, đổi size hết hàng và tác động tiền/kho; ảnh hưởng CND-009.
- **Owner và bên cần tham vấn:** SH-002 tổng hợp, SH-001 quyết định policy đề xuất; SH-004/005/006 bổ sung.
- **Mốc:** bước 02.03 lấy nguồn; Phase 5 chốt decision table.
- **Tiêu chí đóng / trạng thái:** có điều kiện và ngoại lệ, chứng từ kiểm, lựa chọn xử lý và thông báo; không tự ghi 7/30 ngày hoặc tự cộng hàng sẵn bán; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-005](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-005) — Có hướng kiểm nhận, cách ly, lựa chọn khách và giữ hàng thay; thời hạn/điều kiện/phí/giá chênh chưa đủ để chốt. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-011"></a>
## OQ-011 — Nguồn mốc sự kiện để đo độ trễ

- **Nguồn:** [INT-002/10](interviews/INT-002.md#ans-002-10), [INT-004/10](interviews/INT-004.md#ans-004-10), [INT-005/04](interviews/INT-005.md#ans-005-04), [INT-006/10](interviews/INT-006.md#ans-006-10).
- **Cần làm rõ / ảnh hưởng:** nguồn occurred_at độc lập với recorded_at và cách biết mốc bị thiếu log; ảnh hưởng CND-011, KPI-004.
- **Owner và bên cần tham vấn:** SH-002/005/004, BA/TECH thiết kế phép đo.
- **Mốc:** trước định nghĩa dữ liệu sự kiện và kiểm KPI.
- **Tiêu chí đóng / trạng thái:** có nguồn/timezone/cut-off, xử lý ghi muộn/thiếu; nếu không đủ thì ghi chưa đo, không giả dùng cùng một timestamp; **Open**.

<a id="oq-012"></a>
## OQ-012 — Đo công chủ động và đa nhiệm

- **Nguồn:** [INT-001/10](interviews/INT-001.md#ans-001-10), [INT-002/08](interviews/INT-002.md#ans-002-08), [INT-002/10](interviews/INT-002.md#ans-002-10), [INT-003/10](interviews/INT-003.md#ans-003-10).
- **Cần làm rõ / ảnh hưởng:** tách chờ khách/kho/đóng gói và làm nhiều việc; thời gian tổng hợp/đối chiếu báo cáo; ảnh hưởng CND-012 và lợi ích quy đổi.
- **Owner và bên cần tham vấn:** BA/SH-002 cùng SH-003/005.
- **Mốc:** thiết kế observation bước 02.04; trước claim actual thời gian/KPI.
- **Tiêu chí đóng / trạng thái:** có định nghĩa đoạn công, cách chọn mẫu hai kênh/ca và cách báo coverage; không gọi đóng vai là time study thật; **Open**.

<a id="oq-013"></a>
## OQ-013 — Hủy sau bàn giao và ngữ nghĩa tác vụ chờ

- **Nguồn:** [INT-002/06](interviews/INT-002.md#ans-002-06), [INT-004/11](interviews/INT-004.md#ans-004-11), [INT-005/01](interviews/INT-005.md#ans-005-01), [INT-005/06](interviews/INT-005.md#ans-005-06), [INT-006/06](interviews/INT-006.md#ans-006-06), [INT-006/08](interviews/INT-006.md#ans-006-08).
- **Cần làm rõ / ảnh hưởng:** yêu cầu chặn giao khác trạng thái đơn, khi nào hủy/hoàn được coi xong, carrier mock phản hồi gì; ảnh hưởng CND-008/009.
- **Owner và bên cần tham vấn:** SH-005/002, SH-004 về hàng về, SH-001 về ngoại lệ.
- **Mốc:** bước 02.03, trước state machine Phase 5.
- **Tiêu chí đóng / trạng thái:** có luồng thành công/thất bại/chưa rõ, điều kiện kho/tiền, không tự thêm trạng thái thay bộ gốc mà thiếu thiết kế; **Partially clarified — Proposed**.

- **Cập nhật bước 02.03, không phải phê duyệt thật:** [CFX-002](REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-002) — Chọn tác vụ yêu cầu hủy/chặn tách khỏi kết quả; còn mapping state, bằng chứng kết thúc và các kết quả mock cụ thể. Nguồn quyết định đề xuất: [MTG-002](meetings/MTG-002.md) / [MTG-003](meetings/MTG-003.md). Trạng thái khởi tạo Open vẫn được lưu trong revision/Git.

<a id="oq-014"></a>
## OQ-014 — Gián đoạn và gửi lại khi kết quả chưa rõ

- **Nguồn:** [INT-002/11](interviews/INT-002.md#ans-002-11), [INT-003/11](interviews/INT-003.md#ans-003-11), [INT-005/10](interviews/INT-005.md#ans-005-10), [INT-006/10](interviews/INT-006.md#ans-006-10).
- **Cần làm rõ / ảnh hưởng:** giới hạn ghi tạm, kiểm đơn đã có trước retry, cảnh báo lời hứa SKU cuối và cách đối soát phục hồi; ảnh hưởng CND-014/015/017.
- **Owner và bên cần tham vấn:** SH-002/003/005, TECH đánh giá khả năng kỹ thuật sau.
- **Mốc:** trước SRS/thiết kế và test concurrency/idempotency.
- **Tiêu chí đóng / trạng thái:** phạm vi fallback được chọn, dữ liệu không rõ có đường xác minh, không biến thành cam kết offline mới; **Open**.

<a id="oq-015"></a>
## OQ-015 — Hướng dẫn và điều kiện thử tác vụ

- **Nguồn:** [INT-002/12](interviews/INT-002.md#ans-002-12), [INT-003/12](interviews/INT-003.md#ans-003-12), [INT-004/12](interviews/INT-004.md#ans-004-12), [INT-005/12](interviews/INT-005.md#ans-005-12), [INT-006/12](interviews/INT-006.md#ans-006-12).
- **Cần làm rõ / ảnh hưởng:** người/ca cần thử, tác vụ chính và lỗi, chuyển cách ghi cũ và hỗ trợ; ảnh hưởng CND-016.
- **Owner và bên cần tham vấn:** SH-002, BA, SH-003/004/005.
- **Mốc:** UI/UX và UAT Plan ở các phase tương ứng.
- **Tiêu chí đóng / trạng thái:** có nhiệm vụ/tiêu chí/đầu vào và nhãn Simulated UAT, không coi kế hoạch là adoption đã đạt; **Open**.

<a id="oq-016"></a>
## OQ-016 — Ưu tiên chuỗi giá trị và phạm vi core

- **Nguồn:** [INT-001/12](interviews/INT-001.md#ans-001-12), [INT-002/12](interviews/INT-002.md#ans-002-12), [INT-003/12](interviews/INT-003.md#ans-003-12), [INT-006/12](interviews/INT-006.md#ans-006-12).
- **Cần làm rõ / ảnh hưởng:** bước 02.05 đã có [catalogue](REQUIREMENTS_CATALOGUE.md) và [MoSCoW Proposed](MOSCOW_PRIORITIZATION.md#priority-boundary) với BO/phụ thuộc/lý do/hệ quả hoãn. Chưa có phân rã/ước lượng/capacity được chấp nhận hoặc MoSCoW baseline; số dòng Must không chứng minh fit gói core 400 giờ.
- **Owner và bên cần tham vấn:** BA tổng hợp, SH-001/002 và các vai trò sử dụng; chủ portfolio quyết định scope học tập nếu thay đổi.
- **Mốc:** bước 02.05/Phase 4, không cắt scope ngầm.
- **Tiêu chí đóng / trạng thái:** backlog có lý do ưu tiên, phần để sau vẫn theo dõi, minh bạch khác biệt core/full; cần review phụ thuộc/capacity và quyết định phạm vi có căn cứ. bước 02.04 còn Open; bước 02.05 chỉ có đề xuất, không giả phê duyệt; **Partially clarified — Proposed**.

<a id="oq-017"></a>
## OQ-017 — Catalogue, ảnh và bảng size theo mẫu

- **Nguồn:** [INT-003/02](interviews/INT-003.md#ans-003-02), [INT-004/01](interviews/INT-004.md#ans-004-01), [INT-004/02](interviews/INT-004.md#ans-004-02), [INT-004/04](interviews/INT-004.md#ans-004-04), [INT-004/08](interviews/INT-004.md#ans-004-08), [INT-006/01](interviews/INT-006.md#ans-006-01), [INT-006/02](interviews/INT-006.md#ans-006-02).
- **Cần làm rõ / ảnh hưởng:** nguồn mã/ảnh/bảng đo từng mẫu/đợt, cách phân biệt mẫu gần giống và cập nhật; ảnh hưởng CND-018, BO-001/002.
- **Owner và bên cần tham vấn:** SH-004/003/002, BA chuẩn hóa, TECH kiểm asset khi dùng.
- **Mốc:** elicitation kho bước 02.03 và thiết kế catalog trước seed/UI.
- **Tiêu chí đóng / trạng thái:** có quy ước/nguồn dữ liệu và quyền ảnh, không coi M của mọi mẫu giống số đo; **Open**.

<a id="oq-018"></a>
## OQ-018 — Nhận diện khách và dùng lại dữ liệu

- **Nguồn:** [INT-003/03](interviews/INT-003.md#ans-003-03), [INT-003/08](interviews/INT-003.md#ans-003-08), [INT-006/03](interviews/INT-006.md#ans-006-03), [INT-006/07](interviews/INT-006.md#ans-006-07).
- **Cần làm rõ / ảnh hưởng:** tiêu chí tra/gộp hồ sơ, số điện thoại dùng chung, xác nhận địa chỉ mới và quyền xem lịch sử; ảnh hưởng CND-007.
- **Owner và bên cần tham vấn:** SH-002/003/005/006, BA/TECH kiểm giới hạn dữ liệu.
- **Mốc:** bước 02.03 lấy góc khách/ORD, trước permission/data model Phase 4–6.
- **Tiêu chí đóng / trạng thái:** có tiêu chí đủ định danh và xử lý không chắc, không mặc định số điện thoại hoặc tên gần giống là cùng người; **Open**.

<a id="oq-019"></a>
## OQ-019 — Kết quả payment chưa rõ, đến muộn và xử lý lặp

- **Nguồn:** [INT-005/05](interviews/INT-005.md#ans-005-05), [INT-005/10](interviews/INT-005.md#ans-005-10), [INT-006/11](interviews/INT-006.md#ans-006-11).
- **Cần làm rõ / ảnh hưởng:** nguồn đối soát đáng tin, phản hồi chậm/mâu thuẫn, hết giữ hàng trước kết quả thu và cách tránh thu/hoàn lặp; ảnh hưởng CND-008/015/017 và BO-001/004/009.
- **Owner và bên cần tham vấn:** SH-002/005, TECH đánh giá mock/giao dịch; SH-001 với quyết định tiền.
- **Mốc:** Phase 5–6 trước thiết kế payment/idempotency; không chờ tới demo mới quyết.
- **Tiêu chí đóng / trạng thái:** có nhánh chưa rõ/đến muộn, nguồn quyết định, điều kiện cấp lại hàng/hoàn mock và regression dự kiến; không giả gateway thật đã xác nhận; **Open**.

<a id="oq-020"></a>
## OQ-020 — Nguồn báo đã giao nhưng khách chưa nhận

- **Nguồn:** [INT-005/11](interviews/INT-005.md#ans-005-11), [INT-005/12](interviews/INT-005.md#ans-005-12), [INT-006/08](interviews/INT-006.md#ans-006-08).
- **Cần làm rõ / ảnh hưởng:** đầu mối, bằng chứng cần thu, cách thông báo tiến độ, người quyết định và ranh giới điều chỉnh đơn/tiền; ảnh hưởng CND-021, BO-004/008/009.
- **Owner và bên cần tham vấn:** SH-005/002, SH-001 với ngoại lệ; nguồn carrier mô phỏng và góc khách.
- **Mốc:** Phase 4–5 trước workflow giao/hậu mãi.
- **Tiêu chí đóng / trạng thái:** có quy trình kiểm tranh lệch, kết quả/ngoại lệ và dấu vết; không tự lấy một phía làm sự thật hoặc cam kết SLA carrier chưa có; **Open**.

## Tóm tắt trạng thái sau bước 02.03

7 Partially clarified — Proposed (OQ-001/003/004/006/007/010/013), 13 Open, 0 Closed. Khuyến nghị giải quyết hướng mâu thuẫn không tự đóng các tham số/nguồn còn thiếu hoặc xác nhận ASM ngoài đời.

## Bổ sung nguồn bước 02.04 — không thay tiêu chí đóng

Survey/quan sát/workshop đều mô phỏng; chỉ bổ sung tình huống và cách chuẩn bị kiểm chứng. Không có xác nhận độc lập hoặc dữ liệu vận hành thật để đóng OQ. Trạng thái ở từng block vẫn giữ nguyên: 7 Partially clarified — Proposed, 13 Open, 0 Closed.

| OQ liên quan | Nguồn bổ sung | Vì sao vẫn chưa đóng |
|---|---|---|
| OQ-001/014/019 | [OBS-003](OBSERVATION_NOTES.md#obs-003), [WSD-001](WORKSHOP_NOTES.md#wsd-001), [PP-001](PAIN_POINT_ANALYSIS.md#pp-001) | Chưa chốt TTL/nhả/kết quả muộn hoặc kiểm kỹ thuật; survey không quyết tham số |
| OQ-002/003/018 | [OBS-002](OBSERVATION_NOTES.md#obs-002), [WSD-004](WORKSHOP_NOTES.md#wsd-004), [PP-002](PAIN_POINT_ANALYSIS.md#pp-002), [PP-006](PAIN_POINT_ANALYSIS.md#pp-006) | Thiếu quy tắc valid request, phiên bản sửa và xác minh/gộp khách |
| OQ-004/017 | [OBS-005](OBSERVATION_NOTES.md#obs-005), [WKS-002](WORKSHOP_NOTES.md#wks-002), [PP-007](PAIN_POINT_ANALYSIS.md#pp-007) | Chưa đủ công thức/phạm vi ưu đãi, nguồn ảnh/size theo mẫu và quyền sử dụng |
| OQ-005/008/011/012 | [OBS-002](OBSERVATION_NOTES.md#obs-002), [OBS-007](OBSERVATION_NOTES.md#obs-007), [WSD-006](WORKSHOP_NOTES.md#wsd-006) | Số giấy không thay nguồn đo thật; thiếu tập đầy đủ, giờ đối chứng, cut-off và định nghĩa báo cáo |
| OQ-006/010 | [OBS-006](OBSERVATION_NOTES.md#obs-006), [WSD-005](WORKSHOP_NOTES.md#wsd-005), [PP-009](PAIN_POINT_ANALYSIS.md#pp-009) | Thiếu hạn mức/ủy quyền/quyết định kiểm soát bù và chi tiết nhận/nhả tồn |
| OQ-007/013/020 | [OBS-004](OBSERVATION_NOTES.md#obs-004), [OBS-007](OBSERVATION_NOTES.md#obs-007), [WSD-002](WORKSHOP_NOTES.md#wsd-002) | Chưa đủ policy/SLA/căn cứ giải quyết tranh lệch; không lấy 3/16 hết size làm chính sách đổi |
| OQ-015/016 | [OBS-001](OBSERVATION_NOTES.md#obs-001), [WKS-003](WORKSHOP_NOTES.md#wks-003) | Chưa có người dùng thật thử tác vụ hoặc catalogue/ưu tiên bước 02.05 |
| OQ-009 | [Giới hạn workshop](WORKSHOP_NOTES.md#wks-003) | bước 02.04 không có báo giá/giờ actual, không thêm bằng chứng tài chính; OQ vẫn Open |

## Bổ sung bước 02.05 — câu hỏi do BA suy ra từ phạm vi

Các mục OQ-021…024 dưới đây xuất phát từ yêu cầu chất lượng/phạm vi prompt và lỗ hổng tiêu chí kiểm, **không phải phát hiện phỏng vấn người thật**. Chưa chốt tham số chỉ để đủ ô catalogue. Bảng trạng thái bước 02.04 phía trên là snapshot lịch sử.

<a id="oq-021"></a>
## OQ-021 — Ngưỡng hiệu năng và bộ tải tái lập

- **Nguồn:** [Prompt gốc](../project-control/MASTER_PROMPT.txt), [Scope](../01-project-initiation/PROJECT_SCOPE.md), suy luận BA cho [NFR-010](REQUIREMENTS_CATALOGUE.md#nfr-010).
- **Cần làm rõ / ảnh hưởng:** tác vụ trọng yếu, số lượng phiên/yêu cầu đồng thời, dataset, cấu hình máy/mạng, warm-up, percentile và ngưỡng lỗi/phản hồi; chưa có benchmark để hứa p95 hoặc số giây.
- **Owner và bên cần tham vấn:** BA với SH-002/003, TECH/QA phân tích và chủ portfolio chấp nhận giới hạn demo.
- **Mốc:** Phase 4/6/8 trước baseline chất lượng và gate; đo thật ở phase test.
- **Tiêu chí đóng / trạng thái:** có workload/ngưỡng/cấu hình/nguồn lý do và kế hoạch đo tái lập; không gọi kế hoạch là đã đạt hiệu năng; **Open**.

<a id="oq-022"></a>
## OQ-022 — Phạm vi sao lưu và mục tiêu khôi phục

- **Nguồn:** [Prompt gốc](../project-control/MASTER_PROMPT.txt), [Scope](../01-project-initiation/PROJECT_SCOPE.md), suy luận BA cho [NFR-011](REQUIREMENTS_CATALOGUE.md#nfr-011), [TR-003](REQUIREMENTS_CATALOGUE.md#tr-003), [TR-005](REQUIREMENTS_CATALOGUE.md#tr-005).
- **Cần làm rõ / ảnh hưởng:** dữ liệu/cấu hình/asset cần bảo vệ, RPO/RTO, thời gian giữ, quyền truy cập và môi trường diễn tập restore; chưa có ngân sách hay SLA production.
- **Owner và bên cần tham vấn:** SH-001/002/009 trong mô phỏng, TECH/DevOps/QA và chủ portfolio.
- **Mốc:** Phase 4/6/8 chốt yêu cầu; kiểm restore ở phần triển khai được giao.
- **Tiêu chí đóng / trạng thái:** mục tiêu/phạm vi/quyền/cách kiểm có căn cứ và runbook Planned; kết quả restore chỉ ghi sau chạy thật, không đặt số tùy ý để giả sẵn sàng; **Open**.

<a id="oq-023"></a>
## OQ-023 — Có chọn thông báo chủ động và qua kênh nào

- **Nguồn:** [Scope](../01-project-initiation/PROJECT_SCOPE.md) ghi notification nếu được yêu cầu trong thiết kế; [SVF-005](SURVEY_RESULTS.md#svf-005), [FR-039](REQUIREMENTS_CATALOGUE.md#fr-039). Survey chỉ hỏi tầm quan trọng trạng thái, không chọn dịch vụ/kênh gửi.
- **Cần làm rõ / ảnh hưởng:** có đưa ứng viên này vào thiết kế không, sự kiện/kênh/consent/mẫu nội dung, thông tin được gửi và retry/nhận lặp. Không hứa email/SMS thật hay dịch vụ trả phí từ mong muốn biết trạng thái.
- **Owner và bên cần tham vấn:** SH-002/005/006, BA/UX/TECH và chủ portfolio quyết định scope conditional.
- **Mốc:** Phase 4/6–7 trước baseline chức năng tương ứng; core có đường tra trạng thái FR-014.
- **Tiêu chí đóng / trạng thái:** có quyết định chọn/không chọn được ghi lý do; nếu chọn phải có phạm vi mock/kênh và điều kiện kiểm được, không tự gửi thông báo cho người thật; **Open**.

<a id="oq-024"></a>
## OQ-024 — Điều kiện review đã mua và quyền kiểm duyệt

- **Nguồn:** [Prompt gốc](../project-control/MASTER_PROMPT.txt), [Scope](../01-project-initiation/PROJECT_SCOPE.md), suy luận BA cho [FR-038](REQUIREMENTS_CATALOGUE.md#fr-038); không có chính sách review được stakeholder thật xác nhận.
- **Cần làm rõ / ảnh hưởng:** đơn/dòng nào đủ điều kiện đánh giá, hàng đã trả, số lần/sửa/xóa, hiển thị danh tính và người được ẩn/duyệt; không coi mọi review tiêu cực là vi phạm.
- **Owner và bên cần tham vấn:** BA với SH-001/002/006/009, UX/TECH khi thiết kế.
- **Mốc:** Phase 4/5/7 trước đặc tả và triển khai review full scope; chưa thuộc core đề xuất.
- **Tiêu chí đóng / trạng thái:** có bảng eligibility/moderation/quyền/audit và mẫu biên, không bỏ review khỏi full scope chỉ vì Won't Have trong core; **Open**.

## Trạng thái hiện hành sau bước 02.05

24 OQ: **8 Partially clarified — Proposed** (001/003/004/006/007/010/013/016), **16 Open**, **0 Closed**. Bốn OQ mới là suy luận BA từ phạm vi; OQ-016 rõ thêm về đề xuất ưu tiên, chưa duyệt capacity. Các bảng/tóm tắt sau bước 02.03/04 là lịch sử, không phải số hiện tại.

Mỗi dòng catalogue có cột Open Questions; [catalogue](REQUIREMENTS_CATALOGUE.md) liên kết tới từng block ở đây. OQ-009 build-versus-buy/công suất vẫn Open qua TR-004 và quyết định core, không bịa FR bảo đảm ROI. Chưa có baseline, phê duyệt khách hàng hoặc actual KPI do bước 02.05 tạo ra.
