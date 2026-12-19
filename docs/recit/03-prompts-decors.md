# Récit au scroll, PME : prompts Gemini pour les décors (brouillon v1)

Brouillon pour usage ce soir dans Gemini (images). Rien n'est généré ni publié. Marque : Alliance Digitale seulement. Version PME seulement. Dépôt de tous les fichiers : `~/Downloads/alliance-dirigeante/recit-pme/decors/`. Références déjà calées : `~/Downloads/alliance-dirigeante/pme/cale/PME-1-vide.png`, `PME-2-vide.png`, `PME-3-vide.png` (1280 x 720, même caméra).

## Méthode (à lire d'abord)

1. Une image MAÎTRE **D-MAITRE** : le bureau PME vide, haute définition, 16:9, avec une marge de 12 % de large pour le glissement (rien d'important dans les 6 % de chaque bord). On joint `PME-1-vide.png` (cale) comme référence de cadrage.
2. Les trois états du décor (**D-SOIR**, **D-JOUR**, **D-DORE**) se font ensuite en ÉDITANT l'image maître dans Gemini (« garde l'image identique, change seulement... »). C'est ce qui garde la caméra.
3. Les calques ne se génèrent PAS séparément : l'IA ne garde pas l'alignement. On les ISOLE après coup par masque sur l'image d'état : vue fenêtre (ciel), bureau + piles (devant les personnages), plante de premier plan.
4. Outil du masque : photocraft (retouche type Photoshop) ou l'outil Vision déjà présent (`~/Downloads/alliance-dirigeante/outils/outil`, commande `masque`). vectorcraft (dessin vectoriel) ne convient PAS : ce sont des photos.
5. Seuls les objets à états se génèrent seuls, sur fond vert uni #00B140 : piles, lampe éteinte, veste, plante floue, badge.
6. Règles pour toutes les images : aucun texte ni chiffre lisible, aucun logo généré, aucune personne réelle, aucun visage net.

## Description du décor (vue sur les images)

