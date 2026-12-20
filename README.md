# MODEVA — Fashion E-commerce & Store Management System

A simulated software development project for a **Business Analyst Intern portfolio**, focused on business analysis, requirements traceability, and evidence-based delivery.

**Current status:** Phase 1, Phase 2, Phase 3 (P03-01…06), P04-01, and P04-02 have completed internal deliverables and review. P04-01 adds ID conventions, a BRD refining the existing 10 business requirements, and a proposed MVP retaining all catalogue release decisions; P04-02 adds SRS/FRD, an analysis data dictionary, CRUD and permissions for six roles. P04-03 and the rest of Phase 4 have not started. Process analysis includes 15 simulated process overviews, 12 gaps/improvements, six proto-personas, three customer journeys, and a viewable system context. Detailed analysis now covers all 15 processes with 30 editable AS-IS/TO-BE BPMN files, 60 SVG/PNG previews, and 15 descriptions. The 12 gaps/improvements now have a complete process coverage matrix and proposed action plans. The 80-requirement catalogue remains proposed (59 need clarification), with 24 unresolved questions (8 partially clarified, 16 Open). Application development, product testing, and the Phase 8 gate have not started; there is no live demo.

MODEVA is a fictional Vietnamese fashion store. The project will examine fragmented sales channels, inventory by size and color, order handling, promotions, returns, and management reporting. Stakeholders, survey data, and business figures will be explicitly identified as simulated.

The original execution contract is preserved in [the master prompt](docs/project-control/MASTER_PROMPT.txt). Project boundaries are documented in [the scope](docs/01-project-initiation/PROJECT_SCOPE.md); later user instructions and bounded part prompts take precedence. Work proceeds in separate user-requested turns. With the user's renewed Git authorization, completed, checked increments are committed and pushed immediately. Application development is gated on completion of analysis, design, and Phase 8 review.

## Project records

- [Vietnamese overview](README.vi.md)
- [Environment and GitHub checks](docs/project-control/ENVIRONMENT_CHECK.md)
- [Decision log](DECISION_LOG.md)
- [Assumptions](ASSUMPTIONS.md)
- [Progress](PROGRESS.md) and [next part](NEXT_STEPS.md)
- [Project overview](docs/01-project-initiation/PROJECT_OVERVIEW.md)
- [Project charter](docs/01-project-initiation/PROJECT_CHARTER.md)
- [Business case](docs/01-project-initiation/BUSINESS_CASE.md)
- [Problem statement](docs/01-project-initiation/PROBLEM_STATEMENT.md)
- [Business objectives](docs/01-project-initiation/BUSINESS_OBJECTIVES.md)
- [Project scope](docs/01-project-initiation/PROJECT_SCOPE.md)
- [P01-01 review and limitations](docs/project-control/REVIEW_P01_01.md)
- [Stakeholder register](docs/01-project-initiation/STAKEHOLDER_REGISTER.md)
- [Stakeholder analysis](docs/01-project-initiation/STAKEHOLDER_ANALYSIS.md)
- [Power-interest matrix](docs/01-project-initiation/POWER_INTEREST_MATRIX.md)
- [RACI matrix](docs/01-project-initiation/RACI_MATRIX.md)
- [P01-02 review and limitations](docs/project-control/REVIEW_P01_02.md)
- [Work breakdown structure](docs/01-project-initiation/WBS.md) and [timeline](docs/01-project-initiation/PROJECT_TIMELINE.md)
- [Risk register](docs/01-project-initiation/RISK_REGISTER.md)
- [Assumptions and constraints](docs/01-project-initiation/ASSUMPTIONS_CONSTRAINTS.md)
- [Success metrics and measurement plan](docs/01-project-initiation/SUCCESS_METRICS.md)
- [Glossary](docs/01-project-initiation/GLOSSARY.md)
- [Feasibility analysis](docs/01-project-initiation/FEASIBILITY_ANALYSIS.md)
- [Phase 1 coverage review and limitations](docs/project-control/REVIEW_P01_03.md)
- [Elicitation plan](docs/02-requirement-elicitation/ELICITATION_PLAN.md)
- [Interview question bank](docs/02-requirement-elicitation/INTERVIEW_QUESTIONS.md)
- [P02-01 review](docs/project-control/REVIEW_P02_01.md)

