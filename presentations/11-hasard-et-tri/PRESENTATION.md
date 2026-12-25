---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Hasard et tri
description: Séance "Hasard et tri" - tirer au hasard avec Random, fixer une graine, trier par sélection, voir le tri à bulles (le tri rapide en pour aller plus loin), et étape 4 du code secret - pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/11-hasard-et-tri/
header: "**Hasard et tri**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Hasard et tri

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 11](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 11](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 11](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Avez-vous lu le support de cours avant ces diapositives ?**

Les diapositives ne suffisent pas : donnez à l'IA le support, pas ce PDF.
L'adresse du chapitre est écrite en bas de chaque diapositive.

```text
Lis ce chapitre du support de cours ProgIM1 : <adresse>
Résume-le avec ses exemples, puis pose-moi
trois questions pour vérifier que j'ai compris.
Si tu ne peux pas ouvrir l'adresse, dis-le-moi au lieu de deviner.
```

## La séance précédente : les exceptions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 10](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Une trace se lit : son type, son message, et le chemin des appels.
- `try` et `catch` rattrapent une exception précise ; `getMessage()` dit
  pourquoi.
- Une boucle redemande une saisie jusqu'à ce qu'elle soit valide.
- Le code secret ne s'arrête plus sur `abc`, et refuse `9` et `0`.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- tirer un entier au hasard avec `nextInt`, en sachant quelle borne est exclue ;
- fixer une graine pour rejouer un programme au hasard, et la retirer ensuite ;
- trier des cartes à la main, puis écrire le tri par sélection en Java, avec un
  échange de deux cases qui ne perd aucune valeur.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- dire ce qu'un passage garantit, pour le tri par sélection et pour le tri à
  bulles ;
- trier seulement les cases remplies d'un tableau.

## Un code secret qui n'a rien de secret

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le problème : un code secret qui n'a rien de secret](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#le-probleme-un-code-secret-qui-na-rien-de-secret) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Depuis la séance 08, votre code secret commence par cette ligne :

```java
int[] secret = {1, 2, 3, 4};
```

Le même code à chaque partie : il faut le **tirer au hasard**.

## Étape 1 : lancer un dé (lignes 1, 5 et 6)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : lancer un dé](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-1-lancer-un-de) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random random = new Random();
        int die = random.nextInt(1, 7);
        System.out.println("Le dé tombe sur " + die);
    }
}
```

</div>
<div>

```text
Le dé tombe sur 3
```

```text
Le dé tombe sur 4
```

</div>
</div>

`Random` est le **type**, `random` **la variable**.

## Étape 2 : 6000 lancers avec `nextInt(1, 6)` (ligne 8)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : la borne de droite est exclue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-2-la-borne-de-droite-est-exclue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random random = new Random();
        int[] counts = new int[7];
        for (int i = 0; i < 6000; i++) {
            int die = random.nextInt(1, 6);
            counts[die] = counts[die] + 1;
        }
        for (int face = 1; face <= 6; face++) {
            System.out.println(face + " : " + counts[face]);
        }
    }
}
```

</div>
<div>

**Prédisez.** Que contiendra `counts[6]` ? Et, à peu près, les autres cases ?

</div>
</div>

## Étape 2 : la sortie de `nextInt(1, 6)`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : la borne de droite est exclue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-2-la-borne-de-droite-est-exclue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```text
1 : 1182
2 : 1183
3 : 1290
4 : 1180
5 : 1165
6 : 0
```

</div>
<div>

Le 6 ne sort **jamais**, même en 6000 lancers. Les autres cases sont proches
de 1200, pas exactement : le hasard ne distribue pas à tour de rôle.

</div>
</div>

## La borne de droite est exclue

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : la borne de droite est exclue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-2-la-borne-de-droite-est-exclue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Appel           | Nombres possibles |
| :-------------- | :---------------- |
| `nextInt(1, 7)` | 1, 2, 3, 4, 5, 6  |
| `nextInt(1, 6)` | 1, 2, 3, 4, 5     |

La même convention que `i < values.length` : on part de la première valeur, et
on s'arrête **avant** la seconde.

## Quiz : un chiffre de 0 à 9

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : la borne de droite est exclue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-2-la-borne-de-droite-est-exclue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Quel appel tire un chiffre de 0 à 9, chaque chiffre pouvant sortir ?

- A. `random.nextInt(0, 9)`
- B. `random.nextInt(1, 10)`
- C. `random.nextInt(0, 10)`
- D. `random.nextInt(10, 0)`

## Quiz : un chiffre de 0 à 9, la réponse

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : la borne de droite est exclue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-2-la-borne-de-droite-est-exclue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**C. `random.nextInt(0, 10)`**

- `nextInt(0, 9)` ne rend jamais 9.
- `nextInt(1, 10)` ne rend jamais 0.
- `nextInt(10, 0)` lance une `IllegalArgumentException` : les bornes sont dans
  le mauvais ordre.

## Étape 3 : tirer un code (1/2, lignes 5 à 11)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : tirer un code](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-3-tirer-un-code) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
import java.util.Arrays;
import java.util.Random;

public class Main {
    public static int[] generateSecret(Random random, int length) {
        int[] secret = new int[length];
        for (int i = 0; i < secret.length; i++) {
            secret[i] = random.nextInt(1, 7);
        }
        return secret;
    }
```