Bureau de direction en bois clair, au centre-bas, vu en léger plongé ; lampe articulée chromée sur son bord gauche ; caisson bois sous le bureau ; fauteuil noir à haut dossier derrière, côté droit ; étagère en bois clair à gauche du centre (classeurs, boîtes d'archive) contre un mur blanc cassé ; grande fenêtre à petits carreaux à droite, façades parisiennes en pierre et balcon en fer forgé en face ; table ronde et chaises en bois à droite ; cloison vitrée à gauche donnant sur un open space (bureaux blancs, caissons, plantes, suspensions noires) ; moquette grise ; dalles de plafond.

---

## D-MAITRE : le bureau vide, image de référence

- **À joindre** : `~/Downloads/alliance-dirigeante/pme/cale/PME-1-vide.png`
- **Fichier** : `D-MAITRE.png` (dépôt : `recit-pme/decors/`)

```text
Use the attached image as a strict framing reference: keep the exact same camera position, height, angle and focal length, the same layout of furniture, the same glass partition on the left, the same tall multi-pane window on the right, the same shelf left of centre, the same articulated chrome desk lamp, the same black office chair and the same round table on the right. Recreate this room as a clean, empty, neutral version in very high definition, photorealistic, 16:9, soft neutral daylight, no strong shadows. Light oak desk with only the chrome lamp and one pen pot on it, nothing else. Shelf with a few closed binders and two archive boxes. Behind the glass partition: an empty, softly blurred open-space office, desks and chairs, nobody there, no reflection of any person in the glass. Window view: Parisian stone facades with a wrought-iron balcony, overcast neutral sky. Grey carpet. Keep every important object inside the central 88% of the width, leave the outer 6% on each side as plain extension of walls, floor and ceiling. No text, no numbers, no logo, no people, no readable writing on any paper or board.
```

- **Rejeter si** : caméra, lampe, étagère, fenêtre ou cloison décalées par rapport à la cale ; personne visible ou reflétée ; texte ou logo ; bureau encombré ; objet important dans les 6 % de bord ; définition insuffisante (moins de 2560 px de large).

---

## D-SOIR : nuit, bureau qui déborde

- **À joindre** : `D-MAITRE.png` (une seule image, à éditer)
- **Fichier** : `D-SOIR.png`

```text
Edit the attached image. Keep the image strictly identical: same camera, same framing, same furniture, same objects, same pixel positions for the window, shelf, desk, lamp and glass partition. Change only the lighting and the clutter. It is late at night. The articulated chrome lamp is switched on and casts a warm pool of light on the desk. The sky outside the window is deep blue dusk-to-night, the stone facades are dark with a few tiny lit windows. Add large untidy stacks of papers, binders and blank pastel sticky notes on the desk, an open notebook, a mug; the desk looks overloaded. Pile up a few more papers on the shelf. Behind the glass partition the open space is switched off, dark and softly blurred, completely empty, and there is NO reflection of any person in the glass. No text, no numbers, no logo, no readable writing on papers, sticky notes or notebook (blank or abstract lines only). No people.
```

- **Rejeter si** : le moindre déplacement du décor ; reflet ou silhouette dans la vitre ; texte lisible sur papiers ou post-it ; lampe qui n'éclaire pas ; piles trop petites (la surcharge doit se lire en une seconde) ; ciel pas assez sombre.

---

## D-JOUR : journée claire, le bureau respire

- **À joindre** : `D-MAITRE.png`
- **Fichier** : `D-JOUR.png`

```text
Edit the attached image. Keep the image strictly identical: same camera, same framing, same furniture, same pixel positions for the window, shelf, desk, lamp and glass partition. Change only lighting, desk content and the open space. Bright clear daytime: soft white daylight from the window, light blue sky with a few thin clouds, the stone facades fully lit. The desk lamp is switched off. On the desk: two cardboard archive boxes, a few medium stacks of papers, a notebook, a mug. Behind the glass partition the open space is busy: about fifteen colleagues working at desks and standing, all small, out of focus and seen from a distance, no face readable, no identifiable person, clothes in muted colours. Computer screens show only abstract blurred light, no readable content. No text, no numbers, no logo, no readable writing anywhere.
```

- **Rejeter si** : décor décalé ; visage net ou reconnaissable ; moins de 10 ou plus de 20 silhouettes ; écran lisible ; lampe allumée ; ciel gris ; texte ou logo.

---

## D-DORE : fin d'après-midi, bureau dégagé

- **À joindre** : `D-MAITRE.png`
- **Fichier** : `D-DORE.png` (lampe allumée ou éteinte : la version éteinte vient du calque O-LAMPE-ETEINTE ; générer ici la lampe allumée)

```text
Edit the attached image. Keep the image strictly identical: same camera, same framing, same furniture, same pixel positions for the window, shelf, desk, lamp and glass partition. Change only lighting and desk content. Late afternoon, low golden raking sunlight coming through the window from the right, long warm light patches on the grey carpet and the oak desk, glowing golden sky with soft orange clouds, facades lit amber. The desk is tidy and almost empty: only one closed notebook and one mug, no computer, no laptop, no stacks of papers. The shelf is neat, binders aligned, archive boxes closed. The articulated chrome lamp is switched on with a soft warm glow. Behind the glass partition the open space is calm, warm-lit, softly blurred, with a few vague silhouettes at most, no face readable. No text, no numbers, no logo, no readable writing anywhere.
```

- **Rejeter si** : décor décalé ; ordinateur ou papiers sur le bureau ; lumière froide ou blanche (elle doit être dorée et rasante) ; ciel non doré ; visage net ; texte ou logo.

---

## C-FICHE : la consultante en 3 vues (personnage fictif)

- **À joindre** : `~/Downloads/alliance-dirigeante/commun/FICHE.png`, référence de STYLE et de DISPOSITION seulement (pas le visage ni le corps de Julien).
- **Fichier** : `C-FICHE.png`

```text
Use the attached image only as a reference for the photographic style, the lighting, the plain grey background and the layout: three full-body views side by side (front, three-quarter, side profile), same scale, same ground line. Do not reuse the face, body or clothes of the person in the attachment. Create a completely different, fictional woman, about 35 years old, calm friendly expression, chestnut shoulder-length hair tied back in a low ponytail. Outfit: midnight-blue blazer over a white blouse, charcoal-grey trousers, flat shoes. Around her neck a blue lanyard in colour #3B97D3 with a plain BLANK WHITE badge card hanging at chest height: no text, no logo, no symbol on the card. A small notebook in one hand. Photorealistic, uniform plain light grey background, even studio light, 16:9, whole body visible in all three views. She must not resemble any real person or celebrity. No text, no numbers, no logo anywhere.
```

- **Rejeter si** : ressemblance avec Julien ou une personne réelle ; texte, logo ou motif sur le badge ; trois vues qui ne montrent pas la même personne ; cordon d'une autre teinte de bleu ; pieds coupés ; ordinateur ou objet de marque.

---

## Objets à états, sur fond vert uni #00B140

Pour tous : joindre `D-MAITRE.png` seulement comme référence de point de vue (même angle de caméra) ; l'objet seul, aucune pièce, aucun meuble sauf mention ; fond vert PLAT #00B140, sans dégradé ni ombre portée au sol ; contours nets ; PNG à 2560 px. Les noms de fichier sont ceux des identifiants, en `.png`. Rejeter toujours si : fond pas uni, reflet vert sur l'objet, texte ou logo, objet coupé par le bord.

Note : pour les piles, un masque pris sur D-SOIR / D-JOUR (outil `masque`) sera plus exact que la génération ; ces trois objets servent de secours ou de complément.

### O-PILES-HAUTES

```text
Use the attached image only as a camera viewpoint reference. Generate only the paper clutter that sits on an office desk, floating on a perfectly flat uniform green background #00B140, no desk, no furniture, no shadow on the ground: several tall untidy stacks of loose documents, two thick binders, an open notebook, blank pastel sticky notes. The cluster is spread over a width of about 55% of the image, seen from the same elevated angle as the attached image. All paper is blank or abstract lines, no readable text, no numbers, no logo. Photorealistic, soft warm light, sharp clean edges.
```

### O-PILES-MOYENNES

```text
Use the attached image only as a camera viewpoint reference. Generate only the items that sit on an office desk, floating on a perfectly flat uniform green background #00B140, no desk, no shadow on the ground: two cardboard archive boxes, three medium neat stacks of documents, one notebook, one blank sticky note. Same viewpoint and same spread as the attached image's desk. All paper blank or abstract lines, no readable text, no numbers, no logo. Photorealistic, soft daylight, sharp clean edges.
```

### O-PILES-VIDES

```text
Use the attached image only as a camera viewpoint reference. Generate almost nothing: on a perfectly flat uniform green background #00B140, only one thin single sheet of blank paper and one pen, tiny, placed where an office desk would be seen from the attached image's viewpoint. No desk, no shadow on the ground, no text, no numbers, no logo. Photorealistic, soft light, sharp clean edges, large empty green around them.
```

### O-LAMPE-ETEINTE

```text
Use the attached image as a strict reference for the lamp: the articulated chrome desk lamp with the same pose of arms, same head angle, same round base, same viewpoint and same size relative to the frame. Generate only this lamp, switched OFF (no glow, no light cone, bulb dark), floating on a perfectly flat uniform green background #00B140, no desk, no shadow on the ground, no cable pattern different from the original. Photorealistic neutral soft light, sharp clean edges, no text, no logo.
```

Rejeter aussi si : pose des bras ou taille de la lampe différentes de D-MAITRE (la superposition doit tomber au pixel).

### O-VESTE-FAUTEUIL

```text
Use the attached image as a strict reference for the black office chair (same viewpoint, same size and angle, tall black mesh-back chair). Generate only this chair seen from the same viewpoint, floating on a perfectly flat uniform green background #00B140, no desk, no floor, no shadow on the ground, with a navy-blue jacket draped over the top of the backrest, one sleeve hanging down the back, natural folds, plain fabric, no logo, no label, no text. Photorealistic, soft neutral light, sharp clean edges.
```

Rejeter aussi si : le fauteuil ne se superpose pas à celui de D-MAITRE ; veste d'une autre couleur que marine ; logo ou étiquette visible.

### O-PLANTE-FLOUE

```text
Generate only a large leafy indoor plant in a plain ceramic pot, seen from slightly above, heavily out of focus with strong soft bokeh blur, as a foreground element cut off by the bottom-left corner of the frame, on a perfectly flat uniform solid background #00B140, no floor, no shadow on the ground. Dark and mid greens leaves clearly different in tone from the background. No text, no logo. Photorealistic, 16:9, plant occupying the bottom-left third only.
```

Rejeter aussi si : feuilles de la même teinte que le fond (le masque les mangera : refaire la plante sur fond magenta #FF00FF) ; plante nette (elle doit être très floue) ; plante hors du coin bas gauche.

### O-BADGE-VIERGE

```text
Generate only a staff badge hanging on a lanyard: a plain BLANK WHITE rectangular badge card, nothing printed on it, no text, no logo, no symbol, no photo, no barcode, hanging from a flat blue lanyard in colour #3B97D3 forming a V shape, front view, slightly tilted as when worn, floating on a perfectly flat uniform green background #00B140, no person, no neck, no shadow on the ground. Photorealistic, soft neutral light, sharp clean edges, 16:9, centred. The real logo is added later at editing, never generate any logo.
```

Rejeter aussi si : un seul signe, trait ou texte sur la carte ; cordon d'un autre bleu ; carte non blanche ; personne ou cou visible.

---

## Contrôle commun (alignement)

Pour D-SOIR, D-JOUR et D-DORE, avant de les garder :
1. Superposer chaque image sur D-MAITRE (photocraft, calque à 50 % ou « différence »).
2. Vérifier au même pixel : coins de la fenêtre, étagère, base de la lampe, montants de la vitre, pied du bureau, table ronde. Un décalage visible = rejeter et régénérer (reprendre « garde l'image identique »).
3. Vérifier les objets à états de la même manière : posés sur D-MAITRE, ils doivent tomber sur le bureau, le fauteuil et la lampe sans retouche d'échelle.
4. Passer en revue chaque image : aucun texte, chiffre ni logo ; aucun visage net ; aucune personne réelle.
5. Ne jamais écraser une image validée : nouvelle version `-v2`, `-v3`, finale sans suffixe seulement après accord de David.

## Ordre conseillé ce soir

1. D-MAITRE (tout dépend de lui ; ne passer à la suite qu'une fois validé)
2. D-SOIR
3. D-JOUR
4. D-DORE
5. C-FICHE
6. Objets : O-LAMPE-ETEINTE, O-VESTE-FAUTEUIL, O-PILES-HAUTES, O-PILES-MOYENNES, O-PILES-VIDES, O-PLANTE-FLOUE, O-BADGE-VIERGE

Ne rien publier ni exporter vers un compte public sans « GO » de David.
