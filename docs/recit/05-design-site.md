# Design du site, charte v2 : jetons, écarts, composants, faisabilité du récit (brouillon v1)

Brouillon pour validation par David, puis relecture dev. Rien n'est publié, aucun code modifié. Marque : Alliance Digitale seulement.
Sources : charte `Communication/05 - marque communication/MARQUE-COMMUNICATION.md` §3.1 à 3.4 ; code du worktree `pme-camera-fixe` ; `01-histoire.md`, `02-storyboard.md`. Le fichier `docs/charte-graphique-v1.html` n'a pas été relu (v1).
Contrastes : formule WCAG 2.x (luminance relative sRGB, rapport (L1+0,05)/(L2+0,05)), arrondi à 2 décimales, calculés par script le 18/12/2026. « est. » = non mesuré.

## 1. Jetons v2

Luminances : nuit 0,0040 ; carte 0,0058 ; surface 0,0221 ; F7F7F7 0,9301 ; gris 0,2899 ; bleu 0,2777 ; rouge 0,0841 ; rouge texte 0,2153 ; vert 0,1754.

| Rôle | Hex | Variable proposée | Sur #070D18 | Sur #0B1120 | Sur #1A2A3D |
|---|---|---|---|---|---|
| Fond (page, scène) | #070D18 | `--nuit` | - | 1,03 | 1,34 |
| Carte (retenue) | #0B1120 | `--carte` | 1,03 | - | - |
| Surface relevée | #1A2A3D | `--surface` | 1,34 | - | - |
| Texte principal | #F7F7F7 | `--blanc` | 18,15 | 17,58 | 13,59 |
| Texte secondaire | #8A93A5 | `--gris` | 6,30 | 6,09 | 4,71 |
| Bleu (marque, liens, bouton) | #3B97D3 | `--bleu` | 6,07 | 5,88 | 4,54 |
| Rouge forme (filet, point, trait) | #9E2114 | `--rouge-forme` | 2,48 | 2,40 | 1,86 |
| Rouge texte | #D65744 | `--rouge-texte` | 4,91 | 4,76 | 3,68 |
| Vert « après » | #188708 | `--vert` | 4,17 | 4,04 | 3,13 |

Alias par section : `--encre` (forme) et `--encre-texte`, posés par `data-encre="bleu|rouge|vert"` sur la section. Bleu : les deux valent #3B97D3. Rouge : #9E2114 et #D65744. Vert : #188708 pour les deux, grands textes seulement.

