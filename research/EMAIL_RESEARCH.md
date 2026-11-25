# Badanie korespondencji e-mail

Data: 25 listopada 2026. Dostęp: konektor Gmail podłączony do tej sesji, **wyłącznie odczyt**
(narzędzie `search_threads`). Żadna wiadomość nie została wysłana, przekazana, oznaczona, przeniesiona ani usunięta.

## Wynik w jednym zdaniu

W podłączonej skrzynce **nie ma korespondencji dotyczącej tego projektu**. Nie ma więc z czego wyprowadzić wymagań,
decyzji ani pomysłów. Ten dokument opisuje, czego szukano, żeby wynik dało się sprawdzić i powtórzyć.

## Uwaga o koncie

Podłączona do sesji skrzynka Gmail to **inne konto** niż adres, z którego prowadzona jest ta sesja. Jeśli korespondencja
o projekcie jest na innym koncie, trzeba podłączyć właściwe konto w ustawieniach konektorów claude.ai i powtórzyć
wyszukiwanie. Adresów nie zapisujemy w repozytorium, bo jest publiczne.

## Co sprawdzono

| Zapytanie (składnia Gmail) | Wynik |
|---|---|
| `mObywatel OR mobywatel OR Spinka` | 0 wątków |
| `{mObywatel mobywatel "m obywatel" Spinka mollo-glitch "e-Doręczenia" "e-doreczenia" mDowód "profil zaufany" wniosek urząd}` | 3 wątki, wszystkie niezwiązane (newslettery serwisów zleceń i sieci zawodowej) |
| `{obywatel obywatela obywatelski GovTech hackathon "usługi publiczne" "administracja publiczna" "Ministerstwo Cyfryzacji" COI NASK}` | 0 wątków |
| `{obywatel "m-obywatel" mobywatel.gov.pl gov.pl cyfryzacja prototyp hackathon konkurs aplikacja}` | 7 wątków, wszystkie niezwiązane (dopasowanie na słowo „aplikacja” w reklamach i alertach konta) |
| `{from:github.com from:noreply@github.com subject:mobywatel figma prototyp makieta UX UI projekt}` | wątki o innych projektach (strony firmowe, zlecenia, sieć zawodowa); nic o tym projekcie |
| `has:attachment {filename:pdf filename:fig filename:png filename:docx} {aplikacja prototyp projekt makieta}` | 0 wątków |
| wiadomości wysłane między kontami użytkownika | 7 wątków, żaden nie dotyczy tego projektu (inne zlecenia) |

Wątków niezwiązanych z projektem nie otwierano. Ich treści i nadawców nie przenosimy do tego dokumentu.

## Podsumowanie według kategorii

1. **Potwierdzone wymagania:** brak w poczcie. Obowiązują wymagania z poleceń w tej sesji (zebrane w
   `aplikacja/docs/spinka-2-plan.md` i `research/PRODUCT_AND_UX_AUDIT.md`).
2. **Pomysły produktowe:** brak w poczcie.
3. **Decyzje projektowe i UX:** brak w poczcie.
4. **Wymagania techniczne:** brak w poczcie.
5. **Otwarte pytania:**
   - Czy korespondencja o projekcie istnieje na innym koncie (np. tym, z którego prowadzona jest sesja)?
   - Czy materiały z konkursu mObywatel Challenge (regulamin, brief, oceny jury) są gdzieś zapisane? Nie ma ich ani w poczcie,
     ani w repozytorium.
6. **Szanse:** po podłączeniu właściwej skrzynki powtórzyć zapytania z tabeli i porównać wynik z audytem.

## Sprzeczności z obecną wersją

Brak danych do porównania.
