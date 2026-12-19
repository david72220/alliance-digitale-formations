# L0 : vitres de la grande fenetre (masque polygonal commun aux 3 etats), transparent ailleurs. 2560x1440.
# Les 6 vitres sont tracees en pixels du decor 2688x1512, rentrees de ~3 px dans les montants pour ne
# prendre aucun bord de cadre ; le bas s'arrete avant le plateau de la table ronde (qui reste dans L1).
# Usage : python3 -I calques-fenetre.py <dossier-PME> <dossier-sortie> [dossier-apercu]
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1], sys.argv[2]
apercu = sys.argv[3] if len(sys.argv) > 3 else None
os.makedirs(out, exist_ok=True)
if apercu:
    os.makedirs(apercu, exist_ok=True)

VITRES = [
    [(1983, 312), (2127, 278), (2127, 512), (1983, 512)],     # porte gauche, haut
    [(1983, 533), (2127, 533), (2127, 794), (1983, 794)],     # porte gauche, milieu
    [(1983, 811), (2127, 811), (2127, 980), (1983, 980)],     # porte gauche, bas
    [(2186, 264), (2371, 218), (2371, 454), (2186, 482)],     # porte droite, haut
    [(2186, 508), (2371, 482), (2371, 794), (2186, 794)],     # porte droite, milieu
    [(2186, 817), (2371, 817), (2371, 980), (2186, 980)],     # porte droite, bas
]
SS = 4
W0, H0, W1, H1 = 2688, 1512, 2560, 1440


def masque():
    big = Image.new('L', (W1 * SS, H1 * SS), 0)
    d = ImageDraw.Draw(big)
    k = W1 * SS / W0
    for poly in VITRES:
        d.polygon([(x * k, y * k) for x, y in poly], fill=255)
    return big.resize((W1, H1), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))


m = masque()
for nom, etat in (('D-SOIR', 'soir'), ('D-JOUR', 'jour'), ('D-DORE', 'dore')):
    im = Image.open(os.path.join(src, nom + '.jpeg')).convert('RGB').resize((W1, H1), Image.LANCZOS)
    rgba = im.convert('RGBA')
    rgba.putalpha(m)
    cible = os.path.join(out, 'L0-fenetre-%s.webp' % etat)
    rgba.save(cible, 'WEBP', quality=82, method=6)
    print(cible, os.path.getsize(cible))
    if apercu:
        ov = im.copy()
        a = np.asarray(m).astype(np.float32)[..., None] / 255
        arr = np.asarray(ov).astype(np.float32)
        arr = arr * (1 - 0.45 * a) + np.array([255, 0, 255], np.float32) * 0.45 * a
        Image.fromarray(arr.astype(np.uint8)).crop((1800, 160, 2400, 1010)).save(os.path.join(apercu, 'ov_fenetre_%s.png' % etat))
