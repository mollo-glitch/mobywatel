# Przegląd ruchu w działającej aplikacji (QA)

Data: 27 listopada 2026. Gałąź `badania-ux`, zmiany **niezatwierdzone**: bez commita, push i wdrożenia.
Wszystkie niezatwierdzone zmiany z rundy ruchu zostały zachowane; przed pracą zapisano ich kopię (łatka i archiwum) poza repozytorium.
Build oglądany: `7c0852fb` (runda ruchu `39f51edf` z jedną poprawką walidacji). Punkt odniesienia: zatwierdzony build `2b41711c` (commit `120aa6f`).
Po rundzie końcowej (sekcja 7): build `1b4f895a` (commit `ae49ec5`). Po rundzie przedpremierowej (sekcja 8, niezatwierdzona):
build `eb3ee7eb`. **Aktualny stan opisuje sekcja 8**; sekcje 1–7 zostają jako zapis wcześniejszych ustaleń.

## Jak sprawdzano

- Aplikacja uruchomiona lokalnie z `aplikacja/dist/` (serwer statyczny), wejście **przez formularz logowania** kontem
  `demo@spinka.example` / `Spinka-2026`.
- Chromium (Playwright), telefon 390×844 (oraz 360×740, 320×640), komputer 1440×900.
- **Nagrania wideo** rzeczywistych interakcji (zapis ekranu przeglądarki, 25 kl./s), w czterech wariantach: tempo
  rzeczywiste, zwolnione 4× (animacje CSS i Web Animations spowolnione w przeglądarce), komputer, ograniczony ruch.
  Do porównań te same scenariusze nagrano na zatwierdzonym buildzie.
- **Pomiary w przeglądarce** dla 23 interakcji: każda uruchomiona animacja (czas, właściwości, element), przejścia widoków,
  powtórzenia i nakładanie się animacji na tym samym elemencie, przesunięcia układu bez udziału użytkownika (CLS),
  czasy klatek i długie zadania; przy zwykłym procesorze, przy spowolnieniu 4× i przy ograniczonym ruchu.
- Klawiatura i fokus: 15 kontroli w trzech rozmiarach ekranu.

Nagrania (22 pliki, ok. 9 MB) są na prywatnej stronie przeglądu (artefakt „Przegląd ruchu Spinki”) i poza repozytorium;
w repozytorium zostało porównanie walidacji przed i po (`research/nagrania-ruch-qa/porownanie-walidacja-przed-po.mp4`).
Klatki: `research/nagrania-ruch-qa/klatki/`; surowe pomiary: `research/nagrania-ruch-qa/pomiar-*.txt`;
skrypty: `research/nagrania-ruch-qa/narzedzia/` (nagrania można odtworzyć skryptem `nagraj.js`).

## 1. Co zobaczono w przeglądarce

