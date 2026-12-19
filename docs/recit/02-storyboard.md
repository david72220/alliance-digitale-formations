# Récit au scroll, accueil : storyboard (brouillon v1)

Brouillon pour validation par David. Rien n'est publié, aucune image ni vidéo générée. Textes repris de `01-histoire.md` sans changement. Marque : Alliance Digitale seulement. Chemins d'images relatifs à `~/Downloads/alliance-dirigeante/` (`pme/cale/` = images déjà calées sur la même caméra).

## 1. Choix de la coupe : même bureau, trois moments (recommandé)

Le même bureau change de moment : soir (S1), journée (S2), fin d'après-midi (S3). Raisons :
- Lisibilité : le visiteur reconnaît la pièce et voit le changement (piles qui fondent, lumière, ciel). Avec des pièces voisines, il faut deviner que c'est la même histoire.
- Déjà prouvé : `pme/cale/PME-1-vide.png`, `PME-2-vide.png`, `PME-3-vide.png` (vérifiées, 1280 x 720) ont la même caméra au pixel près (lampe, étagère, fenêtre, vitre alignées). Des pièces voisines imposeraient trois décors neufs, cohérents entre eux.
- Parallaxe et calques identiques d'une scène à l'autre : on ne change que des états (piles, lumière, ciel, lampe).
- Contrepartie : le « travelling entre scènes » est court (décor généré 112 % de la largeur, glissement de 12 %), le passage se lit surtout par la lumière et par Julien qui sort et rentre.

## 2. Consultante Alliance (personnage fictif)

Prénom de travail : Mathilde (jamais affiché). Environ 35 ans, châtain mi-long attaché, regard calme. Blazer bleu nuit, blouse blanche, pantalon gris anthracite, chaussures plates. Cordon bleu #3B97D3, badge = carte blanche vierge au cou, sans texte ni logo : le logo réel d'Alliance est incrusté au montage, jamais généré. Un carnet à la main, pas d'ordinateur marqué. Aucune ressemblance avec une personne réelle ; générée avec une référence 3 vues propre (à créer), visage différent du visiteur de `pme/PME-5-vide.png`.

## 3. Principe technique commun

