# L5 : bureau + fauteuil + lampe + pot + objets poses, detoures, 2560x1440, transparent ailleurs.
# Masque de base (bureau, fauteuil, lampe, pot) commun aux 3 etats : calcule une fois sur D-MAITRE
# (meuble vide, memes coordonnees que les etats). Chaque etat y ajoute ses objets poses (piles, tasse,
# cahiers...) detoures sur sa propre image. Coordonnees en pixels du decor 2688x1512.
# Detourage : trace polygonal approche + GrabCut (OpenCV) sur la bande de +-7 px.
# Usage : python3 -I calques-bureau.py <dossier-PME> <dossier-sortie> [dossier-debug]
import sys, os
import numpy as np
import cv2
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
debug = sys.argv[3] if len(sys.argv) > 3 else None
os.makedirs(out, exist_ok=True)
if debug:
    os.makedirs(debug, exist_ok=True)

W0, H0, W1, H1 = 2688, 1512, 2560, 1440
RX0, RY0, RX1, RY1 = 880, 640, 1800, 1430   # zone de travail

# --- traces approches du mobilier (decor 2688x1512) ---
BASE = {
    'plateau': [(1004, 941), (1694, 941), (1714, 988), (1714, 1000), (1685, 1000), (1685, 1030), (1010, 1030), (1010, 1000), (977, 1000), (977, 988)],
    'pied_av_g': [(978, 1000), (1016, 1000), (1016, 1360), (978, 1360)],
    'pied_ar_g': [(1045, 1030), (1073, 1030), (1073, 1252), (1045, 1252)],
    'pied_ar_d': [(1619, 1030), (1646, 1030), (1646, 1252), (1619, 1252)],
    'pied_av_d': [(1673, 1000), (1711, 1000), (1711, 1360), (1673, 1360)],
    'dossier': [(1248, 818), (1440, 818), (1440, 945), (1248, 945)],
    'pot': [(1511, 898), (1563, 898), (1563, 980), (1511, 980)],
}
# lampe : polygone large (pas de coeur : bras fins), GrabCut decide
LAMPE = [(1468, 672), (1562, 672), (1700, 758), (1712, 800), (1690, 860), (1668, 940), (1706, 978), (1706, 994),
         (1570, 994), (1570, 955), (1606, 940), (1628, 880), (1655, 810), (1550, 777), (1468, 777)]
# marge de bande (px) : coeur = polygone erode, hors = polygone dilate
BANDE = {'plateau': 4, 'pied_av_g': 4, 'pied_ar_g': 4, 'pied_ar_d': 4, 'pied_av_d': 4,
         'dossier': 7, 'pot': 6}
# bas du fauteuil (assise, fut, etoile, roulettes) : tres sombre (lum < 40) contre mur clair et moquette (lum > 60)
BOITE_FAUTEUIL = (1185, 1025, 1505, 1308)


def poly_mask(poly, shape, grow=0):
    m = np.zeros(shape, np.uint8)
    p = np.array([(x - RX0, y - RY0) for x, y in poly], np.int32)
    cv2.fillPoly(m, [p], 255)
    if grow > 0:
        m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * grow + 1, 2 * grow + 1)))
    elif grow < 0:
        m = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (-2 * grow + 1, -2 * grow + 1)))
    return m


def grabcut(bgr, fgd, prfgd, bgd_extra=None, it=6):
    mask = np.full(fgd.shape, cv2.GC_BGD, np.uint8)
    mask[prfgd > 0] = cv2.GC_PR_FGD
    mask[fgd > 0] = cv2.GC_FGD
    if bgd_extra is not None:
        mask[(bgd_extra > 0) & (fgd == 0)] = cv2.GC_BGD
    bg = np.zeros((1, 65), np.float64)
    fg = np.zeros((1, 65), np.float64)
    cv2.grabCut(bgr, mask, None, bg, fg, it, cv2.GC_INIT_WITH_MASK)
    return ((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)).astype(np.uint8) * 255


def charger(nom):
    im = Image.open(os.path.join(src, nom + '.jpeg')).convert('RGB')
    return np.asarray(im)


