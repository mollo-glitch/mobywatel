# Raport z wdrożenia

Data: 25 listopada 2026. Gałąź: `badania-ux` (na bazie `spinka-2`, commit `501bd7e`). `main` i GitHub Pages nie są
zmienione. Build aplikacji: `4376d0f0cd43eb8fd6240ddb966d40b7` (poprzednio `fe870d5d`).

## Co zmieniono i dlaczego

| Zmiana | Problem z audytu | Pliki |
|---|---|---|
| **Zakładka Usługi** zamiast zakładki Sprawy. Pasek: Start · Dokumenty · Spinka · Usługi · Więcej. Ekran Sprawy zostaje: „Wszystkie” na Starcie, Więcej → Sprawy, powiadomienia, odpowiedzi Spinki. | Usługi były schowane, a Sprawy dublowały Start (audyt, punkty 1–2) | `src/page.html`, `src/app.js` (`TABS`) |
| **Nowy ekran Usługi:** wyszukiwarka na górze (wyniki na żywo, licznik dla czytnika ekranu, przy braku wyników „Zapytaj Spinkę”), „Dokończ” (wersje robocze), „Pisma i płatności”, 10 kreatorów w grupach tematów jako lista z nagłówkami. Stary adres `szukaj` prowadzi do tego ekranu z aktywnym polem. | Wyszukiwarka była w Więcej; filtr przyciskami ukrywał resztę katalogu (punkt 1) | `src/uslugi.js`, `src/centrum.js` |
| **Start: jedna akcja główna.** Tylko najważniejsza sprawa ma wypełniony czerwony przycisk; kolejne mają przyciski drugorzędne. Numer pierwszej sprawy jest grafitowy, a nie czerwony. Cieńszy znacznik krawędzi. | Trzy czerwone przyciski na pierwszym ekranie (punkt 3) | `src/centrum.js`, `src/spinka2.css` |
| **„Na skróty” zamiast „Szybkich działań”:** 4 płaskie przyciski 2×2 (Wyjaśnij pismo, Opłać należność, Sprawdź termin, Dodaj dokument). Usunięte „Załatw sprawę” i „Zapytaj Spinkę”, bo są w pasku zakładek, a pole pytania jest tuż nad skrótami. | Siatka 3×2 kart dublowała nawigację (punkty 4–5) | `src/centrum.js`, `src/spinka2.css` |
| **Dokumenty: „Karty” albo „Lista”.** Przełącznik z `aria-pressed`, wybór zapamiętany w przeglądarce, zmiana ogłaszana czytnikowi ekranu. Lista jest prawdziwą listą. | Karuzela i lista tych samych dokumentów naraz (punkt 8); lekcja z oficjalnej deklaracji dostępności | `src/app.js` |
| **Więcej: listy w grupach** („Twoje sprawy”, „Ty i bliscy”, „Koncepcje”) zamiast siatki 8 kafelków. Portfel EU podpisany „Koncepcja demonstracyjna, nie działająca usługa”. | Siatka kafelków, mieszanie celów (punkty 5–6) | `src/centrum.js` |
| **Cichsze oznaczenia symulacji:** znacznik „Symulacja” z pełną cienką linią, bez wersalików; ramki informacyjne z linią z lewej zamiast przerywanej ramki dookoła. Treść oznaczeń bez zmian. | Przerywane ramki wyglądały jak błąd układu (punkt 7) | `src/spinka2.css` |
| **Przewodnik na komputerze** opisuje obecny układ (Usługi i wyszukiwarka, koperty w Sprawach, karty albo lista). | Nieaktualne opisy (punkt 9) | `src/page.html` |
| Suma kontrolna aplikacji w buildzie strony zaktualizowana (zabezpieczenie buildu działa jak dotąd i nie było obchodzone). | Wymóg buildu strony | `strona/build.mjs`, `strona/testy/test-strony.js` |

**Nie zmieniono:** godła i nazwy „mObywatel” w nagłówku (decyzja autora, patrz niżej), logiki kreatorów, asystenta i
serwera, danych demonstracyjnych, krojów pisma, kolorów tokenów.

