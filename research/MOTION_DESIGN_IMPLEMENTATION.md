# System ruchu Spinki: wdrożenie (runda 3)

Data: 27 listopada 2026. Gałąź `badania-ux`, **zmiany niezatwierdzone** (bez commita i push, zgodnie z poleceniem).
Punkt wyjścia: commit `120aa6f`, build `2b41711c`. Build po zmianach: `39f51edf6304d50417d8fa730cd89fd7`.

> Aktualizacja: po przeglądzie w przeglądarce i rundzie końcowej build ma sumę `1b4f895a155ed915d4b60a1d06320f4f`;
> zmiany i wyniki testów opisuje `MOTION_QA_REPORT.md` (sekcje 4 i 7).

## 1. Audyt (stan przed)

Mechanizmy już istniały i działały; problemem była niespójność i luki.

| Obszar | Było | Ocena |
|---|---|---|
| Wartości | 13 różnych czasów w JS (110–900 ms), ok. 30 w CSS, 6 krzywych | brak systemu, każdy moduł po swojemu |
| Zmiana ekranu | przesunięcie 20 px i krycie od 0,7, 200 ms, kierunek według zakładki / głębokości | dobre, niespójne z resztą |
| Dokument (otwarcie) | przejście wspólnego elementu (View Transitions albo FLIP) | dobre, zostaje |
| Karuzela dokumentów | własna fizyka sprężyny (`carousel.js`) | dobra, zostaje |
| Wskaźnik zakładki | sprężyna 480 ms, ikona 220 ms | dobre |
| Kreator | treść zawsze z prawej (także przy „Wstecz”), pasek postępu bez ruchu (przerysowanie zastępuje elementy, więc przejście CSS nie działało), błędy bez ruchu | do poprawy |
| „Dlaczego tutaj?” | pojawienie się; zamknięcie natychmiastowe | do poprawy |
| Płatność | opłacona należność przeskakiwała na koniec listy bez śladu; potwierdzał tylko komunikat | do poprawy |
| Powiadomienia | panel odsłaniany od góry, wiersze razem | drobna poprawa |
| Nagłówek | przy przejściu sekcja ↔ szczegóły lewa część podmieniała się skokiem | drobna poprawa |
| Rozmowa | wejście wiadomości z kierunkiem (Twoja z prawej, Spinki z dołu), płynne przewijanie; „pisze…” miga | „pisze…” do poprawy |
| Ograniczony ruch | `U.animate` nic nie robi; w CSS tylko dwa tokeny miały 0 ms | do uzupełnienia |

## 2. System ruchu

**Charakter: „papier na biurku”.** Elementy wchodzą krótkim przesunięciem (8–24 px) i osiadają; nic nie rośnie ani nie
podskakuje. Wyjście jest szybsze niż wejście. Potwierdzenie to „zatrzask spinki”: krótkie ściśnięcie (0,985) i jednorazowe
podświetlenie obrysem.

| Token | CSS | JS (`A.ui.MOTION`) | Do czego |
|---|---|---|---|
| press | `--t-press` 120 ms | `press` | wciśnięcie, tło wiersza pod palcem |
| fast | `--t-fast` 180 ms | `fast` | najechanie, kolor, ikona, wyjście, zwinięcie |
| base | `--t-base` 240 ms | `base` | wejście elementu, rozwinięcie, krok kreatora, zmiana ekranu, komunikat |
| panel | `--t-panel` 320 ms | `panel` | arkusz, panel, przestawienie listy (FLIP) |
| spring | `--t-spring` 480 ms | `spring` | coś, co jedzie na nowe miejsce: wskaźnik zakładki, przełącznik, pasek postępu |

Krzywe: `--ease-out` / `ease` (wejście), `--ease-in` / `easeIn` (wyjście), `--ease-inout` / `easeInOut` (zmiana w miejscu,
przestawienie listy), `--ease-spring` / `springCurve` (sprężyna bez odbicia, `linear()`).

