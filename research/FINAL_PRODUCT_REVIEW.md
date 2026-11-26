# Przegląd końcowy produktu i projektu

Data: 26 listopada 2026. Gałąź `badania-ux`, commit `6a8fc5d`, build aplikacji `3112024b`. Przegląd bez zmian w kodzie.

**Podstawa oceny.** Świeże zrzuty wszystkich głównych ekranów (390 px, cała wysokość; 1440 px), zrzuty „przed / po” z
`research/zrzuty/`, raporty z trzech rund, kod w `aplikacja/src/` i pomiar arkuszy stylów (`styles.css` + `spinka2.css`,
1739 wierszy). Wiadomość z prośbą o przegląd nie miała załączonych zrzutów, więc porównuję z tymi, które są w repozytorium.

**Teza w jednym zdaniu:** treść i logika produktu są dojrzałe, ale wygląd jest zlepkiem trzech tożsamości i dwóch
systemów projektowych, a ostatnia runda (logowanie) pogłębiła ten rozjazd zamiast go zamknąć.

---

## 1. Ocena własnej pracy

### Co naprawdę się poprawiło

- **Architektura informacji.** Zakładka Usługi z wyszukiwarką na górze i grupami tematów to najlepsza zmiana z trzech
  rund: wcześniej katalog spraw był schowany. Usunięcie Spraw z paska było słuszne.
- **Start ma jedną akcję główną.** Wcześniej trzy czerwone przyciski w pierwszym widoku; teraz jeden.
- **Dokumenty bez dublowania** (karty albo lista).
- **Logowanie jako ekran.** Kompozycja na komputerze ma charakter, formularz jest dopracowany (stany, błędy,
  dostępność, testy). To pierwszy ekran, który wygląda na zaprojektowany, a nie złożony.
- **Uczciwość prototypu** (oznaczenia, brak udawanych integracji, brak zapisu danych) jest spójna i sprawdzona testami.
- **Baza ruchu**: krótkie czasy, tylko transform i opacity, CLS = 0, pełne wyłączenie przy ograniczonym ruchu.

### Gdzie się myliłem albo poszedłem za daleko

1. **Logowanie bez godła, aplikacja z godłem.** Uzasadniłem usunięcie godła z ekranu logowania ryzykiem podszywania
   się. To samo ryzyko dotyczy nagłówka aplikacji, ekranu wyboru osoby, pieczęci z godłem na kopertach w Sprawach i
   animacji startowej. Efekt: użytkownik widzi animację godła „mObywatel”, potem ekran „Spinka”, potem znowu
   „mObywatel” z godłem. To trzy zmiany tożsamości w 10 sekund. Decyzja była połowiczna.
2. **Przejście logowania do aplikacji jest efektem pokazowym.** Panel skaluje się nieproporcjonalnie do ramki
   telefonu, tekst się rozciąga. Prawdziwy problem jest głębszy: logowanie to pełnoekranowa strona, a aplikacja na
   komputerze to telefon w ramce obok przewodnika. Żadna animacja nie połączy dwóch różnych modeli prezentacji.
3. **Najechanie podnosi karty, które nie są klikalne.** „Wymaga Twojej uwagi” i karty spraw dostają cień przy
   najechaniu, choć klikalne są tylko przyciski w środku. To fałszywa obietnica interakcji. Do usunięcia.
4. **Dodawałem warstwy zamiast je usuwać.** Każda runda dokładała komponent (pigułki, etykiety, ramki informacyjne,
   oznaczenia symulacji) i nie zdejmowała starych.
5. **Rozeta na logowaniu** jest ładna na komputerze, ale na telefonie prawie niewidoczna, a jej rysowanie (1,6 s) to
   dekoracja bez informacji. Na granicy tego, czego mieliśmy unikać.

### Co nadal wygląda generycznie albo „z szablonu”

