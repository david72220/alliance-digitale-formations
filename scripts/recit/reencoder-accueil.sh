#!/bin/bash
# Réduit les séquences du récit de l'accueil : 120 → N images par clip, WebP qualité Q.
# Usage : reencoder-accueil.sh <dossier clips source> <dossier sortie> [N=72] [Q=60]
set -euo pipefail
src="$1"; out="$2"; n="${3:-72}"; q="${4:-60}"
for clip in "$src"/*/; do
  nom="$(basename "$clip")"
  mkdir -p "$out/$nom"
  total=$(ls "$clip" | grep -c '\.webp$')
  for ((i = 0; i < n; i++)); do
    k=$(( (i * (total - 1) + (n - 1) / 2) / (n - 1) + 1 ))
    dwebp -quiet "$clip$(printf '%03d' "$k").webp" -o "$out/.tmp.png"
    cwebp -quiet -q "$q" -m 6 "$out/.tmp.png" -o "$out/$nom/$(printf '%03d' $((i + 1))).webp"
  done
  echo "$nom : $n images, $(du -sk "$out/$nom" | cut -f1) Ko"
done
rm -f "$out/.tmp.png"
