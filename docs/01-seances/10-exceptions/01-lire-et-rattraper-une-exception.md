# Lire et rattraper une exception

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Comprendre ce qui se passe quand un programme s'arrête en pleine exécution, et
l'empêcher de s'arrêter. À la fin de cette page, vous saurez lire une trace
d'exception, la dessiner avec un diagramme de séquence, la rattraper avec `try`
et `catch`, et afficher son message.

!!! note "Comment lire cette page"

    Cette page est un **tutoriel**, comme celles des séances 08 et 09 : un même
    programme est réécrit pas à pas. Exécutez chaque version sur votre machine
    avant de passer à la suivante.

    Chaque exemple montre le fichier `Main.java` **en entier**. Les lignes
    **surlignées** sont celles qui comptent dans l'exemple.

## Le problème : un programme qui s'arrête net

Depuis la séance 05, le fil rouge lit une note avec une fonction :

```java title="Main.java" linenums="1" hl_lines="2-4 7"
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

Tant que la personne tape un nombre, tout va bien :

```text
Note : 4.5
Note acceptée : 4.5
Fin du programme
```

Mais qu'elle tape `abc`, et le programme s'arrête net :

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

Ni _"Note acceptée"_, ni _"Fin du programme"_ : les lignes 8 et 9 ne se sont
jamais exécutées. Votre code secret fait la même chose depuis la séance 08, au
premier caractère qui n'est pas un chiffre.

Vous avez rencontré ce genre d'arrêt en séance 04, sans pouvoir rien y faire.
C'est une **erreur à l'exécution** : le programme compilait très bien. Java
appelle cela une **exception**, et il sait la **rattraper**. C'est le sujet de
cette page.

## Étape 1 : lire la trace

Le message ci-dessus s'appelle une **trace** (_stack trace_ en anglais). Elle se
lit en trois parties.

**La première ligne dit ce qui s'est passé.**

- `NumberFormatException` est le **type** de l'exception : une erreur de format
  de nombre. `java.lang.` devant n'est que son adresse complète dans Java.
- `For input string: "abc"` est son **message** : le texte qui a posé problème.

**Les lignes `at` disent où.** Chacune est une fonction en cours au moment de
l'arrêt, avec son fichier et sa ligne. Elles se lisent **de haut en bas** :
chaque ligne a été appelée par celle du dessous.

| Ligne de la trace                  | Ce qu'elle dit                                                       |
| :--------------------------------- | :------------------------------------------------------------------- |
| `at java.base/...` (quatre lignes) | L'intérieur de Java, dans `Double.parseDouble`. L'erreur n'y est pas |
| `at Main.readGrade(Main.java:3)`   | `readGrade` exécutait sa ligne 3 quand l'exception s'est produite    |
| `at Main.main(Main.java:7)`        | `readGrade` avait été appelée par `main`, à la ligne 7               |

**La première ligne qui parle de `Main`** est la ligne de votre code où tout
s'est arrêté : `Main.java:3`. Les suivantes disent par quel chemin le programme
y est arrivé.

Vous avez lu une trace à deux lignes `at` en séance 09, avec le code secret.
Celle-ci est la même, avec en plus les lignes internes de Java au-dessus. Le
numéro de ligne de ces lignes internes change d'une version de Java à l'autre :
ne vous y fiez pas.

## Étape 2 : dessiner la trace

Une trace se lit mieux quand on l'a dessinée une fois. Un **diagramme de
séquence** montre qui appelle qui, dans l'ordre, de haut en bas. Voici le
programme précédent quand la personne tape `abc` :

```mermaid
sequenceDiagram
    participant Java
    participant main
    participant readGrade
    participant parseDouble as Double.parseDouble
    Java->>main: main(args)
    main->>readGrade: readGrade("Note : ")
    readGrade->>parseDouble: parseDouble("abc")
    parseDouble--xreadGrade: NumberFormatException
    readGrade--xmain: NumberFormatException
    main--xJava: NumberFormatException
    Note over Java: affiche la trace et arrête le programme
```

Comment le lire :

- **Chaque colonne** est une fonction en cours. La première, `Java`, est ce qui
  lance votre programme en appelant `main`.
- **Une flèche pleine** est un appel, avec ses arguments.
- **Une flèche pointillée terminée par une croix** est une exception qui
  **remonte** vers la fonction qui a fait l'appel. Sur les diapositives et les
  cartes de l'activité, elle est en rouge.

L'exception naît dans `Double.parseDouble`. Elle remonte à `readGrade`, qui ne
fait rien pour l'arrêter, puis à `main`, qui ne fait rien non plus, puis à
`Java`, qui affiche la trace et arrête le programme. Les lignes `at` de la trace
sont ces colonnes, lues de droite à gauche.

Quand tout se passe bien, la valeur rendue revient par une **flèche pointillée
avec une pointe** :

```mermaid
sequenceDiagram
    participant Java
    participant main
    participant readGrade
    participant parseDouble as Double.parseDouble
    Java->>main: main(args)
    main->>readGrade: readGrade("Note : ")
    readGrade->>parseDouble: parseDouble("4.5")
    parseDouble-->>readGrade: 4.5
    readGrade-->>main: 4.5
    main-->>Java: fin du programme
