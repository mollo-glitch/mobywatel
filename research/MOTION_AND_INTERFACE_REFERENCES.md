# Ruch, który coś znaczy: referencje interfejsu dla Spinki

*Dokument badawczy. Referencje ruchu, interfejsu i kompozycji dla nieoficjalnego prototypu usług obywatelskich „Spinka”. Wszystkie źródła odwiedzone 2026-11-25. Synteza trzech notatek z katalogu `research/notatki/Ruch i interfejs/` (kolekcje_interfejsow.md, ruch.md, kompozycja.md).*

Z dwudziestu serwisów naprawdę przydatnych jest siedem: **Mobbin** (wdrożone ekrany logowania, pasków zakładek, portfeli i wyszukiwania), **Rare UI** (dokładne wartości sprężyn, potrząśnięcia błędu i rysowania „ptaszka”, czytane z kodu repozytorium), **60fps.design** (słownik ruchu i cztery snippety SwiftUI z dokładnymi czasami), **Refero Styles** (redakcyjne systemy finansowe z jednym akcentem), **21st.dev** (wzorce przepływu logowania, nie efekty), **Bencho** (konkretne krzywe przycisków) i **fffuel** (lekkie wzory SVG jako punkt wyjścia do własnego tła). Wszystkie dobre źródła mówią to samo: ruch ma być krótki, prawie bez odbicia i wywołany przez czynność użytkownika. Główny ruch to sprężyna około 0,35 s z tłumieniem około 0,88. Zależne elementy wchodzą kaskadą co 45 ms, wyjścia są 2–3 razy szybsze od wejść, a przy ograniczonym ruchu zostaje krótkie przenikanie albo nic. Tła i elementy dekoracyjne, które ruszają się same, w żadnym źródle nie pomagają w zadaniu: orby, połysk, konfetti, karuzele, obroty 3D, glassmorphism, fioletowe gradienty. Prototyp Spinki już przenosi te wartości (wskaźnik zakładki na krzywej `linear()` przeliczonej ze sprężyny SwiftUI, potrząśnięcie [0, −5, 4, −2, 0] px w 320 ms, jednorazowa kaskada na Starcie), ale niczego nie kopiuje z kodu. Rare UI ma licencję MIT + Commons Clause + Attribution, więc bierzemy z niej liczby i pomysły, a nie pliki. Najważniejsze ograniczenie: **żadnego nagrania ruchu z 60fps nie obejrzano**, bo CDN wideo był zablokowany. Saaspo, Designeer, strony rareui.com, podglądy 21st.dev i generator Haikei pozostały niedostępne, więc część wniosków stoi na kodzie i opisach, nie na obrazie.

## Co udało się obejrzeć, a co nie

Dostęp był nierówny i to wpływa na pewność. Strony otwierano w Playwright (Chromium, 1440×1000 lub 1440×900) i curl-em, bez logowania i bez zakładania kont. Kilka CDN-ów z grafikami (bytescale.mobbin.com, curated-images.b-cdn.net, layers-r2.com) zaczęło działać dopiero po dodaniu ich do listy dozwolonych hostów środowiska za zgodą użytkownika. Skala pewności: **H** oznacza, że rzecz widziano na zrzucie albo przeczytano w kodzie lub obliczonym CSS, **M** to tekst interpretowany albo pojedyncza klatka, **L** to tylko pośrednie dowody.

| Serwis | Status dostępu | Metoda | Pewność |
|---|---|---|---|
| mobbin.com | Częściowy: publiczne siatki (ok. 50 ekranów na kategorię), bez pełnych flowów | Playwright, zrzuty; robots.txt i sitemap (3471 adresów) | H dla zrzutów |
| screenlane.com | Niedostępny jako serwis: 301 na pageflows.com, Page Flows nie przeglądano | curl | H dla przekierowania |
| apppshot.xyz | Strona tak, obrazy nie (CDN Apple `is1-ssl.mzstatic.com` zablokowany) | Playwright | H dla opisu, brak obrazów |
| sortui.dev | Dostępny, komponenty działają na żywo | Playwright | H (animacja kursora OTP: L) |
| insposite.com | Dostępny, ale to katalog linków bez przykładów UI | Playwright | H |
| saaspo.com | Zablokowany: Vercel Security Checkpoint 429, „Code 21” | curl, Playwright; tylko wyniki wyszukiwarki | L |
| curated.design | Dostępny (strony marketingowe fintechów, nie ekrany aplikacji) | Playwright | H |
| layers.to | Częściowy: ok. 24 wyniki publicznie, wideo „Same-page login” bez klatek | Playwright | H/M |
| 60fps.design | HTML tak, wideo nie (`video.gumlet.io` 403); przeczytane 4 z 32 snippetów | Playwright, curl | H dla tekstu i kodu snippetów, brak wideo |
| designeer.xyz | Zablokowany przez Cloudflare; czytelne tylko llms.txt i llms-full.txt | curl, Playwright | H dla llms.txt |
| rareui.com | Zablokowany: Vercel Checkpoint 429 na wszystkich stronach komponentów | Playwright | H dla blokady |
| rare-ui (GitHub) | Dostępny: płytki klon, HEAD `0e9f0ef` z 2026-11-21; kod czytany, nieuruchamiany; klatki z MP4 przez ffmpeg | git, ffmpeg | H z kodu, M z klatek |
| styles.refero.design | Strony tak, miniatury nie; treść DESIGN.md jest interpretacją Refero | Playwright, `getComputedStyle` | H dla strony, M dla treści |
| piixpal.dvkk.dev | Dostępny | Playwright, `document.getAnimations()` | H |
| supply.madebyoversight.com | Strona tak, podglądy sekcji nie | Playwright | H |
| bencho.dev | Strona główna tak, wnętrza bloków nie (adresy `/blocks/...` renderowały siatkę) | Playwright, obliczony CSS | H |
| stickitupx.com | Dostępny | Playwright | H |
| haikei.app | Marketing, generatory, cennik i regulamin tak; aplikacja `app.haikei.app` zablokowana | Playwright | H/M |
| fffuel.co | Dostępny, w tym generatory i licencja | Playwright, pomiar DOM | H |
| 21st.dev | Opisy, kod demo i licencje tak; `cdn.21st.dev` zablokowany (zero podglądów), źródło za kontem (403); jeden plik MIT z GitHuba | Playwright, curl | H dla tekstu, brak obrazu |

Zrzuty ekranu leżą w ulotnym katalogu roboczym sesji (`/tmp/claude-0/-home-user-mobywatel/24486ad4-283a-5470-aea6-5ed5f510060c/scratchpad/ref/`). Jeśli mają przetrwać, trzeba je skopiować.

## Referencje według serwisu

Każdy przydatny serwis opisano w pięciu wymiarach: wyróżnik, ruch, naturalność, co adaptujemy, czego unikamy. Serwisy, które niewiele dały, zebrano na końcu w jednym podrozdziale.

### Mobbin: najlepsze źródło wdrożonych wzorców, ale bez ruchu

