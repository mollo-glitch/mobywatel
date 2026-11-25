# mObywatel (oficjalna aplikacja MC/COI): wersje i zmiany, stan na 2026-11-25

> **How these notes were gathered (read first)**
> - Access date for every source below: **2026-11-25**.
> - **No primary page could be fetched directly.** WebFetch failed with DNS/allowlist errors (`ENOTFOUND`) for apps.apple.com, play.google.com, info.mobywatel.gov.pl, www.dobreprogramy.pl, www.tabletowo.pl and mobywatel.en.uptodown.com. Per the brief, curl to gov.pl, Play and the App Store is blocked as well. To fetch these pages directly, those hosts have to be allowed in the session's network settings.
> - Every fact below therefore comes from **WebSearch result snippets and summaries**, not from reading the full pages. That includes the App Store "version history" entries, which were read from search-indexed snapshots of App Store pages for different countries. Confidence: **H** (high) means several independent sources agree, including an official one or a store snapshot. **M** (medium) means one secondary source or a store snapshot with an unclear date. **L** (low) means a single weak source or conflicting reports.
> - **App IDs:** the App Store URLs in the search results use **id1339613469** (e.g. apps.apple.com/pl/app/mobywatel/id1339613469). The ID **1339418080** from the brief did not appear in any result, so it is unverified and is probably wrong. The Android package **pl.nask.mobywatel** is confirmed by a tracker (mi9.com/package/pl.nask.mobywatel). APKMirror lists the publisher as "Ministerstwo Cyfryzacji".

## 1. Najnowsza wersja Android i iOS (latest release), daty, różnice

### Takeaway
On 2026-11-25 the latest release on **both platforms is very likely 4.94.0** (build 6736 on Android). iOS: the App Store lists 4.94.0 on **10 Nov 2026** (PL and UK snapshots). Android: APK trackers first saw 4.94.0 (6736) on **13 Nov 2026** (APKMirror) and **15 Nov 2026** (Uptodown). These are tracker upload dates, not a confirmed Google Play rollout date. The version numbers match on both platforms; only the rollout dates differ by a few days, and that difference is not verified.