Calques, du fond vers l'avant (mêmes noms PME et TPE) :
- L0 vue fenêtre (ciel et façades, 3 états : nuit, jour, doré) ; L1 fond (murs, vitre et open space flou en PME, mur de pierre en TPE) ; L2 lumière (mode écran : lampe, soleil rasant) ; L3 mobilier arrière (étagère et contenu, qui diminue) ; L4 personnages (séquences d'images transparentes, caméra verrouillée, fond vert) ; L5 bureau et piles (devant les jambes des personnages) ; L6 premier plan flou.
- Parallaxe, translation maximale sur toute la scène en % de la largeur écran : L0 0,5 ; L1 1 ; L3 1,5 ; L4 et L5 2,5 ; L6 5.
- Séquences à environ 12 images par seconde, le scroll avance image par image. Clips : « dans » (S1-dans) ou « entre » (T1-2, T2-3). Durée visée 4 à 8 s.
- Julien marche entre les scènes dans un vrai clip vidéo détouré (fini la boucle de 12 images à tête fixe, jugée figée). Il passe derrière le bureau (L5 au-dessus).
- Texte : carte #1A2A3D à 90 %, en haut, x 6 à 58 %, y 4 à 26 %, identique en PME et TPE. Titre Playfair Display, texte et ligne discrète Inter, blanc. Le titre porte la couleur d'accent. Une seule couleur d'accent par écran.
- Défilement : 8 hauteurs d'écran au total (S1 1,5 ; T1-2 1 ; S2 2 ; T2-3 1 ; S3 1,5 ; CTA 1). Le texte entre en fondu au début de la scène et sort au début du passage.
- Mobile (moins de 1024 px) : scènes empilées, une image fixe par scène (image-clé extraite du clip, personnages compris), texte sous l'image, aucune animation ni parallaxe.

## 4. Scène 1 : soir, surchargé (accent rouge)

Décor PME (base : `pme/cale/PME-1-vide.png`, nuit, lampe allumée, grosses piles et post-it). À refaire : définition (1280 px insuffisant pour 1920+, viser 2560 px, `pme/PME-1-vide.png` en fait 2720 px mais avec un cadrage plus serré, donc référence de rendu seulement) ; retirer le collègue reflété dans la vitre (Julien doit être seul) ou le noyer dans le flou ; décor généré à 112 % de large.
Décor TPE : à générer (voir section 8). Composition de référence : `tpe/TPE-1.jpeg`, sans Julien.
Calques : L0 ciel nuit bleu ; L1 vitre sombre et open space éteint (TPE : mur de pierre) ; L2 halo de lampe chaud ; L3 étagère pleine ; L5 bureau avec piles hautes (calque piles séparé, 3 états : hautes, moyennes, vides) ; L6 plante floue en bas à gauche (à générer) ; L4 Julien.
Julien : assis à 66 % de la largeur (PME) ou 72 % (TPE), tête dans la main, feuillette un dossier, soupire. En fin de clip il se lève et prend la pile sous le bras, debout au même x.
Clip S1-dans (6 s) : assis fatigué puis debout avec la pile.
Texte, en haut à gauche, accent rouge : titre en #D65744 ; filet vertical et forme en #9E2114.
- Titre : Le dernier à éteindre
- Texte : Il fait nuit. Julien est encore là, entre les devis à finir, les factures à pointer et ce document introuvable.
Défilement : 1,5 hauteur d'écran.

## 5. Passage 1 vers 2 : « on frappe à la porte »

Clip T1-2 (6 s) : Julien, la pile sous le bras, marche vers la droite et sort du cadre (0 à 2,5 s) ; 1 s sans personnage pendant que le décor glisse de 12 % et que la lumière passe de la nuit au matin (ciel L0 et halo L2 en fondu, piles L5 à l'état « moyennes ») ; il rentre par la gauche et pose la pile sur le bureau (3,5 à 6 s). Fin sur un coup à la porte (son ajouté au montage, hors périmètre image).
Défilement : 1 hauteur d'écran. Pas de texte (le texte S1 sort, le S2 n'entre qu'à la fin). Accent : rouge se retire, bleu entre en fin de passage.

## 6. Scène 2 : journée, le bureau respire (accent bleu)

Décor PME (base : `pme/cale/PME-2-vide.png`, jour, boîtes d'archive et papiers sur le bureau, collègues absents derrière la vitre). À refaire : même définition que S1 ; ajouter dans L1 les collègues flous (15 personnes en tout, aucun net, aucun visage lisible) ; piles de départ à composer depuis S1.
Décor TPE : à générer. Référence de lumière : `tpe/TPE-4.jpeg` (soleil rasant sur la pierre, à garder en calque L2).
Calques : L0 ciel jour clair ; L2 lumière douce et rais de soleil ; L3 étagère à moitié rangée ; L5 piles qui fondent au scroll (hautes vers vides) ; L6 plante floue ; L4 Julien et la consultante.
Trajets :
- S2-dans-1 (8 s) : la consultante entre par la porte vitrée (PME, x 17 %) ou le bord gauche (TPE, porte hors champ) et marche jusqu'à 40 % (étagère). Julien, debout à 70 %, lui tend des dossiers ; ils rangent ensemble. Les piles L5 diminuent pendant ce clip.
- S2-dans-2 (6 s) : le téléphone sonne, Julien décroche en souriant à 70 % ; la consultante, à 38 %, lui fait signe et sort par la gauche ; il raccroche et regarde son bureau vide.
Texte, accent bleu : titre en #3B97D3 ; filet et forme en bleu.
- Titre : Le bureau respire
- Texte : Avec Alliance Digitale, vos documents sont rangés, votre assistant répond en citant ses sources, et les devis sont relancés au bon moment. Julien a enfin du temps pour ses clients.
- Ligne discrète (sous le texte, Inter petit, blanc 75 %) : Vos données restent sous votre contrôle, selon l'architecture retenue.
Défilement : 2 hauteurs d'écran (une par clip).

## 7. Passage 2 vers 3 puis scène 3 (accent vert)

Clip T2-3 (5 s) : Julien sort à droite (0 à 2 s) ; décor glisse de 12 %, lumière passe au doré, piles L5 « vides », ciel doré ; il rentre par la gauche et s'arrête au bureau (3 à 5 s). Défilement : 1 hauteur d'écran, sans texte.
Décor PME (base : `pme/cale/PME-3-vide.png`, bureau dégagé, cahier et tasse seulement). À refaire : réchauffer la lumière (calque L2 pris sur le soleil rasant de `pme/PME-4-vide.jpg`, ciel doré L0) ; garder l'ordinateur absent ; calque lampe en deux états (allumée, éteinte) ; ajouter la veste sur le dossier du fauteuil (calque séparé) ; définition 2560 px.
Décor TPE : à générer, mêmes états (étagère rangée, lumière dorée, veste sur le dossier du fauteuil de bureau).
Julien : debout à 68 %. Clip S3-dans (8 s) : il prend la veste, éteint la lampe (x 42 % en PME, 55 % en TPE), enfile la veste, puis marche derrière le bureau vers la gauche et sort par la porte vitrée (PME, x 17 %) ou le bord gauche (TPE). Dernière seconde : la pièce rangée vide, lumière dorée. Sacoche cuir et veste marine comme dans `commun/POSE-sacoche.png` (vérifiée), baskets blanches.
Texte, accent vert (grand texte au moins 24 px, titre sur carte #070D18 plutôt que #1A2A3D pour le contraste) : titre en #188708 ; forme verte.
- Titre : Ce soir, il rentre tôt
- Texte : La journée est faite. Julien ferme la porte, l'esprit léger.
Défilement : 1,5 hauteur d'écran. La caméra reste sur la pièce, puis bascule sur le CTA.

## 8. Décors TPE : à régénérer, image par image

Aucun décor TPE vide n'existe : les cinq `tpe/TPE-1` à `TPE-5.jpeg` portent Julien (ou un visiteur) et sont tous à regénérer sans personnage (même caméra : mur de pierre à gauche, fenêtre et olivier à droite). Ils lisent « bureau d'artisan » : pierre, classeurs, fauteuil cuir chromé de direction. Il manque ce qui fait « maison personnelle » :
- Étagère de famille : remplacer la moitié des classeurs par cadres photo flous (visages illisibles), dessin d'enfant, coquillage, livres de poche. Étagère à y 30 % ou plus (le texte occupe le haut).
- Fauteuil de salon : tissu, avec plaid, près du radiateur à droite, à côté du fauteuil de bureau.
- Tasse personnelle : faïence colorée avec motif, sans texte (la tasse beige actuelle est neutre).
- Plante : déjà là, à garder ; une plante floue en L6.
Par image :
- `TPE-1.jpeg` (nuit, Julien tête dans la main) : bonne ambiance, base de S1 ; ajouter les éléments ci-dessus, retirer Julien.
- `TPE-2.jpeg` (Julien range des classeurs, fauteuil cuir vide en vue) : le fauteuil cuir domine, anti-« maison » ; retirer Julien, ajouter le fauteuil de salon, base de S2.
- `TPE-3.jpeg` (Julien sourit devant l'ordinateur) : lampe allumée alors que la fenêtre est en plein jour (lumière incohérente) ; à ne pas reprendre, refaire en doré pour S3.
- `TPE-4.jpeg` (Julien au téléphone) : le soleil rasant sur la pierre est à garder comme calque L2 ; décor à refaire sans Julien.
- `TPE-5.jpeg` (visiteur de dos, veste grise) : hors récit (la consultante a remplacé ce visiteur) ; à ne pas reprendre.
- `TPE-6.jpeg` (rue, porte de maison de ville) : bon repère « maison », mais aucune scène du récit n'est dehors ; en réserve, inutilisé.
Autres limites vérifiées : `pme/PME-5-vide.png` n'est pas vide (Julien et un visiteur) ; `pme/PME-6-vide.jpg` est une rue, hors récit.

## 9. Écran CTA (accent bleu)

Fond : décor S3 flouté sous un voile #070D18 à 85 %, sans personnage. Bloc centré sur carte #1A2A3D.
- Titre (Playfair, blanc) : Et chez vous ?
- Texte (Inter, blanc) : Parlons de votre quotidien, sans engagement.
- Bouton, fond #3B97D3, texte #070D18 : Diagnostic offert de 30 min, vers `/contact/`.
- Trois liens discrets, Inter souligné, blanc 80 % : IA privée (`/ia-privee/`) · IA qui rapporte du CA (`/offres/#relances`) · Suivi mensuel (`/offres/#suivi`).
- Mention en bas, Inter petit, blanc 70 % : « Julien et la consultante sont des personnages fictifs. Information générale, pas un conseil juridique. »
Défilement : 1 hauteur d'écran, puis la page continue. Mobile : même bloc sous l'image de S3. Aucun vert à l'écran.

## 10. Récapitulatif à produire

Clips (fond vert, caméra verrouillée ; références : `commun/FICHE.jpeg`, `commun/POSE-sacoche.png`, fiche de la consultante) : S1-dans 6 s ; T1-2 6 s ; S2-dans-1 8 s ; S2-dans-2 6 s ; T2-3 5 s ; S3-dans 8 s. Total 6 clips (39 s) ; ils dépendent du décor (meuble devant les jambes), donc 6 pour la PME puis 6 pour la TPE.
Décors PME : 3 à refaire en haute définition à partir de `pme/cale/PME-1-vide.png`, `PME-2-vide.png`, `PME-3-vide.png` (collègue de S1 retiré, collègues flous en S2, lumière dorée en S3) ; plus calques : 3 états de ciel, 3 états de piles, 2 états de lampe, veste, plante floue (à générer).
Décors TPE : 3 à générer (S1, S2, S3) avec les éléments de la section 8, plus les mêmes calques d'états.
Autres : fiche 3 vues de la consultante ; badge vierge puis logo incrusté au montage ; images fixes mobiles (6 : 3 scènes PME et TPE) ; son hors périmètre.

## 11. Points à trancher par David

1. Même bureau à trois moments (recommandé) ou pièces voisines ?
2. Prénom de travail de la consultante et tenue (blazer bleu nuit) : OK ?
3. Veste de Julien : la veste marine de `POSE-sacoche.png` (reprise ici) ou le manteau gris vu sur `TPE-6.jpeg` ?
4. Garder un collègue reflété dans la vitre en S1, ou Julien strictement seul ?
5. Vert sur le titre de S3 : accepté malgré un contraste juste (3,1 pour 1 sur carte #1A2A3D, 4,2 pour 1 sur #070D18) ?
6. Produire d'abord la PME seule (6 clips) avant de lancer la TPE (6 clips de plus) ?
7. Le calque lampe éteinte en S3 et la veste ajoutée demandent des calques neufs : accepté ?