| # | Interakcja | Nagranie | Co widać |
|---|---|---|---|
| 1 | Zakładki Start, Dokumenty, Usługi, Spinka, Więcej | `tel-01`, `komputer-01` | Nowy ekran wjeżdża 16 px z kierunku zakładki i rozjaśnia się (240 ms); wskaźnik zakładki jedzie na sprężynie; nagłówek i pasek dolny stoją. Na komputerze tak samo w telefonie w scenie. |
| 2 | Otwarcie i zamknięcie dokumentu | `tel-02`, `wolno-02`, `komputer-02` | Otwarcie: karta płynnie rośnie w nagłówek szczegółów. Zamknięcie: **przeskok** (problem 2 niżej). |
| 3 | Kroki kreatora w obie strony | `tel-03`, `wolno-03` | Dalej: treść z prawej; Wstecz: z lewej. Kierunek czyta się jednoznacznie. |
| 4 | Pasek postępu kreatora | `tel-03`, `wolno-03` | Przy kroku dalej bieżący odcinek dopełnia się od lewej; przy kroku wstecz bez ruchu. |
| 5 | Walidacja | `tel-04`, `wolno-04`, `porownanie-walidacja-przed-po` | Podsumowanie wsuwa się, pole drga raz, komunikat wsuwa się spod pola; po poprawce komunikat jest nad paskiem. |
| 6 | „Dlaczego tutaj?” | `tel-05`, `wolno-05` | Rozwija się wysokością i przesuwa listę w dół; zwija się szybciej. |
| 7 | Płatność | `tel-06`, `wolno-06` | Arkusz wjeżdża od dołu; po potwierdzeniu opłacona pozycja zjeżdża na koniec, następna dojeżdża na górę; komunikat. |
| 8 | Powiadomienia | `tel-07`, `wolno-07` | Panel odsłania się od góry, wiersze pojawiają się po kolei; zamknięcie natychmiastowe (zgodnie z decyzją). |
| 9 | „Spinka pisze” | `tel-08` | Kropki falują; odpowiedź wjeżdża od dołu, rozmowa płynnie przewija się do nowej wiadomości. |
| 10 | Nagłówek przy wejściu w szczegóły i powrocie | `tel-09` | Lewa część nagłówka zmienia się z nazwy na „Wróć” przenikaniem; prawa strona i pasek dolny stoją. |
| – | Ograniczony ruch | `ograniczony-01, -03, -05, -06` | Wszystko zmienia się od razu: ekrany, kroki, rozwinięcia, płatność. Kropki „pisze” stoją. |

## 2. Ocena systemu ruchu

**Spójny i powściągliwy.** W 23 zmierzonych interakcjach nie ma powtórzonej animacji, nakładania się animacji tej samej
właściwości ani przesunięć układu bez udziału użytkownika (CLS = 0 we wszystkich). Każdy ruch coś mówi: kierunek kroku,
miejsce, do którego trafiła należność, to, co się rozwinęło. Nic nie powiększa się dla efektu, nic nie podskakuje.

**Tempo jest właściwe.** Przy normalnej prędkości ruchy są krótkie (180–320 ms) i nie opóźniają pracy; kreator i
formularze nie czekają na animacje. Najdłuższy ruch (480 ms) to wskaźnik zakładki i pasek postępu: jadą „na miejsce” i
nie blokują niczego.

**Płynność.** Przy zwykłym procesorze żadna klatka nie przekracza 17 ms poza pierwszą klatką przejść widoku (33 ms, koszt
zrzutu ekranu przez przeglądarkę). Przy procesorze spowolnionym 4× animacje kreatora, rozwinięcia, panelu i płatności są
nadal płynne; przy zmianie zakładki pierwsza klatka czeka 50–117 ms na narysowanie ekranu. **Tak samo było przed rundą**
(zatwierdzony build: 50–133 ms), przy normalnej prędkości tego nie widać, więc zgodnie z poleceniem nie robiłem
refaktoryzacji wydajności.

**Ograniczony ruch działa w całości:** 0 animacji o niezerowym czasie i 0 przejść widoków w 23 interakcjach; stan
końcowy pojawia się od razu.

## 3. Ustalenia

### Potwierdzone problemy

| # | Problem | Status |
|---|---|---|
| 1 | **Komunikat błędu pod polem chował się pod przyklejonym paskiem „Wstecz / Dalej”** (kreator zgłoszenia narodzin, krok „Dane”, „Dalej” bez imienia). Przy 390 px przykryty przyciskami, przy 360 i 320 px w całości pod paskiem. | **Poprawione** (opis niżej). |
| 2 | **Zamknięcie dokumentu: karta ląduje za nisko i przez ok. 3 klatki widać dwie karty.** Animowana karta wraca do karuzeli ok. 60 px niżej niż prawdziwa karta, a potem obie się przenikają (`klatki/dokument-zamkniecie-teraz.png`, nagranie `tel-02` i zwolnione `wolno-02`). Prawdziwa karta w tym czasie stoi nieruchomo (pomiar co klatkę: górna krawędź 299 px przez 700 ms), więc przeskok pochodzi z przejścia widoku, nie z karuzeli. **Ten sam efekt jest w zatwierdzonym buildzie** (`klatki/dokument-zamkniecie-przed-runda.png`), runda ruchu go nie wprowadziła. | **Niepoprawione**: poza zakresem tej rundy (poprawka tylko walidacji). Na kolejną rundę. |

