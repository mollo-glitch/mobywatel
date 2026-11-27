// Wskaźnik „Spinka pisze” przy pytaniu wpisanym własnymi słowami (w rozmowie i na Starcie), pomiar co 80 ms: node pytanie2.js <katalog>
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const OUT = process.argv[2];
 for (const [nazwa, gdzie] of [['rozmowa', 'chat'], ['start', 'start']]) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const p = await c.newPage();
  await p.goto('http://127.0.0.1:8300/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2600);
  if (gdzie === 'chat') { await p.click('.tabbar [data-tab=chat]'); await p.waitForTimeout(1000); await p.click('.chat-input input, .chat-input textarea, input[placeholder^="Napisz"]'); }
  else await p.click('input[placeholder="Co chcesz załatwić?"]');
  await p.keyboard.type('Kończy mi się OC, co teraz?', { delay: 20 }); await p.keyboard.press('Enter');
  const t = []; let shot = false; for (let i = 0; i < 25; i++) { const r = await p.evaluate(() => ({ pisze: !!document.querySelector('.typing'), trasa: APP.cur().name })); t.push((r.pisze ? 'P' : '-') + r.trasa[0]); if (r.pisze && !shot) { shot = true; await p.waitForTimeout(150); await p.screenshot({ path: OUT + '/17-pisze-' + nazwa + '.png' }); } await p.waitForTimeout(80); }
  await p.waitForTimeout(800); await p.screenshot({ path: OUT + '/18-odpowiedz-' + nazwa + '.png' });
  console.log(nazwa, 'co 80 ms:', t.join(' '), '|', await p.evaluate(() => [...document.querySelectorAll('.chat-log .msg')].slice(-1).map((m) => m.textContent.trim().slice(0, 140))), await p.evaluate(() => [...document.querySelectorAll('.chat-log button')].slice(-4).map((x) => x.textContent.trim().slice(0, 40))));
  await c.close(); }
 await b.close(); })();
