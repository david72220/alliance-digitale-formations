// Contrôles SEO de la refonte de l'accueil (à lancer après `npm run build`).
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const erreurs = [];
const lire = (p) => readFileSync(join(DIST, p), 'utf8');
const texte = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;/g, ' ').replace(/&#39;|&apos;|&rsquo;/g, "'").replace(/&amp;/g, '&').replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ');
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .flatMap((m) => { const d = JSON.parse(m[1]); return [d, ...(d['@graph'] ?? [])].flat(); });

const accueil = lire('index.html');
const donnees = jsonLd(accueil);

// 1. Logo du JSON-LD : le fichier déclaré existe.
const logos = donnees.map((d) => d.logo).filter(Boolean).map((l) => (typeof l === 'string' ? l : l.url));
if (!logos.length) erreurs.push('JSON-LD : aucun logo déclaré');
for (const l of logos) {
  const chemin = decodeURIComponent(new URL(l).pathname);
  if (!existsSync(join(DIST, chemin))) erreurs.push(`JSON-LD : logo ${chemin} absent de dist/`);
}

// 2. Un seul h1 sur l'accueil, avec le sur-titre SEO.
const h1 = [...accueil.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
if (h1.length !== 1) erreurs.push(`accueil : ${h1.length} h1 (attendu 1)`);
else if (!/IA pour les PME, TPE et artisans/.test(texte(h1[0][0]))) erreurs.push(`accueil : h1 inattendu (« ${texte(h1[0][0]).trim()} »)`);

// 3. FAQPage de 6 questions, chacune affichée telle quelle.
const faq = donnees.find((d) => d['@type'] === 'FAQPage');
const visible = texte(accueil);
if (!faq) erreurs.push('accueil : JSON-LD FAQPage absent');
else {
  const q = faq.mainEntity ?? [];
  if (q.length !== 6) erreurs.push(`accueil : FAQPage à ${q.length} questions (attendu 6)`);
  for (const e of q) {
    if (!visible.includes(e.name.replace(/\s+/g, ' '))) erreurs.push(`FAQ : question non affichée « ${e.name} »`);
    if (!visible.includes(e.acceptedAnswer.text.replace(/\s+/g, ' ').slice(0, 60))) erreurs.push(`FAQ : réponse non affichée « ${e.name} »`);
  }
}

// 4. Textes contraires aux règles de contenu.
const pages = [];
const parcourir = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) parcourir(p); else if (p.endsWith('.html')) pages.push(p); } };
parcourir(DIST);
const INTERDITS = [
  [/siège au Mans|siège Alliance Digitale/i, '« siège » au Mans'],
  [/ne sortent pas de France|sortent-elles de France/i, '« vos données ne sortent pas de France »'],
  [/croit que c(?:'|’|&#39;)est vous/i, '« le client croit que c\'est vous »'],
];
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  const court = p.slice(DIST.length + 1);
  for (const [re, nom] of INTERDITS) if (re.test(html)) erreurs.push(`${court} : ${nom}`);
  if (/\b2[\s\u00a0\u202f]?427\b/.test(html) && !/Annuaire des entreprises/.test(html)) erreurs.push(`${court} : « 2 427 PME » sans source`);
}
// Le défaut relevé : la FAQ répondait « Quelques semaines » à « Combien de temps dure un diagnostic ? » (diagnostic de 30 min).
if (/Combien de temps dure un diagnostic[\s\S]{0,300}?Quelques semaines/i.test(lire('pme/index.html'))) erreurs.push('pme : « quelques semaines » pour le diagnostic');

if (erreurs.length) {
  console.error(`ÉCHEC (${erreurs.length})`);
  for (const e of erreurs) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`OK : logo, h1, FAQPage (6), textes contraires absents de ${pages.length} pages`);
