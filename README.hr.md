# Tarot — interaktivni tečaj

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tečaj na rumunjskom jeziku o povijesti, strukturi i praksi tarota, u jednoj HTML datoteci, bez računa i bez poslužitelja.

**Aplikacija uživo:** https://chiuta.github.io/Tarot/

![Snimka zaslona](screenshot.en.png)

## Što je to

Mali interaktivni tečaj o tarotu kao kulturnoj i simboličkoj tradiciji: povijest, struktura špila od 78 karata, četiri razine tečaja s vježbama, usporedba tradicija (marsejski, Rider-Waite-Smith, Thoth), pojmovnik, dnevnik i samoprocjena. Tarot se promatra kao alat za promišljanje i zabavu, a ne kao znanstvena metoda.

## Značajke

Odjeljci (izbornik s lijeve strane, ☰ na mobitelu): Uvod, Povijest, Struktura špila, četiri razine (Osnove, Velike arkane s dijagramom Ludakova puta, Male arkane, Profesionalno čitanje), Praktične primjene, Tradicije i špilovi, Pojmovnik, Dnevnik, Samoprocjena.

Provjereno u kodu i u pregledniku:
- Nasumično izvlačenje 1 ili 3 karte iz virtualnog špila od 78 karata (miješanje Fisher–Yates s `crypto.getRandomValues`, bez ponavljanja); prikazuju se samo nazivi karata; rezultat se može dodati u dnevnik.
- Odabir špila za izvlačenje (cijeli, 78 / samo Velike arkane, 22 / samo Male arkane, 56); svaka izvučena karta prikazuje i svoju strukturnu pripadnost („Velike arkane” / „Male arkane”), bez tumačenja.
- Pretraživanje unutar tečaja, neovisno o dijakritičkim znakovima; svaki rezultat prikazuje ulomak teksta s istaknutim pojmom, a pri odabiru stranica se pomiče na to mjesto i označava ga.
- Izravna poveznica na odjeljak (`#istoric`, `#quiz` itd.); gumbi Natrag/Naprijed preglednika rade.
- Dnevnik se može preuzeti kao `.txt` i „Učitaj (.txt)” (dodaje tekst odabrane datoteke, do 1 MB, u trenutni dnevnik; u pregledniku se ništa ne sprema); kviz s 10 pitanja s izmiješanim redoslijedom odgovora.
- Ispis (samo trenutnog odjeljka), dijeljenje/kopiranje poveznice, cijeli zaslon, održavanje zaslona uključenim (gdje to preglednik podržava).

## Korisnički vodič

1. Odaberite odjeljak iz izbornika (na mobitelu dodirnite ☰).
2. Čitajte razine redom i isprobajte praktične vježbe.
3. U „Praktičnim primjenama” pritisnite „Izvuci jednu kartu” ili „Izvuci 3 karte”; tumačenje je na vama, s vašim vlastitim špilom.
4. Bilježite u „Dnevnik”; prije zatvaranja stranice pritisnite „Preuzmi (.txt)” — dnevnik se ne sprema.
5. U „Samoprocjeni” odgovorite na 10 pitanja; „Ponovi test” ponovno miješa odgovore.

## Privatnost i mreža

- Pohrana: ne koristi `localStorage`, `sessionStorage`, IndexedDB niti kolačiće. Dnevnik postoji samo na stranici; pri zatvaranju/ponovnom učitavanju preglednik vas upozorava ako imate nespremljen tekst.
- Mreža: ne šalje vanjske zahtjeve (nema fontova, skripti, slika ni analitike). Stranica ima CSP politiku (`default-src 'none'`) koja blokira veze. Nema vanjskih poveznica.
- Dopuštenja: pri učitavanju ne traži ništa. Kada pritisnete gumbe, mogu se koristiti: cijeli zaslon, wake lock (održavanje zaslona uključenim), međuspremnik (kopiranje poveznice) i vibracija na mobitelu za odgovore na kviz.

## Ograničenja i upozorenja

- Tarot je kulturna tradicija i alat za promišljanje/zabavu. Nema znanstvenih dokaza da može predvidjeti budućnost, postaviti dijagnozu ili liječiti.
- Sadržaj je obrazovni i ne zamjenjuje savjet liječnika, psihologa, odvjetnika ili financijskog savjetnika. Ne odustajte od liječenja i ne donosite važne odluke na temelju izvlačenja.
- Povijesne tvrdnje iznesene su sažeto; retci o certifikatima i tečajevima u Rumunjskoj označeni su kao neprovjereni.
- Ne uključuje slike karata; izvlačenje prikazuje samo nazive.

## Slike špilova: povijest u tekstu, slike su planirane (2026-10-27)

Odjeljak „Povijest” sada završava napomenom (na 8 jezika) o slikama špilova: aplikacija **ne sadrži slike karata**; marsejski špil (tiskare poput Noblet, Dodal, Conver) i Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) opisuje tekstom, navodi da je izdanje iz 1909. javno dobro u SAD-u i, po pravilu život+70, u EU-u/UK-u, ali da svaki sken, restauracija ili moderno izdanje mogu imati vlastita prava. Slikovita povijest **planirana je**, samo sa slikama čija je licenca provjerena jedna po jedna i koje su ugrađene lokalno (bez preuzimanja tijekom rada).

## Povijest / Popis promjena

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; dodirne površine i veličina teksta ispravljene.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga
- 1.2.2 — 2026-10-22: Izvorni prozori preglednika confirm()/prompt() zamijenjeni su vlastitim dijalozima prevedenima na 8 jezika (brisanje dnevnika, ručno kopiranje poveznice).

- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- Pretraživanje sada prikazuje ulomak u kojem se pojam nalazi (prije su upiti poput „Kula” prikazivali samo naslov odjeljka) i pri odabiru ističe podudaranje u tekstu.
- Dodano: odabir špila za izvlačenje, oznaka Velike/Male arkane, „Učitaj (.txt)” u dnevniku; CSP: `script-src` prema SHA-256 hashu, bez `'unsafe-inline'`; naslovi karata u „Strukturi špila” i „Praktičnim primjenama” sada su h3 (ispravan redoslijed naslova u ova dva odjeljka; axe-core: 0 povreda u svih 12 odjeljaka, 1280 px).
- Stranica sada ima naslov prve razine u glavnom području, vidljiv čitačima zaslona i na mobitelu (bočni izbornik je tamo skriven); vidljivi izgled nije se promijenio. axe-core: 0 povreda pri 1280 i 360 px.
- Sadržaj ostaje bez slika karata i bez tumačenja po karti (autorski izbor sadržaja, nepromijenjen).

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Licenca

MIT — pogledajte datoteku LICENSE.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Izvanmrežni tečaj u jednoj datoteci, na rumunjskom jeziku, o tarotu kao kulturnoj i simboličkoj tradiciji: povijest, struktura od 78 karata, četiri razine tečaja, usporedba špilova, pojmovnik, dnevnik i kviz s 10 pitanja, plus alat za nasumično izvlačenje (Fisher–Yates s `crypto.getRandomValues`). Bez pohrane, bez vanjskih zahtjeva, bez telemetrije. Tarot je predstavljen kao tradicija i zabava, bez znanstvenih dokaza o prediktivnoj moći; ne zamjenjuje medicinski, pravni ili financijski savjet. Licenca: MIT (pogledajte datoteku LICENSE).
