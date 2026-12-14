---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Tableaux et lancement du mini-projet
description: Séance "Tableaux et lancement du mini-projet" - déclarer, parcourir, indice de trop, somme, minimum, maximum, et étape 1 du code secret - pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/08-tableaux-et-lancement-du-mini-projet/
header: "**Tableaux et lancement du mini-projet**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Tableaux et lancement du mini-projet

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 08](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 08](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 08](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Avez-vous lu le support de cours avant ces diapositives ?**

Les diapositives ne suffisent pas : donnez à l'IA le support, pas ce PDF.
L'adresse du chapitre est écrite en bas de chaque diapositive.

```text
Lis ce chapitre du support de cours ProgIM1 : <adresse>
Résume-le avec ses exemples, puis pose-moi
trois questions pour vérifier que j'ai compris.
Si tu ne peux pas ouvrir l'adresse, dis-le-moi au lieu de deviner.
```

## La séance précédente : les boucles

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 07](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/07-boucles/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- La **flèche qui remonte** devient `while` : tant que la condition est vraie,
  on répète.
- Trois ingrédients : **situation initiale**, **condition**, **mise à jour**.
- La condition n'est posée qu'**au début** de chaque tour.
- Un **accumulateur** se déclare avant la boucle.
- On sait combien de tours : `for`. On ne sait pas : `while`.

## Le fil rouge, à la fin de la séance 07

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 07](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/07-boucles/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Il lit autant de notes qu'il en faut, et calcule leur moyenne.

Nouvelle demande : afficher les notes **en dessous de la moyenne**.

Impossible : quand la moyenne est connue, les notes ont **disparu**.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- déclarer un tableau, avec ses valeurs ou avec sa seule taille ;
- lire et modifier une case par son indice, en comptant à partir de 0 ;
- parcourir un tableau sans dépasser sa dernière case ;
- lire une `ArrayIndexOutOfBoundsException` et trouver sa cause.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- calculer une somme, une moyenne, un compte, un minimum et un maximum ;
- afficher un tableau avec `Arrays.toString` ;
- expliquer ce qu'est le `String[] args` de `main` ;
- comparer deux tableaux case par case.

## Étape 1 : une variable par note

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : une variable par note](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-1-une-variable-par-note) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void main(String[] args) {
        double grade1 = 5;
        double grade2 = 6;
        double grade3 = 4;
        double grade4 = 4.5;
        double grade5 = 5.5;

        double sum = (((grade1 + grade2) + grade3) + grade4) + grade5;
        double average = sum / 5;

        System.out.println("Moyenne : " + average);
    }
}
```

</small>

`Moyenne : 5.0`

## Et avec une sixième note ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : une variable par note](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-1-une-variable-par-note) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Et avec trente ?

## Étape 2 : un tableau (ligne 3)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : un tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-2-un-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};

        System.out.println(grades[0]);
        System.out.println(grades[4]);
        System.out.println(grades.length);
    }
}
```

`5.0`, `5.5`, `5`

## Des cases numérotées à partir de 0

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : un tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-2-un-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Indice |   0 |   1 |   2 |   3 |   4 |
| :----- | --: | --: | --: | --: | --: |
| Valeur | 5.0 | 6.0 | 4.0 | 4.5 | 5.5 |

- `grades[0]` est la **première** case.
- `grades.length` vaut 5, sans parenthèses.
- La dernière case est `grades[grades.length - 1]`.
- La taille ne change plus une fois le tableau créé.

## Étape 3 : lire une case (lignes 5 et 6)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lire et écrire une case](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-3-lire-et-ecrire-une-case) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};

        double sum = (((grades[0] + grades[1]) + grades[2]) + grades[3]) + grades[4];
        double average = sum / grades.length;

        System.out.println("Moyenne : " + average);
    }
}
```

`Moyenne : 5.0` : `grades[0]` s'utilise comme `grade1`.

## Étape 3 : écrire une case (ligne 6)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lire et écrire une case](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-3-lire-et-ecrire-une-case) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};

        System.out.println("Case 2 : " + grades[2]);
        grades[2] = 5.5;
        System.out.println("Case 2 : " + grades[2]);
    }
}
```

`Case 2 : 4.0`, puis `Case 2 : 5.5` : à droite du `=`, une case se **lit** ;
à gauche, elle s'**écrit**.

## Seul l'indice change

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lire et écrire une case](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-3-lire-et-ecrire-une-case) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Ligne 5 de l'étape 3 : les indices 0 à 4, écrits à la main.

Avec trente notes, trente cases à écrire.

D'une case à l'autre, seul l'indice change : c'est le travail d'une boucle.

