# MODEVA — Acceptance Criteria cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-037 |
| Phần / ngày | P04-05 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| AC đã cấp | AC-001…AC-042; 42 tiêu chí cho 14/20 stories |
| Implementation / Product Test Result | Not Started / Not Run |

Nguồn chỉnh sửa: [web-core-stories.json](web-core-stories.json), sinh/kiểm bằng [story_pipeline.py](../../scripts/story_pipeline.py). Mỗi AC một ID duy nhất toàn dự án. Scenario trong UC là minh họa cục bộ, không tự trở thành AC khác hoặc được cộng vào số AC ở đây. Khi P04-06 thêm AC phải tiếp tục sau ID cuối hiện có, không đánh lại từ001.

Đầu vào: [27 UC](use-cases/README.md), [SRS](SRS.md), [FRD](FRD.md), [quyền](ROLE_PERMISSION_MATRIX.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md). Chỉ Customer/Guest và FR core; không wishlist/review/NCC/cảnh báo/notification tự động hoặc workflow đổi size đầy đủ. Tiền/carrier mock, không giao dịch thật.

Given có điều kiện policy/authority/proof đã chốt là điều kiện cho ca tương lai, chưa xác nhận OQ đã đóng. Thiếu điều kiện thì chờ/từ chối, không tự chọn OTP/provider/TTL/hạn mức/phí/rounding/thời hạn hoặc SLA. Các ca dưới đây là acceptance dự thảo, không kết quả test, sign-off hoặc baseline. BRL canonical vẫn Planned; căn cứ quy tắc chỉ rõ tại từng story. Screen/API/TC/RTM chi tiết còn Planned.

## Danh mục AC

