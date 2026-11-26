// Runda ruchu i logowania: logowanie do prototypu i ruch w aplikacji (Chromium, Playwright).
//   node logowanie-ruch-test.js <port statyczny dist/> <axe.min.js>
// Logowanie (runda porządkowa): ekran w telefonie, marka Spinka, brak godła i ekranu startowego, pasek prototypu, błędy pól i podsumowanie (fokus,
// aria-invalid), zły format e-maila, złe dane (stan ładowania, ogólny komunikat, wyczyszczone hasło), pokaż/ukryj hasło,
// „Wpisz za mnie”, Enter, sukces i przejście do Startu, wejście bez logowania, żadnych zapytań sieciowych i zapisu danych
// logowania, axe, 320/390/1440 px bez przewijania w bok, ograniczony ruch.
// Ruch: kaskada Startu po zalogowaniu (raz), ikona zakładki, przesuwany przełącznik dokumentów, przejścia wyszukiwarki,
// brak animacji przy ograniczonym ruchu, brak przesunięć układu (CLS) w czasie animacji.
const { chromium } = require('playwright'); const fs = require('fs');
const [, , PORT, AXE_PATH] = process.argv;
const BASE = 'http://127.0.0.1:' + (PORT || '8300') + '/index.html';
const AXE = fs.readFileSync(AXE_PATH, 'utf8');
const R = []; const ok = (co, w, sz) => { R.push({ co, ok: !!w }); console.log((w ? '✓ ' : '✗ ') + co + (sz !== undefined ? ' | ' + JSON.stringify(sz).slice(0, 400) : '')); };
const wait = (p, ms) => p.waitForTimeout(ms);
const DEMO = { email: 'demo@spinka.example', pass: 'Spinka-2026' };

async function open(b, o) {
  o = o || {};
  const w = o.w || 390;
  const c = await b.newContext({ viewport: { width: w, height: o.h || 844 }, isMobile: w < 500, hasTouch: w < 500, reducedMotion: o.rm ? 'reduce' : 'no-preference' });
  const p = await c.newPage(); const errs = []; const reqs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('request', (r) => reqs.push(r.url()));
  await p.goto(BASE); await p.waitForSelector('#entry:not([hidden])', { timeout: 20000 }); await wait(p, o.rm ? 200 : 1200);
  return { c, p, errs, reqs };
}
const axe = async (p, sel) => { await p.addScriptTag({ content: AXE }); return p.evaluate(async (s) => (await axe.run(document.querySelector(s), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] })).violations.map((v) => v.id + ':' + v.nodes.length), sel); };
const scr = (p) => p.evaluate(() => { const v = document.querySelector('#main > .screen'); return v ? v.className.replace('screen ', '') : null; });

