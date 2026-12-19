# Tarot — interaktiv kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.1.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (tarmaq istekleri yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tarotnıñ tarihı, qurulışı ve amelıyatı aqqında, bir HTML dosyasında, hesapsız ve serversiz, romen tilinde bir kurs.

**Canlı ilova:** https://chiuta.github.io/Tarot/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Tarotnı medeniy ve remziy bir an'ane olaraq közden keçirgen kiçik interaktiv kurs: tarih, 78 kartlıq destenıñ qurulışı, tamrinli dört kurs seviyesi, an'anelerniñ taqayası (Marsel, Rider-Waite-Smith, Tot), lugat, güncelik ve özüni baalav. Tarot ilmiy usul olaraq degil, fikir yürsetüv ve eglence vasıtası olaraq közden keçirilir.

## İmkânlar

Bölümler (soldaki menü, mobilde ☰): Kirişüv, Tarih, Destenıñ qurulışı, dört seviye (Esaslar, Aqmaqnıñ yolculığı şemalı Büyük Arkana, Kiçik Arkana, Kesbiy oqıv), Ameliy qullanuvlar, An'aneler ve desteler, Lugat, Güncelik, Özüni baalav.

Kodda ve brauzerde tekşerilgen:
- 78 kartlıq sanal desteden 1 yaki 3 kartnıñ tesadüfiy çekilüvi (`crypto.getRandomValues` ile Fisher–Yates qarıştıruvı, tekrarsız); faqat kart adları kösterilir; netice güncelikke ilâve etilebilir.
- Çekilüv içün deste saylavı (tam 78 / faqat Büyük Arkana, 22 / faqat Kiçik Arkana, 56); çekilgen er kart ayrıca qurulış aitliğini de köstere ("Büyük Arkana" / "Kiçik Arkana"), izaatsız.
- Kurs içinde qıdıruv, diakritik işaretlerge hassas degil; er netice termin ayırılgan metin parçasını köstere ve saylanğanda saife o yerge yürer ve onı işaretler.
- Bölümge doğrudan bağlantı (`#istoric`, `#quiz`, ve ilâhre); brauzernıñ Keri/İleri tüymeleri çalışa.
- `.txt` olaraq yüklenip alınğan güncelik ve "Yükle (.txt)" (saylanğan dosyanıñ metnini, 1 MB'ğa qadar, cari güncelikke ilâve eter; brauzerde bir şey saqlanmay); cevap sırası qarıştırılğan 10 sualli viktorina.
- Basıp çıqaruv (faqat cari bölüm), bağlantını paylaşuv/köçirüv, tam ekran, ekranı açıq tutuv (brauzer destekleğen yerlerde).

## Qullanıcı rehberi

1. Menüden bir bölüm saylañız (mobilde ☰ tüymesine basıñız).
2. Seviyelerni sırası ile oquñız ve ameliy tamrinlerni deñeñiz.
3. "Ameliy qullanuvlar" bölümünde "Bir kart çek" yaki "3 kart çek" tüymesine basıñız; izaat sizge ait, öz desteñiz ile.
4. "Güncelik"te qayd alıñız; saifeni qapatmazdan evel "Endir (.txt)" tüymesine basıñız — güncelik saqlanmay.
5. "Özüni baalav" bölümünde 10 sualğa cevap beriñiz; "Testni tekrarla" cevaplarnı yañıdan qarıştıra.

## Hususiylik ve tarmaq

- Saqlav: `localStorage`, `sessionStorage`, IndexedDB yaki cookie qullanmay. Güncelik faqat saifede bar; qapatqanda/yañıdan yüklegende saqlanmağan metin olsa, brauzer sizni tenbiyleye.
- Tarmaq: haricıy istekler yapmay (şrift, skript, resim yaki analitika yoq). Saifede bağlantılarnı toqtatqan CSP siyaseti (`default-src 'none'`) bar. Haricıy bağlantılar yoq.
- İcazetler: yüklenirken bir şey istemey. Tüymelerge basqanıñızda şunlar qullanılabilir: tam ekran, wake lock (ekranı açıq tutuv), pano (bağlantı köçirüv) ve viktorina cevapları içün mobilde titreşim.

## Çekler ve tenbiyeler

- Tarot medeniy an'ane ve fikir yürsetüv/eglence vasıtasıdır. Kelecekni aytıp bilgenine, teşhis qoyğanına yaki şifa bergenine dair ilmiy delil yoq.
- Münderice tarbiyeviydir ve doktor, psixolog, avukat yaki mali müşavir maslahatınıñ yerini tutmay. Çekilüvge esaslanıp davanı taşlamañız ve ehemmiyetli qararlar bermeñiz.
- Tarihiy iddialar qısqaca berilgen; Romaniyadaki şahadetnameler ve kurslar aqqındaki satırlar tekşerilmegen olaraq işaretlengen.
- Kart resimlerini ihtiva etmey; çekilüv faqat adlarnı köstere.

## Deste resimleri: tarih metinde, resimler planlaştırıldı (2026-10-27)

"Tarih" bölümü endi desteler resimleri aqqında bir not (8 tilde) ile tamamlana: ilova **hiç bir kart resimini ihtiva etmey**; Marselni (Noblet, Dodal, Conver kibi basmaneler) ve Rider-Waite-Smith'ni (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) metin olaraq tasvirley, 1909 neşriniñ ABŞ'ta ve ömür+70 qaidesi ile AB/Birleşik Qıralıqta umumiy mülk olğanını, lâkin er bir taramanıñ, restavrasiyanıñ yaki zemaneviy neşriniñ öz aqlarına sahip ola bilgenini bildire. Resimli tarih **planlaştırılğan**; faqat lisenziyası bir-bir tekşerilgen ve mahalliy olaraq ornaştırılğan resimlerle (çalışqan vaqıtta yüklep almaq yoq).

## Tarih / Degişiklikler jurnalı

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tutuv nişanları ve eñ kiçik metin ölçüsi; tutuv nişanları ve metin ölçüsi tüzetildi.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 tekrarlama, clickjacking'ge qarşı qorçalav
- 1.2.2 — 2026-10-22: Brauzerniñ confirm()/prompt() qutuları 8 tilge tercime etilgen öz diyalog pencereleri ile deñiştirildi (güncelikni temizlev, bağlantını qolnen köçirüv).

- 1.1.0 — 2026-10-14: Yedekleme ve malümatlarnı etiketlev (fff-kit).

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilovada kösterile
- Qıdıruv endi terminniñ keçken metin parçasını köstere (evel "Qule" kibi sorğularda faqat bölüm başlığı kösterilir edi) ve saylanğanda eşleşmeni metinde ayıra.
- Ilâve etildi: çekilüv içün deste saylavı, Büyük/Kiçik Arkana etiketası, güncelikte "Yükle (.txt)"; CSP: `script-src` SHA-256 hash ile, `'unsafe-inline'` yoq; "Destenıñ qurulışı" ve "Ameliy qullanuvlar" bölümlerindeki kart başlıqları endi h3 (bu eki bölümde doğru başlıq sırası; axe-core: 12 bölümniñ ercesinde 0 qayd, 1280 px).
- Saifede endi esas yerde, ekran oquvcıları ve mobil içün körünür birinci seviye başlıq bar (yan menü orada gizli); körünür körünüş degişmedi. axe-core: 1280 ve 360 px'te 0 qayd.
- Münderice kart resimleri ve er kart içün izaatlarsız qala (müellifniñ münderice saylavı, degişmedi).

## Mahalliy olaraq / oflayn çalıştıruv

`index.html` dosyasını endiriñiz ve brauzerde açıñız; internetsiz çalışa.

## Lisenziya

MIT — LICENSE dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

Tarotnı medeniy ve remziy bir an'ane olaraq közden keçirgen, bir dosyalı, oflayn, romen tilinde kurs: tarih, 78 kartlıq qurulış, dört kurs seviyesi, deste taqayası, lugat, güncelik ve 10 sualli viktorina, ayrıca tesadüfiy çekilüv vasıtası (`crypto.getRandomValues` ile Fisher–Yates). Saqlav yoq, haricıy istekler yoq, telemetriya yoq. Tarot an'ane ve eglence olaraq berile, aldan körüv küçine dair ilmiy delil yoq; tıbbiy, hukuqiy yaki mali maslahatnıñ yerini tutmay. Lisenziya: MIT (LICENSE dosyasına baqıñız).
