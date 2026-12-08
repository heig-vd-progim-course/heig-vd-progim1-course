# Atelier - Grilles et fonctions

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Lire, réparer et écrire des parcours de grille, puis une fonction qui reçoit un
tableau. Les programmes de cet atelier reprennent la grille des notes de la
théorie.

**Règle de l'atelier : avant d'exécuter un programme, écrivez sur papier la
valeur de `i` et de `j` à chaque tour.**

## 1. Prédire

Pour chaque programme, écrivez ce que la console va afficher, puis exécutez-le.

### Programme A

```java title="Main.java" linenums="1"
public class Main {
    public static void main(String[] args) {
        int[][] grid = {{1, 2, 3}, {4, 5, 6}};
        int sum = 0;

        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[i].length; j++) {
                sum = sum + grid[i][j];
            }
        }
        System.out.println(sum);
    }
}
```

### Programme B

```java title="Main.java" linenums="1"
public class Main {
    public static void main(String[] args) {
        int[][] grid = {{1, 2, 3}, {4, 5, 6}};

        for (int j = 0; j < grid[1].length; j++) {
            System.out.print(grid[1][j] + " ");
        }
        System.out.println();
    }
}
```

### Programme C

```java title="Main.java" linenums="1"
public class Main {
    public static void main(String[] args) {
        int[][] grid = {{1, 2, 3}, {4, 5, 6}};

        for (int j = 0; j < grid[0].length; j++) {
            int sum = 0;
            for (int i = 0; i < grid.length; i++) {
                sum = sum + grid[i][j];
            }
            System.out.print(sum + " ");
        }
        System.out.println();
    }
}
```

??? note "Les sorties attendues"

    - **A** affiche `21` : la somme des six cases.
    - **B** affiche `4 5 6` : la ligne 1 seulement, la deuxième de la grille.
    - **C** affiche `5 7 9` : la somme de chaque colonne. La boucle
      extérieure parcourt les colonnes, et `sum` repart de 0 pour chacune.

## 2. Réparer

Ces programmes contiennent chacun un **bug placé exprès**. Trouvez-le,
expliquez-le en une phrase, puis corrigez-le.

### Programme D

Il doit afficher la moyenne de chaque personne.

```java title="Main.java" linenums="1"
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        for (int i = 0; i < grades[0].length; i++) {
            double sum = 0;
            for (int j = 0; j < grades[i].length; j++) {
                sum = sum + grades[i][j];
            }
            System.out.println("Personne " + (i + 1) + " : " + (sum / grades[i].length));
        }
    }
}
```

```text
Personne 1 : 5.0
Personne 2 : 4.0
Personne 3 : 4.5
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at Main.main(Main.java:11)
```

??? note "La correction"

    La boucle `i` parcourt les lignes, mais elle s'arrête avant
    `grades[0].length`, le nombre de **colonnes** : 4. Au quatrième tour,
    `i` vaut 3, et la ligne 11 cherche `grades[3]`, une ligne qui n'existe
    pas. Le message le dit : l'indice 3 dans un tableau de longueur 3, le
    nombre de lignes.

    ```java title="Main.java" linenums="1" hl_lines="9"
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

### Programme E

Il doit afficher, lui aussi, la moyenne de chaque personne : `5.0`, `4.0` et
`4.5`.

```java title="Main.java" linenums="1"
public class Main {
    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        double sum = 0;
        for (int i = 0; i < grades.length; i++) {
            for (int j = 0; j < grades[i].length; j++) {
                sum = sum + grades[i][j];
            }
            System.out.println("Personne " + (i + 1) + " : " + (sum / grades[i].length));
        }
    }
}
```

```text
Personne 1 : 5.0
Personne 2 : 9.0
Personne 3 : 13.5
```

??? note "La correction"

    `sum` est déclaré avant la boucle `i`, ligne 9 : il ne repart jamais de
    0. La personne 2 reçoit les notes de la personne 1 en plus des siennes,
    et la personne 3 celles des deux autres. La première moyenne est juste,
    ce qui rend le bug facile à manquer.

    Il faut déclarer `sum` **dans** la boucle extérieure :

    ```java title="Main.java" linenums="1" hl_lines="10"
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

### Programme F

