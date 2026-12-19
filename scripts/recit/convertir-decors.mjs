// Décors provisoires : JPEG source -> WebP 2560 px de large (originaux intouchés).
// Usage : node scripts/recit/convertir-decors.mjs <dossier-source>
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const source = process.argv[2];
if (!source) {
  console.error('Usage : node scripts/recit/convertir-decors.mjs <dossier-source>');
  process.exit(1);
}

const sortie = resolve('public/recit/pme/provisoire');
await mkdir(sortie, { recursive: true });

for (const nom of ['D-SOIR', 'D-JOUR', 'D-DORE']) {
  const cible = join(sortie, `${nom.toLowerCase()}.webp`);
  const info = await sharp(join(source, `${nom}.jpeg`))
    .resize({ width: 2560, withoutEnlargement: false })
    .webp({ quality: 78 })
    .toFile(cible);
  console.log(nom, '->', cible, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} Ko`);
  await sharp(join(source, `${nom}.jpeg`))
    .resize({ width: 1280 })
    .webp({ quality: 74 })
    .toFile(join(sortie, `${nom.toLowerCase()}-1280.webp`));
}
