---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Tableaux à deux dimensions
description: Séance "Tableaux à deux dimensions" - grilles, boucles imbriquées, tableau en paramètre de fonction, et étape 2 du code secret - pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/09-tableaux-a-deux-dimensions/
header: "**Tableaux à deux dimensions**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Tableaux à deux dimensions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 09](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!--
_class: lead
_paginate: false
-->

<https://github.com/heig-vd-progim-course/heig-vd-progim1-course>

[Support de cours][cours] · [Présentation (web)][presentation-web] ·
[Présentation (PDF)][presentation-pdf]

<small>V. Guidoux, avec l'aide de Claude.</small>

<small>Ce travail est sous licence [CC BY-SA 4.0][license].</small>

## _Retrouvez plus de détails dans le support de cours_

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 09](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 09](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Avez-vous lu le support de cours avant ces diapositives ?**

Les diapositives ne suffisent pas : donnez à l'IA le support, pas ce PDF.
L'adresse du chapitre est écrite en bas de chaque diapositive.

```text
Lis ce chapitre du support de cours ProgIM1 : <adresse>
Résume-le avec ses exemples, puis pose-moi
trois questions pour vérifier que j'ai compris.
Si tu ne peux pas ouvrir l'adresse, dis-le-moi au lieu de deviner.
```

## La séance précédente : les tableaux

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 08](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Un tableau garde **plusieurs valeurs** du même type, dans des cases
  numérotées à partir de **0**.
- `values[i]` se lit et s'écrit comme une variable.
- La boucle de parcours : `for (int i = 0; i < values.length; i++)`.
- L'indice de trop ne se voit qu'**à l'exécution**.
- Le code secret compare deux tableaux et compte les bien placés.

## Les notes de tout un groupe

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le problème : les notes de tout un groupe](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#le-probleme-les-notes-de-tout-un-groupe) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Personne   | Examen 1 | Examen 2 | Examen 3 | Examen 4 |
| :--------- | -------: | -------: | -------: | -------: |
| Personne 1 |      5.0 |      6.0 |      4.0 |      5.0 |
| Personne 2 |      4.0 |      3.5 |      4.5 |      4.0 |
| Personne 3 |      6.0 |      5.5 |      3.5 |      3.0 |

Nous aimerions la moyenne de chaque personne, puis de chaque examen.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- déclarer une grille, avec ses valeurs ou avec sa seule taille ;
- lire et écrire une case avec ses deux indices, la ligne d'abord ;
- parcourir une grille avec deux boucles imbriquées ;
- choisir la bonne `length` pour chaque boucle.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- afficher une grille avec `System.out.print` ;
- écrire une fonction qui reçoit un tableau ou une grille, ou qui rend un
  tableau ;
- expliquer pourquoi une fonction peut modifier le tableau qu'on lui passe.

## Étape 1 : un tableau par personne (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : un tableau par personne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-1-un-tableau-par-personne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[] grades1 = {5, 6, 4, 5};
        double[] grades2 = {4, 3.5, 4.5, 4};
        double[] grades3 = {6, 5.5, 3.5, 3};

        double sum1 = 0;
        for (int i = 0; i < grades1.length; i++) {
            sum1 = sum1 + grades1[i];
        }
        System.out.println("Personne 1 : " + (sum1 / grades1.length));
```

</small>

## Étape 1 : un tableau par personne (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : un tableau par personne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-1-un-tableau-par-personne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
        double sum2 = 0;
        for (int i = 0; i < grades2.length; i++) {
            sum2 = sum2 + grades2[i];
        }
        System.out.println("Personne 2 : " + (sum2 / grades2.length));

        double sum3 = 0;
        for (int i = 0; i < grades3.length; i++) {
            sum3 = sum3 + grades3[i];
        }
        System.out.println("Personne 3 : " + (sum3 / grades3.length));
    }
}
```

</small>

`Personne 1 : 5.0`, `Personne 2 : 4.0`, `Personne 3 : 4.5`

## Trois fois le même calcul

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : un tableau par personne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-1-un-tableau-par-personne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Le programme fonctionne, mais il est **redondant** :

- **Une personne de plus** : un tableau, et cinq lignes copiées où changer trois
  numéros.
- **Un calcul qui change** : à corriger trois fois, sans en oublier.
- **La moyenne d'un examen** : `grades1[0]`, `grades2[0]`, `grades3[0]`...
  aucune boucle ne passe d'un nom à l'autre.

Les notes tenaient dans un tableau. Et les tableaux ?

## Étape 2 : les tableaux dans un tableau

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : un tableau de tableaux](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-2-un-tableau-de-tableaux) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        System.out.println(grades[1][2]);
        System.out.println(grades.length);
        System.out.println(grades[0].length);
    }
}
```

</small>

`4.5`, `3`, `4`

## Des lignes et des colonnes

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : un tableau de tableaux](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-2-un-tableau-de-tableaux) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| `grades` | Colonne 0 | Colonne 1 | Colonne 2 | Colonne 3 |
| :------- | --------: | --------: | --------: | --------: |
| Ligne 0  |       5.0 |       6.0 |       4.0 |       5.0 |
| Ligne 1  |       4.0 |       3.5 |       4.5 |       4.0 |
| Ligne 2  |       6.0 |       5.5 |       3.5 |       3.0 |

- `grades[1][2]` : **la ligne d'abord**, la colonne ensuite. 4.5.
- `grades.length` : le nombre de lignes, 3.
- `grades[0].length` : le nombre de colonnes, 4.

## Étape 3 : corriger une note (lignes 9 à 11)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lire, écrire, une ligne entière](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-3-lire-ecrire-une-ligne-entiere) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        System.out.println("Case [2][3] : " + grades[2][3]);
        grades[2][3] = 4;
        System.out.println("Case [2][3] : " + grades[2][3]);
    }
}
```