C'est le programme de l'étape 6 de la
[théorie](01-des-lignes-et-des-colonnes.md#etape-6-lignes-ou-colonnes) :
`j < grades.length` dans la boucle intérieure, au lieu de
`j < grades[i].length`. Il ne s'arrête pas, et il affiche `3.75`, `3.0` et
`3.75`.

```java title="Main.java" linenums="1" hl_lines="11"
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

1. Pour la personne 1, écrivez sur papier les notes additionnées, puis le nombre
   par lequel la somme est divisée. Que calcule le programme, vraiment ?
2. **Sans toucher aux boucles**, modifiez la grille pour que le bug ne se voie
   plus : chaque moyenne affichée doit être juste. Exécutez pour vérifier.
3. Quelle forme ont les grilles qui cachent ce bug ?
4. Corrigez le bug, et vérifiez que votre grille donne toujours les mêmes
   moyennes.

??? note "Une solution possible"

    1. La boucle `j` s'arrête avant `grades.length`, qui vaut 3, le nombre de
       lignes. Elle additionne `5`, `6` et `4`, soit 15, et oublie la quatrième
       note. La division, elle, se fait par `grades[i].length`, qui vaut 4 :
       15 / 4 donne `3.75`. Le programme calcule la somme des trois premières
       notes, divisée par quatre.
    2. Il suffit que le nombre de lignes soit égal au nombre de colonnes. En
       retirant le quatrième examen :

        ```java title="Main.java" linenums="1" hl_lines="4-6"
        public class Main {
            public static void main(String[] args) {
                double[][] grades = {
                    {5, 6, 4},
                    {4, 3.5, 4.5},
                    {6, 5.5, 3.5}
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

        ```text
        Personne 1 : 5.0
        Personne 2 : 4.0
        Personne 3 : 5.0
        ```

        Ajouter une quatrième personne, avec quatre notes, marche aussi : la
        grille a alors quatre lignes et quatre colonnes.

    3. Les grilles **carrées**, autant de lignes que de colonnes. Le bug est
       toujours là : il se montrera dès que la grille ne sera plus carrée.
       C'est pour cela que les notes de la théorie comptent quatre examens
       pour trois personnes.
    4. À la ligne 11, `j < grades[i].length`. Les moyennes ne changent pas :
       sur une grille carrée, les deux `length` valent la même chose.

## 3. Écrire une fonction

Partez de la grille `grades`. Écrivez une fonction `countPassed` qui reçoit les
notes **d'une** personne et rend le nombre de notes suffisantes, c'est-à-dire
supérieures ou égales à 4. Appelez-la dans `main` pour chaque personne. Le
programme doit afficher :

```text
Personne 1 : 4 note(s) suffisante(s)
Personne 2 : 3 note(s) suffisante(s)
Personne 3 : 2 note(s) suffisante(s)
```

??? tip "Coup de pouce"

    Quel est le type du paramètre ? La fonction reçoit les notes d'une seule
    personne : une ligne de la grille, donc un `double[]`. Le compte est celui
    de la page [Parcourir pour calculer][compter] de la séance 08.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="2-10 20"
    public class Main {
        public static int countPassed(double[] values) {
            int count = 0;
            for (int i = 0; i < values.length; i++) {
                if (values[i] >= 4) {
                    count++;
                }
            }
            return count;
        }

        public static void main(String[] args) {
            double[][] grades = {
                {5, 6, 4, 5},
                {4, 3.5, 4.5, 4},
                {6, 5.5, 3.5, 3}
            };

            for (int i = 0; i < grades.length; i++) {
                System.out.println("Personne " + (i + 1) + " : " + countPassed(grades[i]) + " note(s) suffisante(s)");
            }
        }
    }
    ```

    `countPassed` ne connaît pas la grille : elle reçoit une ligne, et
    compte. C'est `main` qui choisit quelle ligne lui donner, ligne 20.

### Pour aller plus loin

Écrivez une fonction `countAllPassed` qui reçoit **la grille entière** et rend
le nombre total de notes suffisantes du groupe, 9. Elle peut appeler
`countPassed`.

## Discussion

- Dans les programmes D et E, lequel des deux bugs est le plus dangereux ? Celui
  qui s'arrête, ou celui qui donne un résultat ?
- `countPassed` ne voit qu'une ligne. Qu'est-ce que cela change pour la tester ?

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
[compter]:
	../08-tableaux-et-lancement-du-mini-projet/03-parcourir-pour-calculer.md#compter
