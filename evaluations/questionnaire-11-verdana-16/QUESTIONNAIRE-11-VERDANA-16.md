---
title: "[ProgIM1 2026-2027]"
subtitle:
  "Questionnaire de la séance 11 - Hasard, tri et code secret, étape 4 — version
  Verdana 16"
lang: "fr"
geometry: "top=2cm, bottom=2cm, left=2cm, right=2cm"
fontsize: "11pt"
papersize: "a4"
header-includes: |
  \usepackage{fancyhdr}

  \renewcommand{\familydefault}{\sfdefault}
  \linespread{1.5}
  \AtBeginDocument{\fontsize{16}{24}\selectfont}

  \newcommand{\institution}{HEIG-VD}
  \newcommand{\coursename}{Programmation 1 (ProgIM1)}
  \newcommand{\session}{À rendre au début de la séance 12}

  \pagestyle{fancy}
  \fancyhead[L]{\institution}
  \fancyhead[R]{Nom :\hspace{4cm}}
  \fancyfoot[LO,LE]{\coursename}
  \fancyfoot[CO,CE]{\thepage}
  \fancyfoot[RO,RE]{\session}
  \renewcommand{\footrulewidth}{0.4pt}

  \newcommand{\nametable}{%
    \begin{center}%
      \renewcommand{\arraystretch}{2}%
      \setlength{\tabcolsep}{10pt}%
      \begin{tabular}{ l p{8cm} }%
        Prénom : & \\%
        \hline%
        Nom : & \\%
        \hline%
      \end{tabular}%
    \end{center}%
  }

  \newcommand{\answerbox}[1]{%
    \begin{center}%
    \fbox{\parbox[t][#1][t]{0.97\textwidth}{~}}%
    \end{center}%
  }
---

<!--
Version du questionnaire 11 en police sans-serif agrandie (Verdana, taille 16,
interligne 1.5), pour les personnes qui en ont besoin. Mêmes questions que
../questionnaire-11/QUESTIONNAIRE-11.md : toute modification du contenu doit
être reportée dans les deux fichiers.

Générer le PDF depuis la racine du dépôt :

```sh
./generate-evaluations.sh
```
-->

```{=latex}
\nametable
```

## Consignes

- Remplissez ce questionnaire **à la main**, chez vous, et rendez-le **au début
  de la séance 12**.
- Il ne s'agit pas de réciter le cours. Répondez avec vos mots, à partir de ce
  que vous avez programmé. Une réponse incomplète mais sincère vaut mieux qu'une
  réponse parfaite recopiée.
- Le questionnaire est **validé** s'il est rendu à temps et si chaque question a
  une réponse réfléchie. _"Je ne sais pas, voici ce que j'ai essayé"_ est une
  réponse valable. Il compte pour 2,5% de la note.
- Vous pouvez relire le support et votre code. Les questions de l'oral
  ressembleront à celles-ci, sans support : c'est aussi un entraînement.

## Partie 1 - Raisonner sur votre programme

### Question 1

Une personne a oublié de retirer `new Random(42)` de son jeu. Elle joue deux
parties, quitte, relance le programme et rejoue. Quels codes rencontre-t-elle,
dans quel ordre ? Comment une autre personne qui connaît la graine pourrait-elle
en profiter ?

```{=latex}
\answerbox{7cm}
```

### Question 2

Dans `generateSecret`, une personne écrit `random.nextInt(0, 6)` au lieu de
`random.nextInt(1, 7)`. Avec la graine `42`, son premier code est `2 3 0 2`.
Que se passe-t-il quand elle joue cette partie ? Sans la graine, verrait-elle ce
bug à chaque partie ? Pourquoi un bug lié au hasard est-il plus difficile à
trouver qu'un autre ?

```{=latex}
\answerbox{9cm}
```

### Question 3

Après trois parties gagnées, en 3, 5 et 7 essais, une personne appelle
`printScores(scores, 10)` au lieu de `printScores(scores, count)`. Qu'affiche
son jeu ? Expliquez pourquoi `printScores` a besoin de `count`.

```{=latex}
\answerbox{7cm}
```

### Question 4

Le classement est `2 4 5`. La personne gagne une nouvelle partie en 3 essais.
Son jeu appelle `sortBySelection(scores, count)`, corrigé pour ne trier que les
`count` premières cases (partie 4.3). Écrivez les quatre premières cases de
`scores` juste avant cet appel, puis après chaque passage du tri. Qu'affiche
ensuite `printScores` ?

```{=latex}
\answerbox{9cm}
```

### Question 5

Voici les cartes `7 3 5 2 8 4 6 9`, après le premier, puis après le deuxième
passage d'un tri que vous n'avez pas vu en classe :

```text
[7, 3, 5, 9, 8, 4, 6, 2]
[7, 6, 5, 9, 8, 4, 3, 2]
```

Que garantit un passage de ce tri ? À quel tri du cours ressemble-t-il, et
qu'est-ce qui change ? Dans quel ordre les cartes seront-elles à la fin ?

```{=latex}
\answerbox{9cm}
```

## Partie 2 - Revenir sur votre manière de travailler

### Question 6

Au moment du bug des zéros (partie 4.2 de l'étape 4), qu'aviez-vous prédit ?
Qu'avez-vous vu ? Qu'est-ce qui vous a fait comprendre d'où venaient les zéros ?
La graine `42` vous a-t-elle servi ailleurs ? Où ?

```{=latex}
\answerbox{10cm}
```

### Question 7

Où en est votre code secret ?

- [ ] Partie 1 : tirer le code au hasard
- [ ] Partie 2 : une partie dans une fonction
- [ ] Partie 3 : rejouer à la demande
- [ ] Partie 4 : garder un classement trié
- [ ] La graine est retirée
- [ ] Partie 5 : `Arrays.sort` (facultative)

Si une partie ne fonctionne pas encore, décrivez ce qui se passe quand vous
l'exécutez.

```{=latex}
\answerbox{6cm}
```

### Question 8

Écrivez une question précise que vous vous posez encore sur le hasard ou sur
les tris. _"Je n'ai rien compris"_ n'est pas une question précise ; _"pourquoi
le tri à bulles continue-t-il alors que les cartes sont déjà triées ?"_ en
est une.

```{=latex}
\answerbox{5cm}
```

### Question 9

Avez-vous utilisé une aide extérieure (une personne, un site, un outil
d'intelligence artificielle) pour l'étape 4 ou pour ce questionnaire ? Si oui :
quand, pour quoi faire, et comment. Si non, écrivez-le.

```{=latex}
\answerbox{5cm}
```
