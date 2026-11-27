// Nagrania interakcji w prawdziwej aplikacji: node nagraj.js <port> <katalog> [tempo=1] [tylko-scenariusz]
// Każdy scenariusz to osobny kontekst przeglądarki i osobny plik wideo. Logowanie kontem demonstracyjnym przez formularz.
// Szary pierścień w miejscu dotknięcia to nakładka nagrania (nie część aplikacji).
const { chromium } = require('playwright'); const fs = require('fs');
const [, , PORT, OUT, RATE = '1', ONLY] = process.argv; fs.mkdirSync(OUT, { recursive: true });
const URL = 'http://127.0.0.1:' + PORT + '/index.html';
const TAP = `addEventListener('pointerdown', (e) => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;left:' + (e.clientX - 18) + 'px;top:' + (e.clientY - 18) + 'px;width:36px;height:36px;border-radius:50%;border:3px solid rgba(90,90,90,.55);background:rgba(120,120,120,.18)'; document.documentElement.appendChild(d); d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: 'forwards' }).onfinish = () => d.remove(); }, true);`;
const login = async (p, slow) => {
  await p.goto(URL); await p.waitForSelector('#entry:not([hidden])'); await p.waitForTimeout(slow ? 900 : 300);
  if (slow) { await p.click('#si-email'); await p.keyboard.type('demo@spinka.example', { delay: 25 }); await p.click('#si-pass'); await p.keyboard.type('Spinka-2026', { delay: 35 }); await p.waitForTimeout(300); }
  else { await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); }
  await p.click('.si-submit'); await p.waitForSelector('.tabbar', { state: 'visible' }); await p.waitForTimeout(slow ? 2200 : 2600);
};
const W = (p, ms) => p.waitForTimeout(ms * (+RATE >= 1 ? 1 : 1 / +RATE * 0.6));
const tab = async (p, t) => { await p.click('.tabbar [data-tab=' + t + ']'); };
const S = {
  '01-logowanie-i-zakladki': async (p) => { await tab(p, 'docs'); await W(p, 1300); await tab(p, 'uslugi'); await W(p, 1300); await tab(p, 'chat'); await W(p, 1500); await tab(p, 'start'); await W(p, 1300); await tab(p, 'more'); await W(p, 1200); await tab(p, 'start'); await W(p, 1200); },
  '02-dokument-otwarcie-zamkniecie': async (p) => { await tab(p, 'docs'); await W(p, 1200);
    const tr = await p.$('.dcard.is-front'); const bx = await tr.boundingBox();
    await p.mouse.move(bx.x + bx.width * .8, bx.y + bx.height / 2); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(bx.x + bx.width * .8 - i * 18, bx.y + bx.height / 2); await p.waitForTimeout(16); } await p.mouse.up(); await W(p, 1100);
    await p.click('.dcard.is-front'); await W(p, 1600); await p.evaluate(() => document.querySelector('.screen').scrollBy({ top: 260, behavior: 'smooth' })); await W(p, 900);
    await p.click('.topbar [data-act=back]'); await W(p, 1500); },
  '03-kreator-kroki-i-postep': async (p) => { await tab(p, 'uslugi'); await W(p, 900);
    const s = await p.$('.s2-search input, input.s2-search, .s2-search'); if (s) { await s.click(); await p.keyboard.type('narodzin', { delay: 60 }); await W(p, 900); }
    const r = await p.$('text=/zgłoszenie narodzin/i'); if (r) await r.click(); else await p.evaluate(() => APP.nav('proces', { id: 'narodziny' })); await W(p, 1300);
    if (!(await p.$('[data-act=w-next]'))) { await p.evaluate(() => APP.nav('proces', { id: 'narodziny' })); await W(p, 1000); }
    await p.click('[data-act=w-next]'); await W(p, 1300); await p.click('[data-act=w-next]'); await W(p, 1300);
    await p.click('[data-act=w-prev]'); await W(p, 1300); await p.click('[data-act=w-prev]'); await W(p, 1300);
    await p.click('[data-act=w-next]'); await W(p, 1200); await p.click('[data-act=w-next]'); await W(p, 1200); },
  '04-walidacja-i-pasek': async (p) => { await p.evaluate(() => APP.nav('proces', { id: 'narodziny' })); await W(p, 1000);
    for (let i = 0; i < 5; i++) { await p.click('[data-act=w-next]'); await W(p, 1100); if (await p.$('.s2-errsum:not([hidden])')) break; }
    await W(p, 1500); const f = await p.$('[data-field] .has-err input, .has-err input'); const inp = f || await p.$('.s2-field.has-err input, [aria-invalid=true]');
    if (inp) { await inp.click(); await W(p, 500); await p.keyboard.type('Zofia', { delay: 70 }); await W(p, 600); }
    await p.click('[data-act=w-next]'); await W(p, 1500); },
  '05-dlaczego-tutaj': async (p) => { await W(p, 600); const b = await p.$('.s2-attn-item .s2-why-btn'); await b.scrollIntoViewIfNeeded(); await W(p, 500); await b.click(); await W(p, 1500); await b.click(); await W(p, 1300); },
  '06-platnosc': async (p) => { await p.evaluate(() => APP.nav('platnosci')); await W(p, 1300);
    await p.click('[data-act=pay]'); await W(p, 1100); const r = await p.$('#s2sheet input[type=radio], #s2sheet [role=radio], #s2sheet label'); if (r) { await r.click(); await W(p, 500); }
    await p.click('[data-act=pay-confirm]'); await W(p, 2600); },
  '07-powiadomienia': async (p) => { await W(p, 500); await p.click('[data-act=msgs]'); await W(p, 1600);
    const it = await p.$('.msgs-list > li button, .msgs-list > li a'); if (it) { await it.click(); await W(p, 1600); } else { await p.keyboard.press('Escape'); await W(p, 900); } },
  '08-spinka-pisze': async (p) => { await tab(p, 'chat'); await W(p, 1300); const c = await p.$('.chat-log .chip'); if (c) { await c.click(); await W(p, 3800); } const c2 = await p.$('.chat-log .chips:last-of-type .chip, .chat-log .chip'); if (c2) { await c2.click().catch(() => {}); await W(p, 3000); } },
  '09-naglowek-szczegoly': async (p) => { await tab(p, 'more'); await W(p, 1100); await p.click('.screen [data-act=kalendarz], .screen [data-go=kalendarz]'); await W(p, 1400); await p.click('.topbar [data-act=back]'); await W(p, 1300);
    await tab(p, 'start'); await W(p, 1000); const c2 = await p.$('.screen [data-act=item]'); await c2.click(); await W(p, 1400); if (await p.$('.topbar [data-act=back]')) await p.click('.topbar [data-act=back]'); else await p.keyboard.press('Escape'); await W(p, 1300); },
};
const opt = { reduced: process.env.RM === '1', desktop: process.env.DESK === '1' };
(async () => { const b = await chromium.launch();
  for (const [name, fn] of Object.entries(S)) { if (ONLY && !ONLY.split(',').includes(name)) continue;
    const vp = opt.desktop ? { width: 1440, height: 900 } : { width: 390, height: 844 };
    const c = await b.newContext({ viewport: vp, isMobile: !opt.desktop, hasTouch: !opt.desktop, reducedMotion: opt.reduced ? 'reduce' : 'no-preference', recordVideo: { dir: OUT + '/surowe', size: vp } });
    await c.addInitScript(TAP); const p = await c.newPage(); const t0 = Date.now();
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    if (+RATE !== 1) { const s = await c.newCDPSession(p); await s.send('Animation.enable'); await s.send('Animation.setPlaybackRate', { playbackRate: +RATE }); }
    await login(p, name.startsWith('01'));
    const start = name.startsWith('01') ? 0 : (Date.now() - t0) / 1000 - 0.3;
    try { await fn(p); } catch (e) { errs.push('SCENARIUSZ: ' + e.message.split('\n')[0]); }
    await c.close(); const v = await p.video().path();
    fs.renameSync(v, OUT + '/' + name + '.webm'); fs.writeFileSync(OUT + '/' + name + '.start', String(start.toFixed(2)));
    console.log(name, 'start', start.toFixed(2), errs.length ? errs : 'ok');
  }
  await b.close(); })();
