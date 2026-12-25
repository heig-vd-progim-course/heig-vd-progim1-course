---
title: "[ProgIM1 2026-2027]"
subtitle:
  "Questionnaire de la séance 10 - Exceptions et code secret, étape 3 — version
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
  \newcommand{\session}{À rendre au début de la séance 11}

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
Version du questionnaire 10 en police sans-serif agrandie (Verdana, taille 16,
interligne 1.5), pour les personnes qui en ont besoin. Mêmes questions que
../questionnaire-10/QUESTIONNAIRE-10.md : toute modification du contenu doit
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
  de la séance 11**.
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

Dans votre jeu, la personne tape `1`, puis `x` au deuxième chiffre, puis `3`.
Décrivez le chemin de l'exception, fonction par fonction : où naît-elle, par
quelles fonctions passe-t-elle, et où s'arrête-t-elle ? Le `1` déjà tapé est-il
perdu ? Si cela vous aide, dessinez le diagramme de séquence.

```{=latex}
\answerbox{10cm}
```

### Question 2

Une personne de votre classe n'a pas écrit `readDigit`. Elle a mis un `try`
autour de **tout** le corps de la boucle de jeu, dans `main`, avec un
`catch (NumberFormatException e)` qui affiche le message. Elle tape `1`, `2`,
puis `x`. Que voit-elle à l'écran ensuite ? Que devient sa proposition, et
l'essai est-il compté ? Comparez avec votre jeu.

```{=latex}
\answerbox{9cm}
```

### Question 3

Une autre personne propose de remplacer `catch (NumberFormatException e)` par
`catch (Exception e)`, _"pour être tranquille"_. Que lui répondez-vous ? Donnez
un exemple précis d'erreur que ce `catch` pourrait cacher.

```{=latex}
\answerbox{8cm}
```

## Partie 2 - Revenir sur votre manière de travailler

### Question 4

Avant d'écrire `readDigit`, avez-vous provoqué l'erreur et lu la trace ?
Qu'est-ce que la trace vous a appris ? Listez toutes les saisies que vous avez
essayées pour vérifier votre jeu, et dites lesquelles vous ont surpris.

```{=latex}
\answerbox{11cm}
```

### Question 5

Où en est votre code secret ?

- [ ] Partie 1 : ne plus s'arrêter sur `abc`
- [ ] Partie 2 : refuser les chiffres hors limites
- [ ] Partie 3 : dessiner une saisie refusée

Si une partie ne fonctionne pas encore, décrivez ce qui se passe quand vous
l'exécutez.

```{=latex}
\answerbox{6cm}
```

### Question 6

Écrivez une question précise que vous vous posez encore sur les exceptions. _"Je
n'ai rien compris"_ n'est pas une question précise ; _"pourquoi le `catch` le
plus précis doit-il venir en premier ?"_ en est une.

```{=latex}
\answerbox{5cm}
```

### Question 7

Avez-vous utilisé une aide extérieure (une personne, un site, un outil
d'intelligence artificielle) pour l'étape 3 ou pour ce questionnaire ? Si oui :
quand, pour quoi faire, et comment. Si non, écrivez-le.

```{=latex}
\answerbox{5cm}
```
