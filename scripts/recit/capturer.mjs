// Captures de l'accueil (récit) : node scripts/recit/capturer.mjs  (après npm run build)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import puppeteer from 'puppeteer';

const dist = resolve('dist');
const sortie = resolve('scripts/recit/captures');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.avif': 'image/avif' };

const serveur = createServer(async (req, res) => {
  let chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (chemin.endsWith('/')) chemin += 'index.html';
  const fichier = join(dist, chemin);
  if (!fichier.startsWith(dist)) { res.writeHead(403).end(); return; }
  try {
    const data = await readFile(fichier);
    res.writeHead(200, { 'content-type': types[extname(fichier)] ?? 'application/octet-stream' }).end(data);
  } catch {
    res.writeHead(404).end('non trouvé');
  }
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${serveur.address().port}/`;

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const navigateur = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
try {
  const bureau = await navigateur.newPage();
  await bureau.setViewport({ width: 1440, height: 900 });
  await bureau.goto(base, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 4000));
  for (const t of [0.3, 1.8, 3.2, 5.9, 7.7]) {
    await bureau.evaluate((t) => {
      const piste = document.querySelector('.recit-piste');
      window.scrollTo(0, piste.getBoundingClientRect().top + window.scrollY + t * window.innerHeight);
    }, t);
    await new Promise((r) => setTimeout(r, 1500));
    await bureau.screenshot({ path: join(sortie, `accueil-1440-t${t}.png`) });
  }
  const etat = await bureau.evaluate(() => ({ actif: document.querySelector('[data-recit]').classList.contains('actif'), canvas: document.querySelectorAll('.recit-sequence').length, erreursImg: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).length }));
  console.log('bureau', JSON.stringify(etat));

  const mobile = await navigateur.newPage();
  await mobile.setViewport({ width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 });
  await mobile.goto(base, { waitUntil: 'networkidle0' });
  const bloc = await mobile.$('[data-recit]');
  await bloc.scrollIntoView();
  await new Promise((r) => setTimeout(r, 1500));
  await bloc.screenshot({ path: join(sortie, 'accueil-390-recit.png') });
  console.log('mobile actif', await mobile.evaluate(() => document.querySelector('[data-recit]').classList.contains('actif')));
} finally {
  await navigateur.close();
  serveur.close();
}
