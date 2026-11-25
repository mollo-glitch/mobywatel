# Kierunek projektowy

Data: 25 listopada 2026. Podstawa: `PRODUCT_AND_UX_AUDIT.md`, `MOBYWATEL_OFFICIAL_RESEARCH.md`, notatki w
`research/notatki/`. Tryb pracy: aplikacja do załatwiania spraw („Operate”), więc ambicja to precyzja,
czytelność i spójność, a nie ozdoba.

## 1. Tożsamość produktu

Spinka jest **warstwą spraw** dla aplikacji publicznej: odpowiada na pytanie „co mam teraz zrobić i dlaczego”.
Oficjalny mObywatel stawia na pierwszym miejscu dokumenty (ekran główny to portfel dokumentów, usługi w osobnej
zakładce). Spinka nie kopiuje tego układu. Jej Start to sprawy uporządkowane według skutków i terminów, a dokumenty,
usługi i asystent są zakładkami obok. To jest różnica, którą prototyp ma pokazać.

Zasady tożsamości:

- Nieoficjalny prototyp konkursowy, oznaczony na każdym ekranie (pasek „Prototyp · dane fikcyjne · nic nie jest
  wysyłane”). Bez udawania połączeń z urzędem, potwierdzeń urzędowych i weryfikacji tożsamości.
- Własne elementy: znak Spinki, koperta jako metafora sprawy, krój Poltawski Nowy w warstwie asystenta, fala
  zabezpieczająca (`--sig-wave`). Nie przenosimy ekranów, ikon ani układów oficjalnej aplikacji.
- **Otwarta decyzja autora:** godło i nazwa „mObywatel” w nagłówku. Nie zmieniamy ich w tej rundzie, bo zasady użycia
  godła nie są wyjaśnione, a wcześniejsza decyzja w tej sprawie należy do autora.

## 2. Zasady projektowe

1. **Jedna rzecz najważniejsza na ekranie.** Jeden wypełniony przycisk główny w widoku. Reszta to przyciski drugorzędne
   lub łącza.
2. **Kolor znaczy jedno.** Czerwień marki to akcja główna i aktywna zakładka. Pilność ma własny sygnał: etykieta tekstowa
   i ikona, kolor tylko wspiera.
3. **Listy zamiast siatek kart**, gdy element prowadzi dalej. Lista czyta się od góry, siatka każe porównywać.
4. **Każda sprawa ma odpowiedź „co dalej”**: termin, skutek i następny krok (zostaje z Spinki 2.0).
5. **Uczciwość jest cicha, ale stała.** Symulację oznaczamy zawsze, jednym spójnym komponentem, bez przerywanych ramek.
6. **Najpierw to, co znane.** Wzorce znane z aplikacji publicznych (zakładka Usługi z wyszukiwarką, przełącznik
   „karty / lista” dla dokumentów, „Sprawdź odpowiedzi” przed wysłaniem) są lepsze niż własne wynalazki.
7. **Dostępność bez wyjątków**: każdy gest ma odpowiednik przyciskiem i klawiaturą (oficjalna deklaracja dostępności
   wymienia zmianę kolejności usług tylko przeciąganiem i listę dokumentów nieogłaszaną jako lista; tego unikamy).

## 3. Architektura informacji

```
Start (Centrum spraw)      Dokumenty         Spinka            Usługi                 Więcej
├ Wymaga Twojej uwagi      ├ Karty | Lista   ├ rozmowa         ├ Szukaj (na górze)    ├ Profil
├ Zapytaj Spinkę           └ Dokument        └ głos            ├ Wersje robocze       ├ Twoje sprawy: Sprawy, Skrzynka,
├ Na skróty (4)              └ dane, akcje                     ├ Pisma i płatności    │  Kalendarz, Płatności
├ Twoje sprawy → Sprawy                                        ├ Sprawy według        ├ Ty i bliscy: Rodzina,
└ Twoje dokumenty                                              │  tematu (6 grup)     │  Bezpieczeństwo
                                                               └ Zapytaj Spinkę       ├ Koncepcje: Portfel EU
                                                                                      ├ O prototypie, Twoje dane
                                                                                      └ Wygoda i dostępność
```

