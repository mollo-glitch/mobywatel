// Pomiar ruchu w prawdziwej aplikacji: node pomiar.js <port> [cpu=1] [rm=0]
// Dla każdej interakcji: animacje (WAAPI + CSS), przejścia widoków, powtórzenia na tym samym elemencie,
// nakładanie animacji tej samej właściwości, przesunięcia układu bez udziału użytkownika, klatki, długie zadania,
// opóźnienie nagłówka względem treści.
const { chromium } = require('playwright');
const [, , PORT, CPU = '1', RM = '0'] = process.argv;
const INIT = `(() => { const L = window.__ruch = { an: [], vt: 0, cls: 0, lt: [], fr: [], top: [], scr: [] }; const now = () => performance.now();
  const name = (el) => !el || !el.tagName ? '?' : el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '');
  const oa = Element.prototype.animate; Element.prototype.animate = function (k, o) { const a = oa.call(this, k, o); const d = typeof o === 'number' ? o : (o && o.duration) || 0;
    const props = Array.isArray(k) ? [...new Set(k.flatMap((f) => Object.keys(f).filter((x) => !['offset', 'easing', 'composite'].includes(x))))].join(',') : Object.keys(k || {}).join(',');
    L.an.push({ t: now(), el: name(this), id: this, d, props, kind: 'waapi', delay: (o && o.delay) || 0 }); return a; };
  addEventListener('transitionstart', (e) => L.an.push({ t: now(), el: name(e.target), id: e.target, d: parseFloat(getComputedStyle(e.target).transitionDuration) * 1000, props: e.propertyName, kind: 'css-t' }), true);
  addEventListener('animationstart', (e) => L.an.push({ t: now(), el: name(e.target), id: e.target, d: 0, props: e.animationName, kind: 'css-a' }), true);
  if (document.startViewTransition) { const ov = document.startViewTransition.bind(document); document.startViewTransition = (cb) => { L.vt++; return ov(cb); }; }
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) L.cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => L.lt.push(Math.round(e.duration)))).observe({ type: 'longtask' }); } catch (e) {}
  let last = 0; const tick = (t) => { if (last) L.fr.push(t - last); last = t; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  addEventListener('DOMContentLoaded', () => { const tb = document.querySelector('.topbar'); if (tb) new MutationObserver(() => L.top.push(now())).observe(tb, { childList: true, subtree: true, characterData: true });
    const ap = document.querySelector('#app, main, body'); new MutationObserver((m) => { if (m.some((x) => [...x.addedNodes].some((n) => n.classList && n.classList.contains('screen')))) L.scr.push(now()); }).observe(document.body, { childList: true, subtree: true }); });
})();`;
const reset = (p) => p.evaluate(() => { const L = window.__ruch; L.an = []; L.vt = 0; L.cls = 0; L.lt = []; L.fr = []; L.top = []; L.scr = []; L.t0 = performance.now(); });
const read = (p) => p.evaluate(() => { const L = window.__ruch; const an = L.an.filter((a) => a.t >= L.t0);
  const per = new Map(); an.forEach((a) => { const k = a.id; if (!per.has(k)) per.set(k, []); per.get(k).push(a); });
  const rep = [], ov = [];
  per.forEach((list) => { const wa = list.filter((a) => a.kind === 'waapi');
    for (let i = 1; i < wa.length; i++) { const p = wa[i - 1], c = wa[i]; if (p.props === c.props && c.t - p.t < 50 && c.d > 0) rep.push(c.el + ' [' + c.props + '] ×2 w ' + Math.round(c.t - p.t) + ' ms'); 
      else if (p.d > 0 && c.d > 0 && c.t < p.t + p.delay + p.d - 20 && p.props.split(',').some((x) => c.props.split(',').includes(x))) ov.push(c.el + ' [' + c.props + '] zaczyna się ' + Math.round(c.t - p.t) + ' ms po poprzedniej (' + p.d + ' ms)'); } });
  const fr = L.fr.filter((x, i) => i > 0); const slow = fr.filter((x) => x > 34).length;
  const firstScr = L.scr[0] ? L.scr[0] - L.t0 : null, firstTop = L.top[0] ? L.top[0] - L.t0 : null;
  const groups = {}; an.forEach((a) => { const k = a.kind + ' ' + a.props + ' ' + Math.round(a.d) + 'ms'; groups[k] = (groups[k] || 0) + 1; });
  return { anim: an.length, wtrakcie: Object.entries(groups).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => v + '× ' + k), powtorzenia: rep.slice(0, 5), nakladanie: ov.slice(0, 5), vt: L.vt, cls: +L.cls.toFixed(4), klatki: fr.length, wolne: slow, max: Math.round(Math.max(0, ...fr)), dlugie: L.lt, ekran_ms: firstScr && Math.round(firstScr), naglowek_ms: firstTop && Math.round(firstTop), trwaZero: an.filter((a) => a.d > 0).length }; });
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: RM === '1' ? 'reduce' : 'no-preference' });
  await c.addInitScript(INIT); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  if (+CPU > 1) { const s = await c.newCDPSession(p); await s.send('Emulation.setCPUThrottlingRate', { rate: +CPU }); }
  await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])');
  await reset(p); await p.fill('#si-email', 'demo@spinka.example'); await p.fill('#si-pass', 'Spinka-2026'); await p.click('.si-submit'); await p.waitForSelector('.tabbar', { state: 'visible' }); await p.waitForTimeout(3000 * (+CPU > 1 ? 2 : 1));
  const out = {}; const run = async (n, f, wait = 1400) => { await reset(p); try { await f(); } catch (e) { out[n] = 'BŁĄD ' + e.message.split('\n')[0]; return; } await p.waitForTimeout(wait * (+CPU > 1 ? 1.6 : 1)); out[n] = await read(p); };
  const T = (t) => () => p.click('.tabbar [data-tab=' + t + ']');
  await run('zakładka → Dokumenty', T('docs')); await run('zakładka → Usługi', T('uslugi')); await run('zakładka → Spinka', T('chat'), 2000); await run('zakładka → Start', T('start'));
  await run('Dlaczego tutaj – otwórz', () => p.click('.s2-attn-item .s2-why-btn')); await run('Dlaczego tutaj – zamknij', () => p.click('.s2-attn-item .s2-why-btn'));
  await run('powiadomienia – otwórz', () => p.click('[data-act=msgs]')); await run('powiadomienia – Escape', () => p.keyboard.press('Escape'));
  await run('Więcej → Kalendarz (nagłówek)', async () => { await p.click('.tabbar [data-tab=more]'); await p.waitForTimeout(900); await reset(p); await p.click('.screen [data-go=kalendarz]'); });
  await run('Kalendarz → Wróć (nagłówek)', () => p.click('.topbar [data-act=back]'));
  await run('Dokumenty → otwórz dokument', async () => { await p.click('.tabbar [data-tab=docs]'); await p.waitForTimeout(1200); await reset(p); await p.click('.dcard.is-front'); }, 1800);
  await run('dokument → Wróć', () => p.click('.topbar [data-act=back]'), 1800);
  await run('kreator: wejście', () => p.evaluate(() => APP.nav('proces', { id: 'narodziny' })));
  await run('kreator: Dalej 1→2', () => p.click('[data-act=w-next]')); await run('kreator: Dalej 2→3', () => p.click('[data-act=w-next]'));
  await run('kreator: Wstecz 3→2', () => p.click('[data-act=w-prev]')); await run('kreator: Dalej 2→3 (ponownie)', () => p.click('[data-act=w-next]'));
  await run('kreator: walidacja (Dalej bez imienia)', () => p.click('[data-act=w-next]'), 1600);
  await run('kreator: druga walidacja (ten sam błąd)', () => p.click('[data-act=w-next]'), 1600);
  await run('płatności: wejście', () => p.evaluate(() => APP.nav('platnosci')));
  await run('płatność: arkusz', () => p.click('[data-act=pay]')); await p.click('#s2sheet [role=radio], #s2sheet input[type=radio]').catch(() => {});
  await run('płatność: potwierdź (FLIP + zatrzask)', () => p.click('[data-act=pay-confirm]'), 2200);
  await run('Spinka: odpowiedź z „pisze…”', async () => { await p.click('.tabbar [data-tab=chat]'); await p.waitForTimeout(1500); await reset(p); await p.click('.chat-log .chip'); }, 3500);
  for (const [k, v] of Object.entries(out)) console.log('■ ' + k + '\n  ' + (typeof v === 'string' ? v : JSON.stringify(v)));
  console.log('błędy strony:', errs.length ? errs : 'brak'); await b.close(); })();
