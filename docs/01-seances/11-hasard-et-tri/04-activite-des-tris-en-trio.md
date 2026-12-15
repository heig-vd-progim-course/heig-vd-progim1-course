# Activité - Des tris en trio

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Reconnaître un tri à ce qu'un passage (ou un partage) garantit, sans
ordinateur. Et relier
trois façons de voir le même programme : son code, les cartes après les deux
premiers passages, et la fin de ce que la console affiche.

**Règle de l'activité : un trio, ce sont trois cartes qui décrivent le même
programme.**

Pas de téléphone, pas d'ordinateur. Un crayon pour annoter le dos de votre
carte.

## Retrouver son trio

Chaque personne reçoit **une carte**. Tous les programmes trient la même main,
`{7, 3, 5, 2, 8, 4, 6, 9}`, et affichent le tableau au départ, puis après
chaque passage (après chaque partage, pour le tri rapide). Il existe trois
sortes de cartes :

| Carte      | Ce qu'elle porte                                                         |
| :--------- | :----------------------------------------------------------------------- |
| **Code**   | Un fichier `Main.java` complet, numéroté                                 |
| **Cartes** | Les huit cartes à jouer après le premier passage, puis après le deuxième |
| **Fin**    | La sortie de la console à partir de sa **ligne 4**, numérotée             |

Les lignes 1 à 3 de la sortie ne sont sur aucune carte : la ligne 1 est la main
de départ, la même pour tous, et les lignes 2 et 3 sont dessinées sur la carte
**Cartes**.

!!! warning "Les cartes se ressemblent exprès"

    Tous les codes utilisent les tris des théories,
    [la sélection](02-trier-par-selection.md) et
    [les bulles et le tri rapide](03-dautres-facons-de-trier.md), avec une
    variante : un ordre décroissant, une boucle qui s'arrête ailleurs, un bug
    placé exprès. Cherchez ce qui change par rapport à la théorie.

    Deux programmes peuvent avoir exactement les mêmes cartes **Cartes** : les
    deux premiers passages ne suffisent pas toujours. La carte **Fin**, elle,
    est différente pour chaque programme : comptez ses lignes, et trouvez
    celle où le tableau devient trié.

## Vérifier

Quand vous pensez avoir trouvé votre trio, restez ensemble et vérifiez :

1. La personne qui a le **code** dit quel tri c'est, et ce qu'un passage
   garantit, puis déroule les deux premiers passages à voix haute.
2. La personne qui a les **cartes** vérifie chaque carte, place par place.
3. La personne qui a la **fin** explique son nombre de lignes, et à quelle
   ligne le tableau devient trié.

Chaque carte porte, en bas à droite, un code à trois chiffres. Pour confirmer,
montrez vos trois codes : la personne qui donne le cours a la liste de ceux qui
vont ensemble.

Si l'une des réponses est non, séparez-vous et cherchez encore.

## Ce que l'on en retient

En fin d'activité, nous en parlons ensemble :

- Quelles cartes vous ont fait hésiter ? Entre quoi et quoi ?
- Deux paires de trios ont les mêmes cartes **Cartes**. Qu'est-ce qui les
  distingue ?
- Un tri qui range dans l'ordre décroissant : qu'est-ce qui a changé dans son
  code ? Et dans ce qu'un passage garantit ?
- Une sortie contient plusieurs fois la même carte : où est le bug ?
- Une sortie a moins de lignes que les autres : pourquoi ?

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
