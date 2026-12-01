# Mini-projet - Code secret, étape 2

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Découper le jeu en fonctions qui reçoivent des tableaux, compter les chiffres
mal placés, et garder l'historique de tous les essais dans une grille. À la fin
de cette étape, le jeu répond comme le vrai jeu, et affiche toute la partie
après chaque essai.

**Règle de l'étape : exécutez votre programme après chaque partie, avant
d'écrire la suivante.**

## Ce que vous construisez aujourd'hui

Une partie, à la fin de l'étape 2. Le code secret est toujours `1 2 3 4`, écrit
dans le programme : il sera tiré au hasard en séance 11.

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 1
Chiffre 4 : 1
1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
Chiffre 1 : 4
Chiffre 2 : 3
Chiffre 3 : 2
Chiffre 4 : 1
1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
4 3 2 1 | 0 bien placé(s), 4 mal placé(s)
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 3
Chiffre 4 : 4
1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
4 3 2 1 | 0 bien placé(s), 4 mal placé(s)
1 2 3 4 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 3 essai(s) !
```

Vous partez de votre programme de l'étape 1, parties 1 à 3. S'il ne fonctionne
pas encore, partez de la
[solution de l'étape 1](../08-tableaux-et-lancement-du-mini-projet/05-code-secret-etape-1.md#3-jouer-jusqua-trouver).

## 1. Découper en fonctions

Votre `main` fait près de trente lignes. Sortez-en deux morceaux, sans changer
ce que fait le jeu :

- `readGuess`, qui lit les chiffres d'une proposition et **rend** le tableau ;
- `countWellPlaced`, qui reçoit le code secret et la proposition, et **rend** le
  nombre de bien placés.

Exécutez : le jeu doit se comporter exactement comme à l'étape 1.

??? tip "Coup de pouce"

    Écrivez d'abord l'en-tête de chaque fonction, sans le corps : que
    reçoit-elle, que rend-elle ? `countWellPlaced` reçoit deux `int[]` et rend
    un `int`. `readGuess` rend un `int[]` ; pour savoir combien de chiffres
    lire, elle peut recevoir la longueur du code.

    Le corps de chaque fonction est déjà dans votre `main` : il suffit de l'y
    déplacer.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="4-10 12-20 28 30"
    import java.util.Arrays;

    public class Main {
        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = Integer.parseInt(IO.readln("Chiffre " + (i + 1) + " : "));
            }
            return guess;
        }

        public static int countWellPlaced(int[] secret, int[] guess) {
            int wellPlaced = 0;
            for (int i = 0; i < secret.length; i++) {
                if (guess[i] == secret[i]) {
                    wellPlaced++;
                }
            }
            return wellPlaced;
        }

        public static void main(String[] args) {
            int[] secret = {1, 2, 3, 4};
            int wellPlaced = 0;
            int attempts = 0;

            while ((wellPlaced < secret.length) && (attempts < 10)) {
                int[] guess = readGuess(secret.length);
                attempts++;
                wellPlaced = countWellPlaced(secret, guess);
                System.out.println(Arrays.toString(guess) + " : " + wellPlaced + " bien placé(s)");
            }

            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
        }
    }
    ```

    `main` ne lit plus les chiffres et ne les compare plus : il **appelle**
    les fonctions qui le font, lignes 28 et 30. Le `wellPlaced = 0;` de
    l'étape 1 a disparu de `main` : le compteur est maintenant déclaré dans
    `countWellPlaced`, ligne 13, et il repart de 0 à chaque appel. Le piège
    de l'étape 1 ne peut plus se produire.

## 2. Compter les mal placés

Un chiffre est **mal placé** quand il fait partie du code secret, mais pas à
cette place. La difficulté vient des chiffres répétés : en séance 08, vous avez
cherché ce que le jeu doit répondre au code `1 2 3 4` pour la proposition
`3 3 3 3`. Un seul `3` est dans le code, et il est bien placé : la réponse est
un bien placé, **zéro** mal placé.

Une méthode qui marche toujours : **compter par chiffre**.

