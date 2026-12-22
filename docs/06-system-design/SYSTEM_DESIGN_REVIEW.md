# MODEVA — System Design Review core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-165 |
| Phần / trạng thái | bước 06.06 / Reviewed-Simulated; chờ review gate mới |

**Đủ gói thiết kế giao dịch core để review lại bước 08.01; chưa Ready for Development.** Không code ứng dụng, kết nối MongoDB, gọi HTTP API, chạy báo cáo DB/UAT/load/restore hoặc deploy. Dữ liệu/vai trò/policy đều mô phỏng, không merchant sign-off. [Decision pack](COMMERCE_DECISIONS.md) · [OpenAPI](api/openapi.yaml) · [Guide](TRANSACTION_API_GUIDE.md) · [Review source](system-design-review.json).

## Review15loại sơ đồ

Giữ source/editable/SVG/PNG hiện có, không vẽ lại chỉ để tăng số lượng. Review semantics theo các nhận xét dưới, kiểm source-view bằng các pipeline chuyên trách. Đây không là chứng nhận từ PlantUML/Mermaid engine hoặc kiểm thử ứng dụng. UML layout giữ đúng mẫu đã chốt.

| Loại | Source / hình đại diện | Kết luận trong core |
|---|---|---|
| System Context | [source](../../diagrams/architecture/core-context.mmd) · [SVG](../../diagrams/architecture/core-context.svg) · [PNG](../../diagrams/architecture/core-context.png) | Một MODEVA; actors/mock providers ngoài boundary; không dịch vụ thật. |
| System Architecture | [source](../../diagrams/architecture/system-architecture.mmd) · [SVG](../../diagrams/architecture/system-architecture.svg) · [PNG](../../diagrams/architecture/system-architecture.png) | Browser → Node server → use case → DAL/adapter; một Next.js app, không NestJS riêng. |
| Use Case | [source](../../diagrams/uml/use-cases.puml) · [SVG](../../diagrams/uml/use-cases.svg) · [PNG](../../diagrams/uml/use-cases.png) | Giữ27 UC chi tiết/31core FR; full goals Planned không thành API core. |
| Activity | [source](../../diagrams/uml/functions/activities/uc-001.json) · [SVG](../../diagrams/uml/functions/activities/uc-001.svg) · [PNG](../../diagrams/uml/functions/activities/uc-001.png) | 27 chức năng gồm thanh toán/thống kê/nhập hàng; đúng một final trong System. |
| Sequence | [source](../../diagrams/uml/functions/sequences/uc-001.puml) · [SVG](../../diagrams/uml/functions/sequences/uc-001.svg) · [PNG](../../diagrams/uml/functions/sequences/uc-001.png) | 27 function +10 chi tiết; một actor, hai Boundary, một Control, một Entity. |
| Class | [source](../../diagrams/uml/classes.puml) · [SVG](../../diagrams/uml/classes.svg) · [PNG](../../diagrams/uml/classes.png) | Logical domain classes, collection/embedded references; không runtime ORM. |
| ERD | [source](../../diagrams/erd/database-overview.mmd) · [SVG](../../diagrams/erd/database-overview.svg) · [PNG](../../diagrams/erd/database-overview.png) | 24collections/4detailviews; Mongo references không là SQL FK constraint. |
| DFD Level 0 | [source](../../diagrams/dfd/level0-external.mmd) · [SVG](../../diagrams/dfd/level0-external.svg) · [PNG](../../diagrams/dfd/level0-external.png) | External/store/internal projections cân bằng, không gán ý nghĩa physical DB transaction cho flow. |
| DFD Level 1 | [source](../../diagrams/dfd/level1-orders.mmd) · [SVG](../../diagrams/dfd/level1-orders.svg) · [PNG](../../diagrams/dfd/level1-orders.png) | Decompose order flow; source/quyền/transaction guards nằm contract, không chỉ mũi tên. |
| State Machine | [source](../../diagrams/uml/core-order-states.puml) · [SVG](../../diagrams/uml/core-order-states.svg) · [PNG](../../diagrams/uml/core-order-states.png) | Đúng8states/12edges; SIM-COM-04 chốt guard conditional, không coi Completed hết nghĩa vụ. |
| Component | [source](../../diagrams/architecture/components.mmd) · [SVG](../../diagrams/architecture/components.svg) · [PNG](../../diagrams/architecture/components.png) | Auth/scope/common guard trước use case, immutable ledger qua DAL; adapter server-only. |
| Deployment | [source](../../diagrams/architecture/deployment.mmd) · [SVG](../../diagrams/architecture/deployment.svg) · [PNG](../../diagrams/architecture/deployment.png) | Vercel/Atlas là dự kiến; Mongo replica set prerequisite, không URL/deployment thật. |
| Sitemap | [source](../../diagrams/navigation/ui-sitemap.mmd) · [SVG](../../diagrams/navigation/ui-sitemap.svg) · [PNG](../../diagrams/navigation/ui-sitemap.png) | 44Screen IDs/6roles; khu kỹ thuật tách nghiệp vụ; error/unknown/conflict không đẩy sang success. |
| Screen Flow | [source](../../diagrams/navigation/ui-screen-flow.mmd) · [SVG](../../diagrams/navigation/ui-screen-flow.svg) · [PNG](../../diagrams/navigation/ui-screen-flow.png) | 44Screen IDs/6roles; khu kỹ thuật tách nghiệp vụ; error/unknown/conflict không đẩy sang success. |
| Navigation Flow | [source](../../diagrams/navigation/ui-navigation-flow.mmd) · [SVG](../../diagrams/navigation/ui-navigation-flow.svg) · [PNG](../../diagrams/navigation/ui-navigation-flow.png) | 44Screen IDs/6roles; khu kỹ thuật tách nghiệp vụ; error/unknown/conflict không đẩy sang success. |

