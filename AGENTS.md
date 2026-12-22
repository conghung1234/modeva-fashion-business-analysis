<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## MODEVA project context and review

Group commits around meaningful completed features, important fixes or reviewable
deliverables, including their related tests and documentation. Avoid tiny commits
per file or command. Push each completed meaningful milestone promptly. This is a
prospective preference: do not squash, reset, rewrite history or force-push unless
the user explicitly requests it.

Read the latest entries in `PROGRESS.md` and `NEXT_STEPS.md`, then
`docs/09-development/IMPLEMENTATION_CONTRACT.md` and the guide for the assigned
phase before changing business behaviour. Historical snapshots remain historical;
the user's latest instructions define the authorized scope.

Keep requirement IDs, the Mongo data model, OpenAPI and permission matrix as the
canonical sources for their respective concerns. Do not infer new fields,
endpoints, business authority or source evidence from example payloads. Record a
concrete conflict or missing policy and its impact instead of silently choosing a
different contract.

Use `docs/09-development/AI_REVIEW_PROTOCOL.md` when reviewing meaningful changes:
trace a requirement to its consumer, challenge it with a counterexample, read the
actual test assertions, and record the disposition. For critical writes, consider
current authorization, assignment, source coverage, competing commands, rollback
and response loss. Tests should observe behaviour or effects, not mirror source
text. Self-review is not independent QA or business acceptance.

Preserve existing data, original prompts, design sources and historical evidence.
Use owned generated test databases for destructive fixtures. Keep secrets and
credentials out of tracked files, logs and artifacts. Report documentation
checks, runtime tests, CI and business outcomes separately; simulated targets are
not measured business results. Complete the checks appropriate to the change and
keep the bilingual README and progress accurate before reporting completion.