### Sugestie projektowe (subiektywne, niewdrożone)

1. **Płatność na telefonie:** opłacona pozycja zjeżdża pod dolną krawędź ekranu, więc „zatrzask” i znacznik „Opłacona w
   symulacji” odtwarzają się poza widokiem. Zakończenie potwierdzają komunikat i nowa kwota „Do zapłaty”. Do decyzji:
   zostawić tak (lista porządkuje się sama) albo po przestawieniu przewinąć do opłaconej pozycji.
2. **Nagłówek przy wejściu w szczegóły z przejściem widoku** (np. Więcej → Kalendarz): przejście widoku przenika cały
   ekran, a lewa część nagłówka przenika się jeszcze raz. Na nagraniu nazwa „Spinka” blednie, a „Wróć” pojawia się ok.
   150 ms po treści. Działa poprawnie (nagłówek zmienia się w tej samej klatce co ekran), ale można by pominąć drugie
   przenikanie, gdy działa przejście widoku.
3. **Kilka czasów poza tokenami:** wejście wiadomości i wiersze powiadomień 220 ms, ikona zakładki 220 ms, paski postępu
   na Starcie 600 ms, przejście widoku dokumentu 260 ms, przycisk widoku dokumentów 200 ms. Różnice są niezauważalne;
   to porządek w kodzie, nie problem dla użytkownika.
4. **Komunikat błędu zostaje, gdy wpisujesz poprawną wartość**, i znika dopiero po następnym „Dalej”. To istniejące
   zachowanie walidacji, którego zgodnie z poleceniem nie zmieniałem.

### Działa poprawnie

- Zmiana zakładek: kierunek, wskaźnik, ciągłość nagłówka i paska dolnego; telefon i komputer.
- Otwarcie dokumentu (przejście wspólnego elementu).
- Kreator: kierunek kroku, pasek postępu, fokus na tytule po każdym kroku (także klawiaturą).
- Walidacja: fokus na podsumowaniu, link w podsumowaniu przenosi do pola, pole nie chowa się pod paskiem przy
  przechodzeniu Tabem (8 kroków w trzech rozmiarach).
- „Dlaczego tutaj?”: rozwinięcie i zwinięcie, `aria-expanded` od razu, fokus zostaje na przycisku.
- Płatność: arkusz, przestawienie listy, komunikat.
- Powiadomienia: odsłonięcie i kaskada; Escape zamyka i oddaje fokus dzwonkowi. Fokus po otwarciu zostaje na dzwonku,
  tak samo jak w zatwierdzonym buildzie: panel działa jak rozwijane menu (`aria-expanded`), nie jak okno dialogowe.
- „Spinka pisze” i wejście wiadomości.
- Ograniczony ruch we wszystkich interakcjach.
- Trzy świadomie pominięte animacje (kategorie w Usługach, znikanie obsłużonej sprawy ze Startu, zamykanie panelu
  powiadomień) nadal nie istnieją; nie dodano żadnej nowej animacji.

## 4. Poprawka nakładania komunikatu (dokładnie)

Plik: `aplikacja/src/ds.js`. Jedna nowa funkcja `U.clearWnav` i jedno jej wywołanie w `U.validate`, zaraz po
przeniesieniu fokusu na podsumowanie błędów. Treść walidacji, komunikaty, kolejność pól, fokus i animacje bez zmian.

