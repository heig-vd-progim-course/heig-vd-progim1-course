---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Donner des instructions
description: Modalités de l'unité d'enseignement et première séance "Donner des instructions" pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/01-donner-des-instructions/
header: "**Donner des instructions**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Donner des instructions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 01](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!--
_class: lead
_paginate: false
-->

<https://github.com/heig-vd-progim-course/heig-vd-progim1-course>

[Support de cours][cours] · [Présentation (web)][presentation-web] ·
[Présentation (PDF)][presentation-pdf]

<small>V. Guidoux, avec l'aide de Claude.</small>

<small>Ce travail est sous licence [CC BY-SA 4.0][license].</small>

## Bienvenue en Programmation 1

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 01](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

## _Retrouvez plus de détails dans le support de cours_

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 01](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 01](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Avez-vous lu le support de cours avant ces diapositives ?**

Les diapositives ne suffisent pas : donnez à l'IA le support, pas ce PDF.
L'adresse du chapitre est écrite en bas de chaque diapositive.

```text
Lis ce chapitre du support de cours ProgIM1 : <adresse>
Résume-le avec ses exemples, puis pose-moi
trois questions pour vérifier que j'ai compris.
Si tu ne peux pas ouvrir l'adresse, dis-le-moi au lieu de deviner.
```

## Qui je suis

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Qui enseigne ce cours](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#qui-enseigne-ce-cours) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Vincent Guidoux, ingénieur logiciel et chargé de cours.

- Formation en informatique à la HEIG-VD, après un parcours qui n'a pas été
  linéaire.
- Développement web et logiciel, en indépendant et en entreprise.
- J'enseigne ici les technologies web et la programmation.

Je ne suis pas un cas particulier : la plupart des gens qui font ce métier ont
commencé par ne rien y comprendre.

## Mon objectif pour ce cours

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Qui enseigne ce cours](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#qui-enseigne-ce-cours) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Que vous sachiez décrire précisément ce que vous voulez qu'une machine fasse.

Le langage, la syntaxe, les outils : tout cela s'apprend et se remplace. La
capacité à poser un problème clairement, elle, vous servira toute votre vie
professionnelle, y compris ailleurs qu'en informatique.

Si quelque chose ne va pas dans ce cours, dites-le moi. Je préfère une critique
à la séance 3 qu'un formulaire d'évaluation en fin de semestre.

## Comment me contacter

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Qui enseigne ce cours](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#qui-enseigne-ce-cours) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- En personne, pendant ou après la séance.
- Par courriel.
- Sur le canal Teams du cours, de préférence au message privé.

Une question posée en public profite à tout le monde et une réponse peut venir
d'une autre personne que moi.

**Il n'y a pas de question bête.** Je suis payé pour y répondre.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- expliquer pourquoi une instruction ambiguë donne n'importe quoi ;
- lire et dessiner un diagramme d'activité simple.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- représenter les règles d'un jeu sous forme de diagramme ;
- nommer deux techniques d'apprentissage efficaces ;
- avoir configuré un outil de limitation.

## Objectifs de l'unité d'enseignement

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs généraux](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/#objectifs-generaux) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin du semestre, vous devriez être capable de :

> - décrire un problème en actions, choix et répétitions ;
> - le représenter sous forme de diagramme ;
> - le traduire en un programme Java correct et lisible ;
> - tester et déboguer un programme simple ;
> - expliquer votre propre code et vos choix.

## Le dernier point n'est pas décoratif

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs généraux](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/#objectifs-generaux) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Expliquer son propre code est le critère qui décide de la note du
mini-projet.**

Un programme qui fonctionne et que vous ne savez pas expliquer ne vous sert à
rien, ni ici, ni plus tard.

## Organisation d'une séance

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Comment se déroule une séance](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#comment-se-deroule-une-seance) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Quatre périodes, découpées en :

- de la théorie courte, pour le cadre et le vocabulaire ;
- des activités, souvent à deux ;
- de la pratique, pendant laquelle je passe dans les rangs.

## Le support écrit est la référence

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Comment se déroule une séance](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#comment-se-deroule-une-seance) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Ces diapositives sont un résumé. **Elles ne suffisent pas à réviser.**

## Le semestre en deux moitiés

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Programme](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/#programme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Séances 01 à 07 - comprendre**

De l'instruction donnée à une personne jusqu'au programme Java. Une évaluation
écrite entre les séances 06 et 07.

**Séances 08 à 12 - faire**

Un mini-projet que vous choisissez, encadré par des jalons, avec une
présentation orale à la dernière séance.

## Un fil rouge

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Programme](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/#programme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Un même problème traverse les séances 03 à 09 :

> Calculer la moyenne des notes d'un groupe de personnes et dire qui a réussi.

Assez simple pour être posé sans rien savoir de Java. Assez riche pour occuper
successivement les variables, les conditions, les boucles, les fonctions et les
tableaux.

À chaque séance, on le reprend avec l'outil du jour et on réécrit la solution
précédente.

## Modalités d'évaluation

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Vue d'ensemble](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#vue-densemble) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Deux parties, de poids égal :

| Partie            | Quand           | Poids |
| :---------------- | :-------------- | ----: |
| Évaluation écrite | Entre 06 et 07  |   50% |
| Mini-projet       | Séances 08 à 12 |   50% |

## Partie 1 - Évaluation écrite (50%)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Partie 1 - Évaluation écrite (50%)](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#partie-1-evaluation-ecrite-50) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Au milieu du semestre, entre les séances 06 et 07.
- Papier et crayon, sans ordinateur, sans IA.
- Deux périodes.

## Ce que l'évaluation écrite mesure

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Partie 1 - Évaluation écrite (50%)](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#partie-1-evaluation-ecrite-50) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Évalué** : lire du code et dire ce qu'il produit, repérer une erreur,
traduire un énoncé en diagramme, écrire un court fragment de code.

**Pas évalué** : la syntaxe au point-virgule près.

## Partie 2 - Mini-projet (50%)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Partie 2 - Questionnaires et oral (50%)](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#partie-2-questionnaires-et-oral-50) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Un programme qui résout un problème que vous avez réellement.

- Vous choisissez le sujet.
- En ligne de commande.
- Séances 08 à 12, cinq jalons.
- Évalué par un oral de dix minutes.

## Les jalons

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les étapes](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/02-mini-projet/#les-etapes) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Jalon | Séance | Ce que vous rendez                     |
| :---- | :----- | :------------------------------------- |
| J1    | 08     | Le problème choisi, entrées et sorties |
| J2    | 09     | Le diagramme, dessiné à la main        |
| J3    | 10     | Un programme qui compile               |
| J4    | 11     | Le cas normal traité                   |
| J5    | 12     | Rendu final et oral                    |

**Validés ou non validés**, jamais notés.

## Pourquoi des jalons

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les étapes](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/02-mini-projet/#les-etapes) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Parce qu'un projet de programmation commencé la veille ne se termine pas.

Ce n'est pas une question de sérieux : c'est que face à un écran vide, on ne
sait pas par où commencer, et ce moment-là prend des heures.

## La présentation orale

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'oral (40%)](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#loral-40) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Dix minutes, questions comprises.

| Critère                                          | Poids |
| :----------------------------------------------- | ----: |
| Le problème est posé et le choix justifié        |   15% |
| La conception est expliquée                      |   25% |
| Le code est compris ligne à ligne                |   35% |
| Les limites et bogues connus sont énoncés        |   15% |
| Clarté et gestion du temps                       |   10% |

## Un conseil pour l'oral

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'oral (40%)](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#loral-40) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Dire _"je ne sais pas expliquer cette partie"_ coûte beaucoup moins cher
qu'inventer.

## Comment se préparer

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Comment s'y préparer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/01-evaluation/#comment-sy-preparer) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Il n'y a pas de secret et il n'y a pas de raccourci :

- refaire les exercices sans regarder la solution ;
- travailler vingt minutes, trois fois entre deux séances ;
- écrire du code soi-même, même mauvais.

**Soixante minutes entre deux séances, en dehors du cours, suffisent à réussir. Sans
elles, les quatre périodes ne suffisent pas.**

## Le code s'écrit en anglais

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Langue et code](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#langue-et-code) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Le cours est en français. Le code est en anglais : noms de variables, de
fonctions et de classes. Les commentaires restent en français.

Ce n'est pas un caprice : la documentation, les messages d'erreur et les
réponses que vous trouverez sont en anglais.

Si l'anglais est une barrière pour vous, dites-le moi.

## _"Et ChatGPT dans tout ça ?"_

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Outils d'intelligence artificielle](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/03-environnement-et-outils/#outils-dintelligence-artificielle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

## _"Et ChatGPT dans tout ça ?"_ (1/3)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Outils d'intelligence artificielle](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/03-environnement-et-outils/#outils-dintelligence-artificielle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Vous pouvez utiliser ces outils**, sauf pendant les évaluations.

Vous les utiliserez dans votre travail ; vous en priver ici serait absurde.

Mais soyons précis sur ce qui se passe quand on les utilise en première année.

## _"Et ChatGPT dans tout ça ?"_ (2/3)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Outils d'intelligence artificielle](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/03-environnement-et-outils/#outils-dintelligence-artificielle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Ces outils produisent du code qui **a l'air correct**.

En première année, vous n'avez pas encore les moyens de distinguer du code
correct d'un code qui en a l'air.

Vous rendez alors du code que vous ne pouvez pas déboguer, dans un langage que
vous ne connaissez pas, pour un problème que vous n'avez pas analysé.

Observable chaque année : on avance plus vite quatre séances, puis on se bloque
complètement.

## _"Et ChatGPT dans tout ça ?"_ (3/3)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Outils d'intelligence artificielle](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/03-environnement-et-outils/#outils-dintelligence-artificielle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Deux obligations en contrepartie de la liberté :

1. Indiquer dans vos rendus **quand, pourquoi et comment** vous avez utilisé
   une aide extérieure.
2. Être capable **d'expliquer chaque ligne** de ce que vous rendez.

Une explication qui ne tient pas à l'oral mène au même endroit qu'une tricherie
découverte : la note 1 pour la partie concernée.

## _"J'ai fini, je peux partir ?"_

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : 'J'ai fini, je peux partir ?'](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/#jai-fini-je-peux-partir) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Oui. Mais d'abord, demandez-vous si vous sauriez réexpliquer ce que vous venez
de faire à quelqu'un d'autre.

- Si non, vous n'avez pas fini.
- Si oui, allez aider une personne qui bloque. C'est la manière la plus
  efficace de consolider ce que vous venez d'apprendre.

**Le but n'est pas de finir vite.**

## Activité 1 - Donner des instructions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité 1 - Donner des instructions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/01-activite-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

On va observer ce qui se passe quand on donne des instructions à quelqu'un qui
ne peut pas deviner ce qu'on a en tête.

## Activité 1 - Comment ça marche

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité 1 - Donner des instructions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/01-activite-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Par deux, dos à dos.

- Une personne **voit une figure** et la décrit.
- L'autre **dessine**, sans interpréter.
- Manche 1 : aucune question.
- Manche 2 : rôles inversés, questions fermées.

Six minutes par manche.

## Activité 1 - Ce qu'on en retient

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité 1 - Donner des instructions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/01-activite-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Sans **vocabulaire partagé**, une instruction ne veut rien dire.
- L'**ordre** des instructions change le résultat.
- Une instruction dépend d'un **état** que les deux parties doivent maintenir
  à l'identique.
- Une erreur au début **se propage** jusqu'à la fin.
- Un système qui peut **signaler son état** se corrige ; un système muet, non.

## Ce qu'il faut donc savoir écrire

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité 1 - Donner des instructions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/01-activite-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Une description qui est :

- non ambiguë ;
- ordonnée ;
- dans un vocabulaire partagé ;
- relative à un état connu.

Comment l'écrire pour qu'elle soit vérifiable ? **On la dessine.**

## Les diagrammes d'activité

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les diagrammes d'activité](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/02-diagrammes-dactivite/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

UML compte quatorze types de diagrammes et des centaines de symboles.

**Nous en utilisons six.**

Et nous les dessinons à la main, au crayon. Un diagramme au crayon prend trente
secondes et on ose le jeter ; le même fait avec un outil prend vingt minutes et
on s'y accroche.

## Les six symboles

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les six symboles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/02-diagrammes-dactivite/#les-six-symboles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Symbole            | Nom          | Sens                  |
| :----------------- | :----------- | :-------------------- |
| Disque plein       | Nœud initial | Ici ça commence       |
| Rectangle arrondi  | Action       | On fait quelque chose |
| Flèche             | Transition   | Puis la suite         |
| Losange, 1 entrée  | Décision     | On pose une question  |
| Losange, n entrées | Fusion       | Les chemins rejoignent |
| Disque cerclé      | Nœud final   | Ici ça se termine     |

## Deux règles de lecture

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les six symboles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/02-diagrammes-dactivite/#les-six-symboles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. Une flèche qui sort d'une décision porte une **condition** écrite entre
   crochets : `[il pleut]`, `[sinon]`.
2. Depuis une décision, **un seul** chemin est emprunté.

Erreur la plus fréquente : oublier le chemin pour le cas `[sinon]`.

## Séquence, sélection, itération

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séquence, sélection, itération](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/02-diagrammes-dactivite/#sequence-selection-iteration) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Tout programme, dans n'importe quel langage, est construit avec trois
structures et rien d'autre :

- la **séquence** : faire ceci, puis cela ;
- la **sélection** : selon la situation, faire ceci ou cela ;
- l'**itération** : répéter tant qu'une condition tient.

Ce n'est pas une simplification pédagogique, c'est un théorème.

## Sur une boucle, vérifiez toujours

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séquence, sélection, itération](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/02-diagrammes-dactivite/#sequence-selection-iteration) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. La condition de sortie **existe**.
2. Quelque chose **change** à chaque tour.

Sans le point 2, la condition de sortie ne devient jamais vraie et le programme
tourne indéfiniment.

C'est la boucle infinie, l'une des deux erreurs que vous ferez le plus souvent
cette année.

## Activité 2 - Les règles du jeu

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité 2 - Les règles du jeu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/03-activite-jeux-de-societe/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Les règles d'un jeu de société décrivent une séquence, des choix et une
répétition. C'est la structure d'un programme, écrite par des gens qui ne
faisaient pas d'informatique.

## Activité 2 - Comment ça marche

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité 2 - Les règles du jeu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/03-activite-jeux-de-societe/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Trois ou quatre par jeu. **On ne joue pas.**

1. Lire les règles, en entier.
2. Écrire quand la partie s'arrête.
3. Dessiner le diagramme **d'un tour**.
4. Entourer **ce que les règles taisent**.

## Activité 2 - Restitution

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Grille de restitution](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/03-activite-jeux-de-societe/#grille-de-restitution) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Deux minutes par groupe :

1. Le nom du jeu et sa condition de fin.
2. Le diagramme.
3. **La chose la plus importante que les règles ne disaient pas.**

Ce que vous venez de faire porte un nom : une **spécification**.

## Apprendre à apprendre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Apprendre à apprendre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/04-apprendre-a-apprendre/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

La programmation est une des rares matières où le travail régulier n'est pas un
conseil moral mais une contrainte technique.

## Deux techniques qui fonctionnent

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Trois choses qui fonctionnent](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/04-apprendre-a-apprendre/#trois-choses-qui-fonctionnent) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. **La répétition espacée.** Revoir une notion juste avant de l'oublier la
   fixe mieux qu'une révision groupée la veille. [Science étonnante][video-repetition].
2. **Les cartes mentales.** Relier les notions entre elles donne une structure
   que la lecture linéaire d'un cours ne donne pas.
   [Science étonnante][video-mindmap].

Les deux vidéos sont courtes, sourcées, et valent mieux que ce que je peux en
dire en une diapositive.

## Une chose qui ne fonctionne pas

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une chose qui ne fonctionne pas](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/04-apprendre-a-apprendre/#une-chose-qui-ne-fonctionne-pas) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Travailler avec le téléphone à côté, même retourné, même silencieux.

Le coût d'une notification n'est pas les trois secondes qu'elle prend : c'est
le temps de reconstruire l'état mental dans lequel vous teniez votre programme.

Ces applications sont conçues par des équipes dont c'est le métier. Perdre
contre elles n'est pas un défaut de caractère.

## Atelier - reprendre la main

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Atelier - reprendre la main](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/04-apprendre-a-apprendre/#atelier-reprendre-la-main) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Vingt minutes, maintenant.

**Sur le téléphone** : couper les notifications de tout sauf appels et messages
directs. Puis ScreenZen, ou Olauncher, ou le Mode Concentration.

**Sur l'ordinateur** : LeechBlock NG, SelfControl, Cold Turkey, ou le fichier
`hosts`.

Objectif de sortie : un outil actif sur le téléphone, un sur l'ordinateur.

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer l'installation des outils et les utiliser une fois.
- Corriger le diagramme de votre jeu à tête reposée.
- Relire le support de cours.
- Bloquer trois créneaux de vingt minutes entre deux séances.

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 01](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/01-donner-des-instructions/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/01-donner-des-instructions/01-donner-des-instructions-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/01-donner-des-instructions/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
[video-repetition]: https://www.youtube.com/watch?v=RVB3PBPxMWg
[video-mindmap]: https://www.youtube.com/watch?v=8ueBiBOTs9E
