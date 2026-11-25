# Audyt produktu i UX: stan przed zmianami

Data: 25 listopada 2026. Badana wersja: gałąź `spinka-2`, commit `501bd7e`, build aplikacji `fe870d5d`.
Zrzuty „przed” zrobiono w Chromium (Playwright) przy 390×844 (telefon) i 1440×900 (komputer), na fikcyjnej osobie
demonstracyjnej. Porównanie z oficjalną aplikacją jest w sekcji 5 i opiera się na `MOBYWATEL_OFFICIAL_RESEARCH.md`.

## 1. Czym jest projekt

**Spinka** to nieoficjalny prototyp konkursowy na mObywatel Challenge: koncepcja asystenta spraw wbudowanego w aplikację
w stylu mObywatela. Rozwiązuje problem „mam pismo / termin / sytuację życiową i nie wiem, co zrobić”. Odpowiedzią jest
asystent, który porządkuje sprawy według skutków i terminów, tłumaczy pisma i prowadzi przez proste kreatory.
Wszystkie dane są fikcyjne, nic nie jest wysyłane.

## 2. Mapa techniczna

| Element | Stan |
|---|---|
| Stos | Czysty HTML, CSS i JavaScript bez frameworka. Jeden plik wynikowy `aplikacja/dist/index.html` (ok. 750 kB) budowany przez `aplikacja/build.mjs` (wkleja style, skrypty, ikony, godło). |
| Wejście | `aplikacja/src/page.html` (szkielet: pasek prototypu, nagłówek, `#main`, pasek zakładek, arkusze, ekran startowy, ekran wejścia, przewodnik dla komputera). |
| Rdzeń | `app.js` (2695 wierszy): router ze stosem (`A.nav`, `A.back`), ekrany rdzenia, morfowanie kart między ekranami, głos, ekran startowy, wejście. |
| Moduły | Rejestr `A.ext` w `ds.js` (ekrany, akcje `data-act`, wyszukiwarka, powiadomienia, głębokie linki). Moduły: `centrum.js` (Start, Więcej, Szukaj, Płatności), `uslugi.js` (10 kreatorów), `skrzynka.js`, `kalendarz.js`, `bezpieczenstwo.js`, `rodzina.js`, `portfel-eu.js`, `spinka-demo.js`. |
| Asystent | `assistant.js`: tryb AI przez własny serwer (`aplikacja/server/`, Workers AI lub Gemini, klucz tylko po stronie serwera); bez serwera tryb demonstracyjny z odpowiedziami ze źródłem. |
| Stan | `stan.js`: `localStorage` (`spinka2-stan`), wersje robocze kreatorów, płatności, przypomnienia. |
| Dane | `data.js` i `A.s2`: fikcyjne osoby, dokumenty, sprawy, pisma, płatności, sesje. Data prototypu stała. |
| Style | `styles.css` (tokeny w `:root`, 1146 wierszy) i `spinka2.css` (409 wierszy). Kroje: Atkinson Hyperlegible Next (tekst), IBM Plex Sans (nagłówki), Poltawski Nowy (warstwa Spinki). |
| Komputer | Aplikacja w ramce telefonu po lewej, po prawej przewodnik „Jak przeklikać prototyp”. |
| Testy | Playwright: `testy/spinka-2/procesy-test.js` (58 sprawdzeń, w tym axe WCAG 2.1 A/AA), testy rund 25–29, testy strony. |
| Publikacja | `strona/` buduje stronę z filmem i aplikacją pod `/aplikacja/`; build sprawdza MD5 aplikacji. Workflow publikuje `main` na `gh-pages`. |

## 3. Mapa ekranów (przed)

Pasek zakładek: **Start · Dokumenty · Spinka · Sprawy · Więcej**.

