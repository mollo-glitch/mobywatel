/*
 * Logowanie do prototypu (ekran #entry w page.html).
 *
 * To jest symulacja i mówi to wprost: działa tylko konto demonstracyjne podane na ekranie, sprawdzane w tej przeglądarce.
 * Nic nie jest wysyłane, nic nie jest zapisywane (pola są czyszczone przy każdym pokazaniu ekranu i po zalogowaniu),
 * a ekran nie pokazuje godła ani nazwy „mObywatel”, żeby formularz z hasłem nie wyglądał jak strona administracji.
 *
 * Stany: puste → błędy pól (po „Zaloguj się”, potem na bieżąco przy poprawianiu) → sprawdzanie (przycisk z kółkiem,
 * pola tylko do odczytu) → błąd konta (ogólny komunikat, hasło wyczyszczone) albo sukces (ptaszek, przejście do Startu).
 * Ruch: wejście ekranu z krótkim, kaskadowym pojawieniem treści i jednorazowym rysowaniem rozety (druk zabezpieczający),
 * przejście po sukcesie: na komputerze panel „wlatuje” w ramkę telefonu. Przy ograniczonym ruchu wszystko od razu.
 */
(function (A) {
  'use strict';
  const DEMO = Object.freeze({ email: 'demo@spinka.example', pass: 'Spinka-2026' });
  const CHECK_MS = 900; // „sprawdzanie”: krótko, ale widać stan ładowania
  const E = 'cubic-bezier(.2,.8,.2,1)';
  const $ = (s, r) => (r || document).querySelector(s);
  const rm = () => A.reducedMotion();
  const anim = (el, k, o) => (el && el.animate && !rm() ? el.animate(k, Object.assign({ easing: E, fill: 'backwards' }, o)) : null);
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  let en = null;
  let built = false;
  let busy = false;
  let fails = 0;
  let touched = false; // po pierwszej próbie błędy pól odświeżają się przy pisaniu

  /* ---------- rozeta: linie jak w druku zabezpieczającym dokumentów (generowane, bez pliku) ---------- */
  function rosette(svg) {
    const C = 400;
    let h = '';
    for (let k = 0; k < 16; k++) {
      const R = 120 + k * 15;
      const a = 18 + (k % 4) * 5;
      const ph = k * 0.39;
      let d = '';
      for (let i = 0; i <= 240; i++) {
        const t = (i / 240) * Math.PI * 2;
        const r = R + a * Math.sin(12 * t + ph) + a * 0.35 * Math.sin(25 * t - ph);
        d += (i ? 'L' : 'M') + (C + r * Math.cos(t)).toFixed(1) + ' ' + (C + r * Math.sin(t)).toFixed(1);
      }
      h += '<path pathLength="1"' + (k === 9 ? ' class="si-ros-accent"' : '') + ' d="' + d + 'Z"/>';
    }
    svg.setAttribute('viewBox', '0 0 800 800');
    svg.innerHTML = h;
  }

  /* ---------- pola i błędy ---------- */
  const f = () => ({ form: $('#si-form'), email: $('#si-email'), pass: $('#si-pass'), btn: $('.si-submit', en), sum: $('#si-errsum'), status: $('#si-status') });

  function fieldError(id, msg) {
    const input = $('#' + id);
    const err = $('#' + id + '-err');
    const box = input.closest('.si-field');
    const had = box.classList.contains('bad');
    box.classList.toggle('bad', !!msg);
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    err.hidden = !msg;
    err.innerHTML = msg ? A.icon('alert', 16) + '<span>' + A.esc(msg) + '</span>' : '';
    if (had && !msg && input.value) { box.classList.add('fixed'); setTimeout(() => box.classList.remove('fixed'), 900); }
  }

  function check() {
    const { email, pass } = f();
    const v = email.value.trim();
    const errs = [];
    if (!v) errs.push(['si-email', 'Wpisz adres e-mail.']);
    else if (!EMAIL.test(v)) errs.push(['si-email', 'Wpisz adres e-mail w formacie nazwa@domena.pl.']);
    if (!pass.value) errs.push(['si-pass', 'Wpisz hasło.']);
    return errs;
  }

  function summary(title, items) {
    const { sum } = f();
    if (!title) { sum.hidden = true; sum.innerHTML = ''; return; }
    sum.innerHTML = '<p class="si-errsum-h">' + A.icon('alert', 20) + '<span>' + A.esc(title) + '</span></p>' +
      (items && items.length ? '<ul>' + items.map(([id, m]) => '<li><a href="#' + id + '" data-si-to="' + id + '">' + A.esc(m) + '</a></li>').join('') + '</ul>' : '');
    sum.hidden = false;
    anim(sum, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 200 });
  }

  // Krótkie, jednorazowe drgnięcie pola z błędem (0, −5, 4, −2, 0 px w 320 ms, jak potrząśnięcie pola kodu w Rare UI;
  // wartości, nie kod). Przy ograniczonym ruchu nic: błąd widać po obrysie, ikonie i tekście.
  const nudge = (el) => anim(el, [{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-2px)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out', fill: 'none' });

  function setBusy(on) {
    const { form, email, pass, btn } = f();
    busy = on;
    form.classList.toggle('is-busy', on);
    [email, pass].forEach((i) => { i.readOnly = on; });
    if (on) btn.setAttribute('aria-disabled', 'true'); else btn.removeAttribute('aria-disabled');
    btn.setAttribute('aria-busy', on ? 'true' : 'false');
  }

  async function submit(e) {
    e.preventDefault();
    if (busy || !en || en.hidden) return;
    const { email, pass, btn, status, sum } = f();
    touched = true;
    const errs = check();
    fieldError('si-email', (errs.find((x) => x[0] === 'si-email') || [])[1]);
    fieldError('si-pass', (errs.find((x) => x[0] === 'si-pass') || [])[1]);
    if (errs.length) {
      summary('Sprawdź dane logowania', errs);
      errs.forEach(([id]) => nudge($('#' + id).closest('.si-input')));
      sum.focus();
      return;
    }
    summary(null);
    setBusy(true);
    status.textContent = 'Sprawdzam dane konta demonstracyjnego…';
    await new Promise((r) => setTimeout(r, rm() ? 300 : CHECK_MS));
    if (!en || en.hidden) { setBusy(false); return; }
    const ok = email.value.trim().toLowerCase() === DEMO.email && pass.value === DEMO.pass;
    if (!ok) {
      fails++;
      setBusy(false);
      status.textContent = '';
      pass.value = '';
      // Pola dostają tylko obrys błędu; treść jest w podsumowaniu (nie zdradzamy, które pole jest złe).
      ['si-email', 'si-pass'].forEach((id) => { fieldError(id, null); $('#' + id).setAttribute('aria-invalid', 'true'); $('#' + id).closest('.si-field').classList.add('bad'); });
      summary('Nieprawidłowy e-mail lub hasło', [['si-pass', 'W prototypie działa tylko konto demonstracyjne podane wyżej. Sprawdź wielkość liter w haśle.']]);
      if (fails >= 2) {
        const d = $('#si-demo');
        d.classList.add('hint');
        anim(d, [{ boxShadow: '0 0 0 0 rgba(29,78,158,0)' }, { boxShadow: '0 0 0 6px rgba(29,78,158,.22)' }, { boxShadow: '0 0 0 0 rgba(29,78,158,0)' }], { duration: 900, fill: 'none' });
      }
      sum.focus();
      return;
    }
    // Sukces: ptaszek w przycisku, komunikat dla czytnika ekranu, czyszczenie pól, przejście do aplikacji.
    btn.classList.add('is-ok');
    status.textContent = 'Zalogowano do prototypu. Otwieram Twoje sprawy…';
    A.announce('Zalogowano do prototypu');
    email.value = ''; pass.value = '';
    await new Promise((r) => setTimeout(r, rm() ? 150 : 520));
    leave();
  }

  // Przejście po zalogowaniu: aplikacja rysuje się pod spodem, a ekran logowania schodzi. Na komputerze panel
  // zmniejsza się do miejsca ramki telefonu (jedno ciągłe przejście, ok. 0,55 s); na telefonie zjeżdża i znika.
  function leave() {
    A.justEntered = true;
    A.gate.enter({ keepEntry: true });
    const card = $('.si-card', en);
    const art = $('.si-art', en);
    const dev = $('.device');
    const done = () => { setBusy(false); A.gate.hideEntry(); en.style.opacity = ''; };
    if (rm()) { done(); return; }
    const wide = innerWidth >= 980 && dev && dev.getBoundingClientRect().width > 0;
    let list;
    if (wide) {
      const c = card.getBoundingClientRect();
      const d = dev.getBoundingClientRect();
      const sx = d.width / c.width;
      const sy = d.height / c.height;
      card.style.transformOrigin = '0 0';
      list = [
        card.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.55 }, { transform: 'translate(' + (d.left - c.left) + 'px,' + (d.top - c.top) + 'px) scale(' + sx + ',' + sy + ')', opacity: 0 }], { duration: 560, easing: E, fill: 'forwards' }),
        art.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-32px)' }], { duration: 380, easing: E, fill: 'forwards' }),
        en.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, delay: 340, fill: 'forwards' })
      ];
    } else {
      list = [
        card.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(24px)', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }),
        en.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 80, fill: 'forwards' })
      ];
    }
    Promise.all(list.map((a) => a.finished)).then(() => { done(); list.forEach((a) => a.cancel()); card.style.transformOrigin = ''; }, done);
  }

  /* ---------- akcje ---------- */

  // „Wpisz za mnie”: wpisuje dane demonstracyjne (krótko, znak po znaku, żeby było widać, co się dzieje).
  A.ext.acts['si-fill'] = async () => {
    if (busy) return;
    const { email, pass, btn } = f();
    if (rm()) { email.value = DEMO.email; pass.value = DEMO.pass; }
    else {
      for (const [input, text] of [[email, DEMO.email], [pass, DEMO.pass]]) {
        input.value = '';
        for (let i = 1; i <= text.length; i++) { input.value = text.slice(0, i); await new Promise((r) => setTimeout(r, 14)); }
      }
    }
    if (touched) { fieldError('si-email', null); fieldError('si-pass', null); summary(null); }
    btn.focus();
  };

  A.ext.acts['si-eye'] = (t) => {
    const { pass } = f();
    const show = pass.type === 'password';
    const at = pass.selectionStart;
    pass.type = show ? 'text' : 'password';
    t.setAttribute('aria-pressed', show ? 'true' : 'false');
    t.querySelector('.sr-only').textContent = show ? 'Ukryj hasło' : 'Pokaż hasło';
    try { if (document.activeElement === pass && at != null) pass.setSelectionRange(at, at); } catch (err) { /* typ pola bez zaznaczenia */ }
  };

  /* ---------- budowa, pokazanie, wyczyszczenie ---------- */

  function build() {
    if (built) return;
    built = true;
    const mark = $('.si-mark', en);
    if (mark && A.znak) mark.innerHTML = A.znak(40, 'slucha', false, 'assistant', 24);
    rosette($('.si-rosette', en));
    const { form, email, pass } = f();
    form.addEventListener('submit', submit);
    const live = () => {
      if (!touched || busy) return;
      const errs = check();
      fieldError('si-email', (errs.find((x) => x[0] === 'si-email') || [])[1]);
      fieldError('si-pass', (errs.find((x) => x[0] === 'si-pass') || [])[1]);
      if (!errs.length) summary(null);
    };
    email.addEventListener('input', live);
    pass.addEventListener('input', live);
    const caps = (e) => { const c = $('#si-caps'); if (e.getModifierState) c.hidden = !e.getModifierState('CapsLock'); };
    pass.addEventListener('keydown', caps);
    pass.addEventListener('keyup', caps);
    pass.addEventListener('blur', () => { $('#si-caps').hidden = true; });
    // Łącza w podsumowaniu błędów przenoszą fokus do pola (bez skoku adresu strony).
    $('#si-errsum').addEventListener('click', (e) => {
      const a = e.target.closest('[data-si-to]');
      if (!a) return;
      e.preventDefault();
      const i = $('#' + a.dataset.siTo);
      i.focus();
      i.scrollIntoView({ block: 'center', behavior: rm() ? 'auto' : 'smooth' });
    });
  }

  function reset() {
    if (!en) return;
    const { form, email, pass, btn, status } = f();
    busy = false; fails = 0; touched = false;
    email.value = ''; pass.value = ''; pass.type = 'password';
    const eye = $('.si-eye', en); eye.setAttribute('aria-pressed', 'false'); eye.querySelector('.sr-only').textContent = 'Pokaż hasło';
    fieldError('si-email', null); fieldError('si-pass', null); summary(null);
    status.textContent = '';
    btn.classList.remove('is-ok'); btn.removeAttribute('aria-disabled'); btn.setAttribute('aria-busy', 'false');
    form.classList.remove('is-busy');
    $('#si-demo').classList.remove('hint');
    $('#si-caps').hidden = true;
  }

  function show(el) {
    en = el;
    build();
    reset();
    en.scrollTop = 0;
    if (rm()) return;
    // Wejście: treść pojawia się kaskadowo (40–60 ms odstępu, 380 ms), rozeta rysuje się raz i zostaje nieruchoma.
    const seq = ['.si-brand', '#entry-h', '.si-lead', '.si-thread .si-step', '.si-facts li', '.si-card > *'];
    let i = 0;
    seq.forEach((sel) => en.querySelectorAll(sel).forEach((n) => {
      if (!n.getClientRects().length) return;
      anim(n, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 80 + i * 45 });
      i++;
    }));
    en.querySelectorAll('.si-rosette path').forEach((p, k) => anim(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1600, delay: 60 + k * 50, easing: 'cubic-bezier(.3,.6,.2,1)' }));
  }

  A.signin = { show, reset, demo: DEMO };
})(window.APP);
