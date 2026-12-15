# Vidéos de la séance 11 - Hasard et tri

Trois vidéos de tri (sélection, bulles, tri rapide) sur la main
`7 3 5 2 8 4 6 9` de pique, chacune en deux versions de même durée : avec une
phrase sous les cartes (support de cours), sans phrase (diapositives).

- `steps.py` : les événements de chaque tri, conformes au code Java du support,
  et les phrases qui les disent. `python3 steps.py` affiche les descriptions
  textuelles publiées sous les vidéos (WCAG 1.2.1).
- `cards.py` : les cartes et leurs états (en jeu, à sa place, pivot,
  estompée), jamais par la couleur seule.
- `base.py` : la scène commune (marqueurs, phrases, échanges).
- `tris.py` : les trois scènes.
- `render.sh` : le rendu dans Docker (Manim Community 0.22.1, image figée par
  son empreinte), puis l'encodage avec ffmpeg.
- `fonts/` : Atkinson Hyperlegible, du Braille Institute, sous licence SIL Open
  Font License 1.1 (`fonts/OFL.txt`).

Depuis la racine du dépôt :

```sh
./generate-videos.sh
```

Pour un essai rapide d'une scène, en 480p :

```sh
materiel/11-hasard-et-tri/videos/render.sh l TriRapide
```
