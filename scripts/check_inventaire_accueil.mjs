// Vérifie, après build, que l'accueil, le menu et le pied de page gardent tout l'inventaire de main.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const inventaire = JSON.parse(readFileSync(join(racine, 'scripts/inventaire_accueil.json'), 'utf8'));

const entites = { nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', rsquo: "'", euro: '€' };
const normaliser = (s) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => entites[n.toLowerCase()] ?? m)
  .replace(/[\u00a0\u202f\u2009]/g, ' ')
  .replace(/[’‘]/g, "'")
  .replace(/\s+/g, ' ')
  .toLowerCase();

let manquants = 0;
for (const [page, attendu] of Object.entries(inventaire.pages)) {
  const html = readFileSync(join(racine, 'dist', page), 'utf8');
  const texte = normaliser(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' '));
  const hrefs = new Set([...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&')));
  const manque = [];
  for (const l of attendu.liens) if (!hrefs.has(l)) manque.push(`lien ${l}`);
  for (const t of attendu.textes) if (!texte.includes(normaliser(t))) manque.push(`texte « ${t} »`);
  for (const t of attendu.ajouts ?? []) if (!texte.includes(normaliser(t))) manque.push(`ajout « ${t} »`);
  for (const b of attendu.brut ?? []) if (!html.includes(b)) manque.push(`code « ${b} »`);
  if (attendu.meta) {
    const titre = normaliser(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
    const desc = normaliser(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
    if (titre !== normaliser(attendu.meta.title)) manque.push(`title (trouvé « ${titre} »)`);
    if (!desc.includes(normaliser(attendu.meta.description_contient))) manque.push('meta description');
  }
  manquants += manque.length;
  console.log(`${page} : ${manque.length ? manque.length + ' manquant(s)' : 'OK'}`);
  for (const m of manque) console.log(`  - ${m}`);
}
console.log(manquants ? `${manquants} élément(s) manquant(s)` : '0 élément manquant');
process.exit(manquants ? 1 : 0);
