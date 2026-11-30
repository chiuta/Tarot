# Tarot — interaktivno kurso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Ultimo ladipe:** 2026-11-22

**Stari:** stabilno · **Offline:** dino (bi mrežakere zahtevengo)

Čhibă le interfejsoski: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kurso pe rromanes pe istoria, structura thaj practika le tarotoski, ano jekh HTML file, bi contosko thaj bi serverosko.

**Aplikacija pe linija:** https://chiuta.github.io/Tarot/

![Screenshot](screenshot.en.png)

## So si

Jekh cikno interaktivno kurso pe tarot sar kulturalo thaj simbolikano tradicija: istorija, structura le 78 kartengo pachketoski, štar nivelurja le kursoskere le exerciciurenca, jekh paluno le traditsijengo (Marseille, Rider-Waite-Smith, Thoth), glosaro, jekh jurnalo thaj jekh pe-peske-dikhipe. O tarot si dikhlo sar instrumento vaš gindipe thaj vaš pelinipe, na sar sciencifiko metoda.

## Funkcie

Sekcie (o menu ando čhavo, ☰ pe mobilo): Introdukcija, Istorija, Structura le pachketoski, le štar nivelurja (Fundamentuja, le Arcana le Bare le diagramaha le Bevtalesko drom, le Arcana le Cikne, Profesionalo cititipe), Practike aplikacije, Traditsiji thaj pachketurja, Glosaro, Jurnalo, Pe-peske-dikhipe.

Verificime ando kodo thaj ano browser:
- Hazardosko ladipe e 1 vaj 3 kartengo andar jekh virtualo pachket e 78 kartengo (amestekipe Fisher–Yates le `crypto.getRandomValues`, bi irinipe); sikaven pe numa le anavă le kartengere; o rezultato šaj te ovel čhuto ando jurnalo.
- Alosaripe le pachketoskoro vaš o ladipe (dino 78 / numa Arcana le Bare, 22 / numa Arcana le Cikne, 56); sako ladino karta sikavel vi lakoro structuralo pripadipe ("Arcana le Bare" / "Arcana le Cikne"), bi interpretacije.
- Rodipe andar o kurso, bi diakritiko diferencija; sako rezultato sikavel jekh kotor texto le termenosa sikavdo, thaj kana alosares, e pagina džal ko kodova than thaj markil les.
- Direkto linko ki jekh sekcija (`#istoric`, `#quiz`, i. a.); le butoni Pale/Anglal le browseroskere kerena buti.
- Jurnalo ladino sar `.txt` thaj "Upload (.txt)" (čhivel o texto jekhe alosardo file, ji ko 1 MB, ano jurnalo akanutno; ništi na garudol ando browser); quiz e 10 pučhimasa le amestekime ordinosa le respundengo.
- Printipe (numa e akanutni sekcija), kheldipe/kopiripe le linkoskoro, dino ekrano, ekranosko džindo (kaj o browser sprijinil).

## Ghid le xasnaripnaskoro

1. Alosar jekh sekcija andar o menu (pe mobilo, thuv ☰).
2. Citisar le nivelurja pe ordino thaj pale-ker le practike exercicie.
3. Ande "Practike aplikacije" thuv "Ladin jekh karta" vaj "Ladin 3 karti"; o interpretacija si tuki, le tire pachketoha.
4. Irin nota ando "Jurnalo"; thuv "Download (.txt)" angl-o phandipe e paginako — o jurnalo na garudol.
5. Ando "Pe-peske-dikhipe" pherde le 10 pučhimata; "Pale-ker o test" amestekel pale le respundenge.

## Privatnipe thaj mreža

- Garudipe: na xasnavel `localStorage`, `sessionStorage`, IndexedDB vaj cookies. O jurnalo si numa pe pagina; kana phandes/pale-ladines, o browser dukhavel tut te si tut texto na garudo.
- Mreža: na kerel iisave aviri zahtevi (bi fontura, scripturja, fotografije vaj analitika). E pagina si la CSP politika (`default-src 'none'`) so phandel e konekcije. Naj avre linkuri.
- Permisije: na mangel khanči kana ladinel. Kana thuves le butonuri, šaj te xasnaren: dino ekrano, wake lock (ekrano džindo), clipboard (kopiripe le linkoskoro) thaj vibracija pe mobilo vaš o respundipe ko quiz.

