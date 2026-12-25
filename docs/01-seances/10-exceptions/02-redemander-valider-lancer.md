# Redemander, valider, lancer

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Faire redemander une saisie jusqu'à ce qu'elle soit valide, au lieu de seulement
afficher un message. Puis distinguer ce que Java refuse de lui-même de ce que
votre programme doit refuser, et lancer vous-même une exception avec `throw`.

## Le problème : rattraper ne suffit pas

À la fin de la [page précédente](01-lire-et-rattraper-une-exception.md), le
programme ne s'arrête plus quand on tape `abc`. Mais il n'a toujours pas de note
: il affiche un message et se termine. Ce que nous aimerions, c'est qu'il
**redemande**.

Et il reste un trou : `7` est un nombre, `Double.parseDouble` l'accepte sans
broncher. Ce n'est pourtant pas une note.

## Étape 1 : redemander tant que la saisie échoue

En séance 07, le programme redemandait une note tant qu'elle n'était pas entre 1
et 6, avec un `while`. On fait de même dans `readGrade`, avec un `try` à
l'intérieur de la boucle :

```java title="Main.java" linenums="1" hl_lines="3-13"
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

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
    }
}
```

```text
Note : abc
Ce n'est pas une note : For input string: "abc"
Note : 4,5
Ce n'est pas une note : For input string: "4,5"
Note : 4.5
Note acceptée : 4.5
```

- **Ligne 4, `isValid`** : un `boolean` qui dit si une saisie valide a été lue.
  La boucle tourne tant qu'il vaut `false`.
- **Ligne 8, `isValid = true`** n'est atteinte que si la ligne 7 a réussi. Si
  `parseDouble` lance une exception, la ligne 8 est sautée, comme toute la fin
  d'un `try`. `isValid` reste à `false`, et la boucle repart.
- **Ligne 3, `grade = 0`** : la valeur n'est jamais utilisée, mais elle est
  obligatoire. Sans elle, le compilateur refuse la ligne 13 :

```text
Main.java:13: error: variable grade might not have been initialized
        return grade;
               ^
1 error
```

Le compilateur ne sait pas que la boucle ne s'arrête qu'après une affectation
réussie. Il voit seulement qu'une exception à la ligne 7 laisserait `grade` sans
valeur.

Le `catch` est maintenant **dans** `readGrade`, et non plus dans `main`. C'est
voulu : `readGrade` sait redemander, et `main` reçoit toujours une note. Le
diagramme le montre, l'exception ne dépasse plus `readGrade` :

```mermaid
sequenceDiagram
    participant Java
    participant main
    participant readGrade
    participant parseDouble as Double.parseDouble
    Java->>main: main(args)
    main->>readGrade: readGrade("Note : ")
    loop tant que !isValid
        rect rgb(235, 235, 235)
        Note over readGrade,parseDouble: try, catch (NumberFormatException e)
        readGrade->>parseDouble: parseDouble("abc")
        parseDouble--xreadGrade: NumberFormatException
        end
        rect rgb(235, 235, 235)
        Note over readGrade,parseDouble: try, catch (NumberFormatException e)
        readGrade->>parseDouble: parseDouble("4.5")
        parseDouble-->>readGrade: 4.5
        end
    end
    readGrade-->>main: 4.5
    main-->>Java: fin du programme
```

!!! tip "Où placer le `catch` ?"

    Là où l'on sait **quoi faire** de l'erreur. Ici, c'est `readGrade` : elle
    seule peut reposer la question. Un `catch` qui ne sait qu'afficher un
    message et continuer comme si de rien n'était n'a rien réparé.

## Étape 2 : 7 n'est pas une exception

`7` passe la ligne 7 sans encombre : c'est un nombre valide pour Java. Qu'il
soit hors de l'échelle des notes, c'est une règle de **votre** programme, et
Java ne la connaît pas. On la vérifie comme en séance 07, avec `isValidGrade` et
un `if` :

```java title="Main.java" linenums="1" hl_lines="2-4 12-16"
public class Main {
    public static boolean isValidGrade(double grade) {
        return (grade >= 1) && (grade <= 6);
    }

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

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
    }
}
```

```text
Note : abc
Ce n'est pas une note : For input string: "abc"
Note : 7
Note hors limites : 7.0
Note : 4.5
Note acceptée : 4.5
```

Deux refus, deux outils :

| Saisie | Qui la refuse                   | Avec quoi                |
| :----- | :------------------------------ | :----------------------- |
| `abc`  | Java, dans `Double.parseDouble` | Une exception, rattrapée |
| `7`    | Votre programme, ligne 12       | Un `if`                  |

Une exception n'arrive que si quelque chose a réellement échoué. Pour une valeur
correcte pour Java mais pas pour votre programme, un `if` suffit.

## Étape 3 : lancer une exception avec `throw`

Une fonction peut, elle aussi, **lancer** une exception, quand on lui donne une
valeur dont elle ne peut rien faire. `checkGrade` vérifie une note, et refuse
celles qui sont hors limites :

```java title="Main.java" linenums="1" hl_lines="2-6 11"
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

```text
4.5 est une note valide
Exception in thread "main" java.lang.IllegalArgumentException: Note hors limites : 7.0
	at Main.checkGrade(Main.java:4)
	at Main.main(Main.java:11)
