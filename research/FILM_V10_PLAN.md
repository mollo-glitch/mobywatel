# Spinka V10: audyt V9, storyboard i plan produkcji

Data: 27 listopada 2026. Stan: **do akceptacji**, nic nie zostało zrenderowane ani zmontowane. Aplikacja bez zmian
(build `eb3ee7eb`, commit `1c337b2`, lokalnie na `badania-ux`). Pliki pomocnicze: `research/film-v10/`.

## 0. Najkrótsze podsumowanie

- **V9 opowiada dobrą historię na nieaktualnej aplikacji.** Obraz to wersja sprzed rundy porządkowej: czerwony pasek
  prototypu, koperty z żółtym polem, zakładki „Asystent / Sprawy / Profil”. Żaden ruch z ostatnich rund nie jest pokazany.
  Telefon stoi statycznie, kadry zmieniają się przenikaniem, a ostatnie 8,6 s to cisza i plansze.
- **V10 (34,5 s)**: ta sama filozofia i hasła, jeden użytkownik (Tomasz), dwie sprawy z jego Startu: kończące się OC
  (od powiadomienia do decyzji i przypomnienia) i zgłoszenie narodzin (kreator krok po kroku). Każdy ruch interfejsu
  w filmie to nagranie prawdziwej aplikacji w czasie rzeczywistym; ruch w montażu ma tylko „kamera” i typografia.
- **Trzy ustalenia z aplikacji zmieniają plan** (sekcja 3): wskaźnik „Spinka pisze” pojawia się tylko przy pytaniu
  zadanym własnymi słowami; pasek planu w rozmowie nie ma animacji; ostatni krok kreatora ma błąd układu przy walidacji
  pola wyboru (istniał już w zatwierdzonym buildzie `2b41711c`) i nie może trafić do filmu.

**Do decyzji przed produkcją** (sekcja 8): muzyka i jej licencja, napis o autorze, czy poprawiamy błąd w kreatorze przed
nagraniem, formaty pionowy i kwadratowy.

## 1. Co obejrzałem i sprawdziłem

- **V9 w całości**: 41,6 s, 1920×1080, 30 kl./s, H.264 + AAC. Klatki co 0,5 s (`film-v10/v9-klatki-*.jpg`), kadry
  w pełnej rozdzielczości, napisy `.pl.vtt`, tekst `.tekst.txt`, przebieg głośności co 0,5 s.
- **Aplikacja na żywo** (build `eb3ee7eb`, logowanie formularzem kontem demonstracyjnym, 390×844, DPR 2): cała ścieżka
  OC i kreator narodzin, z pomiarem czasu wskaźnika pisania i animacji (`film-v10/aplikacja-kadry-referencyjne.jpg`,
  skrypty w `film-v10/narzedzia/`).
- **Raporty i dowody**: `MOTION_DESIGN_IMPLEMENTATION.md`, `MOTION_QA_REPORT.md` (z sekcją 8), `nagrania-ruch-qa/`,
  tokeny ruchu w `aplikacja/src/ds.js` i `spinka2.css`.
- **Strona projektu**: spis scen z czasami (`strona/src/index.html`, `data-t`), testy zależne od filmu, skrypt
  przygotowania wersji webowej.

## 2. Audyt V9

### Przebieg