## Étape 3 : tirer un code (2/2, ligne 14)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : tirer un code](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-3-tirer-un-code) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
    public static void main(String[] args) {
        Random random = new Random();
        System.out.println(Arrays.toString(generateSecret(random, 4)));
        System.out.println(Arrays.toString(generateSecret(random, 4)));
    }
}
```

</div>
<div>

```text
[3, 2, 3, 5]
[4, 2, 2, 5]
```

```text
[6, 5, 6, 5]
[4, 5, 2, 1]
```

</div>
</div>

Le générateur est créé **une fois**, dans `main`, et passé en paramètre.

## Étape 4 : une graine (ligne 14)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : un hasard qu'on peut rejouer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-4-un-hasard-quon-peut-rejouer) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Seule la ligne 14 change : `Random random = new Random(42);`

Deux exécutions, ici comme chez vous :

<div class="golden-columns">
<div>

```text
[3, 4, 1, 3]
[1, 2, 6, 3]
```

</div>
<div>

```text
[3, 4, 1, 3]
[1, 2, 6, 3]
```

</div>
</div>

On ajoute la graine pour **vérifier** le programme, et on la **retire** une fois
qu'il est juste.

## Un générateur par appel (1/2, lignes 5 et 6)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : un hasard qu'on peut rejouer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-4-un-hasard-quon-peut-rejouer) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
import java.util.Arrays;
import java.util.Random;

public class Main {
    public static int[] generateSecret(int length) {
        Random random = new Random(42);
        int[] secret = new int[length];
        for (int i = 0; i < secret.length; i++) {
            secret[i] = random.nextInt(1, 7);
        }
        return secret;
    }
```

## Un générateur par appel (2/2, lignes 15 et 16)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : un hasard qu'on peut rejouer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-4-un-hasard-quon-peut-rejouer) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
    public static void main(String[] args) {
        System.out.println(Arrays.toString(generateSecret(4)));
        System.out.println(Arrays.toString(generateSecret(4)));
    }
}
```

</div>
<div>

```text
[3, 4, 1, 3]
[3, 4, 1, 3]
```

</div>
</div>

Chaque appel crée un **nouveau** générateur, qui repart de la graine.

## Quiz : la graine 42

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : un hasard qu'on peut rejouer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-4-un-hasard-quon-peut-rejouer) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Deux personnes lancent chacune, sur leur ordinateur, ce programme avec
`new Random(42)`. Qu'obtiennent-elles ?

- A. Deux codes différents : chaque ordinateur a son propre hasard.
- B. Les mêmes deux codes, dans le même ordre.
- C. Le même premier code, puis deux seconds codes différents.
- D. Une erreur : `42` n'est pas une face d'un dé.

## Quiz : la graine 42, la réponse

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : un hasard qu'on peut rejouer](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/01-tirer-au-hasard/#etape-4-un-hasard-quon-peut-rejouer) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**B. Les mêmes deux codes, dans le même ordre.**

La graine fixe toute la suite, pas seulement le premier nombre. Elle n'a aucun
rapport avec les bornes du tirage : c'est le point de départ du calcul.

## Un classement en désordre

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le problème : un classement en désordre](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#le-probleme-un-classement-en-desordre) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Le code secret gardera le nombre d'essais de chaque partie gagnée, et affichera
le classement, du meilleur score au moins bon.

Trier, tout le monde sait le faire avec des cartes. Le décrire assez
précisément pour qu'un ordinateur le refasse, c'est une autre affaire.

## Étape 1 : trier à la main

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : trier à la main](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-1-trier-a-la-main) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Par deux, les huit cartes de pique, face visible : `7 3 5 2 8 4 6 9`.

1. **Sans consigne.** Triez, puis dites à voix haute comment vous avez fait.
2. **En échangeant seulement deux cartes de place.** Triez à nouveau.

## Le tri par sélection : deux sous-buts

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : trier à la main](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-1-trier-a-la-main) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Avec la contrainte, une stratégie revient souvent. Le **tri par sélection**
répète deux sous-buts, à chaque passage :

1. **trouver la plus petite carte restante** ;
2. **la mettre à la première place non triée**, en l'échangeant.

## Étape 2 : le tri par sélection

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : regarder le tri par sélection](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-2-regarder-le-tri-par-selection) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Prédisez** : après le premier passage, dans quel ordre sont les huit cartes ?

<video controls preload="none" width="760" poster="images/tri-par-selection-sans-texte.jpg" src="../../01-seances/11-hasard-et-tri/videos/tri-par-selection-sans-texte.mp4" aria-label="Tri par sélection des huit cartes, sans son ni texte"></video>

Orange rayé : la plus petite trouvée. Vert coché : à sa place définitive.

## Étape 3 : l'indice du plus petit (1/2, lignes 2 à 10)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : trouver l'indice du plus petit](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-3-trouver-lindice-du-plus-petit) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static int findMinIndex(int[] values, int start) {
        int minIndex = start;
        for (int j = start + 1; j < values.length; j++) {
            if (values[j] < values[minIndex]) {
                minIndex = j;
            }
        }
        return minIndex;
    }
```

