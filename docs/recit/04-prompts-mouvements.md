# Récit au scroll, version PME : prompts des mouvements (brouillon v1)

Brouillon pour ce soir (Gemini : images de départ ; Google Flow / Veo : vidéos). Rien n'est généré ni publié. Marque : Alliance Digitale seulement. Les décors et accessoires (D-MAITRE, D-SOIR, D-JOUR, D-DORE, O-PILES-*, O-VESTE-FAUTEUIL, C-FICHE.jpeg) sont définis dans `03-prompts-decors.md` : ici on ne les redéfinit pas. Trajets repris de `02-storyboard.md` (sections 4 à 7), positions en % de la largeur de l'image.

## Méthode (à lire avant de lancer)

1. Chaque clip est généré DANS le décor d'état (D-SOIR, D-JOUR ou D-DORE) : image de départ = décor d'état + Julien (ou la consultante) incrusté à la bonne place, ou mode Frames to Video avec une image de début et une de fin.
2. Caméra strictement verrouillée dans chaque prompt : « locked-off tripod shot, no camera movement, no zoom, no pan ». Sans cela Veo bouge et le clip ne se cale plus sur le décor.
3. Ensuite on détoure le personnage image par image avec l'outil Vision : `~/Downloads/alliance-dirigeante/outils/outil`, commande `outil personne`. Lumière et ombres restent justes, car le personnage a été filmé dans la bonne lumière.
4. Secours si le détourage échoue : la même action sur fond vert uni #00B140 (remplacer la pièce par « seamless flat chroma green #00B140 background » et garder uniquement le bureau en avant-plan si besoin).
5. Astuce : prendre la dernière image d'un clip comme image de départ du suivant, pour garder le même visage et la même pose. Lancer 3 à 4 variantes par clip et garder la meilleure.
6. Règles : 16:9, 8 s maximum, sans son ni musique, aucun chiffre ni texte lisible, aucun logo généré (le logo réel est incrusté au montage), aucune mention de sujet exclu.

**Un seul dossier pour tout** : `/Users/davidollivier/Documents/Antigravity/Alliance-Digitale/Site Alliance-digitale/Site new/Images-videos entrées/PME/`. Les pièces jointes y sont déjà (D-SOIR.jpeg, D-JOUR.jpeg, D-DORE.jpeg, FICHE.png = Julien, C-FICHE.jpeg = consultante, POSE-sacoche.png, O-VESTE-FAUTEUIL.jpeg). Les images de départ (`I-….png`) et les clips (`….mp4`) sont à générer, puis à enregistrer dans ce même dossier sous le nom indiqué.

---

## Clip 1 : S1-dans (6 s, décor D-SOIR)

Julien assis au centre du bureau (50 %), tête dans la main, feuillette un dossier, soupire ; puis se lève, pile de papiers sous le bras, debout au même endroit (50 %).

**1. Image de départ, à générer dans Gemini puis à enregistrer sous `I-S1-dans.png`** (pièces jointes : D-SOIR.jpeg, FICHE.png). Image de fin conseillée : `I-S1-dans-fin.png` (Julien debout avec la pile).

```
Edit the first image (empty office at night, keep it pixel-identical: same camera, same framing, same lamp, same lighting, same piles of papers). Add one man seated on the black office chair behind the desk, at the centre of the desk (50% of the image width), life-size and in scale with the desk and chair. He is the man from the second image (character sheet), keep his face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist. Pose: elbow on the desk, head resting in his left hand, tired look, an open folder of blank papers in front of him. The desk hides his legs. Warm lamp light on his face, cool blue night through the window. No text, no numbers, no logo anywhere. Keep the open-plan office behind the glass dark and blurred. 16:9.
```