| Wzorzec | Gdzie | Dlaczego to problem |
|---|---|---|
| Biała zaokrąglona karta z cieniem na szaroniebieskim tle | Start, Usługi, Więcej, Skrzynka, Kalendarz, Płatności | Wszystko ma tę samą wagę wizualną; to najczęstszy wygląd aplikacji generowanych automatycznie. 97 deklaracji `box-shadow`. |
| Ikona w zabarwionym kwadracie po lewej każdego wiersza | Usługi, Więcej, Skrzynka, Dokumenty (tęczowe kwadraty) | Ozdabia, nie rozróżnia: ikony w długiej liście nie pomagają czytać. |
| Pigułki | „za 9 dni”, „Bezpłatnie”, „Płatne”, „Do dokończenia”, „Urząd rozpatruje”, „Nowe”, „OCR”, „Ważny jeszcze 50 dni”, „Termin z danych sprawy” (8× pod rząd w Kalendarzu) | 47 miejsc w kodzie tworzy pigułki. Gdy wszystko jest odznaką, nic nie jest. |
| Etykiety wersalikami | „OBECNY DOWÓD WAŻNY DO”, „NASTĘPNY KROK”, „ZAŁATW ZA MNIE · PUNKT PASZPORTOWY”, „CZEGO DOTYCZY” | 32 reguły `text-transform: uppercase`. Klasyczny tik szablonów. |
| Przerywane ramki | „OSOBA FIKCYJNA · DANE FIKCYJNE”, „PROTOTYP DEMONSTRACYJNY”, puste stany, stemple dat na kopertach | 11 reguł `dashed`. Wygląda jak niedokończony układ. |
| Czerwone łącza tekstowe | „Wszystkie”, „Dlaczego tutaj?”, „Pokaż pełne dane”, „Zamknij”, „Wpisz za mnie” | Konkurują z przyciskiem głównym; czerwień znowu znaczy wszystko. |
| Zakładka Spinka jako stała czerwona pigułka | pasek dolny | Wyróżniona nawet wtedy, gdy nieaktywna; obok niej różowe tło aktywnej zakładki. Dwa wyróżnienia naraz. |

### Co jest niespójne (pomiar)

- **25 różnych promieni zaokrągleń** (2, 3, 4, 6, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 20, 22, 26 px i inne), choć
  istnieją tokeny `--r-card` i `--r-ctl` (użyte 11 razy).
- **33 różne rozmiary pisma**, 5 grubości (najczęściej 700 i 800, więc hierarchia nie wynika z grubości).
- **65 kolorów zapisanych wprost** poza tokenami.
- **3 kroje**: Atkinson Hyperlegible Next (tekst), IBM Plex Sans (nagłówki), Poltawski Nowy (Spinka, a także numeracja
  „1 O prototypie” w Więcej). Ten trzeci tworzy w Więcej osobny, „redakcyjny” język, który nie występuje nigdzie indziej.
- **Kreator:** dwa wskaźniki postępu naraz (6 numerowanych kółek i czerwony pasek), etykieta „Podsumowanie” łamie się w
  „Podsumow / anie”.

### Co jest niepotrzebnie skomplikowane

- **Start**: 5 sekcji, 8 spraw „Wymaga uwagi” (3 widoczne + „Pokaż pozostałe”), karty spraw z pięcioma danymi każda
  (instytucja, status, pasek postępu, termin z pigułką, następny krok, przycisk). Ekran ma ok. 2200 px wysokości na telefonie.
- **Więcej**: profil, moduły, trzy zakładki z artykułem o prototypie, dane, ustawienia. To trzy ekrany w jednym.
- **Koperta OC**: trzy akcje („Sprawdź, co zrobić”, „Przypomnij…”, czerwone „Zamknij”) plus przycisk zamknięcia w rogu.
- **Animacja startowa** trwa ok. 3,5 s przed pierwszym ekranem przy każdym nowym otwarciu karty przeglądarki.

### Co wygląda na niedokończone

- Ekran wyboru osoby: stary nagłówek „mObywatel”, przerywana pigułka, inny styl niż nowe logowanie.
- Pasek filtrów Kalendarza ucięty na krawędzi bez wskazania przewijania.
- Puste stany (przerywana ramka + ikona w kółku) – szablonowe.
- Przewodnik na komputerze ma inny styl nagłówków niż logowanie, a po zalogowaniu wygląda jak osobna strona.

### Co usunąć, zamiast poprawiać

Cienie przy najechaniu na nieklikalne karty; powtarzane pigułki („Termin z danych sprawy”, „Bezpłatnie” przy każdej
usłudze – zostawić tylko „Płatne”); przerywane ramki; drugi wskaźnik postępu w kreatorze; skalowanie panelu przy
przejściu po logowaniu; rysowanie rozety (zostawić rozetę nieruchomą albo usunąć na telefonie).

