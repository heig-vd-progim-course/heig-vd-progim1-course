---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - Exceptions
description: Séance "Exceptions" - lire une trace, rattraper avec try et catch, redemander une saisie, lancer avec throw, et étape 3 du code secret - pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/10-exceptions/
header: "**Exceptions**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->

# Exceptions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 10](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 10](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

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

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 10](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

**Avez-vous lu le support de cours avant ces diapositives ?**

Les diapositives ne suffisent pas : donnez à l'IA le support, pas ce PDF.
L'adresse du chapitre est écrite en bas de chaque diapositive.

```text
Lis ce chapitre du support de cours ProgIM1 : <adresse>
Résume-le avec ses exemples, puis pose-moi
trois questions pour vérifier que j'ai compris.
Si tu ne peux pas ouvrir l'adresse, dis-le-moi au lieu de deviner.
```

## La séance précédente : les grilles

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 09](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Une grille est un tableau de tableaux : `grades[ligne][colonne]`.
- Deux boucles imbriquées, et la bonne `length` pour chacune.
- Un tableau passé à une fonction n'est pas copié.
- Le code secret s'arrête au premier caractère qui n'est pas un chiffre.

## Objectifs de cette séance (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

À la fin de cette séance, vous devriez être capable de :

- distinguer une erreur de compilation d'une exception ;
- lire une trace : son type, son message, et le chemin des appels ;
- dessiner ce chemin avec un diagramme de séquence ;
- rattraper une exception précise avec `try` et `catch`, et afficher son message
  avec `getMessage()`.

## Objectifs de cette séance (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Objectifs](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/#objectifs) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- expliquer pourquoi `catch (Exception e)` est un piège ;
- redemander une saisie jusqu'à ce qu'elle soit valide ;
- choisir entre un `if` et une exception pour refuser une valeur ;
- lancer une exception avec `throw`.

## Un programme qui s'arrête net

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le problème : un programme qui s'arrête net](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#le-probleme-un-programme-qui-sarrete-net) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
        System.out.println("Fin du programme");
    }
}
```

</div>
<div>

```text
Note : 4.5
Note acceptée : 4.5
Fin du programme
```

</div>
</div>

## Et si la personne tape `abc` ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le problème : un programme qui s'arrête net](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#le-probleme-un-programme-qui-sarrete-net) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Note : abc
Exception in thread "main" java.lang.NumberFormatException: For input string: "abc"
	at java.base/jdk.internal.math.FloatingDecimal.check(FloatingDecimal.java:2324)
	at java.base/jdk.internal.math.FloatingDecimal.readJavaFormatString(FloatingDecimal.java:1928)
	at java.base/jdk.internal.math.FloatingDecimal.parseDouble(FloatingDecimal.java:110)
	at java.base/java.lang.Double.parseDouble(Double.java:971)
	at Main.readGrade(Main.java:3)
	at Main.main(Main.java:7)
```

Ni _"Note acceptée"_, ni _"Fin du programme"_ : une **exception**.

## Étape 1 : lire la trace

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : lire la trace](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-1-lire-la-trace) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- **La première ligne** dit ce qui s'est passé : le **type**,
  `NumberFormatException`, et le **message**, `For input string: "abc"`.
- **Les lignes `at`** disent où, de haut en bas : chacune a été appelée par
  celle du dessous.
- `at Main.readGrade(Main.java:3)` : **la première ligne qui parle de `Main`**,
  là où tout s'est arrêté.
- `at Main.main(Main.java:7)` : qui avait appelé `readGrade`.

## Étape 2 : dessiner la trace

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : dessiner la trace](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-2-dessiner-la-trace) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

![h:420](./images/sequence-arret.svg)

## Trois flèches

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : dessiner la trace](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-2-dessiner-la-trace) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

![h:250](./images/sequence-valeur.svg)

