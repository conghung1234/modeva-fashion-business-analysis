# MODEVA — Fashion Commerce & Store Operations

**Current implementation: P09-16, simulated core.** Return claims, sourced physical receiving/inspection, separately authorized eligibility and sourced T09/T10/T11 are implemented. Saleable goods enter Q; quarantine enters H, while damaged goods can still qualify for a refund. Commercial reductions preserve original line allocations and remain separate from cash. Customer request, internal maker, independent person-bound approval, live budget reservation P, trusted source receipt and refund posting are separate steps. Unknown or confirmed-source/posting-unknown retains P; only verified no-effect releases it, and known posting moves P→Rf once.

[Setup/demo/recovery](docs/09-development/AFTERSALES_GUIDE.md) · [ADR201](docs/09-development/ADR-016-SOURCED-RETURNS-REFUNDS.md) · [Review055](docs/project-control/REVIEW_P09_16.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md).

Full Ubuntu/Chromium CI: **59 unit / 264 Mongo / 154 browser**, lint/typecheck/build/peers/audit; [runtime receipt](docs/09-development/evidence/p09-16/validation.json), 292 source hashes / 89 runtime screenshots. [Exact application 57d77ae CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50981892005), [CI receipt](docs/09-development/evidence/p09-16/ci.json). Backend5a9a1ca and UI/runner 57d77ae were tested/pushed separately; the final docs/evidence commit changes no application sources. Use `pnpm verify:aftersales` / `pnpm verify:aftersales-evidence`.

Live C−Rf−P, original line/case entitlement and source-request budgets prevent competing/split over-refunds. Sales receive scoped maker metadata with financial budget fields unavailable; Warehouse receive physical fields only. COD gross/fee/net, original consent, recognition and history remain separate. Durable machine-only hints survive response loss after state changes; unavailable storage prevents dispatch. Local policy/adapter setup is additive with no grants, business sources or data reset; Manager delegation and a fresh sign-in are explicit.97 business route-method pairs +2 health remain partial against112 design operations/120AC. Six roles,24collections/368fields/migration0001, stack, Design System and historical sources are preserved. Full exchange, general commercial amendments/reversal, reports/10metrics, production sources/POS/social/full UAT/load/restore/deploy remain pending.

![MODEVA sourced refund](docs/09-development/evidence/p09-16/refund-posted-1440.png)

## Lịch sử đến P09-15 / earlier snapshot

**Current implementation: P09-15, simulated core.** Cancellation requests remain separate from authorized decisions and independent custody/stop evidence. Sourced T06/T07/T08 release only held R, preserving Q, original consent/revision and captured money. ACK, uncertain money or actual physical handoff cannot force cancellation. Possible handoff retains the original stop/reconciliation intent. Coupon restoration is a separate Manager decision for a proven unpaid cancellation before handoff.

