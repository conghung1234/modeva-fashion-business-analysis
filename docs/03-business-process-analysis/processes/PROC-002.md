# PROC-002 — Tìm kiếm và lựa chọn sản phẩm

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-PROC-008 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | bước 03.02 |
| Process ID / alias | PROC-002 / PR-002 theo tên gợi ý prompt |
| Trạng thái | AS-IS thủ công mô phỏng / TO-BE Proposed; chưa chức năng web hoặc policy baseline |

## Mục tiêu và actor

**Mô phỏng phục vụ học tập.** Giúp khách/nhân viên xác định đúng mẫu/màu/size bằng thông tin có nguồn, không nhầm màn hình tra tồn với lời hứa giữ hàng. AS-IS là tư vấn quầy/tin nhắn/ảnh/nhãn/bảng ghi, chưa có website tìm/lọc MODEVA. TO-BE là năng lực tra cứu/chọn tương lai, không bằng chứng khách đã dùng ứng dụng.

**Actor:** khách SH-006, bán hàng SH-003 (owner vận hành đề xuất), kho SH-004 hỗ trợ kiểm thông tin. TO-BE pool người yêu cầu (khách hoặc nhân viên tra) tương tác với pool ứng dụng MODEVA. Người ở ngoài participant ứng dụng không tự là người ngoài tổ chức. AS-IS shop có hai lane bán hàng/kho; không biến Excel thành lane hoặc thêm người quản lý catalogue mới.

## Trigger, input, output, điều kiện

- **Trigger:** có nhu cầu hỏi/xem/tìm sản phẩm hoặc xem tiếp/đổi tiêu chí/chọn SKU.
- **Input:** ảnh/mã/thuộc tính khách quan tâm; TO-BE tiêu chí tìm/lọc/sắp xếp và nguồn catalogue/SKU/size/giá/lượng hiện hành. Chưa có dataset sản phẩm thực tế hoặc ảnh có quyền đã thu trong phần này.
- **Output:** kết quả tư vấn/tìm được hoặc không; SKU lựa chọn còn hợp lệ hoặc lý do phải chọn lại/chờ kiểm. Chưa tạo đơn, giữ tồn, chiếm quota hoặc thu tiền.
- **Preconditions:** dữ liệu được quản lý theo PROC-012, lượng đúng nghĩa qua PROC-007; nguồn ảnh/guide phải có căn cứ. Không mặc định M của mọi mẫu có cùng số đo. Nhu cầu quầy không bắt khách tự thao tác web.
- **Postconditions:** lựa chọn hợp lệ được chuyển PROC-003 hoặc tiếp nhận PROC-004 khi phù hợp; chưa cam kết còn hàng tới checkout. Trường hợp nguồn chưa rõ không bị báo là hết hàng hoặc không có sản phẩm.

## BPMN và preview

| Biến thể | XML chỉnh sửa | Preview | Quy mô đã kiểm |
|---|---|---|---|
| AS-IS tư vấn thủ công | [as-is.bpmn](../../../diagrams/bpmn/PROC-002/as-is.bpmn) | [SVG](../../../diagrams/bpmn/PROC-002/as-is.svg), [PNG](../../../diagrams/bpmn/PROC-002/as-is.png) | 11 flow node/11 sequence flow; 2 pool/2 lane/2 message flow |
| TO-BE tra/chọn | [to-be.bpmn](../../../diagrams/bpmn/PROC-002/to-be.bpmn) | [SVG](../../../diagrams/bpmn/PROC-002/to-be.svg), [PNG](../../../diagrams/bpmn/PROC-002/to-be.png) | 22 flow node/22 sequence flow; 2 pool/1 lane/2 message flow |

![PROC-002 TO-BE BPMN mô phỏng](../../../diagrams/bpmn/PROC-002/to-be.png)

BPMNDI có bounds/labels/waypoints; `isExecutable=false`, conditionExpression là điều kiện nghiệp vụ Proposed. Prefix ID `PROC002_ASIS_`/`PROC002_TOBE_`. Message flow tổng hợp thông tin giữa participant; không thay sequence flow, không mô hình thuật toán search hoặc API đã chốt.

## Main Flow — AS-IS mô phỏng

