# Séance 10 - Exceptions

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

## Ressources annexes

- Présentation (web) :
  [Lien vers la présentation](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/10-exceptions/)
- Présentation (PDF) :
  [Lien vers le PDF](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/10-exceptions/10-exceptions-presentation.pdf)
- Théorie :
  [Lire et rattraper une exception](01-lire-et-rattraper-une-exception.md)
- Théorie : [Redemander, valider, lancer](02-redemander-valider-lancer.md)
- Activité : [Des exceptions en trio](03-activite-des-exceptions-en-trio.md)
- Atelier : [Rattraper et redemander](04-atelier-rattraper-et-redemander.md)
- Mini-projet : [Code secret - Étape 3](05-code-secret-etape-3.md)
- Questionnaire à rendre en séance 11 :
  [Questionnaire 10 (PDF)](../../00-organisation/questionnaire-10.pdf), aussi
  disponible en
  [version grand format (Verdana 16, pour qui en a besoin)](../../00-organisation/questionnaire-10-verdana-16.pdf)
- Notes pour l'équipe enseignante :
  [Lien vers les notes](../../98-equipe-enseignante/10-exceptions.md)

## Objectifs

En séance 09, le code secret a appris à compter les mal placés et à afficher
toute la partie. Mais il s'arrête au premier caractère qui n'est pas un chiffre,
et il accepte un `9` sans rien dire. Cette séance apprend à lire ce qui se passe
quand un programme s'arrête, à **rattraper** l'erreur au lieu de la subir, et à
refuser ce que le programme ne doit pas accepter.

À la fin de cette séance, vous devriez être capable de :

- distinguer une erreur de compilation d'une exception ;
- lire une trace : son type, son message, et le chemin des appels ;
- dessiner ce chemin avec un diagramme de séquence ;
- rattraper une exception précise avec `try` et `catch`, et afficher son message
  avec `getMessage()` ;
- expliquer pourquoi `catch (Exception e)` est un piège ;
- redemander une saisie jusqu'à ce qu'elle soit valide ;
- choisir entre un `if` et une exception pour refuser une valeur ;
- lancer une exception avec `throw`.

## Déroulé

Quatre périodes de 45 minutes, soit 180 minutes d'enseignement, plus 30 minutes
de pause.

| Temps       |  Durée | Contenu                                                                                                                                  |
| :---------- | -----: | :--------------------------------------------------------------------------------------------------------------------------------------- |
| 00:00-00:10 | 10 min | [Rappel de la séance 09 : un programme qui s'arrête net](01-lire-et-rattraper-une-exception.md#le-probleme-un-programme-qui-sarrete-net) |
| 00:10-00:40 | 30 min | [Théorie - Lire et rattraper une exception](01-lire-et-rattraper-une-exception.md)                                                       |
| 00:40-00:55 | 15 min | [Théorie - Redemander, valider, lancer](02-redemander-valider-lancer.md)                                                                 |
| 00:55-01:15 | 20 min | [Activité - Des exceptions en trio](03-activite-des-exceptions-en-trio.md)                                                               |
| 01:15-01:30 | 15 min | Pause                                                                                                                                    |
| 01:30-01:45 | 15 min | [Atelier - Rattraper et redemander](04-atelier-rattraper-et-redemander.md)                                                               |
| 01:45-02:00 | 15 min | Reprise de l'étape 2 du code secret : la solution, et les questions du questionnaire 09                                                  |
| 02:00-02:15 | 15 min | Pause                                                                                                                                    |
| 02:15-03:20 | 65 min | [Mini-projet - Code secret, étape 3](05-code-secret-etape-3.md)                                                                          |
| 03:20-03:30 | 10 min | Bilan de l'étape 3, distribution du questionnaire 10                                                                                     |

### Note sur la gestion du temps

Si la séance déborde, ce sont la partie _Prédire_ de l'atelier, la section
_L'ordre des `catch` compte_ de la deuxième théorie et la partie 3 du code
secret qui sautent. Les deux premières se lisent à la maison ; la partie 3 se
fait à la maison.

Ce qui ne se coupe jamais : la lecture de la trace et le `try` / `catch` de la
première théorie, l'étape 1 de la deuxième (redemander), l'activité en trio, et
les parties 1 et 2 du code secret. Savoir où une exception naît et où elle
s'arrête, c'est ce que la séance doit produire ; et un jeu qui s'arrête sur une
faute de frappe n'est pas jouable.

## Méthodes d'enseignement et d'apprentissage

- Présentation magistrale courte, sous forme de tutoriel : un même programme
  réécrit pas à pas, avec des questions posées à la classe.
- Activité en mouvement : retrouver les trois cartes qui décrivent le même
  programme.
- Atelier individuel : prédire, réparer, puis écrire.
- Mini-projet guidé, en autonomie, avec passage dans les rangs.

## Méthodes d'évaluation

Les exceptions sont évaluées à l'oral de la session d'examens.

Le [questionnaire 10](../../00-organisation/questionnaire-10.pdf), distribué en
fin de séance, est à rendre rempli à la main au début de la séance 11. Il compte
pour 2,5% de la note : voir la page
[Évaluation](../../00-organisation/01-evaluation.md#les-questionnaires-10). Une
[version grand format](../../00-organisation/questionnaire-10-verdana-16.pdf)
(Verdana, taille 16, interligne 1.5) existe aussi, pour qui en a besoin.

## À faire pour la séance suivante

- Terminer les parties 1 et 2 de l'étape 3 du code secret. L'étape 4 part de là
  : ne venez pas sans elle.
- Remplir le questionnaire 10, à la main, et l'apporter en séance 11.
- Terminer la partie _Écrire une fonction_ de l'atelier.
- Juste avant la séance suivante, réécrire de mémoire le `readGrade` de l'étape
  4 de la deuxième théorie, puis le comparer à la page.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