Zmiana względem stanu „przed”: **Usługi** dostają zakładkę, a **Sprawy** z niej schodzą. Start już pokazuje to samo co
Sprawy („Wymaga Twojej uwagi” i „Twoje sprawy”), a ekran Sprawy zostaje i jest pod „Wszystkie” na Starcie oraz w Więcej.
Wyszukiwarka przechodzi z Więcej na górę Usług (oficjalna aplikacja ma osobną zakładkę Szukaj od wersji 4.82.0; przy
pięciu zakładkach łączymy wyszukiwanie z katalogiem, bo szuka się głównie usług).

## 4. Model nawigacji

- Pasek dolny, 5 zakładek: **Start · Dokumenty · Spinka · Usługi · Więcej**. Spinka zostaje w środku, bo jest sednem
  koncepcji (w oficjalnej aplikacji ikona asystenta w nagłówku bywa trudna do znalezienia).
- Głębiej stos ekranów z „Wróć”. Każda zakładka pamięta przewinięcie.
- Nagłówek: powiadomienia, większy tekst, profil (bez zmian).

## 5. Hierarchia wizualna

- Start: data i stan bezpieczeństwa → najważniejsza sprawa (jedyna z przyciskiem głównym) → dwie kolejne (przyciski
  drugorzędne) → pytanie do Spinki → 4 skróty → sprawy w toku → dokumenty.
- Pilność: etykieta „Pilne” lub „Wkrótce” przy terminie i cienki znacznik przy krawędzi karty. Gruba czerwona krawędź
  tylko dla najwyższego skutku.

## 6. Typografia

Bez zmiany krojów (sprawdzone w poprzednich rundach, wysoka czytelność): Atkinson Hyperlegible Next dla tekstu i danych,
IBM Plex Sans dla nagłówków ekranów i kart, Poltawski Nowy tylko w warstwie Spinki. Tekst podstawowy 17 px
(1.0625 rem), skala ×1.18 i ×1.32 dla większego tekstu. Cyfry tabelaryczne w datach i kwotach.

## 7. Kolory

Tokeny w `styles.css` zostają. Zmienia się użycie:

| Rola | Token | Użycie |
|---|---|---|
| Akcja główna, aktywna zakładka | `--accent` #C8102E | jeden przycisk główny na widok |
| Pilne, błąd | `--danger` #A3122A + ikona i słowo | termin ≤ 3 dni, skutek wysoki, błąd walidacji |
| Wkrótce | `--warn` / `--warn-mark` | termin w ciągu 2 tygodni |
| Informacja, symulacja | `--info` | znacznik „Symulacja” (pełna linia, nie przerywana) |
| Powierzchnie | `--surface`, `--surface-2`, `--line` | listy i grupy; cień tylko pod kartami spraw |

## 8. Odstępy i układ

Margines boczny 16 px (`--gutter-*`), rytm 8 px. Listy w grupach z przerwą 1 px (jak dotąd `ul.group`). Na komputerze
bez zmian: aplikacja w ramce telefonu, obok przewodnik.

## 9. Komponenty

Bez nowych duplikatów. Używamy `ds.js`: `U.linkRow` (wiersze list), `U.pill`, `U.sim`, `U.secHead`, `U.empty`,
`U.chips`. Zmiany:

- `U.sim` i `.s2-banner`: pełna cienka linia zamiast przerywanej, mniej wersalików.
- Nowy przełącznik widoku dokumentów (dwa przyciski z `aria-pressed`), wybór zapamiętany w przeglądarce.
- Kafelki `U.tile` zostają tylko tam, gdzie elementy są równorzędne i krótkie (4 skróty na Starcie, płaskie, bez cienia).

## 10. Telefon najpierw

Wszystko projektowane na 390 px i sprawdzane na 320 px (bez przewijania w bok) oraz przy największym tekście.
Cele dotyku co najmniej 44 px. Pasek kreatora nie zasłania fokusu (zostaje z poprzedniej rundy).

## 11. Wzorce interakcji

- Wyszukiwanie: wyniki na żywo pod polem, licznik ogłaszany czytnikowi, przy braku wyników propozycja pytania do Spinki.
- Kreatory: bez zmian (kroki, walidacja przy „Dalej”, podsumowanie, uczciwy koniec), zgodne z wzorcami GOV.UK
  „Question pages”, „Check answers” i „Confirmation pages” w części, która ma sens bez prawdziwego urzędu.
- Ruch: 150–250 ms dla elementów, 250–400 ms dla paneli, wyłączany przez `prefers-reduced-motion`.

## Czego unikamy

Ogólnych szablonów pulpitu, siatek identycznych kart, gradientów i szkła bez celu, dekoracji bez funkcji, przycisków
bez działania, udawanych integracji.