---

## 2. Odchwaszczanie interfejsu („de-slop”): kierunek

Nie zastępujemy ozdób innymi ozdobami. Proponowany język: **„papier urzędowy, nie pulpit”**.

- **Mniej pojemników.** Kartą jest tylko rzecz, która jest obiektem: dokument, koperta (pismo), sprawa otwarta na
  ekranie szczegółów. Listy (usługi, moduły, terminy, płatności) to wiersze rozdzielone cienką linią na jednym tle,
  bez cienia i bez osobnych białych pudełek.
- **Hierarchia z typografii i odstępów**, nie z obramowań. Trzy poziomy nagłówków, dwa rozmiary tekstu, jedna grubość
  wyróżnienia (700). Wersaliki tylko w jednym miejscu (data w nagłówku sekcji albo żadne).
- **Jedna skala promieni**: 6 (pola, pigułki), 12 (karty), 20 (arkusze); koła tylko dla awatarów.
- **Jeden poziom cienia** (karty-obiekty i arkusze), reszta to linie.
- **Czerwień tylko dla jednej akcji na ekranie** i znaku marki. Łącza w kolorze tekstu z podkreśleniem.
  Pilność: słowo i ikona (np. „Pilne · za 3 dni”), nie kolor tła.
- **Ikony** tylko tam, gdzie rozróżniają (typ dokumentu, rodzaj terminu), bez zabarwionych kwadratów w listach.
- **Pigułki** tylko dla statusu, który zmienia decyzję (termin, płatne, nowe). Reszta to zwykły tekst w drugiej linii.
- **Puste stany**: jedno zdanie i jedna akcja, bez ramki.

To jest **ewolucja**, nie przebudowa: te same ekrany, ta sama logika, mniej warstw.

---

## 3. Tożsamość i nazwa

### Stan obecny

| Miejsce | Co widać |
|---|---|
| Strona projektu (film) | Spinka, „koncepcja na mObywatel Challenge” |
| Animacja startowa aplikacji | godło RP, napis „mObywatel”, „Prototyp demonstracyjny” |
| Logowanie | znak i nazwa Spinki, bez godła |
| Wybór osoby (wejście bez logowania) | godło, „mObywatel”, „prototyp” |
| Nagłówek aplikacji, koperty w Sprawach | godło, „mObywatel”; pieczęć z godłem na kopertach |
| Asystent | „Zapytaj Spinkę”, znak Spinki |

### Odpowiedzi

1. **Czy Spinka ma być główną tożsamością?** Tak, rekomenduję. Spinka jest tym, co projekt wnosi (asystent spraw,
   kolejność według skutków, uczciwe zakończenia). „mObywatel” jest kontekstem konkursu.
   *Za:* jedna tożsamość od strony projektu po aplikację; brak ryzyka podszywania się; nazwa jest zapamiętywalna.
   *Przeciw:* jury mObywatel Challenge może chcieć zobaczyć, jak koncepcja wygląda „w mObywatelu”; tracimy natychmiastowe
   skojarzenie z aplikacją, którą zna 13,5 mln osób.
2. **Czy mObywatel Challenge zostaje tylko opisem projektu?** Tak: w pasku prototypu, stopce, „O prototypie” i na
   stronie projektu, zawsze jako tekst („koncepcja na mObywatel Challenge”), nigdy jako znak w nagłówku.
3. **Czy usunąć „mObywatel” i godło z nagłówka?** Rekomenduję tak, razem z animacją startową godła i pieczęciami z
   godłem na kopertach. Zasady użycia godła przez podmioty niebędące organami państwa nie zostały wyjaśnione od rundy 9,
   strona jest publiczna, a nowy ekran logowania zbiera hasło. To połączenie jest najsłabszym punktem projektu, nie
   ozdobą. *Koszt:* znika animacja godła rozwijana w rundach 29–34 (decyzja autora, stąd pytanie poniżej).
