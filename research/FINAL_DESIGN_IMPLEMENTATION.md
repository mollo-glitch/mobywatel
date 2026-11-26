# Runda porządkowa: wdrożenie zatwierdzonego kierunku

Data: 26 listopada 2026. Gałąź `badania-ux`. `main` i GitHub Pages bez zmian, nic nie zostało opublikowane.
Build aplikacji: `fb14cae433e38f6fc146099e9d93f748` (poprzednio `3112024b`). Podstawa: decyzje zatwierdzone po
`FINAL_PRODUCT_REVIEW.md`.

Zasada tej rundy: **usuwać, a nie dodawać**. Nowe są tylko rzeczy, które zastąpiły coś usuniętego (znak Spinki w
miejscu godła, opis koncepcji w przewodniku w miejscu pełnoekranowej strony logowania).

## 1. Decyzje i jak zostały wdrożone

| Decyzja | Wdrożenie |
|---|---|
| 1. Spinka jedyną marką | Nagłówek: znak Spinki (kartka ze spinką, bez odznaki stanu) i nazwa „Spinka” w antykwie Półtawskiego. mObywatel Challenge tylko w tekście (pasek przewodnika, „O prototypie”, stopki, opis strony). |
| 2. Bez godła | Usunięte z: nagłówka aplikacji, ekranu wyboru osoby, pieczęci kopert (teraz spinka w czerwonym kółku), animacji otwierającej (usunięta w całości: kod, znaczniki, style, ok. 250 wierszy JS), buildu (sprite i plik `src/assets/godlo-zrodlo.svg` usunięte). W zbudowanej aplikacji nie ma ani jednego odwołania do godła (sprawdzone testem i wyszukiwaniem w `dist/`). Godło zostaje tylko w filmie na stronie projektu (wcześniejsza rekomendacja). |
| 3. E-mail + hasło | Formularz, walidacja, stany i symulacja bez zmian w logice. |
| 4. Logowanie w scenie aplikacji | Logowanie jest ekranem w telefonie, pod paskiem „Prototyp”. Na komputerze przewodnik obok pokazuje w tym czasie opis koncepcji i przykład sprawy (oś: Pismo → Termin → Następny krok). Po zalogowaniu zmienia się tylko zawartość telefonu (logowanie znika przenikaniem 220 ms, Start pojawia się kaskadą), a przewodnik przenika do scenariuszy. Bez skalowania i bez ruchu sceny. |
| 5. „Papier urzędowy” | Tło ciepły papier `#F4F3EF` zamiast szaroniebieskiego, bez dekoracyjnych gradientów. Token `--shadow` to teraz cienka linia (listy, sekcje), więc znika „morze kart z cieniem”. „Wymaga Twojej uwagi” i „Twoje sprawy” to jedna lista z liniami zamiast osobnych kart. Ikony w listach bez zabarwionych kwadratów. Karty zostały dla obiektów: dokumenty, koperty (pisma), arkusze. |
| 6. Kroje | Atkinson Hyperlegible Next jedynym krojem interfejsu (nagłówki też); IBM Plex Sans usunięty z ładowania. Poltawski Nowy tylko w nazwie Spinki (nagłówek, logowanie, wybór osoby) i nagłówku rozmowy. Numeracja i nagłówki części w „Więcej” przeszły na Atkinson. |
| 7. Czerwień | Tylko przycisk główny, znak marki (pieczęć ze spinką, czerwony akcent rozety i osi „następny krok”) i aktywna zakładka Spinki. Grafitowe: pasek prototypu, łącza (podkreślone), odznaka powiadomień, licznik „Wymaga uwagi”, aktywna zakładka, wskaźniki postępu, „Nowa” na kopertach, przyciski „Przeczytaj” i „Zobacz, co zrobić”. Zakładka Spinki nieaktywna ma tylko obrys. |
| 8. Bez publikacji | Praca tylko na `badania-ux`. |

## 2. Co usunięto

