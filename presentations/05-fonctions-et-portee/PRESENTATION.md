---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Fonctions et portée des variables
description: Séance "Fonctions et portée des variables" - paramètres, valeur de retour, portée - pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/05-fonctions-et-portee/
header: "**Fonctions et portée des variables**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Fonctions et portée des variables

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 05](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 05](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 05](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 04](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/04-du-diagramme-au-code/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Tout problème se pose en trois colonnes.

| Entrées         | Traitement              | Sortie        |
| :-------------- | :---------------------- | :------------ |
| Ce qu'il reçoit | Ce qu'il calcule        | Ce qu'il rend |
| Deux notes      | `(grade1 + grade2) / 2` | La moyenne    |

Puis : `IO.readln`, `Double.parseDouble`, `printf`, `Math.round`.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- relier entrées, traitement, sortie aux paramètres, au corps et au retour ;
- nommer chaque partie d'une fonction ;
- distinguer un paramètre d'un argument.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- écrire et appeler une fonction ;
- prédire ce qu'affiche un programme qui appelle des fonctions ;
- expliquer où une variable existe ;
- diagnostiquer une erreur de portée.

## Les trois colonnes deviennent une fonction

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

| Entrées        | Traitement | Sortie               |
| :------------- | :--------- | :------------------- |
| **paramètres** | **corps**  | **valeur de retour** |

Une fonction, ce sont les trois colonnes, pour un **morceau** de programme.

## Remplacer par la valeur

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Remplacer par la valeur](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#remplacer-par-la-valeur) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Avant d'exécuter une ligne, Java **remplace chaque variable par sa valeur**.

Puis il calcule, puis il exécute.

## Une variable ou sa valeur : même résultat

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une variable ou sa valeur : même résultat](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#une-variable-ou-sa-valeur-meme-resultat) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double grade = 4.5;
        System.out.println(grade);
    }
}
```

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(4.5);
    }
}
```

