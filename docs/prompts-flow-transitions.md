# Prompts Flow (Veo) — transitions entre les scènes de l'accueil

Outil : Google Flow, mode **Frames to Video** (image de début + image de fin). Format **16:9**, durée **8 s**, sans son (le site les lit muettes).

Version 2 (14/12/2026) : décor = bureau vitré de la dirigeante sur l'open space de sa PME.

## Images à donner

| Scène | Fichier |
|---|---|
| 02 — 19 h, dernière au bureau | `~/Downloads/alliance-dirigeante/v2/` image 02 |
| 03 — tri, le matin | `v2/` image 03 |
| 04 — assistant | `v2/` image 04 |
| 05 — le client rappelle | `v2/` image 05 |
| 06 — café | `v2/` image 06 |
| 07 — départ (rue, inchangée) | `~/Downloads/alliance-dirigeante/Gemini_Generated_Image_ef9zvhef9zvhef9z.jpeg` |

## Mode d'emploi

1. Générer d'abord les scènes 02 à 06 de la version 2 (`docs/prompts-gemini-dirigeante.md`).
2. Pour chaque transition : image de début, image de fin, coller le prompt (en anglais : Veo le suit mieux).
3. Refaire si : visage ou tenue qui change, décor qui se déforme (vitre, fenêtre, bureau), collègue au visage net et déformé, coupure de plan, texte ou logo qui apparaît, mouvement saccadé.
4. Télécharger en meilleure qualité (1080p si proposé), nommer `t1.mp4` … `t5.mp4`, déposer dans `~/Downloads/alliance-dirigeante/transitions/`.

## Consigne commune (à la fin de chaque prompt)

> One continuous shot, no cuts, no fades. Same woman throughout: same face, glasses, hair, navy sweater, white collar, beige trousers. Same room throughout: a manager's office with a full-height glass partition opening onto a small-company open space, a window onto pale stone facades, light wood desk. Colleagues behind the glass stay out of focus, seen from behind or far away. Realistic documentary footage, natural light, subtle film grain, calm and smooth camera motion. No text, no logos, no screens with readable content.

## t1.mp4 — scène 02 → 03 : la nuit devient matin

> Time-lapse feeling: the night outside the window slowly turns into soft morning daylight, the desk lamp switches off, and the dark empty open space behind the glass lights up as blurred colleagues arrive at their desks. The woman lifts her head, stands up, rolls up her sleeves and starts sorting the paper piles into labeled archive boxes and binders; the mess visibly shrinks. Slow gentle dolly-in.

## t2.mp4 — scène 03 → 04 : elle s'installe à l'ordinateur

> The woman places the last binder on the low shelf, sits down at the now tidy desk, opens a laptop and starts typing; she reads the screen with a slight smile of surprise. Behind the glass, the team works, out of focus. Late-morning daylight. Slow lateral camera move following her.

## t3.mp4 — scène 04 → 05 : le téléphone sonne

> The woman's phone rings on the desk; she picks it up, stands and walks to the window while talking, taking a printed signed quote in her hand, smiling broadly. Behind the glass, a blurred colleague gives her a thumbs-up. Afternoon sun patches on the wall. Smooth camera pan following her to the window.

## t4.mp4 — scène 05 → 06 : le point café

> The woman ends the call, puts the phone in her pocket and walks to the small round wooden table by the window, where a man in his fifties, seen from behind, is sitting with two cups of coffee; she sits down, opens a notebook and they start talking in a relaxed way. Soft afternoon light, open space blurred behind the glass. Slow camera arc around the table.

## t5.mp4 — scène 06 → 07 : elle rentre

> The man stands up and leaves through the glass door; the woman closes her notebook, takes her coat and bag, walks through the open space waving goodbye to blurred colleagues, and steps out of the building into a quiet street with pale stone facades in warm golden late-afternoon light, locking the glass door with a smile. Camera follows her in one continuous move from the office to the street.
