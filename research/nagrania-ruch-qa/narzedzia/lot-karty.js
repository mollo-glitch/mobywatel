// Lot kopii karty przy zamykaniu dokumentu po przewinięciu szczegółów: node lot-karty.js <port> <przewiniecie>
const { chromium } = require('playwright');
const [, , PORT, SCROLL = '120'] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await c.newPage();
 await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
 await p.click('.tabbar [data-tab=docs]'); await p.waitForTimeout(1200); await p.click('.dcard.is-front'); await p.waitForTimeout(1500);
 await p.evaluate((y) => document.querySelector('.screen').scrollBy(0, y), +SCROLL); await p.waitForTimeout(400);
 const det = await p.evaluate(() => { const h = document.querySelector('.screen .dcard'); const r = h.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.height)]; });
 await p.click('.topbar [data-act=back]');
 const tr = await p.evaluate(() => new Promise((res) => { const out = []; const t0 = performance.now(); const f = () => {
   const copy = [...document.body.children].find((e) => e.style && e.style.position === 'fixed' && e.style.zIndex === '40');
   const t = document.querySelector('.screen .dcard.is-front'); const cr = copy && copy.getBoundingClientRect(); const tr = t && t.getBoundingClientRect();
   out.push([Math.round(performance.now() - t0), cr ? [Math.round(cr.top), Math.round(cr.bottom), Math.round(cr.height)] : '-', tr ? [Math.round(tr.top), Math.round(tr.bottom)] : '-', t ? (t.getAnimations()[0] ? Number(getComputedStyle(t).opacity).toFixed(2) : getComputedStyle(t).opacity) : '-', copy ? Number(getComputedStyle(copy).opacity).toFixed(2) : '-']);
   if (performance.now() - t0 < 420) requestAnimationFrame(f); else res(out); }; requestAnimationFrame(f); }));
 console.log('przewinięcie', SCROLL, 'karta szczegółów [top, wys]', det); console.log('ms | kopia [top,bottom,wys] | cel [top,bottom] | krycie celu | krycie kopii'); tr.forEach((x) => console.log(x.map((y) => JSON.stringify(y)).join('  ')));
 await b.close(); })();
