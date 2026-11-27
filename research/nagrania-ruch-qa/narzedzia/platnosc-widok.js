// Widoczność potwierdzenia płatności: node platnosc-widok.js <port> <szer> <wys> [plik] [aa]
const { chromium } = require('playwright');
const [, , PORT, W, H, OUT, AA] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: +W, height: +H }, isMobile: +W < 800, hasTouch: +W < 800, deviceScaleFactor: OUT ? 2 : 1 }); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
 await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
 if (AA) { await p.click('#aa-btn'); await p.waitForTimeout(300); }
 await p.evaluate(() => APP.nav('platnosci')); await p.waitForTimeout(700);
 const btn = await p.$('[data-act=pay]'); const id = await btn.evaluate((b) => b.dataset.id); await btn.scrollIntoViewIfNeeded(); await p.waitForTimeout(200);
 await btn.click(); await p.waitForTimeout(600); await p.click('#s2sheet [role=radio], #s2sheet input[type=radio]').catch(() => {}); await p.click('[data-act=pay-confirm]'); await p.waitForTimeout(1300);
 const r = await p.evaluate((id) => { const scr = document.querySelector('.screen').getBoundingClientRect(); const card = document.getElementById('pay-' + id); const k = card.getBoundingClientRect(); const pill = card.querySelector('.pill-ok').getBoundingClientRect(); const t = document.querySelector('#toast, .toast'); const tr = t && !t.hidden ? t.getBoundingClientRect() : null; const tot = document.querySelector('.s2-total').getBoundingClientRect();
   const vis = (a) => a.height > 0 && a.top >= scr.top && a.bottom <= (tr ? Math.min(scr.bottom, tr.top) : scr.bottom);
   return { kolejnosc: [...document.querySelectorAll('.s2-pays .s2-pay')].map((x) => x.id), znacznikWidoczny: vis(pill), znacznik: [Math.round(pill.top), Math.round(pill.bottom)], sumaWidoczna: vis(tot), suma: document.querySelector('.s2-total').textContent, fokus: document.activeElement.tagName + ' ' + document.activeElement.textContent.slice(0, 30), komunikat: t && t.textContent.trim() }; }, id);
 console.log(W + 'x' + H + (AA ? ' AA' : ''), JSON.stringify(r), errs.length ? errs : '');
 if (OUT) await p.screenshot({ path: OUT });
 await p.evaluate(() => { APP.nav('start'); }); await p.waitForTimeout(400); await p.evaluate(() => APP.nav('platnosci')); await p.waitForTimeout(600);
 console.log('  po ponownym wejściu:', await p.evaluate(() => [...document.querySelectorAll('.s2-pays .s2-pay')].map((x) => x.id).join(', ')));
 await b.close(); })();
