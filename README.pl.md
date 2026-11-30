# Tarot — interaktywny kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurs w języku rumuńskim o historii, strukturze i praktyce tarota, w jednym pliku HTML, bez konta i bez serwera.

**Aplikacja online:** https://chiuta.github.io/Tarot/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Mały interaktywny kurs o tarocie jako tradycji kulturowej i symbolicznej: historia, struktura talii 78 kart, cztery poziomy kursu z ćwiczeniami, porównanie tradycji (marsylska, Rider-Waite-Smith, Thoth), słowniczek, dziennik i samoocena. Tarot jest traktowany jako narzędzie do refleksji i rozrywki, a nie jako metoda naukowa.

## Funkcje

Sekcje (menu po lewej, ☰ na urządzeniach mobilnych): Wprowadzenie, Historia, Struktura talii, cztery poziomy (Podstawy, Wielkie Arkana z diagramem Podróży Głupca, Małe Arkana, Profesjonalne odczytywanie), Zastosowania praktyczne, Tradycje i talie, Słowniczek, Dziennik, Samoocena.

Zweryfikowano w kodzie i w przeglądarce:
- Losowe ciągnięcie 1 lub 3 kart z wirtualnej talii 78 kart (tasowanie Fishera–Yatesa z `crypto.getRandomValues`, bez powtórzeń); wyświetlane są tylko nazwy kart; wynik można dodać do dziennika.
- Wybór talii do ciągnięcia (pełna, 78 / tylko Wielkie Arkana, 22 / tylko Małe Arkana, 56); każda wylosowana karta pokazuje również swoją przynależność strukturalną („Wielkie Arkana” / „Małe Arkana”), bez interpretacji.
- Wyszukiwanie w obrębie kursu, niewrażliwe na znaki diakrytyczne; każdy wynik pokazuje fragment tekstu z wyróżnionym terminem, a po wybraniu strona przewija się do tego miejsca i je zaznacza.
- Bezpośredni link do sekcji (`#istoric`, `#quiz` itd.); przyciski Wstecz/Dalej przeglądarki działają.
- Dziennik do pobrania jako `.txt` oraz „Wczytaj (.txt)” (dodaje tekst wybranego pliku, do 1 MB, do bieżącego dziennika; nic nie jest zapisywane w przeglądarce); quiz z 10 pytaniami z przemieszaną kolejnością odpowiedzi.
- Drukowanie (tylko bieżącej sekcji), udostępnianie/kopiowanie linku, pełny ekran, utrzymywanie włączonego ekranu (tam, gdzie przeglądarka to obsługuje).

## Instrukcja użytkownika

1. Wybierz sekcję z menu (na urządzeniu mobilnym dotknij ☰).
2. Czytaj poziomy po kolei i wypróbuj ćwiczenia praktyczne.
3. W „Zastosowaniach praktycznych” naciśnij „Wylosuj jedną kartę” lub „Wylosuj 3 karty”; interpretacja należy do ciebie, z twoją własną talią.
4. Rób notatki w „Dzienniku”; przed zamknięciem strony naciśnij „Pobierz (.txt)” — dziennik nie jest zapisywany.
5. W „Samoocenie” odpowiedz na 10 pytań; „Powtórz test” ponownie tasuje odpowiedzi.

## Prywatność i sieć

- Przechowywanie: nie używa `localStorage`, `sessionStorage`, IndexedDB ani plików cookie. Dziennik istnieje tylko na stronie; przy zamykaniu/ponownym wczytywaniu przeglądarka ostrzega cię, jeśli masz niezapisany tekst.
- Sieć: nie wysyła żadnych żądań zewnętrznych (brak czcionek, skryptów, obrazów ani analityki). Strona ma politykę CSP (`default-src 'none'`), która blokuje połączenia. Nie ma linków zewnętrznych.
- Uprawnienia: przy wczytywaniu o nic nie prosi. Po naciśnięciu przycisków mogą zostać użyte: pełny ekran, wake lock (utrzymywanie włączonego ekranu), schowek (kopiowanie linku) oraz wibracje na urządzeniu mobilnym przy odpowiedziach w quizie.