(async () => {
  const b = await chromium.launch();

  // 1. Wygląd i uczciwość ekranu logowania: ekran aplikacji (w telefonie), bez godła i bez „mObywatel” w marce
  for (const [w, h] of [[390, 844], [320, 640], [1440, 900]]) {
    const { c, p, errs } = await open(b, { w, h });
    const d = await p.evaluate(() => {
      const en = document.getElementById('entry'); const app = document.getElementById('app');
      const r = en.getBoundingClientRect(); const a = app.getBoundingClientRect(); const bar = document.querySelector('.proto-bar');
      return { inApp: app.contains(en) && r.left >= a.left - 1 && r.right <= a.right + 1, godlo: !!document.querySelector('.godlo, use[href^="#godlo"], #godlo, #splash'),
        brand: en.querySelector('.si-name').textContent, mob: /mObywatel/.test(en.querySelector('.si-art').textContent),
        proto: bar.textContent, protoVis: bar.getBoundingClientRect().height > 0 && r.top >= bar.getBoundingClientRect().bottom - 1, overflow: en.scrollWidth - en.clientWidth,
        mark: !!en.querySelector('.si-mark svg'), rosette: en.querySelectorAll('.si-rosette path').length,
        guide: (() => { const g = document.querySelector('.guide-entry'); return g && g.getClientRects().length ? g.textContent.includes('Przykład z prototypu') : null; })() };
    });
    ok(w + ' px: logowanie w telefonie (scena aplikacji), marka Spinka, brak godła i ekranu startowego, pasek prototypu nad logowaniem, bez przewijania w bok',
      d.inApp && !d.godlo && d.brand === 'Spinka' && !d.mob && /Prototyp/.test(d.proto) && d.protoVis && d.overflow <= 0 && d.mark && d.rosette === 16 && (w < 980 ? d.guide === null : d.guide === true), d);
    if (w === 390 || w === 1440) { const v = await axe(p, w < 980 ? '#entry' : 'body'); ok(w + ' px: axe bez naruszeń na ekranie logowania' + (w < 980 ? '' : ' (z przewodnikiem)'), v.length === 0, v); }
    ok(w + ' px: bez błędów strony', errs.length === 0, errs);
    await c.close();
  }

  // 2. Błędy, złe dane, sukces
  { const { c, p, errs, reqs } = await open(b);
    const before = reqs.length;
    await p.click('.si-submit'); await wait(p, 400);
    const e1 = await p.evaluate(() => ({ sum: !document.getElementById('si-errsum').hidden, focus: document.activeElement.id, links: document.querySelectorAll('#si-errsum a').length,
      inv: ['si-email', 'si-pass'].map((id) => document.getElementById(id).getAttribute('aria-invalid')), msgs: ['si-email-err', 'si-pass-err'].map((id) => document.getElementById(id).textContent) }));
    ok('Puste pola: podsumowanie błędów z fokusem i łączami, pola aria-invalid, komunikat przy każdym polu', e1.sum && e1.focus === 'si-errsum' && e1.links === 2 && e1.inv.every((x) => x === 'true') && /Wpisz adres e-mail/.test(e1.msgs[0]) && /Wpisz hasło/.test(e1.msgs[1]), e1);
    await p.click('#si-errsum a[data-si-to="si-pass"]'); await wait(p, 300);
    ok('Łącze w podsumowaniu przenosi fokus do pola', await p.evaluate(() => document.activeElement.id === 'si-pass'));
    await p.fill('#si-email', 'jan.kowalski'); await wait(p, 200);
    const e2 = await p.evaluate(() => document.getElementById('si-email-err').textContent);
    ok('Po pierwszej próbie błąd odświeża się przy pisaniu: zły format adresu', /nazwa@domena/.test(e2), e2);
    await p.fill('#si-email', 'jan@example.com'); await wait(p, 200);
    ok('Poprawiony adres: błąd znika (pole oznaczone jako poprawione)', await p.evaluate(() => document.getElementById('si-email-err').hidden && !document.getElementById('si-email').hasAttribute('aria-invalid')));
    await p.fill('#si-pass', 'zle-haslo');
    await p.press('#si-pass', 'Enter'); await wait(p, 250);
    const busy = await p.evaluate(() => ({ busy: document.querySelector('.si-submit').getAttribute('aria-busy'), ro: document.getElementById('si-pass').readOnly, st: document.getElementById('si-status').textContent }));
    ok('Enter wysyła formularz; w czasie sprawdzania: aria-busy, pola tylko do odczytu, komunikat stanu', busy.busy === 'true' && busy.ro && /Sprawdzam/.test(busy.st), busy);
    await wait(p, 1100);
    const bad = await p.evaluate(() => ({ t: document.getElementById('si-errsum').textContent, pass: document.getElementById('si-pass').value, email: document.getElementById('si-email').value, focus: document.activeElement.id, busy: document.querySelector('.si-submit').getAttribute('aria-busy'), entry: !document.getElementById('entry').hidden }));
    ok('Złe dane: ogólny komunikat „Nieprawidłowy e-mail lub hasło”, hasło wyczyszczone, e-mail zostaje, fokus na podsumowaniu, nadal na ekranie logowania', /Nieprawidłowy e-mail lub hasło/.test(bad.t) && bad.pass === '' && bad.email === 'jan@example.com' && bad.focus === 'si-errsum' && bad.busy === 'false' && bad.entry, bad);
    await p.fill('#si-pass', 'Spinka-2026'); await p.fill('#si-email', 'inny@example.com'); await p.click('.si-submit'); await wait(p, 1300);
    ok('Druga nieudana próba: podpowiedź przy danych demonstracyjnych', await p.evaluate(() => document.getElementById('si-demo').classList.contains('hint') && !document.getElementById('entry').hidden));
    await p.fill('#si-pass', 'tajne'); await p.click('[data-act=si-eye]');
    const eye = await p.evaluate(() => ({ type: document.getElementById('si-pass').type, pressed: document.querySelector('[data-act=si-eye]').getAttribute('aria-pressed'), label: document.querySelector('[data-act=si-eye] .sr-only').textContent }));
    await p.click('[data-act=si-eye]');
    const eye2 = await p.evaluate(() => document.getElementById('si-pass').type);
    ok('Pokaż / ukryj hasło: typ pola, aria-pressed i nazwa przycisku', eye.type === 'text' && eye.pressed === 'true' && eye.label === 'Ukryj hasło' && eye2 === 'password', eye);
    await p.click('[data-act=si-fill]'); await wait(p, 900);
    const filled = await p.evaluate(() => ({ e: document.getElementById('si-email').value, focus: document.activeElement.classList.contains('si-submit') }));
    ok('„Wpisz za mnie” wpisuje dane konta demonstracyjnego i przenosi fokus na „Zaloguj się”', filled.e === 'demo@spinka.example' && filled.focus, filled);
    await p.click('.si-submit'); await wait(p, 1100);
    const succ = await p.evaluate(() => ({ ok: document.querySelector('.si-submit').classList.contains('is-ok'), st: document.getElementById('si-status').textContent }));
    ok('Sukces: ptaszek w przycisku i komunikat „Zalogowano do prototypu”', succ.ok && /Zalogowano do prototypu/.test(succ.st), succ);
    await wait(p, 1400);
    const after = await p.evaluate(() => ({ entry: document.getElementById('entry').hidden, inert: document.body.classList.contains('at-gate'), main: document.getElementById('main').hasAttribute('inert'),
      store: JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage)), fields: document.getElementById('si-email').value + document.getElementById('si-pass').value }));
    ok('Po zalogowaniu: Start, ekran logowania ukryty, aplikacja aktywna (bez inert)', after.entry && !after.inert && !after.main && (await scr(p)) === 'start', after);
    const ident = await p.evaluate(async () => {
      const seen = [];
      for (const n of ['start', 'docs', 'uslugi', 'more', 'cases', 'chat']) { window.APP.nav(n); await new Promise((r) => setTimeout(r, 300)); seen.push(document.getElementById('topbar').textContent.trim().slice(0, 40)); }
      window.APP.nav('start');
      return { godlo: !!document.querySelector('.godlo, use[href^="#godlo"], #godlo, #splash'), mobInHeader: seen.some((t) => /mObywatel/.test(t)), brand: Array.from(document.querySelectorAll('.brand-name')).map((x) => x.textContent), seals: document.querySelectorAll('.env-seal .godlo').length };
    });
    ok('Tożsamość: w aplikacji nie ma godła, ekranu startowego z godłem ani nazwy „mObywatel” w nagłówku; znak słowny Spinki', !ident.godlo && !ident.mobInHeader && ident.seals === 0 && ident.brand.every((x) => x === 'Spinka'), ident);
    ok('Dane logowania nie są zapisane w przeglądarce ani w polach', !/Spinka-2026|tajne|zle-haslo|jan@example/.test(after.store) && after.fields === '', after.store.length);
    const net = reqs.slice(before).filter((u) => !u.startsWith('data:') && !/fonts\.(googleapis|gstatic)\.com/.test(u));
    ok('Logowanie nie wysyła żadnych zapytań sieciowych', net.length === 0, net);
    ok('Logowanie: bez błędów strony', errs.length === 0, errs);
    await c.close(); }

  // 3. Wejście bez logowania (wybór osoby) nadal działa; klawiatura
  { const { c, p } = await open(b);
    await p.keyboard.press('Tab');
    const order = [];
    for (let i = 0; i < 6; i++) { order.push(await p.evaluate(() => document.activeElement.id || document.activeElement.dataset.act || document.activeElement.className)); await p.keyboard.press('Tab'); }
    ok('Klawiatura: kolejność Wpisz za mnie → e-mail → hasło → pokaż hasło → Zaloguj się → wejście bez logowania', order.join() === 'si-fill,si-email,si-pass,si-eye,btn primary wide si-submit,entry-demo', order);
    await p.click('[data-act=entry-demo]'); await wait(p, 400);
    const l = await p.evaluate(() => ({ login: !document.getElementById('login').hidden, entry: document.getElementById('entry').hidden, stage: false }));
    await p.click('[data-act=enter]'); await wait(p, 900);
    ok('„Wejdź jako osoba demonstracyjna”: wybór osoby, potem Start', l.login && l.entry && !l.stage && (await scr(p)) === 'start', l);
    await c.close(); }

  // 4. Ruch w aplikacji
  { const { c, p, errs } = await open(b, { w: 1440, h: 900 });
    await p.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: false }); });
    await p.click('[data-act=si-fill]'); await wait(p, 900); await p.click('.si-submit'); await wait(p, 1500);
    const st = await p.evaluate(() => document.querySelectorAll('#main .screen.start *').length && Array.from(document.querySelectorAll('#main .screen.start *')).reduce((n, e) => n + e.getAnimations().length, 0));
    ok('Start po zalogowaniu: kaskada treści (animacje Web Animations)', st >= 5, st);
    await wait(p, 900);
    await p.click('.tabbar [data-tab=docs]'); await wait(p, 600);
    await p.click('.tabbar [data-tab=start]'); await wait(p, 50);
    const again = await p.evaluate(() => Array.from(document.querySelectorAll('#main .screen.start .s2-attn-item')).reduce((n, e) => n + e.getAnimations().length, 0));
    ok('Powrót na Start: bez ponownej kaskady', again === 0, again);
    await p.click('.tabbar [data-tab=uslugi]'); await wait(p, 30);
    const tabAnim = await p.evaluate(() => document.querySelector('.tab.on .tab-ic').getAnimations().length);
    ok('Zmiana zakładki: ikona nowej zakładki ma krótką animację', tabAnim >= 1, tabAnim);
    await wait(p, 500);
    await p.fill('#u-q', 'pasz'); await wait(p, 30);
    const sa = await p.evaluate(() => Array.from(document.querySelectorAll('#u-res > *')).reduce((n, e) => n + e.getAnimations().length, 0));
    ok('Usługi: pierwsze wyniki wyszukiwania pojawiają się kaskadowo', sa >= 2, sa);
    await wait(p, 500);
    await p.click('.tabbar [data-tab=docs]'); await wait(p, 500);
    const thumb0 = await p.evaluate(() => getComputedStyle(document.querySelector('.dv-switch'), '::before').transform);
    await p.click('[data-act=doc-view][data-v=list]'); await wait(p, 700);
    const thumb1 = await p.evaluate(() => getComputedStyle(document.querySelector('.dv-switch'), '::before').transform);
    ok('Dokumenty: zaznaczenie przełącznika przesuwa się na „Lista”', thumb0 !== thumb1 && /matrix/.test(thumb1), { thumb0, thumb1 });
    await p.click('[data-act=doc-view][data-v=cards]'); await wait(p, 500);
    const cls = await p.evaluate(() => window.__cls);
    ok('Przesunięcia układu (CLS) w czasie logowania i przejść < 0,1', cls < 0.1, cls);
    ok('Ruch: bez błędów strony', errs.length === 0, errs);
    await c.close(); }

  // 5. Ograniczony ruch
  { const { c, p, errs } = await open(b, { rm: true });
    const a0 = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    await p.click('.si-submit'); await wait(p, 100);
    await p.click('[data-act=si-fill]'); await wait(p, 100);
    const filled = await p.evaluate(() => document.getElementById('si-email').value);
    await p.click('.si-submit'); await wait(p, 700);
    const a1 = await p.evaluate(() => ({ entry: document.getElementById('entry').hidden, anims: document.getAnimations().filter((a) => a.playState === 'running' && !(a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.si-spin'))).length }));
    ok('Ograniczony ruch: ekran logowania bez animacji wejścia, „Wpisz za mnie” od razu, logowanie bez przejścia, Start bez kaskady', a0 === 0 && filled === DEMO.email && a1.entry && a1.anims === 0 && (await scr(p)) === 'start', { a0, a1 });
    ok('Ograniczony ruch: bez błędów strony', errs.length === 0, errs);
    await c.close(); }

  await b.close();
  const bad = R.filter((r) => !r.ok);
  console.log('\nRAZEM', R.length, '| nieudane', bad.length);
  process.exit(bad.length ? 1 : 0);
})();