On garde la **place**, on compare les **valeurs**.

## Étape 3 : l'indice du plus petit (2/2, lignes 14 et 15)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : trouver l'indice du plus petit](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-3-trouver-lindice-du-plus-petit) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(findMinIndex(cards, 0));
        System.out.println(findMinIndex(cards, 4));
    }
}
```

</div>
<div>

```text
3
5
```

</div>
</div>

Le 2 est à la place 3. À partir de la place 4, parmi `8 4 6 9`, le 4 est à la
place 5.

## Quiz : `findMinIndex(cards, 5)`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : trouver l'indice du plus petit](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-3-trouver-lindice-du-plus-petit) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Avec la même main `7 3 5 2 8 4 6 9`, que rend `findMinIndex(cards, 5)` ?

- A. `4` : la plus petite carte à partir de la place 5.
- B. `0` : la plus petite est la première des cartes regardées.
- C. `3` : la place du 2, la plus petite de toutes.
- D. `5` : la place du 4.

## Quiz : `findMinIndex(cards, 5)`, la réponse

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : trouver l'indice du plus petit](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-3-trouver-lindice-du-plus-petit) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**D. `5` : la place du 4.**

- À partir de la place 5, il reste `4 6 9` : le 4 est déjà à la place
  `start`, et `minIndex` reste à 5.
- Une **place**, comptée depuis le début du tableau, jamais une valeur.
- Le 2 de la place 3 n'est pas regardé : il est avant `start`.

## Étape 4 : un échange qui écrase (lignes 5 et 6)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : échanger deux cases](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-4-echanger-deux-cases) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
import java.util.Arrays;

public class Main {
    public static void swapValues(int[] values, int i, int j) {
        values[i] = values[j];
        values[j] = values[i];
    }

    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        swapValues(cards, 0, 3);
        System.out.println(Arrays.toString(cards));
    }
}
```

</div>
<div>

```text
[2, 3, 5, 2, 8, 4, 6, 9]
```

</div>
</div>

## Étape 4 : sauvegarder avant d'écraser (lignes 5 à 7)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : échanger deux cases](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-4-echanger-deux-cases) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
import java.util.Arrays;

public class Main {
    public static void swapValues(int[] values, int i, int j) {
        int saved = values[i];
        values[i] = values[j];
        values[j] = saved;
    }

    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        swapValues(cards, 0, 3);
        System.out.println(Arrays.toString(cards));
    }
}
```

</div>
<div>

```text
[2, 3, 5, 7, 8, 4, 6, 9]
```

</div>
</div>

## Le premier passage

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : échanger deux cases](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-4-echanger-deux-cases) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

`findMinIndex(cards, 0)` rend 3, et `swapValues(cards, 0, 3)` échange les places
0 et 3 : c'est exactement le **premier passage** du tri.

Et le deuxième passage ? Quels deux appels faut-il écrire ?

## Étape 5 : le tri, dans `main` (lignes 22 à 29)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : le tri, dans main](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-5-le-tri-dans-main) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(Arrays.toString(cards));
        for (int i = 0; i < cards.length - 1; i++) {
            // trouver la plus petite restante
            int minIndex = findMinIndex(cards, i);
            // la mettre à la première place non triée
            swapValues(cards, i, minIndex);
            System.out.println(Arrays.toString(cards));
        }
    }
```

