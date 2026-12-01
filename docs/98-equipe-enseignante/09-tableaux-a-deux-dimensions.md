# Séance 09 - Tableaux à deux dimensions

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Notes pour l'équipe enseignante. Le support de cours de cette séance est
[ici](../01-seances/09-tableaux-a-deux-dimensions/index.md).

## Ce que la séance doit produire

**Chaque personne sait dire quelle boucle parcourt les lignes et laquelle les
colonnes, et quelle `length` va avec chacune. Elle repart avec l'étape 2 du code
secret, découpée en fonctions qui reçoivent des tableaux, qui compte les mal
placés, et avec le deuxième questionnaire à rendre.**

Si une seule chose reste : la ligne d'abord, la colonne ensuite ; et un tableau
passé à une fonction n'est pas copié.

## Pourquoi cette approche

| Choix                                                       | Raison                                                                                                                                                                                                        |
| :---------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Les notes d'un groupe, `grades[personne][examen]`           | Demande explicite. Suite directe du fil rouge et de la séance 08 : la gêne de l'étape 1 (trois tableaux pour trois personnes) est celle de la séance 08, un étage plus haut                                   |
| Chaque étape part d'un besoin                               | Demande explicite : _"nous aimerions faire ceci ; sans la notion, c'est redondant et lourd à entretenir ; voici la notion"_. L'étape 1 montre les trois copies en entier, et la présentation suit le même fil |
| Trois personnes, quatre examens                             | Une grille **pas carrée**. Avec trois examens, la mauvaise `length` de l'étape 6 ne se verrait pas                                                                                                            |
| Des valeurs choisies pour des moyennes rondes               | Moyennes par personne 5.0, 4.0, 4.5 ; par examen 5.0, 5.0, 4.0, 4.0. Tout se vérifie de tête                                                                                                                  |
| L'étape 4 sur une seule ligne, avant les boucles imbriquées | Même logique que l'étape sur les crochets de la séance 08 : la boucle intérieure existe seule avant d'être emboîtée. Le `1` qui devient `i` motive la boucle extérieure                                       |
| La mauvaise `length` montrée, et pas l'exception            | Le bug silencieux est le plus dangereux, et le plus fréquent avec les grilles. L'exception est dans l'atelier, programme D                                                                                    |
| `System.out.print` introduit à l'étape 8                    | Nécessaire pour afficher une grille, et donc l'historique du code secret. Rien d'autre n'est ajouté                                                                                                           |
| Pas d'`Arrays.deepToString`                                 | Une méthode de plus pour un gain faible. `Arrays.toString` sur la grille, qui affiche des adresses, sert au contraire à montrer qu'une grille est un tableau de tableaux                                      |
| Le tableau modifié par une fonction, sans parler de mémoire | Demande explicite. Le contraste avec `addBonus(double)` de la séance 05 crée le conflit utile ; le code secret en a besoin pour `storeGuess`                                                                  |
| Les mal placés comptés par chiffre                          | Demande explicite. Juste avec les chiffres répétés, sans tableau de booléens ni boucles imbriquées, et naturellement découpé en `countDigit` et `countMisplaced`                                              |
| L'historique ne garde que les propositions                  | Les bien et mal placés sont recalculés à l'affichage. Pas de colonnes _"magiques"_ 4 et 5 dans la grille, et `printHistory` passe chaque ligne aux fonctions de la partie 2                                   |
| Des grilles en quatuor, la carte Grille en portrait         | Demande explicite : toutes les étapes sur une seule page, avec les icônes de lecture et d'écriture de la séance 08                                                                                            |

### Ce que dit la recherche sur le tableau passé à une fonction

| Source                             | Ce qu'elle établit                                                                                                                                                                                         | Ce qu'on en tire                                                                                                                                                                   |
| :--------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ma, Ferguson, Roper et Wood (2011) | Beaucoup de novices ont un modèle mental faux de l'affectation par valeur et par référence ; ceux qui ont un modèle juste réussissent mieux. Les auteurs proposent le conflit cognitif et la visualisation | Montrer `addBonus(double)` et `addBonus(double[])` côte à côte, faire prédire, puis exécuter. Le lien vers Python Tutor permet de voir les deux variables désigner le même tableau |

## Avant la séance

| Quoi                              | Détail                                                                                                                                                                                                   |
| :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Imprimer les cartes               | [Le PDF des cartes](materiel/09-grilles-cartes.pdf), 49 pages, **en couleur**, recto seul. Les cartes Code et Sortie sont en paysage, Diagramme et Grille en portrait                                    |
| Imprimer les questionnaires       | [Le questionnaire 09](../00-organisation/questionnaire-09.pdf), 4 pages, un par personne, recto verso. Aussi en [grand format](../00-organisation/questionnaire-09-verdana-16.pdf) (Verdana 16, 7 pages) |
| Ramasser les questionnaires 08    | Au début de la séance. Ils reviennent annotés en séance 10                                                                                                                                               |
| Exécuter l'étape 2 du code secret | Les trois solutions de la page, et la version avec l'essai compté trop tôt, pour montrer le message à deux lignes `at`                                                                                   |
| Préparer la solution de l'étape 1 | Pour la reprise de 01:45 : la solution de la partie 3 de l'étape 1, prête à projeter                                                                                                                     |

