# Des lignes et des colonnes

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Ranger des valeurs en lignes et en colonnes, dans un seul tableau. À la fin de
cette page, vous saurez déclarer une grille, lire et écrire une de ses cases, la
parcourir avec deux boucles imbriquées, ligne par ligne ou colonne par colonne,
et l'afficher.

!!! note "Comment lire cette page"

    Cette page est un **tutoriel**, comme celle de la séance 08 : un même
    programme est réécrit pas à pas, et chaque version corrige un défaut de la
    précédente. Exécutez chaque version sur votre machine avant de passer à la
    suivante.

    Chaque exemple montre le fichier `Main.java` **en entier**. Les lignes
    **surlignées** sont celles qui comptent dans l'exemple.

## Le problème : les notes de tout un groupe

En séance 08, un tableau a gardé les notes d'**une** personne. Un groupe compte
plusieurs personnes, et chacune a passé les mêmes examens. Trois personnes,
quatre examens :

| Personne   | Examen 1 | Examen 2 | Examen 3 | Examen 4 |
| :--------- | -------: | -------: | -------: | -------: |
| Personne 1 |      5.0 |      6.0 |      4.0 |      5.0 |
| Personne 2 |      4.0 |      3.5 |      4.5 |      4.0 |
| Personne 3 |      6.0 |      5.5 |      3.5 |      3.0 |

Nous aimerions la moyenne de chaque personne, puis la moyenne de chaque examen.

## Étape 1 : un tableau par personne

Avec ce que nous savons, la solution la plus directe est un tableau par
personne, et le calcul de la séance 08 pour chacun :

```java title="Main.java" linenums="1" hl_lines="3-5 7-11 13-17 19-23"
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

```text
Personne 1 : 5.0
Personne 2 : 4.0
Personne 3 : 4.5
```

Le programme fonctionne. Mais regardez les lignes 7 à 11, 13 à 17 et 19 à 23 :
c'est trois fois le même calcul, où seul le numéro change. Le code est
**redondant**, et cette redondance coûte cher :

- **Une personne de plus**, c'est un tableau de plus, et cinq lignes copiées où
  il faut changer trois numéros sans en oublier un. Avec trente personnes,
  trente tableaux et trente copies.
- **Un calcul qui change**, par exemple arrondir la moyenne au dixième, se
  corrige à trois endroits. Oubliez-en un, et une seule personne a une moyenne
  fausse.
- **La moyenne d'un examen** demanderait d'aller chercher une note dans chacun
  des trois tableaux, par son nom : `grades1[0]`, `grades2[0]`, `grades3[0]`.
  Aucune boucle ne sait passer d'un nom de variable à un autre.

Beaucoup de code à écrire, et surtout à entretenir. C'est la gêne de l'étape 1
de la séance 08, un étage plus haut : là, cinq variables pour cinq notes ; ici,
trois tableaux pour trois personnes. La réponse est la même : si les notes
tenaient dans un tableau, les tableaux peuvent tenir dans un tableau.

## Étape 2 : un tableau de tableaux

Voici la solution : les trois tableaux de notes, rangés dans un seul. Un
**tableau à deux dimensions** est un tableau dont chaque case contient un
tableau. On l'appelle aussi une **grille** : des lignes et des colonnes.

```java title="Main.java" linenums="1" hl_lines="3-7 9-11"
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

```text
4.5
3
4
```

Lignes 3 à 7, deux nouveautés :

- **`double[][]`** : deux paires de crochets, un tableau de tableaux de
  `double`.
- **Des accolades dans des accolades** : chaque paire intérieure est une ligne,
  ici les notes d'une personne. Les retours à la ligne ne sont pas obligatoires,
  mais ils font voir la grille.

| `grades` | Colonne 0 | Colonne 1 | Colonne 2 | Colonne 3 |
| :------- | --------: | --------: | --------: | --------: |
| Ligne 0  |       5.0 |       6.0 |       4.0 |       5.0 |
| Ligne 1  |       4.0 |       3.5 |       4.5 |       4.0 |
| Ligne 2  |       6.0 |       5.5 |       3.5 |       3.0 |

Une case se désigne par **deux indices** : la ligne d'abord, la colonne ensuite.
`grades[1][2]` est la case de la ligne 1, colonne 2 : la troisième note de la
deuxième personne, 4.5. Les deux indices commencent à 0, comme en séance 08.

- **`grades.length`** est le nombre de **lignes** : 3 personnes.
- **`grades[0].length`** est le nombre de cases de la ligne 0, donc le nombre de
  **colonnes** : 4 examens.

<div class="quiz" markdown>

Avec la grille `grades` ci-dessus, que vaut `grades[2][1]` ?

- [ ] `3.5`
- [x] `5.5`
- [ ] `6.0`
- [ ] Une erreur : il n'y a que deux colonnes

<div class="quiz-explanation" markdown>

