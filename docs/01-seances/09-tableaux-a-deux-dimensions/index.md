# Séance 09 - Tableaux à deux dimensions

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Ressources annexes

- Présentation (web) :
  [Lien vers la présentation](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/09-tableaux-a-deux-dimensions/)
- Présentation (PDF) :
  [Lien vers le PDF](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/09-tableaux-a-deux-dimensions/09-tableaux-a-deux-dimensions-presentation.pdf)
- Théorie : [Des lignes et des colonnes](01-des-lignes-et-des-colonnes.md)
- Activité : [Des grilles en quatuor](02-activite-des-grilles-en-quatuor.md)
- Théorie :
  [Passer un tableau à une fonction](03-passer-un-tableau-a-une-fonction.md)
- Atelier : [Grilles et fonctions](04-atelier-grilles-et-fonctions.md)
- Mini-projet : [Code secret - Étape 2](05-code-secret-etape-2.md)
- Questionnaire à rendre en séance 10 :
  [Questionnaire 09 (PDF)](../../00-organisation/questionnaire-09.pdf), aussi
  disponible en
  [version grand format (Verdana 16, pour qui en a besoin)](../../00-organisation/questionnaire-09-verdana-16.pdf)
- Notes pour l'équipe enseignante :
  [Lien vers les notes](../../98-equipe-enseignante/09-tableaux-a-deux-dimensions.md)

## Objectifs

En séance 08, un tableau a gardé les notes d'une personne, et le code secret a
appris à comparer une proposition au code. Mais un groupe compte plusieurs
personnes, et une partie compte plusieurs essais : il faut ranger des valeurs en
**lignes et en colonnes**. Et le `main` du code secret, devenu trop long, doit
être découpé en fonctions qui reçoivent des tableaux.

À la fin de cette séance, vous devriez être capable de :

- déclarer une grille, avec ses valeurs ou avec sa seule taille ;
- lire et écrire une case avec ses deux indices, la ligne d'abord ;
- parcourir une grille avec deux boucles imbriquées, par ligne ou par colonne ;
- choisir la bonne `length` pour chaque boucle ;
- afficher une grille avec `System.out.print` ;
- écrire une fonction qui reçoit un tableau ou une grille, ou qui rend un
  tableau ;
- expliquer pourquoi une fonction peut modifier le tableau qu'on lui passe.

## Déroulé

Quatre périodes de 45 minutes, soit 180 minutes d'enseignement, plus 30 minutes
de pause.

| Temps       |  Durée | Contenu                                                                                                                          |
| :---------- | -----: | :------------------------------------------------------------------------------------------------------------------------------- |
| 00:00-00:10 | 10 min | [Rappel de la séance 08 : les notes de tout un groupe](01-des-lignes-et-des-colonnes.md#le-probleme-les-notes-de-tout-un-groupe) |
| 00:10-00:40 | 30 min | [Théorie - Des lignes et des colonnes](01-des-lignes-et-des-colonnes.md)                                                         |
| 00:40-01:00 | 20 min | [Activité - Des grilles en quatuor](02-activite-des-grilles-en-quatuor.md)                                                       |
| 01:00-01:15 | 15 min | [Théorie - Passer un tableau à une fonction](03-passer-un-tableau-a-une-fonction.md)                                             |
| 01:15-01:30 | 15 min | Pause                                                                                                                            |
| 01:30-01:45 | 15 min | [Atelier - Grilles et fonctions](04-atelier-grilles-et-fonctions.md)                                                             |
| 01:45-02:00 | 15 min | Reprise de l'étape 1 du code secret : la solution, et les questions du questionnaire 08                                          |
| 02:00-02:15 | 15 min | Pause                                                                                                                            |
| 02:15-03:20 | 65 min | [Mini-projet - Code secret, étape 2](05-code-secret-etape-2.md)                                                                  |
| 03:20-03:30 | 10 min | Bilan de l'étape 2, distribution du questionnaire 09                                                                             |

### Note sur la gestion du temps

Si la séance déborde, ce sont la partie _Prédire_ de l'atelier, l'étape 7 de la
théorie (le parcours par colonne) et la partie 3 du code secret qui sautent. Les
deux premières se lisent ou se terminent à la maison ; la partie 3 se termine à
la maison.

Ce qui ne se coupe jamais : l'étape 6 de la théorie, la mauvaise `length`,
l'activité en quatuor, et les parties 1 et 2 du code secret. Savoir quelle
boucle parcourt quoi, c'est ce que la séance doit produire ; et sans les mal
placés, le jeu n'est pas jouable.

## Méthodes d'enseignement et d'apprentissage

- Présentation magistrale courte, sous forme de tutoriel : un même programme
  réécrit pas à pas, avec des questions posées à la classe.
- Activité en mouvement : retrouver les quatre cartes qui décrivent le même
  programme.
- Atelier individuel : prédire, réparer, puis écrire.
- Mini-projet guidé, en autonomie, avec passage dans les rangs.

## Méthodes d'évaluation

Les tableaux à deux dimensions et les fonctions qui reçoivent un tableau sont
évalués à l'oral de la session d'examens.

Le [questionnaire 09](../../00-organisation/questionnaire-09.pdf), distribué en
fin de séance, est à rendre rempli à la main au début de la séance 10. Il compte
pour 2,5% de la note : voir la page
[Évaluation](../../00-organisation/01-evaluation.md#les-questionnaires-10). Une
[version grand format](../../00-organisation/questionnaire-09-verdana-16.pdf)
(Verdana, taille 16, interligne 1.5) existe aussi, pour qui en a besoin.

## À faire pour la séance suivante

- Terminer les parties 1 à 3 de l'étape 2 du code secret. L'étape 3 part de là :
  ne venez pas sans elle.
- Remplir le questionnaire 09, à la main, et l'apporter en séance 10.
- Terminer la partie _Écrire une fonction_ de l'atelier.
- Juste avant la séance suivante, réécrire de mémoire le programme de l'étape
  5 de la théorie, puis le comparer à la page.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
