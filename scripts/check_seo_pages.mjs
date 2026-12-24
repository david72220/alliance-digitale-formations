// Contrôles SEO des pages d'offre et de zone (à lancer après `npm run build`).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const erreurs = [];
const decoder = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&nbsp;/g, ' ').replace(/&rsquo;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const net = (s) => decoder(s).replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
const texte = (html) => net(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' '));
const trouver = (html, re) => net(html.match(re)?.[1] ?? '');

const ATTENDUS = {
  'index.html': { title: 'Alliance Digitale : IA pour PME et artisans, Le Mans, Sarthe', h1: 'IA pour les PME, TPE et artisans du Mans et de la Sarthe', faq: 6 },
  'pme/index.html': { title: 'IA pour PME au Mans et en Sarthe | Alliance Digitale', h1: "L'IA pour les PME du Mans et de la Sarthe, étape par étape", faq: 13 },
  'tpe/index.html': { title: 'IA pour artisans et TPE en Sarthe | Alliance Digitale', h1: 'Artisans, indépendants et TPE du Mans et de la Sarthe', faq: 4 },
  'ia-privee/index.html': { title: 'IA privée pour PME en Sarthe : vos documents, vos règles', h1: 'IA privée : un assistant qui répond depuis vos documents', faq: 4 },
  'offres/index.html': { title: 'Offres IA pour PME en Sarthe : IA privée, relances, suivi', h1: 'Trois offres pour une IA utile à votre PME', faq: 3 },
  'accompagnement/index.html': { title: 'Accompagnement IA pour PME en Sarthe : la méthode APOCES' },
  'zones/le-mans/index.html': { title: 'IA et automatisation pour PME au Mans | Alliance Digitale', h1: 'IA et automatisation pour les PME du Mans', faq: 2 },
  'equipe/index.html': { title: "David Ollivier, fondateur d'Alliance Digitale (Sarthe)" },
};
const MARQUES_APOCES = ['index.html', 'pme/index.html', 'accompagnement/index.html'];

const INTERDITS = [
  [/OPCO/i, 'OPCO'],
  [/financement/i, 'financement'],
  [/Qualiopi/i, 'Qualiopi'],
  [/Signe\s?\+/i, 'Signe+'],
  [/ne quittent jamais/i, '« ne quittent jamais »'],
  [/À CONFIRMER|À VALIDER/, 'mention de brouillon'],
  [/(?<!\p{L})(?:à|de) Le Mans\b/u, '« à Le Mans »'],
  [/rapporte du CA/i, 'ancien nom de l\'offre 2'],
];

const pages = [];
const parcourir = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) parcourir(p);
    else if (p.endsWith('.html')) pages.push(p.slice(DIST.length + 1));
  }
};
parcourir(DIST);

for (const page of pages) {
  const html = readFileSync(join(DIST, page), 'utf8');
  if (!/<html/i.test(html)) continue;
  const visible = texte(html);
  const ko = (m) => erreurs.push(`${page} : ${m}`);

  const h1 = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => texte(m[0]));
  if (h1.length !== 1) ko(`${h1.length} h1 (attendu 1)`);

  let noeuds = [];
  try {
    noeuds = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap((m) => { const d = JSON.parse(m[1]); return d['@graph'] ?? [d].flat(); });
  } catch (e) { ko(`JSON-LD illisible (${e.message})`); }
  const faq = noeuds.filter((n) => n['@type'] === 'FAQPage');
  if (faq.length > 1) ko(`${faq.length} FAQPage (attendu 1 au plus)`);
  const questions = faq[0]?.mainEntity ?? [];
  const noms = questions.map((q) => net(q.name));
  if (new Set(noms).size !== noms.length) ko('question en double');
  for (const q of questions) {
    if (!visible.includes(net(q.name))) ko(`question non affichée « ${q.name} »`);
    if (!visible.includes(net(q.acceptedAnswer.text))) ko(`réponse différente du texte affiché « ${q.name} »`);
  }

  for (const [re, nom] of INTERDITS) if (re.test(visible) || re.test(JSON.stringify(noeuds))) ko(nom);
  // L'outil /securite-ia/ décrit les offres ZDR des éditeurs (même exception que check_offres.mjs).
  if (!page.startsWith('securite-ia/') && /\bZDR\b|Zero Data Retention/i.test(visible)) ko('ZDR');

  const attendu = ATTENDUS[page];
  if (attendu) {
    const title = trouver(html, /<title>([\s\S]*?)<\/title>/);
    const meta = trouver(html, /<meta name="description" content="([^"]*)"/);
    if (title !== attendu.title) ko(`title « ${title} »`);
    if (title.length > 60) ko(`title de ${title.length} caractères`);
    if (!/Mans|Sarthe/.test(meta) || /…$/.test(meta) || meta.length > 155) ko(`meta « ${meta} » (${meta.length})`);
    if (attendu.h1 && h1[0] !== attendu.h1) ko(`h1 « ${h1[0]} »`);
    if (attendu.faq !== undefined && questions.length !== attendu.faq) ko(`${questions.length} questions (attendu ${attendu.faq})`);
  }
  if (/^zones\/[^/]+\/index\.html$/.test(page) && /…/.test(trouver(html, /<title>([\s\S]*?)<\/title>/))) ko('title coupé');
  if (MARQUES_APOCES.includes(page)) {
    if (/\bC[1-4]\b/.test(visible)) ko('phase C1 à C4 restante');
    if (!/APOCES/.test(visible)) ko('méthode APOCES absente');
  }
}

// Une question n'apparaît que sur une page d'offre.
const vues = new Map();
for (const page of Object.keys(ATTENDUS)) {
  const html = readFileSync(join(DIST, page), 'utf8');
  for (const m of html.matchAll(/"@type":"Question","name":"((?:[^"\\]|\\.)*)"/g)) {
    const q = net(JSON.parse(`"${m[1]}"`));
    if (vues.has(q)) erreurs.push(`${page} : question déjà publiée sur ${vues.get(q)} « ${q} »`);
    vues.set(q, page);
  }
}

if (erreurs.length) {
  console.error(`ÉCHEC (${erreurs.length})`);
  for (const e of erreurs) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`OK : ${pages.length} pages, h1 unique, FAQPage identiques au texte affiché, titles et metas des pages d'offre`);
