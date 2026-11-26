# Raport: ruch, logowanie i dopracowanie interfejsu

Data: 26 listopada 2026. Gałąź: `badania-ux`. `main` i GitHub Pages bez zmian. Build aplikacji:
`3112024b1d05e4b9dfada3e0e048949c` (poprzednio `4376d0f0`). Referencje i ich ocena: `MOTION_AND_INTERFACE_REFERENCES.md`,
notatki źródłowe: `notatki/Ruch i interfejs/`.

## Najważniejsze decyzje

1. **Logowanie bez godła i bez napisu „mObywatel”.** Formularz z hasłem obok symboli państwowych na publicznej stronie
   wygląda jak strona podszywająca się pod administrację (wzorzec phishingu) i może zostać tak oznaczony przez
   przeglądarki. Ekran logowania ma więc tożsamość Spinki (znak, nazwa, „prototyp konkursowy”). Godło zostaje tam,
   gdzie było przed tą rundą: animacja startowa i nagłówek aplikacji (decyzja autora nadal otwarta).
2. **Logowanie jest symulacją i mówi to wprost.** Działa tylko konto demonstracyjne pokazane na ekranie
   (`demo@spinka.example`, `Spinka-2026`), sprawdzane w przeglądarce. Nic nie jest wysyłane (test sprawdza brak zapytań
   sieciowych), nic nie jest zapisywane (pola czyszczone, brak danych logowania w `localStorage` i `sessionStorage`).
   Nie było prawdziwego mechanizmu bezpieczeństwa, który można by obejść; złe dane nie przechodzą.
3. **Ruch tylko tam, gdzie coś się zmienia.** Każda animacja odpowiada na czynność użytkownika albo zmianę stanu; nic
   nie rusza się w pętli poza wskaźnikami trwającej czynności (kółko ładowania, mikrofon w trakcie słuchania, „pisze…”).

## Co zmieniono

### Logowanie (nowy ekran `#entry`)

| Element | Rozwiązanie | Referencje |
|---|---|---|
| Kompozycja | Komputer (≥ 980 px): pełny ekran w dwóch kolumnach. Lewa: ciemny grafit, generowana rozeta jak w druku zabezpieczającym dokumentów (rysuje się raz, potem nieruchoma), nagłówek „Każda sprawa ma następny krok.”, przykład sprawy w trzech krokach (Pismo → Termin → Następny krok; czerwień tylko na następnym kroku), trzy fakty o prototypie. Prawa: jasna powierzchnia z formularzem, bez karty na gradiencie. Telefon: krótki ciemny pas z nagłówkiem, pod nim formularz. Pasek „Prototyp · dane fikcyjne · nic nie jest wysyłane · to nie jest usługa administracji publicznej” zawsze na górze. | Refero (redakcyjne układy z jednym akcentem), Supply/Oversight (jeden znaczący obiekt), fffuel (lekki, ręcznie budowany wzór zamiast pliku). Odstępstwo: notatka o kompozycji zalecała jasny papier z ciemną ramką; ciemna jest tu tylko połowa redakcyjna, formularz stoi na jasnym tle. |
| Pola | Widoczne etykiety, ikony w polach, obrys i poświata fokusu (180 ms), ikona pola zmienia kolor przy fokusie. | Mobbin, SortUI |
| Hasło | Przycisk „Pokaż hasło / Ukryj hasło” (ikona z dostępną nazwą i `aria-pressed`), ostrzeżenie o Caps Lock. | Mobbin, 21st.dev |
| Walidacja | Po „Zaloguj się”: podsumowanie błędów z łączami do pól (dostaje fokus), komunikat przy polu z ikoną i tekstem, `aria-invalid`; potem walidacja na żywo podczas poprawiania, poprawione pole na chwilę zielone. Jednorazowe drgnięcie pola z błędem (0, −5, 4, −2, 0 px w 320 ms). | GOV.UK (podsumowanie błędów), SortUI, Rare UI (wartości drgnięcia; kod nie był kopiowany) |
| Ładowanie | Kółko w przycisku, `aria-busy`, pola tylko do odczytu, komunikat „Sprawdzam dane konta demonstracyjnego…” (`role=status`), ok. 0,9 s. | 21st.dev (stan oczekiwania w przycisku) |
| Złe dane | Ogólny komunikat „Nieprawidłowy e-mail lub hasło” (nie zdradza, które pole), hasło wyczyszczone, e-mail zostaje; po dwóch nieudanych próbach wyróżnienie danych demonstracyjnych. | dobra praktyka bezpieczeństwa, Mobbin |
| Sukces | Przycisk zmienia się w zielony z rysowanym ptaszkiem, komunikat „Zalogowano do prototypu”, potem przejście: na komputerze panel zmniejsza się do ramki telefonu (ok. 560 ms), lewa połowa odjeżdża, tło znika; na telefonie panel zjeżdża i znika (ok. 300 ms). Start pojawia się kaskadowo. | Rare UI (sukces: znika kółko, rysuje się ptaszek), 60fps (wyjście szybsze niż wejście) |
| Inne drogi | „Wpisz za mnie” wpisuje dane demonstracyjne znak po znaku (ok. 0,4 s); „Wejdź jako osoba demonstracyjna” prowadzi do dotychczasowego wyboru osoby; „Jak wygląda prawdziwe logowanie?” bez zmian. | Mobbin („continue as guest”) |

