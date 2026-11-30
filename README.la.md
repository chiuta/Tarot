# Tarot — cursus interactivus

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Editio:** 2.1.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plenus (nullae petitiones retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Cursus Romanice scriptus de historia, structura et usu tarot, in uno tabulario HTML, sine ratione et sine servitore.

**Applicatio viva:** https://chiuta.github.io/Tarot/

![Imago screenshot](screenshot.en.png)

## Quid sit

Parvus cursus interactivus de tarot ut traditione culturali et symbolica: historia, structura chartarum LXXVIII, quattuor gradus cursus cum exercitationibus, comparatio traditionum (Massilia, Rider-Waite-Smith, Thoth), glossarium, diarium et sui aestimatio. Tarot tractatur ut instrumentum meditationis et oblectationis, non ut methodus scientifica.

## Facultates

Partes (index sinister, ☰ in telephono mobili): Introductio, Historia, Structura chartarum, quattuor gradus (Fundamenta, Arcana Maiora cum schemate Itineris Stulti, Arcana Minora, Lectio professionalis), Usus practici, Traditiones et chartae, Glossarium, Diarium, Sui aestimatio.

In codice et in navigatro probatum:
- Extractio fortuita unius vel trium chartarum ex virtuali chartarum fasce LXXVIII (permixtio Fisher–Yates per `crypto.getRandomValues`, sine repetitionibus); nomina tantum chartarum ostenduntur; eventus diario addi potest.
- Delectus fascis ad extractionem (plenus LXXVIII / Arcana Maiora tantum, 22 / Arcana Minora tantum, 56); quaeque charta extracta etiam suam structuralem pertinentiam ostendit ("Arcana Maiora" / "Arcana Minora"), sine interpretationibus.
- Quaestio intra cursum, diacriticis neglectis; quodque responsum particulam textus cum termino illustrato ostendit, et, cum electum est, pagina ad eum locum volvitur eumque notat.
- Nexus directus ad partem (`#istoric`, `#quiz`, etc.); claves navigatri Retro/Ante operantur.
- Diarium ut `.txt` deponi potest et "Imponere (.txt)" (textum tabularii electi, usque ad 1 MB, diario praesenti addit; nihil in navigatro servatur); quaestionarium X interrogationum cum ordine responsorum permixto.
- Impressio (pars praesens tantum), communicatio/exscriptio nexus, tota scaena, tenere scaenam vigilantem (ubi navigatrum ea sustinet).

## Manuductio usus

1. Partem ex indice elige (in telephono mobili ☰ tange).
2. Gradus ordine lege et exercitationes practicas tenta.
3. In "Usus practici" preme "Unam chartam extrahere" vel "Tres chartas extrahere"; interpretatio tua est, cum fasce tuo proprio.
4. Notas in "Diario" scribe; preme "Deponere (.txt)" antequam paginam claudis — diarium non servatur.
5. In "Sui aestimatione" ad X interrogationes responde; "Probationem repetere" responsa denuo permiscet.

## Secretum et rete

- Repositio: `localStorage`, `sessionStorage`, IndexedDB neque crustula non adhibet. Diarium in pagina tantum exstat; cum clauditur/recarcatur, navigatrum te monet si textum non servatum habes.
- Rete: nullas petitiones externas facit (nullas litterarum formas, scripta, imagines neque analytica). Pagina politicam CSP (`default-src 'none'`) habet quae nexus prohibet. Nulli sunt nexus externi.
- Permissiones: in onere nihil petit. Cum claves premis, haec adhiberi possunt: tota scaena, wake lock (scaena vigilans), clipboard (exscriptio nexus) et vibratio in telephono mobili pro responsis quaestionarii.

## Fines et monita

- Tarot est traditio culturalis et instrumentum meditationis/oblectationis. Nulla est probatio scientifica eum futura praedicere, diagnoscere aut sanare posse.
- Contentum est eruditionis causa et consilium medici, psychologi, advocati aut consiliarii pecuniarii non supplet. Curationem ne omittas neque magnas decisiones ex extractione capias.
- Assertiones historicae breviter exhibentur; lineae de certificationibus et cursibus in Romania ut non verificatae notantur.
- Imagines chartarum non continet; extractio nomina tantum ostendit.

## Imagines fascium: historia in textu, picturae destinatae (2026-10-27)

Pars "Historia" nunc nota (octo linguis) de imaginibus fascium concluditur: applicatio **nullas imagines chartarum continet**; Massiliam (officinas typographicas ut Noblet, Dodal, Conver) et Rider-Waite-Smith (1909, W. Rider & Son; Pamela Colman Smith 1878-1951, A. E. Waite 1857-1942) in textu describit, editionem anni 1909 in re publica esse in Civitatibus Foederatis et, ex regula vita+70, in UE/Britannia declarat, sed omnem exemplationem, restitutionem aut editionem recentem sua iura habere posse. Historia picturis ornata **destinata est**, solis imaginibus quarum licentia singulatim probata est et localiter insertis (nullae depositiones in tempore usus).

## Historia / Tabula mutationum

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: areae tactus et minima magnitudo textus; areae tactus et magnitudo textus correctae.

- 1.2.3 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum DC milibus iterationum (600 000), tutela contra clickjacking
- 1.2.2 — 2026-10-22: Fenestrae nativae navigatri confirm()/prompt() dialogis propriis in octo linguas versis substitutae sunt (diarii purgatio, manualis exscriptio nexus).

- 1.1.0 — 2026-10-14: Copia subsidiaria et notatio datorum (fff-kit).

- 1.0.0 — 2026-10-12: editio et dies ultimae renovationis in applicatione ostenduntur
- Quaestio nunc particulam ostendit in qua terminus apparet (antea petitiones ut "Turris" titulum partis tantum ostendebant) et, cum electum est, congruentiam in textu illustrat.
- Additum: delectus fascis ad extractionem, nota Arcana Maiora/Minora, "Imponere (.txt)" in diario; CSP: `script-src` per hash SHA-256, sine `'unsafe-inline'`; tituli chartarum in "Structura chartarum" et "Usus practici" nunc sunt h3 (recta series titulorum in his duabus partibus; axe-core: 0 violationes in omnibus XII partibus, 1280 px).
- Pagina nunc titulum primi gradus in area principali habet, lectoribus scaenae et in telephono mobili visibilem (index lateralis ibi absconditur); species visibilis non mutata est. axe-core: 0 violationes ad 1280 et 360 px.
- Contentum manet sine imaginibus chartarum et sine interpretationibus singularum chartarum (electio auctoris quoad contentum, immutata).

## Usus localis / sine rete

Deponere `index.html` et in navigatro aperi; sine interrete operatur.

## Licentia

MIT — vide tabularium LICENSE.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Cursus in uno tabulario, sine rete, Romanice scriptus, de tarot ut traditione culturali et symbolica: historia, structura chartarum LXXVIII, quattuor gradus cursus, comparatio fascium, glossarium, diarium et quaestionarium X interrogationum, praeterea instrumentum extractionis fortuitae (Fisher–Yates per `crypto.getRandomValues`). Sine repositione, sine petitionibus externis, sine telemetria. Tarot ut traditio et oblectatio exhibetur, sine probatione scientifica vis praedictivae; consilium medicum, iuridicum aut pecuniarium non supplet. Licentia: MIT (vide tabularium LICENSE).