```

!!! note "Une version simplifiée"

    Les diagrammes de séquence font partie d'UML, un langage de dessin pour le
    logiciel, et la version complète a bien plus de symboles. Nous n'en
    gardons que trois : l'appel, la valeur rendue et l'exception. Dans UML,
    une colonne représente un objet plutôt qu'une fonction ; ici, une colonne
    est une fonction en cours. C'est suffisant pour suivre une exception, et
    c'est tout ce dont ce cours a besoin.

## Étape 3 : rattraper avec `try` et `catch`

Nous aimerions que le programme dise que ce n'est pas une note, au lieu de
s'arrêter. On entoure le code qui peut échouer d'un bloc `try`, et on dit dans
un bloc `catch` quoi faire si l'exception arrive :

```java title="Main.java" linenums="1" hl_lines="7 10-12"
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

- **Ligne 7, `try`** : _"essaie ce bloc"_. Java exécute les lignes 8 et 9
  normalement.
- **Ligne 10, `catch (NumberFormatException e)`** : _"si une
  `NumberFormatException` arrive dans le `try`, exécute ce bloc"_. Le `e` est un
  nom de variable, comme un paramètre : il désigne l'exception rattrapée.
- **Avec `abc`**, l'exception naît pendant la ligne 8. Le reste du `try`, la
  ligne 9, est **sauté**. Java passe directement à la ligne 11, puis continue
  après le `catch`, ligne 13. Le programme ne s'arrête plus.
- **Avec `4.5`**, aucune exception : le `try` s'exécute en entier, et le `catch`
  est ignoré.

Dessiné, le `catch` arrête la remontée. Le cadre `try` montre jusqu'où il
s'étend ; l'exception s'arrête dans `main`, qui reprend la main :

```mermaid
sequenceDiagram
    participant Java
    participant main
    participant readGrade
    participant parseDouble as Double.parseDouble
    Java->>main: main(args)
    rect rgb(235, 235, 235)
    Note over main,readGrade: try, catch (NumberFormatException e)
    main->>readGrade: readGrade("Note : ")
    readGrade->>parseDouble: parseDouble("abc")
    parseDouble--xreadGrade: NumberFormatException
    readGrade--xmain: NumberFormatException
    end
    main-->>Java: fin du programme
```

<div class="quiz" markdown>

Dans le programme ci-dessus, la personne tape `abc`. Combien de lignes la
console affiche-t-elle après `Note : abc` ?

- [ ] Une : `Ce n'est pas une note.`
- [x] Deux : `Ce n'est pas une note.` et `Fin du programme`
- [ ] Trois : `Note acceptée : 0.0`, `Ce n'est pas une note.` et
      `Fin du programme`
- [ ] Aucune : le programme s'arrête avec une trace

<div class="quiz-explanation" markdown>

L'exception saute le reste du `try`, la ligne 9 : aucune note n'est affichée,
pas même 0.0. Le `catch` s'exécute, puis le programme continue normalement après
lui, ligne 13.

</div>

</div>

## Étape 4 : afficher le message de l'exception

_"Ce n'est pas une note"_ ne dit pas ce qui a été tapé. L'exception, elle, le
sait : c'est son message, la fin de la première ligne de la trace. On le demande
avec `e.getMessage()` :

=== "Avant"

    ```java title="Main.java" linenums="1" hl_lines="11"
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

=== "Après"

    ```java title="Main.java" linenums="1" hl_lines="11"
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

Seule la ligne 11 a changé. Avec trois saisies différentes :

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

`e.getMessage()` rend un `String`. Le point entre `e` et `getMessage` se lit
comme celui de `IO.readln` : on demande quelque chose à `e`, ici son message. Le
message est en anglais, parce qu'il est écrit par Java : c'est le même que dans
la trace.

## Étape 5 : ce qui est déclaré dans le `try` reste dans le `try`

On pourrait vouloir ne mettre dans le `try` que la ligne qui peut échouer :

```java title="Main.java" linenums="1" hl_lines="8 12"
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

```text
Main.java:12: error: cannot find symbol
        System.out.println("Note acceptée : " + grade);
                                                ^
  symbol:   variable grade
  location: class Main
