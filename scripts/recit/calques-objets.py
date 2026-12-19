# Objets detoures en WebP 2560x1440 transparents, alignes sur le decor (memes coordonnees que les L1).
# Cle chroma sur vert #00B140 (O-*.jpeg) ou magenta #FF00FF (plante.jpeg) :
#  - fond estime par pixel (convolution normalisee sur les pixels de fond sur) -> tient compte du degrade ;
#  - alpha = 1 - ecart de chroma / ecart du fond ; couleur du bord = demelange C = a*F + (1-a)*B ;
#  - despill residuel (vert -> max(r,b) ; magenta -> g) sur la seule bande de contour.
# piles-hautes : mise a l'echelle, posee sur le plateau (parametres ci-dessous).
# Usage : python3 -I calques-objets.py <dossier-PME> <dossier-sortie> [dossier-debug]
import sys, os
import numpy as np
import cv2
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
debug = sys.argv[3] if len(sys.argv) > 3 else None
os.makedirs(out, exist_ok=True)
W0, H0, W1, H1 = 2688, 1512, 2560, 1440

# piles hautes : echelle sur la taille d'origine, point d'ancrage (bas de l'objet, au centre) pose a (X, Y) du decor 2688x1512
PILES_ECHELLE = 0.22   # profondeur de l'objet (pied des piles -> carnet, ~65 px a l'echelle 1) tenue dans celle du plateau (941 -> 997)
PILES_ANCRE = (1258, 996)

OBJETS = [
    ('O-PILES-MOYENNES', 'piles-moyennes', 'vert'),
    ('O-PILES-VIDES', 'piles-vides', 'vert'),
    ('O-LAMPE-ETEINTE', 'lampe-eteinte', 'vert'),
    ('O-VESTE-FAUTEUIL', 'veste-fauteuil', 'vert'),
    ('O-BADGE', 'badge', 'vert'),
    ('plante', 'L6-plante', 'magenta'),
    ('O-PILES-HAUTES', 'piles-hautes', 'vert'),
]


def ecart(rgb, mode):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    return g - np.maximum(r, b) if mode == 'vert' else np.minimum(r, b) - g


def cle(rgb8, mode):
    rgb = rgb8.astype(np.float32)
    d = ecart(rgb, mode)
    # fond sur : forte dominante, loin des objets
    med = np.median(d[d > 0.6 * np.percentile(d, 99)]) if (d > 0).any() else 100
    sur = (d > 0.85 * med).astype(np.uint8)
    sur = cv2.erode(sur, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    w = cv2.GaussianBlur(sur.astype(np.float32), (0, 0), 50)
    B = np.zeros_like(rgb)
    for c in range(3):
        B[..., c] = cv2.GaussianBlur(rgb[..., c] * sur, (0, 0), 50) / np.maximum(w, 1e-4)
    dB = ecart(B, mode)
    a = 1 - d / np.maximum(dB, 1)
    a = np.clip((a - 0.10) / 0.80, 0, 1)
    # grain du fond : on supprime les ilots de moins de 40 px
    bin_ = (a > 0.5).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(bin_, connectivity=8)
    petit = np.isin(lab, [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] < 40])
    a[petit] = 0
    # demelange de la couleur de bord
    al = np.maximum(a, 0.05)[..., None]
    F = np.clip((rgb - (1 - a)[..., None] * B) / al, 0, 255)
    bord = (a < 0.98) | (cv2.dilate((a < 0.98).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
    r, g, b = F[..., 0], F[..., 1], F[..., 2]
    if mode == 'vert':
        g2 = np.minimum(g, np.maximum(r, b))
        F[..., 1] = np.where(bord, g2, g)
    else:
        exces = np.where(bord, np.maximum(0, np.minimum(r, b) - g), 0)
        F[..., 0] = r - exces
        F[..., 2] = b - exces
    # bord : couleur reprise sur l'interieur franc le plus proche (le demelange laisse un cerne sombre
    # sur les contours flous, ex. la plante) ; au-dela de la portee, on garde le demelange despille
    from scipy import ndimage as ndi
    # coeur franc : le contour de la plante est flou (~15 px), ses premiers pixels pleins gardent ~10 % de fond
    k = 15 if mode == 'magenta' else 3
    coeur = cv2.erode((a > 0.98).astype(np.uint8), np.ones((k, k), np.uint8)) > 0
    dist, idx = ndi.distance_transform_edt(~coeur, return_indices=True)
    portee = 24 if mode == 'magenta' else 5
    proche = rgb[idx[0], idx[1]]
    # pixels transparents : meme couleur que l'interieur voisin, sinon le WebP (chroma 4:2:0) fait
    # saigner le fond vert / magenta sur les premiers pixels visibles du contour
    remplace = (~coeur) & (((dist <= portee) & (a > 0)) | (a < 0.03))
    F = np.where(remplace[..., None], proche, F)
    return F.astype(np.uint8), (a * 255).astype(np.uint8), med


def vers_2560(F, A):
    rgba = np.dstack([F, A])
    return Image.fromarray(rgba, 'RGBA').resize((W1, H1), Image.LANCZOS)


for fichier, nom, mode in OBJETS:
    rgb = np.asarray(Image.open(os.path.join(src, fichier + '.jpeg')).convert('RGB'))
    F, A, med = cle(rgb, mode)
    if nom == 'piles-hautes':
        ys, xs = np.where(A > 8)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        rec = Image.fromarray(np.dstack([F, A])[y0:y1, x0:x1], 'RGBA')
        k = PILES_ECHELLE * W1 / W0
        rec = rec.resize((max(1, round(rec.width * k)), max(1, round(rec.height * k))), Image.LANCZOS)
        toile = Image.new('RGBA', (W1, H1), (0, 0, 0, 0))
        cx = (x0 + x1) / 2
        px = round((PILES_ANCRE[0] + (cx - cx) * 0) * W1 / W0 - rec.width / 2)
        py = round(PILES_ANCRE[1] * H1 / H0 - rec.height)
        toile.paste(rec, (px, py), rec)
        res = toile
        print('piles-hautes : bbox origine', (x0, y0, x1, y1), 'taille posee', rec.size, 'position', (px, py))
    else:
        res = vers_2560(F, A)
    cible = os.path.join(out, nom + '.webp')
    res.save(cible, 'WEBP', quality=82, method=6)
    print(cible, os.path.getsize(cible), 'fond:', mode, 'ecart fond median', round(float(med)))
    if debug:
        os.makedirs(debug, exist_ok=True)
        res.save(os.path.join(debug, 'obj_%s.png' % nom))
