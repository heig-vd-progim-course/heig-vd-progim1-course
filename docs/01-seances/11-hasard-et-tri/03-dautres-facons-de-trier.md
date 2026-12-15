# D'autres façons de trier

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Le tri par sélection n'est pas la seule façon de trier. Cette page en montre
une autre, le **tri à bulles**, avec les mêmes cartes, et compare les deux ; le
**tri rapide** est en _Pour aller plus loin_.

**Règle de la page : pour chaque tri, demandez-vous ce qu'un passage
garantit.**

## Étape 1 : le tri à bulles

En une phrase : **comparer chaque carte avec sa voisine de droite, et les
échanger si elles sont dans le désordre**. Un passage va de gauche à droite ;
on recommence jusqu'à ce que tout soit trié.

!!! tip "Par deux, avec les cartes"

    Reposez `7 3 5 2 8 4 6 9`. Jouez le premier passage : comparez la place 0
    et la place 1, échangez si besoin, puis la place 1 et la place 2, et ainsi
    de suite jusqu'au bout. Quelle carte arrive à la dernière place ? Est-ce un
    hasard ? Comptez aussi vos échanges pendant ce passage.

<video controls preload="metadata" width="100%" poster="../videos/tri-a-bulles.jpg" aria-label="Tri à bulles des huit cartes, sans son">
  <source src="videos/tri-a-bulles.mp4" type="video/mp4">
  Votre navigateur ne lit pas la vidéo.
  <a href="videos/tri-a-bulles.mp4">Téléchargez-la</a>.
</video>

La vidéo n'a **pas de son** ; une phrase sous les cartes dit ce qui se passe.

- Les deux cartes au **bord orange rayé**, soulevées, sont les deux voisines
  comparées. Le marqueur **j** est sous celle de gauche, comme `j` dans le
  code.
- Une carte au **bord vert avec une coche** est à sa place définitive.

??? note "Description complète de la vidéo"

    Cette description dit, dans l'ordre, tout ce que la vidéo montre. Elle la
    remplace pour qui ne peut pas ou ne veut pas la regarder.

    Au départ, les cartes sont dans cet ordre : 7 3 5 2 8 4 6 9.

    - **Passage 1** : on compare les voisines, de gauche à droite. 7 > 3 : on
      les échange. 7 > 5 : on les échange. 7 > 2 : on les échange. 7 < 8 : on
      n'y touche pas. 8 > 4 : on les échange. 8 > 6 : on les échange. 8 < 9 : on
      n'y touche pas. Le 9 est arrivé au bout : à sa place définitive. Cartes :
      3 5 2 7 4 6 8 9.
    - **Passage 2** : on compare les voisines, jusqu'à la place 6. 3 < 5 : on
      n'y touche pas. 5 > 2 : on les échange. 5 < 7 : on n'y touche pas. 7 > 4 :
      on les échange. 7 > 6 : on les échange. 7 < 8 : on n'y touche pas. Le 8
      est arrivé au bout : à sa place définitive. Cartes : 3 2 5 4 6 7 8 9.
    - **Passage 3** : on compare les voisines, jusqu'à la place 5. 3 > 2 : on
      les échange. 3 < 5 : on n'y touche pas. 5 > 4 : on les échange. 5 < 6 : on
      n'y touche pas. 6 < 7 : on n'y touche pas. Le 7 est arrivé au bout : à sa
      place définitive. Cartes : 2 3 4 5 6 7 8 9.
    - **Passage 4** : on compare les voisines, jusqu'à la place 4. 2 < 3 : on
      n'y touche pas. 3 < 4 : on n'y touche pas. 4 < 5 : on n'y touche pas. 5 <
      6 : on n'y touche pas. Aucun échange pendant ce passage. Le tri continue
      quand même. Le 6 est arrivé au bout : à sa place définitive. Cartes : 2 3
      4 5 6 7 8 9.
    - **Passage 5** : on compare les voisines, jusqu'à la place 3. 2 < 3 : on
      n'y touche pas. 3 < 4 : on n'y touche pas. 4 < 5 : on n'y touche pas.
      Aucun échange pendant ce passage. Le tri continue quand même. Le 5 est
      arrivé au bout : à sa place définitive. Cartes : 2 3 4 5 6 7 8 9.
    - **Passage 6** : on compare les voisines, jusqu'à la place 2. 2 < 3 : on
      n'y touche pas. 3 < 4 : on n'y touche pas. Aucun échange pendant ce
      passage. Le tri continue quand même. Le 4 est arrivé au bout : à sa place
      définitive. Cartes : 2 3 4 5 6 7 8 9.
    - **Passage 7** : on compare les voisines, jusqu'à la place 1. 2 < 3 : on
      n'y touche pas. Aucun échange pendant ce passage. Le tri continue quand
      même. Le 3 est arrivé au bout : à sa place définitive. Cartes : 2 3 4 5 6
      7 8 9.
    - La première carte, le 2, est forcément à sa place.

    Les huit cartes sont triées. À la fin : 2 3 4 5 6 7 8 9.

