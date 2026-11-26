# Tożsamość wizualna, runda 2: wdrożenie i weryfikacja

Data: 26 listopada 2026. Gałąź `badania-ux`. Build aplikacji `2b41711c22102a94f50fbba1de5fe338` (poprzednio `fb14cae4`).
Kierunek, granice prawne i uzasadnienia: `VISUAL_IDENTITY_DIRECTION.md`. `main` i GitHub Pages bez zmian.

## Co wdrożono

| Element | Gdzie | Szczegóły |
|---|---|---|
| Paleta biel · czerwień · granat | cała aplikacja | `--granat #14213D` (struktura), `--flag-red #DC143C` (tylko grafika), papier `#F6F3EC`, czerwień akcji `#C8102E` bez zmian |
| Biało-czerwona krawędź | pasek prototypu (każdy ekran), pas logowania | 2 px bieli nad 2 px czerwieni, w układzie barw z art. 4 ustawy |
| Antykwa Półtawskiego | nagłówki ekranów, powitanie, data na Starcie, tytuły dokumentów i pism, nagłówek rozmowy, miesiąc w Kalendarzu, nagłówki przewodnika, logowanie | tekst, dane i formularze zostają w Atkinson |
| Znaczniki sekcji | nagłówki sekcji (Start, Usługi, Więcej, przewodnik) | czerwona kreska 3×16 px |
| Wskaźnik zakładki | pasek dolny | czerwona kreska nad ikoną, jedzie razem ze wskaźnikiem na sprężynie |
| Pióra skrzydła (znak wodny) | Start, logowanie, profil, puste stany, scena na komputerze | rysunek kreską z `icons.js` (`A.motif.wingSvg`), bez głowy, korony, szponów i tarczy |
| Gilosz | nagłówek dnia na Starcie (fala), karty dokumentów (fala w kolorze rodzaju), logowanie (rozeta) | istniejące `--sig-wave` i rozeta, teraz jako stały element języka |
| Mikrodruk | karty dokumentów, nagłówki pism | „SPINKA · KAŻDA SPRAWA MA NASTĘPNY KROK” jako obraz w tle (nie jest czytany przez czytnik ekranu) |
| Karty dokumentów | Dokumenty, szczegóły dokumentu | papier z giloszem w kolorze rodzaju dokumentu, nagłówek rodzaju w tym kolorze, tytuł w antykwie, mikrodruk, czerwona fala nad „Wzór demonstracyjny”; zamiast gradientu karty płatniczej |
| Najważniejsza sprawa | Start | czerwony numer i czerwona krawędź tylko przy pierwszej pozycji |
| Stany | kreator, Kalendarz, powiadomienia, plan rozmowy | bieżący krok czerwony, przebyte granatowe; dziś w czerwonym obrysie, wybrany dzień granatowy; „Nowe” czerwone; przebyte etapy planu granatowe |
| Scena na komputerze | tło | papier z dużymi piórami w tle, granatowa ramka telefonu |
| Wysoki kontrast | wszystkie nowe elementy | znaki wodne, gilosz i mikrodruk wyłączone; karty dokumentów czarne z białym obrysem |

Bez zmian: logika, przepływy, walidacja, listy, skala promieni i odstępów, oznaczenia prototypu, ruch, dostępność.
Godło i nazwa „mObywatel” nadal nie występują w interfejsie (test to sprawdza).

## Weryfikacja

| Zestaw | Wynik |
|---|---|
| `testy/spinka-2/procesy-test.js` | **62/62** (pierwszy przebieg: 61/62, znak wodny skrzydła wystawał w bok o 70 px przy 320 px; poprawione) |
| `testy/runda-27/regresja.js` | **40/40** (pierwszy przebieg: 39/40, powitanie w antykwie 1,375 rem nie mieściło się przy 320 px i większym tekście; zmniejszone do 1,25 rem) |
| `testy/runda-ruch/logowanie-ruch-test.js` | **34/34** (w tym axe na logowaniu i na całej stronie z przewodnikiem; brak godła i „mObywatel” w nagłówku) |
| `testy/runda-29/asystent-workers-test.js` (atrapa) | **12/12** (po ponownym uruchomieniu atrapy) |
| strona: `test-strony.js`, `otwarcie-test.js`, `sciezki-test.js`, `stopka-test.js` | **83/83, 28/28, 12/12, 14/14** |

axe (WCAG 2.0/2.1 A i AA) bez naruszeń na wszystkich sprawdzanych ekranach, także na nowych kartach dokumentów.

**Korekta poprzedniego raportu:** w ostatnim przebiegu rundy porządkowej kopia strony bez filmu (port 8441) nie została
przebudowana po zmianie sumy kontrolnej (zabezpieczenie buildu słusznie odmówiło budowy ze starą sumą), więc testy
strony sprawdzały tam build o jedną poprawkę starszy. W tej rundzie kopia została odtworzona i oba warianty strony
mają ten sam build (`2b41711c`).

**Zrzuty przed / po:** `research/zrzuty/tozsamosc/` — komputer (logowanie, aplikacja), telefon (logowanie), Start,
Usługi, kreator paszportu, Dokumenty, dokument, Sprawy, Więcej, Kalendarz, Spinka, 320 px, wysoki kontrast.

## Ograniczenia

1. **Pióra skrzydła są oceną gustu.** Przy dużym powiększeniu (scena na komputerze) motyw może czytać się jak liście;
   przy małym jako pióra. Jeśli nie przekonuje, łatwo go wyłączyć (jedna zmienna CSS) albo przerysować w `icons.js`.
2. **Skille projektowe:** w wiadomości z tą rundą nie było dołączonych nowych skilli; zastosowałem zasady tych, które
   były już używane w tej sesji. Jeśli dołączysz konkretne, mogę przejść przez wynik jeszcze raz.
3. **Prawo:** przeczytano ustawę o godle, barwach i hymnie (tekst jednolity). Nie sprawdzano w źródle art. 137 k.k. ani
   przepisów o znakach towarowych z symbolami państwowymi; przed rejestracją znaku Spinki warto zapytać rzecznika patentowego.
4. **Ekran otwarcia:** nie przywracałem animacji otwierającej; aplikacja zaczyna się od logowania z krótką kaskadą treści.
   Nowa, krótka animacja znaku Spinki to osobna decyzja.
5. **Film na stronie projektu** nadal pokazuje dawną aplikację z godłem.
6. Kolory wpisane wprost i własne cienie obiektów nadal nie są w pełni sprowadzone do tokenów.
