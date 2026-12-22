# MODEVA — Fashion & Everyday

The right hero portrait now shows an AI model in a light-blue dress, straw hat and black sunglasses. The left portrait remains byte-for-byte and visually unchanged. [Image source and prompt](docs/10-demo-data/hero-summer-dress.json).

**Catalogue and account demo ready:** 60 products, 8 categories, 238 SKUs, 50 fictional customers and 5 staff. Sourced AI garment images retain their colours and the selected MODEVA identity. A separately owned local database supports repeatable seeding; credentials stay private. [Guide](docs/10-demo-data/SHOWCASE_GUIDE.md) · [Image credits and prompts](docs/10-demo-data/ASSET_CREDITS.md).

**Current validation: 74 unit / 272 Mongo / 162 browser Passed** on [exact-source CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51007866018) (`add3b44`); [receipt](docs/09-development/evidence/hero-dress/validation.json), 324 source hashes / 95 runtime screenshots. Later docs/evidence preserve validated sources.

![MODEVA storefront — updated hero](docs/09-development/evidence/hero-dress/foundation/home-1440.png)

[Tiếng Việt](README.vi.md) · [Portfolio case study](docs/09-development/PORTFOLIO_CASE_STUDY.md) · [Brand implementation](docs/09-development/BRAND_REFRESH.md)

![MODEVA logo](designs/brand/logo-selected.png)

A fashion commerce and store operations portfolio built with Next.js, TypeScript and MongoDB. The selected white-and-blue identity applies across storefront, accounts, shopping and operational workspaces. Garments retain their original colours. This is a simulated learning project, not a live merchant.


[Mobile](docs/09-development/evidence/hero-dress/foundation/home-390.png) · [Operations](docs/09-development/evidence/hero-dress/accounts/workspace-1440.png) · [Selected design reference](designs/brand/interface-selected.png)

## Implemented scope

Accounts and scoped permissions; catalogue, sizes and variants; stock receipts and audited inventory adjustments; cart, quote, atomic checkout and mock payments; assigned order work, packing and sourced handoff/delivery; delivery disputes; COD collection/settlement; sourced completion, cancellation, returns and maker–checker refunds with durable recovery.

99 business route-method pairs and 2 health endpoints are implemented. The 112-operation/120-acceptance-criterion design remains partially implemented. Six roles, 24 collections and 368 model fields. No production bank/carrier integration or business acceptance is claimed.

## Run locally

Use the pinned Node 24/pnpm versions and Docker Desktop Linux containers. Install with `pnpm install --frozen-lockfile`, copy `.env.example` to `.env.local`, then follow the [implementation contract](docs/09-development/IMPLEMENTATION_CONTRACT.md). For a new demo database: `pnpm db:up`, `pnpm db:migrate`, `pnpm db:seed`, `pnpm db:verify`, `pnpm dev`. Existing databases use the additive feature bootstrap guides; redesigning the UI requires no data reset.

## Open the catalogue demo

After configuring the local environment and starting `pnpm db:up`, run `pnpm showcase:seed`, `pnpm showcase:verify`, then `pnpm showcase:dev`. Open `http://127.0.0.1:4700`; credentials are local in `.credentials/showcase.json`. Existing environment files and databases are preserved. Stock availability stays unknown until sourced stock flows are seeded. [Details and limits](docs/10-demo-data/SHOWCASE_GUIDE.md).

## Validation

`pnpm check`, `pnpm test:integration`, `pnpm build`; `pnpm verify:aftersales` executes the full browser regression and records actual screenshots. [GitHub CI](https://github.com/conghung1234/modeva-fashion-commerce/actions) runs the same chain on Ubuntu/Chromium. [Progress](PROGRESS.md) distinguishes current results from historical receipts.

## Next work

Continue the transaction demo: 300 orders over six simulated months, 10 promotions and sourced stock, payment, cancellation and return flows. This first part seeds no orders, inventory, money or promotions; the complete demo requirement remains open. Ten report definitions exist, with exchange/history/incoming coverage still incomplete. Full exchanges, amendments, POS/social and full UAT/load/restore/deployment remain pending. See [next steps](NEXT_STEPS.md).

Previous identity release: **59 unit / 265 Mongo / 154 browser Passed**, lint/typecheck/build/peers/audit on [exact-source Ubuntu/Chromium CI](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/50989553093) (`7a3d716`). [Runtime receipt](docs/09-development/evidence/brand-refresh/validation.json): 292 source hashes and 89 actual screenshots. [CI receipt](docs/09-development/evidence/brand-refresh/ci.json). Subsequent documentation/evidence changes do not alter validated application sources.
