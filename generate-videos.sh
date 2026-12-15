#!/usr/bin/env bash

# Genere les videos des seances a partir de leurs sources Manim, dans
# `materiel/NN-nom-de-la-seance/videos/`, quand elles ont un `render.sh` :
#   - `render.sh h` rend chaque scene en 1080p, avec et sans texte, dans une
#     image Docker de Manim figee, avec la police versionnee dans `fonts/` ;
#     puis l'encode pour le web avec ffmpeg (H.264, sans son, faststart) ;
#   - les MP4 et leurs affiches sont copies dans
#     `docs/01-seances/NN-nom-de-la-seance/videos/`, ou le support les montre ;
#   - les affiches des versions sans texte sont copiees dans
#     `presentations/NN-nom-de-la-seance/images/`, pour le PDF des diapositives.
#
# Les MP4 sont versionnes : le workflow GitHub n'a ni Manim ni ffmpeg.
# Necessite Docker, ffmpeg, ffprobe et bc. Comptez une dizaine de minutes par
# seance. Les videos de la seance 10, anterieures a ce script, se refont avec
# `materiel/10-exceptions/videos/fabriquer-videos.sh`.

set -euo pipefail

cd "$(dirname "$0")"

shopt -s nullglob

for script in materiel/*/videos/render.sh; do
	folder=$(dirname "$script")
	slug=$(basename "$(dirname "$folder")")
	echo "Rendu des videos de $slug..."
	"$script" h
	mkdir -p "docs/01-seances/$slug/videos" "presentations/$slug/images"
	cp "$folder"/out-1080/*.mp4 "$folder"/out-1080/*.jpg "docs/01-seances/$slug/videos/"
	cp "$folder"/out-1080/*-sans-texte.jpg "presentations/$slug/images/"
done

echo "Toutes les videos ont ete generees."
