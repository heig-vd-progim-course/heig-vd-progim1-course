# Tirer au hasard

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Tirer un nombre entier au hasard entre deux bornes, en sachant laquelle est
exclue. Puis rendre un programme au hasard **reproductible**, pour pouvoir le
vérifier.

## Le problème : un code secret qui n'a rien de secret

Depuis la séance 08, votre code secret commence par cette ligne :

```java
int[] secret = {1, 2, 3, 4};
```

Le code est le même à chaque partie, et quiconque a lu le programme le connaît.
Il faut que l'ordinateur le **tire au hasard**, comme on lance un dé.

## Étape 1 : lancer un dé

Java sait tirer des nombres au hasard avec un **générateur**, de type `Random` :

```java title="Main.java" linenums="1" hl_lines="1 5-6"
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random random = new Random();
        int die = random.nextInt(1, 7);
        System.out.println("Le dé tombe sur " + die);
    }
}
```

Trois exécutions, trois résultats :

```text
Le dé tombe sur 3
```

```text
Le dé tombe sur 4
```

```text
Le dé tombe sur 3
```

Les vôtres seront différents : c'est tout l'intérêt.

- **Ligne 1** : `Random` vient de la bibliothèque de Java, comme `Arrays`. Il
  faut l'importer.
- **Ligne 5** : comme `new int[7]` crée un tableau, `new Random()` crée un
  générateur, rangé dans la variable `random`. `Random`, avec une majuscule,
  est le **type** ; `random`, avec une minuscule, est **la variable**. On crée
  le générateur **une fois**, puis on lui demande autant de nombres qu'on
  veut.
- **Ligne 6** : `random.nextInt(1, 7)` demande un nombre entier **à la
  variable** `random`, pas au type `Random`.

## Étape 2 : la borne de droite est exclue

!!! tip "Prédisez avant de lire la suite"

    Pourquoi `7`, si un dé va de 1 à 6 ? Le programme ci-dessous lance le dé
    6000 fois et compte combien de fois chaque face sort : la case `counts[3]`
    compte les 3. Si l'on écrit `nextInt(1, 6)` au lieu de `nextInt(1, 7)`, que
    contiendra la case `counts[6]` ? Et, à peu près, les autres cases ?

=== "Avec `nextInt(1, 7)`"

    ```java title="Main.java" linenums="1" hl_lines="8"
    import java.util.Random;

    public class Main {
        public static void main(String[] args) {
            Random random = new Random();
            int[] counts = new int[7];
            for (int i = 0; i < 6000; i++) {
                int die = random.nextInt(1, 7);
                counts[die] = counts[die] + 1;
            }
            for (int face = 1; face <= 6; face++) {
                System.out.println(face + " : " + counts[face]);
            }
        }
    }
    ```

    ```text
    1 : 993
    2 : 1019
    3 : 967
    4 : 992
    5 : 996
    6 : 1033
    ```

