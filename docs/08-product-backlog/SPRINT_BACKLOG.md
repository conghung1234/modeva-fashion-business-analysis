# MODEVA — Sprint Backlog candidate1

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-080 |
| Phần / ngày | bước 04.06 / 2026-12-20 |
| Trạng thái | Candidate — not committed; mô phỏng phục vụ học tập |
| Sprint Goal đề xuất | Khung quyền, catalogue công bố và giỏ own-context có validation/error states. |
| Capacity / estimate / thời lượng | Not estimated / chưa ước lượng / chưa cam kết ngày hoặc duration |
| Execution / product tests | Not Started / Not Run |

[Product Backlog/DoR/DoD](PRODUCT_BACKLOG.md) là nguồn ưu tiên và điều kiện. Candidate dùng để chọn một lát cắt thiết kế/xây dựng sau khi đủ gate, không khởi chạy sprint hoặc code ở bước 04.06. Không coi7 stories là bằng chứng fit capacity. Cần nhóm ước lượng/đàm phán scope trước commitment.

## Stories đề xuất theo thứ tự phụ thuộc

| Thứ tự trong candidate | Story | Hard prerequisites | AC |
|---|---|---|---|
| 1 | [US-002](../04-requirements-specification/user-stories/US-002.md) — Đăng nhập đúng phạm vi | Identity bootstrap/enabler theo DoR | [AC-004](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-004), [AC-005](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-005), [AC-006](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-006) |
| 2 | [US-040](../04-requirements-specification/user-stories/US-040.md) — Quản trị nhân viên và tập quyền | [US-002](../04-requirements-specification/user-stories/US-002.md) | [AC-118](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-118), [AC-119](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-119), [AC-120](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-120) |
| 3 | [US-021](../04-requirements-specification/user-stories/US-021.md) — Quản lý catalogue thực bán | [US-002](../04-requirements-specification/user-stories/US-002.md), [US-040](../04-requirements-specification/user-stories/US-040.md) | [AC-061](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-061), [AC-062](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-062), [AC-063](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-063) |
| 4 | [US-005](../04-requirements-specification/user-stories/US-005.md) — Khám phá danh mục công khai | [US-021](../04-requirements-specification/user-stories/US-021.md) | [AC-013](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-013), [AC-014](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-014), [AC-015](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-015) |
| 5 | [US-006](../04-requirements-specification/user-stories/US-006.md) — Tìm kiếm và lọc sản phẩm | [US-005](../04-requirements-specification/user-stories/US-005.md) | [AC-016](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-016), [AC-017](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-017), [AC-018](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-018) |
| 6 | [US-007](../04-requirements-specification/user-stories/US-007.md) — Xem chi tiết và chọn đúng biến thể | [US-005](../04-requirements-specification/user-stories/US-005.md) | [AC-019](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-019), [AC-020](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-020), [AC-021](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-021) |
| 7 | [US-008](../04-requirements-specification/user-stories/US-008.md) — Quản lý giỏ theo SKU | [US-007](../04-requirements-specification/user-stories/US-007.md) | [AC-022](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-022), [AC-023](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-023), [AC-024](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-024) |

Chọn phạm vi này vì có thể thiết kế/kiểm một luồng quyền → catalogue công bố → tìm/chọn SKU → giỏ own-context. Checkout/payment/POS/hậu mãi ở lát cắt sau, không tạo nút đặt hàng thành công giả trong candidate này. Catalogue quản trị cần identity/grant nền; tài khoản bootstrap phải theo thiết kế, không phụ thuộc việc tự đăng ký Admin.

## Công việc Planned, chưa ước lượng

SB1-xx là nhãn công việc cục bộ sprint, không US/AC/TC mới. Mỗi task đều còn Planned; acceptance và phụ thuộc truy từ stories.

