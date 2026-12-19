"""Clip Flow -> séquence WebP détourée pour le récit.

usage : python3 clip-sequence.py <clip.mp4> <dossier de sortie> <travail> [pas=2] [x y du point sur le personnage, en px]
Sortie : img-001.webp… recadrées sur l'enveloppe du personnage, et cadre.json
(x centre, bas, hauteur en % de l'image) à recopier dans le manifeste.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUTIL = Path.home() / "Downloads/alliance-dirigeante/outils/outil"
FENETRE = 2  # lissage temporel du masque : ±2 images
MARGE = 12


def main():
    clip, sortie, travail = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    pas = int(sys.argv[4]) if len(sys.argv) > 4 else 2
    src, det = travail / "src", travail / "det"
    for d in (src, det, sortie):
        d.mkdir(parents=True, exist_ok=True)

    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(clip), "-an",
                    "-vf", f"select='not(mod(n\\,{pas}))'", "-vsync", "0", str(src / "%04d.png")], check=True)
    images = sorted(src.glob("*.png"))
    # Masque « sujet » (instance au point donné) : stable sur un corps entier, il emporte le mobilier
    # que le calque du bureau (L5) recouvre ensuite. Image ratée : masque de l'image précédente.
    px, py = (sys.argv[5], sys.argv[6]) if len(sys.argv) > 6 else ("640", "380")
    for k, im in enumerate(images):
        cible = det / im.name
        if not cible.exists():
            r = subprocess.run([str(OUTIL), "masque", str(im), px, py, str(cible)], capture_output=True)
            if r.returncode != 0 and k > 0:
                precedent = Image.open(det / images[k - 1].name).convert("RGBA")
                courant = Image.open(im).convert("RGBA")
                courant.putalpha(precedent.getchannel("A"))
                courant.save(cible)

    rgb = [np.asarray(Image.open(i).convert("RGB")) for i in images]
    alpha = np.stack([np.asarray(Image.open(det / i.name).convert("RGBA"))[..., 3].astype(np.float32) for i in images])

    lisse = np.empty_like(alpha)
    for k in range(len(alpha)):
        a, b = max(0, k - FENETRE), min(len(alpha), k + FENETRE + 1)
        lisse[k] = np.median(alpha[a:b], axis=0)

    union = (lisse > 8).any(axis=0)
    ys, xs = np.nonzero(union)
    h, w = union.shape
    y0, y1 = max(0, int(ys.min()) - MARGE), min(h, int(ys.max()) + MARGE)
    x0, x1 = max(0, int(xs.min()) - MARGE), min(w, int(xs.max()) + MARGE)

    for k, (c, a) in enumerate(zip(rgb, lisse)):
        masque = Image.fromarray(a.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
        img = Image.fromarray(c).convert("RGBA")
        img.putalpha(masque)
        img.crop((x0, y0, x1, y1)).save(sortie / f"img-{k + 1:03d}.webp", "WEBP", quality=82, method=6)

    cadre = {"images": len(images), "x": round((x0 + x1) / 2 / w * 100, 2),
             "bas": round((h - y1) / h * 100, 2), "hauteur": round((y1 - y0) / h * 100, 2),
             "largeur_px": x1 - x0, "hauteur_px": y1 - y0}
    (travail / "cadre.json").write_text(json.dumps(cadre, indent=2))
    print(json.dumps(cadre))


if __name__ == "__main__":
    main()
