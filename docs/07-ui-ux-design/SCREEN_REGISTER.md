# MODEVA — Screen Register web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-105 |
| Phần / trạng thái | bước 07.01 / Registered-Draft-Proposed / MÔ PHỎNG học tập |
| Phạm vi |44 Screen ID cho page/dialog/drawer/state page;27 UC/31 core FR đề xuất. 44 low/high design; chưa44 route ứng dụng |

[UX Foundation](UX_FOUNDATION.md) · [CSV phân bổ](screen-trace.csv) · [UX source](ux-model.json). Dùng Screen ID canonical `SCR-NNN`; số màn không bằng số chức năng, UC hoặc người dùng. Modal/drawer có ID khi là đích tương tác cần đặc tả; component size selector/alert/tabs không tự thêm Screen ID. Phần wishlist/media manager/NCC-PO/dashboard/export/full exchange/stacking đã hoãn chưa được ngầm mở.

## Phạm vi trace và trạng thái

Screen↔FR/UC là **phân bổ thiết kế Proposed**, không bằng chứng thực thi hoặc mỗi FR đã được kiểm. US/AC dưới mỗi screen chỉ candidate qua giao UC+FR nguồn, không khẳng định từng AC kiểm mọi screen hoặc ngược lại. BRL chỉ dẫn qua UC/Rn có FR giao đúng; không kéo mọi rule của UC vào để che15 nhánh RTM thiếu rule trực tiếp. RTM/Excel bước 07.05 có Screen IDs theo exact story/AC evidence, Proposed/Partial-UI; register giữ phân bổ tổng thể. bước 07.02…05 có44 Screen Specifications/low-high design, gồm3 staff views dùng chung; không validation nghiệp vụ hoặc product acceptance. Chưa API ID/TC hoặc implementation/result mới.

## Hợp đồng dùng chung

- Permission: mỗi action kiểm role/capability/object/field/mốc/version/policy ở server. Ô C là có điều kiện, thiếu thì deny/chờ; không đổi role client hoặc coi link/ẩn menu là guard. Roles của screen chỉ là actor có ít nhất một action; mỗi actor chỉ được nhóm action có grant của mình, không lấy hợp tất cả quyền trên màn. Admin technical không tự business approval; ORD là subset Sales Staff, không role thứ7.
- Data: DTO tối thiểu theo scope, đơn/giao/nguồn tiền/posting/việc chờ tách; snapshot cũ không bị profile/catalogue đổi. Queryfail/missing/unknown khác Empty/0.
- Responsive/accessibility: dùng [Design System](../../designs/design-system/DESIGN_SYSTEM.md); tiếng Việt/VNĐ, label/hint/error có liên kết, focus/keyboard/44px target theo thiết kế, reflow320px và bảng cuộn có tên. Đây là tiêu chí bàn giao, không full WCAG hoặc UX acceptance Passed.
- Loading/Empty/Error/Permission/Conflict/Pending đều được xét ở mức register. Trạng thái không áp dụng cho loại screen phải giải thích, không gắn Empty cho commit chưa rõ. Input an toàn được giữ khi hợp lý; credential không log/URL/export. Không toast thành công khi nguồn chưa đủ.
- Button labels là dự kiến. Action codes ở bảng là authority gate, không endpoint; nút tra kết quả chỉ đọc/đối soát intent gốc, không submit mutation mới. Next là điểm có thể điều hướng theo ngữ cảnh/quyền, không cascade tự động.

## Danh mục44 Screen


bước 07.02 có6 màn [khám phá/tài khoản](CUSTOMER_DISCOVERY.md), bước 07.03 có14 màn [mua hàng/đơn/shared](CUSTOMER_PURCHASE.md); bước 07.04 có10 màn [danh mục/kho/quyền](ADMIN_DATA.md); [bước 07.05](ADMIN_OPERATIONS.md) thêm14 màn và3 staff views, tổng44 low/high Designed-Draft. Designed-Draft là artifact thiết kế, không implementation hoặc product test Passed. Các US/AC candidates bước 07.01 dưới đây vẫn là phân bổ sơ bộ, xem spec cụ thể để đọc coverage/giới hạn.