| Task | Phạm vi | Stories | Đầu ra dự kiến | Status |
|---|---|---|---|---|
| SB1-01 | Nền identity/session và scope theo role | [US-002](../04-requirements-specification/user-stories/US-002.md), [US-040](../04-requirements-specification/user-stories/US-040.md) | Contract auth/grant/deny hiện hành và bootstrap được kiểm soát; chưa tự chọn provider/thư viện ở backlog. | Planned / chưa estimate / Not Run |
| SB1-02 | Catalogue core có nguồn | [US-021](../04-requirements-specification/user-stories/US-021.md) | Mẫu/SKU thực bán/ảnh-bảng đo có quyền, field theo capability và audit; không set tồn trực tiếp. | Planned / chưa estimate / Not Run |
| SB1-03 | Trang danh mục và chi tiết | [US-005](../04-requirements-specification/user-stories/US-005.md), [US-007](../04-requirements-specification/user-stories/US-007.md) | Public đúng bản/field/SKU, availability mức public, rỗng/loading/error rõ. | Planned / chưa estimate / Not Run |
| SB1-04 | Tìm kiếm/lọc/sắp xếp/phân trang | [US-006](../04-requirements-specification/user-stories/US-006.md) | Điều kiện đúng tổ hợp và trạng thái lỗi không bị giả empty. | Planned / chưa estimate / Not Run |
| SB1-05 | Giỏ own-context | [US-008](../04-requirements-specification/user-stories/US-008.md) | Thêm/đổi/bỏ nháp đúng scope, không đơn/R/usage; validation/bản/unknown theo AC. | Planned / chưa estimate / Not Run |
| SB1-06 | Tích hợp và evidence selected AC | [US-002](../04-requirements-specification/user-stories/US-002.md), [US-040](../04-requirements-specification/user-stories/US-040.md), [US-021](../04-requirements-specification/user-stories/US-021.md), [US-005](../04-requirements-specification/user-stories/US-005.md), [US-006](../04-requirements-specification/user-stories/US-006.md), [US-007](../04-requirements-specification/user-stories/US-007.md), [US-008](../04-requirements-specification/user-stories/US-008.md) | UI/API/DB thực khi được phép code; thực thi các AC được chọn và ghi build/evidence, không Passed từ tài liệu. | Planned / chưa estimate / Not Run |
| SB1-07 | Handoff cấu hình/dữ liệu/demo | [US-002](../04-requirements-specification/user-stories/US-002.md), [US-040](../04-requirements-specification/user-stories/US-040.md), [US-021](../04-requirements-specification/user-stories/US-021.md), [US-005](../04-requirements-specification/user-stories/US-005.md), [US-006](../04-requirements-specification/user-stories/US-006.md), [US-007](../04-requirements-specification/user-stories/US-007.md), [US-008](../04-requirements-specification/user-stories/US-008.md) | Hướng chạy lại và fixture/asset hợp lệ, không secret/PII hoặc nút checkout thành công giả. | Planned / chưa estimate / Not Run |

## Điều kiện còn thiếu trước commitment

- Requirement Review Gate Phase8/design/API/data và cách kiểm chưa review/qua gate; không bắt đầu code từ file sprint này.
- Policy/capability/field scopes và Guest cart persistence/proof/merge còn điểm mở; phải chốt cho phạm vi hoặc ghi workaround đủ nguồn, không grant tạm.
- Chưa estimate/capacity/lịch/scope commitment;7 stories là lựa chọn Proposed, không bằng chứng fit.
- Cần bootstrap account/fixture SKU-stock/asset có quyền, mock/config/secret handling được thiết kế; chưa dữ liệu thật hoặc seed fullscope.

**Nếu capacity thiếu:** [US-006](../04-requirements-specification/user-stories/US-006.md) có thể chuyển sang candidate kế tiếp sau trao đổi scope; phần còn lại vẫn đóng hard dependencies. Must core chỉ bị đổi sprint, không mất yêu cầu trước release. Nếu vẫn không fit, chia lại lát cắt theo giá trị/permission/data và cập nhật phụ thuộc, không bỏ test hoặc bảo vệ dữ liệu.

**Theo dõi khi bắt đầu thật:** ghi sprint dates/capacity/estimates sau quyết định có nguồn; cập nhật task actual/blocker/commit/evidence và AC run theo build. Hiện không velocity/burndown/actual effort/Passed hoặc Done. Dùng DoD Product Backlog, không lấy việc có Markdown làm Done sản phẩm.