```

- **Ligne 4, `throw`** lance l'exception. La fonction s'arrête là, comme avec un
  `return`, mais sans rendre de valeur : l'exception remonte vers l'appelant.
- **`new IllegalArgumentException("...")`** crée l'exception, avec son message.
  `IllegalArgumentException` veut dire _argument illégal_ : la valeur reçue en
  paramètre n'est pas acceptable. C'est le type que Java prévoit pour ce cas, il
  n'y a pas à en inventer un.
- **La trace** est celle d'une exception de Java. Le message est celui que vous
  avez écrit, et la première ligne `at` est votre ligne 4.

`checkGrade(4.5)` n'a rien lancé : le `if` était faux, la fonction s'est
terminée normalement. `checkGrade(7)` a lancé l'exception, personne ne l'a
rattrapée, et la ligne 12 ne s'est jamais exécutée.

## Étape 4 : rattraper l'exception qu'on a lancée

Une exception lancée avec `throw` se rattrape comme les autres. `readGrade`
appelle maintenant `checkGrade`, et rattrape les deux types d'exception, chacun
avec son `catch` :

```java title="Main.java" linenums="1" hl_lines="14 18-19"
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

```text
Note : abc
Ce n'est pas une note : For input string: "abc"
Note : 7
Note hors limites : 7.0
Note : 4.5
Note acceptée : 4.5
```

- **Ligne 14** : si `checkGrade` lance son exception, la ligne 15 est sautée et
  la boucle repart, comme pour `abc`.
- **Lignes 16 et 18** : un `try` peut avoir plusieurs `catch`. Java essaie le
  premier, puis le suivant, et exécute le premier dont le type correspond.
- **Ligne 19** : le message affiché est celui que `checkGrade` a écrit, ligne 4.

Quand la personne tape `7`, l'exception naît dans `checkGrade`, par votre
`throw`, et s'arrête dans `readGrade` :

```mermaid
sequenceDiagram
    participant main
    participant readGrade
    participant parseDouble as Double.parseDouble
    participant checkGrade
    main->>readGrade: readGrade("Note : ")
    rect rgb(235, 235, 235)
    Note over readGrade,checkGrade: try, catch (NumberFormatException e), catch (IllegalArgumentException e)
    readGrade->>parseDouble: parseDouble("7")
    parseDouble-->>readGrade: 7.0
    readGrade->>checkGrade: checkGrade(7.0)
    checkGrade--xreadGrade: IllegalArgumentException
    end
```

### L'ordre des `catch` compte

Échangez les deux `catch` :

```java title="Main.java" linenums="1" hl_lines="16-19"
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
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            } catch (NumberFormatException e) {
                System.out.println("Ce n'est pas une note : " + e.getMessage());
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

```text
Main.java:18: error: exception NumberFormatException has already been caught
            } catch (NumberFormatException e) {
              ^
1 error
```

_"Déjà rattrapée"_ : pour Java, une `NumberFormatException` est une **sorte**
d'`IllegalArgumentException`. Un texte qui n'est pas un nombre est, lui aussi,
un argument illégal pour `parseDouble`. Le premier `catch` rattraperait donc les
deux, et le second ne servirait jamais. Le compilateur le refuse.

Le diagramme ci-dessous montre les types d'exception de cette séance, et de
quelle autre sorte chacun est. La flèche se lit _"est une sorte de"_. Un `catch`
rattrape son type et tous ceux qui sont en dessous : `catch (Exception e)`
rattrape tout, c'est le piège de l'étape 7 de la première théorie.

```mermaid
classDiagram
    Exception <|-- RuntimeException
    RuntimeException <|-- ArithmeticException
    RuntimeException <|-- IllegalArgumentException
    IllegalArgumentException <|-- NumberFormatException
```

La règle : **le `catch` le plus précis d'abord**.

## `if` ou `throw` ?

Les programmes des étapes 2 et 4 affichent exactement la même chose. Pour un
programme de cette taille, le `if` de l'étape 2 est plus simple, et il suffit.

`throw` sert quand la fonction qui **détecte** le problème n'est pas celle qui
sait **quoi en faire**. `checkGrade` sait reconnaître une mauvaise note, mais
elle ne sait pas si elle a été appelée par `readGrade`, qui peut redemander, ou
par un calcul de moyenne sur des notes écrites dans le code, qui ne peut que
s'arrêter. Elle lance l'exception, et c'est l'appelant qui décide.

Pour le code secret, vous utiliserez un `if`.

## Résumé

| Écriture                                    | Ce qu'elle fait                                             |
| :------------------------------------------ | :---------------------------------------------------------- |
| `while (!isValid) { try { ... } ... }`      | Redemande tant que la saisie n'a pas réussi                 |
| `throw new IllegalArgumentException("...")` | Lance une exception, avec un message, et quitte la fonction |
| `catch (A e) { ... } catch (B e) { ... }`   | Rattrape deux types d'exception, le premier qui correspond  |

- Le `catch` se place là où l'on sait quoi faire de l'erreur. Pour redemander,
  c'est dans la fonction qui lit.
- Ce que Java refuse lance une exception. Ce que votre programme doit refuser se
  vérifie avec un `if`, ou se signale avec `throw`.
- Une `NumberFormatException` est une sorte d'`IllegalArgumentException` : le
  `catch` le plus précis d'abord.

## Pour aller plus loin

- [How to Throw Exceptions](https://dev.java/learn/exceptions/throwing/) -
  tutoriel officiel de Java, en anglais.
- [IllegalArgumentException](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/IllegalArgumentException.html) -
  documentation officielle. La page de `NumberFormatException` montre qu'elle en
  descend.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