## Ograniczenia i ostrzeżenia

- Tarot jest tradycją kulturową i narzędziem do refleksji/rozrywki. Nie ma dowodów naukowych na to, że potrafi przewidywać przyszłość, diagnozować ani leczyć.
- Treść ma charakter edukacyjny i nie zastępuje porady lekarza, psychologa, prawnika ani doradcy finansowego. Nie rezygnuj z leczenia i nie podejmuj ważnych decyzji na podstawie losowania.
- Twierdzenia historyczne przedstawiono skrótowo; wiersze o certyfikatach i kursach w Rumunii oznaczono jako niezweryfikowane.
- Nie zawiera obrazów kart; losowanie pokazuje tylko nazwy.

## Obrazy talii: historia w tekście, obrazy planowane (2026-10-27)

Sekcja „Historia” kończy się teraz uwagą (w 8 językach) o obrazach talii: aplikacja **nie zawiera żadnych obrazów kart**; talię marsylską (drukarnie takie jak Noblet, Dodal, Conver) i Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) opisuje w tekście, podaje, że wydanie z 1909 roku jest własnością publiczną w USA oraz, według zasady życie+70, w UE/Wielkiej Brytanii, ale że każdy skan, renowacja lub współczesne wydanie mogą mieć własne prawa. Historia z obrazami jest **planowana**, wyłącznie z obrazami, których licencja jest sprawdzana jeden po drugim i które są osadzone lokalnie (bez pobierania w trakcie działania).

## Historia / Dziennik zmian

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; cele dotykowe i rozmiar tekstu poprawione.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.2.2 — 2026-10-22: Natywne okna przeglądarki confirm()/prompt() zastąpiono własnymi oknami dialogowymi przetłumaczonymi na 8 języków (czyszczenie dziennika, ręczne kopiowanie linku).

- 1.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Wyszukiwanie pokazuje teraz fragment, w którym występuje termin (wcześniej zapytania takie jak „Wieża” pokazywały tylko tytuł sekcji) i po wybraniu wyróżnia dopasowanie w tekście.
- Dodano: wybór talii do ciągnięcia, etykietę Wielkie/Małe Arkana, „Wczytaj (.txt)” w dzienniku; CSP: `script-src` według skrótu SHA-256, bez `'unsafe-inline'`; tytuły kart w „Strukturze talii” i „Zastosowaniach praktycznych” to teraz h3 (poprawna kolejność nagłówków w tych dwóch sekcjach; axe-core: 0 naruszeń we wszystkich 12 sekcjach, 1280 px).
- Strona ma teraz nagłówek pierwszego poziomu w głównym obszarze, widoczny dla czytników ekranu i na urządzeniach mobilnych (menu boczne jest tam ukryte); widoczny wygląd się nie zmienił. axe-core: 0 naruszeń przy 1280 i 360 px.
- Treść pozostaje bez obrazów kart i bez interpretacji poszczególnych kart (wybór autora dotyczący treści, bez zmian).

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Licencja

MIT — zobacz plik LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Jednoplikowy kurs offline w języku rumuńskim o tarocie jako tradycji kulturowej i symbolicznej: historia, struktura 78 kart, cztery poziomy kursu, porównanie talii, słowniczek, dziennik i quiz z 10 pytaniami, a także narzędzie do losowego ciągnięcia (Fisher–Yates z `crypto.getRandomValues`). Bez przechowywania, bez żądań zewnętrznych, bez telemetrii. Tarot jest przedstawiony jako tradycja i rozrywka, bez dowodów naukowych na zdolność przewidywania; nie zastępuje porady medycznej, prawnej ani finansowej. Licencja: MIT (zobacz plik LICENSE).
