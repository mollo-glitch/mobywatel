// Runda ruchu 3: system ruchu i nowe interakcje (Chromium, Playwright).
//   node system-ruchu-test.js <port statyczny dist/>
// Sprawdza: tokeny czasu w CSS i JS (i 0 ms przy ograniczonym ruchu), kierunek kroku kreatora i dopełnianie paska
// postępu, animację błędów walidacji, rozwijanie i zwijanie „Dlaczego tutaj?”, przestawienie opłaconej należności
// (FLIP) i potwierdzenie, kaskadę w panelu powiadomień, ciągłość nagłówka, wskaźnik „pisze”, brak przesunięć układu
// bez udziału użytkownika i to, że przy ograniczonym ruchu stan końcowy pojawia się od razu i nic się nie rusza.
// Po przeglądzie (QA ruchu): komunikat błędu kreatora nie chowa się pod przyklejonym paskiem „Wstecz / Dalej”.
// Runda końcowa: komunikat po płatności nazywa opłaconą pozycję; przy View Transition nagłówek bez drugiego przenikania.
// Runda przedpremierowa: opłacona pozycja zmienia się w miejscu; karta dokumentu po przewinięciu szczegółów ląduje
// dokładnie na karcie w karuzeli; nagłówek gotowy po 150 ms.
const { chromium } = require('playwright');
const [, , PORT] = process.argv;
const BASE = 'http://127.0.0.1:' + (PORT || '8300') + '/index.html';
const R = []; const ok = (co, w, sz) => { R.push({ co, ok: !!w }); console.log((w ? '✓ ' : '✗ ') + co + (sz !== undefined ? ' | ' + JSON.stringify(sz).slice(0, 400) : '')); };
const wait = (p, ms) => p.waitForTimeout(ms);
const nav = (p, n, a) => p.evaluate(([n, a]) => window.APP.nav(n, a || {}), [n, a || null]);
// Klatki kluczowe wszystkich trwających animacji danego elementu (transform/opacity/height).
const anims = (p, sel) => p.evaluate((s) => { const el = document.querySelector(s); return el ? el.getAnimations().map((a) => (a.effect.getKeyframes ? a.effect.getKeyframes() : []).map((k) => k.transform || k.height || k.opacity || k.boxShadow || '').join('→')) : null; }, sel);

async function open(b, rm) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: rm ? 'reduce' : 'no-preference' });
  const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(BASE); await p.waitForSelector('#entry:not([hidden])', { timeout: 20000 });
  await p.click('[data-act=entry-demo]'); await wait(p, 250); await p.click('[data-act=enter]'); await wait(p, 1200);
  await p.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift' }); });
  return { c, p, errs };
}

