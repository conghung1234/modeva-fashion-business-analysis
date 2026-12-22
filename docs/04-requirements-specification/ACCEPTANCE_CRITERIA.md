# MODEVA — Acceptance Criteria cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-037 |
| Phần / ngày | bước 04.05/06 / 2026-12-20 |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |
| AC đã cấp | AC-001…AC-120; 120 tiêu chí cho 40/40 stories |
| Implementation / Product Test Result | Not Started / Not Run |

Nguồn chỉnh sửa: [web-core-stories.json](web-core-stories.json), sinh/kiểm bằng [story_pipeline.py](../../scripts/story_pipeline.py). Mỗi AC một ID duy nhất toàn dự án. Scenario UC là minh họa cục bộ, không tự thành AC khác hoặc cộng vào số AC ở đây. AC-001…060 thuộc bước 04.05; nhóm tiếp nối của bước 04.06 là061…120 khi đủ40 stories. AC mới tiếp sau ID cuối đã cấp, không reset từ001.

Đầu vào: [27 UC](use-cases/README.md), [SRS](SRS.md), [FRD](FRD.md), [quyền](ROLE_PERMISSION_MATRIX.md), [catalogue](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md). US-001…020 Customer/Guest, US-021…040 vận hành với role đúng matrix; chỉ FR core, không mở wishlist/review/NCC/cảnh báo/notification tự động hoặc workflow đổi size đầy đủ. Tiền/carrier mock, không giao dịch thật. AC-001…060 giữ nguyên từ bước 04.05; các ID tiếp theo nối liên tục.