Wspólne narzędzia w `ds.js`: `U.animate` (respektuje ograniczony ruch), `U.stagger` (kaskada), `U.expand` / `U.collapse`
(rozwinięcie i zwinięcie), `U.flipCapture` / `U.flipPlay` (przestawienie listy), `U.snap` (potwierdzenie), `U.nudge`
(drgnięcie pola z błędem).

**Ograniczony ruch:** wszystkie tokeny czasu mają 0 ms (`html.reduce-motion` i `prefers-reduced-motion`), `U.animate` nie
uruchamia animacji, stan końcowy pojawia się od razu (rozwinięcie, zwinięcie, kroki, płatność). Informacja zostaje:
tekst, ikona, kolor, obrys.

## 3. Co zmieniono

| Miejsce | Zmiana | Pliki |
|---|---|---|
| Zmiana ekranu | 240 ms, przesunięcie 16 px z kierunku nawigacji, krycie od 0,35; bez skalowania | `app.js` (`swap`) |
| Nagłówek | gdy zmienia się rodzaj nagłówka (powitanie / znak / „Wróć”), lewa część przenika się z 8 px w kierunku nawigacji; pasek dolny stoi | `app.js` (`renderTopbar`) |
| Panel powiadomień i profilu | odsłonięcie od góry 240 ms (zaokrąglenie zgodne z panelem), wiersze powiadomień kaskadą (30 ms, najwyżej 5) | `app.js` |
| Komunikat (toast) | wejście 240 ms, wyjście 180 ms z krzywą wyjścia i 4 px w dół | `app.js` |
| Kreator | krok dalej z prawej, wstecz z lewej (24 px, 240 ms); bieżący odcinek paska dopełnia się od lewej na sprężynie (tylko przy kroku dalej); nazwa kroku przenika się | `uslugi.js` |
| Walidacja (kreatory) | nowy błąd wsuwa się spod pola, pole drga raz (0, −5, 4, −2, 0 px / 320 ms), podsumowanie wsuwa się; poprawione pole bez ruchu | `ds.js` (`U.validate`) |
| „Dlaczego tutaj?” | rozwinięcie wysokością (240 ms) i zwinięcie (180 ms, krzywa wyjścia); aria-expanded zmienia się od razu | `centrum.js`, `ds.js` |
| Płatność | opłacona należność zjeżdża na koniec listy, pozostałe dojeżdżają (FLIP, 320 ms); potem „zatrzask” i pojawienie się znacznika „Opłacona w symulacji” | `centrum.js`, `ds.js` |
| „Spinka pisze” | kropki falują (unoszą się kolejno i ciemnieją) zamiast migać | `styles.css` |
| Wysyłanie wiadomości | strzałka w przycisku na chwilę „odlatuje” przy wciśnięciu | `spinka2.css` |
| Wciśnięcia i najechania | wspólna reguła przycisków na `--t-fast` / `--t-press`; tła wierszy, obrysy pól, strzałka „Dlaczego tutaj?” i paski postępu na tokenach | `styles.css`, `spinka2.css` |

Bez zmian (już dobre): przejście wspólnego elementu przy otwieraniu dokumentu, karuzela, przełącznik „Karty / Lista”,
wskaźnik zakładki, kaskada Startu po zalogowaniu, logowanie, arkusze.

**Świadomie niezrobione:** rozwijane kategorie w Usługach (dziś to stała lista z nagłówkami; zwijanie zmieniłoby sposób
przeglądania, nie tylko ruch), animacja znikania sprawy ze Startu po jej obsłużeniu w innym miejscu (Start rysuje się na
nowo; wymagałoby pamiętania poprzedniego stanu), zamykanie panelu powiadomień z ruchem (natychmiastowe zamknięcie
jest celowe i testy na nim polegają).

## 4. Testy