(async () => {
  const b = await chromium.launch();

  // 1. Tokeny
  { const { c, p } = await open(b, false);
    const t = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement); const g = (n) => cs.getPropertyValue(n).trim(); const M = window.APP.ui.MOTION;
      return { css: [g('--t-press'), g('--t-fast'), g('--t-base'), g('--t-panel'), g('--t-spring')], js: [M.press, M.fast, M.base, M.panel, M.spring], ease: !!g('--ease-in') && !!g('--ease-inout') }; });
    ok('Tokeny ruchu: 120/180/240/320/480 ms w CSS i w JS, krzywe wejścia, wyjścia i zmiany w miejscu', t.css.join() === '120ms,180ms,240ms,320ms,480ms' && t.js.join() === '120,180,240,320,480' && t.ease, t);
    await c.close(); }

  const { c, p, errs } = await open(b, false);

  // 2. Kreator: kierunek kroku i pasek postępu
  await nav(p, 'proces', { id: 'narodziny' }); await wait(p, 600);
  await p.click('[data-act=w-next]'); await wait(p, 30);
  const fwd = { body: await anims(p, '.proces .s2-wbody'), seg: await anims(p, '.proces .s2-stepper li.now') };
  await wait(p, 600);
  await p.click('[data-act=w-prev]'); await wait(p, 30);
  const back = { body: await anims(p, '.proces .s2-wbody'), seg: await anims(p, '.proces .s2-stepper li.now') };
  await wait(p, 600);
  ok('Kreator: krok dalej wjeżdża z prawej, a bieżący odcinek paska dopełnia się od lewej', fwd.body.some((k) => /translateX\(24px\)/.test(k)) && fwd.seg.some((k) => /scaleX\(0\)/.test(k)), fwd);
  ok('Kreator: krok wstecz wjeżdża z lewej, bez dopełniania paska', back.body.some((k) => /translateX\(-24px\)/.test(k)) && back.seg.length === 0, back);

  // 3. Walidacja: błędy pojawiają się z ruchem, pole raz drga, podsumowanie wsuwa się
  await p.click('[data-act=w-next]'); await wait(p, 500); await p.click('[data-act=w-next]'); await wait(p, 500);
  const step = await p.evaluate(() => document.querySelector('.s2-step-now b').textContent);
  await p.click('[data-act=w-next]'); await wait(p, 30);
  const v = await p.evaluate(() => { const err = document.querySelector('.s2-err:not([hidden])'); const box = err && err.closest('[data-field]'); const inp = box && box.querySelector('input, select, textarea');
    return { err: err ? err.getAnimations().length : -1, sum: (document.querySelector('.s2-errsum') || { getAnimations: () => [] }).getAnimations().length, nudge: inp ? inp.getAnimations().length + (box.getAnimations ? box.getAnimations().length : 0) : 0, invalid: !!document.querySelector('[aria-invalid="true"]') }; });
  ok('Walidacja (krok „' + step + '”): komunikat i podsumowanie z ruchem, pole z błędem drga raz, aria-invalid', v.err >= 1 && v.sum >= 1 && v.nudge >= 1 && v.invalid, v);
  await wait(p, 500);

  // 4. „Dlaczego tutaj?”: rozwinięcie i zwinięcie wysokością
  await nav(p, 'start'); await wait(p, 600);
  await p.click('.s2-attn-item .s2-why-btn'); await wait(p, 30);
  const wo = await p.evaluate(() => { const b = document.querySelector('.s2-attn-item .s2-why-btn'); const box = document.getElementById(b.getAttribute('aria-controls')); return { a: box.getAnimations().map((x) => x.effect.getKeyframes().map((k) => k.height).join('→')), vis: !box.hidden, exp: b.getAttribute('aria-expanded') }; });
  await wait(p, 400);
  await p.click('.s2-attn-item .s2-why-btn'); await wait(p, 30);
  const wc1 = await p.evaluate(() => { const b = document.querySelector('.s2-attn-item .s2-why-btn'); const box = document.getElementById(b.getAttribute('aria-controls')); return { a: box.getAnimations().length, vis: !box.hidden, exp: b.getAttribute('aria-expanded') }; });
  await wait(p, 400);
  const wc2 = await p.evaluate(() => { const b = document.querySelector('.s2-attn-item .s2-why-btn'); return document.getElementById(b.getAttribute('aria-controls')).hidden; });
  ok('„Dlaczego tutaj?”: rozwija się wysokością (od 0), zwija szybciej i na końcu jest ukryte; aria-expanded od razu', /^0px→\d+px$/.test(wo.a[0] || '') && wo.vis && wo.exp === 'true' && wc1.a >= 1 && wc1.exp === 'false' && wc2, { wo, wc1, wc2 });

  // 5. Płatność (runda przedpremierowa): opłacona pozycja zostaje tam, gdzie ją opłacono, i zmienia się w miejscu
  // (wiersz „Termin” ze znacznikiem „Opłacona w symulacji” jest na ekranie); pozycje pod nią dosuwają się (FLIP),
  // fokus trafia na jej nagłówek, komunikat podaje, ile zostaje do zapłaty. Po ponownym wejściu opłacone są na dole.
  await nav(p, 'platnosci'); await wait(p, 600);
  const order0 = await p.evaluate(() => Array.from(document.querySelectorAll('.s2-pays .s2-pay')).map((x) => x.id));
  const dueShown = await p.evaluate(() => Array.from(document.querySelectorAll('.s2-pay .s2-case-dl > div:first-child')).every((d) => d.getBoundingClientRect().height > 0 && /Termin/.test(d.textContent)));
  await p.click('.s2-pay [data-act=pay]'); await wait(p, 500);
  await p.click('#s2sheet [role=radio], #s2sheet input[type=radio]'); await wait(p, 100);
  await p.click('[data-act=pay-confirm]'); await wait(p, 40);
  const pay = await p.evaluate((first) => { const order = Array.from(document.querySelectorAll('.s2-pays .s2-pay')).map((x) => x.id); const moved = order.map((id) => document.getElementById(id).getAnimations().map((a) => a.effect.getKeyframes()[0].transform || '').join()); return { order, moved, stays: order[0] === first }; }, order0[0]);
  await wait(p, 900);
  const paidView = await p.evaluate((id) => { const scr = document.querySelector('.screen').getBoundingClientRect(); const pill = document.querySelector('#' + id + ' .pill-ok'); const r = pill && pill.getBoundingClientRect(); const t = document.querySelector('#toast, .toast');
    return { pill: !!r && r.height > 0 && r.top >= scr.top && r.bottom <= scr.bottom, focus: document.activeElement.id === 'pay-h-' + id.replace('pay-', ''), toast: t && !t.hidden ? t.textContent.trim() : '', title: document.querySelector('#pay-h-' + id.replace('pay-', '')).textContent, total: document.querySelector('.s2-total b').textContent }; }, order0[0]);
  ok('Płatność: opłacona pozycja zostaje na miejscu, pozycje pod nią dosuwają się (FLIP), znacznik „Opłacona w symulacji” na ekranie, fokus na jej nagłówku', pay.stays && pay.moved.slice(1).some((m) => /translateY/.test(m)) && !/translateY/.test(pay.moved[0]) && paidView.pill && paidView.focus && dueShown, { pay, paidView: { pill: paidView.pill, focus: paidView.focus }, dueShown });
  ok('Płatność: komunikat nazywa pozycję, podaje kwotę, która zostaje do zapłaty, i mówi, że to symulacja bez pobrania pieniędzy', paidView.toast.includes('„' + paidView.title + '”') && paidView.toast.includes('Do zapłaty zostaje ' + paidView.total) && /Symulacja płatności/.test(paidView.toast) && /Żadne pieniądze nie zostały pobrane/.test(paidView.toast), paidView.toast);
  await nav(p, 'start'); await wait(p, 400); await nav(p, 'platnosci'); await wait(p, 500);
  const reorder = await p.evaluate(() => Array.from(document.querySelectorAll('.s2-pays .s2-pay')).map((x) => x.id));
  ok('Płatność: po ponownym wejściu na ekran opłacona pozycja jest na dole listy', reorder[reorder.length - 1] === order0[0], reorder);

  // 6. Powiadomienia: panel odsłania się, wiersze kaskadą
  await nav(p, 'start'); await wait(p, 500);
  await p.click('#env-btn'); await wait(p, 40);
  const ms = await p.evaluate(() => ({ panel: document.getElementById('msgs').getAnimations().length, rows: Array.from(document.querySelectorAll('#msgs .msgs-list > li')).filter((li) => li.getAnimations().length).length }));
  await p.click('#env-btn'); await wait(p, 300);
  ok('Powiadomienia: panel odsłania się od góry, wiersze pojawiają się po kolei', ms.panel >= 1 && ms.rows >= 2, ms);

  // 7. Nagłówek: przy wejściu w szczegóły lewa część przenika się, pasek i reszta zostają. Ścieżka bez przejścia
  // wspólnego elementu (wejście z kodu); przy View Transition nagłówek przenika przeglądarka (sprawdzenie niżej).
  await p.click('.tabbar [data-tab=uslugi]'); await wait(p, 500);
  await nav(p, 'platnosci'); await wait(p, 40);
  const tb = await p.evaluate(() => ({ lead: document.querySelector('#topbar').firstElementChild.getAnimations().length, back: !!document.querySelector('#topbar [data-act=back]'), tabbar: document.querySelector('.tabbar').getAnimations().length }));
  ok('Nagłówek: przy zmianie z sekcji na szczegóły przenika się tylko lewa część („Wróć”); pasek dolny bez ruchu', tb.lead >= 1 && tb.back && tb.tabbar === 0, tb);
  await wait(p, 400);
  // Runda końcowa: przy przejściu wspólnego elementu (Więcej → Kalendarz) przeglądarka przenika cały nagłówek, więc
  // lewa część nie dostaje drugiego przenikania (wcześniej „Wróć” pojawiało się przez to później).
  await p.click('.tabbar [data-tab=more]'); await wait(p, 600);
  await p.click('.screen [data-go=kalendarz]');
  const vtTb = await p.evaluate(() => new Promise((res) => { const t0 = performance.now(); let vt = false, lead = 0, nowy = null; const f = () => { vt = vt || document.documentElement.classList.contains('vt-shared'); const b = document.querySelector('#topbar [data-act=back]'); if (b) lead = Math.max(lead, document.querySelector('#topbar').firstElementChild.getAnimations().length);
    const n = document.getAnimations().find((a) => a.effect && a.effect.pseudoElement === '::view-transition-new(eob-topbar)'); if (n && !nowy) { const t = n.effect.getTiming(); nowy = t.delay + t.duration; }
    if (performance.now() - t0 < 400) requestAnimationFrame(f); else res({ vt, lead, back: !!b, naglowekGotowyMs: nowy }); }; requestAnimationFrame(f); }));
  ok('Nagłówek: przy przejściu wspólnego elementu (Kalendarz) bez drugiego przenikania lewej części; „Wróć” w pełni widoczne po 150 ms (przed końcem wsunięcia treści, 200 ms)', vtTb.back && (!vtTb.vt || (vtTb.lead === 0 && vtTb.naglowekGotowyMs === 150)), vtTb);
  await wait(p, 300);

  // 7b. Zamknięcie dokumentu (runda przedpremierowa). Bez przewinięcia: przejście wspólnego elementu kończy się
  // dokładnie na karcie w karuzeli. Po przewinięciu szczegółów (karta częściowo schowana): kopia karty leci w pełnym
  // rozmiarze i ląduje dokładnie na karcie (wcześniej ok. 20–60 px za nisko i przez chwilę dwie karty).
  const docClose = async (scroll) => {
    await p.click('.tabbar [data-tab=docs]'); await wait(p, 1000); await p.click('.dcard.is-front'); await wait(p, 1400);
    if (scroll) { await p.evaluate((y) => document.querySelector('.screen').scrollBy(0, y), scroll); await wait(p, 300); }
    await p.click('.topbar [data-act=back]');
    return p.evaluate(() => new Promise((res) => { const t0 = performance.now(); let land = null, vt = null; const f = () => {
      const g = document.getAnimations().find((a) => a.effect && a.effect.pseudoElement === '::view-transition-group(eob-shared)');
      if (g && !vt) { const k = g.effect.getKeyframes(); vt = { to: k[k.length - 1].transform, w: k[k.length - 1].width, h: k[k.length - 1].height }; }
      const copy = Array.from(document.body.children).find((e) => e.style && e.style.position === 'fixed' && e.style.zIndex === '40');
      if (copy) { const r = copy.getBoundingClientRect(); land = [Math.round(r.top), Math.round(r.bottom)]; }
      if (performance.now() - t0 < 600) requestAnimationFrame(f); else { const t = document.querySelector('.screen .dcard.is-front').getBoundingClientRect(); res({ vt, land, cel: [Math.round(t.left), Math.round(t.top), Math.round(t.bottom), Math.round(t.width), Math.round(t.height)] }); } };
      requestAnimationFrame(f); }));
  };
  const d0 = await docClose(0); await wait(p, 300);
  const d1 = await docClose(140); await wait(p, 300);
  const vtOk = d0.vt ? d0.vt.to === 'matrix(1, 0, 0, 1, ' + d0.cel[0] + ', ' + d0.cel[1] + ')' && d0.vt.h === d0.cel[4] + 'px' : !!d0.land;
  ok('Zamknięcie dokumentu: bez przewinięcia i po przewinięciu szczegółów karta ląduje dokładnie na karcie w karuzeli', vtOk && d1.land && Math.abs(d1.land[0] - d1.cel[1]) <= 2 && Math.abs(d1.land[1] - d1.cel[2]) <= 2, { d0, d1 });

  // 8. Spinka pisze: fala kropek
  const typ = await p.evaluate(() => { const d = document.createElement('div'); d.className = 'msg bot typing'; d.innerHTML = '<div class="bubble"><span class="dots"><i></i><i></i><i></i></span></div>'; document.body.appendChild(d); const n = getComputedStyle(d.querySelector('i')).animationName; d.remove(); return n; });
  ok('„Spinka pisze”: kropki falują (animacja „pisze”)', typ === 'pisze', typ);

  const cls = await p.evaluate(() => window.__cls);
  ok('Brak przesunięć układu bez udziału użytkownika (CLS < 0,05)', cls < 0.05, cls);
  ok('Bez błędów strony', errs.length === 0, errs);
  await c.close();

  // 9. Ograniczony ruch
  { const { c, p, errs } = await open(b, true);
    const tok = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--t-base').trim());
    await nav(p, 'proces', { id: 'narodziny' }); await wait(p, 400); await p.click('[data-act=w-next]'); await wait(p, 30);
    const wiz = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    await nav(p, 'start'); await wait(p, 300);
    await p.click('.s2-attn-item .s2-why-btn'); await wait(p, 20);
    const w1 = await p.evaluate(() => { const b = document.querySelector('.s2-attn-item .s2-why-btn'); return !document.getElementById(b.getAttribute('aria-controls')).hidden; });
    await p.click('.s2-attn-item .s2-why-btn'); await wait(p, 20);
    const w2 = await p.evaluate(() => { const b = document.querySelector('.s2-attn-item .s2-why-btn'); return document.getElementById(b.getAttribute('aria-controls')).hidden; });
    const run = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    ok('Ograniczony ruch: tokeny 0 ms, kreator bez animacji, rozwinięcie i zwinięcie od razu, nic się nie rusza', tok === '0ms' && wiz === 0 && w1 && w2 && run === 0, { tok, wiz, w1, w2, run });
    ok('Ograniczony ruch: bez błędów strony', errs.length === 0, errs);
    await c.close(); }

  // 10. Komunikat błędu kreatora nie chowa się pod przyklejonym paskiem „Wstecz / Dalej” (QA ruchu).
  // Krok „Dane” zgłoszenia narodzin, „Dalej” bez imienia: fokus na podsumowaniu (widocznym w całości),
  // komunikat pod polem nad paskiem. Telefony 390, 360 i 320 px, większy tekst i ograniczony ruch.
  for (const [w, h, big, rm] of [[390, 844], [360, 740], [320, 640], [320, 640, true], [390, 844, false, true]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, reducedMotion: rm ? 'reduce' : 'no-preference' });
    const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE); await p.waitForSelector('#entry:not([hidden])', { timeout: 20000 });
    await p.click('[data-act=entry-demo]'); await wait(p, 250); await p.click('[data-act=enter]'); await wait(p, 1200);
    if (big) { await p.click('#aa-btn'); await wait(p, 300); }
    await nav(p, 'proces', { id: 'narodziny' }); await wait(p, 500);
    for (let i = 0; i < 5 && !(await p.$('.s2-errsum:not([hidden])')); i++) { await p.click('[data-act=w-next]'); await wait(p, 600); }
    await wait(p, 700);
    const r = await p.evaluate(() => { const scr = document.querySelector('.screen'); const s = scr.getBoundingClientRect(); const n = scr.querySelector('.s2-wnav').getBoundingClientRect();
      const btn = scr.querySelector('.s2-wnav .btn').getBoundingClientRect(); const m = document.querySelector('.has-err .s2-err:not([hidden])').getBoundingClientRect(); const sum = document.querySelector('.s2-errsum').getBoundingClientRect();
      return { krok: document.querySelector('.s2-step-now b').textContent, komunikat: [Math.round(m.top), Math.round(m.bottom)], przyciski: Math.round(btn.top), pasek: Math.round(n.top), podsumowanie: [Math.round(sum.top), Math.round(sum.bottom)], ekran: Math.round(s.top), fokus: document.activeElement.className }; });
    ok('Walidacja ' + w + '×' + h + (big ? ', większy tekst' : '') + (rm ? ', ograniczony ruch' : '') + ': komunikat pod polem nad przyciskami „Wstecz / Dalej”, fokus na widocznym podsumowaniu',
      r.krok === 'Dane' && r.komunikat[1] <= r.przyciski && r.podsumowanie[0] >= r.ekran && /s2-errsum/.test(r.fokus) && errs.length === 0, r);
    await c.close();
  }

  await b.close();
  const bad = R.filter((r) => !r.ok);
  console.log('\nRAZEM', R.length, '| nieudane', bad.length);
  process.exit(bad.length ? 1 : 0);
})();
