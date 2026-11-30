# Jurnal de modificări — Tarot

## 2.1.4 — 2026-11-29

- Nou: antet „Ce este / Ce nu este / Ce spun dovezile” + nivel de dovezi 0 (tradiție / valoare culturală, ca în catalogul hubului), în 8 limbi, înaintea casetei existente. Precizează că nu există dovezi că tarotul prezice, diagnostichează sau vindecă; efectul Barnum (Forer, 1949); valoare istorică, artistică, de reflecție; fără imagini de cărți.
- Test nou `tests/antet.test.mjs` (8 limbi). Nicio imagine adăugată (nu s-au introdus imagini; s-ar admite doar public-domain verificate).

Nu implementat / de reținut: traducerile noi în fr/it/es/pt/de/hu sunt asistate de AI, neverificate nativ.

## 2.1.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.1.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.1.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.1.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.0.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.0.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)

Doar text (nota despre imagini).

- Notă nouă la finalul secțiunii „Istoric” (`#img-note`, cheia `t_img`, 8 limbi): aplicația nu conține imagini de cărți; istoricul Marsilia / Rider-Waite 1909 în text; statutul de domeniu public al ediției din 1909 (SUA: publicată înainte de 1930; UE/UK: autori decedați de peste 70 de ani) cu precizarea că scanările și restaurările moderne pot avea drepturi proprii; imaginile sunt marcate „planificat”.
- README: „Stare” și „Offline”.

Nu implementat:

- Imagini Rider-Waite 1909 / Marsilia înglobate: NU s-au adăugat. Din mediul meu nu am putut descărca și verifica licența fiecărei imagini (Wikimedia/arhive inaccesibile), iar aplicația nu are voie să descarce nimic la rulare.

Istoricul anterior (1.x–2.0.0) este în secțiunea „History” din README.md.
