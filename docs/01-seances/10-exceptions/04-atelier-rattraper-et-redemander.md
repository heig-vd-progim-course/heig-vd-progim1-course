# Atelier - Rattraper et redemander

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Prédire où une exception s'arrête, réparer des programmes qui rattrapent mal,
puis écrire une fonction qui redemande une saisie. Les programmes reprennent
ceux de la théorie.

**Règle de l'atelier : avant d'exécuter un programme, marquez la ligne où
l'exception naît et celle où elle s'arrête.**

## 1. Prédire

Pour chaque programme, écrivez ce que la console va afficher, saisie comprise,
puis exécutez-le.

### Programme A

La personne tape `4,5`.

```java title="Main.java" linenums="1"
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

### Programme B

Ce programme ne demande rien.

```java title="Main.java" linenums="1"
public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("Avant");
            int count = Integer.parseInt("douze");
            System.out.println("Après : " + count);
        } catch (NumberFormatException e) {
            System.out.println("Rattrapée");
        }
        System.out.println("Fin");
    }
}
```

### Programme C

La personne tape `0`, puis `6.5`, puis `6`.

```java title="Main.java" linenums="1"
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

??? note "Les sorties attendues"

    **A** : la virgule n'est pas un séparateur décimal pour Java.
    L'exception naît ligne 3 et s'arrête dans le `catch` de `main`, ligne 10.

    ```text
    Note : 4,5
    Ce n'est pas une note : For input string: "4,5"
    Fin du programme
    ```

    **B** : la ligne 6 est sautée. `Après` ne s'affiche jamais.

    ```text
    Avant
    Rattrapée
    Fin
    ```

    **C** : `0` et `6.5` sont des nombres, mais `checkGrade` les refuse. `6`
    est accepté : la condition est `grade > 6`, et `6` n'est pas plus grand
    que `6`.

    ```text
    Note : 0
    Note hors limites : 0.0
    Note : 6.5
    Note hors limites : 6.5
    Note : 6
    Note acceptée : 6.0
    ```

## 2. Réparer

Chaque programme contient un **bug placé exprès**. Trouvez-le, corrigez-le, et
vérifiez en exécutant.

### Programme D

Ce programme doit afficher la moyenne de deux notes, ou un message si l'une
n'est pas une note. Il ne compile pas :

```java title="Main.java" linenums="1"
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        try {
            double grade1 = readGrade("Note 1 : ");
            double grade2 = readGrade("Note 2 : ");
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note : " + e.getMessage());
        }
        System.out.println("Moyenne : " + ((grade1 + grade2) / 2));
    }
}
```

```text
Main.java:13: error: cannot find symbol
        System.out.println("Moyenne : " + ((grade1 + grade2) / 2));
                                            ^
  symbol:   variable grade1
  location: class Main
Main.java:13: error: cannot find symbol
        System.out.println("Moyenne : " + ((grade1 + grade2) / 2));
                                                     ^
  symbol:   variable grade2
  location: class Main
2 errors
```

??? note "Correction"

    `grade1` et `grade2` sont déclarées dans le `try` : elles n'existent plus
    à la ligne 13. La ligne qui les utilise va dans le `try`, juste après les
    deux lectures :

    ```java title="Main.java" linenums="1" hl_lines="10"
    public class Main {
        public static double readGrade(String question) {
            return Double.parseDouble(IO.readln(question));
        }

        public static void main(String[] args) {
            try {
                double grade1 = readGrade("Note 1 : ");
                double grade2 = readGrade("Note 2 : ");
                System.out.println("Moyenne : " + ((grade1 + grade2) / 2));
            } catch (NumberFormatException e) {
                System.out.println("Ce n'est pas une note : " + e.getMessage());
            }
        }
    }
    ```

    ```text
    Note 1 : 4
    Note 2 : 5
    Moyenne : 4.5
    ```

    ```text
    Note 1 : 4
    Note 2 : abc
    Ce n'est pas une note : For input string: "abc"
    ```

### Programme E

Ce programme doit redemander jusqu'à obtenir une note. Il compile, mais avec
`abc`, il accepte une note que personne n'a tapée :

```java title="Main.java" linenums="1"
public class Main {
    public static double readGrade(String question) {
        double grade = 0;
        boolean isValid = false;
        while (!isValid) {
            try {
                isValid = true;
                grade = Double.parseDouble(IO.readln(question));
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
Note acceptée : 0.0
```

??? note "Correction"

    `isValid = true` est exécutée **avant** la lecture. Quand `parseDouble`
    lance l'exception, `isValid` vaut déjà `true` : la boucle s'arrête, et
    `readGrade` rend le `0` de la ligne 3. Il faut échanger les lignes 7 et 8,
    pour que `isValid` ne passe à `true` qu'après une lecture réussie. C'est
    le programme de l'[étape 1 de la théorie](02-redemander-valider-lancer.md#etape-1-redemander-tant-que-la-saisie-echoue).

### Programme F

Même but, même symptôme, autre cause :

```java title="Main.java" linenums="1"
public class Main {
    public static double readGrade(String question) {
        double grade = 0;
        boolean isValid = false;
        try {
            while (!isValid) {
                grade = Double.parseDouble(IO.readln(question));
                isValid = true;
            }
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas une note : " + e.getMessage());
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
Note acceptée : 0.0
```

??? note "Correction"

    Le `try` entoure **toute** la boucle. Quand l'exception arrive, elle sort
    du `try`, donc de la boucle : le programme passe au `catch`, puis au
    `return` de la ligne 13, sans jamais redemander. Le `try` doit être
    **dans** la boucle, autour de la seule lecture, comme dans l'étape 1 de la
    théorie. Chaque tour a alors son propre `try`.

## 3. Écrire une fonction

Écrivez une fonction `readAge(String question)` qui lit un âge, un nombre
entier, et le rend. Elle redemande tant que la saisie n'est pas un nombre
entier, et tant que l'âge est négatif. Le `main` est donné :

```java title="Main.java" linenums="1"
public class Main {
    // Votre fonction readAge ici

    public static void main(String[] args) {
        int age = readAge("Votre âge : ");
        System.out.println("L'année prochaine, vous aurez " + (age + 1) + " ans.");
    }
}
```

La partie attendue :

```text
Votre âge : vingt
Ce n'est pas un nombre entier : For input string: "vingt"
Votre âge : -3
Un âge n'est pas négatif.
Votre âge : 20
L'année prochaine, vous aurez 21 ans.
```

??? tip "Coup de pouce"

    Partez de `readGrade` de l'[étape 2 de la théorie](02-redemander-valider-lancer.md#etape-2-7-nest-pas-une-exception).
    Un âge est un `int` : c'est `Integer.parseInt`, et la variable de départ
    est un `int`. Le `if` ne vérifie qu'une chose, que l'âge n'est pas
    négatif.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="2-18"
    public class Main {
        public static int readAge(String question) {
            int age = 0;
            boolean isValid = false;
            while (!isValid) {
                try {
                    age = Integer.parseInt(IO.readln(question));
                    if (age >= 0) {
                        isValid = true;
                    } else {
                        System.out.println("Un âge n'est pas négatif.");
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Ce n'est pas un nombre entier : " + e.getMessage());
                }
            }
            return age;
        }

        public static void main(String[] args) {
            int age = readAge("Votre âge : ");
            System.out.println("L'année prochaine, vous aurez " + (age + 1) + " ans.");
        }
    }
    ```

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