## AI assistance disclosure

This is an AI-assisted learning and portfolio project, not evidence of employment or delivery for a real client. The owner must review the artifacts, practice the analysis, and understand the implementation before presenting the portfolio. Only actually executed checks will be reported as passed.

## Elicitation records (simulated)

- [Owner](docs/02-requirement-elicitation/interviews/INT-001.md), [manager](docs/02-requirement-elicitation/interviews/INT-002.md), [sales](docs/02-requirement-elicitation/interviews/INT-003.md) source records
- [Warehouse](docs/02-requirement-elicitation/interviews/INT-004.md), [order operations](docs/02-requirement-elicitation/interviews/INT-005.md), [customer](docs/02-requirement-elicitation/interviews/INT-006.md) source records
- Meeting minutes: [1](docs/02-requirement-elicitation/meetings/MTG-001.md), [2](docs/02-requirement-elicitation/meetings/MTG-002.md), [3](docs/02-requirement-elicitation/meetings/MTG-003.md)
- [Five requirement conflicts and recommendations](docs/02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md)
- [Candidate needs and source map](docs/02-requirement-elicitation/CANDIDATE_SOURCE_MAP.md)
- [Open questions](docs/02-requirement-elicitation/OPEN_QUESTIONS_LOG.md)
- [P02-02 review and limitations](docs/project-control/REVIEW_P02_02.md)
- [P02-03 review and limitations](docs/project-control/REVIEW_P02_03.md)
- [Survey questionnaire and codebook](docs/02-requirement-elicitation/SURVEY_QUESTIONNAIRE.md)
- [Synthetic CSV](docs/02-requirement-elicitation/survey-data.csv), [results computed from CSV](docs/02-requirement-elicitation/SURVEY_RESULTS.md), and [summary JSON](docs/02-requirement-elicitation/survey-summary.json)
- [Simulated observation notes](docs/02-requirement-elicitation/OBSERVATION_NOTES.md)
- [Simulated workshop notes](docs/02-requirement-elicitation/WORKSHOP_NOTES.md)
- [Pain point analysis](docs/02-requirement-elicitation/PAIN_POINT_ANALYSIS.md)
- [P02-04 review and Phase 2 coverage](docs/project-control/REVIEW_P02_04.md)

These are authored simulations, not interactions with real customers. The 21 source candidates remain trace records; catalogue requirements have separate proposed priorities and statuses. Eight of 24 issues are Partially clarified — Proposed, 16 are Open, and none Closed. Requirements and business targets have not been approved or validated by a real business.

From the repository root, run `python -X utf8 scripts/survey_pipeline.py --check` to verify data and report consistency, and `python -X utf8 scripts/check_documents.py` to check local links, IDs, and encoding. These standard-library scripts were run with Python 3.14. The pipeline's `--write` option regenerates CSV/JSON/report from the documented seed and weights; it does not collect new responses. See the questionnaire and review for limitations; these checks are not product tests.

- [Requirements catalogue](docs/02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) and [canonical CSV](docs/02-requirement-elicitation/requirements-catalogue.csv)
- [MoSCoW decisions and deferral impacts](docs/02-requirement-elicitation/MOSCOW_PRIORITIZATION.md)
- [P02-05 review and full Phase 2 coverage](docs/project-control/REVIEW_P02_05.md)

Run `python -X utf8 scripts/requirements_pipeline.py --check` to validate the CSV, source links, dependency/parent traces, and both generated views. Edit the CSV and run `--write` to regenerate the catalogue and MoSCoW together. These are documentation checks, not implementation or product test evidence. Continue with P04-03 only when requested.

## Process analysis (simulated)