**2. Prompt vidéo** : `S1-dans.mp4`

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A cluttered office at night, 16:9, in the style of the start frame. Same room throughout: glass partition on the left with a dark, blurred open-plan office behind, a light-wood desk covered in piles of papers and sticky notes, a silver desk lamp lit and warm, a black office chair, a tall French window on the right showing a blue night sky. A 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist, sits in the chair at the centre of the desk (50% of the image width). 0-3 s: head resting in his hand, slowly leafing through a folder with the other hand, then a long tired sigh, shoulders dropping. 3-6 s: he slowly stands up, picks up a stack of papers from the desk, tucks it under his right arm, and ends standing in the same spot at the centre of the desk (50% of the width), looking toward the right, calm and tired. Slow, natural, small movements, his face stays the same, glasses and watch always visible. No readable text, no numbers, no logo. No sound, no music, no dialogue.
```

**Rejet** : il se lève avec un saut ou une coupe ; il finit à plus de 3 % du centre (50 %) ; la pile change de taille ou disparaît ; les mains se déforment sur le dossier ; les piles du décor bougent ; le collègue reflété réapparaît dans la vitre.
Fichier : `S1-dans.mp4`.

---

## Clip 2 : T1-2 (6 s : sortie, 1 s vide, retour)

Julien, pile sous le bras, sort à droite (0 à 2,5 s) ; 1 s sans personne ; il revient par la gauche et pose la pile sur le bureau (3,5 à 6 s). Le décor passe de la nuit au matin au montage.

**Version en un seul clip** : générer dans D-SOIR (le seul décor de départ). Risque : Veo remplit parfois les 1 s vides ou fait changer la lumière.

**Image de départ, à générer dans Gemini puis à enregistrer sous `I-T1-2.png`** (pièces jointes : D-SOIR.jpeg, FICHE.png ; ou la dernière image de S1-dans).

```
Edit the first image (empty office at night, keep it pixel-identical). Add the man from the second image (character sheet, keep face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist) standing behind the desk at the centre of the desk (50% of the image width), a stack of blank papers tucked under his right arm, looking to the right. Life-size, in scale. The desk hides his legs. No text, no numbers, no logo. 16:9.
```

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A cluttered office at night, 16:9: glass partition on the left with a dark blurred open-plan office, light-wood desk with papers, lit silver desk lamp, black office chair, tall French window on the right with a blue night sky. A 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist, stands behind the desk at the centre of the desk (50% of the image width) with a stack of papers under his arm. 0-2.5 s: he walks calmly to the right, behind the desk, and leaves the frame on the right edge. 2.5-3.5 s: the room is completely empty, nobody in the frame, nothing moves. 3.5-6 s: he walks back in from the LEFT edge (from the glass door at 17% of the width), crosses to the desk, places the stack of papers on the desk at about 58% of the width and stops, standing at 62%, relaxed. Slow, natural walk, steady pace, feet do not slide, his face stays the same, glasses and watch visible. No readable text, no numbers, no logo. No sound, no music.
```

**Si Veo tient mal : découper en 2 clips (recommandé)**

**T1-2a (8 s, sortie à droite, décor D-SOIR) : le clip qui suit S1-dans.** Image de départ : `I-T1-2.png`, déjà dans le dossier PME (dernière image exacte de S1-dans : la raccord est parfait, rien à générer dans Gemini). Dans Flow : « Image vers vidéo », cette image en première image, pas d'image de fin.

```
Locked-off tripod shot, no camera movement, no zoom, no pan. Continue exactly from the start frame: the same night office, same lighting, same objects in the same places. The man standing behind the desk at the centre of the frame, holding a stack of papers against his chest with his right hand, turns calmly toward the right. 0-1 s: he turns his body to the right. 1-6 s: he walks slowly and naturally around the right end of the desk, then diagonally toward the camera and to the right, staying in the open floor area in the foreground. He passes clearly in front of the small round table, between the round table and the camera, with at least one step of empty floor between his body and the table; the round table is a solid object that stays behind him the whole time, his legs and body never overlap it or pass through it. He fully exits the frame at the lower right edge by 6 s, still holding the papers. He never walks toward the window. 6-8 s: the room is completely empty, nobody in the frame, nothing moves. Steady pace, feet do not slide, his face, glasses, sweater and watch stay identical. The desk, lamp, chair and papers on the desk do not move. No readable text, no numbers, no logo. No sound, no music.
```
Rejet en plus : il ne sort pas complètement avant 6,5 s ; il traverse ou frôle la table ronde (1er essai rejeté pour cela : il passait entre la fenêtre et la table) ; la pile disparaît avant la sortie ; la chaise ou les papiers du bureau bougent ; la lumière change. Fichier : `T1-2a.mp4`.

