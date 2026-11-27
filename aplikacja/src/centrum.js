/*
 * Spinka 2.0: Centrum spraw (nowy Start), „Więcej”, wyszukiwarka i płatności.
 * Start odpowiada na pytanie „co mam teraz zrobić”: najpierw to, co wymaga uwagi (kolejność według skutków i terminu,
 * z wyjaśnieniem), potem szybkie działania, sprawy w toku z postępem i dokumenty powiązane ze sprawami.
 */
(function (A) {
  'use strict';
  const ic = (n, s) => A.icon(n, s);
  const esc = (s) => A.esc(s);
  const T = A.time;
  const U = A.ui;
  const S = A.s2;
  const st = () => A.store.get();

  // Instytucja przy sprawie (dane fikcyjne); kreatory zapisują ją same.
  const INST = { 'nowy-dowod': 'Urząd Miasta Przykładowo (fikcyjny)', adres: 'Urząd Dzielnicy Przykładowo (fikcyjny)', portfel: 'Kilka instytucji', pismo: 'Urząd Skarbowy w Przykładowie (fikcyjny)', chat: 'Rozmowa ze Spinką' };
  const CASE_IC = { 'nowy-dowod': 'id', adres: 'home', portfel: 'wallet', chat: 'assistant' };

  /* ---------- karty „Wymaga Twojej uwagi” ---------- */

  function dueLine(o) {
    if (!o.due) return '<p class="s2-attn-due">' + U.pill('Bez terminu', 'neutral') + '</p>';
    const tone = U.dueTone(o.due);
    return '<p class="s2-attn-due">' + ic('clock', 16) + '<span><b>' + esc(T.fmtLong(o.due)) + '</b></span>' + U.pill(U.dueText(o.due) + (tone === 'danger' ? ', pilne' : ''), tone) + '</p>';
  }
  function attnCard(o, i) {
    const tone = o.cons === 3 ? 'danger' : o.cons === 2 ? 'warn' : 'neutral';
    const whyId = 's2why-' + i;
    return '<li class="s2-attn-item tone-' + tone + (i === 0 ? ' s2-lead' : '') + '" data-attn="' + esc(o.id) + '">' +
      '<span class="s2-attn-rank" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="s2-attn-body">' +
        '<p class="s2-attn-k">' + ic(o.icon, 16) + '<span>' + esc(o.kind) + '</span><span class="s2-dot" aria-hidden="true">·</span><span class="s2-attn-from">' + esc(o.from) + '</span></p>' +
        '<h3 class="s2-attn-t">' + esc(o.title) + '</h3>' +
        dueLine(o) +
        (o.amount ? '<p class="s2-attn-amt">Kwota: <b>' + esc(U.money(o.amount)) + '</b></p>' : '') +
        '<div class="s2-attn-foot">' +
          '<button type="button" class="s2-why-btn" data-act="s2-why" aria-expanded="false" aria-controls="' + whyId + '">Dlaczego tutaj?' + ic('chevronRight', 16) + '</button>' +
          '<button type="button" class="btn ' + (i === 0 ? 'primary' : 'secondary') + ' sm" ' + o.attrs + '>' + esc(o.verb) + ic('arrowRight', 16) + '</button>' +
        '</div>' +
        '<div class="s2-why" id="' + whyId + '" hidden>' +
          '<p><b>Skutek: ' + esc(o.consText) + '.</b> ' + esc(o.why || '') + '</p>' +
          '<p><b>Termin:</b> ' + (o.due ? esc(U.dueText(o.due)) + ' (' + esc(T.fmt(o.due)) + ').' : 'brak, ale sprawa czeka na Ciebie.') + '</p>' +
          (o.rule ? '<p class="s2-rule">' + ic('info', 16) + '<span>' + esc(o.rule) + '</span></p>' : '') +
          (o.next ? '<p><b>Co dalej:</b> ' + esc(o.next) + '</p>' : '') +
          '<p class="s2-why-how">Kolejność: najpierw skutki (kara, utrata uprawnień), potem bliskość terminu. Liczy to aplikacja z danych, nie model AI.</p>' +
        '</div>' +
      '</div></li>';
  }
  A.ext.acts['s2-why'] = (t) => {
    const box = document.getElementById(t.getAttribute('aria-controls'));
    if (!box) return;
    const open = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
    // Rozwinięcie i zwinięcie wysokością: wyjaśnienie odsuwa resztę listy, a przy zamknięciu zjeżdża szybciej.
    if (open) U.expand(box); else U.collapse(box);
  };
  A.ext.acts['s2-attn-more'] = (t) => {
    const rest = document.getElementById('s2-attn-rest');
    if (!rest) return;
    rest.hidden = false;
    const items = Array.from(rest.children);
    items.forEach((el, i) => U.animate(el, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 220, { delay: i * 40, fill: 'backwards' }));
    t.remove();
    const first = rest.querySelector('h3');
    if (first) { first.tabIndex = -1; first.focus(); }
  };

  /* ---------- „Twoje sprawy”: postęp, instytucja, termin, następny krok ---------- */

  function caseCard(c) {
    const m = A.caseModel(c);
    const tone = { todo: 'warn', office: 'info', demo: 'ok' }[c.state] || 'neutral';
    const inst = c.inst || INST[c.id] || (c.detail && c.detail.from) || '';
    const dl = m.deadline;
    return '<li><article class="s2-case" aria-labelledby="s2c-' + esc(c.id) + '">' +
      '<div class="s2-case-top"><span class="s2-case-ic" aria-hidden="true">' + ic(c.icon || CASE_IC[c.id] || 'cases', 24) + '</span>' +
        '<div class="s2-case-h"><h3 id="s2c-' + esc(c.id) + '">' + esc(c.title) + '</h3>' + (inst ? '<p class="s2-case-inst">' + esc(inst) + '</p>' : '') + '</div>' +
        U.pill(m.statusText, tone) + '</div>' +
      (m.steps ? '<div class="s2-case-prog">' + U.progress(m.step, m.steps, 'Postęp sprawy: ' + c.title) + '<span class="s2-case-step">Etap ' + m.step + ' z ' + m.steps + '</span></div>' : '') +
      '<dl class="s2-case-dl">' +
        (dl ? '<div><dt>' + esc(dl.what.charAt(0).toUpperCase() + dl.what.slice(1)) + '</dt><dd>' + esc(T.fmtShort(dl.date)) + ' ' + U.pill(U.dueText(dl.date), U.dueTone(dl.date)) + '</dd></div>' : '') +
        (m.next ? '<div><dt>Następny krok</dt><dd>' + esc(m.next) + '</dd></div>' : '') +
      '</dl>' +
      (m.verb && m.attrs ? '<button type="button" class="btn secondary wide split"' + m.attrs + '><span>' + esc(m.verb) + '</span>' + ic('chevronRight', 20) + '</button>' : '') +
    '</article></li>';
  }
  A.s2CaseCard = caseCard;

  /* ---------- „Twoje dokumenty”: grupy i powiązane sprawy ---------- */

  const GROUPS = [
    { label: 'Tożsamość i podróże', ids: ['dowod', 'paszport'] },
    { label: 'Pojazd i uprawnienia', ids: ['prawko', 'pojazd'] },
    { label: 'Rodzina i zdrowie', ids: ['kdr', 'ekuz'] }
  ];
  const LINKS = {
    dowod: () => { const c = (A.cases || []).find((x) => x.id === 'nowy-dowod' && x.state !== 'demo'); return c ? { label: 'Sprawa: wniosek o nowy dowód', attrs: 'data-run="nowyDowod" data-preset=\'{"resume":true}\'' } : null; },
    pojazd: () => { const t = (A.todo || []).find((x) => x.id === 'oc'); return t ? { label: 'Sprawa: kończy się OC', attrs: 'data-act="item" data-id="oc"' } : null; },
    kdr: () => ({ label: 'Rodzina: 3 dzieci w profilu', attrs: 'data-go="rodzina"' })
  };
  function docsGrouped() {
    return GROUPS.map((g) => {
      const rows = g.ids.map((id) => (A.docs || []).find((d) => d.id === id)).filter(Boolean).map((d) => {
        const link = LINKS[d.id] && LINKS[d.id]();
        const tone = d.status && /^(ok|warn|danger|info)$/.test(d.status.tone) ? d.status.tone : 'neutral';
        return '<li class="s2-doc">' +
          '<button type="button" class="s2-doc-main" data-go="doc" data-id="' + d.id + '"><span class="s2-doc-ic tone-' + esc(d.tone || 'blue') + '" aria-hidden="true">' + ic(d.icon, 20) + '</span>' +
            '<span class="s2-doc-t"><span class="s2-doc-n">' + esc(d.name) + '</span><span class="s2-doc-v">' + esc(d.key + ': ' + d.value) + '</span></span>' +
            U.pill(d.status.short || d.status.text, tone) + '</button>' +
          (link ? '<button type="button" class="s2-doc-link" ' + link.attrs + '>' + ic('paperclip', 16) + '<span>' + esc(link.label) + '</span></button>' : '') +
        '</li>';
      }).join('');
      return '<div class="s2-docgroup"><h3 class="s2-docgroup-h">' + esc(g.label) + '</h3><ul class="s2-docs">' + rows + '</ul></div>';
    }).join('');
  }

  /* ---------- Start ---------- */

  // Na skróty: cztery czynności, których nie ma w pasku zakładek. „Załatw sprawę” to zakładka Usługi,
  // a „Zapytaj Spinkę” to pole nad skrótami i środkowa zakładka, więc nie powtarzamy ich tutaj.
  const QUICK = [
    { attrs: 'data-go="skrzynka"', icon: 'scan', t: 'Wyjaśnij pismo', d: 'Zdjęcie lub PDF' },
    { attrs: 'data-go="platnosci"', icon: 'coin', t: 'Opłać należność', d: '' },
    { attrs: 'data-go="kalendarz"', icon: 'calendar', t: 'Sprawdź termin', d: 'Kalendarz' },
    { attrs: 'data-go="skrzynka" data-id="dodaj"', icon: 'upload', t: 'Dodaj dokument', d: 'Do skrzynki' }
  ];
  function start() {
    const attn = S.attention();
    const top = attn.slice(0, 3); const rest = attn.slice(3);
    const unpaid = S.payments.filter((p) => !st().paid[p.id]).length;
    QUICK[1].d = unpaid ? A.plural(unpaid, 'należność', 'należności', 'należności') : 'Wszystko opłacone';
    const cases = A.progressItems();
    const sec = A.security ? A.security.status() : { tone: 'ok', text: 'Wszystko w porządku' };
    const s = A.screen('start',
      '<h1 class="sr-only">Centrum spraw</h1>' +
      // Pasek stanu pod nagłówkiem: dzisiejsza data w prototypie i wskaźnik bezpieczeństwa (tekst + ikona, nie sam kolor).
      '<div class="s2-status pad"><p class="s2-today">' + ic('calendar', 16) + '<span>' + esc(T.fmtLong(T.today)) + '</span></p>' +
        '<button type="button" class="s2-secchip tone-' + sec.tone + '" data-go="bezpieczenstwo">' + ic(sec.tone === 'ok' ? 'shieldCheck' : 'shield', 20) +
          '<span><span class="sr-only">Bezpieczeństwo: </span>' + esc(sec.text) + '</span>' + ic('chevronRight', 16) + '</button></div>' +
      '<section class="sec s2-attn" aria-labelledby="h-attn">' +
        '<div class="sec-head pad"><h2 id="h-attn">Wymaga Twojej uwagi <span class="s2-count">' + attn.length + '</span></h2>' +
          '<button type="button" class="btn-text" data-act="cases" data-which="todo">Wszystkie</button></div>' +
        (attn.length
          ? '<ol class="s2-attn-list pad">' + top.map(attnCard).join('') + '</ol>' +
            (rest.length ? '<ol class="s2-attn-list pad" id="s2-attn-rest" start="4" hidden>' + rest.map((o, i) => attnCard(o, i + 3)).join('') + '</ol>' +
              '<div class="pad"><button type="button" class="btn secondary wide" data-act="s2-attn-more">Pokaż pozostałe (' + rest.length + ')</button></div>' : '')
          : '<div class="pad">' + U.empty('check', 'Nic nie wymaga teraz Twojej uwagi', 'Damy znać, gdy pojawi się termin, pismo albo płatność.') + '</div>') +
      '</section>' +
      '<div class="sec pad">' + A.askOne('ask-home') + '</div>' +
      '<section class="sec s2-quick-sec" aria-labelledby="h-quick">' + U.secHead('h-quick', 'Na skróty', '') +
        '<ul class="s2-quick pad">' + QUICK.map((q) => U.tile(q.attrs, q.icon, q.t, q.d)).join('') + '</ul></section>' +
      '<section class="sec s2-adv" aria-labelledby="h-cases">' + U.secHead('h-cases', 'Twoje sprawy', '<button type="button" class="btn-text" data-act="cases" data-which="progress">Wszystkie (' + cases.length + ')</button>') +
        (cases.length ? '<ul class="s2-cases pad">' + cases.slice(0, 3).map(caseCard).join('') + '</ul>' : '<div class="pad">' + U.empty('cases', 'Nie masz spraw w toku', 'Sprawy do załatwienia znajdziesz w Usługach.', '<button type="button" class="btn secondary" data-tab="uslugi">Przejdź do Usług</button>') + '</div>') +
      '</section>' +
      '<section class="sec s2-adv" aria-labelledby="h-docs2">' + U.secHead('h-docs2', 'Twoje dokumenty', '<button type="button" class="btn-text" data-tab="docs">Wszystkie (' + A.docs.length + ')</button>') +
        '<div class="pad">' + docsGrouped() + '</div></section>' +
      '<p class="foot-note pad">Nieoficjalny prototyp konkursowy na mObywatel Challenge. Osoby, sprawy, płatności i dokumenty są fikcyjne. Nic nie jest wysyłane do żadnego urzędu.</p>'
    );
    s._after = () => {
      // Pierwszy Start po zalogowaniu: treść pojawia się w kolejności ważności (stan, sprawy wymagające uwagi, pytanie,
      // skróty, sprawy w toku, dokumenty). Tylko raz; powrót na zakładkę Start niczego nie animuje.
      if (A.justEntered) {
        A.justEntered = false;
        U.stagger(s.querySelectorAll('.s2-status, .s2-attn > .sec-head, .s2-attn-list:not([hidden]) > .s2-attn-item, .s2-attn > .pad:not(.s2-sec-lead), .sec.pad, .s2-quick > li, .s2-adv'), { y: 12, ms: 320, step: 45, delay: 120, max: 10 });
      }
      // Paski postępu rosną od zera przy pierwszym pokazaniu (transform, bez zmiany układu).
      if (!A.reducedMotion()) s.querySelectorAll('.pbar-fill').forEach((f, i) => U.animate(f, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(var(--p))' }], 600, { delay: 120 + i * 60, fill: 'backwards' }));
    };
    return s;
  }
  A.ext.screens.start = start;

  /* ---------- Więcej: moduły + profil ---------- */

  // Więcej: listy w grupach zamiast siatki ośmiu kafelków. Wyszukiwarka i katalog spraw są w zakładce Usługi.
  const MODULES = [
    { group: 'Twoje sprawy', items: [
      { go: 'cases', icon: 'cases', t: 'Sprawy', d: 'Do załatwienia i w toku', attrs: 'data-act="cases" data-which="todo"' },
      { go: 'skrzynka', icon: 'scan', t: 'Skrzynka dokumentów', d: 'Pisma, zdjęcia, PDF' },
      { go: 'kalendarz', icon: 'calendar', t: 'Kalendarz', d: 'Wszystkie terminy' },
      { go: 'platnosci', icon: 'coin', t: 'Płatności', d: 'Należności i historia' }] },
    { group: 'Ty i bliscy', items: [
      { go: 'rodzina', icon: 'family', t: 'Rodzina', d: 'Profile i uprawnienia' },
      { go: 'bezpieczenstwo', icon: 'shieldCheck', t: 'Bezpieczeństwo', d: 'Sesje, zgody, dostęp do danych' }] },
    { group: 'Koncepcje', items: [
      { go: 'portfeleu', icon: 'globe', t: 'Portfel EU', d: 'Koncepcja demonstracyjna, nie działająca usługa' }] }
  ];
  const ALL_MODULES = MODULES.reduce((a, g) => a.concat(g.items), []);
  A.ext.screens.more = (p) => {
    const s = A.coreScreens.more(p);
    const hero = s.querySelector('.me-hero');
    if (hero) hero.insertAdjacentHTML('afterend',
      '<nav class="s2-hub" aria-label="Moduły aplikacji">' + MODULES.map((g, k) =>
        '<section aria-labelledby="h-hub-' + k + '"><h2 id="h-hub-' + k + '" class="s2-cat-h">' + esc(g.group) + '</h2><ul class="group">' +
          g.items.map((m) => U.linkRow(m.attrs || 'data-go="' + m.go + '"', m.icon, m.t, m.d)).join('') + '</ul></section>').join('') +
      '</nav>');
    const w = s.querySelector('#me-w');
    const ul = w && w.closest('.me-part') && w.closest('.me-part').querySelector('ul.group');
    const sw = (key, title, sub) => '<li><button type="button" class="row switch" role="switch" data-setting="' + key + '" aria-checked="' + (A.settings[key] ? 'true' : 'false') + '">' +
      '<span class="row-main"><span class="row-title">' + title + '</span><span class="row-meta sw-sub">' + sub + '</span></span><span class="sw" aria-hidden="true"><i></i></span></button></li>';
    if (ul) ul.insertAdjacentHTML('beforeend',
      sw('hc', 'Wysoki kontrast', 'Czarne tło kart, biały tekst, grube obrysy i żółty fokus.') +
      sw('simple', 'Tryb uproszczony', 'Na Starcie tylko najważniejsze sprawy, szybkie działania i pytanie do Spinki.'));
    return s;
  };

  /* ---------- wyszukiwarka ---------- */

  // Wyszukiwarka mieszka na górze zakładki Usługi. Stary adres „szukaj” (głębokie łącza, przewodnik) prowadzi tam.
  A.ext.screens.szukaj = (p) => A.ext.screens.uslugi(Object.assign({ focus: !(p && p.q) }, p));
  A.ext.search.push(() => (A.docs || []).map((d) => ({ group: 'Dokumenty', title: d.name, sub: d.key + ': ' + d.value, icon: d.icon, attrs: 'data-go="doc" data-id="' + d.id + '"', keys: d.eyebrow })));
  A.ext.search.push(() => (A.todo || []).map((t) => ({ group: 'Do załatwienia', title: t.title, sub: t.from, icon: t.icon, attrs: 'data-act="item" data-id="' + t.id + '"', keys: t.what })));
  A.ext.search.push(() => A.progressItems().map((c) => ({ group: 'Sprawy w toku', title: c.title, sub: c.statusText, icon: 'cases', attrs: 'data-act="cases" data-which="progress"' })));
  A.ext.search.push(() => S.payments.map((p) => ({ group: 'Płatności', title: p.title, sub: U.money(p.amount) + ' · ' + p.inst, icon: 'coin', attrs: 'data-go="platnosci" data-id="' + p.id + '"', keys: 'oplata zaplac platnosc' })));
  A.ext.search.push(() => ALL_MODULES.map((m) => ({ group: 'Moduły', title: m.t, sub: m.d, icon: m.icon, attrs: m.attrs || 'data-go="' + m.go + '"' })));

  /* ---------- płatności (symulacja) ---------- */

  function payRow(p) {
    const paid = st().paid[p.id];
    return '<li><article class="s2-pay' + (paid ? ' paid' : '') + '" id="pay-' + p.id + '" aria-labelledby="pay-h-' + p.id + '">' +
      '<div class="s2-pay-top"><span class="s2-case-ic" aria-hidden="true">' + ic(p.icon, 24) + '</span>' +
        '<div class="s2-case-h"><h2 id="pay-h-' + p.id + '">' + esc(p.title) + '</h2><p class="s2-case-inst">' + esc(p.inst) + '</p></div>' +
        '<p class="s2-pay-amt">' + esc(U.money(p.amount)) + '</p></div>' +
      '<p class="s2-pay-what">' + esc(p.what) + '</p>' +
      '<dl class="s2-case-dl"><div><dt>Termin</dt><dd>' + esc(T.fmtLong(p.due)) + ' ' + (paid ? U.pill('Opłacona w symulacji', 'ok') : U.pill(U.dueText(p.due), U.dueTone(p.due))) + '</dd></div>' +
        '<div><dt>Podstawa</dt><dd>' + esc(p.ref) + ' (fikcyjna)</dd></div>' +
        (paid ? '<div><dt>Opłacona</dt><dd>' + esc(T.fmtShort(A.store.fromIso(paid))) + ', ' + esc(st().payMethod && st().payMethod[p.id] || 'symulacja') + '</dd></div>' : '<div><dt>Po terminie</dt><dd>' + esc(p.ifLate) + '</dd></div>') +
      '</dl>' +
      (paid ? '<p class="s2-note">' + ic('info', 16) + '<span>Płatność w prototypie jest symulacją: żadne pieniądze nie zostały przelane.</span></p>'
        : '<div class="s2-actions"><button type="button" class="btn primary" data-act="pay" data-id="' + p.id + '">' + ic('coin', 20) + 'Opłać (symulacja)</button>' +
          '<button type="button" class="btn secondary" data-act="pay-remind" data-id="' + p.id + '">' + ic('bell', 20) + 'Przypomnij 2 dni przed</button></div>') +
    '</article></li>';
  }
  // Kolejność listy: nieopłacone według terminu, opłacone na dole. Wyjątek: zaraz po symulacji płatności lista
  // zachowuje kolejność, w której użytkownik płacił (zapamiętaną na tej trasie), żeby opłacona pozycja zmieniła się
  // w miejscu, na które patrzy; po ponownym wejściu na ekran (nowa trasa) obowiązuje zwykłe sortowanie.
  function payOrder() {
    const sorted = S.payments.slice().sort((a, b) => !!st().paid[a.id] - !!st().paid[b.id] || a.due - b.due);
    const route = A.cur && A.cur();
    const keep = route && route.name === 'platnosci' && route.payOrder;
    if (!keep || keep.length !== sorted.length || !sorted.every((x) => keep.includes(x.id))) return sorted;
    return keep.map((id) => sorted.find((x) => x.id === id));
  }
  A.ext.screens.platnosci = (p) => {
    const unpaid = S.payments.filter((x) => !st().paid[x.id]);
    const sum = unpaid.reduce((a, x) => a + x.amount, 0);
    const s = A.screen('platnosci',
      '<div class="pad stack"><h1>Płatności</h1>' +
        '<p class="lead">Należności z urzędów w jednym miejscu: ile, za co, do kiedy i co się stanie po terminie.</p>' +
        '<div class="s2-banner">' + U.sim('Symulacja płatności') + '<p>Prototyp nie łączy się z bankiem ani z systemem płatności. „Opłać” pokazuje przebieg, ale nie pobiera pieniędzy i nie prosi o dane karty ani logowania do banku.</p></div>' +
        '<p class="s2-total">Do zapłaty: <b>' + esc(U.money(sum)) + '</b> (' + A.plural(unpaid.length, 'należność', 'należności', 'należności') + ')</p>' +
        '<ul class="s2-pays">' + payOrder().map(payRow).join('') + '</ul></div>');
    if (p.id) s._after = () => { const el = s.querySelector('#pay-' + p.id); if (el) { el.classList.add('s2-flash'); el.scrollIntoView({ block: 'center' }); } };
    return s;
  };
  A.ext.acts.pay = (t) => {
    const p = S.payments.find((x) => x.id === t.dataset.id);
    if (!p) return;
    U.sheet.open({
      title: 'Opłać: ' + p.title,
      opener: t,
      html: '<p class="s2-sheet-lead">' + U.sim('Symulacja') + ' Wybierz sposób, żeby zobaczyć przebieg. Nic nie zostanie pobrane.</p>' +
        '<form class="s2-form" id="pay-form" novalidate>' +
          U.field({ id: 'metoda', label: 'Sposób płatności', type: 'radio', required: true, options: [
            { v: 'BLIK', l: 'BLIK', d: 'W prawdziwej aplikacji: kod z aplikacji banku.' },
            { v: 'przelew', l: 'Przelew z banku', d: 'W prawdziwej aplikacji: przekierowanie do banku.' },
            { v: 'karta', l: 'Karta', d: 'W prawdziwej aplikacji: bramka płatnicza.' }] }) +
          '<dl class="s2-sum"><div><dt>Kwota</dt><dd>' + esc(U.money(p.amount)) + '</dd></div><div><dt>Odbiorca</dt><dd>' + esc(p.inst) + '</dd></div><div><dt>Tytuł</dt><dd>' + esc(p.title) + '</dd></div></dl>' +
          '<div class="q-actions"><button type="button" class="btn primary" data-act="pay-confirm" data-id="' + p.id + '">Potwierdź (symulacja)</button>' +
          '<button type="button" class="btn ghost" data-act="s2sheet-close">Anuluj</button></div>' +
        '</form>'
    });
  };
  A.ext.acts['pay-confirm'] = (t) => {
    const form = document.getElementById('pay-form');
    const f = [{ id: 'metoda', label: 'Sposób płatności', type: 'radio', required: true }];
    const r = U.validate(form, f);
    if (!r.ok) return;
    const id = t.dataset.id;
    // Opłacona pozycja zostaje tam, gdzie użytkownik ją opłacił, i zmienia się w miejscu: znacznik „Opłacona
    // w symulacji”, „zatrzask” potwierdzenia, nowa kwota „Do zapłaty” u góry. Karta traci przyciski, więc pozycje pod
    // nią płynnie się dosuwają (FLIP). Na dół listy trafia przy następnym wejściu na ekran (payOrder).
    const route = A.cur && A.cur();
    if (route && route.name === 'platnosci') route.payOrder = Array.from(document.querySelectorAll('.s2-pays > li > .s2-pay')).map((x) => x.id.replace(/^pay-/, ''));
    const before = U.flipCapture('.s2-pays > li > .s2-pay');
    A.store.update((s) => { s.paid[id] = A.store.iso(T.today); s.payMethod = s.payMethod || {}; s.payMethod[id] = r.values.metoda + ' (symulacja)'; });
    U.sheet.close(true);
    // Komunikat: która pozycja, ile zostaje do zapłaty (suma u góry listy bywa wtedy poza ekranem) i że nic nie pobrano.
    const paidItem = S.payments.find((x) => x.id === id);
    const left = S.payments.filter((x) => !st().paid[x.id]).reduce((a, x) => a + x.amount, 0);
    A.toast('Symulacja płatności' + (paidItem ? ' za „' + paidItem.title + '”' : '') + ' zakończona. Do zapłaty zostaje ' + U.money(left) + '. Żadne pieniądze nie zostały pobrane.', 'ok');
    A.render();
    U.flipPlay(before, '.s2-pays > li > .s2-pay');
    const card = document.getElementById('pay-' + id);
    if (card) {
      // Przycisk „Opłać” zniknął razem z arkuszem, więc fokus trafia na nagłówek opłaconej pozycji (bez przewijania).
      const h = card.querySelector('h2');
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      // Wiersz „Termin” ze znacznikiem „Opłacona w symulacji” musi być na ekranie; zwykle jest (karta stoi tam, gdzie
      // był przycisk), a gdy nie (np. bardzo duży tekst na małym ekranie), ekran dosuwa się o najmniejszą odległość.
      // Sprawdzenie po dwóch klatkach: render przywraca zapamiętane przewinięcie ekranu w następnej klatce.
      const row = card.querySelector('.pill-ok') && card.querySelector('.pill-ok').closest('div');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const scr = row && row.isConnected && row.closest('.screen');
        if (!scr) return;
        const a = row.getBoundingClientRect(), s = scr.getBoundingClientRect();
        if (a.top < s.top || a.bottom > s.bottom) row.scrollIntoView({ block: 'nearest', behavior: A.reducedMotion() ? 'auto' : 'smooth' });
      }));
      setTimeout(() => { if (card.isConnected) U.snap(card, 'ok'); }, A.reducedMotion() ? 0 : U.MOTION.panel);
      const pill = card.querySelector('.pill-ok');
      if (pill) U.animate(pill, [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], U.MOTION.base, { delay: U.MOTION.panel, fill: 'backwards' });
    }
  };
  A.ext.acts['pay-remind'] = (t) => {
    const p = S.payments.find((x) => x.id === t.dataset.id);
    if (!p) return;
    const when = T.plus(Math.max(1, T.inDays(p.due) - 2));
    A.store.update((s) => { s.reminders = s.reminders.filter((r) => r.id !== 'pay-' + p.id).concat([{ id: 'pay-' + p.id, date: A.store.iso(when), title: 'Zapłać: ' + p.title, note: U.money(p.amount) }]); });
    A.toast('Przypomnę ' + T.fmtOn(when) + '. Przypomnienie jest w Kalendarzu (w prototypie).', 'ok');
  };

  A.ext.deep.platnosci = () => A.nav('platnosci');
  A.ext.deep.szukaj = () => A.nav('uslugi', { focus: true });
})(window.APP);
