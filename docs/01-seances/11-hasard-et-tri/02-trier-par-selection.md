# Trier par sélection

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Trier huit cartes à la main, puis décrire précisément comment on s'y est pris.
Écrire ensuite cette façon de faire en Java : le **tri par sélection**.

**Règle de la page : avant d'écrire une ligne de Java, faites-le avec les
cartes.**

## Le problème : un classement en désordre

En fin de séance, votre code secret gardera le nombre d'essais de chaque partie
gagnée, et affichera le classement, du meilleur score au moins bon. Les parties
arrivent dans le désordre : il faut **trier**.

Trier, tout le monde sait le faire avec des cartes. Le décrire assez
précisément pour qu'un ordinateur le refasse, c'est une autre affaire.

## Étape 1 : trier à la main

Par deux, prenez les huit cartes de pique du 2 au 9, et posez-les face visible,
dans cet ordre (chez vous, huit bouts de papier numérotés font l'affaire) :

```text
7 3 5 2 8 4 6 9
```

1. **Premier tour, sans consigne.** Triez-les, de la plus petite à la plus
   grande. Puis remettez-les dans l'ordre de départ, et dites à votre binôme,
   à voix haute, comment vous avez fait.
2. **Deuxième tour, avec une contrainte.** Vous ne pouvez faire qu'une seule
   chose : **échanger deux cartes de place**. Pas de glissement, pas de carte
   tenue en main. Triez à nouveau.

Avec cette contrainte, une stratégie revient souvent : chercher la plus petite
carte, et l'échanger avec la première. Puis recommencer avec le reste. C'est le
**tri par sélection**. Il se résume en deux sous-buts, répétés à chaque
passage :

1. **trouver la plus petite carte restante** ;
2. **la mettre à la première place non triée**, en l'échangeant.

## Étape 2 : regarder le tri par sélection

!!! tip "Prédisez avant de regarder"

    Après le premier passage, dans quel ordre sont les huit cartes ? Écrivez-le.

<video controls preload="metadata" width="100%" poster="../videos/tri-par-selection.jpg" aria-label="Tri par sélection des huit cartes, sans son">
  <source src="videos/tri-par-selection.mp4" type="video/mp4">
  Votre navigateur ne lit pas la vidéo.
  <a href="videos/tri-par-selection.mp4">Téléchargez-la</a>.
</video>

La vidéo n'a **pas de son**. Une phrase sous les cartes dit ce qui se passe ;
mettez en pause quand vous voulez. Les mêmes cartes, les mêmes indices que le
tableau Java :

- une carte au **bord orange rayé**, un peu soulevée, est la plus petite trouvée
  jusqu'ici ;
- une carte au **bord vert avec une coche** est à sa place définitive ;
- les marqueurs **i**, **j** et **min** sont les variables du code de l'étape 5.

??? note "Description complète de la vidéo"

    Cette description dit, dans l'ordre, tout ce que la vidéo montre. Elle la
    remplace pour qui ne peut pas ou ne veut pas la regarder.

    Au départ, les cartes sont dans cet ordre : 7 3 5 2 8 4 6 9.

    - **Passage 1** : on cherche la plus petite à partir de la place 0. Pour
      l'instant, la plus petite carte est le 7. 3 < 7 : le 3 devient la plus
      petite carte. 5 > 3 : on garde le 3. 2 < 3 : le 2 devient la plus petite
      carte. 8 > 2 : on garde le 2. 4 > 2 : on garde le 2. 6 > 2 : on garde le
      2. 9 > 2 : on garde le 2. On échange le 2 et le 7. Le 2 est à sa place
      définitive. On n'y touchera plus. Cartes : 2 3 5 7 8 4 6 9.
    - **Passage 2** : on cherche la plus petite à partir de la place 1. Pour
      l'instant, la plus petite carte est le 3. 5 > 3 : on garde le 3. 7 > 3 :
      on garde le 3. 8 > 3 : on garde le 3. 4 > 3 : on garde le 3. 6 > 3 : on
      garde le 3. 9 > 3 : on garde le 3. Le 3 s'échange avec lui-même : rien ne
      change. Le 3 est à sa place définitive. On n'y touchera plus. Cartes : 2 3
      5 7 8 4 6 9.
    - **Passage 3** : on cherche la plus petite à partir de la place 2. Pour
      l'instant, la plus petite carte est le 5. 7 > 5 : on garde le 5. 8 > 5 :
      on garde le 5. 4 < 5 : le 4 devient la plus petite carte. 6 > 4 : on garde
      le 4. 9 > 4 : on garde le 4. On échange le 4 et le 5. Le 4 est à sa place
      définitive. On n'y touchera plus. Cartes : 2 3 4 7 8 5 6 9.
    - **Passage 4** : on cherche la plus petite à partir de la place 3. Pour
      l'instant, la plus petite carte est le 7. 8 > 7 : on garde le 7. 5 < 7 :
      le 5 devient la plus petite carte. 6 > 5 : on garde le 5. 9 > 5 : on garde
      le 5. On échange le 5 et le 7. Le 5 est à sa place définitive. On n'y
      touchera plus. Cartes : 2 3 4 5 8 7 6 9.
    - **Passage 5** : on cherche la plus petite à partir de la place 4. Pour
      l'instant, la plus petite carte est le 8. 7 < 8 : le 7 devient la plus
      petite carte. 6 < 7 : le 6 devient la plus petite carte. 9 > 6 : on garde
      le 6. On échange le 6 et le 8. Le 6 est à sa place définitive. On n'y
      touchera plus. Cartes : 2 3 4 5 6 7 8 9.
    - **Passage 6** : on cherche la plus petite à partir de la place 5. Pour
      l'instant, la plus petite carte est le 7. 8 > 7 : on garde le 7. 9 > 7 :
      on garde le 7. Le 7 s'échange avec lui-même : rien ne change. Le 7 est à
      sa place définitive. On n'y touchera plus. Cartes : 2 3 4 5 6 7 8 9.
    - **Passage 7** : on cherche la plus petite à partir de la place 6. Pour
      l'instant, la plus petite carte est le 8. 9 > 8 : on garde le 8. Le 8
      s'échange avec lui-même : rien ne change. Le 8 est à sa place définitive.
      On n'y touchera plus. Cartes : 2 3 4 5 6 7 8 9.
    - La dernière carte, le 9, est forcément à sa place.

    Les huit cartes sont triées. À la fin : 2 3 4 5 6 7 8 9.

## Étape 3 : trouver l'indice du plus petit

En séance 08, vous avez cherché la plus petite note d'un tableau. Ici, il faut
deux changements :

- garder **la place** de la plus petite carte, pas sa valeur : c'est elle qu'on
  échangera ;
- chercher **à partir d'une place donnée**, `start`, et pas depuis 0 : les
  cartes déjà triées ne comptent plus.

```java title="Main.java" linenums="1" hl_lines="2-10 14-15"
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

    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(findMinIndex(cards, 0));
        System.out.println(findMinIndex(cards, 4));
    }
}
```

!!! tip "Prédisez avant de lire la sortie"

    Que rendent `findMinIndex(cards, 0)` et `findMinIndex(cards, 4)` ? Une
    place ou une valeur ?

```text
3
5
```

- **Ligne 3** : au départ, la plus petite carte connue est celle de la place
  `start`.
- **Ligne 4** : on regarde les suivantes, de `start + 1` jusqu'à la fin.
- **Ligne 5** : on compare la valeur de la place `j` avec celle de la place
  `minIndex`. On garde la **place**, on compare les **valeurs**.
- **Ligne 14** : la plus petite de toutes, le 2, est à la place 3.
- **Ligne 15** : à partir de la place 4, parmi `8 4 6 9`, la plus petite est
  le 4, à la place 5.

<div class="quiz" markdown>

Avec la même main `7 3 5 2 8 4 6 9`, que rend `findMinIndex(cards, 5)` ?

- [ ] `4` : la plus petite carte à partir de la place 5.
- [ ] `0` : la plus petite est la première des cartes regardées.
- [ ] `3` : la place du 2, la plus petite de toutes.
- [x] `5` : la place du 4.

<div class="quiz-explanation" markdown>

À partir de la place 5, il reste `4 6 9`. Le plus petit est le 4, et il est déjà
à la place `start` : la boucle ne trouve rien de plus petit, `minIndex` reste à
5. La fonction rend une **place**, comptée depuis le début du tableau, jamais
une valeur. Le 2 de la place 3 n'est pas regardé : il est avant `start`.

</div>

</div>

## Étape 4 : échanger deux cases

Pour échanger deux cartes, on a deux mains. Un programme n'en a pas : une case
ne contient qu'une valeur à la fois. Voici un échange qui écrase avant de
sauvegarder :

=== "Avant"

    ```java title="Main.java" linenums="1" hl_lines="5-6"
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

    ```text
    [2, 3, 5, 2, 8, 4, 6, 9]
    ```

=== "Après"

    ```java title="Main.java" linenums="1" hl_lines="5-7"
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

    ```text
    [2, 3, 5, 7, 8, 4, 6, 9]
    ```

Dans _Avant_, la ligne 5 écrase le 7 de la place 0 avec le 2. Quand la ligne 6
s'exécute, le 7 n'existe plus nulle part : le 2 est recopié sur lui-même. Dans
_Après_, la ligne 5 met le 7 de côté dans `saved` avant de l'écraser.

Regardez ce que fait le `main` d'_Après_ : il échange les places 0 et 3. Or
`findMinIndex(cards, 0)` rend 3. C'est exactement le **premier passage** du
tri. Et le deuxième passage ? Quels deux appels faut-il écrire ?

??? note "Réponse"

    `findMinIndex(cards, 1)` cherche la plus petite à partir de la place 1, et
    `swapValues(cards, 1, ...)` la met à la place 1. Le troisième passage
    utiliserait 2, puis 3, et ainsi de suite : c'est une boucle.

## Étape 5 : le tri, dans `main`

On répète les deux sous-buts pour chaque place, de gauche à droite, et on
affiche les cartes après chaque passage. Les deux commentaires sont les deux
sous-buts de l'étape 1 :

```java title="Main.java" linenums="1" hl_lines="22-29"
import java.util.Arrays;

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

    public static void swapValues(int[] values, int i, int j) {
        int saved = values[i];
        values[i] = values[j];
        values[j] = saved;
    }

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
}
```

!!! tip "Prédisez avant de lire la sortie"

    La ligne 1 de la sortie est la main de départ. Que contient la ligne 3,
    après le deuxième passage ?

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

Comparez avec la vidéo : c'est la même suite.

- Les **lignes 2 et 3 sont identiques**. Au deuxième passage, le plus petit à
  partir de la place 1 est le 3, déjà à la place 1 : `swapValues(cards, 1, 1)`
  échange le 3 avec lui-même, ce qui ne change rien.
- Les **lignes 6 à 8 sont identiques** aussi : les cartes sont triées dès le
  cinquième passage, mais le programme ne le sait pas. Il fait tous ses
  passages.
- La boucle s'arrête à `cards.length - 1`, et non à `cards.length` : sept
  passages pour huit cartes. Pourquoi ? Voir l'étape 7.

## Étape 6 : une fonction qui trie

Le tri a sa place dans une fonction, `sortBySelection`. Elle ne fait que
trier, sans rien afficher. Le `main` trie, puis affiche une fois.

=== "Avant"

    ```java title="Main.java" linenums="1" hl_lines="22-29"
    import java.util.Arrays;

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

        public static void swapValues(int[] values, int i, int j) {
            int saved = values[i];
            values[i] = values[j];
            values[j] = saved;
        }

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
    }
    ```

=== "Après"

    ```java title="Main.java" linenums="1" hl_lines="20-27 31-32"
    import java.util.Arrays;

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

        public static void swapValues(int[] values, int i, int j) {
            int saved = values[i];
            values[i] = values[j];
            values[j] = saved;
        }

        public static void sortBySelection(int[] values) {
            for (int i = 0; i < values.length - 1; i++) {
                // trouver la plus petite restante
                int minIndex = findMinIndex(values, i);
                // la mettre à la première place non triée
                swapValues(values, i, minIndex);
            }
        }

        public static void main(String[] args) {
            int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
            sortBySelection(cards);
            System.out.println(Arrays.toString(cards));
        }
    }
    ```

    ```text
    [2, 3, 4, 5, 6, 7, 8, 9]
    ```

La boucle a quitté `main` pour `sortBySelection`, avec ses deux sous-buts et
sans ses deux affichages.
`sortBySelection` ne rend rien : comme `swapValues`, elle modifie le tableau
qu'on lui passe, et `main` voit le résultat dans `cards` (séance 09).

<div class="parsons" markdown>

Remettez `sortBySelection` dans l'ordre.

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

<div class="parsons-explanation" markdown>

On cherche d'abord, on échange ensuite : `swapValues` a besoin de `minIndex`.
Et les deux sont **dans** la boucle : on les répète à chaque passage.

</div>

</div>

## Étape 7 : pourquoi `length - 1` ?

Huit cartes, sept passages. Pourquoi ne pas faire le huitième ?

??? note "Réponse"

    Après sept passages, les sept plus petites cartes sont à leur place
    définitive. Il n'en reste qu'une, à la dernière place, et c'est forcément
    la plus grande. Un huitième passage chercherait le plus petit parmi une
    seule carte, et l'échangerait avec elle-même. Ce ne serait pas faux, juste
    inutile.

<div class="quiz" markdown>

Après **trois** passages du tri par sélection, que peut-on dire des cartes ?

- [ ] Elles sont triées entre elles, mais une plus petite peut encore arriver à
  gauche.
- [x] Les trois plus petites sont à gauche, chacune à sa place définitive.
- [ ] Les trois plus grandes sont à droite, à leur place définitive.
- [ ] Rien : il faut attendre la fin pour savoir où est chaque carte.

<div class="quiz-explanation" markdown>

Chaque passage choisit la plus petite carte **restante** : après trois passages,
ce sont le 2, le 3 et le 4, dans cet ordre, et plus rien ne les déplacera. La
troisième réponse décrit le tri à bulles, que vous verrez à la page suivante.

</div>

</div>

## Exercice : trier dans l'autre sens

À faire avant la séance suivante. Écrivez `findMaxIndex(int[] values, int
start)`, qui rend la place de la **plus grande** valeur à partir de `start`,
puis `sortBySelectionDescending(int[] values)`, qui trie de la plus grande à la
plus petite. Avec les notes `{4, 6, 3, 5, 2, 5}`, le programme doit afficher :

```text
[6, 5, 5, 4, 3, 2]
```

??? note "Une solution"

    ```java title="Main.java" linenums="1" hl_lines="4-12 20-27"
    import java.util.Arrays;

    public class Main {
        public static int findMaxIndex(int[] values, int start) {
            int maxIndex = start;
            for (int j = start + 1; j < values.length; j++) {
                if (values[j] > values[maxIndex]) {
                    maxIndex = j;
                }
            }
            return maxIndex;
        }

        public static void swapValues(int[] values, int i, int j) {
            int saved = values[i];
            values[i] = values[j];
            values[j] = saved;
        }

        public static void sortBySelectionDescending(int[] values) {
            for (int i = 0; i < values.length - 1; i++) {
                // trouver la plus grande restante
                int maxIndex = findMaxIndex(values, i);
                // la mettre à la première place non triée
                swapValues(values, i, maxIndex);
            }
        }

        public static void main(String[] args) {
            int[] grades = {4, 6, 3, 5, 2, 5};
            sortBySelectionDescending(grades);
            System.out.println(Arrays.toString(grades));
        }
    }
    ```

    Deux changements seulement : `>` au lieu de `<` à la ligne 7, et les noms.
    Les deux 5 sont côte à côte : un tri range les valeurs égales l'une à côté
    de l'autre.

## Ce que l'on retient

- Le tri par sélection répète deux sous-buts : **trouver la plus petite carte
  restante**, puis **la mettre à la première place non triée**.
- Après chaque passage, une carte de plus est à sa place définitive, à gauche.
- `findMinIndex` rend une **place**, pas une valeur.
- Un échange de deux cases a besoin d'une variable qui sauvegarde l'une des
  deux.
- Pour `n` cartes, `n - 1` passages suffisent.

## Pour aller plus loin

- [Java Visualizer de Python Tutor](https://pythontutor.com/java.html) - collez
  le programme de l'étape 5 et regardez `minIndex` et les cases changer, pas à
  pas.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