**T1-2b (3 s, retour par la gauche, décor D-JOUR, car c'est le matin).** Image de départ, à générer dans Gemini puis à enregistrer sous `I-T1-2b.png` (pièces jointes : D-JOUR.jpeg, FICHE.png), Julien à peine entré par la porte vitrée.

```
Edit the first image (empty bright office in daylight, keep it pixel-identical). Add the man from the second image (keep face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist) just stepping through the glass door at 17% of the width, a stack of blank papers under his right arm. Life-size, in scale. No text, no numbers, no logo. 16:9.
```

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A bright office in morning daylight, 16:9: glass partition on the left with a blurred open-plan office behind, light-wood desk with a few boxes, silver desk lamp, black office chair, tall French window on the right. The 42-year-old Frenchman (short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist) walks in from the left edge at 17% of the width with a stack of papers under his arm, crosses behind the desk, places the stack on the desk at about 58% of the width, and stops at 62%, relaxed, glancing toward the door. Slow natural walk, feet do not slide, face constant. No readable text, no numbers, no logo. No sound, no music.
```
Rejet en plus : la pile posée n'est pas sur le bureau ; il s'arrête à plus de 3 % de 62 %. Fichier : `T1-2b.mp4`.

**Rejet (T1-2 entier)** : la seconde vide contient quelqu'un ; la lumière change pendant le clip ; il revient par la droite ou le haut. Fichier : `T1-2.mp4` (ou `T1-2a.mp4` + `T1-2b.mp4`). Dépôt : le dossier PME unique.

---

## Clip 3 : S2-dans-1 (8 s, décor D-JOUR)

La consultante entre par la porte vitrée (x 17 %), marche jusqu'à 40 % (étagère). Julien, debout à 70 %, lui tend des dossiers ; ils rangent ensemble. Badge blanc vierge visible.

**1. Image de départ, à générer dans Gemini puis à enregistrer sous `I-S2-dans-1.png`** (pièces jointes : D-JOUR.jpeg, FICHE.png, C-FICHE.jpeg).

```
Edit the first image (empty bright office in daylight, keep it pixel-identical: camera, light, furniture, blurred colleagues behind the glass). Add two people, both life-size and in scale. (1) The man from the second image (character sheet, keep face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist) standing behind the desk at 70% of the width, holding out a few closed blank folders with both hands. (2) The woman from the third image (character sheet, keep face and clothes exactly: about 35, shoulder-length chestnut hair tied back, midnight-blue blazer over white blouse, charcoal trousers, flat shoes, blue (#3B97D3) lanyard with a plain blank white badge card, small notebook in hand) just stepping through the glass door at 17% of the width. The badge card is plain blank white, no text, no logo. No text, no numbers anywhere. 16:9.
```

**2. Prompt vidéo** : `S2-dans-1.mp4`

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A bright office in daylight, 16:9: glass partition on the left with a blurred open-plan office behind it (about fifteen colleagues, out of focus, no readable faces), light-wood desk, silver desk lamp, wooden shelf with archive boxes, black office chair, tall French window on the right. A 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist, stands at 70% of the image width. 0-3.5 s: a woman about 35, shoulder-length chestnut hair tied back, midnight-blue blazer over white blouse, charcoal trousers, flat shoes, blue (#3B97D3) lanyard with a plain blank white badge card, small notebook in hand, enters through the glass door at 17% of the width and walks calmly to 40% of the width, next to the shelf. 3.5-8 s: the man hands her closed folders, she takes them, they put folders and archive boxes on the shelf together, a short friendly nod between them. The woman stays near 40%, the man near 70%. Slow, natural gestures, both faces stay constant, his glasses and watch stay visible, the white badge stays blank and visible. No readable text, no numbers, no logo. No sound, no music, no dialogue.
```

**Rejet** : badge avec texte ou logo ; cordon d'une autre couleur ; elle ne s'arrête pas à 40 % (± 3 %) ; Julien quitte 70 % ; les dossiers traversent les mains ; les collègues derrière la vitre deviennent nets ; les deux visages se ressemblent ou changent. **Secours** : si Veo mélange les deux personnes, générer deux prises (entrée de la consultante seule ; Julien seul qui tend les dossiers) et les assembler après détourage.
Fichier : `S2-dans-1.mp4`.

---

## Clip 4 : S2-dans-2 (6 s, décor D-JOUR)

Le téléphone sonne, Julien décroche en souriant à 70 % ; la consultante à 38 % lui fait signe et sort par la gauche ; il raccroche et regarde son bureau vide. Choix : le téléphone est un smartphone noir sorti de sa poche (aucun accessoire à ajouter au décor).

**1. Image de départ, à générer dans Gemini puis à enregistrer sous `I-S2-dans-2.png`** (pièces jointes : D-JOUR.jpeg, FICHE.png, C-FICHE.jpeg).

```
Edit the first image (empty bright office in daylight, keep it pixel-identical). Add two people, life-size and in scale. The man from the second image (keep face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist) standing behind the desk at 70% of the width, hand reaching into his trouser pocket, a calm look. The woman from the third image (keep face and clothes exactly: about 35, shoulder-length chestnut hair tied back, midnight-blue blazer over white blouse, charcoal trousers, flat shoes, blue (#3B97D3) lanyard with a plain blank white badge card, small notebook in hand) standing at 38% of the width, a few blank folders in her arms. Badge plain blank white, no text. No text, no numbers, no logo. 16:9.
```

**2. Prompt vidéo** : `S2-dans-2.mp4`

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A bright office in daylight, 16:9: glass partition on the left with a blurred open-plan office behind, light-wood desk, silver desk lamp, shelf with archive boxes, black office chair, tall French window on the right. A 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist, stands at 70% of the image width. A woman about 35, shoulder-length chestnut hair tied back, midnight-blue blazer over white blouse, charcoal trousers, flat shoes, blue (#3B97D3) lanyard with a plain blank white badge card, small notebook in hand, stands at 38%. 0-1.5 s: he takes a plain black smartphone (blank dark screen, no brand, no text) from his trouser pocket. 1.5-3 s: he answers and lifts it to his ear with a warm, genuine smile. The woman gives him a small friendly wave. 3-4.5 s: she walks to the left and exits through the glass door at 17% of the width, then leaves the frame on the left. 4.5-6 s: he lowers the phone, ends the call, and looks down at his now empty desk, calm and relieved, still at 70%. Slow, natural movements, faces constant, his glasses and watch visible, the badge stays blank. No readable text, no numbers, no logo. No sound, no music.
```

**Rejet** : le téléphone affiche du texte, une marque ou un chiffre ; elle ne sort pas du cadre ; elle traverse le bureau ; il sourit trop fort (grimace) ou perd ses lunettes en portant le téléphone à l'oreille ; il quitte 70 % ; il regarde la caméra à la fin au lieu du bureau.
Fichier : `S2-dans-2.mp4`.

---

## Clip 5 : T2-3 (5 s, décor D-DORE)

Julien sort à droite (0 à 2 s), rentre par la gauche (3 à 5 s) et s'arrête au bureau. On génère tout dans D-DORE : le décor glisse et change de lumière au montage pendant la seconde vide.

**1. Image de départ, à générer dans Gemini puis à enregistrer sous `I-T2-3.png`** (pièces jointes : D-DORE.jpeg, FICHE.png).

```
Edit the first image (empty office in warm golden late-afternoon light, keep it pixel-identical). Add the man from the second image (keep face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist) standing behind the desk at 70% of the width, relaxed, looking down at the desk. Life-size, in scale. Golden light on his face. No text, no numbers, no logo. 16:9.
```

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A tidy office in warm golden late-afternoon light, 16:9: glass partition on the left with a blurred open-plan office behind, a clear light-wood desk, silver desk lamp, shelf with a few neat boxes, black office chair, tall French window on the right with low golden sun. A 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist, stands at 70% of the image width. 0-2 s: he walks calmly to the right behind the desk and leaves the frame on the right edge. 2-3 s: the room is empty, nobody in the frame. 3-5 s: he walks back in from the LEFT edge, crosses behind the desk and stops at 68% of the width, standing at the desk, relaxed, a light satisfied expression. Slow, natural walk, feet do not slide, face constant, glasses and watch visible. No readable text, no numbers, no logo. No sound, no music.
```

**Rejet** : seconde vide non vide ; il s'arrête à plus de 3 % de 68 % (c'est le point de départ de S3-dans) ; la lumière dorée vire au blanc ou à la nuit ; la lampe change d'état.
Fichier : `T2-3.mp4`.

---

## Clip 6 : S3-dans (8 s, décor D-DORE)

Julien debout à 68 % prend la veste (O-VESTE-FAUTEUIL), éteint la lampe à x 42 %, enfile la veste, sacoche cuir comme `POSE-sacoche.png`, marche derrière le bureau vers la gauche, sort par la porte vitrée (x 17 %). Dernière seconde : pièce vide, lumière dorée. La sacoche est déjà en bandoulière au départ.

**1. Image de départ, à générer dans Gemini puis à enregistrer sous `I-S3-dans.png`** (pièces jointes : D-DORE.jpeg avec la veste sur le fauteuil / O-VESTE-FAUTEUIL, FICHE.png, POSE-sacoche.png). Image de fin conseillée : D-DORE lampe éteinte et veste absente (à demander à l'agent décors, ou à produire par édition Gemini à partir de D-DORE).

```
Edit the first image (empty office in warm golden light, with a navy jacket draped on the back of the black office chair, keep it pixel-identical). Add the man from the second image (character sheet) standing behind the desk at 68% of the width, next to the chair. Keep his face and clothes exactly: 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist. From the third image take the brown leather satchel: strap over his right shoulder, bag at his left hip, same leather and buckles. The lamp on the desk at 42% of the width is lit. He reaches toward the jacket on the chair, a calm smile. Life-size, in scale. No text, no numbers, no logo. 16:9.
```

**2. Prompt vidéo** : `S3-dans.mp4`

```
Locked-off tripod shot, no camera movement, no zoom, no pan. A tidy office in warm golden late-afternoon light, 16:9: glass partition on the left with a blurred open-plan office behind, a clear light-wood desk with a lit silver desk lamp at 42% of the image width, shelf with neat boxes, a black office chair at 70% with a navy jacket draped on its back, tall French window on the right with low golden sun. A 42-year-old Frenchman, short dark brown hair side-parted greying at temples, trimmed salt-and-pepper stubble, thin black rectangular glasses, navy crew-neck wool sweater with white shirt collar, beige chinos, white leather sneakers, brown leather strap watch on left wrist, a brown leather satchel with its strap over his right shoulder, stands behind the desk at 68% of the width. 0-1.5 s: he picks up the navy jacket from the chair. 1.5-3 s: he steps left behind the desk to 42% and switches off the desk lamp; the lamp goes dark, the golden window light remains. 3-4.5 s: he puts on the navy jacket, adjusts the satchel strap, a relaxed light smile. 4.5-7 s: he walks to the left behind the desk, calmly, and exits through the glass door at 17% of the width. 7-8 s: the tidy room is empty, nobody in the frame, lamp off, warm golden light, nothing moves. Slow, natural movements, feet do not slide, face constant, glasses visible. No readable text, no numbers, no logo. No sound, no music.
```

**Rejet** : la lampe reste allumée ou se rallume ; la veste change de couleur, ne s'enfile pas (manche qui traverse) ou reste sur le fauteuil ; la sacoche change de forme ; il sort par un autre point que 17 % ; la dernière seconde n'est pas vide ; la lumière dorée disparaît.
Fichier : `S3-dans.mp4`.

---

## Critères de rejet communs (régénérer si l'un d'eux apparaît)

- La caméra bouge, zoome ou pivote (même légèrement : le décor ne se cale plus).
- Le visage change en cours de clip ou ne ressemble plus à la FICHE (Julien) ou à C-FICHE (consultante).
- Les lunettes ou la montre (poignet gauche) disparaissent ou changent.
- Texte, chiffre ou logo lisible (papiers, téléphone, badge, écrans, cadre). Le badge reste blanc et vierge.
- Mains ou doigts déformés, objets qui traversent les mains.
- Pas qui glissent (patinage), marche en lévitation ou en saccades.
- Le décor change (meubles, piles, lampe, ciel, collègues nets derrière la vitre).
- Un personnage hors de sa position à plus de 3 % de la largeur près.
- Un son ou une musique présents (régénérer sans, ou couper au montage).

---

## Ordre de production conseillé pour ce soir

1. **D-SOIR, puis `I-S1-dans.png`, puis S1-dans** en premier : S1 est la première scène à l'écran, donc la plus visible, et son image de fin sert de départ à T1-2.
2. **T1-2** (ou T1-2a et T1-2b) : même décor D-SOIR pour l'essentiel, il suffit de la dernière image de S1-dans. T1-2b demande D-JOUR.
3. **S2-dans-1 puis S2-dans-2** : ils débloquent le gros de la page (2 hauteurs d'écran). Ils exigent D-JOUR et C-FICHE.
4. **T2-3 puis S3-dans** : ils exigent D-DORE et O-VESTE-FAUTEUIL ; S3 démarre à la position d'arrivée de T2-3.

En parallèle (rien ne se bloque) : pendant que Veo calcule S1-dans, lancer dans Gemini les images de départ de S2 et S3 ; D-JOUR, D-DORE, C-FICHE et O-VESTE-FAUTEUIL sont indépendants de D-SOIR. Dans Flow, plusieurs clips peuvent tourner en même temps. Le détourage (`outil personne`) peut commencer dès que S1-dans est validé, sans attendre les autres clips.
Prévoir 3 à 4 variantes par clip : les clips à deux personnes (S2-dans-1, S2-dans-2) et S3-dans (veste, lampe, sacoche) demandent le plus d'essais, il vaut donc mieux les lancer tôt.