[Setup/demo/recovery guide](docs/09-development/CANCELLATION_GUIDE.md) · [ADR](docs/09-development/ADR-015-SOURCED-CANCELLATION.md) · [Review](docs/project-control/REVIEW_P09_15.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Full Ubuntu/Chromium CI regression: **59 unit / 238 Mongo / 142 browser**, lint/typecheck/build/peers/audit. [Runtime receipt](docs/09-development/evidence/p09-15/validation.json), 270 source hashes / 79 runtime screenshots; [exact application code bbd3dfb CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50959621765), [CI receipt](docs/09-development/evidence/p09-15/ci.json). Backend ced5857, UI/runner d21b85e and late-source fix bbd3dfb were tested/pushed separately; the final docs/evidence commit changes no application source. Use `pnpm verify:cancellations` / `pnpm verify:cancellations-evidence`.

Local policy and server adapter are configured without business grants, sources, orders or data resets. Manager/Sales require explicit P15 delegation and fresh sign-in; Sales stay assigned-only and cannot restore coupon quota. API067/086/096 are new scoped methods; API105 adds a separate stop-source audience/bearer, API062 retains current owner/purpose checks.85 business route-method pairs +2 health remain partial against112 design operations/120AC. Six roles,24collections/368fields/migration0001, stack, Design System and historical sources are preserved. Return/refund execution, commercial amendments, reports/10metrics, production bank/carrier/POS/social/full UAT/load/restore/deploy remain pending. Proposed P09-16 is subject to the next user instruction and contract/dependency review; it has not started.

![MODEVA sourced cancellation](docs/09-development/evidence/p09-15/cancelled-1440.png)

## Lịch sử đến P09-14 / earlier snapshot

**Current implementation: P09-14, simulated core.** First sourced Delivered (T04/T12) records the original sales revision and delivery time independently of money. T05 completion is separate: current assigned Sales authority or separately delegated Manager authority, full sourced payment/COD reconciliation and no unresolved work. Later claims and sources remain visible after Completed without erasing recognition or silently reverting the order.

[Setup/demo/recovery guide](docs/09-development/COMPLETION_GUIDE.md) · [ADR](docs/09-development/ADR-014-SOURCED-COMPLETION.md) · [Review](docs/project-control/REVIEW_P09_14.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Full Ubuntu/Chromium CI regression: **59 unit / 218 Mongo / 132 browser**, lint/typecheck/build/peers/audit. [Runtime receipt](docs/09-development/evidence/p09-14/validation.json), 256 source hashes / 72 runtime screenshots; [exact application code b36b284 CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50953893757), [CI receipt](docs/09-development/evidence/p09-14/ci.json). Backend8324a46 and UI/runnerb36b284 were tested/pushed separately; the final docs/evidence commit changes no application source. Use `pnpm verify:completion` / `pnpm verify:completion-evidence`.

Local policy is installed without granting actions, backfilling old orders or resetting data. Manager completion needs a separate explicit delegation and fresh sign-in. New first-delivery writes recognize atomically; older Delivered orders use explicit per-order source-checked backfill with historical occurredAt and actual recordedAt. API082 adds T05; existing lookup/order/payment/dispute modes retain their schemas.82 business route-method pairs +2 health remain partial against112 design operations/120AC. No additional charge, refund, stock issue/reservation, quota or automatic dispute closure. Multi-revision amendment, cancellation/return/refund execution,10metrics/report APIs, production sources/POS/full UAT/load/restore/deploy remain pending.

![MODEVA sourced order completion](docs/09-development/evidence/p09-14/completed-1440.png)

## Lịch sử đến P09-13 / earlier snapshot

**Current implementation: P09-13, simulated core.** COD now has consent-bound obligations, scoped staff work, independently sourced evidence and reconciliation. Delivery, carrier collection and shop settlement remain separate. Customer gross is a memo collection; shop cash-in is net after the fee component. Unknown amounts remain nullable, transport aliases do not duplicate effects, and distinct real effects are never deduplicated by amount. Manager/Sales actions require explicit role/identity-bound delegation; Sales remain assigned-only.

[Setup/demo/recovery guide](docs/09-development/COD_GUIDE.md) · [ADR](docs/09-development/ADR-013-SOURCED-COD.md) · [Review](docs/project-control/REVIEW_P09_13.md) · [Portfolio](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Full Ubuntu/Chromium CI regression: **59 unit / 200 Mongo / 123 browser**, lint/typecheck/build/peers/audit. [Runtime receipt](docs/09-development/evidence/p09-13/validation.json), 245 source hashes / 65 runtime screenshots; [exact application code 4c3b397 CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50949624552), [CI receipt](docs/09-development/evidence/p09-13/ci.json). Backend 29fb961 and UI/runner 4c3b397 were tested and pushed separately; the final docs/evidence commit changes no application sources. Use `pnpm verify:cod` and `pnpm verify:cod-evidence`.

Local policy is installed without granting actions or resetting data. New delivery/COD checkouts create an unpaid obligation atomically; existing orders use the explicit per-order preparation CLI. Follow the guide to delegate and sign in again. API097/098/111 cover the COD slice; 062/066 extend lookup/own-payment modes. 81 business route-method pairs + 2 health remain partial against 112 design operations/120AC. No automatic stock, refund, order completion or recognition effects. Production bank/carrier, cash/POS, general online/refund reconciliation, report modes, cancellation/refund execution, full UAT/load/restore/deployment remain pending.

![MODEVA sourced COD settlement](docs/09-development/evidence/p09-13/settled-1440.png)

## Lịch sử đến P09-12 / earlier snapshot

**Current implementation: P09-12, local simulated core.** Assigned staff can investigate delivery disputes; conclusions require separately delegated, role/identity-bound authority. A shared work queue and private case history preserve the original customer claim and carrier sources. Current evidence and the latest investigation are checked before conclusion. New material sources invalidate stale findings or reopen the latest case without deleting its previous public conclusion.

[Demo/setup/recovery guide](docs/09-development/DISPUTE_WORK_GUIDE.md) · [ADR](docs/09-development/ADR-012-DISPUTE-INVESTIGATION.md) · [Review](docs/project-control/REVIEW_P09_12.md) · [Portfolio case study](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Final full regression on Ubuntu/Chromium CI: **56 unit / 182 Mongo / 114 browser**, lint/typecheck/build/peers/audit; [receipt](docs/09-development/evidence/p09-12/validation.json), 230 source hashes / 59 runtime screenshots. [Exact application code CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50943744611) at 5858ba1; [verified receipt](docs/09-development/evidence/p09-12/ci.json). Backend f294c23, UI/runner c3a9e98 and test synchronization fix 5858ba1 were tested and pushed separately; later docs/evidence do not change application sources. Use `pnpm verify:disputes` / `pnpm verify:disputes-evidence`.

`pnpm disputes:bootstrap` installs policy without granting actions or resetting data. Follow the guide for explicit Manager/Sales delegation and sign in again. API103/104 implement strict investigation/conclusion commands with case versioning; 073/074/062 extend their existing scoped modes. 78 non-health route-method pairs + 2 health remain partial against 112 design operations. Case conclusions do not change stock, money, refunds, COD, recognition or order stages. Separate case reassignment, carrier production, COD/reporting/completion/cancellation/returns/POS/fullUAT/load/restore/deployment remain pending. All identities, evidence and outcomes are simulated.

![MODEVA evidence-based dispute conclusion](docs/09-development/evidence/p09-12/concluded-1440.png)

## Lịch sử đến P09-11 / earlier snapshot

**Current implementation: P09-11, local simulated core.** A separately authorized carrier adapter now supports shipment events on API105. Verified original handoff/issue sources enable T04 Shipping→Delivered once. ACK, unknown, missing source time and failure remain distinct; late callbacks cannot regress or resurrect an order. Own dispute request/read and assigned Sales read preserve the customer's claim beside carrier truth, with no automatic conclusion, refund or payment.

[Demo/source/recovery guide](docs/09-development/DELIVERY_SOURCE_GUIDE.md) · [ADR](docs/09-development/ADR-011-CARRIER-DELIVERY.md) · [Review](docs/project-control/REVIEW_P09_11.md) · [Portfolio case study](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md).

Final checks: **54 unit / 169 Mongo / 106 browser**, lint/typecheck/build/peers/audit; [receipt](docs/09-development/evidence/p09-11/validation.json), 218 source hashes / 54 runtime screenshots. [Exact application code CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50936627714) at 4914b4b; [verified receipt](docs/09-development/evidence/p09-11/ci.json). Backend80151ff and UI/runner4914b4b were tested and pushed separately; later documentation/evidence does not change application sources. Use `pnpm verify:delivery` / `pnpm verify:delivery-evidence`.

`pnpm delivery:bootstrap` installs policy without granting roles or resetting data. A separate server-only carrier credential and audience are required; see the guide for the offline source adapter.76non-health route-method pairs +2health are scoped implementations; multi-mode APIs remain partial. T04 changes no stock, money, COD settlement or recognition. Carrier production, dispute investigations/conclusions, reporting/recognition, completion, cancellation/returns/refunds/POS/fullUAT/load/restore/deployment remain pending. All identities, sources and money are simulated; no business outcome is claimed.

![MODEVA sourced delivery](docs/09-development/evidence/p09-11/delivery-1440.png)

## Lịch sử đến P09-10 / earlier snapshot

**Current implementation: P09-10, local simulated core; not deployed.** Reviewed the project against four reference goals: explicit data/API contracts, deeper SRS navigation and verification, an evidence-led portfolio case study, and a counterexample-based AI review protocol. Existing complete artifacts and historical evidence are preserved.

Packing now records a prepared fulfillment while the order remains Processing. Independently verified simulated physical sources enable T03 delivery→Shipping or T12 pickup→Delivered, atomically issuing Q/R once while preserving available stock A. Warehouse gets only assigned packing data; Manager conditional actions require separate delegation. Label/ACK/uncertain handoff cannot issue stock, collect COD or recognize sales.

[Five-minute case study](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [SRS](docs/04-requirements-specification/SRS.md) · [Implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md) · [Reference review](docs/09-development/REFERENCE_IMPROVEMENT_REVIEW.md) · [Demo/setup/recovery](docs/09-development/FULFILLMENT_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_10.md).

Final checks: **52 unit / 157 Mongo / 98 browser**, lint/typecheck/build/peers/audit; [receipt](docs/09-development/evidence/p09-10/validation.json), 208 source hashes / 50 runtime screenshots. [Final application code CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50827896819) at 4a7fc4e; [verified SHA receipt](docs/09-development/evidence/p09-10/ci.json). Use `pnpm verify:fulfillment` and `pnpm verify:fulfillment-evidence`; `pnpm fulfillment:bootstrap` installs policy without granting actions or resetting data. See the guide for explicit Manager delegation and the offline simulated source adapter.42design/document checks also passed; those checks are distinct from runtime tests and business validation.

74non-health route-method pairs +2health are implemented within scope; multi-mode APIs remain partial. Carrier delivery/COD settlement/completion/cancellation/returns/refunds/POS/social conversion/reports/full UAT/load/restore/deployment remain pending. All identities, sources and money are simulated. No measured business improvement is claimed.

![MODEVA sourced physical handoff](docs/09-development/evidence/p09-10/handed-over-1440.png)

## Lịch sử đến P09-09 / earlier snapshot

**P09-09 update:** Web orders now have a scoped work queue, atomic linked request/order assignment, and sourced Pending→Confirmed→Processing transitions. Manager conditional actions require explicit identity-bound delegation; Sales operates only on assigned work. The UI supports review and same-intent recovery across reload. [Demo guide](docs/09-development/ORDER_WORK_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_09.md). Final checks: **50 unit, 146 MongoDB integration and 90 browser tests**, plus lint/typecheck/build/peers/audit; [197 source hashes/46 screenshots](docs/09-development/evidence/p09-09/validation.json). Backend [b1814ea](https://github.com/conghung1234/modeva-fashion-commerce/commit/b1814ea9771a94e93f77a2606d7af126030031f2) and UI/evidence [2bcd05f](https://github.com/conghung1234/modeva-fashion-commerce/commit/2bcd05f8d46cbcf4e908f62808e5f2d54b3224c8) were tested and pushed separately. [Final application code CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50820530064); [verified receipt](docs/09-development/evidence/p09-09/ci.json).

Run `pnpm orders:bootstrap` on the P09-08 setup; policy installation does not grant permissions or reset data. Follow the guide for explicit local Manager delegation and sign in again. Current checks: `pnpm verify:orders`, `pnpm verify:orders-evidence`. **72 non-health route-method pairs +2health**, with multi-mode APIs still partial. Confirmation/preparation does not issue stock, ship, collect COD or recognize sales. Physical fulfillment, cancellation/refunds, POS, reports, full UAT and deployment remain pending. All sources and identities are simulated.

![MODEVA web order queue — P09-09](docs/09-development/evidence/p09-09/work-queue-1440.png)

## Earlier snapshot: P09-08

**P09-08 update:** Owned Pending orders now support online mock payment with four demo scenarios and same-intent recovery across reload. The server derives the due amount, persists intent before dispatch, and separates source receipts from economic postings. Unknown results block new captures; late or excess captures require reconciliation. A successful mock payment leaves the order Pending, with no shipment or sales recognition. [Demo guide](docs/09-development/PAYMENT_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_08.md). Final checks: **48 unit, 122 MongoDB integration and 78 browser tests**, plus lint/typecheck/build/peers/audit; [183 source hashes/40 runtime screenshots](docs/09-development/evidence/p09-08/validation.json). Backend [a39971f](https://github.com/conghung1234/modeva-fashion-commerce/commit/a39971f0d2074f44dd708fe1ea032d787f4a6ade), UI/evidence [679a8af](https://github.com/conghung1234/modeva-fashion-commerce/commit/679a8afd9d0e6a8b5ee8c822dfc6c7b475ce8919) and commit-acknowledgement recovery fix [29cb050](https://github.com/conghung1234/modeva-fashion-commerce/commit/29cb05005bc9f10844eaf9c3c32569b7c4f15318) were tested and pushed separately. [Final application code CI passed](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50810705124); [verified SHA receipt](docs/09-development/evidence/p09-08/ci.json).

On the existing P09-07 setup, run `pnpm payments:bootstrap` and restart `pnpm dev`; bootstrap preserves money/stock/permissions and keeps mock credentials server-only. Current checks: `pnpm verify:payments` and `pnpm verify:payments-evidence`. Guest order proof has DB expiry; Customers require current own capabilities. **66 non-health route-method pairs +2health**, with multi-mode APIs still partial. All identities, money and sources are simulated. Real payments, assigned staff payments, automatic confirmation/fulfillment/refunds, COD settlement, POS, full UAT and deployment remain pending.

![MODEVA posted mock payment — P09-08 runtime](docs/09-development/evidence/p09-08/paid-1440.png)

## Earlier runtime snapshot: P09-07

**P09-07 update:** Checkout now atomically creates a Pending order from the owned, consented quote: the source web request, immutable order revision, all SKU reservations, coupon claim/counter, cart close, quote consumption, operation and audit commit together. Competing keys cannot create another order from the same cart. The UI includes consent, Pending confirmation and [owned order history](http://127.0.0.1:3000/don-hang). [Demo guide](docs/09-development/CHECKOUT_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_07.md). Final results follow [P09-07 receipts](docs/09-development/evidence/p09-07/validation.json): **46 unit, 101 MongoDB and 64 browser checks**, plus lint/typecheck/build/peers/audit,169 source hashes/34 runtime screenshots. Backend [4504046](https://github.com/conghung1234/modeva-fashion-commerce/commit/450404676dea3fc481cdd9ab3afddfbe648e3be6) and UI/evidence [0ba0760](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ba07607371e32e8297ae2113d546ac1a0484af2) were tested and pushed separately. [Final application code CI passed on Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50802990498); [verified CI receipt](docs/09-development/evidence/p09-07/ci.json).

Run `pnpm commerce:bootstrap`, `pnpm checkout:bootstrap` and `pnpm dev`; both bootstraps preserve data and do not create stock/orders. Current checks are `pnpm verify:checkout` and `pnpm verify:checkout-evidence`. Guest order proof is separate from cart proof, with DB expiry; same-intent recovery survives reload without storing addresses or tokens in browser storage. Web cash is rejected because cash is POS-only; web pickup uses online_mock, delivery supports online_mock/COD. Pending has no confirmed payment or shipment. Hold deadlines require authorized review, with no automatic release by GET/time. **63 business route-method pairs +2health** within scope; payment processing, staff workflows, full UAT and deployment remain pending. All data is simulated.

![MODEVA Pending order — P09-07 runtime](docs/09-development/evidence/p09-07/pending-1440.png)

## Earlier runtime snapshots


**P09-06 update:** [Owned shopping carts](http://127.0.0.1:3000/gio-hang) and five-minute price quotes now run locally: selected SKU/quantity, draft removal, one requested coupon, pickup/delivery and server-calculated price/discount/shipping totals. Guest contexts expire after24h in the database; login never merges carts. Quotes hold neither stock nor coupon quota. [Demo guide](docs/09-development/CART_QUOTE_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_06.md). `pnpm verify:cart` passed **44 unit, 81 MongoDB integration and 50 browser checks**, plus lint/typecheck/build/peers/audit; [154 source hashes/29 runtime screenshots](docs/09-development/evidence/p09-06/validation.json). Backend [bfde6ab](https://github.com/conghung1234/modeva-fashion-commerce/commit/bfde6ab) and UI/evidence [fdef53f](https://github.com/conghung1234/modeva-fashion-commerce/commit/fdef53f1b3817302a57848d8b0e6de32fd175bd7) were pushed separately after validation. [Final application code CI passed on Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50795901327); [verified CI receipt](docs/09-development/evidence/p09-06/ci.json).

Use `pnpm commerce:bootstrap` for the additive simulated pricing/coupon setup, and `pnpm verify:cart-evidence` to check receipt freshness. Known stock and complete policy evidence are required for quotes; missing stock stays unknown. **60 business route-method pairs +2health**, within the documented scope; multi-kind APIs remain partial. All data/identities/prices are simulated. Checkout, reservations, orders/payments and deployment remain pending. Earlier sections below are historical snapshots; the P09-06 verification command was `pnpm verify:cart`.

![MODEVA cart and price quote — P09-06 runtime](docs/09-development/evidence/p09-06/cart-1440.png)


**P09-05 update:** Inventory counts now capture the server book/version/time, retain physical observations, and support request → independent approval → assigned execution of evidenced adjustments. Known stock movement preserves the original discrepancy; stock changes after approval require reapproval. [Demo guide](docs/09-development/INVENTORY_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_05.md). `pnpm verify:inventory` passed **40 unit, 64 MongoDB integration and 38 browser checks**, plus lint/typecheck/build/peers/audit; [138 source hashes and 26 runtime screenshots](docs/09-development/evidence/p09-05/validation.json). Backend [0ad3539](https://github.com/conghung1234/modeva-fashion-commerce/commit/0ad3539) and UI/evidence [a669297](https://github.com/conghung1234/modeva-fashion-commerce/commit/a669297f890b7ec84c1893fd47629ef2bb4ac442) were pushed separately after validation. [Final code CI passed on Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50791755890); [verified CI receipt](docs/09-development/evidence/p09-05/ci.json).

Open [Inventory control](http://127.0.0.1:3000/van-hanh/kiem-ke). Unknown stock stays unknown; this scope needs a verified balance and complete source ledger. **54 business route-method pairs + 2 health endpoints** are implemented within their stated scope; multi-kind APIs remain partial. All data/identities are simulated. No deployment, full UAT, unknown opening reconciliation or commerce checkout yet. The sections below retain earlier snapshots; use `pnpm verify:inventory` and `pnpm verify:inventory-evidence` for the P09-05 snapshot.

![MODEVA applied inventory adjustment — P09-05 runtime](docs/09-development/evidence/p09-05/applied-1440.png)


**P09-04 update:** Scoped SKU balances and ledger, sourced multi-line receipts, physical counts, inspected good/quarantine stock and held-goods qualification now run locally. [Stock demo guide](docs/09-development/STOCK_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_04.md). `pnpm verify:stock` passed 37 unit, 48 MongoDB integration and 30 browser checks, plus lint/typecheck/build/peers/audit. [Final code CI passed on Ubuntu/Chromium](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50752217601); [CI receipt](docs/09-development/evidence/p09-04/ci.json). All data is simulated; seed balances stay unknown until evidenced opening. Not deployed. Sections below retain earlier snapshots.

![MODEVA stockroom — P09-04 runtime](docs/09-development/evidence/p09-04/stockroom-1440.png)


**P09-03 update:** MongoDB-backed catalogue/SKU management, public search/filter/sort, real variant selection, size guides, public availability and versioned storefront policy publication are implemented locally. [Demo guide](docs/09-development/CATALOGUE_GUIDE.md) · [Review](docs/project-control/REVIEW_P09_03.md). The P09-03 verification command was `pnpm verify:catalogue`; use `pnpm verify:inventory` for the P09-05 snapshot. P09-01/P09-02 sections below describe earlier foundation/account snapshots. All data is simulated; missing stock evidence remains unknown. Not deployed.

![MODEVA catalogue — P09-03 runtime](docs/09-development/evidence/p09-03/catalogue-1440.png)


A **simulated Developer Intern + Business Analyst Intern portfolio project** for a Vietnamese fashion store selling online and at one physical location. The project connects customer purchases, store operations and shared inventory by size/color.

[Tiếng Việt](README.vi.md) · [Current progress](PROGRESS.md) · [Next steps](NEXT_STEPS.md)

## Run the local web

**The application through P09-07 runs locally:** Next.js/TypeScript, Node.js and MongoDB, with accounts/server authorization, catalogue, sourced stock/counts/adjustments, owned carts/quotes and atomic checkout to Pending orders. The MODEVA cream/black Design System is preserved. Keep Docker Desktop running and install Node24/pnpm11.25; follow [Windows/local setup](docs/11-deployment/LOCAL_SETUP.md).

```powershell
pnpm install --frozen-lockfile
if (-not (Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm auth:bootstrap
pnpm commerce:bootstrap
pnpm checkout:bootstrap
pnpm dev
```

Open [storefront](http://127.0.0.1:3000), [login](http://127.0.0.1:3000/dang-nhap) or [workspace](http://127.0.0.1:3000/van-hanh). Bootstrap generates five distinct local passwords in `.credentials/p09-02.local.json` and a session secret in `.env.local`; both are Git ignored. Guest has no account. Admin manages technical identities/permissions; Manager/Sales see assigned contacts; Customer manages own information. [Account/demo guide](docs/09-development/ACCOUNT_GUIDE.md). Checkout to Pending is implemented through P09-07; POS and payment runtime remain pending. All data is simulated.

[Current local receipts:46unit/101Mongo/64browser](docs/09-development/evidence/p09-07/validation.json) · [GitHub Actions](https://github.com/conghung1234/modeva-fashion-commerce/actions/workflows/foundation.yml) · [P09-02 review](docs/project-control/REVIEW_P09_02.md). Run `pnpm verify:checkout`; it also checks build, peers and production dependency audit. [P09-01 snapshot](docs/project-control/REVIEW_P09_01.md) remains historical evidence. These checks do not claim full business UAT or deployment acceptance.

![MODEVA login, simulated portfolio](docs/09-development/evidence/p09-02/login-1440.png)

![MODEVA technical Admin workspace, simulated](docs/09-development/evidence/p09-02/workspace-1440.png)

## What the project addresses

- One SKU inventory source for online orders and store sales, reducing conflicting stock promises.
- Clear ownership of pending work, order changes, delivery and cancellation requests.
- Explainable prices/vouchers and traceable mock payments, returns and refunds.
- Management reporting that separates sales, money collected, fees, refunds and uncertain data.

These are proposed outcomes, **not measured business improvements**. MODEVA, stakeholders, interviews, survey responses and business examples are fictional learning materials. No real customer data, money or shipments are used.

## API design and development gate

**P08-01 marked the simulated core Ready for Development; P09-01…07 now run locally.** The [gate report](docs/04-requirements-specification/REQUIREMENTS_REVIEW.md) records12design criteria,7finding closures and42source checks; the [acceptance baseline](docs/04-requirements-specification/CORE_GATE_BASELINE.md) preserves trace. Current runtime has46unit/101Mongo/64browser checks through atomic checkout; full business acceptance remains pending.

The [OpenAPI contract](docs/06-system-design/api/openapi.yaml) has112design operations. [Versioned simulated policies](docs/06-system-design/COMMERCE_DECISIONS.md), [system review](docs/06-system-design/SYSTEM_DESIGN_REVIEW.md) and [RTM/Excel](docs/04-requirements-specification/RTM.md) remain contract sources. Runtime supports18account/staff/contact route-method pairs within the [implementation scope](docs/09-development/ACCOUNT_GUIDE.md); API047 supports profile/grant only. Commerce/deployment remain pending.

## Current delivery

**Core business/design materials cover Phase1–8, and local web implementation covers P09-01/P09-02.** The44low/high-fidelity Screen IDs are Draft-Proposed design artifacts; current Next.js/TypeScript/Node.js/MongoDB runtime implements the foundation and accounts/authorization. Commerce screens and deployment remain for later parts. Table entries below preserve each document phase's scope; current runtime status is at the top of this README.

| Area | Available evidence |
|---|---|
| Business and requirements | Business objectives, stakeholder analysis, elicitation, 80 canonical requirements, BRD and proposed MVP |
| Process analysis | 15 processes, 30 editable AS-IS/TO-BE BPMN models, previews, gap analysis and proposed improvements |
| Specification | SRS/FRD covering 41 FR and 15 NFR; logical data dictionary, CRUD and six-role permission matrix |
| Use cases | 27 specifications:13 customer +14 operations, covering all31 core FR;36 FR total mapped,5 non-core UC details deferred |
| Core stories | [40 bilingual stories](docs/04-requirements-specification/user-stories/README.md):20 customer +20 operations, [120 draft Gherkin AC](docs/04-requirements-specification/ACCEPTANCE_CRITERIA.md), trace to31 core FR/27 UC |
| Backlogs | [Product Backlog with dependencies/DoR/DoD](docs/08-product-backlog/PRODUCT_BACKLOG.md) and [7-story sprint candidate](docs/08-product-backlog/SPRINT_BACKLOG.md); estimates/capacity/dates are not committed |
| Rules and trace | [39 BRL](docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), [4 decision tables](docs/04-requirements-specification/DECISION_TABLES.md), [8 states/12 proposed order edges](docs/05-business-rules/ORDER_STATE_RULES.md), [RTM and Excel exports](docs/04-requirements-specification/RTM.md) |
| SKU and core inventory | [Variants/size guides](docs/05-business-rules/PRODUCT_VARIANT_RULES.md), [Q/R/A/H/I and stock effects](docs/05-business-rules/INVENTORY_RULES.md), [2 decision tables/20 simulated fixtures](docs/05-business-rules/INVENTORY_DECISION_TABLES.md); database transactions not tested |
| Orders and mock money | [8×8 matrix/12 guarded edges](docs/05-business-rules/ORDER_STATE_RULES.md), [payment/refund/COD](docs/05-business-rules/PAYMENT_RULES.md), [2 tables/18 money fixtures](docs/05-business-rules/ORDER_PAYMENT_DECISION_TABLES.md), [separate order/source/posting diagram](diagrams/uml/order-payment-states.md) |
| Core promotions/returns | [Pricing/coupon/quota](docs/05-business-rules/PROMOTION_RULES.md), [eligibility/inspection/refund links](docs/05-business-rules/RETURN_REFUND_RULES.md), [3 tables/19 simulated fixtures](docs/05-business-rules/PROMOTION_RETURN_DECISION_TABLES.md); full exchange/stacking remain outside core |
| Reporting and rule review | [10 metrics/grain/period/as-of/coverage and2 simulated snapshots](docs/05-business-rules/REPORTING_METRICS.md), [38-rule review/design handoff](docs/05-business-rules/BUSINESS_RULES_REVIEW.md); no live database reporting yet |
| Core system design | [Architecture/components/deployment](docs/06-system-design/SYSTEM_ARCHITECTURE.md), [context](diagrams/architecture/core-context.svg), [balanced DFD Level 0/1](diagrams/dfd/README.md); editable JSON/Mermaid and SVG/PNG, no running application |
| MongoDB data design | [Embedding/references/keys/indexes/transaction guards](docs/06-system-design/DATABASE_DESIGN.md), [field dictionary](docs/06-system-design/DATA_DICTIONARY.md), [4 ERD views](diagrams/erd/README.md), [Class Diagram](diagrams/uml/classes.svg) and [CRUD refinement](docs/04-requirements-specification/CRUD_MATRIX.md); design only, no database execution |
| UX and screen design | [Open the offline prototype hub](designs/prototypes/README.md):44 Screen IDs in low/high fidelity,3 shared staff refinements,316 browser screenshots and [UI review /120 AC design touchpoints](docs/07-ui-ux-design/UI_REVIEW.md). These are design artifacts, not implemented functionality or accepted AC |
| Review evidence | [Foundation test receipts](docs/09-development/evidence/p09-01/validation.json):17unit/6MongoDB/4browser cases Passed; core commerce acceptance/UAT remain Not Run |
| Core interactions | [27 Activity–Sequence pairs](diagrams/uml/functions/README.md), [10 detailed Sequences](diagrams/uml/sequences/README.md), [State design](docs/06-system-design/STATE_DESIGN.md), [Sitemap/Screen Flow/Navigation Flow](docs/06-system-design/NAVIGATION_DESIGN.md); payment/reporting/receiving included; every Activity has exactly1 final in System; [P06-04 review](docs/project-control/REVIEW_P06_04.md) |

Source requirements retain Proposed/Needs clarification;24 questions have scope dispositions in the simulated design baseline, without real customer sign-off. Demo performance/recovery targets and core policy choices are now versioned in SIM-COM-1; they have not been measured or approved by a real store. A completed document does not mean the functionality works in an application.

## Start here

1. [Business objectives](docs/01-project-initiation/BUSINESS_OBJECTIVES.md) and [BRD](docs/04-requirements-specification/BRD.md): why the system is proposed.
2. [Process register](docs/03-business-process-analysis/PROCESS_REGISTER.md): the 15 workflows and their detailed models.
3. [Proposed MVP and retained full scope](docs/04-requirements-specification/MVP_SCOPE.md): release boundaries and trade-offs.
4. [SRS](docs/04-requirements-specification/SRS.md), [FRD](docs/04-requirements-specification/FRD.md) and [data dictionary](docs/04-requirements-specification/DATA_DICTIONARY.md): expected behavior and logical data.
5. [27 use cases](docs/04-requirements-specification/use-cases/README.md), [editable diagram source](diagrams/uml/use-cases.puml) and [diagram notes](diagrams/uml/README.md): actors, main/alternative/exception flows and draft Gherkin criteria.
6. [Permission matrix](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md), [system architecture](docs/06-system-design/SYSTEM_ARCHITECTURE.md), [MongoDB design](docs/06-system-design/DATABASE_DESIGN.md) and [P06-02 review](docs/project-control/REVIEW_P06_02.md): scope, limitations and checks actually run.

The [core UI handoff](docs/04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff) proposes a light fashion storefront, explicit size/color choices, clear checkout, separate order/payment/delivery information and distinct operations/Admin areas. Three simulated walkthroughs can support a future prototype presentation. An [interactive offline design prototype](designs/prototypes/README.md) is available; there is no deployed application yet; policy/state decisions and trace gaps remain visible.

[View the Use Case Diagram](diagrams/uml/use-cases.svg) · [PNG](diagrams/uml/use-cases.png)


Additional UML examples requested after P04-03: [checkout activity](diagrams/uml/activity/README.md) with two swimlanes and every stop/final in System, and [receipt-history sequence](diagrams/uml/sequence/README.md) with one Manager actor plus two Boundary, one Control and one Entity. The main Use Case Diagram is now a full-scope overview with Planned goals; [the original13-UC detail](diagrams/uml/use-cases-details.svg) remains available. [Diagram review and limits](docs/project-control/REVIEW_UML_STYLES.md). The operational UC specifications were added in P04-04; The15 diagram types have now been reviewed in P06-06; application implementation remains pending.

## Open the complete core prototype

Clone this repository and open **`designs/prototypes/index.html`** in Chrome. No installation, account or server is needed. The hub browses all44 Screen IDs, six design-review actors and both fidelity levels. GitHub displays source/screenshots; it does not run these local HTML prototypes as a live website.

![MODEVA POS design — simulated cash sale](designs/mockups/admin-operations/previews/SCR-023-1440.png)

[P07-05 operations/POS, promotion, return/refund and report gallery](designs/mockups/admin-operations/README.md) adds14 Screen IDs and3 staff views. Try cash tender/change, a controlled edit drawer, source-preserving delivery disputes, separate refund request/approval/MOCK execution, and reporting snapshots with period/as-of/coverage and source drilldown. Role switching demonstrates UI projections; real server authorization is still unimplemented. [UI review](docs/07-ui-ux-design/UI_REVIEW.md) records exact partial design trace and remaining gaps. All data is simulated; there are no database queries, real transactions or deployment.

## Storefront and account design preview

![MODEVA P07-02 home mockup — simulated fashion store with AI imagery](designs/mockups/customer-discovery/previews/SCR-001-1440.png)

[Mockup and screenshot gallery](designs/mockups/customer-discovery/README.md) · [Wireframes](designs/wireframes/customer-discovery/README.md) · [6 Screen Specifications](docs/07-ui-ux-design/CUSTOMER_DISCOVERY.md) · [P07-02 review](docs/project-control/REVIEW_P07_02.md). Clone the repository and open `designs/mockups/customer-discovery/index.html`; use the top review bar to switch screens/states. No installation or account is needed. Includes home, search/filter/sort, SKU details/size guide, registration, login and own profile/address concepts. AI photos, product prices and profiles are fictional. Forms preview inputs only; they do not create accounts, sessions, carts or database records. No live website yet.

[P07-03 purchase/order mockups and94 screenshots](designs/mockups/customer-purchase/README.md) add14 screens: cart/voucher, checkout/consent, MOCK payment, same-intent lookup, own orders/timelines, cancellation/return/refund requests, delivery disputes, policies and session recovery/logout concepts. Open `designs/mockups/customer-purchase/index.html`, or follow the sample-cart link from discovery. [20 customer functions and60 AC design coverage](docs/07-ui-ux-design/CUSTOMER_FUNCTION_COVERAGE.md) records partial presentation coverage and backend dependencies, not product acceptance. [P07-03 review](docs/project-control/REVIEW_P07_03.md).

![MODEVA cart design — simulated prices and coupon, no live checkout](designs/mockups/customer-purchase/previews/SCR-004-1440.png)

[P07-04 operations/technical workspace](designs/mockups/admin-data/README.md) adds10 screens and72 screenshots. Open `designs/mockups/admin-data/index.html` to review stock, receiving, return inspection, count/adjustment, catalogue/SKU, staff, grants and scoped audit. The design-review role picker demonstrates six role contexts: Warehouse cannot approve adjustments/refunds, Sales sees assigned stock fields, and technical Admin has separate identity/grant/security views. [Field/action/schema contract](docs/07-ui-ux-design/ADMIN_DATA_CONTRACT.md) · [P07-04 review](docs/project-control/REVIEW_P07_04.md). These are simulated UI projections, not implemented server authorization or database writes.

![MODEVA operational inventory design — fictional SKU quantities](designs/mockups/admin-data/previews/SCR-025-1440.png)

## Design System preview

![MODEVA Design System preview](designs/design-system/previews/overview-desktop.png)

P07-01 completed as a proposed design foundation: original SVG identity, white/black/cream tokens, Vietnamese typography and18 component families. [Design guide](designs/design-system/DESIGN_SYSTEM.md) · [HTML gallery source](designs/design-system/index.html) · [Mobile preview](designs/design-system/previews/style-guide-mobile.png) · [Asset credits](designs/design-system/ASSET_CREDITS.md). Clone and open `designs/design-system/index.html` locally; fonts are included and no setup is needed. The gallery demonstrates components only; it is not the MODEVA application or a deployed store.

## Database diagram

![MODEVA MongoDB database diagram](diagrams/erd/database-overview.png)

The overview selects12 collections/10 reference relationships. [SVG](diagrams/erd/database-overview.svg) · [Editable Mermaid](diagrams/erd/database-overview.mmd) · [4 detailed views covering all24 collections/79 Ref paths](diagrams/erd/README.md). References require application checks; no automatic SQL foreign keys. Design only; database not provisioned.

The **BA track** presents requirements, workflows, rules, access boundaries and traceability. The **Developer track** presents architecture, MongoDB/data contracts, transaction/retry design and planned Next.js implementation. Current evidence is analysis/design and documentation tooling; working application, product tests and deployment are future milestones. [Project identity](PROJECT_IDENTITY.md).

## Roles and access boundaries

The six roles have **different action, object and field scopes**. This is a proposed access model; enforcement tests await implementation.

| Role | Intended scope | Important boundary |
|---|---|---|
| Admin | Technical identity, role grants and security administration within assigned capabilities | No automatic authority to approve refunds, inventory adjustments or business exceptions |
| Store Manager | Assigned store operations and conditional approvals under agreed authority | Limits, delegation and separation of duties must be satisfied |
| Sales Staff | Assigned purchase requests/orders and permitted routine actions | Requesting a refund is different from approving/executing it; Order Ops uses a restricted subset |
| Warehouse Staff | Assigned receiving, counts, stock inquiry and preparation/handoff fields | No arbitrary balance edits, refund approval or unrestricted customer data |
| Customer | Own verified account, profile, cart and orders | No access to another customer's objects by changing an ID |
| Guest | Published catalogue and an own session cart | Checkout/payment/order lookup need agreed proof/policy; an order number or phone number alone is insufficient |

Server-side checks must cover role/capability, ownership/assignment, field, stage, version and policy. **Conditional access stays denied/pending until its prerequisites are agreed.** The shop owner and Admin may be the same human; two accounts do not create an independent reviewer. Payment/carrier mocks are external actors, not additional application roles.

## Intended technology and deployment

| Layer | Proposed direction |
|---|---|
| Web and application API | Next.js + TypeScript, using Node.js for server logic |
| UI | Tailwind CSS + MODEVA React components; shadcn/ui remains a later component option |
| Database and access | MongoDB + official Node.js driver; supersedes the earlier PostgreSQL/Prisma direction |
| Demo hosting | Vercel for Next.js and MongoDB Atlas proposed; configuration/access/limits still to verify before deployment |
| Backend structure | Start with application/API modules in Next.js; a separate NestJS service is not currently planned |

P09-01/P09-02 have verified the local foundation and account runtime, including iron-session and argon2 on Node24/Windows and CI Linux. Hosting access/limits/costs remain for deployment. Payment/carrier workflows remain future mocked features; no paid service is activated here.

## Repository and next delivery

`docs/` holds business/specification/review materials; `diagrams/` holds editable models and previews; `scripts/` contains documentation tools and local setup helpers; `src/` and `database/` contain the application foundation. Edit source CSV/JSON and regenerate views; instructions are linked from each register/review. All previous source/interview content remains available in Git.

Next part, when requested: **P09-03 according to the split prompt**, using the current server authorization and Design System. Deferred full-scope features remain in the backlog; checked groups are committed and pushed separately.

Within the prioritized core, detailed UCs for wishlist, supplier/purchasing, stock alerts, product reviews and automatic notifications are deferred explicitly. Their five source requirements remain in the catalogue/SRS/FRD; no feature or release decision was deleted. P04-04 adds42 draft Gherkin scenarios (81 total), not executed product tests.
