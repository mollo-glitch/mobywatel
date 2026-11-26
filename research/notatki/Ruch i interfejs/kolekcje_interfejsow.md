# Kolekcje interfejsów (Mobbin, Screenlane, Apppshot, SortUI, Insposite, Saaspo, Curated, Layers): lekcje dla prototypu „Spinka”

> **Metodologia i ograniczenia (ważne dla autora raportu).**
> - Data dostępu do wszystkich źródeł: **2026-11-25**. Strony przeglądałem przez Playwright (Chromium, deviceScaleFactor 1, viewport 1440×1000) i oglądałem zrzuty ekranu. Zrzuty leżą w scratchpadzie sesji: `/tmp/claude-0/-home-user-mobywatel/24486ad4-283a-5470-aea6-5ed5f510060c/scratchpad/ref/kolekcje/`. Ten katalog jest ulotny; jeśli zrzuty mają zostać, trzeba je skopiować.
> - Na początku obrazy się nie ładowały. CDN-y z grafikami (bytescale.mobbin.com, curated-images.b-cdn.net, layers-r2.com) oraz przekierowania `www.` (www.apppshot.xyz, www.insposite.com) były blokowane przez proxy. Po zgodzie użytkownika dodałem je do allowlisty środowiska. Dopiero potem widać było prawdziwe przykłady.
> - **Nie zalogowałem się nigdzie i nie zakładałem kont.** Wszystko, co opisuję, jest widoczne publicznie, bez logowania. Mobbin pokazuje publicznie około 50 ekranów na kategorię. Pełne flowy i powiększenia wymagają konta (nie próbowałem).
> - **Ruchu prawie nie dało się zobaczyć.** Kolekcje pokazują głównie statyczne zrzuty. Gdzie piszę o animacji, mówię wprost, czy ją widziałem, czy wnioskuję z opisu.
> - Pewność: **H** = widziałem na zrzucie ekranu wyraźnie; **M** = widoczne, ale małe, rozmyte albo tylko na miniaturze; **L** = tylko z tekstu, opisu lub wyszukiwarki, bez obrazu.
> - Nazwy aplikacji podaję za podpisami Mobbin. Pod niektórymi zrzutami nie widziałem podpisu i wtedy aplikacji nie nazywam.

## Pytanie 1: Które kolekcje były dostępne i co z nich realnie da się wyciągnąć?

### Takeaway
Dla naszych pięciu tematów prawdziwy materiał dają tylko **Mobbin** (setki natywnych ekranów: logowanie, OTP, paski zakładek, portfele, wyszukiwanie, ekrany powitalne) i **Layers** (koncepty logowania od projektantów). **SortUI** dokłada działające komponenty formularzy ze stanami. Curated to strony marketingowe fintechów. Apppshot to zrzuty z App Store (obrazy z CDN Apple zablokowane). Insposite to tylko katalog linków. Saaspo zablokował mnie bramką Vercel (429). Screenlane już nie istnieje jako osobny serwis, tylko przekierowuje na Page Flows.

