# Tożsamość wizualna, runda 2: nowoczesny polski design obywatelski

Data: 26 listopada 2026. Gałąź `badania-ux`. Punkt wyjścia: build `fb14cae4` po rundzie porządkowej.

## 1. Przegląd (faza 1)

**Co jest generyczne.** Po rundzie porządkowej interfejs jest czysty, ale bezpaństwowy: ciepły papier, grafitowy tekst,
jedna czerwień w przyciskach. Taki zestaw ma połowa aplikacji fintech i usług publicznych w Europie. Nic na ekranie nie
mówi „Polska”: kroje są międzynarodowe (Atkinson), karty dokumentów to niebieskie gradienty jak karty płatnicze,
nagłówki sekcji niczym się nie wyróżniają, a czerwień pojawia się tylko tam, gdzie trzeba coś nacisnąć.

**Gdzie brakuje polskiego charakteru.**
- Brak barw narodowych jako układu (biel nad czerwienią); czerwień jest tylko kolorem przycisku.
- Karty dokumentów nie mają nic z estetyki polskich dokumentów (papier zabezpieczony, gilosz, mikrodruk).
- Typografia: antykwa Półtawskiego, jedyny w tym projekcie krój o polskim rodowodzie, występuje tylko w słowie „Spinka”.
- Ekran wejścia i scena na komputerze to neutralne tła.

**Co zostaje bez zmian.** Logika, przepływy, formularze i walidacja; listy zamiast kart; jedna akcja główna na ekran;
skala promieni i odstępów; Atkinson jako krój tekstu i danych; uczciwe oznaczenia prototypu; dostępność i ograniczony ruch.

**Co się zmienia.** Paleta (granat jako kolor struktury, czerwień z rolą znaczeniową), krój nagłówków, karty dokumentów,
nagłówki sekcji, pasek zakładek, wejście, scena na komputerze, puste stany i kilka stanów interfejsu.

## 2. Granice prawne i wizerunkowe

Źródło pierwotne: ustawa o godle, barwach i hymnie RP, tekst jednolity Dz.U. 2024 poz. 155 (eli.gov.pl, odczyt 26.11.2026).

| Przepis | Treść | Wniosek dla Spinki |
|---|---|---|
| art. 2 | Godło to wizerunek orła białego ze złotą koroną, z rozwiniętymi skrzydłami, w czerwonym polu tarczy | Nie rysujemy orła w koronie ani w tarczy, nawet stylizowanego |
| art. 2a | Wizerunku orła ustalonego dla godła używają wymienione organy i instytucje publiczne | Spinka nie jest żadną z nich: żadnego wzoru godła |
| art. 4–5 | Barwy RP to biel i czerwień w dwóch poziomych pasach (biel u góry); **każdy ma prawo używać barw** | Biel i czerwień swobodnie, w poprawnym układzie i z szacunkiem (art. 1 ust. 2) |
| art. 16 ust. 2 | Na przedmiotach w obrocie handlowym dozwolone godło lub barwy w formie stylizowanej | Dotyczy towarów, nie usług cyfrowych; nie traktujemy tego jako zgody na stylizowane godło |
| art. 16a–16b | Pieczęcie państwowe: okrągłe, z orłem i napisem w otoku | Żadnych okrągłych pieczęci z orłem ani napisem „Rzeczpospolita Polska” |

Nie weryfikowano w źródle: przepisów karnych o znieważeniu symboli (art. 137 k.k.) i przepisu prawa własności
przemysłowej o odmowie rejestracji znaków z symbolami państwowymi. Przed zgłoszeniem znaku Spinki do ochrony
warto zapytać rzecznika patentowego.

**Decyzja:** zamiast orła **abstrakcyjne pióro i skrzydło** (wachlarz piór, bez głowy, korony, szponów i tarczy) jako
znak wodny w tle, nigdy jako logo ani pieczęć. Znakiem Spinki pozostaje kartka ze spinką.

## 3. Kierunek (faza 2)

### Paleta „biel · czerwień · granat”