**Wyróżnik.** To jedyna kolekcja w zestawie z setkami prawdziwych, wdrożonych ekranów natywnych, otagowanych wzorcami („Login”, „Text Field”, „Bottom Sheet”) i podpisanych nazwą aplikacji ([Mobbin: login](https://mobbin.com/explore/mobile/screens/login)). Dla Spinki liczą się kategorie logowania, OTP, pasków zakładek, portfeli, wyszukiwania i ekranów powitalnych ([Mobbin: sitemap](https://mobbin.com/sitemap.xml)).

**Ruch.** Publiczne siatki pokazują pojedyncze klatki. Przejść między krokami logowania, przesuwania wskaźnika zakładki ani rozsuwania stosu kart nie widać.

**Naturalność.** Wynika z układu, nie z animacji. Ekran zadaje jedno pytanie, główny przycisk siedzi tuż pod polem albo nad klawiaturą, a ścieżka awaryjna jest zawsze widoczna. Revolut ma „Lost access to my email”, Google „Try another way”, Viator „Email me” ([Mobbin: login](https://mobbin.com/explore/mobile/screens/login)).

**Co adaptujemy.** Pasek 4–5 zakładek z ikoną i podpisem, w którym stan aktywny ma dwa sygnały (kolor i wypełnienie albo tło). Kontekstowy pasek akcji nad treścią jak w Vipps („Send / Request / Scan / Show QR”) ([Mobbin: tab bar](https://mobbin.com/explore/mobile/ui-elements/tab-bar)). Karta pełnej szerokości z nazwą, jednym zdaniem statusu i najwyżej dwiema akcjami jak w KakaoBank. Wiersz „2 z 5 kroków” z pierścieniem jak w Plum ([Mobbin: wallet balance](https://mobbin.com/explore/mobile/screens/wallet-balance), [Mobbin: bank app](https://mobbin.com/explore/mobile/screens/bank-app)). Wyszukiwarka z zakresami, wynikami w sekcjach z „Zobacz wszystkie” i chipami podpowiedzi w pustym stanie jak w stoic. i Nextdoor ([Mobbin: search](https://mobbin.com/explore/mobile/screens/search)). Wejście bez konta („Continue as guest”) jak w aplikacji On ([Mobbin: welcome](https://mobbin.com/explore/mobile/screens/welcome-get-started)).

**Czego unikamy.** Logowania społecznościowego, czerwieni jako koloru głównego przycisku (Netflix, Todoist, TIDE), przycisków wyszarzonych bez wyjaśnienia (Tabby, Keeta), pasków z samymi ikonami (On), sześciu zakładek z mikropodpisami wersalikami (Origin, Swiggy), estetyki 3D monet i krypto oraz reklam w wynikach.

### SortUI: stany pól pokazane na żywo

**Wyróżnik.** Kit Figma z biblioteką React na shadcn/ui, z komponentami działającymi na stronie ([SortUI](https://sortui.dev/)).

**Ruch.** Input OTP ma według opisu „caret animation, and paste support”. Animacji nie obejrzano jako wideo ([SortUI: Input OTP](https://sortui.dev/docs/components/input-otp)).

**Naturalność.** Każda złamana reguła ma osobny komunikat pod polem, a etykieta i ramka zmieniają kolor razem ([SortUI: Field](https://sortui.dev/docs/components/field)). Użytkownik od razu wie, co poprawić.

**Co adaptujemy.** Komunikat na każdą regułę osobno, czerwoną etykietę razem z ramką, tekst pomocniczy pod polem. Do tego, bo kolor nie może być jedynym sygnałem, ikonę i słowny prefiks błędu.

**Czego unikamy.** Sześciu osobnych komórek OTP. Wyglądają dobrze, ale gorzej działają z czytnikami ekranu i wklejaniem niż jedno pole z `autocomplete="one-time-code"`.

### Layers: koncepty, nie sprawdzone wzorce

**Wyróżnik.** Duży zbiór konceptów od projektantów: wyszukiwanie „login” daje 1013 wyników z rozbudowanymi filtrami, publicznie widać około 24 ([Layers: login](https://layers.to/search?q=login)).

**Ruch.** „Same-page login” (Zedsy) to wideo, w którym panel logowania rozwija się nad stroną bez przechodzenia na podstronę. Przebiegu animacji nie zweryfikowano ([Layers: Same-page login](https://layers.to/layers/clz14dbfe000cl80dro3jlu0h-same-page-login)).

**Naturalność.** Logowanie w tym samym kontekście nie zrywa ciągłości. Tylko tyle można odczytać z miniatury.

**Co adaptujemy.** Ideę, że logowanie nie musi zabierać użytkownika w inne miejsce, oraz układ split-screen widoczny w miniaturach.

**Czego unikamy.** Neonowej poświaty w pionowe smugi i gradientowych przycisków z konceptu dla firmy tradingowej ([Layers: Login Screen – Alternative ID](https://layers.to/layers/cm6s7b7qp000wjo0byzd0o7qh-login-screen-alternative-id)), glassmorphismu na granatowym gradiencie i skrótu klawiszowego „L”, który na telefonie nic nie znaczy.

### Curated: jedno zdanie o zaufaniu, które warto zapamiętać

**Wyróżnik.** Galeria 159 stron finansowych z tezą: „Trust is the brief, and there are two schools: look like a bank, or look nothing like one” ([Curated: finance](https://curated.design/inspiration/finance/)). Kategoria „Mobile Apps” to strony WWW aplikacji, nie ich ekrany ([Curated: mobile apps](https://curated.design/inspiration/mobile-apps/)).

**Ruch.** Nie badano.

**Naturalność.** Nie dotyczy.

**Co adaptujemy.** Tezę o „dwóch szkołach”. Spinka jako koncept nieoficjalny nie może wyglądać jak urzędowy mObywatel, a zaufanie ma budować spokojem i przejrzystością, nie godłem i barwami narodowymi.

**Czego unikamy.** Traktowania stron marketingowych jako wzoru dla ekranów aplikacji.

### 60fps.design: słownik ruchu i cztery przepisy z dokładnymi liczbami

**Wyróżnik.** Biblioteka 2150 nagrań ruchu z 499 aplikacji iOS, otagowanych gestami, wzorcami, efektami i elementami ([60fps](https://60fps.design)). Strony ujęć mają długie opisy choreografii, więc dobrze nadają się do nazywania ruchu w briefach. Przykład to „Peaks Card Scale Morph”, w którym ciemny modal zwija się w kartę, a otoczenie dopiero potem „fade and settle into view with smooth spring easing” ([60fps: Peaks](https://60fps.design/shots/peaks-card-scale-morph-interaction)). Większość filtrów jest za paywallem PRO ([60fps: Shared Element](https://60fps.design/shots/filter/shared-element)).

**Ruch.** Darmowe snippety SwiftUI mają wspólny przepis. Główny ruch to sprężyna `spring(response: 0.35, dampingFraction: 0.88)`, w komentarzu „A fast expansion followed by a short, quiet settle” ([60fps: cancel → confirm](https://60fps.design/snippets/cancel-button-expand-to-confirm-interaction)). Treść zależna startuje 100 ms później, elementy listy co 45 ms na sprężynie 0,25/0,83, a ukrywanie trwa 0,06 s ([60fps: dropdown morph](https://60fps.design/snippets/dropdown-menu-expand-morph-interaction)). Przy ograniczonym ruchu zostaje `easeOut` 0,12–0,15 s, a geometria przeskakuje od razu do stanu końcowego.

**Naturalność.** Daje ją kilka rzeczy naraz: sprężyna prawie bez przestrzelenia, wyjścia szybsze od wejść, ruch tylko tej części, która się zmienia, i szybka pierwsza reakcja. Snippet „Subscribe” zostawia wspólne litery w miejscu i przesuwa tylko końcówkę napisu ([60fps: subscribe](https://60fps.design/snippets/subscribe-button-change-interaction)). Snippet wykresu reaguje w 0,12 s, czyli „within roughly seven frames” ([60fps: graph scrub](https://60fps.design/snippets/graph-scrub-highlight-glow-interaction)). W zakładkach Airbnb przełącznik jest sprężysty, ale treść tylko przenika („clean fade transitions”) ([60fps: Airbnb tabs](https://60fps.design/shots/airbnb-tactile-tab-button-interaction)).

**Co adaptujemy.** Sprężynę 0,35/0,88 przeliczoną na CSS `linear()`, kaskadę 45 ms, opóźnienie treści zależnej o około 100 ms, wskaźnik zakładki, który „jedzie”, przy treści, która tylko przenika, i ścieżkę ograniczonego ruchu, która skraca animację zamiast usuwać każdą informację zwrotną.

**Czego unikamy.** Całej warstwy „świętowania” i zabawy, którą serwis sam pokazuje. Sukces według 60fps to „spring physics, confetti explosions, and scale animations” ([60fps: Success State](https://60fps.design/shots/filter/success-state)). Błąd to wiggle Duolingo i „sudden shakes and scaling text” ([60fps: Error State](https://60fps.design/shots/filter/error-state)). Ładowanie to maszyna losująca CRED ([60fps: Loading](https://60fps.design/shots/filter/loading)). Do tego samoczynnie przewijany stos kart CRED Autopay ([60fps: CRED](https://60fps.design/shots/cred-autopay-bills-stack-animation)), obrót karty 3D Revolut ([60fps: Revolut](https://60fps.design/shots/revolut-card-ready-animation)) i pulsujące orby głosowe ([60fps: Voice](https://60fps.design/shots/filter/voice)).

### Rare UI i repozytorium rare-ui: mikrointerakcje z dokładnymi liczbami

**Wyróżnik.** Rejestr shadcn z małymi, precyzyjnymi mikrointerakcjami na bibliotece `motion`. Każdy komponent deklaruje obsługę `prefers-reduced-motion` ([README](https://github.com/swamimalode07/rare-ui/blob/main/README.md)). Strony rareui.com były zablokowane, ale kod i metadane dokumentacji w repozytorium dają więcej niż sama strona: wartości stałych i komentarze autora, który wyjaśnia, dlaczego je wybrał ([lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts)).

**Ruch.** Te same tokeny wracają w wielu plikach. Krzywa wyjścia `[0.22, 1, 0.36, 1]` występuje w czterech plikach, m.in. w [task-list.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/task-list.tsx) i [scroll-progress.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/scroll-progress.tsx). Krzywa iOS `[0.32, 0.72, 0, 1]` pochodzi z [delete-button.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/delete-button.tsx). Sprężyny dotyku trwają około 0,25 s przy bounce 0,3. Menu zamyka się szybciej i bez odbicia (OPEN 0,42/0,14, CLOSE 0,36/0,06) ([model-picker.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/model-picker.tsx)). Błąd w OTP to potrząśnięcie `[0, -5, 4, -2, 0]` px przez 0,32 s, pomijane przy ograniczonym ruchu, z czerwonym obramowaniem po 150 ms ([otp-input.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/otp-input.tsx)). Sukces w toaście to rysowanie kreski przez 0,3 s z opóźnieniem 0,1 s. Spinner znika w 0,14 s (`easeIn`), potem kafel daje „one small bump” `[1, 1.08, 1]` przez 0,4 s ([toast.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/toast.tsx)).

**Naturalność.** Autor komentuje, dlaczego ruch wygląda dobrze. Ikona w toaście czeka na większość wjazdu („sonner's enter slide is 400ms, so the icon waits for most of it before popping in”). Kafel jest „critically damped, so the tile eases in without the glyph's bounce” ([toast.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/toast.tsx)). Stany nie nachodzą na siebie: najpierw spinner wychodzi, dopiero potem wchodzi sukces.

**Co adaptujemy.** Wartości, nie kod. Potrząśnięcie błędu, sekwencję „najpierw wyjście spinnera, potem sukces”, rysowanie ptaszka przez `stroke-dashoffset`, kaskadę słów w czacie (`delay = min(n * 16, 60)` ms w czystym WAAPI w [streaming-response.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/streaming-response.tsx), ale bez kosztownego rozmycia) oraz wzorzec `aria-live="polite"` przy zmianach stanu.

**Czego unikamy.** Dzwonka, który „keeps swinging for a bit” (sztywność 220, tłumienie 10) ([notification-bell.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/notification-bell.tsx)), ikon wchodzących z obrotem i rozmyciem oraz nieskończonych pętli „thinking” w statusie AI ([ai-status.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/ai-status.tsx)).

#### StepPlayer: wskaźnik kroków, który rośnie w pasek

**Wyróżnik.** „An iOS-style stepped progress track with a play, pause and replay control. The active step stretches into a bar that fills as it plays” ([lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts)).

**Ruch.** Szerokość kropka ⇄ pasek animuje sprężyna 0,42 s z bounce 0,14. Morf play ⇄ pauza to 0,32/0,22. Przycisk przy dotknięciu zmniejsza się do 0,88 (sprężyna 0,25/0,3). Przejście do ikony replay to przenikanie 0,26 s na `[0.32, 0.72, 0, 1]` ze skalą od 0,82 ([step-player.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/step-player.tsx)). Klatki z dema potwierdzają pasek wypełniany od lewej i podpis „Step 1 of 5” ([stepplayer.mp4](https://github.com/swamimalode07/rare-ui/blob/main/public/componentdemos/stepplayer.mp4)).

**Naturalność.** Morf zachowuje ciągłość kształtu: trójkąt dzieli się na dwie belki. Tam, gdzie morf wyglądałby źle, autor używa przenikania i pisze to wprost: „replay has no sensible vertex match, so it cross dissolves instead”. Pole trafienia ma co najmniej 44 px, a ścieżka ma `aria-current="step"` i etykietę „Step n of N” (ten sam plik).

**Co adaptujemy.** Wskaźnik postępu sprawy wieloetapowej („Krok 2 z 4”). Wypełnianie jako `scaleX` z `animation-play-state` zamiast pętli rAF, przenikanie dwóch ułożonych na sobie ikon zamiast morfu ścieżki SVG, minimalne pole dotyku 44 px.

**Czego unikamy.** Automatycznego przechodzenia kroków. Jeśli już jest, musi mieć widoczną pauzę (WCAG 2.2.2). Unikamy też skali 0,88 na szerokich przyciskach, bo ona jest przeznaczona dla małych okrągłych.

#### GridReveal: uczciwe tempo postępu

**Wyróżnik.** Stan ładowania obrazu na canvasie: siatka dzieli największą komórkę na pół, aż powstanie obraz ([lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts)).

**Ruch.** Postęp zbliża się wykładniczo do sufitu `HOLD = 0.9` („hold short of the end so the run can never finish before the image does”). Podział zatrzymuje się na `WAIT_CAP = 0.72`. Pigułka statusu zmienia podpis przenikaniem 0,28 s ([grid-reveal.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/grid-reveal.tsx)).

**Naturalność.** Pasek nie kłamie: nigdy nie pokazuje końca, zanim dane naprawdę przyjdą. Pętla zatrzymuje się poza ekranem dzięki IntersectionObserver („no reason to animate a frame nobody is looking at”) i po zakończeniu animacji (ten sam plik).

**Co adaptujemy.** Wzór `p = 0.9 * (1 - exp(-t / szacunek))` dla wolnych operacji „urzędowych”, pigułkę statusu ze zmieniającym się podpisem (z `aria-live`, którego GridReveal sam nie ma) i zatrzymywanie pętli poza ekranem.

**Czego unikamy.** Mozaiki ze 180 komórek i nieskończonego połysku na tekście (1,6 s, `repeat: Infinity`).

#### FluidOrb: wzorzec do odrzucenia

**Wyróżnik.** Orb WebGL „inspired by ChatGPT's voice mode”, którego plamy koloru „drift… on their own… with no interaction required” ([lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts)).

**Ruch.** Shader z szumem fbm, czas spowolniony (`u_time * 0.22`), renderowanie w każdej klatce. Ograniczony ruch jest odczytywany tylko raz, bez nasłuchu zmian. Nie ma IntersectionObservera, więc orb renderuje się także poza ekranem, a canvas nie ma roli ani etykiety ([fluid-orb.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/fluid-orb.tsx)).

**Naturalność.** Brak. Ruch nic nie znaczy, bo nie odpowiada na żadne działanie użytkownika.

**Co adaptujemy.** Najwyżej logikę koloru (światło od góry, biel do tinty) jako statyczny `radial-gradient`. Ruch, jeśli w ogóle, powinien wynikać z poziomu mikrofonu i kończyć się, gdy użytkownik przestaje mówić.

**Czego unikamy.** Ciągłego ruchu otoczenia, który zużywa baterię i rozprasza.

### Refero Styles: redakcyjne systemy z jednym akcentem

**Wyróżnik.** Katalog stylów, z których każdy opisuje jedna metafora materiałowa i jeden akcent, np. „Typeset terminal on white paper” albo „midnight precision instrument” ([Refero Styles](https://styles.refero.design)). Sama strona łączy szeryf kalice 64px/400 z bezszeryfowym neueMontreal 16px/530. Strony stylów mają układ split: z lewej podgląd i opis, z prawej tokeny w monospace ([Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e)).

**Ruch.** Przy ładowaniu działa tylko etykieta obracająca się co 10 s. Ramp opisuje swój ruch jako „moderate and utility-focused rather than decorative” ([Refero: Ramp](https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825)).

**Naturalność.** Spokój osiągnięty środkami statycznymi: wyrównanie do lewej, cienkie linie zamiast cieni, jeden akcent tylko tam, gdzie dzieje się coś ważnego.

**Co adaptujemy.** Zasady, nie palety marek. Jeden akcent używany oszczędnie (u Steep peach „at most once per page”). Ciemne powierzchnie jako rama dla jasnej treści, jak u Brex: „hard light/dark bookend” ([Refero: Brex](https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b)). Jeden przycisk wypełniony plus link tekstowy, nigdy dwa wypełnione obok siebie, jak u Wise ([Refero: Wise](https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc)). Cień tylko dla jednego „pływającego artefaktu” (Steep).

**Czego unikamy.** Traktowania tych arkuszy jako autorytetu. Refero sam pisze, że dane są „interpreted” i że przykłady HTML to „reconstructions”. W tekście są sprzeczności: u Wise limonka ma nie być kolorem głównego CTA, a jednocześnie ma być używana „exclusively for primary action fills”.

### Supply (Oversight): ramka „bezel” i dwutonowy nagłówek

**Wyróżnik.** Zagnieżdżony panel: biała ramka zewnętrzna z cienką szczeliną wokół jasnoszarego panelu wewnętrznego. Dwutonowy nagłówek: „Premium website templates,” w szarości i „ready for Claude.” w czerni, złożony krojem Tasa Orbiter 52px/500 ([Oversight Supply](https://supply.madebyoversight.com)).

**Ruch.** Przy ładowaniu nie działa żadna animacja CSS.

**Naturalność.** Głębia bez szkła i gradientów. Mocny cień dostaje tylko stos przechylonych kart szablonów.

**Co adaptujemy.** Dwutonowy nagłówek (z kontrolą kontrastu szarej części), cień zarezerwowany dla jednego obiektu, przyciemnione tinty zamiast nasyconych wypełnień w chipach statusu.

**Czego unikamy.** Promieni 24–28 px i pomarańczowej poświaty pod przyciskiem. Szablonów, bo są płatne.

### Bencho: krzywe przycisków zmierzone z CSS

**Wyróżnik.** Biblioteka bloków interakcji z hasłem „Alive to the touch — Every block answers your hand”. Pola kropek półtonowych wchodzą od krawędzi, ale omijają tekst ([Bencho](https://bencho.dev/)).

**Ruch.** Zmierzone w obliczonym CSS: `hero-rise` 620 ms na sześciu elementach (kaskada), `block-in` 420 ms. Przyciski główne mają `transform 0.24s cubic-bezier(0.28, 1.3, 0.36, 1)`, czyli lekkie przestrzelenie, a inne `scale 0.16s cubic-bezier(0.22, 1, 0.36, 1)` ([Bencho](https://bencho.dev/)).

**Naturalność.** Wciśnięcie reaguje szybko (160–240 ms), a przestrzelenie jest tak małe, że czyta się jako „sprężystość”, nie jako podskok.

**Co adaptujemy.** Rząd wielkości reakcji na dotyk (120–240 ms) i górną granicę kaskady wejścia: 620 ms to maksimum, bezpieczniej 300–450 ms.

**Czego unikamy.** Kart 28 px na 6% tincie i animacji barwy banera trwającej 8 s.

### fffuel: generatory jako wzór, nie jako źródło plików

**Wyróżnik.** Około 60 darmowych generatorów SVG ([fffuel](https://www.fffuel.co/)). Domyślna fala sssurf zmierzona w DOM ma około 1,3 KB ([fffuel sssurf](https://www.fffuel.co/sssurf/)). Siatka kropek ooorganize ma około 8 KB, kafluje się bez szwów, a domyślnie jest fioletowa ([fffuel ooorganize](https://www.fffuel.co/ooorganize/)).

**Ruch.** Brak. To grafiki statyczne.

**Naturalność.** Nie dotyczy, ale fffuel uczciwie ostrzega przed kosztem filtrów: gggrain „can require a lot from the CPU to render” i poleca rasteryzację ([fffuel gggrain](https://www.fffuel.co/gggrain/)).

**Co adaptujemy.** Klasy teł nadające się do spokojnego interfejsu: siatkę kropek albo linii na 4–8% jako ręcznie napisany `<pattern>` (kilkaset bajtów zamiast 8 KB), jedną falę albo pas schodków i ewentualnie ziarno do 5%, zrasteryzowane.

**Czego unikamy.** Bezpośredniego wklejania wygenerowanych plików do publicznego repozytorium (patrz „Licencje”) oraz filtrów SVG liczonych na żywo.

### 21st.dev: wzorce przepływu logowania, a nie efekty

**Wyróżnik.** Katalog komponentów, w którym sign-in dzieli się na dwie grupy: efekty (Liquid Glass, Smoke, światła biegnące po ramce) i dobrze opisane przepływy ([21st.dev: sign-in](https://21st.dev/community/components/s/sign-in)). Strona główna stoi na lawendowo-niebieskim rozmytym gradiencie ([21st.dev](https://21st.dev/)).

**Ruch.** Identifier First Login: „detection waits 400ms after your last edit, or happens immediately on Enter or blur”, a wybrana metoda dostaje „brief in-button progress and disabled alternatives” bez przesuwania układu ([21st.dev: Identifier First Login](https://21st.dev/@dhxwhy/components/identifier-first-login)). Number Match ma pierścień odliczania (SVG `pathLength={1}`). Przy ograniczonym ruchu następne żądanie przychodzi po 300 ms zamiast 1400 ms ([NumberMatchSignIn.tsx](https://raw.githubusercontent.com/ham7a311/Vitrine/main/src/registry/auth/number-match-sign-in/NumberMatchSignIn.tsx)).

**Naturalność.** Układ się nie rusza, postęp pokazuje przycisk, który zachowuje swoją szerokość, a po wyniku fokus trafia na jego nagłówek (`tabIndex={-1}`). Dice UI Pending blokuje kliknięcia i klawiaturę „with proper ARIA attributes”, zmienia etykietę na „Signing in...” i wyłącza pola ([21st.dev: Pending](https://21st.dev/@diceui/components/pending/pending-form-demo)).

**Co adaptujemy.** Stan oczekiwania w przycisku, wyłączenie pól, przeniesienie fokusu na wynik, stałą ścieżkę awaryjną („Use another way to sign in”), spokojne komunikaty wygaśnięcia i odmowy oraz skracanie opóźnień przy ograniczonym ruchu.

**Czego unikamy.** Świateł na ramkach, orbitujących ikon, dymu, płynnego szkła, granatowych gradientów radialnych, paneli z opiniami klientów i przycisków logowania społecznościowego.

### Piixpal i Stick It Up: lekcje w tym, czego nie robić

**Wyróżnik.** Piixpal to pikselowe stworki, które „crawl on your headings… perch on your buttons”, z twardym, nierozmytym cieniem w kolorze limonki ([Piixpal](https://piixpal.dvkk.dev)). Stick It Up wstawia naklejki-ikony prosto w tekst nagłówka ([Stick It Up](https://stickitupx.com/)).

**Ruch.** Piixpal ma pętle `dot-hop` 3,6 s i wiele `twinkle` 2,7–5,4 s. Stick It Up ma `pop` 650 ms i pętle `float` 5–7 s (obliczone `document.getAnimations()`).

**Naturalność.** Zabawa w miejsce zadania, więc na ekranie wpisywania danych rozprasza.

**Co adaptujemy.** Ewentualnie twardy cień offsetowy na jednym elemencie, bardzo subtelnie.

**Czego unikamy.** Wszystkich „żyjących” dekoracji. Piixpal waży też około 265 KB gzip ([Piixpal install](https://piixpal.dvkk.dev/components/install.html)).

### Haikei: generator, którego aplikacji nie widzieliśmy

**Wyróżnik.** Generator teł SVG, który sam poleca się do „login screens” ([Haikei](https://haikei.app/)). Ma generatory Layered Steps, Stacked Waves, Low Poly Grid, Blob Scene i inne ([Haikei generators](https://haikei.app/generators/)). Plan darmowy obejmuje 15 generatorów i nieograniczone pobieranie SVG ([Haikei pricing](https://haikei.app/pricing/)).

**Ruch.** Brak. Grafiki statyczne.

**Naturalność.** Nie dotyczy.

**Co adaptujemy.** Pomysł jednego pasa schodków albo fal w 2–3 tintach przy krawędzi, narysowanego samodzielnie.

**Czego unikamy.** Blobów, rozmytych gradientów, low poly i fioletowego wyglądu samej strony Haikei.

### Serwisy, które niewiele dały

**Screenlane** od 10.07.2024 działa jako płatny Page Flows. Wiadomo to ze stronniczego źródła konkurencji ([Lazyweb](https://www.lazyweb.com/compare/pageflows-vs-screenlane)), ale przekierowanie 301 potwierdzono ([screenlane.com](https://screenlane.com)). **Apppshot** pokazuje zrzuty z App Store, czyli marketing w sklepie, a obrazy się nie załadowały ([Apppshot](https://www.apppshot.xyz/)). **Insposite** to lista linków do innych galerii ([Insposite](https://www.insposite.com/)). **Saaspo** zablokował dostęp i według wyszukiwarki zajmuje się stronami lądowania SaaS ([Saaspo](https://saaspo.com/page-types/saas-landing-page-examples)). **Designeer** to ręcznie redagowany katalog 693 pozycji. Jest użyteczny jako indeks, bo wymienia 60fps i Rare UI, ale nie ma własnych specyfikacji ruchu ([designeer.xyz/llms.txt](https://designeer.xyz/llms.txt), [llms-full.txt](https://designeer.xyz/llms-full.txt)).

## Wartości ruchu

Liczby poniżej pochodzą bezpośrednio z kodu albo obliczonego CSS. Wyjątkiem są oznaczone przeliczenia sprężyn na `linear()`. Te są **obliczeniami własnymi**: symulacją numeryczną układu masa–sprężyna o masie 1, próbkowaną w 17 punktach. Nie są cytatami i nie porównano ich z nagraniami oryginałów.

| Zastosowanie | Wartość | Źródło |
|---|---|---|
| Główny ruch (przestawienie, rozwinięcie) | SwiftUI `spring(response 0.35, dampingFraction 0.88)` | [60fps: cancel → confirm](https://60fps.design/snippets/cancel-button-expand-to-confirm-interaction) |
| Elementy listy po rozwinięciu | `spring(0.25, 0.83)`, opóźnienie 100 ms + 45 ms × indeks; ukrycie `easeOut` 0,06 s | [60fps: dropdown morph](https://60fps.design/snippets/dropdown-menu-expand-morph-interaction) |
| Ograniczony ruch (60fps) | `easeOut` 0,12–0,15 s, geometria od razu w stanie końcowym | jw. |
| Pierwsza reakcja na gest | `easeOut` 0,12 s („roughly seven frames”), dogonienie 0,16 s | [60fps: graph scrub](https://60fps.design/snippets/graph-scrub-highlight-glow-interaction) |
| Krzywa wejścia | `cubic-bezier(0.22, 1, 0.36, 1)` | [Rare UI task-list.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/task-list.tsx) |
| Krzywa iOS (arkusze, przełączniki, zamiana ikon) | `cubic-bezier(0.32, 0.72, 0, 1)` | [Rare UI delete-button.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/delete-button.tsx) |
| Potrząśnięcie błędu | x = [0, −5, 4, −2, 0] px, 320 ms, `easeOut`; czerwona obwódka po 150 ms | [Rare UI otp-input.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/otp-input.tsx) |
| Sukces | kreska 0,3 s `easeOut` z opóźnieniem 0,1 s; spinner wychodzi w 0,14 s `easeIn` | [Rare UI toast.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/toast.tsx) |
| Wskaźnik kroków | szerokość: sprężyna 0,42 s, bounce 0,14; przenikanie ikon 0,26 s | [Rare UI step-player.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/step-player.tsx) |
| Wskaźnik nawigacji | sztywność 200, tłumienie 28; kolor wchodzi w 400 ms, wychodzi w 0 ms | [Rare UI gooey-nav.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/gooey-nav.tsx) |
| Kaskada słów w czacie | `delay = min(n × 16, 60)` ms, opacity 520 ms | [Rare UI streaming-response.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/streaming-response.tsx) |
| Wciśnięcie przycisku | `transform 0.24s cubic-bezier(0.28, 1.3, 0.36, 1)`; skala 0,16 s `cubic-bezier(0.22, 1, 0.36, 1)` | [Bencho](https://bencho.dev/) |
| Kaskada wejścia strony | `hero-rise` 620 ms (górna granica), `block-in` 420 ms | [Bencho](https://bencho.dev/) |
| Pigułka statusu | 0,28 s `[0.4, 0, 0.2, 1]` | [Rare UI grid-reveal.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/grid-reveal.tsx) |

**Przeliczenia sprężyn na CSS (obliczenia własne).** SwiftUI 0,35/0,88 daje sztywność ≈ 322 i tłumienie ≈ 31,6 przy masie 1, przestrzelenie około 0,2% i ustalenie po około 510 ms. W CSS: `linear(0, 0.122, 0.345, 0.552, 0.72, 0.837, 0.913, 0.957, 0.981, 0.994, 1, 1.002, 1.002, 1.002, 1.001, 1.001, 1)`. SwiftUI 0,25/0,83 daje k ≈ 632, c ≈ 41,7, przestrzelenie około 0,8% i ustalenie po około 390 ms: `linear(0, 0.137, 0.381, 0.616, 0.784, 0.893, 0.956, 0.989, 1.003, 1.008, 1.007, 1.006, 1.004, 1.002, 1.001, 1.001, 1)`. Sprężyna Motion 320/36 (kafel toastu) ma ζ ≈ 1,01, nie przestrzeliwuje i ustala się po około 560 ms: `linear(0, 0.135, 0.361, 0.562, 0.714, 0.82, 0.888, 0.931, 0.958, 0.975, 0.985, 0.991, 0.995, 0.997, 0.998, 0.999, 1)`. Dla porównania: Motion 500/34 (toczenie cyfr OTP) ma ζ ≈ 0,76 i przestrzelenie około 2,3%, a Motion 520/30 (wyskok ikony toastu) ma ζ ≈ 0,66 i przestrzelenie około 6%, co jest już wyraźnym podskokiem. Przeliczeń dla sprężyn zapisanych jako `{duration, bounce}` nie zweryfikowano ze źródłem biblioteki Motion, więc są przybliżone. Funkcja `linear()` działa w aktualnym Chromium, Firefoksie i Safari 17.2+. Przed nią w kaskadzie trzeba podać `cubic-bezier(0.22, 1, 0.36, 1)` jako fallback, bo większość ruchu sprężyny 0,35/0,88 kończy się już około 300 ms.

Z tych liczb wynika budżet ruchu dla Spinki. Wciśnięcie trwa 120–240 ms, zamiana ikon 200–260 ms, wskaźnik zakładki około 350–500 ms na sprężynie, arkusz 350–420 ms na wejściu i 200–250 ms na wyjściu, przejście ekranu 400–560 ms. Kaskada to 30–50 ms na element z ograniczonym łącznym czasem. Przy ograniczonym ruchu zostaje przenikanie do 150 ms albo nic. Informacja o stanie (kolor, ikona, tekst, `aria-live`) zostaje zawsze.

## Logowanie: wzorce

We wdrożonych aplikacjach dominuje logowanie krokowe, w którym najpierw podaje się identyfikator. Netflix i Revolut Business pokazują na pierwszym ekranie jedno pole. W kroku hasła Manus, Tesla i Viator wyświetlają identyfikator tylko do odczytu z linkiem „Edit” albo „Change” ([Mobbin: login](https://mobbin.com/explore/mobile/screens/login)). 21st.dev rozwija ten sam pomysł w komponent: wykrywanie metody 400 ms po ostatniej edycji albo od razu po Enter lub opuszczeniu pola, sugerowana metoda przechodzi na główne miejsce, a pozostałe stają się cichymi linkami ([21st.dev: Identifier First Login](https://21st.dev/@dhxwhy/components/identifier-first-login)). Ten wzorzec jest najlepiej udokumentowany, ale prototyp go **nie wdrożył**: ma jeden ekran z e-mailem i hasłem, a logowanie krokowe zostaje rozważoną opcją na przyszłość.

Przełącznik widoczności hasła ma trzy warianty. Najczęstsza jest ikona oka w polu (TheFork, Todoist, Tesla, State Farm), rzadziej tekst „Show” (Vivino), a Google stosuje checkbox „Show password” pod polem ([Mobbin: login](https://mobbin.com/explore/mobile/screens/login)). Tekst jest jednoznaczniejszy dla starszych użytkowników. Ikona wystarczy, jeśli ma dostępną nazwę i `aria-pressed`. Przyciski wyszarzone do czasu poprawnego wpisu (Tabby, Keeta, Revolut, Cash App) nie mówią, czego brakuje. Lepiej zostawić przycisk aktywny i po kliknięciu wskazać brakujące pole.

Drugi składnik jest dobrze zaprojektowany w Cash App i State Farm. Cash App daje wybór kanału jako duże karty radio, licznik „You can request another code in 59 seconds” i formatowanie kodu „046-148”. State Farm mówi wprost: „It will be valid for 10 minutes. Please check your spam folder” ([Mobbin: OTP login](https://mobbin.com/explore/mobile/flows/otp-login)). Prototyp **nie ma OTP**. Jeśli powstanie, właściwą formą według notatek jest jedno pole z `autocomplete="one-time-code"` i obsługą wklejania, nie sześć komórek.

Stany oczekiwania i wyniku przychodzą z komponentów, bo kolekcje statyczne ich nie pokazują. Dice UI Pending wyłącza pola, zmienia etykietę przycisku i blokuje ponowne wysłanie ([21st.dev: Pending](https://21st.dev/@diceui/components/pending/pending-form-demo)). Number Match przenosi fokus na nagłówek wyniku i zawsze daje „Use another way to sign in”. Wygaśnięcie opisuje bez obwiniania: „Nothing was approved in time. Send a new request when your phone is with you.” ([NumberMatchSignIn.tsx](https://raw.githubusercontent.com/ham7a311/Vitrine/main/src/registry/auth/number-match-sign-in/NumberMatchSignIn.tsx)). Rare UI dokłada sekwencję „spinner wychodzi, potem sukces” i małe potrząśnięcie przy błędzie ([toast.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/toast.tsx), [otp-input.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/otp-input.tsx)). Wejście bez konta jak w On („Continue as guest”) ([Mobbin: welcome](https://mobbin.com/explore/mobile/screens/welcome-get-started)) jest w prototypie szczególnie cenne, bo skraca drogę do sedna podczas testów.

## Kompozycja i tożsamość

Wiarygodne ekrany wejścia w zbadanych źródłach są redakcyjne i prawie monochromatyczne, z jednym akcentem. Ramp to „Editorial finance desk” na ciepłym Bone `#f4f2f0` z jednym akcentem, który pojawia się „only where money moves”. Ma też zakaz centrowania tekstu i zakaz „decorative gradients, illustrations, or stock photography” ([Refero: Ramp](https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825)). Steep jest w około 97% achromatyczny, a produkt pokazuje jako „floating artifacts around the headline” ([Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e)). Brex otacza białą treść ciemnymi powierzchniami ([Refero: Brex](https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b)). Notatka kompozycyjna wyprowadziła z tego trzy układy: asymetryczny podział redakcyjny, „przepływ jako bohater” (sam mechanizm logowania jako grafika) i ramkę w stylu Supply. Zalecała domyślnie jasny, ciepły papier i ciemność wyłącznie jako ramę.

Typografia w tych systemach ma jeden wyrazisty krój nagłówkowy i jeden cichy krój tekstowy, a hierarchię budują rozmiar, światło i odcień szarości, nie liczba odmian. Ramp używa jednej odmiany 400, bo „hierarchy comes from size and tracking”. Brex ma „aggressive negative tracking” od −0,01 do −0,03 em. Supply i Bencho używają dwutonowych nagłówków i ciemniejszych fraz wewnątrz szarego zdania ([Oversight Supply](https://supply.madebyoversight.com), [Bencho](https://bencho.dev/)). Polskie znaki są twardym wymogiem, a kilka cytowanych krojów (Söhne, Signifier, lausanne, Wise Sans) jest komercyjnych. Kandydaci na otwartej licencji (Inter, Geist, Plus Jakarta Sans, Bricolage Grotesque, Source Serif 4) wymagają sprawdzenia licencji i pokrycia glifów, czego tu nie zrobiono.

Głębię niosą obramowania i tonalne różnice powierzchni, nie cienie. Ramp, Brex i Wise są jawnie płaskie, karty Bencho to 6% tinty bez cienia, a cień zostaje dla jednego obiektu. Systemy trzymają też małą, stałą skalę promieni, u Brex 12 px wszędzie i „never 8px or 10px as compromises”. Na tło wystarczy jeden zabieg: siatka kropek albo linii, jeden pas fali lub schodków albo bardzo słabe ziarno. Tożsamość Spinki nie może przy tym naśladować państwa. Notatki zgodnie wykluczają orła, czerwień gov.pl i oficjalne nazwy aplikacji, a teza Curated o „dwóch szkołach” daje na to ramę: zaufanie przez spokój, nie przez insygnia ([Curated: finance](https://curated.design/inspiration/finance/)).

## Jak referencje przełożyły się na decyzje

Poniższe decyzje są **już wdrożone** w prototypie (`aplikacja/src/page.html`, `logowanie.js`, `spinka2.css`, `app.js`). Każdą opisano razem z referencją, z której wyrosła, i miejscem, w którym świadomie od niej odchodzi.

**1. Ekran logowania: pełnoekranowy podział na komputerze, jedna kolumna na telefonie.** Od szerokości 980 px ekran dzieli się na dwie połowy. Lewa to ciemny grafitowy panel redakcyjny z generowaną rozetą gilosza (motyw druku zabezpieczającego), rysowaną raz przy wejściu. Na nim stoi nagłówek „Każda sprawa ma następny krok.”, trzykrokowy przykład sprawy (Pismo → Termin → Następny krok, z czerwienią wyłącznie na następnym kroku) i trzy fakty budujące zaufanie. Prawa, jasna połowa zawiera formularz. Na telefonie jest jedna kolumna: krótki ciemny pas z nagłówkiem, pod nim formularz. Na górze stoi pasek oznaczający prototyp. Układ wynika z podziału redakcyjnego Refero i z zasady Brex o ciemnych powierzchniach jako ramie. Trzykrokowy przykład pełni rolę „pływającego artefaktu” Steep: zamiast abstrakcyjnej ilustracji pokazuje, co aplikacja robi. Jedyny czerwony element to zasada jednego akcentu z Ramp i Steep. Od notatki kompozycyjnej, która zalecała jasny papier z ciemną ramą, prototyp odchodzi tylko częściowo. Sam formularz leży na jasnej powierzchni, a ciemność zajmuje wyłącznie połowę redakcyjną, więc wpisywanie danych odbywa się w warunkach, które notatka uznała za najczytelniejsze. Rozeta jest narysowana samodzielnie, nie pobrana z fffuel ani Haikei, co omija pytania licencyjne. Jest też jedynym zabiegiem tła, zgodnie z regułą „najwyżej jeden”. Na ekranie hasła nie ma godła ani nazwy „mObywatel”, bo ekran hasła udający usługę państwową byłby gotowym wzorem phishingu. Wynika to z tezy Curated i ze wspólnej przestrogi wszystkich trzech notatek.

**2. Formularz logowania: e-mail i hasło ze wszystkimi stanami.** Pola mają widoczne etykiety. Ramka z danymi konta demonstracyjnego ma przycisk „Wpisz za mnie”, który wpisuje te dane. Przycisk pokazywania hasła jest ikoną z `aria-pressed` i dostępną nazwą, co jest wariantem ikony oka z Mobbin, uzupełnionym o semantykę z 21st.dev Split Sign In Form. Jest ostrzeżenie o włączonym Caps Lock. Walidacja działa na wzór GOV.UK: przy wysłaniu, a potem na żywo w trakcie poprawiania. Podsumowanie błędów zawiera linki do pól i dostaje fokus. To zgodne z obserwacją SortUI, że każdy błąd potrzebuje własnego komunikatu, i z zasadą, by nie krzyczeć przy każdym znaku. Pole z błędem potrząsa się raz według wartości z Rare UI OTP: [0, −5, 4, −2, 0] px w 320 ms. Przeniesiono liczby, nie kod. Stan ładowania siedzi w przycisku: spinner, `aria-busy`, pola tylko do odczytu i tekst statusu, jak w Dice UI Pending. Złe dane dają ogólny komunikat i czyszczą hasło, a po dwóch nieudanych próbach pojawia się podpowiedź. Sukces to ptaszek rysowany w zielonym przycisku (sekwencja z toastu Rare UI), po którym następuje przejście. Na komputerze panel skaluje się w ramkę telefonu przez około 560 ms, na telefonie zjeżdża w dół i znika przez około 300 ms. Drugorzędne „Wejdź jako osoba demonstracyjna” to wzorzec „Continue as guest”. Nic nie jest wysyłane ani zapisywane. Logowania krokowego i OTP nie wdrożono: pierwsze rozważono i odłożono, drugie zostaje na przyszłość (patrz „Logowanie: wzorce”).

**3. Ruch w aplikacji: sprężyna tam, gdzie coś zmienia miejsce, i nic ponadto.** Wskaźnik zakładki jedzie po krzywej sprężyny: `linear()` przeliczona z SwiftUI 0,35/0,88, 480 ms, z fallbackiem `cubic-bezier(.22, 1, .36, 1)`. Ikona zakładki rośnie ze skali 0,86 do 1 w 220 ms. Plakietka powiadomień daje mały wyskok, gdy zmienia się liczba. Start ma jednorazową kaskadę wejścia po zalogowaniu (krok 45 ms, 320 ms, najwyżej 10 elementów), która nie powtarza się przy powrocie na zakładkę. Przełącznik widoku dokumentów ma przesuwany suwak na tej samej sprężynie i kaskadę wierszy po przełączeniu. W wyszukiwarce usług ikona lupy reaguje na fokus, zamiana katalogu na wyniki idzie kaskadą, a podczas pisania wyniki lekko przenikają. W czacie wiadomość użytkownika wjeżdża z prawej, a odpowiedź asystenta od dołu. Na komputerze są stany najechania (przesunięcie szewronu, tinta ikony kafla, uniesienie karty), wszędzie stany wciśnięcia. Przy ograniczonym ruchu wszystko jest wyłączone albo natychmiastowe. Wcześniejsza aplikacja miała już stany wciśnięcia, przejścia widoków, ekran powitalny, kropki pisania, puls mikrofonu i rosnący pasek postępu. Rodowód tych decyzji to wskaźnik, który „jedzie” przy treści, która tylko przenika (Airbnb w 60fps), krok 45 ms ze snippetów 60fps i zasada „ruch tylko tego, co się zmienia” (snippet Subscribe). Jedno odstępstwo warto nazwać wprost. Notatka o ruchu proponowała kaskadę do około 6 elementów albo około 300 ms łącznie. Start dopuszcza 10 elementów, czyli około 405 ms samych opóźnień plus 320 ms ostatniego wejścia. Uzasadnieniem jest to, że kaskada odpala się tylko raz po zalogowaniu.

**4. Odrzucone świadomie.** Stały ruch otoczenia (orby w stylu FluidOrb, połysk), konfetti, samoczynnie przewijane karty, obroty 3D, glassmorphism, fioletowe gradienty „AI” i logowanie społecznościowe. Każdy z tych zabiegów pojawił się w co najmniej jednym badanym serwisie i każdy nie przeszedł testu „czy ruch odpowiada na czynność użytkownika i coś mu mówi”.

## Licencje

**Rare UI** nie jest zwykłym MIT. Licencja to „MIT + Commons Clause License Condition v1.0 + Attribution”. Pozwala używać kodu w produkcie, także komercyjnie, ale każdy projekt, który „ships any part of the Software”, musi mieć widoczny link do rareui.com i zachować nagłówek praw autorskich. Zakazana jest odsprzedaż i redystrybucja komponentów, także „as a ported version” ([LICENSE](https://github.com/swamimalode07/rare-ui/blob/main/LICENSE), [README](https://github.com/swamimalode07/rare-ui/blob/main/README.md)). Spinka **odtwarza wartości i pomysły, nie kopiuje kodu**. Czasy, krzywe i amplituda potrząśnięcia są wpisane od nowa w waniliowym CSS i WAAPI. Czy bliskie odtworzenie zachowania liczy się już jako „ported version”, to kwestia interpretacji, której nikt nie badał prawnie. Gdyby kiedykolwiek skopiowano plik, trzeba dodać nagłówek i widoczne „Rare UI — rareui.com”, np. na ekranie „O aplikacji”.

| Źródło | Licencja wg źródła | Co z tego wynika dla Spinki | Pewność |
|---|---|---|---|
| Rare UI | MIT + Commons Clause + Attribution ([LICENSE](https://github.com/swamimalode07/rare-ui/blob/main/LICENSE)) | Tylko liczby i idee; przy kopiowaniu pliku obowiązkowa atrybucja | H |
| fffuel (wygenerowane obrazy) | „free to use… No attribution is required… You cannot sublicense, resell, share, transfer, or otherwise redistribute the Images” ([fffuel licence](https://www.fffuel.co/license/)) | Osadzenie w aplikacji dozwolone; publiczne repo z surowym SVG może być „redystrybucją”, więc proste wzory piszemy sami | H |
| Haikei (wygenerowane tła) | Regulamin chroni serwis i treści użytkowników; brak jasnej klauzuli o wygenerowanych plikach ([Haikei terms](https://haikei.app/terms/)) | Niejasne; tylko własne SVG albo zapytanie do Haikei | M |
| Bencho | „The free blocks are MIT. The Pro blocks are yours to use… but not to hand on as blocks.” ([Bencho licence](https://bencho.dev/licence)) | Wartości krzywych to obserwacje, nie kod | H |
| 21st.dev | Licencja zależy od komponentu: MIT m.in. Number Match, Identifier First, QR login, Pending; inne bez pola licencji; źródło za kontem ([21st.dev: sign-in](https://21st.dev/community/components/s/sign-in)) | Wzorce, nie kod | H |
| Piixpal, Stick It Up | MIT ([Piixpal LICENSE](https://raw.githubusercontent.com/diiviikk5/Piixpal/main/LICENSE), [Stick It Up LICENSE](https://raw.githubusercontent.com/Sam721166/stick-it-up/main/LICENSE)) | Dozwolone, ale stylistycznie nie pasują | H |
| Refero DESIGN.md | Opisy cudzych marek | Tylko zasady, bez palet i tożsamości | M |
| Snippety 60fps | Na przeczytanych stronach brak widocznej licencji | Tylko wartości liczbowe | H dla braku na stronach |

## Czego unikamy

Odrzucone wzorce mają wspólny mianownik: ruch albo ozdoba, które nie odpowiadają na czynność użytkownika, albo sygnały, które w sprawach urzędowych znaczą coś niewłaściwego. Pierwsza grupa to **ruch otoczenia**: orby głosowe i pulsujące gradienty (FluidOrb, ChatGPT, Grok w 60fps), nieskończony połysk tekstu (GridReveal), „żyjące” stworki i pływające naklejki (Piixpal, Stick It Up), światła biegnące po ramkach i orbitujące ikony (21st.dev). Druga to **świętowanie i zabawa**: konfetti, maszyny losujące, wiggle z rosnącym tekstem, dzwonek kołyszący się przy tłumieniu 10, obroty kart 3D, samoczynnie przewijane stosy. Trzecia to **estetyka „generycznego SaaS / AI”**: glassmorphism, fioletowo-lawendowe gradienty (sama strona Haikei i 21st.dev), bloby, low poly, neon, karty 24–32 px i centrowany hero z wyszukiwarką-pigułką. Czwarta to **sygnały nie na miejscu**: logowanie społecznościowe sugerujące profilowanie, panele z opiniami klientów, reklamy w wynikach, czerwień jako główny przycisk (u nas czerwień znaczy błąd albo pilny następny krok) i przede wszystkim jakiekolwiek naśladowanie państwowej tożsamości: godła, czerwieni gov.pl, nazw mObywatel i Profil Zaufany.

## Luki

Największa luka dotyczy samego ruchu. **Żadnego nagrania z 60fps nie obejrzano** (`video.gumlet.io` zablokowany), a z 32 snippetów przeczytano 4. Wspólny przepis 60fps jest więc wnioskiem z małej próby. Komponentów Rare UI nie uruchomiono, bo strona była zablokowana, a kod celowo tylko czytano. Klatki z MP4 próbkowano co 0,2–1 s, więc przebieg czasowy znamy z kodu, nie z obrazu. Tablic `linear()` nie porównano z oryginalnymi nagraniami. Nie zmierzono też kosztu GPU ani baterii orba.

Niedostępne pozostały: Saaspo (Vercel 429), obrazy Apppshot (CDN Apple), Page Flows po przekierowaniu ze Screenlane, wszystkie strony HTML Designeer (Cloudflare), strony rareui.com, podglądy 21st.dev (`cdn.21st.dev`) i źródła komponentów za kontem, aplikacja `app.haikei.app` oraz podglądy sekcji Supply i miniatury Refero. Na Mobbin nie widziano pełnych flowów ani żadnego ekranu ładowania, sukcesu czy błędnego hasła. W publicznej części kolekcji nie znaleziono żadnej aplikacji rządowej ani tożsamościowej (Singpass, GOV.UK, ID.me). Nie sprawdzono, czy Piixpal respektuje `prefers-reduced-motion`. Nie zweryfikowano licencji ani polskich glifów kandydujących krojów. Nie przeprowadzono analizy prawnej klauzuli „ported version”. Przeliczenia sprężyn Motion zapisanych jako `{duration, bounce}` są przybliżone.

Są też dwie luki po stronie prototypu. Pierwsza to skala promieni: notatka kompozycyjna rekomendowała 6/10/14 px albo regułę „12 wszędzie”, a tokeny w `spinka2.css` to `--r-card: 20px` i `--r-ctl: 14px`. Te zalecenia nie zostały pogodzone. Druga to logowanie krokowe i OTP, które pozostają poza zakresem.

## Wnioski

Wiarygodność interfejsu publicznego nie bierze się z efektów, tylko z dyscypliny czasu. Wszystkie dobre źródła, od snippetów SwiftUI po kod Rare UI, zbiegają się na tych samych liczbach: około 0,35 s, tłumienie bliskie krytycznemu, wyjście szybsze od wejścia, 45 ms między elementami i krótkie przenikanie przy ograniczonym ruchu. Te same serwisy pokazują jednocześnie najwięcej rzeczy do odrzucenia, więc przydają się w obie strony: jako źródło parametrów i jako katalog pokus. Dla Spinki to dobra wiadomość. Spokojny, przewidywalny ruch jest tani w implementacji (CSS i WAAPI bez biblioteki), łatwy do wyłączenia i nie rodzi problemów licencyjnych, jeśli przenosi się liczby, a nie pliki.

Druga lekcja dotyczy tożsamości. Najmocniejsze ekrany wejścia w zbadanych systemach budują zaufanie redakcyjnie: wyrównaniem do lewej, jednym akcentem i jednym obiektem, który ma znaczenie. Spinka poszła tą drogą i zastąpiła abstrakcyjną grafikę przykładem sprawy z następnym krokiem, a motyw bezpieczeństwa zbudowała z własnego gilosza zamiast z godła. Następne pytanie nie jest już estetyczne, tylko empiryczne. Trzeba sprawdzić z użytkownikami, czy czerwony „następny krok” nie miesza się z czerwienią błędu i czy dziesięcioelementowa kaskada na Starcie nie jest za długa przy pierwszym wejściu. Obie rzeczy da się zmierzyć w jednym krótkim teście użyteczności.
