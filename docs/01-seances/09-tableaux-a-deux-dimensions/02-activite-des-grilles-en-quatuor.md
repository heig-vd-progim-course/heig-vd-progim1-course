# Activité - Des grilles en quatuor

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Suivre, case par case, ce qu'un programme fait à une grille, sans ordinateur. Et
relier quatre façons de voir le même programme : le code, le diagramme
d'activité, ce que la console affiche, et ce que devient la grille.

**Règle de l'activité : un quatuor, ce sont quatre cartes qui décrivent le même
programme.**

Pas de téléphone, pas d'ordinateur. Un crayon pour annoter le dos de votre
carte.

## Retrouver son quatuor

Chaque personne reçoit **une carte**. Il en existe quatre sortes :

| Carte         | Ce qu'elle porte                                                 |
| :------------ | :--------------------------------------------------------------- |
| **Code**      | Un programme qui part de la grille `{{1, 2, 3}, {4, 5, 6}}`      |
| **Diagramme** | Le diagramme d'activité du même programme                        |
| **Sortie**    | Ce que la console affiche quand on exécute ce programme          |
| **Grille**    | Toutes les étapes par lesquelles la grille passe, jusqu'à la fin |

Sur la carte **Grille**, chaque case lue porte un œil, sur fond bleu, et chaque
case écrite un crayon, sur fond orange. Une case lue puis écrite dans la même
instruction porte les deux.

Votre but : retrouver les trois personnes qui complètent votre carte. Un
quatuor, c'est un code, le diagramme qui le dessine, la sortie qu'il produit et
les étapes par lesquelles il fait passer la grille.

!!! warning "Les cartes se ressemblent exprès"

    Tous les programmes partent de la même grille, de deux lignes et trois
    colonnes. La moitié ont une ou deux boucles, l'autre moitié n'en ont pas.
    Plusieurs codes ne diffèrent que par l'ordre des deux indices,
    `grid[0][1]` ou `grid[1][0]`, ou par la `length` utilisée,
    `grid.length` ou `grid[0].length`.

    Deux programmes peuvent afficher la même chose et laisser des grilles
    différentes. Il faut deux cartes concordantes pour être sûr.

    Une carte **Sortie** peut porter un message d'erreur : le programme s'est
    arrêté en route. Sa carte **Grille** montre alors les étapes jusqu'à
    l'arrêt.

## Vérifier

Quand vous pensez avoir trouvé votre quatuor, restez ensemble et vérifiez :

1. La personne qui a le **code** déroule le programme à voix haute : à chaque
   tour, la valeur de `i` et de `j`, et la case qui change.
2. La personne qui a le **diagramme** suit le même chemin, losange par losange.
3. La personne qui a la **grille** vérifie, étape par étape, que chaque case
   marquée est bien celle que le code lit ou écrit.
4. La personne qui a la **sortie** vérifie que la dernière ligne du programme
   affiche exactement sa carte.

Chaque carte porte, en bas à droite, un code à trois chiffres. Pour confirmer,
montrez vos quatre codes : la personne qui donne le cours a la liste de ceux qui
vont ensemble.

Si l'une des réponses est non, séparez-vous et cherchez encore.

## Ce que l'on en retient

En fin d'activité, nous en parlons ensemble :

- Quelles cartes vous ont fait hésiter ? Entre quoi et quoi ?
- `grid[0][1]` et `grid[1][0]` : laquelle est dans la première ligne ?
- Deux programmes copient une ligne dans l'autre, mais l'un s'arrête trop tôt.
  Pourquoi `grid.length` ne convient-il pas pour parcourir les colonnes ?
- Un programme s'arrête avec une erreur. À quelle étape, et quelle ligne de la
  grille a-t-il essayé de lire ?

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