Le premier passage pousse la plus grande carte, le 9, jusqu'au bout : à chaque
comparaison, la plus grande des deux part à droite, et elle continue au
passage suivant. Ce n'est pas un hasard. Le passage suivant peut s'arrêter une
place plus tôt.

Le même tri en Java, avec un affichage après chaque passage, comme pour la
sélection à l'étape 5 de la page précédente :

```java title="Main.java" linenums="1" hl_lines="13-20"
import java.util.Arrays;

public class Main {
    public static void swapValues(int[] values, int i, int j) {
        int saved = values[i];
        values[i] = values[j];
        values[j] = saved;
    }

    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(Arrays.toString(cards));
        for (int i = 0; i < cards.length - 1; i++) {
            for (int j = 0; j < (cards.length - 1) - i; j++) {
                if (cards[j] > cards[j + 1]) {
                    swapValues(cards, j, j + 1);
                }
            }
            System.out.println(Arrays.toString(cards));
        }
    }
}
```

```text
[7, 3, 5, 2, 8, 4, 6, 9]
[3, 5, 2, 7, 4, 6, 8, 9]
[3, 2, 5, 4, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
[2, 3, 4, 5, 6, 7, 8, 9]
```

- **Ligne 13** : sept passages, comme pour la sélection.
- **Ligne 14** : la boucle intérieure s'arrête à `(cards.length - 1) - i`. À
  chaque passage, une place de plus est définitive au bout : inutile d'y
  revenir. Et `j + 1` ne doit jamais dépasser la dernière place, d'où le
  `- 1`.
- **Lignes 15 et 16** : on compare deux **voisines**, `j` et `j + 1`, et on les
  échange avec la même `swapValues` qu'à la page précédente.
- Les cartes sont triées après le **troisième** passage, mais le tri fait les
  quatre suivants quand même : il ne regarde pas s'il a fini.

<div class="quiz" markdown>

Après **deux** passages du tri à bulles, que peut-on dire des cartes ?

- [ ] Les deux plus petites sont à gauche, à leur place définitive.
- [x] Les deux plus grandes sont à droite, à leur place définitive.
- [ ] Chaque carte a bougé d'une place au plus à chaque passage.
- [ ] Rien : une carte peut encore être déplacée n'importe où.

<div class="quiz-explanation" markdown>

Chaque passage pousse la plus grande carte restante jusqu'au bout. Après deux
passages, le 9 et le 8 sont à droite : `[3, 2, 5, 4, 6, 7, 8, 9]`. La première
réponse décrit le tri par sélection. Une carte qui part à droite peut traverser
plusieurs places en un seul passage : dès le premier, le 7 passe de la place 0
à la place 3. Et les cartes de gauche ne sont pas encore triées : le 3 est
avant le 2.

</div>

</div>

## Étape 2 : deux tris, deux garanties

| Tri       | Ce qu'un passage garantit                                         |
| :-------- | :---------------------------------------------------------------- |
| Sélection | la plus petite carte restante est à gauche, à sa place définitive |
| Bulles    | la plus grande carte restante est à droite, à sa place définitive |

Les deux tris font autant de comparaisons : 7 au premier passage, 6 au
deuxième, et ainsi de suite, soit 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28 pour huit
cartes. Ils ne déplacent pas autant de cartes. La sélection fait un seul
échange par passage, une fois la plus petite trouvée. Les bulles échangent
chaque fois que deux voisines sont dans le désordre.

Au premier passage, cartes en main : 1 échange pour la sélection, 5 pour les
bulles. Sur tout le tri : 4 échanges qui déplacent des cartes pour la
sélection, 10 pour les bulles. La sélection appelle bien `swapValues` 7 fois,
mais 3 de ces appels échangent une carte avec elle-même, et ne changent rien.

