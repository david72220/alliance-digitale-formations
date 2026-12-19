// Séquence provisoire : découpe la planche de marche existante (grille) en images WebP transparentes.
// Usage : node scripts/recit/decouper-planche.mjs <planche.webp> <dossier-sortie> <colonnes> <images> <largeur-case> <hauteur-case>
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const [planche, dossier, colonnes, images, largeur, hauteur] = process.argv.slice(2);
if (!hauteur) {
  console.error('Usage : node scripts/recit/decouper-planche.mjs <planche> <sortie> <colonnes> <images> <largeur> <hauteur>');
  process.exit(1);
}
const [c, n, w, h] = [colonnes, images, largeur, hauteur].map(Number);
const sortie = resolve(dossier);
await mkdir(sortie, { recursive: true });

for (let i = 0; i < n; i++) {
  const nom = `img-${String(i + 1).padStart(3, '0')}.webp`;
  await sharp(planche)
    .extract({ left: (i % c) * w, top: Math.floor(i / c) * h, width: w, height: h })
    .webp({ quality: 80, alphaQuality: 90 })
    .toFile(join(sortie, nom));
}
console.log(n, 'images ->', sortie);
