# Architecture

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Ce document décrit comment le jeu sera construit : ses couches, son modèle, son
déroulement, l'organisation du code et la façon de le tester. Il s'appuie sur
les [besoins](03-besoins.md) et la [conception du jeu](04-conception-du-jeu.md).
Chaque choix important a son ADR dans [`decisions/`](decisions/).

## Les forces en présence

Ce qui pèse le plus sur l'architecture, tiré des besoins :

1. **L'enseignant écrit les niveaux en Markdown**, sans toucher au code (US-20).
   Le format des niveaux est une interface publique : il doit rester stable.
2. **Une autre personne doit pouvoir reprendre le code** (US-30 à US-33) : les
   règles du jeu doivent être lisibles et testées sans navigateur.
3. **Le site est statique** : pas de serveur, un fichier JavaScript construit et
   figé dans le dépôt, comme CodeMirror.
4. **Le jeu vit dans les pages des séances**, à côté des quiz et des problèmes
   de Parsons : plusieurs niveaux par page, chargement léger.
5. **Accessibilité et mobile** : clavier complet, lecteur d'écran, doigt.

## Vue d'ensemble : un cœur pur, une coquille d'adaptateurs

Le style retenu est celui du **cœur fonctionnel et de la coquille impérative**,
proche de l'architecture hexagonale
([ADR 0003](decisions/0003-coeur-pur-et-adaptateurs.md)). Les règles du jeu ne
connaissent ni le DOM, ni le canevas, ni le stockage : elles reçoivent des
données et rendent des données. Tout ce qui touche au navigateur vit dans des
adaptateurs, à la périphérie.

```mermaid
flowchart TB
  page["Page de séance (HTML produit par Zensical)"]

  subgraph adaptateurs["Adaptateurs : le navigateur"]
    lecteur["Lecteur de niveaux<br/>(Markdown rendu vers LevelSpec)"]
    plateau["Vue du plateau<br/>(canevas, atlas de tuiles)"]
    cartes["Vue des cartes<br/>(DOM, glisser-déposer, clavier)"]
    bulle["Bulle de Théa<br/>(région annoncée)"]
    stockage["Progression<br/>(localStorage, protégé)"]
    son["Sons<br/>(désactivés par défaut)"]
  end

  subgraph application["Application : une partie"]
    session["GameSession<br/>(machine à états, essais, aide, étoiles)"]
    animateur["Animateur<br/>(rejoue une trace pas à pas)"]
  end

  subgraph domaine["Domaine : les règles, sans navigateur"]
    validation["Validation d'un niveau"]
    moteur["Moteur<br/>(compteur de programme)"]
    modele["Modèle : rue, cartes, programme, trace"]
  end

  page --> lecteur --> validation --> session
  session --> moteur --> modele
  session --> animateur --> plateau & cartes & bulle
  cartes --> session
  session --> stockage & son
```

Trois couches, et une règle de dépendance : **une couche ne connaît que celles
qui sont en dessous d'elle**. Le domaine ne connaît personne.

| Couche      | Contient                                                                  | Testée par                        |
| :---------- | :------------------------------------------------------------------------ | :-------------------------------- |
| Domaine     | Rue, cartes, programme, tournée, moteur, validation, trace                | Tests unitaires, sans DOM         |
| Application | Session de jeu (états, essais, aide, étoiles), animateur, messages, ports | Tests unitaires, faux adaptateurs |
| Adaptateurs | Lecture du Markdown, canevas, DOM des cartes, stockage, sons              | Tests d'intégration, navigateur   |

## Le modèle du domaine

```mermaid
classDiagram
  direction LR
  class LevelSpec {
    +id: string
    +instruction: string
    +streets: Street[]
    +cards: CardSpec[]
  }
  class Street {
    +rows: number
    +cols: number
    +cells: Cell[][]
    +start: TheaState
    +obstacleKind(pos) ObstacleKind
  }
  class Cell {
    <<enumeration>>
    FREE
    OBSTACLE
    HOUSE
    LEAVES
  }
  class TheaState {
    +position: Position
    +direction: Direction
  }
  class CardSpec {
    +id: string
    +type: CardType
    +trap: boolean
    +target: string?
  }
  class CardType {
    <<enumeration>>
    MOVE
    TURN_LEFT
    TURN_RIGHT
    PICK_UP
    DELIVER
    GO_TO
    IF_HOUSE
  }
  class Program {
    +cards: CardSpec[]
    +indexOf(id) number
  }
  class Engine {
    +run(street, program) Trace
  }
  class Trace {
    +steps: Step[]
    +outcome: Outcome
  }
  class Step {
    +cardIndex: number
    +event: StepEvent
    +thea: TheaState
    +cells: Cell[][]
    +jumped: boolean
  }
  class Outcome {
    <<union>>
    Success
    Failure(reason, cardIndex?)
  }
  LevelSpec "1" *-- "1..*" Street
  LevelSpec "1" *-- "1..*" CardSpec
  Street "1" *-- "*" Cell
  Street --> TheaState : départ
  CardSpec --> CardType
  Program o-- CardSpec
  Engine ..> Street
  Engine ..> Program
  Engine ..> Trace : produit
  Trace *-- Step
  Trace --> Outcome
```