Mọi file và source trong15nhóm được liệt kê ở JSON (không chỉ hình đại diện). Activity có thêm draw.io;37Sequence giữ2Boundary/1Control/1Entity và một actor. Hai activity ví dụ lịch sử không thay mẫu. Sơ đồ mức khái quát không in mọi tham số policy: SIM-COM-1 là overlay guard có version cho handler khi code.

## Kiến trúc ↔ dữ liệu ↔ giao diện

| Mối nối | Kết luận / việc phải giữ khi code |
|---|---|
| API ↔ Mongo | 24collections/368fields giữ nguyên, operations.kind thêm purchase_request/promotion. Quote/snapshot/typedRef dùng fields có sẵn; money string DTO↔BSON integer; source receipt/posting/ledger tách, fence chống oversell/refund/handoff-cancel cần thực thi và test sau |
| Quyền ↔ DTO | Admin T không tự có businessC; Manager C có authority/scope; Sales assigned, Warehouse physical; mask server cho order/return/report/payment. UI role picker không là bằng chứng authz |
| UI ↔ API | 43Screen IDs có endpoint support, SCR-042 dùng error contract; bảng44IDs dưới là handoff, không tự lấp13coreScreen trace-gap paths hoặc nghiệm thu120AC |
| Đồng bộ field khi code | bước 07 snapshot có text cũ: password15…128, own profile/address không reason, staff reason có, version/If-Match/bindingVersion, Guest cookie/proof riêng, money string/unknown nullable và source/posting tách. Dùng hai API guide làm contract hiện hành; chưa đổi prototype/316ảnh bằng chứng lịch sử |
| Flow đặc biệt | Request quote và POS quote riêng tránh staff cần cart Customer; amendment quote gắn order/revision; POS cash chưa handoff; hủy/hoàn không nhập kho; Returned không đồng nghĩa đã trả tiền |
| Report ↔ nghiệp vụ | SIM-COM-10 chốt recognition tại Delivered có nguồn; bước 05 fixture là historical definition. Cohort/grain/asOf/coverage/masks phải khớp drilldown, không fake query database |
| NFR ↔ kiểm về sau | SIM-COM-12 đã đặt dataset/load/RPO/RTO/retention cụ thể cho demo. Chưa đo; backup quiesced và restore isolated phải được kiểm thật sau implementation |

## Handoff44Screen IDs

Danh sách là hỗ trợ endpoint ở mức Screen ID. API phụ assigned-customer052…055 chưa có allocation màn hình riêng; nối hành động thực theo request drawer/field scope khi code và kiểm lại AC, không nhận là UI evidence mới. Error state là dùng chung, không tạo endpoint giả.