Rozważone i odrzucone: logowanie dwuetapowe (najpierw identyfikator), kod jednorazowy (OTP), logowanie przez Google lub
Facebook. W prototypie z jednym kontem demonstracyjnym dodałyby kroki bez wartości, a OTP sugerowałoby prawdziwą
weryfikację.

### Ruch w aplikacji

| Miejsce | Animacja | Czas i krzywa |
|---|---|---|
| Wskaźnik zakładki | przesuwa się na sprężynie bez wyraźnego odbicia | 480 ms, `linear()` przeliczona ze SwiftUI spring 0,35/0,88; bez `linear()`: `cubic-bezier(.22,1,.36,1)` |
| Ikona zakładki | nowo wybrana rośnie ze skali 0,86 | 220 ms |
| Odznaka powiadomień | krótki wyskok, gdy zmienia się liczba | 240 ms, raz |
| Start | kaskada treści w kolejności ważności, tylko pierwszy raz po wejściu | 320 ms, odstęp 45 ms, najwyżej 10 elementów |
| Dokumenty | zaznaczenie przełącznika „Karty / Lista” przesuwa się; po zmianie widoku wiersze listy albo karuzela pojawiają się kaskadowo | sprężyna 480 ms; kaskada 260 ms / 30 ms |
| Usługi | lupa reaguje na fokus (kolor, skala 1,1); zamiana katalog ↔ wyniki kaskadą grup; podczas pisania tylko lekkie przenikanie, żeby wyniki nie skakały | 180 ms; 220 ms / 30 ms; 140 ms |
| Wiersze usług | wciśnięcie: tło i lekkie zmniejszenie ikony | 120 ms |
| Spinka | Twoja wiadomość wsuwa się od prawej, odpowiedź od dołu (dotąd obie od dołu) | 200–220 ms |
| Komputer | najechanie: strzałka wiersza przesuwa się o 3 px, ikona kafelka przyjmuje kolor akcentu, karty spraw i „Wymaga uwagi” lekko się podnoszą (cień) | 180 ms |

Wcześniej istniały i zostały bez zmian: animacja startowa godła, przejścia między ekranami i morfowanie kart dokumentów,
karuzela dokumentów z głębią, stany wciśnięcia przycisków, przełączniki, „pisze…”, pulsujący mikrofon w trakcie
słuchania, rosnące paski postępu, rozwijanie „Dlaczego tutaj?”.

Wspólne narzędzia: `U.stagger()` w `ds.js` (kaskada tylko widocznych elementów, limit długości), tokeny `--ease-spring`
i `--t-spring` w `spinka2.css` obok istniejących `--t-fast` (180 ms) i `--t-panel` (320 ms).

### Spójność wizualna

- Ekran logowania ma własną tożsamość Spinki: znak, nazwa w antykwie Półtawskiego, nagłówki w IBM Plex Sans,
  tekst w Atkinson Hyperlegible Next (te same kroje co w aplikacji).
- Jeden akcent: czerwień tylko w przycisku głównym, pasku prototypu i „następnym kroku”; pilność i błędy mają ikonę i tekst.
- Podnoszenie przez cień tylko dla kart, które prowadzą dalej (sprawy, „Wymaga uwagi”); listy i pola mają obrys.

## Pliki

| Plik | Zmiana |
|---|---|
| `aplikacja/src/logowanie.js` | nowy: formularz, walidacja, symulacja sprawdzania, rozeta, wejście i przejście po sukcesie |
| `aplikacja/src/page.html` | nowy ekran `#entry` poza ramką telefonu; stary ekran wejścia (koperta z godłem) usunięty |
| `aplikacja/src/app.js` | `showEntry` / `hideEntry`, `A.gate`, scena pod logowaniem wyłączona (`inert`), odznaka, ikona zakładki, kaskada po zmianie widoku dokumentów |
| `aplikacja/src/ds.js` | `U.stagger` |
| `aplikacja/src/centrum.js` | kaskada Startu po wejściu |
| `aplikacja/src/uslugi.js` | przejścia wyszukiwarki |
| `aplikacja/src/assistant.js` | kierunek wejścia wiadomości |
| `aplikacja/src/spinka2.css` | style logowania, tokeny sprężyny, mikrointerakcje, wysoki kontrast i ograniczony ruch |
| `aplikacja/build.mjs` | moduł `logowanie.js` |
| `aplikacja/testy/runda-ruch/logowanie-ruch-test.js` | nowy test (33 sprawdzenia) |
| `strona/build.mjs`, `strona/testy/test-strony.js` | nowa suma kontrolna aplikacji (zabezpieczenie buildu działa jak dotąd) |

