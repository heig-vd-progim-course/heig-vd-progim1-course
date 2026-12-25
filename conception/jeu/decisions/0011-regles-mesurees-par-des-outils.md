# 0011. Des règles de code mesurées par des outils

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

**Statut** : acceptée, 25 décembre 2026.

## Contexte

Le jeu a grandi vite. La complexité et la longueur des fonctions dépendaient du
jugement de la personne, ou de l'IA, qui écrivait. Une mesure du 25 décembre
2026 trouve 85 écarts, dont une fonction de 152 lignes et de complexité 51.

## Décision

Un outil par question, et `npm run check` échoue au premier écart.

| Question                           | Outil                    | Limite                                                                           |
| :--------------------------------- | :----------------------- | :------------------------------------------------------------------------------- |
| Complexité et longueur             | ESLint, SonarJS          | Complexité 10, complexité cognitive 15, 50 lignes, 10 instructions, 3 paramètres |
| Taille d'un fichier                | ESLint                   | 300 lignes, sans les commentaires ni les lignes vides                            |
| Défauts courants                   | typescript-eslint, Sonar | Leurs règles recommandées, avec les types                                        |
| Couches et cycles                  | dependency-cruiser       | Une couche ne connaît que celles du dessous                                      |
| Code mort                          | Knip                     | Aucun fichier, export ou paquet inutile                                          |
| Duplication                        | jscpd                    | Aucun bloc de 50 unités lexicales en double                                      |
| Les tests voient-ils les erreurs ? | Stryker                  | À lancer à la main, `npm run mutation` : une minute environ                      |
| À quoi ressemble le code ?         | tplant                   | `npm run diagrams -- <dossier>` : des images à lire, pas une limite              |

- **Les seuils ne sont pas choisis ici** : ce sont ceux d'ESLint et de SonarJS
  par défaut. Une exception : la complexité cyclomatique est limitée à 10, la
  valeur de McCabe, car ESLint laisse passer jusqu'à 20.
- **`eslint-disable` est sans effet** (`noInlineConfig`). Une règle se respecte,
  ou se discute dans `eslint.config.js`.
- **Les 85 écarts qui existaient** ont été gelés dans un fichier qui ne pouvait
  que diminuer, le temps du [refactor](../06-refactor.md). Il n'en reste aucun :
  le fichier est supprimé, et rien n'est toléré.
- **Les contrôles se lancent dans le devcontainer**, avec Node et le navigateur
  des tests déjà installés.

## Options écartées

- **Beaucoup d'outils qui se recouvrent** (fta, lizard, Biome, Oxlint) : les
  mêmes alertes en double, et plusieurs configurations à tenir.
- **tplant comme critère de réussite** : il ne voit ni les couches ni les unions
  de types, qui portent une bonne partie du domaine. Il pousserait à créer des
  classes pour remplir un diagramme.

## Conséquences

- Aucun outil ne mesure la qualité d'une conception : elle se relit, avec une
  liste de contrôle.
- Le workflow GitHub ne lance pas encore `npm run check` : c'est à la personne
  qui modifie le jeu de le faire.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