- Animacja otwierająca z godłem (≈ 3,5 s przed pierwszym ekranem) i jej pozycja w przewodniku.
- Godło (5 miejsc w kodzie, sprite, plik źródłowy), napis „mObywatel” w nagłówkach.
- Stara scena wejścia (koperta z pieczęcią) i jej style (44 reguły).
- Pełnoekranowe logowanie i przejście ze skalowaniem panelu do ramki telefonu.
- Rysowanie rozety na logowaniu (rozeta jest nieruchoma).
- Podnoszenie nieklikalnych kart przy najechaniu.
- Drugi wskaźnik postępu w kreatorze (numerowane kółka) i łamiące się etykiety kroków.
- Pigułki: „Bezpłatnie” przy każdej usłudze (zostaje tylko „Płatne”), „Termin z danych sprawy” przy każdym terminie
  w Kalendarzu (zostają tylko wyjątki: ważność, przypomnienie, szacunek, załatwione), „Prowadzi do rozpoczętej sprawy”
  (zwykły tekst).
- Zdanie pod „Wymaga Twojej uwagi” (to samo mówi „Dlaczego tutaj?”).
- Wersaliki (zostały tylko na wzorach dokumentów, które naśladują druk karty) i przerywane ramki (wszystkie).
- Ikony przy nagłówkach grup w Usługach.

## 3. Zmiany na ekranach

| Ekran | Zmiana |
|---|---|
| Logowanie | W telefonie: grafitowy pas ze znakiem, nazwą i nagłówkiem, pod nim formularz na papierze. Dane konta demonstracyjnego w jednej linii z „Wpisz za mnie”, „Jak wygląda prawdziwe logowanie?” jako zwykłe rozwinięcie, pola bez ikon. |
| Start | Jedna lista spraw z liniami, numer tylko pierwszej sprawy wypełniony, licznik bez czerwonego kółka, sprawy w toku jako lista z łączem zamiast przycisku na całą szerokość, grafitowe paski postępu, dokumenty w liście z liniami. |
| Usługi | Bez ikon w nagłówkach grup i bez kwadratów pod ikonami; pigułka tylko „Płatne”. |
| Kreator | „Krok 1 z 6: O sprawie” i pasek z sześciu odcinków (grafit); nazwy kroków dla czytnika ekranu w liście z `aria-current`. |
| Kalendarz | Filtry zawijają się zamiast uciekać za krawędź; mniej pigułek na liście. |
| Więcej | Spis części jako płaskie przyciski, nagłówki części w Atkinson z cienką linią, „Co robi / Czego nie robi” bez kolorowych krawędzi, tekst „O prototypie” bez nazwy cudzej aplikacji. |
| Sprawy | Koperty z pieczęcią ze spinką, grafitowe „Nowa”, neutralne przyciski akcji. |
| Wybór osoby | Znak i nazwa Spinki w nagłówku, bez przerywanej pigułki. |
| Spinka | Bez zmian w logice; zakładka Spinki czerwona tylko, gdy aktywna. |

## 4. System wizualny: pomiar przed i po

| Miara (style.css + spinka2.css) | Przed (`3112024b`) | Po (`fb14cae4`) |
|---|---|---|
| Wiersze stylów | 1739 | 1677 |
| Promienie | 25 różnych wartości wpisanych wprost | 138 użyć tokenów `--r-xs/s/m/l` (4/8/12/20 px) + koła; 24 użycia wartości wprost zostały w elementach o stałej geometrii (przełącznik, zakładki, ramka telefonu, kropki, arkusz) |
| Rozmiary pisma (rem) | ok. 20 | 12 |
| Kroje | 3 | 2 (Poltawski tylko w marce i nagłówku rozmowy) |
| `var(--accent-text)` (czerwony tekst) | 31 | 4 |
| `var(--accent)` | 43 | 29 |
| Wersaliki | 32 | 3 (wzory dokumentów) |
| Przerywane ramki | 11 | 0 |
| Rozmiar `dist/index.html` | 794,6 kB | 686,6 kB |

Bez zmian: 64 kolory wpisane wprost (w większości paleta wysokiego kontrastu, kolory kart dokumentów i kopert) i ok. 97
deklaracji `box-shadow` (w tym pierścienie fokusu i obrysy). Token `--shadow-obj` jest zdefiniowany, ale dokumenty,
koperty i arkusze mają jeszcze własne cienie: do ujednolicenia w kolejnym kroku.

## 5. Ruch

- **Zostało:** wskaźnik zakładki na sprężynie, ikona zakładki, stany wciśnięcia, drgnięcie pola z błędem, ptaszek
  sukcesu, przełącznik „Karty / Lista”, kierunek wiadomości w rozmowie, „pisze…”, mikrofon, kaskada Startu raz po wejściu.