1. `Start → Clarify`: khách xem hàng/gửi ảnh, nhân viên hỏi mẫu, màu, size cần tìm.
2. `Search → Enough`: tra ảnh/nhãn/bảng ghi, xem có đủ thông tin tư vấn không.
3. Nếu đủ, `Explain`: giải thích đúng mẫu/size và giá dự kiến; thông tin lượng chỉ là nguồn tra thời điểm đó.
4. `Record → End`: ghi lựa chọn hoặc yêu cầu hỏi tiếp, không mặc định đã xác nhận bán/giữ.

**Alternative Flow:** chưa đủ ở `Enough` thì `Check` trong lane kho; nếu `Known` có căn cứ bổ sung, quay `Explain`. Ca quầy thông tin đủ đi thẳng, không bắt mọi khách chờ kho hoặc manager.

**Exception Flow:** `Known` chưa có căn cứ thì `Unknown → Stop`: báo chưa rõ/không có phù hợp, không tự chọn mẫu gần giống thay khách hoặc hứa hàng đang về. Nhánh này là tình huống dựng, chưa có số ca lỗi/độ trễ thật.

## Main Flow — TO-BE Proposed

1. `Start → Input → Valid`: nhận và kiểm tiêu chí tìm/lọc giá/size/màu/danh mục/sắp xếp; đầu vào chưa đúng được trả hướng sửa.
2. `Query → QueryKnown`: tra dữ liệu mẫu/SKU hiện hành; chỉ khi có nguồn kết quả đủ rõ mới đi kiểm có kết quả hay không.
3. `Found → Present`: có kết quả thì trình chi tiết, size guide theo mẫu, giá dự kiến và lượng đúng nghĩa. Dữ liệu thiếu không được trình bày như hãng/nhân viên đã xác nhận.
4. `Receive → Action`: nhận hành động chọn SKU, xem tiếp hoặc dừng. Đây là bước chờ phản hồi nghiệp vụ, chưa đặt timeout.
5. Nhánh chọn: `Check → ChoiceOK`, kiểm lại SKU lựa chọn/hiệu lực/thông tin hiện hành; nếu hợp lệ `Selected → End`. Kết quả nói rõ chưa giữ tồn.

**Alternative Flow:** `Action → Query` khi xem tiếp/đổi tiêu chí, không bắt đăng ký để chỉ tra hàng. Nhánh dừng kết thúc lần xem chưa cam kết. Collection/media/wishlist/review sau core vẫn thuộc FR-033/034/038, là năng lực bổ trợ sẽ đặc tả; không ép mọi lần tìm hàng đi qua và không xóa khỏi full scope.

**Exception Flow:**

- `Valid` cần sửa → `Bad → BadEnd`: nêu tiêu chí chưa hợp lệ; không gọi đây là không có hàng.
- `QueryKnown` chưa rõ → `QueryUnclear → QueryWait`: báo chưa lấy được nguồn/cần kiểm, chưa kết luận có/hết hàng. Tách rõ với kết quả query thành công nhưng rỗng.
- `Found` không có → `NoMatch → NoEnd`: nêu không có phù hợp và có thể gợi ý thay tiêu chí; không tự hứa thay size/màu hoặc hàng đang về.
- SKU ngừng bán/không còn phù hợp hoặc kiểm lựa chọn chưa rõ ở `ChoiceOK` → `Unavailable → Stop`: cần chọn lại/chờ kiểm, không tạo lời hứa. Hàng có thể đổi sau bước này vẫn được kiểm tiếp tại điểm cam kết của PROC-007, ngoài phạm vi bước 03.02.

## Business Rules — rule notes Proposed

Không phải BRL baseline hoặc quyết định policy mới.

| Note | Ràng buộc / lý do | Theo dõi |
|---|---|---|
| PROC-002-R01 | Mã mẫu/SKU/size/ảnh đúng nguồn, không suy mọi size M bằng nhau. FR-001/002, NFR-014 | OQ-017 |
| PROC-002-R02 | Lượng có mặt, được bán, đã dành, chờ kiểm, đang về khác nhau; xem/chọn chưa giữ. FR-003, CFX-001 | OQ-001 và thiết kế PROC-007 |
| PROC-002-R03 | Query chưa rõ khác kết quả rỗng; không báo thành công/“hết hàng” khi thiếu nguồn. NFR-009 | Quy tắc phản hồi/source và kiểm kỹ thuật sau |
| PROC-002-R04 | Không tự chọn biến thể khác hoặc ngày hàng về thay khách; có thể dừng không mua. CND-018, CFX-005 | Điều kiện đưa lựa chọn sau vẫn cần policy |
| PROC-002-R05 | Không loại bỏ bộ sưu tập/wishlist/review full scope; review mua hợp lệ chưa được quyết định ở luồng tìm | OQ-024, MoSCoW |