- [Process register and BPMN conventions](docs/03-business-process-analysis/PROCESS_REGISTER.md), [AS-IS/TO-BE overview and RCA](docs/03-business-process-analysis/PROCESS_ANALYSIS.md)
- [Gaps and improvements](docs/03-business-process-analysis/GAP_ANALYSIS.md)
- [Proto-personas](docs/03-business-process-analysis/PERSONAS.md), [customer journeys](docs/03-business-process-analysis/CUSTOMER_JOURNEY.md)
- [System boundary](docs/03-business-process-analysis/SYSTEM_BOUNDARY.md), [context PNG](diagrams/architecture/context.png), [SVG](diagrams/architecture/context.svg), [Mermaid](diagrams/architecture/context.mmd)
- [P03-01 review and limits](docs/project-control/REVIEW_P03_01.md)

Run `python -X utf8 scripts/process_pipeline.py --check`, `python -X utf8 scripts/check_process_artifacts.py`, and `python -X utf8 scripts/render_context.py --check` for the process views, cross-document traces, and context artifacts. The renderer uses Pillow and Windows Segoe UI fonts; it was run with Pillow 12.3.0. Use the respective `--write` option after editing the JSON source. These scripts create/check documentation, not an application or BPMN execution result. The context is not a BPMN diagram. Detailed AS-IS/TO-BE files for PROC-001…009 are complete for internal review; PROC-010…015 remain Planned (18/30 BPMN files, 9/15 detailed descriptions).

- Detailed simulated processes: [account access](docs/03-business-process-analysis/processes/PROC-001.md), [product selection](docs/03-business-process-analysis/processes/PROC-002.md), [cart](docs/03-business-process-analysis/processes/PROC-003.md)
- [P03-02 review and evidence](docs/project-control/REVIEW_P03_02.md), [BPMN tools and reproduction commands](docs/project-control/BPMN_TOOLING.md)

Each published XML/BPMNDI pair passed cached-XSD validation and local bpmn-js Modeler import, label edit/save/reimport, move/undo, and roundtrip checks with zero warnings. SVG/PNG previews were visually reviewed. Run `./scripts/check_bpmn_schema.ps1`, `python -X utf8 scripts/check_bpmn_documents.py`, and `node scripts/bpmn_editor_qa.cjs --check` after preparing the local tool cache and browser dependencies as documented. Direct OMG schema downloads returned HTTP403; the pinned bpmn-moddle schema mirror and its verification limits are documented in the tooling/review. These are non-executable process documents; application and workflow execution tests remain Not Run.

- P03-03 simulated detail: [order placement](docs/03-business-process-analysis/processes/PROC-004.md), [payment/COD](docs/03-business-process-analysis/processes/PROC-005.md), [order confirmation](docs/03-business-process-analysis/processes/PROC-006.md)
- [P03-03 review, source trace, and limitations](docs/project-control/REVIEW_P03_03.md)

P03-03 adds 34 expected business scenarios covering resubmission, shared-stock commitment, late or uncertain mock payment, version changes, and pending handoffs. Order, payment, inventory, delivery, and pending-work meanings remain separate; no real money is processed. These expected scenarios are documentation, not 34 passed product tests. Next requested part: P04-03 (Use Case Diagram and the first 13 Use Case Specifications).

- P03-04 simulated detail: [inventory commitment/release](docs/03-business-process-analysis/processes/PROC-007.md), [packing/delivery](docs/03-business-process-analysis/processes/PROC-008.md), [cancellation](docs/03-business-process-analysis/processes/PROC-009.md)
- [P03-04 review, cross-process checks, and limitations](docs/project-control/REVIEW_P03_04.md)

P03-04 adds 38 expected scenarios for the last SKU, conditional release/restocking, uncertain handoff, delivery failure/disputes, invalid cancellation, and repeated or late results. A cancellation request does not prove cancellation, returned stock is not automatically sellable, and delivery does not prove COD settlement. These remain simulated process documents; application/workflow execution tests are Not Run.

- P03-05 simulated detail: [returns/refunds](docs/03-business-process-analysis/processes/PROC-010.md), [stock receiving/inspection](docs/03-business-process-analysis/processes/PROC-011.md), [product management](docs/03-business-process-analysis/processes/PROC-012.md)
- [P03-05 review, checks, and limitations](docs/project-control/REVIEW_P03_05.md)