Given có điều kiện policy/authority/proof đã chốt là điều kiện cho ca tương lai, chưa xác nhận OQ đã đóng. Thiếu điều kiện thì chờ/từ chối, không tự chọn OTP/provider/TTL/hạn mức/phí/rounding/thời hạn hoặc SLA. Các ca dưới đây là acceptance dự thảo, không kết quả test, sign-off hoặc baseline. BRL canonical và nguồn UC/Rn liên kết tại từng story, không đổi nội dung AC. Screen/API/TC còn Planned.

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
| [AC-043](#ac-043) | [US-015](user-stories/US-015.md) | positive | UC-012 |
| [AC-044](#ac-044) | [US-015](user-stories/US-015.md) | negative | UC-012 |
| [AC-045](#ac-045) | [US-015](user-stories/US-015.md) | boundary | UC-012 |
| [AC-046](#ac-046) | [US-016](user-stories/US-016.md) | positive | UC-013 |
| [AC-047](#ac-047) | [US-016](user-stories/US-016.md) | negative | UC-013 |
| [AC-048](#ac-048) | [US-016](user-stories/US-016.md) | boundary | UC-013 |
| [AC-049](#ac-049) | [US-017](user-stories/US-017.md) | positive | UC-017 |
| [AC-050](#ac-050) | [US-017](user-stories/US-017.md) | negative | UC-017 |
| [AC-051](#ac-051) | [US-017](user-stories/US-017.md) | boundary | UC-017 |
| [AC-052](#ac-052) | [US-018](user-stories/US-018.md) | positive | UC-018 |
| [AC-053](#ac-053) | [US-018](user-stories/US-018.md) | negative | UC-018 |
| [AC-054](#ac-054) | [US-018](user-stories/US-018.md) | boundary | UC-018 |
| [AC-055](#ac-055) | [US-019](user-stories/US-019.md) | positive | UC-018, UC-019 |
| [AC-056](#ac-056) | [US-019](user-stories/US-019.md) | negative | UC-018, UC-019 |
| [AC-057](#ac-057) | [US-019](user-stories/US-019.md) | boundary | UC-018, UC-019 |
| [AC-058](#ac-058) | [US-020](user-stories/US-020.md) | positive | UC-027 |
| [AC-059](#ac-059) | [US-020](user-stories/US-020.md) | negative | UC-027 |
| [AC-060](#ac-060) | [US-020](user-stories/US-020.md) | boundary | UC-027 |
| [AC-061](#ac-061) | [US-021](user-stories/US-021.md) | positive | UC-014 |
| [AC-062](#ac-062) | [US-021](user-stories/US-021.md) | negative | UC-014 |
| [AC-063](#ac-063) | [US-021](user-stories/US-021.md) | boundary | UC-014 |
| [AC-064](#ac-064) | [US-022](user-stories/US-022.md) | positive | UC-027 |
| [AC-065](#ac-065) | [US-022](user-stories/US-022.md) | negative | UC-027 |
| [AC-066](#ac-066) | [US-022](user-stories/US-022.md) | boundary | UC-027 |
| [AC-067](#ac-067) | [US-023](user-stories/US-023.md) | positive | UC-015 |
| [AC-068](#ac-068) | [US-023](user-stories/US-023.md) | negative | UC-015 |
| [AC-069](#ac-069) | [US-023](user-stories/US-023.md) | boundary | UC-015 |
| [AC-070](#ac-070) | [US-024](user-stories/US-024.md) | positive | UC-015 |
| [AC-071](#ac-071) | [US-024](user-stories/US-024.md) | negative | UC-015 |
| [AC-072](#ac-072) | [US-024](user-stories/US-024.md) | boundary | UC-015 |
| [AC-073](#ac-073) | [US-025](user-stories/US-025.md) | positive | UC-015 |
| [AC-074](#ac-074) | [US-025](user-stories/US-025.md) | negative | UC-015 |
| [AC-075](#ac-075) | [US-025](user-stories/US-025.md) | boundary | UC-015 |
| [AC-076](#ac-076) | [US-026](user-stories/US-026.md) | positive | UC-015 |
| [AC-077](#ac-077) | [US-026](user-stories/US-026.md) | negative | UC-015 |
| [AC-078](#ac-078) | [US-026](user-stories/US-026.md) | boundary | UC-015 |
| [AC-079](#ac-079) | [US-027](user-stories/US-027.md) | positive | UC-016 |
| [AC-080](#ac-080) | [US-027](user-stories/US-027.md) | negative | UC-016 |
| [AC-081](#ac-081) | [US-027](user-stories/US-027.md) | boundary | UC-016 |
| [AC-082](#ac-082) | [US-028](user-stories/US-028.md) | positive | UC-016 |
| [AC-083](#ac-083) | [US-028](user-stories/US-028.md) | negative | UC-016 |
| [AC-084](#ac-084) | [US-028](user-stories/US-028.md) | boundary | UC-016 |
| [AC-085](#ac-085) | [US-029](user-stories/US-029.md) | positive | UC-017 |
| [AC-086](#ac-086) | [US-029](user-stories/US-029.md) | negative | UC-017 |
| [AC-087](#ac-087) | [US-029](user-stories/US-029.md) | boundary | UC-017 |
| [AC-088](#ac-088) | [US-030](user-stories/US-030.md) | positive | UC-018, UC-020 |
| [AC-089](#ac-089) | [US-030](user-stories/US-030.md) | negative | UC-018, UC-020 |
| [AC-090](#ac-090) | [US-030](user-stories/US-030.md) | boundary | UC-018, UC-020 |
| [AC-091](#ac-091) | [US-031](user-stories/US-031.md) | positive | UC-019 |
| [AC-092](#ac-092) | [US-031](user-stories/US-031.md) | negative | UC-019 |
| [AC-093](#ac-093) | [US-031](user-stories/US-031.md) | boundary | UC-019 |
| [AC-094](#ac-094) | [US-032](user-stories/US-032.md) | positive | UC-019 |
| [AC-095](#ac-095) | [US-032](user-stories/US-032.md) | negative | UC-019 |
| [AC-096](#ac-096) | [US-032](user-stories/US-032.md) | boundary | UC-019 |
| [AC-097](#ac-097) | [US-033](user-stories/US-033.md) | positive | UC-020 |
| [AC-098](#ac-098) | [US-033](user-stories/US-033.md) | negative | UC-020 |
| [AC-099](#ac-099) | [US-033](user-stories/US-033.md) | boundary | UC-020 |
| [AC-100](#ac-100) | [US-034](user-stories/US-034.md) | positive | UC-021 |
| [AC-101](#ac-101) | [US-034](user-stories/US-034.md) | negative | UC-021 |
| [AC-102](#ac-102) | [US-034](user-stories/US-034.md) | boundary | UC-021 |
| [AC-103](#ac-103) | [US-035](user-stories/US-035.md) | positive | UC-021 |
| [AC-104](#ac-104) | [US-035](user-stories/US-035.md) | negative | UC-021 |
| [AC-105](#ac-105) | [US-035](user-stories/US-035.md) | boundary | UC-021 |
| [AC-106](#ac-106) | [US-036](user-stories/US-036.md) | positive | UC-022 |
| [AC-107](#ac-107) | [US-036](user-stories/US-036.md) | negative | UC-022 |
| [AC-108](#ac-108) | [US-036](user-stories/US-036.md) | boundary | UC-022 |
| [AC-109](#ac-109) | [US-037](user-stories/US-037.md) | positive | UC-023, UC-026 |
| [AC-110](#ac-110) | [US-037](user-stories/US-037.md) | negative | UC-023, UC-026 |
| [AC-111](#ac-111) | [US-037](user-stories/US-037.md) | boundary | UC-023, UC-026 |
| [AC-112](#ac-112) | [US-038](user-stories/US-038.md) | positive | UC-026 |
| [AC-113](#ac-113) | [US-038](user-stories/US-038.md) | negative | UC-026 |
| [AC-114](#ac-114) | [US-038](user-stories/US-038.md) | boundary | UC-026 |
| [AC-115](#ac-115) | [US-039](user-stories/US-039.md) | positive | UC-024, UC-023 |
| [AC-116](#ac-116) | [US-039](user-stories/US-039.md) | negative | UC-024, UC-023 |
| [AC-117](#ac-117) | [US-039](user-stories/US-039.md) | boundary | UC-024, UC-023 |
| [AC-118](#ac-118) | [US-040](user-stories/US-040.md) | positive | UC-025 |
| [AC-119](#ac-119) | [US-040](user-stories/US-040.md) | negative | UC-025 |
| [AC-120](#ac-120) | [US-040](user-stories/US-040.md) | boundary | UC-025 |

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

<a id="ac-043"></a>
### AC-043 — Xem lịch sử đơn của mình / positive

**Story:** [US-015](user-stories/US-015.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **UC:** [UC-012](use-cases/UC-012.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-043 — mô phỏng
  Given Customer SIM-A có hai đơn đã liên kết và SIM-B có một đơn
  When A mở lịch sử và chuyển trang hợp lệ
  Then chỉ hai đơn của A trong scope/phân trang, có đường mở chi tiết và không tổng của B
```

<a id="ac-044"></a>
### AC-044 — Xem lịch sử đơn của mình / negative

**Story:** [US-015](user-stories/US-015.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **UC:** [UC-012](use-cases/UC-012.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-044 — mô phỏng
  Given A thay account ID hoặc filter để đọc lịch sử B
  When gửi truy vấn
  Then server không trả danh sách/tổng hoặc thông tin giúp suy dữ liệu của B
```

<a id="ac-045"></a>
### AC-045 — Xem lịch sử đơn của mình / boundary

**Story:** [US-015](user-stories/US-015.md). **FR:** [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **UC:** [UC-012](use-cases/UC-012.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-045 — mô phỏng
  Given tài khoản mới chưa có đơn nhưng dùng chung số liên hệ với hồ sơ khác
  When mở lịch sử
  Then hiện rỗng theo ownership có căn cứ, không tự gộp đơn; lỗi nguồn vẫn phải báo riêng
```

<a id="ac-046"></a>
### AC-046 — Theo dõi một đơn đã chứng minh quyền / positive

**Story:** [US-016](user-stories/US-016.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-013](use-cases/UC-013.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-046 — mô phỏng
  Given SIM-ORDER-A chốt450k, catalogue sau470k; giao Delivered nhưng COD chưa xác nhận về
  When chủ thể đủ quyền mở chi tiết
  Then giữ snapshot450k, tách trạng thái giao/tiền và nêu mốc có nguồn
```

<a id="ac-047"></a>
### AC-047 — Theo dõi một đơn đã chứng minh quyền / negative

**Story:** [US-016](user-stories/US-016.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-013](use-cases/UC-013.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-047 — mô phỏng
  Given Guest chỉ biết order ID/số điện thoại hoặc Customer đổi sang đơn khác
  When tra đơn
  Then không lộ chi tiết/PII hoặc mở mọi đơn cùng liên hệ
```

<a id="ac-048"></a>
### AC-048 — Theo dõi một đơn đã chứng minh quyền / boundary

**Story:** [US-016](user-stories/US-016.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-029](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-029), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-013](use-cases/UC-013.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-048 — mô phỏng
  Given nguồn giao chậm/trái nhau hoặc chỉ có mốc ghi chưa biết mốc thực
  When làm mới timeline
  Then giữ nguồn/điểm chưa rõ, không bịa giờ giao/paid/Cancelled hoặc thay mốc thực bằng giờ nhập
```

<a id="ac-049"></a>
### AC-049 — Gửi yêu cầu hủy và biết kết quả / positive

**Story:** [US-017](user-stories/US-017.md). **FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-017](use-cases/UC-017.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-049 — mô phỏng
  Given SIM-CANCEL-A thuộc khách và cho phép tiếp nhận đề nghị
  When khách gửi yêu cầu hủy hợp lệ
  Then nhận tham chiếu/trạng thái đề nghị và đường xem kết quả, chưa khẳng định Cancelled từ request
```

<a id="ac-050"></a>
### AC-050 — Gửi yêu cầu hủy và biết kết quả / negative

**Story:** [US-017](user-stories/US-017.md). **FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-017](use-cases/UC-017.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-050 — mô phỏng
  Given khách đổi order ID sang đơn B hoặc Guest chưa đủ proof
  When gửi hủy
  Then không lộ hoặc thay đơn B và không dùng số điện thoại đơn thuần làm quyền
```

<a id="ac-051"></a>
### AC-051 — Gửi yêu cầu hủy và biết kết quả / boundary

**Story:** [US-017](user-stories/US-017.md). **FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-017](use-cases/UC-017.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-051 — mô phỏng
  Given carrier chỉ ACK yêu cầu chặn, hàng có thể đã bàn giao
  When khách xem kết quả hủy
  Then hiện chờ xác minh có nguồn, không tự Cancelled/nhả phần đã xuất/hoàn tiền hoặc hứa đã chặn
```

<a id="ac-052"></a>
### AC-052 — Gửi và theo dõi yêu cầu trả hàng / positive

**Story:** [US-018](user-stories/US-018.md). **FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020). **UC:** [UC-018](use-cases/UC-018.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-052 — mô phỏng
  Given SIM-RETURN-A gắn đơn/dòng thuộc khách, dữ liệu đủ để tiếp nhận
  When gửi và đọc lại case đúng quyền
  Then case có tham chiếu, yêu cầu/lý do và tình trạng xử lý phù hợp, không mất lịch sử khi bị từ chối
```

<a id="ac-053"></a>
### AC-053 — Gửi và theo dõi yêu cầu trả hàng / negative

**Story:** [US-018](user-stories/US-018.md). **FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020). **UC:** [UC-018](use-cases/UC-018.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-053 — mô phỏng
  Given khách tự khai eligible=true hoặc yêu cầu vượt phần có thể xét
  When gửi đề nghị
  Then không nhận cờ client làm quyết định; nêu phần bị từ chối/chờ kiểm và giữ dấu vết yêu cầu đúng phạm vi
```

<a id="ac-054"></a>
### AC-054 — Gửi và theo dõi yêu cầu trả hàng / boundary

**Story:** [US-018](user-stories/US-018.md). **FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020). **UC:** [UC-018](use-cases/UC-018.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-054 — mô phỏng
  Given nguồn carrier/ảnh báo hàng quay về nhưng kho chưa xác minh nhận và kiểm
  When khách xem case
  Then thể hiện chờ kiểm nhận; không gọi đã nhận đủ/sẵn bán hoặc đã hoàn tiền
```

<a id="ac-055"></a>
### AC-055 — Gửi đề nghị hoàn tiền từ case của mình / positive

**Story:** [US-019](user-stories/US-019.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-018](use-cases/UC-018.md), [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-055 — mô phỏng
  Given SIM-CASE-A là case own và khách có căn cứ tham chiếu khoản cần xét
  When gửi số đề nghị/lý do hợp lệ
  Then nhận tham chiếu/kết quả tiếp nhận để chờ xét, không hiển thị đã hoàn chỉ từ việc gửi
```

<a id="ac-056"></a>
### AC-056 — Gửi đề nghị hoàn tiền từ case của mình / negative

**Story:** [US-019](user-stories/US-019.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-018](use-cases/UC-018.md), [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-056 — mô phỏng
  Given Customer gửi thêm approve=true hoặc gọi thực hiện hoàn
  When server nhận yêu cầu
  Then không cấp approve/execute hoặc ghi tiền hoàn thành công; quyền chỉ đề nghị
```

<a id="ac-057"></a>
### AC-057 — Gửi đề nghị hoàn tiền từ case của mình / boundary

**Story:** [US-019](user-stories/US-019.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-018](use-cases/UC-018.md), [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-057 — mô phỏng
  Given nguồn tiền hoặc kết quả lần gửi trước chưa rõ
  When khách tra/gửi lại cùng đề nghị
  Then tra cùng tham chiếu và giữ chờ nguồn, không hoàn lặp hoặc gán tiền chưa rõ thành0 chắc chắn
```

<a id="ac-058"></a>
### AC-058 — Phản ánh tranh lệch giao nhận / positive

**Story:** [US-020](user-stories/US-020.md). **FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-027](use-cases/UC-027.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-058 — mô phỏng
  Given SIM-DELIVERY-A có nguồn Delivered nhưng khách own nói chưa nhận
  When gửi phản ánh hợp lệ
  Then case giữ cả phản ánh và nguồn gốc, có người/việc kiểm và tham chiếu, không tự bác khách
```

<a id="ac-059"></a>
### AC-059 — Phản ánh tranh lệch giao nhận / negative

**Story:** [US-020](user-stories/US-020.md). **FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-027](use-cases/UC-027.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-059 — mô phỏng
  Given người chưa chứng minh ownership gửi claim để xin dữ liệu đơn
  When gửi hoặc mở case
  Then không lộ dữ liệu đích hoặc dùng claim thay proof
```

<a id="ac-060"></a>
### AC-060 — Phản ánh tranh lệch giao nhận / boundary

**Story:** [US-020](user-stories/US-020.md). **FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-027](use-cases/UC-027.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-060 — mô phỏng
  Given sự kiện giao được gửi lại/trễ và giờ giao thực chưa rõ
  When bổ sung nguồn vào cùng phản ánh
  Then không nhân case/tác động tiền, không xóa một phía hoặc dùng giờ nhập giả giờ giao
```

<a id="ac-061"></a>
### AC-061 — Quản lý catalogue thực bán / positive

**Story:** [US-021](user-stories/US-021.md). **FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **UC:** [UC-014](use-cases/UC-014.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-061 — mô phỏng
  Given SIM-P chỉ kinh doanh đen-M/đen-L/trắng-M và nội dung có quyền sử dụng
  When người đúng capability ghi/công bố
  Then chỉ ba SKU, ảnh/bảng đo đúng mẫu, chính sách đúng nguồn và có audit
```

<a id="ac-062"></a>
### AC-062 — Quản lý catalogue thực bán / negative

**Story:** [US-021](user-stories/US-021.md). **FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **UC:** [UC-014](use-cases/UC-014.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-062 — mô phỏng
  Given Warehouse chỉ được đề xuất hoặc Manager thiếu quyền công bố
  When gửi write master/đổi StockBalance
  Then không vượt scope hoặc sửa tồn, giữ đề xuất chờ người đúng quyền
```

<a id="ac-063"></a>
### AC-063 — Quản lý catalogue thực bán / boundary

**Story:** [US-021](user-stories/US-021.md). **FR:** [FR-001](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-001), [FR-031](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-031). **UC:** [UC-014](use-cases/UC-014.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-063 — mô phỏng
  Given hai người tạo cùng mã hoặc ngừng mẫu đang có đơn
  When ghi theo bản hiện hành
  Then không mã trùng/overwrite, giữ snapshot/ledger/reservation và hậu mãi
```

<a id="ac-064"></a>
### AC-064 — Kiểm tra phản ánh giao nhận / positive

**Story:** [US-022](user-stories/US-022.md). **FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-027](use-cases/UC-027.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-064 — mô phỏng
  Given SIM-CASE có lời khách chưa nhận và nguồn carrier Delivered
  When nhân viên kiểm và người có authority lưu kết luận
  Then giữ cả hai nguồn, mốc/người/việc tiếp; hậu mãi qua action riêng
```

<a id="ac-065"></a>
### AC-065 — Kiểm tra phản ánh giao nhận / negative

**Story:** [US-022](user-stories/US-022.md). **FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-027](use-cases/UC-027.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-065 — mô phỏng
  Given Sales không có conclude authority hoặc yêu cầu xóa nguồn trái kết luận
  When gửi kết luận
  Then chặn phần sai, giữ case/nguồn và việc người đủ quyền xử lý
```

<a id="ac-066"></a>
### AC-066 — Kiểm tra phản ánh giao nhận / boundary

**Story:** [US-022](user-stories/US-022.md). **FR:** [FR-032](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-032), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-027](use-cases/UC-027.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-066 — mô phỏng
  Given callback lặp hoặc chỉ biết mốc nhập chưa biết giờ giao thực
  When bổ sung nguồn vào cùng case
  Then không nhân case/tiền hoặc bịa giờ giao, còn thiếu nguồn thì pending
```

<a id="ac-067"></a>
### AC-067 — Tiếp nhận yêu cầu mua đa kênh / positive

**Story:** [US-023](user-stories/US-023.md). **FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-067 — mô phỏng
  Given SIM-REQ mới thiếu địa chỉ nhưng có nguồn/kênh/người nhận
  When tiếp nhận và ghi việc cần bổ sung
  Then request được giữ với phần thiếu và tham chiếu, chưa giả đã tạo đơn
```

<a id="ac-068"></a>
### AC-068 — Tiếp nhận yêu cầu mua đa kênh / negative

**Story:** [US-023](user-stories/US-023.md). **FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-068 — mô phỏng
  Given nhân viên biết số dùng chung nhưng chưa có căn cứ liên kết
  When gắn yêu cầu với profile khác
  Then không auto-merge hoặc mở dữ liệu ngoài scope
```

<a id="ac-069"></a>
### AC-069 — Tiếp nhận yêu cầu mua đa kênh / boundary

**Story:** [US-023](user-stories/US-023.md). **FR:** [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-005](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-005). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-069 — mô phỏng
  Given nhiều tin nhắn cùng ý định và request gửi lại
  When đối chiếu trước tạo mới
  Then không mặc định nhiều request hợp lệ; key khác nội dung phải giữ kiểm
```

<a id="ac-070"></a>
### AC-070 — Bàn giao việc và người phụ trách / positive

**Story:** [US-024](user-stories/US-024.md). **FR:** [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-070 — mô phỏng
  Given SIM-WORK do A tạo nhưng được giao hợp lệ cho B
  When đọc và ghi nhận bàn giao theo nguồn
  Then B là người xử lý hiện hành, giữ A và phần thiếu/bước tiếp trong lịch sử
```

<a id="ac-071"></a>
### AC-071 — Bàn giao việc và người phụ trách / negative

**Story:** [US-024](user-stories/US-024.md). **FR:** [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-071 — mô phỏng
  Given người không được giao việc hoặc suy quyền refund từ quyền queue
  When yêu cầu mở việc/duyệt hoàn
  Then từ chối phạm vi sai và không tạo business authority
```

<a id="ac-072"></a>
### AC-072 — Bàn giao việc và người phụ trách / boundary

**Story:** [US-024](user-stories/US-024.md). **FR:** [FR-007](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-007), [FR-004](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-004), [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-072 — mô phỏng
  Given không có người nhận/reviewer hợp lệ trong ca
  When bàn giao
  Then giữ chờ/người chịu trách nhiệm/giới hạn, không đóng nghĩa vụ hoặc mượn account
```

<a id="ac-073"></a>
### AC-073 — Xác nhận và xử lý đơn được giao / positive

**Story:** [US-025](user-stories/US-025.md). **FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-073 — mô phỏng
  Given SIM-ORDER có bản và nguồn tiền/tồn đủ cho hành động đã được phép
  When người được giao xác nhận xử lý
  Then áp đúng hành động/bản, lưu lịch sử và phần việc còn trong tám state nguồn
```

<a id="ac-074"></a>
### AC-074 — Xác nhận và xử lý đơn được giao / negative

**Story:** [US-025](user-stories/US-025.md). **FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-074 — mô phỏng
  Given khách/Sales chưa được cấp action hoặc Manager thiếu authority C
  When gửi lệnh chuyển state
  Then server chặn phần trái quyền, không tự Completed/paid
```

<a id="ac-075"></a>
### AC-075 — Xác nhận và xử lý đơn được giao / boundary

**Story:** [US-025](user-stories/US-025.md). **FR:** [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-075 — mô phỏng
  Given nguồn bàn giao bất định dù Shipping chưa ghi
  When nhân viên tiếp tục xử lý
  Then giữ khả năng hàng đã ra shop, tra nguồn trước tác động nhả/giao hoặc đổi state
```

<a id="ac-076"></a>
### AC-076 — Sửa đơn theo field và mốc / positive

**Story:** [US-026](user-stories/US-026.md). **FR:** [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-076 — mô phỏng
  Given SIM-ORDER bảnv2 có thay đổi thường lệ được phép và consent cần thiết
  When người được giao lưu đúng bản
  Then giữ trước/sau/lý do và cập nhật phần liên quan nhất quán, không đổi snapshot từ giá catalogue mới
```

<a id="ac-077"></a>
### AC-077 — Sửa đơn theo field và mốc / negative

**Story:** [US-026](user-stories/US-026.md). **FR:** [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-077 — mô phỏng
  Given Sales chưa có authority ngoại lệ giá hoặc sửa sau mốc được phép
  When gửi cập nhật
  Then không áp thay đổi, giữ đề nghị/lý do đúng scope
```

<a id="ac-078"></a>
### AC-078 — Sửa đơn theo field và mốc / boundary

**Story:** [US-026](user-stories/US-026.md). **FR:** [FR-016](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-016). **UC:** [UC-015](use-cases/UC-015.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-078 — mô phỏng
  Given hai tab sửa hoặc đơn đang bàn giao khi bản cũ được gửi
  When lưu
  Then không overwrite; tải/tra bản và mốc hiện hành để xét lại
```

<a id="ac-079"></a>
### AC-079 — Soạn hàng theo đúng SKU / positive

**Story:** [US-027](user-stories/US-027.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-016](use-cases/UC-016.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-079 — mô phỏng
  Given SIM-ORDER cần đen-M1 và người soạn được giao đúng phạm vi
  When đối chiếu rồi ghi kết quả soạn
  Then ghi đúng SKU/lượng/mốc có nguồn, chưa coi là bàn giao hoặc COD về
```

<a id="ac-080"></a>
### AC-080 — Soạn hàng theo đúng SKU / negative

**Story:** [US-027](user-stories/US-027.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-016](use-cases/UC-016.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-080 — mô phỏng
  Given Warehouse yêu cầu toàn bộ hồ sơ/tiền hoặc tự thay M bằng L
  When gửi đọc/cập nhật
  Then không lộ field dư hay đổi SKU khi chưa consent/quyền
```

<a id="ac-081"></a>
### AC-081 — Soạn hàng theo đúng SKU / boundary

**Story:** [US-027](user-stories/US-027.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-016](use-cases/UC-016.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-081 — mô phỏng
  Given phát hiện thiếu hàng hoặc nguồn/mốc chưa rõ
  When soạn
  Then giữ lệch/người xử lý và chưa báo giao/xuất xong
```

<a id="ac-082"></a>
### AC-082 — Bàn giao và ghi xuất một lần / positive

**Story:** [US-028](user-stories/US-028.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-016](use-cases/UC-016.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-082 — mô phỏng
  Given SIM-HANDOFF có Q1/R1, hàng thực bàn giao và đủ điều kiện
  When xác nhận rồi nhận lại cùng kết quả
  Then chỉ một lần xuất/kết thúc giữ, Q0/R0 có nguồn và mốc; không coi giao là COD về
```

<a id="ac-083"></a>
### AC-083 — Bàn giao và ghi xuất một lần / negative

**Story:** [US-028](user-stories/US-028.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-016](use-cases/UC-016.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-083 — mô phỏng
  Given người không được giao việc hoặc yêu cầu sửa ledger trực tiếp
  When gửi bàn giao/cập nhật tồn
  Then chặn phần sai, không sửa StockMovement lịch sử
```

<a id="ac-084"></a>
### AC-084 — Bàn giao và ghi xuất một lần / boundary

**Story:** [US-028](user-stories/US-028.md). **FR:** [FR-014](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-014), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-016](use-cases/UC-016.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-084 — mô phỏng
  Given hủy đồng thời hoặc response bàn giao mất trong khi hàng có thể đã ra shop
  When tra ý định gốc
  Then không áp tác động trái nhau/giao lại/nhả phần có thể đã xuất, giữ việc xác minh
```

<a id="ac-085"></a>
### AC-085 — Xét hủy và theo dõi chặn giao / positive

**Story:** [US-029](user-stories/US-029.md). **FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-017](use-cases/UC-017.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-085 — mô phỏng
  Given SIM-CANCEL chắc trước giao, Q1/R1 và đủ policy/authority
  When xác nhận hủy hợp lệ một lần
  Then kết quả có nguồn, nhả R thành0 mà Q vẫn1; quota xét đúng policy, không tự hoàn
```

<a id="ac-086"></a>
### AC-086 — Xét hủy và theo dõi chặn giao / negative

**Story:** [US-029](user-stories/US-029.md). **FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-017](use-cases/UC-017.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-086 — mô phỏng
  Given người có quyền request nhưng chưa có quyền quyết định
  When gửi lệnh hủy/nhả
  Then không nâng request thành approve hoặc áp tác động nhạy cảm
```

<a id="ac-087"></a>
### AC-087 — Xét hủy và theo dõi chặn giao / boundary

**Story:** [US-029](user-stories/US-029.md). **FR:** [FR-015](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-015), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-017](use-cases/UC-017.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-087 — mô phỏng
  Given nguồn carrier chỉ ACK chặn hoặc không chặn được
  When xét kết quả
  Then giữ chờ hoặc thất bại theo nguồn, không ép Cancelled/nhả hàng đã xuất; hậu mãi hợp lệ xử lý riêng
```

<a id="ac-088"></a>
### AC-088 — Kiểm nhận và xét điều kiện trả / positive

**Story:** [US-030](user-stories/US-030.md). **FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023). **UC:** [UC-018](use-cases/UC-018.md), [UC-020](use-cases/UC-020.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-088 — mô phỏng
  Given SIM-RETURN thực nhận2 món, một đạt một lỗi và có nguồn
  When kho kiểm từng phần, Manager xét theo policy đủ
  Then giữ tình trạng/quyết định từng phần; hàng lỗi có thể đủ xét hoàn nhưng chưa sẵn bán
```

<a id="ac-089"></a>
### AC-089 — Kiểm nhận và xét điều kiện trả / negative

**Story:** [US-030](user-stories/US-030.md). **FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023). **UC:** [UC-018](use-cases/UC-018.md), [UC-020](use-cases/UC-020.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-089 — mô phỏng
  Given Warehouse tự kết luận hoàn tiền hoặc Manager thiếu policy thời hạn/phí
  When gửi quyết định
  Then không tạo authority/hoàn thành công, giữ chờ phần cần nguồn
```

<a id="ac-090"></a>
### AC-090 — Kiểm nhận và xét điều kiện trả / boundary

**Story:** [US-030](user-stories/US-030.md). **FR:** [FR-020](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-020), [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023). **UC:** [UC-018](use-cases/UC-018.md), [UC-020](use-cases/UC-020.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-090 — mô phỏng
  Given carrier báo quay về nhưng chưa nhận thực hoặc hàng đã ở H đang kiểm lại
  When xét kiểm nhận
  Then không nhận khống/tăng Q hai lần; nhận vật lý và H→Q phải theo loại tác động có nguồn
```

<a id="ac-091"></a>
### AC-091 — Duyệt đề nghị hoàn mô phỏng / positive

**Story:** [US-031](user-stories/US-031.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-091 — mô phỏng
  Given SIM-PAY capture450k, đã hoàn100k, pending150k và authority/policy đủ
  When xét đề nghị mới
  Then chỉ còn tối đa200k để xét; lưu quyết định/lý do, chưa báo tiền đã hoàn
```

<a id="ac-092"></a>
### AC-092 — Duyệt đề nghị hoàn mô phỏng / negative

**Story:** [US-031](user-stories/US-031.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-092 — mô phỏng
  Given Sales/Customer hoặc Admin chỉ technical gửi approve
  When kiểm capability và người thật
  Then từ chối quyền sai, không dùng account khác cùng người để giả reviewer
```

<a id="ac-093"></a>
### AC-093 — Duyệt đề nghị hoàn mô phỏng / boundary

**Story:** [US-031](user-stories/US-031.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-093 — mô phỏng
  Given hai đề nghị tranh cùng phần200k hoặc tiền gốc chưa rõ
  When xét
  Then kiểm nghĩa vụ hiện hành theo policy; nhận thực hiện còn phải kiểm trần nhất quán, unknown không gán0
```

<a id="ac-094"></a>
### AC-094 — Thực hiện và tra hoàn mô phỏng / positive

**Story:** [US-032](user-stories/US-032.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-094 — mô phỏng
  Given SIM-REFUND có quyết định hợp lệ và trần đủ tại nhận thực hiện
  When mock xác nhận đúng intent/amount/event rồi gửi lại event
  Then ghi một kết quả hoàn có nguồn, không cộng hàng hoặc hoàn hai lần
```

<a id="ac-095"></a>
### AC-095 — Thực hiện và tra hoàn mô phỏng / negative

**Story:** [US-032](user-stories/US-032.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-095 — mô phỏng
  Given quyết định/quyền không còn hợp lệ hoặc yêu cầu vượt phần còn được hoàn
  When khởi tạo thực hiện
  Then chặn trước tác động trái điều kiện và giữ lý do/việc cần xét lại
```

<a id="ac-096"></a>
### AC-096 — Thực hiện và tra hoàn mô phỏng / boundary

**Story:** [US-032](user-stories/US-032.md). **FR:** [FR-022](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-022). **UC:** [UC-019](use-cases/UC-019.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-096 — mô phỏng
  Given nguồn mock thành công nhưng ACK/ghi nội bộ bất định
  When người xử lý tra lại
  Then tra cùng ý định, giữ nghĩa vụ pending và phục hồi đối chiếu theo thiết kế, không gửi hoàn mới
```

<a id="ac-097"></a>
### AC-097 — Nhận kho và phân loại hàng / positive

**Story:** [US-033](user-stories/US-033.md). **FR:** [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-020](use-cases/UC-020.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-097 — mô phỏng
  Given SIM-RECEIPT đầu Q/R/H0,I10, nhận9 gồm8 đạt1 lỗi
  When xác nhận đúng phần/quyền
  Then Q/A8,H1,I1; thiếu/lỗi có nguồn và việc còn, journal đúng một lần
```

<a id="ac-098"></a>
### AC-098 — Nhận kho và phân loại hàng / negative

**Story:** [US-033](user-stories/US-033.md). **FR:** [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-020](use-cases/UC-020.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-098 — mô phỏng
  Given mã chưa định danh hoặc kho gửi dự kiến10 dù thực9
  When xác nhận
  Then không gán SKU gần giống/nhận khống, phần chưa rõ cách ly hoặc chờ xét
```

<a id="ac-099"></a>
### AC-099 — Nhận kho và phân loại hàng / boundary

**Story:** [US-033](user-stories/US-033.md). **FR:** [FR-023](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-023), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-020](use-cases/UC-020.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-099 — mô phỏng
  Given gửi lại lần nhận9 rồi có đợt mới1 đạt
  When đối chiếu tham chiếu/lần giao
  Then retry không cộng lại; đợt mới thành Q/A9,H1,I0, claim lỗi còn riêng
```

<a id="ac-100"></a>
### AC-100 — Kiểm kê và đề nghị điều chỉnh / positive

**Story:** [US-034](user-stories/US-034.md). **FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **UC:** [UC-021](use-cases/UC-021.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-100 — mô phỏng
  Given SIM-COUNT có số đếm theo SKU/mốc và bằng chứng khác sổ
  When lưu kết quả/đề nghị
  Then giữ số kiểm gốc, nguồn/lý do/phần chênh và chờ xét; chưa sửa StockBalance
```

<a id="ac-101"></a>
### AC-101 — Kiểm kê và đề nghị điều chỉnh / negative

**Story:** [US-034](user-stories/US-034.md). **FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **UC:** [UC-021](use-cases/UC-021.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-101 — mô phỏng
  Given Warehouse chỉ có quyền đếm/request
  When gửi approve hoặc sửa/xóa StockMovement
  Then server chặn, không biến đề nghị thành adjustment đã áp
```

<a id="ac-102"></a>
### AC-102 — Kiểm kê và đề nghị điều chỉnh / boundary

**Story:** [US-034](user-stories/US-034.md). **FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **UC:** [UC-021](use-cases/UC-021.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-102 — mô phỏng
  Given có một lần xuất sau mốc đếm trước lúc xét
  When đối chiếu
  Then giữ mốc/chuyển động để xét lại, không điều chỉnh ép khớp số đếm cũ hoặc giải phóng R sai
```

<a id="ac-103"></a>
### AC-103 — Duyệt và áp điều chỉnh có căn cứ / positive

**Story:** [US-035](user-stories/US-035.md). **FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **UC:** [UC-021](use-cases/UC-021.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-103 — mô phỏng
  Given SIM-ADJ có nguồn lệch, quyết định và authority/reviewer phù hợp
  When người đúng capability áp rồi nhận lại cùng operation
  Then chỉ một journal/effect, giữ trước/sau/lý do và nguồn kiểm
```

<a id="ac-104"></a>
### AC-104 — Duyệt và áp điều chỉnh có căn cứ / negative

**Story:** [US-035](user-stories/US-035.md). **FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **UC:** [UC-021](use-cases/UC-021.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-104 — mô phỏng
  Given người đếm hoặc owner hai account chưa đủ separation-of-duties
  When yêu cầu duyệt/áp
  Then không coi hai account là hai người hoặc tự cấp quyền để thông luồng
```

<a id="ac-105"></a>
### AC-105 — Duyệt và áp điều chỉnh có căn cứ / boundary

**Story:** [US-035](user-stories/US-035.md). **FR:** [FR-024](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-024), [FR-025](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-025). **UC:** [UC-021](use-cases/UC-021.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-105 — mô phỏng
  Given bản/mốc lượng đã đổi hoặc ghi điều chỉnh bất định
  When tra trước áp tiếp
  Then không chỉnh lần hai cho số khớp mong muốn, giữ operation và phần cần đối chiếu
```

<a id="ac-106"></a>
### AC-106 — Quản lý khuyến mãi và quota core / positive

**Story:** [US-036](user-stories/US-036.md). **FR:** [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-022](use-cases/UC-022.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-106 — mô phỏng
  Given SIM-PROMO400k có rule15% cap50k đủ nguồn và quyền
  When lưu/công bố rồi preview
  Then giảm50k cho350k trước phí khác nếu có, chưa dùng lượt và đơn cũ giữ snapshot
```

<a id="ac-107"></a>
### AC-107 — Quản lý khuyến mãi và quota core / negative

**Story:** [US-036](user-stories/US-036.md). **FR:** [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-022](use-cases/UC-022.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-107 — mô phỏng
  Given Admin chỉ technical hoặc cấu hình chưa đủ rule/authority
  When yêu cầu activate/khôi phục usage
  Then không công bố hoặc reset lượt để bỏ qua điều kiện
```

<a id="ac-108"></a>
### AC-108 — Quản lý khuyến mãi và quota core / boundary

**Story:** [US-036](user-stories/US-036.md). **FR:** [FR-019](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-019), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018). **UC:** [UC-022](use-cases/UC-022.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-108 — mô phỏng
  Given quota còn một, có cam kết đồng thời và chương trình đang bị sửa/ngừng
  When xét theo bản/nguồn
  Then không vượt/reset usage hoặc đổi giá đơn đã chốt, khôi phục chỉ theo kết quả/policy một lần
```

<a id="ac-109"></a>
### AC-109 — Ghi thu quầy và đối soát COD / positive

**Story:** [US-037](user-stories/US-037.md). **FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-023](use-cases/UC-023.md), [UC-026](use-cases/UC-026.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-109 — mô phỏng
  Given SIM-COD D1 giao, D3 gross350k/phí25k/net325k và nguồn đủ
  When người được cấp đối soát
  Then giữ các mốc/khoản riêng, net325k không cộng gross+net thành675k hoặc giao thành đã thu
```

<a id="ac-110"></a>
### AC-110 — Ghi thu quầy và đối soát COD / negative

**Story:** [US-037](user-stories/US-037.md). **FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-023](use-cases/UC-023.md), [UC-026](use-cases/UC-026.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-110 — mô phỏng
  Given nhân viên có quyền ghi cash nhưng chưa có authority COD/reconcile
  When gửi đối soát hoặc sửa MoneyEvent
  Then từ chối phần ngoài quyền, giữ lịch sử gốc
```

<a id="ac-111"></a>
### AC-111 — Ghi thu quầy và đối soát COD / boundary

**Story:** [US-037](user-stories/US-037.md). **FR:** [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-026](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-026), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-023](use-cases/UC-023.md), [UC-026](use-cases/UC-026.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-111 — mô phỏng
  Given settlement lặp hoặc hai khoản thật khác ID cùng số tiền
  When đối chiếu
  Then lặp không thêm tiền; hai khoản thật không tự gộp; thiếu nguồn giữ pending thay0
```

<a id="ac-112"></a>
### AC-112 — Bán tại quầy bằng nguồn chung / positive

**Story:** [US-038](user-stories/US-038.md). **FR:** [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-026](use-cases/UC-026.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-112 — mô phỏng
  Given SIM-POS đơn250k, khách đưa mock300k/trả50k và SKU/quyền đủ
  When chốt và giao quầy có nguồn
  Then áp250k, một đơn/snapshot và một effect xuất/giữ; không cộng nhận/trả thành350k
```

<a id="ac-113"></a>
### AC-113 — Bán tại quầy bằng nguồn chung / negative

**Story:** [US-038](user-stories/US-038.md). **FR:** [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-026](use-cases/UC-026.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-113 — mô phỏng
  Given nhân viên bịa customer ID né quota hoặc giữ sổ tồn POS riêng
  When gửi chốt
  Then không tạo cam kết trái policy/nguồn, không mặc định quầy thắng online
```

<a id="ac-114"></a>
### AC-114 — Bán tại quầy bằng nguồn chung / boundary

**Story:** [US-038](user-stories/US-038.md). **FR:** [FR-011](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-011), [FR-012](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-012), [FR-006](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-006), [FR-010](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-010), [FR-017](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-017), [FR-018](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-018), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-026](use-cases/UC-026.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-114 — mô phỏng
  Given online tranh SKU cuối hoặc response thu/giao bị mất
  When tra ý định gốc trước làm tiếp
  Then không hai cam kết thắng hoặc thu/giao/nhả thêm khi kết quả chưa rõ
```

<a id="ac-115"></a>
### AC-115 — Xem báo cáo và tra dòng nguồn / positive

**Story:** [US-039](user-stories/US-039.md). **FR:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-024](use-cases/UC-024.md), [UC-023](use-cases/UC-023.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-115 — mô phỏng
  Given SIM-REPORT một đơn hai dòng hàng, một khoản thu350k và nguồn đủ
  When tổng hợp theo grain/filter/kỳ rồi mở nguồn
  Then tiền vẫn350k, có nguồn/coverage/as-of đúng quyền và mốc thực/ghi phân biệt
```

<a id="ac-116"></a>
### AC-116 — Xem báo cáo và tra dòng nguồn / negative

**Story:** [US-039](user-stories/US-039.md). **FR:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-024](use-cases/UC-024.md), [UC-023](use-cases/UC-023.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-116 — mô phỏng
  Given Sales chưa được cấp dữ liệu toàn shop hoặc quyền export
  When đọc scope khác/yêu cầu file
  Then không lộ dữ liệu/file ngoài quyền, quyền đọc không tự quyền tải
```

<a id="ac-117"></a>
### AC-117 — Xem báo cáo và tra dòng nguồn / boundary

**Story:** [US-039](user-stories/US-039.md). **FR:** [FR-027](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-027), [FR-028](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-028). **UC:** [UC-024](use-cases/UC-024.md), [UC-023](use-cases/UC-023.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-117 — mô phỏng
  Given query lỗi, nguồn thiếu hoặc sự kiện tiền về muộn sau kỳ
  When đọc báo cáo
  Then missing/pending khác0, giữ as-of/kỳ/bản có nguồn thay sửa lịch sử hoặc báo chốt cuối giả
```

<a id="ac-118"></a>
### AC-118 — Quản trị nhân viên và tập quyền / positive

**Story:** [US-040](user-stories/US-040.md). **FR:** [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030). **UC:** [UC-025](use-cases/UC-025.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-118 — mô phỏng
  Given SIM-E05 dùng Order Ops thuộc Sales và người quản có capability đúng phạm vi
  When cấp/thu đúng nhiệm vụ có nguồn
  Then chỉ grant đã được phép, giữ audit/actor history, không thêm role/headcount
```

<a id="ac-119"></a>
### AC-119 — Quản trị nhân viên và tập quyền / negative

**Story:** [US-040](user-stories/US-040.md). **FR:** [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030). **UC:** [UC-025](use-cases/UC-025.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-119 — mô phỏng
  Given client tự gán role hoặc Admin chỉ technical gọi approve refund/adjustment
  When server kiểm capability/business authority
  Then không tự có quyền kinh doanh từ Admin hoặc nâng quyền qua UI grant
```

<a id="ac-120"></a>
### AC-120 — Quản trị nhân viên và tập quyền / boundary

**Story:** [US-040](user-stories/US-040.md). **FR:** [FR-030](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#fr-030). **UC:** [UC-025](use-cases/UC-025.md). **Trạng thái:** Draft/Proposed, Not Run.

```gherkin
Scenario: AC-120 — mô phỏng
  Given quyền bị thu giữa phiên hoặc cùng owner dùng hai account làm reviewer
  When thực hiện action nhạy cảm tiếp
  Then server kiểm quyền/người hiện hành, không bypass hoặc giả reviewer độc lập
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
| [UC-012](use-cases/UC-012.md) | [US-015](user-stories/US-015.md) | [AC-043](#ac-043), [AC-044](#ac-044), [AC-045](#ac-045) |
| [UC-013](use-cases/UC-013.md) | [US-016](user-stories/US-016.md) | [AC-046](#ac-046), [AC-047](#ac-047), [AC-048](#ac-048) |
| [UC-014](use-cases/UC-014.md) | [US-021](user-stories/US-021.md) | [AC-061](#ac-061), [AC-062](#ac-062), [AC-063](#ac-063) |
| [UC-015](use-cases/UC-015.md) | [US-023](user-stories/US-023.md), [US-024](user-stories/US-024.md), [US-025](user-stories/US-025.md), [US-026](user-stories/US-026.md) | [AC-067](#ac-067), [AC-068](#ac-068), [AC-069](#ac-069), [AC-070](#ac-070), [AC-071](#ac-071), [AC-072](#ac-072), [AC-073](#ac-073), [AC-074](#ac-074), [AC-075](#ac-075), [AC-076](#ac-076), [AC-077](#ac-077), [AC-078](#ac-078) |
| [UC-016](use-cases/UC-016.md) | [US-027](user-stories/US-027.md), [US-028](user-stories/US-028.md) | [AC-079](#ac-079), [AC-080](#ac-080), [AC-081](#ac-081), [AC-082](#ac-082), [AC-083](#ac-083), [AC-084](#ac-084) |
| [UC-017](use-cases/UC-017.md) | [US-017](user-stories/US-017.md), [US-029](user-stories/US-029.md) | [AC-049](#ac-049), [AC-050](#ac-050), [AC-051](#ac-051), [AC-085](#ac-085), [AC-086](#ac-086), [AC-087](#ac-087) |
| [UC-018](use-cases/UC-018.md) | [US-018](user-stories/US-018.md), [US-019](user-stories/US-019.md), [US-030](user-stories/US-030.md) | [AC-052](#ac-052), [AC-053](#ac-053), [AC-054](#ac-054), [AC-055](#ac-055), [AC-056](#ac-056), [AC-057](#ac-057), [AC-088](#ac-088), [AC-089](#ac-089), [AC-090](#ac-090) |
| [UC-019](use-cases/UC-019.md) | [US-019](user-stories/US-019.md), [US-031](user-stories/US-031.md), [US-032](user-stories/US-032.md) | [AC-055](#ac-055), [AC-056](#ac-056), [AC-057](#ac-057), [AC-091](#ac-091), [AC-092](#ac-092), [AC-093](#ac-093), [AC-094](#ac-094), [AC-095](#ac-095), [AC-096](#ac-096) |
| [UC-020](use-cases/UC-020.md) | [US-030](user-stories/US-030.md), [US-033](user-stories/US-033.md) | [AC-088](#ac-088), [AC-089](#ac-089), [AC-090](#ac-090), [AC-097](#ac-097), [AC-098](#ac-098), [AC-099](#ac-099) |
| [UC-021](use-cases/UC-021.md) | [US-034](user-stories/US-034.md), [US-035](user-stories/US-035.md) | [AC-100](#ac-100), [AC-101](#ac-101), [AC-102](#ac-102), [AC-103](#ac-103), [AC-104](#ac-104), [AC-105](#ac-105) |
| [UC-022](use-cases/UC-022.md) | [US-036](user-stories/US-036.md) | [AC-106](#ac-106), [AC-107](#ac-107), [AC-108](#ac-108) |
| [UC-023](use-cases/UC-023.md) | [US-037](user-stories/US-037.md), [US-039](user-stories/US-039.md) | [AC-109](#ac-109), [AC-110](#ac-110), [AC-111](#ac-111), [AC-115](#ac-115), [AC-116](#ac-116), [AC-117](#ac-117) |
| [UC-024](use-cases/UC-024.md) | [US-039](user-stories/US-039.md) | [AC-115](#ac-115), [AC-116](#ac-116), [AC-117](#ac-117) |
| [UC-025](use-cases/UC-025.md) | [US-040](user-stories/US-040.md) | [AC-118](#ac-118), [AC-119](#ac-119), [AC-120](#ac-120) |
| [UC-026](use-cases/UC-026.md) | [US-037](user-stories/US-037.md), [US-038](user-stories/US-038.md) | [AC-109](#ac-109), [AC-110](#ac-110), [AC-111](#ac-111), [AC-112](#ac-112), [AC-113](#ac-113), [AC-114](#ac-114) |
| [UC-027](use-cases/UC-027.md) | [US-020](user-stories/US-020.md), [US-022](user-stories/US-022.md) | [AC-058](#ac-058), [AC-059](#ac-059), [AC-060](#ac-060), [AC-064](#ac-064), [AC-065](#ac-065), [AC-066](#ac-066) |