La ligne d'abord, la colonne ensuite : ligne 2 (la troisième personne), colonne
1 (son deuxième examen), 5.5. Si vous avez répondu 3.5, vous avez lu la colonne
2 de la ligne 1 : les deux indices ont été inversés.

</div>

</div>

## Étape 3 : lire, écrire, une ligne entière

Nous aimerions corriger une note : la dernière note de la troisième personne
était fausse, c'est 4 et non 3. Une case s'utilise comme une variable : on la
lit, et on peut lui affecter une nouvelle valeur.

```java title="Main.java" linenums="1" hl_lines="9-11"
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

```text
Case [2][3] : 3.0
Case [2][3] : 4.0
```

Ligne 10, la dernière note de la troisième personne est corrigée : 3.0 devient
4.0. Les autres cases ne changent pas.

Avec **un seul** indice, on obtient une ligne entière, c'est-à-dire un tableau à
une dimension :

```java title="Main.java" linenums="1" hl_lines="1 11-12"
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

```text
[6.0, 5.5, 3.5, 3.0]
[[D@4e41089d, [D@32a068d1, [D@33cb5951]
```

- **Ligne 11** : `grades[2]` est la ligne 2, un `double[]` comme ceux de la
  séance 08. `Arrays.toString` l'affiche.
- **Ligne 12** : sur la grille entière, `Arrays.toString` affiche trois
  _"adresses"_ `[D@...`, une par ligne. C'est la preuve qu'une grille est un
  tableau de trois tableaux. Pour voir les valeurs, il faudra parcourir la
  grille : c'est l'objet des étapes suivantes.

## Étape 4 : parcourir une ligne

Revenons à notre but : la moyenne de chaque personne. Commençons par une seule,
la personne 2. Ses notes sont la ligne 1, et une ligne est un tableau : la
boucle de parcours de la séance 08 s'y applique telle quelle.

```java title="Main.java" linenums="1" hl_lines="9-13"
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

```text
Personne 2 : 4.0
```

La boucle s'appelle `j`, et non `i` : elle parcourt les **colonnes**. L'usage,
que nous suivrons, réserve `i` aux lignes et `j` aux colonnes.

Ce programme ne calcule que la personne 2. Pour les trois personnes, nous
pourrions copier les lignes 9 à 13 trois fois, en changeant le `1` en `0`, `1`
et `2`... et nous serions revenus à la redondance de l'étape 1. Or un nombre qui
prend les valeurs 0, 1 et 2, c'est exactement ce que fait une boucle.

## Étape 5 : deux boucles imbriquées

Remplaçons le `1` par `i`, et faisons varier `i` avec une deuxième boucle,
**autour** de la première :

=== "Avant"

    ```java title="Main.java" linenums="1" hl_lines="9-13"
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

=== "Après"

    ```java title="Main.java" linenums="1" hl_lines="9-15"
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

```text
Personne 1 : 5.0
Personne 2 : 4.0
Personne 3 : 4.5
```

Le programme de l'étape 4 est devenu le **corps** d'une boucle sur les lignes,
lignes 9 à 15. Chaque `1` est devenu `i`. Les trois copies de l'étape 1 sont
devenues **une seule** boucle : avec trente personnes, il suffit d'ajouter des
lignes à la grille, et le programme ne change pas. Et `sum` est déclaré **dans**
la boucle extérieure, ligne 10 : il repart de 0 pour chaque personne.

Les deux boucles ne tournent pas côte à côte : l'une est **dans** l'autre. Pour
chaque tour de la boucle `i`, la boucle `j` fait tous ses tours :

| `i` | `j` | `grades[i][j]` | `sum` en fin de tour |
| --: | --: | -------------: | -------------------: |
|   0 |   0 |            5.0 |                  5.0 |
|   0 |   1 |            6.0 |                 11.0 |
|   0 |   2 |            4.0 |                 15.0 |
|   0 |   3 |            5.0 |                 20.0 |
|   0 |     |                |  on affiche 20.0 / 4 |
|   1 |   0 |            4.0 |                  4.0 |
|   1 | ... |            ... |                  ... |

Douze cases, donc douze tours de la boucle intérieure, et trois tours de la
boucle extérieure.

!!! warning "Le compteur qui ne repart pas de 0"

    Déclarez `sum` avant la boucle `i`, et il ne repart plus de 0 : la personne
    2 reçoit les notes de la personne 1 en plus des siennes. C'est le piège de
    l'étape 1 du code secret, une boucle plus loin. Vous le retrouverez dans
    l'atelier.

## Étape 6 : lignes ou colonnes ?

Avec deux boucles, il y a deux `length`. Que se passe-t-il si on se trompe de
`length` dans la boucle intérieure ?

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

```text
Personne 1 : 3.75
Personne 2 : 3.0
Personne 3 : 3.75
```

Aucune erreur, et des moyennes fausses. `grades.length` vaut 3, le nombre de
**lignes** : la boucle `j` s'arrête après la colonne 2, et la quatrième note de
chaque personne n'est jamais additionnée. La division, elle, compte quatre
notes.

C'est plus sournois que l'indice de trop de la séance 08 : rien ne s'arrête,
rien ne prévient. Et avec certaines grilles, l'erreur ne se voit même pas : le
[programme F de l'atelier](04-atelier-grilles-et-fonctions.md#programme-f) vous
les fait chercher.

!!! tip "Quelle `length` pour quelle boucle"

    | Boucle             | Elle parcourt | Elle s'arrête avant |
    | :----------------- | :------------ | :------------------ |
    | `i`, à l'extérieur | les lignes    | `grades.length`     |
    | `j`, à l'intérieur | les colonnes  | `grades[i].length`  |

<div class="quiz" markdown>

Une grille `int[][] seats = new int[5][8];` représente une salle de cinq rangées
de huit sièges. Que vaut `seats[0].length` ?

- [ ] `5`
- [x] `8`
- [ ] `40`
- [ ] `0`

<div class="quiz-explanation" markdown>

`seats[0]` est la rangée 0, un tableau de huit sièges. `seats.length` vaut 5, le
nombre de rangées. Ce n'est pas 40 : une grille ne connaît pas son nombre total
de cases, il faut le calculer. Et `0` est la valeur de chaque case, pas une
taille.

</div>

</div>

## Étape 7 : parcourir par colonne

Nous aimerions maintenant la moyenne de chaque **examen**. À l'étape 1, c'était
impossible sans aller chercher une note dans chaque tableau, par son nom. Avec
la grille, un examen est une colonne. Il suffit d'échanger les deux boucles : la
boucle extérieure parcourt les colonnes, la boucle intérieure les lignes.

```java title="Main.java" linenums="1" hl_lines="9 11-12 14"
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