## Un calcul, pas à pas

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Un calcul, pas à pas](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#un-calcul-pas-a-pas) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`double average = (grade1 + grade2) / 2;` avec `grade1` à 4.5 et `grade2` à 5.0

| Étape                   | Ce que Java a devant lui |
| :---------------------- | :----------------------- |
| La ligne écrite         | `(grade1 + grade2) / 2`  |
| Remplacer les variables | `(4.5 + 5.0) / 2`        |
| Calculer la parenthèse  | `9.5 / 2`                |
| Calculer la division    | `4.75`                   |

## La valeur au moment de la ligne (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La valeur au moment de la ligne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-valeur-au-moment-de-la-ligne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double a = 4.0;
        double b = a;
        a = 6.0;
        System.out.println(a);
        System.out.println(b);
    }
}
```

Prédisez les deux lignes.

## La valeur au moment de la ligne (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La valeur au moment de la ligne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-valeur-au-moment-de-la-ligne) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`6.0` puis `4.0`.

- Ligne 4 : `a` est remplacée par `4.0`, la ligne devient `double b = 4.0;`.
- `b` reçoit une **copie**, pas un lien vers `a`.
- À gauche du `=`, pas de remplacement : dans `age = age + 1;`, seul le `age` de
  droite devient une valeur.

## Un appel aussi est remplacé

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Un appel aussi est remplacé par sa valeur](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#un-appel-aussi-est-remplace-par-sa-valeur) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`Math.sqrt(16) + 1` → `4.0 + 1` → `5.0`

- Une **variable** est remplacée par sa valeur.
- Un **appel** est remplacé par ce qu'il rend.

## Vous utilisez déjà des fonctions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Vous utilisez déjà des fonctions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#vous-utilisez-deja-des-fonctions) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Appel                       | On lui donne | Elle rend   |
| :-------------------------- | :----------- | :---------- |
| `Double.parseDouble("4.5")` | un `String`  | `4.5`       |
| `Math.round(4.6)`           | un nombre    | `5`         |
| `Math.sqrt(16)`             | un nombre    | `4.0`       |
| `IO.readln("Note : ")`      | une question | un `String` |

Vous ne savez pas **comment** elles font. Vous savez quoi leur donner, et ce
qu'elles rendent.

## Décortiquer l'arrondi au dixième

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Décortiquer l'arrondi au dixième](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#decortiquer-larrondi-au-dixieme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`Math.round(average * 10) / 10.0`

La ligne du fil rouge, morceau par morceau.

## `Math.round` : l'entier le plus proche

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Décortiquer l'arrondi au dixième](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#decortiquer-larrondi-au-dixieme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Appel             | Rend |
| :---------------- | ---: |
| `Math.round(4.4)` |  `4` |
| `Math.round(4.5)` |  `5` |
| `Math.round(4.6)` |  `5` |

- Rend un **entier** (`long`) : plus aucune décimale.
- N'arrondit **qu'à l'unité**. Or on veut 4.75 → 4.8.

## L'astuce : déplacer la virgule

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'astuce : déplacer la virgule](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lastuce-deplacer-la-virgule) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. **Décaler** la virgule : les dixièmes deviennent des unités.
2. **Arrondir** à l'unité avec `Math.round`.
3. **Remettre** la virgule à sa place.

Deux exemples : **4.75** (la moyenne de Noah) et **4.32**.

## Étape 1 : décaler la virgule

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'astuce : déplacer la virgule](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lastuce-deplacer-la-virgule) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`average * 10`

| `average` | `average * 10` |
| --------: | -------------: |
|    `4.75` |         `47.5` |
|    `4.32` |         `43.2` |

Le chiffre des dixièmes, 7 ou 3, devient le chiffre des unités.

## Étape 2 : arrondir à l'entier

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'astuce : déplacer la virgule](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lastuce-deplacer-la-virgule) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`Math.round(average * 10)`

|  Avant | `Math.round(...)` |
| -----: | ----------------: |
| `47.5` |              `48` |
| `43.2` |              `43` |

47.5 est pile au milieu : il monte. 43.2 est plus près de 43.

## Étape 3 : remettre la virgule

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'astuce : déplacer la virgule](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lastuce-deplacer-la-virgule) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`Math.round(average * 10) / 10.0`

| Avant | `... / 10.0` |
| ----: | -----------: |
|  `48` |        `4.8` |
|  `43` |        `4.3` |

4.75 → 47.5 → 48 → **4.8**. 4.32 → 43.2 → 43 → **4.3**.

## Une étape par ligne

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'astuce : déplacer la virgule](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lastuce-deplacer-la-virgule) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double average = 4.75;

        double timesTen = average * 10;
        long roundedTimesTen = Math.round(timesTen);
        double rounded = roundedTimesTen / 10.0;

        System.out.println(timesTen);
        System.out.println(roundedTimesTen);
        System.out.println(rounded);
    }
}
```

## Une étape par ligne : la sortie

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'astuce : déplacer la virgule](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lastuce-deplacer-la-virgule) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| `average` | `timesTen` | `roundedTimesTen` | `rounded` |
| --------: | ---------: | ----------------: | --------: |
|    `4.75` |     `47.5` |              `48` |     `4.8` |
|    `4.32` |     `43.2` |              `43` |     `4.3` |

`Math.round(average * 10) / 10.0` fait la même chose en une ligne : les
parenthèses d'abord, puis l'appel, puis la division.

## Pourquoi `10.0` et pas `10`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Pourquoi 10.0 et pas 10](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#pourquoi-100-et-pas-10) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        long roundedTimesTen = Math.round(4.75 * 10);
        System.out.println(roundedTimesTen / 10.0);
        System.out.println(roundedTimesTen / 10);
    }
}
```

`4.8` puis `4`. Un `long` divisé par l'entier `10` : **division entière**.

Retenez ce `4`.

## Le problème : copier un calcul

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Pourquoi écrire ses propres fonctions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#pourquoi-ecrire-ses-propres-fonctions) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static void main(String[] args) {
        double averageNoah = (5.5 + 4.0) / 2;
        double roundedNoah = Math.round(averageNoah * 10) / 10.0;
        double averageLou = (4.5 + 5.0) / 2;
        double roundedLou = Math.round(averageLou * 10) / 10;
        System.out.println("Noah : " + roundedNoah);
        System.out.println("Lou : " + roundedLou);
    }
}
```

