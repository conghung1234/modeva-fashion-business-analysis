/** Real Chrome checks of the local component gallery. No MODEVA app or DB. */
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const crypto = require('node:crypto');
const { chromium } = require(process.env.MODEVA_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const folder = path.join(root, 'designs/design-system');
const write = process.argv.includes('--write');
if (!write && !process.argv.includes('--check')) throw new Error('Choose --write or --check');
const assert = (condition, reason) => { if (!condition) throw new Error(reason); };
const hash = name => crypto.createHash('sha256').update(fs.readFileSync(path.join(folder, name))).digest('hex');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.MODEVA_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const errors = [], external = [], failures = [], records = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (/^https?:/i.test(request.url())) external.push(request.url()); });
  page.on('requestfailed', request => failures.push(request.url()));
  try {
    await page.goto(pathToFileURL(path.join(folder, 'index.html')).href);
    await page.evaluate(() => document.fonts.ready);
    assert(await page.evaluate(() => document.documentElement.lang === 'vi' && document.fonts.check('16px "Be Vietnam Pro"') && document.fonts.check('40px "Lora"')), 'Missing language or local fonts');
    assert(await page.locator('[data-vnd="299000"]').textContent().then(value => value.includes('299.000') && value.includes('₫')), 'VND specimen format failed');
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      const widths = await page.evaluate(() => ({ page: document.documentElement.clientWidth, content: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) }));
      assert(widths.content <= widths.page + 1, `Page horizontal overflow at${width}: ${JSON.stringify(widths)}`);
      const tiny = await page.locator('button:not([disabled]),.button,header a').evaluateAll(items => items.filter(el => el.getClientRects().length && !el.closest('[hidden]')).map(el => ({ name: el.textContent.trim() || el.getAttribute('aria-label'), w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height })).filter(rect => rect.w < 43.5 || rect.h < 43.5));
      assert(tiny.length === 0, `Small design controls at${width}: ${JSON.stringify(tiny)}`);
      records.push({ viewport_css_width: width, horizontal_overflow: false, primary_targets_44px: true });
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    const email = page.locator('#sample-email');
    await email.fill('khong-dung');await page.locator('#sample-form button').click();
    assert(await email.getAttribute('aria-invalid') === 'true' && await page.locator('#email-error').isVisible(), 'Field error not visible/linked');
    assert((await email.getAttribute('aria-describedby')).includes('email-error'), 'Error not described');
    await email.fill('demo@example.invalid');await page.locator('#sample-form button').click();
    assert(await email.getAttribute('aria-invalid') === 'false' && !await page.locator('#email-error').isVisible(), 'Valid field did not recover');
    for (let i = 0; i < 4; i++) await page.locator('#increase').click();
    assert(await page.locator('#sample-quantity').inputValue() === '5' && await page.locator('#increase').isDisabled(), 'Quantity max not guarded');
    await page.locator('#sample-quantity').fill('0');await page.locator('#sample-quantity').dispatchEvent('input');
    assert(await page.locator('#sample-quantity').getAttribute('aria-invalid') === 'true', 'Invalid quantity not marked');
    await page.locator('#sample-quantity').fill('1');await page.locator('#sample-quantity').dispatchEvent('input');
    assert(await page.locator('#decrease').isDisabled(), 'Quantity min not guarded');
    await page.locator('#tab-pending').focus();await page.keyboard.press('ArrowRight');
    assert(await page.locator('#tab-loading').getAttribute('aria-selected') === 'true' && await page.locator('#panel-loading').isVisible(), 'Arrow tab navigation failed');
    await page.keyboard.press('End');assert(await page.locator('#panel-error').isVisible(), 'End tab failed');
    await page.keyboard.press('Home');assert(await page.locator('#panel-pending').isVisible(), 'Home tab failed');
    for (const id of ['confirm-dialog','filter-drawer']) {
      const trigger = page.locator(`[data-open="${id}"]`);
      await trigger.click();assert(await page.locator(`#${id}`).evaluate(el => el.open), `Dialog did not open: ${id}`);
      for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab');assert(await page.evaluate(dialogId => document.activeElement.closest('dialog')?.id === dialogId, id), `Focus escaped${id}`); }
      for (let i = 0; i < 8; i++) { await page.keyboard.press('Shift+Tab');assert(await page.evaluate(dialogId => document.activeElement.closest('dialog')?.id === dialogId, id), `Reverse focus escaped${id}`); }
      await page.keyboard.press('Escape');assert(!(await page.locator(`#${id}`).evaluate(el => el.open)), `Escape did not close${id}`);
      assert(await trigger.evaluate(el => el === document.activeElement), `Focus did not return to trigger${id}`);
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto' && getComputedStyle(document.querySelector('.button')).transitionDuration.split(',').every(x => parseFloat(x) === 0)), 'Reduced motion not applied');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    // Follow actual keyboard order from document start; the skip link is usable.
    await page.reload();await page.evaluate(() => document.fonts.ready);await page.keyboard.press('Tab');
    assert(await page.evaluate(() => document.activeElement.classList.contains('skip-link')), 'Skip link is not first keyboard stop');
    await page.keyboard.press('Enter');
    for (let i = 0; i < 32; i++) {
      await page.keyboard.press('Tab');
      const visible = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body || el.closest('header') || el.classList.contains('skip-link')) return true;
        const r = el.getBoundingClientRect(), header = document.querySelector('header').getBoundingClientRect();
        return r.bottom > header.bottom && r.top < innerHeight;
      });
      assert(visible, 'Keyboard focus fully obscured by sticky header/viewport');
    }
    const focusStyle = await page.locator('.button').first().evaluate(el => { el.focus();return getComputedStyle(el).outlineWidth; });
    assert(parseFloat(focusStyle) >= 3, 'Visible focus token not applied');
    await page.locator('body').click({ position: { x: 5, y: 5 } });
    await page.evaluate(() => window.scrollTo(0, 0));await page.waitForTimeout(200);
    if (write) {
      fs.mkdirSync(path.join(folder, 'previews'), { recursive: true });
      await page.screenshot({ path: path.join(folder, 'previews/overview-desktop.png'), fullPage: false });
      await page.screenshot({ path: path.join(folder, 'previews/style-guide-desktop.png'), fullPage: true });
      await page.setViewportSize({ width: 390, height: 1000 });await page.evaluate(() => window.scrollTo(0,0));
      await page.screenshot({ path: path.join(folder, 'previews/style-guide-mobile.png'), fullPage: true });
    }
    assert(errors.length === 0 && failures.length === 0 && external.length === 0, `Page errors/network: ${JSON.stringify({errors,failures,external})}`);
    const evidence = { scope: 'Local design component gallery only. No product/DB/permission/UAT or full WCAG conformance claim.', result: 'Passed', browser: await browser.version(), viewports: records, local_fonts_and_vietnamese_specimen: 'Passed', vnd_format: 'Passed', invalid_field_and_recovery: 'Passed', quantity_bounds: 'Passed', keyboard_tabs: 'Passed', native_dialog_focus_escape_return: 'Passed', reduced_motion: 'Passed', skip_link_and_visible_focus: 'Passed', keyboard_focus_not_fully_obscured_32_stops: 'Passed', page_errors: errors, external_requests: external, failed_requests: failures, source_sha256: Object.fromEntries(['index.html','gallery.css','gallery.js','tokens.css'].map(name => [name,hash(name)])) };
    const target = path.join(folder, 'qa-evidence.json');
    if (write) fs.writeFileSync(target, JSON.stringify(evidence, null, 2) + '\n');
    else { const previous = JSON.parse(fs.readFileSync(target,'utf8'));assert(JSON.stringify(previous.source_sha256) === JSON.stringify(evidence.source_sha256), 'QA evidence source hashes are stale; run --write'); }
    console.log('Passed local Chrome gallery:5 responsive widths/44px primary targets/local fonts/VND/forms/quantity/keyboard tabs/modal focus/Escape/return/reduced motion/skip/focus/no external requests. Product tests Not Run.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error.message);process.exitCode = 1; });