Quatre principes :

- **Tout est immuable.** Le moteur ne modifie pas la rue : chaque étape porte un
  instantané de l'état (position de Théa, cases). C'est ce qui permet de rejouer
  une exécution, de revenir en arrière, et de tester simplement.
- **Une exécution est d'abord calculée, puis animée**
  ([ADR 0005](decisions/0005-execution-precalculee.md)). Le moteur rend la trace
  complète en une fois ; l'animateur la rejoue. La logique ne dépend jamais du
  temps ni de l'animation.
- **Le programme est une liste plate**, et les sauts désignent une carte par son
  identifiant, pas par sa position
  ([ADR 0004](decisions/0004-sauts-plutot-que-cartes-imbriquees.md)). Le numéro
  affiché est calculé à l'affichage.
- **Le résultat est une donnée**, pas une exception : `Success`, ou `Failure`
  avec sa raison (`FELL_IN_POND`, `FELL_IN_HOLE`, `LEFT_TOWN`,
  `NOTHING_TO_PICK`, `NOBODY_HERE`, `ROUND_NOT_FINISHED`, `LOOPS_FOREVER`,
  `EXTRA_CARD`) et la carte fautive. Les messages en français sont choisis par
  l'application, pas par le moteur.

### Les patrons de conception, là où ils servent

| Patron       | Où                                                           | Pourquoi                                                            |
| :----------- | :----------------------------------------------------------- | :------------------------------------------------------------------ |
| Interpréteur | `engine.ts`, avec son compteur de programme et sa pile       | Exécuter une liste de cartes comme une machine notionnelle          |
| Commande     | `effects.ts` : une carte = une instruction avec son effet    | Ajouter l'effet d'une carte sans toucher au moteur                  |
| Agrégat      | `Round`, la tournée                                          | Un seul gardien des règles de déplacement, immuable                 |
| État         | `GameSession`                                                | Interdire les actions impossibles (déplacer pendant l'animation)    |
| Médiateur    | `GameController`                                             | Plusieurs vues, aucune ne connaît les autres                        |
| Port         | `ports.ts` : progression et son                              | `localStorage` aujourd'hui, autre chose demain, faux dans les tests |
| Fabrique     | `card-parser.ts` : du mot du Markdown (`avancer`) à la carte | Une carte lue est une carte valide                                  |

On évite les patrons qui ne servent pas encore. Pas de moteur de jeu, pas
d'injection de dépendances : des fonctions, des types, et des objets passés en
paramètres.

### Ajouter une carte

C'est le test de l'architecture (US-33). Trois tables doivent recevoir la
nouvelle carte :

1. le type `CardType` et son mot, dans `cards.ts` ;
2. son effet, dans la table de `effects.ts`, et ses tests ;
3. son icône et sa phrase, dans la table de `card-looks.ts`.

Le compilateur refuse le code tant qu'une de ces tables est incomplète. Ni la
session, ni l'animateur, ni le plateau ne changent.

Le reste dépend de la carte, et **le compilateur ne le rappelle pas** :

- ce que dit Théa, le bruitage et l'émotion de l'étape, dans `thea-messages.ts`,
  `step-sounds.ts` et `moods.ts`. Sans ligne dans ces tables, l'étape est muette
  ;
- un nouvel événement, dans `trace.ts` ;
- une nouvelle règle d'écriture, dans `card-parser.ts` ou `jump-rules.ts` ;
- un nouvel état, dans `engine.ts`. « Répéter 3 fois », par exemple, a besoin
  d'un compteur par boucle en cours : il irait à côté de la pile d'appels.

## Le cycle de vie d'un niveau

```mermaid
stateDiagram-v2
  state "Préparation" as Preparation
  state "Échec" as Echec
  state "Réussite" as Reussite
  state "Rue suivante" as RueSuivante
  [*] --> Invalide : le niveau ne passe pas la validation
  [*] --> Preparation : niveau valide, cartes mélangées
  Preparation --> Preparation : déplacer, mettre de côté, mélanger
  Preparation --> Animation : Exécuter ou Pas à pas
  Animation --> Pause : Pas à pas, une étape jouée
  Pause --> Animation : Pas à pas ou Exécuter
  Pause --> Preparation : la tournée est modifiée
  Animation --> RueSuivante : rue réussie, il en reste
  RueSuivante --> Animation
  Animation --> Echec : carte impossible ou objectif manqué
  Animation --> Reussite : toutes les rues réussies
  Echec --> Preparation : essai compté, aide éventuelle
  Reussite --> Preparation : rejouer
  Invalide --> [*]
```

La session refuse toute action qui n'a pas de flèche dans ce diagramme. C'est
elle, et elle seule, qui compte les essais, déclenche l'aide (une carte de plus
verrouillée à chaque échec, à partir du troisième) et attribue les étoiles.

