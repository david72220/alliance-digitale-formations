#!/bin/bash
# Jeu téléphone du récit : N images par clip, recadrage portrait LxH autour d'un centre x propre à chaque clip (Julien jamais coupé), AVIF SVT-AV1.
# Usage : reencoder-accueil-tel.sh <dossier des V-*-geste.mp4> <dossier sortie> [N=60] [CRF=26] [L=432] [H=720]
set -euo pipefail
src="$1"; out="$2"; n="${3:-60}"; crf="${4:-26}"; L="${5:-432}"; H="${6:-720}"
# Centre x du recadrage, en pixels de la source 1280×720.
centre() { case "$1" in s1b) echo 640;; s2a|s2b) echo 480;; s3a|s3b) echo 485;; esac; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
total_ko=0
for nom in s1b s2a s2b s3a s3b; do
  video="$src/V-$(echo "${nom:0:2}" | tr 's' 'S')${nom:2}-geste.mp4"
  cx=$(centre "$nom")
  x=$(( cx - 432 / 2 ))
  rm -f "$tmp"/*.png
  # Recadrage dans la source (432×720 autour du centre), puis mise à l'échelle LxH.
  ffmpeg -v error -nostdin -i "$video" -vf "crop=432:720:$x:0,scale=$L:$H:flags=lanczos" "$tmp/%03d.png"
  total=$(ls "$tmp" | grep -c '\.png$')
  rm -rf "${out:?}/$nom"; mkdir -p "$out/$nom"
  for ((i = 0; i < n; i++)); do
    k=$(( (i * (total - 1) + (n - 1) / 2) / (n - 1) + 1 ))
    ffmpeg -v error -nostdin -y -i "$tmp/$(printf '%03d' "$k").png" -c:v libsvtav1 -crf "$crf" -preset 6 -pix_fmt yuv420p \
      -svtav1-params lookahead=0 "$out/$nom/$(printf '%03d' $((i + 1))).avif" 2>/dev/null
  done
  ko=$(( $(stat -f%z "$out/$nom"/*.avif | paste -sd+ - | bc) / 1024 )); total_ko=$(( total_ko + ko ))
  echo "$nom : centre $cx, $n sorties ${L}x${H}, $ko Ko"
done
echo "total : $total_ko Ko"
