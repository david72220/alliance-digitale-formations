#!/bin/bash
# Jeu téléphone du récit : moins d'images par clip, personnages jamais coupés, hauteur source 720, AVIF SVT-AV1.
# S1 et S3 : portrait 432×720 autour de Julien. S2 : plan large 1072×720 (consultante, Julien et David), affiché en largeur sur fond assombri.
# Usage : reencoder-accueil-tel.sh <dossier des vidéos> <dossier sortie> [CRF=26, 30 pour la S2] [clips="s1b s2a s2b s3a s3b"]
# Refaire un clip : mêmes coupes que reencoder-accueil.sh ; reporter n dans Recit.astro (tel.ns).
# Lancer au premier plan : en arrière-plan, macOS bride l'encodage.
set -euo pipefail
src="$1"; out="$2"; crf="${3:-}"; clips="${4:-s1b s2a s2b s3a s3b}"
# Vidéo, première et dernière image gardées (index depuis 0), nombre d'images en sortie, CRF, filtre (crop=largeur:hauteur:x:y).
reglage() { case "$1" in
  s1b) echo "V-S1b-geste.mp4 0 239 60 26 crop=432:720:424:0";;
  s2a) echo "V-S2a-david.mp4 0 198 67 30 crop=1072:720:190:0";;
  s2b) echo "V-S2b-david.mp4 0 142 72 30 crop=1072:720:88:0";;
  s3a) echo "V-S3a-geste.mp4 0 239 60 26 crop=432:720:269:0";;
  s3b) echo "V-S3b-geste.mp4 0 239 60 26 crop=432:720:269:0";;
esac; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for nom in $clips; do
  read -r video a b n q filtre <<< "$(reglage "$nom")"
  rm -f "$tmp"/*.png
  ffmpeg -v error -nostdin -i "$src/$video" -vf "$filtre" "$tmp/%03d.png"
  rm -rf "${out:?}/$nom"; mkdir -p "$out/$nom"
  for ((i = 0; i < n; i++)); do
    k=$(( a + (i * (b - a) + (n - 1) / 2) / (n - 1) + 1 ))
    ffmpeg -v error -nostdin -y -i "$tmp/$(printf '%03d' "$k").png" -c:v libsvtav1 -crf "${crf:-$q}" -preset 6 -pix_fmt yuv420p \
      -svtav1-params lookahead=0 "$out/$nom/$(printf '%03d' $((i + 1))).avif" 2>/dev/null &
    (( (i + 1) % 3 )) || wait
  done
  wait
  [ "$(ls "$out/$nom" | grep -c '^[0-9]*\.avif$')" -eq "$n" ] || { echo "$nom : images manquantes" >&2; exit 1; }
  echo "$nom : images $a à $b, $n sorties, $(du -sk "$out/$nom" | cut -f1) Ko"
done
