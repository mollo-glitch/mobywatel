// Wejście Więcej → Kalendarz, zrzuty co 20 ms czasu animacji (spowolnienie 10×): node klatki-nagl.js <port> <katalog>
const { chromium } = require('playwright'); const fs = require('fs');
const [, , PORT, OUT] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await c.newPage();
 await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])'); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForTimeout(2500);
 await p.click('.tabbar [data-tab=more]'); await p.waitForTimeout(900);
 const s = await c.newCDPSession(p); await s.send('Animation.enable'); await s.send('Animation.setPlaybackRate', { playbackRate: 0.1 });
 await p.click('.screen [data-go=kalendarz]'); fs.mkdirSync(OUT, { recursive: true });
 for (let i = 0; i < 14; i++) { fs.writeFileSync(OUT + '/k' + String(i).padStart(2, '0') + '.png', await p.screenshot({ clip: { x: 0, y: 60, width: 390, height: 200 } })); await p.waitForTimeout(200); }
 await b.close(); })();
