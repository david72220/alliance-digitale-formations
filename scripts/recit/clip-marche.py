"""Clip Flow d'une marche dans une pièce vide -> séquence WebP détourée pour le récit.

usage : python3 clip-marche.py <clip.mp4> <dossier de sortie> <travail> [pas=2] [secondes de fin vides=1.5]
La caméra est fixe et la fin du clip est vide : la médiane des dernières images sert de fond,
le personnage est ce qui s'en écarte. Les images vides de la fin sont retirées.
Sortie : img-001.webp… recadrées sur l'enveloppe du trajet, et cadre.json (x centre, bas, hauteur en %).
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

OUTIL = Path.home() / "Downloads/alliance-dirigeante/outils/outil"
SEUIL = 22      # écart au fond, sur 255, après léger flou
MIN_PIXELS = 400  # en dessous : image considérée vide
MARGE = 12


def masque(image, fond):
    ecart = np.abs(image.astype(np.int16) - fond.astype(np.int16)).max(axis=2).astype(np.uint8)
    ecart = np.asarray(Image.fromarray(ecart).filter(ImageFilter.GaussianBlur(1.5)))
    m = ecart > SEUIL
    m = ndimage.binary_opening(m, iterations=2)
    m = ndimage.binary_closing(m, iterations=4)
    etiquettes, n = ndimage.label(m)
    if n == 0:
        return np.zeros(m.shape, bool)
    tailles = ndimage.sum(m, etiquettes, range(1, n + 1))
    garde = np.isin(etiquettes, 1 + np.nonzero(tailles >= max(tailles.max() * 0.08, 60))[0])
    return ndimage.binary_fill_holes(garde)


def main():
    clip, sortie, travail = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    pas = int(sys.argv[4]) if len(sys.argv) > 4 else 2
    fin_vide = float(sys.argv[5]) if len(sys.argv) > 5 else 1.5
    src = travail / "src"
    for d in (src, sortie):
        d.mkdir(parents=True, exist_ok=True)

    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(clip), "-an",
                    "-vf", f"select='not(mod(n\\,{pas}))'", "-vsync", "0", str(src / "%04d.png")], check=True)
    images = sorted(src.glob("*.png"))
    rgb = [np.asarray(Image.open(i).convert("RGB")) for i in images]
    n_fond = max(3, int(fin_vide * 24 / pas))
    fond = np.median(np.stack(rgb[-n_fond:]), axis=0).astype(np.uint8)

    # Segmentation de personne (Vision) : jambes nettes et sans ombre, mais pile de papiers translucide.
    # La différence au fond comble ces manques, limitée aux abords de la silhouette Vision (l'ombre au sol reste dehors).
    pers = travail / "pers"
    pers.mkdir(exist_ok=True)
    vision = []
    for im, c in zip(images, rgb):
        cible = pers / im.name
        if not cible.exists():
            subprocess.run([str(OUTIL), "personne", str(im), str(cible)], capture_output=True)
        vision.append(np.asarray(Image.open(cible).convert("RGBA"))[..., 3] > 64 if cible.exists() else np.zeros(c.shape[:2], bool))
    # Vision décroche quand le personnage pivote de profil : on prend alors la différence au fond seule,
    # bornée par la silhouette des images voisines
    masques = []
    for k, c in enumerate(rgb):
        v, diff = vision[k], masque(c, fond)
        voisins = np.any(vision[max(0, k - 6): k + 7], axis=0)
        d = diff & ndimage.binary_dilation(voisins, iterations=10)
        m = d if v.sum() < 0.7 * d.sum() else v | (diff & ndimage.binary_dilation(v, iterations=6))
        etiquettes, n = ndimage.label(m)
        if n > 1:
            tailles = ndimage.sum(m, etiquettes, range(1, n + 1))
            m = np.isin(etiquettes, 1 + np.nonzero(tailles >= tailles.max() * 0.05)[0])
        masques.append(ndimage.binary_fill_holes(m))
    presents = [k for k, m in enumerate(masques) if m.sum() >= MIN_PIXELS]
    dernier = presents[-1] + 1 if presents else 0
    rgb, masques = rgb[: dernier + 1], masques[: dernier + 1]

    union = np.any(masques, axis=0)
    ys, xs = np.nonzero(union)
    h, w = union.shape
    y0, y1 = max(0, int(ys.min()) - MARGE), min(h, int(ys.max()) + MARGE)
    x0, x1 = max(0, int(xs.min()) - MARGE), min(w, int(xs.max()) + MARGE)

    for k, (c, m) in enumerate(zip(rgb, masques)):
        alpha = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))
        img = Image.fromarray(c).convert("RGBA")
        img.putalpha(alpha)
        img.crop((x0, y0, x1, y1)).save(sortie / f"img-{k + 1:03d}.webp", "WEBP", quality=82, method=6)

    cadre = {"images": len(rgb), "x": round((x0 + x1) / 2 / w * 100, 2),
             "bas": round((h - y1) / h * 100, 2), "hauteur": round((y1 - y0) / h * 100, 2),
             "largeur_px": x1 - x0, "hauteur_px": y1 - y0}
    (travail / "cadre.json").write_text(json.dumps(cadre, indent=2))
    print(json.dumps(cadre))


if __name__ == "__main__":
    main()