| AC | Story | Loại | UC liên quan |
|---|---|---|---|
| [AC-001](#ac-001) | [US-001](user-stories/US-001.md) | positive | UC-001 |
| [AC-002](#ac-002) | [US-001](user-stories/US-001.md) | negative | UC-001 |
| [AC-003](#ac-003) | [US-001](user-stories/US-001.md) | boundary | UC-001 |
| [AC-004](#ac-004) | [US-002](user-stories/US-002.md) | positive | UC-002 |
| [AC-005](#ac-005) | [US-002](user-stories/US-002.md) | negative | UC-002 |
| [AC-006](#ac-006) | [US-002](user-stories/US-002.md) | boundary | UC-002 |
| [AC-007](#ac-007) | [US-003](user-stories/US-003.md) | positive | UC-003 |
| [AC-008](#ac-008) | [US-003](user-stories/US-003.md) | negative | UC-003 |
| [AC-009](#ac-009) | [US-003](user-stories/US-003.md) | boundary | UC-003 |
| [AC-010](#ac-010) | [US-004](user-stories/US-004.md) | positive | UC-004 |
| [AC-011](#ac-011) | [US-004](user-stories/US-004.md) | negative | UC-004 |
| [AC-012](#ac-012) | [US-004](user-stories/US-004.md) | boundary | UC-004 |
| [AC-013](#ac-013) | [US-005](user-stories/US-005.md) | positive | UC-005 |
| [AC-014](#ac-014) | [US-005](user-stories/US-005.md) | negative | UC-005 |
| [AC-015](#ac-015) | [US-005](user-stories/US-005.md) | boundary | UC-005 |
| [AC-016](#ac-016) | [US-006](user-stories/US-006.md) | positive | UC-006 |
| [AC-017](#ac-017) | [US-006](user-stories/US-006.md) | negative | UC-006 |
| [AC-018](#ac-018) | [US-006](user-stories/US-006.md) | boundary | UC-006 |
| [AC-019](#ac-019) | [US-007](user-stories/US-007.md) | positive | UC-007 |
| [AC-020](#ac-020) | [US-007](user-stories/US-007.md) | negative | UC-007 |
| [AC-021](#ac-021) | [US-007](user-stories/US-007.md) | boundary | UC-007 |
| [AC-022](#ac-022) | [US-008](user-stories/US-008.md) | positive | UC-008 |
| [AC-023](#ac-023) | [US-008](user-stories/US-008.md) | negative | UC-008 |
| [AC-024](#ac-024) | [US-008](user-stories/US-008.md) | boundary | UC-008 |
| [AC-025](#ac-025) | [US-009](user-stories/US-009.md) | positive | UC-009 |
| [AC-026](#ac-026) | [US-009](user-stories/US-009.md) | negative | UC-009 |
| [AC-027](#ac-027) | [US-009](user-stories/US-009.md) | boundary | UC-009 |
| [AC-028](#ac-028) | [US-010](user-stories/US-010.md) | positive | UC-010 |
| [AC-029](#ac-029) | [US-010](user-stories/US-010.md) | negative | UC-010 |
| [AC-030](#ac-030) | [US-010](user-stories/US-010.md) | boundary | UC-010 |
| [AC-031](#ac-031) | [US-011](user-stories/US-011.md) | positive | UC-010 |
| [AC-032](#ac-032) | [US-011](user-stories/US-011.md) | negative | UC-010 |
| [AC-033](#ac-033) | [US-011](user-stories/US-011.md) | boundary | UC-010 |
| [AC-034](#ac-034) | [US-012](user-stories/US-012.md) | positive | UC-010 |
| [AC-035](#ac-035) | [US-012](user-stories/US-012.md) | negative | UC-010 |
| [AC-036](#ac-036) | [US-012](user-stories/US-012.md) | boundary | UC-010 |
| [AC-037](#ac-037) | [US-013](user-stories/US-013.md) | positive | UC-011 |
| [AC-038](#ac-038) | [US-013](user-stories/US-013.md) | negative | UC-011 |
| [AC-039](#ac-039) | [US-013](user-stories/US-013.md) | boundary | UC-011 |
| [AC-040](#ac-040) | [US-014](user-stories/US-014.md) | positive | UC-005 |
| [AC-041](#ac-041) | [US-014](user-stories/US-014.md) | negative | UC-005 |
| [AC-042](#ac-042) | [US-014](user-stories/US-014.md) | boundary | UC-005 |

<a id="ac-001"></a>
### AC-001 — Đăng ký tài khoản khách / positive

**Story:** [US-001](user-stories/US-001.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-001](use-cases/UC-001.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-001 — mô phỏng
  Given SIM-REG-A chưa có tài khoản và đã đủ bước xác minh theo thiết kế
  When Guest gửi đăng ký hợp lệ
  Then một tài khoản Customer được xác lập và thông báo đúng trạng thái phiên, không cấp role staff
```

<a id="ac-002"></a>
### AC-002 — Đăng ký tài khoản khách / negative

**Story:** [US-001](user-stories/US-001.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-001](use-cases/UC-001.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-002 — mô phỏng
  Given Guest gửi thêm role Admin hoặc cờ tự khai verified
  When server xử lý đăng ký
  Then không tạo quyền kỹ thuật hoặc tin cờ verified của client
```

<a id="ac-003"></a>
### AC-003 — Đăng ký tài khoản khách / boundary

**Story:** [US-001](user-stories/US-001.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-001](use-cases/UC-001.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-003 — mô phỏng
  Given kết quả đăng ký bị mất sau ghi và Guest có đúng căn cứ xác minh của ý định gốc
  When gửi lại cùng ý định
  Then tra kết quả gốc, không tạo account thứ hai hoặc tự gộp hồ sơ dùng chung số
```

<a id="ac-004"></a>
### AC-004 — Đăng nhập đúng phạm vi / positive

**Story:** [US-002](user-stories/US-002.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-002](use-cases/UC-002.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-004 — mô phỏng
  Given SIM-CUST-A có tài khoản Customer hợp lệ
  When đăng nhập đúng cơ chế đã thiết kế
  Then nhận phiên gắn A và chỉ phạm vi được cấp, không tự liên kết đơn của người khác
```

<a id="ac-005"></a>
### AC-005 — Đăng nhập đúng phạm vi / negative

**Story:** [US-002](user-stories/US-002.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-002](use-cases/UC-002.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-005 — mô phỏng
  Given client tự gửi role Admin khi danh tính chỉ Customer
  When đăng nhập rồi mở chức năng staff
  Then không có quyền staff từ payload và không lộ dữ liệu quản trị
```

<a id="ac-006"></a>
### AC-006 — Đăng nhập đúng phạm vi / boundary

**Story:** [US-002](user-stories/US-002.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-002](use-cases/UC-002.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-006 — mô phỏng
  Given quyền đối tượng bị thu trong khi đang đăng nhập và còn giỏ Guest
  When tiếp tục tới đối tượng sau login
  Then server kiểm quyền hiện hành, không mở đối tượng trái quyền hoặc auto-merge giỏ chưa có policy
```

<a id="ac-007"></a>
### AC-007 — Đăng xuất phiên hiện tại / positive

**Story:** [US-003](user-stories/US-003.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-003](use-cases/UC-003.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-007 — mô phỏng
  Given SIM-SESSION-A đang được xác thực
  When server xác nhận logout phiên A
  Then yêu cầu mới bằng phiên A không đọc dữ liệu riêng, giao diện quay về public
```

<a id="ac-008"></a>
### AC-008 — Đăng xuất phiên hiện tại / negative

**Story:** [US-003](user-stories/US-003.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-003](use-cases/UC-003.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-008 — mô phỏng
  Given payload đổi tham chiếu sang phiên người khác
  When gửi logout
  Then không điều khiển phiên người khác hoặc lộ thông tin phiên đích
```

<a id="ac-009"></a>
### AC-009 — Đăng xuất phiên hiện tại / boundary

**Story:** [US-003](user-stories/US-003.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-003](use-cases/UC-003.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-009 — mô phỏng
  Given phản hồi logout bị mất sau khi server có thể đã kết thúc phiên
  When khách thử lại
  Then tra/kết thúc cùng phiên và nêu đúng kết quả biết được, không tuyên bố thu hồi mọi thiết bị
```

<a id="ac-010"></a>
### AC-010 — Cập nhật hồ sơ và địa chỉ hiện hành / positive

**Story:** [US-004](user-stories/US-004.md). **FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-004](use-cases/UC-004.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-010 — mô phỏng
  Given SIM-CUST-A có profile A1 và đơn cũ snapshot A0
  When lưu địa chỉ hiện hành A2 hợp lệ
  Then profile là A2, đơn cũ vẫn A0; checkout mới còn cần xác nhận
```

<a id="ac-011"></a>
### AC-011 — Cập nhật hồ sơ và địa chỉ hiện hành / negative

**Story:** [US-004](user-stories/US-004.md). **FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-004](use-cases/UC-004.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-011 — mô phỏng
  Given Customer A đổi profile ID sang B
  When đọc hoặc cập nhật
  Then server từ chối mà không trả/sửa dữ liệu B
```

<a id="ac-012"></a>
### AC-012 — Cập nhật hồ sơ và địa chỉ hiện hành / boundary

**Story:** [US-004](user-stories/US-004.md). **FR:** [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029). **UC:** [UC-004](use-cases/UC-004.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-012 — mô phỏng
  Given hai tab cùng mở bản profile v1 và tab đầu đã ghi v2
  When tab sau gửi v1
  Then không overwrite im lặng; yêu cầu đọc/đối chiếu bản hiện hành
```

<a id="ac-013"></a>
### AC-013 — Khám phá danh mục công khai / positive

**Story:** [US-005](user-stories/US-005.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **UC:** [UC-005](use-cases/UC-005.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-013 — mô phỏng
  Given SIM-CAT có ba mẫu công bố và một mẫu nháp
  When mở danh mục
  Then chỉ ba mẫu công bố xuất hiện, có đường mở chi tiết và không tạo reservation
```

<a id="ac-014"></a>
### AC-014 — Khám phá danh mục công khai / negative

**Story:** [US-005](user-stories/US-005.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **UC:** [UC-005](use-cases/UC-005.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-014 — mô phỏng
  Given URL đoán trỏ mẫu/media chưa công bố
  When Guest mở trực tiếp
  Then không lộ bản nháp/nội dung nội bộ qua URL hoặc thông báo lỗi
```

<a id="ac-015"></a>
### AC-015 — Khám phá danh mục công khai / boundary

**Story:** [US-005](user-stories/US-005.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **UC:** [UC-005](use-cases/UC-005.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-015 — mô phỏng
  Given nguồn xác minh danh mục hiện không còn mẫu công bố
  When mở trang danh mục
  Then hiển thị rỗng có căn cứ và đường đổi danh mục, khác lỗi truy vấn
```

<a id="ac-016"></a>
### AC-016 — Tìm kiếm và lọc sản phẩm / positive

**Story:** [US-006](user-stories/US-006.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **UC:** [UC-006](use-cases/UC-006.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-016 — mô phỏng
  Given SIM-P có đen-M và trắng-L được công bố
  When lọc đen cùng size M rồi chuyển trang/sắp xếp
  Then kết quả đúng tổ hợp thực bán, giữ bộ lọc và thứ tự theo thiết kế
```

<a id="ac-017"></a>
### AC-017 — Tìm kiếm và lọc sản phẩm / negative

**Story:** [US-006](user-stories/US-006.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **UC:** [UC-006](use-cases/UC-006.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-017 — mô phỏng
  Given khoảng giá gửi500k đến300k hoặc filter bị sửa sai
  When server nhận truy vấn
  Then báo tiêu chí sai, không bỏ filter im lặng hoặc tìm trong draft
```

<a id="ac-018"></a>
### AC-018 — Tìm kiếm và lọc sản phẩm / boundary

**Story:** [US-006](user-stories/US-006.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002). **UC:** [UC-006](use-cases/UC-006.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-018 — mô phỏng
  Given bộ lọc không có kết quả hoặc nguồn truy vấn đang lỗi
  When xem kết quả
  Then phân biệt empty đã xác minh với lỗi/chờ; không giả kết quả lỗi là hết hàng
```

<a id="ac-019"></a>
### AC-019 — Xem chi tiết và chọn đúng biến thể / positive

**Story:** [US-007](user-stories/US-007.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003). **UC:** [UC-007](use-cases/UC-007.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-019 — mô phỏng
  Given SIM-SKU đen-M có Q2/R1/H1/I3 và nguồn rõ
  When khách chọn đen-M và xem bảng đo
  Then chỉ đúng SKU/bảng đo, availability phản ánh A1 theo mức public, không cộng H/I
```

<a id="ac-020"></a>
### AC-020 — Xem chi tiết và chọn đúng biến thể / negative

**Story:** [US-007](user-stories/US-007.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003). **UC:** [UC-007](use-cases/UC-007.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-020 — mô phỏng
  Given Guest yêu cầu reservation/đơn nội bộ hoặc tổ hợp không kinh doanh
  When mở chi tiết/đổi lựa chọn
  Then không lộ dữ liệu vận hành hoặc tự thay bằng SKU gần giống
```

<a id="ac-021"></a>
### AC-021 — Xem chi tiết và chọn đúng biến thể / boundary

**Story:** [US-007](user-stories/US-007.md). **FR:** [FR-002](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-002), [FR-003](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-003). **UC:** [UC-007](use-cases/UC-007.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-021 — mô phỏng
  Given lúc xem còn SKU cuối nhưng kênh khác chốt trước
  When khách tiếp tục mua
  Then query cũ không là reservation; lần chốt sau phải kiểm lại nguồn chung
```

<a id="ac-022"></a>
### AC-022 — Quản lý giỏ theo SKU / positive

**Story:** [US-008](user-stories/US-008.md). **FR:** [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008). **UC:** [UC-008](use-cases/UC-008.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-022 — mô phỏng
  Given SIM-CART-A có SKU M số lượng1
  When chủ giỏ đổi thành2 hợp lệ
  Then giỏ thành2 và tổng dự kiến có nguồn, không tạo đơn/R/usage hoặc thu tiền
```

<a id="ac-023"></a>
### AC-023 — Quản lý giỏ theo SKU / negative

**Story:** [US-008](user-stories/US-008.md). **FR:** [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008). **UC:** [UC-008](use-cases/UC-008.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-023 — mô phỏng
  Given client đổi cart ID sang phiên B hoặc gửi số lượng âm
  When gửi cập nhật
  Then server không lộ/sửa giỏ B hoặc ghi dòng âm
```

<a id="ac-024"></a>
### AC-024 — Quản lý giỏ theo SKU / boundary

**Story:** [US-008](user-stories/US-008.md). **FR:** [FR-008](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-008). **UC:** [UC-008](use-cases/UC-008.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-024 — mô phỏng
  Given giỏ còn dòng nháp cuối và đã từng tạo một đơn cũ
  When chủ giỏ bỏ dòng cuối
  Then giỏ rỗng được xác minh, đơn/snapshot/lịch sử giao dịch cũ giữ nguyên
```

<a id="ac-025"></a>
### AC-025 — Xem giá và xét một mã ưu đãi / positive

**Story:** [US-009](user-stories/US-009.md). **FR:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-009](use-cases/UC-009.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-025 — mô phỏng
  Given giỏ mô phỏng400k và mã hợp lệ giảm15% cap50k, chưa có phí khác
  When xét mã ở server
  Then hiện giảm50k/tổng350k cùng căn cứ cap, chưa chiếm quota hoặc SKU
```

<a id="ac-026"></a>
### AC-026 — Xem giá và xét một mã ưu đãi / negative

**Story:** [US-009](user-stories/US-009.md). **FR:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-009](use-cases/UC-009.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-026 — mô phỏng
  Given client gửi hai mã hoặc tự sửa tổng thành320k
  When xét ưu đãi core
  Then không tự cộng mọi mã/nhận tổng client, giải thích và xin lựa chọn đúng
```

<a id="ac-027"></a>
### AC-027 — Xem giá và xét một mã ưu đãi / boundary

**Story:** [US-009](user-stories/US-009.md). **FR:** [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-009](use-cases/UC-009.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-027 — mô phỏng
  Given khi báo giá còn một lượt nhưng đơn khác dùng trước lúc chốt
  When tiếp tục đặt hàng
  Then kiểm lại quota và trình phương án để đồng ý lại, báo giá cũ không giữ lượt
```

<a id="ac-028"></a>
### AC-028 — Xác nhận thông tin cho lần mua / positive

**Story:** [US-010](user-stories/US-010.md). **FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-028 — mô phỏng
  Given SIM-CHECKOUT-A own và dữ liệu nhận hàng A2 đầy đủ theo hình thức
  When xem lại thông tin trước gửi
  Then hiện A2 và nội dung/tổng đúng bản để khách xác nhận; chưa sửa địa chỉ đơn cũ
```

<a id="ac-029"></a>
### AC-029 — Xác nhận thông tin cho lần mua / negative

**Story:** [US-010](user-stories/US-010.md). **FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-029 — mô phỏng
  Given Guest biết số điện thoại/đơn khác nhưng chưa có proof
  When yêu cầu tự điền từ hồ sơ người khác
  Then không lộ profile/địa chỉ đích hoặc coi số liên hệ là ownership
```

<a id="ac-030"></a>
### AC-030 — Xác nhận thông tin cho lần mua / boundary

**Story:** [US-010](user-stories/US-010.md). **FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-030 — mô phỏng
  Given thông tin hoặc tổng thay đổi sau lúc khách mở trang xác nhận
  When khách tiếp tục
  Then trình bản mới và yêu cầu đồng ý lại, không áp địa chỉ/tổng mới im lặng
```

<a id="ac-031"></a>
### AC-031 — Đặt hàng với kết quả có thể tra / positive

**Story:** [US-011](user-stories/US-011.md). **FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-031 — mô phỏng
  Given SIM-CHECKOUT-A có đủ SKU/quota và khách đồng ý tổng450k
  When gửi xác nhận hợp lệ
  Then một đơn snapshot450k/cam kết hợp lệ và tham chiếu có nguồn; catalogue sau470k không đổi đơn
```

<a id="ac-032"></a>
### AC-032 — Đặt hàng với kết quả có thể tra / negative

**Story:** [US-011](user-stories/US-011.md). **FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-032 — mô phỏng
  Given client sửa giá/owner hoặc Guest chưa đủ policy/proof
  When gửi đặt hàng
  Then server từ chối điều kiện sai, không tạo quyền/cam kết trái policy hoặc success giả
```

<a id="ac-033"></a>
### AC-033 — Đặt hàng với kết quả có thể tra / boundary

**Story:** [US-011](user-stories/US-011.md). **FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-033 — mô phỏng
  Given hai kênh tranh SKU/quota cuối hoặc response bị mất sau ghi
  When khách tra/gửi lại cùng ý định
  Then không hai cam kết thắng hoặc thêm đơn/R/lượt; trả kết quả gốc hoặc chờ có đường tra
```

<a id="ac-034"></a>
### AC-034 — Chọn COD và hiểu nghĩa vụ tiền / positive

**Story:** [US-012](user-stories/US-012.md). **FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-034 — mô phỏng
  Given SIM-ORDER-COD chốt350k theo lựa chọn COD hợp lệ
  When khách xem kết quả đặt hàng
  Then hiện phương thức/nghĩa vụ350k và trạng thái chưa xác nhận thu phù hợp, không paid từ việc tạo đơn
```

<a id="ac-035"></a>
### AC-035 — Chọn COD và hiểu nghĩa vụ tiền / negative

**Story:** [US-012](user-stories/US-012.md). **FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-035 — mô phỏng
  Given client tự gửi paid=true hoặc yêu cầu ghi chứng từ thu nội bộ
  When gửi checkout COD
  Then không tạo capture/nguồn thu hợp lệ hoặc cấp quyền staff cho khách
```

<a id="ac-036"></a>
### AC-036 — Chọn COD và hiểu nghĩa vụ tiền / boundary

**Story:** [US-012](user-stories/US-012.md). **FR:** [FR-009](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-009), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012). **UC:** [UC-010](use-cases/UC-010.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-036 — mô phỏng
  Given nguồn báo Delivered nhưng chưa có xác nhận COD về
  When khách đọc chi tiết đơn
  Then trạng thái giao và nghĩa vụ/thu tiền vẫn tách biệt, không tự coi shop đã nhận350k
```

<a id="ac-037"></a>
### AC-037 — Thanh toán online mô phỏng / positive

**Story:** [US-013](user-stories/US-013.md). **FR:** [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013). **UC:** [UC-011](use-cases/UC-011.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-037 — mô phỏng
  Given SIM-PAY-A450k có nguồn mock xác nhận đúng intent/amount/event
  When hệ thống đối chiếu rồi nhận lại cùng event
  Then hiện kết quả có nguồn và chỉ một effect thu450k, không thu900k
```

<a id="ac-038"></a>
### AC-038 — Thanh toán online mô phỏng / negative

**Story:** [US-013](user-stories/US-013.md). **FR:** [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013). **UC:** [UC-011](use-cases/UC-011.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-038 — mô phỏng
  Given return page tự báo success trong khi nguồn chưa được xác minh
  When khách quay lại xem kết quả
  Then hiện chờ xác minh, không paid hoặc quyền tự ghi event tiền
```

<a id="ac-039"></a>
### AC-039 — Thanh toán online mô phỏng / boundary

**Story:** [US-013](user-stories/US-013.md). **FR:** [FR-013](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-013). **UC:** [UC-011](use-cases/UC-011.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-039 — mô phỏng
  Given nguồn xác nhận đến sau lúc đơn hủy/hết giữ hoặc ACK/posting bị mất
  When khách tra lại intent gốc
  Then giữ kết quả/việc tra của tiền, không thu lại/auto-refund/hồi đơn hoặc giành SKU đã bán
```

<a id="ac-040"></a>
### AC-040 — Đọc chính sách và liên hệ / positive

**Story:** [US-014](user-stories/US-014.md). **FR:** [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **UC:** [UC-005](use-cases/UC-005.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-040 — mô phỏng
  Given SIM-POLICY-A là bản được công bố cho tình huống học tập
  When khách mở trang chính sách/liên hệ
  Then đọc đúng bản và nhãn mô phỏng, thấy các điều kiện có căn cứ và kênh liên hệ theo nguồn
```

<a id="ac-041"></a>
### AC-041 — Đọc chính sách và liên hệ / negative

**Story:** [US-014](user-stories/US-014.md). **FR:** [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **UC:** [UC-005](use-cases/UC-005.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-041 — mô phỏng
  Given URL trỏ bản nháp hoặc nội dung nội bộ
  When Guest mở trang
  Then không lộ bản chưa công bố hoặc dữ liệu quản trị
```

<a id="ac-042"></a>
### AC-042 — Đọc chính sách và liên hệ / boundary

**Story:** [US-014](user-stories/US-014.md). **FR:** [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **UC:** [UC-005](use-cases/UC-005.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-042 — mô phỏng
  Given thời hạn/phí đổi trả hoặc SLA giao chưa có nguồn quyết định
  When khách xem chính sách
  Then nêu đúng phần chưa xác định hoặc giới hạn công bố, không tự hứa số ngày/miễn phí
```

<a id="uc-trace"></a>
## UC → US → AC đã cấp

Chỉ liệt kê liên kết có thật; chưa là RTM Excel hoặc claim bao phủ toàn bộ UC. Với UC nội bộ như duyệt hoàn, story khách chỉ gửi đề nghị; phần authority của Manager vẫn riêng.

| UC | Stories | AC |
|---|---|---|
| [UC-001](use-cases/UC-001.md) | [US-001](user-stories/US-001.md) | [AC-001](#ac-001), [AC-002](#ac-002), [AC-003](#ac-003) |
| [UC-002](use-cases/UC-002.md) | [US-002](user-stories/US-002.md) | [AC-004](#ac-004), [AC-005](#ac-005), [AC-006](#ac-006) |
| [UC-003](use-cases/UC-003.md) | [US-003](user-stories/US-003.md) | [AC-007](#ac-007), [AC-008](#ac-008), [AC-009](#ac-009) |
| [UC-004](use-cases/UC-004.md) | [US-004](user-stories/US-004.md) | [AC-010](#ac-010), [AC-011](#ac-011), [AC-012](#ac-012) |
| [UC-005](use-cases/UC-005.md) | [US-005](user-stories/US-005.md), [US-014](user-stories/US-014.md) | [AC-013](#ac-013), [AC-014](#ac-014), [AC-015](#ac-015), [AC-040](#ac-040), [AC-041](#ac-041), [AC-042](#ac-042) |
| [UC-006](use-cases/UC-006.md) | [US-006](user-stories/US-006.md) | [AC-016](#ac-016), [AC-017](#ac-017), [AC-018](#ac-018) |
| [UC-007](use-cases/UC-007.md) | [US-007](user-stories/US-007.md) | [AC-019](#ac-019), [AC-020](#ac-020), [AC-021](#ac-021) |
| [UC-008](use-cases/UC-008.md) | [US-008](user-stories/US-008.md) | [AC-022](#ac-022), [AC-023](#ac-023), [AC-024](#ac-024) |
| [UC-009](use-cases/UC-009.md) | [US-009](user-stories/US-009.md) | [AC-025](#ac-025), [AC-026](#ac-026), [AC-027](#ac-027) |
| [UC-010](use-cases/UC-010.md) | [US-010](user-stories/US-010.md), [US-011](user-stories/US-011.md), [US-012](user-stories/US-012.md) | [AC-028](#ac-028), [AC-029](#ac-029), [AC-030](#ac-030), [AC-031](#ac-031), [AC-032](#ac-032), [AC-033](#ac-033), [AC-034](#ac-034), [AC-035](#ac-035), [AC-036](#ac-036) |
| [UC-011](use-cases/UC-011.md) | [US-013](user-stories/US-013.md) | [AC-037](#ac-037), [AC-038](#ac-038), [AC-039](#ac-039) |