def base_maitre():
    rgb = charger('D-MAITRE')
    roi = rgb[RY0:RY1, RX0:RX1]
    bgr = cv2.cvtColor(roi, cv2.COLOR_RGB2BGR)
    shape = roi.shape[:2]
    fgd = np.zeros(shape, np.uint8)
    pr = np.zeros(shape, np.uint8)
    for k, poly in BASE.items():
        b = BANDE[k]
        fgd |= poly_mask(poly, shape, -b)
        pr |= poly_mask(poly, shape, b)
    pr |= poly_mask(LAMPE, shape)
    gris = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    bx = np.zeros(shape, np.uint8)
    x0, y0, x1, y1 = BOITE_FAUTEUIL
    bx[y0 - RY0:y1 - RY0, x0 - RX0:x1 - RX0] = 255
    fgd |= ((gris < 40) & (bx > 0)).astype(np.uint8) * 255
    pr |= ((gris < 75) & (bx > 0)).astype(np.uint8) * 255
    res = grabcut(bgr, fgd, pr)
    # reflets clairs sur les bras de l'etoile : fermeture limitee a la boite du fauteuil
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))
    ferme = cv2.morphologyEx(res, cv2.MORPH_CLOSE, k)
    res = np.where(bx > 0, ferme, res).astype(np.uint8)
    # au-dessus du plateau, la lampe vient de l'ecart au mur seul (GrabCut y deborde sur le mur)
    zone = np.zeros(shape, bool)
    zone[:941 - RY0, 1440 - RX0:1730 - RX0] = True
    pot = poly_mask(BASE['pot'], shape, 6) > 0
    res = np.where(zone & ~pot, 0, res).astype(np.uint8)
    res |= lampe_par_ecart_au_mur(bgr, shape)
    return res, bgr


def lampe_par_ecart_au_mur(bgr, shape):
    # Le metal argente ressemble au mur : on modelise le mur (polynome de degre 2 par canal, ajuste
    # hors lampe) et on garde ce qui s'en ecarte.
    zx0, zy0, zx1, zy1 = 1440, 650, 1730, 941
    x0, y0, x1, y1 = zx0 - RX0, zy0 - RY0, zx1 - RX0, zy1 - RY0
    zone = bgr[y0:y1, x0:x1].astype(np.float64)
    h, w = zone.shape[:2]
    lamp_large = poly_mask(LAMPE, shape, 14)[y0:y1, x0:x1] > 0
    yy, xx = np.mgrid[0:h, 0:w]
    u, v = xx / w, yy / h
    A = np.stack([np.ones_like(u), u, v, u * u, u * v, v * v], -1)
    fit = ~lamp_large
    ecart = np.zeros((h, w))
    for c in range(3):
        coef, *_ = np.linalg.lstsq(A[fit], zone[..., c][fit], rcond=None)
        ecart = np.maximum(ecart, np.abs(zone[..., c] - A @ coef))
    # seuil haut : l'ombre portee de la lampe sur le mur reste sous 25
    brut = ((ecart > 25) & (poly_mask(LAMPE, shape, 6)[y0:y1, x0:x1] > 0)).astype(np.uint8) * 255
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
    brut = cv2.morphologyEx(brut, cv2.MORPH_CLOSE, k)
    cnt, _ = cv2.findContours(brut, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    plein = np.zeros_like(brut)
    for c in cnt:
        if cv2.contourArea(c) > 60:
            cv2.drawContours(plein, [c], -1, 255, -1)
    sortie = np.zeros(shape, np.uint8)
    sortie[y0:y1, x0:x1] = plein
    return sortie


# --- objets poses propres a chaque etat : zones (PR_FGD), coeurs sur objet (FGD), fond sur mur (BGD) ---
# rectangles (x0, y0, x1, y1) en pixels du decor 2688x1512
MUR_SUR = [(1090, 760, 1240, 836), (1440, 760, 1640, 836), (1440, 790, 1470, 850), (1200, 830, 1240, 850)]
ETATS = {
    'soir': {
        'zones': [(1008, 835, 1200, 946), (1190, 898, 1262, 946), (1255, 895, 1480, 946), (1462, 855, 1645, 946),
                  (1066, 996, 1118, 1050), (1126, 996, 1178, 1050), (1178, 996, 1228, 1050),
                  (1474, 996, 1528, 1050), (1527, 996, 1580, 1050), (1577, 996, 1634, 1050)],
        'coeurs': [(1040, 880, 1170, 925), (1205, 925, 1245, 940), (1290, 930, 1440, 945), (1495, 890, 1610, 925),
                   (1082, 1010, 1106, 1036), (1140, 1010, 1164, 1036), (1192, 1010, 1214, 1036),
                   (1488, 1010, 1512, 1036), (1542, 1010, 1566, 1036), (1592, 1010, 1618, 1036)],
        'mur': [(1200, 840, 1240, 890), (1480, 790, 1640, 850), (1640, 880, 1660, 940)],
    },
    'jour': {
        'zones': [(1015, 850, 1172, 946), (1172, 915, 1302, 946), (1312, 930, 1450, 946), (1440, 910, 1506, 946)],
        'coeurs': [(1045, 880, 1145, 925), (1195, 935, 1280, 946), (1335, 940, 1425, 946), (1460, 930, 1490, 946)],
        'mur': [(1180, 840, 1240, 905), (1305, 900, 1340, 930)],
    },
    'dore': {
        'zones': [(1165, 905, 1236, 946), (1288, 934, 1394, 946)],
        'coeurs': [(1180, 925, 1222, 946), (1305, 944, 1380, 946)],
        'mur': [(1170, 840, 1240, 900)],
    },
}


def rgba_calque(rgb, masque_roi):
    # masque de la zone de travail -> image complete ; contour erode de 1 px et adouci ;
    # couleur du bord reprise sur l'interieur (supprime le liseré de mur / moquette), puis 2560x1440.
    from scipy import ndimage as ndi
    m = np.zeros((H0, W0), np.uint8)
    m[RY0:RY1, RX0:RX1] = masque_roi
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    dur = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    coeur = cv2.erode(dur, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))) > 0
    alpha = cv2.GaussianBlur(dur, (0, 0), 0.8)
    _, idx = ndi.distance_transform_edt(~coeur, return_indices=True)
    couleur = rgb[idx[0], idx[1]]
    sortie = np.where(coeur[..., None], rgb, couleur)
    rgba = np.dstack([sortie, alpha]).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA').resize((W1, H1), Image.LANCZOS)