`Noah : 4.8`, `Lou : 4.0`. Même moyenne, 4.75. Ligne 6 : un `.0` perdu.

## Écrire une fonction : lignes 2 à 4

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Écrire une première fonction](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#ecrire-une-premiere-fonction) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double roundToTenth(double value) {
        return Math.round(value * 10) / 10.0;
    }

    public static void main(String[] args) {
        double averageNoah = (5.5 + 4.0) / 2;
        double averageLou = (4.5 + 5.0) / 2;
        System.out.println("Noah : " + roundToTenth(averageNoah));
        System.out.println("Lou : " + roundToTenth(averageLou));
    }
}
```

## L'ordre d'exécution

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Dans quel ordre le programme s'exécute](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#dans-quel-ordre-le-programme-sexecute) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

1. `main` démarre et calcule les moyennes.
2. `roundToTenth(averageNoah)` : `main` **se met en pause**.
3. La valeur de `averageNoah` est **copiée** dans `value`.
4. `return` rend 4.8 et **termine** `roundToTenth`.
5. `main` reprend : l'appel est remplacé par 4.8.

Le calcul n'est écrit qu'une fois. La fonction est **à côté** de `main`.

## Le vocabulaire : l'en-tête et le corps

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le vocabulaire](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#le-vocabulaire) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Morceau          | Nom                  |
| :--------------- | :------------------- |
| `public static`  | modificateurs        |
| `double`         | type de retour       |
| `roundToTenth`   | nom                  |
| `(double value)` | paramètres           |
| `{ ... }`        | corps                |
| `return ...;`    | instruction `return` |

## Le vocabulaire : l'appel

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le vocabulaire](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#le-vocabulaire) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Morceau                     | Nom              |
| :-------------------------- | :--------------- |
| `roundToTenth(averageNoah)` | appel            |
| `averageNoah`               | **argument**     |
| ce que vaut l'appel         | valeur de retour |

- **Paramètre** : la variable de l'en-tête, `value`.
- **Argument** : la valeur donnée à l'appel, `averageNoah`.

## La signature

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La signature](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-signature) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Le **nom** et les **types des paramètres** : `roundToTenth(double)`

- Ni le type de retour, ni les noms, ni `public static`.
- Définition officielle de Java. Beaucoup de tutoriels appellent _"signature"_
  toute la première ligne.

Fonction ou **méthode** ? En Java, officiellement : méthode.

## L'ordre compte, les noms non (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'ordre compte, les noms non](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lordre-compte-les-noms-non) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double computeWalkingMinutes(double distanceKm,
                                        double speedKmh) {
        return (distanceKm / speedKmh) * 60;
    }

    public static void main(String[] args) {
        System.out.println(computeWalkingMinutes(10, 5));
        System.out.println(computeWalkingMinutes(5, 10));
    }
}
```

Prédisez les deux lignes.

## L'ordre compte, les noms non (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'ordre compte, les noms non](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#lordre-compte-les-noms-non) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
120.0
30.0
```

10 km à 5 km/h : 2 h, soit 120 min. 5 km à 10 km/h : 30 min.

Le premier argument va dans le premier paramètre. Java ne regarde **que la
position**.

Arguments inversés : ça compile, et c'est faux. D'où des noms qui disent l'unité
: `distanceKm`, pas `a`.

## Le compilateur vérifie type et nombre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le compilateur vérifie le type et le nom…](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#le-compilateur-verifie-le-type-et-le-nombre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Mauvais type, `roundToTenth("Virginie")` :

`error: incompatible types: String cannot be converted to double`

Mauvais nombre, `computeWalkingMinutes(10)` :

`error: method computeWalkingMinutes in class Main cannot be applied to given types;`

Messages complets dans le support.

## `return`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La valeur de retour](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-valeur-de-retour) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Rend une valeur **et termine** la fonction.
- Code après `return` : `error: unreachable statement`.
- Pas de `return` : `error: missing return statement`.
- `void` : la fonction ne rend rien. Comme `main`.

## La valeur rendue ignorée (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Oublier d'utiliser la valeur rendue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#oublier-dutiliser-la-valeur-rendue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double roundToTenth(double value) {
        return Math.round(value * 10) / 10.0;
    }

    public static void main(String[] args) {
        double average = (3.3 + 4.6) / 2;
        roundToTenth(average);
        System.out.println("Moyenne : " + average);
    }
}
```