| Screen | Tên | API support |
|---|---|---|
| SCR-001 | Trang chủ | API-008, API-009 |
| SCR-002 | Danh sách và tìm sản phẩm | API-008, API-009 |
| SCR-003 | Chi tiết sản phẩm và SKU | API-010, API-011 |
| SCR-004 | Giỏ và báo giá core | API-056, API-057, API-058, API-059, API-060 |
| SCR-005 | Checkout và consent | API-060, API-061 |
| SCR-006 | Thanh toán online MOCK | API-065, API-066, API-105 |
| SCR-007 | Kết quả mua và tra ý định gốc | API-061, API-062 |
| SCR-008 | Đăng ký Customer | API-001 |
| SCR-009 | Đăng nhập đúng phạm vi | API-002, API-004 |
| SCR-010 | Hồ sơ và địa chỉ hiện hành | API-005, API-006, API-007, API-047 |
| SCR-011 | Lịch sử đơn own | API-063 |
| SCR-012 | Chi tiết và timeline đơn | API-064, API-066 |
| SCR-013 | Gửi yêu cầu hủy | API-067 |
| SCR-014 | Gửi yêu cầu trả core | API-068, API-071 |
| SCR-015 | Hồ sơ trả và việc còn | API-069 |
| SCR-016 | Gửi đề nghị hoàn | API-062, API-070, API-088, API-112 |
| SCR-017 | Phản ánh giao nhận | API-072, API-073, API-103, API-104 |
| SCR-018 | Hàng đợi theo nhiệm vụ | API-074, API-078, API-106 |
| SCR-019 | Tiếp nhận yêu cầu mua | API-075, API-076, API-077, API-078, API-079, API-108 |
| SCR-020 | Chi tiết đơn vận hành | API-064, API-079, API-080, API-081, API-082, API-106, API-107 |
| SCR-021 | Sửa đơn theo field và mốc | API-083, API-109 |
| SCR-022 | Soạn và bàn giao | API-064, API-084, API-085, API-105, API-107 |
| SCR-023 | Bán tại quầy | API-062, API-085, API-099, API-110 |
| SCR-024 | Xét hủy và handoff | API-086 |
| SCR-025 | Tra tồn và lịch sử SKU | API-032, API-033, API-034 |
| SCR-026 | Danh sách phiếu nhận | API-035, API-036, API-037 |
| SCR-027 | Kiểm nhận và nhập hàng | API-037, API-041, API-042, API-043, API-047 |
| SCR-028 | Nhận kiểm hàng trả | API-035, API-036, API-038, API-042, API-043, API-069 |
| SCR-029 | Kiểm kê theo mốc | API-035, API-036, API-039, API-041, API-044, API-047 |
| SCR-030 | Hồ sơ điều chỉnh tồn | API-035, API-036, API-040, API-045, API-046, API-047 |
| SCR-031 | Xét điều kiện trả | API-069, API-071, API-087 |
| SCR-032 | Xét duyệt đề nghị hoàn | API-088, API-089, API-092, API-112 |
| SCR-033 | Thực hiện và tra hoàn MOCK | API-062, API-090, API-091, API-092, API-105 |
| SCR-034 | Đối soát tiền và COD | API-097, API-098, API-111 |
| SCR-035 | Thống kê và báo cáo core | API-100 |
| SCR-036 | Dòng nguồn của chỉ số | API-101, API-111 |
| SCR-037 | Chương trình và mã core | API-093, API-094, API-095, API-096 |
| SCR-038 | Catalogue và SKU | API-013, API-014, API-015, API-016, API-017, API-018, API-019, API-020, API-021, API-022, API-023, API-024, API-025, API-047, API-048, API-049, API-050, API-051 |
| SCR-039 | Nhân viên và tài khoản | API-004, API-026, API-027, API-028, API-029, API-047 |
| SCR-040 | Tập quyền và phiên bản grant | API-004, API-030, API-031, API-047 |
| SCR-041 | Audit theo phạm vi | API-102 |
| SCR-042 | Không đủ quyền hoặc phiên hết hiệu lực | Shared error contract |
| SCR-043 | Chính sách, giới thiệu và liên hệ | API-012 |
| SCR-044 | Thoát phiên hiện tại | API-003 |

## Các mục còn mở trước code

- API/RTM là hỗ trợ thiết kế Draft-Simulated, TC Planned, implementation Not Started/product Not Run.Tại snapshot bước 06.06 có15direct-BRL gap paths/13coreScreen gaps; bước 08 review bổ sung BRL-039 và [disposition core](../04-requirements-specification/CORE_GATE_BASELINE.md), hiện raw6BRL gaps gồm1core dependency/5noncore.13coreScreen/10coreAPI path hỗ trợ giữ exact link thật, không tự tạo ID để xóa Planned.
- bước 08 đã promote FR-004 valid request thành BRL-039/UC015-R4 từ SIM-COM-01.24OQ chưa Closed; làm rõ mô phỏng chỉ phần contract, policy/adoption/full-scope/owner approval vẫn cần disposition. Không nhận mọi FR của một story đã được từng AC nghiệm thu.
- Review lại68Must/acceptance roll-up và7nhóm finding của bước 08 theo inputs mới; target NFR là mục tiêu chưa đo. Snapshot/checker gate cũ có assumption API chưa tồn tại, cần cập nhật rồi review thực, không chạy nguyên checker cũ hoặc chỉ đổi cờ Ready.
- Trước bước 09: khóa runtime/library versions, bootstrap grants/person identity, cấu hình secret/adapter/fixture, Mongo replica set, phương án single shared fence và backup trên môi trường demo. Đây là điều kiện triển khai, không cài dịch vụ trong bước 06.06. Sau code mới kiểm API/schema binding/authz/concurrency/replay/load/restore/SimulatedUAT.

Kết luận: reviewed trong phạm vi thiết kế core,15loại có source và previews; hợp đồng giao dịch đủ để review gate mới. Giữ Design System/prototype hiện có; không tự chạy gate hoặc bắt đầu code ứng dụng trong lượt này.