```text
Examen 1 : 5.0
Examen 2 : 5.0
Examen 3 : 4.0
Examen 4 : 4.0
```

La case reste `grades[i][j]`, ligne 12 : la ligne d'abord, la colonne ensuite,
quel que soit l'ordre des boucles. Ce qui change, c'est quelle boucle est à
l'extérieur, et donc quelle `length` elle utilise : `grades[0].length`, ligne 9,
pour les quatre colonnes ; `grades.length`, ligne 11, pour les trois lignes.

## Étape 8 : créer une grille vide, et l'afficher

Nous aimerions voir une grille entière, ligne par ligne. L'étape 3 l'a montré :
`Arrays.toString` n'affiche que des adresses. Il faut parcourir la grille, et
afficher les valeurs d'une ligne **sans** passer à la ligne entre elles.

L'exemple crée aussi une grille avec sa seule taille, comme en séance 08, puis
la remplit. Le nombre de lignes vient d'abord, celui des colonnes ensuite :

```java title="Main.java" linenums="1" hl_lines="3 5-9 11-16"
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

```text
1 2 3 4
2 4 6 8
3 6 9 12
```

- **Ligne 3, `new int[3][4]`** crée trois lignes de quatre cases, toutes à `0`.
- **Lignes 5 à 9** remplissent la grille : une table de multiplication, la case
  `[i][j]` reçoit `(i + 1) * (j + 1)`.
- **Ligne 13, `System.out.print`**, sans `ln`, affiche **sans** passer à la
  ligne : les quatre valeurs d'une ligne restent côte à côte.
- **Ligne 15, `System.out.println()`**, sans rien entre les parenthèses, ne fait
  que passer à la ligne, une fois la ligne de la grille terminée.

C'est la forme que prendra l'historique du code secret : une ligne par essai,
une colonne par chiffre.

## Résumé

| Écriture                            | Ce qu'elle fait                                   |
| :---------------------------------- | :------------------------------------------------ |
| `double[][] grades = {{...}, ...};` | Crée une grille avec ses valeurs, ligne par ligne |
| `int[][] table = new int[3][4];`    | Crée 3 lignes de 4 cases, remplies de `0`         |
| `grades[i][j]`                      | La case de la ligne `i`, colonne `j`              |
| `grades[i]`                         | La ligne `i` entière, un tableau à une dimension  |
| `grades.length`                     | Le nombre de lignes                               |
| `grades[i].length`                  | Le nombre de colonnes de la ligne `i`             |
| `System.out.print(...)`             | Affiche sans passer à la ligne                    |

- La ligne d'abord, la colonne ensuite, toujours.
- Deux boucles imbriquées : `i` à l'extérieur pour les lignes, `j` à l'intérieur
  pour les colonnes. Pour parcourir par colonne, on échange les boucles, pas les
  indices.
- Un compteur ou une somme qui doit repartir de 0 pour chaque ligne se déclare
  **dans** la boucle extérieure.

## Pour aller plus loin

- [Arrays](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html) -
  tutoriel officiel de Java, en anglais. Les tableaux à plusieurs dimensions y
  sont présentés sous le nom de _multidimensional arrays_.
- [Java Visualizer de Python Tutor](https://pythontutor.com/java.html) - collez
  le programme de l'étape 5 et regardez `i` et `j` avancer, pas à pas.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