- Flèche pleine : un **appel**. Pointillée : une **valeur rendue**.
- Pointillée, en rouge, terminée par une croix : une **exception qui remonte**.

## Étape 3 : `try` et `catch` (lignes 7 et 10 à 12)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : rattraper avec try et catch](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-3-rattraper-avec-try-et-catch) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        try {
            double grade = readGrade("Note : ");
            System.out.println("Note acceptée : " + grade);
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note.");
        }
        System.out.println("Fin du programme");
    }
}
```

</div>
<div>

```text
Note : abc
Ce n'est pas une note.
Fin du programme
```

```text
Note : 4.5
Note acceptée : 4.5
Fin du programme
```

</div>
</div>

## Le reste du `try` est sauté

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : rattraper avec try et catch](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-3-rattraper-avec-try-et-catch) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Avec `abc`, l'exception naît pendant la ligne 8.
- La ligne 9 est **sautée** : Java passe au `catch`, ligne 11.
- Puis le programme continue normalement, ligne 13.
- Avec `4.5`, aucune exception : le `catch` est ignoré.

## Le `catch` arrête la remontée

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : rattraper avec try et catch](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-3-rattraper-avec-try-et-catch) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

![h:420](./images/sequence-catch.svg)

## Étape 4 : `e.getMessage()` (ligne 11)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : afficher le message de l'exception](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-4-afficher-le-message-de-lexception) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        try {
            double grade = readGrade("Note : ");
            System.out.println("Note acceptée : " + grade);
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note : " + e.getMessage());
        }
        System.out.println("Fin du programme");
    }
}
```

</small>

## Étape 4 : trois saisies

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : afficher le message de l'exception](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-4-afficher-le-message-de-lexception) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Note : abc
Ce n'est pas une note : For input string: "abc"
Fin du programme
```

```text
Note : 4,5
Ce n'est pas une note : For input string: "4,5"
Fin du programme
```

```text
Note :
Ce n'est pas une note : empty String
Fin du programme
```

## Étape 5 : déclarée dans le `try` (ligne 8)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : ce qui est déclaré dans le try reste dans le try](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-5-ce-qui-est-declare-dans-le-try-reste-dans-le-try) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        try {
            double grade = readGrade("Note : ");
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note : " + e.getMessage());
        }
        System.out.println("Note acceptée : " + grade);
    }
}
```

</small>

## Étape 5 : `grade` n'existe plus ligne 12

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 5 : ce qui est déclaré dans le try reste dans le try](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-5-ce-qui-est-declare-dans-le-try-reste-dans-le-try) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Main.java:12: error: cannot find symbol
        System.out.println("Note acceptée : " + grade);
                                                ^
  symbol:   variable grade
  location: class Main
1 error
```

- Une **erreur de compilation** : `grade` n'existe que dans le `try`.
- Ce qui a besoin de `grade` va **dans** le `try`.

## Étape 6 : un autre type (ligne 10)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : le catch ne rattrape que ce qu'il nomme](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-6-le-catch-ne-rattrape-que-ce-quil-nomme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        try {
            double grade = readGrade("Note : ");
            System.out.println("Note acceptée : " + grade);
        } catch (ArithmeticException e) {
            System.out.println("Ce n'est pas une note : " + e.getMessage());
        }
        System.out.println("Fin du programme");
    }
}
```

</small>

## Étape 6 : la trace traverse le `try`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 6 : le catch ne rattrape que ce qu'il nomme](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-6-le-catch-ne-rattrape-que-ce-quil-nomme) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Note : abc
Exception in thread "main" java.lang.NumberFormatException: For input string: "abc"
	at java.base/jdk.internal.math.FloatingDecimal.check(FloatingDecimal.java:2324)
	at java.base/jdk.internal.math.FloatingDecimal.readJavaFormatString(FloatingDecimal.java:1928)
	at java.base/jdk.internal.math.FloatingDecimal.parseDouble(FloatingDecimal.java:110)
	at java.base/java.lang.Double.parseDouble(Double.java:971)
	at Main.readGrade(Main.java:3)
	at Main.main(Main.java:8)
