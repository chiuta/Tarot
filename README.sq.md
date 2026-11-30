# Tarot — kurs interaktiv

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë (pa kërkesa në rrjet)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një kurs në rumanisht mbi historinë, strukturën dhe praktikën e tarotit, në një skedar të vetëm HTML, pa llogari dhe pa server.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Tarot/

![Pamja e ekranit](screenshot.en.png)

## Çfarë është

Një kurs i vogël interaktiv mbi tarotin si traditë kulturore dhe simbolike: historia, struktura e kartelës me 78 letra, katër nivele të kursit me ushtrime, një krahasim i traditave (Marseja, Rider-Waite-Smith, Thoth), një fjalor, një ditar dhe një vetëvlerësim. Tarotin e trajtojmë si mjet reflektimi dhe argëtimi, jo si metodë shkencore.

## Veçoritë

Seksionet (menuja majtas, ☰ në celular): Hyrje, Historia, Struktura e kartelës, katër nivelet (Bazat, Arkanat e Mëdha me diagramin e Udhëtimit të Budallait, Arkanat e Vogla, Leximi profesional), Zbatime praktike, Traditat dhe kartelat, Fjalor, Ditar, Vetëvlerësim.

Verifikuar në kod dhe në shfletues:
- Tërheqje e rastësishme e 1 ose 3 letrave nga një kartelë virtuale me 78 letra (përzierje Fisher–Yates me `crypto.getRandomValues`, pa përsëritje); shfaqen vetëm emrat e letrave; rezultati mund t'i shtohet ditarit.
- Zgjedhje e kartelës për tërheqje (e plotë me 78 / vetëm Arkanat e Mëdha, 22 / vetëm Arkanat e Vogla, 56); çdo letër e tërhequr tregon edhe përkatësinë e saj strukturore ("Arkanat e Mëdha" / "Arkanat e Vogla"), pa interpretime.
- Kërkim brenda kursit, pa dallim shenjash diakritike; çdo rezultat tregon një copëz teksti me termin e theksuar, dhe kur e zgjidhni, faqja lëviz te ai vend dhe e shënon.
- Lidhje e drejtpërdrejtë me një seksion (`#istoric`, `#quiz` etj.); butonat Prapa/Përpara të shfletuesit funksionojnë.
- Ditari mund të shkarkohet si `.txt` dhe ka "Ngarko (.txt)" (shton tekstin e një skedari të zgjedhur, deri në 1 MB, te ditari aktual; asgjë nuk ruhet në shfletues); kuiz me 10 pyetje me renditje të përzier të përgjigjeve.
- Shtypje (vetëm seksioni aktual), ndarje/kopjim i lidhjes, ekran i plotë, mbajtje e ekranit të ndezur (aty ku shfletuesi i mbështet).

## Udhëzues përdorimi

1. Zgjidhni një seksion nga menuja (në celular prekni ☰).
2. Lexoni nivelet me radhë dhe provoni ushtrimet praktike.
3. Te "Zbatime praktike" shtypni "Tërhiq një letër" ose "Tërhiq 3 letra"; interpretimi është i juaji, me kartelën tuaj.
4. Mbani shënime te "Ditari"; shtypni "Shkarko (.txt)" para se të mbyllni faqen — ditari nuk ruhet.
5. Te "Vetëvlerësim" përgjigjuni 10 pyetjeve; "Përsërite testin" i përzien sërish përgjigjet.

## Privatësia dhe rrjeti

- Ruajtja: nuk përdor `localStorage`, `sessionStorage`, IndexedDB ose cookies. Ditari ekziston vetëm në faqe; kur mbyllni/ringarkoni, shfletuesi ju paralajmëron nëse keni tekst të paruajtur.
- Rrjeti: nuk bën kërkesa të jashtme (pa shkronja, skripte, imazhe ose analitikë). Faqja ka një politikë CSP (`default-src 'none'`) që bllokon lidhjet. Nuk ka lidhje të jashtme.
- Lejet: nuk kërkon asgjë gjatë ngarkimit. Kur shtypni butonat, mund të përdoren: ekrani i plotë, wake lock (mbajtja e ekranit të ndezur), clipboard (kopjimi i lidhjes) dhe dridhja në celular për përgjigjet e kuizit.