=== "Avec `nextInt(1, 6)`"

    ```java title="Main.java" linenums="1" hl_lines="8"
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

    ```text
    1 : 1182
    2 : 1183
    3 : 1290
    4 : 1180
    5 : 1165
    6 : 0
    ```

Seule la ligne 8 change. Le tableau `counts` a sept cases pour que l'indice
soit la face elle-même : `counts[3]` compte les 3, et la case 0 ne sert pas.

Avec `nextInt(1, 6)`, le 6 ne sort **jamais**, même en 6000 lancers. Le premier
nombre est inclus, le second est exclu :

| Appel               | Nombres possibles |
| :------------------ | :---------------- |
| `nextInt(1, 7)`     | 1, 2, 3, 4, 5, 6  |
| `nextInt(1, 6)`     | 1, 2, 3, 4, 5     |

C'est la même convention que la boucle `for (int i = 0; i < values.length;
i++)` : on part de la première valeur, et on s'arrête **avant** la seconde.

Les nombres de chaque case ne sont pas exactement 1000 avec `nextInt(1, 7)`,
ni 1200 avec `nextInt(1, 6)` : le hasard ne distribue pas les faces à tour de
rôle. Ils en restent proches.

??? note "Deux erreurs à reconnaître"

    Si les bornes sont dans le mauvais ordre, `nextInt` lance une exception :

    ```java title="Main.java" linenums="1" hl_lines="6"
    import java.util.Random;

    public class Main {
        public static void main(String[] args) {
            Random random = new Random();
            int die = random.nextInt(7, 1);
            System.out.println("Le dé tombe sur " + die);
        }
    }
    ```

    ```text
    Exception in thread "main" java.lang.IllegalArgumentException: bound must be greater than origin
    	at java.base/jdk.internal.util.random.RandomSupport.checkRange(RandomSupport.java:190)
    	at java.base/java.util.random.RandomGenerator.nextInt(RandomGenerator.java:845)
    	at Main.main(Main.java:6)
    ```

    Lisez-la comme en séance 10 : la première ligne qui parle de `Main` dit
    où chercher, la ligne 6. _Origin_ est la borne de gauche, _bound_ celle de
    droite.

    Et si l'on oublie de créer le générateur, en demandant le nombre à `Random`
    lui-même, le compilateur refuse :

    ```java title="Main.java" linenums="1" hl_lines="5"
    import java.util.Random;

    public class Main {
        public static void main(String[] args) {
            int die = Random.nextInt(1, 7);
            System.out.println("Le dé tombe sur " + die);
        }
    }
    ```

    ```text
    Main.java:5: error: non-static method nextInt(int,int) cannot be referenced from a static context
            int die = Random.nextInt(1, 7);
                            ^
    1 error
    ```

    `Random`, le type, ne tire rien : c'est à `random`, le générateur créé
    par `new Random()`, qu'on demande un nombre.

<div class="quiz" markdown>

Quel appel tire un chiffre de 0 à 9, chaque chiffre pouvant sortir ?

- [ ] `random.nextInt(0, 9)`
- [ ] `random.nextInt(1, 10)`
- [x] `random.nextInt(0, 10)`
- [ ] `random.nextInt(10, 0)`

<div class="quiz-explanation" markdown>

La première borne est incluse, la seconde exclue : `nextInt(0, 10)` rend 0, 1,
..., 9. `nextInt(0, 9)` ne rend jamais 9, `nextInt(1, 10)` ne rend jamais 0, et
`nextInt(10, 0)` lance une `IllegalArgumentException` : les bornes sont dans le
mauvais ordre.

</div>

</div>

## Étape 3 : tirer un code

Un code secret, ce sont quatre chiffres de 1 à 6 : quatre lancers de dé, rangés
dans un tableau. Une fonction s'en charge :

```java title="Main.java" linenums="1" hl_lines="5-11 14"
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

    public static void main(String[] args) {
        Random random = new Random();
        System.out.println(Arrays.toString(generateSecret(random, 4)));
        System.out.println(Arrays.toString(generateSecret(random, 4)));
    }
}
```

Deux exécutions :

```text
[3, 2, 3, 5]
[4, 2, 2, 5]
```

```text
[6, 5, 6, 5]
[4, 5, 2, 1]
```

Un code peut contenir deux fois le même chiffre (`3, 2, 3, 5`) : rien
n'empêche deux lancers de dé de donner la même face.

Le générateur est créé **dans `main`**, une seule fois, et passé en paramètre à
`generateSecret`, comme on passe un tableau. Pourquoi ne pas le créer dans
`generateSecret` ? La réponse est à la fin de l'étape suivante.

## Étape 4 : un hasard qu'on peut rejouer

Un programme qui donne un résultat différent à chaque exécution est difficile à
vérifier. Quand le code secret est faux, comment le savoir, si l'on ne connaît
pas le code ? Et comment refaire la partie qui a posé problème ?

On donne au générateur une **graine** : un nombre entier, au choix, écrit entre
les parenthèses de `new Random(...)`.

=== "Avant"

    ```java title="Main.java" linenums="1" hl_lines="14"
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

        public static void main(String[] args) {
            Random random = new Random();
            System.out.println(Arrays.toString(generateSecret(random, 4)));
            System.out.println(Arrays.toString(generateSecret(random, 4)));
        }
    }
    ```

=== "Après"

    ```java title="Main.java" linenums="1" hl_lines="14"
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

        public static void main(String[] args) {
            Random random = new Random(42);
            System.out.println(Arrays.toString(generateSecret(random, 4)));
            System.out.println(Arrays.toString(generateSecret(random, 4)));
        }
    }
    ```

Seule la ligne 14 change. Deux exécutions, ici comme chez vous :

```text
[3, 4, 1, 3]
[1, 2, 6, 3]
```

```text
[3, 4, 1, 3]
[1, 2, 6, 3]
```

Avec la même graine, le générateur rend **toujours la même suite** de nombres.
Ces nombres ont l'air pris au hasard, mais ils sont calculés : on parle de
nombres **pseudo-aléatoires**. Avec la graine `42`, votre ordinateur tire
`3, 4, 1, 3`, puis `1, 2, 6, 3`, comme le nôtre.

On ajoute la graine pour vérifier le programme, et on la **retire** une fois
qu'il est juste.

Et pourquoi créer le générateur dans `main`, et le passer en paramètre ? Voici
ce qui arrive si `generateSecret` crée le sien :

```java title="Main.java" linenums="1" hl_lines="5-6 15-16"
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

    public static void main(String[] args) {
        System.out.println(Arrays.toString(generateSecret(4)));
        System.out.println(Arrays.toString(generateSecret(4)));
    }
}
```

```text
[3, 4, 1, 3]
[3, 4, 1, 3]
```

Chaque appel crée un **nouveau** générateur, qui repart de la graine : la suite
recommence au début, et les deux codes sont identiques. Un seul générateur,
créé une fois dans `main`, continue sa suite d'un appel à l'autre.

!!! warning "La graine oubliée"

    Une graine laissée dans le programme rend toutes les parties identiques :
    avec `new Random(42)`, le premier code est toujours `3, 4, 1, 3`. Le jeu
    fonctionne, et pourtant il n'a plus rien de secret.

<div class="quiz" markdown>

Deux personnes lancent chacune, sur leur ordinateur, ce programme avec
`new Random(42)`. Qu'obtiennent-elles ?

- [ ] Deux codes différents : chaque ordinateur a son propre hasard.
- [x] Les mêmes deux codes, dans le même ordre.
- [ ] Le même premier code, puis deux seconds codes différents.
- [ ] Une erreur : `42` n'est pas une face d'un dé.

<div class="quiz-explanation" markdown>

La graine fixe toute la suite, pas seulement le premier nombre. Elle n'a aucun
rapport avec les bornes du tirage : c'est le point de départ du calcul.

</div>

</div>

## Ce que l'on retient

- `Random random = new Random();` crée un générateur, une fois, dans `main`.
- `random.nextInt(a, b)` rend un entier de `a` inclus à `b` **exclu**. Un dé :
  `nextInt(1, 7)`.
- `new Random(42)` fixe la graine : le programme tire toujours la même suite. On
  s'en sert pour vérifier, puis on la retire.

## Pour aller plus loin

- [`Random`](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Random.html) -
  la documentation officielle, en anglais. `nextInt(int, int)` y est décrite
  sous _Methods declared in interface RandomGenerator_.
- `Math.random()`, que vous croiserez en ligne, rend un nombre à virgule ; ce
  cours utilise `nextInt`, qui rend directement un entier.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
