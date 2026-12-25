#!/usr/bin/env bash
# Fabrique les deux videos de la seance 10, de la narration au MP4 publie.
#
# 1. Piper synthetise la narration (narration.py) et mesure chaque segment.
# 2. Manim anime chaque video au rythme de sa narration, sous-titres compris.
# 3. Les MP4 sont copies dans ce dossier. Ils ne sont pas references dans le cours.
#
# Tout tourne dans Docker : rien a installer sur la machine. Les paquets Piper
# et la voix sont telecharges une fois dans build/, ignore par Git.
#
# Usage : ./fabriquer-videos.sh            (1080p, pour publier)
#         BROUILLON=1 ./fabriquer-videos.sh (540p, pour relire la mise en page)

set -euo pipefail

cd "$(dirname "$0")"
HERE=$(pwd)
BUILD="$HERE/build"
DOCS="$HERE"
VOICE=fr_FR-siwis-medium
VOICE_URL=https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/siwis/medium
USER_ARGS=(-u "$(id -u):$(id -g)" -e HOME=/tmp)

mkdir -p "$BUILD/piper" "$BUILD/voix"

if [ ! -d "$BUILD/piper/piper" ]; then
	docker run --rm "${USER_ARGS[@]}" -v "$BUILD/piper:/p" python:3.12-slim \
		pip install -q --target /p piper-tts
fi
for file in "$VOICE.onnx" "$VOICE.onnx.json"; do
	[ -f "$BUILD/voix/$file" ] || curl -sSL -o "$BUILD/voix/$file" "$VOICE_URL/$file"
done

docker run --rm "${USER_ARGS[@]}" -e PYTHONPATH=/p \
	-v "$BUILD/piper:/p" -v "$HERE:/w" -w /w python:3.12-slim \
	python synthetiser.py "build/voix/$VOICE.onnx"

for scene in "sequence.py LireUnDiagrammeDeSequence" \
	"exceptions.py UneExceptionRemonteLesAppels"; do
	# shellcheck disable=SC2086
	docker run --rm "${USER_ARGS[@]}" -e BROUILLON="${BROUILLON:-}" \
		-v "$HERE:/manim" -w /manim manimcommunity/manim:stable \
		manim --media_dir build/media $scene
done

if [ -z "${BROUILLON:-}" ]; then
	cp build/media/videos/sequence/1080p30/LireUnDiagrammeDeSequence.mp4 \
		"$DOCS/lire-un-diagramme-de-sequence.mp4"
	cp build/media/videos/exceptions/1080p30/UneExceptionRemonteLesAppels.mp4 \
		"$DOCS/une-exception-remonte-les-appels.mp4"
	echo "Videos copiees dans $DOCS"
fi
