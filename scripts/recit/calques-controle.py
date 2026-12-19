# Controle des calques : recomposition L1+L0+L5 par etat contre l'original (ecart mesure),
# liseres vert / magenta sur les bords des objets (mesure), planche controle-calques.png.
# Usage : python3 -I calques-controle.py <dossier-PME> <dossier-calques> <planche.png>
import sys, os
import numpy as np
import cv2
from PIL import Image, ImageDraw

src, cal, planche = sys.argv[1:4]
W1, H1 = 2560, 1440
ETATS = [('soir', 'D-SOIR'), ('jour', 'D-JOUR'), ('dore', 'D-DORE')]


def ouvrir(nom):
    return Image.open(os.path.join(cal, nom + '.webp')).convert('RGBA')


def recompose(etat, extra=()):
    im = ouvrir('L1-fond-' + etat)
    for n in ('L0-fenetre-' + etat, 'L5-bureau-' + etat) + tuple(extra):
        im = Image.alpha_composite(im, ouvrir(n))
    return im.convert('RGB')


def damier(w, h, a=(200, 200, 200), b=(150, 150, 150), t=16):
    g = np.indices((h, w)).sum(0)
    c = ((np.indices((h, w))[0] // t + np.indices((h, w))[1] // t) % 2)[..., None]
    arr = np.where(c == 0, np.array(a), np.array(b)).astype(np.uint8)
    return Image.fromarray(arr, 'RGB')


def etiquette(im, txt):
    ImageDraw.Draw(im).rectangle([0, 0, 8 + 7 * len(txt), 16], fill=(0, 0, 0))
    ImageDraw.Draw(im).text((4, 2), txt, fill=(255, 255, 0))
    return im


print('--- recomposition L1+L0+L5 contre original redimensionne 2560x1440 ---')
tuiles = []
for etat, nom in ETATS:
    ref = np.asarray(Image.open(os.path.join(src, nom + '.jpeg')).convert('RGB').resize((W1, H1), Image.LANCZOS)).astype(np.int16)
    seul = np.asarray(ouvrir('L1-fond-' + etat).convert('RGB')).astype(np.int16)
    rec_im = recompose(etat)
    rec = np.asarray(rec_im).astype(np.int16)
    d1 = np.abs(seul - ref).mean(axis=2)
    d = np.abs(rec - ref).mean(axis=2)
    print('%s : L1 seul moyenne %.2f (max %.0f) ; recomposition moyenne %.2f, p99 %.1f, max %.0f / 255 ; pixels > 40 : %d (L1 seul : %d)' % (
        etat, d1.mean(), d1.max(), d.mean(), np.percentile(d, 99), d.max(), int((d > 40).sum()), int((d1 > 40).sum())))
    tuiles.append(etiquette(rec_im.resize((800, 450), Image.LANCZOS), 'recomposition ' + etat))

# fonds de controle : L5 et L0 sur magenta (un liseré de mur ou de moquette se voit)
rangee_b = []
for etat, _ in ETATS:
    fond = Image.new('RGBA', (W1, H1), (255, 0, 255, 255))
    fond = Image.alpha_composite(fond, ouvrir('L0-fenetre-' + etat))
    fond = Image.alpha_composite(fond, ouvrir('L5-bureau-' + etat))
    rangee_b.append(etiquette(fond.convert('RGB').crop((840, 600, 2400, 1420)).resize((800, 421), Image.LANCZOS), 'L0+L5 sur magenta ' + etat))

print('--- lisere vert / magenta sur le contour des objets ---')
OBJ = [('piles-moyennes', 'vert'), ('piles-vides', 'vert'), ('lampe-eteinte', 'vert'), ('veste-fauteuil', 'vert'),
       ('badge', 'vert'), ('L6-plante', 'magenta'), ('piles-hautes', 'vert')]
vign = []
for nom, mode in OBJ:
    im = ouvrir(nom)
    arr = np.asarray(im).astype(np.float32)
    a = arr[..., 3] / 255
    rgb = arr[..., :3]
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    exc = g - np.maximum(r, b) if mode == 'vert' else np.minimum(r, b) - g
    pres = (a > 0.02)
    bord = pres & (cv2.dilate((a < 0.98).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
    n = int(bord.sum())
    mauvais = int((bord & (exc > 20)).sum())
    mx = float(exc[bord].max()) if n else 0
    print('%-15s bord %6d px ; exces %s > 20 : %5d (%.2f %%) ; max %.0f ; alpha pleine image : couverture %.2f %%' % (
        nom, n, mode, mauvais, 100 * mauvais / max(n, 1), mx, 100 * pres.mean()))
    ys, xs = np.where(pres)
    box = (max(xs.min() - 10, 0), max(ys.min() - 10, 0), min(xs.max() + 10, W1), min(ys.max() + 10, H1))
    c = im.crop(box)
    s = 330 / c.height if c.height > c.width else 330 / c.width
    c = c.resize((max(1, int(c.width * s)), max(1, int(c.height * s))), Image.LANCZOS)
    fd = damier(c.width, c.height)
    fd = Image.alpha_composite(fd.convert('RGBA'), c).convert('RGB')
    vign.append(etiquette(fd, nom))

# piles hautes posees sur le decor (jour : plateau presque vide)
pl = recompose('dore', extra=('piles-hautes',)).crop((900, 560, 1760, 1100)).resize((860, 540), Image.LANCZOS)
etiquette(pl, 'piles-hautes posees (dore)')

W = 2400
planche_im = Image.new('RGB', (W, 450 + 421 + 340 + 560), (40, 40, 40))
for i, t in enumerate(tuiles):
    planche_im.paste(t, (i * 800, 0))
for i, t in enumerate(rangee_b):
    planche_im.paste(t, (i * 800, 450))
x = 0
y = 450 + 421
for v in vign:
    if x + v.width > W:
        x = 0
        y += 340
    planche_im.paste(v, (x, y))
    x += v.width + 6
planche_im.paste(pl, (0, 450 + 421 + 340 + 10))
planche_im.save(planche)
print('planche :', planche)