| Rola | Kolor | Użycie |
|---|---|---|
| Papier | `#F6F3EC` | tło aplikacji, scena |
| Biel | `#FFFFFF` | powierzchnie, biały pas krawędzi |
| Granat (struktura) | `#14213D` | pasek prototypu, pas logowania, nagłówki kart dokumentów, ramka telefonu, wybrany dzień |
| Czerwień (akcja i marka) | `#C8102E` | przycisk główny, znaczniki sekcji, wskaźnik aktywnej zakładki, bieżący krok, dzisiejszy dzień, pilne terminy, nieprzeczytane |
| Czerwień flagowa (grafika) | `#DC143C` | tylko grafika: pas krawędzi, linie giloszu, pieczęć ze spinką; nigdy tekst (kontrast) |
| Atrament (tekst) | `#131A2A` | tekst |

### Typografia

- **Antykwa Półtawskiego (Poltawski Nowy)**: nagłówki ekranów (h1), powitanie, tytuły dokumentów, nagłówek rozmowy,
  nazwa Spinki, nagłówki w przewodniku. To polski krój z lat 20. XX w., projektowany z myślą o polszczyźnie; daje
  charakter bez stylizacji „ludowej”. Tylko duże rozmiary, gdzie jest czytelny.
- **Atkinson Hyperlegible Next**: cały tekst, dane, formularze, przyciski (bez zmian).

To odwraca decyzję z poprzedniej rundy (Poltawski tylko w nazwie). Powód: Atkinson jako jedyny krój dawał porządek,
ale nie charakter; antykwa w nagłówkach daje charakter bez szkody dla czytelności treści.

### Język graficzny

1. **Biało-czerwona krawędź**: pas 2 px bieli nad 2 px czerwieni (układ jak w art. 4) pod granatowym paskiem
   prototypu i pod pasem logowania. Jedyne miejsce, gdzie barwy występują razem jako układ flagowy.
2. **Gilosz**: istniejąca rozeta (logowanie, profil) i fala z trzech splecionych linii jako krawędź dokumentów i
   nagłówków ekranów. Linie w czerwieni albo w kolorze rodzaju dokumentu, niska nieprzezroczystość.
3. **Mikrodruk**: linia „SPINKA · KAŻDA SPRAWA MA NASTĘPNY KROK” bardzo małym pismem jako ozdobna linia na kartach
   dokumentów i w nagłówkach pism. Obraz w tle (nie tekst), więc czytnik ekranu go nie czyta.
4. **Pióro i skrzydło**: znak wodny w tle wejścia, Startu, profilu, pustych stanów i sceny na komputerze.
5. **Znaczniki sekcji**: krótka czerwona kreska przed nagłówkiem sekcji, jak numer pola w formularzu urzędowym.

### Gdzie charakter, gdzie spokój

| Mocniej | Spokojnie (bez zmian lub minimalnie) |
|---|---|
| wejście i logowanie, scena na komputerze, nagłówki ekranów, Start (nagłówek dnia), karty dokumentów, nagłówki pism, puste stany, profil | listy, formularze, kreator (poza paskiem kroków), kalendarz (poza dniem dzisiejszym), treść rozmowy, tabele danych |

### Zastosowanie na ekranach

| Ekran | Zmiana |
|---|---|
| Wejście / logowanie | Granatowy pas z rozetą i skrzydłem, nagłówek w antykwie, biało-czerwona krawędź na dole pasa |
| Scena (komputer) | Papier, duże skrzydło jako znak wodny, granatowa ramka telefonu, nagłówki przewodnika w antykwie |
| Start | Powitanie w antykwie, nagłówek dnia z linią giloszu, skrzydło w tle, czerwone znaczniki sekcji, czerwony numer najważniejszej sprawy |
| Dokumenty | Karty jak dokumenty: granatowy lub kolorowy nagłówek rodzaju, papier z giloszem w kolorze rodzaju, tytuł w antykwie, mikrodruk, „Wzór demonstracyjny” |
| Usługi, Więcej | Znaczniki sekcji, tytuły w antykwie, profil z rozetą |
| Kreator | Tytuł w antykwie, bieżący krok czerwony |
| Kalendarz | Miesiąc w antykwie, dzisiejszy dzień w czerwonym obrysie |
| Powiadomienia | Czerwona kropka nieprzeczytanych |
| Pisma (koperty) | Pieczęć ze spinką (bez zmian), nagłówek pisma z giloszem i mikrodrukiem |
| Spinka | Nagłówek w antykwie (bez zmian); bieżący etap planu czerwony |