```js
// w U.validate, gałąź z błędami:
sum.focus();
U.animate(sum, …);                       // bez zmian
U.clearWnav(form, sum, errors[0].id);    // nowe

// nowe:
U.clearWnav = (form, sum, id) => {
  const scr = form.closest('.screen'); const bar = scr && scr.querySelector('.s2-wnav');
  const msg = form.querySelector('[data-field="' + id + '"] .s2-err:not([hidden])');
  if (!bar || !msg) return;                          // formularz bez paska kreatora: nic się nie dzieje
  requestAnimationFrame(() => {
    const s = scr.getBoundingClientRect(), n = bar.getBoundingClientRect(), a = msg.getBoundingClientRect();
    if (a.top >= s.bottom || a.bottom <= n.top - 8) return;   // komunikat poza ekranem albo już nad paskiem
    const by = Math.min(Math.ceil(a.bottom - n.top + 16),     // tyle, żeby wyszedł nad pasek
                        Math.floor(sum.getBoundingClientRect().top - s.top - 8)); // ale podsumowanie zostaje widoczne
    if (by > 0) scr.scrollBy({ top: by, behavior: A.reducedMotion() ? 'auto' : 'smooth' });
  });
};
```

Zasady: (1) fokus zostaje na podsumowaniu błędów i podsumowanie zostaje w całości widoczne, bo to element z fokusem;
(2) ekran przesuwa się tylko wtedy, gdy komunikat pierwszego błędnego pola jest na ekranie i wchodzi pod pasek;
(3) komunikat dalej w dół, poza ekranem, zostaje na miejscu (prowadzi do niego link w podsumowaniu);
(4) przy ograniczonym ruchu przesunięcie jest natychmiastowe.

Wynik (pozycje w px, „przyciski” to górna krawędź przycisków „Wstecz / Dalej”):

| Ekran | Przed: komunikat / przyciski | Po: komunikat / przyciski | Podsumowanie widoczne |
|---|---|---|---|
| 390×844 | 605–627 / 611 (przykryty) | 564–586 / 611 | tak |
| 360×740 | 591–614 / 507 (pod paskiem) | 459–482 / 507 | tak |
| 320×640 | 491–514 / 407 (pod paskiem) | 359–382 / 407 | tak |
| 320×640, większy tekst | (pod paskiem) | 371–398 / 399 | tak |
| 390×844, ograniczony ruch | (przykryty) | 560–582 / 611 | tak |

**Ograniczenie:** przy 320×640 z większym tekstem komunikat kończy się 1 px nad przyciskami (czytelny, ale bez zapasu i
częściowo na przejściu tła paska). Dalsze przesunięcie wypchnęłoby podsumowanie z fokusem za górną krawędź ekranu.

Zrzuty: `klatki/walidacja-przed-390.png`, `walidacja-po-390.png`, `walidacja-przed-320.png`, `walidacja-po-320.png`,
`walidacja-po-320-wiekszy-tekst.png`; nagranie obok siebie: `porownanie-walidacja-przed-po.mp4`.

## 5. Testy

Nowe sprawdzenie w `aplikacja/testy/runda-ruch/system-ruchu-test.js` (5 przypadków: 390, 360, 320 px, 320 px z większym
tekstem, ograniczony ruch). Na zatwierdzonym buildzie wszystkie 5 nie przechodzą, na obecnym przechodzą.

| Zestaw | Wynik (build `7c0852fb`) |
|---|---|
| `runda-ruch/system-ruchu-test.js` | **18/18** (13 dotychczasowych + 5 nowych) |
| `spinka-2/procesy-test.js` | **62/62** |
| `runda-27/regresja.js` | **40/40** |
| `runda-ruch/logowanie-ruch-test.js` | **34/34** |
| `runda-29/asystent-workers-test.js` (atrapa) | **12/12** |
| strona: `test-strony.js`, `otwarcie-test.js`, `sciezki-test.js`, `stopka-test.js` | **83/83, 28/28, 12/12, 14/14** (oba warianty strony) |
| Klawiatura i fokus (skrypt przeglądu, 3 rozmiary) | 14/15 w każdym rozmiarze; jedno „niepowodzenie” to błędne założenie skryptu (fokus w panelu powiadomień), zachowanie identyczne jak w zatwierdzonym buildzie |

