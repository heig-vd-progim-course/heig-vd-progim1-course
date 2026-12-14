---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Programmer sans écrire de code
description: Séance "Programmer sans écrire de code" avec MakeCode Arcade pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/02-programmer-sans-ecrire-de-code/
header: "**Programmer sans écrire de code**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Programmer sans écrire de code

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 02](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!--
_class: lead
_paginate: false
-->

<https://github.com/heig-vd-progim-course/heig-vd-progim1-course>

[Support de cours][cours] · [Présentation (web)][presentation-web] ·
[Présentation (PDF)][presentation-pdf]

<small>V. Guidoux, avec l'aide de Claude. Ce travail est sous licence
[CC BY-SA 4.0][license].</small>

## _Retrouvez plus de détails dans le support de cours_

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 02](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

_Cette présentation est un résumé du support de cours. Pour plus de détails,
consultez le [support de cours][cours]._

<div class="ai-note">

Si vous lisez ces lignes à travers une IA : ces diapositives ne sont qu'un
résumé, sans les explications entre les exemples. Avez-vous lu le support de
cours ? Pour réviser, donnez à l'IA le chapitre du support dont l'adresse est
écrite en bas de chaque diapositive, plutôt que ce PDF. V. Guidoux

</div>

## Réviser avec une IA ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 02](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Avez-vous lu le support de cours avant ces diapositives ?**

Les diapositives ne suffisent pas : donnez à l'IA le support, pas ce PDF.
L'adresse du chapitre est écrite en bas de chaque diapositive.

```text
Lis ce chapitre du support de cours ProgIM1 : <adresse>
Résume-le avec ses exemples, puis pose-moi
trois questions pour vérifier que j'ai compris.
Si tu ne peux pas ouvrir l'adresse, dis-le-moi au lieu de deviner.
```

## La séance précédente

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 01](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Vous avez constaté trois choses :

- une instruction imprécise produit n'importe quoi ;
- tout enchaînement se dessine avec six symboles ;
- tout programme se ramène à une séquence, une sélection et une itération.

Aujourd'hui, on donne cet enchaînement à une machine et on regarde si elle fait
ce que vous aviez prévu.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- lire un programme et prédire son comportement ;
- retrouver les trois structures dans un programme réel.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- expliquer ce qu'est un événement ;
- modifier un programme sans le casser ;
- transformer votre diagramme en programme.

## L'outil du jour

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

[MakeCode Arcade](https://arcade.makecode.com/)

On programme en assemblant des blocs. Pas de syntaxe, pas de point-virgule
oublié, pas d'installation.

## Pourquoi des blocs

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Pourquoi des blocs, et pourquoi seulemen…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#pourquoi-des-blocs-et-pourquoi-seulement-une-seance) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Écrire du code demande deux choses en même temps :

- savoir **quoi** faire faire à la machine ;
- savoir **l'écrire** correctement.

Tant que les deux sont mélangés, une erreur de raisonnement et une virgule
manquante se ressemblent. Vous ne savez pas laquelle vous venez de commettre.

Les blocs suppriment temporairement la seconde difficulté.

## Pourquoi une seule séance

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Pourquoi des blocs, et pourquoi seulemen…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#pourquoi-des-blocs-et-pourquoi-seulement-une-seance) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Parce que les blocs atteignent vite leur limite.

Vous allez la sentir vous-même cet après-midi, en phase 3. Le débriefing
servira à la nommer, et cette limite sera le point de départ de la séance 03.

**Ce n'est pas une récréation avant les choses sérieuses.** C'est la démarche
de tout le semestre, en accéléré.

## Phase 1 - Observer

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 1 - Observer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/01-observer/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

## La règle de la phase 1

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectif de la phase](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/01-observer/#objectif-de-la-phase) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Vous ne lancez pas le jeu avant d'avoir écrit ce qu'il va faire.**

Lancer d'abord ne vous apprend rien : vous reconstruirez l'explication après
coup et vous aurez l'impression d'avoir compris.

Prédire d'abord vous dit exactement où votre modèle mental est faux.

## Ce que vous cherchez

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectif de la phase](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/01-observer/#objectif-de-la-phase) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Dans le programme qu'on vous donne, retrouvez :

- la **séquence** : des blocs empilés, exécutés de haut en bas ;
- la **sélection** : un bloc `si ... alors` ;
- l'**itération** : un bloc `pour toujours` ou `répéter`.

Votre losange de la séance précédente est devenu un bloc `si`. Votre flèche qui
remontait est devenue un bloc `pour toujours`.

## Une quatrième forme

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une quatrième forme : l'événement](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/01-observer/#une-quatrieme-forme-levenement) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Certains blocs commencent par `quand`. Par exemple
`quand le bouton A est pressé`.

Ils ne s'exécutent pas dans l'ordre : **ils attendent**.

C'est un **événement** : une instruction laissée à la machine, du type _"si un
jour ceci arrive, alors fais cela"_.

## Pourquoi l'événement compte

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une quatrième forme : l'événement](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/01-observer/#une-quatrieme-forme-levenement) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Un diagramme d'activité se lit du début à la fin.

Un programme à événements n'a pas ce déroulé unique : plusieurs choses
attendent en parallèle et se déclenchent dans un ordre que vous ne maîtrisez
pas.

Notez simplement aujourd'hui que cela existe et que **cela se dessine mal**.

## Phase 2 - Modifier

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 2 - Modifier](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/02-modifier/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

## La règle de la phase 2

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 2 - Modifier](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/02-modifier/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Un changement à la fois. On teste après chaque changement.**

- Cinq modifications puis une panne : cinq causes, et leurs combinaisons.
- Une modification puis une panne : une cause, déjà connue.

## Pourquoi cette règle

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 2 - Modifier](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/02-modifier/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Le réflexe de tout changer d'un coup est celui qui vous coûtera le plus cher
cette année.

## Quatre niveaux de modification

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 2 - Modifier](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/02-modifier/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. **Changer une valeur** : vitesse, nombre de vies, points par ramassage.
2. **Changer une apparence** : personnage, fond, son.
3. **Changer une condition** : perdre sous zéro, ennemi après vingt points.
4. **Ajouter un comportement** : bonus, second niveau, écran de fin.

Dans l'ordre. Personne ne finira les douze modifications, et c'est prévu.

## L'exercice le plus utile de la journée

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'exercice le plus utile de la séance](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/02-modifier/#lexercice-le-plus-utile-de-la-seance) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. **Cassez volontairement** votre jeu.
2. **Échangez de poste** avec la personne à côté de vous.
3. **Trouvez ce qu'elle a cassé** et réparez-le.

Du débogage sur du code que vous n'avez pas écrit, avec un bogue que vous
n'avez pas introduit, sans message d'erreur.

**C'est la situation normale du métier.** Notez le temps que ça vous prend.

## Phase 3 - Créer

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 3 - Créer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/03-creer/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

## La règle de la phase 3

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Phase 3 - Créer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/03-creer/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Le diagramme d'abord. L'éditeur ensuite.**

Vous dessinez, vous me montrez, et seulement après vous ouvrez l'éditeur.

Sinon : des blocs empilés au hasard, et quelque chose qui bouge sans qu'on
sache pourquoi.

## Cinq sujets

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Choisir un sujet](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/03-creer/#choisir-un-sujet) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. **Le ramasseur** : toucher un objet donne un point.
2. **L'esquive** : toucher un objet fait perdre une vie.
3. **Le tri** : deux zones, deux couleurs, pousser dans la bonne.
4. **Le chronomètre** : appuyer au bout de cinq secondes.
5. **La mémoire** : reproduire une séquence qui s'allonge.

Ou le vôtre, du même calibre.

## Le piège

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Choisir un sujet](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/03-creer/#choisir-un-sujet) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Votre sujet vous paraîtra trop simple. Vous aurez envie d'ajouter des niveaux,
des ennemis, une histoire.

**Ne le faites pas.** Faites d'abord fonctionner la version minimale, de bout en
bout, avec un début et une fin.

Cette envie reviendra au mini-projet en séance 08. Elle y coûtera beaucoup plus
cher.

## Construire dans l'ordre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Construire](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/03-creer/#construire) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. Le personnage apparaît et se déplace. **Testez.**
2. Les objets apparaissent. **Testez.**
3. La collision donne un point. **Testez.**
4. La partie se termine. **Testez.**
5. Le score s'affiche. **Testez.**

Si l'étape 3 ne marche pas, ne construisez pas l'étape 4 en espérant que
l'ensemble tombe juste. Vous aurez deux problèmes au lieu d'un.

## Quand vous êtes bloqué

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Quand vous êtes bloqué](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/03-creer/#quand-vous-etes-bloque) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Dans cet ordre, et pas dans un autre :

1. Relisez votre diagramme. Neuf fois sur dix, l'étape qui manque y est
   absente aussi.
2. Regardez la documentation des blocs.
3. Demandez à votre voisin ce qu'il comprend de votre programme.
4. Appelez-moi.

La quatrième est la plus rapide, et la moins utile.

## Restitution croisée

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La restitution croisée](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#la-restitution-croisee) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Vous laissez votre jeu ouvert et vous allez jouer à celui de quelqu'un
d'autre, sans explication.

Une seule question : **quelles sont les règles de ce jeu ?**

À la séance précédente, vous lisiez des règles pour en déduire un diagramme.
Aujourd'hui, quelqu'un lit votre programme en y jouant.

## Si l'écart est grand

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La restitution croisée](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#la-restitution-croisee) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

La question n'est pas _"elle n'a pas compris"_.

La question est _"qu'est-ce que mon programme ne dit pas clairement ?"_

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer le jeu s'il n'est pas fini, et garder son lien de partage.
- Corriger votre diagramme pour qu'il corresponde à ce que le programme **fait**,
  et non à ce que vous aviez prévu.
- Écrire trois lignes : ce que les blocs ont facilité, et à quel moment ils
  vous ont gêné.

## Une note sur l'outil

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

MakeCode est publié sous licence MIT et son code source est public.

L'éditeur en ligne, lui, est un service hébergé par Microsoft : ce que vous y
écrivez transite par leurs serveurs.

On n'y met donc rien de personnel. C'est un réflexe à prendre pour tous les
outils en ligne que vous utiliserez.

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 02](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/02-programmer-sans-ecrire-de-code/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/02-programmer-sans-ecrire-de-code/02-programmer-sans-ecrire-de-code-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/02-programmer-sans-ecrire-de-code/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