| Czas | Co widać | Ocena |
|---|---|---|
| 0:00–0:04 | „TERMIN.” (czerwień), „PISMO.” (granat), „I CO TERAZ?”, ciężki grotesk wersalikami, ikonka znaku przy słowach, jasne szaroniebieskie tło | **Zachować ideę.** Mocne otwarcie, czytelny rytm. Ikonka przy każdym słowie rozprasza; tło szaroniebieskie nie pasuje do obecnego papieru aplikacji. |
| 0:04–0:09 | „Zacznij od pytania.”, „Jasny następny krok.” na pustym tle ze znakiem | **Skrócić i przenieść na prawdziwe działanie.** Hasła bez obrazu trwają 5 s; „zacznij od pytania” powinno pokazywać, jak się pyta. |
| 0:09–0:15 | Telefon wjeżdża z dołu, Start ze starą kopertą OC, „Termin widać od razu.” | **Zastąpić.** Stary interfejs. Kadr statyczny przez ~3 s. |
| 0:15–0:19 | Okno koperty: czego dotyczy, do kiedy, następny krok; „Prostym językiem. Wiesz, co dalej.” | **Zachować treść, zmienić ekran.** Dziś ta sama informacja jest w arkuszu sprawy i w „Dlaczego tutaj?”. |
| 0:19–0:24 | Rozmowa ze Spinką (stary układ), przewijanie, „Zapytaj Spinkę.” | **Zastąpić.** Przewijanie długiego tekstu nie mówi nic o działaniu; brak pytania użytkownika. |
| 0:24–0:29 | Trzy możliwości, dotknięcie „Zostaję”, „Decyzja jest Twoja.” | **Zachować moment, nagrać na nowo.** Najlepsza scena V9: wybór ma skutki. |
| 0:29–0:33 | Potwierdzenie przypomnienia, „Przypomnienie ustawione.”, „Do ubezpieczyciela nic nie wysłano.” | **Zachować przekaz, skrócić** do jednej planszy. |
| 0:33–0:37 | Muzyka urywa się; „Każda sprawa ma następny krok.”, „Spinka — spina sprawy, nie Ciebie.” | **Zachować hasło, zmienić dźwięk.** Hasło marki pada w ciszy po urwanej muzyce: brak rozwiązania. |
| 0:37–0:41,6 | Plansza z autorem i zastrzeżeniem, 4,6 s ciszy | **Skrócić** do ~2,5 s w jednej planszy z hasłem. |

### Co zachować, usunąć, skrócić, zastąpić

- **Zachować:** hasła marki („Termin. Pismo. I co teraz?”, „Zacznij od pytania.”, „Jasny następny krok.”, „Wiesz, co
  dalej.”, „Decyzja jest Twoja.”, „Każda sprawa ma następny krok.”), historię OC Tomasza, scenę wyboru ze skutkami,
  komunikat „nic nie wysłano”, jasne tło, granat i czerwień, typografię otwarcia (ten sam krój co plansza na stronie:
  Archivo 900), napisy bez lektora.
- **Usunąć:** ikonkę znaku przy słowach otwarcia, wjazd telefonu z dołu z ramką urządzenia, przenikanie jako jedyne
  przejście, przewijanie długiego tekstu, ciszę po urwanej muzyce.
- **Skrócić:** plansze bez obrazu (z 9 s do ~2,5 s), planszę końcową (z 8,6 s do 3 s).
- **Zastąpić:** wszystkie ujęcia aplikacji (nieaktualny interfejs) nowymi nagraniami; statyczne kadry: działaniem
  (dotknięcie, pytanie, wybór, krok kreatora).
- **Sceny, które nie pokazują potencjału obecnej aplikacji:** całe 0:09–0:24. Nie widać listy „Wymaga Twojej uwagi”
  z kolejnością i „Dlaczego tutaj?”, pytania własnymi słowami, odpowiedzi ze źródłem („Z danych aplikacji”),
  kreatora z kierunkiem kroków i paskiem postępu, czytelnej walidacji ani powiadomień.

## 3. Ustalenia z aplikacji, które zmieniają plan

| Ustalenie | Dowód | Skutek dla filmu |
|---|---|---|
| **„Spinka pisze” tylko przy pytaniu własnymi słowami.** W scenariuszach (np. „Sprawdź, co zrobić”, podpowiedź „Kończy mi się OC…”) odpowiedź jest gotowa od razu, a wskaźnik pojawia się dopiero po 300 ms czekania, więc go nie widać. Pytanie wpisane w rozmowie albo w polu „Co chcesz załatwić?” daje falę kropek przez ok. 0,6–0,7 s i stan „Analizuje”. | pomiar co 80 ms; `assistant.js` (`whileWaiting`), `spinka-demo.js` (`demoAnswer`) | Tomasz **wpisuje pytanie** („Kończy mi się OC, co teraz?”). To jednocześnie pokazuje „Zacznij od pytania”. Odpowiedź prowadzi przyciskiem „Zobacz możliwości (scenariusz)” do tych samych trzech możliwości. |
| **Pasek planu w rozmowie („Krok 1 z 3”) nie ma animacji.** | brak przejść CSS na `.seg-bar` | Animowany pasek postępu pokazujemy **tylko w kreatorze**. |
| **Ostatni krok kreatora („Podsumowanie”) ma błąd układu.** Po „Potwierdź” bez zaznaczenia pola etykieta i komunikat mają 72 px szerokości, tekst rozpada się po słowie, nachodzi na siebie i chowa pod paskiem; pole wygląda na zaznaczone. Był już w `2b41711c`. | `film-v10/blad-kreator-podsumowanie-390.jpg` | Kreator w filmie kończy się na kroku 4 („Koszty”). **Proponuję poprawić błąd w osobnej rundzie** (nie w tej: zakaz zmian aplikacji). |
| Płatność i nagłówek | poprawione i zweryfikowane w `1c337b2` (testy 22/22, nagrania przed/po) | Płatność nie jest częścią historii, więc jej nie pokazujemy. Zmiana nagłówka pojawia się naturalnie przy wejściu do kreatora, bez eksponowania. |
| Trzy niewdrożone elementy | rozwijane kategorie w Usługach, animowane usuwanie sprawy ze Startu, animowane zamykanie panelu powiadomień | **Nie pojawiają się.** Panel powiadomień zamykamy cięciem, nie ruchem; sprawy ze Startu nie „znikają”. |
| Uczciwe oznaczenia w interfejsie | pasek „Prototyp · dane fikcyjne · nic nie jest wysyłane”, „Model AI niepodłączony”, „Tryb demonstracyjny bez modelu AI” | Zostają widoczne w kadrach; nie maskujemy ich ani nie przycinamy celowo. |

