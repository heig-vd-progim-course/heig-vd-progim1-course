---
title: "[ProgIM1 2026-2027]"
subtitle: "Questionnaire de la séance 09 - Grilles, fonctions et code secret, étape 2 — version Verdana 16"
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
  \newcommand{\session}{À rendre au début de la séance 10}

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
Version du questionnaire 09 en police sans-serif agrandie (Verdana, taille 16,
interligne 1.5), pour les personnes qui en ont besoin. Mêmes questions que
../questionnaire-09/QUESTIONNAIRE-09.md : toute modification du contenu doit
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

- Remplissez ce questionnaire **à la main**, chez vous, et rendez-le **au
  début de la séance 10**.
- Il ne s'agit pas de réciter le cours. Répondez avec vos mots, à partir de ce
  que vous avez programmé. Une réponse incomplète mais sincère vaut mieux
  qu'une réponse parfaite recopiée.
- Le questionnaire est **validé** s'il est rendu à temps et si chaque question
  a une réponse réfléchie. _"Je ne sais pas, voici ce que j'ai essayé"_ est une
  réponse valable. Il compte pour 2,5% de la note.
- Vous pouvez relire le support et votre code. Les questions de l'oral
  ressembleront à celles-ci, sans support : c'est aussi un entraînement.

## Partie 1 - Raisonner sur votre programme

### Question 1

Le code secret est `1 1 2 2`. La personne propose `2 1 1 3`. Combien de
chiffres bien placés et mal placés votre jeu annonce-t-il ? Vérifiez en
refaisant le comptage par chiffre, chiffre par chiffre, comme votre fonction
`countMisplaced`.

```{=latex}
\answerbox{9cm}
```

### Question 2

Une personne de votre classe a échangé deux lignes de sa boucle de jeu :
`attempts++;` est maintenant **avant** `storeGuess(guesses, attempts, guess);`.
Que voit-elle à l'écran après son premier essai ? Et que se passe-t-il si elle
rate ses dix essais ? Expliquez, ligne de la grille par ligne de la grille.

```{=latex}
\answerbox{9cm}
```

### Question 3

Votre fonction `storeGuess` ne rend rien, et pourtant `main` voit la nouvelle
ligne de la grille. En séance 05, la fonction `addBonus` modifiait une note, et
la note de `main` n'avait pas changé. Expliquez la différence à quelqu'un qui
n'a pas suivi le cours.

```{=latex}
\answerbox{9cm}
```

### Question 4

Avec la grille des notes de la séance (trois personnes, quatre examens),
quelqu'un écrit `j < grades.length` dans la boucle intérieure, au lieu de
`j < grades[i].length`. Le programme ne s'arrête pas. Que calcule-t-il
vraiment ? Avec quelle forme de grille l'erreur passerait-elle inaperçue ?

```{=latex}
\answerbox{9cm}
```

## Partie 2 - Revenir sur votre manière de travailler

### Question 5

Vous avez découpé votre `main` en fonctions. Laquelle a été la plus difficile
à écrire ? Comment avez-vous vérifié qu'elle marchait **avant** de l'utiliser
dans le jeu ? Si vous ne l'avez pas vérifiée seule, que feriez-vous
autrement ?

```{=latex}
\answerbox{12cm}
```

### Question 6

Où en est votre code secret ?

- [ ] Partie 1 : découper en fonctions
- [ ] Partie 2 : compter les mal placés
- [ ] Partie 3 : garder l'historique

Si une partie ne fonctionne pas encore, décrivez ce qui se passe quand vous
l'exécutez.

```{=latex}
\answerbox{6cm}
```

### Question 7

Écrivez une question précise que vous vous posez encore sur les grilles ou sur
les fonctions qui reçoivent un tableau. _"Je n'ai rien compris"_ n'est pas une
question précise ; _"pourquoi `grades[0].length` et pas `grades.length` ?"_ en
est une.

```{=latex}
\answerbox{5cm}
```

### Question 8

Avez-vous utilisé une aide extérieure (une personne, un site, un outil
d'intelligence artificielle) pour l'étape 2 ou pour ce questionnaire ? Si oui :
quand, pour quoi faire, et comment. Si non, écrivez-le.

```{=latex}
\answerbox{5cm}
```
