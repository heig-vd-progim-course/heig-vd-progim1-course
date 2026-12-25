# Séance 10 - Exceptions

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Notes pour l'équipe enseignante. Le support de cours de cette séance est
[ici](../01-seances/10-exceptions/index.md).

## Ce que la séance doit produire

**Chaque personne sait lire une trace, dire où une exception naît, par où elle
remonte et où elle s'arrête, et placer un `try` / `catch` précis là où l'on sait
quoi faire de l'erreur. Elle repart avec l'étape 3 du code secret, qui ne
s'arrête plus et refuse les chiffres hors limites, et avec le troisième
questionnaire à rendre.**

Si une seule chose reste : une exception remonte jusqu'au premier `catch` qui la
nomme, et ce qui restait du `try` est perdu.

## Pourquoi cette approche

| Choix                                                           | Raison                                                                                                                                                                                             |
| :-------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Le fil rouge `readGrade` comme point de départ                  | Les personnes connaissent la fonction depuis la séance 05, et la `NumberFormatException` depuis la séance 04. Rien de nouveau à comprendre avant la notion du jour                                 |
| Jusqu'à `throw`, avec `IllegalArgumentException`                | Demande explicite. Une seule exception lancée, de Java, sans en créer une : la recherche recommande de commencer par les exceptions toutes faites (Rashkovits et Lavy, 2011)                       |
| `e.getMessage()`                                                | Demande explicite. Le message est déjà connu, c'est la fin de la première ligne de la trace : la méthode le rend, rien de plus                                                                     |
| Des `catch` précis, et `catch (Exception e)` montré comme piège | Demande explicite. L'étape 7 montre un `0` annoncé comme _"pas un nombre"_ : le `catch` large ment. C'est l'erreur la plus documentée chez les novices                                             |
| Le chiffre hors limites refusé avec un `if`                     | Demande explicite. Un `9` n'est pas une erreur pour Java. Le support dit honnêtement que le `if` suffit, et que `throw` sert quand la fonction qui détecte n'est pas celle qui sait quoi faire     |
| Un diagramme de séquence réduit                                 | Demande explicite. Trois symboles seulement (appel, valeur rendue, exception), une colonne par fonction en cours. Le support dit que ce n'est pas l'UML complet. Voir les réserves ci-dessous      |
| La remontée dessinée avant d'écrire le moindre `catch`          | La remontée le long des appels est la difficulté principale observée (Rashkovits et Lavy, 2012). Le diagramme rend visibles les lignes `at` de la trace, qu'on lit sinon sans les voir             |
| Redemander avec un `boolean isValid` et pas `while (true)`      | `while (true)` et `return` dans une boucle n'ont jamais été montrés. `isValid` prolonge le `while (!isValidGrade(grade))` de la séance 07                                                          |
| L'ordre des `catch` montré par l'erreur de compilation          | Le cas arrive dès qu'on écrit les deux `catch` de l'étape 4. Mieux vaut l'avoir vu une fois que le découvrir seul. C'est aussi la seule mention de la hiérarchie des exceptions : _"une sorte de"_ |
| L'activité en trio, après les deux théories                     | Demande explicite : Code, Séquence et Sortie, trace comprise. Les cartes utilisent `throw` : l'activité vient donc après la deuxième théorie, et sert de consolidation avant la pause              |
| Onze trios                                                      | Demande explicite : 33 cartes pour 35 personnes. Deux binômes partagent une carte                                                                                                                  |

### Ce que dit la recherche

| Source                                    | Ce qu'elle établit                                                                                                                                                                                               | Ce qu'on en tire                                                                                                                                           |
| :---------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rashkovits et Lavy (2011)                 | Les novices rattrapent volontiers l'`Exception` générique, et s'en servent pour masquer les erreurs plutôt que les traiter. Les auteurs recommandent de commencer par lancer les exceptions toutes faites        | L'étape 7 de la première théorie, la carte T09 et la question 3 du questionnaire. `IllegalArgumentException` plutôt qu'une exception maison                |
| Rashkovits et Lavy (2012)                 | La propagation d'une exception le long de la pile d'appels est ce que les personnes comprennent le moins bien, bien plus que la syntaxe du `try`                                                                 | Toute la séance tourne autour de la question _"où s'arrête-t-elle ?"_ : la trace lue, puis dessinée, puis les cartes                                       |
| Clements et Krishnamurthi (2022)          | Même après un cours, beaucoup de personnes ont un modèle faux de la pile d'appels. Or le comportement d'une exception en dépend                                                                                  | La colonne `Java` en haut de chaque diagramme : c'est elle qui appelle `main`, et qui affiche la trace quand personne n'a rattrapé l'exception             |
| Diagrammes de séquence chez les débutants | Aucune étude empirique trouvée sur l'usage de diagrammes de séquence pour enseigner les exceptions à des débutants. Ils sont enseignés en génie logiciel, pour des objets, pas en premier cours de programmation | Le choix est un pari pédagogique, pas un résultat. À observer : si le débriefing montre que le dessin n'aide pas, le simplifier ou le retirer en 2027-2028 |

