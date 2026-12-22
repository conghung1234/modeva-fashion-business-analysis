# Review bước 07.04 — Danh mục, kho, nhân viên và phân quyền

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-034 |
| Ngày / trạng thái | 2026-12-21 / đủ đầu ra core/review nội bộ / Designed-Draft-Proposed |
| Bằng chứng | MÔ PHỎNG phục vụ học tập; không dữ liệu doanh nghiệp hoặc hệ thống đang vận hành |
| Phạm vi | Prompt35/bước 07.04 theo steering core, giữ Design System, không tự bước 07.05 hoặc code ứng dụng |

## Đầu ra

[10 screen low/high fidelity](../07-ui-ux-design/ADMIN_DATA.md): SCR-025…030,038…041. [Mockup/72 screenshot](../../designs/mockups/admin-data/README.md), [wireframe](../../designs/wireframes/admin-data/README.md). DOC-SPEC-131 overview,132…141 Screen Specifications,142 field/action/schema/permission contract. Bảng spec đủ actor/purpose/components/layout/field/type/required/validation/button/navigation/BRL/permission/FR/errors/states/trace/evidence/dependency.

Reused token/logo/Be Vietnam Pro/Lora/OFL và ảnh AI gốc bước 07.01/02, không asset bên ngoài mới. Workspace sidebar dark khác vùng khách nhưng cùng nhận diện; Admin technical chỉ navigation kỹ thuật, Kho theo nhiệm vụ, Sales chỉ tra tồn theo phân công. Table mobile có vùng cuộn đặt tên/focusable; confirm native dialog cho thao tác quan trọng. Đã xem stock desktop, grant confirmation và các screenshot responsive/role để review bố cục/field.

Cộng20 màn phía khách/shared có30/44 Screen IDs Designed-Draft,14 màn vận hành còn Planned (SCR-018…024/031…037). Staff-specific views của SCR-015/016/017 vẫn Planned. Không tự cấp SCR-045 hoặc đồng nhất screen count với số chức năng/người. Hoàn tất phần core bước 07.04 không đồng nghĩa API/gate8 hoặc toàn Phase7 đạt.

[Trace30 links/18 AC](../07-ui-ux-design/admin-data-trace.csv):28 Partial-UI +2 Deferred-server cho US-021/030/033/034/035/040. Cộng phía khách có78/120 AC có điểm thiết kế có lý do, không78 AC Passed. Candidate allocation register vẫn Proposed/candidate; exact trace có reason/server dependency riêng. RTM/Excel downstream không tự chuyển implementation/product test.

## Các quyết định thể hiện trong UI

- **Kho/nguồn:** Q gồmR, A=Q−R, H/I ngoàiQ.5 SKU mẫu có known0 và unknown khác nhau; Sales chỉ2 assigned SKU/availability, không raw quantities hoặc journal, Admin technical không default operational access.
- **Nhận core:** expected10 khác physical evidence9;8đạt/1lỗi →ca preview Q8/R0/H1/I1 từ baseline riêng0/0/0/I10. Lặp lookup cùng operation, đợt mới1 có sourceReceiptKey khác và caQ9/H1/I0. Nguồn đã áp là Given fixture, không phát sinh từ nút. SKU chưa định danh giữ draft/căn cứ cách ly, chưa tạo StockDocLine.skuId hoặc fake ID.
- **Trả:** case độc lập2 món, receive2 vàoH2→4 vớiQ12/R5 giữ nguyên; qualify1 sau nhận là effect khác →Q13/R5/H3. Carrier-only không receipt; không nhảR đã xuất/approve refund/hoàn tiền từ quyền Kho.
- **Kiểm kê:** T0Q10/đếm9, movement+2 tớiT1Q12 →projection11/delta−1; không9−12=−3 hoặc épQ hiện hành về9. Request/approve/apply tách; Q+delta≥R, source/version/authority/reviewer phải đủ.2 account owner chung personKey không2 reviewer; preview approval không tạo decision để enable apply.
- **Catalogue:** Kho proposal identity/guide, không price/publish/stock fields. ManagerC thiếu căn cứ giữ disabled. New SKU duplicate code/tổ hợp chặn; existing identity readonly, new proposal chưa publish. Category draft/name/slug/state/parent, media rights/alt và số đo/guide có nguồn; retire không cascade lịch sử/nghĩa vụ.
- **Identity/grant/audit:**4 account/3 người là tập con minh họa, không thay owner+5 headcount. Account mới chỉ preview locked/no proof/no grant. ORD subset Sales, Guest không account grant, staff editor4 role,5 role authenticated theo schema. Ma trận readonly, scope rỗng không all; AdminT không business approval. Audit Admin chỉsecurity/ManagerC đúng business purpose, không secret/edit/delete/export.

## Kiểm tra đã chạy