1. Pour chaque chiffre de 1 à 6, comptez combien de fois il apparaît dans le
   code, et combien de fois dans la proposition. Le plus petit des deux nombres
   dit combien de fois ce chiffre est **commun** aux deux.
2. Additionnez ces plus petits nombres : c'est le nombre de chiffres communs,
   bien ou mal placés.
3. Retirez les bien placés : il reste les mal placés.

Avec le code `1 2 3 4` et la proposition `1 3 5 6` :

| Chiffre | Dans le code | Dans la proposition | Commun |
| ------: | -----------: | ------------------: | -----: |
|       1 |            1 |                   1 |      1 |
|       2 |            1 |                   0 |      0 |
|       3 |            1 |                   1 |      1 |
|       4 |            1 |                   0 |      0 |
|       5 |            0 |                   1 |      0 |
|       6 |            0 |                   1 |      0 |

Deux chiffres communs, un bien placé (le `1`) : un mal placé. Refaites le
tableau pour `3 3 3 3` : le `3` apparaît une fois dans le code et quatre fois
dans la proposition, donc une fois en commun.

Écrivez deux fonctions :

- `countDigit`, qui reçoit un tableau et un chiffre, et rend le nombre de fois
  où ce chiffre apparaît dans le tableau ;
- `countMisplaced`, qui reçoit le code et la proposition, et rend le nombre de
  mal placés, avec la méthode ci-dessus.

Puis affichez les deux nombres après chaque essai.

