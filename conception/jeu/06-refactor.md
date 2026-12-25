# Le refactor de décembre 2026

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Ce document garde la trace du refactor du 25 décembre 2026 : ce que les outils
ont montré, ce qui était prévu, et ce qui a été obtenu. Les règles sont dans
l'[ADR 0011](decisions/0011-regles-mesurees-par-des-outils.md).

## Ce que montrent les outils

Diagrammes d'avant : [modules](diagrammes/avant/modules.svg),
[domaine](diagrammes/avant/domaine.svg),
[application](diagrammes/avant/application.svg),
[adaptateurs](diagrammes/avant/adaptateurs.svg),
[tout](diagrammes/avant/classes.svg).

| Constat                                                                                         | Vu par             |
| :---------------------------------------------------------------------------------------------- | :----------------- |
| Les couches sont respectées, sans cycle                                                         | dependency-cruiser |
| `GameView` connaît onze modules et porte seize champs : mise en page, déroulement, son, ardoise | tplant             |
| `CardsView` dessine, glisse, lit le clavier et trace les flèches                                | tplant, ESLint     |
| Deux types différents s'appellent `Zone` : la routine d'une carte, et tournée ou mise de côté   | tplant             |
| Les règles de déplacement des cartes sont dans la session, pas dans le domaine                  | tplant             |
| `layoutStreet` : 152 lignes, complexité 51                                                      | ESLint             |
| Le moteur, la lecture d'une carte et celle d'une rue dépassent les limites                      | ESLint, SonarJS    |
| Les tests de lecture des cartes laissent passer 38 erreurs sur 164                              | Stryker            |
| `GameSession.subscribe` ne sert qu'aux tests                                                    | Recherche d'usages |

## Ce qui est prévu

Diagramme écrit avant de coder : [cible](diagrammes/cible/classes.svg).

1. **Un vocabulaire, un sens.** Le découpage d'un programme s'appelle `Section`,
   l'endroit où l'on pose une carte s'appelle `Place`.
2. **`Round`, l'agrégat de la tournée**, dans le domaine. Il garde ses règles :
   une carte reste dans sa section, une carte placée par l'aide ne bouge pas. Il
   est immuable : déplacer une carte rend une nouvelle tournée.
3. **`GameSession` ne garde que la partie** : états, essais, aide, étoiles.
4. **Lire n'est pas être** : `card-parser` et `street-parser` sortent des
   modules qui définissent une carte et une rue.
5. **Le moteur en trois morceaux** : la trace (des données), l'effet de chaque
   carte (patron Commande), l'exécution (compteur et pile).
6. **Des tables plutôt que des `switch`** pour les messages, les émotions, les
   sons et les animations d'une étape.
7. **Une vue, une responsabilité.** `GameView` met en page, `GameController`
   relie (patron Médiateur), `StepPlayer` anime une étape.
8. **Des ports pour la progression et le son** : le contrôleur ne connaît que
   des interfaces, `mount.ts` fournit les vrais objets.

Ce qui ne change pas : le format des niveaux, le HTML, le CSS, le dessin et le
son. Le jeu doit rester identique, image par image.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
