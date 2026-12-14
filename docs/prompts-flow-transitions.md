# Prompts Flow (Veo) — transitions entre les scènes de l'accueil

Outil : Google Flow, mode **Frames to Video** (image de début + image de fin). Format **16:9**, durée **8 s**, sans son (le site les lit muettes).

## Images à donner (dans `~/Downloads/alliance-dirigeante/`)

| Scène | Fichier Gemini |
|---|---|
| 02 — 19 h, devis | `Gemini_Generated_Image_xubtbpxubtbpxubt.jpeg` |
| 03 — tri | `Gemini_Generated_Image_fmi30mfmi30mfmi3.jpeg` |
| 04 — assistant | `Gemini_Generated_Image_mef1f4mef1f4mef1.jpeg` |
| 05 — relances | `Gemini_Generated_Image_1sw2az1sw2az1sw2.jpeg` |
| 06 — café | `Gemini_Generated_Image_fia5obfia5obfia5.jpeg` |
| 07 — départ | `Gemini_Generated_Image_ef9zvhef9zvhef9z.jpeg` |

## Mode d'emploi

1. Pour chaque transition : image de début, image de fin, coller le prompt (en anglais : Veo le suit mieux).
2. Refaire si : visage ou tenue qui change, coupure de plan, texte ou logo qui apparaît, mouvement saccadé.
3. Télécharger en meilleure qualité (1080p si proposé), nommer `t1.mp4` … `t5.mp4`, déposer dans `~/Downloads/alliance-dirigeante/transitions/`.

## Consigne commune (à la fin de chaque prompt)

> One continuous shot, no cuts, no fades. Same woman throughout: same face, glasses, hair, navy sweater, white collar, beige trousers. Realistic documentary footage, natural light, subtle film grain, calm and smooth camera motion. No text, no logos, no screens with readable content, no extra people unless described.

## t1.mp4 — scène 02 → 03 : la nuit devient matin

> Time-lapse feeling inside the same small office: the night outside the window slowly turns into soft morning daylight while the desk lamp switches off. The woman lifts her head, stands up, rolls up her sleeves and starts sorting the paper piles into labeled archive boxes and binders; the mess visibly shrinks. Slow gentle dolly-in.

## t2.mp4 — scène 03 → 04 : elle s'installe à l'ordinateur

> The woman places the last binder on the shelf, sits down at the now tidy desk, opens a laptop and starts typing; she reads the screen with a slight smile of surprise. Late-morning daylight. Slow lateral camera move following her.

## t3.mp4 — scène 04 → 05 : le téléphone sonne

> The woman's phone rings on the desk; she picks it up, stands and walks to the window while talking, taking a printed signed quote in her hand, smiling broadly. Afternoon sun patches on the wall. Smooth camera pan following her to the window.

## t4.mp4 — scène 05 → 06 : le point café

> The woman ends the call, puts the phone in her pocket and walks to a round wooden table where a man in his fifties, seen from behind, is sitting with two cups of coffee; she sits down, opens a notebook and they start talking in a relaxed way. Soft afternoon light. Slow camera arc around the table.

## t5.mp4 — scène 06 → 07 : elle rentre

> The man stands up and leaves the frame; the woman closes her notebook, takes her coat and bag, walks out through the office door into a quiet street with pale stone facades in warm golden late-afternoon light, and locks the glass door with a smile. Camera follows her from inside to the street in one continuous move.