## 4. Kierunek V10

**Idea:** „papier na biurku”, ten sam charakter co ruch w aplikacji. Ekran aplikacji to kartka na jasnym biurku
(papier `#F6F3EC`, delikatna winieta), bez ramki telefonu. Kamera porusza się jak oko nad biurkiem: krótkie najazdy,
przesunięcia i odjazdy, bez obrotów w 3D. Typografia leży na tym samym biurku, na osobnej warstwie (2,5D: tekst
przesuwa się o 60% ruchu ekranu).

| Element | Decyzja |
|---|---|
| Ekran | Prawdziwe nagranie 390×844 CSS przy DPR 3; w kadrze 16:9 ok. 440×952 px, zaokrąglenie 34 px, cień jak w aplikacji (linia + miękki cień), **bez ramki urządzenia**. |
| Typografia | Hasła: Archivo 900 (jak otwarcie V9 i plansza strony), granat i czerwień. Podpisy i zastrzeżenia: Atkinson Hyperlegible Next. Znak i nazwa „Spinka”: Poltawski Nowy, jak w aplikacji. |
| Kolor | Papier, granat `#14213D` (struktura, tekst), czerwień `#C8102E` (drugi wiersz hasła, akcent). Bez poświaty, gradientów kolorowych i efektu glitch. |
| Ruch montażowy | Te same tokeny co aplikacja: wejście 240 ms `cubic-bezier(.2,.8,.2,1)`, wyjście 180 ms `cubic-bezier(.4,0,1,1)`, przestawienia 320 ms, jazda 480 ms na sprężynie bez odbicia. Przesunięcia 8–24 px dla elementów, najazdy kamery najwyżej do skali 1,35. |
| Ruch interfejsu | **Tylko nagranie w czasie rzeczywistym.** Bez spowolnień, przyspieszeń ani dorysowanych animacji UI. Wolno ciąć martwe chwile (czekanie, przewijanie). |
| Przejścia między scenami | Cięcia na uderzeniach muzyki; przejścia przez kierunek (ekran zjeżdża w stronę, w którą pójdzie następny) i przez dopasowanie (ten sam element w dwóch ujęciach). Bez przenikań całego kadru, poza finałem. |
| Dotknięcia | Nakładka montażowa: granatowy punkt 44 px, wciśnięcie 120 ms (token „press”), z zapisanych współrzędnych dotknięć. Oznaczona w planie jako grafika, nie element aplikacji. |

## 5. Storyboard V10 (34,5 s, siatka 120 BPM: uderzenie co 0,5 s, takt co 2 s)

Kadry poglądowe w skali 16:9 z prawdziwymi ekranami: `research/film-v10/kadr-01.jpg` … `kadr-10.jpg`, zestawienie
`storyboard-v10.jpg`. Napisy (VTT) powtarzają tekst z ekranu i opisują dźwięk, jak w V9.

