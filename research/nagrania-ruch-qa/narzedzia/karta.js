// Położenie przedniej karty po powrocie z dokumentu (co klatkę): node karta.js <port>
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await c.newPage();
 await p.goto('http://127.0.0.1:' + process.argv[2] + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
 await p.click('.tabbar [data-tab=docs]'); await p.waitForTimeout(1200); await p.click('.dcard.is-front'); await p.waitForTimeout(1500);
 await p.evaluate(() => { window.__k = []; const t0 = performance.now(); const f = () => { const k = document.querySelector('.dcard.is-front'); const r = k && k.getBoundingClientRect(); const anims = k ? k.getAnimations().map((a) => a.animationName || (a.effect && a.effect.getKeyframes().map((x) => x.transform).join('→'))).join('|') : ''; const scr = document.querySelector('.screen');
   window.__k.push([Math.round(performance.now() - t0), r ? Math.round(r.top) : null, r ? Math.round(r.height) : null, anims.slice(0, 60), scr ? Math.round(scr.getBoundingClientRect().top) : null, document.documentElement.classList.contains('vt-on') ? 'vt' : '']); if (performance.now() - t0 < 700) requestAnimationFrame(f); }; requestAnimationFrame(f); });
 await p.click('.topbar [data-act=back]'); await p.waitForTimeout(900);
 const k = await p.evaluate(() => window.__k); k.filter((x, i) => i % 2 === 0).forEach((x) => console.log(x.join('  '))); await b.close(); })();
