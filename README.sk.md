# Tarot — interaktívny kurz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurz v rumunčine o histórii, štruktúre a praxi tarotu, v jedinom súbore HTML, bez účtu a bez servera.

**Živá aplikácia:** https://chiuta.github.io/Tarot/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Malý interaktívny kurz o tarote ako kultúrnej a symbolickej tradícii: história, štruktúra balíčka so 78 kartami, štyri úrovne kurzu s cvičeniami, porovnanie tradícií (marseillský, Rider-Waite-Smith, Thoth), slovník pojmov, denník a sebahodnotenie. Tarot sa chápe ako nástroj na zamyslenie a zábavu, nie ako vedecká metóda.

## Funkcie

Sekcie (ľavé menu, ☰ na mobile): Úvod, História, Štruktúra balíčka, štyri úrovne (Základy, Veľké arkány s diagramom Bláznovej cesty, Malé arkány, Profesionálne čítanie), Praktické použitie, Tradície a balíčky, Slovník pojmov, Denník, Sebahodnotenie.

Overené v kóde a v prehliadači:
- Náhodný ťah 1 alebo 3 kariet z virtuálneho balíčka so 78 kartami (miešanie Fisher–Yates s `crypto.getRandomValues`, bez opakovania); zobrazujú sa iba názvy kariet; výsledok možno pridať do denníka.
- Výber balíčka na ťah (celý, 78 / iba Veľké arkány, 22 / iba Malé arkány, 56); každá vytiahnutá karta zobrazí aj svoju štrukturálnu príslušnosť („Veľké arkány“ / „Malé arkány“), bez výkladov.
- Vyhľadávanie v rámci kurzu bez ohľadu na diakritiku; každý výsledok zobrazí úryvok textu so zvýrazneným výrazom a po výbere sa stránka posunie na dané miesto a označí ho.
- Priamy odkaz na sekciu (`#istoric`, `#quiz` atď.); tlačidlá Späť/Dopredu v prehliadači fungujú.
- Denník na stiahnutie ako `.txt` a „Nahrať (.txt)“ (pridá text vybraného súboru, do 1 MB, do aktuálneho denníka; v prehliadači sa nič neukladá); kvíz s 10 otázkami s pomiešaným poradím odpovedí.
- Tlač (iba aktuálnej sekcie), zdieľanie/kopírovanie odkazu, celá obrazovka, ponechanie obrazovky zapnutej (kde to prehliadač podporuje).

## Používateľská príručka

1. Vyberte sekciu z menu (na mobile ťuknite na ☰).
2. Čítajte úrovne po poradí a vyskúšajte praktické cvičenia.
3. V časti „Praktické použitie“ stlačte „Vytiahnuť jednu kartu“ alebo „Vytiahnuť 3 karty“; výklad je na vás, s vlastným balíčkom.
4. Robte si poznámky v „Denníku“; pred zatvorením stránky stlačte „Stiahnuť (.txt)“ — denník sa neukladá.
5. V „Sebahodnotení“ odpovedzte na 10 otázok; „Znova absolvovať test“ znova pomieša odpovede.

## Súkromie a sieť

- Ukladanie: nepoužíva `localStorage`, `sessionStorage`, IndexedDB ani súbory cookie. Denník existuje iba na stránke; pri zatváraní/opätovnom načítaní vás prehliadač upozorní, ak máte neuložený text.
- Sieť: nevykonáva žiadne externé požiadavky (žiadne písma, skripty, obrázky ani analytika). Stránka má politiku CSP (`default-src 'none'`), ktorá blokuje pripojenia. Neexistujú žiadne externé odkazy.
- Oprávnenia: pri načítaní nežiada nič. Po stlačení tlačidiel sa môže využiť: celá obrazovka, wake lock (ponechanie obrazovky zapnutej), schránka (kopírovanie odkazu) a vibrácie na mobile pri odpovediach na kvíz.

## Obmedzenia a upozornenia

- Tarot je kultúrna tradícia a nástroj na zamyslenie/zábavu. Neexistuje vedecký dôkaz, že dokáže predpovedať budúcnosť, diagnostikovať alebo liečiť.
- Obsah je vzdelávací a nenahrádza radu lekára, psychológa, právnika ani finančného poradcu. Nevzdávajte sa liečby a nerobte dôležité rozhodnutia na základe ťahu.
- Historické tvrdenia sú uvedené stručne; riadky o certifikáciách a kurzoch v Rumunsku sú označené ako neoverené.
- Neobsahuje obrázky kariet; ťah zobrazuje iba názvy.

## Obrázky balíčkov: história v texte, obrázky sú plánované (2026-10-27)

Sekcia „História“ teraz končí poznámkou (v 8 jazykoch) o obrázkoch balíčkov: aplikácia **neobsahuje žiadne obrázky kariet**; marseillský balíček (tlačiarne ako Noblet, Dodal, Conver) a Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) opisuje textom, uvádza, že vydanie z roku 1909 je v USA voľným dielom a podľa pravidla život+70 aj v EÚ/Spojenom kráľovstve, ale že každý sken, reštaurovanie alebo moderné vydanie môže mať vlastné práva. Obrazová história je **plánovaná**, iba s obrázkami, ktorých licencia je overená jednotlivo a ktoré sú vložené lokálne (bez sťahovania počas behu).

## História / Zoznam zmien

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.2.2 — 2026-10-22: Natívne okná prehliadača confirm()/prompt() nahradené vlastnými dialógmi preloženými do 8 jazykov (vymazanie denníka, ručné kopírovanie odkazu).

- 1.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Vyhľadávanie teraz zobrazuje úryvok, v ktorom sa výraz nachádza (predtým dopyty ako „Veža“ zobrazovali iba názov sekcie) a po výbere zvýrazní zhodu v texte.
- Pridané: výber balíčka na ťah, označenie Veľké/Malé arkány, „Nahrať (.txt)“ v denníku; CSP: `script-src` podľa hashu SHA-256, bez `'unsafe-inline'`; názvy kariet v častiach „Štruktúra balíčka“ a „Praktické použitie“ sú teraz h3 (správne poradie nadpisov v týchto dvoch sekciách; axe-core: 0 porušení vo všetkých 12 sekciách, 1280 px).
- Stránka má teraz v hlavnej oblasti nadpis 1. úrovne, viditeľný pre čítačky obrazovky a na mobile (bočné menu je tam skryté); viditeľný vzhľad sa nezmenil. axe-core: 0 porušení pri 1280 a 360 px.
- Obsah zostáva bez obrázkov kariet a bez výkladov jednotlivých kariet (autorská voľba obsahu, nezmenená).

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Licencia

MIT — pozri súbor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Jednosúborový offline kurz v rumunčine o tarote ako kultúrnej a symbolickej tradícii: história, štruktúra so 78 kartami, štyri úrovne kurzu, porovnanie balíčkov, slovník pojmov, denník a kvíz s 10 otázkami, plus nástroj na náhodný ťah (Fisher–Yates s `crypto.getRandomValues`). Bez ukladania, bez externých požiadaviek, bez telemetrie. Tarot je prezentovaný ako tradícia a zábava, bez vedeckého dôkazu predpovednej sily; nenahrádza lekárske, právne ani finančné poradenstvo. Licencia: MIT (pozri súbor LICENSE).