```

Dernière ligne : `Main.java:8`, et non plus `:7`. Le type du `catch` se lit sur
la première ligne de la trace.

## Étape 7 : `catch (Exception e)` (ligne 10)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : pourquoi ne pas tout rattraper](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-7-pourquoi-ne-pas-tout-rattraper) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<div class="golden-columns">
<div>

```java
public class Main {
    public static int computeAverage(int total, int count) {
        return total / count;
    }

    public static void main(String[] args) {
        try {
            int count = Integer.parseInt(IO.readln("Nombre de notes : "));
            System.out.println("Moyenne : " + computeAverage(20, count));
        } catch (Exception e) {
            System.out.println("Ce n'est pas un nombre.");
        }
    }
}
```

</div>
<div>

```text
Nombre de notes : quatre
Ce n'est pas un nombre.
```

```text
Nombre de notes : 0
Ce n'est pas un nombre.
```

</div>
</div>

## Le `catch` large ment

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 7 : pourquoi ne pas tout rattraper](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/01-lire-et-rattraper-une-exception/#etape-7-pourquoi-ne-pas-tout-rattraper) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Nombre de notes : 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.computeAverage(Main.java:3)
	at Main.main(Main.java:9)
```

- Avec `catch (NumberFormatException e)`, la vérité : la ligne 3 divise par
  zéro.
- **Rattrapez l'exception précise que vous attendez, et seulement elle.**

## Rattraper ne suffit pas

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Le problème : rattraper ne suffit pas](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#le-probleme-rattraper-ne-suffit-pas) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Le programme ne s'arrête plus. Mais il n'a toujours pas de note.

Nous aimerions qu'il **redemande**.

Et `7` passe sans encombre : c'est un nombre, pas une note.

## Étape 1 : redemander (1/2, lignes 3 à 13)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : redemander tant que la saisie échoue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-1-redemander-tant-que-la-saisie-echoue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static double readGrade(String question) {
        double grade = 0;
        boolean isValid = false;
        while (!isValid) {
            try {
                grade = Double.parseDouble(IO.readln(question));
                isValid = true;
            } catch (NumberFormatException e) {
                System.out.println("Ce n'est pas une note : " + e.getMessage());
            }
        }
        return grade;
    }
```

</small>

## Étape 1 : redemander (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : redemander tant que la saisie échoue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-1-redemander-tant-que-la-saisie-echoue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
    }
}
```

</small>

<small>

```text
Note : abc
Ce n'est pas une note : For input string: "abc"
Note : 4,5
Ce n'est pas une note : For input string: "4,5"
Note : 4.5
Note acceptée : 4.5
```

</small>

## La ligne 8 seulement si la ligne 7 réussit

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : redemander tant que la saisie échoue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-1-redemander-tant-que-la-saisie-echoue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- `isValid` vaut `false` tant qu'aucune saisie n'a réussi.
- Si `parseDouble` lance l'exception, la ligne 8 est sautée.
- `isValid` reste à `false`, et la boucle repart.
- `grade = 0` à la ligne 3 : sans cette valeur, le compilateur refuse
  `return grade`.

## L'exception ne dépasse plus `readGrade`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : redemander tant que la saisie échoue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-1-redemander-tant-que-la-saisie-echoue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

![h:440](./images/sequence-boucle.svg)

## Où placer le `catch` ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 1 : redemander tant que la saisie échoue](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-1-redemander-tant-que-la-saisie-echoue) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Là où l'on sait **quoi faire** de l'erreur.

`readGrade` peut reposer la question : le `catch` va dans `readGrade`.

## Étape 2 : `readGrade` (1/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : 7 n'est pas une exception](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-2-7-nest-pas-une-exception) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small><small>

