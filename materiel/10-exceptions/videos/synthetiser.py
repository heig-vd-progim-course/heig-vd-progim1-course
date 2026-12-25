"""Synthetise la narration avec Piper et mesure la duree de chaque segment.

Usage (dans un conteneur ou piper-tts est installe) :
    python synthetiser.py chemin/vers/voix.onnx

Produit build/<video>/<segment>.wav et build/<video>.json.
"""

import json
import pathlib
import sys
import wave

from piper import PiperVoice
from piper.config import SynthesisConfig

from narration import VIDEOS, spoken

HERE = pathlib.Path(__file__).parent
BUILD = HERE / "build"


def main():
    voice = PiperVoice.load(sys.argv[1])
    # Un debit un peu plus lent que celui par defaut : le public decouvre
    settings = SynthesisConfig(length_scale=1.1)
    for name, segments in VIDEOS.items():
        folder = BUILD / name
        folder.mkdir(parents=True, exist_ok=True)
        durations = {}
        for key, text in segments.items():
            path = folder / f"{key}.wav"
            with wave.open(str(path), "wb") as wav:
                voice.synthesize_wav(spoken(text), wav, syn_config=settings)
            with wave.open(str(path), "rb") as wav:
                duration = wav.getnframes() / wav.getframerate()
            durations[key] = {"text": text, "duration": round(duration, 3)}
            print(f"{name}/{key} {duration:5.1f} s")
        (BUILD / f"{name}.json").write_text(
            json.dumps(durations, ensure_ascii=False, indent=1), encoding="utf-8"
        )
        total = sum(d["duration"] for d in durations.values())
        print(f"{name} : {total:.0f} s de narration")


if __name__ == "__main__":
    main()
