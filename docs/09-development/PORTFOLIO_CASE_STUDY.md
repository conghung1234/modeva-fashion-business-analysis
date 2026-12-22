> Bản trình bày hiện hành ở [Phase14 case study](../14-github-portfolio/CASE_STUDY.md) và [evidence guide](../14-github-portfolio/EVIDENCE_GUIDE.md). Nội dung dưới là lịch sử từng giai đoạn; online đã có, liveauth/CI smoke mới vẫn còn lỗi được công khai. Không dùng nhãn “hiện hành” của snapshot cũ thay status mới.

---

> Deployment/handover: [20đầu ra](../13-deployment-handover/README.md), Docker/runtime/TLS và native quiesced restore300đơn sang replica set riêng, measured exercise5810ms. [CI source 30e225d](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331) đạt 92 unit / 284 integration / 170 Playwright +6Docker groups,141TC/14SimulatedUAT Passed và9TC/1journeyBlocked. OnlineBlocked vì owner chưa accounts/config; không public URL/production SLA/business ROI. Source/model assertion được rà tới mảng orders.revisions thật.

> Quản lý thay đổi sau MVP: [3 CR / impact / quyết định mô phỏng](../12-change-management/CHANGE_REQUESTS.md); chọn CR-001 nối own address book với quote/checkout, có bản trước/sau và6browser counterexamples. Tích điểm/freeship Deferred có policy/schema/risk/effort analysis, không claim đã triển khai hoặc đo ROI. [CI source b6f4732](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637) đạt 88 unit / 280 integration / 170 Playwright;133TC/13SimulatedUAT Passed,10TC/1journeyBlocked; 383 source hashes / 105 ảnh. Exact-source evidence ở Phase12, giữ Phase11 lịch sử.

> QA Phase11: [13 đầu ra](../11-testing/TEST_PLAN.md), [137TC](../11-testing/TEST_CASES.md) với127Passed/10Blocked; [RTM execution overlay](../11-testing/TEST_COVERAGE_MATRIX.md), [12/13 Simulated UAT Passed](../11-testing/UAT_SCENARIOS.md), [Defect Log](../11-testing/DEFECT_LOG.md). [CI source db40b70](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51047314349):88unit/280integration/164Playwright,367hashes/103ảnh. Đã sửa generator RTM từ counterexample và thêm hai ca giá/voucher qua checkout. Đây là bằng chứng kiểm thử web mô phỏng, không full-scope/business/production acceptance; không dùng số giả lập làm KPI/ROI.

> Phase10 hiện hành:160 sản phẩm/638SKU/11 danh mục,50 khách/5staff,300 đơn/6 tháng,10 khuyến mãi qua producer có nguồn; kho/quota/tiền/doanh thu đối soát,56 reviewfixture và6 mapping trả/hoàn→mua độc lập. [Đặc tả và công thức](../10-demo-data/TRANSACTION_DATA_SPEC.md), [report300đơn](evidence/phase10/demo/report-1440.png), [review phản ví dụ](../project-control/REVIEW_PHASE10.md). **78 unit /278 integration /164 Playwright Passed** trong [CI đúng source c7b85e5](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51038209225);354hashes/103ảnh. Đây là năng lực dựng/kiểm mô phỏng, không KPI thật; core review API/native exchange/full UAT/deploy chưa có.

> Mốc bộ sưu tập: Nam/Nữ dùng phân loại catalogue, không suy dữ liệu cá nhân;100 mẫu (45/45/10onesies) nâng catalogue lên160 và638SKU. [Spec/trace](../10-demo-data/COLLECTIONS_GUIDE.md), [review phản ví dụ](../project-control/REVIEW_COLLECTIONS.md), [prompt/hash ảnh](../10-demo-data/collection-assets.json). **75 unit / 273 Mongo / 164 browser Passed** trong [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499); giữ nổi bật/hero, không gọi dữ liệu demo là kết quả kinh doanh.

