# MODEVA — Fashion & Everyday

**Online demo:** [Open MODEVA](https://modeva-demo.onrender.com). Owner-confirmed Render Live deployment with Atlas data restored. `render.yaml` now requests **On Commit** deployment for every push/merge to `main`; apply through Blueprint sync and verify in Render Settings. [Update workflow and verification limits](docs/13-deployment-handover/AUTODEPLOY.md). The deployment-blocked statement below records the earlier handover baseline.

**Deployment package and handover verified:** [20 deliverables](docs/13-deployment-handover/README.md), non-root Docker/HTTPS configuration and guarded real MongoDB backup/restore. [Exact-source CI `30e225d`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331): **92 unit / 284 integration / 170 Playwright Passed**, plus6HTTPS container check groups and a separate-replica-set300-order recovery drill.141QA cases Passed/9Blocked;14/15SimulatedUAT Passed. **Public deployment remains Blocked:** the owner has no hosting/Atlas accounts/configuration yet; [remaining setup](docs/13-deployment-handover/DEPLOYMENT_GUIDE.md), no live URL claimed.

**Change management completed:** [three simulated CRs](docs/12-change-management/CHANGE_REQUESTS.md); CR-001 implements explicit own saved-address selection with editable per-purchase delivery copies and unchanged order snapshots. Loyalty/free shipping remain deferred. [Exact-source CI `b6f4732`](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51054615637): **88 unit / 280 integration / 170 Playwright Passed**,133QA cases Passed/10Blocked,13/14SimulatedUAT Passed; 383 source hashes / 105 screenshots. [Scope and evidence](docs/12-change-management/TEST_SUMMARY_REPORT.md); implemented simulated web scope only, no production sign-off.

**Phase 11 QA:** [13 deliverables](docs/11-testing/TEST_PLAN.md), [137 reviewed cases](docs/11-testing/TEST_CASES.md): **127 Passed / 10 Blocked**, with 12/13 Simulated UAT journeys Passed and native exchange Blocked. [Exact-source CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51047314349) (`db40b70`): **88 unit / 280 integration / 164 Playwright Passed**, 367 source hashes / 103 runtime screenshots. [Summary and scope limits](docs/11-testing/TEST_SUMMARY_REPORT.md). Run `pnpm verify:qa` and `pnpm verify:qa-evidence`; this verifies the implemented simulated web scope, not full business/production acceptance.

**Phase 10 transaction dataset:** 300 sourced orders over six simulated months, 10 promotions, 638 reconciled stock balances, 12 posted refunds, 56 purchase-linked review fixtures and 6 return/refund plus separate replacement-purchase examples. Existing MODEVA design stays in place. [Setup, formulas and boundaries](docs/10-demo-data/TRANSACTION_DATA_SPEC.md) · [Actual simulated manifest](docs/10-demo-data/evidence/manifest.json).

**Phase10 validation before the QA harness: 78 unit / 278 integration / 164 Playwright Passed**, lint/typecheck/build/peers/audit on [exact-source CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51038209225) (`c7b85e5`). [Receipt](docs/09-development/evidence/phase10/validation.json): 354 source hashes and 103 runtime screenshots. [300-order report](docs/09-development/evidence/phase10/demo/report-1440.png). Later documentation/evidence preserves validated application sources.

The shared footer now includes **Contact and Opening Hours**, outline location/phone/mail/clock icons, working contact links and a responsive layout. [Details and validation](docs/09-development/FOOTER_CONTACT_GUIDE.md).

Choose **Men/Women** for matching recommendations; the featured collection and both hero portraits stay unchanged. Added 100 products: 45 menswear, 45 womenswear and 10 original connected unisex costume onesies, including superhero, dinosaur and cockroach designs. [Guide](docs/10-demo-data/COLLECTIONS_GUIDE.md).

The right hero portrait now shows an AI model in a light-blue dress, straw hat and black sunglasses. The left portrait remains byte-for-byte and visually unchanged. [Image source and prompt](docs/10-demo-data/hero-summer-dress.json).

**Catalogue and account demo ready:** 160 products, 11 categories, 638 SKUs, 50 fictional customers and 5 staff. Sourced AI garment images retain their colours and the selected MODEVA identity. A separately owned local database supports repeatable seeding; credentials stay private. [Guide](docs/10-demo-data/SHOWCASE_GUIDE.md) · [Image credits and prompts](docs/10-demo-data/ASSET_CREDITS.md).

**Collection release validation before the footer update: 75 unit / 273 Mongo / 164 browser Passed** on [exact-source CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51013208499) (`cbcd096`); [receipt](docs/09-development/evidence/collections/validation.json), 342 source hashes / 101 runtime screenshots. Later docs/evidence preserve validated sources.

![MODEVA collection recommendations — actual runtime](docs/09-development/evidence/collections/showcase/men-1440.png)

[Women](docs/09-development/evidence/collections/showcase/women-1440.png) · [Ten costume onesies](docs/09-development/evidence/collections/showcase/onesies-1440.png) · [Storefront](docs/09-development/evidence/collections/foundation/home-1440.png)

[Tiếng Việt](README.vi.md) · [Portfolio case study](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Brand implementation](docs/09-development/BRAND_REFRESH.md)

![MODEVA logo](designs/brand/logo-selected.png)

A fashion commerce and store operations portfolio built with Next.js, TypeScript and MongoDB. The selected white-and-blue identity applies across storefront, accounts, shopping and operational workspaces. Garments retain their original colours. This is a simulated learning project, not a live merchant.


[Mobile](docs/09-development/evidence/collections/foundation/home-390.png) · [Operations](docs/09-development/evidence/collections/accounts/workspace-1440.png) · [Selected design reference](designs/brand/interface-selected.png)

## Implemented scope

Accounts and scoped permissions; catalogue, sizes and variants; stock receipts and audited inventory adjustments; cart, quote, atomic checkout and mock payments; assigned order work, packing and sourced handoff/delivery; delivery disputes; COD collection/settlement; sourced completion, cancellation, returns and maker–checker refunds with durable recovery.

99 business route-method pairs and 2 health endpoints are implemented. The 112-operation/120-acceptance-criterion design remains partially implemented. Six roles, 24 collections and 368 model fields. No production bank/carrier integration or business acceptance is claimed.

## Run locally

Use the pinned Node 24/pnpm versions and Docker Desktop Linux containers. Install with `pnpm install --frozen-lockfile`, copy `.env.example` to `.env.local`, then follow the [implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md). For a new demo database: `pnpm db:up`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm db:verify`, `pnpm dev`. Existing databases use the additive feature bootstrap guides; redesigning the UI requires no data reset.

## Open the catalogue demo

After configuring the local environment and starting `pnpm db:up`, run `pnpm showcase:seed`, `pnpm showcase:verify`, then `pnpm showcase:dev`. Open `http://127.0.0.1:4700`; credentials are local in `.credentials/showcase.json`. Existing environment files and databases are preserved. Stock availability stays unknown until sourced stock flows are seeded. [Details and limits](docs/10-demo-data/SHOWCASE_GUIDE.md).

## Open the full transaction demo

Run `pnpm demo:seed`, `pnpm demo:verify`, `pnpm build`, then `pnpm demo:dev`; open <http://127.0.0.1:4800>. Private role accounts are in `.credentials/phase10.json`. This uses a separately owned local database and keeps the catalogue demo at port4700. `pnpm demo:export` exports the manifest, review fixtures and sourced replacement mappings to ignored `.demo-data/<database>/`. Completed replay is read-only; edited data is rejected without overwrite. [Guide](docs/10-demo-data/TRANSACTION_DATA_SPEC.md).

## Validation

`pnpm check`, `pnpm test:integration`, `pnpm build`; `pnpm verify:aftersales` executes the full browser regression and records actual screenshots. [GitHub CI](https://github.com/conghung1234/modeva-fashion-commerce/actions) runs the same chain on Ubuntu/Chromium. [Progress](PROGRESS.md) distinguishes current results from historical receipts.

## Next work

Continue Phase12 Change Management: at least3 simulated change requests with impact analysis, then implement and test at least1 with before/after trace. Dataset reviews are fixtures; the core review API and native full exchange remain deferred. Ten report definitions retain incomplete exchange/history/incoming coverage. Amendments, POS/social, production adapters, load/restore/deployment remain pending. See [next steps](NEXT_STEPS.md).

Previous identity release: **59 unit / 265 Mongo / 154 browser Passed**, lint/typecheck/build/peers/audit on [exact-source Ubuntu/Chromium CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093) (`7a3d716`). [Runtime receipt](docs/09-development/evidence/brand-refresh/validation.json): 292 source hashes and 89 actual screenshots. [CI receipt](docs/09-development/evidence/brand-refresh/ci.json). Subsequent documentation/evidence changes do not alter validated application sources.
