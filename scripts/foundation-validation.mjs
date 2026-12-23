// Executes the real local checks; documentation/source checks are recorded separately by the gate.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const qa = ["phase11", "phase12", "phase13"].includes(process.env.MODEVA_VALIDATION_RELEASE);
const qaRelease = process.env.MODEVA_VALIDATION_RELEASE;
const aftersales = process.env.MODEVA_VALIDATION_PART === "P09-16";
const cancellations = aftersales || process.env.MODEVA_VALIDATION_PART === "P09-15";
const completion = cancellations || process.env.MODEVA_VALIDATION_PART === "P09-14";
const cod = completion || process.env.MODEVA_VALIDATION_PART === "P09-13";
const disputes = cod || process.env.MODEVA_VALIDATION_PART === "P09-12";
const delivery = disputes || process.env.MODEVA_VALIDATION_PART === "P09-11";
const fulfillment = delivery || process.env.MODEVA_VALIDATION_PART === "P09-10";
const orders = fulfillment || process.env.MODEVA_VALIDATION_PART === "P09-09";
const payments = orders || process.env.MODEVA_VALIDATION_PART === "P09-08";
const checkout = payments || process.env.MODEVA_VALIDATION_PART === "P09-07";
const cart = checkout || process.env.MODEVA_VALIDATION_PART === "P09-06";
const inventory = cart || process.env.MODEVA_VALIDATION_PART === "P09-05";
const stock = inventory || process.env.MODEVA_VALIDATION_PART === "P09-04";
const catalogue = stock || process.env.MODEVA_VALIDATION_PART === "P09-03";
const accounts = catalogue || process.env.MODEVA_VALIDATION_PART === "P09-02";
const part = aftersales ? "P09-16" : cancellations ? "P09-15" : completion ? "P09-14" : cod ? "P09-13" : disputes ? "P09-12" : delivery ? "P09-11" : fulfillment ? "P09-10" : orders ? "P09-09" : payments ? "P09-08" : checkout ? "P09-07" : cart ? "P09-06" : inventory ? "P09-05" : stock ? "P09-04" : catalogue ? "P09-03" : accounts ? "P09-02" : "P09-01";
const evidenceFolder = qa ? `docs/09-development/evidence/${qaRelease}` : aftersales ? "docs/09-development/evidence/phase10" : `docs/09-development/evidence/${part.toLowerCase()}`;
const evidencePath = path.join(root, evidenceFolder, "validation.json");
if (aftersales) process.env.MODEVA_AFTERSALES_EVIDENCE = evidenceFolder;
if (aftersales) process.env.MODEVA_DEMO_EVIDENCE = `${evidenceFolder}/demo`;
if (aftersales) process.env.MODEVA_SHOWCASE_EVIDENCE = `${evidenceFolder}/showcase`;
if (aftersales) process.env.MODEVA_CANCELLATION_EVIDENCE = `${evidenceFolder}/cancellations`;
if (cancellations) process.env.MODEVA_COMPLETION_EVIDENCE = `${evidenceFolder}/completion`;
if (completion) process.env.MODEVA_COD_EVIDENCE = `${evidenceFolder}/cod`;
if (cod) process.env.MODEVA_DISPUTE_EVIDENCE = `${evidenceFolder}/disputes`;
if (disputes) process.env.MODEVA_DELIVERY_EVIDENCE = `${evidenceFolder}/delivery`;
if (delivery) process.env.MODEVA_FULFILLMENT_EVIDENCE = `${evidenceFolder}/fulfillment`;
if (fulfillment) process.env.MODEVA_ORDER_EVIDENCE = `${evidenceFolder}/orders`;
if (orders) process.env.MODEVA_PAYMENT_EVIDENCE = `${evidenceFolder}/payments`;
if (payments) process.env.MODEVA_CHECKOUT_EVIDENCE = `${evidenceFolder}/checkout`;
if (checkout) process.env.MODEVA_CART_EVIDENCE = `${evidenceFolder}/cart`;
if (cart) process.env.MODEVA_INVENTORY_EVIDENCE = `${evidenceFolder}/inventory`;
if (inventory) process.env.MODEVA_STOCK_EVIDENCE = `${evidenceFolder}/stock`;
if (stock) process.env.MODEVA_CATALOGUE_EVIDENCE = `${evidenceFolder}/catalogue`;
if (catalogue) process.env.MODEVA_ACCOUNT_EVIDENCE = `${evidenceFolder}/accounts`;
if (accounts) process.env.MODEVA_FOUNDATION_EVIDENCE = `${evidenceFolder}/foundation`;
const browserReport = path.join(root, "test-results/foundation-e2e.json");
const files = [];
function walk(folder) {
  for (const entry of fs.readdirSync(path.join(root, folder), { withFileTypes: true })) {
    const name = `${folder}/${entry.name}`;
    if (entry.isDirectory()) walk(name); else files.push(name);
  }
}
for (const folder of ["src", "database", "tests", "public", ".github/workflows", "qa", "deploy"]) walk(folder);
files.push("package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml", ".env.example", ".node-version", "next.config.ts", "postcss.config.mjs", "eslint.config.mjs", "tsconfig.json", "vitest.config.ts", "playwright.config.ts", "scripts/db-up.mjs", "scripts/foundation-validation.mjs", "docs/06-system-design/mongo-data-model.json", "designs/design-system/tokens.json");
files.push(".gitignore", ".gitattributes");
if (accounts) files.push("playwright.accounts.config.ts", "scripts/accounts-validation.mjs", "docs/04-requirements-specification/access-policy.json", "docs/06-system-design/api/foundation-decisions.json");
for (const name of ["BeVietnamPro-Regular.ttf", "BeVietnamPro-Medium.ttf", "BeVietnamPro-SemiBold.ttf", "Lora-Variable.ttf"]) files.push(`designs/design-system/assets/fonts/${name}`);
if (catalogue) files.push("scripts/catalogue-validation.mjs");
if (stock) files.push("scripts/stock-validation.mjs", "playwright.stock.config.ts");
if (inventory) files.push("scripts/inventory-validation.mjs", "playwright.inventory.config.ts");
if (cart) files.push("scripts/cart-validation.mjs", "playwright.cart.config.ts", "docs/06-system-design/api/commerce-decisions.json");
if (checkout) files.push("scripts/checkout-validation.mjs", "playwright.checkout.config.ts");
if (payments) files.push("scripts/payments-validation.mjs", "playwright.payments.config.ts");
if (orders) files.push("scripts/orders-validation.mjs", "playwright.orders.config.ts");
if (fulfillment) files.push("scripts/fulfillment-validation.mjs","playwright.fulfillment.config.ts");
if (delivery) files.push("scripts/delivery-validation.mjs","playwright.delivery.config.ts");
if (disputes) files.push("scripts/disputes-validation.mjs","playwright.disputes.config.ts");
if (cod) files.push("scripts/cod-validation.mjs","playwright.cod.config.ts");
if (completion) files.push("scripts/completion-validation.mjs","playwright.completion.config.ts");
if (cancellations) files.push("scripts/cancellations-validation.mjs","playwright.cancellations.config.ts");
if (aftersales) files.push("scripts/aftersales-validation.mjs","playwright.aftersales.config.ts");
files.push("docs/06-system-design/api/openapi.yaml", "docs/05-business-rules/reporting-fixtures.json", "scripts/commerce_api_pipeline.py", "scripts/foundation_api_pipeline.py");
if (aftersales) files.push("playwright.showcase.config.ts", "docs/10-demo-data/catalogue-assets.json", "docs/10-demo-data/hero-summer-dress.json", "docs/10-demo-data/collection-assets.json");
if (qa) files.push("Dockerfile", ".dockerignore", "docker-compose.deploy.yml", "render.yaml", "scripts/release-validation.mjs", "scripts/handover_validation.py", "docs/13-deployment-handover/handover-map.json");
if (qa) files.push("scripts/change_validation.py", "scripts/change_overlay.py", "scripts/brd_pipeline.py", "scripts/specification_pipeline.py", "scripts/rules_pipeline.py", "scripts/story_pipeline.py", "scripts/backlog_pipeline.py", "scripts/data_design_pipeline.py", "scripts/ux_foundation_pipeline.py", "docs/12-change-management/impact-overlay.json", "docs/12-change-management/CR-001.md", "docs/12-change-management/CR-002.md", "docs/12-change-management/CR-003.md", "diagrams/bpmn/changes/CR-001.bpmn");
if (qa) files.push("scripts/qa-validation.mjs", "scripts/traceability_pipeline.py", "docs/13-deployment-handover/cases.json", "docs/13-deployment-handover/uat-journeys.json", "docs/02-requirement-elicitation/requirements-catalogue.csv", "docs/04-requirements-specification/web-core-stories.json");
files.sort();
const binary = new Set([".png", ".ttf", ".jpg", ".woff", ".woff2"]);
function hash(name) {
  const bytes = fs.readFileSync(path.join(root, name));
  return createHash("sha256").update(binary.has(path.extname(name)) ? bytes : bytes.toString("utf8").replaceAll("\r\n", "\n")).digest("hex");
}
const screenshots = ["home-390.png", "home-1440.png", "status-ready.png", "status-unavailable.png"].map((name) => `${process.env.MODEVA_FOUNDATION_EVIDENCE ?? evidenceFolder}/${name}`);
if (accounts) screenshots.push(...["login-390.png", "login-1440.png", "profile-390.png", "profile-1440.png", "workspace-1440.png", "staff-1440.png", "grants-390.png"].map(name => `${process.env.MODEVA_ACCOUNT_EVIDENCE ?? evidenceFolder}/${name}`));

