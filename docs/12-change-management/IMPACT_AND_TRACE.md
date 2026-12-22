# Impact analysis và trace thay đổi

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-226 |
| Phạm vi | CR-001 implemented refinement; CR-002/003 deferred |

| Nguồn / consumer | Tác động CR-001 và giới hạn |
|---|---|
| BRD | Giảm nhập lại thông tin khách; hypothesis chưa đo. Không thêm objective/benefit actual từ300đơn seed. |
| SRS | FR-005/006/009 được refine bởi CR001-R1…R6 và localAC1…6; giữ80requirement/120AC lịch sử, chưa full acceptance. |
| Business Rules | BRL-007 snapshot; SIM-FND-1 own/current session; money/stock/quota policies không đổi. |
| BPMN | [Refinement CR-001](../../diagrams/bpmn/changes/CR-001.bpmn) và [PROC-004](../03-business-process-analysis/processes/PROC-004.md); giữ AS-IS/TO-BE trước đó và editor receipts nguyên trạng. |
| User stories | US-004/AC-010 giữ profile tách snapshot; US-010/AC-028/030 review giao nhận/consent. Tests chỉ supporting examples, không blanket mọi scenario trong story. |
| Backlog | CR-001 chosen for simulated implementation; CR-002/003 Deferred. Estimate là giả định, không velocity/time spent. |
| Database | profiles.addresses upstream; operations quote snapshot; orderRevisions downstream.24collections/368fields, migrations/indexes không đổi; không có persisted pointer mới. |
| API/permission | GET /me/profile own projection/no-store; quote strict address value; checkout quoteId/consent. Role matrix và99business+2health/112API partial không thay đổi. |
| UI | Account delivery có nút tải, lựa chọn explicit và nhập tay; current book failure không làm mất bản sao nhập; Guest không đọc profile. |
| Source | delivery-address-fields.tsx; cart-manager.tsx; pageCart SSR chỉ truyền boolean accountCart sau currentCart authorization, không truyền profile PII. |
| Tests | 6 browser test mới nối TC-QA-138…143; unit/integration và tất cả browser suite được hồi quy theo receipt hiện hành. |
| RTM | Mapping localAC↔TC trong CR-001; requirement/AC supporting examples ở generated coverage. Không sửa các103đường/Excel lịch sử thành Passed. |
| Changelog | Change entry cùng release; giữ feature chưa triển khai hiển thị Deferred. |

## Consumer → phản ví dụ → verification

| Case | Consumer thật | Assertion trọng yếu | Supporting requirement / AC |
|---|---|---|---|
| TC-QA-138 | Customer form→quote HTTP→own profile read | Không tự chọn mặc định; payload chỉ field cũ/email=null; profile không đổi; viewport | FR-005/009; AC-028 |
| TC-QA-139 | Change address/mode→quote/consent | Quote mất; required phone chặn request; consent mới unchecked; pickup không address | FR-009; AC-030 |
| TC-QA-140 | Empty/network/reload→manual quote | Không selectable cache cũ; form nhập tay giữ/sửa; reload cập nhật sổ đã xóa | FR-005/009 |
| TC-QA-141 | Current-session logout→profile/quote APIs | Không còn book choices; quote bị401/404; không kết quả mới | FR-005/009/029; AC-029 |
| TC-QA-142 | Guest manual delivery | Không GET profile; quote nhập tay vẫn thành công | FR-009 |
| TC-QA-143 | Customer profile→UI quote→checkout→own/raw revision | Profile B/C không thay snapshot A trước/sau checkout; một đơn Pending | FR-005/006/009; AC-010/028 |

Nguồn TC/callback hash và steps/data/expected đầy đủ ở cases.json trong thư mục này. Actual/Status/CI chỉ lấy execution report của batch thật; không sửa tay để đóng CR. [Review tự phản biện](../project-control/REVIEW_PHASE12.md) ghi disposition và giới hạn. Quy trình semantic/field không đổi thì model/OpenAPI giữ nguyên bytes; addendum [Database Design](../06-system-design/DATABASE_DESIGN.md) và contract sử dụng nói rõ no migration, không tạo schema/API song song.

Kết quả release: [CI source `b6f4732`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637) Passed, 88 unit / 280 integration / 170 Playwright; TC-QA-138…143 Passed trong batch143TC (133Passed/10Blocked).14SimulatedUAT có13Passed/1Blocked; không business sign-off. Archive digest/freshness tại CI receipt; commit closure chỉ docs/evidence.