??? tip "Coup de pouce"

    `countDigit` est un compte, comme `countWellPlaced` : un compteur qui part
    de 0 et une condition. Pour le plus petit de deux nombres, Java a
    `Math.min`, la sœur du `Math.max` de la séance 04.

    `countMisplaced` a une boucle sur les chiffres de 1 à 6, et pas sur les
    cases : `for (int digit = 1; digit <= 6; digit++)`. Dans cette boucle,
    elle appelle deux fois `countDigit`.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="22-38 49-51"
    import java.util.Arrays;

    public class Main {
        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = Integer.parseInt(IO.readln("Chiffre " + (i + 1) + " : "));
            }
            return guess;
        }

        public static int countWellPlaced(int[] secret, int[] guess) {
            int wellPlaced = 0;
            for (int i = 0; i < secret.length; i++) {
                if (guess[i] == secret[i]) {
                    wellPlaced++;
                }
            }
            return wellPlaced;
        }

        public static int countDigit(int[] values, int digit) {
            int count = 0;
            for (int i = 0; i < values.length; i++) {
                if (values[i] == digit) {
                    count++;
                }
            }
            return count;
        }

        public static int countMisplaced(int[] secret, int[] guess) {
            int common = 0;
            for (int digit = 1; digit <= 6; digit++) {
                common = common + Math.min(countDigit(secret, digit), countDigit(guess, digit));
            }
            return common - countWellPlaced(secret, guess);
        }

        public static void main(String[] args) {
            int[] secret = {1, 2, 3, 4};
            int wellPlaced = 0;
            int attempts = 0;

            while ((wellPlaced < secret.length) && (attempts < 10)) {
                int[] guess = readGuess(secret.length);
                attempts++;
                wellPlaced = countWellPlaced(secret, guess);
                int misplaced = countMisplaced(secret, guess);
                System.out.println(Arrays.toString(guess) + " : " + wellPlaced + " bien placé(s), "
                        + misplaced + " mal placé(s)");
            }

            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
        }
    }
    ```

    ```text
    Chiffre 1 : 1
    Chiffre 2 : 1
    Chiffre 3 : 1
    Chiffre 4 : 1
    [1, 1, 1, 1] : 1 bien placé(s), 0 mal placé(s)
    Chiffre 1 : 3
    Chiffre 2 : 3
    Chiffre 3 : 3
    Chiffre 4 : 3
    [3, 3, 3, 3] : 1 bien placé(s), 0 mal placé(s)
    Chiffre 1 : 4
    Chiffre 2 : 3
    Chiffre 3 : 2
    Chiffre 4 : 1
    [4, 3, 2, 1] : 0 bien placé(s), 4 mal placé(s)
    Chiffre 1 : 1
    Chiffre 2 : 2
    Chiffre 3 : 3
    Chiffre 4 : 4
    [1, 2, 3, 4] : 4 bien placé(s), 0 mal placé(s)
    Trouvé en 4 essai(s) !
    ```

    `countMisplaced` ne refait pas le travail de `countWellPlaced` : elle
    l'appelle, ligne 37. Les fonctions s'appuient les unes sur les autres.

    Ligne 35, `Math.min` reçoit deux appels de fonction en arguments. Java
    les exécute d'abord, puis garde le plus petit des deux résultats.

## 3. Garder l'historique

Dans le vrai jeu, on voit toute la partie, pas seulement le dernier essai.
Gardez chaque proposition dans une grille de dix lignes, une par essai, et de
quatre colonnes, une par chiffre. Après chaque essai, affichez tous les essais
déjà joués, comme dans la partie du début de cette page.

Écrivez deux fonctions :

- `storeGuess`, qui reçoit la grille, le numéro de l'essai et la proposition, et
  recopie la proposition dans la bonne ligne de la grille. Elle ne rend rien ;
- `printHistory`, qui reçoit le code, la grille et le nombre d'essais déjà
  joués, et affiche une ligne par essai.

??? tip "Coup de pouce"

    La grille se crée avant la boucle de jeu, avec sa seule taille :
    `new int[10][secret.length]`. Le `10` de la condition du `while` peut
    alors devenir `guesses.length`.

    `storeGuess` ne rend rien, et pourtant la grille de `main` change : c'est
    le tableau modifié par une fonction de la page
    [Passer un tableau à une fonction](03-passer-un-tableau-a-une-fonction.md#une-fonction-qui-modifie-le-tableau-recu).

    `printHistory` parcourt les essais joués, pas les dix lignes : une ligne
    jamais jouée ne contient que des `0`. Pour afficher une ligne de la
    grille, reprenez l'étape 8 de la
    [théorie](01-des-lignes-et-des-colonnes.md#etape-8-creer-une-grille-vide-et-lafficher),
    avec `System.out.print`.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="40-54 58 62 64 67"
    import java.util.Arrays;

    public class Main {
        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = Integer.parseInt(IO.readln("Chiffre " + (i + 1) + " : "));
            }
            return guess;
        }

        public static int countWellPlaced(int[] secret, int[] guess) {
            int wellPlaced = 0;
            for (int i = 0; i < secret.length; i++) {
                if (guess[i] == secret[i]) {
                    wellPlaced++;
                }
            }
            return wellPlaced;
        }

        public static int countDigit(int[] values, int digit) {
            int count = 0;
            for (int i = 0; i < values.length; i++) {
                if (values[i] == digit) {
                    count++;
                }
            }
            return count;
        }

        public static int countMisplaced(int[] secret, int[] guess) {
            int common = 0;
            for (int digit = 1; digit <= 6; digit++) {
                common = common + Math.min(countDigit(secret, digit), countDigit(guess, digit));
            }
            return common - countWellPlaced(secret, guess);
        }

        public static void storeGuess(int[][] guesses, int attempt, int[] guess) {
            for (int j = 0; j < guess.length; j++) {
                guesses[attempt][j] = guess[j];
            }
        }

        public static void printHistory(int[] secret, int[][] guesses, int attempts) {
            for (int i = 0; i < attempts; i++) {
                for (int j = 0; j < guesses[i].length; j++) {
                    System.out.print(guesses[i][j] + " ");
                }
                System.out.println("| " + countWellPlaced(secret, guesses[i]) + " bien placé(s), "
                        + countMisplaced(secret, guesses[i]) + " mal placé(s)");
            }
        }

        public static void main(String[] args) {
            int[] secret = {1, 2, 3, 4};
            int[][] guesses = new int[10][secret.length];
            int wellPlaced = 0;
            int attempts = 0;

            while ((wellPlaced < secret.length) && (attempts < guesses.length)) {
                int[] guess = readGuess(secret.length);
                storeGuess(guesses, attempts, guess);
                attempts++;
                wellPlaced = countWellPlaced(secret, guess);
                printHistory(secret, guesses, attempts);
            }

            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
        }
    }
    ```

    ```text
    Chiffre 1 : 1
    Chiffre 2 : 1
    Chiffre 3 : 1
    Chiffre 4 : 1
    1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
    Chiffre 1 : 3
    Chiffre 2 : 3
    Chiffre 3 : 3
    Chiffre 4 : 3
    1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
    3 3 3 3 | 1 bien placé(s), 0 mal placé(s)
    Chiffre 1 : 4
    Chiffre 2 : 3
    Chiffre 3 : 2
    Chiffre 4 : 1
    1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
    3 3 3 3 | 1 bien placé(s), 0 mal placé(s)
    4 3 2 1 | 0 bien placé(s), 4 mal placé(s)
    Chiffre 1 : 1
    Chiffre 2 : 2
    Chiffre 3 : 3
    Chiffre 4 : 4
    1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
    3 3 3 3 | 1 bien placé(s), 0 mal placé(s)
    4 3 2 1 | 0 bien placé(s), 4 mal placé(s)
    1 2 3 4 | 4 bien placé(s), 0 mal placé(s)
    Trouvé en 4 essai(s) !
    ```

    - **Ligne 58** : la grille `guesses`, dix lignes de quatre cases.
    - **Ligne 64** : l'essai est rangé dans la ligne `attempts`, **avant**
      que `attempts` augmente, ligne 65. Le premier essai va dans la ligne 0.
    - **Lignes 51 et 52** : `printHistory` passe chaque ligne de la grille,
      `guesses[i]`, aux fonctions de la partie 2. Une ligne de la grille est
      un `int[]`, comme une proposition.

