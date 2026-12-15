# Mini-projet - Code secret, étape 4

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Tirer le code secret au hasard, enchaîner les parties tant que la personne veut
rejouer, et afficher le classement des parties gagnées, du meilleur score au
moins bon. C'est la dernière étape du jeu avant le rendu.

**Règle de l'étape : gardez la graine `42` jusqu'à la fin de la page, et
retirez-la avant le rendu. Chaque sortie de cette page doit être exactement la
vôtre ; si elle ne l'est pas, cherchez pourquoi avant d'avancer.**

## Ce que vous construisez aujourd'hui

Deux parties gagnées, avec la graine `42`. La première en deux essais, la
seconde en un seul. Une réponse hors limites à _Rejouer ?_ est refusée :

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
Classement : 2
Rejouer ? (1 = oui, 0 = non) : 2
Tapez un nombre entre 0 et 1.
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Classement : 1 2
Rejouer ? (1 = oui, 0 = non) : 0
```

Vous partez de votre programme de l'étape 3. S'il ne fonctionne pas encore,
partez de la
[solution de l'étape 3](../10-exceptions/05-code-secret-etape-3.md#2-refuser-les-chiffres-hors-limites) :
les bugs de l'étape 3 ne doivent pas se mêler à ceux de l'étape 4.

## 1. Tirer le code au hasard

Remplacez le code fixe `{1, 2, 3, 4}` par un code tiré au hasard, avec la
fonction `generateSecret` de la [théorie](01-tirer-au-hasard.md#etape-3-tirer-un-code)
et un générateur créé dans `main` avec la graine `42`.

Avec cette graine, le code est `3 4 1 3`. Proposez d'abord `1 1 3 4` :

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
```

Le code contient deux 3, la proposition deux 1. Votre jeu doit annoncer
**3 mal placés** : un 1, un 3 et le 4. S'il en annonce un autre nombre, votre
`countMisplaced` compte mal les chiffres répétés : corrigez-la avant d'avancer.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="2 79-85 88-89"
    import java.util.Arrays;
    import java.util.Random;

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

        public static int[] generateSecret(Random random, int length) {
            int[] secret = new int[length];
            for (int i = 0; i < secret.length; i++) {
                secret[i] = random.nextInt(1, 7);
            }
            return secret;
        }

        public static void main(String[] args) {
            Random random = new Random(42);
            int[] secret = generateSecret(random, 4);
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

    - **Ligne 2** : l'import de `Random`.
    - **Lignes 79 à 85** : `generateSecret`, recopiée de la théorie.
    - **Lignes 88 et 89** : le générateur, avec sa graine, puis le code.

## 2. Une partie dans une fonction

Pour rejouer, il faut pouvoir lancer une partie plusieurs fois : elle doit
devenir une fonction. Écrivez :

```java
// Joue une partie. Rend le nombre d'essais si elle est gagnée, 0 si elle
// est perdue : 10 ne suffirait pas, on peut gagner au dixième essai.
public static int playGame(Random random) {
```

Déplacez-y tout le contenu de `main`, sauf la création du générateur. `main`
crée le générateur, puis appelle `playGame(random)`. Le jeu doit afficher
exactement la même chose qu'à la partie 1.

??? tip "Coup de pouce"

    Une fonction qui rend un `int` a besoin d'un `return` qui rend un `int`
    dans tous les cas, gagné ou perdu. Une variable `score`, qui vaut `0` au
    départ et reçoit `attempts` en cas de victoire, permet un seul `return`, à
    la fin.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="87-89 103 106 110-111 113-115"
    import java.util.Arrays;
    import java.util.Random;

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

        public static int[] generateSecret(Random random, int length) {
            int[] secret = new int[length];
            for (int i = 0; i < secret.length; i++) {
                secret[i] = random.nextInt(1, 7);
            }
            return secret;
        }

        // Joue une partie. Rend le nombre d'essais si elle est gagnée, 0 si elle
        // est perdue : 10 ne suffirait pas, on peut gagner au dixième essai.
        public static int playGame(Random random) {
            int[] secret = generateSecret(random, 4);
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

            int score = 0;
            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
                score = attempts;
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
            return score;
        }

        public static void main(String[] args) {
            Random random = new Random(42);
            int attempts = playGame(random);
        }
    }
    ```

    - **Lignes 87 à 111** : le corps de l'ancien `main`, avec `score` et un
      `return` à la fin.
    - **Ligne 114** : le générateur est créé dans `main`, une fois. `playGame`
      le reçoit en paramètre et continue sa suite à chaque partie.

## 3. Rejouer à la demande

Après chaque partie, le jeu demande `Rejouer ? (1 = oui, 0 = non) : `, et
recommence tant que la réponse est 1. La réponse doit être 0 ou 1 : c'est le
travail de votre `readDigit`, avec d'autres limites. Remplacez `isValidDigit` et
`readDigit` par ces deux fonctions, plus générales, qui lisent un nombre
**entre `min` et `max`** :

```java
public static boolean isBetween(int value, int min, int max) {
    return (value >= min) && (value <= max);
}