</small>

`Case [2][3] : 3.0`, puis `Case [2][3] : 4.0`

## Étape 3 : une ligne entière (lignes 11 et 12)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lire, écrire, une ligne entière](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-3-lire-ecrire-une-ligne-entiere) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        System.out.println(Arrays.toString(grades[2]));
        System.out.println(Arrays.toString(grades));
    }
}
```

</small>

</small>

`[6.0, 5.5, 3.5, 3.0]`, puis trois adresses `[D@...`

## Étape 4 : parcourir une ligne (lignes 9 à 13)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : parcourir une ligne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-4-parcourir-une-ligne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        double sum = 0;
        for (int j = 0; j < grades[1].length; j++) {
            sum = sum + grades[1][j];
        }
        System.out.println("Personne 2 : " + (sum / grades[1].length));
    }
}
```

</small>

</small>

`Personne 2 : 4.0`

## Et pour les trois personnes ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : parcourir une ligne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-4-parcourir-une-ligne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Copier trois fois les lignes 9 à 13, en changeant le `1` ?

Retour à la redondance de l'étape 1.

Un nombre qui prend les valeurs 0, 1 et 2 : c'est une **boucle**.

## Étape 5 : deux boucles (lignes 9 à 15)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : deux boucles imbriquées](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-5-deux-boucles-imbriquees) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        for (int i = 0; i < grades.length; i++) {
            double sum = 0;
            for (int j = 0; j < grades[i].length; j++) {
                sum = sum + grades[i][j];
            }
            System.out.println("Personne " + (i + 1) + " : " + (sum / grades[i].length));
        }
    }
}
```

</small>

</small>

## La boucle dans la boucle

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : deux boucles imbriquées](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-5-deux-boucles-imbriquees) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| `i` | `j` | `grades[i][j]` | `sum` en fin de tour |
| --: | --: | -------------: | -------------------: |
|   0 |   0 |            5.0 |                  5.0 |
|   0 |   1 |            6.0 |                 11.0 |
|   0 |   2 |            4.0 |                 15.0 |
|   0 |   3 |            5.0 |                 20.0 |

`Personne 1 : 5.0`, `Personne 2 : 4.0`, `Personne 3 : 4.5`

Les trois copies de l'étape 1 sont devenues **une seule** boucle.

## Étape 6 : lignes ou colonnes ? (ligne 11)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : lignes ou colonnes ?](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-6-lignes-ou-colonnes) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        for (int i = 0; i < grades.length; i++) {
            double sum = 0;
            for (int j = 0; j < grades.length; j++) {
                sum = sum + grades[i][j];
            }
            System.out.println("Personne " + (i + 1) + " : " + (sum / grades[i].length));
        }
    }
}
```

