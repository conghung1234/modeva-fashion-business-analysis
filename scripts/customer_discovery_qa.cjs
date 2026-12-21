/** Real browser verification of design artifacts only. Not product, API or security tests. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.MODEVA_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const high = 'designs/mockups/customer-discovery';
const low = 'designs/wireframes/customer-discovery';
const write = process.argv.includes('--write');
if (!write && !process.argv.includes('--check')) throw Error('Choose --write or --check');
const assert = (ok, reason) => { if (!ok) throw Error(reason); };
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex');
const screens = ['SCR-001','SCR-002','SCR-003','SCR-008','SCR-009','SCR-010'];
const states = ['normal','loading','empty','error','validation','permission','conflict','pending'];
const sources = [`${high}/index.html`,`${high}/prototype.css`,`${high}/prototype.js`,`${high}/assets/fashion-triptych.png`,`${low}/index.html`,'designs/design-system/tokens.css'];
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.MODEVA_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const context = await browser.newContext({ viewport: {width:1440,height:1000}, deviceScaleFactor:1 });
  const page = await context.newPage();
  const errors=[],failed=[],external=[],layout=[],stateChecks=[],shots=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>failed.push(r.url()));page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url());});
  const open = async (folder,sid,state='normal',product='linen') => {await page.goto(`${pathToFileURL(path.join(root,folder,'index.html')).href}?${new URLSearchParams({screen:sid,state,product})}`);await page.evaluate(()=>document.fonts.ready);};
  const capture = async (folder,name) => {const rel=`${folder}/previews/${name}.png`;shots.push(rel);if(write){fs.mkdirSync(path.dirname(path.join(root,rel)),{recursive:true});await page.screenshot({path:path.join(root,rel),fullPage:true,animations:'disabled'});}};
  try {
    for (const folder of [low,high]) for (const sid of screens) {
      await open(folder,sid);
      for(const width of [320,390,768,1024,1440]){
        await page.setViewportSize({width,height:1000});
        const overflow=await page.evaluate(()=>Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)-document.documentElement.clientWidth);
        assert(overflow<=1,`${folder}/${sid}: horizontal overflow ${overflow} at${width}`);
        const small=await page.locator('button:not([disabled]),.button,.header a').evaluateAll(els=>els.filter(e=>e.getClientRects().length).map(e=>({text:e.textContent.trim(),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(r=>r.w<43.5||r.h<43.5));
        assert(!small.length,`${sid} at${width} undersized controls ${JSON.stringify(small)}`);
        layout.push({fidelity:folder===high?'high':'low',screen:sid,width,overflow:false,checked_controls_44px:true});
        if([390,768,1440].includes(width))await capture(folder,`${sid}-${width}`);
      }
      for(const state of states){
        await open(folder,sid,state);
        assert(await page.locator('#main').isVisible(),`Missing state ${sid}/${state}`);
        if(['loading','error','permission','conflict','pending'].includes(state))assert(await page.locator('#account-form,.product-card').count()===0,`State leaked normal data ${sid}/${state}`);
        if(state==='permission'&&sid==='SCR-010')assert(!(await page.locator('#main').textContent()).includes('sim-a@example.invalid'),'Denied view leaked profile');
        stateChecks.push({fidelity:folder===high?'high':'low',screen:sid,state,result:'Passed-render-only'});
      }
    }
    await page.setViewportSize({width:1440,height:1000});await open(high,'SCR-002');
    await page.locator('#query').fill('linen');assert(await page.locator('#results h3').count()===1&&(await page.locator('#results h3').textContent()).includes('linen'),'Search did not narrow results');await page.locator('#query').fill('khong-co-mau');assert((await page.locator('#results').textContent()).includes('Chưa có mẫu phù hợp'),'Search empty state missing');await page.locator('#reset-empty').click();assert(await page.locator('#query').inputValue()==='','Reset did not clear keyword');
    await page.locator('#page-size').selectOption('1');await page.locator('[data-page="2"]').click();assert((await page.locator('#results-info').textContent()).includes('Trang 2/2'),'Pagination failed');
    await page.locator('#sort').selectOption('price-desc');assert((await page.locator('#results h3').textContent()).includes('linen'),'Sort failed');
    await page.locator('[name=color]').selectOption('ivory');await page.locator('[name=size]').selectOption('S');await page.locator('#filters [type=submit]').click();assert((await page.locator('#results').textContent()).includes('Chưa có mẫu phù hợp'),'Filter matched non-existing size-color combination');
    await page.locator('#reset-empty').click();await page.locator('[name=color]').selectOption('black');await page.locator('[name=size]').selectOption('M');await page.locator('#filters [type=submit]').click();assert((await page.locator('#results h3').textContent()).includes('cotton'),'Valid SKU filter failed');
    await page.locator('#sort').selectOption('price-asc');assert(await page.locator('[name=color]').inputValue()==='black','Sort lost filter');
    const appliedResult=await page.locator('#results').textContent();await page.locator('[name=min]').fill('500000');await page.locator('[name=max]').fill('300000');await page.locator('#filters [type=submit]').click();assert(await page.locator('[name=min]').getAttribute('aria-invalid')==='true','Price validation missing');assert(await page.locator('#results').textContent()===appliedResult,'Invalid price silently changed applied results');await capture(high,'state-filter-validation');
    await page.setViewportSize({width:390,height:1000});await open(high,'SCR-002');assert(!(await page.locator('#filters').isVisible()),'Mobile filter initially not folded');await page.locator('#filter-toggle').click();assert(await page.locator('#filters').isVisible(),'Mobile filter did not open');
    await open(high,'SCR-003');assert(await page.locator('[data-size=S]').isDisabled(),'Untraded SKU not disabled');assert(await page.locator('[data-size=L]').isDisabled(),'Sold-out SKU not disabled');await page.locator('[data-size=M]').click();assert(!(await page.locator('#cart-handoff').isDisabled()),'Valid SKU did not enable preview');await page.locator('#quantity').fill('0');assert(await page.locator('#cart-handoff').isDisabled(),'Invalid qty enabled preview');await page.locator('#quantity').fill('2');await page.locator('#cart-handoff').click();assert((await page.locator('#cart-note').textContent()).includes('chưa thêm hàng'),'Handoff falsely reported cart success');await capture(high,'state-sku-selected');
    await page.locator('#open-guide').click();assert(await page.locator('#size-guide').isVisible(),'Size guide missing');for(let i=0;i<6;i++){await page.keyboard.press('Tab');assert(await page.evaluate(()=>document.getElementById('size-guide').contains(document.activeElement)),'Dialog focus escaped');}await page.keyboard.press('Shift+Tab');await page.keyboard.press('Escape');assert(await page.locator('#open-guide').evaluate(e=>e===document.activeElement),'Dialog did not restore focus');
    await open(high,'SCR-003','normal','tee');await page.locator('[data-size=L]').click();assert(await page.locator('#cart-handoff').isDisabled(),'Unknown availability treated as available');assert((await page.locator('#stock').textContent()).includes('Đang xác minh'),'Unknown availability text missing');
    for(const sid of ['SCR-008','SCR-009','SCR-010']){
      await open(high,sid);await page.locator('#account-form [type=submit]').click();assert(await page.locator('[aria-invalid=true]').count()>0,`${sid} errors missing`);assert(await page.locator('#form-summary').evaluate(e=>e===document.activeElement),'Error summary not focused');
      if(sid==='SCR-010'){await page.locator('#phone').fill('SIM-PHONE-A');}else{if(sid==='SCR-008')await page.locator('#full-name').fill('Khách mẫu');await page.locator('#email').fill('sample@example.invalid');await page.locator('#password').fill('simulated-only');await page.locator('#show-password').click();assert(await page.locator('#password').getAttribute('type')==='text','Password reveal failed');}
      await page.locator('#account-form [type=submit]').click();assert(await page.locator('[aria-invalid=true]').count()===0,`${sid} did not recover`);assert((await page.locator('#form-result').textContent()).includes(sid==='SCR-010'?'Chưa lưu':'Chưa gửi'),'Form falsely reported mutation');
      const secret=await page.evaluate(()=>({local:localStorage.length,session:sessionStorage.length,cookie:document.cookie}));assert(secret.local===0&&secret.session===0&&!secret.cookie,'Prototype wrote storage');
    }
    await open(high,'SCR-010','conflict');await capture(high,'state-profile-conflict');await open(high,'SCR-009','validation');await capture(high,'state-login-validation');
    await open(high,'SCR-003');await page.locator('[data-size=M]').click();await page.locator('#cart-handoff').click();await page.locator('#cart-note a').click();assert(page.url().includes('customer-purchase/index.html')&&await page.locator('#screen-select').inputValue()==='SCR-004','Discovery handoff does not reach purchase prototype');await page.locator('.brand').click();assert(page.url().includes('customer-discovery/index.html'),'Purchase home link did not return to discovery');
    await open(high,'SCR-010');assert(await page.locator('.account-nav a[href*="customer-purchase"]').count()===1,'Profile order link not connected');
    await open(high,'SCR-001');await page.keyboard.press('Control+Home');await page.evaluate(()=>document.activeElement.blur());await page.keyboard.press('Tab');assert(await page.locator('.skip').evaluate(e=>e===document.activeElement),'Skip link is not first tab stop');
    await page.emulateMedia({reducedMotion:'reduce'});assert(await page.locator('.product-image img').first().evaluate(e=>getComputedStyle(e).transitionDuration)==='0s','Reduced motion not respected');
    assert(await page.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0)),'Broken local image');assert(await page.evaluate(()=>document.fonts.check('16px "Be Vietnam Pro"')&&document.fonts.check('40px Lora')),'Local fonts missing');
    assert(!errors.length&&!failed.length&&!external.length,JSON.stringify({errors,failed,external}));
    const evidence={scope:'P07-02 local design prototype only; not product acceptance/security/usability/WCAG audit',result:'Passed',browser:browser.version(),source_sha256:Object.fromEntries(sources.map(p=>[p,sha(p)])),layout,state_render:stateChecks,behaviour_checks:['search-sort-pagination','actual-size-color-combinations','invalid-price-retains-applied-results','mobile-filter-toggle','soldout-untraded-unknown-distinct','quantity-and-SKU-gate','size-guide-keyboard-escape-focus-return','forms-error-summary-recovery-no-false-success','no-storage-or-external-requests','local-images-fonts','skip-link-reduced-motion'],screenshots:shots.map(p=>({path:p,sha256:fs.existsSync(path.join(root,p))?sha(p):null})),product_test:'Not Run',real_user_usability:'Not Run',api_database_auth:'Not Run'};
    const evidencePath=path.join(root,high,'qa-evidence.json');
    if(write)fs.writeFileSync(evidencePath,JSON.stringify(evidence,null,2)+'\n');else{const old=JSON.parse(fs.readFileSync(evidencePath));assert(JSON.stringify(old.source_sha256)===JSON.stringify(evidence.source_sha256),'Source changed since screenshots; rerun --write');assert(old.screenshots.every(s=>sha(s.path)===s.sha256),'Screenshot hash mismatch');}
    console.log(`Passed: ${layout.length} responsive checks; ${stateChecks.length} render states; ${shots.length} screenshot artifacts; interaction checks. Product/API/DB/auth/usability Not Run.`);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