| Ekran | Zawartość | Jak się tam dostać |
|---|---|---|
| Start („Centrum spraw”) | data, wskaźnik bezpieczeństwa, „Wymaga Twojej uwagi” (8 pozycji, 3 widoczne), pole „Co chcesz załatwić?”, 6 kafelków „Szybkie działania”, „Twoje sprawy” z postępem, „Twoje dokumenty” w 3 grupach | zakładka |
| Dokumenty | karuzela kart w wachlarzu + lista tych samych 6 dokumentów | zakładka |
| Dokument | karta, licznik ważności, „Co możesz zrobić”, dane z maskowaniem | z listy lub karuzeli |
| Spinka | rozmowa, 6 przykładowych pytań, głos | zakładka (środkowa) |
| Sprawy | „Do załatwienia” (koperty) i „W toku” | zakładka |
| Więcej | profil, siatka 8 kafelków „Moduły”, długi tekst „O prototypie”, dane, wygoda i dostępność | zakładka |
| Załatw za mnie (usługi) | 10 kreatorów z filtrami | **tylko** z kafelka na Starcie lub w Więcej |
| Szukaj | pole i wyniki pogrupowane | **tylko** z kafelka w Więcej |
| Skrzynka, Kalendarz, Płatności, Bezpieczeństwo, Rodzina, Portfel EU | moduły Spinki 2.0 | z Więcej lub ze Startu |

## 4. Problemy (od najpoważniejszych)

1. **Usługi są schowane.** Katalog spraw, czyli główne „co mogę tu załatwić”, nie ma własnej zakładki. Prowadzi do niego
   jeden z sześciu kafelków na Starcie i jeden z ośmiu w Więcej. Wyszukiwarka jest dopiero w Więcej → Szukaj.
2. **Zakładka „Sprawy” powtarza Start.** Start pokazuje już „Wymaga Twojej uwagi” (to samo co „Do załatwienia”) i
   „Twoje sprawy” (to samo co „W toku”). Dwie zakładki z pięciu prowadzą do tych samych danych.
3. **Czerwień znaczy wszystko naraz.** Czerwony to kolor marki, przycisku głównego, pilności i aktywnej zakładki. Na
   pierwszym ekranie Startu są trzy czerwone przyciski główne i czerwone obramowania, więc nic nie jest wyróżnione.
4. **Start jest za długi i ma wiele wejść do tego samego.** Pięć sekcji, w tym pole pytania i 6 kafelków, które w części
   dublują pasek zakładek (Spinka) i listę uwagi (płatności, terminy).
5. **Siatki kafelków.** Szybkie działania (3×2) i Moduły (2×4) to jednakowe zaokrąglone karty; trudno je przeglądać
   wzrokiem i nie mówią, co jest ważniejsze.
6. **„Więcej” miesza trzy rzeczy:** nawigację do modułów, ustawienia i długi tekst o prototypie z innym krojem nagłówków.
7. **Oznaczenia symulacji są głośne i niespójne.** Przerywana niebieska ramka „SYMULACJA” pojawia się w treści prawie
   każdego modułu, obok stałego czerwonego paska „Prototyp”. Uczciwość jest konieczna, ale forma przerywanej ramki
   wygląda jak błąd układu i konkuruje z treścią.
8. **Dokumenty pokazane dwa razy na jednym ekranie** (karuzela i lista). Karuzela w wachlarzu jest efektowna, ale przy
   6 dokumentach lista wystarcza do wyboru.
9. **Przewodnik na komputerze jest nieaktualny:** opisuje „Koperty »Do załatwienia«” na Starcie i „Dokumenty na
   okręgu”, których po Spince 2.0 nie ma w tej formie.
10. **Tożsamość wizualna jest zapożyczona.** Nagłówek pokazuje godło i nazwę „mObywatel” z małą etykietą „prototyp”.
    Zasady użycia godła nie zostały wyjaśnione (otwarta sprawa od rundy 9). To decyzja autora; audyt ją odnotowuje.

Co działa dobrze i zostaje: kolejność „Wymaga Twojej uwagi” liczona ze skutków i terminu z wyjaśnieniem „Dlaczego tutaj?”,
uczciwe zakończenia kreatorów (bez udawania potwierdzeń urzędowych), oddzielenie dokumentu, OCR i interpretacji w
skrzynce, maskowanie danych, duży tekst, wysoki kontrast, tryb uproszczony, pełna obsługa klawiaturą.

## 5. Porównanie z oficjalną aplikacją mObywatel

Źródło faktów o oficjalnej aplikacji: `MOBYWATEL_OFFICIAL_RESEARCH.md` (stan na 25.11.2026: iOS 4.95.0, Android 4.94.0).
Pewność „W/Ś/N” (wysoka, średnia, niska) jest przepisana z tego raportu.