```java
public static double readGrade(String question) {
    double grade = 0;
    boolean isValid = false;
    while (!isValid) {
        try {
            grade = Double.parseDouble(IO.readln(question));
            if (isValidGrade(grade)) {
                isValid = true;
            } else {
                System.out.println("Note hors limites : " + grade);
            }
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note : " + e.getMessage());
        }
    }
    return grade;
}
```

</small></small>

## Étape 2 : le reste du fichier (2/2)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : 7 n'est pas une exception](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-2-7-nest-pas-une-exception) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```java
public class Main {
    public static boolean isValidGrade(double grade) {
        return (grade >= 1) && (grade <= 6);
    }

    // readGrade, diapositive précédente

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
    }
}
```

## Étape 2 : `abc`, puis `7`, puis `4.5`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : 7 n'est pas une exception](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-2-7-nest-pas-une-exception) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Note : abc
Ce n'est pas une note : For input string: "abc"
Note : 7
Note hors limites : 7.0
Note : 4.5
Note acceptée : 4.5
```

## Deux refus, deux outils

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 2 : 7 n'est pas une exception](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-2-7-nest-pas-une-exception) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

| Saisie | Qui la refuse                   | Avec quoi                |
| :----- | :------------------------------ | :----------------------- |
| `abc`  | Java, dans `Double.parseDouble` | Une exception, rattrapée |
| `7`    | Votre programme, ligne 12       | Un `if`                  |

Pour une valeur correcte pour Java mais pas pour votre programme, un `if`
suffit.

## Étape 3 : `throw` (lignes 2 à 6 et 11)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lancer une exception avec throw](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-3-lancer-une-exception-avec-throw) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void checkGrade(double grade) {
        if ((grade < 1) || (grade > 6)) {
            throw new IllegalArgumentException("Note hors limites : " + grade);
        }
    }

    public static void main(String[] args) {
        checkGrade(4.5);
        System.out.println("4.5 est une note valide");
        checkGrade(7);
        System.out.println("7 est une note valide");
    }
}
```

</small>

## Une exception lancée par votre code

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 3 : lancer une exception avec throw](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-3-lancer-une-exception-avec-throw) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
4.5 est une note valide
Exception in thread "main" java.lang.IllegalArgumentException: Note hors limites : 7.0
	at Main.checkGrade(Main.java:4)
	at Main.main(Main.java:11)
```

- `throw` quitte la fonction **sans** rendre de valeur.
- `IllegalArgumentException` : l'argument reçu n'est pas acceptable.

## Étape 4 : deux `catch` (1/2, ligne 14)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : rattraper l'exception qu'on a lancée](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-4-rattraper-lexception-quon-a-lancee) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
public class Main {
    public static void checkGrade(double grade) {
        if ((grade < 1) || (grade > 6)) {
            throw new IllegalArgumentException("Note hors limites : " + grade);
        }
    }