## Une exécution, de bout en bout

```mermaid
sequenceDiagram
  actor Camille
  participant Cartes as Vue des cartes
  participant Session as GameSession
  participant Moteur as Engine
  participant Anim as Animateur
  participant Plateau as Vue du plateau
  participant Bulle as Bulle de Théa
  participant Prog as Progression

  Camille->>Cartes: clic sur Exécuter
  Cartes->>Session: run()
  Session->>Session: Préparation → Animation
  loop pour chaque rue
    Session->>Moteur: run(rue, programme)
    Moteur-->>Session: trace
  end
  Session->>Anim: play(traces)
  loop pour chaque étape
    Anim->>Cartes: carte en cours
    Anim->>Plateau: Théa et les cases
    Anim->>Bulle: message éventuel
  end
  Anim-->>Session: fin de l'animation
  alt réussite
    Session->>Prog: save(niveau, étoiles)
    Session->>Bulle: « Tournée terminée ! »
  else échec
    Session->>Session: essai compté, aide si besoin
    Session->>Cartes: carte fautive, cartes verrouillées
    Session->>Bulle: raison de l'échec
  end
```

## Le format des niveaux

Le format est une interface publique
([ADR 0006](decisions/0006-format-des-niveaux-en-markdown.md)). Il est lu dans
le HTML produit par Zensical, pas dans le Markdown brut : le script trouve les
blocs `div.thealivery` de la page.

````markdown
<div class="thealivery" data-id="s07-la-rue-qui-s-allonge" markdown>

Le même programme doit livrer les deux rues.

```text
T> .  .  M
```

```text
T> .  .  .  .  M
```

