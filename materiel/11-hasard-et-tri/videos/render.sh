#!/bin/sh
# render.sh [l|h] [Scène ...]
#   Rend chaque scène deux fois (avec et sans texte), dans l'image Manim
#   figée, avec la police versionnée dans fonts/. Puis encode pour le web
#   (H.264, yuv420p, sans son, faststart), tire une affiche par vidéo et
#   vérifie que les deux versions ont le même nombre d'images.
#   l = 480p (essais), h = 1080p (final). 30 images par seconde.
#   Appelé par generate-videos.sh, à la racine du dépôt.
set -eu
cd "$(dirname "$0")"
IMAGE=manimcommunity/manim@sha256:af29da8765a26ab1f9f1d61d401e95d50520753634ed8e343fd5c05283a459e7
Q=${1:-l}
[ $# -gt 0 ] && shift
ALL="TriParSelection TriABulles TriRapide"
SCENES=${*:-$ALL}
case $Q in
  l) RES=854,480; H=480 ;;
  h) RES=1920,1080; H=1080 ;;
  *) echo "Qualité inconnue : $Q (l ou h)"; exit 1 ;;
esac
for tool in docker ffmpeg ffprobe bc; do
  command -v $tool >/dev/null || { echo "$tool est nécessaire."; exit 1; }
done

slug() {
  case $1 in
    TriParSelection) echo tri-par-selection ;;
    TriABulles) echo tri-a-bulles ;;
    TriRapide) echo tri-rapide ;;
  esac
}

frames() {
  ffprobe -v error -select_streams v:0 -count_frames \
    -show_entries stream=nb_read_frames -of csv=p=0 "$1"
}

# Un rendu complet repart d'un dossier vide : rien d'un ancien rendu ne doit
# être publié par generate-videos.sh
if [ "$SCENES" = "$ALL" ]; then rm -rf "out-$H"; fi
mkdir -p "out-$H"
for sc in $SCENES; do
  for t in 1 0; do
    docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e VIDEO_TEXT=$t -v "$PWD":/manim \
      -v "$PWD/fonts":/usr/share/fonts/truetype/atkinson:ro "$IMAGE" \
      manim -r $RES --fps 30 --disable_caching -o "$sc-texte$t" tris.py "$sc" \
      > "log-$sc-$t.txt" 2>&1 \
      || { echo "Échec du rendu : $sc, texte $t (voir log-$sc-$t.txt)"; exit 1; }
    if grep -q "not in" "log-$sc-$t.txt"; then
      echo "Police remplacée dans $sc (voir log-$sc-$t.txt)"; exit 1
    fi
    name=$(slug "$sc")
    [ "$t" = 0 ] && name="$name-sans-texte"
    ffmpeg -v error -y -i "media/videos/tris/${H}p30/$sc-texte$t.mp4" \
      -c:v libx264 -preset veryslow -tune animation -crf 26 -g 300 \
      -pix_fmt yuv420p -an -movflags +faststart "out-$H/$name.mp4"
    ffmpeg -v error -y -ss 1.5 -i "out-$H/$name.mp4" -frames:v 1 -q:v 3 "out-$H/$name.jpg"
  done
  a=$(frames "out-$H/$(slug "$sc").mp4")
  b=$(frames "out-$H/$(slug "$sc")-sans-texte.mp4")
  [ "$a" = "$b" ] || { echo "$sc : $a images avec texte, $b sans texte"; exit 1; }
  echo "$sc : $a images ($(echo "scale=1; $a / 30" | bc) s), identiques dans les deux versions."
done
ls -l "out-$H"