### Ce qu'il faut imprimer

| Pages | Contenu                              | Orientation | Quantité     |
| :---: | :----------------------------------- | :---------- | :----------- |
|   1   | Solutions des quatuors, pour vous    | Portrait    | 1 exemplaire |
| 2-13  | Cartes **Code**, bandeau bleu        | Paysage     | 12 cartes    |
| 14-25 | Cartes **Diagramme**, bandeau violet | Portrait    | 12 cartes    |
| 26-37 | Cartes **Sortie**, bandeau gris      | Paysage     | 12 cartes    |
| 38-49 | Cartes **Grille**, bandeau orange    | Portrait    | 12 cartes    |

Chaque carte porte en bas à droite un code à trois chiffres, tiré au hasard. La
page de solutions donne les quatre codes de chaque quatuor : c'est elle qui sert
à vérifier un quatuor, sans lire les cartes.

Avec moins de 48 personnes, retirer des quatuors dans l'ordre indiqué sur la
page de solutions. **Retirer les paires ensemble** : B03 et B04, B07 et B08, B09
et B10, B11 et B12. Un jumeau sans l'autre perd son intérêt.

## Rappel - Les notes de tout un groupe

Ramasser les questionnaires 08 en entrant. Puis projeter le tableau des notes du
groupe et poser la question : _"avec ce que vous savez, comment garder ces douze
notes ?"_ Laisser proposer. La réponse attendue est l'étape 1 : trois tableaux,
et la gêne qui va avec.

## Théorie - Des lignes et des colonnes

### Ce qu'il faut faire

- Coder les étapes en direct, dans IntelliJ, comme en séance 08.
- Dessiner la grille au tableau blanc, indices de lignes à gauche, indices de
  colonnes au-dessus. La garder affichée pendant toute la séance : le code
  secret aura la même, en dix lignes.
- À l'étape 2, demander oralement _"que vaut `grades[2][1]` ?"_. Qui répond 3.5
  a inversé les indices.
- À l'étape 5, dérouler le tableau de trace au tableau blanc, au moins pour
  `i = 0`. Faire dire combien de tours fait la boucle intérieure **en tout**.
- À l'étape 6, **exécuter** la version fausse et laisser la classe chercher
  pourquoi les moyennes sont fausses sans message d'erreur. C'est le moment de
  la séance.

### Ce qu'il ne faut pas faire

- Parler de tableaux irréguliers (des lignes de longueurs différentes). Ils
  existent, et `grades[i].length` les gère, mais ce n'est pas le sujet.
- Introduire `Arrays.deepToString`, `for each` ou les tableaux à trois
  dimensions.

## Activité - Des grilles en quatuor

### Déroulement

1. Distribuer une carte par personne, face cachée, mélangées.
2. Lancer la recherche des quatuors : 12 minutes. Pas de consigne sur la manière
   de s'y prendre.
3. Vérification par quatuor, avec les codes de la page de solutions : 3 minutes.
4. Débriefing : 5 minutes.

### Débriefing

Ce qu'il faut faire émerger :

- **B07 et B08** : `grid[0][1]` et `grid[1][0]` ne sont pas la même case. La
  ligne d'abord.
- **B03 et B04** : la même sortie, mais B04 s'arrête une colonne trop tôt.
  `grid.length` vaut 2, le nombre de lignes, pas de colonnes : c'est l'étape 6
  de la théorie.
- **B11 et B12** : `grid.length` et `grid[0].length`, écrits dans une case.
- **B06** : la boucle extérieure s'arrête avant `grid[0].length`, 3. Les deux
  lignes sont mises à 0, puis `i` vaut 2 et `grid[2]` n'existe pas. Demander ce
  que montre le message : l'indice 2, dans un tableau de longueur 2, celui des
  lignes.
- **B09 et B10** : l'échange de deux cases, comme en séance 08, dans une grille.

### Ce qui rate habituellement

- Les personnes lisent `grid[1][0]` comme _"colonne 1, ligne 0"_, comme des
  coordonnées x et y. Le rappeler avec le dessin du tableau blanc.
- Sur B06, certaines personnes pensent que rien n'a changé, puisque le programme
  plante. Les six cases ont bien été mises à 0 avant l'arrêt.

## Théorie - Passer un tableau à une fonction

Aller vite sur le paramètre tableau : les personnes connaissent les fonctions
depuis la séance 05. Passer le temps sur la troisième section. Projeter d'abord
le `addBonus(double)` de la séance 05, rappeler sa sortie, puis faire
**prédire** la sortie du `addBonus(double[])` avant de l'exécuter.

Ne pas parler de références, de pointeurs ou de tas. _"Le tableau n'est pas
copié : les deux noms désignent le même tableau"_ suffit pour cette séance.

## Pendant l'atelier

- La partie _Prédire_ est la plus courte. Si le temps manque, passer directement
  à _Réparer_.
- Pour le programme E, demander _"pourquoi la première moyenne est-elle juste
  ?"_. C'est ce qui rend le bug facile à manquer.