if (accounts) screenshots.push(...["report-390.png","report-1440.png"].map(name => `${process.env.MODEVA_ACCOUNT_EVIDENCE}/reports/${name}`));
if (catalogue) screenshots.push(...["catalogue-390.png", "catalogue-1440.png", "product-390.png", "product-1440.png", "catalogue-workspace-390.png", "catalogue-workspace-1440.png", "published-guide-1440.png"].map(name => `${process.env.MODEVA_CATALOGUE_EVIDENCE ?? evidenceFolder}/${name}`));
if (catalogue) screenshots.push(...["information-390.png", "information-1440.png", "exchange-390.png", "exchange-1440.png"].map(name => `${process.env.MODEVA_CATALOGUE_EVIDENCE ?? evidenceFolder}/${name}`));

if (stock) screenshots.push(...["receipt-applied-1440.png", "stockroom-390.png", "stockroom-1440.png", "ledger-1440.png"].map(name => `${process.env.MODEVA_STOCK_EVIDENCE ?? evidenceFolder}/${name}`));

if (inventory) screenshots.push(...["approved-1440.png", "applied-1440.png", "inventory-390.png", "inventory-1440.png"].map(name => `${process.env.MODEVA_INVENTORY_EVIDENCE ?? evidenceFolder}/${name}`));
if (cart) screenshots.push(...["quote-delivery-1440.png", "cart-390.png", "cart-1440.png"].map(name => `${process.env.MODEVA_CART_EVIDENCE ?? evidenceFolder}/${name}`));
if (qa) screenshots.push(...["saved-address-390.png", "saved-address-1440.png"].map(name => `${process.env.MODEVA_CART_EVIDENCE}/${name}`));
if (checkout) screenshots.push(...["checkout-390.png", "checkout-1440.png", "pending-390.png", "pending-1440.png", "orders-1440.png"].map(name => `${process.env.MODEVA_CHECKOUT_EVIDENCE ?? evidenceFolder}/${name}`));