| # | Czas | Tekst na ekranie | Ekran aplikacji | Działanie użytkownika | Animacja interfejsu (prawdziwa) | Przejście dalej | Dźwięk i synchronizacja |
|---|---|---|---|---|---|---|---|
| S1 | 0:00,0–0:02,5 | „TERMIN.” (czerwień) → „PISMO.” (granat) | — (grafika) | — | — | Słowa zsuwają się w lewo, z prawej wjeżdża ekran | Wejście muzyki na 0,0; słowa na 0,0 i 1,0. Za słowami dwa wycinki prawdziwych powiadomień („Kończy się OC: Toyota Yaris”, „Wezwanie do złożenia wyjaśnień”) jako kartki (240 ms, 16 px). To grafika z nieruchomego zrzutu, nie zachowanie aplikacji. |
| S2 | 0:02,5–0:04,5 | „I co teraz?” (granat) | Start, potem panel powiadomień | dotknięcie dzwonka (3,0) | Panel odsłania się od góry, wiersze kaskadą (240 ms, odstęp 30 ms) | Cięcie na Start (panel zamyka się poza kadrem, bez animacji zamykania) | „I co teraz?” na 2,5; dotknięcie na 3,0 (miękkie stuknięcie); wiersze bez osobnych dźwięków. |
| S3 | 0:04,5–0:08,0 | „Termin widać od razu.” | Start: „Wymaga Twojej uwagi”, sprawa nr 1 (czerwony numer) | dotknięcie „Dlaczego tutaj?” (5,5) | Rozwinięcie wysokością (240 ms), lista zjeżdża w dół | Ekran przesuwa się w lewo i wychodzi (kierunek „dalej”) | Kamera: najazd 1,0 → 1,25 na sprawę nr 1 (4,5–7,0, krzywa wejścia). Hasło na 6,0. |
| S4 | 0:08,0–0:11,5 | „Zacznij od pytania.” | zakładka Spinka → rozmowa | dotknięcie „Spinka” w pasku; dotknięcie pola; wpisanie „Kończy mi się OC, co teraz?”; wysłanie | Zmiana zakładki (16 px z kierunku, wskaźnik na sprężynie 480 ms); dymek użytkownika z prawej; **fala kropek „pisze” ok. 0,7 s** (stan „Analizuje”) | Dopasowanie: kropki → pierwszy dymek odpowiedzi (cięcie w tej samej pozycji) | Hasło na 8,0; pisanie z naturalnym tempem (~16 znaków/s, nagranie przycięte do 1,5 s); ciche stuknięcia klawiatury −28 dB. Wysłanie na 10,5. |
| S5 | 0:11,5–0:15,0 | „Jasny następny krok.” | Odpowiedź: „Kończy się OC: Toyota Yaris”, „Uwaga…”, „Z danych aplikacji (fikcyjnych): Polisa kończy się środa, 4 listopada (za 9 dni)…” | — | Dymki wjeżdżają od dołu po kolei (220 ms) | Ekran zostaje; najazd na makro „Z danych aplikacji” | Makro (12,5–14,5): linia źródła i termin, skala 1,8 z nagrania DPR 3. Hasło na 12,0. |
| S6 | 0:15,0–0:18,5 | „Wiesz, co dalej.” | „Co chcesz zrobić?”: trzy możliwości z plakietkami skutków | dotknięcie „Zobacz możliwości (scenariusz)” (15,5) | Wejście karty możliwości (220 ms); stan „Czeka na Twoją decyzję” | Ekran zostaje | Hasło na 16,0; muzyka dokłada drugą warstwę (puls). |
| S7 | 0:18,5–0:22,5 | „Decyzja jest Twoja.” + mniejszy wiersz „Przypomnienie na 2 listopada. Do ubezpieczyciela nic nie wysłano.” | Wybór „Zostaję w obecnym towarzystwie”, odpowiedź, „Tak, przypomnij 2 listopada”, potwierdzenie ze znacznikiem | dwa dotknięcia (19,0 i 20,5) | Dymek użytkownika z prawej, odpowiedź od dołu, potwierdzenie z ikoną | Ekran zjeżdża w lewo (koniec sprawy OC), z prawej wjeżdża Start | „Decyzja jest Twoja.” na 19,0; **„zatrzask”** (krótki metaliczny klik spinacza) na potwierdzeniu 21,0. |
| S8 | 0:22,5–0:28,5 | „Następna sprawa.” → „Krok po kroku.” | Start → „Zgłoś” (narodziny) → kreator kroki 1–4 | „Zgłoś” (23,0); „Dalej” (24,0, 24,8); „Dalej” bez imienia (25,6); wpisanie „Zofia”; „Dalej” (27,4) | Nagłówek zmienia się na „Wróć”; krok dalej wjeżdża z prawej (24 px, 240 ms), odcinek paska dopełnia się na sprężynie (480 ms); **błąd: podsumowanie wsuwa się, pole drga raz, komunikat nad paskiem „Wstecz / Dalej”** | Kamera odjeżdża (1,1 → 0,92), ekran wraca na środek | Każde „Dalej” na uderzeniu; makro paska postępu (24,0–25,0); błąd: miękki niski dźwięk (bez brzęczyka) na 25,6. Muzyka: przerzedzenie na „Następna sprawa”, powrót pulsu na „Krok po kroku”. |
| S9 | 0:28,5–0:31,5 | „Każda sprawa ma następny krok.” | Start (bez zmian stanu, tylko odjazd kamery) | — | — | Przenikanie do planszy końcowej (jedyne przenikanie w filmie) | Muzyka rozwiązuje się na „krok.” (30,5), bez urwania. |
| S10 | 0:31,5–0:34,5 | Znak Spinki, „Spinka”, „spina sprawy, nie Ciebie.” Niżej: „Koncepcja i projekt aplikacji: Igor M. · Nieoficjalny prototyp konkursowy · dane fikcyjne · bez zgody nic nie jest wysyłane” | — | — | Znak „zatrzaskuje się” jak potwierdzenie w aplikacji (ściśnięcie 0,985 → 1, obrys gaśnie 480 ms) | Koniec | „Zatrzask” na 31,5 (ten sam dźwięk co w S7: klamra dźwiękowa); wybrzmienie muzyki do 34,5. |

