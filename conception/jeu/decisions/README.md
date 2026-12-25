# Décisions d'architecture

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Une décision par fichier, au format ADR (Architecture Decision Record) : le
contexte, la décision, les options écartées et les conséquences. Une décision
n'est jamais modifiée après coup : si elle change, une nouvelle ADR la remplace
et le dit.

| N°   | Décision                                                                                 | Statut   |
| :--- | :--------------------------------------------------------------------------------------- | :------- |
| 0001 | [Construire notre propre jeu](0001-construire-notre-propre-jeu.md)                       | Acceptée |
| 0002 | [TypeScript, esbuild et un fichier figé](0002-typescript-esbuild-fichier-fige.md)        | Acceptée |
| 0003 | [Un cœur pur, des adaptateurs autour](0003-coeur-pur-et-adaptateurs.md)                  | Acceptée |
| 0004 | [Des sauts plutôt que des cartes imbriquées](0004-sauts-plutot-que-cartes-imbriquees.md) | Acceptée |
| 0005 | [Une exécution calculée, puis animée](0005-execution-precalculee.md)                     | Acceptée |
| 0006 | [Le format des niveaux en Markdown](0006-format-des-niveaux-en-markdown.md)              | Acceptée |
| 0007 | [Un canevas et un atlas de tuiles](0007-rendu-canevas-et-atlas.md)                       | Acceptée |
| 0008 | [Le pixel art de Ninja Adventure](0008-pixel-art-ninja-adventure.md)                     | Acceptée |
| 0009 | [Des diagrammes Mermaid dans la conception](0009-diagrammes-mermaid.md)                  | Acceptée |
| 0010 | [Deux glisser-déposer séparés](0010-deux-glisser-deposer-separes.md)                     | Acceptée |
| 0011 | [Des règles de code mesurées par des outils](0011-regles-mesurees-par-des-outils.md)     | Acceptée |

## Modèle

```markdown
# NNNN. Titre

**Statut** : proposée, acceptée, ou remplacée par NNNN.

## Contexte

## Décision

## Options écartées

## Conséquences
```

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
