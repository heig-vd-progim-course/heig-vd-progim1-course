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

## Ce qui est obtenu

Diagrammes d'après : [modules](diagrammes/apres/modules.svg),
[domaine](diagrammes/apres/domaine.svg),
[application](diagrammes/apres/application.svg),
[adaptateurs](diagrammes/apres/adaptateurs.svg),
[tout](diagrammes/apres/classes.svg).

| Mesure                                                 |      Avant |      Après |
| :----------------------------------------------------- | ---------: | ---------: |
| Écarts aux règles                                      |         85 |          0 |
| Blocs dupliqués                                        |          2 |          0 |
| Plus long fichier de `src/`, hors exemple              | 595 lignes | 234 lignes |
| Erreurs glissées dans le domaine et vues par les tests |       87 % |       96 % |
| Tests sans navigateur                                  |        221 |        266 |
| Tests d'interface                                      |          0 |         36 |

### Prévu et obtenu

Tous les modules et tous les types prévus existent. Quatre relations passent par
un intermédiaire, et c'est voulu :

| Prévu                                | Obtenu                                              |
| :----------------------------------- | :-------------------------------------------------- |
| `GameController` connaît chaque vue  | Il les reçoit groupées, par l'interface `GameParts` |
| `StepPlayer` connaît chaque vue      | Il ne demande que `Stage` : trois vues              |
| `Animator` garde l'exécution entière | Il ne garde que ses traces                          |
| `BoardView` dessine avec l'atlas     | Il le confie à `TheaSprite` et à `CellMarks`        |

Une trentaine de petits modules n'étaient pas prévus : les limites de longueur
ont aussi découpé le plateau, les cartes et les petites vues.

**Ce qui reste couplé** : `GameController` dépend de 18 modules. C'est le prix
du médiateur : il connaît toutes les vues pour qu'aucune n'en connaisse une
autre.

### Le jeu est-il resté le même ?

Les 8 niveaux d'essai ont été rejoués par l'ancien et le nouveau code, avec le
même hasard et la même horloge : dessins, sons, textes et focus sont identiques
à chaque instant. Les seules différences sont les corrections ci-dessous.

## Ce que la relecture a trouvé

Une relecture séparée a cherché des défauts dans le résultat. La plupart
existaient avant le refactor : comparer avec l'ancien jeu ne pouvait pas les
montrer. Chacun a reçu un test qui échouait, puis sa correction.

- « Exécuter » restait actif sur une tournée vide, et inactif quand une carte y
  revenait.
- Une rue plus haute que la précédente était coupée.
- Changer de rue pendant une pause jouait la suite sur la mauvaise rue.
- Pas à pas perdait le focus du clavier à chaque étape.
- Un niveau quitté pendant l'exécution continuait à faire du bruit, et
  enregistrait ses étoiles.
- « Mélanger/Recommencer » ne mélangeait pas pendant une pause.
- Glisser une carte à sa propre place, ou avant l'exécution, annulait tout.
- Au retour d'une routine appelée par une autre, Théa disait sa tournée finie.
- Une solution d'exactement 100 étapes était refusée.
- Une carte mal écrite faisait accuser le saut qui la visait.
- Si les images manquaient, rien ne le disait.
- Le plateau n'était pas décrit : le niveau était injouable avec un lecteur
  d'écran.

Une deuxième relecture, par un autre agent, a confirmé ces corrections et trouvé
encore :

- Une carte perdait le focus du clavier quand elle était redessinée.
- Sans stockage dans le navigateur, le son ne s'activait pas et les étoiles
  gagnées ne s'affichaient pas.
- Les réussites comptaient comme des échecs pour déclencher l'aide.
- Un glisser interrompu par une exécution laissait une copie de la carte.
- Réussir au bac à sable pouvait donner les étoiles d'un vrai niveau.
- La carte fautive n'était pas visible : sa teinte était cachée sous le cadre.
- `npm run check` ne vérifiait ni les niveaux du site, ni que le fichier
  construit était à jour, alors que l'architecture l'annonçait.

La troisième et dernière n'a plus trouvé qu'un défaut courant, introduit par ces
corrections : au clavier, une carte montée se cachait sous l'en-tête du site.
Elle a aussi montré qu'un clic droit ou un second doigt prenait une carte.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