4. **Co ma komunikować logowanie?** Trzy rzeczy w tej kolejności: czym jest produkt („Każda sprawa ma następny krok”),
   że to prototyp z kontem demonstracyjnym (bez prawdziwych danych), i jedną drogę dalej. Obecny ekran robi to dobrze na
   komputerze; na telefonie gubi to, co wyróżnia produkt (przykład sprawy).
5. **Czy obecny układ myli co do powiązania z państwem?** Tak, częściowo. Oznaczenia „Prototyp” są wszędzie, ale godło
   z napisem „mObywatel” w nagłówku i na pieczęciach mówi wizualnie coś odwrotnego niż tekst. Wizualny przekaz zwykle
   wygrywa z tekstowym.
6. **Jak zachować „swojskość” usług publicznych bez cudzej tożsamości?** Przez zachowania i ton, nie przez symbole:
   biało-czerwony akcent użyty oszczędnie, rzeczowy język, papier i druk zabezpieczający jako motyw (rozeta, linia
   gilosza, cyfry tabelaryczne), układ znany z aplikacji publicznych (Dokumenty, Usługi, Więcej), jawne źródła danych.

### Trzy możliwe układy marki

| Wariant | Opis | Zalety | Wady |
|---|---|---|---|
| **A. Spinka jako produkt** (rekomendowany) | Nagłówek: znak i nazwa Spinki. mObywatel tylko w tekście. Bez godła. | Spójność, bezpieczeństwo prawne i wizerunkowe, własna rozpoznawalność. | Słabsze skojarzenie „to jest dla mObywatela”. |
| **B. Spinka w mObywatelu** (obecny) | Powłoka mObywatela z godłem, Spinka jako funkcja w środku. | Jury od razu widzi docelowe miejsce koncepcji. | Ryzyko podszywania się (publiczna strona + formularz hasła), niewyjaśnione zasady godła, trzy tożsamości. |
| **C. Neutralna powłoka „usług publicznych”** | Bez godła i bez nazwy mObywatel, ale też bez marki Spinki w nagłówku; Spinka tylko jako asystent. | Mniej ryzyka niż B. | Produkt bez twarzy; najbardziej generyczny wariant. |

Możliwe uzupełnienie wariantu A: w materiałach dla jury (film, prezentacja) jedna wyraźnie podpisana plansza
„jak Spinka mogłaby wyglądać w mObywatelu”, poza działającą aplikacją.

---

## 4. Logowanie: ponowna ocena

**Wystarczająco dobre?** Na komputerze prawie tak; na telefonie i w przejściu nie.

| Obszar | Ocena | Co zmienić |
|---|---|---|
| Kompozycja (komputer) | Mocna: lewa redakcyjna, prawa robocza. | Nagłówki obu kolumn stoją na różnych wysokościach (prawy przy górnej krawędzi, lewy w środku); wyrównać do wspólnej linii. Prawa kolumna jest przy 900 px wysokości wypełniona prawie do dołu, więc nie dokładać do niej treści. |
| Typografia | Nagłówek dobry. „Zaloguj się do prototypu” (h2) za mały względem nagłówka lewej strony. | Jedna linia bazowa dla obu nagłówków. |
| Kontrast | Zgodny z WCAG (axe bez naruszeń). | Bez zmian. |
| Tło (rozeta) | Ładna na komputerze, prawie niewidoczna na telefonie; animacja rysowania to dekoracja. | Rozeta nieruchoma, mocniej wyeksponowana na komputerze, na telefonie jako cienki pas gilosza pod nagłówkiem. |
| Karty kroków po lewej | Wyglądają jak typowe ciemne karty UI (ikona w kwadracie, zaokrąglony prostokąt). | Zamienić na typografię na linii czasu: data, rzecz, następny krok; bez pudełek. |
| Ciemny panel a biały panel | Działa jako podział; na telefonie zaokrąglony biały „arkusz” na ciemnym tle to wzorzec z szablonów. | Na telefonie prosty podział poziomy bez zaokrąglenia. |
| Dane demonstracyjne | Czytelne, ale wyglądają jak ramka informacyjna systemu; „Wpisz za mnie” czerwone. | Jedna linia nad formularzem: „Konto demonstracyjne: demo@spinka.example · Spinka-2026 · Wpisz za mnie”. |
| „Jak wygląda prawdziwe logowanie?” | Biała karta z cieniem w płaskim panelu. | Zwykłe rozwinięcie tekstowe, bez karty. |
| Formularz | Dobry (stany, dostępność). | Bez zmian. |
| Przejście do aplikacji | Najsłabszy punkt (skalowanie, zniekształcenie). | Zależy od decyzji o prezentacji na komputerze (poniżej). Najprościej: logowanie ustępuje przenikaniem (200 ms), a telefon i przewodnik pojawiają się na swoim miejscu (Start ma już kaskadę). |
| Koncepcja e-mail + hasło | Działa jako demonstracja formularza. | Usługi publiczne w Polsce nie logują e-mailem i hasłem; recenzent może to uznać za generyczne „logowanie SaaS”. Patrz decyzja 3. |

