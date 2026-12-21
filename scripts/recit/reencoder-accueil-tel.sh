#!/bin/bash
# Jeu téléphone du récit : N images par clip, recadrage autour de Julien (jamais coupé), hauteur source 720, AVIF SVT-AV1.
# S1 et S3 : portrait 432×720. S2 : plan large 640×720 (Julien et la consultante), affiché en largeur sur fond assombri.
# Usage : reencoder-accueil-tel.sh <dossier des V-*-geste.mp4> <dossier sortie> [N=60] [CRF=26] [clips="s1b s2a s2b s3a s3b"]
# Lancer au premier plan : en arrière-plan, macOS bride l'encodage.
set -euo pipefail
src="$1"; out="$2"; n="${3:-60}"; crf="${4:-26}"; clips="${5:-s1b s2a s2b s3a s3b}"
# Largeur et centre x du recadrage, en pixels de la source 1280×720.
cadre() { case "$1" in s1b) echo "432 640";; s2a|s2b) echo "640 630";; s3a|s3b) echo "432 485";; esac; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for nom in $clips; do
  video="$src/V-$(echo "${nom:0:2}" | tr 's' 'S')${nom:2}-geste.mp4"
  read -r l cx <<< "$(cadre "$nom")"
  rm -f "$tmp"/*.png
  ffmpeg -v error -nostdin -i "$video" -vf "crop=$l:720:$(( cx - l / 2 )):0" "$tmp/%03d.png"
  total=$(ls "$tmp" | grep -c '\.png$')
  rm -rf "${out:?}/$nom"; mkdir -p "$out/$nom"
  for ((i = 0; i < n; i++)); do
    k=$(( (i * (total - 1) + (n - 1) / 2) / (n - 1) + 1 ))
    ffmpeg -v error -nostdin -y -i "$tmp/$(printf '%03d' "$k").png" -c:v libsvtav1 -crf "$crf" -preset 6 -pix_fmt yuv420p \
      -svtav1-params lookahead=0 "$out/$nom/$(printf '%03d' $((i + 1))).avif" 2>/dev/null
  done
  echo "$nom : ${l}x720 centre $cx, $n sorties, $(( $(stat -f%z "$out/$nom"/*.avif | paste -sd+ - | bc) / 1024 )) Ko"
done
