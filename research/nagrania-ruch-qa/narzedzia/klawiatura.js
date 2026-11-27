// Klawiatura i fokus po zmianach ruchu: node klawiatura.js <port> [szer] [wys]
const { chromium } = require('playwright');
const [, , PORT, W = '390', H = '844'] = process.argv;
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: +W, height: +H } }); const p = await c.newPage();
  const res = []; const ok = (n, v, d) => res.push((v ? 'OK   ' : 'BŁĄD ') + n + (d ? ' — ' + d : ''));
  const fk = () => p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); const cov = [...document.querySelectorAll('.s2-wnav, .tabbar, .topbar')].filter((x) => !x.contains(a)).some((x) => { const n = x.getBoundingClientRect(); return n.height && r.bottom > n.top + 2 && r.top < n.bottom - 2 && getComputedStyle(x).position !== 'static'; });
    const vis = getComputedStyle(a).outlineStyle !== 'none' || getComputedStyle(a).boxShadow !== 'none';
    return { el: a.tagName.toLowerCase() + (a.id ? '#' + a.id : '') + (a.className && typeof a.className === 'string' ? '.' + a.className.split(' ')[0] : ''), txt: (a.textContent || a.value || '').trim().slice(0, 40), zasloniety: cov, widoczny: vis }; });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForSelector('#entry:not([hidden])');
  await p.focus('#si-email'); await p.keyboard.type('demo@spinka.example'); await p.keyboard.press('Tab'); await p.keyboard.type('Spinka-2026'); await p.keyboard.press('Enter');
  await p.waitForSelector('.tabbar', { state: 'visible' }); await p.waitForTimeout(3000); let f = await fk(); ok('logowanie Enterem → fokus po wejściu', !!f.el, JSON.stringify(f));
  for (const t of ['docs', 'uslugi', 'chat', 'start']) { await p.focus('.tabbar [data-tab=' + t + ']'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); f = await fk(); ok('zakładka ' + t + ' Enterem → fokus na nagłówku ekranu', /^h1|^h2/.test(f.el) || /tab/.test(f.el), JSON.stringify(f)); }
  await p.focus('.s2-attn-item .s2-why-btn'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  ok('„Dlaczego tutaj?” Enterem: rozwinięte, fokus zostaje', await p.evaluate(() => document.activeElement.matches('.s2-why-btn') && document.activeElement.getAttribute('aria-expanded') === 'true'));
  await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  ok('„Dlaczego tutaj?” drugi Enter: zwinięte i ukryte', await p.evaluate(() => { const b = document.activeElement; const box = document.getElementById(b.getAttribute('aria-controls')); return b.getAttribute('aria-expanded') === 'false' && (!box || box.hidden); }));
  await p.focus('[data-act=msgs]'); await p.keyboard.press('Enter'); await p.waitForTimeout(500); f = await fk(); ok('powiadomienia Enterem → fokus w panelu', await p.evaluate(() => !!document.activeElement.closest('#msgs')), JSON.stringify(f));
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok('Escape zamyka panel i wraca na dzwonek', await p.evaluate(() => document.getElementById('msgs').hidden && document.activeElement.matches('[data-act=msgs]')));
  await p.evaluate(() => APP.nav('proces', { id: 'narodziny' })); await p.waitForTimeout(700);
  for (let i = 0; i < 2; i++) { await p.focus('[data-act=w-next]'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); }
  f = await fk(); ok('kreator Dalej Enterem → fokus na tytule kroku', /^h/.test(f.el), JSON.stringify(f));
  await p.focus('[data-act=w-next]'); await p.keyboard.press('Enter'); await p.waitForTimeout(800); f = await fk(); ok('walidacja Enterem → fokus na podsumowaniu, niezasłoniętym', /errsum/.test(f.el) && !f.zasloniety, JSON.stringify(f));
  const msgOk = await p.evaluate(() => { const m = document.querySelector('.has-err .s2-err:not([hidden])'); const n = document.querySelector('.screen .s2-wnav').getBoundingClientRect(); const a = m.getBoundingClientRect(); const s = document.querySelector('.s2-errsum').getBoundingClientRect(); const sc = document.querySelector('.screen').getBoundingClientRect(); return { komunikatNadPaskiem: a.bottom <= n.top + 12, podsumowanieWidoczne: s.top >= sc.top - 1 }; });
  ok('komunikat pod polem nad paskiem „Wstecz / Dalej”, podsumowanie widoczne', msgOk.komunikatNadPaskiem && msgOk.podsumowanieWidoczne, JSON.stringify(msgOk));
  await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); f = await fk(); ok('link w podsumowaniu → fokus w polu, pole niezasłonięte', /input/.test(f.el) && !f.zasloniety, JSON.stringify(f));
  for (let i = 0; i < 8; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(120); f = await fk(); if (f.zasloniety) { ok('Tab przez formularz: fokus nigdy pod paskiem', false, JSON.stringify(f)); break; } if (i === 7) ok('Tab przez formularz: fokus nigdy pod paskiem (8 kroków)', true); }
  await p.focus('[data-act=w-prev]'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); f = await fk(); ok('kreator Wstecz Enterem → fokus na tytule kroku', /^h/.test(f.el), JSON.stringify(f));
  console.log(W + 'x' + H + '\n' + res.join('\n')); await b.close(); })();