- Le programme F reprend la question de la grille carrée, d'abord posée dans le
  questionnaire 09 et devenue exercice pour garder le questionnaire à trois
  questions de raisonnement. Les personnes qui n'ont pas le temps le font à la
  maison ; il n'est pas corrigé en classe.
- La partie _Écrire une fonction_ se termine à la maison si nécessaire.

## Reprise de l'étape 1

15 minutes, avant la pause. Projeter la solution de la partie 3 de l'étape 1 :
tout le monde part de là pour l'étape 2. Revenir sur les questions 1 à 3 du
questionnaire 08, que les personnes viennent de rendre : ce que fait le jeu
quand on tape 9, et la proposition `4 3 2 1`. Annoncer que les questionnaires
annotés reviennent en séance 10.

## Pendant l'étape 2 du code secret

### Ce qui rate habituellement

- **`readGuess` qui ne rend rien** : la personne lit les chiffres dans un
  tableau local, oublie le `return`, et `main` n'a rien. Si le type de retour
  est `int[]`, le compilateur le signale : `error: missing return statement`,
  sur l'accolade qui ferme la fonction. S'il est `void`, c'est l'appel dans
  `main` qui ne compile pas.
- **Les mal placés comptés case par case** : deux boucles imbriquées qui
  comparent chaque chiffre proposé à chaque chiffre du code. Avec `3 3 3 3`, le
  même `3` du code est compté plusieurs fois, et le jeu annonce des mal placés
  au lieu de zéro. Renvoyer à la méthode par chiffre, et à la question de la
  partie 4 de l'étape 1.
- **L'essai compté trop tôt** : la page le montre. Si quelqu'un tombe dessus
  avant de le lire, lui faire lire les deux lignes `at` du message.
- **`printHistory` qui affiche les dix lignes** : la boucle va jusqu'à
  `guesses.length` au lieu de `attempts`, et les lignes jamais jouées affichent
  `0 0 0 0`.

### Ce qu'il ne faut pas donner tout de suite

La méthode par chiffre est donnée dans la page. Ne pas donner `countMisplaced`
écrite : faire refaire le tableau de comptage sur papier pour `1 3 5 6`, puis
demander quelle boucle le remplit.

## Bilan et questionnaire

Dans les 10 dernières minutes :

1. Demander à main levée qui a terminé chaque partie de l'étape 2. Ce qui n'est
   pas fini se termine à la maison : la séance 10 part de la partie 3.
2. Distribuer le questionnaire 09, et rappeler les mêmes consignes que pour le
   questionnaire 08.
3. Rappeler que le PDF est en ligne, pour les personnes absentes, avec sa
   version grand format.

## Corriger les questionnaires

Un questionnaire est **validé** s'il est rendu au début de la séance 10 et si
chaque question a une réponse qui montre une réflexion. On ne note pas la
justesse.

| Question | Ce qui montre une réflexion                                                               | Ce qui n'en montre pas                  |
| :------- | :---------------------------------------------------------------------------------------- | :-------------------------------------- |
| 1        | Le tableau de comptage refait, chiffre par chiffre (réponse : 1 bien placé, 2 mal placés) | Les deux nombres seuls                  |
| 2        | La ligne 0 qui reste à `0 0 0 0`, l'essai de retard, et la ligne 10 qui n'existe pas      | _"Ça plante"_                           |
| 3        | L'idée que le tableau n'est pas copié, contrairement à un `int` ou un `double`            | Une définition de `void` recopiée       |
| 4        | Une fonction nommée, et une façon de la tester seule, même imaginée après coup            | _"Tout était facile"_ sans rien d'autre |
| 5        | Les cases cochées, et une description si une partie ne marche pas                         | Rien                                    |
| 6        | Une question qu'on pourrait poser en classe                                               | _"Rien"_                                |
| 7        | Une réponse, même _"aucune"_                                                              | Vide                                    |

Annoter brièvement, rendre les feuilles en séance 11. Relever deux ou trois
réponses à la question 6, anonymisées, et y répondre en début de séance 10.

## Si la séance déborde

Ce qui se comprime, dans cet ordre :

1. La partie _Prédire_ de l'atelier.
2. L'étape 7 de la théorie, le parcours par colonne : elle se lit.
3. La reprise de l'étape 1, réduite à 5 minutes : la solution projetée, sans
   revenir sur le questionnaire 08.
4. La partie 3 du code secret, qui se termine à la maison.

Ce qui ne se comprime jamais :

- l'étape 6 de la théorie, la mauvaise `length` exécutée ;
- l'activité en quatuor et son débriefing ;
- les parties 1 et 2 de l'étape 2 du code secret, en classe : sans les mal
  placés, le jeu n'est pas jouable.

## Points ouverts

Ceux de la séance 08 restent ouverts : les modalités de l'oral, le lien
Classroom50, le rôle du dépôt rendu en séance 12.

## Sources

- Ma, L., Ferguson, J., Roper, M. et Wood, M. (2011). _Investigating and
  improving the models of programming concepts held by novice programmers_.
  Computer Science Education, 21(1), 57-80.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
