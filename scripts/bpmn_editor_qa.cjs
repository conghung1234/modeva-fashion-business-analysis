/** Import/edit/undo/round-trip BPMN using the actual bpmn-js Modeler in Chrome.
 * This is documentation tooling, not the MODEVA application or a process engine.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require(process.env.MODEVA_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'bpmn-toolchain.json'), 'utf8'));
const cache = process.env.MODEVA_BPMN_CACHE || path.join(process.env.LOCALAPPDATA || process.env.HOME, manifest.cache_directory_name);
const args = process.argv.slice(2);
const processArg = args.includes('--process') ? args[args.indexOf('--process') + 1] : null;
const allowed = ['PROC-001', 'PROC-002', 'PROC-003', 'PROC-004', 'PROC-005', 'PROC-006', 'PROC-007', 'PROC-008', 'PROC-009'];
const published = allowed.filter(pid => fs.existsSync(path.join(root, 'diagrams/bpmn', pid, 'as-is.bpmn')));
if (processArg && !allowed.includes(processArg)) throw new Error('Unknown process');
const write = args.includes('--write');
if (!write && !args.includes('--check')) throw new Error('Choose --write or --check');
const chrome = process.env.MODEVA_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

(async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 3500, height: 1800 }, deviceScaleFactor: 1 });
    await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:white"><div id="canvas" style="width:3300px;height:1550px"></div><div id="probe" style="width:3300px;height:1550px"></div></body></html>');
    for (const css of ['diagram-js.css', 'bpmn-js.css']) await page.addStyleTag({ path: path.join(cache, css) });
    await page.addScriptTag({ path: path.join(cache, 'bpmn-modeler.development.js') });
    await page.evaluate(() => { window.modeler = new window.BpmnJS({ container: '#canvas' }); });
    const preview = await browser.newPage({ viewport: { width: 3500, height: 1800 }, deviceScaleFactor: 1 });
    for (const pid of processArg ? [processArg] : published) {
      const directory = path.join(root, 'diagrams/bpmn', pid);
      const records = [];
      for (const variant of ['as-is', 'to-be']) {
        const file = path.join(directory, variant + '.bpmn');
        const bytes = fs.readFileSync(file);
        const result = await page.evaluate(async xml => {
          const m = window.modeler;
          const imported = await m.importXML(xml);
          if (imported.warnings.length) throw new Error('Import warnings: ' + imported.warnings.map(x => x.message).join('; '));
          const registry = m.get('elementRegistry');
          const originalIds = registry.getAll().filter(x => !x.labelTarget).map(x => x.id).sort();
          const task = registry.getAll().find(x => /Task$/.test(x.type));
          if (!task) throw new Error('No editable task');
          const originalName = task.businessObject.name;
          m.get('modeling').updateProperties(task, { name: originalName + ' [QA edit]' });
          const edited = (await m.saveXML({ format: true })).xml;
          if (!edited.includes('[QA edit]')) throw new Error('Edit not persisted');
          const probe = new window.BpmnJS({ container: '#probe' });
          try {
            const editedImport = await probe.importXML(edited);
            if (editedImport.warnings.length || probe.get('elementRegistry').get(task.id).businessObject.name !== originalName + ' [QA edit]') throw new Error('Edited XML could not be reimported');
          } finally { probe.destroy(); }
          m.get('commandStack').undo();
          if (registry.get(task.id).businessObject.name !== originalName) throw new Error('Undo did not restore name');
          const originalPosition = { x: task.x, y: task.y };
          m.get('modeling').moveElements([task], { x: 10, y: 0 });
          if (task.x !== originalPosition.x + 10) throw new Error('Move did not apply');
          m.get('commandStack').undo();
          if (task.x !== originalPosition.x || task.y !== originalPosition.y) throw new Error('Move undo failed');
          const saved = (await m.saveXML({ format: true })).xml;
          const roundtrip = await m.importXML(saved);
          const newIds = m.get('elementRegistry').getAll().filter(x => !x.labelTarget).map(x => x.id).sort();
          if (roundtrip.warnings.length || JSON.stringify(originalIds) !== JSON.stringify(newIds)) throw new Error('Roundtrip changed IDs or warned');
          // Reload canonical input before exporting previews; probes never edit source files.
          await m.importXML(xml);
          m.get('canvas').zoom('fit-viewport');
          const svg = (await m.saveSVG()).svg;
          return {
            import_warnings: [], roundtrip_warnings: [], roundtrip_ids_preserved: true,
            edit_probe: { task_id: task.id, label_saved_and_reimported: true, undo_restored: true, move_and_undo: true },
            rendered_elements: originalIds.length, svg
          };
        }, bytes.toString('utf8'));
        const svgPath = path.join(directory, variant + '.svg');
        const pngPath = path.join(directory, variant + '.png');
        await preview.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:white">' + result.svg + '</body></html>');
        await preview.evaluate(() => document.fonts.ready);
        const bounds = await preview.locator('svg').boundingBox();
        if (!bounds || bounds.width < 500 || bounds.height < 250) throw new Error('Preview dimensions invalid');
        if (write) {
          fs.writeFileSync(svgPath, result.svg, 'utf8');
          await preview.locator('svg').screenshot({ path: pngPath });
        } else {
          const evidence = JSON.parse(fs.readFileSync(path.join(directory, 'editor-validation.json'), 'utf8'));
          const record = evidence.diagrams.find(x => x.variant === variant);
          if (!record || record.source_sha256 !== digest(bytes) || !fs.existsSync(svgPath) || !fs.existsSync(pngPath)) throw new Error('Saved evidence/previews stale');
        }
        delete result.svg;
        records.push({ variant, status: 'Passed', source_sha256: digest(bytes), ...result,
          preview: { svg: variant + '.svg', png: variant + '.png', width: bounds.width, height: bounds.height } });
        process.stdout.write(`Passed Modeler: ${pid}/${variant} import/edit/move/undo/save/reimport; zero warnings\n`);
      }
      if (write) fs.writeFileSync(path.join(directory, 'editor-validation.json'), JSON.stringify({
        scope: 'BPMN document compatibility only; not workflow execution, product test or stakeholder approval',
        process_id: pid, evidence_type: 'Simulated business process',
        tool: { bpmn_js: manifest.bpmn_js_version, playwright: require((process.env.MODEVA_PLAYWRIGHT_MODULE || 'playwright') + '/package.json').version, browser: browser.version() },
        diagrams: records
      }, null, 2) + '\n', 'utf8');
    }
  } finally { await browser.close(); }
})().catch(error => { process.stderr.write(error.stack + '\n'); process.exitCode = 1; });