**Carte retenue : #0B1120, opaque.** Raisons, chiffres à l'appui :
- C'est la valeur de la charte §3.1 (« panneaux / cartes ») ; #1A2A3D n'y figure pas.
- Sur #0B1120 toutes les encres tiennent : rouge texte 4,76 (seuil 4,5), bleu 5,88, gris 6,09. Sur #1A2A3D le rouge texte tombe à 3,68 (échec en texte courant) et le vert à 3,13.
- Le dev annonce 3,1:1 pour le titre vert sur #1A2A3D : **confirmé, 3,13**. Il passe le seuil des grands textes (3:1) de 0,13 seulement ; sur #0B1120 il vaut 4,04, sur #070D18 4,17 (le storyboard §11 dit 4,2 : confirmé).
- Opaque : une carte #0B1120 à 90 % sur un pixel blanc donne #232936 (rouge texte 3,68, vert 3,13) ; à 100 % 4,76 et 4,04. Pas de transparence sous un texte coloré.
- Carte sur fond nuit : 1,03:1, donc invisible seule. Elle se lit par une crête de 1 px (#F7F7F7 à 10 %) et une ombre basse, jamais par une lueur (charte §3.1). Le contour est décoratif (le texte porte l'information).

Règles d'usage :
- **Une seule encre par écran** (bleu, rouge ou vert). Pill et mot-clé partagent l'encre ; sur un écran rouge ou vert, la pill passe en #F7F7F7, texte #070D18 (18,15).
- Bleu : titres de marque, liens, bouton primaire (fond bleu, texte #070D18 : 6,07 ; blanc sur bleu 3,20 interdit). Bleu sur crème 3,00 : interdit en texte (voir thème clair).
- Rouge : formes en #9E2114, texte en #D65744, jamais en fond plein de page ou de carte. Forme seule sur nuit 2,48, sous le 3:1 des éléments porteurs de sens : toujours doublée d'un texte ou d'une icône.
- Vert : « après », résultat, coche. Texte à 24 px et plus (ou 18,66 px gras), formes, icônes. Jamais en texte courant ni dans un sous-titre. Aucun vert sur l'écran CTA.
- Blanc cassé #F7F7F7 à la place du #FFFFFF. Texte secondaire : #8A93A5, ou #F7F7F7 à 70 % minimum (9,05).
- Pas de glow généralisé : crête 1 px + ombre basse. Seule l'Anneau Alliance a une lueur.
- Le dégradé signature (rouge, blanc, rouge) reste au logo et à l'Anneau, pas aux composants.

Manques de la charte (à créer dans le pack `alliance-digitale-brand`) :
- Aucune règle pour le **thème clair** (crème #FAF7F2, encre #1B2330, #4A5260, bleu texte #1a6fa3) qui porte déjà l'accueil et /pme/. Calculs : #1B2330 sur crème 14,78 ; #4A5260 7,37 ; #1a6fa3 5,11 ; #9E2114 7,33 ; #3B97D3 seul 3,00 (échec en texte).
- Pas d'états hover, focus, désactivé, erreur, succès ; pas d'échelle typographique web, de rayons, d'ombres, d'espacements.
- Logo sur nuit : le kit `assets/logo-AD-sombre.svg` existe côté communication, absent du site (le site pose le logo sur une plaque blanche).
- « Space Grotesk Mono » (§3.4) : aucun paquet chargé sur le site.

## 2. Écarts site actuel / charte v2

Lignes relues dans le worktree (lecture et grep -n). Correction proposée pour chaque ligne.

| # | Écart | Source | Correction |
|---|---|---|---|
| E1 | Bleu hors palette #1e9ad7 | global.css:18 ; tailwind.config.mjs:11 ; second-cerveau.astro:240,241,321,322 | Supprimer (aucune classe `blue-light` utilisée dans src). La page second-cerveau : à passer en #3B97D3. |
| E2 | Bleu hors palette #1a6fa3 | global.css:10,19 ; tailwind.config.mjs:12 ; AutomationCatalog.jsx:18 ; `text-ink-blue` en 60 lignes env. (index 12, tpe 7, pme 32, Immersion 3, Journee 3, Scene 3) | Besoin réel : #3B97D3 fait 3,00 sur crème. Ne pas supprimer : le déclarer dans la charte comme « bleu texte sur clair » (`--bleu-texte-clair`, 5,11), ou assombrir (#17608f : 6,33). Décision David. |
| E3 | Variable « orange » qui contient du rouge | global.css:20,21 ; tailwind.config.mjs:13,14 ; 11 fichiers (SolutionCard:57, CaseStudyCard:29, FormationCard:43,66, compte-perso:111, pilotai:160, accompagnement:108, formations/[slug]:63, global.css:372,454) | Renommer `--rouge-forme` / `--rouge-texte`, supprimer `-bright` (même valeur, global.css:21). |
| E4 | Dégradés bleu vers rouge = deux encres sur un écran | global.css:95 (bordure `relief-panel`), :196 (`gradient-text`, 1 usage : challenge.astro), :391 (thead), :491 (pastilles d'étapes), :502 (`visual-card`) ; FiberFrame.astro:40 ; FormationCard.astro:33 ; pilotai.astro:160 (+ `blur-2xl`) | Aplat d'une seule encre par section. `gradient-text` remplacé par un mot en `--encre-texte`. |
| E5 | Rouge #9E2114 en texte (sur nuit 2,48 : échec) | CaseStudyCard.astro:29 ; FormationCard.astro:43,66 ; accompagnement.astro:108 ; formations/[slug].astro:63 (pages en thème sombre par défaut, Layout.astro:14) | `--rouge-texte` #D65744 (4,76 sur carte). |
| E6 | Rouge hors palette en texte | AutomationCatalog.jsx:14 (#F26B5C, 6,51 : lisible mais hors charte) | #D65744. |
| E7 | Rouge en fond plein, avec teinte hors palette | global.css:69 (`btn-primary` dégradé vers #7a190f), :532 (#861b10) ; AutomationCatalog.jsx:12,224 ; pastilles SolutionCard:57, compte-perso:111, tpe/index.astro:109 | Boutons et pills prennent l'encre de la section (§3). Supprimer #7a190f et #861b10. |
| E8 | Glows et lueurs colorées | global.css:99-101 (ombres rouge et bleue 46 px), :107-119 (survol, jusqu'à 80 px), :150 (`drop-shadow` du `fiber-pulse`), :180-181 ; Header.astro:36 ; pilotai.astro:160 | Crête 1 px + ombre noire basse. Retirer `fiber-pulse` du header (question 3). |
| E9 | Onglets : 7 teintes hors palette | global.css:243-281 (#7dd3fc, #86efac, #fca5a5, #fdba74, #fcd34d, #5eead4, #6ee7b7), panneaux :303-310 (#1a2a3d, #1f2a1e, #2a1a1a, #1a2a2a) ; tailwind.config.mjs:17-22 ; callouts #22c55e global.css:458,459 | Onglet actif : même fond `--surface`, texte `--blanc`, filet `--encre` (une encre par onglet n'a pas de sens : une seule pour la page). |
| E10 | Classes Tailwind `alliance-*` non générées | Variables en `:root` hors `@theme` (global.css:14-22) ; `tailwind.config.mjs` ignoré par Tailwind 4 (aucun `@config`). Compilation locale (hors dépôt, /tmp) : `.text-alliance-blue`, `.bg-alliance-dark`, `.bg-alliance-orange`, `.bg-alliance-dark-2` absentes ; `.text-ink-blue`, `.text-ad-red` présentes (`@theme`, global.css:3-12). Touchés : contact.astro:19, Footer.astro:8 et :23-32, SolutionCard.astro:57 | Mettre les jetons dans `@theme`, supprimer `tailwind.config.mjs` (code mort préexistant). **À confirmer sur une preview** : si juste, le survol bleu du footer et le fond des pills « nouveau » ne s'affichent pas aujourd'hui. |
| E11 | Blanc pur | global.css:62, 70, 331, 367, 403, 513, 529 | #F7F7F7 (`--blanc`). |
| E12 | Pas de retour au survol | Footer.astro:74-77 (`text-white/60 hover:text-white/60`) | `hover` en `--blanc` + soulignement. |
| E13 | Fonds du récit hors charte | Immersion.astro:158 (crème), :203 (#1B2330 de la scène), :217 (carte crème 90 %), :225 (horloge crème) ; carte centrée en hauteur (:215) alors que le storyboard §3 la veut en haut | Scène sur `--nuit`, carte `--carte` opaque en haut à gauche, horloge `--carte` + `--blanc`. |
| E14 | Survol bleu sur blanc illisible | Immersion.astro:185 (#3B97D3 sur blanc 3,20) | Texte `--blanc` sur carte nuit (le repère devient nuit, voir §3). |
| E15 | Repères : deux tons seulement | Immersion.astro:30 (`'souci' \| 'outil'`), :176-177 | Ajouter `'apres'` (vert, forme et icône seulement) pour la scène 3. |
| E16 | Opacités faibles | `text-white/10` à `/55` : 22 lignes (ex. SolutionCard:70, CaseStudyCard:24, pilotai:306) | 50 % = 5,33 passe ; 40 % = 3,81 échoue. Remplacer par `--gris` (6,30). |

Hors périmètre de ce document, signalé : ChatBotAD.astro (champ de saisie), pages `securite-ia/` (classes Tailwind emerald, sky, amber, etc. : 24 + 22 + 12 occurrences, offres.astro 4, index.astro 4, pme/index.astro 2).

## 3. Règles par composant

Une encre par section. Accueil : S1 rouge, S2 bleu, S3 vert, CTA bleu. Hors accueil : bleu par défaut ; rouge pour un constat ; vert pour un résultat, jamais seul en texte courant.

| Composant | Règle |
|---|---|
| Header | Barre `--carte` opaque, crête 1 px, sans `relief-panel` ni `fiber-pulse` (Header.astro:36). Liens `--blanc` à 75 % min (10,77), actif souligné `--bleu`. Bouton « Prendre rendez-vous » : bleu partout ; dans une section rouge ou verte, il passe en #F7F7F7 / texte nuit. Logo : version sombre du kit sans plaque blanche (Header.astro:38), logo exempté de la règle d'encre (question 4). |
| Bouton primaire | Fond `--encre` (bleu) + texte #070D18 (6,07) ; sections rouge/verte : fond #F7F7F7 + texte #070D18. Pas de dégradé. Hauteur 44 px min. Survol : fond +10 % de clarté (#5FB0E4, texte 8,17), sans translation ni ombre colorée. |
| Bouton secondaire | Transparent, bordure 1,5 px #F7F7F7 à 50 % (5,33), texte `--blanc`. Survol : fond #F7F7F7 à 8 %. |
| Cartes | `--carte` opaque, rayon 12 px, crête 1 px, ombre `0 12px 24px -12px #000`. Survol : -2 px et crête plus claire. Supprimer `relief-2` (rotation 6°, échelle 1,04, global.css:114-120). Texte rouge dans une carte : `--rouge-texte` seulement. |
| Liens | Texte `--blanc` souligné (décalage 4 px) ; lien d'accent : `--bleu` (6,07), ou `--rouge-texte` (4,91) sur écran rouge ; jamais vert. Focus visible : contour 3 px #F7F7F7, décalage 2 px (pas d'encre en plus ; Immersion.astro:186 le fait en bleu). |
| Titres | `--blanc` ; un mot (ou fin de phrase) en `--encre-texte`. Vert : titre ≥ 24 px, sur `--carte`. Playfair pour h1/h2, Space Grotesk pour h3 et étiquettes (voir §4). |
| Badges / pills | Pill série : fond `--encre`, texte #070D18 ; rouge/vert : fond #F7F7F7. Étiquette de repère : fond `--carte`, texte `--blanc`, point `--encre`. Texte 12 px minimum. |
| Footer | `--carte` (déjà Footer.astro:8), filet haut 1 px `--bleu` à 40 % (ligne 9, une encre : conservé), titres `--blanc`, liens `--gris` puis `--blanc` au survol (E12), icônes `--bleu`. Mentions légales à 12 px min. |
| Contact | Aucun `<form>` : la page charge un calendrier Cal.eu au clic (contact.astro:29-35). Carte `--carte` sans `relief-panel`, eyebrow `--bleu` (:19), h1 `--blanc`, texte `--gris` (:23, :40). Le bouton de chargement est le primaire bleu. Le contenu de l'iframe (tiers) échappe à la charte : thème du calendrier à vérifier (non vérifié). Si un vrai formulaire arrive : champ fond `--surface`, bordure `--gris`, erreur en `--rouge-texte` + icône (jamais la couleur seule), succès en `--vert` + coche. |
| Écran CTA du récit | Fond : décor S3 flouté sous voile #070D18 à 85 % (F7 sur voile 12,18), carte `--carte` centrée. Encre bleue : titre « Et chez vous ? », bouton fond #3B97D3 / texte #070D18, trois liens `--blanc` souligné, mention à `--gris`. Aucun vert, aucune pill. |

Encres du récit : S1 titre #D65744, filet et point #9E2114 ; S2 tout en #3B97D3 ; S3 titre #188708 (≥ 24 px : `clamp(2rem, 3.4vw, 3rem)` existant, Immersion.astro:220-221), forme et coche verts, étiquettes `--blanc` ; CTA bleu. Transition S1 vers S2 : le rouge se retire avant que le bleu entre (storyboard §5).

## 4. Typographie

Polices self-host (`@fontsource`, Layout.astro:130-141) : Inter 300 à 800 (6 graisses), Playfair Display 600 et 700, Space Grotesk 400 à 700. Pas de CDN.

| Niveau | Police, graisse | Bureau | Mobile | Interlignage |
|---|---|---|---|---|
| H1 | Playfair 700 | 56 px (actuel : 36 à 60 px, `text-4xl sm:text-5xl lg:text-6xl`, index.astro:72) | 36 px | 1,1 |
| H2 | Playfair 700 | 40 px (récit : 32 à 48 px) | 28 px | 1,15 |
| H3 | Space Grotesk 600 | 22 px | 20 px | 1,3 |
| Corps | Inter 400 | 18 px | 16 px | 1,6 |
| Secondaire | Inter 400 | 14 px | 14 px | 1,5 |
| Étiquette, pill | Space Grotesk 600, capitales, +0,12 em | 13 px | 12 px | 1,2 |
| Bouton | Inter 600 | 16 px | 16 px | 1,2 |

- Seuil vert : 24 px et plus ; titres de récit entre 32 et 48 px, donc admis.
- Aucun texte sous 12 px. Corps courant à `--blanc`, pas de gris sous 4,5:1.
- Playfair en titres : la charte §3.4 donne Space Grotesk aux titres et Playfair aux citations ; le site et le storyboard utilisent Playfair. À valider (question 5).
- Alléger : 300 et 800 d'Inter à retirer si inutilisés (usage non vérifié).
- Largeur de ligne du corps : 65 caractères max.

## 5. Faisabilité du récit à calques

Verdict : faisable, avec réserves sur le poids et le détourage. Relecture dev reprise et vérifiée dans le code.

| Point du dev | Vérifié | Où |
|---|---|---|
| Plans = articles (décor, repères, carte) | Oui | Immersion.astro:70-125 |
| Planche 12 images, ~213 Ko, ~18 Ko l'image | Oui (213 066 octets mesurés) | public/video-pme/julien-marche.webp ; pme/index.astro:241 |
| Classe `actif` si ≥ 1024 px et sans reduced-motion | Oui | Immersion.astro:150-155, 238 |
| 280 svh par passage ; scène sticky | Oui | :202-204, :296 |
| `rendu()` en rAF sur scroll natif ; constantes `seg(k, a, b)` en dur | Oui | :292-353 |
| Zoom 1,03 à 1,10 | Oui | :303 |
| `inert` sur éléments invisibles | Oui | :289 |
| Pile statique sinon | Oui (flex colonne) | :160-171 |
| Sans GSAP ; Lenis et ScrollTrigger chargés, Lenis coupé en reduced-motion | Oui | Layout.astro:142-159 |
| index.astro n'importe pas Immersion | Oui : import dans `pme/index.astro:8`, usage :236 ; l'accueil lie /pme/ avec la transition `scene-pme` (index.astro:79) | question 1 |
| Horloge absente du storyboard | Oui : présente dans le code (Immersion.astro:65, :222-226 ; pme/index.astro:241), absente de `01` et `02` | question 6 |

Changements pour 7 calques (vus sur le code) :
- Calques partagés par la scène avec facteur de parallaxe (L0 0,5 ; L1 1 ; L3 1,5 ; L4 et L5 2,5 ; L6 5, storyboard §3) à la place des deux `[data-camera]` actuels (:131, :72) qui reçoivent le même `transform`.
- Timeline en tableau (svh du storyboard : S1 1,5 ; T1-2 1 ; S2 2 ; T2-3 1 ; S3 1,5 ; CTA 1 = 8) à la place de `unite = innerHeight * 2.8` (:296) et des `seg()` (:309-346). Le défilement total passe de 140 svh + 280 svh par passage à 800 svh (est. à valider avec le dev).
- Un `<canvas>` par séquence (`drawImage` d'`ImageBitmap`) ; `<img>`/`Picture` pour les calques fixes ; un `ScrollTrigger` scrub est facultatif (le moteur rAF actuel suffit).
- Cadre plus large que l'écran (décor ~112 %) : le cadre actuel mesure `max(100%, 177,78 svh)` (:207) et la caméra glisse de 1,4 % (:304), contre 12 % voulus.
- Calque lumière en mode « écran » (`mix-blend-mode`) : à tester. La carte actuelle porte `backdrop-filter: blur(10px)` (:217) au-dessus de calques animés : coûteux. Avec une carte nuit opaque, on le retire.
- Carte de texte : haut gauche (storyboard), au lieu de centrée (:215).

Poids (est., non mesurés) : 6 clips, 39 s à 12 i/s = 468 images (6+6+8+6+5+8 = 39 s, calcul exact) ; recadrage fixe par clip, ~8,5 à ~14 Mo ; plein cadre 1920x1080 avec alpha 3 à 6 fois plus lourd, à proscrire ; WebP alpha qualité 70-80 sous `public/`, chemin versionné, en-têtes `immutable` ; total bureau ~12 à 20 Mo chargés progressivement. Le dépôt contient déjà 5 mp4 (t1 à t5, 1,6 à 2,4 Mo chacun) qui doivent partir (CLAUDE.md : retrait de `Journee` et des vidéos).
Préchargement : image-clé statique d'abord (LCP) ; ensuite `fetch` + `createImageBitmap`, 4 à 6 en parallèle après `load` et idle ; passe grossière puis remplissage ; cache fenêtré ±48 images. Réductions : 8 i/s, échelle 0,75.

Mobile et accessibilité :
- Pile statique sous 1024 px, en reduced-motion, sans JS, ou `saveData` ; image-clé pré-composée, URL en `data-` sans requête. `pointer: coarse` : écarter ou tester (iPad paysage dépasse 1024 px).
- Texte réel dans le DOM, aucun texte dans les images. Canvas `aria-hidden` ; un `role="img"` + `aria-label` par scène ; lien d'évitement « passer le récit ».
- `inert` (:289) retire aussi le texte invisible aux lecteurs d'écran : à arbitrer (garder le texte lisible, ne retirer que liens et boutons).
- Contrastes : cartes nuit opaques, titre vert sur `--carte` 4,04 ; aucune encre non conforme (§1).

Risques : mémoire GPU (~150 Mo est. pour 15 calques décodés) ; détourage des clips fond vert (despill) ; calage caméra au pixel entre clips et décors ; transition de vue `scene-pme` (Immersion.astro:71) ; poids du dépôt Git ; horloge à décider.
Effort dev (est.) : ~11 j (9 à 13) : extraction 1,5 ; composant 2 ; moteur 3 ; mobile/a11y 1 ; intégration 1,5 ; tests 1,5 ; sécurité/PR 0,5. Chemin critique : production des clips détourés. Le chantier jetons du §6 (étapes 1 à 8) n'est pas compris, à chiffrer.

## 6. Changements à faire, dans l'ordre (rien n'est fait)

1. Décisions de David (questions ci-dessous), avant tout code.
2. Jetons : `@theme` unique (§1), renommages E3, suppression de `tailwind.config.mjs`, confirmation de E10 sur preview.
3. Suppressions hors palette : E1, E6, E7 (#7a190f, #861b10), E11 ; décision E2.
4. Boutons : `.btn-primary` et `.btn-secondary` pilotés par `--encre` ; fin du dégradé rouge.
5. Cartes : remplacer `relief-panel`, `relief-1`, `relief-2` ; retirer dégradés et glows (E4, E8).
6. Header (sans `fiber-pulse`, logo sombre) et Footer (E12).
7. Textes rouges vers `--rouge-texte` (E5, E6) ; onglets en une encre (E9).
8. Échelle typographique en variables (§4).
9. Immersion : `data-encre` par plan, ton `'apres'`, carte nuit opaque en haut à gauche, horloge, fond nuit (E13 à E15).
10. Moteur à calques : timeline en tableau, canvas, cadre 112 %, préchargement (§5).
11. Écran CTA et page contact selon §3.
12. Mobile, reduced-motion, sans JS ; `inert` arbitré.
13. Script de contrôle des contrastes (jetons x fonds) ajouté aux garde-fous, puis `check_offres`, passe sécurité, PR (jamais de push sur `main`).

## Décisions de David (18/12/2026)

- Le récit de Julien vit sur l'**accueil**.
- L'accueil et le récit **restent en thème clair** (fond crème #FAF7F2, texte nuit #070D18 : 18,2). Le reste du site suit la charte v2 nuit.
- Encres sur crème (contraste WCAG calculé) : bleu texte **#1A6FA3** (5,11) ; bleu #3B97D3 (3,0) seulement en formes et titres ≥ 24 px ; rouge #9E2114 en texte (7,33), jamais #D65744 sur clair (3,7) ; vert #188708 (4,36) en titres ≥ 24 px et formes. Toujours une seule encre par écran.
- Scène 2 : Julien répond sur son smartphone.
- Par défaut, sauf avis contraire : logo exempté de la règle d'encre, titres en Playfair, comète du header gardée, horloge retirée.

## Questions pour David (historique)

1. Le récit vit-il sur /pme/ (état actuel) ou sur l'accueil ? L'accueil ne l'importe pas.
2. Thème : accueil et /pme/ restent clairs (crème, hors charte v2) ou passent en nuit ? Si clair reste : valider le « bleu texte sur clair » (#1a6fa3, 5,11).
3. Retirer la comète `fiber-pulse` du header (charte : lueur réservée à l'Anneau) ?
4. Logo exempté de la règle d'une encre (son A bleu et son swoosh rouge coexistent) ?
5. Titres en Playfair (site, storyboard) ou Space Grotesk (charte §3.4) ?
6. Garder l'horloge du récit (déjà codée) et l'ajouter au storyboard ?