## Étape 5 : ce que dit la sortie

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : le tri, dans main](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-5-le-tri-dans-main) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```text
[7, 3, 5, 2, 8, 4, 6, 9]
[2, 3, 5, 7, 8, 4, 6, 9]
[2, 3, 5, 7, 8, 4, 6, 9]
[2, 3, 4, 7, 8, 5, 6, 9]
[2, 3, 4, 5, 8, 7, 6, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
```

</div>
<div>

- Les lignes 2 et 3 sont identiques : le 3 s'échange avec lui-même.
- Les lignes 6 à 8 aussi : les cartes sont triées dès le cinquième passage,
  mais le programme ne le sait pas.
- Sept passages pour huit cartes : `cards.length - 1`.

</div>
</div>

## Étape 6 : une fonction qui trie (lignes 20 à 27)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : une fonction qui trie](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-6-une-fonction-qui-trie) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
    public static void sortBySelection(int[] values) {
        for (int i = 0; i < values.length - 1; i++) {
            // trouver la plus petite restante
            int minIndex = findMinIndex(values, i);
            // la mettre à la première place non triée
            swapValues(values, i, minIndex);
        }
    }
```

Elle ne fait que trier : `main` appelle `sortBySelection(cards);`, puis affiche
une fois.

## Quiz : après trois passages

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : pourquoi length - 1 ?](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-7-pourquoi-length-1) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Après **trois** passages du tri par sélection, que peut-on dire des cartes ?

- A. Elles sont triées entre elles, mais une plus petite peut encore arriver à
  gauche.
- B. Les trois plus petites sont à gauche, chacune à sa place définitive.
- C. Les trois plus grandes sont à droite, à leur place définitive.
- D. Rien : il faut attendre la fin pour savoir où est chaque carte.

## Quiz : après trois passages, la réponse

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : pourquoi length - 1 ?](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/02-trier-par-selection/#etape-7-pourquoi-length-1) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**B. Les trois plus petites sont à gauche, chacune à sa place définitive.**

Chaque passage choisit la plus petite carte **restante** : le 2, le 3 et le 4,
dans cet ordre, et plus rien ne les déplacera. La réponse C décrit le tri à
bulles.

Après sept passages, la huitième carte est forcément la plus grande : pas de
huitième passage.

## D'autres façons de trier

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : D'autres façons de trier](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Pour chaque tri, demandez-vous ce qu'un passage garantit.**

## Étape 1 : le tri à bulles

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : le tri à bulles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-1-le-tri-a-bulles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Comparer chaque carte avec sa voisine de droite, et les échanger si elles sont
dans le désordre.** Un passage va de gauche à droite.

Par deux, avec `7 3 5 2 8 4 6 9` : jouez le premier passage. Quelle carte
arrive à la dernière place ? Est-ce un hasard ?

## Le tri à bulles

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : le tri à bulles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-1-le-tri-a-bulles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<video controls preload="none" width="760" poster="images/tri-a-bulles-sans-texte.jpg" src="../../01-seances/11-hasard-et-tri/videos/tri-a-bulles-sans-texte.mp4" aria-label="Tri à bulles des huit cartes, sans son ni texte"></video>

Orange rayé : les deux voisines comparées. Vert coché : à sa place définitive.

## Le tri à bulles, dans `main` (lignes 13 à 20)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : le tri à bulles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-1-le-tri-a-bulles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(Arrays.toString(cards));
        for (int i = 0; i < cards.length - 1; i++) {
            for (int j = 0; j < (cards.length - 1) - i; j++) {
                if (cards[j] > cards[j + 1]) {
                    swapValues(cards, j, j + 1);
                }
            }
            System.out.println(Arrays.toString(cards));
        }
    }
```

## Le tri à bulles : la sortie

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : le tri à bulles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-1-le-tri-a-bulles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```text
[7, 3, 5, 2, 8, 4, 6, 9]
[3, 5, 2, 7, 4, 6, 8, 9]
[3, 2, 5, 4, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
```