## Étape 4 : parcourir (lignes 4 et 6 à 8)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : parcourir le tableau avec une…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-4-parcourir-le-tableau-avec-une-boucle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};
        double sum = 0;

        for (int i = 0; i < grades.length; i++) {
            sum = sum + grades[i];
        }
        double average = sum / grades.length;

        System.out.println("Moyenne : " + average);
    }
}
```

## Le tableau de trace

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : parcourir le tableau avec une…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-4-parcourir-le-tableau-avec-une-boucle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| `i` | `i < grades.length` | `grades[i]` | `sum` en fin de tour |
| --: | :-----------------: | ----------: | -------------------: |
|   0 |       `true`        |         5.0 |                  5.0 |
|   1 |       `true`        |         6.0 |                 11.0 |
|   2 |       `true`        |         4.0 |                 15.0 |
|   3 |       `true`        |         4.5 |                 19.5 |
|   4 |       `true`        |         5.5 |                 25.0 |
|   5 |       `false`       |             |              on sort |

## La boucle de parcours

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : parcourir le tableau avec une…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-4-parcourir-le-tableau-avec-une-boucle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`for (int i = 0; i < grades.length; i++)`

Elle part de **0**, et s'arrête **avant** `grades.length`.

Six notes ? Une valeur de plus entre les accolades. Le reste s'adapte.

## Étape 5 : l'indice de trop (ligne 5)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : l'indice de trop](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-5-lindice-de-trop) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};

        for (int i = 0; i <= grades.length; i++) {
            System.out.println(grades[i]);
        }
    }
}
```

`5.0`, `6.0`, `4.0`, `4.5`, `5.5`... puis le programme s'arrête.

## Lire le message (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : l'indice de trop](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-5-lindice-de-trop) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`

`at Main.main(Main.java:6)`

Au sixième tour, `i` vaut 5, et `5 <= 5` est vrai : Java essaie de lire
`grades[5]`, une case qui n'existe pas.

## Lire le message (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : l'indice de trop](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-5-lindice-de-trop) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Morceau                              | Ce qu'il dit                                       |
| :----------------------------------- | :------------------------------------------------- |
| `ArrayIndexOutOfBoundsException`     | Un indice de tableau hors des limites              |
| `Index 5 out of bounds for length 5` | L'indice 5 n'existe pas dans un tableau de 5 cases |
| `Main.java:6`                        | C'est arrivé ligne 6                               |

Le compilateur ne dit rien : l'erreur n'apparaît qu'**à l'exécution**.

## Étape 6 : afficher tout le tableau (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : afficher tout le tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-6-afficher-tout-le-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};

        System.out.println(grades);
    }
}
```

`[D@2b2fa4f7` : une sorte d'adresse, pas le contenu.

## Étape 6 : afficher tout le tableau (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : afficher tout le tableau](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-6-afficher-tout-le-tableau) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};

        grades[2] = 5.5;
        System.out.println(Arrays.toString(grades));
    }
}
```

`[5.0, 6.0, 5.5, 4.5, 5.5]` : la case 2 a été remplacée.

## Étape 7 : créer vide, puis remplir

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : créer un tableau vide, puis le…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-7-creer-un-tableau-vide-puis-le-remplir) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int count = Integer.parseInt(IO.readln("Nombre de notes : "));
        double[] grades = new double[count];

        System.out.println(Arrays.toString(grades));

        for (int i = 0; i < grades.length; i++) {
            grades[i] = Double.parseDouble(IO.readln("Note " + (i + 1) + " : "));
        }
        System.out.println(Arrays.toString(grades));
    }
}
```

</small>

## Un tableau neuf n'est pas vide

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : créer un tableau vide, puis le…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-7-creer-un-tableau-vide-puis-le-remplir) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Nombre de notes : 3
[0.0, 0.0, 0.0]
Note 1 : 4
Note 2 : 5.5
Note 3 : 6
[4.0, 5.5, 6.0]
```

- `new double[count]` : la taille vient d'une variable.
- Chaque case vaut `0.0` au départ.
- `i + 1` : la note 1 va dans la case 0.

## Étape 8 : les notes en dessous

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 8 : enfin, afficher les notes en d…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-8-enfin-afficher-les-notes-en-dessous-de-la-moyenne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};
        double sum = 0;

        for (int i = 0; i < grades.length; i++) {
            sum = sum + grades[i];
        }
        double average = sum / grades.length;
        System.out.println("Moyenne : " + average);

        for (int i = 0; i < grades.length; i++) {
            if (grades[i] < average) {
                System.out.println("En dessous : " + grades[i]);
            }
        }
    }
}
```

</small>

</small>

## Pourquoi deux boucles ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 8 : enfin, afficher les notes en d…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/01-ranger-dans-un-tableau/#etape-8-enfin-afficher-les-notes-en-dessous-de-la-moyenne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`Moyenne : 5.0`, `En dessous : 4.0`, `En dessous : 4.5`

La première additionne les notes. La moyenne n'est connue qu'**après** elle.

La seconde compare chaque note à cette moyenne.

Avec une seule boucle, il faudrait comparer chaque note à une moyenne qui
n'existe pas encore. C'est pour cela qu'il fallait **garder** les notes.

## Activité - Des tableaux en quatuor

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité - Des tableaux en quatuor](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/02-activite-des-tableaux-en-quatuor/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Un quatuor, ce sont quatre cartes qui décrivent le même programme.**

## Parcourir pour calculer

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Parcourir pour calculer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/03-parcourir-pour-calculer/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Toujours la même forme :

1. un résultat, déclaré **avant** la boucle ;
2. une boucle qui visite chaque case ;
3. dans la boucle, une mise à jour du résultat ;
4. après la boucle, le résultat est prêt.

## Compter

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Compter](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/03-parcourir-pour-calculer/#compter) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 3.5, 4.5, 3};
        int passedCount = 0;

        for (int i = 0; i < grades.length; i++) {
            if (grades[i] >= 4) {
                passedCount++;
            }
        }
        System.out.println("Suffisantes : " + passedCount + " sur " + grades.length);
    }
}
```