---

## 5. Ruch: przegląd

**Zostaje:** wskaźnik zakładki na sprężynie; stany wciśnięcia; drgnięcie pola z błędem; ptaszek przy sukcesie;
przesuwany przełącznik „Karty / Lista”; kierunek wiadomości w rozmowie; „pisze…”; puls mikrofonu tylko w trakcie
słuchania; rosnące paski postępu; rozwijanie „Dlaczego tutaj?”; jednorazowa kaskada Startu (skrócić do 4–5 grup).

**Do usunięcia:** skalowanie panelu przy przejściu po logowaniu; podnoszenie nieklikalnych kart przy najechaniu;
rysowanie rozety; animacja startowa godła przy każdym otwarciu (jeśli wybierzemy wariant A marki: całkowicie).

**Pięć najcenniejszych poprawek:**

1. **Przejście po logowaniu** – ciągłość zamiast efektu: przenikanie i pojawienie się aplikacji na swoim miejscu, bez
   skalowania tekstu.
2. **Otwieranie dokumentu** – morfowanie karty do szczegółów już istnieje; ujednolicić czasy z tokenami (`--t-panel`,
   sprężyna) i sprawdzić powrót (karta wraca na to samo miejsce w karuzeli i na liście).
3. **Karuzela dokumentów** – mniej obrotu i wachlarza, bardziej „przekładanie dokumentów w portfelu”; ta sama sprężyna
   co reszta aplikacji; widoczna informacja „1 z 6” zostaje.
4. **Przejścia między sekcjami** – jedna reguła: zmiana zakładki = przenikanie bez przesuwu; wejście głębiej i powrót =
   krótki przesuw (16 px) w kierunku nawigacji. Obecnie są trzy różne mechanizmy (zakładki, stos, morfowanie).
5. **Odpowiedź Spinki** – „pisze…” zamienia się w odpowiedź w tym samym miejscu (bez skoku przewinięcia), źródła
   rozwijają się pod odpowiedzią.

Ruch nie jest dziś problemem produktu; problemem jest wygląd. Dalsze rundy ruchu przyniosą mniej niż porządek w stylach.

---

## 6. Słabości oczami zewnętrznego recenzenta

**Co zauważy od razu:** zmianę tożsamości (godło → Spinka → godło); morze białych kart z cieniem; czerwień w wielu
rolach; pigułki i wersaliki w każdej karcie; długi Start.

**Co zapamięta (atuty, których nie wolno zgubić):** kolejność „Wymaga Twojej uwagi” według skutków z „Dlaczego tutaj?”;
koperta jako metafora pisma; uczciwe zakończenia („nic nie zostało wysłane”); znak Spinki; nagłówek „Każda sprawa ma
następny krok”.

**Krytyczne (blokuje „profesjonalne” wrażenie):**
1. Rozjazd tożsamości i godło przy formularzu wejścia (bezpieczeństwo i spójność).
2. Brak dyscypliny tokenów (promienie, rozmiary, cienie, kolory).
3. Nadmiar pojemników, pigułek i etykiet.
4. Przejście po logowaniu.
5. Drobne usterki widoczne od razu: „Podsumow / anie”, ucięte filtry Kalendarza, podwójny postęp w kreatorze.

**Opcjonalne:** ciemny motyw; skrócenie przewodnika na komputerze; dopracowanie pustych stanów; krótsze teksty pomocnicze.

**Największy wpływ na postrzeganą jakość, przy najmniejszym koszcie:** jedna skala promieni i cieni, mniej pigułek,
łącza w kolorze tekstu, listy zamiast kart.

