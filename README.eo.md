# Tarot — interaga kurso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila · **Senrete:** kompleta (neniu reta peto)

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurso en la rumana pri la historio, strukturo kaj praktiko de tarot, en ununura HTML-dosiero, sen konto kaj sen servilo.

**Viva apliko:** https://chiuta.github.io/Tarot/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Malgranda interaga kurso pri tarot kiel kultura kaj simbola tradicio: historio, strukturo de la 78-karta kartaro, kvar niveloj de la kurso kun ekzercoj, komparo de tradicioj (Marsejo, Rider-Waite-Smith, Thoth), glosaro, taglibro kaj memtaksado. Tarot estas traktata kiel ilo por pripensado kaj distro, ne kiel scienca metodo.

## Funkcioj

Sekcioj (maldekstra menuo, ☰ en poŝtelefono): Enkonduko, Historio, Strukturo de la kartaro, la kvar niveloj (Bazoj, la Grandaj Arkanoj kun la diagramo de la Vojaĝo de la Malsaĝulo, la Malgrandaj Arkanoj, Profesia legado), Praktikaj aplikoj, Tradicioj kaj kartaroj, Glosaro, Taglibro, Memtaksado.

Kontrolite en la kodo kaj en la retumilo:
- Hazarda tirado de 1 aŭ 3 kartoj el virtuala 78-karta kartaro (miksado Fisher–Yates per `crypto.getRandomValues`, sen ripetoj); montriĝas nur la nomoj de la kartoj; la rezulto povas esti aldonita al la taglibro.
- Elekto de kartaro por la tirado (plena 78 / nur Grandaj Arkanoj, 22 / nur Malgrandaj Arkanoj, 56); ĉiu tirita karto montras ankaŭ sian strukturan apartenon ("Grandaj Arkanoj" / "Malgrandaj Arkanoj"), sen interpretoj.
- Serĉo en la kurso, ignorante diakritojn; ĉiu rezulto montras tekstan eltiraĵon kun elstarigita termino, kaj post elekto la paĝo rulumiĝas al tiu loko kaj markas ĝin.
- Rekta ligilo al sekcio (`#istoric`, `#quiz`, ktp.); la butonoj Reen/Antaŭen de la retumilo funkcias.
- Taglibro elŝutebla kiel `.txt` kaj "Alŝuti (.txt)" (aldonas la tekston de elektita dosiero, ĝis 1 MB, al la nuna taglibro; nenio estas konservata en la retumilo); kvizo kun 10 demandoj kun miksita ordo de la respondoj.
- Presado (nur la nuna sekcio), kunhavigo/kopiado de la ligilo, plena ekrano, konservado de la ekrano maldormita (kie la retumilo subtenas ilin).

## Uzogvidilo

1. Elektu sekcion el la menuo (en poŝtelefono tuŝu ☰).
2. Legu la nivelojn laŭorde kaj provu la praktikajn ekzercojn.
3. En "Praktikaj aplikoj" premu "Tiri unu karton" aŭ "Tiri 3 kartojn"; la interpreto estas via, per via propra kartaro.
4. Faru notojn en la "Taglibro"; premu "Elŝuti (.txt)" antaŭ ol fermi la paĝon — la taglibro ne estas konservata.
5. En "Memtaksado" respondu la 10 demandojn; "Refari la teston" denove miksas la respondojn.

## Privateco kaj reto

- Konservado: ĝi ne uzas `localStorage`, `sessionStorage`, IndexedDB nek kuketojn. La taglibro ekzistas nur sur la paĝo; dum fermo/reŝargo la retumilo avertas vin se vi havas nekonservitan tekston.
- Reto: ĝi faras neniujn eksterajn petojn (neniuj tiparoj, skriptoj, bildoj nek analizo). La paĝo havas CSP-politikon (`default-src 'none'`) kiu blokas konektojn. Ne ekzistas eksteraj ligiloj.
- Permesoj: ĝi petas nenion dum la ŝargo. Kiam vi premas butonojn, eble estos uzataj: plena ekrano, wake lock (maldormigo de la ekrano), clipboard (kopiado de la ligilo) kaj vibrado en poŝtelefono por la kvizaj respondoj.

