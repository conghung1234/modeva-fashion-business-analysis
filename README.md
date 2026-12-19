# MODEVA — Fashion E-commerce & Store Management System

A simulated software development project for a **Business Analyst Intern portfolio**, focused on business analysis, requirements traceability, and evidence-based delivery.

**Current status:** Phase 1 and Phase 2 through P02-05 have completed internal deliverables and review. The catalogue contains 80 simulated requirements (10 BR, 9 SHR, 41 FR, 15 NFR, 5 TR): 21 Proposed and 59 Needs clarification. All 12 Phase 2 artifact types are present, with 24 open-question records (8 partially clarified, 16 Open, none Closed). Core priorities and capacity remain proposed; business assumptions and outcomes remain unverified. P03-01 process analysis is in progress. Application development, product testing, and the Phase 8 gate have not started; there is no live demo yet.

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

Run `python -X utf8 scripts/requirements_pipeline.py --check` to validate the CSV, source links, dependency/parent traces, and both generated views. Edit the CSV and run `--write` to regenerate the catalogue and MoSCoW together. These are documentation checks, not implementation or product test evidence. Continue with P03-01 only when requested.
