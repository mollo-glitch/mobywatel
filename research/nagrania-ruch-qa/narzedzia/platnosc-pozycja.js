// Gdzie ląduje opłacona pozycja po symulacji płatności: node platnosc-pozycja.js <port> <szer> <wys> [plik]
const { chromium } = require('playwright');
const [, , PORT, W, H, OUT] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: +W, height: +H }, isMobile: +W < 800, hasTouch: +W < 800, deviceScaleFactor: OUT ? 2 : 1 }); const p = await c.newPage();
 await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
 await p.evaluate(() => APP.nav('platnosci')); await p.waitForTimeout(700);
 const id = await p.$eval('[data-act=pay]', (b) => b.dataset.id);
 await p.click('[data-act=pay]'); await p.waitForTimeout(600); await p.click('#s2sheet [role=radio], #s2sheet input[type=radio]').catch(() => {}); await p.click('[data-act=pay-confirm]'); await p.waitForTimeout(1300);
 const r = await p.evaluate((id) => { const scr = document.querySelector('.screen').getBoundingClientRect(); const k = document.getElementById('pay-' + id).getBoundingClientRect(); const pill = document.querySelector('#pay-' + id + ' .pill-ok'); const pr = pill && pill.getBoundingClientRect(); const t = document.querySelector('#toast, .toast'); const tr = t && !t.hidden ? t.getBoundingClientRect() : null;
   return { ekran: [Math.round(scr.top), Math.round(scr.bottom)], karta: [Math.round(k.top), Math.round(k.bottom)], znacznik: pr ? [Math.round(pr.top), Math.round(pr.bottom)] : null, komunikat: tr ? [Math.round(tr.top), Math.round(tr.bottom)] : null, tekst: t && t.textContent.trim(), widoczny: pr ? pr.bottom <= scr.bottom && pr.top >= scr.top : false }; }, id);
 console.log(W + 'x' + H, JSON.stringify(r)); if (OUT) await p.screenshot({ path: OUT }); await b.close(); })();
