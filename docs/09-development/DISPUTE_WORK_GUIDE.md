> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# Điều tra và kết luận phản ánh giao hàng

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-194 |
| Phần | bước 09.12 / nghiệp vụ, người và nguồn mô phỏng |

[ADR193](ADR-012-DISPUTE-INVESTIGATION.md) · [nguồn giao bước 09.11](DELIVERY_SOURCE_GUIDE.md) · [implementation contract](IMPLEMENTATION_CONTRACT.md). Mọi tài khoản, claim, carrier và kết luận trong demo đều mô phỏng.

## Setup và quyền

1. Trên setup bước 09.11/Mongo replica set, chạy `pnpm disputes:bootstrap`. Policy only; không case/grants/stock/order/reset.
2. Sales được giao có W điều tra. Manager muốn đọc/điều tra cần explicit C delegation; cả Sales/Manager muốn kết luận cần C riêng. Ví dụ local operator:

```powershell
pnpm disputes:bootstrap --delegate manager@modeva.test --version 2 --key SIM-dispute-manager-01 --reason "SIM explicit dispute investigation and conclusion delegation"
pnpm disputes:bootstrap --delegate sales@modeva.test --version 1 --key SIM-dispute-sales-01 --reason "SIM explicit assigned dispute conclusion delegation"
```

Version2/1 chỉ minh họa, phải lấy user version hiện hành; stale412. Manager mặc định grant investigate+conclude, Sales grant conclude; giữ các codes cũ. Output minimal role/codes/version; session cũ mất hiệu lực, đăng nhập lại. Không bootstrap tự bật C, không Admin bypass, không cấp refund authority.

## Demo từ phản ánh đến kết luận

1. Owner tạo phản ánh theo bước 09.11 cho đơn giao xa Shipping/Delivered. Giữ đúng nguồn carrier và claim khách; không giả claim hoặc stock để có demo.
2. Staff đủ quyền vào `/van-hanh` → **Phản ánh giao hàng**, hoặc mục dispute trong `/ops/work`/hàng đợi đơn. Mở `/van-hanh/phan-anh-giao-hang/{disputeId}`. Sales chỉ assignment hiện hành, Manager C theo domain. WorkItem không contact/claim/finding; trang chi tiết chỉ cấp sau kiểm purpose.
3. Đọc hai phía, chọn claim gốc và các carrier refs đang có, xác nhận đã rà rồi **Ghi điều tra**. Finding template demo nói đã rà bằng chứng, không tự bịa cuộc gọi/xác nhận khách. API103 vẫn nhận finding text đúng contract. Case executing, chưa public conclusion.
4. Rà latest investigation + claim + carrier có căn cứ thời điểm/physical proof. Người có delegation chọn các refs đã được điều tra, thêm lần điều tra gần nhất, bấm **Ghi kết luận phản ánh**. Chỉ case succeeded/public text; nghĩa vụ giao/COD/tiền/hậu mãi vẫn riêng.
5. Owner cập nhật nguồn và hồ sơ thấy publicConclusion/state; không thấy private finding, actor identity/grants hoặc raw source payload. Staff history có finding/conclusion/evidence/mốc và mã actor, audit giữ chứng cứ source/action.
6. Nguồn material mới giữa investigation/conclusion: stale412 hoặc CASE_SOURCE_CHANGED409; đọc/rà và ghi finding mới. Nguồn mới sau conclusion: latest case needs_review, giữ conclusion cũ, có audit source-refresh; UI cảnh báo cần rà lại. Duplicate delivered aliases/ACK không reopen.

Case có source unknown/thiếu giờ vẫn ghi điều tra được, chưa đủ kết luận. Không bỏ guard bằng arbitrary evidenceRef/verified/state/refund flags. Max10 unique refs, refs khác case/order bị từ chối. Conclusion là text có evidence/authority, không là lệnh kinh tế hoặc thay source.

## API, recovery và privacy

| API | Runtime |
|---|---|
|103 POST /ops/disputes/{id}/investigations | Strict finding/evidenceRefs, If-Match dispute, append finding, root/version/order/audit atomic |
|104 POST /ops/disputes/{id}/conclusions | Strict conclusion/evidenceRefs, explicit C, latest finding + current evidence/proofs, no economic effects |
|073 GET /disputes/{id} | Own public view hoặc Sales/Manager C current case scope; publicConclusion hiện hành/history retained |
|074 GET /ops/work | Thêm case mode vào cùng WorkItemPage, scope/opaque cursor; không thêm kind filter tùy ý |
|062 GET /commerce/operations/{id} | bước 12 child actions lookup theo original action/current authority/scope, minimal DTO |

Thêm2route-method pairs, tổng78non-health+2health scoped; multi-mode APIs/112design operations/120AC chưa nghiệm thu toàn bộ. Private staff history/evidence là projection SSR sau auth, không thêm field vào DisputeView hoặc endpoint ngoài OpenAPI. Case assignment phải khớp order; chưa standalone case reassignment API, không tự set assignee.