### Le piège de l'essai compté trop tôt

Échangez les lignes 64 et 65 : `attempts` augmente **avant** que l'essai soit
rangé. La partie du début de cette page devient :

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 1
Chiffre 4 : 1
0 0 0 0 | 0 bien placé(s), 0 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 3
Chiffre 3 : 3
Chiffre 4 : 3
0 0 0 0 | 0 bien placé(s), 0 mal placé(s)
1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
Chiffre 1 : 4
Chiffre 2 : 3
Chiffre 3 : 2
Chiffre 4 : 1
0 0 0 0 | 0 bien placé(s), 0 mal placé(s)
1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
3 3 3 3 | 1 bien placé(s), 0 mal placé(s)
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 3
Chiffre 4 : 4
0 0 0 0 | 0 bien placé(s), 0 mal placé(s)
1 1 1 1 | 1 bien placé(s), 0 mal placé(s)
3 3 3 3 | 1 bien placé(s), 0 mal placé(s)
4 3 2 1 | 0 bien placé(s), 4 mal placé(s)
Trouvé en 4 essai(s) !
```

Le premier essai est rangé dans la ligne 1, et la ligne 0, jamais remplie,
affiche ses `0`. L'historique a toujours un essai de retard : le jeu annonce que
la partie est gagnée, mais la dernière proposition n'apparaît pas.

Et si la personne rate ses dix essais, le dixième est rangé dans la ligne 10,
qui n'existe pas :

```text
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 10 out of bounds for length 10
	at Main.storeGuess(Main.java:42)
	at Main.main(Main.java:65)
```

Le message a maintenant deux lignes `at`. Lisez-les de haut en bas : l'erreur
s'est produite dans `storeGuess`, ligne 42, appelée par `main`, ligne 65.

## 4. Pour aller plus loin : quand la personne tape n'importe quoi

Ne cherchez pas encore à l'écrire. Sur papier, répondez à ces questions :

- Que fait votre jeu si la personne tape `9` ? Et `0` ?
- Et si elle tape `abc` ? Essayez : quel message obtenez-vous, et d'où vient-il
  ?

Ce qui arrive avec `abc` est l'objet de l'étape 3, en séance 10.

## Ce qui vous attend en séance 10

Votre jeu s'arrête au premier caractère qui n'est pas un chiffre. En séance 10,
vous apprendrez à rattraper ces erreurs, les **exceptions**, pour que le jeu
redemande au lieu de s'arrêter.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