**Funkcje z listy i gdzie są pokazane:**
1. Kreator (kierunek kroków, pasek postępu): S8.
2. Walidacja nad paskiem: S8.
3. „Dlaczego tutaj?”: S3.
4. „Spinka pisze” i pojawianie się komunikatów: S4–S7.
5. Powiadomienia: S2.
6. Przejścia między widokami i nagłówek: S4 (zakładka), S8 (wejście do kreatora), bez eksponowania.

## 6. Plan pozyskania materiałów

### A. Nagrania z aplikacji (prawdziwe zachowanie, bez ingerencji)

Wszystkie z buildu, który zatwierdzimy (dziś `eb3ee7eb`), w świeżym stanie demonstracji, logowanie kontem
demonstracyjnym, data demonstracji „poniedziałek, 26 października”, 390×844 CSS, DPR 3, bez ograniczonego ruchu.
Każde ujęcie nagrane trzy razy (różne tempo dotknięć), z zapisem współrzędnych i czasów dotknięć do nakładki.

| ID | Ujęcie | Stan startowy | Działania | Długość surowa |
|---|---|---|---|---|
| N1 | Start → powiadomienia | Start po zalogowaniu | dotknięcie dzwonka | 3 s |
| N2 | „Dlaczego tutaj?” | Start, przewinięcie 0 | dotknięcie „Dlaczego tutaj?” przy OC | 3 s |
| N3 | Pytanie do Spinki | Start | „Spinka” w pasku, pole, wpisanie pytania, wysłanie, odpowiedź | 6 s |
| N4 | Możliwości i decyzja | koniec N3 (ciągłe nagranie z N3) | „Zobacz możliwości”, „Zostaję…”, „Tak, przypomnij 2 listopada” | 8 s |
| N5 | Kreator | Start (nowa sesja) | „Zgłoś”, „Dalej” ×2, „Dalej” bez imienia, wpisanie „Zofia”, „Dalej” | 10 s |
| N6 | Start czysty | Start po zalogowaniu | brak (tło do S9) | 4 s |
| N7 | Kadry statyczne | jak N1 | zrzut panelu powiadomień w DPR 3 (wycinki do S1) | — |

### B. Elementy montażowe (wolno animować)

Typografia haseł, ruch kamery (najazd, odjazd, przesunięcie), wycinki z nieruchomych zrzutów w S1 jako grafika,
nakładka dotknięć, plansza końcowa i „zatrzask” znaku (odtworzenie ruchu z aplikacji: skala i obrys, te same czasy),
napisy.

