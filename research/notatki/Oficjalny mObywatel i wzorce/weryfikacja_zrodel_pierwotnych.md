# Weryfikacja w źródłach pierwotnych (koordynator, 25.11.2026, ok. 19:40 UTC)

Po dopuszczeniu hostów w ustawieniach sieci środowiska pobrano strony bezpośrednio (curl i Chromium headless).

## App Store (https://apps.apple.com/pl/app/mobywatel/id1339613469), pobrane 25.11.2026

- Identyfikator aplikacji: **id1339613469** (strona istnieje; id1339418080 z polecenia nie był sprawdzany i jest prawdopodobnie błędny).
- Sekcja „Version History” (strona w wersji angielskiej mimo /pl/):
  - **4.95.0 — „19 hr ago”** względem pobrania, czyli 24.11.2026 (czas UTC wieczorem). Notatka: „We performed optimizations and introduced minor improvements to the app.”
  - 4.94.0 — 10 Nov. Ta sama notatka.
  - 4.93.1 — 30 Oct. Ta sama notatka.
  - 4.93.0 — 27 Oct. „“What’s New” is getting a new format: short Stories! …” + optymalizacje.
  - 4.92.2 — 20 Oct. Optymalizacje.
  - 4.92.1 — 15 Oct. „You can now download and save a confirmation of your vehicle’s motor liability insurance (OC) verification.”
- Wymagania: „Requires iOS 16.0 or later.” Rozmiar 345.6 MB. Ocena 4.8, 814 659 ocen (JSON-LD strony). Copyright © Ministerstwo Cyfryzacji.
- Uwaga: subagent (na podstawie snippetów wyszukiwarki) przypisał „Co nowego jako stories” do 4.93.1; strona App Store pokazuje tę notatkę przy **4.93.0**. Wersja z App Store ma pierwszeństwo.

## Google Play (https://play.google.com/store/apps/details?id=pl.nask.mobywatel&hl=pl), pobrane 25.11.2026

- Pakiet `pl.nask.mobywatel`.
- Wersja w danych strony (pole 141): **„4.94.0 (6736)”**, minimalny Android **8.0**.
- „Ostatnia aktualizacja: **23 lis 2026**” (znacznik 1795438949). Uwaga: data aktualizacji karty w Google Play może dotyczyć też zmian samej karty; wersja w danych to 4.94.0.
- „Co nowego”: „Przeprowadziliśmy optymalizacje i wdrożyliśmy drobne usprawnienia w aplikacji.”
- Ocena 4,8, ok. 750 tys. opinii. Opinie wskazujące wersję mają „4.94.0 (6736)”; jedna z 25.11 zgłasza czarny ekran po logowaniu po aktualizacji do 4.94.0 (pojedyncza opinia, nie potwierdzony problem).
- Opis w sklepie (oficjalny tekst): łatwy start przez profil zaufany, e-dowód lub bankowość elektroniczną; „Cyfrowe dokumenty w jednym miejscu – mDowód, mPrawo jazdy, legitymacje, Karta Dużej Rodziny i wiele innych”; „Zastrzeż PESEL i Bezpiecznie w sieci”; „recept, liczby punktów karnych czy pomiarów jakości powietrza”; „Powiadomienia, gdy Twoje dokumenty lub polisy OC będą traciły ważność”. Wydawca techniczny: Centralny Ośrodek Informatyki. Pomoc: dni robocze 7–18.

**Wniosek:** w dniu badania najnowsza wersja na iOS to 4.95.0 (24.11.2026), a na Androidzie 4.94.0 (build 6736) według karty Google Play z 23.11.2026. 4.95.0 na Androidzie mogła być w stopniowym wdrażaniu (niepotwierdzone). Minimalna wymagana wersja 4.93.1 (od 16–17.11.2026) to coś innego niż najnowsza wersja.

## gov.pl/web/mobywatel, pobrane 25.11.2026

- „mObywatel to bezpłatna aplikacja … cyfrowe centrum dowodzenia”; „dziesiątki cyfrowych dokumentów, elektroniczne formularze i wnioski, … proste płatności …, podpis kwalifikowany”.
- „Tylko na lata 2025–2026 zaplanowano wdrożenie aż 36 nowości … co miesiąc pojawiają się nowe dokumenty i usługi”.
- Wirtualny Asystent na modelu PLLuM: odpowiada na pytania o administrację i działanie aplikacji, „wypowiedzi bazują na sprawdzonych źródłach”, „czat nie ma dostępu do danych osobowych”.
- mDowód: odrębna seria, numer, data wydania i ważności; nie działa przy wniosku o nowy dowód i za granicą.
- mObywatel Junior: legitymacja szkolna, Karta Dużej Rodziny, tymczasowe prawo jazdy, legitymacja osoby niepełnosprawnej, Legitymacja Ulgowych Usług Transportowych.
- Serwis mObywatel.gov.pl: e-skrzynki, „Kierowca i pojazdy”, historia spraw.

## Deklaracja dostępności aplikacji (Android), https://www.gov.pl/web/mobywatel-w-aplikacji/dostepnosc, pobrane 25.11.2026

- Data sporządzenia i przeglądu: 30.03.2026. Stan: **częściowo zgodna**. Samoocena.
- Wymienione niezgodności ujawniają nazwy ekranów: „Aktywuj aplikację”, „Wybierz dokumenty”, „Ulubione usługi” (zmiana kolejności tylko przeciąganiem), „Dostosuj widok” (duże karty ↔ lista, lista nieogłaszana jako lista), usługa „Sprawdź PESEL” (podsumowanie z przyciskami „Zmień”), „Zastrzeż PESEL” (historia w kartach), „Szkolenia obronne”, „Zapoznaj się z dokumentami”.

## Ministerstwo Cyfryzacji, wiadomości (https://www.gov.pl/web/cyfryzacja/wiadomosci), pobrane 25.11.2026

- 24.11.2026: „Europejski Portfel Tożsamości Cyfrowej … 89 firm i instytucji z 16 krajów bierze udział w testach” — portfel w testach, nie w aplikacji.
- 23.11.2026: Polska na 21. miejscu w UN E-Government Survey 2026; wymienione usługi: mObywatel, e-Doręczenia, ePłatności, EZD RP.
- 19.11.2026: „ePUAP ponownie działa w pełnym zakresie” po incydencie bezpieczeństwa wykrytym 10.11.2026.

## Niedostępne

- **info.mobywatel.gov.pl**: HTTP 403 „The request is blocked.” zarówno dla curl, jak i Chromium headless (zapora serwisu, nie ustawienia sieci sesji). Fakty przypisane temu serwisowi w notatkach subagentów pochodzą ze snippetów wyszukiwarki.
- www.gov.pl/web/mobywatel-w-aplikacji (strona główna): 403 w Chromium headless; podstrona z deklaracją dostępności działała.