</div>
<div>

- La boucle intérieure s'arrête à `(cards.length - 1) - i` : le bout est déjà
  trié.
- Triées après le **troisième** passage, mais le tri fait les quatre suivants.

</div>
</div>

## Quiz : après deux passages

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : le tri à bulles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-1-le-tri-a-bulles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Après **deux** passages du tri à bulles, que peut-on dire des cartes ?

- A. Les deux plus petites sont à gauche, à leur place définitive.
- B. Les deux plus grandes sont à droite, à leur place définitive.
- C. Chaque carte a bougé d'une place au plus à chaque passage.
- D. Rien : une carte peut encore être déplacée n'importe où.

## Quiz : après deux passages, la réponse

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : le tri à bulles](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-1-le-tri-a-bulles) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**B. Les deux plus grandes sont à droite, à leur place définitive.**

Chaque passage pousse la plus grande carte restante jusqu'au bout :
`[3, 2, 5, 4, 6, 7, 8, 9]`. La réponse A décrit le tri par sélection. Dès le
premier passage, le 7 traverse trois places. Les cartes de gauche ne sont pas
triées : le 3 est avant le 2.

## Étape 2 : deux tris, deux garanties

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : deux tris, deux garanties](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-2-deux-tris-deux-garanties) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Tri       | Ce qu'un passage garantit                                   |
| :-------- | :---------------------------------------------------------- |
| Sélection | la plus petite restante est à gauche, à sa place définitive |
| Bulles    | la plus grande restante est à droite, à sa place définitive |

Mêmes 28 comparaisons, mais 4 échanges utiles pour la sélection (et 3 sans
effet), 10 pour les bulles.

## Et Java, il trie comment ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : deux tris, deux garanties](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#etape-2-deux-tris-deux-garanties) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        Arrays.sort(cards);
        System.out.println(Arrays.toString(cards));
    }
}
```

</div>
<div>

```text
[2, 3, 4, 5, 6, 7, 8, 9]
```

</div>
</div>

Un _Dual-Pivot Quicksort_, dit sa documentation : un tri rapide à **deux**
pivots. Le tri rapide est en _Pour aller plus loin_, à la fin.

## Activité - Des tris en duo

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité - Des tris en duo](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/04-activite-des-tris-en-duo/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Une paire, ce sont deux cartes qui décrivent le même programme.**

## Code secret - Étape 4

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Mini-projet - Code secret, étape 4](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/05-code-secret-etape-4/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Gardez la graine `42` jusqu'à la fin de la page, et retirez-la avant le
rendu. Chaque sortie de la page doit être exactement la vôtre.**

Tirer le code au hasard, rejouer à la demande, garder un classement.

## La fin de deux parties gagnées

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Ce que vous construisez aujourd'hui](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/05-code-secret-etape-4/#ce-que-vous-construisez-aujourdhui) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Trouvé en 2 essai(s) !
Classement : 2
Rejouer ? (1 = oui, 0 = non) : 2
Tapez un nombre entre 0 et 1.
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Classement : 1 2
Rejouer ? (1 = oui, 0 = non) : 0
```

