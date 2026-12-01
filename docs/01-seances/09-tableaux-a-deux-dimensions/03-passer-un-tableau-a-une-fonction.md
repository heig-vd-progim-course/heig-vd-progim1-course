# Passer un tableau à une fonction

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Donner un tableau à une fonction, et en recevoir un. À la fin de cette page,
vous saurez écrire une fonction qui reçoit un tableau ou une grille, une
fonction qui rend un tableau, et vous saurez pourquoi une fonction peut modifier
le tableau qu'on lui passe.

## Un tableau en paramètre

Un paramètre peut être un tableau : son type s'écrit avec ses crochets, comme
pour une variable. Voici le calcul de la moyenne d'une personne, sorti de `main`
:

```java title="Main.java" linenums="1" hl_lines="2-8 18"
public class Main {
    public static double computeAverage(double[] values) {
        double sum = 0;
        for (int i = 0; i < values.length; i++) {
            sum = sum + values[i];
        }
        return sum / values.length;
    }

    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        for (int i = 0; i < grades.length; i++) {
            System.out.println("Personne " + (i + 1) + " : " + computeAverage(grades[i]));
        }
    }
}
```

```text
Personne 1 : 5.0
Personne 2 : 4.0
Personne 3 : 4.5
```

- **Ligne 2, `double[] values`** : la fonction reçoit un tableau de `double`. Sa
  taille n'est pas écrite : `values.length` la donne, ligne 4. La même fonction
  marche pour quatre notes comme pour trente.
- **Ligne 18, `computeAverage(grades[i])`** : l'argument est une **ligne** de la
  grille. `grades[i]` est un `double[]`, exactement ce que la fonction attend.

En séances 05 et 07, `computeAverage` recevait deux notes, puis une somme et un
compte. Elle reçoit maintenant toutes les notes d'un coup. La boucle intérieure
de l'étape 5 de la [théorie](01-des-lignes-et-des-colonnes.md) a disparu de
`main` : elle est dans la fonction, et `main` se lit comme une phrase.

## Rendre un tableau

Une fonction peut aussi **rendre** un tableau. Son type de retour s'écrit avec
ses crochets :

```java title="Main.java" linenums="1" hl_lines="1 12-18 27-28"
import java.util.Arrays;

public class Main {
    public static double computeAverage(double[] values) {
        double sum = 0;
        for (int i = 0; i < values.length; i++) {
            sum = sum + values[i];
        }
        return sum / values.length;
    }

    public static double[] computeAverages(double[][] grades) {
        double[] averages = new double[grades.length];
        for (int i = 0; i < grades.length; i++) {
            averages[i] = computeAverage(grades[i]);
        }
        return averages;
    }

    public static void main(String[] args) {
        double[][] grades = {
            {5, 6, 4, 5},
            {4, 3.5, 4.5, 4},
            {6, 5.5, 3.5, 3}
        };

        double[] averages = computeAverages(grades);
        System.out.println(Arrays.toString(averages));
    }
}
```

```text
[5.0, 4.0, 4.5]
```

- **Ligne 12** : `computeAverages` reçoit une grille, `double[][]`, et rend un
  tableau, `double[]`. Une moyenne par personne, donc autant de cases que de
  lignes, ligne 13.
- **Ligne 15** : une fonction en appelle une autre. Chacune fait une seule
  chose, et porte un nom qui dit laquelle.
- **Ligne 27** : le tableau rendu est rangé dans une variable de `main`, comme
  n'importe quelle valeur de retour.

## Une fonction qui modifie le tableau reçu

En séance 05, la fonction `addBonus` recevait une note, et la modifiait.
Rappelez-vous : la note de `main` n'avait pas bougé. **Modifier un paramètre ne
modifie jamais l'argument**, parce que la valeur est copiée à l'appel.

Voici la même idée avec un tableau :

```java title="Main.java" linenums="1" hl_lines="4-8 13-14"
import java.util.Arrays;

public class Main {
    public static void addBonus(double[] values, double bonus) {
        for (int i = 0; i < values.length; i++) {
            values[i] = values[i] + bonus;
        }
    }

    public static void main(String[] args) {
        double[] grades = {4, 3.5, 4.5, 4};

        addBonus(grades, 0.5);
        System.out.println(Arrays.toString(grades));
    }
}
```

```text
[4.5, 4.0, 5.0, 4.5]
```

Cette fois, les notes de `main` **ont changé**. `addBonus` ne rend rien, son
type est `void`, et pourtant `grades` contient les notes avec le bonus.

La raison : à l'appel, ligne 13, Java ne copie pas le tableau. Le paramètre
`values` et la variable `grades` désignent **le même tableau**. Quand la
fonction écrit dans `values[i]`, ligne 6, elle écrit dans les cases de `grades`.

| Ce qu'on passe            | À l'appel, Java copie... | Une modification dans la fonction... |
| :------------------------ | :----------------------- | :----------------------------------- |
| Un `int`, un `double`...  | la valeur                | ne change rien dans `main`           |
| Un tableau, une grille    | rien : c'est le même     | change les cases vues par `main`     |

C'est utile : le code secret s'en sert pour ranger un essai dans l'historique,
sans rien rendre. C'est aussi un piège : une fonction qui écrit dans un tableau
qu'on lui a seulement prêté pour le lire modifie les données de `main` sans
prévenir. Une fonction qui ne doit que lire un tableau ne fait que le lire.

<div class="quiz" markdown>

Une fonction `public static void clear(int[] values)` met chaque case de
`values` à 0. Dans `main`, on écrit `int[] scores = {7, 3, 9};`, puis
`clear(scores);`, puis `System.out.println(scores[0]);`. Qu'affiche le
programme ?

- [x] `0`
- [ ] `7`
- [ ] Une erreur : `clear` ne rend rien
- [ ] Une erreur : il faut écrire `scores = clear(scores);`

<div class="quiz-explanation" markdown>

`clear` reçoit le même tableau que `scores`, et met ses cases à 0. `main` voit
le changement. Une fonction `void` peut tout à fait modifier un tableau : elle
n'a rien à rendre. Si vous avez répondu `7`, vous avez appliqué la règle de la
séance 05, qui ne vaut que pour les `int`, les `double` et les autres types
primitifs.

</div>

</div>

## Résumé

| Écriture                                   | Ce qu'elle dit                                |
| :----------------------------------------- | :-------------------------------------------- |
| `double computeAverage(double[] values)`   | La fonction reçoit un tableau                 |
| `double[] computeAverages(double[][] g)`   | Elle reçoit une grille et rend un tableau     |
| `computeAverage(grades[i])`                | Une ligne de la grille passée en argument     |
| `void addBonus(double[] values, ...)`      | Elle modifie le tableau reçu, sans rien rendre |

- La taille d'un tableau reçu ne s'écrit pas dans le paramètre : `length` la
  donne.
- Un tableau passé à une fonction n'est pas copié. Ce que la fonction écrit dans
  ses cases, `main` le voit.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
