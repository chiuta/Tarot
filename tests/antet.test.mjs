// Antetul „Ce este / Ce nu este / Ce spun dovezile” (+ nivelul de dovezi) în cele 8 limbi. Rulare: node tests/antet.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)); const FILE = 'file://' + path.join(HERE, '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const LABELS = {ro: ['Ce este', 'Ce nu este', 'Ce spun dovezile'], en: ['What it is', 'What it is not', 'What the evidence says'], fr: ['Ce que c’est', 'Ce que ce n’est pas', 'Ce que disent les preuves'], it: ['Che cos’è', 'Che cosa non è', 'Cosa dicono le prove'], es: ['Qué es', 'Qué no es', 'Qué dicen las pruebas'], pt: ['O que é', 'O que não é', 'O que dizem as provas'], de: ['Was es ist', 'Was es nicht ist', 'Was die Belege sagen'], hu: ['Mi ez', 'Mi nem ez', 'Mit mondanak a bizonyítékok']};
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1100, height: 900}, locale: 'en-US'});
const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(500);
for (const [lang, labels] of Object.entries(LABELS)) {
  await p.selectOption('#langSel', lang);
  const heads = await p.$$eval('#aboutCard h3', n => n.map(x => x.textContent.trim()));
  const paras = await p.$$eval('#aboutCard p', n => n.map(x => x.textContent.trim()));
  t(`${lang}: titluri ${labels.join(' / ')}`, JSON.stringify(heads) === JSON.stringify(labels), heads);
  t(`${lang}: 4 paragrafe, fără chei brute`, paras.length === 4 && paras.every(x => x.length > 20 && !/^ab_/.test(x)), paras.map(x => x.length));
  t(`${lang}: nivel 0 și Barnum`, /\(0–4\)/.test(paras[3]) && /Barnum/.test(paras[2]), paras[3]);
}
t('0 erori JS', errs.length === 0, errs); t('0 cereri de rețea', net.length === 0, net);
console.log(`\n${ok} reușite, ${bad} eșuate`); await b.close(); process.exit(bad ? 1 : 0);
