# MODEVA — Fashion & Everyday

Prompt7 regression and handover scope, access rules and outstanding financial activation are documented in the [storefront handover](docs/09-development/STOREFRONT_HANDOVER.md).

Owner-supplied personal MoMo QR now appears on owned orders with a copyable memo and a deduplicated, audited customer notification. Orders remain simulated: do not transfer real money. Real receipt confirmation is not implemented; see the [contract and remaining Prompt6 work](docs/09-development/MOMO_TRANSFER_GUIDE.md).

![MODEVA logo](designs/brand/logo-selected.png)

[English](README.md) · [Tiếng Việt](README.vi.md) · [Documentation hub](docs/14-github-portfolio/README.md) · [Live website](https://modeva-demo.onrender.com)

<a id="overview"></a>

## Project overview

A fashion commerce and store operations project that connects business analysis to a working Next.js/MongoDB application. Follow a requirement through a business rule, API, transaction and test. This is a self-directed project with simulated research and transaction data, not commissioned client work.

<a id="live"></a>

## Live demo

[Open MODEVA](https://modeva-demo.onrender.com). Render Docker + Atlas; the owner supplied a successful Live deployment. The hosted origin configuration has been corrected and customer registration/sign-in checked online. Technical administrators can inspect aggregate account activity; see [scope, validation and remaining limits](docs/09-development/CUSTOMER_AUTH_GUIDE.md). Browsing is the public entry point; no working public staff credentials or real payment integration are claimed.

Shopping pages and cart/checkout now require a current account. Sign-in returns to the requested internal page and keeps eligible shopping choices; see the [navigation contract and verification limits](docs/09-development/GATED_SHOPPING_GUIDE.md).

The homepage now previews up to four featured products and four choices per men’s/women’s collection, with links to the full catalogue. Customer copy is clearer while keeping the trial-payment and not-open-for-sale disclosures; see the [presentation contract and validation limits](docs/09-development/STOREFRONT_PRESENTATION_GUIDE.md).

Seven public information pages now cover MODEVA, contact, shopping, delivery, size exchanges, trial payments and privacy. They preserve existing publications, use the owner-approved 30-day size-exchange conditions when no publication exists, and explain current feature limits. See the [content contract](docs/09-development/STOREFRONT_INFORMATION_GUIDE.md) and [reference scope](docs/09-development/STOREFRONT_INFORMATION_SOURCES.md).

<a id="business-problem"></a>

New registrations use the owner's agreed email/password rules, confirmation and
inline Vietnamese errors; existing credentials keep working. See the
[current credential contract and verification limits](docs/09-development/AUTH_CREDENTIAL_POLICY.md).

## Business problem

Manual messages and spreadsheets can separate product variants, stock promises, order work and payment records. The analysis asks how a small store can avoid contradictory commitments and explain each stock or money movement. These are [modelled problems](docs/01-project-initiation/PROBLEM_STATEMENT.md), not measured losses.

<a id="solution"></a>

## Proposed solution

One catalogue by SKU, atomic checkout, scoped operational tasks and sourced stock/payment events. Delivery, cash collection, settlement and completion remain separate decisions; missing evidence stays unknown.

<a id="ba-role"></a>

## My role as Business Analyst

Self-directed BA work: frame scope and stakeholders; model AS-IS/TO-BE; write BRD/SRS, rules, stories and acceptance criteria; trace design to tests; analyse changes and document gaps. Implementation and document drafting used AI assistance. No independent stakeholder interviews or business sign-off are represented as completed.

<a id="scope"></a>

## Project scope

Six roles; catalogue/accounts, stock/inventory, cart/quote/checkout, order work, delivery disputes, COD, cancellations, returns/refunds and ten sourced report definitions. The design has 112 API operations; implementation covers 99 business route-method pairs plus two health endpoints. Native exchange, review moderation, POS and other gaps remain [explicit](docs/13-deployment-handover/KNOWN_ISSUES.md).

<a id="approach"></a>

## Business analysis approach

Simulated elicitation → problem/objective mapping → MoSCoW and MVP → process alternatives and decision tables → canonical model/API/permission contracts → implementation and counterexample tests. [Read a worked example](docs/14-github-portfolio/CASE_STUDY.md).

<a id="sdlc"></a>

## SDLC process

Initiation → elicitation → process analysis → requirements/rules → system/UI design → review gate → incremental development → demo data → QA → change management → deployment/handover → repository presentation. [Plan](PROJECT_PLAN.md) · [progress](PROGRESS.md).

<a id="stakeholders"></a>

## Stakeholders

Customer/Guest browse and buy; Sales coordinate assigned orders; Warehouse controls physical stock; Store Manager handles conditional approvals/reports; Admin manages technical access. These are distinct roles in the [stakeholder analysis](docs/01-project-initiation/STAKEHOLDER_ANALYSIS.md) and [permission matrix](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md).

<a id="requirements"></a>

## Key business requirements

Identify size/colour by SKU; check available stock Q−R before commitment; preserve the accepted order price/address snapshot; separate role/purpose/assignment; reconcile COD gross/fee/net; trace each report to its source and cutoff. [BRD](docs/04-requirements-specification/BRD.md) · [SRS](docs/04-requirements-specification/SRS.md).

<a id="as-is-to-be"></a>

## AS-IS & TO-BE preview

AS-IS: staff compile customer requests manually. TO-BE: customers maintain a cart and review a quote before atomic checkout. A quote is not a stock reservation. [Process analysis](docs/03-business-process-analysis/processes/PROC-003.md).

<a id="bpmn"></a>

## BPMN preview

[AS-IS editable BPMN](diagrams/bpmn/PROC-003/as-is.bpmn) · [TO-BE editable BPMN](diagrams/bpmn/PROC-003/to-be.bpmn) · [all processes](docs/03-business-process-analysis/PROCESS_REGISTER.md).

<details><summary>AS-IS / TO-BE</summary>


![AS-IS process](diagrams/bpmn/PROC-003/as-is.svg)

![TO-BE process](diagrams/bpmn/PROC-003/to-be.svg)


</details>

<a id="use-cases"></a>

## Use case diagram

[Editable UML](diagrams/uml/use-cases.puml) · [use case specifications](docs/04-requirements-specification/use-cases.json).

<details><summary>Use cases</summary>


![Use case design](diagrams/uml/use-cases.svg)


</details>

<a id="erd"></a>

## ERD preview

The ERD is a conceptual view; MongoDB uses the [canonical 24-collection model](docs/06-system-design/mongo-data-model.json), not SQL foreign keys. [Editable diagram](diagrams/erd/database-overview.mmd).

<details><summary>Data model</summary>


![Database design](diagrams/erd/database-overview.svg)


</details>

<a id="ui-ux"></a>

## UI/UX preview

Selected white/blue identity; native garment colours; responsive collection filters. [Wireframes](designs/wireframes/customer-purchase/README.md) · [interactive prototype sources](designs/prototypes/README.md) · [selected reference](designs/brand/interface-selected.png).

<a id="website-screenshots"></a>

## Website screenshots

Actual HTTPS container run; seeded simulated data, not a design mockup or a live-site screenshot. [Mobile](docs/09-development/evidence/phase13/container-home-390.png) · [collection](docs/09-development/evidence/phase13/showcase/women-1440.png).

<details open><summary>Storefront / Trang chủ</summary>


![Actual MODEVA runtime](docs/09-development/evidence/phase13/container-home-1440.png)


</details>

<a id="dashboard"></a>

## Dashboard screenshots

Actual Manager report over 300 simulated orders with source drill-down. This proves the fixture result, not commercial revenue or a completed real-world business pilot.

<details><summary>Manager report / Báo cáo</summary>


![Manager report runtime](docs/09-development/evidence/phase13/demo/report-1440.png)


</details>

<a id="features"></a>

## Key features

Atomic stock reservation and order creation; durable retry after lost responses; source-aware order/dispute/COD/refund work; explicit own saved-address selection; report definitions with incomplete coverage exposed. [Implementation guides](docs/09-development/IMPLEMENTATION_CONTRACT.md).

<a id="stack"></a>

## Technology stack

Next.js App Router, React, TypeScript, MongoDB replica set/native driver, Argon2, iron-session, Vitest, Playwright, Docker, GitHub Actions, Render and Atlas. Exact pinned versions are in [package.json](package.json) and [lockfile](pnpm-lock.yaml).

<a id="documentation"></a>

## Documentation index

Open an artifact directly; [repository map](docs/14-github-portfolio/REPOSITORY_MAP.md) explains the retained folder structure.

[BRD](docs/04-requirements-specification/BRD.md) | [SRS](docs/04-requirements-specification/SRS.md) | [BPMN](docs/03-business-process-analysis/PROCESS_REGISTER.md) | [Use Cases](docs/04-requirements-specification/use-cases.json) | [User Stories](docs/04-requirements-specification/web-core-stories.json) | [Business Rules](docs/04-requirements-specification/BUSINESS_RULES_CATALOGUE.md) | [RTM](docs/04-requirements-specification/RTM.md) | [Wireframes](designs/wireframes/customer-purchase/README.md) | [ERD](diagrams/erd/README.md) | [Test Cases](docs/13-deployment-handover/TEST_CASES.md) | [UAT](docs/13-deployment-handover/UAT_PLAN.md) | [Change Requests](docs/12-change-management/CHANGE_REQUESTS.md)


[Website demo](https://modeva-demo.onrender.com) · [Evidence guide](docs/14-github-portfolio/EVIDENCE_GUIDE.md) · [Asset credits](ASSET_CREDITS.md)

<a id="testing"></a>

## Testing summary

Last fully verified release evidence: **92 unit / 284 integration / 170 browser tests**, six HTTPS container check groups; 141 QA cases Passed / nine Blocked and 14/15 simulated UAT journeys Passed. [Exact-source CI 30e225d](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51063479331). Later auto-deploy CI e8ce730 passed application QA but failed the container smoke gate; it is not a green release. [Current checks](https://github.com/conghung1234/modeva-fashion-commerce/actions).

<a id="installation"></a>

## Installation guide

Use the pinned Node/pnpm versions and Docker Desktop. Follow [installation](docs/13-deployment-handover/INSTALLATION_GUIDE.md) and [environment setup](docs/13-deployment-handover/ENVIRONMENT_SETUP_GUIDE.md). Run `pnpm install --frozen-lockfile`; keep secrets in ignored local files. Never seed/reset an occupied Atlas database.

<a id="demo"></a>

## Demo instructions

Public visitors can browse the live catalogue. For a new, owned local environment follow the [catalogue setup](docs/10-demo-data/SHOWCASE_GUIDE.md) or [full transaction dataset](docs/10-demo-data/TRANSACTION_DATA_SPEC.md); credentials are generated privately, never published in README. Full dataset: 160 products, 638 SKUs, 300 simulated orders. [Customer manual](docs/13-deployment-handover/USER_MANUAL_CUSTOMER.md).

<a id="lessons"></a>

## Lessons learned

A readable state is not proof of an economic event. Unknown money stays unknown; tests need meaningful data rather than an empty query; technical evidence must be tied to its source commit. [Lessons](docs/13-deployment-handover/LESSONS_LEARNED.md).

<a id="roadmap"></a>

## Future roadmap

Phase 14 presents existing work. Phase 15 exports and Phase 16 CV/interview materials wait for the owner; Phase 17 final audit is still ahead. Requested storefront/account/policy/MoMo-QR improvements remain unimplemented and paused. Native exchange, load and offsite recovery also remain open. [Next steps](NEXT_STEPS.md).

<a id="ai"></a>

## AI assistance disclosure

The owner selected the business direction and visual identity; AI assisted analysis drafts, diagrams, code and validation. Evidence comes from actual files, command results and CI, not independent business acceptance. Simulated interviews/data and AI fashion images are labelled in their sources. No business growth or employer experience is fabricated.
