// Kadry referencyjne do storyboardu V10 z aktualnego buildu (390×844, DPR 2). node kadry-ref.js <port> <katalog>
const { chromium } = require('playwright'); const fs = require('fs');
const [, , PORT, OUT] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const p = await c.newPage();
 const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); console.log('kadr', n); };
 const chips = async () => p.evaluate(() => [...document.querySelectorAll('.chat-log .chip, .chat-log .qcard button, .chat-log button')].slice(-8).map((x) => x.textContent.trim().slice(0, 50)));
 await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await shot('01-logowanie');
 await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2600); await shot('02-start');
 await p.click('#env-btn'); await p.waitForTimeout(130); await shot('03a-powiadomienia-w-trakcie'); await p.waitForTimeout(600); await shot('03b-powiadomienia'); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 await p.click('.s2-attn-item .s2-why-btn'); await p.waitForTimeout(120); await shot('04a-dlaczego-w-trakcie'); await p.waitForTimeout(500); await shot('04b-dlaczego'); await p.click('.s2-attn-item .s2-why-btn'); await p.waitForTimeout(400);
 await p.click('.s2-attn-item [data-act=item]'); await p.waitForTimeout(900); await shot('05-arkusz-oc');
 await p.click('text=Sprawdź, co zrobić'); await p.waitForTimeout(250); await shot('06a-spinka-pisze'); await p.waitForTimeout(1800); await shot('06b-spinka-plan'); console.log('podpowiedzi:', await chips());
 const ask = p.locator('.chat-log button', { hasText: 'Co mogę zrobić?' }).last(); if (await ask.count()) { await ask.click(); await p.waitForTimeout(250); await shot('07a-pisze-2'); await p.waitForTimeout(1900); await shot('07b-mozliwosci'); console.log('podpowiedzi:', await chips()); }
 const stay = p.locator('.chat-log button', { hasText: 'Zostaję' }).last(); if (await stay.count()) { await stay.click(); await p.waitForTimeout(2000); await shot('08-zostaje'); console.log('podpowiedzi:', await chips()); }
 const rem = p.locator('.chat-log button', { hasText: /przypomnij/i }).last(); if (await rem.count()) { await rem.click(); await p.waitForTimeout(2000); await shot('09-przypomnienie'); console.log('ostatnia wiadomość:', await p.evaluate(() => [...document.querySelectorAll('.chat-log .msg')].pop().textContent.trim().slice(0, 200))); }
 await p.evaluate(() => APP.nav('start')); await p.waitForTimeout(800);
 await p.locator('.s2-attn-item button', { hasText: 'Zgłoś' }).first().click(); await p.waitForTimeout(900); await shot('10-kreator-1'); console.log('trasa:', await p.evaluate(() => APP.cur().name + ' ' + JSON.stringify(APP.cur().params)));
 await p.click('[data-act=w-next]'); await p.waitForTimeout(90); await shot('11a-kreator-krok-w-trakcie'); await p.waitForTimeout(700); await shot('11b-kreator-2');
 await p.click('[data-act=w-next]'); await p.waitForTimeout(800); await p.click('[data-act=w-next]'); await p.waitForTimeout(900); await shot('12-walidacja');
 await p.fill('#f-imie', 'Zofia'); await p.click('[data-act=w-next]'); await p.waitForTimeout(800); await shot('13-kreator-4');
 for (let i = 0; i < 3; i++) { const n = await p.$('[data-act=w-next]'); if (!n) break; await n.click(); await p.waitForTimeout(900); }
 await shot('14-kreator-koniec'); console.log('koniec kreatora:', await p.evaluate(() => (document.querySelector('.proces h1, .proces h2') || {}).textContent));
 await b.close(); })();