## Kufizime dhe paralajmërime

- Tarot është një traditë kulturore dhe një mjet reflektimi/argëtimi. Nuk ka asnjë provë shkencore që mund të parashikojë të ardhmen, të diagnostikojë apo të shërojë.
- Përmbajtja është arsimore dhe nuk zëvendëson këshillën e mjekut, psikologut, avokatit ose këshilltarit financiar. Mos hiqni dorë nga një trajtim dhe mos merrni vendime të rëndësishme mbi bazën e një tërheqjeje.
- Pretendimet historike paraqiten shkurt; rreshtat për certifikimet dhe kurset në Rumani janë shënuar si të paverifikuara.
- Nuk përfshin imazhe letrash; tërheqja shfaq vetëm emra.

## Imazhet e kartelave: historia në tekst, fotografitë të planifikuara (2026-10-27)

Seksioni "Historia" tani mbyllet me një shënim (në 8 gjuhë) mbi imazhet e kartelave: aplikacioni **nuk përmban imazhe letrash**; përshkruan në tekst Marsejën (shtypshkronja si Noblet, Dodal, Conver) dhe Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942), thekson se botimi i 1909-ës është në domen publik në SHBA dhe, sipas rregullit jetë+70, në BE/MB, por se çdo skanim, restaurim ose botim modern mund të ketë të drejtat e veta. Një histori me figura është **e planifikuar**, vetëm me imazhe të cilave u është verifikuar licenca një nga një dhe që janë të ngulitura lokalisht (pa shkarkime gjatë ekzekutimit).

## Historia / Ditari i ndryshimeve

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking
- 1.2.2 — 2026-10-22: Kutitë e brendshme të shfletuesit confirm()/prompt() u zëvendësuan me dialogë të vetë, të përkthyer në 8 gjuhë (pastrimi i ditarit, kopjimi manual i lidhjes).

- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Kërkimi tani tregon copëzën ku shfaqet termi (më parë kërkime si "Kulla" tregonin vetëm titullin e seksionit) dhe e thekson përputhjen në tekst kur e zgjidhni.
- U shtua: zgjedhja e kartelës për tërheqje, etiketa Arkanat e Mëdha/Vogla, "Ngarko (.txt)" në ditar; CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`; titujt e letrave te "Struktura e kartelës" dhe "Zbatime praktike" tani janë h3 (renditje e saktë e titujve në këto dy seksione; axe-core: 0 shkelje në të 12 seksionet, 1280 px).
- Faqja tani ka një titull të nivelit të parë në zonën kryesore, të dukshëm për lexuesit e ekranit dhe në celular (menuja anësore është e fshehur aty); pamja e dukshme nuk ndryshoi. axe-core: 0 shkelje në 1280 dhe 360 px.
- Përmbajtja mbetet pa imazhe letrash dhe pa interpretime për çdo letër (zgjedhje përmbajtjesore e autorit, e pandryshuar).

## Ekzekutimi lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni në shfletues; funksionon pa internet.

## Licenca

MIT — shihni skedarin LICENSE.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Një kurs me një skedar të vetëm, jashtë linje, në rumanisht mbi tarotin si traditë kulturore dhe simbolike: historia, struktura me 78 letra, katër nivele kursi, krahasimi i kartelave, fjalor, ditar dhe një kuiz me 10 pyetje, plus një mjet tërheqjeje të rastësishme (Fisher–Yates me `crypto.getRandomValues`). Pa ruajtje, pa kërkesa të jashtme, pa telemetri. Tarotin e paraqesim si traditë dhe argëtim, pa provë shkencore për fuqi parashikuese; nuk zëvendëson këshillën mjekësore, ligjore ose financiare. Licenca: MIT (shihni skedarin LICENSE).