> Lịch sử bản catalogue/tài khoản đầu tiên: 60 mẫu, 8 danh mục, 238 SKU, 50 khách và 5 staff giả lập, DB riêng và seed an toàn; [guide](../10-demo-data/SHOWCASE_GUIDE.md), [nguồn ảnh/prompt](../10-demo-data/ASSET_CREDITS.md), [counterexamples](../project-control/REVIEW_SHOWCASE.md). **74 unit / 272 Mongo / 162 browser Passed** trong [CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51004751733); không dùng số demo làm KPI/ROI. Tại mốc catalogue đầu tiên,300 đơn/6 tháng còn chưa dựng; bộ giao dịch hiện hành xem DOC208 ở trên.

> Báo cáo có nguồn: [10 định nghĩa/quyền/mốc/coverage](REPORTING_GUIDE.md), [review phản ví dụ](../project-control/REVIEW_REPORTING.md), [ảnh UI](evidence/reporting/accounts/reports/report-1440.png). 70 unit / 268 Mongo / 158 browser trong [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474); không suy business KPI/ROI từ fixture, không gọi thiếu nguồn là0.

> Nhận diện hiện hành: MODEVA — Fashion & Everyday, trắng/xanh theo nguồn người dùng. [Ảnh runtime desktop](evidence/brand-refresh/foundation/home-1440.png), [mobile](evidence/brand-refresh/foundation/home-390.png), [workspace](evidence/brand-refresh/accounts/workspace-1440.png). 59 unit / 265 Mongo / 154 browser trong [CI đúng source](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093); [quyết định, counterexamples và prompt ảnh](BRAND_REFRESH.md). Đây là mô phỏng, không phải kết quả kinh doanh thực hoặc full UAT.

> Nhận diện hiện hành đã đổi theo [logo/UI người dùng chọn](BRAND_REFRESH.md). Hướng dẫn nghiệp vụ/thiết lập bên dưới vẫn theo hợp đồng từng tính năng; số kiểm thử, receipt và ảnh đánh số bước là lịch sử. Bằng chứng UI hiện tại xem [tiến độ](../../PROGRESS.md); dùng `pnpm verify:aftersales` và `pnpm verify:aftersales-evidence` cho toàn bộ nguồn hiện hành, không dùng receipt cũ để xác nhận giao diện mới.

# MODEVA — từ bài toán vận hành đến hệ thống kiểm chứng được

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-189 |
| Trạng thái | Mô phỏng; cập nhật theo yêu cầu người dùng 2026-12-21 |

**Portfolio cá nhân, kịch bản nghiệp vụ mô phỏng, có hỗ trợ AI.** Vai trò thể hiện: BA/System Analyst và triển khai kỹ thuật. Người dùng chịu trách nhiệm lựa chọn/nội dung portfolio; chưa có khách hàng thật, phỏng vấn thật, doanh thu thật hoặc reviewer độc lập. Không dùng số liệu vận hành giả định làm kết quả đạt được.

## Tuyến đọc 5 phút

1. [Problem Statement](../01-project-initiation/PROBLEM_STATEMENT.md): PB-001 tồn size/màu; PB-004 giao/COD; PB-009 trách nhiệm thay đổi.
2. [SRS](../04-requirements-specification/SRS.md) và [RTM](../04-requirements-specification/RTM.md): chuyển vấn đề thành yêu cầu, tiêu chí và trace.
3. [Order states](../05-business-rules/ORDER_STATE_RULES.md), [Mongo model](../06-system-design/mongo-data-model.json), [OpenAPI](../06-system-design/api/openapi.yaml): lựa chọn trạng thái/dữ liệu/biên hệ thống.
4. [Implementation contract](IMPLEMENTATION_CONTRACT.md), [checkout guide](CHECKOUT_GUIDE.md), [fulfillment guide](FULFILLMENT_GUIDE.md): xem hành vi thực và tradeoff.
5. [Runtime bước 09.09](evidence/p09-09/validation.json) cùng receipt bước 09.10 được chốt ở guide: lệnh, counts, source hash và CI có phạm vi; thiết kế ≠ kết quả chạy ≠ kết quả kinh doanh.