1 error
```

Cette fois, c'est une **erreur de compilation** : le programme ne démarre même
pas. Le `try` est un bloc, entre accolades. Une variable déclarée dans un bloc
n'existe que dans ce bloc : c'est la **portée** vue en séance 05. `grade`
n'existe plus à la ligne 12.

Et ce n'est pas un hasard : si l'exception arrive, `grade` n'a jamais reçu de
valeur. Le compilateur vous empêche de l'utiliser. La solution est celle de
l'étape 3 : ce qui a besoin de `grade` va **dans** le `try`.

## Étape 6 : le `catch` ne rattrape que ce qu'il nomme

Un `catch` ne rattrape que le type d'exception écrit entre ses parenthèses. Le
même programme, avec un autre type à la ligne 10 :

```java title="Main.java" linenums="1" hl_lines="8 10"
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

`ArithmeticException` est l'exception de la division entière par zéro, vue en
séance 03. Ce n'est pas celle qui arrive ici : la `NumberFormatException`
traverse le `try` comme s'il n'existait pas, remonte jusqu'à `Java`, et le
programme s'arrête. Comparez la dernière ligne avec la trace du début :
`Main.java:8` au lieu de `Main.java:7`, parce que l'appel a descendu d'une
ligne.

Le type à écrire dans le `catch` se lit sur la première ligne de la trace.
Provoquez l'erreur une fois, lisez son type, puis écrivez le `catch`.

## Étape 7 : pourquoi ne pas tout rattraper

Il existe un type qui rattrape **toutes** les exceptions : `Exception`. C'est
tentant, et c'est un piège. Ce programme calcule une moyenne entière à partir
d'un total de 20 points :

```java title="Main.java" linenums="1" hl_lines="3 10-11"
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

```text
Nombre de notes : quatre
Ce n'est pas un nombre.
```

```text
Nombre de notes : 0
Ce n'est pas un nombre.
```

`0` est pourtant un nombre. Ce qui a échoué, c'est la division par zéro de la
ligne 3, une `ArithmeticException`. Le `catch (Exception e)` l'a rattrapée
aussi, et le programme affiche un message **faux**. Avec
`catch (NumberFormatException e)`, la même saisie donne :

```text
Nombre de notes : 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.computeAverage(Main.java:3)
	at Main.main(Main.java:9)
```

Le programme s'arrête, mais il dit la vérité : la ligne 3 divise par zéro. C'est
un bug à corriger dans le code, avec un `if`, pas une saisie à refuser. Un
`catch` trop large cache vos propres bugs derrière un message rassurant.

**Rattrapez l'exception précise que vous attendez, et seulement elle.**

<div class="quiz" markdown>

Un programme lit un nombre entier avec `Integer.parseInt`. Quel `catch` faut-il
écrire pour redemander quand la personne tape `douze` ?

- [ ] `catch (Exception e)`
- [x] `catch (NumberFormatException e)`
- [ ] `catch (ArithmeticException e)`
- [ ] Aucun : `Integer.parseInt` convertit `douze` en 12

<div class="quiz-explanation" markdown>

`Integer.parseInt` lance une `NumberFormatException` pour un texte qui n'est pas
un nombre. `Exception` la rattraperait aussi, mais avec toutes les autres, y
compris vos bugs. `ArithmeticException` ne la rattrape pas : l'exception
traverserait le `try`. Et Java ne comprend pas les nombres écrits en lettres.

</div>

</div>

## Résumé

| Écriture                                  | Ce qu'elle fait                                                    |
| :---------------------------------------- | :----------------------------------------------------------------- |
| `try { ... }`                             | Exécute le bloc, et le quitte dès qu'une exception s'y produit     |
| `catch (NumberFormatException e) { ... }` | Exécute ce bloc si une exception de ce type arrive dans le `try`   |
| `e.getMessage()`                          | Le message de l'exception, un `String`                             |
| `NumberFormatException`                   | Un texte qui n'est pas un nombre, pour `parseInt` ou `parseDouble` |
| `ArithmeticException`                     | Une division entière par zéro                                      |

- Une trace se lit de haut en bas : son type et son message d'abord, puis la
  première ligne qui parle de `Main`, puis le chemin des appels.
- Une exception **remonte** de fonction en fonction jusqu'au premier `catch` qui
  la nomme. S'il n'y en a aucun, le programme s'arrête.
- Après le `catch`, le programme continue normalement. Ce qui restait du `try`
  est perdu.
- Ce qui est déclaré dans le `try` n'existe pas après lui.

## Pour aller plus loin

- [Exceptions](https://dev.java/learn/exceptions/) - tutoriel officiel de Java,
  en anglais. Les pages _What Is an Exception?_ et _Catching and Handling
  Exceptions_ couvrent cette page.
- [NumberFormatException](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/NumberFormatException.html) -
  documentation officielle.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