| Screen / tên | Vùng / loại | UC / FR | Trạng thái |
|---|---|---|---|
| [SCR-001](SCREEN_REGISTER.md#scr-001) — Trang chủ | Cửa hàng công khai / page | UC-005; FR-002, FR-031 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-002](SCREEN_REGISTER.md#scr-002) — Danh sách và tìm sản phẩm | Cửa hàng công khai / page | UC-005, UC-006; FR-002 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-003](SCREEN_REGISTER.md#scr-003) — Chi tiết sản phẩm và SKU | Cửa hàng công khai / page | UC-007; FR-002, FR-003 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-004](SCREEN_REGISTER.md#scr-004) — Giỏ và báo giá core | Không gian khách / page | UC-008, UC-009; FR-008, FR-017, FR-018 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-005](SCREEN_REGISTER.md#scr-005) — Checkout và consent | Không gian khách / page | UC-010; FR-006, FR-009, FR-010, FR-012, FR-013, FR-017, FR-018 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-006](SCREEN_REGISTER.md#scr-006) — Thanh toán online MOCK | Không gian khách / page | UC-011; FR-013, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-007](SCREEN_REGISTER.md#scr-007) — Kết quả mua và tra ý định gốc | Không gian khách / page | UC-010, UC-011, UC-013; FR-006, FR-009, FR-013, FR-028, FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-008](SCREEN_REGISTER.md#scr-008) — Đăng ký Customer | Cửa hàng công khai / page | UC-001; FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-009](SCREEN_REGISTER.md#scr-009) — Đăng nhập đúng phạm vi | Cửa hàng công khai / page | UC-002; FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-010](SCREEN_REGISTER.md#scr-010) — Hồ sơ và địa chỉ hiện hành | Không gian khách / page | UC-004; FR-005, FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-011](SCREEN_REGISTER.md#scr-011) — Lịch sử đơn own | Không gian khách / page | UC-012; FR-014, FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-012](SCREEN_REGISTER.md#scr-012) — Chi tiết và timeline đơn | Không gian khách / page | UC-013; FR-006, FR-014, FR-028, FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-013](SCREEN_REGISTER.md#scr-013) — Gửi yêu cầu hủy | Không gian khách / dialog | UC-017; FR-010, FR-015, FR-018 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-014](SCREEN_REGISTER.md#scr-014) — Gửi yêu cầu trả core | Không gian khách / page | UC-018; FR-020 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-015](SCREEN_REGISTER.md#scr-015) — Hồ sơ trả và việc còn | Không gian khách / page | UC-018; FR-020 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-016](SCREEN_REGISTER.md#scr-016) — Gửi đề nghị hoàn | Không gian khách / dialog | UC-018, UC-019; FR-020, FR-022 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-017](SCREEN_REGISTER.md#scr-017) — Phản ánh giao nhận | Không gian khách / page | UC-027; FR-028, FR-032 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-018](SCREEN_REGISTER.md#scr-018) — Hàng đợi theo nhiệm vụ | Vận hành theo nhiệm vụ / page | UC-015, UC-016, UC-020; FR-004, FR-007, FR-014, FR-023, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-019](SCREEN_REGISTER.md#scr-019) — Tiếp nhận yêu cầu mua | Vận hành theo nhiệm vụ / page | UC-015; FR-004, FR-005, FR-006, FR-007, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-020](SCREEN_REGISTER.md#scr-020) — Chi tiết đơn vận hành | Vận hành theo nhiệm vụ / page | UC-015, UC-016, UC-017, UC-018; FR-004, FR-006, FR-007, FR-014, FR-015, FR-016, FR-020, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-021](SCREEN_REGISTER.md#scr-021) — Sửa đơn theo field và mốc | Vận hành theo nhiệm vụ / drawer | UC-015; FR-006, FR-016, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-022](SCREEN_REGISTER.md#scr-022) — Soạn và bàn giao | Vận hành theo nhiệm vụ / page | UC-016; FR-011, FR-014, FR-025, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-023](SCREEN_REGISTER.md#scr-023) — Bán tại quầy | Vận hành theo nhiệm vụ / page | UC-026; FR-003, FR-006, FR-010, FR-011, FR-012, FR-017, FR-018, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-024](SCREEN_REGISTER.md#scr-024) — Xét hủy và handoff | Vận hành theo nhiệm vụ / page | UC-017; FR-010, FR-015, FR-018 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-025](SCREEN_REGISTER.md#scr-025) — Tra tồn và lịch sử SKU | Vận hành theo nhiệm vụ / page | UC-007, UC-021, UC-026; FR-003, FR-024, FR-025 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-026](SCREEN_REGISTER.md#scr-026) — Danh sách phiếu nhận | Vận hành theo nhiệm vụ / page | UC-020; FR-023, FR-025, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-027](SCREEN_REGISTER.md#scr-027) — Kiểm nhận và nhập hàng | Vận hành theo nhiệm vụ / page | UC-020; FR-023, FR-025, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-028](SCREEN_REGISTER.md#scr-028) — Nhận kiểm hàng trả | Vận hành theo nhiệm vụ / page | UC-018, UC-020; FR-020, FR-023, FR-025, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-029](SCREEN_REGISTER.md#scr-029) — Kiểm kê theo mốc | Vận hành theo nhiệm vụ / page | UC-021; FR-024, FR-025, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-030](SCREEN_REGISTER.md#scr-030) — Hồ sơ điều chỉnh tồn | Vận hành theo nhiệm vụ / page | UC-021; FR-024, FR-025, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-031](SCREEN_REGISTER.md#scr-031) — Xét điều kiện trả | Vận hành theo nhiệm vụ / page | UC-018; FR-020 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-032](SCREEN_REGISTER.md#scr-032) — Xét duyệt đề nghị hoàn | Vận hành theo nhiệm vụ / page | UC-019; FR-022 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-033](SCREEN_REGISTER.md#scr-033) — Thực hiện và tra hoàn MOCK | Vận hành theo nhiệm vụ / page | UC-019; FR-022 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-034](SCREEN_REGISTER.md#scr-034) — Đối soát tiền và COD | Vận hành theo nhiệm vụ / page | UC-023; FR-012, FR-013, FR-022, FR-026, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-035](SCREEN_REGISTER.md#scr-035) — Thống kê và báo cáo core | Vận hành theo nhiệm vụ / page | UC-024; FR-027 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-036](SCREEN_REGISTER.md#scr-036) — Dòng nguồn của chỉ số | Vận hành theo nhiệm vụ / page | UC-024, UC-023; FR-012, FR-013, FR-022, FR-026, FR-027, FR-028 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-037](SCREEN_REGISTER.md#scr-037) — Chương trình và mã core | Vận hành theo nhiệm vụ / page | UC-022; FR-017, FR-018, FR-019 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-038](SCREEN_REGISTER.md#scr-038) — Catalogue và SKU | Vận hành theo nhiệm vụ / page | UC-014; FR-001, FR-031 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-039](SCREEN_REGISTER.md#scr-039) — Nhân viên và tài khoản | Quản trị kỹ thuật / page | UC-025; FR-030 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-040](SCREEN_REGISTER.md#scr-040) — Tập quyền và phiên bản grant | Quản trị kỹ thuật / page | UC-025; FR-030 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-041](SCREEN_REGISTER.md#scr-041) — Audit theo phạm vi | Quản trị kỹ thuật / page | UC-025; FR-030 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-042](SCREEN_REGISTER.md#scr-042) — Không đủ quyền hoặc phiên hết hiệu lực | Màn dùng chung / state_page | UC-002, UC-005; FR-002, FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-043](SCREEN_REGISTER.md#scr-043) — Chính sách, giới thiệu và liên hệ | Cửa hàng công khai / page | UC-005; FR-002, FR-031 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |
| [SCR-044](SCREEN_REGISTER.md#scr-044) — Thoát phiên hiện tại | Màn dùng chung / dialog | UC-003; FR-029 | Registered; wireframe Designed-Draft; mockup Designed-Draft; implementation Not Started; product test Not Run |

## Chi tiết phân bổ và nội dung cần thiết kế

<a id="scr-001"></a>
### SCR-001 — Trang chủ

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Trang chủ trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Điều hướng, nhóm sản phẩm công bố, chính sách/liên hệ |
| Validation | Chỉ nội dung công bố có nguồn; không bịa giá/tồn/ảnh |
| Button action / navigation | Khám phá sản phẩm; Xem chính sách. Có thể tới: [SCR-002](SCREEN_REGISTER.md#scr-002), [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-009](SCREEN_REGISTER.md#scr-009), [SCR-043](SCREEN_REGISTER.md#scr-043) theo quyền/ngữ cảnh |
| Permission theo action | Guest — catalogue.read_public:P; Customer — catalogue.read_public:P; Admin — catalogue.read_public:P; Store Manager — catalogue.read_public:P; Sales Staff — catalogue.read_public:P; Warehouse Staff — catalogue.read_public:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-008, BRL-009, BRL-010. [UC-005](../04-requirements-specification/use-cases/UC-005.md); FR-002, FR-031. US candidates: US-005, US-014; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-001.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-002"></a>
### SCR-002 — Danh sách và tìm sản phẩm

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Danh sách và tìm sản phẩm trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Từ khóa, filter danh mục/giá/size/màu, sort, kết quả/phân trang |
| Validation | Query lỗi khác rỗng; giữ filter/sort và không dùng A từ nguồn thiếu |
| Button action / navigation | Lọc; Xóa bộ lọc; Xem chi tiết. Có thể tới: [SCR-001](SCREEN_REGISTER.md#scr-001), [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-004](SCREEN_REGISTER.md#scr-004) theo quyền/ngữ cảnh |
| Permission theo action | Guest — catalogue.read_public:P; Customer — catalogue.read_public:P; Admin — catalogue.read_public:P; Store Manager — catalogue.read_public:P; Sales Staff — catalogue.read_public:P; Warehouse Staff — catalogue.read_public:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-008, BRL-010, BRL-011. [UC-005](../04-requirements-specification/use-cases/UC-005.md), [UC-006](../04-requirements-specification/use-cases/UC-006.md); FR-002. US candidates: US-005, US-006; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-002.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-003"></a>
### SCR-003 — Chi tiết sản phẩm và SKU

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Chi tiết sản phẩm và SKU trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Ảnh có quyền, guide theo mẫu, size/màu, lượng, availability công khai |
| Validation | Chỉ tổ hợp thực bán; hết khác chưa rõ; không raw Q/R/H/I |
| Button action / navigation | Chọn size/màu; Xem hướng dẫn size; Tới giỏ. Có thể tới: [SCR-002](SCREEN_REGISTER.md#scr-002), [SCR-004](SCREEN_REGISTER.md#scr-004), [SCR-043](SCREEN_REGISTER.md#scr-043) theo quyền/ngữ cảnh |
| Permission theo action | Guest — catalogue.read_public:P, stock.query_public:P; Customer — catalogue.read_public:P, stock.query_public:P; Admin — catalogue.read_public:P, stock.query_public:P; Store Manager — catalogue.read_public:P, stock.query_public:P; Sales Staff — catalogue.read_public:P, stock.query_public:P; Warehouse Staff — catalogue.read_public:P, stock.query_public:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-008, BRL-011, BRL-012, BRL-038. [UC-007](../04-requirements-specification/use-cases/UC-007.md); FR-002, FR-003. US candidates: US-007; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-003.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-004"></a>
### SCR-004 — Giỏ và báo giá core

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Giỏ và báo giá core trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Dòng SKU/lượng đích, mã core, breakdown dự kiến, nhắc chưa giữ |
| Validation | Retry không cộng lượng; mã không hợp lệ có lý do; query giá lỗi không làm mất giỏ đã lưu |
| Button action / navigation | Cập nhật lượng; Bỏ dòng; Xem lại tổng; Tới checkout. Có thể tới: [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-005](SCREEN_REGISTER.md#scr-005) theo quyền/ngữ cảnh |
| Permission theo action | Guest — cart.edit_own:O, price.preview:C; Customer — cart.edit_own:O, price.preview:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-007, BRL-010, BRL-013, BRL-014, BRL-015. [UC-008](../04-requirements-specification/use-cases/UC-008.md), [UC-009](../04-requirements-specification/use-cases/UC-009.md); FR-008, FR-017, FR-018. US candidates: US-008, US-009; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Giỏ không có dòng hàng sau khi đọc giỏ own thành công; query lỗi không xóa giỏ đã lưu. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-004.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-005"></a>
### SCR-005 — Checkout và consent

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Checkout và consent trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Giao/nhận, địa chỉ hiện tại, phương thức tiền, tổng cuối/bản/consent |
| Validation | Thiếu proof/policy/fee/rounding thì chờ; kiểm lại toàn SKU/quota/giá; giá đổi xin consent mới |
| Button action / navigation | Xem lại tổng; Xác nhận đặt hàng. Có thể tới: [SCR-004](SCREEN_REGISTER.md#scr-004), [SCR-006](SCREEN_REGISTER.md#scr-006), [SCR-007](SCREEN_REGISTER.md#scr-007), [SCR-009](SCREEN_REGISTER.md#scr-009) theo quyền/ngữ cảnh |
| Permission theo action | Guest — checkout.submit:C, order.create:C; Customer — checkout.submit:O, order.create:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-007, BRL-016, BRL-017. [UC-010](../04-requirements-specification/use-cases/UC-010.md); FR-006, FR-009, FR-010, FR-012, FR-013, FR-017, FR-018. US candidates: US-010, US-011, US-012; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-005.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-006"></a>
### SCR-006 — Thanh toán online MOCK

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Thanh toán online MOCK trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Nghĩa vụ/amount có nguồn, tham chiếu intent, nhãn MOCK, kết quả riêng nguồn/ghi nhận |
| Validation | Không nhận success client làm đã thu; persist intent trước dispatch server; nguồn/unknown tra cũ |
| Button action / navigation | Thực hiện thanh toán mô phỏng; Tra kết quả. Có thể tới: [SCR-007](SCREEN_REGISTER.md#scr-007), [SCR-012](SCREEN_REGISTER.md#scr-012) theo quyền/ngữ cảnh |
| Permission theo action | Guest — payment.start_online_mock:C; Customer — payment.start_online_mock:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-017, BRL-018, BRL-019. [UC-011](../04-requirements-specification/use-cases/UC-011.md); FR-013, FR-028. US candidates: US-013; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Chưa rõ kết quả thanh toán. Tra ý định gốc, chưa thanh toán lại hoặc tự hủy đơn. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-006.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-007"></a>
### SCR-007 — Kết quả mua và tra ý định gốc

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Kết quả mua và tra ý định gốc trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Tham chiếu own intent, đơn nếu đã biết ID, trạng thái biết/chưa rõ và bước tiếp |
| Validation | Tra không submit mutation mới; chưa có orderId vẫn tra cùng intent đủ proof; unknown không Empty |
| Button action / navigation | Tra kết quả; Xem đơn nếu đã xác minh; Về cửa hàng. Có thể tới: [SCR-001](SCREEN_REGISTER.md#scr-001), [SCR-009](SCREEN_REGISTER.md#scr-009), [SCR-012](SCREEN_REGISTER.md#scr-012) theo quyền/ngữ cảnh |
| Permission theo action | Guest — checkout.submit:C, order.read_scope:C; Customer — checkout.submit:O, order.read_scope:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-007, BRL-016, BRL-017, BRL-018, BRL-019, BRL-021. [UC-010](../04-requirements-specification/use-cases/UC-010.md), [UC-011](../04-requirements-specification/use-cases/UC-011.md), [UC-013](../04-requirements-specification/use-cases/UC-013.md); FR-006, FR-009, FR-013, FR-028, FR-029. US candidates: US-010, US-011, US-012, US-013, US-016; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Không dùng Empty để thay lookup chưa rõ: giữ Pending khi chưa có kết quả/Order ID được xác minh. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-007.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-008"></a>
### SCR-008 — Đăng ký Customer

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Đăng ký Customer trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest |
| Thành phần / dữ liệu | Dữ liệu danh tính cần thiết theo policy, nhãn demo, kết quả chứng minh/phiên riêng |
| Validation | Chưa chọn provider/OTP/TTL; không cấp role staff, không auto-merge đơn/hồ sơ theo contact |
| Button action / navigation | Gửi đăng ký theo policy; Chuyển đăng nhập. Có thể tới: [SCR-009](SCREEN_REGISTER.md#scr-009), [SCR-010](SCREEN_REGISTER.md#scr-010), [SCR-042](SCREEN_REGISTER.md#scr-042) theo quyền/ngữ cảnh |
| Permission theo action | Guest — auth.start:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-001, BRL-002, BRL-003. [UC-001](../04-requirements-specification/use-cases/UC-001.md); FR-029. US candidates: US-001; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-008.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-009"></a>
### SCR-009 — Đăng nhập đúng phạm vi

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Đăng nhập đúng phạm vi trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Trường xác thực theo thư viện/policy được chọn, safe return target, phản hồi an toàn |
| Validation | Không lấy role client; không log credential/chặn password manager; kiểm phiên/quyền đích server |
| Button action / navigation | Đăng nhập; Về cửa hàng. Có thể tới: [SCR-001](SCREEN_REGISTER.md#scr-001), [SCR-010](SCREEN_REGISTER.md#scr-010), [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-039](SCREEN_REGISTER.md#scr-039), [SCR-042](SCREEN_REGISTER.md#scr-042) theo quyền/ngữ cảnh |
| Permission theo action | Guest — auth.start:P; Customer — auth.start:P; Admin — auth.start:P; Store Manager — auth.start:P; Sales Staff — auth.start:P; Warehouse Staff — auth.start:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-005. [UC-002](../04-requirements-specification/use-cases/UC-002.md); FR-029. US candidates: US-002; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-009.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-010"></a>
### SCR-010 — Hồ sơ và địa chỉ hiện hành

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Hồ sơ và địa chỉ hiện hành trong phạm vi được cấp; chưa triển khai màn hình. Actor: Customer |
| Thành phần / dữ liệu | Thông tin own profile, danh sách/biên tập địa chỉ, trạng thái danh tính |
| Validation | Sửa field có quyền/bản; không ghi đè snapshot đơn cũ hoặc tự link theo số dùng chung |
| Button action / navigation | Lưu hồ sơ; Lưu địa chỉ; Xem đơn. Có thể tới: [SCR-011](SCREEN_REGISTER.md#scr-011), [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-044](SCREEN_REGISTER.md#scr-044) theo quyền/ngữ cảnh |
| Permission theo action | Customer — profile.read_scope:O, profile.update_current:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-002, BRL-007. [UC-004](../04-requirements-specification/use-cases/UC-004.md); FR-005, FR-029. US candidates: US-004; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-010.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-011"></a>
### SCR-011 — Lịch sử đơn own

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Lịch sử đơn own trong phạm vi được cấp; chưa triển khai màn hình. Actor: Customer |
| Thành phần / dữ liệu | Filter trạng thái/kỳ, danh sách đơn own, nguồn/mốc và phân trang |
| Validation | Đúng chủ đã xác minh, không đọc đơn khác bằng đổi ID |
| Button action / navigation | Lọc đơn; Mở chi tiết. Có thể tới: [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-001](SCREEN_REGISTER.md#scr-001) theo quyền/ngữ cảnh |
| Permission theo action | Customer — order.read_scope:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-002, BRL-004, BRL-020. [UC-012](../04-requirements-specification/use-cases/UC-012.md); FR-014, FR-029. US candidates: US-015; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-011.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-012"></a>
### SCR-012 — Chi tiết và timeline đơn

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Chi tiết và timeline đơn trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Snapshot hàng/giá/địa chỉ, timeline đơn/giao/tiền/việc tách biệt |
| Validation | Guest proof/policy đủ; mốc thực khác mốc ghi; tranh lệch giữ cả nguồn |
| Button action / navigation | Yêu cầu hủy; Gửi yêu cầu trả; Phản ánh giao nhận. Có thể tới: [SCR-006](SCREEN_REGISTER.md#scr-006), [SCR-013](SCREEN_REGISTER.md#scr-013), [SCR-014](SCREEN_REGISTER.md#scr-014), [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-016](SCREEN_REGISTER.md#scr-016), [SCR-017](SCREEN_REGISTER.md#scr-017), [SCR-043](SCREEN_REGISTER.md#scr-043) theo quyền/ngữ cảnh |
| Permission theo action | Guest — order.read_scope:C; Customer — order.read_scope:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-020, BRL-021. [UC-013](../04-requirements-specification/use-cases/UC-013.md); FR-006, FR-014, FR-028, FR-029. US candidates: US-016; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-012.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-013"></a>
### SCR-013 — Gửi yêu cầu hủy

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Gửi yêu cầu hủy trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Đơn/dòng cần hủy, lý do, bản hiện hành và tác động dự kiến |
| Validation | Chỉ request; sau handoff chưa tự Cancelled/nhả/refund; giữ ý định gốc khi unknown |
| Button action / navigation | Gửi yêu cầu hủy; Quay lại. Có thể tới: [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-007](SCREEN_REGISTER.md#scr-007) theo quyền/ngữ cảnh |
| Permission theo action | Guest — cancel.request:C; Customer — cancel.request:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-015, BRL-024, BRL-025. [UC-017](../04-requirements-specification/use-cases/UC-017.md); FR-010, FR-015, FR-018. US candidates: US-017, US-029; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-013.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-014"></a>
### SCR-014 — Gửi yêu cầu trả core

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Gửi yêu cầu trả core trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer |
| Thành phần / dữ liệu | Dòng/SKU/lượng đã nhận, lý do, bằng chứng và lựa chọn cần hỗ trợ |
| Validation | Không vượt phần còn xét; window/policy còn mở không tự chốt7/30 ngày; đổi đầy đủ hoãn |
| Button action / navigation | Gửi yêu cầu; Ghi lựa chọn; Xem hồ sơ. Có thể tới: [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-043](SCREEN_REGISTER.md#scr-043) theo quyền/ngữ cảnh |
| Permission theo action | Guest — return.request:C, exchange.record_choice:C; Customer — return.request:O, exchange.record_choice:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-026. [UC-018](../04-requirements-specification/use-cases/UC-018.md); FR-020. US candidates: US-018, US-030; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-014.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-015"></a>
### SCR-015 — Hồ sơ trả và việc còn

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Hồ sơ trả và việc còn trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Sales Staff, Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | Yêu cầu, nhận/kiểm, eligibility/quyết định, tiền/việc còn theo DTO scope |
| Validation | Own/assigned và field scope; kho không từ quyền đọc mà duyệt/chạy hoàn; reject giữ lịch sử |
| Button action / navigation | Xem nguồn theo quyền; Bổ sung yêu cầu; Đề nghị hoàn khi đủ quyền. Có thể tới: [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-016](SCREEN_REGISTER.md#scr-016), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-028](SCREEN_REGISTER.md#scr-028), [SCR-031](SCREEN_REGISTER.md#scr-031) theo quyền/ngữ cảnh |
| Permission theo action | Guest — return.read_scope:C; Customer — return.read_scope:O; Sales Staff — return.read_scope:W; Warehouse Staff — return.read_scope:W; Store Manager — return.read_scope:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-026. [UC-018](../04-requirements-specification/use-cases/UC-018.md); FR-020. US candidates: US-018, US-030; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-015.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-016"></a>
### SCR-016 — Gửi đề nghị hoàn

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Gửi đề nghị hoàn trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Sales Staff, Store Manager |
| Thành phần / dữ liệu | Case/đơn, phần/amount đề nghị, lý do và tham chiếu nguồn |
| Validation | Request khác approve/execute; amount/phí phân bổ chưa đủ thì chờ, không tự tính từ số món |
| Button action / navigation | Gửi đề nghị hoàn; Quay hồ sơ. Có thể tới: [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-032](SCREEN_REGISTER.md#scr-032) theo quyền/ngữ cảnh |
| Permission theo action | Guest — refund.request:C; Customer — refund.request:O; Sales Staff — refund.request:W; Store Manager — refund.request:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-026, BRL-028, BRL-029, BRL-030. [UC-018](../04-requirements-specification/use-cases/UC-018.md), [UC-019](../04-requirements-specification/use-cases/UC-019.md); FR-020, FR-022. US candidates: US-018, US-019, US-030, US-031, US-032; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-016.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-017"></a>
### SCR-017 — Phản ánh giao nhận

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Phản ánh giao nhận trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Sales Staff, Store Manager |
| Thành phần / dữ liệu | Claim chưa nhận/tranh lệch, đơn, bằng chứng, người phụ trách và việc chờ |
| Validation | Chỉ đúng scope; claim khác kết luận; không tự đổi Delivered hoặc hoàn tiền |
| Button action / navigation | Gửi phản ánh; Xem việc kiểm. Có thể tới: [SCR-012](SCREEN_REGISTER.md#scr-012), [SCR-020](SCREEN_REGISTER.md#scr-020) theo quyền/ngữ cảnh |
| Permission theo action | Guest — dispute.request:C; Customer — dispute.request:O; Sales Staff — dispute.request:W, dispute.investigate:W, dispute.conclude:C; Store Manager — dispute.request:W, dispute.investigate:C, dispute.conclude:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-021, BRL-037. [UC-027](../04-requirements-specification/use-cases/UC-027.md); FR-028, FR-032. US candidates: US-020, US-022; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-017.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-018"></a>
### SCR-018 — Hàng đợi theo nhiệm vụ

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Hàng đợi theo nhiệm vụ trong phạm vi được cấp; chưa triển khai màn hình. Actor: Sales Staff, Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | Việc/đơn/chứng từ assigned, bộ lọc, người nhận việc và lý do chờ |
| Validation | Tách vai trò/field; không coi người tạo là người xử lý; chỉ đọc theo nhiệm vụ |
| Button action / navigation | Mở việc; Tiếp nhận request; Mở nhận kho. Có thể tới: [SCR-019](SCREEN_REGISTER.md#scr-019), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-022](SCREEN_REGISTER.md#scr-022), [SCR-024](SCREEN_REGISTER.md#scr-024), [SCR-026](SCREEN_REGISTER.md#scr-026), [SCR-028](SCREEN_REGISTER.md#scr-028), [SCR-030](SCREEN_REGISTER.md#scr-030), [SCR-031](SCREEN_REGISTER.md#scr-031), [SCR-032](SCREEN_REGISTER.md#scr-032), [SCR-034](SCREEN_REGISTER.md#scr-034), [SCR-035](SCREEN_REGISTER.md#scr-035) theo quyền/ngữ cảnh |
| Permission theo action | Sales Staff — work.read_handoff:W, request.intake:W, order.read_scope:W; Warehouse Staff — work.read_handoff:W, order.read_scope:W, purchase.read_receipts:W; Store Manager — work.read_handoff:W, request.intake:W, order.read_scope:W, purchase.read_receipts:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-012, BRL-017, BRL-020, BRL-021, BRL-022, BRL-023, BRL-039. [UC-015](../04-requirements-specification/use-cases/UC-015.md), [UC-016](../04-requirements-specification/use-cases/UC-016.md), [UC-020](../04-requirements-specification/use-cases/UC-020.md); FR-004, FR-007, FR-014, FR-023, FR-028. US candidates: US-023, US-024, US-025, US-027, US-028, US-030, US-033; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-018.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-019"></a>
### SCR-019 — Tiếp nhận yêu cầu mua

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Tiếp nhận yêu cầu mua trong phạm vi được cấp; chưa triển khai màn hình. Actor: Sales Staff, Store Manager |
| Thành phần / dữ liệu | Kênh, nhu cầu/SKU, contact có căn cứ, phần thiếu, người phụ trách |
| Validation | Không mỗi tin nhắn một request; không auto-merge người; request khác đơn; FR-004 cần refinement đúng nguồn trước code |
| Button action / navigation | Lưu yêu cầu; Bàn giao việc; Mở đơn liên kết. Có thể tới: [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-025](SCREEN_REGISTER.md#scr-025) theo quyền/ngữ cảnh |
| Permission theo action | Sales Staff — request.intake:W, request.update_assigned:W, profile.confirm_link:W; Store Manager — request.intake:W, request.update_assigned:C, profile.confirm_link:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-007, BRL-020, BRL-022, BRL-039. [UC-015](../04-requirements-specification/use-cases/UC-015.md); FR-004, FR-005, FR-006, FR-007, FR-028. US candidates: US-023, US-024, US-025; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-019.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-020"></a>
### SCR-020 — Chi tiết đơn vận hành

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Chi tiết đơn vận hành trong phạm vi được cấp; chưa triển khai màn hình. Actor: Sales Staff, Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | Bản đơn/snapshot, assignment, việc chờ, mốc/nguồn; action theo capability |
| Validation | Kho chỉ field soạn/handoff cần thiết; T01/T02 không giữ/thu lại; không patch state tùy ý |
| Button action / navigation | Xác nhận theo quyền; Mở sửa; Soạn; Xét hủy; Xem hậu mãi. Có thể tới: [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-021](SCREEN_REGISTER.md#scr-021), [SCR-022](SCREEN_REGISTER.md#scr-022), [SCR-024](SCREEN_REGISTER.md#scr-024), [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-017](SCREEN_REGISTER.md#scr-017) theo quyền/ngữ cảnh |
| Permission theo action | Sales Staff — order.read_scope:W, work.read_handoff:W, order.confirm_process:W; Warehouse Staff — order.read_scope:W, work.read_handoff:W; Store Manager — order.read_scope:W, work.read_handoff:W, order.confirm_process:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-007, BRL-020, BRL-021, BRL-022, BRL-023, BRL-025, BRL-026, BRL-039. [UC-015](../04-requirements-specification/use-cases/UC-015.md), [UC-016](../04-requirements-specification/use-cases/UC-016.md), [UC-017](../04-requirements-specification/use-cases/UC-017.md), [UC-018](../04-requirements-specification/use-cases/UC-018.md); FR-004, FR-006, FR-007, FR-014, FR-015, FR-016, FR-020, FR-028. US candidates: US-017, US-018, US-023, US-024, US-025, US-026, US-027, US-028, US-029, US-030; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-020.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-021"></a>
### SCR-021 — Sửa đơn theo field và mốc

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Sửa đơn theo field và mốc trong phạm vi được cấp; chưa triển khai màn hình. Actor: Sales Staff, Store Manager |
| Thành phần / dữ liệu | Field cho phép, trước/sau, lý do, consent và preview chênh lệch |
| Validation | Kiểm bản/handoff/cancel/giá/kho; không sửa lịch sử đã chốt hoặc tự nhả/giữ mù |
| Button action / navigation | Xem tác động; Lưu thay đổi đủ điều kiện; Hủy nháp. Có thể tới: [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-025](SCREEN_REGISTER.md#scr-025) theo quyền/ngữ cảnh |
| Permission theo action | Sales Staff — order.change_fields:W; Store Manager — order.change_fields:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-007, BRL-039. [UC-015](../04-requirements-specification/use-cases/UC-015.md); FR-006, FR-016, FR-028. US candidates: US-024, US-025, US-026; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-021.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-022"></a>
### SCR-022 — Soạn và bàn giao

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Soạn và bàn giao trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Sales Staff, Store Manager |
| Thành phần / dữ liệu | Bản đơn/kiện, SKU/lượng, bằng chứng bàn giao, kết quả xuất |
| Validation | Soạn/label/ACK không là hàng đã ra shop; issue Q/R một lần và loại trừ hủy; unknown không giao lại |
| Button action / navigation | Ghi soạn; Xem lại nguồn; Xác nhận bàn giao theo quyền. Có thể tới: [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-024](SCREEN_REGISTER.md#scr-024) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — fulfillment.pack:W, fulfillment.handoff:W, order.read_scope:W; Sales Staff — fulfillment.pack:W, fulfillment.handoff:W, order.read_scope:W; Store Manager — fulfillment.pack:C, fulfillment.handoff:C, order.read_scope:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-021, BRL-023, BRL-024. [UC-016](../04-requirements-specification/use-cases/UC-016.md); FR-011, FR-014, FR-025, FR-028. US candidates: US-027, US-028; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-022.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-023"></a>
### SCR-023 — Bán tại quầy

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Bán tại quầy trong phạm vi được cấp; chưa triển khai màn hình. Actor: Sales Staff, Store Manager |
| Thành phần / dữ liệu | Tra SKU, giỏ quầy, giá/tổng, tiền mặt mock/tiền trả lại, giao trực tiếp |
| Validation | Chung nguồn SKU/quota; không ép account/ưu tiên quầy/offline; thu/giao có nguồn riêng, T12 conditional |
| Button action / navigation | Báo giá; Chốt đơn; Ghi thu mock; Ghi giao đúng action. Có thể tới: [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-034](SCREEN_REGISTER.md#scr-034) theo quyền/ngữ cảnh |
| Permission theo action | Sales Staff — order.create:W, cash.record_mock:W, fulfillment.handoff:W, stock.read_operational:W, price.preview:W; Store Manager — order.create:C, cash.record_mock:C, fulfillment.handoff:C, stock.read_operational:W, price.preview:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-015, BRL-016, BRL-034. [UC-026](../04-requirements-specification/use-cases/UC-026.md); FR-003, FR-006, FR-010, FR-011, FR-012, FR-017, FR-018, FR-028. US candidates: US-037, US-038; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-023.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-024"></a>
### SCR-024 — Xét hủy và handoff

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Xét hủy và handoff trong phạm vi được cấp; chưa triển khai màn hình. Actor: Sales Staff, Store Manager |
| Thành phần / dữ liệu | Yêu cầu, source handoff/stop, bản, authority và nghĩa vụ tiền |
| Validation | C đủ authority; chắc chưa ra shop mới nhả R/Q giữ; unknown hoặc đã xuất chuyển việc khác |
| Button action / navigation | Ghi quyết định; Tra nguồn; Chuyển hậu mãi. Có thể tới: [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-022](SCREEN_REGISTER.md#scr-022), [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-034](SCREEN_REGISTER.md#scr-034) theo quyền/ngữ cảnh |
| Permission theo action | Sales Staff — cancel.assess_decide:C, cancel.request:W; Store Manager — cancel.assess_decide:C, cancel.request:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-015, BRL-024, BRL-025. [UC-017](../04-requirements-specification/use-cases/UC-017.md); FR-010, FR-015, FR-018. US candidates: US-017, US-029; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-024.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-025"></a>
### SCR-025 — Tra tồn và lịch sử SKU

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Tra tồn và lịch sử SKU trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Sales Staff, Store Manager |
| Thành phần / dữ liệu | Q/R/A/H/I theo scope/mốc, SKU, nguồn/journal và before-after |
| Validation | Q gồm R/A=Q−R; H/I ngoàiQ; nguồn thiếu không gán0; Sales chỉ scope cần thiết; không direct set |
| Button action / navigation | Lọc SKU; Xem sổ nguồn; Mở chứng từ đúng quyền. Có thể tới: [SCR-026](SCREEN_REGISTER.md#scr-026), [SCR-027](SCREEN_REGISTER.md#scr-027), [SCR-029](SCREEN_REGISTER.md#scr-029), [SCR-030](SCREEN_REGISTER.md#scr-030), [SCR-020](SCREEN_REGISTER.md#scr-020) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — stock.read_operational:W; Sales Staff — stock.read_operational:W; Store Manager — stock.read_operational:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-008, BRL-012, BRL-016, BRL-029, BRL-031, BRL-032. [UC-007](../04-requirements-specification/use-cases/UC-007.md), [UC-021](../04-requirements-specification/use-cases/UC-021.md), [UC-026](../04-requirements-specification/use-cases/UC-026.md); FR-003, FR-024, FR-025. US candidates: US-007, US-034, US-035; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-025.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-026"></a>
### SCR-026 — Danh sách phiếu nhận

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Danh sách phiếu nhận trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | Nguồn/lần nhận, state chứng từ, ngày ghi/ngày thực có nguồn, phần lệch |
| Validation | Receipt core dùng nguồn chứng từ, không module NCC/PO đầy đủ; readfail khác Empty |
| Button action / navigation | Mở phiếu; Tạo phiếu nhận từ nguồn. Có thể tới: [SCR-027](SCREEN_REGISTER.md#scr-027), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-018](SCREEN_REGISTER.md#scr-018) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — purchase.read_receipts:W; Store Manager — purchase.read_receipts:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-012, BRL-017, BRL-021, BRL-031. [UC-020](../04-requirements-specification/use-cases/UC-020.md); FR-023, FR-025, FR-028. US candidates: US-030, US-033; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-026.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-027"></a>
### SCR-027 — Kiểm nhận và nhập hàng

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Kiểm nhận và nhập hàng trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | sourceReceiptKey, SKU, thực nhận/đạt/lỗi/chờ/thiếu/thừa, đối ứng I |
| Validation | Không copy expected thành actual; mỗi lần nhận/effect không lặp; I giảm đúng nguồn, C đủ quyền mới vào bán |
| Button action / navigation | Lưu số kiểm; Xem preview; Áp phần đủ điều kiện; Tra lần nhận. Có thể tới: [SCR-026](SCREEN_REGISTER.md#scr-026), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-028](SCREEN_REGISTER.md#scr-028) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — receipt.record_count:W, receipt.accept_qualified:C, event.record_fact:W; Store Manager — receipt.record_count:C, receipt.accept_qualified:C, event.record_fact:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-012, BRL-017, BRL-021, BRL-031. [UC-020](../04-requirements-specification/use-cases/UC-020.md); FR-023, FR-025, FR-028. US candidates: US-030, US-033; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Lần nhận có thể đã ghi. Tra đúng chứng từ/nguồn và operation trước khi áp lại. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-027.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-028"></a>
### SCR-028 — Nhận kiểm hàng trả

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Nhận kiểm hàng trả trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | Case/phần hàng, thực nhận, H, phần kiểm đạt, nguồn/effect liên kết |
| Validation | Nhận vàoH và H→Q sau kiểm là effect riêng; không nhả reservation đã xuất; kho không tự approve refund |
| Button action / navigation | Ghi thực nhận; Ghi kiểm; Xác nhận phần đủ bán theo quyền. Có thể tới: [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-031](SCREEN_REGISTER.md#scr-031) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — return.inspect_goods:W, receipt.record_count:W, receipt.accept_qualified:C; Store Manager — return.inspect_goods:C, receipt.record_count:C, receipt.accept_qualified:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-012, BRL-017, BRL-021, BRL-026, BRL-031. [UC-018](../04-requirements-specification/use-cases/UC-018.md), [UC-020](../04-requirements-specification/use-cases/UC-020.md); FR-020, FR-023, FR-025, FR-028. US candidates: US-018, US-030, US-033; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-028.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-029"></a>
### SCR-029 — Kiểm kê theo mốc

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Kiểm kê theo mốc trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | SKU/phạm vi/loại lượng/mốc, số kiểm, movement giữa mốc, bằng chứng |
| Validation | Không so số t0 với balance t1; không sửa tổng để khớp; request khác apply |
| Button action / navigation | Lưu số kiểm; Lập đề nghị điều chỉnh. Có thể tới: [SCR-030](SCREEN_REGISTER.md#scr-030), [SCR-025](SCREEN_REGISTER.md#scr-025) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — inventory.record_count:W, inventory.adjust_request:W; Store Manager — inventory.record_count:C, inventory.adjust_request:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-029, BRL-031, BRL-032. [UC-021](../04-requirements-specification/use-cases/UC-021.md); FR-024, FR-025, FR-028. US candidates: US-034, US-035; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-029.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-030"></a>
### SCR-030 — Hồ sơ điều chỉnh tồn

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Hồ sơ điều chỉnh tồn trong phạm vi được cấp; chưa triển khai màn hình. Actor: Warehouse Staff, Store Manager |
| Thành phần / dữ liệu | Đề nghị/nguồn/delta, quyết định đủ quyền, reviewer và previewQ+d≥R |
| Validation | Warehouse không có approve; apply chỉ sau approval/reviewer/policy đủ; thiếu độc lập giữ chờ, không dùng2 account cùng người |
| Button action / navigation | Gửi đề nghị; Duyệt theo quyền; Áp theo quyền; Tra operation. Có thể tới: [SCR-029](SCREEN_REGISTER.md#scr-029), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-018](SCREEN_REGISTER.md#scr-018) theo quyền/ngữ cảnh |
| Permission theo action | Warehouse Staff — inventory.adjust_request:W, inventory.adjust_apply:C; Store Manager — inventory.adjust_request:W, inventory.adjust_approve:C, inventory.adjust_apply:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-029, BRL-031, BRL-032. [UC-021](../04-requirements-specification/use-cases/UC-021.md); FR-024, FR-025, FR-028. US candidates: US-034, US-035; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-030.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-031"></a>
### SCR-031 — Xét điều kiện trả

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Xét điều kiện trả trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager |
| Thành phần / dữ liệu | Case/đơn/snapshot, phần đã nhận/đã xét, policy/window, quyết định và lý do |
| Validation | Không lấy policy mới hồi tố; thiếu window/phí/authority thì chờ; accepted chưa refund/restock; full exchange hoãn |
| Button action / navigation | Ghi quyết định; Yêu cầu bổ sung; Ghi lựa chọn; Mở đề nghị hoàn. Có thể tới: [SCR-015](SCREEN_REGISTER.md#scr-015), [SCR-016](SCREEN_REGISTER.md#scr-016), [SCR-032](SCREEN_REGISTER.md#scr-032) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — return.assess_eligibility:C, return.read_scope:W, exchange.record_choice:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-026. [UC-018](../04-requirements-specification/use-cases/UC-018.md); FR-020. US candidates: US-018, US-030; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-031.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-032"></a>
### SCR-032 — Xét duyệt đề nghị hoàn

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Xét duyệt đề nghị hoàn trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager |
| Thành phần / dữ liệu | Capture có nguồn, proposal/bản/phân bổ, C−Rf−P, reviewer độc lập và lý do |
| Validation | Authority/reviewer/policy đủ; COD chưa thu khác nguồn chưa rõ; approve không execute; Admin technical không mặc nhiên duyệt |
| Button action / navigation | Ghi quyết định; Xem nguồn; Mở thực hiện nếu được phép. Có thể tới: [SCR-033](SCREEN_REGISTER.md#scr-033), [SCR-034](SCREEN_REGISTER.md#scr-034), [SCR-015](SCREEN_REGISTER.md#scr-015) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — refund.approve:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-028, BRL-029, BRL-030. [UC-019](../04-requirements-specification/use-cases/UC-019.md); FR-022. US candidates: US-019, US-031, US-032; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-032.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-033"></a>
### SCR-033 — Thực hiện và tra hoàn MOCK

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Thực hiện và tra hoàn MOCK trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager |
| Thành phần / dữ liệu | Approval/intent, amount, nguồn/ghi nhận/budget, kết quả rõ hoặc chờ |
| Validation | Tái kiểm trần/quyền/reviewer; P trước dispatch ngoài transaction; source confirmed/posting unknown vẫnP; không refund mới vì timeout |
| Button action / navigation | Nhận thực hiện mock; Tra ý định gốc; Xem nguồn. Có thể tới: [SCR-032](SCREEN_REGISTER.md#scr-032), [SCR-034](SCREEN_REGISTER.md#scr-034), [SCR-015](SCREEN_REGISTER.md#scr-015) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — refund.execute_mock:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-028, BRL-029, BRL-030. [UC-019](../04-requirements-specification/use-cases/UC-019.md); FR-022. US candidates: US-019, US-031, US-032; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Chưa rõ kết quả hoàn. Nghĩa vụ vẫn đang xử lý, chưa giải phóng P hoặc gửi hoàn mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-033.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-034"></a>
### SCR-034 — Đối soát tiền và COD

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Đối soát tiền và COD trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager, Sales Staff |
| Thành phần / dữ liệu | Nguồn event/economic effect, gross/fee/net, ngày sự kiện/ngày ghi, pending/tranh lệch |
| Validation | Delivered khác shop settled; không cộng gross+net/receipt+posting; cùng amount khác nguồn không gộp |
| Button action / navigation | Ghi evidence; Tra nguồn; Ghi đối soát đúng quyền. Có thể tới: [SCR-020](SCREEN_REGISTER.md#scr-020), [SCR-033](SCREEN_REGISTER.md#scr-033), [SCR-035](SCREEN_REGISTER.md#scr-035), [SCR-036](SCREEN_REGISTER.md#scr-036) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — cod.record_evidence:C, money.reconcile:C; Sales Staff — cod.record_evidence:C, money.reconcile:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-021, BRL-030, BRL-031, BRL-034. [UC-023](../04-requirements-specification/use-cases/UC-023.md); FR-012, FR-013, FR-022, FR-026, FR-028. US candidates: US-037, US-039; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-034.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-035"></a>
### SCR-035 — Thống kê và báo cáo core

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Thống kê và báo cáo core trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager, Sales Staff |
| Thành phần / dữ liệu | Metric/filter/kỳ/as-of/coverage, số đã biết/phần thiếu, liên kết dòng nguồn |
| Validation | Aggregate đúng grain; thiếu/queryfail khác0; không mặc định Delivered là doanh thu; dashboard/export vẫn hoãn |
| Button action / navigation | Chọn chỉ số/kỳ; Xem báo cáo; Mở dòng nguồn. Có thể tới: [SCR-036](SCREEN_REGISTER.md#scr-036), [SCR-034](SCREEN_REGISTER.md#scr-034) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — report.view_drilldown:W; Sales Staff — report.view_drilldown:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-035. [UC-024](../04-requirements-specification/use-cases/UC-024.md); FR-027. US candidates: US-039; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ hiển thị0/tập rỗng khi định nghĩa/kỳ/scope/coverage và query đủ để xác minh; missing/nguồn lỗi không là0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-035.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-036"></a>
### SCR-036 — Dòng nguồn của chỉ số

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Dòng nguồn của chỉ số trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager, Sales Staff |
| Thành phần / dữ liệu | Định nghĩa/scope lọc kế thừa, dòng/bằng chứng, dấu khoản/ghi nhận |
| Validation | Recheck field/scope khi drilldown; số không nhân do join; không tự mở quyền audit/PII hoặc export |
| Button action / navigation | Xem tham chiếu nguồn theo quyền; Quay tổng hợp. Có thể tới: [SCR-035](SCREEN_REGISTER.md#scr-035), [SCR-034](SCREEN_REGISTER.md#scr-034), [SCR-020](SCREEN_REGISTER.md#scr-020) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — report.view_drilldown:W, money.reconcile:C; Sales Staff — report.view_drilldown:C, money.reconcile:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-021, BRL-030, BRL-031, BRL-034, BRL-035. [UC-024](../04-requirements-specification/use-cases/UC-024.md), [UC-023](../04-requirements-specification/use-cases/UC-023.md); FR-012, FR-013, FR-022, FR-026, FR-027, FR-028. US candidates: US-037, US-039; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-036.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-037"></a>
### SCR-037 — Chương trình và mã core

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Chương trình và mã core trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager |
| Thành phần / dữ liệu | Minimum/cap/basis/hiệu lực/quota/đối tượng/compatibility một mã cấp đơn |
| Validation | Version policy bất biến; quota tại commit, restore theo guard; không full stacking hoặc đặt rounding/window tự ý |
| Button action / navigation | Lưu version; Xem preview; Bật/ngừng theo quyền; Xét restore. Có thể tới: [SCR-018](SCREEN_REGISTER.md#scr-018), [SCR-038](SCREEN_REGISTER.md#scr-038), [SCR-035](SCREEN_REGISTER.md#scr-035) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — promotion.configure:C, promotion.restore_assess:C, price.preview:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-014, BRL-015. [UC-022](../04-requirements-specification/use-cases/UC-022.md); FR-017, FR-018, FR-019. US candidates: US-036; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-037.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-038"></a>
### SCR-038 — Catalogue và SKU

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Catalogue và SKU trong phạm vi được cấp; chưa triển khai màn hình. Actor: Store Manager, Warehouse Staff |
| Thành phần / dữ liệu | Mẫu/SKU thực bán, size/màu/guide, giá, ảnh có credits, nội dung công bố |
| Validation | Kho đề xuất khác Manager publish conditional; identity unique theo policy chưa chốt; không xóa lịch sử hoặc full media manager |
| Button action / navigation | Đề xuất SKU; Lưu/công bố theo quyền; Ẩn theo quyền. Có thể tới: [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-025](SCREEN_REGISTER.md#scr-025), [SCR-037](SCREEN_REGISTER.md#scr-037), [SCR-043](SCREEN_REGISTER.md#scr-043) theo quyền/ngữ cảnh |
| Permission theo action | Store Manager — catalogue.propose_identity:W, catalogue.write_master:C, catalogue.archive:C, policy.edit_publication:C; Warehouse Staff — catalogue.propose_identity:W. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-009, BRL-011, BRL-038. [UC-014](../04-requirements-specification/use-cases/UC-014.md); FR-001, FR-031. US candidates: US-021; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-038.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-039"></a>
### SCR-039 — Nhân viên và tài khoản

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Nhân viên và tài khoản trong phạm vi được cấp; chưa triển khai màn hình. Actor: Admin, Store Manager |
| Thành phần / dữ liệu | Danh tính nhân viên, trạng thái, personKey có proof, tập quyền hiện hành |
| Validation | T scopeAdmin/C scopeManager; không thêm role/headcount hoặc auto business authority |
| Button action / navigation | Xem theo scope; Cập nhật danh tính; Mở tập quyền. Có thể tới: [SCR-040](SCREEN_REGISTER.md#scr-040), [SCR-041](SCREEN_REGISTER.md#scr-041), [SCR-044](SCREEN_REGISTER.md#scr-044) theo quyền/ngữ cảnh |
| Permission theo action | Admin — staff.manage_identity:T, account.inspect_scope:T; Store Manager — staff.manage_identity:C, account.inspect_scope:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-022, BRL-029. [UC-025](../04-requirements-specification/use-cases/UC-025.md); FR-030. US candidates: US-040; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-039.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-040"></a>
### SCR-040 — Tập quyền và phiên bản grant

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Tập quyền và phiên bản grant trong phạm vi được cấp; chưa triển khai màn hình. Actor: Admin, Store Manager |
| Thành phần / dữ liệu | Action/object/field/mốc/capability, trước/sau, lý do, authVersion/thu phiên |
| Validation | Guard server/fence; không role client tự cấp;2 account cùng người không independent reviewer; thiếu authority giữC deny |
| Button action / navigation | Xem preview; Lưu thay đổi đủ quyền; Xem audit. Có thể tới: [SCR-039](SCREEN_REGISTER.md#scr-039), [SCR-041](SCREEN_REGISTER.md#scr-041), [SCR-044](SCREEN_REGISTER.md#scr-044) theo quyền/ngữ cảnh |
| Permission theo action | Admin — role.manage_grant:T, account.inspect_scope:T; Store Manager — role.manage_grant:C, account.inspect_scope:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-022, BRL-029. [UC-025](../04-requirements-specification/use-cases/UC-025.md); FR-030. US candidates: US-040; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-040.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-041"></a>
### SCR-041 — Audit theo phạm vi

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Audit theo phạm vi trong phạm vi được cấp; chưa triển khai màn hình. Actor: Admin, Store Manager |
| Thành phần / dữ liệu | Filter action/subject/mốc, evidence tối thiểu và kết quả, không secret |
| Validation | Chỉ read field/purpose scope; history.direct_edit bị từ chối cho mọi role; không rawcredential/PII không cần |
| Button action / navigation | Lọc audit; Xem bằng chứng theo quyền. Có thể tới: [SCR-039](SCREEN_REGISTER.md#scr-039), [SCR-040](SCREEN_REGISTER.md#scr-040) theo quyền/ngữ cảnh |
| Permission theo action | Admin — audit.read_scope:T; Store Manager — audit.read_scope:C. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-022, BRL-029. [UC-025](../04-requirements-specification/use-cases/UC-025.md); FR-030. US candidates: US-040; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-041.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-042"></a>
### SCR-042 — Không đủ quyền hoặc phiên hết hiệu lực

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Không đủ quyền hoặc phiên hết hiệu lực trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Thông báo an toàn, đường xác thực lại/về public, input không nhạy cảm |
| Validation | Không lộ sự tồn tại đối tượng ngoài scope; return target safe; không đặt TTL tự chọn |
| Button action / navigation | Xác thực lại; Về cửa hàng. Có thể tới: [SCR-009](SCREEN_REGISTER.md#scr-009), [SCR-001](SCREEN_REGISTER.md#scr-001) theo quyền/ngữ cảnh |
| Permission theo action | Guest — auth.start:P, catalogue.read_public:P; Customer — auth.start:P, catalogue.read_public:P; Admin — auth.start:P, catalogue.read_public:P; Store Manager — auth.start:P, catalogue.read_public:P; Sales Staff — auth.start:P, catalogue.read_public:P; Warehouse Staff — auth.start:P, catalogue.read_public:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-004, BRL-005, BRL-008, BRL-010. [UC-002](../04-requirements-specification/use-cases/UC-002.md), [UC-005](../04-requirements-specification/use-cases/UC-005.md); FR-002, FR-029. US candidates: US-002, US-005; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-042.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-043"></a>
### SCR-043 — Chính sách, giới thiệu và liên hệ

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Chính sách, giới thiệu và liên hệ trong phạm vi được cấp; chưa triển khai màn hình. Actor: Guest, Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Nội dung công bố có version/nguồn, điều kiện chưa chốt ghi rõ, thông tin mô phỏng |
| Validation | Không hứa miễn phí/7-30ngày/carrier SLA hoặc số liên hệ doanh nghiệp thật bịa; không chat/ticket service chưa có |
| Button action / navigation | Đọc chính sách; Quay sản phẩm hoặc đơn. Có thể tới: [SCR-001](SCREEN_REGISTER.md#scr-001), [SCR-003](SCREEN_REGISTER.md#scr-003), [SCR-012](SCREEN_REGISTER.md#scr-012) theo quyền/ngữ cảnh |
| Permission theo action | Guest — catalogue.read_public:P; Customer — catalogue.read_public:P; Admin — catalogue.read_public:P; Store Manager — catalogue.read_public:P; Sales Staff — catalogue.read_public:P; Warehouse Staff — catalogue.read_public:P. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-008, BRL-009, BRL-010. [UC-005](../04-requirements-specification/use-cases/UC-005.md); FR-002, FR-031. US candidates: US-005, US-014; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-043.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

<a id="scr-044"></a>
### SCR-044 — Thoát phiên hiện tại

| Thuộc tính | Đặc tả register / Proposed |
|---|---|
| Mục đích / actor | Thoát phiên hiện tại trong phạm vi được cấp; chưa triển khai màn hình. Actor: Customer, Admin, Store Manager, Sales Staff, Warehouse Staff |
| Thành phần / dữ liệu | Phiên hiện tại/nhắc dữ liệu nháp an toàn, kết quả server |
| Validation | Logout thu hiệu lực server, không chỉ xóa UI; không tự xóa giỏ/đơn; unknown xác thực lại an toàn |
| Button action / navigation | Thoát phiên này; Quay lại. Có thể tới: [SCR-001](SCREEN_REGISTER.md#scr-001), [SCR-009](SCREEN_REGISTER.md#scr-009), [SCR-042](SCREEN_REGISTER.md#scr-042) theo quyền/ngữ cảnh |
| Permission theo action | Customer — auth.end_own_session:O; Admin — auth.end_own_session:O; Store Manager — auth.end_own_session:O; Sales Staff — auth.end_own_session:O; Warehouse Staff — auth.end_own_session:O. D không hiện action, C vẫn kiểm điều kiện từng lần |
| Rule / trace | BRL-006, BRL-007. [UC-003](../04-requirements-specification/use-cases/UC-003.md); FR-029. US candidates: US-003; không suy từng AC đã map/Passed |
| Loading / Empty | Đang đọc dữ liệu/căn cứ, chưa báo đã thực hiện. Empty: Chỉ dùng Empty sau khi đọc thành công xác minh tập rỗng; form chưa nhập là draft, không kết luận dữ liệu nghiệp vụ bằng0. |
| Error / Permission | Chưa đọc/ghi được kết quả đủ căn cứ; giữ input an toàn và tham chiếu gốc. Permission: Không đủ quyền/điều kiện cho action này; chỉ trả DTO có scope. |
| Conflict / Pending | Bản hoặc nội dung đã đổi. Xem lại trước khi xác nhận. Pending: Kết quả chưa rõ. Giữ tham chiếu để tra; không tạo tác động mới. |
| Chi tiết thiết kế | [Screen Specification](screens/SCR-044.md); low/high Designed-Draft, xem phạm vi actor/field/AC và evidence tại spec; staff views SCR-015/016/017 có bổ sung bước 07.05 trong cùng spec. API/TC Planned; App/UI–API–DB/UAT Not Run |

Không tự chốt identity/OTP/Guest proof/TTL/windows/phí/rounding/authority/reviewer/timezone/cut-off hoặc mốc trạng thái qua màn hình minh họa.24 OQ và NFR010/011 quantitative Blocked vẫn mở; API bước 06.05/06 chưa làm.

<!-- change-management-overlay -->

## Change addendum — CR-001 / Phase12

SCR-004/005 có delivery address picker cho account sau currentCart authorization; SCR-010 là upstream sổ địa chỉ đã có. Nút tải/selection explicit/manual fallback, không thêm Screen ID hoặc đổi brand/hero/footer. Kết quả runtime mới nằm trong QA Phase12.

Đặc tả/acceptance riêng: [CR-001](../12-change-management/CR-001.md); [impact và bằng chứng hiện hành](../12-change-management/IMPACT_AND_TRACE.md). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.