</small>

</small>

## Aucune erreur, des moyennes fausses

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : lignes ou colonnes ?](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-6-lignes-ou-colonnes) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`Personne 1 : 3.75`, `Personne 2 : 3.0`, `Personne 3 : 3.75`

`grades.length` vaut 3, le nombre de **lignes** : la quatrième note n'est
jamais additionnée.

Boucle `i`, les lignes : `grades.length`. Boucle `j`, les colonnes :
`grades[i].length`.

## Étape 7 : la moyenne d'un examen (lignes 9 et 11)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : parcourir par colonne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-7-parcourir-par-colonne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        for (int j = 0; j < grades[0].length; j++) {
            double sum = 0;
            for (int i = 0; i < grades.length; i++) {
                sum = sum + grades[i][j];
            }
            System.out.println("Examen " + (j + 1) + " : " + (sum / grades.length));
        }
    }
}
```

</small>

</small>

## Par colonne : on échange les boucles

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : parcourir par colonne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-7-parcourir-par-colonne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`Examen 1 : 5.0`, `Examen 2 : 5.0`, `Examen 3 : 4.0`, `Examen 4 : 4.0`

La case reste `grades[i][j]` : la ligne d'abord, quel que soit l'ordre des
boucles.

## Étape 8 : voir la grille entière

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 8 : créer une grille vide, et l'af…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-8-creer-une-grille-vide-et-lafficher) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        int[][] table = new int[3][4];

        for (int i = 0; i < table.length; i++) {
            for (int j = 0; j < table[i].length; j++) {
                table[i][j] = (i + 1) * (j + 1);
            }
        }

        for (int i = 0; i < table.length; i++) {
            for (int j = 0; j < table[i].length; j++) {
                System.out.print(table[i][j] + " ");
            }
            System.out.println();
        }
    }
}
```

</small>

</small>

## `print` et `println`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 8 : créer une grille vide, et l'af…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-8-creer-une-grille-vide-et-lafficher) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
1 2 3 4
2 4 6 8
3 6 9 12
```

- `new int[3][4]` : trois lignes de quatre cases, toutes à `0`.
- `System.out.print` affiche **sans** passer à la ligne.
- `System.out.println()` ne fait que passer à la ligne.

## Activité - Des grilles en quatuor

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité - Des grilles en quatuor](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/02-activite-des-grilles-en-quatuor/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Un quatuor, ce sont quatre cartes qui décrivent le même programme.**

## La moyenne, écrite encore et encore

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Un tableau en paramètre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#un-tableau-en-parametre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

En séance 08, puis aux étapes 4 et 5 : une somme, une boucle, une division.

Chaque fois, les mêmes lignes recopiées.

Nous aimerions l'écrire **une fois**, et la réutiliser.

## Un tableau en paramètre (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Un tableau en paramètre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#un-tableau-en-parametre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double computeAverage(double[] values) {
        double sum = 0;
        for (int i = 0; i < values.length; i++) {
            sum = sum + values[i];
        }
        return sum / values.length;
    }
```

`double[] values` : un tableau de n'importe quelle taille.

## Un tableau en paramètre (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Un tableau en paramètre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#un-tableau-en-parametre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        for (int i = 0; i < grades.length; i++) {
            System.out.println("Personne " + (i + 1) + " : " + computeAverage(grades[i]));
        }
    }
}
```

</small>

`computeAverage(grades[i])` : une ligne de la grille est un `double[]`.

## Garder les moyennes

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Rendre un tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#rendre-un-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Le programme affiche les moyennes, puis les oublie.

Une fonction ne rend qu'une seule valeur... et un tableau **est** une valeur.

## Rendre un tableau (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Rendre un tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#rendre-un-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
import java.util.Arrays;

public class Main {
    public static double computeAverage(double[] values) {
        double sum = 0;
        for (int i = 0; i < values.length; i++) {
            sum = sum + values[i];
        }
        return sum / values.length;
    }

    public static double[] computeAverages(double[][] grades) {
        double[] averages = new double[grades.length];
        for (int i = 0; i < grades.length; i++) {
            averages[i] = computeAverage(grades[i]);
        }
        return averages;
    }
```

</small>

</small>

