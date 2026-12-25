# Activité - Des tris en duo

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Objectif

Reconnaître un tri à ce qu'un passage garantit, sans ordinateur. Et relier
deux façons de voir le même programme : son code, et les cartes à jouer après
chacun de ses passages.

**Règle de l'activité : une paire, ce sont deux cartes qui décrivent le même
programme.**

Pas de téléphone, pas d'ordinateur. Un crayon pour annoter le dos de votre
carte.

## Retrouver sa paire

Chaque binôme (ou trinôme) reçoit **une carte**. Tous les programmes trient la
même main de six cartes, `{7, 3, 5, 2, 4, 9}`, et affichent le tableau au
départ, puis après chaque passage. C'est la main des théories sans le 8 ni le
6 : cinq passages au lieu de sept, donc six lignes. Retirez le 6 et le 8 de vos
cartes à jouer, et gardez-les sur la table pour jouer votre code.

Il existe deux sortes de cartes :

| Carte      | Ce qu'elle porte                                                       |
| :--------- | :--------------------------------------------------------------------- |
| **Code**   | Un fichier `Main.java` complet, numéroté                               |
| **Cartes** | Toute la sortie du programme, une ligne par passage, en cartes à jouer |

Sur une carte **Cartes**, chaque ligne est une ligne de la console. Java
n'affiche que les nombres ; deux marques sont ajoutées pour vous :

- **hachurée, bord orange** : la carte a changé depuis la ligne précédente ;
- **bord vert, coche** : la carte est à sa place dans le tableau trié, les
  passages déjà faits le garantissent, et elle ne bougera plus. Une carte peut
  être à la bonne place sans coche : aucun passage ne l'a encore garantie.

Les deux marques peuvent se cumuler : hachures et bord vert. Attention : dans
les vidéos, l'orange marquait les cartes comparées ; ici, il marque les cartes
qui ont changé de place.

!!! warning "Les cartes se ressemblent exprès"

    Tous les codes utilisent les tris des théories,
    [la sélection](02-trier-par-selection.md) et
    [le tri à bulles](03-dautres-facons-de-trier.md), avec une variante : un
    ordre décroissant, une boucle qui s'arrête ailleurs, un passage qui range
    par l'autre bout, un bug placé exprès, une autre façon d'échanger.
    Cherchez ce qui change par rapport à la théorie.

    Plusieurs programmes finissent avec les mêmes cartes, et certains
    commencent de la même façon. Commencez par jouer le premier passage de
    votre code, avec vos cartes à jouer, puis cherchez la carte dont la
    ligne 2 est la vôtre.

## Vérifier

Quand vous pensez avoir trouvé votre paire, restez ensemble et vérifiez :

1. Avant de regarder la carte **Cartes**, le groupe qui a le **code** annonce
   les lignes 2 et 3, en jouant son code avec ses cartes à jouer.
2. Il dit ce que son code compare (des voisines, ou une place avec toutes les
   suivantes), et ce qu'un passage garantit, de quel côté. Il montre la ligne
   du code qui fixe le nombre de lignes de la sortie.
3. Le groupe qui a les **cartes** choisit une carte hachurée et demande quelle
   ligne du code l'a déplacée. Puis il choisit une carte à sa place sans
   coche, et demande pourquoi le code ne la garantit pas encore.

Chaque carte porte, en bas à droite, un code à trois chiffres. Pour confirmer,
montrez vos deux codes : la personne qui donne le cours a la liste de ceux qui
vont ensemble.

Si l'une des réponses est non, séparez-vous et cherchez encore.

## Ce que l'on en retient

En fin d'activité, nous en parlons ensemble :

- Quelles cartes vous ont fait hésiter ? Entre quoi et quoi ?
- Les coches arrivent par la gauche ou par la droite : qu'est-ce qu'un passage
  garantit ? Cela suffit-il à dire si c'est une sélection ou des bulles ?
- Un tri qui range dans l'ordre décroissant : qu'est-ce qui a changé dans son
  code ? Et dans ce qu'un passage garantit ?
- Une sortie contient plusieurs fois la même carte : où est le bug ?
- Une sortie a moins de lignes que les autres, une autre une de plus :
  pourquoi ?
- Deux codes qui ne se ressemblent pas peuvent-ils garantir la même chose après
  un passage ?

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
