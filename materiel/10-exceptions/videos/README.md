# Vidéos de la séance 10

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Deux vidéos courtes reprennent la première théorie de la séance 10. Elles ne
sont pas référencées dans le cours. Elles suivent ses étapes :

- _Lire un diagramme de séquence_, à l'étape 2 : le fil rouge avec `4.5`, appels
  et valeurs rendues ;
- _Une exception remonte les appels_, à l'étape 3 : le même programme avec
  `abc`, la trace, puis le `try` / `catch`.

Elles ne remplacent pas la présentation en classe. Elles servent à qui veut
revoir le chemin d'une exception avant l'atelier ou avant l'oral.

## Les choix, et ce qui les fonde

| Choix                                                                        | Raison                                                                                                                                                                                                                               |
| :--------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deux vidéos de moins de deux minutes, plutôt qu'une longue                   | L'engagement chute nettement au-delà de six minutes (Guo et al., 2014). Le principe de segmentation (Mayer, 2021) : un morceau par idée, la personne choisit quand passer au suivant                                                 |
| La première vidéo n'a pas d'exception                                        | Préentraînement (Mayer, 2021) : les trois symboles sont connus avant que la seconde vidéo s'en serve. La seconde reprend exactement les mêmes colonnes                                                                               |
| Une voix qui explique, pas du texte à l'écran                                | Principe de modalité (Mayer, 2021) : l'image et la parole passent par deux canaux, l'image et le texte écrit se disputent le même                                                                                                    |
| Des sous-titres incrustés malgré tout                                        | L'accessibilité les impose (WCAG 2.2, critère 1.2.2). Avec des images, ajouter le texte écrit à la narration n'a pas d'effet significatif, ni positif ni négatif (Adesope et Nesbit, 2012). Ils servent aussi à qui regarde sans son |
| Sous-titres : deux lignes de 42 caractères au plus, coupés entre les phrases | Les règles professionnelles de sous-titrage en français (Netflix, 42 caractères par ligne). Un bloc porte une idée entière : jamais un mot seul sur une ligne                                                                        |
| La ligne de code surlignée au moment où sa flèche se dessine                 | Signalisation et contiguïté temporelle (Mayer, 2021) : la personne n'a pas à chercher quelle ligne correspond à quelle flèche                                                                                                        |
| Fond blanc, aucune musique, aucun logo animé                                 | Principe de cohérence (Mayer, 2021) : tout ce qui n'explique rien coûte de l'attention. Les vidéos les plus regardées sont aussi les plus sobres (Guo et al., 2014)                                                                  |
| Le rouge réservé à l'exception, toujours doublé d'une croix et d'un libellé  | Effet de Von Restorff : l'élément isolé est celui qu'on retient. WCAG 2.2, critère 1.4.1 : la couleur ne porte jamais seule l'information, pour qui ne distingue pas le rouge                                                        |
| Contrastes : texte 16:1, appels et texte secondaire 6.4:1, exception 5.6:1   | Au-dessus du minimum de 4.5:1 de WCAG 2.2 (critère 1.4.3). Aucun clignotement (critère 2.3.1)                                                                                                                                        |
| Les mêmes conventions que le support, les diapositives et les cartes         | Loi de Jakob : on comprend vite ce qui ressemble à ce qu'on connaît. Mêmes programmes, mêmes sorties, mêmes symboles                                                                                                                 |
| Le vouvoiement et un ton direct                                              | Principe de personnalisation (Mayer, 2021) : un style conversationnel aide plus qu'un style impersonnel                                                                                                                              |
| Chaque vidéo finit par une question, vidéo sur pause                         | Apprentissage génératif (Fiorella et Mayer, 2016) : prédire puis vérifier fixe mieux que regarder. Brame (2016) recommande d'associer chaque vidéo à une question                                                                    |

## Ce qui reste discutable

- **La voix est synthétique** (Piper, voix `fr_FR-siwis-medium`). Le principe de
  la voix (Mayer, 2021) préfère une voix humaine ; une étude plus récente ne
  trouve plus d'écart avec une synthèse moderne (Craig et Schroeder, 2017).
  C'est une seule étude. La voix a été vérifiée en la faisant transcrire par
  Whisper : `main` et `readGrade` sont reconnus, mais l'intonation reste plate.
  Pour réenregistrer avec votre voix, lisez les textes de
  `materiel/10-exceptions/videos/narration.py` et remplacez les fichiers de
  `build/<video>/` : l'animation se cale sur la durée de chaque segment.
- **Les vidéos n'ont pas été testées avec des personnes**. Le débriefing de
  l'atelier peut dire si quelqu'un les a regardées, et à quoi elles ont servi.

## Les refaire

Les sources sont dans `materiel/10-exceptions/videos/` : `narration.py` pour le
texte, `sequence.py` et `exceptions.py` pour les animations, `commun.py` pour la
mise en page. `./fabriquer-videos.sh` refait tout dans Docker, de la synthèse
vocale aux deux MP4 de ce dossier.

## Sources

- Adesope, O. O. et Nesbit, J. C. (2012). _Verbal Redundancy in Multimedia
  Learning Environments: A Meta-Analysis_. Journal of Educational Psychology,
  104(1), 250-263.
- Brame, C. J. (2016). _Effective Educational Videos: Principles and Guidelines
  for Maximizing Student Learning from Video Content_. CBE - Life Sciences
  Education, 15(4), es6.
- Craig, S. D. et Schroeder, N. L. (2017). _Reconsidering the Voice Effect When
  Learning from a Virtual Human_. Computers & Education, 114, 193-205.
- Fiorella, L. et Mayer, R. E. (2016). _Eight Ways to Promote Generative
  Learning_. Educational Psychology Review, 28(4), 717-741.
- Guo, P. J., Kim, J. et Rubin, R. (2014). _How Video Production Affects Student
  Engagement: An Empirical Study of MOOC Videos_. Proceedings of the First ACM
  Conference on Learning @ Scale (L@S '14), 41-50.
- Mayer, R. E. (2021). _Multimedia Learning_ (3e éd.). Cambridge University
  Press.
- W3C (2023). _Web Content Accessibility Guidelines (WCAG) 2.2_,
  [critères 1.2.2, 1.4.1, 1.4.3 et 2.3.1](https://www.w3.org/TR/WCAG22/).
- [Laws of UX](https://lawsofux.com/) : effet de Von Restorff, loi de Jakob.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