---

## 7. Decyzje

### A. Ocena obecnego produktu (1–10)

| Obszar | Ocena | Uzasadnienie |
|---|---|---|
| Tożsamość wizualna | **4** | Trzy tożsamości (mObywatel z godłem, Spinka, redakcyjna antykwa w Więcej); własny charakter tylko na logowaniu i w znaku Spinki. |
| UX | **7** | Mocna logika (kolejność według skutków, następny krok, uczciwe zakończenia, kreatory z podsumowaniem). Minus: długi Start, za dużo informacji na kartę, powtórzenia. |
| Nawigacja | **7** | Pięć zakładek z sensem, wyszukiwarka w Usługach. Minus: Sprawy tylko z łącza, „Więcej” przeładowane, dwa wyróżnienia w pasku. |
| Telefon | **7** | Projektowane dla telefonu, działa przy 320 px i największym tekście, cele dotyku ≥ 44 px. Minus: długość ekranów i gęstość kart. |
| Ruch | **6** | Dobra, oszczędna baza i pełne wsparcie ograniczonego ruchu. Minus: przejście po logowaniu, 3,5 s animacji startowej, niespójne mechanizmy przejść, fałszywe podnoszenie kart. |
| Logowanie | **6,5** | Najlepszy ekran na komputerze, dopracowany formularz. Minus: na telefonie traci wyróżnik, przejście do aplikacji, rozjazd marki z aplikacją. |
| Spójność | **4** | 25 promieni, 33 rozmiary pisma, 97 cieni, 65 kolorów spoza tokenów, 3 kroje, 11 przerywanych ramek. |
| Całość | **5,5** | Produkt myślowo dojrzały, wizualnie niedokończony. Najbliższy krok to porządek i jedna tożsamość, a nie nowe funkcje. |

### B. Decyzje wymagające Twojej zgody

**1. Główna tożsamość produktu**
- Opcje: A – Spinka jako produkt, mObywatel tylko w tekście; B – obecna powłoka mObywatela z godłem; C – neutralna powłoka bez marki.
- Rekomendacja: **A**.
- Dlaczego: jedna tożsamość, koniec ryzyka podszywania się przy formularzu hasła na publicznej stronie, Spinka to wkład projektu.
- Skutek wyboru B: zostaje rozjazd (logowanie bez godła, aplikacja z godłem) albo trzeba wrócić z godłem na ekran z
  hasłem, czego nie rekomenduję; ryzyko oznaczenia strony jako podejrzanej zostaje.

**2. Animacja startowa z godłem (rundy 29–34)**
- Opcje: usunąć; zastąpić krótkim (≤ 1 s) wejściem znaku Spinki; zostawić tylko w filmie na stronie projektu; zostawić jak jest.
- Rekomendacja: **zostawić tylko w filmie, w aplikacji krótkie wejście znaku Spinki albo nic**.
- Dlaczego: 3,5 s przed pierwszym ekranem i sprzeczność z decyzją 1.
- Skutek pozostawienia: najdłuższy element pierwszego wrażenia mówi „mObywatel”, a reszta „Spinka”.

**3. Koncepcja logowania**
- Opcje: zostawić e-mail i hasło (jak teraz); „Wejście do prototypu” z jednym przyciskiem i formularzem jako drugą drogą;
  formularz bez hasła (np. kod konta demonstracyjnego).
- Rekomendacja: **zostawić e-mail i hasło**, uporządkować wizualnie (sekcja 4).
- Dlaczego: to był Twój wymóg, formularz jest dobrze zrobiony i przetestowany, a jawne konto demonstracyjne rozwiązuje uczciwość.
- Skutek alternatywy: prostsze wejście i bliżej realiów usług publicznych, ale tracimy pokaz jakości formularza.

**4. Model prezentacji na komputerze**
- Opcje: telefon w ramce z przewodnikiem (jak teraz) i logowanie dopasowane do tej sceny; pełnoekranowa aplikacja webowa
  na komputerze; logowanie pełnoekranowe, aplikacja w ramce (jak teraz).
- Rekomendacja: **telefon w ramce z przewodnikiem, a logowanie jako ta sama scena** (lewa część jako przewodnik /
  redakcja, w miejscu telefonu formularz; po zalogowaniu w tym samym miejscu pojawia się aplikacja).
