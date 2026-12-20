# Công cụ tạo và kiểm tài liệu BPMN

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-TOOL-001 |
| Version / ngày | 0.2 / 2026-12-19 |
| Mục đích | Công cụ tài liệu, không phải source ứng dụng MODEVA hoặc process engine |

## Nguồn và phạm vi kiểm

[Manifest phiên bản/URL](../../scripts/bpmn-toolchain.json) ghim bpmn-js Modeler18.33.1; Playwright1.62.1 và Chrome có sẵn được dùng để mở/render, chỉnh nhãn/di chuyển task, undo, saveXML và import lại. bpmn-js hỗ trợ mô hình/sửa và trao đổi BPMN XML; cách tích hợp tham khảo [walkthrough chính thức](https://bpmn.io/toolkit/bpmn-js/walkthrough/) và [ví dụ Modeler](https://github.com/bpmn-io/bpmn-js-examples/blob/main/starter/modeler.html). Không gọi kiểm bằng API Modeler trong trình duyệt headless là thao tác kéo thả thủ công của khách hàng hoặc workflow đã thực thi.

Schema tham khảo [bộ BPMN2.0.2 của OMG](https://www.omg.org/spec/BPMN/2.0.2/About-BPMN/). Tải trực tiếp năm XSD từ OMG trả HTTP403 ở môi trường này; dùng các file XSD BPMN trong bpmn-moddle10.4.0 từ archive npm được ghim. Cache manifest ghi URL/member/hash thực tế. **Chưa đối chiếu byte-identical với bản tải trực tiếp OMG**, nên kết quả ghi “qua bộ XSD BPMN kèm bpmn-moddle”, không giả đã tải/kiểm một bản normative khác.

JS/CSS/license và XSD chỉ cache local bởi [prepare_bpmn_tools.py](../../scripts/prepare_bpmn_tools.py), không vendor bundle hoặc thay package/runtime của sản phẩm. Giữ license bpmn-js và watermark mặc định trong Modeler; SVG là export của công cụ, PNG được render từ chính SVG. Không có ảnh thương hiệu, font binary, dữ liệu khách hoặc credential được tải lên công cụ bên ngoài; việc import/edit diễn ra local.

## Tạo/chỉnh sửa

`.bpmn` là artifact mở/chỉnh bằng Modeler tương thích; các ID PROC canonical giữ ổn định. [Bootstrap](../../scripts/build_bpmn_p03_02.py) chỉ tạo mô hình ban đầu và từ chối ghi đè file có sẵn trừ khi truyền `--force` rõ ràng. Không chạy rebuild để kiểm; sau sửa thủ công phải chạy lại kiểm/schema/render để evidence không cũ. Bootstrap chứa bố cục/nghiệp vụ tài liệu, không UI/API/database của MODEVA.

```powershell
python -X utf8 scripts/prepare_bpmn_tools.py
python -X utf8 scripts/build_bpmn_p03_02.py --process PROC-001
./scripts/check_bpmn_schema.ps1 -Process PROC-001
node scripts/bpmn_editor_qa.cjs --process PROC-001 --write
python -X utf8 scripts/check_bpmn_documents.py --process PROC-001
```

Node script cần module Playwright và Chrome đã cài. Khi module không resolve mặc định, đặt biến môi trường `MODEVA_PLAYWRIGHT_MODULE` trỏ tới module có sẵn; `MODEVA_CHROME` đổi executable, `MODEVA_BPMN_CACHE` đổi cache. Không lưu đường dẫn máy cá nhân vào evidence public. Cache mặc định nằm trong local app data; Python có `--cache`, PowerShell có `-Cache`. Không tự cài/chốt thư viện ứng dụng từ các công cụ này.

Sau P03-03, bỏ `--process` để kiểm/tạo preview cho các cặp đã có trong PROC-001…006 (hiện12 XML); `--check` của Node mở/kiểm lại mà không thay source/preview. Evidence hiện hành nằm trong `editor-validation.json` từng quy trình, ghi SHA-256 file nguồn cho kiểm tính còn khớp, tool/browser version và kết quả probe. Script Python kiểm source hash trước chấp nhận evidence cũ; khi `.bpmn` đổi, phải chạy lại `--write` để cập nhật.

## Ý nghĩa Passed và giới hạn

- XSD: cú pháp/cấu trúc theo schema đã nêu; không tự chứng minh nghiệp vụ đúng.
- Checker: ID/reference/incoming/outgoing, lane, đường tới end, default/condition XOR, message khác pool, DI coverage/waypoint và cạnh không xuyên flow node khác.
- Modeler: import không warning, sửa nhãn rồi save/reimport được, undo về nhãn cũ, move/undo được và roundtrip giữ ID; probes không sửa source chuẩn.
- Preview: SVG do Modeler xuất, PNG do Chrome render; mở hình để rà bố cục/nhãn/hướng. Kiểm hình không chứng minh mọi viewer/editor sẽ giống nhau.

Mọi quy trình nghiệp vụ mô phỏng có `isExecutable=false`; conditionExpression là mô tả điều kiện Proposed, không chương trình chạy. Send task trong AS-IS biểu diễn bước truyền thông tin cho bên ngoài ở mô hình, không khẳng định shop có dịch vụ gửi tự động. Không gọi các probe là product test, security test, UAT hay khách hàng sign-off. Không đặt TTL, hạn mức, số lần login hoặc policy mới chỉ để sơ đồ có giá trị cố định. Giữ OQ theo nguồn.

Checker mặc định yêu cầu evidence editor còn khớp và đủ SVG/PNG. `--structural-only` chỉ dùng khi đang soạn trước bước export/editor; không dùng kết quả đó để báo đã kiểm compatible editor. XSD/source provenance public tại [manifest thực tế](BPMN_TOOLCHAIN_PROVENANCE.json).

## Mở rộng P03-03

[Bootstrap P03-03](../../scripts/build_bpmn_p03_03.py) dùng lại Model tài liệu P03-02, chỉ tạo PROC-004…006; dùng `--process PROC-004` tương tự các lệnh trên. Không rebuild PROC-001…003. Modeler/checker đã nhận ID001…006; khi không truyền process sẽ kiểm các cặp đã tồn tại trong phạm vi đó, chưa giả các file Planned. PowerShell schema kiểm mọi file khớp đường dẫn. Để kiểm toàn lượt P03-03, dùng lần lượt004/005/006 sau khi đủ ba cặp. Quy trình thanh toán có thể có thêm pool nguồn thu mock; checker yêu cầu đúng một process nội bộ, các pool khác black-box và message khác pool.

Các nguồn và giới hạn phiên bản/cache giữ nguyên P03-02; P03-03 bổ sung ba cặp và kiểm participant ngoài shop, không tải mới/chọn thư viện ứng dụng. Sau khi chỉnh file XML, chạy lại schema/editor export/checker và review hình cho đúng cặp; không sửa báo cáo evidence bằng tay.

## Mở rộng P03-04

[Bootstrap P03-04](../../scripts/build_bpmn_p03_04.py) chỉ tạo các quy trình007…009 được bổ sung theo từng nhóm, giữ file có sẵn trừ khi dùng --force rõ ràng. Chạy tương tự với `--process PROC-007`. Modeler/checker nhận001…009 và kiểm các cặp đã có; chưa coi Planned là hiện vật hoàn thành. Không rebuild các cặp001…006 để kiểm. Dùng cùng cache/pin/provenance và giới hạn XSD ở trên; chưa chọn thư viện/runtime ứng dụng.
