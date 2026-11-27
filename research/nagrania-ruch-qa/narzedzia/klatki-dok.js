// Zrzuty co klatkę przy zamykaniu dokumentu (animacje zwolnione 10× przez CDP): node klatki-dok.js <port> <plik> [przewiniecie]
const { chromium } = require('playwright');
const [, , PORT, OUT, SCROLL = '200'] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await c.newPage();
 await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
 await p.click('.tabbar [data-tab=docs]'); await p.waitForTimeout(1200); await p.click('.dcard.is-front'); await p.waitForTimeout(1500);
 await p.evaluate((y) => document.querySelector('.screen').scrollBy(0, y), +SCROLL); await p.waitForTimeout(400);
 const s = await c.newCDPSession(p); await s.send('Animation.enable'); await s.send('Animation.setPlaybackRate', { playbackRate: 0.1 });
 await p.click('.topbar [data-act=back]'); const shots = [];
 for (let i = 0; i < 12; i++) { shots.push(await p.screenshot({ clip: { x: 0, y: 0, width: 390, height: 600 } })); await p.waitForTimeout(260); }
 require('fs').mkdirSync(OUT, { recursive: true }); shots.forEach((x, i) => require('fs').writeFileSync(OUT + '/k' + String(i).padStart(2, '0') + '.png', x)); await b.close(); })();