- **Zmienione:** przejście po zalogowaniu (przenikanie w telefonie, przewodnik przenika do scenariuszy); wejście
  logowania bez rysowania rozety.
- **Usunięte:** animacja otwierająca z godłem, skalowanie panelu, podnoszenie nieklikalnych kart.
- **Nie ruszane (świadomie):** karuzela dokumentów i przejścia między sekcjami. Ujednolicenie ich mechanizmów to osobna
  praca z ryzykiem regresji; w tej rundzie priorytetem był wygląd.

## 6. Kontrola jakości

| Zestaw | Wynik |
|---|---|
| `testy/runda-ruch/logowanie-ruch-test.js` | **34/34** (zmienione pod nową scenę: logowanie w telefonie, przewodnik z opisem na komputerze, nowe sprawdzenie tożsamości: brak godła, ekranu startowego i „mObywatel” w nagłówku na 6 ekranach) |
| `testy/spinka-2/procesy-test.js` | **62/62** |
| `testy/runda-27/regresja.js` | **40/40** |
| `testy/runda-29/asystent-workers-test.js` (atrapa) | **12/12** (po ponownym uruchomieniu atrapy; poprzedni przebieg zostawia w serwerze stan „wyczerpana pula”) |
| strona: `test-strony.js`, `otwarcie-test.js`, `sciezki-test.js`, `stopka-test.js` | **83/83, 28/28, 12/12, 14/14** |
| `testy/runda-29/godlo-test.js` | **usunięty** (testował animację godła, której już nie ma) |
| `runda-27/znak-test.js`, `runda-28/*` | nie uruchomione (jak w poprzednich rundach; test znaku rundy 28 pada też na buildzie sprzed rund badań) |

**Dostępność i kontrast.** axe (WCAG 2.0/2.1 A i AA) bez naruszeń na 14 ekranach aplikacji, w formularzu z błędami,
na ekranie logowania (390 px) i na całej stronie z przewodnikiem (1440 px). Podczas regresji axe dwa razy zgłosił
kontrast komunikatu (toast) mierzonego w trakcie przenikania (w spoczynku tekst `#F4F3EF` na `#131A2A`, ok. 15:1);
test czeka teraz, aż komunikat zniknie. Na zrzucie w wysokim kontraście liczba na odznace powiadomień była
niewidoczna (biały na białym) i została poprawiona.

**Ekrany.** Świeże zrzuty wszystkich głównych ekranów: 390 px (cała wysokość), 320×640, 1440×900 (logowanie i
aplikacja), wysoki kontrast, ograniczony ruch (zrzuty i test). Bez przewijania w bok przy 320 px.

**Porównania przed / po:** `research/zrzuty/final/`
(`porownanie-start.png`, `-dokumenty`, `-uslugi`, `-kreator`, `-wiecej`, `-sprawy`, `-kalendarz`, `-spinka`,
`-wybor-osoby`, `-logowanie-telefon`, `-logowanie-komputer`, `-aplikacja-komputer`, oraz `po-320px.png`,
`po-wysoki-kontrast.png`, `po-komputer-po-zalogowaniu.png`).

## 7. Ograniczenia i to, czego nie zrobiono

1. **Film na stronie projektu** nadal pokazuje dawną aplikację z godłem (zgodnie z decyzją, że animacja zostaje tylko w
   filmie). Strona prowadzi więc z filmu z godłem do aplikacji bez godła; spójność wymagałaby nowego nagrania.
2. **Kolory wpisane wprost** (64) i własne cienie obiektów nie są jeszcze sprowadzone do tokenów.
3. **Karuzela dokumentów i przejścia między sekcjami** bez zmian (patrz „Ruch”).
4. **Brak ciemnego motywu** i brak sesji z czytnikiem ekranu.
5. **Status bezpieczeństwa** („1 sprawa do sprawdzenia”) zostawiłem z bursztynowym tłem: to ostrzeżenie, nie ozdoba.
6. Stare dokumenty (`PRZENIESIENIE.md`, opisy wcześniejszych rund w `aplikacja/README.md`) opisują godło historycznie;
   sekcja o ekranie startowym jest oznaczona jako historyczna.