## Testy

Chromium (Playwright), serwer statyczny `dist/`, axe-core 4.10.2 (reguły WCAG 2.0/2.1 A i AA).

| Zestaw | Wynik | Uwagi |
|---|---|---|
| `testy/spinka-2/procesy-test.js` | **62/62** | Nowe sprawdzenia: zakładka Usługi z grupami tematów, wyszukiwarka i przywracanie katalogu, „Na skróty” (4), jedna akcja główna, przełącznik dokumentów z zapamiętaniem po odświeżeniu, Więcej w grupach; axe także na ekranach Usługi, Więcej, Dokumenty; przyciski bez działania; brak przewijania w bok przy 320 px. |
| `testy/runda-27/regresja.js` | **40/40** | Kroki z wierszami listy dokumentów włączają widok listy; test identyfikatorów obejmuje zakładkę Usługi i ekran Sprawy. |
| `testy/runda-29/godlo-test.js` | **40/40** | |
| `testy/runda-29/asystent-workers-test.js` (atrapa Workers AI) | **12/12** | |
| `strona/testy/test-strony.js` | **83/83** | Z filmem i bez filmu. |
| `strona/testy/otwarcie-test.js` | **28/28** | |
| `strona/testy/sciezki-test.js` | **12/12** | |
| `strona/testy/stopka-test.js` | **14/14** | |
| `testy/runda-28/znak-test.js` | **przerwany** | Czeka na przycisk „Zacznij: Koniec polisy OC” w rozmowie. **Tak samo pada na buildzie sprzed tej rundy** (`fe870d5d`), więc to nie jest skutek tej zmiany. Zmieniono w nim tylko nazwę zakładki. |
| `testy/runda-27/znak-test.js`, `testy/runda-28/asystent-profil-test.js` | nie uruchomione | Zmieniona tylko nazwa zakładki (cases → uslugi). Rundy 28 test asystenta na atrapie Gemini miał 3 znane błędy już przed Spinką 2.0. |
| Serwer i rdzeń asystenta | nie uruchomione | Kod serwera i asystenta się nie zmienił. |

Przegląd wizualny: zrzuty przy 390 px (długie, cały ekran), 320 px z największym tekstem, wysoki kontrast i 1440 px.
Konsola bez błędów na 15 ekranach. Porównania w `research/zrzuty/porownanie-*.png`, widok listy dokumentów w
`po-dokumenty-lista.png`, komputer w `po-komputer.png`.

## Co działa demonstracyjnie, a co wymagałoby integracji

Bez zmian względem Spinki 2.0: wszystkie dane są fikcyjne, kreatory, płatności, OCR i portfel EU są symulacjami z
oznaczeniem. Wyszukiwarka szuka tylko w danych prototypu. Prawdziwa usługa wymagałaby logowania (profil zaufany,
e-dowód, bank), rejestrów, e-Doręczeń, bramki płatności, prawdziwego OCR i katalogu usług z systemu źródłowego.

## Ograniczenia i otwarte sprawy

1. **Godło i nazwa „mObywatel” w nagłówku.** Oficjalna aplikacja buduje zaufanie symbolami państwowymi; prototyp,
   który ich używa, może być wzięty za oficjalny. Zasady użycia godła nadal nie są wyjaśnione. Decyzja należy do autora.
2. **Ciemny motyw**: oficjalna aplikacja go ma, prototyp nie.
3. **WCAG 2.2 AA nie jest potwierdzone:** axe sprawdza reguły 2.0/2.1, regułę 2.4.11 sprawdza własny test. Nie było
   sesji z czytnikiem ekranu.
4. **Badanie oficjalnej aplikacji** opiera się na stronach sklepów, gov.pl i deklaracji dostępności; serwis
   info.mobywatel.gov.pl blokował pobieranie (HTTP 403), a układu ekranów nie sprawdzono na prawdziwym telefonie.
5. **Poczta:** w podłączonej skrzynce nie było korespondencji o projekcie (`EMAIL_RESEARCH.md`).
6. Wpisane zapytanie w Usługach nie przetrwa przełączenia zakładki (wraca pusty katalog).