## Ví dụ phân tích có thể trình bày khi phỏng vấn

As-Is mô phỏng: nhân viên tra Excel/tin nhắn, nhìn tồn cấp mẫu, tự hiểu “đã tạo nhãn” là “đã giao”. Rủi ro: hứa sai SKU và xuất/nhả trùng khi retry.

```mermaid
flowchart LR
  A[Khách đồng ý quote] --> B[Checkout nguyên tử: Pending + giữ SKU]
  B --> C[Xác nhận và tiếp nhận soạn theo quyền]
  C --> D[Đóng gói: vẫn Processing]
  D --> E{Nguồn vật lý đã rõ?}
  E -->|Chưa rõ / chỉ ACK| F[Giữ việc chờ, không xuất hoặc nhả]
  E -->|Giao xa có nguồn| G[Shipping + Q/R giảm một lần]
  E -->|Nhận tại shop có nguồn| H[Delivered + Q/R giảm một lần]
```

Quyết định: quản lý lượng ở SKU, A=Q−R; tách source receipt khỏi effect; dùng Mongo snapshot/majority transaction và store fence; giữ original operation khi mất ACK; admin kỹ thuật không có business bypass. Tradeoff: store fence dễ lý giải và bảo vệ core một shop nhưng hạn chế throughput, chưa có benchmark tải; không gọi đây là thiết kế đã chứng minh mở rộng production.

## Bằng chứng năng lực

| Kỹ năng | Artifact / điều có thể demo | Điều chưa được chứng minh |
|---|---|---|
| Elicitation và scope | PB/BO/ASM/OQ, role matrix, core/full backlog | Discovery với doanh nghiệp thật |
| Process và modelling | As-Is/To-Be, UML use cases/state, data model và trace | Thay đổi quy trình đã áp dụng tại cửa hàng |
| Specification | 41FR/15NFR trong80requirement,112design API operations; constraints/DTO/error/recovery rõ | Toàn bộ112APIs đã chạy hoặc120AC đã nghiệm thu |
| Delivery và testing | Source + named tests + screenshots + exact-SHA CI receipts | Full UAT, load/restore, deploy/real payments |
| Critical thinking | Review có counterexample/T02 regression; decision và giới hạn rõ | Independent QA hoặc security audit toàn diện |

## CV bullets có thể tùy chỉnh

- Xây dựng portfolio BA/System Analysis cho thương mại thời trang mô phỏng: problem analysis, process models, SRS/RTM, role permissions và API/data contracts có liên kết nguồn.
- Triển khai các lát cắt Next.js/TypeScript/MongoDB với kiểm thử phân quyền, idempotency, concurrency và rollback; công bố receipts và GitHub Actions theo mã nguồn.
- Thiết kế luồng checkout và bàn giao hàng tách nguồn–tác động, giữ Q/R nhất quán và phục hồi khi mất phản hồi; nêu rõ giới hạn và các bước còn lại.

Chỉ bổ sung số test/CI vào CV từ receipt hiện hành, không cộng snapshots. Chưa có phép đo trước/sau để viết “giảm lỗi X%”, “tăng doanh thu Y%” hoặc “tiết kiệm Z giờ thực tế”. Mục tiêu6h→1h là giả định cần pilot/đo baseline, không thành tích.

## English interview summary

MODEVA is a simulated fashion commerce and store operations portfolio. It connects problem analysis, process models, requirements traceability and explicit data/API contracts to a tested implementation. The work demonstrates scoped authorization, atomic checkout, source-backed fulfillment and recovery from uncertain responses. Business outcomes, full UAT, performance at scale and production readiness remain unvalidated. AI assisted the work; self-review is not independent acceptance.

## Bổ sung bằng chứng bước 09.11