### C. Zbliżenia i makro (z nagrań DPR 3, bez skalowania w górę ponad źródło)

- S3: sprawa nr 1 z rozwiniętym „Dlaczego tutaj?” (skala 1,25).
- S4: kropki „pisze” (skala 2).
- S5: linia „Z danych aplikacji (fikcyjnych)” z terminem (skala 1,8).
- S6: plakietki „Nic nie zostanie wysłane” i „Przed wysłaniem zobaczysz podsumowanie” (skala 1,6).
- S8: pasek postępu w trakcie dopełniania (skala 2) i komunikat błędu nad przyciskami (skala 1,5).

### D. Czego nie wolno odtwarzać sztucznie

- Kropek „pisze” w scenariuszu bez pytania, przyspieszania lub spowalniania animacji interfejsu, dorysowanych
  przejść ekranów.
- Rozwijanych kategorii w Usługach, znikania sprawy ze Startu, animowanego zamykania panelu powiadomień.
- Płatności z innym wynikiem niż symulacja.
- Kroku „Podsumowanie” z błędem układu.
- Danych innych niż fikcyjne dane demonstracji.
- Ukrywania oznaczeń prototypu i „Model AI niepodłączony”.

## 7. Plan produkcji

### Nagrywanie (decyzja techniczna)

| Sposób | Jakość ruchu | Ryzyko | Ocena |
|---|---|---|---|
| Nagrywanie wideo Playwright | 25 kl./s, kompresja VP8, gubi klatki pod obciążeniem (widać w nagraniach QA) | — | **Odrzucony** do filmu (zostaje do QA). |
| Zrzut ekranu CDP (`Page.startScreencast`), czas rzeczywisty, PNG z czasem każdej klatki, złożenie do stałych 60 kl./s | dobra, czasem zgubiona klatka | niski | **Zapas.** |
| Klatka po klatce w czasie wirtualnym (Chromium bez okna: `Emulation.setVirtualTimePolicy` z budżetem 16,67 ms i zrzut po każdym kroku; zegary, `requestAnimationFrame`, Web Animations i przejścia CSS idą razem z czasem wirtualnym) | idealna, 60 kl./s, DPR 3 | trzeba sprawdzić View Transitions i płynne przewijanie | **Zalecany, po próbie.** |

Najpierw **próba na dwóch ujęciach** (N3 z kropkami i N5 z kreatorem): porównanie czasu animacji w nagraniu z pomiarem
w przeglądarce (tolerancja ±1 klatka). Dopiero po próbie nagrywamy resztę.

### Montaż i motion graphics

- Montaż w 60 kl./s na siatce 120 BPM, osobne warstwy: papier (tło), ekran, typografia, nakładka dotknięć, napisy.
- Narzędzie: dowolny program do montażu z kluczowaniem klatek. Poprzedni film powstał poza repozytorium (projekt
  animatiku); proponuję ten sam warsztat albo skryptowy skład (HTML + przechwycenie klatek), który da się powtórzyć
  przy zmianie aplikacji.
- Krzywe i czasy z tokenów aplikacji (sekcja 4), żeby ruch kamery i ruch interfejsu miały ten sam charakter.
- Typografia: hasło wchodzi słowami (240 ms, 16 px w górę), wychodzi szybciej (180 ms); drugi wiersz w czerwieni
  zawsze o jedno uderzenie po pierwszym.

### Dźwięk

- **Muzyka:** 120 BPM, minimalna (pianino lub pluck, miękki puls), budowanie S4–S7, przerzedzenie na „Następna
  sprawa”, rozwiązanie na „krok.” (30,5), wybrzmienie do końca. **Licencja do potwierdzenia**: w repozytorium nie ma
  informacji o źródle muzyki V9.
- **Dźwięki interfejsu** (cicho, pod muzyką):
  - stuknięcie przy dotknięciu (−24 dB);
  - klawiatura przy pisaniu (−28 dB);
  - miękki niski dźwięk przy błędzie (−22 dB, bez brzęczyka);
  - „zatrzask” spinacza przy potwierdzeniu (S7) i znaku (S10) jako klamra dźwiękowa.
- **Głośność:** −14 LUFS zintegrowane, szczyt −1 dBTP. Bez lektora, napisy od początku (jak V9).

### Rytm i finał

