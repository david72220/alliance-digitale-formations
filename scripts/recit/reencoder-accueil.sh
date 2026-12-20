#!/bin/bash
# Séquences du récit de l'accueil depuis les vidéos sources : N images par clip (réparties sur toute la vidéo), AVIF (AV1, SVT) au CRF donné.
# Usage : reencoder-accueil.sh <dossier des V-*-geste.mp4> <dossier sortie> [N=120] [CRF=30] [clips="s1b s2a s2b s3a s3b"]
# lookahead=0 : sans lui, SVT-AV1 met une minute par image fixe.
set -euo pipefail
src="$1"; out="$2"; n="${3:-120}"; crf="${4:-30}"; clips="${5:-s1b s2a s2b s3a s3b}"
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
    ffmpeg -v error -nostdin -y -i "$tmp/$(printf '%03d' "$k").png" -c:v libsvtav1 -crf "$crf" -preset 6 -pix_fmt yuv420p \
      -svtav1-params lookahead=0 "$out/$nom/$(printf '%03d' $((i + 1))).avif" 2>/dev/null
  done
  echo "$nom : $total images source, $n sorties, $(du -sk "$out/$nom" | cut -f1) Ko"
done