public static int readNumber(String question, int min, int max) {
    int number = 0;
    boolean isValid = false;
    while (!isValid) {
        try {
            number = Integer.parseInt(IO.readln(question));
            if (isBetween(number, min, max)) {
                isValid = true;
            } else {
                System.out.println("Tapez un nombre entre " + min + " et " + max + ".");
            }
        } catch (NumberFormatException e) {
            System.out.println("Ce n'est pas un nombre : " + e.getMessage());
        }
    }
    return number;
}
```

`readGuess` appelle alors `readNumber("Chiffre " + (i + 1) + " : ", 1, 6)`.
Puis écrivez dans `main` la boucle qui rejoue. Rejouez une fois :

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
Rejouer ? (1 = oui, 0 = non) : 2
Tapez un nombre entre 0 et 1.
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Rejouer ? (1 = oui, 0 = non) : 0
```

Le deuxième code est `1 2 6 3` : c'est la deuxième ligne de l'exemple de la
graine, dans la [théorie](01-tirer-au-hasard.md#etape-4-un-hasard-quon-peut-rejouer).
Le même générateur continue sa suite d'une partie à l'autre.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="5-6 9-10 14-15 18 21 24 30 115-119"
    import java.util.Arrays;
    import java.util.Random;

    public class Main {
        public static boolean isBetween(int value, int min, int max) {
            return (value >= min) && (value <= max);
        }

        public static int readNumber(String question, int min, int max) {
            int number = 0;
            boolean isValid = false;
            while (!isValid) {
                try {
                    number = Integer.parseInt(IO.readln(question));
                    if (isBetween(number, min, max)) {
                        isValid = true;
                    } else {
                        System.out.println("Tapez un nombre entre " + min + " et " + max + ".");
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Ce n'est pas un nombre : " + e.getMessage());
                }
            }
            return number;
        }

        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = readNumber("Chiffre " + (i + 1) + " : ", 1, 6);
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

        public static int[] generateSecret(Random random, int length) {
            int[] secret = new int[length];
            for (int i = 0; i < secret.length; i++) {
                secret[i] = random.nextInt(1, 7);
            }
            return secret;
        }

        // Joue une partie. Rend le nombre d'essais si elle est gagnée, 0 si elle
        // est perdue : 10 ne suffirait pas, on peut gagner au dixième essai.
        public static int playGame(Random random) {
            int[] secret = generateSecret(random, 4);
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

            int score = 0;
            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
                score = attempts;
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
            return score;
        }

        public static void main(String[] args) {
            Random random = new Random(42);
            int answer = 1;
            while (answer == 1) {
                int attempts = playGame(random);
                answer = readNumber("Rejouer ? (1 = oui, 0 = non) : ", 0, 1);
            }
        }
    }
    ```

    - **Lignes 5 à 25** : `isBetween` et `readNumber`, données plus haut.
    - **Lignes 115 à 119** : la boucle. `answer` vaut 1 au départ, pour jouer
      au moins une partie.

## 4. Garder un classement

Le classement garde le nombre d'essais de chaque partie gagnée, au plus dix
parties, dans un tableau `int[] scores = new int[10]`. Une variable `count`
compte les cases déjà remplies. On avance un changement à la fois.

### 4.1. Ranger et afficher les scores

Après chaque partie **gagnée**, rangez le score dans `scores[count]`,
augmentez `count`, et affichez le classement avec cette fonction :

```java
public static void printScores(int[] scores, int count) {
    System.out.print("Classement :");
    for (int i = 0; i < count; i++) {
        System.out.print(" " + scores[i]);
    }
    System.out.println();
}
```

Une partie perdue, qui rend 0, n'entre pas dans le classement. Et quand dix
parties sont gagnées, le tableau est plein : la boucle s'arrête. Ces lignes-là
sont dans la solution, prenez-les telles quelles.

Sans tri, le classement suit l'ordre des parties :

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
Classement : 2
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Classement : 2 1
Rejouer ? (1 = oui, 0 = non) : 0
```

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="113-119 123-124 127 129-138"
    import java.util.Arrays;
    import java.util.Random;

    public class Main {
        public static boolean isBetween(int value, int min, int max) {
            return (value >= min) && (value <= max);
        }

        public static int readNumber(String question, int min, int max) {
            int number = 0;
            boolean isValid = false;
            while (!isValid) {
                try {
                    number = Integer.parseInt(IO.readln(question));
                    if (isBetween(number, min, max)) {
                        isValid = true;
                    } else {
                        System.out.println("Tapez un nombre entre " + min + " et " + max + ".");
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Ce n'est pas un nombre : " + e.getMessage());
                }
            }
            return number;
        }

        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = readNumber("Chiffre " + (i + 1) + " : ", 1, 6);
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

        public static int[] generateSecret(Random random, int length) {
            int[] secret = new int[length];
            for (int i = 0; i < secret.length; i++) {
                secret[i] = random.nextInt(1, 7);
            }
            return secret;
        }

        // Joue une partie. Rend le nombre d'essais si elle est gagnée, 0 si elle
        // est perdue : 10 ne suffirait pas, on peut gagner au dixième essai.
        public static int playGame(Random random) {
            int[] secret = generateSecret(random, 4);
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

            int score = 0;
            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
                score = attempts;
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
            return score;
        }

        public static void printScores(int[] scores, int count) {
            System.out.print("Classement :");
            for (int i = 0; i < count; i++) {
                System.out.print(" " + scores[i]);
            }
            System.out.println();
        }

        public static void main(String[] args) {
            Random random = new Random(42);
            int[] scores = new int[10];
            int count = 0;
            int answer = 1;

            while ((answer == 1) && (count < scores.length)) {
                int attempts = playGame(random);
                if (attempts > 0) {
                    scores[count] = attempts;
                    count++;
                    printScores(scores, count);
                }
                if (count < scores.length) {
                    answer = readNumber("Rejouer ? (1 = oui, 0 = non) : ", 0, 1);
                } else {
                    System.out.println("Le classement est plein : 10 parties gagnées.");
                }
            }
        }
    }
    ```

### 4.2. Trier, avec le tri de la théorie

!!! warning "Un bug placé exprès"

    Cette partie contient un bug, voulu. Ne le corrigez pas tout de suite :
    provoquez-le, et lisez ce que le jeu affiche.

Copiez `findMinIndex`, `swapValues` et `sortBySelection` de la
[théorie](02-trier-par-selection.md#etape-6-une-fonction-qui-trie), telles
quelles, et appelez `sortBySelection(scores)` juste avant `printScores`.

!!! tip "Prédisez avant de lancer"

    Après la première partie, gagnée en 2 essais, qu'affiche la ligne
    `Classement :` ?

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
Classement : 0
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Classement : 0 0
Rejouer ? (1 = oui, 0 = non) : 0
```

### 4.3. Comprendre le bug

`printScores` n'affiche que les `count` premières cases. Pour voir **tout** le
tableau, ajoutez une ligne de débogage juste après `printScores(scores,
count);` :

```java
System.out.println(Arrays.toString(scores));
```

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
Classement : 0
[0, 0, 0, 0, 0, 0, 0, 0, 0, 2]
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Classement : 0 0
[0, 0, 0, 0, 0, 0, 0, 0, 1, 2]
Rejouer ? (1 = oui, 0 = non) : 0
```

Le tableau a **dix** cases, et les cases vides valent `0`. Le tri de la
théorie trie tout le tableau : les neuf zéros, plus petits que tout score,
passent devant, et le 2 part au bout. `printScores` affiche alors le premier
zéro.

Retirez la ligne de débogage, et corrigez : il ne faut trier que les `count`
premières cases.

??? tip "Coup de pouce"

    `findMinIndex` cherche jusqu'à `values.length`. Donnez-lui un paramètre
    `end`, exclu comme dans `nextInt`, et passez-lui `count`.
    `sortBySelection` reçoit `count` et ne fait que `count - 1` passages.

??? note "Une solution possible"

    ```java title="Main.java" linenums="1" hl_lines="113 115 129-130 132 157"
    import java.util.Arrays;
    import java.util.Random;

    public class Main {
        public static boolean isBetween(int value, int min, int max) {
            return (value >= min) && (value <= max);
        }

        public static int readNumber(String question, int min, int max) {
            int number = 0;
            boolean isValid = false;
            while (!isValid) {
                try {
                    number = Integer.parseInt(IO.readln(question));
                    if (isBetween(number, min, max)) {
                        isValid = true;
                    } else {
                        System.out.println("Tapez un nombre entre " + min + " et " + max + ".");
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Ce n'est pas un nombre : " + e.getMessage());
                }
            }
            return number;
        }

        public static int[] readGuess(int length) {
            int[] guess = new int[length];
            for (int i = 0; i < guess.length; i++) {
                guess[i] = readNumber("Chiffre " + (i + 1) + " : ", 1, 6);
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

        public static int[] generateSecret(Random random, int length) {
            int[] secret = new int[length];
            for (int i = 0; i < secret.length; i++) {
                secret[i] = random.nextInt(1, 7);
            }
            return secret;
        }

        // Joue une partie. Rend le nombre d'essais si elle est gagnée, 0 si elle
        // est perdue : 10 ne suffirait pas, on peut gagner au dixième essai.
        public static int playGame(Random random) {
            int[] secret = generateSecret(random, 4);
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

            int score = 0;
            if (wellPlaced == secret.length) {
                System.out.println("Trouvé en " + attempts + " essai(s) !");
                score = attempts;
            } else {
                System.out.println("Perdu. Le code était " + Arrays.toString(secret));
            }
            return score;
        }

        public static int findMinIndex(int[] values, int start, int end) {
            int minIndex = start;
            for (int j = start + 1; j < end; j++) {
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

        public static void sortBySelection(int[] values, int count) {
            for (int i = 0; i < count - 1; i++) {
                // trouver la plus petite restante
                int minIndex = findMinIndex(values, i, count);
                // la mettre à la première place non triée
                swapValues(values, i, minIndex);
            }
        }

        public static void printScores(int[] scores, int count) {
            System.out.print("Classement :");
            for (int i = 0; i < count; i++) {
                System.out.print(" " + scores[i]);
            }
            System.out.println();
        }

        public static void main(String[] args) {
            Random random = new Random(42);
            int[] scores = new int[10];
            int count = 0;
            int answer = 1;

            while ((answer == 1) && (count < scores.length)) {
                int attempts = playGame(random);
                if (attempts > 0) {
                    scores[count] = attempts;
                    count++;
                    sortBySelection(scores, count);
                    printScores(scores, count);
                }
                if (count < scores.length) {
                    answer = readNumber("Rejouer ? (1 = oui, 0 = non) : ", 0, 1);
                } else {
                    System.out.println("Le classement est plein : 10 parties gagnées.");
                }
            }
        }
    }
    ```

    - **Lignes 113 à 121** : `findMinIndex` s'arrête à `end`, exclu.
    - **Lignes 129 à 136** : `sortBySelection` reçoit `count` et le passe
      comme `end`.
    - **Ligne 157** : l'appel trie les `count` premières cases.

    Corriger `printScores` pour afficher les `count` **dernières** cases
    semble marcher, mais seulement pendant cinq parties. Après le tri, les
    scores sont au bout du tableau ; à la sixième partie gagnée,
    `scores[count]` tombe sur l'un d'eux et l'écrase. Ne trier que ce qui
    compte évite le problème.

## 5. Pour aller plus loin : `Arrays.sort`

Remplacez `sortBySelection(scores, count);` par `Arrays.sort(scores);`.
Prédisez, puis lancez :

```text
Chiffre 1 : 1
Chiffre 2 : 1
Chiffre 3 : 3
Chiffre 4 : 4
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
Chiffre 1 : 3
Chiffre 2 : 4
Chiffre 3 : 1
Chiffre 4 : 3
1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 2 essai(s) !
Classement : 0
Rejouer ? (1 = oui, 0 = non) : 1
Chiffre 1 : 1
Chiffre 2 : 2
Chiffre 3 : 6
Chiffre 4 : 3
1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
Trouvé en 1 essai(s) !
Classement : 0 0
Rejouer ? (1 = oui, 0 = non) : 0
```

Le même bug : `Arrays.sort` trie tout le tableau. Sa
[documentation](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Arrays.html#sort(int%5B%5D,int,int))
décrit une autre version, qui ne trie qu'une partie, de `fromIndex` inclus à
`toIndex` **exclu**. Trouvez-la et utilisez-la.

??? note "Réponse"

    `Arrays.sort(scores, 0, count);` trie les cases 0 à `count - 1` :

    ```text
    Chiffre 1 : 1
    Chiffre 2 : 1
    Chiffre 3 : 3
    Chiffre 4 : 4
    1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
    Chiffre 1 : 3
    Chiffre 2 : 4
    Chiffre 3 : 1
    Chiffre 4 : 3
    1 1 3 4 | 0 bien placé(s), 3 mal placé(s)
    3 4 1 3 | 4 bien placé(s), 0 mal placé(s)
    Trouvé en 2 essai(s) !
    Classement : 2
    Rejouer ? (1 = oui, 0 = non) : 1
    Chiffre 1 : 1
    Chiffre 2 : 2
    Chiffre 3 : 6
    Chiffre 4 : 3
    1 2 6 3 | 4 bien placé(s), 0 mal placé(s)
    Trouvé en 1 essai(s) !
    Classement : 1 2
    Rejouer ? (1 = oui, 0 = non) : 0
    ```

## Ce qui vous attend en séance 12

Le jeu est complet. Avant de le rendre, **retirez la graine** :
`new Random()` à la place de `new Random(42)`, sinon chaque lancement rejoue
les mêmes codes. Laissez un commentaire qui dit comment rejouer la partie de
cette page :

```java
Random random = new Random(); // new Random(42) pour rejouer la partie de la page
```

En séance 12, vous rendez le jeu, avec Git, et vous préparez l'oral.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