def rect_mask(r, shape, grow=0):
    m = np.zeros(shape, np.uint8)
    x0, y0, x1, y1 = r
    m[max(y0 - RY0 - grow, 0):y1 - RY0 + grow, max(x0 - RX0 - grow, 0):x1 - RX0 + grow] = 255
    return m


def objets_etat(etat, base):
    rgb = charger({'soir': 'D-SOIR', 'jour': 'D-JOUR', 'dore': 'D-DORE'}[etat])
    roi = rgb[RY0:RY1, RX0:RX1]
    bgr = cv2.cvtColor(roi, cv2.COLOR_RGB2BGR)
    shape = roi.shape[:2]
    cfg = ETATS[etat]
    zone = np.zeros(shape, np.uint8)
    for r in cfg['zones']:
        zone |= rect_mask(r, shape)
    fgd = cv2.erode(base, np.ones((5, 5), np.uint8))
    for r in cfg['coeurs']:
        fgd |= rect_mask(r, shape)
    pr = zone | base
    bgd = np.zeros(shape, np.uint8)
    for r in MUR_SUR + cfg['mur']:
        bgd |= rect_mask(r, shape)
    bgd[fgd > 0] = 0
    res = grabcut(bgr, fgd, pr, bgd_extra=bgd)
    res = np.where(zone > 0, res, 0).astype(np.uint8)
    return res, bgr, zone


if __name__ == '__main__':
    base, bgr0 = base_maitre()
    if debug:
        ov = bgr0.copy()
        ov[base > 0] = (0.5 * ov[base > 0] + 0.5 * np.array([255, 0, 255])).astype(np.uint8)
        cv2.imwrite(os.path.join(debug, 'ov_base.png'), ov)
        cv2.imwrite(os.path.join(debug, 'base.png'), base)
    for etat in ETATS:
        ex, bgr, zone = objets_etat(etat, base)
        masque = (base | ex)
        cible = os.path.join(out, 'L5-bureau-%s.webp' % etat)
        rgb = charger({'soir': 'D-SOIR', 'jour': 'D-JOUR', 'dore': 'D-DORE'}[etat])
        rgba_calque(rgb, masque).save(cible, 'WEBP', quality=82, method=6)
        print(cible, os.path.getsize(cible))
        if debug:
            ov = bgr.copy()
            m = (ex > 0) & (base == 0)
            ov[m] = (0.45 * ov[m] + 0.55 * np.array([0, 255, 255])).astype(np.uint8)
            cv2.imwrite(os.path.join(debug, 'ov_extras_%s.png' % etat), ov)