[Nguồn giao/T04 và phản ánh nhận hàng](DELIVERY_SOURCE_GUIDE.md) bổ sung một ví dụ có thể bảo vệ khi phỏng vấn: event identity khác business effect; carrier reported delivery khác lời khách và khác COD settlement. Cùng nguồn không tạo T04 lặp; thiếu occurredAt không dùng giờ nhập thay thế; customer claim giữ nguyên trước/sau callback. Đây là kiểm chứng kỹ thuật trên dữ liệu mô phỏng, không kết quả kinh doanh.

Runtime hiện hành **54 unit / 169 Mongo / 106 browser**, 218 source hashes / 54 runtime screenshots; [receipt](evidence/p09-11/validation.json), [CI exact-code 4914b4b success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50936627714), [ảnh hai phía của phản ánh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-11/dispute-390.png). Giữ các giới hạn full UAT, production carrier, reporting và business pilot đã nêu.

## Bổ sung bằng chứng bước 09.12

[Điều tra/kết luận phản ánh](DISPUTE_WORK_GUIDE.md) minh họa capability/purpose khác role label, evidence/context khác client flags, conclusion khác việc tự hoàn tiền hoặc sửa source. Phiên bản hồ sơ và nguồn được kiểm lại trước ghi; nguồn mới có thể mở lại case trong khi kết luận trước còn truy vết. Đây là kiểm chứng kỹ thuật trên mô phỏng, không số liệu vận hành thực.

Runtime hiện hành **56 unit / 182 Mongo / 114 browser**, 230 source hashes / 59 runtime screenshots; [receipt](evidence/p09-12/validation.json), [CI exact-code 5858ba1 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50943744611), [ảnh case reopened](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-12/reopened-390.png). Giữ các giới hạn business pilot/fullUAT/production/load/restore đã nêu.

## Bằng chứng bước 09.13 — Một khoản COD, nhiều mốc

[Case COD](COD_GUIDE.md) tách nghĩa vụ, nguồn, annotation và posting để Dev không phải đoán “đã giao” có phải “đã thu” hay không. Conditional capability khác role label; gross/fee/net khác việc cộng tất cả số tiền nhìn thấy. [Review052](../project-control/REVIEW_P09_13.md) ghi counterexamples và lỗi guard/validation thực tế đã sửa, cùng giới hạn simulated/self-review.

```mermaid
flowchart LR
  C["Nguồn carrier thu khách: gross"] --> M["C có nguồn: collected memo"]
  S["Nguồn settlement: gross − phí = net"] --> N["Shop cash-in: net"]
  M --> R["Đối chiếu nghĩa vụ và các mốc"]
  N --> R
  R --> U["Thiếu/lệch: giữ nghĩa vụ review"]
```

Runtime full CI **59 unit / 200 Mongo / 123 browser**, 245 source hashes / 65 runtime screenshots; [receipt](evidence/p09-13/validation.json), [CI4c3b397 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50949624552), [ảnh đối soát](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-13/settled-390.png). Không có số liệu merchant/kinh doanh thực; chưa production/full UAT/reporting acceptance.

## Bằng chứng bước 09.14 — Hai mốc khác nhau

[Hoàn tất/ghi nhận](COMPLETION_GUIDE.md) biến rule thành trigger, quyền, nguồn và error/recovery cụ thể. Unpaid Delivered có thể ghi nhận theo SIM-COM-10 nhưng chưa đủ T05; cash period, source delivery và observed time của recognition giữ riêng. [Review053](../project-control/REVIEW_P09_14.md) chỉ ra consumer text/version cần kiểm cùng backend guard, tránh portfolio chỉ có diagram và happy path.

```mermaid
flowchart LR
  D["First Delivered đủ nguồn: T04/T12"] --> R["Ghi nhận bản/mốc gốc; observed time riêng"]
  D --> G["Rà quyền, tiền, nguồn và open work"]
  G -->|"Chưa đủ"| W["Giữ Delivered và nghĩa vụ"]
  G -->|"Đủ + hành động có quyền"| C["Completed / T05"]
  C --> A["Nguồn mới và hậu mãi giữ hồ sơ riêng"]
```