Le MOOC de l'Université d'Helsinki (partie 11) et le cours Java d'OpenClassrooms
suivent le même ordre que cette séance : `try` / `catch` d'abord, `throw`
ensuite.

## Avant la séance

| Quoi                                  | Détail                                                                                                                                                                                                                                |
| :------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Imprimer les cartes                   | [Le PDF des cartes](materiel/10-exceptions-cartes.pdf), 34 pages, **en couleur** (les flèches d'exception sont rouges), recto seul, toutes en paysage                                                                                 |
| Imprimer les questionnaires           | [Le questionnaire 10](../00-organisation/questionnaire-10.pdf), 4 pages, un par personne, recto verso. Aussi en [grand format](../00-organisation/questionnaire-10-verdana-16.pdf) (Verdana 16, 7 pages)                              |
| Ramasser les questionnaires 09        | Au début de la séance. Rendre les questionnaires 08 annotés                                                                                                                                                                           |
| Exécuter l'étape 3 du code secret     | Les deux solutions de la page, avec `abc`, une saisie vide, `9`, `0`, `1234` et `1 2 3 4`. Et l'étape 2 avec `abc`, pour montrer la trace à deux lignes `at Main`                                                                     |
| Préparer la solution de l'étape 2     | Pour la reprise de 01:45 : la solution de la partie 3 de l'étape 2, prête à projeter                                                                                                                                                  |
| Préparer les programmes de la théorie | Les fichiers des deux pages, prêts dans IntelliJ, pour les exécuter en direct. Les traces des pages viennent du JDK 25.0.5 : les numéros des lignes internes de Java peuvent différer sur une autre version, pas les lignes `at Main` |

### Ce qu'il faut imprimer

| Pages | Contenu                             | Orientation | Quantité     |
| :---: | :---------------------------------- | :---------- | :----------- |
|   1   | Solutions des trios, pour vous      | Portrait    | 1 exemplaire |
| 2-12  | Cartes **Code**, bandeau bleu       | Paysage     | 11 cartes    |
| 13-23 | Cartes **Séquence**, bandeau violet | Paysage     | 11 cartes    |
| 24-34 | Cartes **Sortie**, bandeau gris     | Paysage     | 11 cartes    |

Chaque carte porte en bas à droite un code à trois chiffres, tiré au hasard. La
page de solutions donne les trois codes de chaque trio.

Avec 35 personnes, deux binômes se forment autour d'une carte : choisir de
préférence des cartes Code, les plus longues à lire. Avec moins de 33 personnes,
retirer des trios dans l'ordre indiqué sur la page de solutions, et **retirer
les paires ensemble** : T04 et T05, T08 et T09, T10 et T11. T01, T02, T06 et T07
restent toujours.

## Rappel - Un programme qui s'arrête net

Ramasser les questionnaires 09 en entrant. Lancer en direct le `readGrade` du
fil rouge, taper `4.5`, puis `abc`. Demander : _"qu'est-ce qui s'est passé, et
où ?"_ Laisser lire la trace à voix haute. La plupart des personnes trouvent le
type ; peu trouvent la ligne.

Faire le lien avec la partie 4 de l'étape 2 du code secret : les personnes ont
déjà essayé `abc` dans leur jeu.

## Théorie - Lire et rattraper une exception

### Ce qu'il faut faire

- Coder en direct dans IntelliJ, comme en séances 08 et 09.
- À l'étape 1, faire lire les lignes `at` **de haut en bas**, et faire dire
  quelle fonction a appelé quelle autre.
- À l'étape 2, **dessiner le diagramme au tableau blanc** avant de montrer celui
  de la page, en partant des lignes `at` de la trace. La colonne `Java` surprend
  : _"qui appelle `main` ?"_ est une bonne question à poser.
- À l'étape 3, exécuter avec `abc` puis avec `4.5`, et faire dire quelles lignes
  ont été sautées.
- À l'étape 6, exécuter et faire comparer la dernière ligne de la trace avec
  celle de l'étape 1. C'est l'entraînement direct pour les cartes T01 et T02.
- À l'étape 7, faire **prédire** ce qu'affiche la saisie `0` avant d'exécuter.

### Ce qu'il ne faut pas faire

- Parler d'exceptions vérifiées (_checked_), de `throws` dans la signature, de
  `finally`, de `try`-with-resources ou du `catch` multiple avec `|`.
- Créer une classe d'exception. Pas d'héritage dans ce cours : la hiérarchie se
  résume à _"une `NumberFormatException` est une sorte
  d'`IllegalArgumentException`"_, à l'étape 4 de la deuxième théorie.
- Montrer `e.printStackTrace()`. Le but est que le programme ne montre plus de
  trace à la personne qui l'utilise.

### Ce qui rate habituellement

- Les personnes lisent la **dernière** ligne `at` comme le lieu de l'erreur,
  parce que c'est leur `main`. La première ligne qui parle de `Main` est la
  bonne.
- Elles cherchent l'erreur dans les lignes `java.base/...`. Rappeler : l'erreur
  n'est pas dans Java, elle est dans ce qui a été tapé.

## Théorie - Redemander, valider, lancer

15 minutes, donc rapide. L'étape 1 est la plus importante : faire dérouler la
boucle à voix haute avec `abc`, puis `4.5`, en suivant `isValid`. L'étape 2 se
montre vite, le `if` est connu.

À l'étape 3, insister sur la différence avec `return` : `throw` quitte la
fonction **sans** rendre de valeur. La section _L'ordre des `catch` compte_ peut
se lire à la maison si le temps manque.

La section _`if` ou `throw` ?_ est volontairement honnête : pour ce programme,
`throw` n'apporte rien. Ne pas la survendre.

## Activité - Des exceptions en trio

### Déroulement

1. Distribuer une carte par personne, face cachée, mélangées. Former les deux
   binômes.
2. Lancer la recherche des trios : 12 minutes. Pas de consigne sur la manière de
   s'y prendre.
3. Vérification par trio, avec les codes de la page de solutions : 3 minutes.
4. Débriefing : 5 minutes.

### Débriefing

Ce qu'il faut faire émerger :

- **T01 et T02** : la même trace, sauf `Main.java:7` contre `Main.java:8`. T02 a
  un `try`, mais son `catch` attend une `ArithmeticException` : la
  `NumberFormatException` le traverse. Le type du `catch` se lit dans la trace.
- **T06 et T07** : la même sortie, `Hors limites : 7.0`. T06 lance une exception
  et la rattrape ; T07 n'en lance aucune. Leurs cartes Sortie sont identiques :
  un trio T06 qui a la Sortie de T07 est juste. On ne voit pas une exception
  rattrapée dans la console.
- **T08 et T09** : T08 s'arrête avec une trace à trois lignes `at` ; T09 affiche
  `Pas une note` pour un `7`. Le `catch (Exception e)` ment, comme à l'étape 7.
- **T04 et T05** : `catch` dans la fonction qui lit, qui redemande, contre un
  `try` trop large dans `main`, qui perd la première note.
- **T10 et T11** : le même code. L'exception naît dans `readDigit` avec `9`
  (`throw`), dans `Integer.parseInt` avec `a`.

### Ce qui rate habituellement

- Les personnes associent les cartes par les mots (`readGrade`, `7`) sans suivre
  les flèches. Les paires ont les mêmes mots exprès : demander _"où s'arrête la
  flèche rouge ?"_.
- Sur T02, beaucoup pensent que le `try` suffit à rattraper l'exception, quel
  que soit son type.

## Pendant l'atelier

- La partie _Prédire_ est la plus courte. Si le temps manque, passer directement
  à _Réparer_.
- Les programmes E et F ont la **même sortie** pour deux causes différentes.
  Demander à qui a trouvé E de chercher F, et inversement.
- La partie _Écrire une fonction_ se termine à la maison si nécessaire. Elle
  prépare directement `readDigit` du code secret.

## Reprise de l'étape 2

15 minutes, avant la pause. Projeter la solution de la partie 3 de l'étape 2 :
tout le monde part de là pour l'étape 3. Revenir sur les questions 1 à 3 du
questionnaire 09, que les personnes viennent de rendre. Annoncer que les
questionnaires 09 annotés reviennent en séance 11.

## Pendant l'étape 3 du code secret

### Ce qui rate habituellement

- **Le `catch` dans `main`** : la personne entoure l'appel à `readGuess` d'un
  `try`. Le jeu ne s'arrête plus, mais toute la proposition en cours est perdue,
  et selon l'endroit du `try`, la partie se termine. Renvoyer au coup de pouce :
  qui sait reposer la question ?
- **`isValid = true` avant la lecture**, ou **le `try` autour de toute la
  boucle** : ce sont les programmes E et F de l'atelier. Le jeu accepte un `0`
  que personne n'a tapé.
- **`readDigit` qui lit tous les chiffres** : la personne déplace toute la
  boucle de `readGuess` dans `readDigit`. Ramener à _"un chiffre"_.
- **Le jeu qui boucle sans fin** : dans la console d'IntelliJ, `Ctrl+D` termine
  l'entrée. `IO.readln` rend alors `null`, `Integer.parseInt(null)` lance une
  `NumberFormatException` (_"Cannot parse null string"_), et `readDigit`
  redemande à l'infini, en affichant ce message en boucle. Arrêter le programme
  avec le bouton rouge. Ce n'est pas un bug de la personne ; ne pas chercher à
  le corriger dans le jeu.

### Ce qu'il ne faut pas donner tout de suite

Ne pas donner `readDigit` écrite : renvoyer à l'étape 1 de la deuxième théorie,
et à la partie _Écrire une fonction_ de l'atelier, qui est la même fonction pour
un âge.

## Bilan et questionnaire

Dans les 10 dernières minutes :

1. Demander à main levée qui a terminé chaque partie de l'étape 3. Ce qui n'est
   pas fini se termine à la maison : la séance 11 part de la partie 2.
2. Distribuer le questionnaire 10, et rappeler les mêmes consignes que pour les
   questionnaires précédents.
3. Rappeler que le PDF est en ligne, pour les personnes absentes, avec sa
   version grand format.

## Corriger les questionnaires

Un questionnaire est **validé** s'il est rendu au début de la séance 11 et si
chaque question a une réponse qui montre une réflexion. On ne note pas la
justesse.

| Question | Ce qui montre une réflexion                                                                                                        | Ce qui n'en montre pas           |
| :------- | :--------------------------------------------------------------------------------------------------------------------------------- | :------------------------------- |
| 1        | Le chemin `Integer.parseInt`, puis `readDigit` où elle s'arrête ; le `1` conservé, parce que `readGuess` n'a jamais vu l'exception | _"Ça redemande"_ sans dire où    |
| 2        | La proposition en cours perdue, l'essai non compté (`storeGuess` et `attempts++` sautés), et la question qui repart du chiffre 1   | _"Ça marche aussi"_              |
| 3        | L'idée que le `catch` large rattrape aussi les bugs, avec un exemple : une division par zéro, un indice hors du tableau            | _"C'est mal"_ sans raison        |
| 4        | Une liste de saisies essayées, au-delà de `abc`                                                                                    | _"J'ai testé"_ sans rien d'autre |
| 5        | Les cases cochées, et une description si une partie ne marche pas                                                                  | Rien                             |
| 6        | Une question qu'on pourrait poser en classe                                                                                        | _"Rien"_                         |
| 7        | Une réponse, même _"aucune"_                                                                                                       | Vide                             |

Annoter brièvement, rendre les feuilles en séance 12. Relever deux ou trois
réponses à la question 6, anonymisées, et y répondre en début de séance 11.

## Si la séance déborde

Ce qui se comprime, dans cet ordre :

1. La partie _Prédire_ de l'atelier.
2. La section _L'ordre des `catch` compte_ de la deuxième théorie : elle se lit.
3. La reprise de l'étape 2, réduite à 5 minutes : la solution projetée, sans
   revenir sur le questionnaire 09.
4. La partie 3 du code secret, qui se fait à la maison.

Ce qui ne se comprime jamais :

- la lecture de la trace et le `try` / `catch`, étapes 1 à 3 de la première
  théorie ;
- l'étape 1 de la deuxième théorie, redemander ;
- l'activité en trio et son débriefing ;
- les parties 1 et 2 de l'étape 3 du code secret, en classe : un jeu qui
  s'arrête sur une faute de frappe n'est pas jouable.

## Points ouverts

- Les diagrammes de séquence sont un pari : aucune étude ne les valide pour des
  débutants. Noter au débriefing s'ils ont aidé à associer les cartes, ou si les
  personnes sont passées par les mots.
- La séance 04 disait _"ne pas introduire `try` / `catch`"_ ; la note dit
  maintenant _"pas avant la séance 10"_.
- Ceux de la séance 08 restent ouverts : les modalités de l'oral, le lien
  Classroom50, le rôle du dépôt rendu en séance 12.

## Sources

- Clements, J. et Krishnamurthi, S. (2022). _Towards a Notional Machine for
  Runtime Stacks and Scope: When Stacks Don't Stack Up_. Proceedings of the 2022
  ACM Conference on International Computing Education Research (ICER '22),
  206-222.
- Rashkovits, R. et Lavy, I. (2011). _Students' Strategies for Exception
  Handling_. Journal of Information Technology Education: Research, 10, 183-207.
- Rashkovits, R. et Lavy, I. (2012). _Students' Understanding of Advanced
  Properties of Java Exceptions_. Journal of Information Technology Education:
  Innovations in Practice, 11, 273-298.
- University of Helsinki, _Java Programming MOOC_, partie 11,
  [Exceptions](https://java-programming.mooc.fi/part-11/3-exceptions).

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