## Tình huống sát nghiệp vụ — kiểm mô hình, chưa test ứng dụng

| Scenario | Input mô phỏng | Expected đường/căn cứ |
|---|---|---|
| P032-002-S01 | Khách đưa ảnh hai áo gần giống, chỉ nói M màu kem | AS-IS hỏi/tra trước; nếu chưa đủ kiểm kho, không tự gán mẫu |
| P032-002-S02 | Nhãn/mã/size đủ, hàng quầy có thông tin đúng | AS-IS đi thẳng `Explain/Record`; giữ ca thuận lợi |
| P032-002-S03 | Tiêu chí hợp lệ và nguồn rõ, có SKU phù hợp | TO-BE qua `Found/Present/Receive`, chọn rồi kiểm lại `ChoiceOK` |
| P032-002-S04 | Bộ lọc không hợp lệ (ví dụ khoảng giá đảo) | `BadEnd`, yêu cầu sửa chứ không kết luận rỗng |
| P032-002-S05 | Nguồn trả kết quả rỗng so với nguồn chưa lấy được | Tách `NoEnd` và `QueryWait`; không trộn hai trường hợp |
| P032-002-S06 | SKU vừa ngừng bán/không còn phù hợp lúc chọn | `Unavailable/Stop`, chưa giữ hoặc tạo đơn |
| P032-002-S07 | Khách xem tiếp rồi dừng | Loop `Action → Query` hoặc `Leave`; không sinh giữ/nhả |

Các scenario đã rà theo topology/diễn giải, chưa kiểm search/filter/concurrency trên phần mềm. Không lấy thời gian import/render sơ đồ làm thời gian khách tìm hàng hoặc chứng minh tăng conversion.

## Pain Points, cải tiến và truy nguồn

PP-001/002 về đúng biến thể và PP-003 công tra/hỏi lại; cải tiến kỳ vọng một nguồn dữ liệu/size và kết quả rõ, không biến thiếu phần mềm thành nguyên nhân duy nhất. BO-001/002/003, PER-001/003/004, GAP-001/004/010; tham khảo [tổng quan PROC-002](../PROCESS_ANALYSIS.md#proc-002), [journey CJ-001](../CUSTOMER_JOURNEY.md#cj-001).

- [FR-001](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-002](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003), [NFR-009](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-009), [NFR-014](../../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#nfr-014). FR-033/034/038 giữ theo nguồn Scope/MoSCoW.
- Nguồn mô phỏng: [INT-006/01](../../02-requirement-elicitation/interviews/INT-006.md#ans-006-01), [INT-004/02](../../02-requirement-elicitation/interviews/INT-004.md#ans-004-02), [OBS-001](../../02-requirement-elicitation/OBSERVATION_NOTES.md#obs-001), [CFX-001](../../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md#cfx-001), [SVF-004](../../02-requirement-elicitation/SURVEY_RESULTS.md#svf-004).
- [OQ-017](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-017), [OQ-024](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-024) và điểm cam kết [OQ-001](../../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-001) không được đóng bằng BPMN này. Chưa có actual thời gian, tỷ lệ chọn sai hoặc policy đã duyệt.

## Kết quả kiểm tài liệu

Cặp file qua bộ XSD kèm bpmn-moddle10.4.0, checker reference/flow/lane/DI và bpmn-js Modeler18.33.1 import không warning. Label edit/save/reimport và move/undo đã chạy; roundtrip giữ ID. Xem [editor-validation.json](../../../diagrams/bpmn/PROC-002/editor-validation.json), [nguồn/giới hạn công cụ](../../project-control/BPMN_TOOLING.md). PNG hai biến thể đã mở review nhãn/đường; đã tách nhánh mất nguồn và kết quả rỗng, tránh nhánh mặc định đè đường chọn trước công bố.

Chưa workflow engine execution, app test/UAT hoặc sign-off. Dừng trong ba quy trình của bước 03.02; không chuyển sang đặt hàng/giữ tồn chi tiết hoặc bước 03.03.
