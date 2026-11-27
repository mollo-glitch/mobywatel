const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const AXE = fs.readFileSync(process.argv[2], 'utf8'); const b = await chromium.launch(); const out = [];
 for (const [w, h, rm, hc] of [[390, 844], [320, 640], [390, 844, 1], [390, 844, 0, 1]]) { const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, reducedMotion: rm ? 'reduce' : 'no-preference' }); const p = await c.newPage();
  await p.goto('http://127.0.0.1:8300/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
  if (hc) await p.evaluate(() => document.documentElement.classList.add('wysoki-kontrast'));
  await p.evaluate(() => APP.nav('platnosci')); await p.waitForTimeout(600); await p.click('[data-act=pay]'); await p.waitForTimeout(500); await p.check('#s2sheet input[value=BLIK]', { force: true }); await p.click('[data-act=pay-confirm]'); await p.waitForTimeout(6500);
  await p.addScriptTag({ content: AXE }); const r = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] })).violations.map((v) => v.id + ':' + v.nodes.length));
  out.push(w + 'x' + h + (rm ? ' ograniczony ruch' : '') + (hc ? ' wysoki kontrast' : '') + ' → ' + (r.length ? r.join(', ') : 'axe bez naruszeń')); await c.close(); }
 console.log(out.join('\n')); await b.close(); })();
