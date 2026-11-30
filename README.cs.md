# Tarot — interaktivní kurz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurz v rumunštině o historii, struktuře a praxi tarotu, v jediném souboru HTML, bez účtu a bez serveru.

**Živá aplikace:** https://chiuta.github.io/Tarot/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Malý interaktivní kurz o tarotu jako kulturní a symbolické tradici: historie, struktura balíčku o 78 kartách, čtyři úrovně kurzu s cvičeními, srovnání tradic (marseillský, Rider-Waite-Smith, Thoth), slovníček, deník a sebehodnocení. Tarot je chápán jako nástroj k zamyšlení a zábavě, nikoli jako vědecká metoda.

## Funkce

Sekce (levé menu, ☰ na mobilu): Úvod, Historie, Struktura balíčku, čtyři úrovně (Základy, Velké arkány s diagramem Bláznovy cesty, Malé arkány, Profesionální výklad), Praktická použití, Tradice a balíčky, Slovníček, Deník, Sebehodnocení.

Ověřeno v kódu a v prohlížeči:
- Náhodný tah 1 nebo 3 karet z virtuálního balíčku o 78 kartách (míchání Fisher–Yates s `crypto.getRandomValues`, bez opakování); zobrazují se pouze názvy karet; výsledek lze přidat do deníku.
- Výběr balíčku pro tah (celý, 78 / pouze Velké arkány, 22 / pouze Malé arkány, 56); každá vytažená karta zobrazí také svou strukturní příslušnost („Velké arkány“ / „Malé arkány“), bez výkladů.
- Vyhledávání v rámci kurzu bez ohledu na diakritiku; každý výsledek zobrazí úryvek textu se zvýrazněným pojmem a po výběru se stránka posune na dané místo a označí je.
- Přímý odkaz na sekci (`#istoric`, `#quiz` atd.); tlačítka Zpět/Vpřed prohlížeče fungují.
- Deník ke stažení jako `.txt` a „Nahrát (.txt)“ (přidá text vybraného souboru, do 1 MB, do aktuálního deníku; v prohlížeči se nic neukládá); kvíz s 10 otázkami s promíchaným pořadím odpovědí.
- Tisk (pouze aktuální sekce), sdílení/kopírování odkazu, celá obrazovka, ponechání obrazovky zapnuté (kde to prohlížeč podporuje).

## Uživatelská příručka

1. Vyberte sekci z menu (na mobilu klepněte na ☰).
2. Čtěte úrovně popořadě a vyzkoušejte praktická cvičení.
3. V části „Praktická použití“ stiskněte „Vytáhnout jednu kartu“ nebo „Vytáhnout 3 karty“; výklad je na vás, s vaším vlastním balíčkem.
4. Pište si poznámky do „Deníku“; před zavřením stránky stiskněte „Stáhnout (.txt)“ — deník se neukládá.
5. V „Sebehodnocení“ odpovězte na 10 otázek; „Opakovat test“ znovu promíchá odpovědi.

## Soukromí a síť

- Ukládání: nepoužívá `localStorage`, `sessionStorage`, IndexedDB ani cookies. Deník existuje pouze na stránce; při zavření/opětovném načtení vás prohlížeč upozorní, pokud máte neuložený text.
- Síť: neprovádí žádné externí požadavky (žádná písma, skripty, obrázky ani analytika). Stránka má politiku CSP (`default-src 'none'`), která blokuje připojení. Neexistují žádné externí odkazy.
- Oprávnění: při načtení nežádá nic. Po stisknutí tlačítek se může využít: celá obrazovka, wake lock (ponechání obrazovky zapnuté), schránka (kopírování odkazu) a vibrace na mobilu při odpovědích na kvíz.

## Omezení a upozornění

- Tarot je kulturní tradice a nástroj k zamyšlení/zábavě. Neexistuje vědecký důkaz, že dokáže předpovídat budoucnost, stanovit diagnózu nebo léčit.
- Obsah je vzdělávací a nenahrazuje radu lékaře, psychologa, právníka ani finančního poradce. Nevzdávejte se léčby a nečiňte důležitá rozhodnutí na základě tahu.
- Historická tvrzení jsou uvedena stručně; řádky o certifikacích a kurzech v Rumunsku jsou označeny jako neověřené.
- Neobsahuje obrázky karet; tah zobrazuje pouze názvy.

## Obrázky balíčků: historie v textu, obrázky jsou plánovány (2026-10-27)

Sekce „Historie“ nyní končí poznámkou (v 8 jazycích) o obrázcích balíčků: aplikace **neobsahuje žádné obrázky karet**; marseillský balíček (tiskárny jako Noblet, Dodal, Conver) a Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) popisuje textem, uvádí, že vydání z roku 1909 je v USA volným dílem a podle pravidla život+70 i v EU/Spojeném království, ale že každý sken, restaurování nebo moderní vydání mohou mít vlastní práva. Obrazová historie je **plánována**, pouze s obrázky, jejichž licence je ověřena jednotlivě a které jsou vloženy lokálně (bez stahování za běhu).

## Historie / Seznam změn

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu; dotykové plochy a velikost textu opraveny.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.2.2 — 2026-10-22: Nativní okna prohlížeče confirm()/prompt() nahrazena vlastními dialogy přeloženými do 8 jazyků (vymazání deníku, ruční kopírování odkazu).

- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Vyhledávání nyní zobrazuje úryvek, ve kterém se pojem nachází (dříve dotazy jako „Věž“ zobrazovaly pouze název sekce) a po výběru zvýrazní shodu v textu.
- Přidáno: výběr balíčku pro tah, označení Velké/Malé arkány, „Nahrát (.txt)“ v deníku; CSP: `script-src` podle hashe SHA-256, bez `'unsafe-inline'`; názvy karet v částech „Struktura balíčku“ a „Praktická použití“ jsou nyní h3 (správné pořadí nadpisů v těchto dvou sekcích; axe-core: 0 porušení ve všech 12 sekcích, 1280 px).
- Stránka má nyní v hlavní oblasti nadpis 1. úrovně, viditelný pro čtečky obrazovky a na mobilu (boční menu je tam skryto); viditelný vzhled se nezměnil. axe-core: 0 porušení při 1280 a 360 px.
- Obsah zůstává bez obrázků karet a bez výkladů jednotlivých karet (autorská volba obsahu, nezměněna).

## Spuštění lokálně / offline

Stáhněte si `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Licence

MIT — viz soubor LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Jednosouborový offline kurz v rumunštině o tarotu jako kulturní a symbolické tradici: historie, struktura o 78 kartách, čtyři úrovně kurzu, srovnání balíčků, slovníček, deník a kvíz s 10 otázkami, plus nástroj pro náhodný tah (Fisher–Yates s `crypto.getRandomValues`). Bez ukládání, bez externích požadavků, bez telemetrie. Tarot je prezentován jako tradice a zábava, bez vědeckého důkazu předpovědní schopnosti; nenahrazuje lékařské, právní ani finanční poradenství. Licence: MIT (viz soubor LICENSE).