| Obszar | Oficjalny mObywatel | Spinka (przed) | Ocena |
|---|---|---|---|
| Ekran główny | Portfel dokumentów: duże karty, małe karty albo lista („Dostosuj widok”) (W) | Centrum spraw: co wymaga uwagi, w kolejności skutków i terminu | Celowa różnica: to jest koncepcja Spinki. Zostaje. |
| Dolny pasek | Dokumenty · Usługi · Kod QR · Szukaj · Więcej (Ś, kolejność niepotwierdzona) | Start · Dokumenty · Spinka · Sprawy · Więcej | **Brak zakładki Usługi** i dublowanie Startu przez Sprawy. Do poprawy. |
| Usługi | Zakładka z kategoriami, „Ulubione usługi” (W, deklaracja dostępności) | Katalog 10 kreatorów schowany w Więcej i na Starcie | Do poprawy: usługi muszą być na pierwszym poziomie. |
| Wyszukiwarka | Zakładka „Szukaj” od 4.82.0 (Ś) | Ekran w Więcej → Szukaj | Do poprawy: wyszukiwanie przy usługach. |
| Dokumenty | 32 rodzaje; mDowód z zabezpieczeniami wizualnymi i weryfikacją kodem QR (W/Ś) | 6 fikcyjnych dokumentów, karuzela i lista naraz, maskowanie danych | Lista i karuzela dublują się. Weryfikacji QR **nie dodajemy**: udawałaby urzędowe potwierdzenie tożsamości. |
| e-Doręczenia | Skrzynka od 4.84.0 (Ś) | Skrzynka dokumentów z OCR na przykładowych pismach (symulacja) | Inny cel: Spinka tłumaczy pismo, nie doręcza go. Oznaczone jako symulacja. |
| Płatności | ePłatności, Google Pay i Apple Pay (Ś) | Symulacja płatności bez danych karty | Zostaje jako symulacja. |
| Powiadomienia | O ważności dokumentów i OC (W, opis w sklepie) | Panel powiadomień z modułów | Porównywalne. |
| Asystent | Wirtualny Asystent na PLLuM, bez dostępu do danych osobowych, na sprawdzonych źródłach (W) | Spinka: tryb AI przez serwer albo tryb demonstracyjny z odpowiedziami ze źródłem | Zgodne co do zasad. U Spinki asystent jest zakładką (w oficjalnej aplikacji ikona asystenta bywa trudna do znalezienia, Ś). |
| Profil i historia spraw | Brak ekranu profilu i historii spraw w aplikacji (Ś); historia spraw w serwisie www (W) | Profil, Sprawy w toku z postępem | Przewaga koncepcji. |
| Wygląd i dostępność | Tryb jasny, ciemny, automatyczny (Ś). Deklaracja: „częściowo zgodna”, m.in. zmiana kolejności usług tylko przeciąganiem, lista dokumentów nieogłaszana jako lista (W) | Duży tekst ×2, wysoki kontrast, tryb uproszczony, ograniczony ruch; tylko jasny motyw | Brak ciemnego motywu to luka (nie w tej rundzie). Błędów z oficjalnej deklaracji unikamy. |
| Logowanie | Profil zaufany, e-dowód lub bank, potem hasło i opcjonalnie biometria (W/Ś) | Ekran wejścia z wyborem osoby fikcyjnej i opisem prawdziwego logowania | Zostaje: prototyp nie udaje logowania. |

### Szanse projektowe

1. Usługi na pierwszym poziomie, z wyszukiwarką na górze i grupami tematów (wzorzec znany z oficjalnej aplikacji i GOV.UK).
2. Przełącznik „Karty / Lista” w Dokumentach zamiast pokazywania obu naraz (lekcja z „Dostosuj widok” i z deklaracji dostępności).
3. Jedna akcja główna na Starcie; czerwień dla akcji, pilność opisana słowem.
4. Więcej jako lista w grupach zamiast siatki kafelków.
5. Cichsze, spójne oznaczenia symulacji.
6. Na później: ciemny motyw, „ulubione usługi” z kolejnością zmienianą przyciskami (nie tylko przeciąganiem), podgląd „kto oglądał moje dane” na wzór Estonii (częściowo jest w Centrum bezpieczeństwa).