## Rendre un tableau (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Rendre un tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#rendre-un-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        double[] averages = computeAverages(grades);
        System.out.println(Arrays.toString(averages));
    }
}
```

</small>

`[5.0, 4.0, 4.5]` : une moyenne par personne.

## Un bonus pour toutes les notes (avant)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une fonction qui modifie le tableau reçu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#une-fonction-qui-modifie-le-tableau-recu) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
import java.util.Arrays;

public class Main {
    public static double addBonus(double grade, double bonus) {
        return grade + bonus;
    }

    public static void main(String[] args) {
        double[] grades = {4, 3.5, 4.5, 4};

        for (int i = 0; i < grades.length; i++) {
            grades[i] = addBonus(grades[i], 0.5);
        }
        System.out.println(Arrays.toString(grades));
    }
}
```

</small>

</small>

## Un bonus pour toutes les notes (après)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une fonction qui modifie le tableau reçu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#une-fonction-qui-modifie-le-tableau-recu) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
import java.util.Arrays;

public class Main {
    public static void addBonus(double[] values, double bonus) {
        for (int i = 0; i < values.length; i++) {
            values[i] = values[i] + bonus;
        }
    }

    public static void main(String[] args) {
        double[] grades = {4, 3.5, 4.5, 4};

        addBonus(grades, 0.5);
        System.out.println(Arrays.toString(grades));
    }
}
```

</small>

</small>

## Pourquoi les notes ont-elles changé ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une fonction qui modifie le tableau reçu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#une-fonction-qui-modifie-le-tableau-recu) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`[4.5, 4.0, 5.0, 4.5]` : la boucle a quitté `main`, et `addBonus` ne rend
**rien**.

En séance 05, modifier un paramètre ne modifiait jamais l'argument : la valeur
était **copiée**.

## Le tableau n'est pas copié

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une fonction qui modifie le tableau reçu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/03-passer-un-tableau-a-une-fonction/#une-fonction-qui-modifie-le-tableau-recu) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Ce qu'on passe           | À l'appel, Java copie... | Une modification dans la fonction... |
| :----------------------- | :----------------------- | :----------------------------------- |
| Un `int`, un `double`... | la valeur                | ne change rien dans `main`           |
| Un tableau, une grille   | rien : c'est le même     | change les cases vues par `main`     |

`values` et `grades` désignent **le même tableau**.

## Atelier - Grilles et fonctions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Atelier - Grilles et fonctions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/04-atelier-grilles-et-fonctions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Avant d'exécuter un programme, écrivez sur papier la valeur de `i` et de `j`
à chaque tour.**

## Code secret - Étape 2

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Mini-projet - Code secret, étape 2](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/05-code-secret-etape-2/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Exécutez votre programme après chaque partie, avant d'écrire la suivante.**

Découper en fonctions, compter les mal placés, garder l'historique.

## Compter par chiffre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : 2. Compter les mal placés](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/05-code-secret-etape-2/#2-compter-les-mal-places) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Code `1 2 3 4`, proposition `1 3 5 6` :

| Chiffre      |   1 |   2 |   3 |   4 |   5 |   6 |
| :----------- | --: | --: | --: | --: | --: | --: |
| Code         |   1 |   1 |   1 |   1 |   0 |   0 |
| Proposition  |   1 |   0 |   1 |   0 |   1 |   1 |
| Commun (min) |   1 |   0 |   1 |   0 |   0 |   0 |

Deux communs, moins un bien placé : **un mal placé**.

## L'essai compté trop tôt

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le piège de l'essai compté trop tôt](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/05-code-secret-etape-2/#le-piege-de-lessai-compte-trop-tot) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`attempts++` **avant** `storeGuess` : le premier essai va dans la ligne 1.

L'historique affiche `0 0 0 0`, et a toujours un essai de retard.

Au dixième essai : `Index 10 out of bounds for length 10`.

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer les parties 1 à 3 de l'étape 2 du code secret.
- Remplir le questionnaire 09 **à la main**, et l'apporter en séance 10.
- Terminer la partie _Écrire une fonction_ de l'atelier.
- Avant la séance suivante, réécrire de mémoire le programme de l'étape 5.

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 09](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/09-tableaux-a-deux-dimensions/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/09-tableaux-a-deux-dimensions/09-tableaux-a-deux-dimensions-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