### Cited Findings
- **Mobbin**: publiczne strony kategorii, np. „Mobile App Login Screen Examples and Designs”, wyświetlają siatkę 5 zrzutów w rzędzie z tagami wzorców (np. „Login”, „Logging In”, „Text Field”, „Bottom Sheet”) i nazwą aplikacji. Na dole jest prośba o zalogowanie („Log in or join for free to continue browsing”). [H] — [mobbin.com/explore/mobile/screens/login](https://mobbin.com/explore/mobile/screens/login)
- Mobbin robots.txt: `User-Agent: * Allow: /`. Sitemap ma 3471 adresów, w tym strony „tab-bar”, „wallet-balance”, „bank-app”, „otp-login”, „multi-factor-authentication-design”, „welcome-get-started”, „search”. [H] — [mobbin.com/robots.txt](https://mobbin.com/robots.txt), [mobbin.com/sitemap.xml](https://mobbin.com/sitemap.xml)
- **Screenlane**: `screenlane.com` odpowiada 301 na `https://pageflows.com/` (sprawdzone curl-em). Strony Page Flows nie przeglądałem, bo była poza listą zadania i uprawnienia sesji zablokowały dostęp. [H dla przekierowania] — [screenlane.com](https://screenlane.com)
- Wg porównania z Lazyweb (to konkurent Page Flows, więc źródło stronnicze) Screenlane połączył się z Page Collective i od 10.07.2024 działa jako Page Flows, płatny serwis. [L] — [lazyweb.com/compare/pageflows-vs-screenlane](https://www.lazyweb.com/compare/pageflows-vs-screenlane)
- **Apppshot**: „Designing App Store screenshots? Apppshot did the digging for you.” Na stronie jest „Showing 12 of 106 apps, captured Aug 19, 2026”, a wśród kategorii „Money 6”. Grafiki idą z `is1-ssl.mzstatic.com`, który był zablokowany, więc **nie widziałem ani jednego zrzutu**. Kolekcja pokazuje marketing w sklepie, a nie UI w aplikacji. [H dla opisu, brak obrazów] — [apppshot.xyz](https://www.apppshot.xyz/)
- **SortUI**: „Sort UI is a Figma UI kit and React component library built on shadcn/ui”. Komponenty działają na żywo na stronie (Field, Input OTP, Input Group i inne). robots.txt blokuje `/view/`, `/login`, `/account`. [H] — [sortui.dev](https://sortui.dev/), [sortui.dev/robots.txt](https://sortui.dev/robots.txt)
- **Insposite**: „Curated Inspiration For People Who Build”. To lista linków do portfolio, galerii i narzędzi (np. Appinspo, Emil Kowalski, Aceternity UI, Awwwards, Siteinspire), „Page 1 of 5”. Sam serwis nie ma przykładów interfejsów. [H] — [insposite.com](https://www.insposite.com/)
- **Saaspo**: curl i Playwright dostały 429 „Vercel Security Checkpoint – Failed to verify your browser, Code 21”. Nic nie obejrzałem. [H dla blokady] — [saaspo.com](https://saaspo.com/)
- Wg wyników wyszukiwarki Saaspo to galeria stron SaaS, zwłaszcza landing pages (np. „1307 SaaS Landing page examples”). Wyszukiwarka nie pokazała w nim kategorii logowania. [L] — [saaspo.com/page-types/saas-landing-page-examples](https://saaspo.com/page-types/saas-landing-page-examples)
- **Curated**: „Fintech website examples – Finance sites, live today. Trust is the brief, and there are two schools: look like a bank, or look nothing like one.” Jest tam 159 stron (na widocznej części listy są m.in. Pool, Mollie, Osome, Stripe, Wise, Qonto i Klarna Card). Kategoria „Mobile Apps” ma 141 stron, ale to **strony WWW aplikacji**, nie ekrany. [H] — [curated.design/inspiration/finance/](https://curated.design/inspiration/finance/), [curated.design/inspiration/mobile-apps/](https://curated.design/inspiration/mobile-apps/)
- **Layers**: wyszukiwanie „login” daje „1,013 matches” z filtrami Discipline, Tool, Page Type, Industry, Design Style, UI Component, Color & Mood, Platform, Content Type, Layout, Interaction. Publicznie widać około 24 wyniki, a „See all results” wymaga konta. [H] — [layers.to/search?q=login](https://layers.to/search?q=login)

### Inferences
- Do decyzji projektowych dla Spinki źródłem pierwszego wyboru jest Mobbin, bo pokazuje prawdziwe, wdrożone aplikacje. Layers to koncepty i warto je traktować jako inspirację estetyczną, nie jako sprawdzony wzorzec. Curated i Saaspo dotyczą stron marketingowych, więc pasowałyby co najwyżej do strony „o projekcie”, a nie do aplikacji.
- Uwagę Curated o „dwóch szkołach” (wyglądać jak bank albo zupełnie nie jak bank) warto przenieść na Spinkę. Jako nieoficjalny koncept **nie powinna wyglądać jak urzędowy mObywatel**, żeby nie podszywać się pod państwo. Powinna jednak budzić zaufanie przez spokój i przejrzystość, a nie przez godło i barwy narodowe.

### Gaps
- Saaspo: nic nie obejrzałem (blokada Vercel 429).
- Apppshot: obrazy z CDN Apple zablokowane, nie wiem, które aplikacje są w kategorii „Money”.
- Screenlane / Page Flows: nie przeglądałem (przekierowanie poza zakresem, dostęp zablokowany w sesji).
- Mobbin: nie widziałem pełnych flowów (sekwencji z animacjami przejść), bo wymagają konta.

## Pytanie 2: Ekrany logowania i uwierzytelniania (mobile i web): kompozycja, typografia, tło, stany pól, przełącznik widoczności hasła, walidacja, ładowanie i sukces

### Takeaway
W wdrożonych aplikacjach dominuje **logowanie krokowe, „najpierw identyfikator”**: jedno pole na ekran, duży nagłówek-pytanie, główny przycisk na dole albo pod polem. W kroku hasła identyfikator jest pokazany tylko do odczytu, z linkiem „Edit/Change”. Widoczność hasła przełącza zwykle ikona oka w polu po prawej. Rzadziej robi to tekst „Show” albo checkbox „Show password”. Prawie każdy ekran ma na miejscu **alternatywną ścieżkę** (link do logowania na maila, „Try another way”, „Lost access to my email”). OTP dobrze zaprojektowane mówi, dokąd poszedł kod, ile jest ważny i kiedy można poprosić o nowy.

### Cited Findings
**Kompozycja i krokowość (Mobbin, Login, [H])** — [mobbin.com/explore/mobile/screens/login](https://mobbin.com/explore/mobile/screens/login)
- **Netflix**: ciemne tło z czerwono-czarnym gradientem, nagłówek „Enter your info to sign in” i **jedno pole** „Email address or mobile number” z etykietą nad wpisaną wartością. Pod nim czerwony przycisk „Continue”, rozwijane „Get help” i notka o reCAPTCHA.
- **Revolut Business**: czarne tło, „Welcome back”, podtytuł „Enter the email associated with your Revolut account”, jedno ciemne pole-pigułka, niebieski link „Lost access to my email”. Przycisk „Continue” jest wyszarzony (nieaktywny) przed wpisaniem. Pod spodem „or” i przyciski „Continue with Google / Apple”.
- **Manus** (krok hasła): nagłówek „Enter your password”. E-mail jest pokazany jako tekst tylko do odczytu z linkiem „Edit” po prawej. Link „Forgot password?” stoi w linii etykiety „Password”, po prawej. Pod polem jest przycisk „Continue”, tekstowy „Back”, a na dole notka prawna.
- **Tesla Robotaxi** (auth.tesla.com w przeglądarce w aplikacji): w kroku hasła zamaskowany identyfikator z linkiem „Change”, pole hasła z kropkami i ikoną oka, niebieski „Sign In”, „Forgot password?”.
- **Viator** (powrót użytkownika): avatar z adresem e-mail i link „use a different email”. Pod nimi „Welcome back!”, pole hasła z ikoną oka, zielony „Log in”, tekst „Or, we'll email you a one-time login link”, obrysowany „Email me” i „Forgot password?”.
- **Viator** (pierwsze wejście): u góry kolaż zdjęć, „Welcome to Viator”, pole e-mail z etykietą i podkreśleniem. Jeden zielony przycisk **„Log in or Sign up”** obsługuje oba przypadki, a pod nim trzy kwadratowe przyciski z ikonami Google, Facebook i Apple.
- **Tinder**: duży nagłówek-pytanie „Can we get your number?”, wybór kraju „US +1” i numer. Pod polem wyjaśnienie „We'll text you a code to verify you're really you…” z linkiem „What happens if your number changes?”. Czarny przycisk „Next” siedzi tuż nad klawiaturą numeryczną.
- **Tabby** i **Keeta**: numer telefonu z selektorem kierunkowego i flagą. Przycisk „Continue” jest **wyszarzony do czasu poprawnego wpisu**. W Tabby jest przypięty na dole ekranu, w Keeta stoi pod polem razem z „By continuing, you agree to our User Agreement…”.
- **Goodreads**: ekran logowania ma **widoczny dolny pasek zakładek** (Sign In, My Books, Discover, Search), więc logowanie działa jak jedna z zakładek. Jest też „Continue with Amazon”.
- **State Farm** (ubezpieczyciel): nagłówek „Login”, pole „alexsmith” z przyciskiem czyszczenia (x), pole hasła z ikoną oka, wyszarzony „Log in”, czerwony link „Login help”. **Na dole ekranu logowania są linki „ID cards | Pay bill”.** Nie sprawdziłem, czy działają bez zalogowania.

**Przełącznik widoczności hasła, czyszczenie, stany pól (Mobbin, [H])** — [mobbin.com/explore/mobile/screens/login](https://mobbin.com/explore/mobile/screens/login)
- Ikona oka w polu po prawej: TheFork, Todoist, Tesla, State Farm, Viator, Manus (przekreślone oko, gdy hasło jest ukryte).
- Tekst „Show” w polu po prawej, podkreślony: **Vivino** (pola obrysowane, etykieta pływająca nad wartością, czarny przycisk-pigułka „Log in”, pod nim link „Email me a link to log in”).
- Checkbox **„Show password”** pod polem: **Google** (accounts.google.com, ciemny motyw), z „Try another way” po lewej i „Next” po prawej.
- **Nibble**: pole hasła z fokusem ma fioletową ramkę, ikonę kłódki po lewej, a po prawej przycisk czyszczenia (x) i przekreślone oko. Pole e-mail z ikoną koperty też ma (x). Pod spodem „Sign in with email”, chip „Forgot my password” i „Having trouble signing in? Restore access”.
- **Todoist**: pola bez obramowania, na jasnoszarym tle, z etykietą nad nimi. W polu hasła jednocześnie (x) i oko. Czerwony „Log In”.
- **TIDE**: wypełnione pole e-mail z (x), koralowy przycisk **„Send code”** i drugorzędne „Continue with password”. Domyślną ścieżką jest kod, a hasło jest drugą opcją.
- **Spotify Kids**: fioletowe tło na cały ekran, pola z samym podkreśleniem, żółta pigułka „LOG IN” i drugi przycisk „LOG IN WITHOUT PASSWORD”.
- **Apple Mail**: „Add Account” z ikoną koperty, pole e-mail z (x) i link „choose from a list”.

**OTP i drugi składnik (Mobbin, flow „OTP login”, [H])** — [mobbin.com/explore/mobile/flows/otp-login](https://mobbin.com/explore/mobile/flows/otp-login)
- **Cash App**: zaczyna od ekranu „Choose an account”. To lista kont z avatarami i strzałką oraz wiersz „+ Sign in to another account”. Dalej „Get a code to log into your account”: dwie **karty wyboru kanału** (Email / Text). Wybrana dostaje grubą czarną ramkę i wypełnione kółko radio. Na dole „Verify another way” (drugorzędny) i „Next” (czarny).
- Cash App, krok kodu: „Please enter the code sent to ___”, pole „Confirmation Code”, a nad przyciskami licznik **„You can request another code in 59 seconds”** (na kolejnym zrzucie „56 seconds”). „Resend Code” i „Next” są nieaktywne, dopóki nie ma kodu. Po wpisaniu kod jest **formatowany „046-148”**, „Next” robi się czarny i aktywny, a obok pojawia się okrągły przycisk ze strzałką.
- **State Farm**: po „Login” jest ekran „Let's verify it's you”: „We'll text or email you a one-time password. Select where we should send it.” Kanały to wiersze listy („Mobile phone ›”). Potem „Enter your one-time password”: **„It will be valid for 10 minutes. Please check your spam folder if it's not in your inbox.”**
- Mobbin, strona „Multi Factor Authentication Design”, z tekstu strony: flowy Fly Delta, Riot Mobile, Origin, Binance, Perplexity, Yahoo Finance, ChatGPT, Stake, Fanatics Live. Fanatics Live: „The user changes the default multi-factor authentication method from mobile SMS to email. A confirmation message is then displayed.” [L, tylko tekst] — [mobbin.com/explore/mobile/flows/multi-factor-authentication-design](https://mobbin.com/explore/mobile/flows/multi-factor-authentication-design)

**Walidacja i OTP jako komponenty (SortUI, [H])**
- Field / Validation: przy błędzie **etykieta zmienia kolor na czerwony**, pole dostaje czerwoną ramkę i jasnoczerwoną poświatę fokusu. Pod polem jest **lista punktowana z każdą złamaną regułą osobno** („Spaces aren't allowed.”, „Use letters, numbers, dots and underscores only.”). Podstawowy Field ma tekst pomocniczy pod polem („Lowercase letters, numbers and dashes.”). — [sortui.dev/docs/components/field](https://sortui.dev/docs/components/field)
- Input OTP: „A one-time password input with individual character slots, **caret animation, and paste support** for verification codes.” W demo „Verify your email / Enter the 6-digit code we sent to your inbox.” jest 6 osobnych komórek i wyszarzony „Verify”. Animacji kursora nie oglądałem jako wideo. [H dla wyglądu, L dla animacji] — [sortui.dev/docs/components/input-otp](https://sortui.dev/docs/components/input-otp)

**Koncepty web (Layers)**
- „Login Screen – Alternative ID” (George Ranson, „Login Screen explorations for a prop firm”): czarne tło, karta z **zieloną poświatą w pionowe smugi** u góry, logo, wyśrodkowane „Welcome Back” i „Please enter your details to access dashboard”. Dalej dwa przyciski z ikonami Google i Apple obok siebie, separator „Or”, etykiety z czerwoną gwiazdką (wymagane), placeholder „Enter Email ID”. Pole hasła ma przekreślone oko po prawej. Niżej „Remember me” i zielony link „Forgot Password?” po prawej, gradientowy zielony „Sign in” i „Don't have an account yet? Sign Up”. [H] — [layers.to/layers/cm6s7b7qp000wjo0byzd0o7qh-login-screen-alternative-id](https://layers.to/layers/cm6s7b7qp000wjo0byzd0o7qh-login-screen-alternative-id)
- „Same-page login” (Zedsy): wideo. Na pierwszej klatce w nawigacji jest przycisk „Log in” z **podpowiedzią skrótu klawiszowego „L”**. Na miniaturze w wynikach wyszukiwania widać stan rozwinięty: panel z polami e-mail i hasła oraz przyciskiem „Log in” nad stroną, bez przechodzenia na osobną podstronę. Przebiegu animacji nie zweryfikowałem, bo wyciąganie klatek się nie udało. [M] — [layers.to/layers/clz14dbfe000cl80dro3jlu0h-same-page-login](https://layers.to/layers/clz14dbfe000cl80dro3jlu0h-same-page-login)
- Miniatury w wynikach „login” pokazują powtarzalne motywy: wyśrodkowana karta na ciemnym albo gradientowym tle, glassmorphism („Welcome back” na granatowym gradiencie), split-screen (formularz po lewej, grafika lub cytat po prawej, np. „Postdrips · Sign Up”). [M] — [layers.to/search?q=login](https://layers.to/search?q=login)

### Inferences
- **Dla Spinki: logowanie krokowe, najpierw identyfikator.** Na ekranie 1 jest jedno pytanie („Jak chcesz się zalogować?” albo „Podaj e-mail”). Na ekranie 2 identyfikator jest tylko do odczytu z linkiem „Zmień” (Manus, Tesla, Viator). Każdy ekran ma jedną decyzję, co pasuje do osób mniej obytych z technologią.
- **Widoczność hasła: przycisk tekstowy „Pokaż” / „Ukryj”** (jak Vivino) albo ikona oka z dostępną nazwą i `aria-pressed`. Tekst jest bardziej jednoznaczny dla starszych użytkowników niż samo oko. Pod polem można dodać checkbox jak u Google, co daje większy cel dotyku. Przycisk czyszczenia (x) warto dawać tylko w polach identyfikatora.
- **Walidacja jak w SortUI**: osobny komunikat dla każdej reguły, czerwona etykieta i ramka. Dodatkowo, bo nie wolno polegać na samym kolorze, ikona i tekst z prefiksem „Błąd:”. Komunikaty pokazywać po opuszczeniu pola albo po wysłaniu, nie przy każdym znaku.
- **Nieaktywne przyciski z obserwacji (Tabby, Keeta, Revolut, State Farm, Cash App) traktować ostrożnie.** Szary przycisk nie mówi, czego brakuje. W prototypie lepiej zostawić przycisk aktywny i po kliknięciu wskazać brakujące pole. Jeśli już blokować, to z widoczną podpowiedzią („Wpisz 6 cyfr kodu”).
- **OTP**: wybór kanału jako duże karty radio (Cash App), formatowanie kodu w grupy, licznik ponownej wysyłki („Nowy kod możesz wysłać za 59 s”), informacja o ważności i folderze spam (State Farm). Pole jednokomórkowe z `autocomplete="one-time-code"` i obsługą wklejania jest prostsze i bardziej dostępne niż 6 komórek. Komórki (SortUI) wyglądają ładnie, ale gorzej działają z czytnikami ekranu i wklejaniem, chyba że są zrobione bardzo starannie.
- **Ścieżka awaryjna zawsze na ekranie** („Nie mam dostępu do e-maila”, „Zaloguj inaczej”), jak w Revolut, Google i Nibble.
- **Ekran ładowania i sukcesu: na zrzutach tego nie widać.** Wzorzec (spinner w przycisku, stan „Zalogowano”) trzeba wziąć z innych źródeł.
- **Czego unikać**: przycisków logowania społecznościowego (Google, Facebook, Apple), bo w kontekście spraw urzędowych sugerują profilowanie i nie pasują. Unikać też czerwieni jako koloru głównego przycisku (Netflix, Todoist, TIDE), bo u nas czerwień ma oznaczać błąd. Odpuścić neonowej poświaty i stylistyki „tradingowej” z konceptu TradePulse, reCAPTCHA w prototypie i skrótu klawiszowego „L” z konceptu Zedsy (na mobile bez znaczenia). Nie kopiować wyglądu ani nazw logowania państwowego. Spinka nie może udawać mObywatela ani profilu zaufanego.

### Gaps
- Nie widziałem ekranów **ładowania i sukcesu po zalogowaniu** ani **komunikatów o błędnym haśle** w żadnej kolekcji (publiczne siatki Mobbin pokazują pojedyncze klatki).
- Na zrzutach nie da się sprawdzić animacji przejść między krokami logowania ani animacji kursora w Input OTP.
- Nie wiem, co dokładnie robią linki „ID cards | Pay bill” na ekranie logowania State Farm (dostęp bez logowania czy skrót do logowania).

## Pytanie 3: Nawigacja i dolne paski zakładek

### Takeaway
Wdrożone aplikacje finansowe mają najczęściej **4–5 zakładek z ikoną i krótkim podpisem**. Aktywna zakładka różni się kolorem lub wypełnieniem ikony, czasem tłem albo kreską. Coraz częściej pasek jest **pływającą pigułką** albo ma obok osobny przycisk akcji. Najciekawszy dla nas jest Vipps: nad paskiem siedzi kontekstowy pasek akcji z „Scan” i „Show QR”.

### Cited Findings
Wszystko z [mobbin.com/explore/mobile/ui-elements/tab-bar](https://mobbin.com/explore/mobile/ui-elements/tab-bar), [H]:
- **Vipps** (płatności, Norwegia): pomarańczowa, zaokrąglona **pływająca belka akcji** z czterema przyciskami „Send / Request / Scan / Show QR” wisi nad zwykłym paskiem „Home / Activities / Groups / Me”. Aktywny „Home” jest niebieski.
- **Nextdoor**: pasek jako **pływająca biała pigułka** (Home, Search, For Sale, Faves), a obok osobny zielony okrągły przycisk „Post”.
- **stoic.**: pięć pozycji (Today, Inspirations, czarny okrągły „+” na środku, Library, Journey).
- **On**: pasek z samymi ikonami (bez podpisów) i pływająca czarna pigułka „Menu”.
- **Origin** (finanse): **sześć pozycji** (HOME, SPENDING, PORTFOLIO, INVEST, ADVICE, MORE) z bardzo małymi podpisami wersalikami. Aktywna ma zaokrąglone tło.
- **Monarch** (finanse): pięć pozycji (Dashboard, Accounts, Transactions, Cash Flow, Budget). Aktywna ma pogrubioną, wypełnioną ikonę.
- **Shake Shack**: aktywna zakładka „Order” ma zielony pasek u góry i jasne tło.
- **Ubank**: Home, Accounts, Pay, Cards, Settings. **Trust Wallet**: Home, Trending, Swap, Earn, Discover, aktywna niebieska.
- **Swiggy**: sześć pozycji (Food, Offer Zone, Bolt, Eatlist, Card, Reorder).

### Inferences
- **Dla Spinki: 4, najwyżej 5 zakładek z podpisami** (np. Sprawy · Dokumenty · Szukaj · Więcej, z ewentualnym „Kod QR”, jeśli ma sens w koncepcie). Sześć pozycji z mikropodpisami wersalikami (Origin, Swiggy) czyta się źle i tego unikać.
- **Kontekstowy pasek akcji jak w Vipps** pasuje do ekranu dokumentu albo sprawy, np. „Udostępnij / Pokaż kod / Pobierz PDF”. Działania są przy treści, a dolny pasek zostaje dla nawigacji.
- Aktywny stan pokazywać **dwoma sygnałami** (wypełniona ikona plus kolor albo tło), nie samym kolorem. Shake Shack i Origin pokazują, że tło lub kreska są czytelne.
- **Unikać**: pasków z samymi ikonami bez podpisów (On), środkowego „+” (to akcja twórcza, Spinka nie ma czego „tworzyć”) i pływającej pigułki zasłaniającej treść bez marginesu u dołu listy.

### Gaps
- Na zrzutach nie widać animacji przełączania zakładek (przesuwający się wskaźnik, odbicie ikony). Kolekcje statyczne tego nie pokazują.

## Pytanie 4: Portfele dokumentów i kart, ekrany „bankowe”

### Takeaway
Najbliżej portfela dokumentów jest **KakaoBank**. Każde konto to osobna, pełnej szerokości kolorowa karta z nazwą, kwotą i dwoma szybkimi akcjami, ułożone pionowo jedna pod drugą. Ekrany bankowe łączą **jedną dużą kartę główną** z siatką kafli, a puste stany i podpowiedzi są zamykanymi kartami.

### Cited Findings
Z [mobbin.com/explore/mobile/screens/wallet-balance](https://mobbin.com/explore/mobile/screens/wallet-balance), [H]:
- **KakaoBank**: na górze karta promocyjna z ilustracją, pod nią pionowo ułożone **kolorowe karty kont** (miętowa, koralowa, niebieska, beżowa) z zaokrąglonymi rogami. Każda ma nazwę, kwotę, menu „…” i dwa małe przyciski akcji. Na dole pasek z czterema zakładkami. Ekran szczegółu konta: duża kwota na kolorowym tle, dwa przyciski, pod nimi lista transakcji (data po lewej, opis, kwota po prawej, wpływy na niebiesko, saldo po operacji mniejszym drukiem).
- **Ubank Money App**: „Hi there”, karta „Spend account $472.18”, karta pustego stanu „Bill Planner” z **przerywaną ramką**, ilustracją i linkiem „Get started”, zamykana karta „Set up your pay cycle” z (x).
- **Plata Card**: duża kwota, rząd miniatur kart płatniczych z kafelkiem „+”, trzy kafle akcji (Top-up, Bill pay, Transfer), karta „Credit payment / Due by August 5”.
- **Trust Wallet**: kwota wyśrodkowana, cztery okrągłe przyciski akcji (Send, Swap wyróżniony, Fund, Sell), segment „Crypto / NFTs”, wiersze listy (ikona, nazwa, chip sieci, wartość po prawej).

Z [mobbin.com/explore/mobile/screens/bank-app](https://mobbin.com/explore/mobile/screens/bank-app), [H]:
- **Klarna**: pole szukania na górze, rząd ikon-skrótów (Shop, In-store, Rewards, Deals, Saved), zamykana karta podpowiedzi, skróty statusów zamówień (All orders, On its way, Delivered, Returns), „Track all your orders”.
- **Plum**: fioletowa karta wartości, siatka 2×2 (Pockets, Investments, Pensions, Card) i wiersz **„Get set up – 2 of 5 complete”** z pierścieniem postępu.
- Fioletowy ekran bankowy (nazwy aplikacji nie widziałem): pusty stan „No transactions yet” i zamykana podpowiedź **„Customize your Home screen – Long press and drag widgets to reorder”**.

### Inferences
- **Dla Spinki: karta sprawy lub dokumentu jak w KakaoBank.** Pełna szerokość, nazwa, najważniejszy status jednym zdaniem (np. „Czeka na Twój podpis do 3.12”) i najwyżej 2 akcje. Kolor tła karty powinien oznaczać **kategorię**, nie status, a status dostaje osobny znacznik z tekstem.
- Szczegół jak w KakaoBank: na górze najważniejsza informacja, pod nią **historia jako lista z datą po lewej**. Dobrze pasuje do osi czasu sprawy urzędowej.
- **„2 z 5 kroków”** (Plum) to dobry wzorzec dla spraw wieloetapowych.
- **Pusty stan z przerywaną ramką i jednym „Zacznij”** (Ubank) oraz **zamykane podpowiedzi** to łagodny sposób uczenia bez osobnego onboardingu.
- **Unikać**: wielkich kwot i elementów spekulacyjnych (swap, krypto), bannerów reklamowych (Grab, Klarna) i gęstych rzędów ikon-skrótów bez podpisów. Sprawy urzędowe wymagają spokoju, nie wyprzedaży.

### Gaps
- Na publicznych zrzutach nie znalazłem **portfela dokumentów tożsamości** (prawo jazdy, dowód) w stylu Apple Wallet. Mobbin pokazuje głównie karty płatnicze i konta.
- Nie widać animacji rozsuwania stosu kart.

## Pytanie 5: Wyszukiwanie i wiersze list

### Takeaway
Dobre wyszukiwanie w kolekcjach ma: **pole z „Cancel” i (x)**, **zakładki zakresu** (All / Posts / Businesses), **wyniki pogrupowane z nagłówkami sekcji i „See all”** oraz **pusty stan z podpowiedziami-chipami**. Wiersze mają ikonę lub avatar, tytuł, jeden wiersz podtytułu i ewentualnie wartość albo strzałkę po prawej.

### Cited Findings
Z [mobbin.com/explore/mobile/screens/search](https://mobbin.com/explore/mobile/screens/search), [H]:
- **Nextdoor**: pole „community” ze strzałką wstecz, zakładki „All / Posts / Businesses / Pages”, sekcje **„NEIGHBORS”** i **„EVENTS”** z „See all”, wiersze z avatarem lub ikoną, tytułem i jednym lub dwoma wierszami podtytułu.
- **stoic.**: pusty stan wyszukiwania z ikoną lupy, „What are you looking for?” i „Explore your old entries and library of exercises and quotes.” Pod spodem **chipy podpowiedzi** (Dream Journal, Therapy, Sleep, Stress, Morning, Focus, Yesterday, 2025-07-19), zakładki „All / Exercises / Quotes / Your entries” i „Cancel” obok pola.
- Wyszukiwanie miejsca „Menlo Park” (aplikacji nie zidentyfikowałem): wyniki **pogrupowane po typie** („Cities”, „Train stations”, „Hotels”), każdy wiersz z ikoną typu.
- **Swiggy**: pole z (x) i mikrofonem, zakładki „Restaurants / Dishes”, chipy filtrów („Sort By”, „Food in 10 mins”).
- **On**: „15 results” i ikona filtra. Inny ekran („Send to”): karta prośby o uprawnienie **„Find friends faster with your contact list – Give access”** w wynikach.

### Inferences
- **Dla Spinki**: wyszukiwarka z zakresami „Wszystko / Sprawy / Dokumenty / Usługi”. Wyniki grupować sekcjami z liczbą i „Zobacz wszystkie”, każdy wiersz z ikoną typu (jak „Menlo Park”). Gdy użytkownik nic nie wpisał, pokazać ostatnie wyszukiwania i chipy z typowymi zadaniami („Dowód osobisty”, „Zameldowanie”, „Mandat”), jak w stoic.
- Wiersz listy: **ikona typu, tytuł, jedna linia statusu, strzałka**. Wartość po prawej (jak kwota w Trust Wallet) to dla nas termin lub status. Najwyżej dwie linie tekstu.
- **Unikać**: wyszukiwania głosowego jako głównej funkcji, reklam i „Sponsored” w wynikach (Walmart) oraz filtrów-chipów bez wyraźnego stanu aktywnego.

### Gaps
- Nie widziałem animacji wejścia do wyszukiwania (rozwijanie pola, pojawianie się klawiatury, przejście z paska).

## Pytanie 6: Ekrany powitalne i onboarding (fintech, bank, tożsamość, administracja)

### Takeaway
Ekrany powitalne wdrożonych aplikacji mają **jeden duży nagłówek, jedną ilustrację lub zdjęcie i dwa przyciski** (główny „Utwórz” i drugorzędny „Mam już konto”), a pod nimi drobną notkę prawną. Niektóre dają też **„Continue as guest”**. W publicznych kolekcjach nie znalazłem żadnego przykładu aplikacji państwowej ani tożsamościowej.

### Cited Findings
Z [mobbin.com/explore/mobile/screens/welcome-get-started](https://mobbin.com/explore/mobile/screens/welcome-get-started), [H]:
- **Trust Wallet**: izometryczna ilustracja, nagłówek wyrównany do lewej („Own, control, and leverage the power of your digital assets”), niebieski główny „Create new wallet”, szary drugorzędny „I already have a wallet”, a pod nimi „By tapping any button you agree and consent to our Terms of Service and Privacy Policy.”
- **On**: zdjęcie na cały ekran, „Yours. On the move.”, obok siebie obrysowany „Log in” i biały wypełniony „Sign up”, pod nimi **„Continue as guest”**.
- **Origin** (finanse): nagłówek szeryfowy „Unite your finances”, podtytuł „The only personal finance app you need.”, 3D monety, kropki karuzeli, obrysowany „SIGN IN” i wypełniony granatowy „SIGN UP”.
- **Abode**: kolorowa ilustracja, wskaźnik postępu u góry i mały przycisk-pigułka „Login” w prawym górnym rogu.

### Inferences
- **Dla Spinki**: ekran wejścia z nagłówkiem mówiącym, czym jest aplikacja, i **jawną informacją, że to nieoficjalny koncept**. Główny przycisk „Zacznij” plus drugorzędny „Mam już konto”, a do tego „Zobacz przykładowe sprawy bez logowania” (wzorzec „Continue as guest” z On). Bardzo przydatne w prototypie do testów.
- Notkę prawną dać pod przyciskami jak Trust Wallet, ale **zwykłym językiem i z linkiem do wersji „w skrócie”**.
- Kropki karuzeli (Origin) i wskaźnik u góry (Abode) sygnalizują kilka plansz onboardingu. W Spince lepiej **jedna plansza i nauka w kontekście** (zamykane podpowiedzi jak w Ubank i na fioletowym ekranie bankowym), bo plansze się przewija bez czytania.
- **Unikać**: 3D monet i krypto-estetyki (Origin, Trust Wallet), zdjęć lifestyle'owych (On) i godła czy barw państwowych, które sugerowałyby oficjalność.

### Gaps
- W publicznie widocznej części kolekcji nie znalazłem **aplikacji rządowych ani tożsamościowych** (np. Singpass, GOV.UK, ID.me). Ich onboarding trzeba wziąć z innych notatek lub źródeł.
- Nie widziałem animacji przejść między planszami onboardingu.
