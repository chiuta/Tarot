# Tarot — etkileşimli kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tarotun tarihi, yapısı ve uygulaması üzerine, tek bir HTML dosyasında, hesap ve sunucu gerektirmeyen, Romence bir kurs.

**Canlı uygulama:** https://chiuta.github.io/Tarot/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Tarotu kültürel ve simgesel bir gelenek olarak ele alan küçük bir etkileşimli kurs: tarih, 78 kartlık destenin yapısı, alıştırmalı dört kurs düzeyi, geleneklerin karşılaştırması (Marsilya, Rider-Waite-Smith, Thoth), bir sözlük, bir günlük ve bir kendini değerlendirme. Tarot, bilimsel bir yöntem olarak değil, düşünme ve eğlence aracı olarak ele alınır.

## Özellikler

Bölümler (sol menü, mobilde ☰): Giriş, Tarih, Destenin yapısı, dört düzey (Temeller, Düşüş Yolculuğu şemalı Büyük Arkana, Küçük Arkana, Profesyonel okuma), Pratik uygulamalar, Gelenekler ve desteler, Sözlük, Günlük, Kendini değerlendirme.

Kodda ve tarayıcıda doğrulanmıştır:
- 78 kartlık sanal bir desteden 1 veya 3 kartın rastgele çekilmesi (`crypto.getRandomValues` ile Fisher–Yates karıştırması, tekrarsız); yalnızca kart adları gösterilir; sonuç güncele eklenebilir.
- Çekiliş için deste seçimi (tam 78 / yalnızca Büyük Arkana, 22 / yalnızca Küçük Arkana, 56); çekilen her kart ayrıca yapısal aidiyetini de gösterir ("Büyük Arkana" / "Küçük Arkana"), yorum içermez.
- Kurs içinde arama, aksan işaretlerine duyarsız; her sonuç terimin vurgulandığı bir metin parçası gösterir ve seçildiğinde sayfa o noktaya kayar ve onu işaretler.
- Bir bölüme doğrudan bağlantı (`#istoric`, `#quiz`, vb.); tarayıcının Geri/İleri düğmeleri çalışır.
- `.txt` olarak indirilebilen günlük ve "Yükle (.txt)" (seçilen bir dosyanın metnini, en çok 1 MB, geçerli güncele ekler; tarayıcıda hiçbir şey saklanmaz); cevap sırası karıştırılan 10 soruluk sınav.
- Yazdırma (yalnızca geçerli bölüm), bağlantıyı paylaşma/kopyalama, tam ekran, ekranı açık tutma (tarayıcının desteklediği yerlerde).

## Kullanım kılavuzu

1. Menüden bir bölüm seçin (mobilde ☰ simgesine dokunun).
2. Düzeyleri sırayla okuyun ve pratik alıştırmaları deneyin.
3. "Pratik uygulamalar" bölümünde "Bir kart çek" veya "3 kart çek" düğmesine basın; yorum size aittir, kendi destenizle.
4. "Günlük" bölümünde not alın; sayfayı kapatmadan önce "İndir (.txt)" düğmesine basın — günlük kaydedilmez.
5. "Kendini değerlendirme" bölümünde 10 soruyu yanıtlayın; "Testi yeniden çöz" cevapları yeniden karıştırır.

## Gizlilik ve ağ

- Depolama: `localStorage`, `sessionStorage`, IndexedDB veya çerez kullanmaz. Günlük yalnızca sayfada bulunur; kapatırken/yenilerken kaydedilmemiş metin varsa tarayıcı sizi uyarır.
- Ağ: harici istek yapmaz (yazı tipi, betik, görsel veya analitik yok). Sayfada bağlantıları engelleyen bir CSP politikası (`default-src 'none'`) vardır. Harici bağlantı yoktur.
- İzinler: yüklenirken hiçbir şey istemez. Düğmelere bastığınızda şunlar kullanılabilir: tam ekran, wake lock (ekranı açık tutma), pano (bağlantı kopyalama) ve sınav cevapları için mobilde titreşim.