Full CI **59 unit / 218 Mongo / 132 browser**, 256 source hashes / 72 runtime screenshots; [receipt](evidence/p09-14/validation.json), [CIb36b284 success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50953893757), [ảnh hoàn tất](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-14/completed-390.png). Đây là bằng chứng kỹ thuật mô phỏng; chưa10metrics/report API/business pilot/full UAT/production acceptance.

## Bằng chứng bước 09.15 — Ý định, nguồn và quyết định

[Hủy đơn có nguồn](CANCELLATION_GUIDE.md) thể hiện năng lực BA ở preconditions/alternative flows thay vì chỉ happy path: request không tự hủy; unknown/ACK không phải0 hoặc dừng thật; paid cancellation vẫn còn nghĩa vụ tiền. [Review054](../project-control/REVIEW_P09_15.md) trace các phản ví dụ tới assertion/source và UI recovery, giữ phần tài liệu cũ đã đủ theo yêu cầu người dùng.

```mermaid
flowchart LR
  R["Request: ý định hủy, chưa effect"] --> S["Rà nguồn lưu ký, stop và tiền"]
  S -->|"Unknown / ACK / đã bàn giao"| W["Giữ nghĩa vụ, chặn giao và đối soát"]
  S -->|"Positive current before-handoff + C"| C["Cancelled: R release, Q không tăng"]
  C --> M["Khoản đã thu giữ nghĩa vụ refund riêng"]
  C --> P["Manager C: xét quota riêng nếu chưa thu"]
```

Full CI **59 unit / 238 Mongo / 142 browser**, 270 source hashes / 79 runtime screenshots; [receipt](evidence/p09-15/validation.json), [CI bbd3dfb success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765), [ảnh hủy mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-15/cancelled-390.png). Đây là bằng chứng kỹ thuật mô phỏng, không chỉ số kinh doanh đo thật hoặc merchant/full UAT/production acceptance. Return/refund execution/report10metrics chưa hoàn thành.

## Bằng chứng bước 09.16 — Một yêu cầu, bốn đường kiểm soát

[Trả hàng/hoàn tiền](AFTERSALES_GUIDE.md) chuyển policy thành trigger/source/current authority/transaction cụ thể. Nhận hàng, đủ quyền lợi, giảm giá trị bán và cash refund có thời điểm/authority riêng; damaged H không tự mất quyền hoàn, nhưng source unknown không phải0 hoặc refundpaid. [Review055](../project-control/REVIEW_P09_16.md) nối phản ví dụ tới actual assertions và consumer field scope, gồm một lỗi SSR data leak tiềm tàng đã được chặn bằng role-specific projection.

```mermaid
flowchart LR
  Q["Yêu cầu trả: claim và dòng gốc"] --> P["Nguồn thực nhận/kiểm: good Q, quarantine H"]
  P --> E["Manager C: policy/window/fault + source"]
  E --> C["Commercial reduce + T09/T10/T11 khi đủ"]
  E --> R["Refund request → staff maker"]
  R --> A["Khác personKey: approve riêng"]
  A --> B["Execute recheck C−Rf−P + entitlement; giữ P"]
  B --> S["Trusted receipt; unknown vẫn P"]
  S --> F["Posting đủ: P chuyển Rf một lần"]
```

Full CI **59 unit / 264 Mongo / 154 browser**, 292 source hashes / 89 runtime screenshots; [receipt](evidence/p09-16/validation.json), [CI57d77ae success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005), [ảnh refund mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/docs/09-development/evidence/p09-16/refund-posted-390.png). Kết quả đo kỹ thuật mô phỏng, không business KPI/merchant pilot/full UAT/production acceptance; reports/10metrics và general commercial reversal còn ngoài scope.