axe (WCAG 2.0/2.1 A i AA) bez naruszeń w zestawach, które go uruchamiają. Suma kontrolna buildu w `strona/build.mjs` i
`strona/testy/test-strony.js` ustawiona na `7c0852fb` (bez tego zabezpieczenie nie pozwala zbudować strony).
Pliki wyników regresji runda-27 nadpisywane przez test przywrócono do stanu z repozytorium.

## 6. Ograniczenia

1. **Nagrania mają 25 kl./s** (zapis ekranu przeglądarki bez karty graficznej). Ruch 240 ms to około 6 klatek nagrania,
   więc na wideo wygląda mniej płynnie niż na ekranie. Płynność oceniam na podstawie pomiarów klatek, nie nagrań.
2. **Wersje zwolnione** spowalniają animacje CSS i Web Animations, ale nie zegary w kodzie ani płynne przewijanie. W
   zwolnionej płatności „zatrzask” zaczyna się więc w trakcie przestawiania listy; w tempie rzeczywistym zaczyna się po nim.
3. Nagrania zwolnione, komputerowe i z ograniczonym ruchem powstawały równolegle; mogą mieć pojedyncze zgubione klatki
   zapisu. Nagrania w tempie rzeczywistym na telefonie powstawały po kolei.
4. **Bez prawdziwego telefonu:** emulacja w Chromium (dotyk, rozmiar, spowolnienie procesora). Safari/iOS nie sprawdzano;
   przejścia widoków działają tam inaczej. Przesunięcie karuzeli palcem nagrano gestem syntetycznym (szybkie
   przeciągnięcie przesunęło o dwie karty), co warto sprawdzić prawdziwym palcem.
5. Szary pierścień w miejscu dotknięcia na nagraniach to nakładka nagrania, nie część aplikacji.
6. Nagrania: w rundzie końcowej zdecydowano, że do repozytorium trafia tylko porównanie walidacji, klatki, pomiary i skrypty
   (ok. 2,8 MB); pełny zestaw nagrań jest na stronie przeglądu.

## 7. Runda końcowa (przed commitem)

Build `1b4f895a`. Zakres: tylko uzasadnione poprawki istniejącego ruchu, bez nowych funkcji i bez zmian wyglądu.

| Sprawa | Co zrobiono | Weryfikacja |
|---|---|---|
| Płatność na telefonie: opłacona pozycja zjeżdża pod ekran | Komunikat po płatności nazywa pozycję i mówi, gdzie teraz jest: „Symulacja płatności za „…” zakończona, pozycja jest teraz na dole listy. Żadne pieniądze nie zostały pobrane.” Bez przewijania, bez zmiany listy i logiki płatności. | Pomiar: pozycja ląduje pod ekranem przy 390×844 i 1440×900, przy 360 i 320 px widać tylko jej górę pod komunikatem; nowy test sprawdza nazwę pozycji, „na dole listy” i ostrzeżenie o symulacji. Zrzuty: `klatki/platnosc-komunikat-*.png`. |
| Nagłówek przy przejściu wspólnego elementu (np. Kalendarz) | Lewa część nagłówka nie dostaje własnego przenikania, gdy działa View Transition; nagłówek przenika wtedy wyłącznie sekwencja przejścia (90 ms wygaszenie, 120 ms pojawienie), jak w zatwierdzonym buildzie. Bez View Transition (zakładki, kreator, wejście z kodu) przenikanie 180 ms zostaje. | Pomiar: przy Więcej → Kalendarz brak animacji na lewej części nagłówka (17 zamiast 18 animacji); nowy test. Przy 25 kl./s nagrania różnica jest na granicy widoczności; zostaje opóźnienie samej sekwencji przejścia (stare tło gaśnie przed nowym), istniejące wcześniej. |
| Wartości spoza systemu dodane w rundzie ruchu | Kaskada w powiadomieniach 220 → 240 ms (`base`), wygaszanie obrysu „zatrzasku” 900 → 480 ms (`spring`), krzywa `ease-out` w „zatrzasku” i drgnięciu pola → `ease` z tokenów. Usunięte nieużywane `@keyframes blink` (zastąpione falą „pisze”). | Test tokenów; pomiar: brak powtórzeń i nakładania. |
| Zamknięcie dokumentu (karta ląduje za nisko) | Bez zmian, zgodnie z poleceniem: istniejący problem sprzed rundy ruchu. | – |

