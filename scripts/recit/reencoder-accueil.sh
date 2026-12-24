#!/bin/bash
# Séquences du récit de l'accueil depuis les vidéos sources, en AVIF (AV1, SVT) au CRF donné.
# Usage : reencoder-accueil.sh <dossier des vidéos> <dossier sortie> [CRF=30] [clips="s1b s2a s2b s3a s3b"]
# Refaire un clip : remplacer la vidéo, ajuster sa ligne dans reglage(), lancer pour ce clip, reporter n dans Recit.astro.
# lookahead=0 : sans lui, SVT-AV1 met une minute par image fixe. Lancer au premier plan : en arrière-plan, macOS bride l'encodage.
set -euo pipefail
src="$1"; out="$2"; crf="${3:-30}"; clips="${4:-s1b s2a s2b s3a s3b}"
# Vidéo, première et dernière image gardées (index depuis 0), nombre d'images en sortie, filtre.
# s2a : la caméra zoome après l'image 200. s2b : coupure de plan à l'image 144.
reglage() { case "$1" in
  s1b) echo "V-S1b-geste.mp4 0 239 120 null";;
  s2a) echo "V-S2a-david.mp4 0 198 100 null";;
  s2b) echo "V-S2b-david.mp4 0 143 144 null";;
  s3a) echo "V-S3a-geste.mp4 0 239 120 null";;
  s3b) echo "V-S3b-geste.mp4 0 239 120 null";;
esac; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for nom in $clips; do
  read -r video a b n filtre <<< "$(reglage "$nom")"
  rm -f "$tmp"/*.png
  ffmpeg -v error -nostdin -i "$src/$video" -vf "$filtre" "$tmp/%03d.png"
  rm -rf "${out:?}/$nom"; mkdir -p "$out/$nom"
  for ((i = 0; i < n; i++)); do
    k=$(( a + (i * (b - a) + (n - 1) / 2) / (n - 1) + 1 ))
    ffmpeg -v error -nostdin -y -i "$tmp/$(printf '%03d' "$k").png" -c:v libsvtav1 -crf "$crf" -preset 6 -pix_fmt yuv420p \
      -svtav1-params lookahead=0 "$out/$nom/$(printf '%03d' $((i + 1))).avif" 2>/dev/null &
    (( (i + 1) % 3 )) || wait
  done
  wait
  [ "$(ls "$out/$nom" | grep -c '^[0-9]*\.avif$')" -eq "$n" ] || { echo "$nom : images manquantes" >&2; exit 1; }
  echo "$nom : images $a à $b, $n sorties, $(du -sk "$out/$nom" | cut -f1) Ko"
done