if (payments) screenshots.push(...["momo-390.png", "momo-1440.png", "payment-390.png", "payment-1440.png", "paid-390.png", "paid-1440.png", "unknown-390.png", "failed-1440.png"].map(name => `${process.env.MODEVA_PAYMENT_EVIDENCE ?? evidenceFolder}/${name}`));
if (orders) screenshots.push(...["work-queue-390.png","work-queue-1440.png","work-pending-1440.png","work-confirmed-1440.png","work-processing-390.png","work-blocked-390.png"].map(name=>`${process.env.MODEVA_ORDER_EVIDENCE ?? evidenceFolder}/${name}`));
if (fulfillment) screenshots.push(...["packing-1440.png","handed-over-1440.png","handed-over-390.png","handoff-unknown-390.png"].map(name=>`${process.env.MODEVA_FULFILLMENT_EVIDENCE ?? evidenceFolder}/${name}`));
if (delivery) screenshots.push(...["delivery-1440.png","delivery-390.png","dispute-390.png","unknown-delivery-390.png"].map(name=>`${process.env.MODEVA_DELIVERY_EVIDENCE ?? evidenceFolder}/${name}`));
if (disputes) screenshots.push(...["investigated-1440.png","concluded-1440.png","concluded-390.png","reopened-390.png","dispute-queue-390.png"].map(name=>`${process.env.MODEVA_DISPUTE_EVIDENCE ?? evidenceFolder}/${name}`));
if (cod) screenshots.push(...["collected-1440.png","settled-1440.png","settled-390.png","unknown-390.png","cod-queue-390.png","owner-cod-390.png"].map(name=>`${process.env.MODEVA_COD_EVIDENCE ?? evidenceFolder}/${name}`));
if (completion) screenshots.push(...["recognized-unpaid-1440.png","recognized-unpaid-390.png","completed-1440.png","completed-390.png","blocked-work-390.png","completion-queue-390.png","completed-owner-390.png"].map(name=>`${process.env.MODEVA_COMPLETION_EVIDENCE ?? evidenceFolder}/${name}`));
if (cancellations) screenshots.push(...["requested-1440.png","assessment-1440.png","cancelled-1440.png","cancelled-390.png","stop-ack-390.png","paid-liability-390.png","cancellation-queue-390.png"].map(name=>`${process.env.MODEVA_CANCELLATION_EVIDENCE ?? evidenceFolder}/${name}`));
if (aftersales) screenshots.push(...["return-requested-1440.png","return-requested-390.png","warehouse-received-1440.png","warehouse-received-390.png","eligible-damaged-1440.png","refund-maker-390.png","refund-pending-390.png","refund-posted-1440.png","refund-posted-390.png","aftersales-queue-390.png"].map(name=>`${evidenceFolder}/${name}`));
if (aftersales) screenshots.push(...["catalogue-390.png","catalogue-1440.png","product-390.png","product-1440.png","men-390.png","men-1440.png","women-390.png","women-1440.png","onesies-390.png","onesies-1440.png"].map(name=>`${evidenceFolder}/showcase/${name}`));
if (aftersales) screenshots.push(...["report-390.png","report-1440.png"].map(name=>`${evidenceFolder}/demo/${name}`));
if (process.argv.includes("--check")) {
  const evidence = JSON.parse(fs.readFileSync(evidencePath, "utf8"));
  if (evidence.result !== "Passed" || evidence.runs.some((run) => run.exitCode !== 0)) throw new Error("FOUNDATION_CHECKS_NOT_PASSED");
  const current = Object.fromEntries(files.map((name) => [name, hash(name)]));
  if (JSON.stringify(evidence.sourceSha256) !== JSON.stringify(current)) throw new Error("STALE_FOUNDATION_SOURCE_EVIDENCE");
  for (const name of screenshots) if (hash(name) !== evidence.screenshotSha256[name]) throw new Error("STALE_FOUNDATION_SCREENSHOT");
  console.log(`Passed ${part} source/screenshot freshness: ${files.length} sources, ${screenshots.length} actual browser screenshots. No additional product tests run.`);
} else {
  if (qa) for (const name of ["qa-unit", "qa-integration", "foundation-e2e", "accounts-e2e", "stock-e2e", "inventory-e2e", "cart-e2e", "checkout-e2e", "payments-e2e", "orders-e2e", "fulfillment-e2e", "delivery-e2e", "disputes-e2e", "cod-e2e", "completion-e2e", "cancellations-e2e", "aftersales-e2e", "showcase-e2e"]) fs.rmSync(path.join(root,"test-results",`${name}.json`),{force:true});
  const before = Object.fromEntries(files.map(name => [name, hash(name)]));
  const runs = [];
  const cli = process.env.npm_execpath;
  if (!cli || !fs.existsSync(cli)) throw new Error("RUN_USING_PNPM_VERIFY_FOUNDATION");
  const isNodeCli = /\.(?:c?js|mjs)$/.test(cli);
  for (const args of [["check"], ["build"], ["test:integration"], ["test:e2e"], ...(accounts ? [["test:accounts"]] : []), ...(stock ? [["test:stock"]] : []), ...(inventory ? [["test:inventory"]] : []), ...(cart ? [["test:cart"]] : []), ...(checkout ? [["test:checkout"]] : []), ...(payments ? [["test:payments"]] : []), ...(orders ? [["test:orders"]] : []), ...(fulfillment ? [["test:fulfillment"]] : []), ...(delivery ? [["test:delivery"]] : []), ...(disputes ? [["test:disputes"]] : []), ...(cod ? [["test:cod"]] : []), ...(completion ? [["test:completion"]] : []), ...(cancellations ? [["test:cancellations"]] : []), ...(aftersales ? [["test:aftersales"], ["test:showcase"]] : []), ["peers", "check"], ["audit", "--prod", "--audit-level", "high"]]) {
    const startedAt = new Date().toISOString();
    const result = spawnSync(isNodeCli ? process.execPath : cli, isNodeCli ? [cli, ...args] : args, { cwd: root, encoding: "utf8", windowsHide: true, maxBuffer: 10 * 1024 * 1024 });
    const output = `${result.stdout || ""}${result.stderr || ""}`.replace(/\x1b\[[0-9;]*m/g, "");
    process.stdout.write(output);
    if (result.error || result.status !== 0) {
      if (qa) { fs.mkdirSync(path.dirname(evidencePath),{recursive:true}); fs.writeFileSync(path.join(root,evidenceFolder,"failure.json"),JSON.stringify({result:"Failed",baseCommit:execFileSync("git",["rev-parse","HEAD"],{cwd:root,encoding:"utf8"}).trim(),createdAt:new Date().toISOString(),sourceSha256:before,screenshotSha256:{},runs:[...runs,{command:`pnpm ${args.join(" ")}`,startedAt,finishedAt:new Date().toISOString(),exitCode:result.status,result:"Failed"}]},null,2)+"\n"); }
      throw new Error(`FOUNDATION_CHECK_FAILED: pnpm ${args.join(" ")}; no Passed evidence published`);
    }
    runs.push({ command: `pnpm ${args.join(" ")}`, startedAt, finishedAt: new Date().toISOString(), exitCode: 0, result: "Passed", output });
  }
  const report = JSON.parse(fs.readFileSync(browserReport, "utf8"));
  if (report.stats.expected !== 4 || report.stats.unexpected || report.stats.skipped || report.stats.flaky) throw new Error("BROWSER_CASES_NOT_ALL_PASSED");
  const authReport = accounts ? JSON.parse(fs.readFileSync(path.join(root, "test-results/accounts-e2e.json"), "utf8")) : null;
  if (authReport && (authReport.stats.expected !== (catalogue ? 34 : 26) || authReport.stats.unexpected || authReport.stats.skipped || authReport.stats.flaky)) throw new Error("ACCOUNT_BROWSER_CASES_NOT_ALL_PASSED");
  const stockReport = stock ? JSON.parse(fs.readFileSync(path.join(root, "test-results/stock-e2e.json"), "utf8")) : null;
  if (stockReport && (stockReport.stats.expected !== 8 || stockReport.stats.unexpected || stockReport.stats.skipped || stockReport.stats.flaky)) throw new Error("STOCK_BROWSER_CASES_NOT_ALL_PASSED");
  const inventoryReport = inventory ? JSON.parse(fs.readFileSync(path.join(root, "test-results/inventory-e2e.json"), "utf8")) : null;
  if (inventoryReport && (inventoryReport.stats.expected !== 8 || inventoryReport.stats.unexpected || inventoryReport.stats.skipped || inventoryReport.stats.flaky)) throw new Error("INVENTORY_BROWSER_CASES_NOT_ALL_PASSED");
  const cartReport = cart ? JSON.parse(fs.readFileSync(path.join(root, "test-results/cart-e2e.json"), "utf8")) : null;
  if (cartReport && (cartReport.stats.expected !== 17 || cartReport.stats.unexpected || cartReport.stats.skipped || cartReport.stats.flaky)) throw new Error("CART_BROWSER_CASES_NOT_ALL_PASSED");
  const checkoutReport = checkout ? JSON.parse(fs.readFileSync(path.join(root, "test-results/checkout-e2e.json"), "utf8")) : null;
  if (checkoutReport && (checkoutReport.stats.expected !== 15 || checkoutReport.stats.unexpected || checkoutReport.stats.skipped || checkoutReport.stats.flaky)) throw new Error("CHECKOUT_BROWSER_CASES_NOT_ALL_PASSED");
  const paymentReport = payments ? JSON.parse(fs.readFileSync(path.join(root, "test-results/payments-e2e.json"), "utf8")) : null;
  if (paymentReport && (paymentReport.stats.expected !== 17 || paymentReport.stats.unexpected || paymentReport.stats.skipped || paymentReport.stats.flaky)) throw new Error("PAYMENT_BROWSER_CASES_NOT_ALL_PASSED");
  const orderReport = orders ? JSON.parse(fs.readFileSync(path.join(root,"test-results/orders-e2e.json"),"utf8")) : null;
  if (orderReport && (orderReport.stats.expected !== 12 || orderReport.stats.unexpected || orderReport.stats.skipped || orderReport.stats.flaky)) throw new Error("ORDER_BROWSER_CASES_NOT_ALL_PASSED");
  const fulfillmentReport = fulfillment ? JSON.parse(fs.readFileSync(path.join(root,"test-results/fulfillment-e2e.json"),"utf8")) : null;
  if (fulfillmentReport && (fulfillmentReport.stats.expected !== 8 || fulfillmentReport.stats.unexpected || fulfillmentReport.stats.skipped || fulfillmentReport.stats.flaky)) throw new Error("FULFILLMENT_BROWSER_CASES_NOT_ALL_PASSED");
  const deliveryReport = delivery ? JSON.parse(fs.readFileSync(path.join(root,"test-results/delivery-e2e.json"),"utf8")) : null;
  if (deliveryReport && (deliveryReport.stats.expected !== 8 || deliveryReport.stats.unexpected || deliveryReport.stats.skipped || deliveryReport.stats.flaky)) throw new Error("DELIVERY_BROWSER_CASES_NOT_ALL_PASSED");
  const disputeReport = disputes ? JSON.parse(fs.readFileSync(path.join(root,"test-results/disputes-e2e.json"),"utf8")) : null;
  if (disputeReport && (disputeReport.stats.expected !== 8 || disputeReport.stats.unexpected || disputeReport.stats.skipped || disputeReport.stats.flaky)) throw new Error("DISPUTE_BROWSER_CASES_NOT_ALL_PASSED");
  const codReport = cod ? JSON.parse(fs.readFileSync(path.join(root,"test-results/cod-e2e.json"),"utf8")) : null;
  if (codReport && (codReport.stats.expected !== 9 || codReport.stats.unexpected || codReport.stats.skipped || codReport.stats.flaky)) throw new Error("COD_BROWSER_CASES_NOT_ALL_PASSED");
  const completionReport = completion ? JSON.parse(fs.readFileSync(path.join(root,"test-results/completion-e2e.json"),"utf8")) : null;
  if (completionReport && (completionReport.stats.expected !== 9 || completionReport.stats.unexpected || completionReport.stats.skipped || completionReport.stats.flaky)) throw new Error("COMPLETION_BROWSER_CASES_NOT_ALL_PASSED");
  const cancellationReport = cancellations ? JSON.parse(fs.readFileSync(path.join(root,"test-results/cancellations-e2e.json"),"utf8")) : null;
  if (cancellationReport && (cancellationReport.stats.expected !== 10 || cancellationReport.stats.unexpected || cancellationReport.stats.skipped || cancellationReport.stats.flaky)) throw new Error("CANCELLATION_BROWSER_CASES_NOT_ALL_PASSED");
  const aftersalesReport = aftersales ? JSON.parse(fs.readFileSync(path.join(root,"test-results/aftersales-e2e.json"),"utf8")) : null;
  if (aftersalesReport && (aftersalesReport.stats.expected !== 12 || aftersalesReport.stats.unexpected || aftersalesReport.stats.skipped || aftersalesReport.stats.flaky)) throw new Error("AFTERSALES_BROWSER_CASES_NOT_ALL_PASSED");
  const showcaseReport = aftersales ? JSON.parse(fs.readFileSync(path.join(root,"test-results/showcase-e2e.json"),"utf8")) : null;
  if (showcaseReport && (showcaseReport.stats.expected !== 7 || showcaseReport.stats.unexpected || showcaseReport.stats.skipped || showcaseReport.stats.flaky)) throw new Error("SHOWCASE_BROWSER_CASES_NOT_ALL_PASSED");
  const unitTests = Number(runs.find((run) => run.command === "pnpm check").output.match(/\bTests\s+(\d+)\s+passed/)?.[1]);
  const mongoIntegrationTests = Number(runs.find((run) => run.command === "pnpm test:integration").output.match(/\bTests\s+(\d+)\s+passed/)?.[1]);
  if (!unitTests || !mongoIntegrationTests) throw new Error("MISSING_EXECUTED_TEST_COUNTS");
  const mongo = JSON.parse(execFileSync("docker", ["compose", "exec", "-T", "mongo", "mongosh", "--quiet", "--port", "27018", "--eval", "JSON.stringify({version:db.version(),setName:db.hello().setName})"], { cwd: root, encoding: "utf8" }).trim());
  const after = Object.fromEntries(files.map(name => [name, hash(name)]));
  if (JSON.stringify(before) !== JSON.stringify(after)) throw new Error("SOURCE_CHANGED_DURING_VALIDATION_NO_PASSED_EVIDENCE");
  const evidence = {
    part, result: "Passed", businessData: "Simulated", createdAt: new Date().toISOString(),
    scope: qa ? "Phase13 deployment/handover and implemented simulated web regression: 150 reviewed cases (141 executable bindings and 9 explicit blockers); quiesced recovery on separate replica set is an executed supporting drill, not production disaster-recovery acceptance, complete regression with per-test JSON, state/race/source/recovery checks and Simulated UAT evidence. Related FR/AC examples are partial support, not full requirement, independent UAT, load/restore, native exchange/review/POS or production acceptance." : aftersales ? "Phase10 owned simulated dataset: 300 orders over six closed UTC months through real commerce producers; 10 promotions, sourced stock/payment/COD/cancellation/return/refund flows, 56 purchase-linked review fixtures and 6 return/refund plus separate replacement purchases; journaled interruption recovery, read-only completed replay, drift/ownership guards, independent ledger reconciliation and actual report/UI consumers. Existing MODEVA identity and full prior regression preserved. Core review API, native exchange, independent UAT and production deployment remain deferred." : cancellations ? "Reason-only scoped cancellation requests, independent current positive custody, durable stop intent and audience-bound stop source receipts, separately delegated cancellation decision, atomic T06/T07/T08 R-only release, known paid liability retained, separate Manager unpaid quota restoration, current assignment/identity and source guards, lost-response recovery and full prior regression. No return/refund execution, multi-revision amendments, production carrier/bank/POS/fullUAT/load/restore/deploy acceptance." : completion ? "First-sourced Delivered recognition with immutable revision/source/observed time, separately authorized T05 with current delivery/consent/payment/work guards, COD gross/net coverage, late-source and after-completion claims retained, durable UI replay and full prior regression. No general reports/10metrics, commercial multi-revision amendments, return/refund execution, production bank/carrier/POS/fullUAT/load/restore/deployment acceptance." : cod ? "Sourced COD obligations, explicitly delegated evidence/reconciliation commands, independent immutable collection/settlement statements, gross/fee/net grain, economic/source dedup, null/unknown and late liability handling, source/asOf scoped reads, durable UI recovery and full prior regression. No production bank/carrier, cash/POS, general online/refund reconciliation, Completed/recognition/reporting, fullUAT/load/restore/deploy acceptance." : disputes ? "Scoped dispute work queue, strict evidence-bound investigations and role/identity-bound delegated conclusions, current source and assignment guards, public conclusion without altering customer/carrier claims or economic state, source-driven reopening with history preserved, durable UI replay and full prior runtime regression. No refund/stock/money/COD/recognition/completion/POS/fullUAT/load/restore/deployment acceptance." : delivery ? "Trusted shipment source mode API105 with independent bearer/audience; sourced T04, transport/effect dedup, original handoff/issue guards, source-time/unknown/late/conflict handling, own dispute request/read and Sales assigned read; durable UI recovery and full prior runtime regression. No COD collection/settlement, recognition/reporting, completion, dispute investigation/conclusion, refunds/returns/POS/fullUAT/load/restore/deploy acceptance." : fulfillment ? "Sourced web order packing and physical delivery/pickup handoff; assigned Sales/Warehouse packing projection, separate explicit Manager delegation, strict source receipts, atomic issue-once Q/R with cancel fence, replay/unknown recovery and full prior runtime regression. Reference-driven SRS/contracts/portfolio review is documentation work, not business validation. Not carrier delivery/COD settlement/completion/cancel/refund/POS/fullUAT/load/restore/deploy." : orders ? "Web checkout work queue, scoped linked request/order handoff, explicit identity-bound Manager delegation, sourced T01/T02 with current authorization/reservations/exact online money coverage, immutable events, unknown recovery and actual UI with full prior regression. Not physical fulfillment/cancel/refund/POS/social conversion/fullUAT/load/restore/deploy." : payments ? "Owned Pending online mock payment intents persisted before dispatch; audience-bound server mock fixtures, separate source receipts/postings, economic dedup, unknown/late/reconciliation recovery, own financial DTO and UI with full prior regression. Not real money/staff assigned payment/COD settlement/POS/automatic order confirmation/fulfillment/cancel/refund/UAT/load/restore/deploy acceptance." : checkout ? "Atomic web checkout from owned consented current quotes; request/Pending order/revision/stock reservation/coupon usage/cart close/quote consumption/operation/audit, separate Guest order proof, own reads and recovery with full prior-phase regression. Not payment/capture/staff workflow/POS/cancel/returns/refunds/UAT/load/restore/deploy acceptance." : cart ? "Guest/Customer owned carts and versioned noncommitting five-minute price quotes; catalogue/stock/policy sources, integer discounts, identity/expiry/replay/race and actual UI with prior phase regression. Not checkout/order/reservation/payment/POS/promotion management/UAT/load/restore/deploy acceptance." : inventory ? "Count book/time snapshots, supported movement bridges, independent adjustment request/approval/assigned execution and scoped source journal; foundation/account/catalogue/receipt regression. Not unknown opening/rejection/return-receipt/checkout/order/payment/POS/report/UAT/load/restore/deploy acceptance." : stock ? "Scoped stock reads, receipt creation/count/accept/held qualification, sourced immutable movements and opening-zero guard; account/catalogue/foundation regression. Not count-adjustment/return-receipt/checkout/order/payment/POS/report/UAT/load/restore/deploy acceptance." : catalogue ? "Catalogue master/identity/proposals, published search/filter/SKU/availability and account/foundation regression. Not cart/stock receiving/orders/payment/POS/report/UAT/load/restore/deploy acceptance." : accounts ? "Account/session/profile/address/staff/assigned-contact/six-role checks and foundation regression. Not all business ACs, commerce/UAT/load/restore/deployment acceptance." : "Application foundation only. Not commerce/auth/RBAC/UAT/load/restore/deployment acceptance.",
    runtime: { node: process.version, platform: process.platform, browser: process.env.CI ? "Playwright Chromium" : "Installed Chrome", mongo },
    baseCommit: execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim(),
    unitTests, mongoIntegrationTests, browserTests: report.stats.expected + (authReport?.stats.expected ?? 0) + (stockReport?.stats.expected ?? 0) + (inventoryReport?.stats.expected ?? 0) + (cartReport?.stats.expected ?? 0) + (checkoutReport?.stats.expected ?? 0) + (paymentReport?.stats.expected ?? 0) + (orderReport?.stats.expected ?? 0) + (fulfillmentReport?.stats.expected ?? 0) + (deliveryReport?.stats.expected ?? 0) + (disputeReport?.stats.expected ?? 0) + (codReport?.stats.expected ?? 0) + (completionReport?.stats.expected ?? 0) + (cancellationReport?.stats.expected ?? 0) + (aftersalesReport?.stats.expected ?? 0) + (showcaseReport?.stats.expected ?? 0),
    ...(aftersales ? { aftersalesBrowserTests: aftersalesReport.stats.expected } : {}),
    ...(cancellations ? { cancellationBrowserTests: cancellationReport.stats.expected } : {}),
    ...(completion ? { completionBrowserTests: completionReport.stats.expected } : {}),
    ...(cod ? { codBrowserTests: codReport.stats.expected } : {}),
    ...(disputes ? { disputeBrowserTests: disputeReport.stats.expected } : {}),
    ...(delivery ? { deliveryBrowserTests: deliveryReport.stats.expected } : {}),
    ...(fulfillment ? { fulfillmentBrowserTests: fulfillmentReport.stats.expected } : {}),
    ...(orders ? { orderBrowserTests: orderReport.stats.expected } : {}),
    ...(payments ? { paymentBrowserTests: paymentReport.stats.expected } : {}),
    ...(checkout ? { checkoutBrowserTests: checkoutReport.stats.expected } : {}),
    ...(cart ? { cartBrowserTests: cartReport.stats.expected } : {}),
    ...(accounts ? { foundationBrowserTests: report.stats.expected, accountBrowserTests: catalogue ? 20 : authReport.stats.expected - 2, informationBrowserTests: 2, ...(catalogue ? { catalogueBrowserTests: 8, ...(stock ? { stockBrowserTests: 8, ...(inventory ? { inventoryBrowserTests: 8 } : {}) } : {}) } : {}) } : {}),
    runs, hashPolicy: "Text normalized to LF, binary raw; environment secrets/build outputs excluded",
    sourceSha256: after,
    screenshotSha256: Object.fromEntries(screenshots.map((name) => [name, hash(name)])),
  };
  fs.mkdirSync(path.dirname(evidencePath), { recursive: true });
  fs.writeFileSync(evidencePath, `${JSON.stringify(evidence, null, 2)}\n`);
  console.log(`Saved actual foundation run receipts and ${files.length} source hashes.`);
}
