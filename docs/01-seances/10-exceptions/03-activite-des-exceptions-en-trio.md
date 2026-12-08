# Activité - Des exceptions en trio

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Suivre une exception à la main, sans ordinateur : où elle naît, par où elle
remonte, et où elle s'arrête. Et relier trois façons de voir le même programme :
le code, son diagramme de séquence, et ce que la console affiche.

**Règle de l'activité : un trio, ce sont trois cartes qui décrivent le même
programme, avec la même saisie.**

Pas de téléphone, pas d'ordinateur. Un crayon pour annoter le dos de votre
carte.

## Retrouver son trio

Chaque personne reçoit **une carte**. Il en existe trois sortes :

| Carte        | Ce qu'elle porte                                                       |
| :----------- | :--------------------------------------------------------------------- |
| **Code**     | Un fichier `Main.java` complet, numéroté, et ce que la personne y tape |
| **Séquence** | Le diagramme de séquence de ce programme, avec cette saisie            |
| **Sortie**   | Ce que la console affiche, saisie comprise, jusqu'à la fin ou l'arrêt  |

Les diagrammes suivent les conventions de la
[théorie](01-lire-et-rattraper-une-exception.md#etape-2-dessiner-la-trace) : une
flèche pleine pour un appel, une flèche pointillée pour une valeur rendue, une
flèche rouge terminée par une croix pour une exception qui remonte. Un cadre
`try` entoure les appels faits dans un `try`, avec le type de son `catch`.

Sur les cartes **Sortie**, les lignes internes de Java d'une trace, celles qui
commencent par `at java.base/`, sont remplacées par `...`. Les lignes qui
parlent de `Main` sont toutes là. Ce que la personne tape est en orange et en
gras, comme sur la carte **Code**.

!!! warning "Les cartes se ressemblent exprès"

    Tous les programmes lisent une note ou un chiffre. Plusieurs codes ne
    diffèrent que par le type écrit dans le `catch`, par l'endroit où se
    trouve le `try`, ou par un `throw` à la place d'un `if`.

    Deux traces peuvent avoir le même type et le même message : regardez les
    numéros de ligne des lignes `at Main`.

    Deux programmes peuvent afficher exactement la même chose, l'un avec une
    exception, l'autre sans. Seul le diagramme fait la différence.

## Vérifier

Quand vous pensez avoir trouvé votre trio, restez ensemble et vérifiez :

1. La personne qui a le **code** déroule le programme à voix haute, avec la
   saisie de sa carte : chaque appel, et la ligne où une exception naît, s'il y
   en a une.
2. La personne qui a la **séquence** suit les mêmes flèches, dans le même ordre,
   et montre où l'exception s'arrête : dans un cadre `try`, ou tout en haut,
   chez `Java`.
3. La personne qui a la **sortie** vérifie chaque ligne : le texte affiché et,
   s'il y a une trace, le numéro de chaque ligne `at Main`.

Chaque carte porte, en bas à droite, un code à trois chiffres. Pour confirmer,
montrez vos trois codes : la personne qui donne le cours a la liste de ceux qui
vont ensemble.

Si l'une des réponses est non, séparez-vous et cherchez encore.

## Ce que l'on en retient

En fin d'activité, nous en parlons ensemble :

- Quelles cartes vous ont fait hésiter ? Entre quoi et quoi ?
- Deux traces identiques, sauf un numéro de ligne. Qu'est-ce qui les distingue
  dans le code ?
- Un programme a un `try` et un `catch`, et pourtant il s'arrête. Pourquoi ?
- Deux programmes affichent `Hors limites : 7.0`. Dans lequel une exception
  a-t-elle été lancée ?
- Un programme affiche `Pas une note` alors que la personne a tapé `7`.
  Qu'est-ce qui a été rattrapé, en vrai ?

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
