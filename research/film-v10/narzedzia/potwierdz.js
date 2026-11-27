// Błąd układu w kroku „Podsumowanie” kreatora narodzin (pole wyboru z komunikatem), 390 i 1440 px: node potwierdz.js <katalog>
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const OUT = process.argv[2];
 for (const w of [390, 1440]) { const c = await b.newContext({ viewport: { width: w, height: w > 800 ? 900 : 844 }, deviceScaleFactor: 2, isMobile: w < 800, hasTouch: w < 800 }); const p = await c.newPage();
 await p.goto('http://127.0.0.1:8300/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2600);
 await p.evaluate(() => APP.nav('proces', { id: 'narodziny' })); await p.waitForTimeout(600);
 for (let i = 0; i < 6; i++) { if (await p.$('[data-act=w-next] .ic') && /Potwierdź/.test(await p.textContent('[data-act=w-next]'))) break; if (await p.$('#f-imie') && !(await p.inputValue('#f-imie'))) await p.fill('#f-imie', 'Zofia'); await p.click('[data-act=w-next]'); await p.waitForTimeout(700); }
 console.log(w, 'krok:', await p.textContent('.s2-step-now')); await p.click('[data-act=w-next]'); await p.waitForTimeout(900);
 const r = await p.evaluate(() => { const fs = document.querySelector('.has-err'); const e = fs && fs.querySelector('.s2-err'); const lab = fs && fs.querySelector('label'); const re = (x) => x && x.getBoundingClientRect(); return { pole: fs && fs.tagName + '.' + fs.className, blad: e && [Math.round(re(e).width), Math.round(re(e).height), e.textContent], etykieta: lab && [Math.round(re(lab).width), lab.textContent.trim().slice(0, 60)], css: e && getComputedStyle(e.parentElement).display + ' ' + getComputedStyle(e.parentElement).flexDirection }; });
 console.log(JSON.stringify(r)); await p.evaluate(() => document.querySelector('.has-err').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300); await p.screenshot({ path: OUT + '/19-potwierdzenie-blad-' + w + '.png' }); await c.close(); }
 await b.close(); })();