### Cited Findings
- App Store (PL snapshot), version history: 4.91.0 on 1 Oct; 4.92.0 on 13 Oct; 4.92.1 on 15 Oct; 4.92.2 on 20 Oct; 4.93.0 on 27 Oct; 4.93.1 on 30 Oct; **4.94.0 on 10 Nov** (2026). — [App Store PL](https://apps.apple.com/pl/app/mobywatel/id1339613469?l=pl&platform=tv) (search snapshot) — M/H
- App Store UK snapshot gives 4.94.0 as 10 Nov. The US snapshot shows it as "4d ago", which is a relative date from an unknown capture date. Note for 4.94.0: "optimizations and minor improvements". — [App Store GB](https://apps.apple.com/gb/app/mobywatel/id1339613469), [App Store US](https://apps.apple.com/us/app/mobywatel/id1339613469) — M
- Some other storefront snapshots are stale: the English UK listing showed 4.92.2 at the top, and the Austrian listing showed 4.93.1 (30 Oct) at the top. — [App Store ES/en-GB](https://apps.apple.com/es/app/mobywatel/id1339613469?l=en-GB), [App Store AT](https://apps.apple.com/at/app/mobywatel/id1339613469?l=en-GB) — M (these show the cache dates of the snapshots, not the actual current state)
- Android: **mObywatel 4.94.0 (6736)** was uploaded to APKMirror on 13 Nov 2026 at 11:20 UTC (177.42 MB). This comes from the sidebar of another APKMirror page; the 4.94.0 page itself was not read. — [APKMirror](https://www.apkmirror.com/apk/ministerstwo-cyfryzacji/mobywatel-publiczna-aplikacja-mobilna/) — M
- Android: Uptodown lists 4.94.0 (6736), XAPK, dated 15 Nov 2026. — [Uptodown](https://mobywatel.en.uptodown.com/android/download) — M
- Android: APKMirror has **4.93.1 (6704)**, published by Ministerstwo Cyfryzacji. — [APKMirror 4.93.1](https://www.apkmirror.com/apk/ministerstwo-cyfryzacji/mobywatel-publiczna-aplikacja-mobilna/mobywatel-4-93-1-6704-release/) — H
- Polish press: "the latest release is 4.94.0; the App Store and Google Play are currently installing it". — [rp.pl / cyfrowa](https://cyfrowa.rp.pl/bezpieczenstwo/art45489961-ostatni-dzwonek-dla-uzytkownikow-mobywatela-starsze-wersje-przestana-dzialac); also [rynekzdrowia.pl](https://www.rynekzdrowia.pl/Polska-i-swiat/Ostatni-dzwonek-dla-uzytkownikow-mObywatela-Sprawdz-bo-stracisz-dostep-do-dokumentow,291286,15.html) — M
- One outlet reports that on 31 Oct the App Store showed 4.93.1 (released the day before), while the Google Play web page showed **4.93.0 from 29 Oct**. The same outlet warns that the web Play listing may not match what a given phone can install. — [android.com.pl](https://android.com.pl/tech/1099451-ekran-logowania-mobywatel-co-nowego/) / [devstockacademy.pl](https://devstockacademy.pl/blog/aktualnosci-i-wydarzenia/mobywatel-aktualizacja-4-93-1-do-16-listopada-2026/) (search summary does not say which of the two) — L/M
- Minimum OS: iOS 16.0 or later for 4.93.1; Android 8.0 or later for 4.93.0 (Google Play). — same search summary as above (android.com.pl / devstockacademy) — M

### Inferences
- The release cadence in autumn 2026 is about one minor version every 1 to 2 weeks (4.91 → 4.94 between 1 Oct and 10 Nov), with patches (x.y.1, x.y.2) a few days apart.
- iOS seems to get releases on the same day as Android or slightly earlier (4.93.0: App Store 27 Oct vs Play 29 Oct; 4.94.0: App Store 10 Nov vs trackers 13–15 Nov). This is only a hint, because tracker dates are not Play rollout dates.

### Gaps
- The Google Play page (pl.nask.mobywatel) could not be fetched, so the "Updated on" date and the current Android version are not confirmed by Google directly.
- I found no evidence of a version newer than 4.94.0 (e.g. 4.94.1 or 4.95.0) as of 25 Nov 2026. Given the cadence, a release after 10–15 Nov is possible but **unverified**.

## 2. Wymagana wersja minimalna (minimum required), not the same as the latest release

### Takeaway
**Confirmed:** the minimum required version is **4.93.1**, and the deadline was **16 Nov 2026**. The reason is the renewal of the (domain) certificate the app uses to talk to state registries. Version 4.93.1 is the **minimum**, not the latest release; the latest is 4.94.0 (section 1). The same requirement applies to **mObywatel Junior**.

### Cited Findings
- Official mObywatel news item "Sprawdź, czy Twój mObywatel wymaga aktualizacji": update by 16 Nov 2026 to 4.93.1 or newer, because of the certificate renewal. With automatic updates enabled, users don't need to do anything. To check the version, go to Więcej → O aplikacji, or look at the version number on the login screen. — [info.mobywatel.gov.pl](https://info.mobywatel.gov.pl/aktualnosci/sprawdz-czy-twoj-mObywatel-wymaga-aktualizacji) (snippet only; page not fetched) — H
- Official @mObywatelGOV account on X: "Do 16 listopada pobierz najnowszą wersję aplikacji (4.93.1) z Google Play lub App Store. Po 16 listopada aplikacja sama da Ci znać, że potrzebuje aktualizacji… Odnawiamy certyfikat". At the time of that post, 4.93.1 was the newest version; by mid-November it had become only the minimum. — [X @mObywatelGOV](https://x.com/mObywatelGOV/status/2118320427005006097) — H
- Reports disagree on what happens after the deadline. Some say an older version shows a message asking the user to update; others say that from 17 Nov login no longer works or the app "stops working properly". — [kaszuby24.pl](https://kaszuby24.pl/mobywatel-od-17-listopada-2026-tylko-wersja-4-93-1-lub-nowsza-jak-zaktualizowac/), [dobreprogramy.pl](https://www.dobreprogramy.pl/pilna-aktualizacja-mobywatela-starsze-wersje-przestana-dzialac,7351570912208928a), [rp.pl](https://www.rp.pl/prawo-dla-ciebie/art45458921-wazna-aktualizacja-mobywatela-uzytkownicy-maja-czas-do-16-listopada) — M (conflicting)
- After the deadline, Interia reported that the app had stopped working for some users who had not updated. — [GeekWeek Interia](https://geekweek.interia.pl/technologia/news-mobywatel-nie-dziala-zrob-to-by-odzyskac-dostep-do-konta,nId,23575466) — M
- Separately, the certificate of the mobywatel.gov.pl domain was also renewed on 16 Nov. This mainly affects businesses and institutions integrating through the API, not mobile users. — [android.com.pl](https://android.com.pl/tech/1100676-mobywatel-aktualizacja-certyfikat-2/), [portal.faktura.pl](https://portal.faktura.pl/technologia/mobywatel-wymaga-aktualizacji-uzytkownicy-maja-czas-do-16-listopada/) — M
- Earlier feature-level minimums in 2026 (not a global block): 4.80.0 for the March services; 4.84.0 for e-Doręczenia; 4.71.1 for the AI assistant. — sources in section 4 — M

### Inferences
- The 4.93.1 requirement is a server/certificate enforcement (older clients cannot handle the new certificate). It is not an app-store minimum. "Minimum 4.93.1" and "latest 4.94.0" are both true at the same time.

### Gaps
- The full official text (exact hour of the switch, whether this is a hard block or a soft prompt) could not be read, because info.mobywatel.gov.pl was not fetched.

## 3. Changelog for the most recent releases (2026)

### Takeaway
The store notes in autumn 2026 are short. The substantive entries are: 4.92.0 (Junior: biometric login and notifications), 4.92.1 (download a confirmation of a vehicle OC insurance check), 4.93.0 / 4.93.1 (new login screen and a "Co nowego" section in a stories format; the certificate requirement), and 4.94.0 ("optimizations and minor improvements"). For the first half of the year, versions and dates come only from the press.

### Cited Findings (newest first)
| Version | Date (2026) | Changes | Source / confidence |
|---|---|---|---|
| **4.94.0** (Android build 6736) | App Store 10 Nov; APKMirror 13 Nov; Uptodown 15 Nov | "Optimizations and minor improvements" | [App Store GB](https://apps.apple.com/gb/app/mobywatel/id1339613469), [Uptodown](https://mobywatel.en.uptodown.com/android/download) — M |
| **4.93.1** (Android build 6704) | App Store 30 Oct | Per the App Store notes: "Co nowego" in a new format of short stories. Became the **required minimum** from 16 Nov (certificate) | [App Store US](https://apps.apple.com/us/app/mobywatel/id1339613469), [APKMirror](https://www.apkmirror.com/apk/ministerstwo-cyfryzacji/mobywatel-publiczna-aplikacja-mobilna/mobywatel-4-93-1-6704-release/) — M/H |
| **4.93.0** | App Store 27 Oct; Play (web) 29 Oct | App Store note: "optimizations and minor improvements". Press: **new login screen** (photo of the red and white flag as the background, translucent buttons) and a **rebuilt "Co nowego" section** (stories instead of a list) | [App Store PL](https://apps.apple.com/pl/app/mobywatel/id1339613469?l=pl&platform=tv); [mobiRANK 30.10](https://mobirank.pl/2026/10/30/odswiezony-ekran-logowania-i-wygodniejsze-nowosci-w-mobywatelu-4-93/), [GeekWeek](https://geekweek.interia.pl/technologia/news-mobywatel-ma-nowy-ekran-logowania-jest-nowy-sposob-prezentow,nId,23566386), [tabletowo](https://www.tabletowo.pl/mobywatel-nowy-ekran-logowania-i-sekcja-co-nowego/), [android.com.pl](https://android.com.pl/tech/1099451-ekran-logowania-mobywatel-co-nowego/) — H |
| **4.92.2** | 20 Oct | (no notes found) | App Store PL snapshot — M |
| **4.92.1** | 15 Oct | Download and save a confirmation of a vehicle OC insurance check | [App Store US](https://apps.apple.com/us/app/mobywatel/id1339613469) — M |
| **4.92.0** | 13 Oct | **mObywatel Junior:** login with fingerprint or facial recognition (must be turned on in settings) and notifications in Junior. [onetech](https://onetech.pl/mobywatel-4-92-0-na-iphone-nowe-funkcje-i-wazne-zmiany/) describes 4.92.0 on iPhone | App Store US/GB snapshot — M. One search summary assigned Junior biometrics to 4.91.0, which conflicts with this; the App Store note text puts it in 4.92.0 |
| **4.91.0** | 1 Oct | (notes not found; see conflict above) | App Store PL snapshot — M |
| **4.85.0** | ~June | 4 new features: business management in CEIDG (suspension and proxies), reporting issues to sanepid (sanitary inspectorate), security alerts, plus (per another summary) trip registration in Odyseusz and checking a vehicle's OC; a notice to renew document certificates by 5 Aug 2026 | [GeekWeek "cztery nowości"](https://geekweek.interia.pl/technologia/news-mobywatel-z-nowa-aktualizacja-aplikacja-dostaje-cztery-nowos,nId,23505365), [spidersweb 06/2026](https://spidersweb.pl/2026/06/nowe-funkcje-w-mobywatelu-pobieraj-aktualizacje.html) — M. **Conflict:** one search summary attributed these to the "4.93.0" store listing, saying they "roll out gradually until 30 June"; the June/4.85 attribution is more plausible |
| **4.84.0** | ~June | **e-Doręczenia** (personal inbox) | [gov.pl/web/cyfryzacja](https://www.gov.pl/web/cyfryzacja/milowy-krok-w-cyfrowych-uslugach-e-doreczenia-w-mobywatelu) — H (version); exact date M |
| **4.82.0** | 12 May | Search for documents and services; reporting a need for fast internet access at a given address | [GazetaPrawna](https://www.gazetaprawna.pl/nowe-technologie/uslugi-cyfrowe/artykuly/11260673,mobywatel-z-nowa-funkcja-wielu-uzytkownikow-zauwazy-ja-po-aktualizacji.html), [dziennik.pl](https://technologia.dziennik.pl/aplikacje-mobilne/artykuly/11250752,mobywatel-z-nowa-funkcja-chodzi-o-dokumenty-i-szybki-internet.html) — M |
| (version not given) | April | **Księgi wieczyste** (land and mortgage registers) service | [gra.pl](https://gra.pl/mobywatel-dorzuca-nowe-uslugi-jedna-z-nich-dotyczy-prawie-wszystkich/ar/c12p2-28789581) / search summary — L/M |
| min. **4.80.0** | 5 Mar | New e-services and a reorganisation of modules; in Junior: temporary driving licence and Karta Dużej Rodziny (Large Family Card) | search summary (rp.pl / gra.pl) — L/M |

### Inferences
- The App Store notes for 4.93.0 and 4.94.0 are generic. The functional description of 4.93.x (login screen, stories) comes from the press and from the 4.93.1 note. The login screen most likely arrived in 4.93.0 and the "Co nowego" stories format in 4.93.0/4.93.1 (press says 4.93.0; the App Store note says 4.93.1). It may have been switched on from the server side.

### Gaps
- No complete version history for January to September 2026 (4.72–4.90). The App Store and APKMirror lists could not be fetched.
- Exact dates for 4.80.0, 4.84.0 and 4.85.0 are not verified.

## 4. Major functional changes in 2026, with dates

### Takeaway
The biggest changes of 2026 are: e-Doręczenia in the app (from version 4.84.0, staged rollout with full availability planned by end of June 2026); Google Pay and Apple Pay in ePłatności (11 Feb 2026); ePłatności only through mObywatel from 1 Jan 2026; search, księgi wieczyste and CEIDG/sanepid/security alerts (spring and summer); a new login screen and "Co nowego" as stories (4.93.0, late October); and the certificate requirement (16 Nov). The **AI assistant (PLLuM)** and **mStłuczka** are NOT 2026 launches: they went live on 31 Dec 2025 and 1 Sep 2025.

### Cited Findings
- **AI assistant (PLLuM model):** available in the app from **31 Dec 2025**; requires ≥4.71.1; not available in Junior; the icon is in the top right next to notifications, and also under Więcej. — [GeekWeek](https://geekweek.interia.pl/aplikacje/news-nowa-funkcja-od-srody-w-mobywatelu-skorzysta-kazdy-polak,nId,22503522), [Bankier](https://www.bankier.pl/wiadomosc/Asystent-AI-wchodzi-do-mObywatela-Pomoze-m-in-przy-wypelnianiu-wnioskow-9062034.html), [ITwiz](https://itwiz.pl/asystent-ai-dostepny-w-mobywatelu/), [wartowiedziec](https://wartowiedziec.pl/serwis-glowny/aktualnosci/79139-wirtualny-asystent-ai-debiutuje-w-aplikacji-mobywatel) — H (date)
- **mStłuczka:** live from **1 Sep 2025** (version 4.65.0); collisions of two vehicles; both parties need the app. — [TVN24](https://tvn24.pl/biznes/moto/mstluczka-w-aplikacji-mobywatel-od-poniedzialku-1-wrzesnia-2025-st8625401), [android.com.pl](https://android.com.pl/tech/867228-mstluczka-mobywatel-data-wprowadzenia/) — H
- **e-Doręczenia:** from **4.84.0**; inbox to receive and send messages, attachments, delivery status, also ePUAP; for adults with an active mDowód; rolled out in stages, full availability planned by end of June 2026. From 1 Jan 2026 e-Doręczenia is the default channel for public bodies. — [gov.pl/web/cyfryzacja "Milowy krok…"](https://www.gov.pl/web/cyfryzacja/milowy-krok-w-cyfrowych-uslugach-e-doreczenia-w-mobywatelu), [GeekWeek](https://geekweek.interia.pl/technologia/news-mobywatel-otrzymuje-jedna-z-najbardziej-wyczekiwanych-nowosc,nId,23495581), [Poczta Polska](https://www.poczta-polska.pl/news/e-doreczenia-dostepne-w-mobywatelu/), [rp.pl](https://www.rp.pl/w-sadzie-i-w-urzedzie/art44616971-awizo-do-lamusa-urzedowe-pisma-odbierzemy-w-mobywatelu) — H (version), M (date)
- **Payments:** Google Pay and Apple Pay in the app, official announcement dated **11 Feb 2026**. ePłatności (local taxes and fees) only through mObywatel from **1 Jan 2026**; availability depends on the municipality; PDF payment confirmation. — [info.mobywatel.gov.pl "Płatności Google Pay i Apple Pay"](https://info.mobywatel.gov.pl/aktualnosci/platnosci-Google-Pay-i-Apple-Pay), [info.mobywatel.gov.pl/uslugi/eplatnosci](https://info.mobywatel.gov.pl/uslugi/eplatnosci), [Telepolis](https://www.telepolis.pl/tech/aplikacje/mobywatel-aktualizacja-platnosci-google-pay-apple-pay) — H/M (date from a search summary)
- **New login screen and "Co nowego" (stories):** 4.93.0, end of October 2026 (App Store 27 Oct; mobiRANK article 30 Oct). How users get to documents and services did not change. — section 3 sources — H
- **Junior: biometrics and notifications:** 4.92.0, 13 Oct 2026. **OC confirmation:** 4.92.1, 15 Oct. — App Store — M
- **Search for documents and services and "szybki internet" (fast internet):** 4.82.0, 12 May 2026. — [GazetaPrawna](https://www.gazetaprawna.pl/nowe-technologie/uslugi-cyfrowe/artykuly/11260673,mobywatel-z-nowa-funkcja-wielu-uzytkownikow-zauwazy-ja-po-aktualizacji.html) — M
- **CEIDG (suspension and proxies), sanepid, security alerts, Odyseusz, OC check:** around June (4.85.0). — [GeekWeek](https://geekweek.interia.pl/technologia/news-mobywatel-z-nowa-aktualizacja-aplikacja-dostaje-cztery-nowos,nId,23505365) — M
- **Other items mentioned in the press as recent** (exact dates not established): a free qualified e-signature, a "Poradnik bezpieczeństwa" (security guide), and blocking a lost ID card or passport in banking systems right away. — [antyweb](https://antyweb.pl/mobywatel-funkcje-uslugi), [telepolis](https://www.telepolis.pl/tech/aplikacje/mobywatel-zmiany-nowosci-2026) — L/M
- **Planned, not confirmed:** "Twoja Emerytura" (moved from January to the end of March 2026, and according to one source fully available only in 2027); cancelling an ID card, a passport for a child, registering a child's birth; the **EU Digital Identity Wallet (EUDI)** around December 2026; announcements from October 2026. — [tabletowo 2026](https://www.tabletowo.pl/w-2026-roku-aplikacja-mobywatel-zyska-kilka-istotnych-funkcji/), [tabletowo zapowiedź 10/2026](https://www.tabletowo.pl/mobywatel-nowe-funkcje-zapowiedz-10-2026/), [GeekWeek](https://geekweek.interia.pl/technologia/news-korzystasz-z-mobywatela-w-2026-r-aplikacja-dostanie-liczne-n,nId,22499879) — L (plans)

### Inferences
- If a report is about "mObywatel in 2026", the assistant and mStłuczka should be treated as features already present (from 2025), not as 2026 releases.

### Gaps
- No confirmation that "Twoja Emerytura", the EUDI wallet or the full e-Doręczenia rollout actually went live by 25 Nov 2026.
- I did not find any **new document** (a document type in the wallet) added in 2026, apart from the Junior items (temporary driving licence, Karta Dużej Rodziny, March). Not verified.

## 5. Różnice Android vs iOS

### Takeaway
I found no feature differences between the platforms. The differences are in rollout timing (iOS slightly earlier in the observed cases), system requirements (iOS ≥16.0 vs Android ≥8.0), and the payment method (Apple Pay vs Google Pay, depending on the device).

### Cited Findings
- Version numbers are the same on both platforms (4.93.0, 4.93.1, 4.94.0 seen on both). — [APKMirror 4.93.1](https://www.apkmirror.com/apk/ministerstwo-cyfryzacji/mobywatel-publiczna-aplikacja-mobilna/mobywatel-4-93-1-6704-release/), [App Store](https://apps.apple.com/us/app/mobywatel/id1339613469) — H
- One outlet said 4.93.0 had appeared in the App Store and "will soon be in Google Play". Others said it was available in both stores. — [search summary: gra.pl / gsmonline / dobreprogramy](https://gsmonline.pl/artykuly/zmiany-w-mobywatelu-jest-juz-nowa-wersja-aplikacji) — M (conflicting)
- iOS ≥16.0 (4.93.1); Android ≥8.0 (4.93.0). — [android.com.pl](https://android.com.pl/tech/1099451-ekran-logowania-mobywatel-co-nowego/) (search summary) — M
- Payments: Google Pay and Apple Pay announced together (11 Feb 2026). — [info.mobywatel.gov.pl](https://info.mobywatel.gov.pl/aktualnosci/platnosci-Google-Pay-i-Apple-Pay) — H

### Inferences
- The app is developed in parallel with the same numbering. Store review timing can shift availability by 1–3 days.

### Gaps
- I did not verify platform-specific features (e.g. NFC reading of the ID card, widgets, Wear OS). No sources found.