Prédisez.

## La valeur rendue ignorée (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Oublier d'utiliser la valeur rendue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#oublier-dutiliser-la-valeur-rendue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`Moyenne : 3.9499999999999997`

Ça compile. La fonction a rendu 4.0, et personne ne l'a récupéré.

Elle ne modifie **pas** `average`. Il faut ranger le résultat :

`double rounded = roundToTenth(average);`

## Afficher n'est pas rendre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Oublier d'utiliser la valeur rendue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#oublier-dutiliser-la-valeur-rendue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`println` montre une valeur **à une personne**.

`return` donne une valeur **au programme**.

Une fonction de calcul rend son résultat. Elle ne l'affiche pas.

## Une fonction en appelle une autre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une fonction peut en appeler une autre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#une-fonction-peut-en-appeler-une-autre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double roundToTenth(double value) {
        return Math.round(value * 10) / 10.0;
    }

    public static double computeAverage(double grade1, double grade2) {
        return roundToTenth((grade1 + grade2) / 2);
    }

    public static void main(String[] args) {
        System.out.println(computeAverage(3.3, 4.6));
    }
}
```

## Chacune attend l'autre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Une fonction peut en appeler une autre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#une-fonction-peut-en-appeler-une-autre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`main` appelle `computeAverage`, qui appelle `roundToTenth`.

Chacune se met en pause jusqu'à ce que celle qu'elle a appelée ait rendu sa
valeur.

`main` finit par ne plus faire que **lire, appeler, afficher**.

## La portée : ça compile ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La portée des variables](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-portee-des-variables) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double computeAverage(double grade1, double grade2) {
        double average = (grade1 + grade2) / 2;
        return average;
    }

    public static void main(String[] args) {
        computeAverage(4.5, 5.0);
        System.out.println(average);
    }
}
```

## Non

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La portée des variables](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-portee-des-variables) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

`Main.java:9: error: cannot find symbol`

`symbol: variable average`

`average` existe, mais dans `computeAverage`. Pas dans `main`.

## La règle

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : La règle](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#la-regle) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Une variable existe **de sa déclaration à l'accolade fermante de son bloc**.

- Une variable déclarée dans une fonction est **locale** à cette fonction.
- Un paramètre est une variable locale.
- Ce qui entre passe par un **paramètre**.
- Ce qui sort passe par **`return`**.

## Le même nom, deux variables : prédisez

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le même nom, deux variables](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#le-meme-nom-deux-variables) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static double addBonus(double grade) {
        grade = grade + 0.5;
        return grade;
    }

    public static void main(String[] args) {
        double grade = 4.0;
        double withBonus = addBonus(grade);
        System.out.println(grade + " " + withBonus);
    }
}
```

## Bien découper

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Bien découper](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/01-fonctions-et-portee/#bien-decouper) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Une fonction, une tâche.
- Un nom qui est un **verbe** : `computeAverage`, `roundToTenth`.
- Une fonction de calcul ne lit pas et n'affiche pas.
- Un rectangle _"Calculer ..."_ du diagramme est une fonction toute trouvée.

## Atelier - découper en fonctions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Atelier - Découper en fonctions](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/02-atelier-decouper-en-fonctions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Une fonction de calcul ne lit rien au clavier et n'affiche rien.**

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer le fil rouge en fonctions, étape 3 comprise.
- Au moins deux extensions, avec leur tableau de tests.
- Pour chaque cas non couvert de la séance 04 : dans quelle fonction le vérifier
  ?

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 05](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/05-fonctions-et-portee/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/05-fonctions-et-portee/05-fonctions-et-portee-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/05-fonctions-et-portee/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
