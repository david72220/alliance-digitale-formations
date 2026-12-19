// Contrôle du chantier offres + ergonomie + conformité (à lancer après `npm run build`).
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const errors = [];
const fail = (m) => errors.push(m);

const htmlFiles = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html') || p.endsWith('.txt')) htmlFiles.push(p);
  }
};
if (!existsSync(DIST)) {
  console.error('dist/ absent : lancer npm run build');
  process.exit(1);
}
walk(DIST);

const FORBIDDEN = [
  [/OPCO/i, 'mention OPCO (pas de certification Qualiopi)'],
  [/Qualiopi/i, 'mention Qualiopi'],
  [/Conformit[ée] d[èe]s ao[uû]t 2026/i, 'badge AI Act périmé'],
  [/conforme[s]? (?:à|a) l['’]AI Act/i, 'promesse de conformité AI Act'],
  [/ne quittent jamais/i, 'promesse absolue sur les données'],
];
// L'outil /securite-ia/ décrit factuellement les offres ZDR des éditeurs : ces deux règles ne visent que les pages commerciales.
const COMMERCIAL = [/^dist\/index\.html$/, /^dist\/pme\//, /^dist\/tpe\//, /^dist\/offres\//, /^dist\/ia-privee\//, /^dist\/formations\//];
const FORBIDDEN_COMMERCIAL = [
  [/\b22\s?(?:%|&nbsp;%| %)/, 'chiffre 22 % non sourcé'],
  [/\bZDR\b|Zero Data Retention/i, 'promesse ZDR'],
  [/et eux seuls|seulement ceux-l[àa]|ne voit que ce qui/i, 'absolu sur l\'accès aux données'],
];
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  for (const [re, label] of FORBIDDEN) if (re.test(html)) fail(`${f} : ${label}`);
  if (COMMERCIAL.some((r) => r.test(f))) {
    for (const [re, label] of FORBIDDEN_COMMERCIAL) if (re.test(html)) fail(`${f} : ${label}`);
  }
}

const accompagnement = join(DIST, 'accompagnement/index.html');
if (!existsSync(accompagnement)) fail('page manquante : accompagnement/index.html');
else {
  // Contrôle le texte visible ET le JSON-LD global de Layout.astro (présent sur toutes les pages).
  const html = readFileSync(accompagnement, 'utf8');
  const RULES = [
    [/\b\d+\s?(?:&nbsp;)?%(?=\s|<)/, 'pourcentage non sourcé'],
    [/data-count=/, 'compteur chiffré non sourcé'],
    [/conformit[ée] AI Act/i, 'évaluation de « conformité AI Act »'],
    [/projets r[ée]els/i, '« gains observés sur des projets réels » sans source'],
  ];
  for (const [re, label] of RULES) if (re.test(html)) fail(`accompagnement : ${label}`);
}

// Pas de promesse de conformité sur les pages de présentation (l'outil /securite-ia/ reste libre de citer celle des éditeurs).
for (const page of ['accompagnement', 'contact', 'equipe']) {
  const f = join(DIST, page, 'index.html');
  if (!existsSync(f)) { fail(`page manquante : ${page}/index.html`); continue; }
  if (/conformit[ée] AI Act|mise en conformit[ée]|conseil en conformit[ée]/i.test(readFileSync(f, 'utf8'))) {
    fail(`${page} : promesse de conformité (« conformité AI Act », « mise en conformité »…)`);
  }
}

// Chatbot sur Scaleway Generative APIs (Paris) : politique exacte, plus aucune trace d'Ollama (mention du chat vérifiée plus bas sur l'accueil).
const privacy = join(DIST, 'politique-de-confidentialite/index.html');
if (existsSync(privacy)) {
  const p = readFileSync(privacy, 'utf8');
  if (/exploité par Alliance Digitale/.test(p)) fail('confidentialité : « serveur exploité par Alliance Digitale » inexact (chatbot chez Scaleway)');
  if (!/Scaleway SAS \(France\)/.test(p)) fail('confidentialité : Scaleway SAS (France) non nommé parmi les prestataires');
  if (!/deux semaines/.test(p)) fail('confidentialité : exception de conservation Scaleway (deux semaines) non indiquée');
  if (/Ollama/.test(p)) fail('confidentialité : mention Ollama restante');
  if (/ZDR|rétention zéro|Zero Data Retention/i.test(p)) fail('confidentialité : ZDR interdit sur le site');
} else fail('page manquante : politique-de-confidentialite/index.html');

for (const page of ['ia-privee/index.html', 'offres/index.html']) {
  if (!existsSync(join(DIST, page))) fail(`page manquante : ${page}`);
}
const iaPrivee = join(DIST, 'ia-privee/index.html');
if (existsSync(iaPrivee) && /KMC|Abidjan|CONSULT-?EQ/i.test(readFileSync(iaPrivee, 'utf8'))) {
  fail('ia-privee : mention interne (KMC/Abidjan)');
}

const home = readFileSync(join(DIST, 'index.html'), 'utf8');
const navTop = (home.match(/data-nav-top/g) || []).length;
if (navTop === 0 || navTop > 6) fail(`menu de 1er niveau : ${navTop} entrées (attendu 1 à 6, attribut data-nav-top)`);
const nbSections = (html) => ((html.split(/<main[\s>]/)[1]?.split('</main>')[0] ?? html).match(/<section[\s>]/g) || []).length;
const sections = nbSections(home);
if (sections > 6) fail(`accueil : ${sections} sections (attendu ≤ 6)`);
if (!/href="\/offres\/"/.test(home)) fail('accueil : aucun lien vers /offres/');
if (!/href="\/pme\/"/.test(home)) fail('accueil : aucun lien vers /pme/');
if (!/href="\/tpe\/"/.test(home)) fail('accueil : aucun lien vers /tpe/');
const tpeFichier = join(DIST, 'tpe/index.html');
const tpe = existsSync(tpeFichier) ? readFileSync(tpeFichier, 'utf8') : '';
if (!tpe) fail('page manquante : tpe/index.html');
else if (nbSections(tpe) > 6) fail(`tpe : ${nbSections(tpe)} sections (attendu ≤ 6)`);
if (!/Messages traités en France par Scaleway/.test(home)) fail('chatbot : mention « traités en France par Scaleway » absente');
if (/Ollama|traités aux États-Unis/.test(home)) fail('chatbot : mention Ollama ou États-Unis restante sur l\'accueil');
// L'accueil aiguille vers /pme/ : la version PME porte le parcours, la FAQ et les mentions.
const pmeFichier = join(DIST, 'pme/index.html');
const pme = existsSync(pmeFichier) ? readFileSync(pmeFichier, 'utf8') : '';
if (!pme) fail('page manquante : pme/index.html');
else {
  if (nbSections(pme) > 6) fail(`pme : ${nbSections(pme)} sections (attendu ≤ 6)`);
  if (!/pas un (?:avis|conseil) juridique/i.test(pme)) fail('pme : mention « pas un conseil juridique » absente');
  if (!/href="\/offres\/"/.test(pme)) fail('pme : aucun lien vers /offres/');
}
// Les compteurs 23 / 168 / 95 % étaient des chiffres KMC : aucun compteur sans source Alliance.
for (const [nom, html] of [['accueil', home], ['pme', pme], ['tpe', tpe]]) {
  if (/data-count=|apprenants formés|sessions animées|de satisfaction/i.test(html)) fail(`${nom} : compteur chiffré non sourcé (chiffres KMC)`);
}

const baseline = JSON.parse(readFileSync('scripts/check_offres_pages.json', 'utf8'));
for (const p of baseline) if (!existsSync(join(DIST, p))) fail(`page disparue : ${p}`);

if (errors.length) {
  console.error(`ÉCHEC (${errors.length})`);
  for (const e of errors.slice(0, 40)) console.error(' - ' + e);
  process.exit(1);
}
console.log(`OK : ${htmlFiles.length} pages, menu ${navTop} entrées, accueil ${sections} sections`);
