# Review bước 07.05 — Vận hành, POS, khuyến mãi, trả–hoàn và báo cáo core

| Thuộc tính | Giá trị |
|---|---|
| Control ID | CTRL-REVIEW-035 |
| Ngày / trạng thái |2026-12-21 / đủ artifact core và review nội bộ / Designed-Draft-Proposed |
| Evidence | MÔ PHỎNG học tập; chưa dữ liệu doanh nghiệp/ứng dụng/UAT/sign-off |
| Scope | Prompt36/bước 07.05 theo core đã chọn; giữ Design System, không tự bước 08.01/code |

[Operations overview](../07-ui-ux-design/ADMIN_OPERATIONS.md), [prototype chung](../../designs/prototypes/README.md), [gallery110ảnh](../../designs/mockups/admin-operations/README.md), [UI Review](../07-ui-ux-design/UI_REVIEW.md), [RTM](../04-requirements-specification/RTM.md).

14new IDs018…024/031…037 +3staff views15/16/17, tổng44/44 core Screen IDs low/high/spec. NewDOC-SPEC-143 overview,144…157spec,158review; shared124/125/126 giữ một spec có phần khách và phần staff. SCR-017 allocation thêm investigate/conclude đã có trong access-policy, không sửa grants/UC/FR/AC/schema. WorkItem/DeliveryDispute theo storage gốc purchaseRequests/orders/operations, không collection mới.

Queue có creator/assignee/bước thiếu; intake chưa đủ giữ request/chưa link khách; editdrawer so sánh trước/sau/bản; warehouse pack minimalfields, sourcehandoff/cancel commonfence. POS250/tender300/change50/applied250, không ưu tiên quầy/ép tài khoản. Eligibility/physicalreceipt/H→Q/requestrefund/approval/MOCKexecution/lookup tách. Refund450−100−150=200k, nguồnconfirmed/postingunknown giữP. COD350−25=325khácreceipt+posting. Promo400k×15%cap50k→350ktrướcphí, không quota commit/restore từpreview. Báo cáo10metrics dùng fixture bước 05.04, không queryDB: kỳ[D1,D4),asofD3/D5,sourcegrain/coverage/filter/drilldown, missing/queryfail không0.

## Kiểm tra và bằng chứng

| Kiểm | Kết quả / giới hạn |
|---|---|
| Chrome actual headless |22functional groups;170layout,272state,204role,114scenario;51hubcases gồm4responsive +47module destinations.0HTTP/console/pageerrors trong run.110ảnh mới:102normal,6exception,2hub. Không serverauthz/fullWCAG/UAT |
| Role/field/input/keyboard |Kho không tiền/duyệt hoàn, Sales assigned/ca Given, Admintechnical denieddefault. C thiếu giữdeny/disabled. Summary/aria-invalid/SKU/budget/integeramount; native drawer/dialog Tab/ShiftTab/Escape/focusreturn. Không network/storage/API/DBwrites trong prototype |
| Canonical report |REP-S1/S2 khớp arithmetic bước 05.04; channelPOS250k, net605k khi đủ coverage, thiếu nguồn giữ unavailable, coupon cohort drilldown loại dòng POS không dùng mã. Không backend reporting |
| Pipeline UI |17staffviews/17generatedfiles;44IDs/27UC/31coreFR/6roles;40stories/120AC có lý do,173links. Cumulative120 không full behavior coverage hoặc AC Passed |
| RTM workbook |103FRpaths/39nonFR,14Read_merows; saved/reopened mọicell/formula/filter,0formulaerrors; render actual. NonFRdata/format/width/panes giữ nguyên sau normalize sharedstrings/relationshipIDs, catalogue XLSX không đổi |
| Evidence integrity |4manifests/54source refs/316ảnh khớp worktree và rawGitindex trước commit. LF cho source fingerprint, binary/font/license giữbytes. Không fake hashes/screenshots |
| Regression |DesignSystem14contrastpairs/18components/font/OFL; processdocs/BPMN/UML/state/navigation; requirements/rules/story/AC/permission/MongoDB sources giữ nguyên. Chỉ allocation UX/RTM refined trong phạm vi |

Đã xem trực tiếp screenshot POSdesktop/reportmobile/drawer/hub. Chưa kiểm screenreader/Safari/Firefox/200%zoom/real-user usability hoặc full WCAG.44px là designgoal. Các test trên là review prototype/docs, không product API–MongoDB/security/race/transaction/idempotency tests.

## Trace và dependency

63operationslinks/45AC; bổ sung42 AC chưa có điểm UI. Hợp4models173links/120AC, mỗi link Partial-UI/Deferred-server có reason/serverdependency. RTM Screen chỉ khi đúng FR+UC+AC thuộc story, không toàn bộ cùng UC.80/103paths có support,23Planned gồm13corepaths (10nhánh chưaUS và3nhánh chưaexactUImatch) +10noncore. Tất cả31coreFR có ít nhất1 Screen, không mọi đường đã đủ.15directBRLgaps/11FR/24OQ/FR-004 refinement/NFR010-011 quantitativeBlocked giữ nguyên.

Full dashboard/review/export/exchange/stacking/wishlist/PO/alerts/media đã hoãn; notificationconditional chưa gửi. Không tự bổ sung policy/provider/proof/normalization/TTL/fees/windows/rounding/authority/reviewer/timezone/cut-off. API bước 06.05/06 còn Planned, phải hoàn thành/đánh giá trước gate8 cho code. Tiếp bước 08.01 khi được giao, không coi prerequisite gốc hoặc gatePassed. App/auth/DB/seed/UAT/deploy Not Run.

## Git / bàn giao

Nhóm A [7f15144](https://github.com/conghung1234/modeva-fashion-commerce/commit/7f15144b8c1b02211706e20a7cce06025ede0226): prototypes/specs/register/trace/UIreview/RTMworkbook đã push riêng `main`, xác minh HEAD/remote khớp. Nhóm B README/tiếnđộ/review push sau kiểm, hash cuối theo Git log. Không force/rewrite hoặc bỏ tài liệu lịch sử.

Tiếp DOC-SPEC-159/SCR-045/DEC-107/CTRL-REVIEW-036 khi có nội dung thật; chưa API/TC/CR mới. Giữ tất cả nội dung nghiệp vụ/phỏng vấn mô phỏng theo yêu cầu đã khôi phục trước đây.