| Zestaw | Wynik |
|---|---|
| `testy/runda-ruch/system-ruchu-test.js` (**nowy**) | **13/13**: tokeny w CSS i JS, kierunek kroku i pasek postępu, ruch błędów walidacji, rozwinięcie i zwinięcie, FLIP płatności, kaskada powiadomień, ciągłość nagłówka, „pisze”, CLS poniżej 0,05 bez udziału użytkownika, ograniczony ruch (0 ms, nic się nie rusza, stan końcowy od razu) |
| `testy/spinka-2/procesy-test.js` | **62/62** |
| `testy/runda-27/regresja.js` | **40/40** |
| `testy/runda-ruch/logowanie-ruch-test.js` | **34/34** |
| `testy/runda-29/asystent-workers-test.js` (atrapa) | **12/12** |
| strona: `test-strony.js`, `otwarcie-test.js`, `sciezki-test.js`, `stopka-test.js` | **83/83, 28/28, 12/12, 14/14** (oba warianty strony na buildzie `39f51edf`) |

axe (WCAG 2.0/2.1 A i AA) bez naruszeń w zestawach, które go uruchamiają.

**Wydajność** (Chromium, telefon 390 px, procesor spowolniony 4×, klatki z `requestAnimationFrame`):

| Przejście | Klatki > 34 ms | Najdłuższa | Długie zadania |
|---|---|---|---|
| Krok kreatora | 0 | 17 ms | brak |
| „Dlaczego tutaj?” | 0 | 17 ms | brak |
| Panel powiadomień | 0 | 17 ms | brak |
| Zakładka Start → Usługi | 1 | 67 ms | 72 ms |
| Zakładka Usługi → Dokumenty | 2 | 100 ms | 104 ms |

Długie zadania przy zmianie zakładki to rysowanie nowego ekranu (lista usług, karuzela dokumentów), zanim ruszy
animacja; same animacje nie gubią klatek. Animowane są `transform` i `opacity`; wysokość tylko przy rozwinięciu
„Dlaczego tutaj?” (celowo przesuwa listę i dzieje się po kliknięciu, więc nie liczy się do CLS).

## 5. Porównania przed / po

Taśmy klatek (co 40–120 ms, telefon 390 px): `research/zrzuty/ruch-runda3/`
`tasma-zakladka.png`, `tasma-dlaczego.png`, `tasma-dlaczego-zamknij.png`, `tasma-kreator-krok.png`,
`tasma-kreator-blad.png`, `tasma-rozmowa.png`, `tasma-platnosc.png`.

## 6. Problemy i rzeczy na kolejną rundę

1. **Komunikat błędu pod polem w kreatorze chowa się pod przyklejonym paskiem „Wstecz / Dalej”** (widać na
   `tasma-kreator-blad.png`, także przed zmianami). Fokus trafia do podsumowania błędów u góry, więc informacja nie
   ginie, ale pole z błędem warto przewinąć nad pasek.
2. **Zmiana zakładki na wolnym telefonie:** pierwsza klatka czeka na narysowanie ekranu (do ok. 100 ms przy 4×).
   Rozwiązanie: rysowanie listy usług i karuzeli porcjami albo zapamiętanie ekranów zakładek zamiast rysowania od nowa.
3. Przejście wspólnego elementu dla dokumentów ma własne czasy w CSS (`::view-transition-*`, 260 ms); działa dobrze, ale
   nie jest jeszcze na tokenach.
4. Rozwijane kategorie w Usługach i animacja „sprawa obsłużona” na Starcie (patrz wyżej) wymagają decyzji produktowej.
5. `README` i suma kontrolna w opisach rund nie są zaktualizowane w dokumentacji (zostaną przy commicie po audycie);
   suma kontrolna w `strona/build.mjs` i `strona/testy/test-strony.js` jest już ustawiona na `39f51edf`, bo bez niej
   build strony odmawia pracy.

## 7. Zmienione pliki (niezatwierdzone)

`aplikacja/src/ds.js`, `app.js`, `uslugi.js`, `centrum.js`, `styles.css`, `spinka2.css`; `aplikacja/dist/index.html`,
`dist/artifact.html` (build); nowy `aplikacja/testy/runda-ruch/system-ruchu-test.js`; `strona/build.mjs` i
`strona/testy/test-strony.js` (suma kontrolna); ten raport i `research/zrzuty/ruch-runda3/`.