- Dlaczego: to koncepcja aplikacji mobilnej na konkurs; przejście staje się naturalne (zmienia się zawartość „telefonu”,
  nie cały świat).
- Skutek pełnej aplikacji webowej: duży projekt układów na szeroki ekran, którego konkurs nie wymaga.

**5. Kierunek wizualny „de-slop”**
- Opcje: ewolucja „papier urzędowy” (sekcja 2); tylko porządek tokenów bez zmian kompozycji; nowy system od zera.
- Rekomendacja: **ewolucja „papier urzędowy”**.
- Dlaczego: największy zysk jakości przy zachowaniu działającej logiki i testów.
- Skutek „tylko tokeny”: spójniej, ale nadal „morze kart”. Skutek „od zera”: ryzyko utraty tego, co działa, i kilka rund pracy.

**6. Kroje pisma**
- Opcje: zostawić trzy; Atkinson do wszystkiego + Poltawski tylko w nazwie Spinki; Atkinson + IBM Plex, bez Poltawskiego.
- Rekomendacja: **Atkinson Hyperlegible Next jako jedyny krój interfejsu (nagłówki też), Poltawski Nowy tylko w znaku
  słownym Spinki i nagłówku rozmowy**.
- Dlaczego: Atkinson jest projektowany pod czytelność (dobry dla usług publicznych), mniej pobieranych krojów, jeden głos.
- Skutek pozostawienia IBM Plex: nic się nie psuje, ale hierarchię dalej buduje mieszanka krojów zamiast rozmiaru.

**7. Rola czerwieni**
- Opcje: czerwień dla akcji głównej i marki (bez łączy, bez stałego wyróżnienia zakładki Spinka); czerwień tylko dla
  marki, akcja główna w grafitowym granacie; bez zmian.
- Rekomendacja: **czerwień dla jednej akcji na ekranie i znaku marki; łącza w kolorze tekstu; zakładka Spinka
  wyróżniona tylko kształtem, czerwona dopiero gdy aktywna**.
- Dlaczego: biało-czerwony akcent buduje „swojskość” usług publicznych, ale tylko gdy jest rzadki.
- Skutek granatowej akcji: spokojniej, ale produkt traci jedyny ciepły akcent i zbliża się do „SaaS”.

**8. Publikacja**
- Opcje: scalić `badania-ux` do `main` teraz; po rundzie porządkowej; nigdy (gałąź jako wariant).
- Rekomendacja: **po rundzie porządkowej i po decyzjach 1–2**.
- Dlaczego: obecny stan publikuje formularz hasła obok godła w nagłówku aplikacji.

### C. Rekomendowany kierunek następnej iteracji

**Zmienić:**
- Jedna tożsamość Spinki w nagłówku, na wejściu, w pustych stanach i na kopertach (pieczęć ze znakiem Spinki zamiast godła).
- Styl „papier urzędowy”: listy z liniami zamiast kart, karty tylko dla obiektów (dokument, koperta, sprawa w szczegółach).
- Tokeny: promienie 6/12/20, jeden cień, skala pisma 5 rozmiarów, kolory tylko z tokenów.
- Start krótszy: stan + 3 sprawy „Wymaga uwagi” + pytanie do Spinki + jedna linia „Sprawy w toku (2) ›” + portfel
  dokumentów w jednym rzędzie. Skróty zostają (4).
- Kreator: jeden wskaźnik postępu (tekst „Krok 2 z 6: Dokumenty” + cienki pasek).
- Więcej: profil, moduły, ustawienia; „O prototypie” jako osobny ekran.
- Logowanie: zmiany z sekcji 4 i przejście zgodne z decyzją 4.

**Nie ruszać:** logiki kolejności spraw i „Dlaczego tutaj?”; kopert jako metafory; kreatorów (poza wskaźnikiem kroków);
uczciwych oznaczeń prototypu; dostępności (duży tekst, wysoki kontrast, tryb uproszczony, klawiatura); zakładki Usługi
i wyszukiwarki; przełącznika „Karty / Lista”; formularza logowania; testów.

### D. Plan wdrożenia według priorytetów