## Le bug des zéros

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : 4.3. Comprendre le bug](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/05-code-secret-etape-4/#43-comprendre-le-bug) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Trouvé en 2 essai(s) !
Classement : 0
[0, 0, 0, 0, 0, 0, 0, 0, 0, 2]
```

Le tableau a **dix** cases, les cases vides valent `0`. Le tri trie tout le
tableau : les neuf zéros passent devant.

Il ne faut trier que les `count` premières cases.

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer les parties 1 à 4 de l'étape 4 du code secret, et **retirer la
  graine** : c'est le jeu que vous rendrez en séance 12.
- Remplir le questionnaire 11 **à la main**, et l'apporter en séance 12.
- Faire l'exercice _Trier dans l'autre sens_.
- Juste avant la séance suivante, réécrire de mémoire `sortBySelection` et ses
  deux fonctions.

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 11](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/11-hasard-et-tri/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/11-hasard-et-tri/11-hasard-et-tri-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md

## Annexe - Pour aller plus loin : le tri rapide

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Pour aller plus loin](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#pour-aller-plus-loin) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

<!-- _class: lead -->

**Facultatif, et non évalué : ni dans les questionnaires, ni à l'oral.**

Le tri rapide ; `Arrays.sort` en utilise une version plus élaborée. Il demande
une notion que le cours ne voit pas : une fonction qui s'appelle elle-même.

## Le tri rapide en une phrase

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le tri rapide](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-tri-rapide) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

**Choisir une carte, le pivot, et ranger les plus petites à sa gauche, les plus
grandes à sa droite ; recommencer de chaque côté.**

Avec les cartes : le pivot est le 7, la première carte. Faites deux tas. Où le 7
va-t-il se placer ?

Dans un tableau, une **frontière** marque la dernière carte plus petite que le
pivot. À la fin, le pivot s'échange avec la carte de la frontière : la gauche
du 7 devient `6 3 5 2 4`, pas l'ordre de vos tas.

## Le tri rapide

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le tri rapide](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-tri-rapide) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

<video controls preload="none" width="760" poster="images/tri-rapide-sans-texte.jpg" src="../../01-seances/11-hasard-et-tri/videos/tri-rapide-sans-texte.mp4" aria-label="Tri rapide des huit cartes, sans son ni texte"></video>

Double bord bleu : le pivot. Trait bleu : la partie à partager.

## Le partage (1/3, lignes 10 à 21)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

```java
    public static int splitAroundPivot(int[] values, int start, int end) {
        int pivot = values[start];
        int border = start;
        for (int j = start + 1; j < end; j++) {
            if (values[j] < pivot) {
                border++;
                swapValues(values, border, j);
            }
        }
        swapValues(values, start, border);
        return border;
    }
```

## Une fonction qui s'appelle elle-même (2/3, lignes 23 à 32)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

```java
    public static void sortByPivot(int[] values, int start, int end) {
        if ((end - start) > 1) {
            // partager autour du pivot, qui arrive à sa place définitive
            int pivotIndex = splitAroundPivot(values, start, end);
            System.out.println("Pivot " + values[pivotIndex] + " : " + Arrays.toString(values));
            // trier chaque côté de la même façon
            sortByPivot(values, start, pivotIndex);
            sortByPivot(values, pivotIndex + 1, end);
        }
    }
```

Elle s'arrête quand il reste une carte ou aucune : `(end - start) > 1` est
faux.

## Le tri rapide en Java (3/3, ligne 37)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

```java
    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(Arrays.toString(cards));
        sortByPivot(cards, 0, cards.length);
    }
}
```

## Le tri rapide : la sortie

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

```text
[7, 3, 5, 2, 8, 4, 6, 9]
Pivot 7 : [6, 3, 5, 2, 4, 7, 8, 9]
Pivot 6 : [4, 3, 5, 2, 6, 7, 8, 9]
Pivot 4 : [2, 3, 4, 5, 6, 7, 8, 9]
Pivot 2 : [2, 3, 4, 5, 6, 7, 8, 9]
Pivot 8 : [2, 3, 4, 5, 6, 7, 8, 9]
```

## À lire, pas à écrire

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

- `splitAroundPivot` partage de `start` à `end` **exclue**, et rend la place
  finale du pivot.
- `sortByPivot` s'appelle elle-même : elle est **récursive**. Chaque appel a
  ses propres `start` et `end`.
- Le côté gauche du 7 est trié entièrement (pivots 6, 4, 2) avant le côté
  droit (pivot 8).
- Le 3, le 5 et le 9, seuls de leur côté, n'ont pas de ligne.
- Ce cours ne vous demande pas d'écrire une fonction récursive.

## Quiz : après le premier partage

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

Après le **premier** partage, `[6, 3, 5, 2, 4, 7, 8, 9]`, que peut-on dire ?

- A. Les cartes de gauche, `6 3 5 2 4`, sont triées entre elles.
- B. Le 6 est à sa place définitive : c'est le premier.
- C. Le 7 est à sa place définitive, et aucune carte ne passera plus d'un côté
  à l'autre.
- D. Rien : le tri rapide ne garantit rien avant la fin.

## Quiz : après le premier partage, la réponse

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le code : une fonction qui s'appelle elle-même](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/11-hasard-et-tri/03-dautres-facons-de-trier/#le-code-une-fonction-qui-sappelle-elle-meme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _header: "**Hasard et tri - Pour aller plus loin (facultatif, non évalué)**" -->

**C. Le 7 est à sa place définitive, et aucune carte ne passera plus d'un côté
à l'autre.**

Les cartes de gauche sont seulement **plus petites que 7**, pas triées. Le 6
n'est en tête que parce qu'il a été échangé avec le pivot.