</small>

`Suffisantes : 3 sur 5`

## Le minimum et le maximum

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le minimum et le maximum](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/03-parcourir-pour-calculer/#le-minimum-et-le-maximum) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};
        double min = grades[0];
        double max = grades[0];

        for (int i = 1; i < grades.length; i++) {
            if (grades[i] < min) {
                min = grades[i];
            }
            if (grades[i] > max) {
                max = grades[i];
            }
        }
        System.out.println("Minimum : " + min);
        System.out.println("Maximum : " + max);
    }
}
```

</small>

</small>

## Un minimum qui part de 0

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le minimum et le maximum](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/03-parcourir-pour-calculer/#le-minimum-et-le-maximum) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void main(String[] args) {
        double[] grades = {5, 6, 4, 4.5, 5.5};
        double min = 0;

        for (int i = 0; i < grades.length; i++) {
            if (grades[i] < min) {
                min = grades[i];
            }
        }
        System.out.println("Minimum : " + min);
    }
}
```

</small>

`Minimum : 0.0` au lieu de `4.0` : `min` ne change jamais.

## Le `String[] args` de `main`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le String[] args de main](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/03-parcourir-pour-calculer/#le-string-args-de-main) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(args.length);
    }
}
```

`0`

`args` est un **tableau de `String`** : les mots tapés après le nom du
programme dans un terminal. Depuis IntelliJ, aucun.

## Atelier - Tableaux

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Atelier - Tableaux](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/04-atelier-tableaux/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Avant d'exécuter un programme, écrivez sur papier le contenu du tableau à
la fin, case par case.**

## Mini-projet : Code secret

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le principe](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/02-mini-projet/#le-principe) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Un même jeu, construit pas à pas, de la séance 08 à la séance 11.

Tout le monde suit les mêmes étapes. Pas de partie libre.

## Le jeu

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le jeu](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/02-mini-projet/#le-jeu) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Un code secret de quatre chiffres, de 1 à 6. Dix essais pour le trouver.

À chaque essai, le jeu répond :

- combien de chiffres sont **bien placés** : bon chiffre, bonne place ;
- combien sont **mal placés** : dans le code, mais pas à cette place.

Code `1 2 3 4`, proposition `1 3 5 6` : un bien placé, un mal placé.

## Une étape par séance

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les étapes](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/02-mini-projet/#les-etapes) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- **08**, tableaux : comparer la proposition au code, compter les bien
  placés.
- **09**, tableaux à deux dimensions : les mal placés, l'historique, des
  fonctions.
- **10**, exceptions : ne plus planter sur `abc`.
- **11**, hasard et tri : un vrai code secret, un classement.
- **12**, Git : rendre son jeu.

## Questionnaires et oral

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Les questionnaires](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/00-organisation/02-mini-projet/#les-questionnaires) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- En fin de séance, un **questionnaire** papier, à rendre rempli à la main au
  début de la suivante.
- Validé ou non : rendu à temps, et des réponses **réfléchies**, pas forcément
  justes. 2,5% chacun, 10% en tout.
- En session : un **oral**, deux questions tirées au sort, 40%. Les questions
  ressemblent à celles des questionnaires.
- Une aide extérieure se déclare dans le questionnaire. À l'oral, aucune.

## Code secret - Étape 1

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Code secret - Étape 1](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/05-code-secret-etape-1/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Exécutez votre programme après chaque partie, avant d'écrire la suivante.**

Ranger, comparer, jouer jusqu'à trouver.

## Le compteur qui ne repart pas de 0

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le piège du compteur qui ne repart pas d…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/05-code-secret-etape-1/#le-piege-du-compteur-qui-ne-repart-pas-de-0) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Sans `wellPlaced = 0;` au début de chaque comptage : 1, puis 3, puis 7 bien
placés.

La personne trouve le code... et le jeu lui dit qu'elle a perdu.

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer les parties 1 à 3 de l'étape 1 du code secret.
- Remplir le questionnaire 08 **à la main**, et l'apporter en séance 09.
- Terminer le fil rouge jusqu'à l'étape 2 de l'atelier.
- Avant la séance suivante, réécrire de mémoire le programme de l'étape 8.

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 08](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/08-tableaux-et-lancement-du-mini-projet/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/08-tableaux-et-lancement-du-mini-projet/08-tableaux-et-lancement-du-mini-projet-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/08-tableaux-et-lancement-du-mini-projet/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
