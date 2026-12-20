#!/bin/bash
# Séquences du récit de l'accueil depuis les vidéos sources : N images par clip (réparties sur toute la vidéo), WebP qualité Q.
# Usage : reencoder-accueil.sh <dossier des V-*-geste.mp4> <dossier sortie> [N=120] [Q=75] [clips="s1b s2a s2b s3a s3b"]
set -euo pipefail
src="$1"; out="$2"; n="${3:-120}"; q="${4:-75}"; clips="${5:-s1b s2a s2b s3a s3b}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for nom in $clips; do
  video="$src/V-$(echo "${nom:0:2}" | tr 's' 'S')${nom:2}-geste.mp4"
  rm -f "$tmp"/*.png
  ffmpeg -v error -i "$video" "$tmp/%03d.png"
  total=$(ls "$tmp" | grep -c '\.png$')
  rm -rf "${out:?}/$nom"; mkdir -p "$out/$nom"
  for ((i = 0; i < n; i++)); do
    k=$(( (i * (total - 1) + (n - 1) / 2) / (n - 1) + 1 ))
    cwebp -quiet -q "$q" -m 6 "$tmp/$(printf '%03d' "$k").png" -o "$out/$nom/$(printf '%03d' $((i + 1))).webp"
  done
  echo "$nom : $total images source, $n sorties, $(du -sk "$out/$nom" | cut -f1) Ko"
done