## Limoj kaj avertoj

- Tarot estas kultura tradicio kaj ilo por pripensado/distro. Ne ekzistas scienca pruvo, ke ĝi povas antaŭdiri la estontecon, diagnozi aŭ resanigi.
- La enhavo estas eduka kaj ne anstataŭas la konsilon de kuracisto, psikologo, advokato aŭ financa konsilisto. Ne rezignu pri kuracado kaj ne prenu gravajn decidojn surbaze de tirado.
- Historiaj asertoj estas prezentitaj mallonge; la linioj pri atestadoj kaj kursoj en Rumanio estas markitaj kiel nekontrolitaj.
- Ĝi ne inkluzivas bildojn de kartoj; la tirado montras nur nomojn.

## Bildoj de kartaroj: historio en teksto, bildoj planitaj (2026-10-27)

La sekcio "Historio" nun finiĝas per noto (en 8 lingvoj) pri la bildoj de la kartaroj: la apliko **enhavas neniujn bildojn de kartoj**; ĝi priskribas en teksto la Marsejan (presejoj kiel Noblet, Dodal, Conver) kaj Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942), deklaras ke la eldono de 1909 estas publika havaĵo en Usono kaj, laŭ la regulo vivo+70, en EU/Britio, sed ke ĉiu skanado, restaŭro aŭ moderna eldono povas havi proprajn rajtojn. Bilda historio estas **planita**, nur per bildoj kies permesilo estas kontrolita unuope kaj enigitaj loke (neniuj elŝutoj dum rulado).

## Historio / Ŝanĝoprotokolo

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando; tuŝcelaj areoj kaj teksta grando korektitaj.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking
- 1.2.2 — 2026-10-22: La denaskaj dialogoj confirm()/prompt() de la retumilo anstataŭigitaj per propraj dialogoj tradukitaj en la 8 lingvojn (malplenigo de la taglibro, mana kopiado de la ligilo).

- 1.1.0 — 2026-10-14: Sekurkopio kaj etikedado de datumoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo montriĝas en la apliko
- La serĉo nun montras la eltiraĵon en kiu aperas la termino (antaŭe demandoj kiel "La Turo" montris nur la sekcian titolon) kaj elstarigas la kongruon en la teksto post elekto.
- Aldonita: elekto de kartaro por la tirado, la etikedo Grandaj/Malgrandaj Arkanoj, "Alŝuti (.txt)" en la taglibro; CSP: `script-src` per SHA-256-haŝo, sen `'unsafe-inline'`; la kartaj titoloj en "Strukturo de la kartaro" kaj "Praktikaj aplikoj" nun estas h3 (ĝusta ordo de titoloj en tiuj du sekcioj; axe-core: 0 malobservoj en ĉiuj 12 sekcioj, 1280 px).
- La paĝo nun havas unuanivelan titolon en la ĉefa areo, videblan por ekranlegiloj kaj en poŝtelefono (la flanka menuo tie estas kaŝita); la videbla aspekto ne ŝanĝiĝis. axe-core: 0 malobservoj ĉe 1280 kaj 360 px.
- La enhavo restas sen bildoj de kartoj kaj sen interpretoj por ĉiu karto (enhava elekto de la aŭtoro, nemodifita).

## Loka ruldo / senrete

Elŝutu `index.html` kaj malfermu ĝin en la retumilo; ĝi funkcias sen interreto.

## Licenco

MIT — vidu la dosieron LICENSE.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Ununura-dosiera, senreta kurso en la rumana pri tarot kiel kultura kaj simbola tradicio: historio, la 78-karta strukturo, kvar niveloj de la kurso, komparo de kartaroj, glosaro, taglibro kaj kvizo kun 10 demandoj, plus ilo por hazarda tirado (Fisher–Yates per `crypto.getRandomValues`). Sen konservado, sen eksteraj petoj, sen telemetrio. Tarot estas prezentita kiel tradicio kaj distro, sen scienca pruvo de antaŭdira povo; ĝi ne anstataŭas medicinan, juran aŭ financan konsilon. Licenco: MIT (vidu la dosieron LICENSE).