1. avancer {#debut}
2. si-maison -> fin
3. aller -> debut
4. livrer {#fin}

</div>
````

- **Grille** : un bloc `text` par rue. `T>` `T<` `T^` `Tv` Théa et sa direction,
  `.` libre, `~` obstacle, `M` maison, `f` feuilles.
- **Cartes** : une liste, dans un ordre qui réussit. Un mot par carte :
  `avancer`, `tourner-gauche`, `tourner-droite`, `ramasser`, `livrer`, `aller`,
  `si-maison`.
- **Pièges** : préfixe `piège :`.
- **Sauts** : la carte visée porte une étiquette `{#nom}`, et le saut la désigne
  avec `-> nom`, en caractères simples, faciles à taper sur tous les claviers.
- **Validation** : les sept erreurs de la conception du jeu, plus deux pour les
  sauts (étiquette inconnue, étiquette en double), et la boucle infinie de la
  solution. Le niveau invalide est remplacé par son message, dans la page et
  dans la console.

Une vérification hors navigateur relit toutes les pages du site et valide chaque
niveau, comme `check-presentations.py` pour les diapositives (US-24). Elle fait
partie de `npm run check`. Le workflow qui publie le site ne lance pas encore
cette commande : il faut le faire avant de pousser.

## Le plateau : un atlas et un rendu au hasard reproductible

Le plateau est dessiné dans le navigateur, sur un canevas, à partir d'un
**atlas** : une seule image qui contient uniquement les tuiles utilisées, et un
fichier qui donne leur position
([ADR 0007](decisions/0007-rendu-canevas-et-atlas.md)).

- L'atlas est construit une fois par un script, à partir du pack Ninja
  Adventure, et figé dans le dépôt avec sa licence
  ([ADR 0008](decisions/0008-pixel-art-ninja-adventure.md)).
- Le rendu reprend exactement les règles de `niveaux/generer.py` : rues de trois
  tuiles, coins intérieurs, mares recolorées, chemins qui s'arrêtent avant les
  obstacles, décor tiré au hasard. Le script Python devient la **référence** :
  le rendu TypeScript est testé en comparant ses images aux siennes.
- Le hasard est **reproductible** : un générateur pseudo-aléatoire initialisé
  avec l'identifiant du niveau. La même page montre toujours le même quartier.

## L'organisation du code

Le code source n'est pas publié : il vit dans `outils/thealivery/`, comme la
recette de CodeMirror. Seul le résultat construit va dans `docs/`
([ADR 0002](decisions/0002-typescript-esbuild-fichier-fige.md)).

```text
outils/thealivery/
  package.json               versions figées, scripts build, test, lint, check
  tsconfig.json              TypeScript strict
  src/
    domaine/                 sans navigateur
      cards.ts               types de cartes, vocabulaire des niveaux
      card-parser.ts         fabrique : du mot à la carte
      program.ts             sections : programme principal, routines, numéros
      street.ts              rue, cases, positions, directions
      street-parser.ts       lecture d'une grille
      level.ts               niveau validé, solution sans les pièges
      round.ts               la tournée composée par la personne (agrégat)
      shuffle.ts             mélange qui évite la solution
      trace.ts               ce que rend une exécution : des données
      effects.ts             l'effet de chaque carte
      engine.ts              compteur de programme, pile d'appels
      validation.ts          validation d'un niveau
      jump-rules.ts          règles des sauts et des routines
    application/
      session.ts             une partie : états, essais, aide, étoiles
      animator.ts            rejoue une trace
      ports.ts               ce que le navigateur doit fournir
      thea-messages.ts       ce que dit Théa
      level-messages.ts      les erreurs d'un niveau, pour l'enseignant
      moods.ts               les émotions de Théa
      step-sounds.ts         le bruitage de chaque étape
      french.ts              pluriels et énumérations
    adaptateurs/
      mount.ts               valide un niveau, monte le jeu ou ses erreurs
      jeu/                   mise en page, contrôleur, bulle, boutons, ardoise
      cartes/                tournée : listes, glisser, clavier, flèches
                             (indépendant de parsons.js, voir l'ADR 0010)
      plateau/               décor d'une rue, canevas, Théa
      lecture/               HTML de Zensical ou Markdown vers RawLevel
      navigateur/            DOM, animations, images, sons, localStorage
      bac-a-sable/           brouillon et aperçu
    main.ts                  trouve les niveaux de la page et les démarre
    sandbox.ts               bac à sable : CodeMirror et aperçu du jeu
  tests/                     règles du jeu, sans navigateur
  tests/ui/                  parties jouées dans un vrai navigateur
  atlas/construire-atlas.py  pack Ninja Adventure vers l'atlas, l'interface, les sons
  atlas/comparer-rendu.py    rendu du jeu comparé à niveaux/generer.py
  scripts/build.mjs          esbuild vers docs/javascripts/

docs/javascripts/thealivery.js          construit, figé, ne pas modifier à la main
docs/javascripts/thealivery-sandbox.js  idem, chargé seulement par le bac à sable
docs/stylesheets/thealivery.css
docs/vendor/thealivery/                 atlas.png, atlas.json, ui/, sons/, LICENSE.txt
```

Identifiants en anglais, commentaires en français, comme le reste du dépôt.

## La stratégie de test

| Niveau              | Outil                    | Ce qui est vérifié                                                                 |
| :------------------ | :----------------------- | :--------------------------------------------------------------------------------- |
| Domaine             | Vitest                   | Chaque règle du jeu : un test par cas, dont les critères d'acceptation des besoins |
| Application         | Vitest, faux adaptateurs | États interdits, essais, aide, étoiles, carte en trop                              |
| Lecture des niveaux | Vitest et un faux DOM    | Le HTML de Zensical vers `LevelSpec`, chaque message d'erreur                      |
| Plateau             | Comparaison d'images     | Le rendu TypeScript identique à celui de `niveaux/generer.py`                      |
| Niveaux du site     | `site-levels.test.ts`    | Tous les niveaux publiés sont valides et ont une solution qui réussit              |
| Interface           | Playwright               | Des parties jouées au clavier et à la souris, focus, routines, bac à sable         |
| Les tests eux-mêmes | Stryker                  | Une erreur glissée dans le domaine fait échouer un test                            |

Le domaine vise une couverture complète : c'est la partie qui doit survivre à
toutes les reprises du code.

## Qualité et livraison

- `npm run check` enchaîne tous les contrôles : types, règles de code, couches,
  code mort, duplication, format, tests, interface. Il échoue au premier écart
  ([ADR 0011](decisions/0011-regles-mesurees-par-des-outils.md)).
- Les outils sont installés dans le **devcontainer** : tout le monde a les mêmes
  versions de Node et du navigateur.
- Le fichier construit est **versionné** : le workflow GitHub n'a pas besoin de
  Node pour publier le site. Une vérification dans le workflow peut s'ajouter
  plus tard, pour refuser une pull request dont le fichier construit n'est pas à
  jour.

## Les risques techniques

| Risque                                                            | Parade                                                        |
| :---------------------------------------------------------------- | :------------------------------------------------------------ |
| Le rendu TypeScript diverge des images de référence               | Comparaison automatique avec `niveaux/generer.py`             |
| Le HTML de Zensical change et casse la lecture des niveaux        | Tests de lecture sur un extrait réel, versionné               |
| Le glisser-déposer marche mal sur un téléphone précis             | Poignée dédiée, clavier, test sur deux téléphones avant usage |
| Le fichier construit n'est pas reconstruit après une modification | `npm run build:check`, dans `npm run check`                   |
| Une seule personne connaît le code                                | Ce document, les ADR, des tests lisibles                      |

## Premier code : ce qui a changé

Le code a précisé quelques points du modèle :

- **Les cases** : `free`, `pond`, `hole`, `house`, `delivered`, `leaves`. La
  sorte d'un obstacle est une case à part entière, choisie par le rendu ; une
  maison livrée reste une maison, avec son cœur.
- **Une raison d'échec de plus**, `TARGET_SET_ASIDE` : un saut dont la carte
  visée a été mise de côté.
- **Le hasard est partagé** : `random.ts` et `niveaux/generer.py` utilisent le
  même générateur (FNV-1a pour la graine, mulberry32 pour les tirages).
  `npm run compare-rendu` vérifie que le jeu dessine les rues de référence au
  pixel près.
- **Le bac à sable** lit la source Markdown, pas le HTML : le même lecteur
  servira à vérifier tous les niveaux du site sans navigateur.

## Routines et tasses : ce qui a changé

La proposition de [04-conception-du-jeu.md](04-conception-du-jeu.md), section «
Fonctions et variables avec les sauts », est codée ainsi :

- **Une seule liste** : la tournée reste une liste plate. Une carte d'en-tête,
  `routine nom`, ouvre chaque routine ; `program.ts` découpe la liste en
  sections. Le moteur, la session et les vues partagent ce découpage, ce qui
  évite un second modèle de programme.
- **Une pile d'appels** plutôt qu'une seule adresse de retour : c'est plus
  simple à coder qu'une règle de validation de plus, et une routine peut en
  appeler une autre. Une récursion sans fin s'arrête aux 100 cartes, comme une
  boucle infinie.
- **La fin d'une routine est une étape** de la trace (`return`), jouée sur son
  en-tête : en _Pas à pas_, on voit l'exécution revenir après l'appel.
- **Les numéros** continuent d'une section à l'autre, comme des adresses ; les
  en-têtes n'en ont pas.
- **La tournée** garde chaque carte dans sa section, y compris quand elle
  revient de la zone « Mise de côté ». L'aide verrouille les cartes de la
  solution dans l'ordre, chacune en tête de sa section.
- **Les tasses** sont une valeur de l'état de Théa (`cups`), et la commande de
  chaque maison une grille à part (`orders`), lue depuis `M1` à `M9`. Une maison
  `M` ne commande rien : les niveaux sans tasses ne changent pas.

## Décisions de validation

Réponses de Vincent, le 19 novembre 2026 :

| Question                    | Décision                                                                                   |
| :-------------------------- | :----------------------------------------------------------------------------------------- |
| Étiquettes des sauts        | `{#nom}` sur la carte visée, `-> nom` sur le saut                                          |
| Mermaid plutôt que PlantUML | D'accord ([ADR 0009](decisions/0009-diagrammes-mermaid.md))                                |
| Glisser-déposer             | Deux implémentations séparées ([ADR 0010](decisions/0010-deux-glisser-deposer-separes.md)) |

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