| Kiểm | Kết quả / giới hạn |
|---|---|
| `admin_data_qa.cjs --write` / `--check` | Passed trong Chrome headless:100 layout (2 fidelity×10×5 widths320/390/768/1024/1440),160 common-state,120 role renders (2×10×6),66 domain-scenario renders;72 screenshot (60 normal3 viewport+12 trạng thái). Không server authorization/full WCAG |
|27 nhóm hành vi | Stock search/coverage/null, Sales masks/assigned, Admin deny; receipt expected≠actual/validation/C gate/same ref/new delivery; returnH rồiH→Q; count bridge/negative/missing movements; role-separated approve/apply/floor/same person; catalogue proposal/unique/price/retire/tabs/media rights; staff proposal/filter; grant authority/ORD/scope/diff; audit domain/filter/readonly; unknown role/object/revoked; keyboard/dialog/localassets/no network-storage |
| Confirmation và input | Tab12/Shift+Tab12/Escape/focus return thực kiểm; error summary focus +field linkage; confirmation phản hồi “chưa gửi/lưu/duyệt/áp”, không ghi hiệu lực hoặc giả success |
| `admin_data_pipeline.py --check` | Passed10 spec/30 trace/18 AC/14 generated views, known Screen/UC/FR/AC, role/actions/schema collection refs, arithmetic/movement bridge/same-person/ORD/source hash/ảnh |
| Source/ảnh thực | `check_design_evidence.py --worktree` và `--index`:3 manifests/34 source references/206 screenshots khớp byte thực, text fingerprintLF/binary nguyên bản. Không phụ thuộc worktreeCRLF khi clone GitHub |
| Regression | Passed Design System/14 contrast pairs/fonts/OFL, canonical8 states/12 edges/state-navigation, traceability/process/document links và staged diff checks. Business/quyền/schema/Activity/Sequence/ERD không thay so với ff8adf1 |

Browser evidence ở [qa-evidence.json](../../designs/mockups/admin-data/qa-evidence.json) có hash source/CSS/JS/generated data/model/QA script/font/logo/ảnh cùng screenshot và các case đã chạy. Role/state/scenario là forced fixture. Role-field DOM projection không bảo vệ dữ liệu thật vì sourceSIM công khai; production cần server guard/action/object/field/version/proof. Không gọi đó là RBAC/auth session/race/receipt dedup đã kiểm.

## Contract, phạm vi còn lại và giới hạn

[Contract142](../07-ui-ux-design/ADMIN_DATA_CONTRACT.md) đối chiếu collections/StockDocLine/RoleGrant và Permission Matrix. API bước 06.05/06 chưa có, giữ Planned, không bịa API IDs hoặc interoperability result. UI label/sourceT0/T1/account display là metadata, không thêm schema field/collection; A derived, không lưu fieldA riêng. Unknown-SKU chưa là dòng SKU required.

Supplier/PO FR-035, stock alerts FR-036, full media/collection FR-033 giữ Deferred/Planned; chỉ receipt-source core. Khách own SCR-010 đã có, assigned/customer link SCR-019 chờ workflow bước 07.05; không CRUD toànkhách hoặc auto-merge theo contact. Dashboard/review/export/full exchange/stacking/notification ngoài core không tự bật. Phần này không tự dựng14 screens còn lại.

24 OQ (8 partial/16 Open),15 direct-BRL gaps/11 FR, FR-004 refinement, quantitative NFR010/011 Blocked giữ nguyên. Authority/reviewer/hạn mức/identity/normalization/OTP/provider/TTL/fees/window/rounding/timezone/cut-off chưa baseline. UI guard không đóng OQ, scenarioauthorized chỉ Given giả lập. Cần API và gate8 trước code app.

Application/API/auth/session/MongoDB/seed/stock transaction/quota-race/revocation/fence/idempotency/money/user usability/UAT/deploy: Not Run. Chưa thử screen reader/Safari/Firefox/200% zoom/full WCAG.44px là mục tiêu thiết kế, không tuyên bố ngưỡng bắt buộc của toànWCAG AA. Ảnh/mock numbers không doanh nghiệp hoặc cải thiện thực đo.

## Git / bàn giao

A [f0f09a1](https://github.com/conghung1234/modeva-fashion-commerce/commit/f0f09a1e5b6b34f8c15b341c82bdb9c5b382a864)10 prototypes/specs/QA/register/contract đã push riêng `main`, HEAD/remote khớp. B README/overview snapshot/review/tracking sau kiểm, hash cuối tra Git log/remote. Không force/rewrite hoặc đổi nguồn nghiệp vụ để hợp UI.

Tiếp **bước 07.05** chỉ khi được giao:14 screens vận hành còn lại +staff-specific views theo scope, POS/promo/trả-hoàn/report và review UI/prototype/RTM. Mọi feature full-scope hoãn được giữ rõ. Tiếp DOC-SPEC-143/SCR-045/DEC-105/CTRL-REVIEW-035 khi có nội dung thật; chưa API/TC mới hoặc gate/code trong lượt này.
