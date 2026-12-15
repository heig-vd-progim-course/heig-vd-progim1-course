# Séance 11 - Hasard et tri

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Ressources annexes

- Présentation (web) :
  [Lien vers la présentation](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/11-hasard-et-tri/)
- Présentation (PDF) :
  [Lien vers le PDF](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/11-hasard-et-tri/11-hasard-et-tri-presentation.pdf)
- Théorie : [Tirer au hasard](01-tirer-au-hasard.md)
- Théorie : [Trier par sélection](02-trier-par-selection.md)
- Théorie : [D'autres façons de trier](03-dautres-facons-de-trier.md)
- Activité : [Des tris en duo](04-activite-des-tris-en-duo.md)
- Mini-projet : [Code secret - Étape 4](05-code-secret-etape-4.md)
- Questionnaire à rendre en séance 12 :
  [Questionnaire 11 (PDF)](../../00-organisation/questionnaire-11.pdf), aussi
  disponible en
  [version grand format (Verdana 16, pour qui en a besoin)](../../00-organisation/questionnaire-11-verdana-16.pdf)
- Notes pour l'équipe enseignante :
  [Lien vers les notes](../../98-equipe-enseignante/11-hasard-et-tri.md)

## Objectifs

En séance 10, le code secret a appris à refuser les mauvaises saisies. Mais son
code est toujours `1 2 3 4`, et il ne joue qu'une partie. Cette séance apprend à
**tirer au hasard**, à rendre ce hasard **reproductible** pour vérifier un
programme, et à **trier** un tableau : à la main, avec des cartes, puis en
Java.

À la fin de cette séance, vous devriez être capable de :

- tirer un entier au hasard avec `nextInt`, en sachant quelle borne est exclue ;
- fixer une graine pour rejouer un programme au hasard, et la retirer ensuite ;
- trier des cartes à la main, puis écrire le tri par sélection en Java, avec un
  échange de deux cases qui ne perd aucune valeur ;
- dire ce qu'un passage garantit, pour le tri par sélection et pour le tri à
  bulles ;
- trier seulement les cases remplies d'un tableau.

## Déroulé

Quatre périodes de 45 minutes, soit 180 minutes d'enseignement, plus 30 minutes
de pause.

| Temps       |  Durée | Contenu                                                                                                                                  |
| :---------- | -----: | :--------------------------------------------------------------------------------------------------------------------------------------- |
| 00:00-00:05 |  5 min | [Rappel de la séance 10 : un code secret qui n'a rien de secret](01-tirer-au-hasard.md#le-probleme-un-code-secret-qui-na-rien-de-secret) |
| 00:05-00:25 | 20 min | [Théorie - Tirer au hasard](01-tirer-au-hasard.md)                                                                                       |
| 00:25-01:10 | 45 min | [Théorie - Trier par sélection](02-trier-par-selection.md), avec les cartes                                                              |
| 01:10-01:25 | 15 min | Pause                                                                                                                                    |
| 01:25-01:45 | 20 min | [Théorie - D'autres façons de trier](03-dautres-facons-de-trier.md) : le tri à bulles, avec les cartes                                   |
| 01:45-02:10 | 25 min | [Activité - Des tris en duo](04-activite-des-tris-en-duo.md)                                                                             |
| 02:10-02:25 | 15 min | Pause                                                                                                                                    |
| 02:25-02:30 |  5 min | Reprise de l'étape 3 du code secret et du questionnaire 10                                                                               |
| 02:30-03:20 | 50 min | [Mini-projet - Code secret, étape 4](05-code-secret-etape-4.md)                                                                          |
| 03:20-03:30 | 10 min | Bilan de l'étape 4, distribution du questionnaire 11                                                                                     |

### Note sur la gestion du temps

Si la séance déborde, ce sont les deux erreurs repliées de la première théorie
et la partie 5 du code secret qui sautent. Les deux erreurs se lisent à la
maison ; la partie 5 est facultative. La partie 4 du code secret peut se
terminer à la maison. Le tri rapide est dans la section _Pour aller plus loin_
de la troisième théorie : il ne se fait pas en classe.

Ce qui ne se coupe jamais : la borne exclue et la graine, le tri par sélection
écrit en Java, le tri à bulles, sur lequel reposent quatre paires, l'activité en
duo et son débriefing, et les parties 1 à 3 du code secret. Écrire un tri et
savoir ce qu'un passage garantit, c'est ce que la séance doit produire.

## Méthodes d'enseignement et d'apprentissage

- Manipulation : trier de vraies cartes à jouer, par deux, avant chaque tri.
- Vidéos muettes de la sélection et des bulles, commentées en classe ; celle du
  tri rapide, en _Pour aller plus loin_.
- Présentation magistrale courte, sous forme de tutoriel : un même programme
  réécrit pas à pas, avec des prédictions demandées à la classe.
- Activité en mouvement, en binôme : retrouver les deux cartes qui décrivent le
  même programme.
- Mini-projet guidé, en autonomie, avec un bug placé exprès et passage dans les
  rangs.

## Méthodes d'évaluation

Le hasard et les tris sont évalués à l'oral de la session d'examens. Le tri
rapide, en _Pour aller plus loin_, n'est pas évalué.

Le [questionnaire 11](../../00-organisation/questionnaire-11.pdf), distribué en
fin de séance, est à rendre rempli à la main au début de la séance 12. Il compte
pour 2,5% de la note : voir la page
[Évaluation](../../00-organisation/01-evaluation.md#les-questionnaires-10). Une
[version grand format](../../00-organisation/questionnaire-11-verdana-16.pdf)
(Verdana, taille 16, interligne 1.5) existe aussi, pour qui en a besoin.

## À faire pour la séance suivante

- Terminer les parties 1 à 4 de l'étape 4 du code secret, et retirer la graine :
  c'est le jeu que vous rendrez en séance 12.
- Remplir le questionnaire 11, à la main, et l'apporter en séance 12.
- Faire l'exercice _Trier dans l'autre sens_ de la
  [deuxième théorie](02-trier-par-selection.md#exercice-trier-dans-lautre-sens).
- Juste avant la séance suivante, réécrire de mémoire `sortBySelection` et ses
  deux fonctions, puis les comparer à la page.
- Facultatif, non évalué : le tri rapide, en _Pour aller plus loin_ de la
  [troisième théorie](03-dautres-facons-de-trier.md#pour-aller-plus-loin).

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
