# Mini-projet - Code secret, étape 3

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Rendre le jeu robuste : il ne doit plus s'arrêter quand la personne tape autre
chose qu'un chiffre, ni accepter un chiffre qui n'existe pas dans le jeu. À la
fin de cette étape, toute mauvaise saisie est refusée, et la question est
reposée.

**Règle de l'étape : avant d'écrire une partie, provoquez l'erreur qu'elle doit
corriger, et lisez ce que le jeu affiche.**

## Ce que vous construisez aujourd'hui

Une partie, à la fin de l'étape 3. Le code secret est toujours `1 2 3 4` : il
sera tiré au hasard en séance 11.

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

Vous partez de votre programme de l'étape 2, parties 1 à 3. S'il ne fonctionne
pas encore, partez de la
[solution de l'étape 2](../09-tableaux-a-deux-dimensions/05-code-secret-etape-2.md#3-garder-lhistorique).

## 1. Ne plus s'arrêter sur `abc`

Lancez votre jeu et tapez `abc` au troisième chiffre. Avec la solution de
l'étape 2 :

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

Lisez la trace : l'exception naît dans `Integer.parseInt`, appelé par
`readGuess` à sa ligne 7, elle-même appelée par `main` à la ligne 63. Personne
ne la rattrape, et la partie est perdue.

Écrivez une fonction `readDigit(String question)` qui lit **un** chiffre et le
rend. Elle redemande tant que la saisie n'est pas un nombre entier, en affichant
le message de l'exception. `readGuess` l'appelle pour chaque chiffre, à la place
de `Integer.parseInt(IO.readln(...))`.

Vérifiez avec `abc`, puis avec une saisie vide (Entrée sans rien taper).

??? tip "Coup de pouce"

    C'est le `readGrade` de l'[étape 1 de la théorie](02-redemander-valider-lancer.md#etape-1-redemander-tant-que-la-saisie-echoue),
    avec un `int` et `Integer.parseInt` à la place du `double` et de
    `Double.parseDouble`.

    Le `catch` va dans `readDigit`, pas dans `main` : c'est `readDigit` qui
    peut reposer la question. Un `catch` dans `main` rattraperait l'exception,
    mais perdrait toute la proposition en cours.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="4-16 21"
    import java.util.Arrays;

    public class Main {
        public static int readDigit(String question) {
            int digit = 0;
            boolean isValid = false;
            while (!isValid) {
                try {
                    digit = Integer.parseInt(IO.readln(question));
                    isValid = true;
                } catch (NumberFormatException e) {
                    System.out.println("Ce n'est pas un chiffre : " + e.getMessage());
                }
            }
            return digit;
        }

        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = readDigit("Chiffre " + (i + 1) + " : ");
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
    Chiffre 1 : abc
    Ce n'est pas un chiffre : For input string: "abc"
    Chiffre 1 : 1
    Chiffre 2 :
    Ce n'est pas un chiffre : For input string: ""
    Chiffre 2 : 2
    Chiffre 3 : 3
    Chiffre 4 : 4
    1 2 3 4 | 4 bien placé(s), 0 mal placé(s)
    Trouvé en 1 essai(s) !
    ```

    - **Lignes 4 à 16** : `readDigit`, construite comme le `readGrade` de la
      théorie. La ligne 10 n'est atteinte que si la ligne 9 a réussi.
    - **Ligne 21** : `readGuess` ne lit plus elle-même, elle demande chaque
      chiffre à `readDigit`. Le texte de la question est construit dans
      `readGuess`, qui connaît le numéro du chiffre.

## 2. Refuser les chiffres hors limites

Le jeu ne s'arrête plus, mais il accepte n'importe quel nombre entier :

```text
Chiffre 1 : 9
Chiffre 2 : 0
Chiffre 3 : 7
Chiffre 4 : 1
9 0 7 1 | 0 bien placé(s), 1 mal placé(s)
```

`9`, `0` et `7` sont des nombres entiers valides pour Java : aucune exception.
Mais aucun n'existe dans le jeu, dont les chiffres vont de 1 à 6.

Ajoutez une fonction `isValidDigit(int digit)` qui rend `true` si le chiffre est
entre 1 et 6. Utilisez-la dans `readDigit` pour redemander, avec le message
`Tapez un chiffre entre 1 et 6.`

??? tip "Coup de pouce"

    C'est l'[étape 2 de la théorie](02-redemander-valider-lancer.md#etape-2-7-nest-pas-une-exception) :
    un `if` dans le `try`, juste après la lecture. `isValid` ne passe à `true`
    que si le chiffre est un nombre **et** s'il est dans les limites.

    Pas besoin de `throw` : `readDigit` détecte le problème et sait quoi en
    faire, redemander.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="4-6 14-18"
    import java.util.Arrays;

    public class Main {
        public static boolean isValidDigit(int digit) {
            return (digit >= 1) && (digit <= 6);
        }

        public static int readDigit(String question) {
            int digit = 0;
            boolean isValid = false;
            while (!isValid) {
                try {
                    digit = Integer.parseInt(IO.readln(question));
                    if (isValidDigit(digit)) {
                        isValid = true;
                    } else {
                        System.out.println("Tapez un chiffre entre 1 et 6.");
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Ce n'est pas un chiffre : " + e.getMessage());
                }
            }
            return digit;
        }

        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = readDigit("Chiffre " + (i + 1) + " : ");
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

    - **Lignes 4 à 6** : `isValidDigit`, sur le modèle de `isValidGrade`.
    - **Lignes 14 à 18** : le `if` accepte le chiffre, ou affiche le message
      et laisse `isValid` à `false`, ce qui repose la question.

## 3. Pour aller plus loin : dessiner une saisie refusée

Sur papier, dessinez le diagramme de séquence de la lecture du quatrième chiffre
de la partie du début de cette page : la personne tape `x`, puis `4`. Les
colonnes sont `main`, `readGuess`, `readDigit` et `Integer.parseInt`.

Puis répondez : que fait votre jeu si la personne tape `1234` d'un coup ? Et
`1 2 3 4`, avec des espaces ? Prédisez, puis essayez.

??? note "Une solution possible"

    ```mermaid
    sequenceDiagram
        participant main
        participant readGuess
        participant readDigit
        participant parseInt as Integer.parseInt
        main->>readGuess: readGuess(4)
        readGuess->>readDigit: readDigit("Chiffre 4 : ")
        loop tant que !isValid
            readDigit->>parseInt: parseInt("x")
            parseInt--xreadDigit: NumberFormatException
            readDigit->>parseInt: parseInt("4")
            parseInt-->>readDigit: 4
        end
        readDigit-->>readGuess: 4
        readGuess-->>main: le tableau des quatre chiffres
    ```

    L'exception ne dépasse jamais `readDigit` : `readGuess` et `main` ne
    savent même pas qu'elle a eu lieu.

    ```text
    Chiffre 1 : 1234
    Tapez un chiffre entre 1 et 6.
    Chiffre 1 : 1 2 3 4
    Ce n'est pas un chiffre : For input string: "1 2 3 4"
    ```

    `1234` est un nombre entier valide, refusé par le `if`. `1 2 3 4`, avec
    ses espaces, n'est pas un nombre du tout : c'est une exception.

## Ce qui vous attend en séance 11

Votre jeu ne s'arrête plus, mais il connaît toujours le code à l'avance :
`1 2 3 4`. En séance 11, il le tirera **au hasard**, et gardera un classement
des parties.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
