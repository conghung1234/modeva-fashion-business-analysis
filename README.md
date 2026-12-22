# MODEVA — Fashion & Everyday

Source-backed reporting is available at `/van-hanh/bao-cao`: ten definitions, scoped summary/source APIs, as-of rules and cursor pagination. Return/repeat-customer ratios remain unknown without complete exchange/history coverage; stock incoming remains unknown. Missing producer coverage is never reported as zero. [Guide](docs/09-development/REPORTING_GUIDE.md).

**Current validation: 70 unit / 268 Mongo / 158 browser Passed** on [exact-source CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50995334474) (`78509db`); [receipt](docs/09-development/evidence/reporting/validation.json), 302 source hashes / 91 runtime screenshots. Later docs/evidence preserve the same source hashes.

![MODEVA source-backed reporting](docs/09-development/evidence/reporting/accounts/reports/report-1440.png)


[Tiếng Việt](README.vi.md) · [Portfolio case study](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Brand implementation](docs/09-development/BRAND_REFRESH.md)

![MODEVA logo](designs/brand/logo-selected.png)

A fashion commerce and store operations portfolio built with Next.js, TypeScript and MongoDB. The selected white-and-blue identity applies across storefront, accounts, shopping and operational workspaces. Garments retain their original colours. This is a simulated learning project, not a live merchant.

![MODEVA storefront — actual runtime](docs/09-development/evidence/brand-refresh/foundation/home-1440.png)

[Mobile](docs/09-development/evidence/brand-refresh/foundation/home-390.png) · [Operations](docs/09-development/evidence/brand-refresh/accounts/workspace-1440.png) · [Selected design reference](designs/brand/interface-selected.png)

## Implemented scope

Accounts and scoped permissions; catalogue, sizes and variants; stock receipts and audited inventory adjustments; cart, quote, atomic checkout and mock payments; assigned order work, packing and sourced handoff/delivery; delivery disputes; COD collection/settlement; sourced completion, cancellation, returns and maker–checker refunds with durable recovery.

99 business route-method pairs and 2 health endpoints are implemented. The 112-operation/120-acceptance-criterion design remains partially implemented. Six roles, 24 collections and 368 model fields. No production bank/carrier integration or business acceptance is claimed.

## Run locally

Use the pinned Node 24/pnpm versions and Docker Desktop Linux containers. Install with `pnpm install --frozen-lockfile`, copy `.env.example` to `.env.local`, then follow the [implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md). For a new demo database: `pnpm db:up`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm db:verify`, `pnpm dev`. Existing databases use the additive feature bootstrap guides; redesigning the UI requires no data reset.

## Validation

`pnpm check`, `pnpm test:integration`, `pnpm build`; `pnpm verify:aftersales` executes the full browser regression and records actual screenshots. [GitHub CI](https://github.com/conghung1234/modeva-fashion-commerce/actions) runs the same chain on Ubuntu/Chromium. [Progress](PROGRESS.md) distinguishes current results from historical receipts.

## Next work

Complete exchange/history/incoming coverage for reports, then production adapters and full UAT/load/restore/deployment. Full exchanges, general multi-revision commercial amendments, POS and social integrations remain pending. See [next steps](NEXT_STEPS.md).

Previous identity release: **59 unit / 265 Mongo / 154 browser Passed**, lint/typecheck/build/peers/audit on [exact-source Ubuntu/Chromium CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093) (`7a3d716`). [Runtime receipt](docs/09-development/evidence/brand-refresh/validation.json): 292 source hashes and 89 actual screenshots. [CI receipt](docs/09-development/evidence/brand-refresh/ci.json). Subsequent documentation/evidence changes do not alter validated application sources.