!!! note "Et Java, il trie comment ?"

    Java trie déjà :

    ```java title="Main.java" linenums="1" hl_lines="6"
    import java.util.Arrays;

    public class Main {
        public static void main(String[] args) {
            int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
            Arrays.sort(cards);
            System.out.println(Arrays.toString(cards));
        }
    }
    ```

    ```text
    [2, 3, 4, 5, 6, 7, 8, 9]
    ```

    La [documentation de `Arrays.sort`](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Arrays.html#sort(int%5B%5D))
    dit, dans sa note d'implémentation, qu'il s'agit d'un _Dual-Pivot
    Quicksort_ : un tri rapide à **deux** pivots, un cousin de celui présenté
    plus bas, dans _Pour aller plus loin_. Dans un vrai programme, on utilise
    `Arrays.sort`. Écrire un tri à la main sert à comprendre ce qu'il fait, et
    à savoir lire sa documentation.

## Ce que l'on retient

- Le **tri à bulles** compare des voisines et les échange ; chaque passage
  pousse la plus grande carte restante au bout.
- La sélection et les bulles font autant de comparaisons, mais les bulles
  déplacent plus de cartes.
- Chaque tri a sa garantie : la connaître, c'est savoir lire son code.
- En pratique, `Arrays.sort` trie un tableau.

## Pour aller plus loin

Cette section est facultative, et elle n'est pas évaluée, ni dans les
questionnaires ni à l'oral. Elle présente le tri rapide ; `Arrays.sort` en
utilise une version plus élaborée. Elle demande une notion que le cours ne
voit pas : une fonction qui s'appelle elle-même. C'est difficile, et une seule
lecture ne suffira probablement pas : prévoyez du temps, et vos cartes.

### Le tri rapide

En une phrase : **choisir une carte, le pivot, et ranger les plus petites à sa
gauche, les plus grandes à sa droite ; recommencer de chaque côté**. Ici, le
pivot est toujours la première carte de la partie à trier. Ranger les cartes
autour du pivot s'appelle un **partage**. On ne parle donc plus de passage :
demandez-vous ce qu'un partage garantit.

!!! tip "Avec des cartes"

    Prenez huit cartes du 2 au 9, ou huit papiers numérotés, dans l'ordre
    `7 3 5 2 8 4 6 9`. Le pivot est le 7. Faites deux tas : à gauche
    les cartes plus petites que 7, à droite les plus grandes. Où le 7 va-t-il
    se placer ? Puis recommencez avec le tas de gauche, son pivot étant sa
    première carte.

Avec des tas, on pose chaque carte à gauche ou à droite, et le 7 arrive à la
place 5. Un tableau n'a pas de tas, seulement des échanges. Le programme garde
une **frontière** : la place de la dernière carte plus petite que le pivot.
Chaque fois qu'il trouve une carte plus petite, il avance la frontière d'une
place et y échange la carte. À la fin, il échange le pivot avec la carte de la
frontière : le pivot est alors à sa place définitive.

Les cartes à gauche du 7 ne sont donc pas dans l'ordre de vos tas : le
programme donne `6 3 5 2 4`, vos tas `3 5 2 4 6`. Les deux sont justes. Ce qui
compte est ce que le partage garantit : le 7 à la place 5, les plus petites à
sa gauche, les plus grandes à sa droite. Pour voir l'ordre du programme,
rejouez le partage sur place en suivant la vidéo, une pièce posée sous la
carte de la frontière.

<video controls preload="metadata" width="100%" poster="../videos/tri-rapide.jpg" aria-label="Tri rapide des huit cartes, sans son">
  <source src="videos/tri-rapide.mp4" type="video/mp4">
  Votre navigateur ne lit pas la vidéo.
  <a href="videos/tri-rapide.mp4">Téléchargez-la</a>.
</video>

- Le **trait bleu** sous les cartes marque la partie en cours de partage ; les
  cartes **grises** sont hors de cette partie.
- La carte au **double bord bleu** est le pivot, marqué **pivot**.
- Le marqueur **border** est la frontière ; le marqueur **j** et la carte au
  **bord orange rayé** sont la carte comparée au pivot.
- Une carte au **bord vert avec une coche** est à sa place définitive.

??? note "Description complète de la vidéo"

    Cette description dit, dans l'ordre, tout ce que la vidéo montre. Elle la
    remplace pour qui ne peut pas ou ne veut pas la regarder.

    Au départ, les cartes sont dans cet ordre : 7 3 5 2 8 4 6 9.

    - **On partage les places 0 à 7. Le pivot est la première carte, le 7.** La
      frontière : la dernière carte plus petite que le pivot. Au départ, c'est
      le pivot lui-même. 3 < 7 : la frontière avance d'une place. Le 3 s'échange
      avec lui-même : rien ne change. 5 < 7 : la frontière avance d'une place.
      Le 5 s'échange avec lui-même : rien ne change. 2 < 7 : la frontière avance
      d'une place. Le 2 s'échange avec lui-même : rien ne change. 8 > 7 : le 8
      reste de l'autre côté. 4 < 7 : la frontière avance d'une place. On échange
      le 4 et le 8 : le 4 passe du bon côté. 6 < 7 : la frontière avance d'une
      place. On échange le 6 et le 8 : le 6 passe du bon côté. 9 > 7 : le 9
      reste de l'autre côté. On échange le pivot et la carte de la frontière. Le
      7 est à sa place définitive. Cartes : 6 3 5 2 4 7 8 9. À gauche du 7, les
      plus petites. À droite, les plus grandes. On partage chaque côté de la
      même façon.
    - **On partage les places 0 à 4. Le pivot est la première carte, le 6.** 3 <
      6 : la frontière avance d'une place. Le 3 s'échange avec lui-même : rien
      ne change. 5 < 6 : la frontière avance d'une place. Le 5 s'échange avec
      lui-même : rien ne change. 2 < 6 : la frontière avance d'une place. Le 2
      s'échange avec lui-même : rien ne change. 4 < 6 : la frontière avance
      d'une place. Le 4 s'échange avec lui-même : rien ne change. On échange le
      pivot et la carte de la frontière. Le 6 est à sa place définitive.
      Cartes : 4 3 5 2 6 7 8 9.
    - **On partage les places 0 à 3. Le pivot est la première carte, le 4.** 3 <
      4 : la frontière avance d'une place. Le 3 s'échange avec lui-même : rien
      ne change. 5 > 4 : le 5 reste de l'autre côté. 2 < 4 : la frontière avance
      d'une place. On échange le 2 et le 5 : le 2 passe du bon côté. On échange
      le pivot et la carte de la frontière. Le 4 est à sa place définitive.
      Cartes : 2 3 4 5 6 7 8 9.
    - **On partage les places 0 à 1. Le pivot est la première carte, le 2.** 3 >
      2 : le 3 reste de l'autre côté. Le pivot 2 est déjà à la frontière. Le 2
      est à sa place définitive. Cartes : 2 3 4 5 6 7 8 9.
    - Le 3 est seul de son côté : il est à sa place.
    - Le 5 est seul de son côté : il est à sa place.
    - **On partage les places 6 à 7. Le pivot est la première carte, le 8.** 9 >
      8 : le 9 reste de l'autre côté. Le pivot 8 est déjà à la frontière. Le 8
      est à sa place définitive. Cartes : 2 3 4 5 6 7 8 9.
    - Le 9 est seul de son côté : il est à sa place.

    Les huit cartes sont triées. À la fin : 2 3 4 5 6 7 8 9.

### Le code : une fonction qui s'appelle elle-même

```java title="Main.java" linenums="1" hl_lines="10-21 23-32 37"
import java.util.Arrays;

public class Main {
    public static void swapValues(int[] values, int i, int j) {
        int saved = values[i];
        values[i] = values[j];
        values[j] = saved;
    }

    public static int splitAroundPivot(int[] values, int start, int end) {
        int pivot = values[start];
        int border = start;
        for (int j = start + 1; j < end; j++) {
            if (values[j] < pivot) {
                border++;
                swapValues(values, border, j);
            }
        }
        swapValues(values, start, border);
        return border;
    }

    public static void sortByPivot(int[] values, int start, int end) {
        if ((end - start) > 1) {
            // partager autour du pivot, qui arrive à sa place définitive
            int pivotIndex = splitAroundPivot(values, start, end);
            System.out.println("Pivot " + values[pivotIndex] + " : " + Arrays.toString(values));
            // trier chaque côté de la même façon
            sortByPivot(values, start, pivotIndex);
            sortByPivot(values, pivotIndex + 1, end);
        }
    }

    public static void main(String[] args) {
        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};
        System.out.println(Arrays.toString(cards));
        sortByPivot(cards, 0, cards.length);
    }
}
```

Avant de lire la sortie, prédisez l'ordre des lignes `Pivot` : le 8, à droite
du 7, vient-il avant ou après le 6 ?

```text
[7, 3, 5, 2, 8, 4, 6, 9]
Pivot 7 : [6, 3, 5, 2, 4, 7, 8, 9]
Pivot 6 : [4, 3, 5, 2, 6, 7, 8, 9]
Pivot 4 : [2, 3, 4, 5, 6, 7, 8, 9]
Pivot 2 : [2, 3, 4, 5, 6, 7, 8, 9]
Pivot 8 : [2, 3, 4, 5, 6, 7, 8, 9]
```

- **Lignes 10 à 21** : `splitAroundPivot` fait un partage, des places `start` à
  `end` **exclue**, comme `nextInt` et `i < values.length`. Elle rend la place
  finale du pivot.
- **Lignes 14 à 17** : une carte plus petite que le pivot ? La frontière avance
  d'une place, et la carte y est échangée.
- **Ligne 19** : le pivot va à la frontière.
- **Lignes 29 et 30** : `sortByPivot` **s'appelle elle-même**, une fois pour le
  côté gauche, une fois pour le côté droit. C'est permis : chaque appel a ses
  propres `start` et `end`, comme deux appels de `findMinIndex` ont chacun leur
  `start`. Quand `sortByPivot` s'appelle, l'appel en cours **attend** que le
  nouveau ait entièrement fini, puis reprend à la ligne suivante. C'est
  pourquoi la ligne 30 (côté droit) ne s'exécute qu'une fois tout le côté
  gauche trié.
- **Ligne 24** : pourquoi cela s'arrête-t-il ? Chaque côté est plus petit que
  la partie d'avant. Quand il ne reste qu'une carte, ou aucune,
  `(end - start) > 1` est faux : la fonction ne fait rien, et rend la main.

La sortie suit l'ordre des appels : le côté gauche du 7 est trié entièrement
(pivots 6, 4, 2) avant le côté droit (pivot 8). Le 3, le 5 et le 9, seuls de
leur côté, n'ont pas de ligne : il n'y a rien à partager. Voici tous les
appels, avec leurs `start` et `end` ; un appel attend que ceux de dessous
soient finis, en commençant par celui de gauche :

```mermaid
flowchart TD
    A["sortByPivot(0, 8) : pivot 7"] --> B["(0, 5) : pivot 6"]
    A --> C["(6, 8) : pivot 8"]
    B --> D["(0, 4) : pivot 4"]
    B --> E["(5, 5) : vide"]
    D --> F["(0, 2) : pivot 2"]
    D --> G["(3, 4) : une carte, le 5"]
    F --> H["(0, 0) : vide"]
    F --> I["(1, 2) : une carte, le 3"]
    C --> J["(6, 6) : vide"]
    C --> K["(7, 8) : une carte, le 9"]
```

!!! note "À lire, pas à écrire"

    Une fonction qui s'appelle elle-même est dite **récursive**. Ce cours ne
    vous demande pas d'en écrire : lisez celle-ci, en suivant la vidéo et la
    sortie.

<div class="quiz" markdown>

Après le **premier** partage, `[6, 3, 5, 2, 4, 7, 8, 9]`, que peut-on dire ?

- [ ] Les cartes de gauche, `6 3 5 2 4`, sont triées entre elles.
- [ ] Le 6 est à sa place définitive : c'est le premier.
- [x] Le 7 est à sa place définitive, et aucune carte ne passera plus d'un côté
  à l'autre.
- [ ] Rien : le tri rapide ne garantit rien avant la fin.

<div class="quiz-explanation" markdown>

Toutes les cartes plus petites que 7 sont à sa gauche, toutes les plus grandes
à sa droite : le 7 ne bougera plus, et la suite trie chaque côté séparément.
Les cartes de gauche, elles, sont seulement **plus petites que 7**, pas triées.
Le 6 n'est qu'en tête parce qu'il a été échangé avec le pivot.

</div>

</div>

### Combien de comparaisons ?

Pour huit cartes, en comptant chaque comparaison de deux cartes :

| Cartes de départ               | Sélection | Bulles | Rapide |
| :----------------------------- | --------: | -----: | -----: |
| `7 3 5 2 8 4 6 9`              |        28 |     28 |     16 |
| `2 3 4 5 6 7 8 9`, déjà triées |        28 |     28 |     28 |
| `9 8 7 6 5 4 3 2`, à l'envers  |        28 |     28 |     28 |

La sélection et les bulles font toujours 28 comparaisons : leurs boucles ne
dépendent pas de l'ordre des cartes. Le tri rapide en fait 16 sur la main
du cours, parce que le pivot 7 coupe la main en deux parties. Sur des
cartes déjà triées, le pivot, la plus petite carte, ne coupe rien : tout
reste du même côté, et il fait 28 comparaisons lui aussi.

Avec huit cartes, la différence ne se sent pas. Avec un million de valeurs
dans le désordre, la sélection fait environ 500 milliards de comparaisons,
le tri rapide quelques dizaines de millions : des minutes contre une
fraction de seconde. C'est le sujet d'un cours d'algorithmique.

### D'autres tris, animés

- [VisuAlgo, Sorting](https://visualgo.net/en/sorting) - les mêmes tris et
  d'autres, animés pas à pas, en anglais.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