Wartości sprzed rundy ruchu, nieruszane: kaskada wyników w Usługach 220 ms, domyślna kaskada 260 ms, paski postępu na Starcie
600 ms, ikona zakładki 220 ms, wejście wiadomości 220 ms, czasy przejść widoków w CSS (50–260 ms), pętla „pisze” 1,1 s.

Testy po rundzie końcowej (wykonane ponownie, build `1b4f895a`): system ruchu **20/20** (dwa nowe sprawdzenia; jedno dotychczasowe
sprawdzenie nagłówka przeniesione na ścieżkę bez View Transition, bo na ścieżce z View Transition utrwalało usunięte podwójne
przenikanie), procesy **62/62**, regresja **40/40**, logowanie **34/34**, asystent na atrapie **12/12**, strona **83/83**,
otwarcie **28/28**, ścieżki **12/12**, stopka **14/14**; klawiatura 14/15 w czterech rozmiarach (bez zmian wobec
zatwierdzonego buildu); pomiar 23 interakcji: bez powtórzeń, bez nakładania, CLS 0, bez błędów strony
(`pomiar-runda-koncowa-1x.txt`). Safari i prawdziwe urządzenia: niesprawdzone.

## 8. Runda przedpremierowa (niezatwierdzona, na commicie `ae49ec5`)

Build `eb3ee7eb` (powtarzalny). Wszystko sprawdzone w przeglądarce na telefonie (390, 360, 320 px), na komputerze
(1440×900), przy większym tekście i ograniczonym ruchu; porównania przed/po: wersja „przed” to build `1b4f895a`.