## Limite thaj dikhipa

- O tarot si kulturalo tradicija thaj instrumento vaš gindipe/pelinipe. Naj sciencifiko dokaz kaj šaj te phenel o avutnipe, te diagnostikinel vaj te sastyarel.
- O content si educativo thaj na thovel than le sfatoske le doktorosko, psihologosko, avocatosko vaj financialo konsultantosko. Ma muk o sastyaripe thaj ma ker bare gindipa pe bazo le ladipeskoro.
- Le istorikane tvierdipa si sikade cikne; le rindă pe certificaturja thaj kursurja ando Romănipe si markime sar na verificime.
- Na avel le kartengere fotografije; o ladipe sikavel numa le anavă.

## Fotografije le pachketongere: istorija ando texto, pozi planuime (2026-10-27)

E sekcija "Istorija" akanutnes agorisarel jekha notaha (8 čhibă) pe le fotografije le pachketongere: e aplikacija naj **khonyik karta fotografija**; ollo sikavel Marseille (tipografie sar Noblet, Dodal, Conver) thaj Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) ando texto, phenel kaj o izdanje le 1909 si publiko domeno ando SUA thaj, sar vi 70 berš pala meripe, ando EU/UK, ba kaj sako scan, restauripe vaj moderno izdanje šaj te avel peskere xakaja. Jekh pozalo istorija si **planuime**, numa le fotografijenca kaj lengo licenca si verificime jekh-jekhestar thaj ladino lokalo (bi ladipe ando kheldipe).

## Istorija / Changelog

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: than le anglune thaj minimalo texto o baripe; than le anglune thaj texto o baripe ispravime.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracije, arakhipe anti-clickjacking
- 1.2.2 — 2026-10-22: Le nativo browseroskere confirm()/prompt() kutije si ispričhime le peskere dialoguri tradukuime ando 8 čhibă (curaripe le jurnaloskoro, kopiripe le linkoskoro ando ručno).

- 1.1.0 — 2026-10-14: Backup thaj etiketipe le datengoro (fff-kit).

- 1.0.0 — 2026-10-12: e verzia thaj e data le ultimo ladipeskoro sikaven pe ando aplikacija
- O rodipe akana sikavel o kotor ande kaj o termeno avel (angleder, pučhimata sar "The Tower" sikaven numa o anav le sekcijakoro) thaj markil o rezultato ando texto kana alosares.
- Čhido: alosaripe le pachketoskoro vaš o ladipe, e etiketa Arcana le Bare/Cikne, "Upload (.txt)" ando jurnalo; CSP: `script-src` pe SHA-256 hash, bi `'unsafe-inline'`; le kartengere titlurja ando "Structura le pachketoski" thaj "Practike aplikacije" si akana h3 (sasti ordino le titlurengoro ande godola duj sekcije; axe-core: 0 violacije pe sa le 12 sekcije, 1280 px).
- E pagina akana si la titlo nivelo 1 ando kuči zona, dikhlo le ekranoskere cititorenge thaj pe mobilo (o menu ando čhavo si garudo odothe); o dikhipe na ašilo parudo. axe-core: 0 violacije pe 1280 thaj 360 px.
- O content ačhel bi kartengere fotografije thaj bi interpretacije pe karta (alosaripe le autoroskoro, na parudo).

## Rulaipe lokalo / offline

Ladin `index.html` thaj putar les ando browser; kerel buti bi internet.

## Licenca

MIT — dikh o LICENSE file.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Jekh kurso ano jekh file, offline, pe rromanes, pe tarot sar kulturalo thaj simbolikano tradicija: istorija, structura le 78 kartengi, štar nivelurja le kursoskere, paluno le pachketongero, glosaro, jurnalo thaj jekh quiz e 10 pučhimasa, thaj jekh instrumento vaš hazardosko ladipe (Fisher–Yates le `crypto.getRandomValues`). Bi garudipe, bi avri zahtevi, bi telemetrija. O tarot si sikado sar tradicija thaj pelinipe, bi sciencifiko dokaz vaš predictivo zor; na thovel than le medikalo, juridikano vaj financialo sfatoske. Licenca: MIT (dikh o LICENSE file).
