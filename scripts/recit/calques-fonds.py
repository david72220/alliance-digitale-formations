# L1 : image d'etat entiere, 2560x1440, opaque.
# Usage : python3 -I calques-fonds.py <dossier-PME> <dossier-sortie>
import sys, os
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
for nom, etat in (('D-SOIR', 'soir'), ('D-JOUR', 'jour'), ('D-DORE', 'dore')):
    im = Image.open(os.path.join(src, nom + '.jpeg')).convert('RGB')
    im = im.resize((2560, 1440), Image.LANCZOS)
    cible = os.path.join(out, 'L1-fond-%s.webp' % etat)
    im.save(cible, 'WEBP', quality=82, method=6)
    print(cible, os.path.getsize(cible))