Hasła na mocnych uderzeniach (0,0 / 1,0 / 2,5 / 6,0 / 8,0 / 12,0 / 16,0 / 19,0 / 23,0 / 24,5 / 29,0), działania
w interfejsie na uderzeniach słabych, żeby hasło i ruch nie konkurowały. Finał: jedno przenikanie (S9 → S10), znak
z „zatrzaskiem”, cisza tylko w ostatnich 0,5 s.

### Formaty eksportu

| Plik | Format | Uwagi |
|---|---|---|
| Master | 1920×1080, 60 kl./s, ProRes 422 HQ (albo DNxHR HQ), dźwięk 48 kHz PCM | poza repozytorium, jak dotąd |
| Web | `spinka-film-v10.mp4`: H.264 High, 1080p, 30 kl./s (jak V9), CRF ~22, AAC 128 kb/s, `faststart`; cel do 6 MB | `strona/film-web/` |
| Plakat | `spinka-film-v10-plakat.jpg`, kadr S9 („Każda sprawa ma następny krok.” z Startem) | |
| Napisy | `spinka-film-v10.pl.vtt` (tekst z ekranu i opis dźwięku) | |
| Tekst | `spinka-film-v10.tekst.txt` (plansza po planszy z opisem obrazu) | |
| Pionowy | 1080×1920, 30 kl./s: ekran na środku, hasła nad nim; osobny układ, nie przycięcie 16:9 | do decyzji |
| Kwadrat | 1080×1080 | do decyzji |

### Wpięcie w stronę (osobny krok po akceptacji filmu)

- `strona/build.mjs --wersja-filmu v10` (domyślna wersja).
- Spis scen z nowymi czasami (`strona/src/index.html`, `data-t`) i podpis długości („0:34”).
- `strona/przygotuj-film.sh`: ma na stałe nazwy plików v8; trzeba dodać parametr wersji.
- Testy:
  - `test-strony.js` oczekuje filmu v9;
  - `otwarcie-test.js` ma na stałe sceny 19,3 i 24,2;
  - suma kontrolna aplikacji bez zmian.

### Kontrola jakości filmu

- Każde ujęcie z interfejsem porównane z nagraniem kontrolnym aplikacji, tolerancja czasu ±1 klatka.
- Napisy zgodne z tekstem i czytelne przy 320 px.
- Brak błysków.
- Głośność zmierzona.
- Plakat i pierwsza klatka czytelne bez dźwięku.

### Kolejność prac i punkty akceptacji

1. Akceptacja tego planu (storyboard, muzyka, decyzje z sekcji 8).
2. Próba nagrania (N3, N5) i animatik z kadrów poglądowych na siatce czasu (bez dźwięku).
3. Nagrania właściwe i pierwszy montaż z muzyką tymczasową: **akceptacja**.
4. Muzyka docelowa, dźwięki, typografia ostateczna, napisy: **akceptacja**.
5. Eksporty, wpięcie w stronę, testy strony; bez publikacji do osobnej decyzji.

## 8. Decyzje do podjęcia

1. **Muzyka:** nowa ścieżka czy muzyka V9? Do każdej potrzebne potwierdzenie licencji.
2. **Błąd kroku „Podsumowanie” w kreatorze:** poprawić przed nagraniami (wtedy można pokazać zakończenie zgłoszenia)
   czy zostawić film na kroku 4?
3. **Napis z autorem** („Koncepcja i projekt aplikacji: Igor M.”): zostaje jak w V9?
4. **Wersje pionowa i kwadratowa:** potrzebne teraz czy później?
5. **Nakładka dotknięć** (granatowy punkt): tak czy nie? Bez niej działania trzeba czytać z samego interfejsu.

## 9. Pliki

`research/FILM_V10_PLAN.md` (ten plan) i `research/film-v10/`:

| Plik | Zawartość |
|---|---|
| `kadr-01.jpg` … `kadr-10.jpg`, `storyboard-v10.jpg` | kadry poglądowe 16:9 z prawdziwymi ekranami |
| `v9-klatki-*.jpg` | cały V9 co 0,5 s |
| `aplikacja-kadry-referencyjne.jpg` | ścieżka OC i kreator w obecnym buildzie |
| `blad-kreator-podsumowanie-390.jpg` | błąd kroku „Podsumowanie” |
| `narzedzia/` | skrypty przejścia ścieżki i pomiaru wskaźnika „pisze” |

Bez commita i bez zmian w aplikacji.