## Testy

| Zestaw | Wynik |
|---|---|
| `testy/runda-ruch/logowanie-ruch-test.js` (nowy) | **33/33**: logowanie na 320/390/1440 px (pełny ekran, brak godła i „mObywatel”, pasek prototypu, bez przewijania w bok), axe bez naruszeń, wszystkie stany formularza, Enter, klawiatura (kolejność fokusu), pokaż/ukryj hasło, „Wpisz za mnie”, brak zapytań sieciowych, brak zapisu danych logowania, wejście bez logowania, kaskada Startu raz, animacja ikony zakładki, kaskada wyników, przesuwany przełącznik, **CLS = 0** w czasie logowania i przejść, ograniczony ruch bez animacji |
| `testy/spinka-2/procesy-test.js` | **62/62** |
| `testy/runda-27/regresja.js` | **40/40** |
| `testy/runda-29/godlo-test.js` | **40/40** (animacja startowa kończy się zanikiem pod ekranem logowania) |
| `testy/runda-29/asystent-workers-test.js` (atrapa) | **12/12** (po ponownym uruchomieniu atrapy: poprzedni przebieg zostawił w serwerze stan „wyczerpana pula”) |
| strona: `test-strony.js`, `otwarcie-test.js`, `sciezki-test.js`, `stopka-test.js` | **83/83, 28/28, 12/12, 14/14** |
| nie uruchomione | `runda-27/znak-test.js`, `runda-28/*` (znak-test rundy 28 pada tak samo na buildzie sprzed rund badań), testy serwera i rdzenia (bez zmian w kodzie) |

## Wydajność i dostępność

- Pomiar klatek (Chromium, `requestAnimationFrame`): wejście ekranu logowania i przejście do Startu bez klatek
  dłuższych niż 34 ms przy zwykłym procesorze. Przy procesorze spowolnionym 4×: jedno długie zadanie 67 ms (telefon:
  67 ms i 50 ms) w chwili rysowania Startu; 1–2 klatki powyżej 34 ms na ok. 160.
- Animowane są tylko `transform`, `opacity` i obrys pól (`box-shadow`, `border-color`), bez zmian wymiarów: CLS = 0.
- Rozeta to ok. 16 ścieżek generowanych w przeglądarce (bez pliku), rysowanych raz.
- `prefers-reduced-motion` i ustawienie „Ogranicz animacje”: brak animacji wejścia, kaskad, drgnięć i przejścia po
  zalogowaniu; „Wpisz za mnie” wpisuje od razu; kółko ładowania obraca się wolniej. Informacja o stanie zostaje
  (tekst, ikona, kolor).
- Wysoki kontrast obejmuje ekran logowania. Błędy mają tekst i ikonę, nie tylko kolor. Fokus nie znika.

## Ograniczenia

1. Nie obejrzano żadnego nagrania z 60fps.design (wideo na zablokowanym hoście), stron rareui.com (blokada botów; wartości
   z kodu repozytorium, MIT + Commons Clause + Attribution, kod nie był kopiowany), Saaspo, Screenlane i Apppshot
   (szczegóły w `MOTION_AND_INTERFACE_REFERENCES.md`). Wnioski o ruchu opierają się na kodzie i opisach.
2. Na prośbę agenta badawczego do sieci środowiska dodano hosty obrazów kolekcji (m.in. bytescale.mobbin.com,
   curated-images.b-cdn.net, layers-r2.com); zmiana została zatwierdzona i dotyczy też kolejnych sesji.
3. Przejście po zalogowaniu na komputerze skaluje panel do ramki telefonu, więc tekst w nim na chwilę się zniekształca;
   panel jednocześnie znika, więc nie da się go przeczytać w tym momencie.
4. Godło i „mObywatel” zostają w animacji startowej i w nagłówku aplikacji. To decyzja autora (patrz `IMPLEMENTATION_REPORT.md`).
5. Brak ciemnego motywu i brak testu z czytnikiem ekranu (NVDA, VoiceOver, TalkBack).
6. Pakiety umiejętności `impeccable`, `ui-ux-pro-max` i `design-taste-frontend` były w tym środowisku niekompletne
   (bez skryptów i baz), więc zastosowano tylko ich ogólne zasady.