**1. Do naprawienia (must fix)**
1. Tożsamość według decyzji 1 i 2 (nagłówek, wybór osoby, koperty, animacja startowa).
2. Przejście po logowaniu według decyzji 4 (bez skalowania panelu).
3. Usunięcie podnoszenia nieklikalnych kart przy najechaniu.
4. Kreator: jeden wskaźnik postępu, bez łamania „Podsumowanie”.
5. Kalendarz: ucięte filtry (wskazanie przewijania albo zawijanie); usunięcie powtórzonej pigułki „Termin z danych sprawy”.
6. Tokeny promieni, cieni, rozmiarów pisma i kolorów (bez zmiany kompozycji, jako fundament).

**2. Duży wpływ (high-impact refinement)**
1. Listy zamiast kart w Usługach, Więcej, Skrzynce, Płatnościach, Kalendarzu; bez zabarwionych kwadratów ikon.
2. Pigułki tylko dla statusów decyzyjnych; wersaliki i przerywane ramki usunięte.
3. Krótszy Start (jak w sekcji C).
4. Czerwień według decyzji 7; łącza w kolorze tekstu.
5. Logowanie: telefon (przykład sprawy w wersji kompaktowej, prosty podział), dane demonstracyjne w jednej linii,
   kroki po lewej jako typografia, rozeta nieruchoma.
6. Kroje według decyzji 6.
7. Ujednolicone przejścia między sekcjami i spokojniejsza karuzela dokumentów (sekcja 5, punkty 2–4).

**3. Opcjonalne dopracowanie**
1. Ciemny motyw (oficjalna aplikacja go ma).
2. Odpowiedź Spinki bez skoku przewinięcia, rozwijane źródła.
3. Puste stany: jedno zdanie, jedna akcja.
4. Krótszy przewodnik na komputerze, w tym samym stylu co logowanie.
5. Test z czytnikiem ekranu (NVDA, VoiceOver) przed pokazem.

**4. Nie warto**
- Więcej animacji (paralaksa, tła w ruchu, orby, połyski, karty 3D, konfetti).
- Logowanie dwuetapowe, OTP, logowanie przez Google/Facebook.
- Pełna aplikacja webowa na szeroki ekran.
- Ilustracje i maskotka Spinki poza istniejącym znakiem.
- Nowe moduły i funkcje przed uporządkowaniem wyglądu.
- Weryfikacja dokumentu kodem QR (udawałaby urzędowe potwierdzenie tożsamości).

### E. Rekomendacja końcowa

Gdyby to był mój produkt, przed uznaniem interfejsu za skończony zrobiłbym cztery rzeczy i nic więcej:

1. **Jedna tożsamość: Spinka.** Bez godła i bez napisu „mObywatel” w aplikacji; mObywatel Challenge tylko w tekście.
2. **Porządek zamiast ozdób:** tokeny, listy zamiast kart, połowa pigułek i etykiet mniej, czerwień tylko dla jednej akcji.
3. **Logowanie jako część tej samej sceny** co aplikacja, z prostym przejściem.
4. **Usunięcie usterek widocznych od razu** (kreator, Kalendarz, fałszywe podnoszenie kart).

Nie dodawałbym żadnych nowych funkcji ani animacji, dopóki te cztery punkty nie są zrobione.

---

## Decyzje potrzebne przed następnym etapem

1. Tożsamość: Spinka jako produkt (A), obecna powłoka mObywatela (B) czy neutralna powłoka (C)?
2. Animacja startowa z godłem: usunąć z aplikacji (zostaje w filmie), zastąpić krótkim wejściem znaku Spinki, czy zostawić?
3. Logowanie: zostaje e-mail i hasło (rekomendacja) czy prostsze „Wejście do prototypu”?
4. Komputer: logowanie jako ta sama scena co telefon z przewodnikiem (rekomendacja), czy pełnoekranowa strona jak teraz?
5. Kierunek wizualny: ewolucja „papier urzędowy” (rekomendacja), sam porządek tokenów, czy nowy system?
6. Kroje: Atkinson jako jedyny krój interfejsu + Poltawski tylko w nazwie Spinki (rekomendacja)?
7. Czerwień: tylko jedna akcja na ekranie i znak marki (rekomendacja)?
8. Publikacja: scalić do `main` po rundzie porządkowej (rekomendacja)?