    public static double readGrade(String question) {
        double grade = 0;
        boolean isValid = false;
        while (!isValid) {
            try {
                grade = Double.parseDouble(IO.readln(question));
                checkGrade(grade);
                isValid = true;
```

</small>

## Étape 4 : deux `catch` (2/2, lignes 16 à 19)

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : rattraper l'exception qu'on a lancée](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-4-rattraper-lexception-quon-a-lancee) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<small>

```java
            } catch (NumberFormatException e) {
                System.out.println("Ce n'est pas une note : " + e.getMessage());
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
        return grade;
    }

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
    }
}
```

</small>

## L'exception naît dans `checkGrade`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Étape 4 : rattraper l'exception qu'on a lancée](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#etape-4-rattraper-lexception-quon-a-lancee) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

![w:1100](./images/sequence-throw.svg)

La sortie est celle de l'étape 2 : `Note hors limites : 7.0`.

## L'ordre des `catch` compte

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'ordre des catch compte](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#lordre-des-catch-compte) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

Les deux `catch` échangés, `IllegalArgumentException` d'abord :

```text
Main.java:18: error: exception NumberFormatException has already been caught
            } catch (NumberFormatException e) {
              ^
1 error
```

- Pour Java, toute `NumberFormatException` est **aussi** une
  `IllegalArgumentException`.
- **Le `catch` le plus précis d'abord.**

## Une sorte d'`IllegalArgumentException`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : L'ordre des catch compte](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#lordre-des-catch-compte) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

![h:360](./images/heritage-exceptions.svg)

La flèche se lit _"est une sorte de"_. Un `catch` rattrape aussi ce qui est en
dessous.

## `if` ou `throw` ?

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : if ou throw ?](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/02-redemander-valider-lancer/#if-ou-throw) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Les étapes 2 et 4 affichent la même chose. Ici, le `if` suffit.
- `throw` sert quand la fonction qui **détecte** le problème n'est pas celle qui
  sait **quoi en faire**.
- `checkGrade` ne sait pas si son appelant peut redemander : elle lance, et
  l'appelant décide.
- Pour le code secret : un `if`.

## Activité - Des exceptions en trio

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Activité - Des exceptions en trio](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/03-activite-des-exceptions-en-trio/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Un trio, ce sont trois cartes qui décrivent le même programme, avec la même
saisie.**

## Atelier - Rattraper et redemander

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Atelier - Rattraper et redemander](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/04-atelier-rattraper-et-redemander/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Avant d'exécuter un programme, marquez la ligne où l'exception naît et celle
où elle s'arrête.**

## Code secret - Étape 3

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Mini-projet - Code secret, étape 3](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/05-code-secret-etape-3/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

**Avant d'écrire une partie, provoquez l'erreur qu'elle doit corriger, et lisez
ce que le jeu affiche.**

Ne plus s'arrêter sur `abc`, refuser les chiffres hors limites.

## Le jeu s'arrête sur `abc`

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : 1. Ne plus s'arrêter sur abc](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/05-code-secret-etape-3/#1-ne-plus-sarreter-sur-abc) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : abc
Exception in thread "main" java.lang.NumberFormatException: For input string: "abc"
	at java.base/java.lang.NumberFormatException.forInputString(NumberFormatException.java:67)
	at java.base/java.lang.Integer.parseInt(Integer.java:565)
	at java.base/java.lang.Integer.parseInt(Integer.java:662)
	at Main.readGuess(Main.java:7)
	at Main.main(Main.java:63)
```

`readDigit` lit **un** chiffre et redemande ; un `if` refuse `9` et `0`.

## Ce que vous construisez aujourd'hui

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Ce que vous construisez aujourd'hui](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/05-code-secret-etape-3/#ce-que-vous-construisez-aujourdhui) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

```text
Chiffre 1 : 1
Chiffre 2 : 9
Tapez un chiffre entre 1 et 6.
Chiffre 2 : 2
Chiffre 3 : 0
Tapez un chiffre entre 1 et 6.
Chiffre 3 : 3
Chiffre 4 : x
Ce n'est pas un chiffre : For input string: "x"
Chiffre 4 : 4
1 2 3 4 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
```

## À vous de jouer !

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : À faire pour la séance suivante](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/#a-faire-pour-la-seance-suivante) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

- Terminer les parties 1 et 2 de l'étape 3 du code secret.
- Remplir le questionnaire 10 **à la main**, et l'apporter en séance 11.
- Terminer la partie _Écrire une fonction_ de l'atelier.
- Avant la séance suivante, réécrire de mémoire le `readGrade` de l'étape 4 de
  la deuxième théorie.

## Questions

<!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [Support : Séance 10](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)" -->

<!-- _class: lead -->

Est-ce que vous avez des questions ?

<!-- URLs -->

[presentation-web]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/10-exceptions/
[presentation-pdf]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/10-exceptions/10-exceptions-presentation.pdf
[cours]:
	https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/10-exceptions/
[license]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