P03-05 adds 39 expected scenarios: unavailable replacement sizes, faulty/partially received goods, partial or uncertain refunds, duplicate SKUs, asset provenance, and historical prices. Received goods require inspection before being sellable; refunds have their own verified source and authority. There are 132 expected scenarios across the four detailed-process parts, not passed product tests. The remaining process details were completed in P03-06 below; no application code or Phase 8 gate has run.

- P03-06 simulated detail: [promotions/pricing/quota](docs/03-business-process-analysis/processes/PROC-013.md), [management reporting](docs/03-business-process-analysis/processes/PROC-014.md), [store sales](docs/03-business-process-analysis/processes/PROC-015.md)
- [Completed gap coverage](docs/03-business-process-analysis/GAP_ANALYSIS.md) and [12 proposed improvement action plans](docs/03-business-process-analysis/PROCESS_IMPROVEMENTS.md)
- [P03-06 and Phase 3 review](docs/project-control/REVIEW_P03_06.md)

P03-06 adds 42 expected scenarios, bringing the total to 174 across the five detailed-process parts. Shared SKU/voucher commitment, uncertain money/handoffs, reporting grain/period/coverage, and full-scope features remain explicit. All 30 BPMN documents passed compatible Modeler checks with zero warnings; these are documentation checks, not product tests. Improvements are proposed, implementation has not started, and policy/questions remain unresolved. P04-01 and P04-02 deliverables are listed below; P04-03 has not started.

- P04-01: [ID conventions](docs/04-requirements-specification/ID_CONVENTIONS.md), [BRD](docs/04-requirements-specification/BRD.md), [proposed MVP/full-scope plan](docs/04-requirements-specification/MVP_SCOPE.md)
- [P04-01 review and validation limits](docs/project-control/REVIEW_P04_01.md)

The 80 catalogue IDs, original sources, parent/dependency traces, priorities, statuses and release decisions remain unchanged; only the 10 BR validation approaches were refined from Phase 3. The proposed MVP has 31 core FR in 10 capability groups, plus 11 retained after-core/conditional records with reasons, workarounds and return conditions. The BRD includes 30 illustrative business situations, not passed product tests or new stakeholder research. Neither scope approval nor a 400-hour fit is established.

Edit the catalogue CSV for canonical requirement fields, `business-requirements.json` for BRD refinements, and `mvp-scope.json` for scope rationales. Run `python -X utf8 scripts/brd_pipeline.py --write` and `python -X utf8 scripts/mvp_pipeline.py --write` to regenerate their views, or `--check` to validate them. These documentation tools do not approve requirements or implement the application.

- P04-02: [SRS](docs/04-requirements-specification/SRS.md), [FRD](docs/04-requirements-specification/FRD.md), [analysis data dictionary](docs/04-requirements-specification/DATA_DICTIONARY.md), [CRUD matrix](docs/04-requirements-specification/CRUD_MATRIX.md), [role/permission matrix](docs/04-requirements-specification/ROLE_PERMISSION_MATRIX.md)
- [P04-02 review, checks and outstanding policy](docs/project-control/REVIEW_P04_02.md)

P04-02 retains 41 FR and 15 NFR, with 123 expected verification directions, 46 logical data concepts (214 business fields plus six shared field definitions), and 86 actions across six roles. These are simulated Draft/Proposed specifications, not product test results or approved access grants. Quantitative performance and recovery acceptance remains blocked by OQ-021/022; no SLA/RPO/RTO is invented. All original catalogue/Phase 1–3 and P04-01 sources remain unchanged this turn.

Edit `system-requirements.json`, `functional-details.json`, `analysis-data-model.json`, or `access-policy.json` in `docs/04-requirements-specification/`. Regenerate with `python -X utf8 scripts/specification_pipeline.py --document srs --write`, replacing `srs` with `frd`, `data`, `crud`, or `permissions` as appropriate; use `--check` to validate each view. No application code has been started.