## Sınırlar ve uyarılar

- Tarot kültürel bir gelenek ve düşünme/eğlence aracıdır. Geleceği tahmin edebildiğine, teşhis koyabildiğine veya iyileştirebildiğine dair bilimsel bir kanıt yoktur.
- İçerik eğitseldir ve bir doktorun, psikoloğun, avukatın veya mali danışmanın tavsiyesinin yerini tutmaz. Bir çekilişe dayanarak tedaviyi bırakmayın ve önemli kararlar vermeyin.
- Tarihsel iddialar kısaca sunulmuştur; Romanya'daki sertifikalar ve kurslarla ilgili satırlar doğrulanmamış olarak işaretlenmiştir.
- Kart görselleri içermez; çekiliş yalnızca adları gösterir.

## Deste görselleri: tarih metinde, resimler planlandı (2026-10-27)

"Tarih" bölümü artık desteların görselleri üzerine bir notla (8 dilde) sona eriyor: uygulama **hiçbir kart görseli içermez**; Marsilya'yı (Noblet, Dodal, Conver gibi matbaalar) ve Rider-Waite-Smith'i (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) metin olarak anlatır, 1909 baskısının ABD'de ve yaşam+70 kuralıyla AB/Birleşik Krallık'ta kamu malı olduğunu, ancak her taramanın, restorasyonun veya modern baskının kendi haklarına sahip olabileceğini belirtir. Resimli bir tarih **planlanmaktadır**; yalnızca lisansı tek tek denetlenmiş ve yerel olarak gömülmüş görsellerle (çalışma anında indirme yok).

## Geçmiş / Değişiklik günlüğü

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması
- 1.2.2 — 2026-10-22: Tarayıcının yerleşik confirm()/prompt() kutuları, 8 dile çevrilmiş kendi iletişim kutularıyla değiştirildi (günlüğü temizleme, bağlantıyı elle kopyalama).

- 1.1.0 — 2026-10-14: Yedekleme ve verilerin etiketlenmesi (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Arama artık terimin geçtiği metin parçasını gösteriyor (önceden "Kule" gibi sorgular yalnızca bölüm başlığını gösteriyordu) ve seçildiğinde eşleşmeyi metinde vurguluyor.
- Eklendi: çekiliş için deste seçimi, Büyük/Küçük Arkana etiketi, günlükte "Yükle (.txt)"; CSP: `script-src` SHA-256 özetiyle, `'unsafe-inline'` yok; "Destenin yapısı" ve "Pratik uygulamalar" bölümlerindeki kart başlıkları artık h3 (bu iki bölümde doğru başlık sırası; axe-core: 12 bölümün tamamında 0 ihlal, 1280 px).
- Sayfada artık ana alanda, ekran okuyucular ve mobil için görünür bir birinci düzey başlık var (yan menü orada gizli); görünür görünüm değişmedi. axe-core: 1280 ve 360 px'de 0 ihlal.
- İçerik kart görselleri ve kart başına yorumlar olmadan kalıyor (yazarın içerik tercihi, değişmedi).

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın; internetsiz çalışır.

## Lisans

MIT — LICENSE dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Tarotu kültürel ve simgesel bir gelenek olarak ele alan, tek dosyalı, çevrimdışı, Romence bir kurs: tarih, 78 kartlık yapı, dört kurs düzeyi, deste karşılaştırması, sözlük, günlük ve 10 soruluk bir sınav, ayrıca rastgele çekiliş aracı (`crypto.getRandomValues` ile Fisher–Yates). Depolama yok, harici istek yok, telemetri yok. Tarot, öngörü gücüne dair bilimsel bir kanıt olmaksızın gelenek ve eğlence olarak sunulur; tıbbi, hukuki veya mali tavsiyenin yerini tutmaz. Lisans: MIT (LICENSE dosyasına bakın).