| Sprawa | Ustalenie w przeglądarce | Zmiana | Wynik |
|---|---|---|---|
| A. Płatność | Opłacona pozycja zjeżdżała na dół listy i lądowała pod ekranem. Dodatkowo **reguła z rundy porządkowej** (`.s2-case-dl > div:first-child` ukryte) trafiała także w karty płatności: nieopłacona należność nie pokazywała w ogóle **terminu płatności**, a opłacona nie pokazywała znacznika „Opłacona w symulacji”. Po zamknięciu arkusza fokus nie trafiał nigdzie. | (1) Reguła zawężona do kart spraw (`.s2-case .s2-case-dl …`); karty płatności znów mają wiersz „Termin” z datą i znacznikiem. (2) Opłacona pozycja zostaje tam, gdzie ją opłacono, i zmienia się w miejscu; pozycje pod nią dosuwają się (FLIP, 320 ms); na dół listy trafia przy następnym wejściu na ekran (kolejność zapamiętana tylko na tej trasie). (3) Fokus na nagłówku opłaconej pozycji (bez przewijania). (4) Gdy wiersz ze znacznikiem nie mieści się na ekranie (np. 320 px i większy tekst), ekran dosuwa się o najmniejszą odległość. (5) Komunikat: „Symulacja płatności za „…” zakończona. Do zapłaty zostaje 182,00 zł. Żadne pieniądze nie zostały pobrane.” Logika płatności bez zmian. | Znacznik „Opłacona w symulacji” na ekranie bez przewijania przy 390, 360, 320 px, 320 px z większym tekstem i 1440 px (przed: nigdzie). Kwota, która zostaje, w komunikacie; suma u góry listy bez zmian. axe bez naruszeń na ekranie po płatności (390, 320, ograniczony ruch, wysoki kontrast). |
| B. Nagłówek przy przejściu wspólnego elementu | Podwójne przenikanie usunięte w rundzie końcowej; zostało opóźnienie sekwencji przejścia: stary nagłówek gaśnie 90 ms, nowy pojawia się 120 ms po 90 ms, więc „Wróć” jest gotowe po 210 ms, później niż treść (200 ms). | Te same czasy co przy dokumentach (już istniejące): 60 ms wygaszenia, 90 ms pojawienia od 60 ms. Kolejność zostaje (dwa napisy nigdy nie leżą na sobie); usunięte zdublowane reguły `.vt-doc` z tymi samymi wartościami. | „Wróć” gotowe po 150 ms, przed końcem wsunięcia treści. Klatki: `klatki/naglowek-kalendarz-przed-po.png`. |
| C. Walidacja | `U.clearWnav` działa: 390, 360, 320 px, większy tekst, ograniczony ruch, fokus na podsumowaniu, klawiatura (testy i przegląd). | Bez zmian. Komunikat, który zostaje po poprawieniu pola do następnego „Dalej”, zostawiony świadomie: wzorzec podsumowania błędów (jak GOV.UK) sprawdza przy wysłaniu, a czyszczenie na bieżąco musiałoby zmieniać podsumowanie z rolą `alert` (ponowne ogłoszenia czytnika). Brak wykazanej korzyści bez kosztu. | – |
| D. Zamknięcie dokumentu | Przyczyna ustalona: występuje tylko, gdy szczegóły dokumentu są przewinięte i karta jest częściowo schowana. Wtedy zamiast View Transition leci kopia karty (`flyCard`/`landCard`) o rozmiarze **widocznej części**, z treścią rysowaną od góry karty; wyśrodkowanie ściętego prostokąta sadzało ją za nisko (przy 120 px przewinięcia: 319–491 zamiast 299–512) i na końcu dwie karty się przenikały. Bez przewinięcia View Transition ląduje dokładnie. | Kopia leci w pełnym rozmiarze karty, na starcie przycięta (`clip-path`) do części, którą było widać; przycięcie otwiera się w trakcie lotu. Zmiana w tej samej architekturze, tylko w ścieżce zapasowej dokumentu (`flipCard` bez zmian). | Lądowanie 299–512 = karta w karuzeli przy 60, 120 i 200 px przewinięcia; bez podwójnego obrazu. Klatki: `klatki/dokument-zamkniecie-przewiniete-przed-po.png`. |

**Testy** (wykonane ponownie, build `eb3ee7eb`): system ruchu **22/22** (sprawdzenie płatności przepisane na nowe zachowanie
i rozszerzone; nowe: kwota w komunikacie, kolejność po ponownym wejściu, lądowanie karty dokumentu, czas nagłówka; cztery
nowe sprawdzenia nie przechodzą na buildzie `1b4f895a`), procesy **62/62**, regresja **40/40**, logowanie **34/34**,
asystent na atrapie **12/12**, strona **83/83**, otwarcie **28/28**, ścieżki **12/12**, stopka **14/14** (oba warianty strony
na `eb3ee7eb`, kontrola sumy przechodzi); axe: 15 sprawdzeń w zestawach + 4 na ekranie płatności, bez naruszeń; klawiatura
14/15 w czterech rozmiarach (wyjątek: znany fokus na dzwonku, jak w zatwierdzonym buildzie); pomiar 23 interakcji przy
zwykłym ruchu i przy ograniczonym: bez powtórzeń, bez nakładania, CLS 0, 0 animacji przy ograniczonym ruchu, bez błędów
(`pomiar-przedpremierowa-*.txt`).

**Nagrania przed/po** (tempo rzeczywiste i zwolnione 4×) są na prywatnej stronie przeglądu, poza repozytorium.

**Zostaje:** fokus po otwarciu powiadomień na dzwonku (wzorzec rozwijanego menu, bez zmian); przy 320 px z większym
tekstem komunikat błędu kreatora 1 px nad przyciskami; czasy sprzed rundy ruchu poza tokenami (sekcja 7); Safari
i prawdziwe urządzenia niesprawdzone (przejścia widoków działają tam inaczej, a ścieżka zapasowa dokumentu jest
w Safari bez View Transition główną).