Hint browser `modeva.disputework.pending.v1:{caseId}`: version/action/target/expected/key/binding/template/evidenceRefs. Không text tự do/PII/source bearer/credential; UI demo dùng template codes và refs thật. Persist trước POST, network/202/401/403/404 giữ hint; reload **Tra lại cùng thao tác hồ sơ**, không key mới. Storage lỗi chưa dispatch; invalid context không gửi lại bằng account khác. Known no-effect lỗi cho rà/tải lại trước thao tác mới. Same-key trả snapshot gốc có thể cũ; GET/load lại case để biết tình trạng sau reopen.

## Truy vết và kiểm

| Nguồn | Named verification |
|---|---|
|FR032/028, UC027, AC064…066, API103/104 | Strict input, actual evidence binding, finding trước conclusion, no source/economic rewrite |
|Role matrix/SIM-COM-10/11 | Sales assigned W, identity/role-bound C, no role union, revocation/identity drift/policy/version checks |
|NFR001/002 + source rules | Common transaction/fence, concurrent source/conclusion, audit rollback, original ID after lost commit ACK |
|UI/ref-review protocol | Case queue no PII, owner public-only result, responsive320/390/768/1440, durable response-loss reload, no-storage dispatch |

`pnpm verify:disputes` chạy toàn bộ regression trước +8 browser case-work. `pnpm verify:disputes-evidence` kiểm source/screenshot freshness. Evidence ở evidence/p09-12; snapshots bước 09.01…11/design assets giữ nguyên. DB tests chỉ namespace generated có ownership/teardown, không reset demo. Kết quả runtime thực tế chốt bên dưới; document review/gate vẫn riêng với product/UAT acceptance.

Chưa separate case reassignment, carrier production, COD/recognition/reporting/completion/cancel/return/refund/POS/social/fullUAT/load/restore/deploy. Case conclusion không đồng nghĩa mọi việc đơn đã hoàn tất. Phần tiếp theo chỉ khi người dùng giao và rà hợp đồng/phụ thuộc.

## Kết quả chốt

`pnpm verify:disputes` trên CI Ubuntu/Chromium Passed **56 unit / 182 Mongo / 114 browser**, lint/typecheck/build/peers/auditprod; 230 source hashes / 59 runtime screenshots. [Receipt](evidence/p09-12/validation.json), [CI exact code 5858ba1 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50943744611), [CI receipt](evidence/p09-12/ci.json). Freshness Passed. A f294c23/B c3a9e98/C 5858ba1 đã kiểm/push từng nhóm; D chỉ docs/receipts.

Local đã cài policy additive, ordersCreated/grantsChanged/countersReset false; không case/source/order/stock hoặc grant demo mới. Muốn Manager/Sales kết luận phải explicit CLI delegation như trên, không lấy bootstrap làm approval. Test DB owned/teardown, snapshots bước 09.01…11 và design assets giữ nguyên.

ID tiếp DOC-SPEC-195 / DEC-139 / CTRL-REVIEW-052. bước 09.13 chỉ đề xuất thu/đối soát COD có nguồn, cần rà contracts/authority trước code; chưa thực hiện.

## Nối tiếp bước 09.14

Phạm vi/kết quả bước 09.14 ở [hướng dẫn hoàn tất và ghi nhận](COMPLETION_GUIDE.md). Khi policy bước 14 được cài, first Delivered mới ghi nhận theo nguồn cùng transaction, T05 vẫn là action riêng có đủ guards. Completed giữ COD/claim/hậu mãi theo nguồn; các giới hạn và receipts bước 09.10…13 phía trên là snapshot của từng bước, không thay runtime hiện hành bước 14.

## Nối tiếp bước 09.15

Phạm vi hiện hành và bằng chứng ở [hướng dẫn hủy có nguồn](CANCELLATION_GUIDE.md). Request hủy riêng với quyết định C/nguồn độc lập; active request giữ fence với chuyển bước/physical issue/new capture. T06/T07/T08 chỉ R-release/Qsame trước bàn giao và tiền đã rõ; actual handoff/unknown/ACK giữ stop/reconciliation work. Không tự đảo COD/recognition/refund hoặc quota; Manager restore quota là action riêng. Kết quả/giới hạn phía trên là snapshot từng phase, không thay receipt/runtime bước 15.

## Nối tiếp bước 09.16

Scope hiện hành/bằng chứng ở [hướng dẫn trả hàng và hoàn tiền](AFTERSALES_GUIDE.md). Physical return/eligibility/commercial reduce/cash refund có nguồn và quyền riêng; H không đồng nghĩa mất quyền hoàn, source unknown không cho lặp effect. Paid cancellation giữ nguồn bước 15, refund proposal không tạo case nhận hàng giả; Returned giữ recognition/COD history, cash refund không tự tăng Q hoặc hoàn quota. Các kết quả/giới hạn phía trên là historical snapshot từng phase.
